// Asset: farm_wheelbarrow | Pack: farm | OpenPoly3D V1.0 Recipe
// Vinyl-chibi stylized farm wheelbarrow with hollow sloped tray, spoked front wheel pivot,
// harvest cargo variants, painted farm plaque decal, and asymmetric brass side lantern.

export const meta = {
  id: 'farm_wheelbarrow',
  name: 'Farm Wheelbarrow',
  pack: 'farm',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'harvest_carrier', 'rotary_wheel', 'customizable_colorway'],
  sceneTags: ['farm', 'wheelbarrow', 'agriculture', 'harvest', 'garden', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wheelbarrow tray cavity for crops, soil sacks, or farm pickups',
    top_stack: 'Above tray cargo rim for stacked crates or small farm props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'barn_red',
      options: ['barn_red', 'meadow_green', 'vintage_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    loadType: {
      type: 'select',
      group: 'structure',
      default: 'harvest_pumpkins',
      options: ['harvest_pumpkins', 'soil_and_tools', 'empty']
    },
    hasSideLantern: {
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
      label: 'Barn Red Harvest Barrow',
      values: { colorway: 'barn_red', accentColor: '', trayWidth: 0.62, loadType: 'harvest_pumpkins', hasSideLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Barrow',
      values: { colorway: 'vintage_oak', accentColor: '', trayWidth: 0.50, loadType: 'empty', hasSideLantern: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Meadow Harvest',
      values: { colorway: 'meadow_green', accentColor: '', trayWidth: 0.78, loadType: 'harvest_pumpkins', hasSideLantern: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Dusk Lantern Soil Barrow',
      values: { colorway: 'barn_red', accentColor: '#FF9E2C', trayWidth: 0.66, loadType: 'soil_and_tools', hasSideLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Oak Garden Barrow',
      values: { colorway: 'vintage_oak', accentColor: '#FFE066', trayWidth: 0.70, loadType: 'soil_and_tools', hasSideLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'farm_wooden_hay_cart',
    'farm_scarecrow_post',
    'farm_watering_can',
    'farm_harvest_pumpkin_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['barn_red', 'meadow_green', 'vintage_oak'], 'barn_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.50, 0.78, 0.62);
  const loadType = pick(options.loadType, ['harvest_pumpkins', 'soil_and_tools', 'empty'], 'harvest_pumpkins');
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, loadType, hasSideLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    barn_red:     { tray: '#C93B4B', wood: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', rim: '#E8DFD0', glow: '#FF9E2C' },
    meadow_green: { tray: '#3B8C5A', wood: '#8F6038', iron: '#384048', brass: '#D9A74A', rim: '#F2E8D5', glow: '#FFBE42' },
    vintage_oak:  { tray: '#8E5E34', wood: '#6E4726', iron: '#343A42', brass: '#C9963E', rim: '#B8C4D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.barn_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth * S;
  const trayHalfW = trayW * 0.5;
  const wallT = 0.032 * S;
  const rWheel = 0.21 * S;
  const tireW = 0.085 * S;
  const wheelY = rWheel;
  const wheelZ = 0.54 * S;
  const frameY = 0.34 * S;
  const trayBotY = frameY + 0.024 * S;
  const trayTopY = trayBotY + 0.29 * S;
  const trayRearBotZ = -0.34 * S;
  const trayFrontBotZ = 0.20 * S;
  const trayRearTopZ = -0.42 * S;
  const trayFrontTopZ = 0.44 * S;
  const handleEndZ = -0.84 * S;
  const handleY = 0.45 * S;
  const forkHalfW = tireW * 0.5 + 0.044 * S;
  const shaftMidHalfW = Math.min(trayHalfW * 0.62, 0.21 * S);
  const handleHalfW = Math.min(trayHalfW * 0.82, 0.28 * S);
  const legZ = -0.24 * S;
  const footPadH = 0.022 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.42);

  const L = strictLayout({
    S, trayW, trayHalfW, wallT, rWheel, tireW, wheelY, wheelZ,
    frameY, trayBotY, trayTopY, trayRearBotZ, trayFrontBotZ,
    trayRearTopZ, trayFrontTopZ, handleEndZ, handleY,
    forkHalfW, shaftMidHalfW, handleHalfW, legZ, footPadH, smooth
  });

  const isWoodTray = colorway === 'vintage_oak';
  const matTray = makeMat('mat_wb_tray', isWoodTray ? 'wood_natural' : 'primary_surface', {
    color: pal.tray,
    roughness: isWoodTray ? 0.72 : 0.44,
    metalness: isWoodTray ? 0.02 : 0.16,
    hdrMetalness: isWoodTray ? 0.04 : 0.32,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_wb_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_wb_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_wb_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRim = makeMat('mat_wb_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
  });
  const matTire = makeMat('mat_wb_tire', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_wb_grip', 'secondary_trim', {
    color: '#4F3420', roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matSoil = makeMat('mat_wb_soil', 'stone_mineral', {
    color: '#4D3624', roughness: 0.92, metalness: 0.0
  });
  const matPumpkin = makeMat('mat_wb_pumpkin', 'organic_skin', {
    color: '#E67324', roughness: 0.46, metalness: 0.02
  });
  const matCarrot = makeMat('mat_wb_carrot', 'organic_skin', {
    color: '#F06A28', roughness: 0.48, metalness: 0.02
  });
  const matFoliage = makeMat('mat_wb_foliage', 'cloth_accent', {
    color: '#4E9A42', roughness: 0.68, metalness: 0.02
  });
  const matBurlap = makeMat('mat_wb_burlap', 'cloth_accent', {
    color: '#C7A97B', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matSteel = makeMat('mat_wb_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLanternGlow = makeMat('mat_wb_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.barn_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wb_tray) matByName.mat_wb_tray.color.set(p.tray);
    if (matByName.mat_wb_wood) matByName.mat_wb_wood.color.set(p.wood);
    if (matByName.mat_wb_iron) matByName.mat_wb_iron.color.set(p.iron);
    if (matByName.mat_wb_brass) matByName.mat_wb_brass.color.set(p.brass);
    if (matByName.mat_wb_rim) matByName.mat_wb_rim.color.set(p.rim);
    if (matByName.mat_wb_lantern_glow) {
      matByName.mat_wb_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_wb_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_wb_lantern_glow, gHex, 1.55);
    }
  });

  // ---- 1. Hollow Sloped Wheelbarrow Tray (5-Wall Sculpted Shell + Rolled Top Rim) ----
  const floorLen = L.trayFrontBotZ - L.trayRearBotZ;
  const floorCenterZ = (L.trayRearBotZ + L.trayFrontBotZ) * 0.5;
  const floorGeo = makeRoundedBox(L.trayW - L.wallT * 1.2, L.wallT, floorLen + L.wallT * 0.4, 0.008 * S, 1, L.smooth);
  const floorMesh = markNamedPart(makeMesh('wb_tray_floor', floorGeo, matTray));
  floorMesh.position.set(0, L.trayBotY + L.wallT * 0.5, floorCenterZ);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const sidePts = [
    [L.trayRearBotZ, L.trayBotY],
    [L.trayFrontBotZ, L.trayBotY],
    [L.trayFrontTopZ, L.trayTopY],
    [L.trayRearTopZ, L.trayTopY]
  ];
  const sideGeo = makeBeveledExtrude(sidePts, L.wallT, 0.008 * S, {
    axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
  });
  let sideLeftMesh = null;
  for (const sgn of [-1, 1]) {
    const sideMesh = markNamedPart(makeMesh(`wb_tray_side_${sgn > 0 ? 'l' : 'r'}`, sideGeo, matTray));
    sideMesh.position.set(sgn * (L.trayHalfW - L.wallT * 0.5), 0, 0);
    animGroup.add(sideMesh);
    if (sgn > 0) sideLeftMesh = sideMesh;
  }
  sideGeo.dispose();

  const dzFront = L.trayFrontTopZ - L.trayFrontBotZ;
  const dyTray = L.trayTopY - L.trayBotY;
  const frontWallLen = Math.hypot(dzFront, dyTray);
  const frontTiltX = Math.atan2(dzFront, dyTray);
  const frontWallGeo = makeRoundedBox(L.trayW - L.wallT * 1.3, frontWallLen, L.wallT, 0.009 * S, 1, L.smooth);
  const frontWall = markNamedPart(makeMesh('wb_tray_front', frontWallGeo, matTray));
  frontWall.position.set(0, (L.trayBotY + L.trayTopY) * 0.5, (L.trayFrontBotZ + L.trayFrontTopZ) * 0.5);
  frontWall.rotation.x = frontTiltX;
  animGroup.add(frontWall);
  frontWallGeo.dispose();

  const dzRear = L.trayRearTopZ - L.trayRearBotZ;
  const rearWallLen = Math.hypot(dzRear, dyTray);
  const rearTiltX = Math.atan2(dzRear, dyTray);
  const rearWallGeo = makeRoundedBox(L.trayW - L.wallT * 1.3, rearWallLen, L.wallT, 0.009 * S, 1, L.smooth);
  const rearWall = markNamedPart(makeMesh('wb_tray_rear', rearWallGeo, matTray));
  rearWall.position.set(0, (L.trayBotY + L.trayTopY) * 0.5, (L.trayRearBotZ + L.trayRearTopZ) * 0.5);
  rearWall.rotation.x = rearTiltX;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rimX = L.trayHalfW - L.wallT * 0.45;
  const rimPts = [
    [rimX, L.trayTopY, L.trayRearTopZ],
    [rimX, L.trayTopY, (L.trayRearTopZ + L.trayFrontTopZ) * 0.5],
    [rimX, L.trayTopY, L.trayFrontTopZ],
    [0, L.trayTopY, L.trayFrontTopZ + 0.012 * S],
    [-rimX, L.trayTopY, L.trayFrontTopZ],
    [-rimX, L.trayTopY, (L.trayRearTopZ + L.trayFrontTopZ) * 0.5],
    [-rimX, L.trayTopY, L.trayRearTopZ],
    [0, L.trayTopY, L.trayRearTopZ - 0.010 * S]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.022 * S, 28, 10, { closed: true, profile: 'round' }));
  const rimMesh = markNamedPart(makeMesh('wb_tray_rim', rimGeo, matRim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // ---- 2. Secondary Structural Brackets, Side Ribs, Rivets & Farm Plaque Decal ----
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, dyTray * 0.84, 0.036 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    for (const [ri, rz] of [[1, -0.22 * S], [2, 0.08 * S]]) {
      const rib = makeMesh(`wb_side_rib_${sgn > 0 ? 'l' : 'r'}_${ri}`, ribGeo, matIron);
      rib.position.set(sgn * (L.trayHalfW + 0.005 * S), L.trayBotY + dyTray * 0.48, rz);
      animGroup.add(rib);

      for (const ry of [L.trayBotY + 0.07 * S, L.trayTopY - 0.06 * S]) {
        const riv = makeMesh(`wb_rivet_${sgn > 0 ? 'l' : 'r'}_${ri}_${ry > L.trayBotY + 0.15 * S ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sgn * (L.trayHalfW + 0.014 * S), ry, rz);
        animGroup.add(riv);
      }
    }
    const strapFront = makeStrutBetween(
      `wb_corner_strap_f_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.trayHalfW + 0.006 * S), L.trayBotY + 0.02 * S, L.trayFrontBotZ],
      [sgn * (L.trayHalfW + 0.006 * S), L.trayTopY - 0.015 * S, L.trayFrontTopZ],
      0.016 * S, matIron, { parent: animGroup, embed: 0.012 * S }
    );
    const strapRear = makeStrutBetween(
      `wb_corner_strap_r_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.trayHalfW + 0.006 * S), L.trayBotY + 0.02 * S, L.trayRearBotZ],
      [sgn * (L.trayHalfW + 0.006 * S), L.trayTopY - 0.015 * S, L.trayRearTopZ],
      0.016 * S, matIron, { parent: animGroup, embed: 0.012 * S }
    );
    void strapFront; void strapRear;
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_wb_farm_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7E7CE';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST CO.', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EST. FARM NO. 04', w * 0.5, h * 0.72, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('wb_rear_plaque', rearWall, matPlaqueDecal, [Math.min(0.32 * S, L.trayW * 0.58), 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // ---- 3. Twin Hardwood Shafts, Grips, Underframe Cross-Braces & Rear Kickstand Legs ----
  const gripGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.005 * S], [0.028 * S, 0.03 * S], [0.026 * S, 0.15 * S], [0.022 * S, 0.18 * S], [0, 0.185 * S]
  ], 12);
  const capGeo = makeLatheProfile([[0, 0], [0.025 * S, 0.004 * S], [0.024 * S, 0.018 * S], [0, 0.022 * S]], 10);
  const bolsterGeo = makeRoundedBox(0.055 * S, 0.048 * S, 0.08 * S, 0.008 * S, 1, 2.6);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footPadH, 0.095 * S, 0.007 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const shaftPts = [
      [sgn * L.forkHalfW, L.wheelY, L.wheelZ],
      [sgn * L.shaftMidHalfW, L.frameY - 0.01 * S, 0.12 * S],
      [sgn * L.shaftMidHalfW, L.frameY, -0.28 * S],
      [sgn * L.handleHalfW, L.handleY, L.handleEndZ]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.022 * S, 0.024 * S, 0.024 * S, 0.020 * S], 18, 10, { profile: 'rect', aspect: 1.15 });
    const shaft = markNamedPart(makeMesh(`wb_shaft_${sgn > 0 ? 'l' : 'r'}`, shaftGeo, matWood));
    animGroup.add(shaft);
    shaftGeo.dispose();

    const grip = makeMesh(`wb_handle_grip_${sgn > 0 ? 'l' : 'r'}`, gripGeo, matGrip);
    grip.position.set(sgn * L.handleHalfW, L.handleY, L.handleEndZ);
    grip.rotation.x = Math.PI * 0.5 - 0.19;
    animGroup.add(grip);

    const endCap = makeMesh(`wb_handle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    endCap.position.set(sgn * L.handleHalfW, L.handleY + 0.002 * S, L.handleEndZ - 0.008 * S);
    endCap.rotation.x = -Math.PI * 0.5 - 0.19;
    animGroup.add(endCap);

    // Tray-to-shaft bolsters (zero gap)
    for (const [bi, bz] of [[1, 0.10 * S], [2, -0.24 * S]]) {
      const bol = makeMesh(`wb_bolster_${sgn > 0 ? 'l' : 'r'}_${bi}`, bolsterGeo, matWood);
      bol.position.set(sgn * L.shaftMidHalfW, L.frameY + 0.02 * S, bz);
      animGroup.add(bol);
    }

    // Diagonal front nose brace
    makeStrutBetween(
      `wb_nose_strut_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.forkHalfW, L.wheelY + 0.01 * S, L.wheelZ - 0.02 * S],
      [sgn * (L.trayHalfW * 0.62), L.trayTopY - 0.05 * S, L.trayFrontTopZ - 0.04 * S],
      0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );

    // Rear kickstand leg from shaft down to y = 0 foot pad
    const legTop = [sgn * L.shaftMidHalfW, L.frameY, L.legZ];
    const legKnee = [sgn * (L.shaftMidHalfW + 0.03 * S), L.frameY * 0.45, L.legZ - 0.03 * S];
    const legBot = [sgn * (L.shaftMidHalfW + 0.045 * S), L.footPadH * 0.7, L.legZ - 0.045 * S];
    const legGeo = makeTaperedTube([legTop, legKnee, legBot], [0.020 * S, 0.018 * S, 0.018 * S], 12, 8, { profile: 'rect', aspect: 1.25 });
    const legMesh = markNamedPart(makeMesh(`wb_leg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matIron));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footPad = makeMesh(`wb_foot_pad_${sgn > 0 ? 'l' : 'r'}`, footGeo, matIron);
    footPad.position.set(legBot[0], L.footPadH * 0.5, legBot[2]);
    animGroup.add(footPad);

    // Diagonal leg stabilizer strut forward to underframe
    makeStrutBetween(
      `wb_leg_brace_${sgn > 0 ? 'l' : 'r'}`,
      [legKnee[0], legKnee[1], legKnee[2]],
      [sgn * L.shaftMidHalfW, L.frameY - 0.005 * S, 0.06 * S],
      0.013 * S, matIron, { parent: animGroup, embed: 0.018 * S }
    );
  }
  gripGeo.dispose(); capGeo.dispose(); bolsterGeo.dispose(); footGeo.dispose();

  // Horizontal cross-bars tying left & right shafts and rear legs
  makeStrutBetween('wb_cross_frame_f', [-L.shaftMidHalfW, L.frameY - 0.005 * S, 0.08 * S], [L.shaftMidHalfW, L.frameY - 0.005 * S, 0.08 * S], 0.017 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('wb_cross_frame_r', [-L.shaftMidHalfW, L.frameY, L.legZ], [L.shaftMidHalfW, L.frameY, L.legZ], 0.017 * S, matIron, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('wb_leg_crossbar', [-(L.shaftMidHalfW + 0.035 * S), L.frameY * 0.42, L.legZ - 0.032 * S], [L.shaftMidHalfW + 0.035 * S, L.frameY * 0.42, L.legZ - 0.032 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });

  // Forward wheel bumper hoop
  const bumperPts = [
    [-L.forkHalfW, L.wheelY, L.wheelZ],
    [-L.forkHalfW * 0.92, L.wheelY + 0.02 * S, L.wheelZ + L.rWheel + 0.055 * S],
    [0, L.wheelY + 0.03 * S, L.wheelZ + L.rWheel + 0.075 * S],
    [L.forkHalfW * 0.92, L.wheelY + 0.02 * S, L.wheelZ + L.rWheel + 0.055 * S],
    [L.forkHalfW, L.wheelY, L.wheelZ]
  ];
  const bumperGeo = bakeConvexEdgeHighlight(makeTaperedTube(bumperPts, 0.016 * S, 16, 8, { profile: 'round' }));
  const bumperMesh = markNamedPart(makeMesh('wb_front_bumper', bumperGeo, matIron));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Solid axle shaft & outer fork axle nuts
  makeStrutBetween('wb_front_axle', [-(L.forkHalfW + 0.024 * S), L.wheelY, L.wheelZ], [L.forkHalfW + 0.024 * S, L.wheelY, L.wheelZ], 0.016 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  const nutGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.018 * S, 6);
  for (const sgn of [-1, 1]) {
    const nut = makeMesh(`wb_axle_nut_${sgn > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
    nut.rotation.z = Math.PI * 0.5;
    nut.position.set(sgn * (L.forkHalfW + 0.026 * S), L.wheelY, L.wheelZ);
    animGroup.add(nut);
  }
  nutGeo.dispose();

  // ---- 4. Articulated Front Wheel (`wheel_front_pivot` — Zeroed Rest Pose, Spin around X) ----
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const rRim = L.rWheel * 0.64;
  const hw = L.tireW * 0.5;
  const tireProfile = [
    [rRim * 0.94, -hw * 0.72],
    [L.rWheel * 0.92, -hw],
    [L.rWheel, -hw * 0.52],
    [L.rWheel, hw * 0.52],
    [L.rWheel * 0.92, hw],
    [rRim * 0.94, hw * 0.72],
    [rRim * 0.94, -hw * 0.72]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 24);
  const tireMesh = markNamedPart(makeMesh('wb_front_tire', tireGeo, matTire));
  tireMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(tireMesh);
  tireGeo.dispose();

  const rimDishGeo = makeLatheProfile([
    [0, -hw * 0.58], [rRim * 0.34, -hw * 0.58], [rRim * 0.96, -hw * 0.42],
    [rRim * 0.96, hw * 0.42], [rRim * 0.34, hw * 0.58], [0, hw * 0.58]
  ], 18);
  const rimDish = makeMesh('wb_wheel_rim', rimDishGeo, matRim);
  rimDish.rotation.z = Math.PI * 0.5;
  wheelPivot.add(rimDish);
  rimDishGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -hw * 0.76], [0.042 * S, -hw * 0.76], [0.048 * S, -hw * 0.55],
    [0.048 * S, hw * 0.55], [0.042 * S, hw * 0.76], [0, hw * 0.76]
  ], 12);
  const hubMesh = makeMesh('wb_wheel_hub', hubGeo, matBrass);
  hubMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(hubMesh);
  hubGeo.dispose();

  for (let sp = 0; sp < 6; sp++) {
    const ang = (sp / 6) * Math.PI * 2;
    const py = Math.cos(ang) * (rRim * 0.92);
    const pz = Math.sin(ang) * (rRim * 0.92);
    makeStrutBetween(`wb_wheel_spoke_${sp + 1}`, [0, 0, 0], [0, py, pz], 0.011 * S, matIron, { parent: wheelPivot, embed: 0.012 * S });
  }

  // ---- 5. Cargo Load Variants (`harvest_pumpkins` | `soil_and_tools` | `empty`) ----
  if (loadType === 'harvest_pumpkins' || loadType === 'soil_and_tools') {
    const soilMoundGeo = makeSmoothBlob(L.trayHalfW * 0.72, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.8,
      scaleX: 1.05, scaleY: 0.42, scaleZ: 1.18, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('wb_soil_bed', soilMoundGeo, matSoil));
    soilMound.position.set(0, L.trayBotY + 0.14 * S, -0.02 * S);
    animGroup.add(soilMound);
    soilMoundGeo.dispose();
  }

  if (loadType === 'harvest_pumpkins') {
    const pumpkinConfigs = [
      { id: 1, x: -L.trayHalfW * 0.24, y: L.trayBotY + 0.28 * S, z: 0.08 * S, r: 0.125 * S, tilt: 0.12 },
      { id: 2, x: L.trayHalfW * 0.26, y: L.trayBotY + 0.26 * S, z: -0.10 * S, r: 0.105 * S, tilt: -0.16 }
    ];
    for (const pk of pumpkinConfigs) {
      const pGeo = makeSmoothBlob(pk.r, { wSeg: 12, hSeg: 10, amp: 0.09, freq: 5.0, scaleX: 1.12, scaleY: 0.84, scaleZ: 1.12, seed: 20 + pk.id });
      const pMesh = markNamedPart(makeMesh(`wb_pumpkin_${pk.id}`, pGeo, matPumpkin));
      pMesh.position.set(pk.x, pk.y, pk.z);
      pMesh.rotation.set(pk.tilt, pk.id * 1.1, -pk.tilt * 0.7);
      animGroup.add(pMesh);
      pGeo.dispose();

      const stemGeo = makeTaperedTube([
        [pk.x, pk.y + pk.r * 0.68, pk.z],
        [pk.x + 0.015 * S, pk.y + pk.r * 1.02, pk.z - 0.01 * S],
        [pk.x + 0.042 * S, pk.y + pk.r * 1.16, pk.z - 0.02 * S]
      ], [0.018 * S, 0.013 * S, 0.008 * S], 8, 6);
      const stem = makeMesh(`wb_pumpkin_stem_${pk.id}`, stemGeo, matFoliage);
      animGroup.add(stem);
      stemGeo.dispose();
    }

    const carrotGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0.01 * S], [0.026 * S, 0.14 * S], [0.022 * S, 0.165 * S], [0, 0.17 * S]
    ], 10);
    const leafGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 31 });
    for (const [ci, cx, cz, ry] of [[1, 0.10 * S, 0.18 * S, 0.45], [2, -0.06 * S, -0.22 * S, -0.85]]) {
      const car = makeMesh(`wb_carrot_${ci}`, carrotGeo, matCarrot);
      car.position.set(cx, L.trayBotY + 0.27 * S, cz);
      car.rotation.set(1.18 + (rand() - 0.5) * 0.12, ry, 0.25);
      animGroup.add(car);

      const top = makeMesh(`wb_carrot_leaves_${ci}`, leafGeo, matFoliage);
      top.position.set(cx - Math.sin(ry) * 0.04 * S, L.trayBotY + 0.32 * S, cz + Math.cos(ry) * 0.04 * S);
      animGroup.add(top);
    }
    carrotGeo.dispose(); leafGeo.dispose();
  } else if (loadType === 'soil_and_tools') {
    const sackGeo = makeSmoothBlob(0.115 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 2.6, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.25, seed: 42 });
    const sack = markNamedPart(makeMesh('wb_seed_sack', sackGeo, matBurlap));
    sack.position.set(-L.trayHalfW * 0.22, L.trayBotY + 0.27 * S, -0.08 * S);
    sack.rotation.set(0.14, 0.35, -0.10);
    animGroup.add(sack);
    sackGeo.dispose();

    const neckGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.01 * S], [0.024 * S, 0.035 * S], [0.048 * S, 0.07 * S], [0, 0.072 * S]], 10);
    const neck = makeMesh('wb_sack_neck', neckGeo, matBurlap);
    neck.position.set(-L.trayHalfW * 0.22, L.trayBotY + 0.35 * S, -0.04 * S);
    neck.rotation.set(0.28, 0.2, -0.15);
    animGroup.add(neck);
    neckGeo.dispose();

    // Stuck-in garden hand spade leaning out of the soil mound
    const spadeGrip = makeStrutBetween(
      'wb_spade_handle',
      [L.trayHalfW * 0.22, L.trayBotY + 0.24 * S, 0.08 * S],
      [L.trayHalfW * 0.32, L.trayTopY + 0.16 * S, 0.20 * S],
      0.017 * S, matWood, { parent: animGroup, embed: 0.015 * S }
    );
    const spadeBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.13 * S, 0.016 * S, 0.005 * S, 1, 2.8, 0.72));
    const spadeBlade = markNamedPart(makeMesh('wb_spade_blade', spadeBladeGeo, matSteel));
    spadeBlade.position.set(L.trayHalfW * 0.21, L.trayBotY + 0.21 * S, 0.06 * S);
    spadeBlade.rotation.set(0.55, 0.18, -0.22);
    animGroup.add(spadeBlade);
    spadeBladeGeo.dispose();
    void spadeGrip;
  }

  // ---- 6. Hero Asymmetric Focal Accent: Hanging Farm Brass Side Lantern (+X) ----
  if (hasSideLantern) {
    const lanX = L.trayHalfW + 0.135 * S;
    const lanZ = 0.08 * S;
    const hookTopY = L.trayTopY + 0.055 * S;
    const bracketPts = [
      [L.trayHalfW - 0.018 * S, L.trayTopY - 0.055 * S, lanZ],
      [L.trayHalfW + 0.065 * S, L.trayTopY + 0.025 * S, lanZ],
      [lanX, hookTopY, lanZ],
      [lanX, hookTopY - 0.032 * S, lanZ]
    ];
    const bracketGeo = bakeConvexEdgeHighlight(makeTaperedTube(bracketPts, 0.011 * S, 14, 8));
    const bracketMesh = markNamedPart(makeMesh('wb_lantern_bracket', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    const lanTopY = hookTopY - 0.038 * S;
    const lanCoreH = 0.105 * S;
    const rLantern = 0.044 * S;

    const lanCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.18, 0], [rLantern * 0.92, 0.024 * S], [rLantern * 0.34, 0.042 * S], [0, 0.045 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('wb_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanTopY - 0.042 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.72, 0.005 * S], [rLantern * 0.86, lanCoreH * 0.5], [rLantern * 0.72, lanCoreH - 0.005 * S], [0, lanCoreH]
    ], 12);
    const lanCore = markNamedPart(makeMesh('wb_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, lanTopY - 0.042 * S - lanCoreH, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.88, 0.004 * S], [rLantern * 1.05, 0.026 * S], [0, 0.028 * S]
    ], 12);
    const lanBase = makeMesh('wb_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanTopY - 0.042 * S - lanCoreH - 0.024 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const a = (ci / 3) * Math.PI * 2;
      const cx = lanX + Math.cos(a) * (rLantern * 0.96);
      const cz = lanZ + Math.sin(a) * (rLantern * 0.96);
      makeStrutBetween(
        `wb_lantern_cage_${ci + 1}`,
        [cx, lanTopY - 0.042 * S, cz],
        [cx, lanTopY - 0.042 * S - lanCoreH, cz],
        0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S }
      );
    }
  }
  void sideLeftMesh;

  // ---- 7. Sockets & Analytical Physics Collider ----
  addSocket('interior_socket', animGroup, [0, L.trayBotY + 0.16 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.trayTopY + 0.04 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_wheelbarrow_main',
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