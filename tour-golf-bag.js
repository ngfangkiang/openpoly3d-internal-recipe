// Asset: tour_golf_bag | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tour_golf_bag',
  name: 'Tour Golf Stand Bag',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sport_equipment', 'customizable_colorway'],
  sceneTags: ['golf', 'sports', 'bag', 'clubs', 'outdoor', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Main 4-way club divider well for inserting custom golf clubs or sports gear',
    slot_1: 'Front ball pocket anchor for golf balls, tees, or small pickups',
    top_stack: 'Top rain-hood mount point for headcovers or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'masters_green',
      options: ['masters_green', 'tour_navy', 'heritage_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.78,
      max: 1.04,
      step: 0.02
    },
    clubCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 7,
      step: 1
    },
    hasStandLegs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Masters Tour Stand Bag',
      values: { colorway: 'masters_green', accentColor: '', bagHeight: 0.90, clubCount: 5, hasStandLegs: true, openAmount: 0.85, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Hooded Bag',
      values: { colorway: 'tour_navy', accentColor: '', bagHeight: 0.78, clubCount: 0, hasStandLegs: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Full-Set Staff Bag',
      values: { colorway: 'heritage_tan', accentColor: '#D4A24C', bagHeight: 1.04, clubCount: 7, hasStandLegs: true, openAmount: 0.95, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Glow-Golf Bag',
      values: { colorway: 'tour_navy', accentColor: '#00E5FF', bagHeight: 0.92, clubCount: 6, hasStandLegs: true, openAmount: 0.80, nightMode: true }
    },
    alt_silhouette: {
      label: 'Cart-Ready Vintage Bag',
      values: { colorway: 'heritage_tan', accentColor: '#C93B4B', bagHeight: 0.96, clubCount: 4, hasStandLegs: false, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'golf_driver_club',
    'golf_flagstick_hole',
    'golf_ball_bucket',
    'golf_push_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeBeveledExtrude, makeVaultedChestBox, makeSmoothBlob, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['masters_green', 'tour_navy', 'heritage_tan'], 'masters_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.78, 1.04, 0.90);
  const clubCount = clampInt(options.clubCount, 0, 7, 5);
  const hasStandLegs = options.hasStandLegs !== undefined ? Boolean(options.hasStandLegs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bagHeight, clubCount, hasStandLegs, openAmount, nightMode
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
    masters_green: { primary: '#225B3D', trim: '#F4EFE1', accent: '#E2B03B', rubber: '#262B33', towel: '#FFF7E6', glow: '#39FF88' },
    tour_navy:     { primary: '#1E3A63', trim: '#EEF3F8', accent: '#D64550', rubber: '#222730', towel: '#EBF3FA', glow: '#00E5FF' },
    heritage_tan:  { primary: '#8C5A34', trim: '#F5E7CF', accent: '#2D6B48', rubber: '#332A24', towel: '#FAF0DC', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.masters_green;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bagHeight / 0.90;
  const bagH = bagHeight;
  const baseH = 0.095 * S;
  const collarH = 0.072 * S;
  const rBagX = 0.142 * S;
  const rBagZ = 0.165 * S;
  const rBase = 0.146 * S;
  const hoodH = 0.305 * S;
  const hoodArchH = 0.078 * S;
  const hoodWall = 0.016 * S;
  const standPivotY = bagH * 0.78;
  const standPivotZ = -rBagZ * 0.94;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bagH, baseH, collarH, rBagX, rBagZ, rBase,
    hoodH, hoodArchH, hoodWall, standPivotY, standPivotZ, smooth
  });

  const matLeather = makeMat('mat_golf_leather', 'primary_surface', {
    color: pal.primary, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'leather', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_golf_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matAccent = makeMat('mat_golf_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_golf_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matVelvet = makeMat('mat_golf_velvet', 'cloth_accent', {
    color: '#20242B', roughness: 0.90, metalness: 0.01
  });
  const matBrass = makeMat('mat_golf_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_golf_chrome', 'metal_hardware', {
    color: '#C6D2DE', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGraphite = makeMat('mat_golf_graphite', 'metal_hardware', {
    color: '#343B46', roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matTowel = makeMat('mat_golf_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matWoodTee = makeMat('mat_golf_tee_wood', 'wood_natural', {
    color: '#E6C28B', roughness: 0.70, metalness: 0.02
  });
  const matGlowBall = makeMat('mat_golf_glow_ball', 'emissive_core', {
    color: '#F7FAFC', roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_golf_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B2A22';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B03B';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4EFE1';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B03B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.52);
    ctx2d.lineTo(w * 0.5, h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D64550';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.67, h * 0.25);
    ctx2d.lineTo(w * 0.5, h * 0.32);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F4EFE1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TOUR PRO', w * 0.5, h * 0.74, w - 48);
    ctx2d.fillStyle = '#E2B03B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EST. 1895', w * 0.5, h * 0.87, w - 48);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

  const matRangefinderScreen = makeCanvasDecal('mat_golf_rangefinder_hud', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('148', w * 0.5, h * 0.56, w - 32);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('YDS  PIN', w * 0.5, h * 0.82, w - 32);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.masters_green;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_golf_leather) matByName.mat_golf_leather.color.set(p.primary);
    if (matByName.mat_golf_trim) matByName.mat_golf_trim.color.set(p.trim);
    if (matByName.mat_golf_accent) matByName.mat_golf_accent.color.set(aHex);
    if (matByName.mat_golf_rubber) matByName.mat_golf_rubber.color.set(p.rubber);
    if (matByName.mat_golf_towel) matByName.mat_golf_towel.color.set(p.towel);
    if (matByName.mat_golf_glow_ball) {
      setDayEmissive(matByName.mat_golf_glow_ball, gHex, 0.06);
      setNightEmissive(matByName.mat_golf_glow_ball, gHex, 1.15);
    }
    if (matByName.mat_golf_rangefinder_hud) {
      setDayEmissive(matByName.mat_golf_rangefinder_hud, gHex, 0.18);
      setNightEmissive(matByName.mat_golf_rangefinder_hud, gHex, 1.25);
    }
  });

  // 1. Molded Rubber Base Cup + Anti-Slip Cleats
  const baseCupGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.92, 0],
    [L.rBase * 1.00, 0.016 * S],
    [L.rBase * 1.02, L.baseH * 0.55],
    [L.rBase * 0.99, L.baseH],
    [0, L.baseH]
  ], lodSeg(20, 12), [1.0, 1.0, 1.14], 42);
  const baseCupMesh = markNamedPart(makeMesh('bag_base_cup', baseCupGeo, matRubber));
  animGroup.add(baseCupMesh);
  baseCupGeo.dispose();

  const cleatGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, L.smooth);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cleat = makeMesh(`bag_base_cleat_${i + 1}`, cleatGeo, matRubber);
    cleat.position.set(Math.cos(ang) * L.rBase * 0.86, 0.011 * S, Math.sin(ang) * L.rBase * 0.98);
    cleat.rotation.y = -ang;
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  // 2. Sculpted Tapered Main Barrel + Side Contrast Piping
  const barrelPath = [
    [0, L.baseH - 0.014 * S, 0],
    [0, L.baseH + (L.bagH - L.baseH) * 0.34, 0.006 * S],
    [0, L.baseH + (L.bagH - L.baseH) * 0.70, 0.003 * S],
    [0, L.bagH - L.collarH + 0.014 * S, 0]
  ];
  const barrelStations = [
    { t: 0.00, profile: 'circle', scaleX: L.rBagX * 0.99, scaleY: L.rBagZ * 0.99 },
    { t: 0.35, profile: 'circle', scaleX: L.rBagX * 1.04, scaleY: L.rBagZ * 1.05 },
    { t: 0.72, profile: 'circle', scaleX: L.rBagX * 1.00, scaleY: L.rBagZ * 1.01 },
    { t: 1.00, profile: 'circle', scaleX: L.rBagX * 0.95, scaleY: L.rBagZ * 0.96 }
  ];
  const barrelGeo = makeLoftSurface(barrelPath, barrelStations, {
    tubularSeg: lodSeg(14, 8),
    radialSeg: lodSeg(20, 12),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const barrelMesh = markNamedPart(makeMesh('bag_main_body', barrelGeo, matLeather));
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  for (const [idx, sx] of [[1, 1], [2, -1]]) {
    const pipePts = [
      [sx * L.rBagX * 0.96, L.baseH + 0.01 * S, 0.02 * S],
      [sx * L.rBagX * 1.03, L.bagH * 0.44, 0.025 * S],
      [sx * L.rBagX * 0.98, L.bagH * 0.76, 0.020 * S],
      [sx * L.rBagX * 0.94, L.bagH - L.collarH + 0.006 * S, 0.015 * S]
    ];
    const pipeGeo = makeTaperedTube(pipePts, 0.011 * S, lodSeg(10, 6), 6);
    animGroup.add(makeMesh(`bag_side_piping_${idx}`, pipeGeo, matTrim));
    pipeGeo.dispose();
  }

  // 3. Top Padded Collar Rim, Dark Velvet Well, 4-Way Dividers & Front Grab Handle
  const collarGeo = makeLatheProfile([
    [L.rBagX * 0.78, 0],
    [L.rBagX * 0.96, 0],
    [L.rBagX * 1.05, L.collarH * 0.42],
    [L.rBagX * 1.03, L.collarH * 0.88],
    [L.rBagX * 0.92, L.collarH],
    [L.rBagX * 0.80, L.collarH * 0.90],
    [L.rBagX * 0.76, L.collarH * 0.25],
    [L.rBagX * 0.78, 0]
  ], lodSeg(20, 12), [1.0, 1.0, 1.15], 45);
  const collarMesh = markNamedPart(makeMesh('bag_top_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.bagH - L.collarH, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const wellFloorGeo = new THREE.CylinderGeometry(L.rBagX * 0.79, L.rBagX * 0.79, 0.025 * S, lodSeg(16, 10));
  wellFloorGeo.scale(1.0, 1.0, 1.14);
  const wellFloor = makeMesh('bag_well_floor', wellFloorGeo, matVelvet);
  wellFloor.position.set(0, L.bagH - L.collarH - 0.015 * S, 0);
  animGroup.add(wellFloor);
  wellFloorGeo.dispose();

  const divXGeo = makeRoundedBox(L.rBagX * 1.62, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const divX = makeMesh('bag_divider_x', divXGeo, matVelvet);
  divX.position.set(0, L.bagH - 0.022 * S, 0);
  animGroup.add(divX);
  divXGeo.dispose();

  const divZGeo = makeRoundedBox(0.014 * S, 0.022 * S, L.rBagZ * 1.62, 0.005 * S, 1, 2.4);
  const divZ = makeMesh('bag_divider_z', divZGeo, matVelvet);
  divZ.position.set(0, L.bagH - 0.030 * S, 0);
  animGroup.add(divZ);
  divZGeo.dispose();

  const handlePts = [
    [-0.072 * S, L.bagH - 0.028 * S, L.rBagZ * 0.96],
    [-0.056 * S, L.bagH - 0.022 * S, L.rBagZ * 1.24],
    [0, L.bagH - 0.018 * S, L.rBagZ * 1.28],
    [0.056 * S, L.bagH - 0.022 * S, L.rBagZ * 1.24],
    [0.072 * S, L.bagH - 0.028 * S, L.rBagZ * 0.96]
  ];
  const collarHandleGeo = makeTaperedTube(handlePts, 0.014 * S, lodSeg(12, 8), 8);
  const collarHandle = markNamedPart(makeMesh('bag_collar_handle', collarHandleGeo, matRubber));
  animGroup.add(collarHandle);
  collarHandleGeo.dispose();

  // 4. Front Pockets (Lower Ball Pocket + Mid Tour Crest Pocket + Tees + Glow Ball)
  const pocketBallGeo = makeRoundedBox(0.205 * S, 0.215 * S, 0.115 * S, 0.032 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const pocketBall = markNamedPart(makeMesh('bag_pocket_ball', pocketBallGeo, matTrim));
  pocketBall.position.set(0, L.baseH + 0.125 * S, L.rBagZ * 0.88);
  animGroup.add(pocketBall);
  pocketBallGeo.dispose();

  const zipBandGeo = makeRoundedBox(0.185 * S, 0.014 * S, 0.095 * S, 0.005 * S, 1, 2.4);
  const zipBall = makeMesh('bag_zip_ball', zipBandGeo, matAccent);
  zipBall.position.set(0, L.baseH + 0.195 * S, L.rBagZ * 0.96);
  animGroup.add(zipBall);
  zipBandGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const zipPullBall = makeMesh('bag_zip_pull_ball', zipPullGeo, matBrass);
  zipPullBall.position.set(0.035 * S, L.baseH + 0.182 * S, L.rBagZ * 1.24);
  animGroup.add(zipPullBall);

  const pocketMidGeo = makeRoundedBox(0.185 * S, 0.235 * S, 0.088 * S, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 });
  const pocketMid = markNamedPart(makeMesh('bag_pocket_mid', pocketMidGeo, matLeather));
  pocketMid.position.set(0, L.baseH + 0.375 * S, L.rBagZ * 0.92);
  animGroup.add(pocketMid);
  pocketMidGeo.dispose();

  mountSurfaceDecal('bag_front_crest', pocketMid, matCrestDecal, [0.125 * S, 0.125 * S], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Glow-Golf Ball clipped to front-left lower pocket seam
  const ballClipGeo = makeRoundedBox(0.044 * S, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  const ballClip = makeMesh('bag_ball_clip', ballClipGeo, matRubber);
  ballClip.position.set(0.088 * S, L.baseH + 0.255 * S, L.rBagZ * 1.05);
  animGroup.add(ballClip);
  ballClipGeo.dispose();

  const glowBallGeo = new THREE.SphereGeometry(0.023 * S, lodSeg(14, 8), lodSeg(10, 6));
  const glowBall = markNamedPart(makeMesh('bag_glow_ball', glowBallGeo, matGlowBall, false));
  glowBall.position.set(0.095 * S, L.baseH + 0.258 * S, L.rBagZ * 1.15);
  animGroup.add(glowBall);
  glowBallGeo.dispose();

  // 3 Wooden Golf Tees in front-right elastic loop
  const teeLoopGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const teeLoop = makeMesh('bag_tee_loop', teeLoopGeo, matRubber);
  teeLoop.position.set(-0.088 * S, L.baseH + 0.258 * S, L.rBagZ * 1.06);
  animGroup.add(teeLoop);
  teeLoopGeo.dispose();

  const teeGeo = makeLatheProfile([
    [0, 0], [0.003 * S, 0.008 * S], [0.0035 * S, 0.044 * S],
    [0.008 * S, 0.052 * S], [0.008 * S, 0.056 * S], [0, 0.056 * S]
  ], 8);
  for (let t = 0; t < 3; t++) {
    const tee = makeMesh(`bag_tee_${t + 1}`, teeGeo, matWoodTee);
    tee.position.set((-0.104 + t * 0.016) * S, L.baseH + 0.232 * S, L.rBagZ * 1.11);
    animGroup.add(tee);
  }
  teeGeo.dispose();

  // 5. Left Apparel Pocket + Right Cooler Pocket + Umbrella Sleeve (Asymmetric Hero Detail)
  const pocketApparelGeo = makeRoundedBox(0.092 * S, 0.44 * S, 0.175 * S, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 });
  const pocketApparel = markNamedPart(makeMesh('bag_pocket_apparel_l', pocketApparelGeo, matLeather));
  pocketApparel.position.set(L.rBagX * 0.88, L.baseH + 0.28 * S, 0.008 * S);
  animGroup.add(pocketApparel);
  pocketApparelGeo.dispose();

  const zipLGeo = makeRoundedBox(0.016 * S, 0.34 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const zipL = makeMesh('bag_zip_apparel_l', zipLGeo, matAccent);
  zipL.position.set(L.rBagX * 1.18, L.baseH + 0.29 * S, 0.048 * S);
  animGroup.add(zipL);
  zipLGeo.dispose();

  const zipPullL = makeMesh('bag_zip_pull_l', zipPullGeo, matBrass);
  zipPullL.position.set(L.rBagX * 1.24, L.baseH + 0.42 * S, 0.050 * S);
  animGroup.add(zipPullL);

  const pocketCoolerGeo = makeRoundedBox(0.088 * S, 0.34 * S, 0.165 * S, 0.026 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const pocketCooler = markNamedPart(makeMesh('bag_pocket_cooler_r', pocketCoolerGeo, matTrim));
  pocketCooler.position.set(-L.rBagX * 0.88, L.baseH + 0.23 * S, 0.012 * S);
  animGroup.add(pocketCooler);
  pocketCoolerGeo.dispose();

  // Tucked Tour Umbrella on Right Flank (-X)
  const umbBodyGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.04 * S], [0.024 * S, 0.12 * S],
    [0.026 * S, 0.56 * S], [0.014 * S, 0.62 * S], [0, 0.62 * S]
  ], lodSeg(12, 8));
  const umbBody = markNamedPart(makeMesh('bag_umbrella_body', umbBodyGeo, matAccent));
  umbBody.position.set(-L.rBagX * 1.06, L.baseH + 0.08 * S, -0.055 * S);
  umbBody.rotation.z = 0.03;
  animGroup.add(umbBody);
  umbBodyGeo.dispose();

  const umbHandleGeo = makeRoundedBox(0.024 * S, 0.085 * S, 0.024 * S, 0.009 * S, 1, 2.5);
  const umbHandle = makeMesh('bag_umbrella_handle', umbHandleGeo, matRubber);
  umbHandle.position.set(-L.rBagX * 1.08, L.baseH + 0.72 * S, -0.055 * S);
  animGroup.add(umbHandle);
  umbHandleGeo.dispose();

  const umbStrapGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.062 * S, 0.006 * S, 1, 2.4);
  const umbStrap = makeMesh('bag_umbrella_loop', umbStrapGeo, matRubber);
  umbStrap.position.set(-L.rBagX * 0.98, L.baseH + 0.44 * S, -0.055 * S);
  animGroup.add(umbStrap);
  umbStrapGeo.dispose();

  // 6. Back Quilted Hip Pad + Ergonomic Carry Strap + Caddy Towel + Clip-On GPS Rangefinder
  const hipPadGeo = makeRoundedBox(0.185 * S, 0.24 * S, 0.052 * S, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const hipPad = markNamedPart(makeMesh('bag_back_hip_pad', hipPadGeo, matRubber));
  hipPad.position.set(0, L.baseH + 0.24 * S, -L.rBagZ * 0.94);
  animGroup.add(hipPad);
  hipPadGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);
  const dRingTop = makeMesh('bag_strap_ring_top', dRingGeo, matBrass);
  dRingTop.position.set(0.045 * S, L.bagH - 0.12 * S, -L.rBagZ * 0.98);
  animGroup.add(dRingTop);

  const dRingBot = makeMesh('bag_strap_ring_bot', dRingGeo, matBrass);
  dRingBot.position.set(0.055 * S, L.baseH + 0.14 * S, -L.rBagZ * 0.98);
  animGroup.add(dRingBot);

  const strapPts = [
    [0.045 * S, L.bagH - 0.12 * S, -L.rBagZ * 0.98],
    [0.105 * S, L.bagH * 0.68, -L.rBagZ * 1.48],
    [0.125 * S, L.bagH * 0.46, -L.rBagZ * 1.56],
    [0.095 * S, L.bagH * 0.28, -L.rBagZ * 1.38],
    [0.055 * S, L.baseH + 0.14 * S, -L.rBagZ * 0.98]
  ];
  const strapGeo = makeTaperedTube(strapPts, [0.016 * S, 0.022 * S, 0.025 * S, 0.020 * S, 0.016 * S], lodSeg(14, 8), 8, {
    profile: 'strap', aspect: 2.3, normalHint: [0, 0, -1]
  });
  const carryStrap = markNamedPart(makeMesh('bag_carry_strap', strapGeo, matAccent));
  animGroup.add(carryStrap);
  strapGeo.dispose();

  const strapPadPts = [
    [0.108 * S, L.bagH * 0.64, -L.rBagZ * 1.50],
    [0.128 * S, L.bagH * 0.46, -L.rBagZ * 1.58],
    [0.102 * S, L.bagH * 0.32, -L.rBagZ * 1.44]
  ];
  const strapPadGeo = makeTaperedTube(strapPadPts, [0.028 * S, 0.032 * S, 0.028 * S], 8, 8, {
    profile: 'strap', aspect: 2.1, normalHint: [0, 0, -1]
  });
  animGroup.add(makeMesh('bag_strap_cushion', strapPadGeo, matRubber));
  strapPadGeo.dispose();

  // Brass Towel Carabiner + Draped Microfiber Caddy Towel (Front-Left)
  const towelRing = makeMesh('bag_towel_ring', dRingGeo, matBrass);
  towelRing.position.set(L.rBagX * 0.84, L.bagH - 0.10 * S, L.rBagZ * 0.72);
  towelRing.rotation.y = Math.PI * 0.3;
  animGroup.add(towelRing);
  dRingGeo.dispose();

  const towelGeo = makeSubdividedSheet(0.115 * S, 0.26 * S, 0.008 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.48, bottomWidthRatio: 1.05,
    curveZ: 0.014 * S, wrapCurvX: 1.2, pleatAmp: 0.009 * S, pleatCount: 3, centered: false
  });
  const towelMesh = markNamedPart(makeMesh('bag_caddy_towel', towelGeo, matTowel));
  towelMesh.receiveShadow = false;
  towelMesh.position.set(L.rBagX * 0.88, L.bagH - 0.115 * S, L.rBagZ * 0.76);
  towelMesh.rotation.y = 0.62;
  animGroup.add(towelMesh);
  towelGeo.dispose();

  // Clip-On GPS Rangefinder Pod (Front-Right Collar)
  const rfBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.044 * S, 0.012 * S, 1, 2.6));
  const rfPod = markNamedPart(makeMesh('bag_rangefinder_pod', rfBodyGeo, matRubber));
  rfPod.position.set(-L.rBagX * 0.78, L.bagH - 0.125 * S, L.rBagZ * 0.80);
  rfPod.rotation.y = -0.55;
  animGroup.add(rfPod);
  rfBodyGeo.dispose();

  mountSurfaceDecal('bag_rangefinder_hud', rfPod, matRangefinderScreen, [0.048 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Hollow Tour Rain Hood (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bagH - 0.012 * S, -L.rBagZ * 0.88], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hoodGeo = makeVaultedChestBox(
    L.rBagX * 2.02, L.rBagX * 1.66, L.hoodH,
    L.rBagZ * 2.02, L.rBagZ * 1.62, L.hoodArchH,
    { hollow: true, wallThickness: L.hoodWall }
  );
  const hoodMesh = markNamedPart(makeMesh('bag_rain_hood', hoodGeo, matLeather));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.rBagZ * 0.88);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hoodBandGeo = makeVaultedChestBox(
    0.036 * S, 0.032 * S, L.hoodH + 0.008 * S,
    L.rBagZ * 2.04, L.rBagZ * 1.64, L.hoodArchH + 0.008 * S,
    { hollow: true, wallThickness: 0.012 * S }
  );
  const hoodBand = makeMesh('bag_rain_hood_zip', hoodBandGeo, matTrim);
  hoodBand.position.set(0, L.hoodH * 0.5, L.rBagZ * 0.88);
  lidOffset.add(hoodBand);
  hoodBandGeo.dispose();

  const hoodSnapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const hoodSnap = makeMesh('bag_rain_hood_snap', hoodSnapGeo, matBrass);
  hoodSnap.position.set(0, 0.016 * S, L.rBagZ * 1.88);
  lidOffset.add(hoodSnap);
  hoodSnapGeo.dispose();
  zipPullGeo.dispose();

  // 8. Optional Deployable Kickstand Legs (hasStandLegs)
  let standPivot = null;
  if (hasStandLegs) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.044 * S, 0.010 * S, 1, 2.5));
    const bracket = markNamedPart(makeMesh('bag_stand_bracket', bracketGeo, matRubber));
    bracket.position.set(0, L.standPivotY, L.standPivotZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    standPivot = markNamedPart(mountPivotAtLocal('stand_pivot', animGroup, [0, L.standPivotY, L.standPivotZ], {
      role: 'kickstand_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-24, 6] },
      defaultOpenRatio: 0.85
    }));
    const standOffset = makeOffsetGroup(standPivot, 'stand_open_offset', { rot: [0, 0, 0] });

    const footPadGeo = makeRoundedBox(0.042 * S, 0.024 * S, 0.056 * S, 0.008 * S, 1, 2.4);
    for (const [idx, sx] of [[1, 1], [2, -1]]) {
      const pTop = [sx * 0.044 * S, 0, -0.006 * S];
      const pBot = [sx * 0.205 * S, -L.standPivotY + 0.014 * S, -0.255 * S];
      const leg = makeStrutBetween(`bag_stand_leg_${idx}`, pTop, pBot, [0.011 * S, 0.0095 * S], matGraphite, {
        embedA: 0.010 * S, embedB: 0.008 * S, radialSeg: 8, parent: standOffset
      });
      markNamedPart(leg);

      const footPad = makeMesh(`bag_stand_foot_${idx}`, footPadGeo, matRubber);
      footPad.position.set(pBot[0], -L.standPivotY + 0.012 * S, pBot[2]);
      standOffset.add(footPad);

      const pMid = [
        (pTop[0] + pBot[0]) * 0.52,
        (pTop[1] + pBot[1]) * 0.52,
        (pTop[2] + pBot[2]) * 0.52
      ];
      makeStrutBetween(`bag_stand_wire_${idx}`, [sx * 0.065 * S, -L.standPivotY + L.baseH * 0.55, 0.03 * S], pMid, 0.004 * S, matChrome, {
        embed: 0.008 * S, radialSeg: 6, parent: standOffset
      });
    }
    footPadGeo.dispose();
  }

  // 9. Procedural Golf Club Set (0..7 clubs inside 4-way divider well)
  if (clubCount > 0) {
    const clubSpecs = [
      { id: 'driver',   kind: 'wood_cover', bx:  0.044, bz: -0.048, tx:  0.062, tz: -0.064, h: 0.325, headScale: 1.00, matHead: matAccent },
      { id: 'wood3',    kind: 'wood_cover', bx: -0.044, bz: -0.046, tx: -0.060, tz: -0.062, h: 0.275, headScale: 0.84, matHead: matTrim },
      { id: 'putter',   kind: 'putter',     bx:  0.002, bz:  0.056, tx:  0.004, tz:  0.072, h: 0.165, headScale: 1.00, matHead: matChrome },
      { id: 'iron7',    kind: 'iron',       bx:  0.052, bz:  0.014, tx:  0.072, tz:  0.022, h: 0.230, headScale: 1.00, matHead: matChrome },
      { id: 'iron9',    kind: 'iron',       bx: -0.052, bz:  0.014, tx: -0.072, tz:  0.022, h: 0.205, headScale: 0.96, matHead: matChrome },
      { id: 'wedge',    kind: 'iron',       bx:  0.042, bz:  0.054, tx:  0.058, tz:  0.068, h: 0.180, headScale: 0.92, matHead: matBrass },
      { id: 'hybrid5',  kind: 'hybrid',     bx: -0.002, bz: -0.054, tx: -0.004, tz: -0.072, h: 0.250, headScale: 0.90, matHead: matGraphite }
    ];

    const ironHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.012 * S, -0.024 * S], [0.054 * S, -0.028 * S], [0.062 * S, 0.012 * S], [0.026 * S, 0.026 * S], [-0.014 * S, 0.012 * S]],
      0.013 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const putterHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    const putterInsertGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const hybridHeadGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.92, seed: 11 });

    for (let i = 0; i < clubCount; i++) {
      const c = clubSpecs[i];
      const pBot = [c.bx * S, L.bagH - 0.14 * S, c.bz * S];
      const pTop = [c.tx * S, L.bagH + c.h * S, c.tz * S];
      const shaftMat = c.kind === 'wood_cover' || c.kind === 'hybrid' ? matGraphite : matChrome;
      makeStrutBetween(`club_shaft_${c.id}`, pBot, pTop, 0.0055 * S, shaftMat, {
        embedA: 0.01 * S, embedB: 0.012 * S, radialSeg: 6, parent: animGroup
      });

      if (c.kind === 'wood_cover') {
        const hs = c.headScale;
        const sockGeo = makeLatheProfile([
          [0, 0], [0.016 * S * hs, 0], [0.024 * S * hs, 0.06 * S * hs],
          [0.038 * S * hs, 0.11 * S * hs], [0, 0.11 * S * hs]
        ], 10);
        const sock = makeMesh(`club_sock_${c.id}`, sockGeo, matTrim);
        sock.position.set(pTop[0], pTop[1] - 0.10 * S * hs, pTop[2]);
        animGroup.add(sock);
        sockGeo.dispose();

        const coverGeo = makeSmoothBlob(0.052 * S * hs, {
          wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 0.96, scaleY: 1.12, scaleZ: 1.24, seed: 3 + i
        });
        const cover = markNamedPart(makeMesh(`club_headcover_${c.id}`, coverGeo, c.matHead));
        cover.position.set(pTop[0], pTop[1] + 0.012 * S * hs, pTop[2] + 0.012 * S * hs);
        animGroup.add(cover);
        coverGeo.dispose();

        const pomGeo = makeSmoothBlob(0.020 * S * hs, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 4.0, seed: 19 + i });
        const pom = makeMesh(`club_pom_${c.id}`, pomGeo, matTrim);
        pom.position.set(pTop[0], pTop[1] + 0.070 * S * hs, pTop[2] + 0.010 * S * hs);
        animGroup.add(pom);
        pomGeo.dispose();
      } else if (c.kind === 'putter') {
        const pHead = markNamedPart(makeMesh(`club_head_${c.id}`, putterHeadGeo, c.matHead));
        pHead.position.set(pTop[0] + 0.022 * S, pTop[1] + 0.008 * S, pTop[2]);
        animGroup.add(pHead);
        const pIns = makeMesh(`club_putter_insert_${c.id}`, putterInsertGeo, matBrass);
        pIns.position.set(pTop[0] + 0.022 * S, pTop[1] + 0.008 * S, pTop[2] + 0.015 * S);
        animGroup.add(pIns);
      } else if (c.kind === 'hybrid') {
        const hHead = markNamedPart(makeMesh(`club_head_${c.id}`, hybridHeadGeo, c.matHead));
        hHead.position.set(pTop[0] + 0.018 * S, pTop[1] + 0.006 * S, pTop[2] + 0.006 * S);
        animGroup.add(hHead);
      } else {
        const iHead = markNamedPart(makeMesh(`club_head_${c.id}`, ironHeadGeo, c.matHead));
        iHead.position.set(pTop[0], pTop[1] + 0.006 * S, pTop[2]);
        iHead.rotation.y = c.tx >= 0 ? -0.35 : Math.PI + 0.35;
        iHead.rotation.z = 0.22;
        animGroup.add(iHead);
      }
    }

    ironHeadGeo.dispose();
    putterHeadGeo.dispose();
    putterInsertGeo.dispose();
    hybridHeadGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bagH - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.baseH + 0.14 * S, L.rBagZ * 1.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH, L.rBagZ * 0.88], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseCupMesh, barrelMesh, collarMesh, pocketBall, pocketMid], {
    name: 'col_golf_bag_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (standPivot) {
    addAutoCollider(standPivot, {
      name: 'col_golf_bag_stand',
      type: 'box',
      parentNode: standPivot,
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