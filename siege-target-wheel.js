// Asset: siege_target_wheel | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Rotating medieval siege training target wheel on a heavy ironbound timber gantry with
// radial-AO bullseye disc, optional perimeter armor plates, embedded bolts, and night lantern.

export const meta = {
  id: 'siege_target_wheel',
  name: 'Siege Target Wheel',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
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
  affordances: ['placeable_floor', 'rotary_target', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['siege', 'target', 'wheel', 'medieval', 'archery', 'training', 'trigger', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_impact: 'Front bullseye center on the spinning target wheel for hit sparks or embedded projectiles',
    top_stack: 'Top center of the timber gantry beam for mounting pennants, bells, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_siege',
      options: ['royal_siege', 'iron_bastion', 'tournament_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasArmorRim: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPracticeBolts: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Siege Wheel',
      values: { colorway: 'royal_siege', accentColor: '', wheelRadius: 0.62, hasArmorRim: true, hasPracticeBolts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Practice Target',
      values: { colorway: 'iron_bastion', accentColor: '', wheelRadius: 0.48, hasArmorRim: false, hasPracticeBolts: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament Wheel',
      values: { colorway: 'tournament_gold', accentColor: '', wheelRadius: 0.78, hasArmorRim: true, hasPracticeBolts: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Range Target',
      values: { colorway: 'iron_bastion', accentColor: '#FF9E2C', wheelRadius: 0.65, hasArmorRim: true, hasPracticeBolts: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unarmored Archer Wheel',
      values: { colorway: 'tournament_gold', accentColor: '#00E5FF', wheelRadius: 0.70, hasArmorRim: false, hasPracticeBolts: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_archery_quiver_rack',
    'ironbound_siege_barricade',
    'medieval_range_brazier',
    'heavy_crossbow_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_siege', 'iron_bastion', 'tournament_gold'], 'royal_siege');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.48, 0.78, 0.62);
  const hasArmorRim = options.hasArmorRim !== undefined ? Boolean(options.hasArmorRim) : true;
  const hasPracticeBolts = options.hasPracticeBolts !== undefined ? Boolean(options.hasPracticeBolts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, hasArmorRim, hasPracticeBolts, nightMode, scale: scaleVal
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
    royal_siege: {
      wood: '#8F5E36',
      darkWood: '#643E20',
      iron: '#3A414A',
      brass: '#D4A24C',
      stone: '#7A828E',
      ringOuter: '#FFF6E5',
      ringMid: '#C93B4B',
      ringInner: '#2F6FD6',
      fletch: '#C93B4B',
      glow: '#FF9E2C'
    },
    iron_bastion: {
      wood: '#6B4A31',
      darkWood: '#4A311E',
      iron: '#2E343D',
      brass: '#A8B4C2',
      stone: '#5E6672',
      ringOuter: '#E8EDF2',
      ringMid: '#3A414A',
      ringInner: '#C93B4B',
      fletch: '#3B8C5A',
      glow: '#00E5FF'
    },
    tournament_gold: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      iron: '#424954',
      brass: '#E2B44F',
      stone: '#8B9098',
      ringOuter: '#FFF6E5',
      ringMid: '#2F6FD6',
      ringInner: '#D4A24C',
      fletch: '#2F6FD6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_siege;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const wheelThick = 0.105 * S;
  const wheelHalfThick = wheelThick * 0.5;
  const skidH = 0.11 * S;
  const skidW = 0.14 * S;
  const skidLen = 1.28 * S;
  const skidX = Math.max(0.46 * S, rWheel * 0.78);
  const frameZ = -0.24 * S;
  const wheelZ = 0.18 * S;
  const postX = Math.max(0.24 * S, rWheel * 0.42);
  const postW = 0.13 * S;
  const axleY = skidH + rWheel + 0.34 * S;
  const headerH = 0.14 * S;
  const headerTopY = axleY + 0.16 * S;
  const rAxle = 0.052 * S;
  const rHub = 0.155 * S;
  const rRimTube = 0.036 * S;
  const rCrank = 0.16 * S;
  const lanternX = rWheel + 0.24 * S;
  const lanternY = axleY + 0.08 * S;

  const L = strictLayout({
    S, rWheel, wheelThick, wheelHalfThick,
    skidH, skidW, skidLen, skidX,
    frameZ, wheelZ, postX, postW,
    axleY, headerH, headerTopY,
    rAxle, rHub, rRimTube, rCrank,
    lanternX, lanternY
  });

  const smooth = roleProfile.smoothness || 2.45;

  const matWood = makeMat('mat_trestle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_trestle_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, aoAxis: 'radial_z'
  });
  const matIron = makeMat('mat_trestle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWheelIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
  });
  const matBrass = makeMat('mat_trestle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheelBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matStone = makeMat('mat_ballast_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matFletch = makeMat('mat_bolt_fletch', 'cloth_accent', {
    color: pal.fletch, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold', aoAxis: 'radial_z'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_target_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_siege;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trestle_wood) matByName.mat_trestle_wood.color.set(p.wood);
    if (matByName.mat_trestle_dark_wood) matByName.mat_trestle_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_trestle_iron) matByName.mat_trestle_iron.color.set(p.iron);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_trestle_brass) matByName.mat_trestle_brass.color.set(p.brass);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_ballast_stone) matByName.mat_ballast_stone.color.set(p.stone);
    if (matByName.mat_bolt_fletch) matByName.mat_bolt_fletch.color.set(p.fletch);
    if (matByName.mat_target_glow) {
      matByName.mat_target_glow.color.set(gHex);
      setDayEmissive(matByName.mat_target_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_target_glow, gHex, 1.55);
    }
  });

  // 1. Heavy Timber Skid Base & Cross-Sills
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.018 * S, 2, smooth);
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.032 * S, L.skidH * 0.72, 0.16 * S, 0.012 * S, 1, 2.8));
  const stakeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.055 * S], [0.034 * S, 0.068 * S], [0.030 * S, 0.088 * S], [0, 0.092 * S]
  ], 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matWood));
    skid.position.set(sgn * L.skidX, L.skidH * 0.5, -0.06 * S);
    animGroup.add(skid);

    for (const [szTag, szPos] of [['f', 0.46 * S], ['b', -0.58 * S]]) {
      const shoe = makeMesh(`base_shoe_${tag}_${szTag}`, footShoeGeo, matIron);
      shoe.position.set(sgn * L.skidX, L.skidH * 0.42, szPos);
      animGroup.add(shoe);

      const stake = makeMesh(`base_bolt_${tag}_${szTag}`, stakeGeo, matBrass);
      stake.position.set(sgn * L.skidX, L.skidH * 0.76, szPos);
      animGroup.add(stake);
    }
  }
  skidGeo.dispose(); footShoeGeo.dispose(); stakeGeo.dispose();

  const sillSpan = L.skidX * 2 + L.skidW * 0.55;
  const sillGeo = makeRoundedBox(sillSpan, L.skidH * 0.82, 0.13 * S, 0.016 * S, 2, smooth);
  const sillFront = markNamedPart(makeMesh('base_sill_front', sillGeo, matDarkWood));
  sillFront.position.set(0, L.skidH + L.skidH * 0.34, 0.38 * S);
  const sillRear = markNamedPart(makeMesh('base_sill_rear', sillGeo, matDarkWood));
  sillRear.position.set(0, L.skidH + L.skidH * 0.34, -0.52 * S);
  const sillMid = makeMesh('base_sill_gantry', sillGeo, matDarkWood);
  sillMid.position.set(0, L.skidH + L.skidH * 0.34, L.frameZ);
  animGroup.add(sillFront, sillRear, sillMid);
  sillGeo.dispose();

  // Rear Stone Counterweight Ballast (Back-3/4 Detail & Stability)
  const ballastW = L.skidX * 1.48;
  const ballastH = 0.24 * S;
  const ballastD = 0.24 * S;
  const ballastGeo = bakeConvexEdgeHighlight(makeRoundedBox(ballastW, ballastH, ballastD, 0.026 * S, 2, 2.35, 0.92));
  const ballast = markNamedPart(makeMesh('rear_counterweight_stone', ballastGeo, matStone));
  ballast.position.set(0, L.skidH + L.skidH * 0.68 + ballastH * 0.5, -0.52 * S);
  animGroup.add(ballast);
  ballastGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, ballastH + 0.036 * S, ballastD + 0.036 * S, 0.010 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`ballast_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sgn * ballastW * 0.28, L.skidH + L.skidH * 0.68 + ballastH * 0.5, -0.52 * S);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  // 2. Heavy Rear Gantry Posts, Header Beam & Diagonal Buttress Struts
  const postH = L.headerTopY - L.skidH * 1.2;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW * 1.08, 0.018 * S, 2, smooth, 0.94);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.11 * S, L.postW * 1.08 + 0.036 * S, 0.012 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`gantry_post_${tag}`, postGeo, matWood));
    post.position.set(sgn * L.postX, L.skidH * 1.2 + postH * 0.5, L.frameZ);
    animGroup.add(post);

    const btmCollar = makeMesh(`gantry_collar_bot_${tag}`, bracketGeo, matIron);
    btmCollar.position.set(sgn * L.postX, L.skidH * 1.75, L.frameZ);
    const topCollar = makeMesh(`gantry_collar_top_${tag}`, bracketGeo, matIron);
    topCollar.position.set(sgn * L.postX, L.axleY, L.frameZ);
    animGroup.add(btmCollar, topCollar);

    // Rear angled buttress struts
    makeStrutBetween(
      `gantry_rear_strut_${tag}`,
      [sgn * L.skidX * 0.92, L.skidH * 0.9, -0.54 * S],
      [sgn * L.postX, L.axleY - 0.06 * S, L.frameZ],
      [0.052 * S, 0.044 * S],
      matDarkWood,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );

    // Lateral A-brace struts
    makeStrutBetween(
      `gantry_side_strut_${tag}`,
      [sgn * L.skidX, L.skidH * 0.9, L.frameZ],
      [sgn * L.postX, L.axleY - 0.14 * S, L.frameZ],
      [0.048 * S, 0.040 * S],
      matDarkWood,
      { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); bracketGeo.dispose();

  const headerW = L.postX * 2 + L.postW * 2.2;
  const headerGeo = makeRoundedBox(headerW, L.headerH, L.postW * 1.35, 0.020 * S, 2, smooth);
  const headerBeam = markNamedPart(makeMesh('gantry_header_beam', headerGeo, matWood));
  headerBeam.position.set(0, L.axleY, L.frameZ);
  animGroup.add(headerBeam);
  headerGeo.dispose();

  const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW + 0.04 * S, 0.042 * S, L.postW * 1.5, 0.010 * S, 1, 2.8));
  const capPlate = makeMesh('gantry_header_cap', capPlateGeo, matIron);
  capPlate.position.set(0, L.headerTopY - 0.04 * S, L.frameZ);
  animGroup.add(capPlate);
  capPlateGeo.dispose();

  // Central Forged Axle Bearing Housing & Main Shaft
  const bearingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.24 * S, 0.022 * S, 2, 2.6));
  const bearingHousing = markNamedPart(makeMesh('axle_bearing_housing', bearingGeo, matIron));
  bearingHousing.position.set(0, L.axleY, L.frameZ);
  animGroup.add(bearingHousing);
  bearingGeo.dispose();

  const shaftLen = (L.wheelZ - (L.frameZ - 0.22 * S));
  const shaftGeo = makeLatheProfile([
    [0, 0], [L.rAxle, 0], [L.rAxle, shaftLen], [0, shaftLen]
  ], 12);
  shaftGeo.rotateX(Math.PI * 0.5);
  const axleShaft = markNamedPart(makeMesh('main_axle_shaft', shaftGeo, matIron));
  axleShaft.position.set(0, L.axleY, L.frameZ - 0.22 * S);
  animGroup.add(axleShaft);
  shaftGeo.dispose();

  // Rear Ratchet Gear & Hand-Crank Winch (Asymmetric Back-3/4 Mechanical Detail)
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rCrank * 0.86, L.rCrank * 0.66, 0.45),
    0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const ratchetGear = markNamedPart(makeMesh('rear_ratchet_gear', ratchetGeo, matBrass));
  ratchetGear.position.set(0, L.axleY, L.frameZ - 0.16 * S);
  animGroup.add(ratchetGear);
  ratchetGeo.dispose();

  const crankArmGeo = makeRoundedBox(0.052 * S, L.rCrank * 1.45, 0.036 * S, 0.009 * S, 1, 2.6);
  const crankArm = makeMesh('rear_crank_arm', crankArmGeo, matIron);
  crankArm.position.set(-0.04 * S, L.axleY + L.rCrank * 0.48, L.frameZ - 0.22 * S);
  crankArm.rotation.z = 0.28;
  animGroup.add(crankArm);
  crankArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, 0.04 * S], [0.026 * S, 0.13 * S], [0.020 * S, 0.15 * S], [0, 0.15 * S]
  ], 10);
  gripGeo.rotateX(-Math.PI * 0.5);
  const crankGrip = makeMesh('rear_crank_handle', gripGeo, matWood);
  crankGrip.position.set(-0.075 * S, L.axleY + L.rCrank * 1.05, L.frameZ - 0.23 * S);
  animGroup.add(crankGrip);
  gripGeo.dispose();

  // 3. Asymmetric Hero Accent: Hanging Iron Signal Lantern on Left (+X) Jib Bracket
  makeStrutBetween(
    'lantern_jib_arm',
    [L.postX, L.axleY + 0.12 * S, L.frameZ],
    [L.lanternX, L.lanternY + 0.22 * S, L.frameZ],
    [0.028 * S, 0.022 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_jib_brace',
    [L.postX, L.axleY - 0.10 * S, L.frameZ],
    [L.lanternX * 0.72, L.lanternY + 0.17 * S, L.frameZ],
    [0.022 * S, 0.018 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [L.lanternX, L.lanternY + 0.22 * S, L.frameZ],
    [L.lanternX, L.lanternY + 0.07 * S, L.frameZ],
    [0.014 * S, 0.014 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.075 * S, 0.055 * S], [0.028 * S, 0.095 * S], [0, 0.10 * S]
  ], 8);
  const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(L.lanternX, L.lanternY + 0.02 * S, L.frameZ);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.045 * S, 0], [0.088 * S, 0.032 * S], [0.088 * S, 0.056 * S], [0, 0.056 * S]
  ], 8);
  const lanternBase = makeMesh('lantern_base_cup', lanternBaseGeo, matIron);
  lanternBase.position.set(L.lanternX, L.lanternY - 0.18 * S, L.frameZ);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.078 * S, 0.15 * S], [0, 0.15 * S]
  ], 8);
  const lanternGlass = makeMesh('lantern_glass_housing', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(L.lanternX, L.lanternY - 0.13 * S, L.frameZ);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0));
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(L.lanternX, L.lanternY - 0.055 * S, L.frameZ);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // 4. Spinning Siege Target Wheel (rotor_pivot centered at [0, axleY, wheelZ])
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'target_wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Main Wooden Target Disc (Watertight Lathe aligned along Z)
  const discGeo = makeLatheProfile([
    [0, -L.wheelHalfThick],
    [L.rWheel * 0.94, -L.wheelHalfThick],
    [L.rWheel, -L.wheelHalfThick * 0.72],
    [L.rWheel, L.wheelHalfThick * 0.72],
    [L.rWheel * 0.94, L.wheelHalfThick],
    [0, L.wheelHalfThick]
  ], 28);
  discGeo.rotateX(Math.PI * 0.5);
  const wheelDisc = markNamedPart(makeMesh('target_wheel_disc', discGeo, matWheelWood));
  rotorPivot.add(wheelDisc);
  discGeo.dispose();

  // 512px Circular Bullseye Target Decal mounted cleanly on +Z disc cap
  const matBullseyeDecal = makeCanvasDecal('mat_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const maxR = w * 0.48;
    const rings = [
      { r: 1.00, col: pal.ringOuter },
      { r: 0.82, col: pal.ringMid },
      { r: 0.64, col: pal.ringOuter },
      { r: 0.46, col: pal.ringInner },
      { r: 0.28, col: pal.ringMid },
      { r: 0.14, col: '#F2B83B' }
    ];
    for (const rg of rings) {
      ctx2d.fillStyle = rg.col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, maxR * rg.r, 0, Math.PI * 2);
      ctx2d.fill();
    }
    // Timber plank seam lines & scoring crosshairs
    ctx2d.strokeStyle = 'rgba(42, 26, 14, 0.35)';
    ctx2d.lineWidth = 4;
    for (let i = -2; i <= 2; i++) {
      const px = cx + i * (w * 0.16);
      ctx2d.beginPath();
      ctx2d.moveTo(px, 0);
      ctx2d.lineTo(px, h);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = 'rgba(30, 22, 16, 0.55)';
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * maxR * 0.28, cy + Math.sin(a) * maxR * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, maxR * 0.98, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.68, metalness: 0.04, clipCircle: true });

  const decalDiam = L.rWheel * 1.72;
  mountSurfaceDecal('target_bullseye_face', wheelDisc, matBullseyeDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: rotorPivot
  });

  // Outer Iron Rim Band & Rear Structural Spokes
  const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube, 10, 28);
  const wheelRim = markNamedPart(makeMesh('target_wheel_rim', rimGeo, matWheelIron));
  rotorPivot.add(wheelRim);
  rimGeo.dispose();

  const spokeCount = 6;
  const spokeLen = L.rWheel * 0.88;
  const spokeGeo = makeRoundedBox(spokeLen, 0.068 * S, 0.042 * S, 0.010 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    const sp = makeMesh(`wheel_rear_spoke_${i + 1}`, spokeGeo, matWheelWood);
    sp.position.set(Math.cos(ang) * (spokeLen * 0.48), Math.sin(ang) * (spokeLen * 0.48), -L.wheelHalfThick - 0.014 * S);
    sp.rotation.z = ang;
    rotorPivot.add(sp);

    const stud = makeMesh(`wheel_rim_stud_${i + 1}`, rivetGeo, matWheelBrass);
    stud.position.set(Math.cos(ang) * (L.rWheel - 0.01 * S), Math.sin(ang) * (L.rWheel - 0.01 * S), L.wheelHalfThick + 0.008 * S);
    rotorPivot.add(stud);
  }
  spokeGeo.dispose(); rivetGeo.dispose();

  // Central Hub Boss (Front + Back) & Glowing Bullseye Core Gem
  const hubGeo = makeLatheProfile([
    [0, -L.wheelHalfThick - 0.055 * S],
    [L.rHub, -L.wheelHalfThick - 0.055 * S],
    [L.rHub * 1.06, -L.wheelHalfThick],
    [L.rHub * 1.06, L.wheelHalfThick],
    [L.rHub * 0.82, L.wheelHalfThick + 0.032 * S],
    [0, L.wheelHalfThick + 0.032 * S]
  ], 14);
  hubGeo.rotateX(Math.PI * 0.5);
  const wheelHub = markNamedPart(makeMesh('target_wheel_hub', hubGeo, matWheelBrass));
  rotorPivot.add(wheelHub);
  hubGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const coreGem = markNamedPart(makeMesh('target_bullseye_gem', coreGemGeo, matGlow, false));
  coreGem.position.set(0, 0, L.wheelHalfThick + 0.045 * S);
  coreGem.scale.set(1.0, 1.0, 0.55);
  rotorPivot.add(coreGem);
  coreGemGeo.dispose();

  // 5. Optional Structure Knob: Forged Perimeter Armor Shield Plates & Spikes
  if (hasArmorRim) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, L.wheelThick + 0.034 * S, 0.012 * S, 1, 2.7));
    const spikeGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.016 * S, 0.055 * S], [0, 0.088 * S]
    ], 8);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const plate = makeMesh(`wheel_armor_plate_${i + 1}`, plateGeo, matWheelIron);
      plate.position.set(Math.cos(ang) * (L.rWheel + 0.018 * S), Math.sin(ang) * (L.rWheel + 0.018 * S), 0);
      plate.rotation.z = ang + Math.PI * 0.5;
      rotorPivot.add(plate);

      const spike = makeMesh(`wheel_armor_spike_${i + 1}`, spikeGeo, matWheelBrass);
      spike.position.set(Math.cos(ang) * (L.rWheel + 0.048 * S), Math.sin(ang) * (L.rWheel + 0.048 * S), 0);
      spike.rotation.z = ang - Math.PI * 0.5;
      rotorPivot.add(spike);
    }
    plateGeo.dispose(); spikeGeo.dispose();
  }

  // 6. Optional Structure Knob: Embedded Siege Crossbow Practice Bolts
  if (hasPracticeBolts) {
    const boltLen = 0.34 * S;
    const boltShaftGeo = makeLatheProfile([
      [0, 0], [0.013 * S, 0], [0.014 * S, boltLen], [0.010 * S, boltLen + 0.016 * S], [0, boltLen + 0.016 * S]
    ], 8);
    boltShaftGeo.rotateX(Math.PI * 0.5);
    const collarGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.018 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    collarGeo.rotateX(Math.PI * 0.5);
    const vaneGeo = makeRoundedBox(0.008 * S, 0.046 * S, 0.095 * S, 0.002 * S, 1, 2.4);

    const boltSpots = [
      { bx: -0.22 * L.rWheel, by: 0.34 * L.rWheel, rx: 0.14, ry: -0.10 },
      { bx: 0.42 * L.rWheel, by: -0.18 * L.rWheel, rx: -0.12, ry: 0.16 },
      { bx: -0.38 * L.rWheel, by: -0.44 * L.rWheel, rx: -0.08, ry: -0.14 }
    ];
    for (const [bIdx, bs] of boltSpots.entries()) {
      const boltGroup = new THREE.Group();
      boltGroup.name = `practice_bolt_${bIdx + 1}`;
      boltGroup.position.set(bs.bx, bs.by, L.wheelHalfThick - 0.028 * S);
      boltGroup.rotation.set(bs.rx + (rand() - 0.5) * 0.06, bs.ry + (rand() - 0.5) * 0.06, 0);

      boltGroup.add(makeMesh(`bolt_shaft_${bIdx + 1}`, boltShaftGeo, matWheelWood));
      const collar = makeMesh(`bolt_collar_${bIdx + 1}`, collarGeo, matWheelIron);
      collar.position.set(0, 0, 0.022 * S);
      boltGroup.add(collar);

      for (let v = 0; v < 3; v++) {
        const vane = makeMesh(`bolt_vane_${bIdx + 1}_${v + 1}`, vaneGeo, matFletch, false);
        const va = (v / 3) * Math.PI * 2;
        vane.position.set(Math.cos(va) * 0.022 * S, Math.sin(va) * 0.022 * S, boltLen - 0.055 * S);
        vane.rotation.z = va + Math.PI * 0.5;
        boltGroup.add(vane);
      }
      rotorPivot.add(boltGroup);
    }
    boltShaftGeo.dispose(); collarGeo.dispose(); vaneGeo.dispose();
  }

  // Sockets & Analytical Physics Colliders
  addSocket('vfx_impact', rotorPivot, [0, 0, L.wheelHalfThick + 0.055 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'projectile']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopY, L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(rotorPivot, {
    name: 'col_target_wheel',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
  });
  addAutoCollider(animGroup, {
    name: 'col_trestle_frame',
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