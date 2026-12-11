// Asset: giant_spider_egg_sac | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_spider_egg_sac',
  name: 'Giant Spider Egg Sac',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.74,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'destructible_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spider', 'egg_sac', 'cocoon', 'arachnid', 'cave', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow egg sac cavity for broodling spawn, venom sac, or loot pickups',
    top_stack: 'Apex crest of the hatching sac crown for clinging spiderlings or status VFX',
    slot_1: 'Front-left silk nest alcove for secondary loot drops or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_silk',
      options: ['crypt_silk', 'venom_brood', 'abyssal_void']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sacHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    hasBroodCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crypt Silk Egg Sac',
      values: { colorway: 'crypt_silk', accentColor: '', sacHeight: 1.28, hasBroodCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Lone Dormant Cocoon',
      values: { colorway: 'crypt_silk', accentColor: '', sacHeight: 0.95, hasBroodCluster: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Venom Broodmother Sac',
      values: { colorway: 'venom_brood', accentColor: '', sacHeight: 1.60, hasBroodCluster: true, openAmount: 0.65, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Abyssal Hatching Sac',
      values: { colorway: 'abyssal_void', accentColor: '#00E5FF', sacHeight: 1.32, hasBroodCluster: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Split Empty Shell',
      values: { colorway: 'venom_brood', accentColor: '#FF9E2C', sacHeight: 1.15, hasBroodCluster: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_cave_spider',
    'spider_web_archway',
    'venom_gland_potion',
    'dungeon_bone_pile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_silk', 'venom_brood', 'abyssal_void'], 'crypt_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sacHeight = clamp(options.sacHeight, 0.95, 1.65, 1.28);
  const hasBroodCluster = options.hasBroodCluster !== undefined ? Boolean(options.hasBroodCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sacHeight, hasBroodCluster, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crypt_silk: {
      silk: '#E8E0D2',
      webTrim: '#BCB09C',
      stone: '#5E6470',
      chitin: '#393E4A',
      brass: '#D4A24C',
      membrane: '#4F3447',
      glow: '#FF9E2C'
    },
    venom_brood: {
      silk: '#D7E3CB',
      webTrim: '#98A889',
      stone: '#4C544E',
      chitin: '#2C3A33',
      brass: '#C99E48',
      membrane: '#2A4738',
      glow: '#62FF3B'
    },
    abyssal_void: {
      silk: '#CFC8DE',
      webTrim: '#8E84A8',
      stone: '#3E3A4D',
      chitin: '#292538',
      brass: '#B8C4D0',
      membrane: '#30224A',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_silk;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.16 * S;
  const rPlinth = 0.56 * S;
  const sacBaseY = plinthH * 0.78;
  const sacTotalH = sacHeight * S;
  const splitFrac = 0.64;
  const hLower = sacTotalH * splitFrac;
  const hUpper = sacTotalH * (1 - splitFrac);
  const splitY = sacBaseY + hLower;
  const rBelly = 0.42 * S;
  const rSplit = 0.34 * S;
  const wallThick = 0.044 * S;
  const hingeZOffset = rSplit * 0.92;
  const innerCoreY = sacBaseY + hLower * 0.42;

  const L = strictLayout({
    S,
    plinthH,
    rPlinth,
    sacBaseY,
    sacTotalH,
    hLower,
    hUpper,
    splitY,
    rBelly,
    rSplit,
    wallThick,
    hingeZOffset,
    innerCoreY,
    hasBroodCluster
  });

  const matSilk = makeMat('mat_sac_silk', 'primary_surface', {
    color: pal.silk,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matWebTrim = makeMat('mat_sac_web_trim', 'secondary_trim', {
    color: pal.webTrim,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_cave_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.89,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matChitin = makeMat('mat_chitin_iron', 'metal_hardware', {
    color: pal.chitin,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matMembrane = makeMat('mat_inner_membrane', 'organic_skin', {
    color: pal.membrane,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'hide_wrinkle'
  });
  const matGlow = makeMat('mat_brood_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_silk;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sac_silk) matByName.mat_sac_silk.color.set(p.silk);
    if (matByName.mat_sac_web_trim) matByName.mat_sac_web_trim.color.set(p.webTrim);
    if (matByName.mat_cave_stone) matByName.mat_cave_stone.color.set(p.stone);
    if (matByName.mat_chitin_iron) matByName.mat_chitin_iron.color.set(p.chitin);
    if (matByName.mat_relic_brass) matByName.mat_relic_brass.color.set(p.brass);
    if (matByName.mat_inner_membrane) matByName.mat_inner_membrane.color.set(p.membrane);
    if (matByName.mat_brood_glow) {
      matByName.mat_brood_glow.color.set(gHex);
      setDayEmissive(matByName.mat_brood_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_brood_glow, gHex, 1.45);
    }
  });

  // 1. Primary Cave Rock Plinth & Silk Nest Cushion
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.02, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.45],
    [L.rPlinth * 0.80, L.plinthH * 0.90],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH]
  ], 10)));
  const plinthMesh = markNamedPart(makeMesh('sac_rock_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flankRockSpecs = [
    { id: 1, x: -L.rPlinth * 0.68, z: -L.rPlinth * 0.52, r: 0.18 * S, sx: 1.22, sy: 0.82, sz: 0.96, ry: 0.45 },
    { id: 2, x: L.rPlinth * 0.72, z: -L.rPlinth * 0.46, r: 0.21 * S, sx: 1.10, sy: 0.95, sz: 1.08, ry: -0.72 },
    { id: 3, x: 0.04 * S, z: -L.rPlinth * 0.82, r: 0.24 * S, sx: 1.32, sy: 1.08, sz: 0.92, ry: 0.18 }
  ];
  for (const rk of flankRockSpecs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.id * 11
    })));
    const rock = makeMesh(`sac_flank_rock_${rk.id}`, rGeo, matStone);
    rock.position.set(rk.x, rk.r * rk.sy * 0.62, rk.z);
    rock.rotation.set(0, rk.ry, 0);
    animGroup.add(rock);
    rGeo.dispose();
  }

  const nestGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.82, 0],
    [L.rPlinth * 0.86, 0.055 * S],
    [L.rBelly * 1.12, 0.115 * S],
    [L.rBelly * 0.96, 0.155 * S],
    [0, 0.135 * S]
  ], 18);
  const nestMesh = markNamedPart(makeMesh('sac_silk_nest', nestGeo, matWebTrim));
  nestMesh.position.set(0, L.plinthH * 0.68, 0);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  // 2. Hollow Lower Egg Sac Bowl (Watertight Double-Walled Lathe)
  const lowerSacGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.56, L.hLower * 0.04],
    [L.rBelly * 0.88, L.hLower * 0.18],
    [L.rBelly * 1.00, L.hLower * 0.44],
    [L.rBelly * 0.96, L.hLower * 0.72],
    [L.rSplit, L.hLower * 0.96],
    [L.rSplit - L.wallThick * 0.25, L.hLower],
    [L.rSplit - L.wallThick * 0.75, L.hLower],
    [L.rSplit - L.wallThick, L.hLower * 0.95],
    [L.rBelly * 0.84 - L.wallThick, L.hLower * 0.66],
    [L.rBelly * 0.76 - L.wallThick, L.hLower * 0.36],
    [L.rBelly * 0.42, L.hLower * 0.15],
    [0, L.hLower * 0.13]
  ], 24);
  const lowerSacMesh = markNamedPart(makeMesh('sac_lower_shell', lowerSacGeo, matSilk));
  lowerSacMesh.position.set(0, L.sacBaseY, 0);
  lowerSacMesh.userData.aoOccluder = false;
  animGroup.add(lowerSacMesh);
  lowerSacGeo.dispose();

  // Inner Membrane Lining & Bioluminescent Core Pivot
  const innerLiningGeo = makeLatheProfile([
    [0, 0],
    [L.rBelly * 0.62, 0.02 * S],
    [L.rBelly * 0.72, L.hLower * 0.32],
    [L.rBelly * 0.68, L.hLower * 0.56],
    [L.rBelly * 0.56, L.hLower * 0.42],
    [0, L.hLower * 0.18]
  ], 18);
  const innerLining = markNamedPart(makeMesh('sac_inner_lining', innerLiningGeo, matMembrane));
  innerLining.position.set(0, L.sacBaseY + L.hLower * 0.14, 0);
  innerLining.userData.aoOccluder = false;
  animGroup.add(innerLining);
  innerLiningGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.innerCoreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 0.85 }
  }));

  const coreBlobGeo = makeSmoothBlob(0.14 * S, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.96, seed: 19
  });
  const coreBlob = markNamedPart(makeMesh('sac_inner_gland', coreBlobGeo, matGlow, false));
  corePivot.add(coreBlob);
  coreBlobGeo.dispose();

  const innerEggCoords = [
    [1, -0.11, 0.06, 0.08, 0.068],
    [2, 0.12, 0.04, 0.06, 0.062],
    [3, 0.02, 0.08, -0.10, 0.064],
    [4, -0.07, -0.02, -0.07, 0.056]
  ];
  for (const [idx, ex, ey, ez, rEgg] of innerEggCoords) {
    const eggGeo = makeSmoothBlob(rEgg * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleY: 1.24, seed: idx * 7 });
    const egg = makeMesh(`sac_embryo_orb_${idx}`, eggGeo, matGlow, false);
    egg.position.set(ex * S, ey * S, ez * S);
    corePivot.add(egg);
    eggGeo.dispose();
  }

  // External Subsurface Bioluminescent Embryo Nodes (Night Focal Affordance <= 10% Surface)
  const extNodeSpecs = [
    { id: 1, ang: 0.35, yFrac: 0.56, r: 0.046 * S },
    { id: 2, ang: -0.62, yFrac: 0.42, r: 0.042 * S },
    { id: 3, ang: 2.45, yFrac: 0.52, r: 0.044 * S },
    { id: 4, ang: -2.35, yFrac: 0.46, r: 0.038 * S }
  ];
  for (const nd of extNodeSpecs) {
    const rAtY = L.rBelly * (0.98 - Math.abs(nd.yFrac - 0.48) * 0.32);
    const nGeo = makeSmoothBlob(nd.r, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleY: 1.28, seed: nd.id * 17 });
    const nodeMesh = makeMesh(`sac_glow_node_${nd.id}`, nGeo, matGlow, false);
    nodeMesh.position.set(Math.sin(nd.ang) * (rAtY - 0.010 * S), L.sacBaseY + L.hLower * nd.yFrac, Math.cos(nd.ang) * (rAtY - 0.010 * S));
    nodeMesh.rotation.set(0, nd.ang, 0);
    animGroup.add(nodeMesh);
    nGeo.dispose();
  }

  // 3. Sculpted Silk Binding Ribs & Radial Anchor Guy-Strands
  for (let i = 0; i < 6; i++) {
    const baseAng = (i / 6) * Math.PI * 2 + 0.22;
    const twist = (i % 2 === 0 ? 1 : -1) * 0.24;
    const ribPts = [
      [Math.sin(baseAng - twist * 0.3) * L.rBelly * 0.72, L.sacBaseY + L.hLower * 0.06, Math.cos(baseAng - twist * 0.3) * L.rBelly * 0.72],
      [Math.sin(baseAng) * L.rBelly * 0.99, L.sacBaseY + L.hLower * 0.38, Math.cos(baseAng) * L.rBelly * 0.99],
      [Math.sin(baseAng + twist * 0.6) * L.rBelly * 0.96, L.sacBaseY + L.hLower * 0.70, Math.cos(baseAng + twist * 0.6) * L.rBelly * 0.96],
      [Math.sin(baseAng + twist) * (L.rSplit - 0.004 * S), L.splitY - 0.016 * S, Math.cos(baseAng + twist) * (L.rSplit - 0.004 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.026 * S, 0.022 * S, 0.016 * S], 14, 6, { profile: 'strap', aspect: 0.48 });
    const ribMesh = makeMesh(`sac_silk_rib_${i + 1}`, ribGeo, matWebTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const strandAngles = [0.68, 1.52, 2.38, -2.55, -1.62, -0.78];
  for (const [si, sAng] of strandAngles.entries()) {
    const rTop = L.rBelly * 0.92;
    const rBot = L.rPlinth * 0.92;
    const yTop = L.sacBaseY + L.hLower * (0.58 + (si % 2) * 0.14);
    const yMid = L.plinthH + (yTop - L.plinthH) * 0.42;
    const yBot = L.plinthH * 0.38;
    const strandPts = [
      [Math.sin(sAng) * (rTop - 0.025 * S), yTop, Math.cos(sAng) * (rTop - 0.025 * S)],
      [Math.sin(sAng + 0.05) * (rTop + (rBot - rTop) * 0.46), yMid, Math.cos(sAng + 0.05) * (rTop + (rBot - rTop) * 0.46)],
      [Math.sin(sAng) * rBot, yBot, Math.cos(sAng) * rBot]
    ];
    const strandGeo = makeTaperedTube(strandPts, [0.018 * S, 0.012 * S, 0.024 * S], 12, 6, { profile: 'round' });
    const strandMesh = makeMesh(`sac_web_strand_${si + 1}`, strandGeo, matSilk);
    animGroup.add(strandMesh);
    strandGeo.dispose();
  }

  // Chitinous Rim Seam Clasps (Front & Side Focal Affordance)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.036 * S, 0.012 * S, 1, 2.6, 0.86));
  for (const [ci, cAng] of [[1, 0], [2, 1.12], [3, -1.12]]) {
    const clasp = makeMesh(`sac_rim_clasp_${ci}`, claspGeo, matChitin);
    clasp.position.set(Math.sin(cAng) * (L.rSplit + 0.004 * S), L.splitY - 0.036 * S, Math.cos(cAng) * (L.rSplit + 0.004 * S));
    clasp.rotation.set(0, cAng, 0);
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // 4. Hinged Upper Hatching Crown (Zeroed Rest Pose lid_pivot + lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.splitY, -L.hingeZOffset], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const upperCapGeo = makeLatheProfile([
    [0, L.hUpper - L.wallThick],
    [L.rSplit * 0.18, L.hUpper * 0.90 - L.wallThick],
    [L.rSplit * 0.46, L.hUpper * 0.74 - L.wallThick * 0.8],
    [L.rSplit * 0.72, L.hUpper * 0.46 - L.wallThick * 0.5],
    [L.rSplit - L.wallThick, 0.014 * S],
    [L.rSplit - L.wallThick * 0.5, 0.005 * S],
    [L.rSplit * 1.01, 0.005 * S],
    [L.rSplit * 0.98, L.hUpper * 0.22],
    [L.rSplit * 0.83, L.hUpper * 0.54],
    [L.rSplit * 0.54, L.hUpper * 0.80],
    [L.rSplit * 0.22, L.hUpper * 0.95],
    [0, L.hUpper]
  ], 24);
  const upperCapMesh = markNamedPart(makeMesh('sac_upper_cap', upperCapGeo, matSilk));
  upperCapMesh.position.set(0, 0, L.hingeZOffset);
  lidOffset.add(upperCapMesh);
  upperCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const cAng = (i / 4) * Math.PI * 2 + 0.42;
    const capRibPts = [
      [Math.sin(cAng) * L.rSplit * 0.99, 0.022 * S, L.hingeZOffset + Math.cos(cAng) * L.rSplit * 0.99],
      [Math.sin(cAng + 0.18) * L.rSplit * 0.78, L.hUpper * 0.52, L.hingeZOffset + Math.cos(cAng + 0.18) * L.rSplit * 0.78],
      [Math.sin(cAng + 0.35) * L.rSplit * 0.26, L.hUpper * 0.92, L.hingeZOffset + Math.cos(cAng + 0.35) * L.rSplit * 0.26],
      [0.018 * S, L.hUpper + 0.012 * S, L.hingeZOffset - 0.012 * S]
    ];
    const capRibGeo = makeTaperedTube(capRibPts, [0.018 * S, 0.020 * S, 0.016 * S, 0.014 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
    const capRib = makeMesh(`sac_cap_rib_${i + 1}`, capRibGeo, matWebTrim);
    lidOffset.add(capRib);
    capRibGeo.dispose();
  }

  // Asymmetric Twisted Silk Apex Knot (Hero Asymmetry + Top-Down Silhouette)
  const apexPts = [
    [0, L.hUpper - 0.025 * S, L.hingeZOffset],
    [0.028 * S, L.hUpper + 0.045 * S, L.hingeZOffset - 0.016 * S],
    [0.056 * S, L.hUpper + 0.115 * S, L.hingeZOffset - 0.032 * S],
    [0.088 * S, L.hUpper + 0.165 * S, L.hingeZOffset - 0.018 * S]
  ];
  const apexGeo = makeTaperedTube(apexPts, [0.058 * S, 0.042 * S, 0.026 * S, 0.012 * S], 12, 8, { profile: 'round' });
  const apexKnot = markNamedPart(makeMesh('sac_apex_knot', apexGeo, matWebTrim));
  lidOffset.add(apexKnot);
  apexGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.052 * S, 0.015 * S, 8, 16);
  const apexCollar = makeMesh('sac_apex_collar', collarGeo, matChitin);
  apexCollar.rotation.x = Math.PI / 2;
  apexCollar.position.set(0.012 * S, L.hUpper + 0.018 * S, L.hingeZOffset - 0.008 * S);
  lidOffset.add(apexCollar);
  collarGeo.dispose();

  // 5. Structure Knob: Brood Cluster (Satellite Mini Egg Sacs + Silk-Bound Dungeon Relic)
  if (L.hasBroodCluster) {
    const miniSpecs = [
      { id: 1, x: -L.rBelly * 0.98, z: L.rBelly * 0.68, r: 0.145 * S, hScale: 1.28, tiltZ: 0.14 },
      { id: 2, x: -L.rBelly * 0.56, z: L.rBelly * 1.06, r: 0.115 * S, hScale: 1.22, tiltZ: -0.10 },
      { id: 3, x: L.rBelly * 0.92, z: -L.rBelly * 0.78, r: 0.132 * S, hScale: 1.26, tiltZ: -0.15 }
    ];
    for (const ms of miniSpecs) {
      const mGeo = makeSmoothBlob(ms.r, {
        wSeg: 12, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 0.94, scaleY: ms.hScale, scaleZ: 0.94, seed: ms.id * 23
      });
      const miniSac = markNamedPart(makeMesh(`sac_mini_egg_${ms.id}`, mGeo, matSilk));
      const liftY = ms.r * ms.hScale * 0.84;
      miniSac.position.set(ms.x, liftY, ms.z);
      miniSac.rotation.set((rand() - 0.5) * 0.08, ms.id * 1.1, ms.tiltZ);
      animGroup.add(miniSac);
      mGeo.dispose();

      const mRingGeo = new THREE.TorusGeometry(ms.r * 0.86, 0.016 * S, 7, 14);
      const mRing = makeMesh(`sac_mini_collar_${ms.id}`, mRingGeo, matWebTrim);
      mRing.rotation.x = Math.PI / 2;
      mRing.position.set(ms.x, ms.r * 0.34, ms.z);
      animGroup.add(mRing);
      mRingGeo.dispose();
    }

    // Silk-Bound Dungeon Buckler Relic (Asymmetric Hero Storytelling + Metallic PBR Contrast)
    const relicGroup = makeGroup('sac_trapped_relic_group');
    const rRelic = 0.17 * S;
    relicGroup.position.set(L.rBelly * 0.84, L.plinthH + rRelic * 0.82, L.rBelly * 0.66);
    relicGroup.rotation.set(-0.34, 0.62, -0.18);
    animGroup.add(relicGroup);

    const bucklerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [rRelic, -0.016 * S],
      [rRelic * 1.04, 0],
      [rRelic, 0.016 * S],
      [rRelic * 0.84, 0.020 * S],
      [rRelic * 0.82, 0.010 * S],
      [0, 0.010 * S]
    ], 18));
    bucklerRimGeo.rotateX(Math.PI / 2);
    const bucklerMesh = markNamedPart(makeMesh('sac_trapped_relic', bucklerRimGeo, matChitin));
    relicGroup.add(bucklerMesh);
    bucklerRimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleZ: 0.62 }));
    const bossMesh = makeMesh('sac_relic_boss', bossGeo, matBrass);
    bossMesh.position.set(0, 0, 0.018 * S);
    relicGroup.add(bossMesh);
    bossGeo.dispose();

    const matRelicCrest = makeCanvasDecal('mat_relic_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2F3A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E8E0D2';
      ctx2d.lineWidth = 5;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.36, h * 0.5 + Math.sin(a) * h * 0.36);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VIII', w * 0.5, h * 0.80, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    mountSurfaceDecal('sac_relic_crest', bucklerMesh, matRelicCrest, [rRelic * 1.48, rRelic * 1.48], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: relicGroup
    });

    const strapPtsA = [
      [-rRelic * 0.88, -rRelic * 0.45, -0.022 * S],
      [0, 0.02 * S, 0.036 * S],
      [rRelic * 0.88, rRelic * 0.45, -0.022 * S]
    ];
    const strapGeoA = makeTaperedTube(strapPtsA, [0.015 * S, 0.018 * S, 0.015 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
    const strapA = makeMesh('sac_relic_web_strap_1', strapGeoA, matSilk);
    relicGroup.add(strapA);
    strapGeoA.dispose();

    const strapPtsB = [
      [-rRelic * 0.42, rRelic * 0.85, -0.022 * S],
      [0.02 * S, -0.02 * S, 0.038 * S],
      [rRelic * 0.42, -rRelic * 0.85, -0.022 * S]
    ];
    const strapGeoB = makeTaperedTube(strapPtsB, [0.014 * S, 0.017 * S, 0.014 * S], 10, 6, { profile: 'strap', aspect: 0.45 });
    const strapB = makeMesh('sac_relic_web_strap_2', strapGeoB, matWebTrim);
    relicGroup.add(strapB);
    strapGeoB.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.innerCoreY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0.04 * S, L.hUpper + 0.14 * S, L.hingeZOffset - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rPlinth * 0.72, L.plinthH + 0.02 * S, L.rPlinth * 0.65], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_egg_sac_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}