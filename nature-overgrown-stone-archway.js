// Asset: nature_overgrown_stone_archway | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | rigClass: static_diorama

export const meta = {
  id: 'nature_overgrown_stone_archway',
  name: 'Overgrown Stone Archway',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['walkthrough_gateway', 'natural_scatter', 'customizable_season'],
  sceneTags: ['nature', 'archway', 'stone', 'ruin', 'overgrown', 'moss', 'portal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    gateway_center: 'Walkthrough portal node at ground level',
    arch_crown_socket: 'Top socket for hanging lanterns, vines, or status signs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'ancient_sandstone', 'overgrown_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.80,
      max: 2.80,
      step: 0.1
    },
    archHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.10,
      max: 3.20,
      step: 0.1
    },
    hasFoliagePuffs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Granite Archway',
      values: { colorway: 'mossy_granite', accentColor: '', archWidth: 2.20, archHeight: 2.60, hasFoliagePuffs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Stone Arch',
      values: { colorway: 'ancient_sandstone', accentColor: '', archWidth: 1.80, archHeight: 2.10, hasFoliagePuffs: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Ancient Overgrown Portal',
      values: { colorway: 'mossy_granite', accentColor: '', archWidth: 2.80, archHeight: 3.20, hasFoliagePuffs: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Elven Ruin',
      values: { colorway: 'overgrown_basalt', accentColor: '#00E5FF', archWidth: 2.30, archHeight: 2.70, hasFoliagePuffs: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Arch',
      values: { colorway: 'ancient_sandstone', accentColor: '#FF9E2C', archWidth: 2.60, archHeight: 2.30, hasFoliagePuffs: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'nature_mossy_stepping_stone',
    'nature_branching_oak_tree',
    'nature_shrub_foliage_clump',
    'nature_ancient_stone_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, makeMat, makeMesh, makeRoundedBox, makeFaceted,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions,
    makeImplicitBlob, makeSmoothBlob, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'ancient_sandstone', 'overgrown_basalt'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 1.80, 2.80, 2.20);
  const archHeight = clamp(options.archHeight, 2.10, 3.20, 2.60);
  const hasFoliagePuffs = options.hasFoliagePuffs !== undefined ? Boolean(options.hasFoliagePuffs) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, archHeight, hasFoliagePuffs, nightMode, scale: S
  });

  const PALETTES = {
    mossy_granite: { stone: '#7A828E', moss: '#56A846', wood: '#6E4726', glow: '#FF9E2C' },
    ancient_sandstone: { stone: '#D4B483', moss: '#2E6F40', wood: '#5A3A22', glow: '#FFBE42' },
    overgrown_basalt: { stone: '#3A414A', moss: '#3B8C5A', wood: '#3A2212', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    halfW: (archWidth * 0.5) * S,
    archH: archHeight * S,
    pillarW: 0.46 * S,
    pillarD: 0.46 * S,
    baseH: 0.18 * S,
    blockDepth: 0.42 * S
  });

  const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matMoss = makeMat('mat_arch_moss', 'stone_mineral', {
    color: pal.moss, roughness: 0.92, metalness: 0.01, weathering: 'none'
  });
  const matWood = makeMat('mat_arch_root', 'wood_natural', {
    color: pal.wood, roughness: 0.82, metalness: 0.03, microKind: 'bark'
  });
  const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_arch_moss) matByName.mat_arch_moss.color.set(p.moss);
    if (matByName.mat_arch_root) matByName.mat_arch_root.color.set(p.wood);
    if (matByName.mat_arch_glow) {
      matByName.mat_arch_glow.color.set(g);
      setDayEmissive(matByName.mat_arch_glow, g, 0.25);
      setNightEmissive(matByName.mat_arch_glow, g, 1.45);
    }
  });

  // Base Plinths (Left & Right)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW * 1.35, L.baseH, L.pillarD * 1.35, 0.04 * S, 1, 2.5));
  const plinthL = makeMesh('archway_plinth_l', plinthGeo, matStone);
  plinthL.position.set(-L.halfW, L.baseH * 0.5, 0);
  const plinthR = makeMesh('archway_plinth_r', plinthGeo, matStone);
  plinthR.position.set(L.halfW, L.baseH * 0.5, 0);
  animGroup.add(plinthL, plinthR);
  plinthGeo.dispose();

  // Pillars utilizing Chiseled Stylized Boulders
  const segmentH = (L.archH - L.baseH) / 4;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, segmentH * 1.02, L.pillarD, 0.03 * S, 1, 2.45, 0.94));

  for (let i = 0; i < 4; i++) {
    const yPos = L.baseH + segmentH * (i + 0.5);
    const scaleModifier = 1.0 + (i % 2 === 0 ? 0.05 : -0.05);

    const blockL = makeMesh(`archway_block_l_${i}`, pillarGeo, matStone);
    blockL.position.set(-L.halfW + (i === 1 ? 0.04 * S : i === 3 ? -0.02 * S : 0), yPos, 0);
    blockL.scale.set(scaleModifier, 1, scaleModifier);
    blockL.rotation.set(0.04 * (i % 2 === 0 ? 1 : -1), 0.15 * i, 0.02 * (i % 3 === 0 ? 1 : -1));
    animGroup.add(blockL);

    const blockR = makeMesh(`archway_block_r_${i}`, pillarGeo, matStone);
    blockR.position.set(L.halfW + (i === 2 ? -0.04 * S : i === 0 ? 0.02 * S : 0), yPos, 0);
    blockR.scale.set(scaleModifier, 1, scaleModifier);
    blockR.rotation.set(0.04 * (i % 2 === 0 ? -1 : 1), -0.15 * i, 0.02 * (i % 3 === 0 ? -1 : 1));
    animGroup.add(blockR);
  }
  pillarGeo.dispose();

  // Capstone Arch (Organic Keystone Archway made via Implicit Blob for stylized erosion)
  const capstoneGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
    { op: 'add', pos: [-L.halfW * 0.6, L.archH, 0], r: 0.42 * S },
    { op: 'add', pos: [L.halfW * 0.6, L.archH, 0], r: 0.42 * S },
    { op: 'add', pos: [0, L.archH + 0.22 * S, 0], r: 0.48 * S },
    { op: 'sub', pos: [0, L.archH - 0.26 * S, 0], r: L.halfW * 0.8 }
  ], { resolution: 24, noiseAmp: 0.02 * S, noiseFreq: 3.5, creaseAO: 0.15 }));
  
  const capstone = markNamedPart(makeMesh('archway_capstone', makeFaceted(capstoneGeo), matStone));
  animGroup.add(capstone);
  capstoneGeo.dispose();

  // Inlaid Runes / Magical Sigils (Bioluminescent Emissive parts on Capstone)
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  for (let j = 0; j < 5; j++) {
    const angle = Math.PI * (0.2 + 0.15 * j);
    const rx = Math.cos(angle) * (L.halfW * 0.72);
    const ry = L.archH + Math.sin(angle) * (0.16 * S);
    
    const rune = makeMesh(`archway_rune_${j}`, runeGeo, matGlow, false);
    rune.position.set(rx, ry, L.blockDepth * 0.52);
    rune.rotation.set(0.2, 0, 0.5 * j);
    animGroup.add(rune);
  }
  runeGeo.dispose();

  // Heavy Roots (Wrapping around left side)
  const rootPoints = [
    [-L.halfW - 0.18 * S, 0.04 * S, 0.18 * S],
    [-L.halfW - 0.12 * S, L.baseH + segmentH, 0.20 * S],
    [-L.halfW + 0.02 * S, L.baseH + segmentH * 2.2, 0.14 * S],
    [-L.halfW * 0.6, L.archH - 0.08 * S, 0.10 * S]
  ];
  const rootGeo = makeImplicitBlob([
    { op: 'add', a: rootPoints[0], b: rootPoints[1], r: 0.12 * S },
    { op: 'add', a: rootPoints[1], b: rootPoints[2], r: 0.09 * S },
    { op: 'add', a: rootPoints[2], b: rootPoints[3], r: 0.06 * S }
  ], { resolution: 18, noiseAmp: 0.015 * S });
  
  const organicRoots = makeMesh('archway_roots', makeFaceted(rootGeo), matWood);
  animGroup.add(organicRoots);
  rootGeo.dispose();

  // Overgrown Moss Patches
  const mossGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
    { op: 'add', pos: [-L.halfW * 0.5, L.archH + 0.15 * S, 0.18 * S], r: 0.32 * S },
    { op: 'add', pos: [L.halfW * 0.45, L.archH + 0.18 * S, -0.16 * S], r: 0.28 * S },
    { op: 'add', pos: [-L.halfW - 0.05 * S, L.baseH + segmentH * 1.5, 0.22 * S], r: 0.20 * S }
  ], { resolution: 20, noiseAmp: 0.02 * S, noiseFreq: 4.5 }));
  
  const mossPatches = makeMesh('archway_moss_patches', makeFaceted(mossGeo), matMoss);
  animGroup.add(mossPatches);
  mossGeo.dispose();

  // Stylized Cloud-Puff Foliage Canopies (Vinyl Chibi standard)
  if (hasFoliagePuffs) {
    const canopyMat = makeMat('mat_arch_canopy', 'organic_skin', {
      color: pal.moss, roughness: 0.86, metalness: 0.02
    });

    const foliageGroup = makeOffsetGroup(animGroup, 'canopy_foliage_puffs');
    
    // Left Foliage Cluster
    const clusterLGeo = makeSmoothBlob(0.48 * S, { amp: 0.04 * S, freq: 3.5, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    const clusterL = makeMesh('foliage_cluster_l', clusterLGeo, canopyMat);
    clusterL.position.set(-L.halfW - 0.22 * S, L.archH + 0.22 * S, 0.12 * S);
    clusterL.rotation.set(0.12, 0.45, -0.15);
    foliageGroup.add(clusterL);
    clusterLGeo.dispose();

    // Right Foliage Cluster (Asymmetric)
    const clusterRGeo = makeSmoothBlob(0.38 * S, { amp: 0.03 * S, freq: 3.2, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.10 });
    const clusterR = makeMesh('foliage_cluster_r', clusterRGeo, canopyMat);
    clusterR.position.set(L.halfW + 0.15 * S, L.archH + 0.12 * S, -0.10 * S);
    clusterR.rotation.set(-0.10, -0.32, 0.12);
    foliageGroup.add(clusterR);
    clusterRGeo.dispose();
  }

  // Sockets & Autocolliders
  addSocket('gateway_center', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['character_npc', 'vehicle_scout']
  });
  addSocket('arch_crown_socket', animGroup, [0, L.archH + 0.45 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'lighting_bracket']
  });

  addAutoCollider(animGroup, {
    name: 'col_arch_pillar_l',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture',
    axis: 'y'
  });
  addAutoCollider(animGroup, {
    name: 'col_arch_pillar_r',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture',
    axis: 'y'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}