// Asset: wooden_bird_feeder | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Cozy artisan post-mounted timber bird feeder with hinged shingled refill roof, recessed seed tray, and hanging solar lantern.

export const meta = {
  id: 'wooden_bird_feeder',
  name: 'Wooden Bird Feeder',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['garden', 'outdoor', 'wood', 'bird', 'feeder', 'cozy', 'camping', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside seed tray basin for birdseed refills or small nature pickups',
    slot_1: 'Front wooden perch rail for small songbirds or decorative props',
    top_stack: 'Apex of hinged gabled roof for stacking perched birds or small ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cedar',
      options: ['warm_cedar', 'cottage_sage', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.72,
      max: 1.32,
      step: 0.06
    },
    hasSideLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Cedar Garden Feeder',
      values: { colorway: 'warm_cedar', accentColor: '', postHeight: 1.02, hasSideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Nordic Seed Post',
      values: { colorway: 'nordic_pine', accentColor: '', postHeight: 0.72, hasSideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Cottage Gazebo Feeder',
      values: { colorway: 'cottage_sage', accentColor: '', postHeight: 1.32, hasSideLantern: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Twilight Lantern Feeder',
      values: { colorway: 'warm_cedar', accentColor: '#FF9E2C', postHeight: 1.08, hasSideLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Sage Feeder',
      values: { colorway: 'cottage_sage', accentColor: '#00E5FF', postHeight: 0.90, hasSideLantern: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_garden_bench',
    'stone_bird_bath',
    'hanging_camp_lantern',
    'rustic_wooden_mailbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cedar', 'cottage_sage', 'nordic_pine'], 'warm_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.72, 1.32, 1.02);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSideLantern, openAmount, nightMode, scale: scaleVal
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
    warm_cedar:   { wood: '#9C6B3F', trim: '#6E4726', shingle: '#5D4037', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', seed: '#E2C285', glow: '#FF9E2C' },
    cottage_sage: { wood: '#6B8E78', trim: '#F2E8D5', shingle: '#5C4636', stone: '#848A92', iron: '#384048', brass: '#D8AB54', seed: '#E5C687', glow: '#FFAE42' },
    nordic_pine:  { wood: '#C59B6D', trim: '#4F3824', shingle: '#3E4A52', stone: '#757D87', iron: '#343B44', brass: '#C99B48', seed: '#DFBE7E', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = 0.34 * S;
  const plinthH = 0.075 * S;
  const collarW = 0.20 * S;
  const collarH = 0.055 * S;
  const postW = 0.095 * S;
  const postH = postHeight * S;
  const trayBotY = plinthH + postH;
  const trayW = 0.48 * S;
  const trayH = 0.068 * S;
  const trayD = 0.42 * S;
  const trayTopY = trayBotY + trayH;
  const hopperW = 0.34 * S;
  const hopperH = 0.28 * S;
  const hopperD = 0.28 * S;
  const roofW = 0.56 * S;
  const roofD = 0.50 * S;
  const roofPitchH = 0.20 * S;
  const roofThick = 0.028 * S;
  const roofSag = 0.024 * S;
  const roofHingeY = trayTopY + hopperH;
  const roofHingeZ = -hopperD * 0.5;
  const rPerch = 0.011 * S;
  const rRivet = 0.009 * S;
  const rFinial = 0.020 * S;
  const rLantern = 0.058 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, collarW, collarH, postW, postH,
    trayBotY, trayW, trayH, trayD, trayTopY,
    hopperW, hopperH, hopperD,
    roofW, roofD, roofPitchH, roofThick, roofSag,
    roofHingeY, roofHingeZ, rPerch, rRivet, rFinial, rLantern,
    hasSideLantern
  });

  const matWood = makeMat('mat_feeder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_feeder_trim', 'wood_natural', {
    color: pal.trim, roughness: 0.68, metalness: 0.03, weathering: 'subtle'
  });
  const matShingle = makeMat('mat_feeder_shingle', 'secondary_trim', {
    color: pal.shingle, roughness: 0.78, metalness: 0.02, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matStone = makeMat('mat_feeder_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_feeder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_feeder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSeed = makeMat('mat_feeder_seed', 'primary_surface', {
    color: pal.seed, roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matSeedDark = makeMat('mat_feeder_seed_dark', 'secondary_trim', {
    color: '#3B3530', roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_feeder_glass', 'glass_clear', {
    color: '#D6F0FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_feeder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_feeder_wood) matByName.mat_feeder_wood.color.set(p.wood);
    if (matByName.mat_feeder_trim) matByName.mat_feeder_trim.color.set(p.trim);
    if (matByName.mat_feeder_shingle) matByName.mat_feeder_shingle.color.set(p.shingle);
    if (matByName.mat_feeder_stone) matByName.mat_feeder_stone.color.set(p.stone);
    if (matByName.mat_feeder_iron) matByName.mat_feeder_iron.color.set(p.iron);
    if (matByName.mat_feeder_brass) matByName.mat_feeder_brass.color.set(p.brass);
    if (matByName.mat_feeder_seed) matByName.mat_feeder_seed.color.set(p.seed);
    if (matByName.mat_feeder_glow) {
      matByName.mat_feeder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_feeder_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_feeder_glow, gHex, 1.45);
    }
  });

  // 1. Stone Plinth, Collar & Timber Post
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.016 * S, 2, L.smooth, 0.90));
  const plinthMesh = markNamedPart(makeMesh('feeder_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarW, 0.012 * S, 2, L.smooth, 0.86));
  const collarMesh = markNamedPart(makeMesh('feeder_base_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.45, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postW, 0.014 * S, 2, L.smooth, 0.93);
  const postMesh = markNamedPart(makeMesh('feeder_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const ironBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.036 * S, L.postW + 0.018 * S, 0.008 * S, 1, 2.8));
  const ironBandLow = makeMesh('feeder_post_band_low', ironBandGeo, matIron);
  ironBandLow.position.set(0, L.plinthH + L.collarH + 0.045 * S, 0);
  animGroup.add(ironBandLow);

  const ironBandHigh = makeMesh('feeder_post_band_high', ironBandGeo, matIron);
  ironBandHigh.position.set(0, L.trayBotY - 0.16 * S, 0);
  animGroup.add(ironBandHigh);
  ironBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const anchor = makeStrutBetween(
        `feeder_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.postW * 0.36), L.trayBotY - 0.155 * S, sz * (L.postW * 0.36)],
        [sx * (L.trayW * 0.34), L.trayBotY + 0.010 * S, sz * (L.trayD * 0.34)],
        [0.019 * S, 0.016 * S],
        matTrim,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      anchor.rotation.z += (rand() - 0.5) * 0.02;

      const rv = makeMesh(`feeder_band_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.postW * 0.5 + 0.010 * S), L.trayBotY - 0.16 * S, sz * (L.postW * 0.34));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 2. Recessed Seed Tray, Perches & Birdseed Mound
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.032 * S, L.trayH * 0.64, 0.011 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('feeder_seed_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayBotY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.018 * S, 0.020 * S, L.trayD + 0.018 * S, 0.008 * S, 1, 2.6));
  const trayTrim = makeMesh('feeder_tray_skirt', trayTrimGeo, matTrim);
  trayTrim.position.set(0, L.trayBotY + 0.012 * S, 0);
  animGroup.add(trayTrim);
  trayTrimGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, 0], [L.rPerch * 0.85, 0], [L.rPerch, 0.012 * S],
    [L.rPerch * 0.92, 0.068 * S], [L.rPerch * 1.15, 0.074 * S], [0, 0.082 * S]
  ], 10);
  const perchConfigs = [
    ['front_l', [-0.11 * S, L.trayBotY + L.trayH * 0.58, L.trayD * 0.5 - 0.016 * S], [Math.PI * 0.5, 0, 0]],
    ['front_r', [0.11 * S, L.trayBotY + L.trayH * 0.58, L.trayD * 0.5 - 0.016 * S], [Math.PI * 0.5, 0, 0]],
    ['back_c', [0, L.trayBotY + L.trayH * 0.58, -L.trayD * 0.5 + 0.016 * S], [-Math.PI * 0.5, 0, 0]],
    ['side_r', [-L.trayW * 0.5 + 0.016 * S, L.trayBotY + L.trayH * 0.58, 0], [0, 0, Math.PI * 0.5]]
  ];
  for (const [pTag, pPos, pRot] of perchConfigs) {
    const pMesh = makeMesh(`feeder_perch_${pTag}`, perchGeo, matTrim);
    pMesh.position.set(pPos[0], pPos[1], pPos[2]);
    pMesh.rotation.set(pRot[0], pRot[1], pRot[2]);
    animGroup.add(pMesh);
  }
  perchGeo.dispose();

  const seedMoundGeo = makeSmoothBlob(L.trayW * 0.30, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.4, scaleX: 1.28, scaleY: 0.24, scaleZ: 1.08, seed: 19
  });
  const seedMound = markNamedPart(makeMesh('feeder_seed_mound', seedMoundGeo, matSeed));
  seedMound.position.set(0, L.trayBotY + L.trayH * 0.52, 0);
  animGroup.add(seedMound);
  seedMoundGeo.dispose();

  const kernelGeo = makeSmoothBlob(0.010 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.7, scaleY: 0.55, scaleZ: 1.35, seed: 4 });
  const kernelCoords = [
    [-0.14, 0.11], [0.13, 0.12], [-0.06, 0.14], [0.05, -0.13], [-0.15, -0.08], [0.16, -0.06]
  ];
  for (const [ki, [kx, kz]] of kernelCoords.entries()) {
    const kMesh = makeMesh(`feeder_seed_kernel_${ki + 1}`, kernelGeo, matSeedDark, false);
    kMesh.position.set(kx * S, L.trayBotY + L.trayH * 0.76, kz * S);
    kMesh.rotation.set(0.2 * ki, 0.8 * ki, 0.15 * ki);
    animGroup.add(kMesh);
  }
  kernelGeo.dispose();

  // Front Plaque Decal
  const matPlaqueDecal = makeCanvasDecal('mat_feeder_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEED BAR', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.58, metalness: 0.08 });
  mountSurfaceDecal('feeder_front_plaque', trayMesh, matPlaqueDecal, [0.15 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Central Seed Hopper, Timber Corner Posts & Clear Viewing Panes
  const cornerPostGeo = makeRoundedBox(0.036 * S, L.hopperH + 0.036 * S, 0.036 * S, 0.008 * S, 2, L.smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cp = makeMesh(`feeder_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTrim);
      cp.position.set(sx * (L.hopperW * 0.5 - 0.018 * S), L.trayTopY + L.hopperH * 0.5 - 0.012 * S, sz * (L.hopperD * 0.5 - 0.018 * S));
      animGroup.add(cp);
    }
  }
  cornerPostGeo.dispose();

  const sideWallGeo = makeRoundedBox(0.022 * S, L.hopperH - 0.012 * S, L.hopperD - 0.046 * S, 0.006 * S, 1, 2.4);
  const battenGeo = makeRoundedBox(0.012 * S, 0.022 * S, L.hopperD - 0.052 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sw = makeMesh(`feeder_hopper_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matWood);
    sw.position.set(sx * (L.hopperW * 0.5 - 0.018 * S), L.trayTopY + L.hopperH * 0.5, 0);
    animGroup.add(sw);

    for (const [bi, byFrac] of [[1, 0.28], [2, 0.68]]) {
      const bt = makeMesh(`feeder_wall_batten_${sx > 0 ? 'l' : 'r'}_${bi}`, battenGeo, matTrim);
      bt.position.set(sx * (L.hopperW * 0.5 - 0.003 * S), L.trayTopY + L.hopperH * byFrac, 0);
      animGroup.add(bt);
    }
  }
  sideWallGeo.dispose(); battenGeo.dispose();

  const seedColGeo = makeRoundedBox(L.hopperW - 0.072 * S, L.hopperH * 0.68, L.hopperD - 0.072 * S, 0.014 * S, 2, 2.2);
  const seedCol = markNamedPart(makeMesh('feeder_hopper_seeds', seedColGeo, matSeed));
  seedCol.position.set(0, L.trayBotY + L.trayH * 0.55 + L.hopperH * 0.34, 0);
  animGroup.add(seedCol);
  seedColGeo.dispose();

  const glassGeo = makeRoundedBox(L.hopperW - 0.048 * S, L.hopperH - 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.0);
  const sillBarGeo = makeRoundedBox(L.hopperW - 0.044 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const gl = makeMesh(`feeder_hopper_glass_${sz > 0 ? 'f' : 'b'}`, glassGeo, matGlass, false);
    gl.position.set(0, L.trayTopY + L.hopperH * 0.54, sz * (L.hopperD * 0.5 - 0.018 * S));
    animGroup.add(gl);

    const topRail = makeMesh(`feeder_hopper_rail_${sz > 0 ? 'f' : 'b'}`, sillBarGeo, matTrim);
    topRail.position.set(0, L.roofHingeY - 0.012 * S, sz * (L.hopperD * 0.5 - 0.018 * S));
    animGroup.add(topRail);
  }
  glassGeo.dispose(); sillBarGeo.dispose();

  // Rear Brass/Iron Hinge Knuckles (Back-3/4 Polish)
  const knuckleGeo = makeLatheProfile([
    [0, -0.020 * S], [0.012 * S, -0.020 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.058 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`feeder_rear_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.rotation.z = Math.PI * 0.5;
    kn.position.set(sx * (L.hopperW * 0.28), L.roofHingeY, L.roofHingeZ - 0.006 * S);
    animGroup.add(kn);

    const strap = makeMesh(`feeder_rear_strap_${sx > 0 ? 'l' : 'r'}`, hingeStrapGeo, matIron);
    strap.position.set(sx * (L.hopperW * 0.28), L.roofHingeY - 0.032 * S, L.roofHingeZ - 0.006 * S);
    animGroup.add(strap);
  }
  knuckleGeo.dispose(); hingeStrapGeo.dispose();

  // 4. Optional Asymmetric Side Shepherd's Hook & Hanging Solar Lantern
  if (L.hasSideLantern) {
    const hookPts = [
      [L.postW * 0.35, L.trayBotY - 0.16 * S, 0],
      [L.postW * 0.5 + 0.08 * S, L.trayBotY - 0.14 * S, 0],
      [L.postW * 0.5 + 0.18 * S, L.trayBotY - 0.09 * S, 0],
      [L.postW * 0.5 + 0.22 * S, L.trayBotY - 0.13 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('feeder_lantern_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lx = L.postW * 0.5 + 0.215 * S;
    const lyTop = L.trayBotY - 0.135 * S;

    const ringMesh = makeMesh('feeder_lantern_ring', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12), matBrass);
    ringMesh.position.set(lx, lyTop - 0.012 * S, 0);
    animGroup.add(ringMesh);

    const capGeo = makeLatheProfile([
      [0, 0.032 * S], [0.018 * S, 0.028 * S], [L.rLantern * 1.12, 0.004 * S],
      [L.rLantern * 1.15, -0.006 * S], [0, -0.006 * S]
    ], 12);
    const capMesh = markNamedPart(makeMesh('feeder_lantern_cap', capGeo, matBrass));
    capMesh.position.set(lx, lyTop - 0.048 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.72, 0.004 * S], [L.rLantern * 0.92, 0.045 * S],
      [L.rLantern * 0.80, 0.095 * S], [0, 0.098 * S]
    ], 12);
    const globeMesh = makeMesh('feeder_lantern_glass', globeGeo, matGlass, false);
    globeMesh.position.set(lx, lyTop - 0.146 * S, 0);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.010 * S], [0.022 * S, 0.032 * S], [0.012 * S, 0.052 * S], [0, 0.058 * S]
    ], 10);
    const bulbMesh = makeMesh('feeder_lantern_bulb', bulbGeo, matGlow, false);
    bulbMesh.position.set(lx, lyTop - 0.125 * S, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, -0.014 * S], [0.022 * S, -0.010 * S], [L.rLantern * 0.88, 0.002 * S],
      [L.rLantern * 0.84, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const lBaseMesh = makeMesh('feeder_lantern_base', lBaseGeo, matBrass);
    lBaseMesh.position.set(lx, lyTop - 0.152 * S, 0);
    animGroup.add(lBaseMesh);
    lBaseGeo.dispose();
  }

  // 5. Hinged Gabled Shingled Roof Lid (Zeroed Rest Pose at Rear Eave)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.roofHingeY, L.roofHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('feeder_roof_lid', roofGeo, matShingle));
  roofMesh.position.set(0, 0, L.hopperD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const ridgeApexY = evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.020 * S, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.4));
  const ridgeCap = markNamedPart(makeMesh('feeder_ridge_cap', ridgeCapGeo, matTrim));
  ridgeCap.position.set(0, ridgeApexY + L.roofThick * 0.42, L.hopperD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeCapGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [L.rFinial * 0.82, 0.004 * S], [L.rFinial * 0.55, 0.022 * S],
    [L.rFinial, 0.042 * S], [L.rFinial * 0.45, 0.062 * S], [0, 0.072 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`feeder_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.44), ridgeApexY + L.roofThick * 0.85, L.hopperD * 0.5);
    lidOffset.add(fin);
  }
  finialGeo.dispose();

  const topLoop = makeMesh('feeder_roof_ring', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14), matBrass);
  topLoop.position.set(0, ridgeApexY + L.roofThick + 0.028 * S, L.hopperD * 0.5);
  lidOffset.add(topLoop);

  const gableGeo = makeBeveledExtrude(
    [[-L.hopperD * 0.45, 0], [L.hopperD * 0.45, 0], [0, L.roofPitchH - 0.014 * S]],
    0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const gab = makeMesh(`feeder_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gab.position.set(sx * (L.hopperW * 0.5 - 0.018 * S), 0.004 * S, L.hopperD * 0.5);
    lidOffset.add(gab);
  }
  gableGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const haspMesh = markNamedPart(makeMesh('feeder_roof_latch', haspGeo, matBrass));
  haspMesh.position.set(0, -0.016 * S, L.hopperD + 0.006 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  const latchStudGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const latchStud = makeMesh('feeder_latch_solar_gem', latchStudGeo, matGlow, false);
  latchStud.position.set(0, -0.016 * S, L.hopperD + 0.016 * S);
  lidOffset.add(latchStud);
  latchStudGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayBotY + L.trayH * 0.65, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.trayTopY + 0.012 * S, L.trayD * 0.5 + 0.036 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, ridgeApexY + L.roofThick + 0.054 * S, L.hopperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, collarMesh, postMesh], {
    name: 'col_feeder_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([trayMesh, roofMesh], {
    name: 'col_feeder_house',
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