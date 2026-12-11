// Asset: tactical_concrete_block | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Profile: Jersey Tactical Cover Barrier

export const meta = {
  id: 'tactical_concrete_block',
  name: 'Tactical Concrete Block',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'stackable_top', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['tactical', 'concrete', 'barrier', 'cover', 'military', 'industrial', 'debris', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crest of the concrete block for stacking sandbags, beacons, ammo crates, or small tactical props',
    front_entry: 'Front tactical face anchor for mounting breach charges, signage, or status markers',
    snap_left: 'Left interlocking keyway anchor for aligning adjacent tactical concrete barriers',
    snap_right: 'Right interlocking keyway anchor for aligning adjacent tactical concrete barriers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_gray',
      options: ['urban_gray', 'desert_sand', 'hazard_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.20,
      max: 2.40,
      step: 0.10
    },
    hasTacticalRigging: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSandbagCover: {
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
      label: 'Urban Tactical Barrier',
      values: { colorway: 'urban_gray', accentColor: '', blockWidth: 1.80, hasTacticalRigging: true, hasSandbagCover: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Block',
      values: { colorway: 'urban_gray', accentColor: '', blockWidth: 1.20, hasTacticalRigging: false, hasSandbagCover: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Checkpoint Wall',
      values: { colorway: 'hazard_ops', accentColor: '', blockWidth: 2.40, hasTacticalRigging: true, hasSandbagCover: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Strobe Block',
      values: { colorway: 'hazard_ops', accentColor: '#FF9E2C', blockWidth: 1.80, hasTacticalRigging: true, hasSandbagCover: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Desert Sandbag Cover',
      values: { colorway: 'desert_sand', accentColor: '#00E5FF', blockWidth: 2.00, hasTacticalRigging: false, hasSandbagCover: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_sandbag_wall',
    'portable_hazard_beacon',
    'steel_czech_hedgehog',
    'military_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_gray', 'desert_sand', 'hazard_ops'], 'urban_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 1.20, 2.40, 1.80);
  const hasTacticalRigging = options.hasTacticalRigging !== undefined ? Boolean(options.hasTacticalRigging) : true;
  const hasSandbagCover = options.hasSandbagCover !== undefined ? Boolean(options.hasSandbagCover) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasTacticalRigging, hasSandbagCover, nightMode, scale: scaleVal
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
    urban_gray:  { concrete: '#7D848E', concreteDark: '#5A616B', steel: '#3A414A', bolt: '#B8C4D0', bag: '#7A745A', hazard: '#E8A838', beacon: '#FF9E2C' },
    desert_sand: { concrete: '#C4B396', concreteDark: '#9A886D', steel: '#46413A', bolt: '#C8B08A', bag: '#9C8A65', hazard: '#D97B29', beacon: '#00E5FF' },
    hazard_ops:  { concrete: '#6A717B', concreteDark: '#474E58', steel: '#2F353D', bolt: '#D4A24C', bag: '#5E6852', hazard: '#F2B830', beacon: '#FF4B3E' }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_gray;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.96 * S;
  const baseHalfD = 0.34 * S;
  const kneeY = 0.14 * S;
  const glacisY = 0.34 * S;
  const midHalfD = 0.21 * S;
  const shoulderY = 0.90 * S;
  const topHalfD = 0.15 * S;
  const crownHalfD = 0.125 * S;
  const bevel = 0.018 * S;
  const upperTilt = Math.atan2(midHalfD - topHalfD, shoulderY - glacisY);
  const plateY = 0.64 * S;
  const plateHalfD = midHalfD - (midHalfD - topHalfD) * ((plateY - glacisY) / (shoulderY - glacisY));
  const plateW = Math.min(blockW * 0.56, 1.05 * S);
  const plateH = 0.20 * S;
  const plateT = 0.024 * S;

  const L = strictLayout({
    S, blockW, blockH, baseHalfD, kneeY, glacisY, midHalfD, shoulderY, topHalfD, crownHalfD,
    bevel, upperTilt, plateY, plateHalfD, plateW, plateH, plateT,
    hasTacticalRigging, hasSandbagCover
  });

  const matConcrete = makeMat('mat_block_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matConcreteDark = makeMat('mat_block_concrete_dark', 'secondary_trim', {
    color: pal.concreteDark,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_block_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBolt = makeMat('mat_block_bolt', 'metal_hardware', {
    color: pal.bolt,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSandbag = makeMat('mat_block_sandbag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_block_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_gray;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_block_concrete) matByName.mat_block_concrete.color.set(p.concrete);
    if (matByName.mat_block_concrete_dark) matByName.mat_block_concrete_dark.color.set(p.concreteDark);
    if (matByName.mat_block_steel) matByName.mat_block_steel.color.set(p.steel);
    if (matByName.mat_block_bolt) matByName.mat_block_bolt.color.set(p.bolt);
    if (matByName.mat_block_sandbag) matByName.mat_block_sandbag.color.set(p.bag);
    if (matByName.mat_block_beacon) {
      matByName.mat_block_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_block_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_block_beacon, bHex, 1.65);
    }
  });

  const jerseyProfile = [
    [-L.baseHalfD, 0],
    [L.baseHalfD, 0],
    [L.baseHalfD, L.kneeY],
    [L.midHalfD, L.glacisY],
    [L.topHalfD, L.shoulderY],
    [L.crownHalfD, L.blockH],
    [-L.crownHalfD, L.blockH],
    [-L.topHalfD, L.shoulderY],
    [-L.midHalfD, L.glacisY],
    [-L.baseHalfD, L.kneeY]
  ];
  const coreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    jerseyProfile,
    L.blockW - L.bevel * 2,
    L.bevel,
    { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true }
  ));
  const coreMesh = markNamedPart(makeMesh('block_core', coreGeo, matConcrete));
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.blockW - 0.08 * S, 0.055 * S, L.baseHalfD * 2 + 0.022 * S, 0.012 * S, 2, 2.55
  ));
  const plinthMesh = markNamedPart(makeMesh('block_base_plinth', plinthGeo, matConcreteDark));
  plinthMesh.position.set(0, 0.028 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.blockW - 0.14 * S, 0.032 * S, L.crownHalfD * 1.42, 0.010 * S, 2, 2.55
  ));
  const ridgeMesh = markNamedPart(makeMesh('block_top_ridge', ridgeGeo, matConcreteDark));
  ridgeMesh.position.set(0, L.blockH + 0.008 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const slotOffsetX = L.blockW * 0.26;
  const slotGeoFront = makeRecessedPanel(0.24 * S, 0.095 * S, 0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const slotGeoRear = makeRecessedPanel(0.24 * S, 0.095 * S, 0.044 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const slotF = makeMesh(`forklift_slot_${tag}_f`, slotGeoFront, matSteel);
    slotF.position.set(sx * slotOffsetX, 0.072 * S, L.baseHalfD + 0.014 * S);
    animGroup.add(slotF);

    const slotB = makeMesh(`forklift_slot_${tag}_b`, slotGeoRear, matSteel);
    slotB.position.set(sx * slotOffsetX, 0.072 * S, -(L.baseHalfD + 0.014 * S));
    animGroup.add(slotB);
  }
  slotGeoFront.dispose();
  slotGeoRear.dispose();

  const keyRightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.40 * S, 0.12 * S, 0.012 * S, 2, 2.55, 0.88));
  const keyRight = markNamedPart(makeMesh('interlock_key_r', keyRightGeo, matConcreteDark));
  keyRight.position.set(L.blockW * 0.5 + 0.020 * S, 0.50 * S, 0);
  animGroup.add(keyRight);
  keyRightGeo.dispose();

  const keyLeftGeo = makeRecessedPanel(0.044 * S, 0.42 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.006 * S, { upAxis: '-x' });
  const keyLeft = markNamedPart(makeMesh('interlock_key_l', keyLeftGeo, matSteel));
  keyLeft.position.set(-(L.blockW * 0.5 + 0.014 * S), 0.50 * S, 0);
  animGroup.add(keyLeft);
  keyLeftGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.046 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`skid_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matSteel);
      pad.position.set(sx * (L.blockW * 0.5 - 0.065 * S), 0.023 * S, sz * (L.baseHalfD - 0.055 * S));
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateT, 0.006 * S, 1, 2.6));
  const frontPlate = markNamedPart(makeMesh('front_plate_backing', plateGeo, matSteel));
  frontPlate.position.set(0, L.plateY, L.plateHalfD + 0.008 * S);
  frontPlate.rotation.x = -L.upperTilt;
  animGroup.add(frontPlate);

  const rearPlate = markNamedPart(makeMesh('rear_plate_backing', plateGeo, matSteel));
  rearPlate.position.set(0, L.plateY, -(L.plateHalfD + 0.008 * S));
  rearPlate.rotation.x = L.upperTilt;
  animGroup.add(rearPlate);
  plateGeo.dispose();

  const rTie = 0.018 * S;
  const tieGeo = new THREE.CylinderGeometry(rTie, rTie * 1.15, 0.026 * S, 8);
  const tieY = 0.42 * S;
  const tieHalfD = L.midHalfD - (L.midHalfD - L.topHalfD) * ((tieY - L.glacisY) / (L.shoulderY - L.glacisY));
  for (const [ti, tx] of [-L.blockW * 0.34, 0, L.blockW * 0.34].entries()) {
    const tieF = makeMesh(`tie_boss_f_${ti + 1}`, tieGeo, matBolt);
    tieF.position.set(tx, tieY, tieHalfD + 0.006 * S);
    tieF.rotation.x = Math.PI * 0.5 - L.upperTilt;
    animGroup.add(tieF);

    const tieB = makeMesh(`tie_boss_b_${ti + 1}`, tieGeo, matBolt);
    tieB.position.set(tx, tieY, -(tieHalfD + 0.006 * S));
    tieB.rotation.x = -Math.PI * 0.5 + L.upperTilt;
    animGroup.add(tieB);
  }
  tieGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_block_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // COVER', w * 0.5, h * 0.52, w * 0.60);
  }, {
    width: 512,
    height: 128,
    roughness: 0.42,
    metalness: 0.12,
    transparent: false
  });
  mountSurfaceDecal('block_front_stencil', frontPlate, matFrontDecal, [L.plateW * 0.90, L.plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_block_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(22, 24, 34, h - 48);
    ctx2d.fillRect(w - 56, 24, 34, h - 48);
    ctx2d.fillStyle = '#DDE3EA';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY BARRIER 2.4T', w * 0.5, h * 0.52, w * 0.68);
  }, {
    width: 512,
    height: 128,
    roughness: 0.46,
    metalness: 0.12,
    transparent: false
  });
  mountSurfaceDecal('block_rear_stencil', rearPlate, matRearDecal, [L.plateW * 0.90, L.plateH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matTopDecal = makeCanvasDecal('mat_block_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIFT // 2400KG', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256,
    height: 96,
    roughness: 0.65,
    metalness: 0.05
  });
  mountSurfaceDecal('block_top_decal', ridgeMesh, matTopDecal, [Math.min(L.blockW * 0.34, 0.56 * S), L.crownHalfD * 1.08], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasTacticalRigging) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.085 * S, 0.012 * S, 1, 2.6));
    const rBolt = 0.012 * S;
    const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bx = sx * (L.blockW * 0.5 - 0.022 * S);
        const bz = sz * (L.baseHalfD - 0.022 * S);
        const guard = makeMesh(`corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matSteel);
        guard.position.set(bx, 0.14 * S, bz);
        animGroup.add(guard);

        const bolt = makeMesh(`corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBolt);
        bolt.position.set(bx + sx * 0.024 * S, 0.20 * S, bz + sz * 0.038 * S);
        animGroup.add(bolt);
      }
    }
    bumperGeo.dispose();

    const lugProfile = [
      [-0.055 * S, 0],
      [0.055 * S, 0],
      [0.042 * S, 0.082 * S],
      [0, 0.098 * S],
      [-0.042 * S, 0.082 * S]
    ];
    const lugHole = [
      [-0.020 * S, 0.030 * S],
      [0.020 * S, 0.030 * S],
      [0.018 * S, 0.064 * S],
      [-0.018 * S, 0.064 * S]
    ];
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugProfile, 0.026 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.008 * S,
      bevelSegments: 1,
      holes: [lugHole]
    }));
    const lugFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.10 * S, 0.006 * S, 1, 2.6));
    const lugPositionsX = [-L.blockW * 0.30, L.blockW * 0.14];
    for (const [li, lx] of lugPositionsX.entries()) {
      const lugFoot = makeMesh(`lift_lug_foot_${li + 1}`, lugFootGeo, matSteel);
      lugFoot.position.set(lx, L.blockH + 0.024 * S, 0);
      animGroup.add(lugFoot);

      const lug = markNamedPart(makeMesh(`lift_lug_${li + 1}`, lugGeo, matSteel));
      lug.position.set(lx, L.blockH + 0.028 * S, 0);
      animGroup.add(lug);

      for (const bs of [-1, 1]) {
        const lBolt = makeMesh(`lift_lug_bolt_${li + 1}_${bs > 0 ? 'l' : 'r'}`, boltGeo, matBolt);
        lBolt.position.set(lx + bs * 0.050 * S, L.blockH + 0.036 * S, 0);
        animGroup.add(lBolt);
      }
    }
    lugGeo.dispose();
    lugFootGeo.dispose();
    boltGeo.dispose();

    const beaconX = L.blockW * 0.35;
    const beaconBaseY = L.blockH + 0.022 * S;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.13 * S, 0.010 * S, 1, 2.6));
    const beaconBase = markNamedPart(makeMesh('beacon_base', beaconBaseGeo, matSteel));
    beaconBase.position.set(beaconX, beaconBaseY + 0.018 * S, 0);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.046 * S;
    const beaconDomeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBeacon, 1)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', beaconDomeGeo, matBeacon, false));
    beaconCore.position.set(beaconX, beaconBaseY + 0.068 * S, 0);
    beaconCore.scale.set(1.0, 1.18, 1.0);
    animGroup.add(beaconCore);
    beaconDomeGeo.dispose();

    const rCage = 0.008 * S;
    makeStrutBetween('beacon_cage_a', [beaconX - 0.054 * S, beaconBaseY + 0.034 * S, -0.054 * S], [beaconX + 0.054 * S, beaconBaseY + 0.128 * S, 0.054 * S], rCage, matSteel, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween('beacon_cage_b', [beaconX + 0.054 * S, beaconBaseY + 0.034 * S, -0.054 * S], [beaconX - 0.054 * S, beaconBaseY + 0.128 * S, 0.054 * S], rCage, matSteel, { parent: animGroup, embed: 0.008 * S });
  }

  if (L.hasSandbagCover) {
    const bagSpecs = [
      { id: 'sandbag_top_1', x: -L.blockW * 0.28, y: L.blockH + 0.072 * S, z: 0.012 * S, sx: 1.55, sy: 0.62, sz: 0.92, ry: 0.08 },
      { id: 'sandbag_top_2', x: -L.blockW * 0.02, y: L.blockH + 0.070 * S, z: -0.010 * S, sx: 1.48, sy: 0.60, sz: 0.90, ry: -0.06 },
      { id: 'sandbag_top_3', x: -L.blockW * 0.15, y: L.blockH + 0.158 * S, z: 0.004 * S, sx: 1.42, sy: 0.58, sz: 0.88, ry: 0.04 },
      { id: 'sandbag_base_1', x: -L.blockW * 0.30, y: 0.076 * S, z: -(L.baseHalfD + 0.075 * S), sx: 1.52, sy: 0.64, sz: 0.96, ry: 0.16 },
      { id: 'sandbag_base_2', x: -L.blockW * 0.16, y: 0.156 * S, z: -(L.baseHalfD + 0.048 * S), sx: 1.40, sy: 0.58, sz: 0.90, ry: -0.14 }
    ];
    for (const [bi, spec] of bagSpecs.entries()) {
      const rBag = 0.12 * S;
      const bagGeo = makeSmoothBlob(rBag, {
        wSeg: 12,
        hSeg: 8,
        amp: 0.075,
        freq: 2.8,
        scaleX: spec.sx,
        scaleY: spec.sy,
        scaleZ: spec.sz,
        seed: 19 + bi * 7
      });
      const bag = markNamedPart(makeMesh(spec.id, bagGeo, matSandbag));
      const microTilt = (rand() - 0.5) * 0.06;
      bag.position.set(spec.x, spec.y, spec.z);
      bag.rotation.set(microTilt, spec.ry, (rand() - 0.5) * 0.05);
      animGroup.add(bag);
      bagGeo.dispose();
    }

    const rStrap = 0.010 * S;
    for (const [si, sxPos] of [-L.blockW * 0.22, -L.blockW * 0.08].entries()) {
      const strapPts = [
        [sxPos, L.shoulderY - 0.04 * S, L.topHalfD + 0.004 * S],
        [sxPos, L.blockH + 0.08 * S, L.crownHalfD + 0.045 * S],
        [sxPos, L.blockH + 0.21 * S, 0],
        [sxPos, L.blockH + 0.08 * S, -(L.crownHalfD + 0.045 * S)],
        [sxPos, L.shoulderY - 0.04 * S, -(L.topHalfD + 0.004 * S)]
      ];
      const strapGeo = makeTaperedTube(strapPts, rStrap, 16, 6, { profile: 'strap', aspect: 0.45 });
      const strap = makeMesh(`sandbag_tie_strap_${si + 1}`, strapGeo, matSteel);
      animGroup.add(strap);
      strapGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.blockH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plateY, L.plateHalfD + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.blockW * 0.5, 0.50 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.blockW * 0.5, 0.50 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tactical_block',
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