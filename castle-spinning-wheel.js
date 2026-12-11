// Asset: castle_spinning_wheel | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Upright medieval castle spinning wheel with rotary drive wheel, spinning flyer/bobbin, hinged treadle, and optional distaff & yarn basket.
export const meta = {
  id: 'castle_spinning_wheel',
  name: 'Castle Spinning Wheel',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_craft_station', 'customizable_colorway', 'night_glow'],
  sceneTags: ['castle', 'medieval', 'spinning_wheel', 'crafting', 'fairytale', 'wood', 'textile'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_origin: 'Front enchanted spindle orifice tip for magical thread sparkle or status VFX',
    top_stack: 'Upper castle bridge rail for placing small spools, candles, or charms',
    slot_1: 'Right plinth deck surface for small crafting tools or scissors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'gilded_fairytale', 'ebony_gothic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasDistaffAndBasket: {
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
      label: 'Royal Oak Castle Wheel',
      values: { colorway: 'royal_oak', accentColor: '', wheelRadius: 0.34, spokeCount: 8, hasDistaffAndBasket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tower Spindle',
      values: { colorway: 'ebony_gothic', accentColor: '', wheelRadius: 0.26, spokeCount: 6, hasDistaffAndBasket: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Fairytale Loom Wheel',
      values: { colorway: 'gilded_fairytale', accentColor: '', wheelRadius: 0.42, spokeCount: 12, hasDistaffAndBasket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Enchanted Midnight Spindle',
      values: { colorway: 'ebony_gothic', accentColor: '#00E5FF', wheelRadius: 0.36, spokeCount: 10, hasDistaffAndBasket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Court Wheel',
      values: { colorway: 'gilded_fairytale', accentColor: '#C93B4B', wheelRadius: 0.30, spokeCount: 8, hasDistaffAndBasket: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_weaving_loom',
    'wicker_wool_basket',
    'tailor_mannequin_stand',
    'medieval_dye_vat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'gilded_fairytale', 'ebony_gothic'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.26, 0.42, 0.34);
  const spokeCount = clampInt(options.spokeCount, 6, 12, 8);
  const hasDistaffAndBasket = options.hasDistaffAndBasket !== undefined ? Boolean(options.hasDistaffAndBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, spokeCount, hasDistaffAndBasket, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      wool: '#FFF6E5',
      yarnAccent: '#C93B4B',
      wicker: '#B8894A',
      cord: '#7D5C38',
      gem: '#FF9E2C'
    },
    gilded_fairytale: {
      wood: '#8A5236',
      darkWood: '#593221',
      brass: '#E5B958',
      iron: '#434957',
      wool: '#FAF0E6',
      yarnAccent: '#2F6FD6',
      wicker: '#C79B5E',
      cord: '#8C6A45',
      gem: '#FF3B6B'
    },
    ebony_gothic: {
      wood: '#4B3E3A',
      darkWood: '#2E2625',
      brass: '#B5945B',
      iron: '#2C323B',
      wool: '#E8E3DC',
      yarnAccent: '#6D42A8',
      wicker: '#7A6348',
      cord: '#5C4B3B',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const yarnHex = resolveHex(accentColor, pal.yarnAccent);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const rRimTube = 0.024 * S;
  const rPost = 0.032 * S;
  const postX = rWheel + 0.078 * S;
  const footH = 0.058 * S;
  const plinthH = 0.056 * S;
  const plinthY = footH + plinthH * 0.5;
  const plinthTopY = footH + plinthH;
  const plinthW = Math.max(0.62 * S, (postX + 0.072 * S) * 2);
  const plinthD = 0.48 * S;
  const wheelY = plinthTopY + rWheel + 0.076 * S;
  const wheelZ = 0.0;
  const axleBeamZ = -0.092 * S;
  const bridgeY = wheelY + rWheel + 0.084 * S;
  const bridgeH = 0.044 * S;
  const bridgeRailZ = 0.095 * S;
  const pillarTopY = bridgeY + 0.165 * S;
  const bobbinY = bridgeY + 0.132 * S;
  const rBobbin = 0.044 * S;
  const rWhorl = 0.042 * S;
  const treadleY = 0.072 * S;
  const treadleHingeZ = -0.145 * S;
  const treadleLen = 0.42 * S;
  const rBasket = 0.142 * S;
  const basketX = -(plinthW * 0.5 + 0.042 * S + rBasket + 0.032 * S);
  const basketZ = 0.05 * S;

  const L = strictLayout({
    S, rWheel, rRimTube, rPost, postX, footH, plinthH, plinthY, plinthTopY,
    plinthW, plinthD, wheelY, wheelZ, axleBeamZ, bridgeY, bridgeH, bridgeRailZ,
    pillarTopY, bobbinY, rBobbin, rWhorl, treadleY, treadleHingeZ, treadleLen,
    rBasket, basketX, basketZ, spokeCount, hasDistaffAndBasket
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_wheel_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.04, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWool = makeMat('mat_wheel_wool', 'cloth_accent', {
    color: pal.wool, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnAccent = makeMat('mat_wheel_yarn_accent', 'cloth_accent', {
    color: yarnHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_wheel_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCord = makeMat('mat_wheel_cord', 'secondary_trim', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matGem = makeMat('mat_wheel_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_wheel_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const yHex = rHex(applied.accentColor, p.yarnAccent);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_dark_wood) matByName.mat_wheel_dark_wood.color.set(p.darkWood);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_wool) matByName.mat_wheel_wool.color.set(p.wool);
    if (matByName.mat_wheel_yarn_accent) matByName.mat_wheel_yarn_accent.color.set(yHex);
    if (matByName.mat_wheel_wicker) matByName.mat_wheel_wicker.color.set(p.wicker);
    if (matByName.mat_wheel_cord) matByName.mat_wheel_cord.color.set(p.cord);
    if (matByName.mat_wheel_gem) {
      matByName.mat_wheel_gem.color.set(gHex);
      setDayEmissive(matByName.mat_wheel_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_wheel_gem, gHex, 1.45);
    }
  });

  // 1. Trestle Base Plinth & Splayed Castle Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('castle_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.014 * S, 0.016 * S, L.plinthD + 0.014 * S, 0.006 * S, 1, 2.5));
  const trimBand = makeMesh('plinth_molding_trim', trimBandGeo, matDarkWood);
  trimBand.position.set(0, L.plinthTopY - 0.006 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const footProfile = [
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.014 * S],
    [0.032 * S, 0.034 * S],
    [0.038 * S, L.footH + 0.018 * S],
    [0, L.footH + 0.018 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, 14);
  const footCapGeo = makeLatheProfile([
    [0, 0], [0.047 * S, 0], [0.048 * S, 0.016 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.048 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.048 * S);
      const foot = makeMesh(`base_foot_${tag}`, footGeo, matDarkWood);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const cap = makeMesh(`base_foot_cap_${tag}`, footCapGeo, matIron);
      cap.position.set(fx, 0, fz);
      animGroup.add(cap);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthY, sz * (L.plinthD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  footCapGeo.dispose();
  rivetGeo.dispose();

  // Front Heraldic Crest Decal on Base Plinth
  const matCrestDecal = makeCanvasDecal('mat_castle_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3B2514',
      primaryColor: '#D4A24C',
      accentColor: '#C93B4B',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('plinth_heraldic_crest', plinthMesh, matCrestDecal, [0.16 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, -0.003 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Turned Castle Pillars & Rear Axle Support Crossbeam
  const pillarH = L.pillarTopY - (L.plinthTopY - 0.015 * S);
  const pillarProfile = [
    [0, 0],
    [L.rPost * 1.38, 0],
    [L.rPost * 1.32, 0.045 * S],
    [L.rPost * 0.92, 0.09 * S],
    [L.rPost * 1.12, pillarH * 0.26],
    [L.rPost * 0.86, pillarH * 0.48],
    [L.rPost * 1.18, pillarH * 0.62],
    [L.rPost * 0.84, pillarH * 0.78],
    [L.rPost * 1.24, pillarH * 0.88],
    [L.rPost * 1.34, pillarH * 0.96],
    [L.rPost * 1.05, pillarH],
    [0, pillarH]
  ];
  const pillarGeo = makeLatheProfile(pillarProfile, 16);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.46, 0], [L.rPost * 1.46, 0.028 * S], [L.rPost * 1.28, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.18, 0], [L.rPost * 0.96, 0.035 * S], [L.rPost * 0.52, 0.085 * S], [L.rPost * 0.68, 0.105 * S], [0, 0.135 * S]
  ], 14));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;
    const pillar = markNamedPart(makeMesh(`castle_pillar_${side}`, pillarGeo, matWood));
    pillar.position.set(px, L.plinthTopY - 0.015 * S, 0);
    animGroup.add(pillar);

    const baseCollar = makeMesh(`pillar_base_collar_${side}`, collarGeo, matBrass);
    baseCollar.position.set(px, L.plinthTopY - 0.002 * S, 0);
    animGroup.add(baseCollar);

    const midCollar = makeMesh(`pillar_mid_collar_${side}`, collarGeo, matBrass);
    midCollar.position.set(px, L.wheelY - 0.017 * S, 0);
    animGroup.add(midCollar);

    const finial = makeMesh(`pillar_turret_finial_${side}`, finialGeo, matBrass);
    finial.position.set(px, L.pillarTopY - 0.008 * S, 0);
    animGroup.add(finial);

    // Side knee brace struts from pillar down to plinth corners
    makeStrutBetween(`pillar_brace_f_${side}`, [px, L.plinthTopY + 0.15 * S, 0.01 * S], [px - sx * 0.04 * S, L.plinthTopY - 0.01 * S, L.plinthD * 0.34], 0.015 * S, matDarkWood, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
    makeStrutBetween(`pillar_brace_b_${side}`, [px, L.plinthTopY + 0.15 * S, -0.01 * S], [px - sx * 0.04 * S, L.plinthTopY - 0.01 * S, -L.plinthD * 0.34], 0.015 * S, matDarkWood, { embed: 0.015 * S, radialSeg: 10, parent: animGroup });
  }
  pillarGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();

  // Rear Horizontal Axle Beam & Central Axle Journal Housing (bridges pillars to wheel hub)
  const axleBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.04 * S, 0.048 * S, 0.044 * S, 0.010 * S, 2, smooth));
  const axleBeam = markNamedPart(makeMesh('rear_axle_crossbeam', axleBeamGeo, matDarkWood));
  axleBeam.position.set(0, L.wheelY, L.axleBeamZ);
  animGroup.add(axleBeam);
  axleBeamGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `axle_beam_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.postX, L.wheelY, 0],
      [sx * L.postX, L.wheelY, L.axleBeamZ],
      0.020 * S,
      matDarkWood,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const axleJournalGeo = makeLatheProfile([
    [0, -0.025 * S], [0.036 * S, -0.025 * S], [0.038 * S, 0.012 * S],
    [0.026 * S, 0.026 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
  ], 16);
  const axleJournal = makeMesh('central_axle_housing', axleJournalGeo, matIron);
  axleJournal.rotation.x = Math.PI * 0.5;
  axleJournal.position.set(0, L.wheelY, L.axleBeamZ);
  animGroup.add(axleJournal);
  axleJournalGeo.dispose();

  // 3. Split Twin-Rail "Mother-of-All" Upper Bridge & Maiden Posts
  const bridgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.05 * S, L.bridgeH, 0.042 * S, 0.009 * S, 2, smooth));
  for (const [rTag, rz] of [['front', L.bridgeRailZ], ['rear', -L.bridgeRailZ]]) {
    const rail = markNamedPart(makeMesh(`castle_bridge_rail_${rTag}`, bridgeRailGeo, matWood));
    rail.position.set(0, L.bridgeY, rz);
    animGroup.add(rail);
  }
  bridgeRailGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bridgeH + 0.008 * S, L.bridgeRailZ * 2 + 0.052 * S, 0.009 * S, 1, smooth));
    const cross = makeMesh(`castle_bridge_cap_${side}`, crossGeo, matDarkWood);
    cross.position.set(sx * L.postX, L.bridgeY, 0);
    animGroup.add(cross);
    crossGeo.dispose();
  }

  // Turned Maiden Posts supporting the upper Flyer/Bobbin Spindle
  const maidenH = (L.bobbinY - L.bridgeY) + 0.032 * S;
  const maidenGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.02 * S], [0.014 * S, maidenH * 0.45],
    [0.020 * S, maidenH * 0.72], [0.018 * S, maidenH], [0, maidenH]
  ], 12);
  const bearingRingGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 8, 14);
  for (const [mTag, mz] of [['front', L.bridgeRailZ], ['rear', -L.bridgeRailZ]]) {
    const maiden = markNamedPart(makeMesh(`maiden_post_${mTag}`, maidenGeo, matDarkWood));
    maiden.position.set(0, L.bridgeY + L.bridgeH * 0.35, mz);
    animGroup.add(maiden);

    const bRing = makeMesh(`maiden_bearing_${mTag}`, bearingRingGeo, matBrass);
    bRing.position.set(0, L.bobbinY, mz);
    animGroup.add(bRing);
  }
  maidenGeo.dispose();
  bearingRingGeo.dispose();

  // 4. Rotary Main Drive Wheel (rotor_pivot centered at [0, wheelY, 0], spins around Z)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'wheel_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 32, spinAxis: 'z' }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube, 14, 42);
  const wheelRim = markNamedPart(makeMesh('drive_wheel_rim', wheelRimGeo, matWood));
  rotorPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const innerRimGeo = new THREE.TorusGeometry(L.rWheel - 0.016 * S, 0.010 * S, 10, 36);
  const innerRim = makeMesh('drive_wheel_inner_trim', innerRimGeo, matDarkWood);
  rotorPivot.add(innerRim);
  innerRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.048 * S], [0.044 * S, -0.048 * S], [0.056 * S, -0.022 * S],
    [0.056 * S, 0.022 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
  ], 18);
  const wheelHub = markNamedPart(makeMesh('drive_wheel_hub', hubGeo, matDarkWood));
  wheelHub.rotation.x = Math.PI * 0.5;
  rotorPivot.add(wheelHub);
  hubGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.024 * S]
  ], 16);
  const hubCapFront = makeMesh('wheel_hub_cap_front', hubCapGeo, matBrass);
  hubCapFront.rotation.x = Math.PI * 0.5;
  hubCapFront.position.set(0, 0, 0.044 * S);
  rotorPivot.add(hubCapFront);
  hubCapGeo.dispose();

  // Turned Spokes (parameter-driven structure knob: spokeCount)
  const spokeLen = L.rWheel - 0.032 * S;
  const spokeGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.014 * S, spokeLen * 0.22], [0.008 * S, spokeLen * 0.52],
    [0.013 * S, spokeLen * 0.78], [0.009 * S, spokeLen], [0, spokeLen]
  ], 10);
  const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (let i = 0; i < L.spokeCount; i++) {
    const ang = (i / L.spokeCount) * Math.PI * 2;
    const spoke = makeMesh(`wheel_spoke_${i + 1}`, spokeGeo, matDarkWood);
    spoke.rotation.z = ang;
    spoke.position.set(-Math.sin(ang) * 0.032 * S, Math.cos(ang) * 0.032 * S, 0);
    rotorPivot.add(spoke);

    const stud = makeMesh(`wheel_rim_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(-Math.sin(ang) * L.rWheel, Math.cos(ang) * L.rWheel, L.rRimTube * 0.85);
    rotorPivot.add(stud);
  }
  spokeGeo.dispose();
  studGeo.dispose();

  // Front Crank Arm & Pin (visual anchor for the footman rod)
  const crankPinPos = [0.042 * S, -0.048 * S, 0.068 * S];
  makeStrutBetween('wheel_crank_arm', [0, 0, 0.048 * S], crankPinPos, 0.011 * S, matIron, { embed: 0.010 * S, radialSeg: 8, parent: rotorPivot });
  const crankPin = makeMesh('wheel_crank_pin', new THREE.SphereGeometry(0.014 * S, 10, 8), matBrass);
  crankPin.position.set(crankPinPos[0], crankPinPos[1], crankPinPos[2]);
  rotorPivot.add(crankPin);

  // 5. Rotary Flyer & Bobbin Assembly (gear_pivot centered at [0, bobbinY, 0], spins around Z)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.bobbinY, L.wheelZ], {
    role: 'spindle_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'z' }
  }));

  const spindleShaftGeo = makeLatheProfile([
    [0, -0.115 * S], [0.009 * S, -0.115 * S], [0.009 * S, 0.118 * S], [0, 0.118 * S]
  ], 10);
  const spindleShaft = markNamedPart(makeMesh('spindle_iron_shaft', spindleShaftGeo, matIron));
  spindleShaft.rotation.x = Math.PI * 0.5;
  gearPivot.add(spindleShaft);
  spindleShaftGeo.dispose();

  const bobbinFlangeGeo = makeLatheProfile([
    [0, -0.007 * S], [L.rBobbin, -0.007 * S], [L.rBobbin * 0.96, 0.007 * S], [0, 0.007 * S]
  ], 18);
  for (const [fTag, fz] of [['front', 0.046 * S], ['rear', -0.046 * S]]) {
    const flange = makeMesh(`bobbin_flange_${fTag}`, bobbinFlangeGeo, matDarkWood);
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(0, 0, fz);
    gearPivot.add(flange);
  }
  bobbinFlangeGeo.dispose();

  const yarnSpoolGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rBobbin * 0.62, -0.042 * S], [L.rBobbin * 0.88, -0.022 * S],
    [L.rBobbin * 0.94, 0], [L.rBobbin * 0.88, 0.022 * S], [L.rBobbin * 0.62, 0.042 * S], [0, 0.042 * S]
  ], 18);
  const yarnSpool = markNamedPart(makeMesh('bobbin_spun_yarn', yarnSpoolGeo, matWool));
  yarnSpool.rotation.x = Math.PI * 0.5;
  gearPivot.add(yarnSpool);
  yarnSpoolGeo.dispose();

  // Rear Whorl Pulley (receives drive cord)
  const whorlGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rWhorl, -0.012 * S], [L.rWhorl * 0.78, 0], [L.rWhorl, 0.012 * S], [0, 0.012 * S]
  ], 18);
  const whorlMesh = makeMesh('spindle_whorl_pulley', whorlGeo, matBrass);
  whorlMesh.rotation.x = Math.PI * 0.5;
  whorlMesh.position.set(0, 0, -0.068 * S);
  gearPivot.add(whorlMesh);
  whorlGeo.dispose();

  // U-Shaped Flyer Arms cradling the bobbin
  const flyerPts = [
    [-0.064 * S, 0, -0.052 * S],
    [-0.066 * S, 0, 0.046 * S],
    [-0.044 * S, 0, 0.072 * S],
    [0, 0, 0.082 * S],
    [0.044 * S, 0, 0.072 * S],
    [0.066 * S, 0, 0.046 * S],
    [0.064 * S, 0, -0.052 * S]
  ];
  const flyerGeo = makeTaperedTube(flyerPts, 0.0085 * S, 20, 8, { profile: 'round' });
  const flyerMesh = markNamedPart(makeMesh('spindle_flyer_yoke', flyerGeo, matWood));
  gearPivot.add(flyerMesh);
  flyerGeo.dispose();

  // Enchanted Crystal Spindle Tip (focal nightMode accent <= 10% surface area)
  const gemTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const gemTip = markNamedPart(makeMesh('enchanted_spindle_tip', gemTipGeo, matGem, false));
  gemTip.scale.set(0.75, 0.75, 1.65);
  gemTip.position.set(0, 0, 0.128 * S);
  gearPivot.add(gemTip);
  gemTipGeo.dispose();

  // 6. Continuous Drive Band Cord looping from Main Wheel Rim to Whorl Pulley
  const cordPts = [];
  const wheelCordR = L.rWheel + L.rRimTube * 0.72;
  for (let i = 0; i <= 14; i++) {
    const a = Math.PI * 0.92 + (i / 14) * Math.PI * 1.16;
    cordPts.push([Math.cos(a) * wheelCordR, L.wheelY + Math.sin(a) * wheelCordR, -0.008 * S]);
  }
  cordPts.push([L.rWhorl * 0.85, L.bobbinY, -0.068 * S]);
  cordPts.push([0, L.bobbinY + L.rWhorl * 0.85, -0.068 * S]);
  cordPts.push([-L.rWhorl * 0.85, L.bobbinY, -0.068 * S]);
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 36, 8, { closed: true, profile: 'round' });
  const driveCord = markNamedPart(makeMesh('drive_band_cord', cordGeo, matCord));
  animGroup.add(driveCord);
  cordGeo.dispose();

  // 7. Hinged Foot Treadle (treadle_pivot) & Footman Connecting Rod
  const treadlePivot = markNamedPart(mountPivotAtLocal('treadle_pivot', animGroup, [0, L.treadleY, L.treadleHingeZ], {
    role: 'pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 12] }
  }));
  const treadleOffset = makeOffsetGroup(treadlePivot, 'treadle_rest_offset', { rot: [-0.08, 0, 0] });

  const hingeBarGeo = makeLatheProfile([
    [0, -L.plinthW * 0.34], [0.013 * S, -L.plinthW * 0.34], [0.013 * S, L.plinthW * 0.34], [0, L.plinthW * 0.34]
  ], 10);
  const hingeBar = makeMesh('treadle_hinge_bar', hingeBarGeo, matIron);
  hingeBar.rotation.z = Math.PI * 0.5;
  treadlePivot.add(hingeBar);
  hingeBarGeo.dispose();

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, L.treadleLen, 0.008 * S, 2, smooth, 1.08));
  const pedalMesh = markNamedPart(makeMesh('foot_treadle_board', pedalGeo, matWood));
  pedalMesh.position.set(0, 0, L.treadleLen * 0.5);
  treadleOffset.add(pedalMesh);
  pedalGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.008 * S, 0.032 * S, 0.003 * S, 1, 2.5));
  for (const [sIdx, sz] of [[1, 0.08 * S], [2, L.treadleLen - 0.06 * S]]) {
    const strap = makeMesh(`treadle_iron_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(0, 0.014 * S, sz);
    treadleOffset.add(strap);
  }
  strapGeo.dispose();

  // Footman connecting rod bridging treadle front-right to wheel crank journal
  const treadleTipWorldY = L.treadleY + (L.treadleLen * 0.72) * Math.sin(0.08);
  const treadleTipWorldZ = L.treadleHingeZ + (L.treadleLen * 0.72) * Math.cos(0.08);
  makeStrutBetween(
    'footman_connecting_rod',
    [0.052 * S, treadleTipWorldY + 0.008 * S, treadleTipWorldZ],
    [crankPinPos[0], L.wheelY + crankPinPos[1], crankPinPos[2]],
    [0.010 * S, 0.008 * S],
    matDarkWood,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  // 8. Hanging Mini Castle Lantern on Left Pillar (focal nightMode accent)
  const lanternX = -L.postX - 0.088 * S;
  const lanternTopY = L.bridgeY - 0.04 * S;
  makeStrutBetween('lantern_bracket_arm', [-L.postX, L.bridgeY + 0.01 * S, 0], [lanternX, L.bridgeY + 0.01 * S, 0], 0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('lantern_chain_link', [lanternX, L.bridgeY + 0.01 * S, 0], [lanternX, lanternTopY, 0], 0.005 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.036 * S, 0.022 * S], [0.014 * S, 0.042 * S], [0, 0.046 * S]
  ], 10);
  const lanternCap = makeMesh('castle_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.042 * S, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(0.032 * S, 0.028 * S, 0.068 * S, 10);
  const lanternGlass = makeMesh('castle_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.076 * S, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('castle_lantern_core', lanternCoreGeo, matGem, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.076 * S, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.036 * S, 0.016 * S], [0, 0.018 * S]
  ], 10);
  const lanternBase = makeMesh('castle_lantern_base', lanternBaseGeo, matBrass);
  lanternBase.position.set(lanternX, lanternTopY - 0.126 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // 9. Optional Asymmetric Hero Cluster: Side Distaff with Raw Fleece + Woven Wicker Yarn Basket
  if (L.hasDistaffAndBasket) {
    const distaffBase = [L.postX, L.bridgeY - 0.06 * S, 0.02 * S];
    const distaffTip = [L.postX + 0.155 * S, L.bridgeY + 0.34 * S, 0.055 * S];
    makeStrutBetween('castle_distaff_pole', distaffBase, distaffTip, [0.013 * S, 0.008 * S], matDarkWood, { embed: 0.018 * S, radialSeg: 10, parent: animGroup });

    const fleeceCenter = [
      distaffBase[0] + (distaffTip[0] - distaffBase[0]) * 0.78,
      distaffBase[1] + (distaffTip[1] - distaffBase[1]) * 0.78,
      distaffBase[2] + (distaffTip[2] - distaffBase[2]) * 0.78
    ];
    const fleeceGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 10, amp: 0.12, freq: 3.4, scaleX: 0.85, scaleY: 1.75, scaleZ: 0.85, seed: 19
    });
    const fleeceMesh = markNamedPart(makeMesh('distaff_raw_fleece', fleeceGeo, matWool));
    fleeceMesh.position.set(fleeceCenter[0], fleeceCenter[1], fleeceCenter[2]);
    fleeceMesh.rotation.z = -0.34;
    animGroup.add(fleeceMesh);
    fleeceGeo.dispose();

    const ribbonGeo = wrapRibbonOnSurface(0.056 * S, -0.075 * S, 0.075 * S, {
      turns: 2.5, samples: 36, thickness: 0.005 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap'
    });
    const ribbonMesh = makeMesh('distaff_silk_ribbon', ribbonGeo, matYarnAccent);
    ribbonMesh.position.set(fleeceCenter[0], fleeceCenter[1], fleeceCenter[2]);
    ribbonMesh.rotation.z = -0.34;
    animGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    // Thread feeding from fleece bundle into front spindle orifice
    const feedThreadGeo = makeTaperedTube([
      [fleeceCenter[0] - 0.03 * S, fleeceCenter[1] - 0.04 * S, fleeceCenter[2] + 0.02 * S],
      [fleeceCenter[0] * 0.48, L.bobbinY + 0.04 * S, 0.145 * S],
      [0, L.bobbinY, 0.122 * S]
    ], 0.0038 * S, 16, 6, { profile: 'round' });
    const feedThread = makeMesh('distaff_feed_thread', feedThreadGeo, matWool);
    animGroup.add(feedThread);
    feedThreadGeo.dispose();

    // Woven Wicker Yarn Basket on Floor (Sum-of-Radii Spaced Left of Base)
    const basketH = 0.185 * S;
    const basketProfile = [
      [0, 0],
      [L.rBasket * 0.76, 0],
      [L.rBasket * 0.94, basketH * 0.42],
      [L.rBasket, basketH * 0.88],
      [L.rBasket * 1.06, basketH],
      [L.rBasket * 0.88, basketH],
      [L.rBasket * 0.82, basketH * 0.22],
      [0, basketH * 0.22]
    ];
    const basketGeo = makeLatheProfile(basketProfile, 18);
    const basketMesh = markNamedPart(makeMesh('wicker_yarn_basket', basketGeo, matWicker));
    basketMesh.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const yarnBallGeo = makeSmoothBlob(0.054 * S, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 4.0, seed: 31 });
    const ballSpecs = [
      [1, -0.036 * S, basketH * 0.82, 0.024 * S, matYarnAccent],
      [2, 0.042 * S, basketH * 0.84, 0.018 * S, matWool],
      [3, 0.004 * S, basketH * 1.02, -0.028 * S, matYarnAccent]
    ];
    for (const [bIdx, bx, by, bz, bMat] of ballSpecs) {
      const ball = makeMesh(`basket_yarn_ball_${bIdx}`, yarnBallGeo, bMat);
      ball.position.set(L.basketX + bx, by, L.basketZ + bz);
      ball.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
      animGroup.add(ball);
    }
    yarnBallGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('vfx_origin', gearPivot, [0, 0, 0.132 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.bridgeY + L.bridgeH * 0.5, L.bridgeRailZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.30, L.plinthTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_castle_spinning_wheel',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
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