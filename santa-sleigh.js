// Asset: santa_sleigh | Pack: holiday | OpenPoly3D V1.0 Recipe
// Hero Victorian holiday sleigh with forged brass runners, hinged toy locker, velvet driver bench, lanterns & gift cargo.

export const meta = {
  id: 'santa_sleigh',
  name: 'Santa Sleigh',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'holiday_hero_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'santa', 'sleigh', 'winter', 'festive', 'gifts', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rear toy locker cavity for bonus gifts or magical relics',
    top_stack: 'Top center of hinged toy locker lid for stacking small props or parcels',
    seat_point: 'Quilted velvet driver bench seat facing +Z for Santa or winter riders',
    slot_1: 'Front brass harness hitch bar for attaching reindeer reins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_pine', 'royal_frost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sleighLength: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 2.90,
      step: 0.20
    },
    hasGiftCargo: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic North Pole Sleigh',
      values: { colorway: 'classic_crimson', accentColor: '', sleighLength: 2.50, hasGiftCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Sleigh',
      values: { colorway: 'nordic_pine', accentColor: '', sleighLength: 2.10, hasGiftCargo: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Delivery Sleigh Open',
      values: { colorway: 'classic_crimson', accentColor: '', sleighLength: 2.90, hasGiftCargo: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Starlight Midnight Ride',
      values: { colorway: 'royal_frost', accentColor: '#FF9E2C', sleighLength: 2.50, hasGiftCargo: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic Express Unloaded',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', sleighLength: 2.70, hasGiftCargo: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_reindeer_mount',
    'festive_gift_pile',
    'north_pole_lantern_post',
    'decorated_christmas_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'royal_frost'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sleighLength = clamp(options.sleighLength, 2.10, 2.90, 2.50);
  const hasGiftCargo = options.hasGiftCargo !== undefined ? Boolean(options.hasGiftCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, sleighLength, hasGiftCargo, openAmount, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    classic_crimson: { body: '#B82535', trim: '#D8A84E', cushion: '#7A1C28', wood: '#7D4F2A', sack: '#8C2D38', pine: '#2E6F40', glow: '#FF9E2C' },
    nordic_pine:     { body: '#275E43', trim: '#E0B45A', cushion: '#8C2D38', wood: '#8B5A32', sack: '#9C3B2B', pine: '#1F5234', glow: '#FFB84D' },
    royal_frost:     { body: '#254E8A', trim: '#C6D4E3', cushion: '#3B285C', wood: '#6E5239', sack: '#36588C', pine: '#2D6B5E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sL = sleighLength * S;
  const bodyW = 1.22 * S;
  const sideThick = 0.055 * S;
  const runnerX = 0.56 * S;
  const runnerH = 0.044 * S;
  const deckY = 0.34 * S;
  const deckThick = 0.072 * S;
  const deckTopY = deckY + deckThick * 0.5;
  const lockerW = bodyW - 0.18 * S;
  const lockerH = 0.28 * S;
  const lockerD = 0.26 * sL;
  const lockerCenterZ = -0.18 * sL;
  const lidH = 0.068 * S;
  const archH = 0.074 * S;
  const lidHingeY = deckTopY + lockerH;
  const lidHingeZ = lockerCenterZ - lockerD * 0.5;
  const rLantern = 0.068 * S;
  const rBell = 0.032 * S;

  const L = strictLayout({
    S, sL, bodyW, sideThick, runnerX, runnerH, deckY, deckThick, deckTopY,
    lockerW, lockerH, lockerD, lockerCenterZ, lidH, archH, lidHingeY, lidHingeZ,
    rLantern, rBell, hasGiftCargo
  });

  const matBody = makeMat('mat_sleigh_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.16
  });
  const matGold = makeMat('mat_sleigh_gold', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_sleigh_iron', 'metal_hardware', {
    color: '#343B44', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_sleigh_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_sleigh_velvet', 'cloth_accent', {
    color: pal.cushion, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_sleigh_leather', 'secondary_trim', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.04, microKind: 'leather'
  });
  const matSack = makeMat('mat_sleigh_sack', 'cloth_accent', {
    color: pal.sack, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPine = makeMat('mat_sleigh_pine', 'secondary_trim', {
    color: pal.pine, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matCream = makeMat('mat_sleigh_cream', 'secondary_trim', {
    color: '#FFF4E0', roughness: 0.46, metalness: 0.04
  });
  const matGiftGreen = makeMat('mat_gift_green', 'cloth_accent', {
    color: '#2F8A56', roughness: 0.50, metalness: 0.05
  });
  const matGiftBlue = makeMat('mat_gift_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.52, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gx = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sleigh_body) matByName.mat_sleigh_body.color.set(p.body);
    if (matByName.mat_sleigh_gold) matByName.mat_sleigh_gold.color.set(p.trim);
    if (matByName.mat_sleigh_velvet) matByName.mat_sleigh_velvet.color.set(p.cushion);
    if (matByName.mat_sleigh_wood) matByName.mat_sleigh_wood.color.set(p.wood);
    if (matByName.mat_sleigh_sack) matByName.mat_sleigh_sack.color.set(p.sack);
    if (matByName.mat_sleigh_pine) matByName.mat_sleigh_pine.color.set(p.pine);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gx);
      setDayEmissive(matByName.mat_lantern_glow, gx, 0.25);
      setNightEmissive(matByName.mat_lantern_glow, gx, 1.85);
    }
  });

  // 1. Forged Brass & Steel Runners + Struts + Undercarriage Crossbeams
  const runnerPts = [
    [0, L.runnerH * 0.5 + 0.04 * S, -0.54 * L.sL],
    [0, L.runnerH * 0.5, -0.44 * L.sL],
    [0, L.runnerH * 0.5, -0.18 * L.sL],
    [0, L.runnerH * 0.5,  0.14 * L.sL],
    [0, L.runnerH * 0.5 + 0.02 * S,  0.34 * L.sL],
    [0, 0.14 * S,  0.46 * L.sL],
    [0, 0.30 * S,  0.54 * L.sL],
    [0, 0.45 * S,  0.53 * L.sL],
    [0, 0.51 * S,  0.46 * L.sL],
    [0, 0.46 * S,  0.39 * L.sL],
    [0, 0.38 * S,  0.42 * L.sL]
  ];
  const runnerGeo = bakeConvexEdgeHighlight(makeTaperedTube(runnerPts, [
    0.020 * S, 0.025 * S, 0.026 * S, 0.026 * S, 0.025 * S, 0.024 * S, 0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.014 * S
  ], 28, 8, { profile: 'rect', aspect: 0.9, normalHint: [0, 1, 0] }));

  const collarGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.02 * S], [0.036 * S, 0.05 * S], [0.032 * S, 0.07 * S], [0, 0.07 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`sleigh_runner_${tag}`, runnerGeo, matGold));
    runner.position.set(sgn * L.runnerX, 0, 0);
    animGroup.add(runner);

    for (const [kIdx, kz] of [[1, -0.34 * L.sL], [2, 0.0], [3, 0.28 * L.sL]]) {
      makeStrutBetween(
        `runner_strut_${tag}_${kIdx}`,
        [sgn * L.runnerX, L.runnerH * 0.6, kz],
        [sgn * (L.bodyW * 0.42), L.deckY, kz],
        [0.024 * S, 0.028 * S],
        matIron,
        { embed: 0.02 * S, parent: animGroup }
      );
      const collar = makeMesh(`runner_collar_${tag}_${kIdx}`, collarGeo, matGold);
      collar.position.set(sgn * L.runnerX, L.runnerH * 0.85, kz);
      animGroup.add(collar);
    }

    // Diagonal front brace to runner curl
    makeStrutBetween(
      `runner_scroll_brace_${tag}`,
      [sgn * L.runnerX, 0.30 * S, 0.51 * L.sL],
      [sgn * (L.bodyW * 0.42), L.deckY + 0.06 * S, 0.36 * L.sL],
      0.018 * S,
      matGold,
      { embed: 0.016 * S, parent: animGroup }
    );
  }
  runnerGeo.dispose();
  collarGeo.dispose();

  // Transverse undercarriage crossbeams & front hitch bar
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerX * 2.02, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.4));
  for (const [bIdx, bz] of [[1, -0.34 * L.sL], [2, 0.0], [3, 0.28 * L.sL]]) {
    const beam = makeMesh(`under_crossbeam_${bIdx}`, beamGeo, matIron);
    beam.position.set(0, L.deckY - 0.045 * S, bz);
    animGroup.add(beam);
  }
  beamGeo.dispose();

  const hitchBar = markNamedPart(makeStrutBetween(
    'front_hitch_bar',
    [-L.runnerX, 0.31 * S, 0.52 * L.sL],
    [ L.runnerX, 0.31 * S, 0.52 * L.sL],
    0.020 * S,
    matGold,
    { embed: 0.015 * S, parent: animGroup }
  ));
  const hitchRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const ring = makeMesh(`hitch_ring_${sgn > 0 ? 'l' : 'r'}`, hitchRingGeo, matGold);
    ring.position.set(sgn * 0.24 * S, 0.31 * S, 0.54 * L.sL);
    ring.rotation.x = Math.PI * 0.35;
    animGroup.add(ring);
  }
  hitchRingGeo.dispose();

  // 2. Sculpted Sleigh Floor Deck, Victorian Side Panels, Front Prow & Rear Backrest
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.04 * S, L.deckThick, 0.86 * L.sL, 0.018 * S, 2, 2.5));
  const deckMesh = markNamedPart(makeMesh('sleigh_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY, -0.02 * L.sL);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Side panels (axis: 'x' maps 2D u -> +Z, v -> +Y)
  const sidePts = [
    [-0.43 * L.sL, -0.02 * S],
    [ 0.35 * L.sL, -0.02 * S],
    [ 0.43 * L.sL,  0.14 * S],
    [ 0.47 * L.sL,  0.42 * S],
    [ 0.40 * L.sL,  0.50 * S],
    [ 0.20 * L.sL,  0.34 * S],
    [-0.02 * L.sL,  0.35 * S],
    [-0.24 * L.sL,  0.52 * S],
    [-0.44 * L.sL,  0.76 * S],
    [-0.46 * L.sL,  0.18 * S]
  ];
  const sidePanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sidePts, L.sideThick, 0.012 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));

  const railPts = [
    [0, 0.76 * S, -0.44 * L.sL],
    [0, 0.54 * S, -0.24 * L.sL],
    [0, 0.36 * S, -0.02 * L.sL],
    [0, 0.35 * S,  0.20 * L.sL],
    [0, 0.50 * S,  0.40 * L.sL],
    [0, 0.43 * S,  0.47 * L.sL]
  ];
  const topRailGeo = makeTaperedTube(railPts, 0.024 * S, 24, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });

  const scrollPts = [
    [0, 0.22 * S, -0.36 * L.sL],
    [0, 0.14 * S, -0.14 * L.sL],
    [0, 0.18 * S,  0.12 * L.sL],
    [0, 0.28 * S,  0.32 * L.sL],
    [0, 0.22 * S,  0.37 * L.sL]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, 0.014 * S, 18, 6, { profile: 'round' });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const panel = markNamedPart(makeMesh(`sleigh_side_panel_${tag}`, sidePanelGeo, matBody));
    panel.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5), L.deckY, 0);
    animGroup.add(panel);

    const rail = makeMesh(`sleigh_gold_rail_${tag}`, topRailGeo, matGold);
    rail.position.set(sgn * (L.bodyW * 0.5 - L.sideThick * 0.5), L.deckY, 0);
    animGroup.add(rail);

    const scroll = makeMesh(`sleigh_side_filigree_${tag}`, scrollGeo, matGold);
    scroll.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.deckY, 0);
    animGroup.add(scroll);
  }
  sidePanelGeo.dispose();
  topRailGeo.dispose();
  scrollGeo.dispose();

  // Front Curved Prow / Dashboard
  const prowW = L.bodyW - L.sideThick * 1.4;
  const prowGeo = bakeConvexEdgeHighlight(makeRoundedBox(prowW, 0.48 * S, 0.068 * S, 0.018 * S, 2, 2.5));
  const prowMesh = markNamedPart(makeMesh('sleigh_front_prow', prowGeo, matBody));
  prowMesh.position.set(0, L.deckY + 0.24 * S, 0.405 * L.sL);
  prowMesh.rotation.x = 0.24;
  animGroup.add(prowMesh);
  prowGeo.dispose();

  const prowBrowGeo = makeTaperedTube([
    [-prowW * 0.52, 0, 0], [-prowW * 0.25, 0.03 * S, 0.02 * S],
    [0, 0.045 * S, 0.03 * S], [prowW * 0.25, 0.03 * S, 0.02 * S], [prowW * 0.52, 0, 0]
  ], 0.024 * S, 16, 8, { profile: 'round' });
  const prowBrow = makeMesh('sleigh_prow_brow', prowBrowGeo, matGold);
  prowBrow.position.set(0, L.deckY + 0.47 * S, 0.44 * L.sL);
  animGroup.add(prowBrow);
  prowBrowGeo.dispose();

  // High Scalloped Rear Backrest (-Z)
  const backW = L.bodyW - L.sideThick * 1.2;
  const backPts = [
    [-backW * 0.5, 0],
    [ backW * 0.5, 0],
    [ backW * 0.5, 0.74 * S],
    [ backW * 0.26, 0.80 * S],
    [ 0, 0.86 * S],
    [-backW * 0.26, 0.80 * S],
    [-backW * 0.5, 0.74 * S]
  ];
  const backGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backPts, 0.062 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2
  }));
  const backMesh = markNamedPart(makeMesh('sleigh_rear_backrest', backGeo, matBody));
  backMesh.position.set(0, L.deckY, -0.43 * L.sL);
  animGroup.add(backMesh);
  backGeo.dispose();

  const backCrownGeo = makeTaperedTube([
    [-backW * 0.5, 0.74 * S, 0], [-backW * 0.26, 0.80 * S, 0],
    [0, 0.86 * S, 0], [backW * 0.26, 0.80 * S, 0], [backW * 0.5, 0.74 * S, 0]
  ], 0.026 * S, 18, 8, { profile: 'round' });
  const backCrown = makeMesh('sleigh_backrest_crown', backCrownGeo, matGold);
  backCrown.position.set(0, L.deckY, -0.43 * L.sL);
  animGroup.add(backCrown);
  backCrownGeo.dispose();

  // 3. 512px Front North Pole Crest & Rear Circular Medallion Decals
  const matFrontCrest = makeCanvasDecal('mat_north_pole_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#6E1420';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8BE5A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#FFF4E0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = '#FFE394';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NORTH POLE', w * 0.5, h * 0.38, w - 90);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.fillText('EXPRESS · NO. 1', w * 0.5, h * 0.68, w - 100);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.28 });

  mountSurfaceDecal('sleigh_front_crest_decal', prowMesh, matFrontCrest, [0.58 * S, 0.25 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  const rearPlaqueGeo = makeLatheProfile([
    [0, 0], [0.16 * S, 0], [0.17 * S, 0.012 * S], [0.155 * S, 0.024 * S], [0, 0.024 * S]
  ], 18);
  rearPlaqueGeo.rotateX(-Math.PI * 0.5);
  const rearPlaque = makeMesh('sleigh_rear_medallion_frame', rearPlaqueGeo, matGold);
  rearPlaque.position.set(0, L.deckY + 0.56 * S, -0.462 * L.sL);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  const matRearEmblem = makeCanvasDecal('mat_rear_star_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#5C121D';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#E8BE5A'; ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 10, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = '#FFE394';
    ctx2d.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8 - Math.PI * 0.5;
      const rad = i % 2 === 0 ? r * 0.72 : r * 0.28;
      const px = cx + Math.cos(a) * rad, py = cy + Math.sin(a) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath(); ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });

  mountSurfaceDecal('sleigh_rear_emblem_decal', rearPlaque, matRearEmblem, [0.27 * S, 0.27 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Quilted Velvet Driver Bench + Hero Asymmetric Cockpit Details
  const seatW = L.bodyW - 0.16 * S;
  const seatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(seatW, 0.18 * S, 0.44 * S, 0.022 * S, 2, 2.5));
  const seatBase = makeMesh('driver_bench_base', seatBaseGeo, matWood);
  seatBase.position.set(0, L.deckTopY + 0.09 * S, 0.10 * L.sL);
  animGroup.add(seatBase);
  seatBaseGeo.dispose();

  const seatCushionGeo = makeRoundedBox(seatW - 0.02 * S, 0.11 * S, 0.46 * S, 0.042 * S, 3, 2.2);
  const seatCushion = markNamedPart(makeMesh('driver_bench_cushion', seatCushionGeo, matVelvet));
  seatCushion.position.set(0, L.deckTopY + 0.22 * S, 0.105 * L.sL);
  animGroup.add(seatCushion);
  seatCushionGeo.dispose();

  const seatBackGeo = makeRoundedBox(seatW - 0.04 * S, 0.34 * S, 0.10 * S, 0.038 * S, 3, 2.2);
  const seatBack = makeMesh('driver_bench_backrest', seatBackGeo, matVelvet);
  seatBack.position.set(0, L.deckTopY + 0.39 * S, -0.01 * L.sL);
  seatBack.rotation.x = -0.18;
  animGroup.add(seatBack);
  seatBackGeo.dispose();

  const bolsterGeo = makeLatheProfile([
    [0, -0.20 * S], [0.044 * S, -0.19 * S], [0.048 * S, 0], [0.044 * S, 0.19 * S], [0, 0.20 * S]
  ], 12);
  bolsterGeo.rotateX(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const bolster = makeMesh(`seat_bolster_${sgn > 0 ? 'l' : 'r'}`, bolsterGeo, matGold);
    bolster.position.set(sgn * (seatW * 0.5 - 0.05 * S), L.deckTopY + 0.30 * S, 0.10 * L.sL);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  // Hero Asymmetry 1: Coiled leather reins on left dashboard rail (+X)
  const reinsCoil = makeMesh('driver_reins_coil', new THREE.TorusGeometry(0.085 * S, 0.016 * S, 8, 16), matLeather);
  reinsCoil.position.set(0.36 * S, L.deckY + 0.38 * S, 0.35 * L.sL);
  reinsCoil.rotation.set(0.35, -0.30, 0.22);
  animGroup.add(reinsCoil);

  // Hero Asymmetry 2: Brass North-Star compass mounted on right dashboard ledge (-X)
  const compassHousingGeo = makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.068 * S, 0.036 * S], [0.056 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const compassHousing = makeMesh('dash_compass_housing', compassHousingGeo, matGold);
  compassHousing.position.set(-0.32 * S, L.deckY + 0.42 * S, 0.36 * L.sL);
  compassHousing.rotation.x = -0.35;
  animGroup.add(compassHousing);
  compassHousingGeo.dispose();

  // 5. Hinged Rear Toy Locker (hinge_mechanism Contract · Hollow Cavity & Full-Arc Clearance)
  const lockerGeo = makeRecessedPanel(L.lockerW, L.lockerH, L.lockerD, 0.045 * S, L.lockerH * 0.72, 0.014 * S, { upAxis: '+y' });
  const lockerMesh = markNamedPart(makeMesh('toy_locker_base', lockerGeo, matWood));
  lockerMesh.position.set(0, L.deckTopY + L.lockerH * 0.5, L.lockerCenterZ);
  animGroup.add(lockerMesh);
  lockerGeo.dispose();

  const lockerClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const lockerClasp = makeMesh('toy_locker_clasp', lockerClaspGeo, matGold);
  lockerClasp.position.set(0, L.lidHingeY - 0.045 * S, L.lockerCenterZ + L.lockerD * 0.5 + 0.010 * S);
  animGroup.add(lockerClasp);
  lockerClaspGeo.dispose();

  const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const starGem = makeMesh('toy_locker_star_gem', starGemGeo, matGlow, false);
  starGem.position.set(0, L.lidHingeY - 0.042 * S, L.lockerCenterZ + L.lockerD * 0.5 + 0.028 * S);
  animGroup.add(starGem);
  starGemGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lockerW, L.lockerW * 1.02, L.lidH, L.lockerD, L.lockerD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.030 * S
  });
  const lidMesh = markNamedPart(makeMesh('toy_locker_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lockerD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.lidH + 0.014 * S, L.lockerD + 0.022 * S, L.lockerD + 0.024 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.lockerW * 0.30], [2, L.lockerW * 0.30]]) {
    const band = makeMesh(`toy_locker_lid_band_${bIdx}`, lidBandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.lockerD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // 6. Twin Ornate Brass Carriage Lanterns & Festive Pine Garland + Sleigh Bells
  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.92, 0.04 * S], [L.rLantern * 0.78, 0.06 * S], [0, 0.06 * S]
  ], 8);
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.08, 0], [L.rLantern * 0.96, 0.03 * S], [L.rLantern * 0.50, 0.09 * S],
    [L.rLantern * 0.22, 0.12 * S], [0, 0.14 * S]
  ], 8);
  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 0.76, 0.005 * S], [L.rLantern * 0.88, 0.08 * S], [L.rLantern * 0.82, 0.16 * S], [0, 0.165 * S]
  ], 8);
  const candleCoreGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.01 * S], [0.026 * S, 0.055 * S], [0.014 * S, 0.095 * S], [0, 0.115 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.bodyW * 0.5 + 0.11 * S);
    const ly = L.deckY + 0.48 * S;
    const lz = 0.43 * L.sL;

    makeStrutBetween(
      `lantern_bracket_${tag}`,
      [sgn * (L.bodyW * 0.5 - 0.02 * S), L.deckY + 0.36 * S, 0.41 * L.sL],
      [lx, ly + 0.02 * S, lz],
      0.015 * S,
      matGold,
      { embed: 0.015 * S, parent: animGroup }
    );

    const lBase = makeMesh(`carriage_lantern_base_${tag}`, lanternBaseGeo, matGold);
    lBase.position.set(lx, ly, lz);
    const lGlass = makeMesh(`carriage_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
    lGlass.position.set(lx, ly + 0.055 * S, lz);
    const lCore = makeMesh(`carriage_lantern_flame_${tag}`, candleCoreGeo, matGlow, false);
    lCore.position.set(lx, ly + 0.075 * S, lz);
    const lCap = makeMesh(`carriage_lantern_cap_${tag}`, lanternCapGeo, matGold);
    lCap.position.set(lx, ly + 0.215 * S, lz);
    animGroup.add(lBase, lGlass, lCore, lCap);
  }
  lanternBaseGeo.dispose(); lanternCapGeo.dispose(); lanternGlassGeo.dispose(); candleCoreGeo.dispose();

  // Festive pine garland & 3 brass sleigh bells draped across front prow
  const garlandPts = [
    [-prowW * 0.46, L.deckY + 0.44 * S, 0.45 * L.sL],
    [-prowW * 0.24, L.deckY + 0.36 * S, 0.465 * L.sL],
    [ 0,            L.deckY + 0.33 * S, 0.47 * L.sL],
    [ prowW * 0.24, L.deckY + 0.36 * S, 0.465 * L.sL],
    [ prowW * 0.46, L.deckY + 0.44 * S, 0.45 * L.sL]
  ];
  const garlandGeo = makeTaperedTube(garlandPts, 0.036 * S, 18, 8, { profile: 'round' });
  animGroup.add(makeMesh('prow_pine_garland', garlandGeo, matPine));
  garlandGeo.dispose();

  const bellGeo = new THREE.SphereGeometry(L.rBell, 10, 8);
  const bellRingGeo = new THREE.TorusGeometry(L.rBell * 0.96, 0.006 * S, 6, 12);
  for (const [bIdx, bx, by] of [[1, -0.26 * S, L.deckY + 0.33 * S], [2, 0, L.deckY + 0.29 * S], [3, 0.26 * S, L.deckY + 0.33 * S]]) {
    const bell = makeMesh(`prow_sleigh_bell_${bIdx}`, bellGeo, matGold);
    bell.position.set(bx, by, 0.475 * L.sL);
    const bRing = makeMesh(`prow_sleigh_bell_band_${bIdx}`, bellRingGeo, matGold);
    bRing.position.set(bx, by, 0.475 * L.sL);
    bRing.rotation.x = Math.PI * 0.5;
    animGroup.add(bell, bRing);
  }
  bellGeo.dispose(); bellRingGeo.dispose();

  // Rear Brass Luggage Rack (cantilevered behind backrest, clear of lid_pivot sweep)
  const rackBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.036 * S, 0.34 * S, 0.010 * S, 2, 2.5));
  const rackBase = markNamedPart(makeMesh('rear_luggage_rack', rackBaseGeo, matIron));
  rackBase.position.set(0, L.deckY + 0.04 * S, -0.52 * L.sL);
  animGroup.add(rackBase);
  rackBaseGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `rack_support_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.bodyW * 0.36), L.deckY + 0.04 * S, -0.56 * L.sL],
      [sgn * (L.bodyW * 0.36), L.deckY + 0.26 * S, -0.44 * L.sL],
      0.016 * S,
      matGold,
      { embed: 0.015 * S, parent: animGroup }
    );
  }

  // 7. Structure Knob: Overflowing Santa Toy Sack, Ribboned Gifts & Candy Canes
  if (hasGiftCargo) {
    // Interior locker treasure hoard (visible when openAmount > 0)
    const innerBoxGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.18 * S, 0.014 * S, 2, 2.5);
    const innerBox1 = makeMesh('locker_gift_1', innerBoxGeo, matGiftGreen);
    innerBox1.position.set(-0.20 * S, L.deckTopY + 0.13 * S, L.lockerCenterZ + 0.01 * S);
    innerBox1.rotation.y = 0.18;
    const innerBox2 = makeMesh('locker_gift_2', innerBoxGeo, matGiftBlue);
    innerBox2.position.set(0.18 * S, L.deckTopY + 0.13 * S, L.lockerCenterZ - 0.01 * S);
    innerBox2.rotation.y = -0.22;
    animGroup.add(innerBox1, innerBox2);
    innerBoxGeo.dispose();

    // Plump Velvet Toy Sack on rear luggage rack
    const sackGeo = makeSmoothBlob(0.26 * S, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.18, scaleY: 1.24, scaleZ: 0.92, seed: 11
    });
    const sackMesh = markNamedPart(makeMesh('santa_toy_sack', sackGeo, matSack));
    sackMesh.position.set(0.08 * S, L.deckY + 0.34 * S, -0.53 * L.sL);
    sackMesh.rotation.set(-0.08, 0.10, -0.05 + (rand() - 0.5) * 0.04);
    animGroup.add(sackMesh);
    sackGeo.dispose();

    const sackTie = makeMesh('santa_toy_sack_tie', new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 14), matGold);
    sackTie.position.set(0.10 * S, L.deckY + 0.62 * S, -0.54 * L.sL);
    sackTie.rotation.x = Math.PI * 0.48;
    animGroup.add(sackTie);

    const sackMouthGeo = makeLatheProfile([
      [0, 0], [0.10 * S, 0.01 * S], [0.15 * S, 0.08 * S], [0.17 * S, 0.12 * S], [0, 0.10 * S]
    ], 12);
    const sackMouth = makeMesh('santa_toy_sack_ruffle', sackMouthGeo, matSack);
    sackMouth.position.set(0.10 * S, L.deckY + 0.61 * S, -0.54 * L.sL);
    animGroup.add(sackMouth);
    sackMouthGeo.dispose();

    // Wrapped Gift Boxes on rear rack (left of sack) & front passenger footwell
    const giftSpecs = [
      { id: 'rear_gift_green', pos: [-0.30 * S, L.deckY + 0.19 * S, -0.53 * L.sL], size: [0.24 * S, 0.24 * S, 0.22 * S], rotY: 0.14, mat: matGiftGreen, rib: matGold },
      { id: 'rear_gift_cream', pos: [-0.28 * S, L.deckY + 0.39 * S, -0.52 * L.sL], size: [0.17 * S, 0.16 * S, 0.17 * S], rotY: -0.24, mat: matCream, rib: matBody },
      { id: 'front_footwell_gift', pos: [-0.26 * S, L.deckTopY + 0.11 * S, 0.29 * L.sL], size: [0.22 * S, 0.20 * S, 0.20 * S], rotY: 0.28, mat: matGiftBlue, rib: matGold }
    ];
    for (const g of giftSpecs) {
      const [gw, gh, gd] = g.size;
      const box = makeMesh(g.id, makeRoundedBox(gw, gh, gd, 0.014 * S, 2, 2.6), g.mat);
      box.position.set(g.pos[0], g.pos[1], g.pos[2]);
      box.rotation.y = g.rotY;
      const ribX = makeMesh(`${g.id}_rib_x`, makeRoundedBox(gw + 0.014 * S, gh + 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.8), g.rib);
      const ribZ = makeMesh(`${g.id}_rib_z`, makeRoundedBox(0.036 * S, gh + 0.018 * S, gd + 0.014 * S, 0.005 * S, 1, 2.8), g.rib);
      const bow = makeMesh(`${g.id}_bow`, new THREE.TorusGeometry(0.032 * S, 0.010 * S, 6, 12), g.rib);
      bow.position.set(0, gh * 0.5 + 0.022 * S, 0);
      box.add(ribX, ribZ, bow);
      animGroup.add(box);
    }

    // Striped Candy Cane peeking out of the toy sack
    const canePts = [
      [0, 0, 0], [0, 0.24 * S, 0], [0, 0.36 * S, 0],
      [0.03 * S, 0.42 * S, 0], [0.09 * S, 0.42 * S, 0], [0.11 * S, 0.36 * S, 0]
    ];
    const caneGeo = makeTaperedTube(canePts, 0.018 * S, 18, 8, { profile: 'round' });
    const cane = makeMesh('santa_candy_cane', caneGeo, matCream);
    cane.position.set(0.18 * S, L.deckY + 0.56 * S, -0.53 * L.sL);
    cane.rotation.set(-0.18, 0.45, -0.32);
    animGroup.add(cane);
    caneGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckTopY + L.lockerH * 0.52, L.lockerCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.lockerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point', animGroup, [0, L.deckTopY + 0.28 * S, 0.12 * L.sL], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('slot_1', animGroup, [0, 0.31 * S, 0.54 * L.sL], [0, 0, 0], {
    accepts: ['reins_anchor', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_santa_sleigh',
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