// Asset: fishing_hole_ice | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | License: MIT

export const meta = {
  id: 'fishing_hole_ice',
  name: 'Ice Fishing Hole Station',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_station', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'ice', 'winter', 'arctic', 'cozy', 'outdoor', 'station', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the ice fishing water hole for bobbers, fish splashes, or loot pickups',
    top_stack: 'Top of the wooden tackle bucket lid for placing bait cups or small props',
    slot_1: 'Right snowbank equipment mount for ice augers, thermoses, or tackle boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'glacial_pine',
      options: ['glacial_pine', 'nordic_birch', 'aurora_expedition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    floeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.85,
      step: 0.05
    },
    hasCampGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Cozy Glacial Fishing Spot',
      values: { colorway: 'glacial_pine', accentColor: '', floeWidth: 1.55, hasCampGear: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Ice Hole Cutout',
      values: { colorway: 'nordic_birch', accentColor: '', floeWidth: 1.25, hasCampGear: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Expedition Ice Camp',
      values: { colorway: 'aurora_expedition', accentColor: '', floeWidth: 1.85, hasCampGear: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Bite & Lantern Glow',
      values: { colorway: 'glacial_pine', accentColor: '#FF9E2C', floeWidth: 1.60, hasCampGear: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Tip-Up Rig',
      values: { colorway: 'nordic_birch', accentColor: '#00E5FF', floeWidth: 1.75, hasCampGear: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ice_fishing_auger',
    'cozy_wooden_tackle_box',
    'folding_camp_stool',
    'arctic_trout_catch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['glacial_pine', 'nordic_birch', 'aurora_expedition'], 'glacial_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const floeWidth = clamp(options.floeWidth, 1.25, 1.85, 1.55);
  const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, floeWidth, hasCampGear, openAmount, nightMode, scale: scaleVal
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
    glacial_pine: {
      snow: '#EEF5FB',
      iceRim: '#B8E3F8',
      water: '#1F5C87',
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      cloth: '#C93B4B',
      glass: '#8FD3F4',
      glow: '#FF9E2C'
    },
    nordic_birch: {
      snow: '#F4F8FC',
      iceRim: '#A5DCF5',
      water: '#1A4E75',
      wood: '#C89D66',
      darkWood: '#7D5532',
      iron: '#48515C',
      brass: '#E0B25B',
      cloth: '#2F6FD6',
      glass: '#9FE0FA',
      glow: '#00E5FF'
    },
    aurora_expedition: {
      snow: '#E6F0FA',
      iceRim: '#92D5F2',
      water: '#164366',
      wood: '#7A4F2B',
      darkWood: '#52341B',
      iron: '#2E333B',
      brass: '#D9A74A',
      cloth: '#FF8A2B',
      glass: '#8FD3F4',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.glacial_pine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const floeW = floeWidth * S;
  const floeD = floeWidth * 0.94 * S;
  const floeH = 0.14 * S;
  const wellW = 0.68 * S;
  const wellD = 0.68 * S;
  const wellH = 0.156 * S;
  const wellRecessD = 0.115 * S;
  const waterY = wellH - wellRecessD + 0.018 * S;
  const rHole = 0.25 * S;
  const rBobber = 0.036 * S;

  const rigCenterX = -0.34 * S;
  const rigCenterZ = -0.26 * S;
  const rigBaseY = floeH - 0.010 * S;
  const standH = 0.34 * S;
  const leverY = rigBaseY + standH - 0.025 * S;
  const armLen = 0.44 * S;

  const bucketX = -0.44 * S;
  const bucketZ = 0.24 * S;
  const bucketY = floeH - 0.010 * S;
  const rBucketBot = 0.115 * S;
  const rBucketTop = 0.135 * S;
  const bucketH = 0.25 * S;
  const lidThick = 0.028 * S;
  const lidHingeY = bucketY + bucketH;
  const lidHingeZ = bucketZ - rBucketTop * 0.82;

  const stoolX = 0.45 * S;
  const stoolZ = -0.18 * S;
  const stoolY = floeH - 0.010 * S;
  const stoolH = 0.27 * S;
  const stoolW = 0.28 * S;
  const stoolD = 0.24 * S;

  const lanternX = 0.40 * S;
  const lanternZ = 0.27 * S;
  const lanternY = floeH - 0.010 * S;
  const rLantern = 0.072 * S;
  const lanternH = 0.22 * S;

  const signX = -0.02 * S;
  const signZ = -floeD * 0.38;
  const signY = floeH - 0.010 * S;
  const signPostH = 0.42 * S;

  const L = strictLayout({
    S, floeW, floeD, floeH, wellW, wellD, wellH, wellRecessD, waterY, rHole, rBobber,
    rigCenterX, rigCenterZ, rigBaseY, standH, leverY, armLen,
    bucketX, bucketZ, bucketY, rBucketBot, rBucketTop, bucketH, lidThick, lidHingeY, lidHingeZ,
    stoolX, stoolZ, stoolY, stoolH, stoolW, stoolD,
    lanternX, lanternZ, lanternY, rLantern, lanternH,
    signX, signZ, signY, signPostH,
    hasCampGear, openAmount, smoothness: roleProfile.smoothness
  });

  const matSnow = makeMat('mat_ice_snow', 'primary_surface', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIceRim = makeMat('mat_ice_rim', 'stone_mineral', {
    color: pal.iceRim,
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.18
  });
  const matWater = makeMat('mat_hole_water', 'secondary_trim', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_camp_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.78,
    metalness: 0.04,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_camp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_camp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.15,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.glacial_pine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ice_snow) matByName.mat_ice_snow.color.set(p.snow);
    if (matByName.mat_ice_rim) matByName.mat_ice_rim.color.set(p.iceRim);
    if (matByName.mat_hole_water) {
      matByName.mat_hole_water.color.set(p.water);
      setDayEmissive(matByName.mat_hole_water, gHex, 0.04);
      setNightEmissive(matByName.mat_hole_water, gHex, 0.22);
    }
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_camp_dark_wood) matByName.mat_camp_dark_wood.color.set(p.darkWood);
    if (matByName.mat_camp_iron) matByName.mat_camp_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Primary Snow & Ice Floe Plinth + Recessed Ice Fishing Basin
  const floePts = [
    [-L.floeW * 0.46, -L.floeD * 0.48],
    [L.floeW * 0.44, -L.floeD * 0.49],
    [L.floeW * 0.50, -L.floeD * 0.08],
    [L.floeW * 0.45, L.floeD * 0.44],
    [0.04 * S, L.floeD * 0.50],
    [-L.floeW * 0.45, L.floeD * 0.43],
    [-L.floeW * 0.50, 0.02 * S]
  ];
  const floeGeo = bakeConvexEdgeHighlight(K.makeBeveledExtrude(floePts, L.floeH, 0.024 * S, {
    axis: 'y',
    cornerRadius: 0.14 * S,
    cornerSegments: 3,
    bevelSegments: 2
  }));
  const floeBase = markNamedPart(makeMesh('ice_floe_base', floeGeo, matSnow));
  floeBase.position.set(0, L.floeH * 0.5, 0);
  animGroup.add(floeBase);
  floeGeo.dispose();

  const wellGeo = makeRecessedPanel(
    L.wellW, L.wellH, L.wellD,
    0.095 * S, L.wellRecessD, 0.018 * S,
    { upAxis: '+y' }
  );
  const wellMesh = markNamedPart(makeMesh('ice_hole_basin', wellGeo, matIceRim));
  wellMesh.position.set(0, L.wellH * 0.5 + 0.006 * S, 0.04 * S);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  // Sculpted crystalline ice blocks & snow berms around the cut hole rim
  const iceChunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.075 * S, 0.12 * S, 0.022 * S, {
    segments: 2,
    smoothness: 2.35,
    taper: 0.88
  }));
  const chunkPlacements = [
    [1, -0.32, 0.28, 0.35, 0.08, -0.05],
    [2, 0.33, 0.26, -0.42, -0.06, 0.07],
    [3, 0.34, -0.22, 0.85, 0.05, 0.06],
    [4, -0.33, -0.20, -0.75, -0.05, -0.04],
    [5, 0.02, 0.37, 0.12, 0.07, 0.02],
    [6, -0.04, -0.30, -0.18, -0.06, 0.04]
  ];
  for (const [idx, cx, cz, ry, rx, rz] of chunkPlacements) {
    const chunk = makeMesh(`ice_rim_chunk_${idx}`, iceChunkGeo, matIceRim);
    chunk.position.set(cx * S, L.floeH + 0.018 * S, (cz + 0.04) * S);
    chunk.rotation.set(rx, ry, rz);
    animGroup.add(chunk);
  }
  iceChunkGeo.dispose();

  const snowMoundGeo = makeSmoothBlob(0.18 * S, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.05, seed: 19
  });
  for (const [mIdx, mx, mz, mRot] of [
    [1, -0.52, -0.04, 0.4],
    [2, 0.50, 0.05, -0.6],
    [3, 0.18, -0.44, 1.1]
  ]) {
    const mound = makeMesh(`snow_drift_mound_${mIdx}`, snowMoundGeo, matSnow);
    mound.position.set(mx * S, L.floeH + 0.012 * S, mz * S);
    mound.rotation.y = mRot;
    animGroup.add(mound);
  }
  snowMoundGeo.dispose();

  // 2. Water Disc, Concentric Ripple Ring & Articulated Bobber Float
  const waterGeo = makeLatheProfile([
    [0, 0],
    [L.rHole, 0],
    [L.rHole, 0.024 * S],
    [L.rHole * 0.72, 0.028 * S],
    [0, 0.026 * S]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('hole_water_surface', waterGeo, matWater));
  waterMesh.position.set(0, L.waterY, 0.04 * S);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const matWaterDecal = makeCanvasDecal('mat_water_ripple_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8FD3F4';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.24, 0.3, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0D2B45';
    ctx2d.beginPath();
    ctx2d.ellipse(cx + 22, cy + 16, 26, 10, -0.35, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.14,
    metalness: 0.12
  });
  mountSurfaceDecal('water_ripple_decal', waterMesh, matWaterDecal, [L.rHole * 1.55, L.rHole * 1.55], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Bobber float with Top/Bottom visual contrast & glowing tip
  const bobberBodyGeo = makeLatheProfile([
    [0, -L.rBobber * 0.9],
    [L.rBobber * 0.75, -L.rBobber * 0.55],
    [L.rBobber, 0],
    [L.rBobber * 0.78, L.rBobber * 0.55],
    [0, L.rBobber * 0.95]
  ], 16);
  const bobberDipY = -openAmount * 0.016 * S;
  const bobberMesh = markNamedPart(makeMesh('fishing_bobber_float', bobberBodyGeo, matCloth));
  bobberMesh.position.set(0, L.waterY + 0.026 * S + bobberDipY, 0.04 * S);
  animGroup.add(bobberMesh);
  bobberBodyGeo.dispose();

  const bobberCollarGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBobber * 1.06, -0.008 * S],
    [L.rBobber * 1.06, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const bobberCollar = makeMesh('fishing_bobber_collar', bobberCollarGeo, matSnow);
  bobberCollar.position.set(0, L.waterY + 0.026 * S + bobberDipY, 0.04 * S);
  animGroup.add(bobberCollar);
  bobberCollarGeo.dispose();

  const bobberStemGeo = makeRoundedBox(0.012 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const bobberStem = makeMesh('fishing_bobber_tip', bobberStemGeo, matGlow, false);
  bobberStem.position.set(0, L.waterY + 0.062 * S + bobberDipY, 0.04 * S);
  animGroup.add(bobberStem);
  bobberStemGeo.dispose();

  // 3. Articulated Ice Fishing Tip-Up Rig (`lever_pivot` -> Hinge Mechanism Contract)
  const rigPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.24 * S, 0.009 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.92
  }));
  const rigPlinth = markNamedPart(makeMesh('tipup_base_frame', rigPlinthGeo, matDarkWood));
  rigPlinth.position.set(L.rigCenterX, L.rigBaseY + 0.021 * S, L.rigCenterZ);
  rigPlinth.rotation.y = 0.68;
  animGroup.add(rigPlinth);
  rigPlinthGeo.dispose();

  const rigPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.standH, 0.048 * S, 0.009 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.90
  }));
  const rigPost = markNamedPart(makeMesh('tipup_mast_post', rigPostGeo, matWood));
  rigPost.position.set(L.rigCenterX, L.rigBaseY + L.standH * 0.5 + 0.020 * S, L.rigCenterZ);
  rigPost.rotation.y = 0.68;
  animGroup.add(rigPost);
  rigPostGeo.dispose();

  const reelHubGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.056 * S, -0.018 * S],
    [0.056 * S, -0.010 * S],
    [0.036 * S, -0.008 * S],
    [0.036 * S, 0.008 * S],
    [0.056 * S, 0.010 * S],
    [0.056 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const reelMesh = markNamedPart(makeMesh('tipup_line_reel', reelHubGeo, matBrass));
  reelMesh.rotation.z = Math.PI * 0.5;
  reelMesh.rotation.y = 0.68;
  reelMesh.position.set(L.rigCenterX + 0.028 * S, L.rigBaseY + L.standH * 0.56, L.rigCenterZ + 0.022 * S);
  animGroup.add(reelMesh);
  reelHubGeo.dispose();

  // Primary Hinge Joint 1: `lever_pivot` (Tip-up rod & bite flag arm)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rigCenterX, L.leverY, L.rigCenterZ], {
    role: 'tipup_strike_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] },
    defaultOpenRatio: openAmount
  }));
  const rodPitchRad = (openAmount - 0.35) * 0.32;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [rodPitchRad, 0.68, 0] });

  const rodBoomGeo = makeTaperedTube(
    [
      [0, 0, -0.08 * S],
      [0, 0.02 * S, 0.16 * S],
      [0, 0.03 * S, L.armLen]
    ],
    [0.022 * S, 0.016 * S, 0.010 * S],
    12, 8,
    { profile: 'round', capEnds: true }
  );
  const rodBoom = markNamedPart(makeMesh('tipup_rod_boom', rodBoomGeo, matWood));
  leverOffset.add(rodBoom);
  rodBoomGeo.dispose();

  const counterweightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  const counterweight = makeMesh('tipup_counterweight', counterweightGeo, matIron);
  counterweight.position.set(0, 0, -0.075 * S);
  leverOffset.add(counterweight);
  counterweightGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12);
  const eyeletMesh = makeMesh('tipup_guide_ring', eyeletGeo, matBrass);
  eyeletMesh.position.set(0, 0.018 * S, L.armLen - 0.01 * S);
  leverOffset.add(eyeletMesh);
  eyeletGeo.dispose();

  // Strike Flag Mast & Pennant mounted on leverOffset
  const flagMastGeo = makeTaperedTube(
    [
      [0, 0, -0.02 * S],
      [0, 0.14 * S, -0.01 * S],
      [0, 0.26 * S, 0.01 * S]
    ],
    [0.008 * S, 0.007 * S, 0.005 * S],
    8, 6,
    { profile: 'round', capEnds: true }
  );
  const flagMast = makeMesh('tipup_flag_mast', flagMastGeo, matIron);
  leverOffset.add(flagMast);
  flagMastGeo.dispose();

  const flagPennantGeo = bakeConvexEdgeHighlight(K.makeBeveledExtrude([
    [0, 0.042 * S],
    [0.12 * S, 0.016 * S],
    [0.10 * S, -0.018 * S],
    [0, -0.042 * S]
  ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const flagPennant = markNamedPart(makeMesh('tipup_bite_flag', flagPennantGeo, matCloth));
  flagPennant.position.set(0, 0.22 * S, -0.005 * S);
  leverOffset.add(flagPennant);
  flagPennantGeo.dispose();

  // Taut fishing line connecting rod boom tip down to water bobber
  const rodTipWorldX = L.rigCenterX + Math.sin(0.68) * L.armLen;
  const rodTipWorldZ = L.rigCenterZ + Math.cos(0.68) * L.armLen;
  const rodTipWorldY = L.leverY + 0.025 * S - Math.sin(rodPitchRad) * L.armLen;
  makeStrutBetween(
    'fishing_taut_line',
    [rodTipWorldX, rodTipWorldY, rodTipWorldZ],
    [0, L.waterY + 0.052 * S + bobberDipY, 0.04 * S],
    0.004 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
  );

  // 4. Openable Wooden Bait & Tackle Bucket (`lid_pivot` -> Hinge Mechanism Contract)
  const bucketBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBucketBot, 0],
    [L.rBucketTop, L.bucketH],
    [L.rBucketTop - 0.022 * S, L.bucketH],
    [L.rBucketBot - 0.020 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 20);
  const bucketMesh = markNamedPart(makeMesh('tackle_bucket_body', bucketBodyGeo, matWood));
  bucketMesh.position.set(L.bucketX, L.bucketY, L.bucketZ);
  animGroup.add(bucketMesh);
  bucketBodyGeo.dispose();

  for (const [hIdx, hy, hr] of [
    [1, 0.055 * S, L.rBucketBot + 0.008 * S],
    [2, L.bucketH - 0.045 * S, L.rBucketTop + 0.005 * S]
  ]) {
    const hoopGeo = makeLatheProfile([
      [hr - 0.012 * S, -0.012 * S],
      [hr + 0.006 * S, -0.012 * S],
      [hr + 0.006 * S, 0.012 * S],
      [hr - 0.012 * S, 0.012 * S]
    ], 20);
    const hoop = makeMesh(`tackle_bucket_hoop_${hIdx}`, hoopGeo, matIron);
    hoop.position.set(L.bucketX, L.bucketY + hy, L.bucketZ);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  // Freshly caught fish tail & ice inside bucket cavity
  const bucketIceGeo = makeSmoothBlob(L.rBucketBot * 0.78, {
    wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0, seed: 31
  });
  const bucketIce = makeMesh('bucket_crushed_ice', bucketIceGeo, matIceRim);
  bucketIce.position.set(L.bucketX, L.bucketY + L.bucketH * 0.62, L.bucketZ);
  animGroup.add(bucketIce);
  bucketIceGeo.dispose();

  const fishTailGeo = bakeConvexEdgeHighlight(K.makeBeveledExtrude([
    [0, -0.045 * S],
    [0.048 * S, 0.042 * S],
    [0, 0.022 * S],
    [-0.048 * S, 0.042 * S]
  ], 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const fishTail = makeMesh('bucket_catch_fish_tail', fishTailGeo, matIceRim);
  fishTail.position.set(L.bucketX + 0.02 * S, L.bucketY + L.bucketH * 0.78, L.bucketZ + 0.01 * S);
  fishTail.rotation.set(0.25, -0.4, 0.18);
  animGroup.add(fishTail);
  fishTailGeo.dispose();

  // Primary Hinge Joint 2: `lid_pivot` on Bait Bucket (upper-rear rim, opens upward via -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bucketX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidCenterLocalZ = L.rBucketTop * 0.82;
  const lidDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rBucketTop * 1.04, 0],
    [L.rBucketTop * 1.02, L.lidThick],
    [L.rBucketTop * 0.45, L.lidThick + 0.008 * S],
    [0, L.lidThick + 0.008 * S]
  ], 20);
  const lidMesh = markNamedPart(makeMesh('tackle_bucket_lid', lidDiskGeo, matDarkWood));
  lidMesh.position.set(0, 0, lidCenterLocalZ);
  lidOffset.add(lidMesh);
  lidDiskGeo.dispose();

  const lidKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const lidKnob = makeMesh('tackle_bucket_lid_handle', lidKnobGeo, matBrass);
  lidKnob.position.set(0, L.lidThick + 0.012 * S, lidCenterLocalZ);
  lidOffset.add(lidKnob);
  lidKnobGeo.dispose();

  // 5. Rear Ice Thickness & Fishing Signpost + Mounted Surface Decal
  const signPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.signPostH, 0.046 * S, 0.009 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.92
  }));
  const signPost = markNamedPart(makeMesh('ice_sign_post', signPostGeo, matDarkWood));
  signPost.position.set(L.signX, L.signY + L.signPostH * 0.5, L.signZ);
  animGroup.add(signPost);
  signPostGeo.dispose();

  const signBoardW = 0.34 * S;
  const signBoardH = 0.17 * S;
  const signBoardD = 0.034 * S;
  const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signBoardW, signBoardH, signBoardD, 0.008 * S, {
    segments: 2,
    smoothness: 2.4,
    taper: 0.96
  }));
  const signBoard = markNamedPart(makeMesh('ice_sign_board', signBoardGeo, matWood));
  signBoard.position.set(L.signX, L.signY + L.signPostH - 0.045 * S, L.signZ + 0.022 * S);
  animGroup.add(signBoard);
  signBoardGeo.dispose();

  const signCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(signBoardW + 0.024 * S, 0.028 * S, signBoardD + 0.018 * S, 0.007 * S, 1, 2.5));
  const signCap = makeMesh('ice_sign_snow_cap', signCapGeo, matSnow);
  signCap.position.set(L.signX, L.signY + L.signPostH + signBoardH * 0.5 - 0.038 * S, L.signZ + 0.022 * S);
  animGroup.add(signCap);
  signCapGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_ice_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.28, h * 0.52, 34, 18, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.52);
    ctx2d.lineTo(w * 0.06, h * 0.34);
    ctx2d.lineTo(w * 0.06, h * 0.70);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ICE FISH', w * 0.64, h * 0.52, w * 0.52);
  }, {
    width: 256,
    height: 128,
    roughness: 0.42,
    metalness: 0.12
  });
  mountSurfaceDecal('ice_sign_face_decal', signBoard, matSignDecal, [signBoardW * 0.86, signBoardH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Structure-Knob Camp Gear (`hasCampGear`: Folding Stool + Warm Brass Storm Lantern + Ice Skimmer)
  if (hasCampGear) {
    // Cozy Wooden Camp Stool on Right Snowbank
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW, 0.036 * S, L.stoolD, 0.010 * S, {
      segments: 2,
      smoothness: 2.4,
      taper: 0.95
    }));
    const stoolSeat = markNamedPart(makeMesh('camp_stool_seat', seatGeo, matWood));
    stoolSeat.position.set(L.stoolX, L.stoolY + L.stoolH, L.stoolZ);
    stoolSeat.rotation.y = -0.38;
    animGroup.add(stoolSeat);
    seatGeo.dispose();

    const cushionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW * 0.88, 0.024 * S, L.stoolD * 0.86, 0.009 * S, 2, 2.5));
    const stoolCushion = makeMesh('camp_stool_cushion', cushionGeo, matCloth);
    stoolCushion.position.set(L.stoolX, L.stoolY + L.stoolH + 0.022 * S, L.stoolZ);
    stoolCushion.rotation.y = -0.38;
    animGroup.add(stoolCushion);
    cushionGeo.dispose();

    const cosS = Math.cos(-0.38);
    const sinS = Math.sin(-0.38);
    const toStoolWorld = (lx, ly, lz) => [
      L.stoolX + lx * cosS + lz * sinS,
      L.stoolY + ly,
      L.stoolZ - lx * sinS + lz * cosS
    ];
    for (const [lIdx, sx, sz] of [
      [1, -1, -1],
      [2, 1, -1],
      [3, -1, 1],
      [4, 1, 1]
    ]) {
      makeStrutBetween(
        `camp_stool_leg_${lIdx}`,
        toStoolWorld(sx * L.stoolW * 0.36, L.stoolH - 0.005 * S, sz * L.stoolD * 0.34),
        toStoolWorld(sx * L.stoolW * 0.44, 0, sz * L.stoolD * 0.42),
        [0.016 * S, 0.013 * S],
        matDarkWood,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Warm Brass & Glass Storm Lantern (Front-Right)
    const lanternBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern, 0],
      [L.rLantern * 0.92, 0.038 * S],
      [L.rLantern * 0.68, 0.052 * S],
      [0, 0.052 * S]
    ], 18);
    const lanternBase = markNamedPart(makeMesh('storm_lantern_base', lanternBaseGeo, matBrass));
    lanternBase.position.set(L.lanternX, L.lanternY, L.lanternZ);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.38, 0],
      [L.rLantern * 0.42, 0.075 * S],
      [0, 0.092 * S]
    ], 14);
    const lanternCore = markNamedPart(makeMesh('storm_lantern_core', lanternCoreGeo, matGlow, false));
    lanternCore.position.set(L.lanternX, L.lanternY + 0.046 * S, L.lanternZ);
    animGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [L.rLantern * 0.62, 0],
      [L.rLantern * 0.74, 0.055 * S],
      [L.rLantern * 0.60, 0.115 * S]
    ], 18);
    const lanternGlass = makeMesh('storm_lantern_globe', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, L.lanternY + 0.044 * S, L.lanternZ);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.88, 0],
      [L.rLantern * 0.52, 0.036 * S],
      [L.rLantern * 0.25, 0.055 * S],
      [0, 0.055 * S]
    ], 18);
    const lanternCap = makeMesh('storm_lantern_hood', lanternCapGeo, matBrass);
    lanternCap.position.set(L.lanternX, L.lanternY + 0.152 * S, L.lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const bailRingGeo = new THREE.TorusGeometry(L.rLantern * 0.65, 0.007 * S, 8, 14);
    const bailRing = makeMesh('storm_lantern_bail', bailRingGeo, matIron);
    bailRing.position.set(L.lanternX, L.lanternY + 0.195 * S, L.lanternZ);
    animGroup.add(bailRing);
    bailRingGeo.dispose();

    // Slotted Ice Skimmer Ladle resting beside the ice rim
    const ladleBowlGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.046 * S, -0.008 * S],
      [0.055 * S, 0.008 * S],
      [0, 0.006 * S]
    ], 16);
    const ladleBowl = makeMesh('ice_skimmer_ladle', ladleBowlGeo, matIron);
    ladleBowl.position.set(0.16 * S, L.floeH + 0.014 * S, 0.38 * S);
    animGroup.add(ladleBowl);
    ladleBowlGeo.dispose();

    makeStrutBetween(
      'ice_skimmer_handle',
      [0.16 * S, L.floeH + 0.016 * S, 0.38 * S],
      [0.34 * S, L.floeH + 0.028 * S, 0.46 * S],
      [0.010 * S, 0.013 * S],
      matWood,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.025 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.012 * S, lidCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stoolX, L.stoolY + (hasCampGear ? L.stoolH + 0.032 * S : 0.012 * S), L.stoolZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_ice_fishing_station',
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