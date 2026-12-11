// Asset: quarried_stone_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized quarried ashlar stone block with split-face reliefs, iron plug-and-feather wedges,
// mineral vein accent, optional forged hoist harness, and optional oak transport skids.

export const meta = {
  id: 'quarried_stone_block',
  name: 'Quarried Stone Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'crafting_material', 'hoistable_load', 'customizable_colorway'],
  sceneTags: ['quarry', 'stone', 'block', 'masonry', 'crafting', 'resource', 'construction', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the quarried stone block for stacking crates, lanterns, or masonry tools',
    slot_1: 'Upper hoist shackle anchor for crane hooks or lifting chains',
    slot_2: 'Front face inspection anchor for tags, chalk marks, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_quarry',
      options: ['granite_quarry', 'sandstone_obelisk', 'basalt_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.40,
      step: 0.05
    },
    hasHoistRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTimberSkid: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rigged Granite Block',
      values: { colorway: 'granite_quarry', accentColor: '', blockWidth: 1.08, hasHoistRig: true, hasTimberSkid: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Cut Stone',
      values: { colorway: 'granite_quarry', accentColor: '', blockWidth: 0.80, hasHoistRig: false, hasTimberSkid: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Monumental Sandstone Slab',
      values: { colorway: 'sandstone_obelisk', accentColor: '', blockWidth: 1.40, hasHoistRig: true, hasTimberSkid: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Runed Basalt Vein',
      values: { colorway: 'basalt_obsidian', accentColor: '#00E5FF', blockWidth: 1.10, hasHoistRig: true, hasTimberSkid: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hoist-Ready Sandstone',
      values: { colorway: 'sandstone_obelisk', accentColor: '#FF9E2C', blockWidth: 1.25, hasHoistRig: true, hasTimberSkid: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mason_chisel_mallet_kit',
    'timber_quarry_pallet',
    'iron_stone_hoist_tripod',
    'cut_flagstone_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_quarry', 'sandstone_obelisk', 'basalt_obsidian'], 'granite_quarry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.80, 1.40, 1.08);
  const hasHoistRig = options.hasHoistRig !== undefined ? Boolean(options.hasHoistRig) : true;
  const hasTimberSkid = options.hasTimberSkid !== undefined ? Boolean(options.hasTimberSkid) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasHoistRig, hasTimberSkid, nightMode, scale: scaleVal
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
    granite_quarry:    { stone: '#838B96', stoneDark: '#5E6672', wood: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', crystal: '#FF9E2C' },
    sandstone_obelisk: { stone: '#C9A875', stoneDark: '#9E7D4E', wood: '#7D5330', iron: '#44413E', brass: '#E0AE4F', crystal: '#FF9E2C' },
    basalt_obsidian:   { stone: '#49505B', stoneDark: '#303640', wood: '#6A472B', iron: '#2A3038', brass: '#C49A4A', crystal: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_quarry;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.62 * S;
  const blockD = 0.72 * S;
  const runnerH = 0.085 * S;
  const runnerW = 0.115 * S;
  const sleeperH = 0.052 * S;
  const sleeperD = 0.11 * S;
  const skidTotalH = runnerH + sleeperH;
  const baseY = hasTimberSkid ? skidTotalH - 0.008 * S : 0;
  const blockCenterY = baseY + blockH * 0.5;
  const blockTopY = baseY + blockH;
  const strapX = blockW * 0.31;
  const strapW = 0.062 * S;
  const strapThick = 0.014 * S;
  const hoistTopOffset = 0.14 * S;

  const L = strictLayout({
    S, blockW, blockH, blockD,
    runnerH, runnerW, sleeperH, sleeperD, skidTotalH,
    baseY, blockCenterY, blockTopY,
    strapX, strapW, strapThick, hoistTopOffset,
    hasHoistRig, hasTimberSkid
  });

  const matStone = makeMat('mat_quarry_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_quarry_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_quarry_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_quarry_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_quarry_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCrystal = makeMat('mat_quarry_crystal', 'emissive_core', {
    color: crystalHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: crystalHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_quarry;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_quarry_stone) matByName.mat_quarry_stone.color.set(p.stone);
    if (matByName.mat_quarry_stone_dark) matByName.mat_quarry_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_quarry_wood) matByName.mat_quarry_wood.color.set(p.wood);
    if (matByName.mat_quarry_iron) matByName.mat_quarry_iron.color.set(p.iron);
    if (matByName.mat_quarry_brass) matByName.mat_quarry_brass.color.set(p.brass);
    if (matByName.mat_quarry_crystal) {
      matByName.mat_quarry_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_quarry_crystal, cHex, 0.16);
      setNightEmissive(matByName.mat_quarry_crystal, cHex, 1.35);
    }
  });

  // 1. Optional Timber Quarry Skid / Pallet
  let skidGroup = null;
  if (L.hasTimberSkid) {
    skidGroup = markNamedPart(makeGroup('timber_skid_group'));
    animGroup.add(skidGroup);

    const runnerLen = L.blockD + 0.22 * S;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW, L.runnerH, runnerLen, 0.014 * S, { segments: 2, smoothness: 2.35 }));
    const runnerOffsetX = L.blockW * 0.34;
    for (const [idx, sx] of [-1, 1].entries()) {
      const runner = markNamedPart(makeMesh(`skid_runner_${idx === 0 ? 'r' : 'l'}`, runnerGeo, matWood));
      runner.position.set(sx * runnerOffsetX, L.runnerH * 0.5, 0);
      skidGroup.add(runner);
    }
    runnerGeo.dispose();

    const sleeperW = L.blockW + 0.14 * S;
    const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(sleeperW, L.sleeperH, L.sleeperD, 0.011 * S, { segments: 2, smoothness: 2.35 }));
    const sleeperZList = [-L.blockD * 0.34, 0, L.blockD * 0.34];
    for (const [idx, sz] of sleeperZList.entries()) {
      const sleeper = makeMesh(`skid_sleeper_${idx + 1}`, sleeperGeo, matWood);
      sleeper.position.set(0, L.runnerH + L.sleeperH * 0.5, sz);
      sleeper.rotation.y = (rand() - 0.5) * 0.025;
      skidGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.045 * S, 0], [0.055 * S, 0], [-0.045 * S, 0.068 * S]],
      0.075 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const chock = makeMesh(`skid_chock_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matWood);
        chock.position.set(sx * (L.blockW * 0.5 + 0.022 * S), L.skidTotalH - 0.006 * S, sz * L.blockD * 0.34);
        chock.rotation.y = sx > 0 ? 0 : Math.PI;
        skidGroup.add(chock);

        const bolt = makeMesh(`skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
        bolt.position.set(sx * runnerOffsetX, L.skidTotalH + 0.003 * S, sz * L.blockD * 0.34);
        skidGroup.add(bolt);
      }
    }
    chockGeo.dispose();
    boltGeo.dispose();
  }

  // 2. Primary Hero Quarried Stone Block
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.042 * S, {
    segments: 2,
    smoothness: 2.30,
    taper: 0.965
  }), 0.14);
  const blockMesh = markNamedPart(makeMesh('stone_block_core', blockGeo, matStone));
  blockMesh.position.set(0, L.blockCenterY, 0);
  animGroup.add(blockMesh);
  blockGeo.dispose();

  // Dressed-stone split-face relief ledges (side cheeks, lower front/back plinths, top cap terraces)
  const topLedgeW = L.blockW * 0.38;
  const topLedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(topLedgeW, 0.032 * S, L.blockD * 0.72, 0.014 * S, { segments: 1, smoothness: 2.2 })), 0.16);
  const topLedgeL = markNamedPart(makeMesh('stone_top_ledge_l', topLedgeGeo, matStone));
  topLedgeL.position.set(L.blockW * 0.24, L.blockTopY + 0.004 * S, 0.02 * S);
  topLedgeL.rotation.set(0.012, 0.025, -0.018);
  animGroup.add(topLedgeL);

  const topLedgeR = markNamedPart(makeMesh('stone_top_ledge_r', topLedgeGeo, matStoneDark));
  topLedgeR.position.set(-L.blockW * 0.24, L.blockTopY + 0.002 * S, -0.025 * S);
  topLedgeR.rotation.set(-0.015, -0.02, 0.014);
  animGroup.add(topLedgeR);
  topLedgeGeo.dispose();

  const sideCheekUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, L.blockH * 0.34, L.blockD * 0.56, 0.012 * S, { segments: 1, smoothness: 2.2 })), 0.16);
  const sideCheekLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.038 * S, L.blockH * 0.32, L.blockD * 0.64, 0.012 * S, { segments: 1, smoothness: 2.2 })), 0.16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upperCheek = makeMesh(`stone_cheek_upper_${tag}`, sideCheekUpperGeo, matStone);
    upperCheek.position.set(sx * (L.blockW * 0.5 - 0.006 * S), L.baseY + L.blockH * 0.68, sx * 0.03 * S);
    upperCheek.rotation.set((rand() - 0.5) * 0.04, 0, sx * 0.025);
    animGroup.add(upperCheek);

    const lowerCheek = makeMesh(`stone_cheek_lower_${tag}`, sideCheekLowerGeo, matStoneDark);
    lowerCheek.position.set(sx * (L.blockW * 0.5 - 0.004 * S), L.baseY + L.blockH * 0.26, -sx * 0.025 * S);
    lowerCheek.rotation.set((rand() - 0.5) * 0.04, 0, -sx * 0.02);
    animGroup.add(lowerCheek);
  }
  sideCheekUpperGeo.dispose();
  sideCheekLowerGeo.dispose();

  // Lower plinth strips on +Z and -Z (positioned low so front/back decals stay 100% unobstructed)
  const fbPlinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.blockW * 0.44, L.blockH * 0.22, 0.034 * S, 0.011 * S, { segments: 1, smoothness: 2.2 })), 0.16);
  for (const [idx, sz] of [1, -1].entries()) {
    const fbPlinth = makeMesh(`stone_plinth_${idx === 0 ? 'front' : 'back'}`, fbPlinthGeo, matStoneDark);
    fbPlinth.position.set(0, L.baseY + L.blockH * 0.17, sz * (L.blockD * 0.5 - 0.004 * S));
    fbPlinth.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(fbPlinth);
  }
  fbPlinthGeo.dispose();

  // 3. Quarry Split-Seam & Driven Iron Plug-and-Feather Splitting Wedges (Top Detail)
  const seamGeo = makeRoundedBox(0.036 * S, 0.024 * S, L.blockD * 0.68, 0.008 * S, { segments: 1, smoothness: 2.4 });
  const seamMesh = markNamedPart(makeMesh('stone_split_seam', seamGeo, matStoneDark));
  seamMesh.position.set(0.03 * S, L.blockTopY + 0.002 * S, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.078 * S], [0.022 * S, 0.078 * S], [0.011 * S, 0], [-0.011 * S, 0]],
    0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const collarGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.016 * S, 8);
  const wedgeZOffsets = [-L.blockD * 0.24, 0.02 * S, L.blockD * 0.24];
  for (const [wi, wz] of wedgeZOffsets.entries()) {
    const wMesh = markNamedPart(makeMesh(`quarry_wedge_${wi + 1}`, wedgeGeo, matIron));
    wMesh.position.set(0.03 * S, L.blockTopY - 0.012 * S, wz);
    wMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.15, (rand() - 0.5) * 0.10);
    animGroup.add(wMesh);

    const wCollar = makeMesh(`quarry_wedge_collar_${wi + 1}`, collarGeo, matBrass);
    wCollar.position.set(0.03 * S, L.blockTopY + 0.008 * S, wz);
    animGroup.add(wCollar);
  }
  wedgeGeo.dispose();
  collarGeo.dispose();

  // 4. Asymmetric Mineral Crystal Vein Accent (Front-Right Upper Shoulder · Night Affordance)
  const rCrystal = 0.042 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)), 0.18);
  const crystalSpecs = [
    [1, L.blockW * 0.44, L.baseY + L.blockH * 0.78, L.blockD * 0.36, 1.0, 0.35, 0.4, -0.45],
    [2, L.blockW * 0.46, L.baseY + L.blockH * 0.70, L.blockD * 0.31, 0.72, -0.25, 0.9, -0.65],
    [3, L.blockW * 0.41, L.baseY + L.blockH * 0.84, L.blockD * 0.38, 0.58, 0.55, -0.3, -0.25]
  ];
  for (const [ci, cx, cy, cz, cScale, rx, ry, rz] of crystalSpecs) {
    const cMesh = markNamedPart(makeMesh(`mineral_vein_${ci}`, crystalGeo, matCrystal, false));
    cMesh.position.set(cx, cy, cz);
    cMesh.scale.set(cScale * 0.85, cScale * 1.45, cScale * 0.85);
    cMesh.rotation.set(rx, ry, rz);
    animGroup.add(cMesh);
  }
  crystalGeo.dispose();

  // 5. Chiseled Quarry Offcut Chips Resting at Base Corners
  const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.055 * S, 0.095 * S, 0.012 * S, { segments: 1, smoothness: 2.1 })), 0.14);
  const chip1 = makeMesh('stone_chip_1', chipGeo, matStoneDark);
  chip1.position.set(-L.blockW * 0.46, 0.027 * S, L.blockD * 0.52);
  chip1.rotation.set(0, 0.42, 0);
  animGroup.add(chip1);

  const chip2 = makeMesh('stone_chip_2', chipGeo, matStone);
  chip2.position.set(L.blockW * 0.44, 0.022 * S, -L.blockD * 0.51);
  chip2.scale.set(0.82, 0.80, 0.78);
  chip2.rotation.set(0, -0.55, 0);
  animGroup.add(chip2);
  chipGeo.dispose();

  // 6. Optional Forged-Iron Hoist Harness, Corner Bumper Guards & Lifting Shackle
  if (L.hasHoistRig) {
    const hoistGroup = markNamedPart(makeGroup('hoist_rig_group'));
    animGroup.add(hoistGroup);

    const strapHalfH = L.blockH * 0.5 + 0.012 * S;
    const strapHalfD = L.blockD * 0.5 + 0.012 * S;
    const strapLoopPts = [
      [0, -strapHalfH, -strapHalfD],
      [0,  strapHalfH, -strapHalfD],
      [0,  strapHalfH,  strapHalfD],
      [0, -strapHalfH,  strapHalfD]
    ];
    const strapGeo = bakeConvexEdgeHighlight(makeTaperedTube(strapLoopPts, L.strapW * 0.5, 24, 8, {
      closed: true,
      profile: 'strap',
      aspect: L.strapThick / L.strapW,
      normalHint: [1, 0, 0]
    }));

    for (const [si, sx] of [-1, 1].entries()) {
      const strapMesh = markNamedPart(makeMesh(`hoist_strap_${si === 0 ? 'r' : 'l'}`, strapGeo, matIron));
      strapMesh.position.set(sx * L.strapX, L.blockCenterY, 0);
      hoistGroup.add(strapMesh);
    }
    strapGeo.dispose();

    // Top tie-bar bridging both hoist straps to the central lifting clevis
    const tieBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.strapX * 2 + L.strapW * 0.9, 0.024 * S, 0.088 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
    const tieBar = markNamedPart(makeMesh('hoist_top_tiebar', tieBarGeo, matIron));
    tieBar.position.set(0, L.blockTopY + 0.022 * S, 0);
    hoistGroup.add(tieBar);
    tieBarGeo.dispose();

    // Central Forged Lifting Clevis + Heavy Hoist Ring
    const clevisBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.036 * S, 0.11 * S, 0.010 * S, { segments: 1, smoothness: 2.4 }));
    const clevisBase = markNamedPart(makeMesh('hoist_clevis_base', clevisBaseGeo, matIron));
    clevisBase.position.set(0, L.blockTopY + 0.044 * S, 0);
    hoistGroup.add(clevisBase);
    clevisBaseGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.068 * S, 0.056 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
    for (const [ei, ex] of [-1, 1].entries()) {
      const ear = makeMesh(`hoist_clevis_ear_${ei === 0 ? 'r' : 'l'}`, earGeo, matIron);
      ear.position.set(ex * 0.036 * S, L.blockTopY + 0.082 * S, 0);
      hoistGroup.add(ear);
    }
    earGeo.dispose();

    const rPin = 0.014 * S;
    const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.115 * S, 8);
    const clevisPin = makeMesh('hoist_clevis_pin', pinGeo, matBrass);
    clevisPin.rotation.z = Math.PI * 0.5;
    clevisPin.position.set(0, L.blockTopY + 0.095 * S, 0);
    hoistGroup.add(clevisPin);
    pinGeo.dispose();

    const rRing = 0.064 * S;
    const liftRingGeo = new THREE.TorusGeometry(rRing, 0.016 * S, 10, 18);
    const liftRing = markNamedPart(makeMesh('hoist_lifting_ring', liftRingGeo, matBrass));
    liftRing.position.set(0, L.blockTopY + L.hoistTopOffset, 0);
    liftRing.rotation.x = 0.22;
    hoistGroup.add(liftRing);
    liftRingGeo.dispose();

    // 4 Corner Bumper Guards + Chunky 1.5x Domed Brass Rivets
    const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.13 * S, 0.072 * S, 0.012 * S, { segments: 1, smoothness: 2.5 }));
    const rRivet = 0.013 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const guard = makeMesh(`hoist_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matIron);
        guard.position.set(sx * (L.blockW * 0.5 - 0.016 * S), L.baseY + L.blockH * 0.50, sz * (L.blockD * 0.5 - 0.016 * S));
        hoistGroup.add(guard);

        const rivet = makeMesh(`hoist_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * L.strapX, L.baseY + L.blockH * 0.72, sz * (L.blockD * 0.5 + 0.018 * S));
        hoistGroup.add(rivet);

        const rivetBot = makeMesh(`hoist_rivet_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rivetBot.position.set(sx * L.strapX, L.baseY + L.blockH * 0.28, sz * (L.blockD * 0.5 + 0.018 * S));
        hoistGroup.add(rivetBot);
      }

      // Side drag rings
      const rDragRing = 0.044 * S;
      const dragRingGeo = new THREE.TorusGeometry(rDragRing, 0.011 * S, 8, 14);
      const dragRing = makeMesh(`hoist_side_ring_${sx > 0 ? 'l' : 'r'}`, dragRingGeo, matIron);
      dragRing.rotation.y = Math.PI * 0.5;
      dragRing.position.set(sx * (L.blockW * 0.5 + 0.022 * S), L.baseY + L.blockH * 0.48, 0);
      hoistGroup.add(dragRing);
      dragRingGeo.dispose();
    }
    cornerGuardGeo.dispose();
    rivetGeo.dispose();
  }

  // 7. Mason's Quarry Stencil Decals (Front +Z and Back -Z, Unobstructed Center Bay)
  const matFrontStamp = makeCanvasDecal('mat_quarry_front_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(240, 232, 212, 0.86)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = 'rgba(244, 236, 218, 0.90)';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Q-04', w * 0.5, h * 0.42, w - 72);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ASHLAR · 2.4T', w * 0.5, h * 0.72, w - 72);
  }, { width: 256, height: 192, roughness: 0.78, metalness: 0.04 });

  const stampW = Math.min(L.blockW * 0.38, 0.42 * S);
  const stampH = stampW * 0.72;
  mountSurfaceDecal('quarry_front_stamp', blockMesh, matFrontStamp, [stampW, stampH], {
    face: '+z',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_quarry_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 224, 198, 0.80)';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(235, 224, 198, 0.84)';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRADE A', w * 0.5, h * 0.60, w * 0.52);
  }, { width: 192, height: 192, roughness: 0.80, metalness: 0.04, clipCircle: true });

  const backBadgeSize = Math.min(L.blockW * 0.26, 0.28 * S);
  mountSurfaceDecal('quarry_back_stamp', blockMesh, matBackStamp, [backBadgeSize, backBadgeSize], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.055 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.blockTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.blockTopY + (L.hasHoistRig ? L.hoistTopOffset + 0.04 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.blockCenterY + 0.04 * S, L.blockD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(blockMesh, {
    name: 'col_stone_block',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (skidGroup) {
    addAutoCollider(skidGroup, {
      name: 'col_timber_skid',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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