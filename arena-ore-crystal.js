// Asset: arena_ore_crystal | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized octagonal arena stone plinth + basalt crater mound + faceted crystal cluster + optional forged iron containment collar & rune plaques.
export const meta = {
  id: 'arena_ore_crystal',
  name: 'Arena Ore Crystal',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'harvestable_resource', 'destructible_node', 'arena_objective', 'customizable_colorway'],
  sceneTags: ['arena', 'ore', 'crystal', 'resource', 'mining', 'arcane', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex energy socket above the central crystal spire for floating arena buffs or status signifiers',
    slot_1: 'Front-left plinth socket for harvested ore chunks or mining beacons',
    slot_2: 'Front-right plinth socket for harvested ore chunks or arena runes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aether_cyan',
      options: ['aether_cyan', 'crimson_pyro', 'verdant_jade', 'gilded_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crystalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.85,
      step: 0.05
    },
    clusterCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasContainmentRing: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aether Arena Node',
      values: { colorway: 'aether_cyan', accentColor: '', crystalHeight: 1.35, clusterCount: 5, hasContainmentRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Jade Outcrop',
      values: { colorway: 'verdant_jade', accentColor: '', crystalHeight: 0.95, clusterCount: 3, hasContainmentRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Solar Vein',
      values: { colorway: 'gilded_amber', accentColor: '', crystalHeight: 1.85, clusterCount: 7, hasContainmentRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Pyro Core',
      values: { colorway: 'crimson_pyro', accentColor: '#FF3B6B', crystalHeight: 1.45, clusterCount: 6, hasContainmentRing: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unbound Aether Spire',
      values: { colorway: 'aether_cyan', accentColor: '#00E5FF', crystalHeight: 1.20, clusterCount: 4, hasContainmentRing: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_mining_pickaxe',
    'ore_transport_cart',
    'runic_forge_anvil',
    'crystal_energy_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aether_cyan', 'crimson_pyro', 'verdant_jade', 'gilded_amber'], 'aether_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crystalHeight = clamp(options.crystalHeight, 0.95, 1.85, 1.35);
  const clusterCount = clampInt(options.clusterCount, 3, 7, 5);
  const hasContainmentRing = options.hasContainmentRing !== undefined ? Boolean(options.hasContainmentRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crystalHeight, clusterCount, hasContainmentRing, nightMode, scale: scaleVal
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
    aether_cyan:  { rock: '#454C58', plinth: '#6D7684', iron: '#3A414A', brass: '#D4A24C', crystal: '#1FA9D6', core: '#00E5FF' },
    crimson_pyro: { rock: '#4A3F44', plinth: '#6E646B', iron: '#36333B', brass: '#D69A42', crystal: '#C93B4B', core: '#FF3B6B' },
    verdant_jade: { rock: '#434E4A', plinth: '#687570', iron: '#384340', brass: '#CFA452', crystal: '#2E9E66', core: '#42F59B' },
    gilded_amber: { rock: '#4F4842', plinth: '#7B7369', iron: '#3F3B37', brass: '#E6B84C', crystal: '#D9862B', core: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aether_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const plinthH = 0.20 * S;
  const rPlinth = 0.74 * S;
  const rPlinthStep = 0.61 * S;
  const stepH = 0.08 * S;
  const rRockBed = 0.54 * S;
  const rockBedY = plinthH + 0.10 * S;
  const corePivotY = plinthH + stepH * 0.65;
  const spireH = crystalHeight * S;
  const rSpire = 0.22 * S;
  const rCollar = 0.64 * S;
  const collarY = plinthH + stepH + 0.025 * S;
  const L = strictLayout({
    S, plinthH, rPlinth, rPlinthStep, stepH, rRockBed, rockBedY,
    corePivotY, spireH, rSpire, rCollar, collarY, clusterCount,
    hasContainmentRing: hasContainmentRing ? 1 : 0
  });

  const matRock = makeMat('mat_ore_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_ore_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_ore_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_ore_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCrystal = makeMat('mat_ore_crystal', 'primary_surface', {
    color: pal.crystal,
    roughness: 0.14,
    metalness: 0.18,
    hdrClearcoat: 0.55,
    hdrClearcoatRoughness: 0.12,
    emissive: pal.crystal,
    emissiveIntensity: nightMode ? 0.34 : 0.08,
    dayEmissive: pal.crystal,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.crystal,
    nightEmissiveIntensity: 0.34
  });
  const matCore = makeMat('mat_ore_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_ore_rock) matByName.mat_ore_rock.color.set(p.rock);
    if (matByName.mat_ore_plinth) matByName.mat_ore_plinth.color.set(p.plinth);
    if (matByName.mat_ore_iron) matByName.mat_ore_iron.color.set(p.iron);
    if (matByName.mat_ore_brass) matByName.mat_ore_brass.color.set(p.brass);
    if (matByName.mat_ore_crystal) {
      matByName.mat_ore_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_ore_crystal, p.crystal, 0.08);
      setNightEmissive(matByName.mat_ore_crystal, p.crystal, 0.34);
    }
    if (matByName.mat_ore_core) {
      matByName.mat_ore_core.color.set(cHex);
      setDayEmissive(matByName.mat_ore_core, cHex, 0.28);
      setNightEmissive(matByName.mat_ore_core, cHex, 1.50);
    }
  });

  const plinthGroup = new THREE.Group();
  plinthGroup.name = 'plinth_assembly';
  animGroup.add(plinthGroup);

  const octPts = [];
  const stepPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    stepPts.push([Math.cos(a) * L.rPlinthStep, Math.sin(a) * L.rPlinthStep]);
  }

  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2
  }), 0.16);
  const plinthMesh = markNamedPart(makeMesh('ore_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stepPts, L.stepH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
  }), 0.16);
  const stepMesh = markNamedPart(makeMesh('ore_plinth_step', stepGeo, matRock));
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5 - 0.008 * S, 0);
  plinthGroup.add(stepMesh);
  stepGeo.dispose();

  const rockBedGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rRockBed, {
    wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.5, scaleX: 1.06, scaleY: 0.44, scaleZ: 1.02, seed: 19
  })), 0.18);
  const rockBedMesh = markNamedPart(makeMesh('ore_rock_bed', rockBedGeo, matRock));
  rockBedMesh.position.set(0, L.rockBedY, 0);
  plinthGroup.add(rockBedMesh);
  rockBedGeo.dispose();

  const boulderDefs = [
    { ang: 0.65, dist: 0.44, rad: 0.17, sy: 0.72, seed: 31 },
    { ang: 2.25, dist: 0.47, rad: 0.15, sy: 0.68, seed: 47 },
    { ang: 3.85, dist: 0.42, rad: 0.19, sy: 0.78, seed: 63 },
    { ang: 5.35, dist: 0.46, rad: 0.14, sy: 0.64, seed: 79 }
  ];
  for (let i = 0; i < boulderDefs.length; i++) {
    const bd = boulderDefs[i];
    const rB = bd.rad * S;
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rB, {
      wSeg: 8, hSeg: 6, amp: 0.20, freq: 2.8, scaleX: 1.12, scaleY: bd.sy, scaleZ: 0.94, seed: bd.seed
    })), 0.18);
    const bMesh = makeMesh(`ore_boulder_${i + 1}`, bGeo, matRock);
    bMesh.position.set(
      Math.cos(bd.ang) * bd.dist * S,
      L.plinthH + rB * bd.sy * 0.52,
      Math.sin(bd.ang) * bd.dist * S
    );
    bMesh.rotation.set((rand() - 0.5) * 0.18, bd.ang, (rand() - 0.5) * 0.18);
    plinthGroup.add(bMesh);
    bGeo.dispose();
  }

  const nuggetGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.055 * S, 0)), 0.20);
  const nuggetSpots = [
    [0.34, L.plinthH + 0.15, 0.24],
    [-0.36, L.plinthH + 0.17, 0.18],
    [-0.14, L.plinthH + 0.19, -0.38]
  ];
  for (let i = 0; i < nuggetSpots.length; i++) {
    const [nx, ny, nz] = nuggetSpots[i];
    const nug = makeMesh(`ore_nugget_${i + 1}`, nuggetGeo, matBrass);
    nug.position.set(nx * S, ny, nz * S);
    nug.rotation.set(0.4 * (i + 1), 0.9 * (i + 1), 0.25 * i);
    plinthGroup.add(nug);
  }
  nuggetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.13 * S, 0.036 * S, 0.008 * S, 1, 2.8), 0.18);
  const plaqueFront = markNamedPart(makeMesh('arena_plaque_front', plaqueGeo, matIron));
  plaqueFront.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.924);
  plinthGroup.add(plaqueFront);

  const plaqueBack = markNamedPart(makeMesh('arena_plaque_back', plaqueGeo, matIron));
  plaqueBack.position.set(0, L.plinthH * 0.52, -L.rPlinth * 0.924);
  plinthGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#252B34',
      primaryColor: '#D4A24C',
      accentColor: coreHex,
      transparentBg: false
    });
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORE-01', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.25,
    transparent: false,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  mountSurfaceDecal('arena_rune_decal_front', plaqueFront, matRuneDecal, [0.21 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });
  mountSurfaceDecal('arena_rune_decal_back', plaqueBack, matRuneDecal, [0.21 * S, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.corePivotY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-20, 20] }
  }));

  const heroSpirePts = [
    [0, 0],
    [L.rSpire * 0.78, 0],
    [L.rSpire * 0.96, L.spireH * 0.14],
    [L.rSpire * 1.10, L.spireH * 0.44],
    [L.rSpire * 0.88, L.spireH * 0.74],
    [L.rSpire * 0.38, L.spireH * 0.91],
    [0, L.spireH]
  ];
  const heroSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(heroSpirePts, 6)), 0.26);
  const heroSpire = markNamedPart(makeMesh('crystal_hero_spire', heroSpireGeo, matCrystal));
  heroSpire.rotation.set(0.05, 0.28, -0.04);
  corePivot.add(heroSpire);
  heroSpireGeo.dispose();

  const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSpire * 0.56, 0)), 0.22);
  const coreHeart = markNamedPart(makeMesh('crystal_core_heart', coreHeartGeo, matCore, false));
  coreHeart.position.set(0.02 * S, L.spireH * 0.46, L.rSpire * 0.72);
  coreHeart.scale.set(0.58, 1.35, 0.42);
  corePivot.add(coreHeart);

  const coreHeartBack = makeMesh('crystal_core_heart_back', coreHeartGeo, matCore, false);
  coreHeartBack.position.set(-0.02 * S, L.spireH * 0.40, -L.rSpire * 0.70);
  coreHeartBack.scale.set(0.52, 1.15, 0.38);
  corePivot.add(coreHeartBack);
  coreHeartGeo.dispose();

  const crownBandPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.28;
    crownBandPts.push([Math.cos(a) * L.rSpire * 1.04, L.spireH * 0.22, Math.sin(a) * L.rSpire * 1.04]);
  }
  const crownBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownBandPts, 0.024 * S, 18, 6, {
    closed: true, profile: 'd_trim'
  }), 0.18);
  const crownBand = makeMesh('crystal_root_band', crownBandGeo, matBrass);
  corePivot.add(crownBand);
  crownBandGeo.dispose();

  const shardSpecs = [
    { az: 0.35,  dist: 0.21, hFrac: 0.64, rFrac: 0.62, tilt: 0.34, yaw: 0.4 },
    { az: 1.55,  dist: 0.24, hFrac: 0.54, rFrac: 0.56, tilt: 0.42, yaw: 1.1 },
    { az: 2.75,  dist: 0.20, hFrac: 0.70, rFrac: 0.66, tilt: 0.28, yaw: 2.0 },
    { az: 3.95,  dist: 0.25, hFrac: 0.48, rFrac: 0.52, tilt: 0.46, yaw: 0.8 },
    { az: 5.05,  dist: 0.22, hFrac: 0.58, rFrac: 0.58, tilt: 0.38, yaw: 1.7 },
    { az: 0.95,  dist: 0.31, hFrac: 0.40, rFrac: 0.44, tilt: 0.54, yaw: 2.5 },
    { az: 4.50,  dist: 0.30, hFrac: 0.44, rFrac: 0.46, tilt: 0.50, yaw: 0.2 }
  ];

  for (let i = 0; i < L.clusterCount; i++) {
    const sp = shardSpecs[i];
    const shH = L.spireH * sp.hFrac;
    const rSh = L.rSpire * sp.rFrac;
    const shPts = [
      [0, 0],
      [rSh * 0.80, 0],
      [rSh * 1.04, shH * 0.40],
      [rSh * 0.84, shH * 0.74],
      [0, shH]
    ];
    const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(shPts, 6)), 0.24);
    const shMesh = makeMesh(`crystal_shard_${i + 1}`, shGeo, matCrystal);
    const ox = Math.cos(sp.az) * sp.dist * S;
    const oz = Math.sin(sp.az) * sp.dist * S;
    shMesh.position.set(ox, 0.02 * S, oz);
    shMesh.rotation.set(Math.sin(sp.az) * sp.tilt, sp.yaw, -Math.cos(sp.az) * sp.tilt);
    corePivot.add(shMesh);
    shGeo.dispose();
  }

  if (hasContainmentRing) {
    const ringPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      ringPts.push([Math.cos(a) * L.rCollar, L.collarY, Math.sin(a) * L.rCollar]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, 0.036 * S, 24, 8, {
      closed: true, profile: 'strap', aspect: 1.35, normalHint: [0, 1, 0]
    }), 0.20);
    const collarMesh = markNamedPart(makeMesh('arena_containment_collar', collarGeo, matIron));
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.14 * S, 0.014 * S, 1, 2.8), 0.18);
    const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const runePipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)), 0.20);

    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI / 4;
      const cx = Math.cos(ang) * L.rCollar;
      const cz = Math.sin(ang) * L.rCollar;

      const clampBlock = markNamedPart(makeMesh(`arena_clamp_${c + 1}`, clampBaseGeo, matIron));
      clampBlock.position.set(cx, L.collarY - 0.02 * S, cz);
      clampBlock.rotation.y = -ang + Math.PI / 2;
      animGroup.add(clampBlock);

      const pOuter = [Math.cos(ang) * (L.rCollar - 0.01 * S), L.collarY + 0.04 * S, Math.sin(ang) * (L.rCollar - 0.01 * S)];
      const pInner = [Math.cos(ang) * (L.rSpire * 1.15), L.corePivotY + L.spireH * 0.28, Math.sin(ang) * (L.rSpire * 1.15)];
      makeStrutBetween(`arena_clamp_claw_${c + 1}`, pOuter, pInner, [0.026 * S, 0.018 * S], matBrass, {
        embed: 0.022 * S,
        radialSeg: 6,
        parent: animGroup
      });

      const rivet = makeMesh(`arena_clamp_rivet_${c + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(ang) * (L.rCollar + 0.068 * S), L.collarY - 0.01 * S, Math.sin(ang) * (L.rCollar + 0.068 * S));
      animGroup.add(rivet);

      const pip = makeMesh(`arena_clamp_rune_${c + 1}`, runePipGeo, matCore, false);
      pip.position.set(Math.cos(ang) * (L.rCollar + 0.01 * S), L.collarY + 0.062 * S, Math.sin(ang) * (L.rCollar + 0.01 * S));
      animGroup.add(pip);
    }

    const postX = -L.rCollar * 0.88;
    const postZ = -L.rCollar * 0.42;
    const postTopY = L.collarY + 0.56 * S;
    makeStrutBetween('arena_beacon_post', [postX, L.plinthH * 0.5, postZ], [postX * 0.94, postTopY, postZ * 0.94], [0.032 * S, 0.022 * S], matIron, {
      embed: 0.02 * S,
      radialSeg: 8,
      parent: animGroup
    });
    const beaconCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.088 * S, 0.012 * S, 1, 2.8), 0.18);
    const beaconCap = markNamedPart(makeMesh('arena_beacon_head', beaconCapGeo, matBrass));
    beaconCap.position.set(postX * 0.94, postTopY, postZ * 0.94);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const beaconGem = makeMesh('arena_beacon_gem', runePipGeo, matCore, false);
    beaconGem.position.set(postX * 0.94, postTopY + 0.062 * S, postZ * 0.94);
    beaconGem.scale.set(1.2, 1.5, 1.2);
    animGroup.add(beaconGem);

    clampBaseGeo.dispose();
    rivetGeo.dispose();
    runePipGeo.dispose();
  }

  addSocket('top_stack', corePivot, [0, L.spireH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rPlinth * 0.62, L.plinthH, L.rPlinth * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rPlinth * 0.62, L.plinthH, L.rPlinth * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_crystal_cluster',
    type: 'capsule',
    parentNode: corePivot,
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