// Asset: prize_wheel_spinner | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism (rotor_pivot + clapper_pivot + core_pivot)
// Stylized vinyl carnival prize wheel with 512px dial, pegs, A-frame stand, and optional marquee arch.

export const meta = {
  id: 'prize_wheel_spinner',
  name: 'Prize Wheel Spinner',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_spinner', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['carnival', 'prize_wheel', 'spinner', 'minigame', 'party', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_sign_mount: 'Top crown crest for attaching trophy toppers, flags, or event badges',
    prize_display_l: 'Left base shoulder tray for displaying small prize pickups or tokens',
    prize_display_r: 'Right base shoulder tray for displaying small prize pickups or tokens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_gold',
      options: ['carnival_gold', 'neon_arcade', 'pastel_fair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    segmentCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasMarqueeHeader: {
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
      label: 'Carnival Gold Wheel',
      values: { colorway: 'carnival_gold', accentColor: '', wheelRadius: 0.56, segmentCount: 12, hasMarqueeHeader: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Fair Spinner',
      values: { colorway: 'pastel_fair', accentColor: '', wheelRadius: 0.44, segmentCount: 8, hasMarqueeHeader: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Jackpot Wheel',
      values: { colorway: 'carnival_gold', accentColor: '', wheelRadius: 0.68, segmentCount: 16, hasMarqueeHeader: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night',
      values: { colorway: 'neon_arcade', accentColor: '#00E5FF', wheelRadius: 0.58, segmentCount: 12, hasMarqueeHeader: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Arcade Wheel',
      values: { colorway: 'neon_arcade', accentColor: '#FF3B6B', wheelRadius: 0.52, segmentCount: 10, hasMarqueeHeader: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carnival_ticket_booth',
    'arcade_prize_claw_machine',
    'stacked_prize_gift_boxes',
    'carnival_balloon_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_gold', 'neon_arcade', 'pastel_fair'], 'carnival_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadius = clamp(options.wheelRadius, 0.42, 0.68, 0.56);
  const rawSeg = clampInt(options.segmentCount, 8, 16, 12);
  const segmentCount = rawSeg % 2 === 0 ? rawSeg : rawSeg - 1;
  const hasMarqueeHeader = options.hasMarqueeHeader !== undefined ? Boolean(options.hasMarqueeHeader) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius, segmentCount, hasMarqueeHeader, nightMode, scale: scaleVal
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
    carnival_gold: {
      stand: '#B8323F',
      wood: '#7A4B2A',
      brass: '#D9A74A',
      iron: '#3A414A',
      rubber: '#2B3038',
      flapper: '#E03C4C',
      bulb: '#FFBE4F',
      gem: '#FF9E2C',
      slices: ['#D63E4B', '#FFF5E1', '#2E77D0', '#F4B942', '#389E68', '#FFF5E1']
    },
    neon_arcade: {
      stand: '#262C42',
      wood: '#333A56',
      brass: '#B8C4D0',
      iron: '#1F2433',
      rubber: '#191D26',
      flapper: '#FF3B6B',
      bulb: '#00E5FF',
      gem: '#FF3B6B',
      slices: ['#FF3B6B', '#1C2338', '#00D4FF', '#8A4FFF', '#FFB800', '#1C2338']
    },
    pastel_fair: {
      stand: '#4A8FE0',
      wood: '#C89B6E',
      brass: '#E6BD6A',
      iron: '#566270',
      rubber: '#474F59',
      flapper: '#FF6F91',
      bulb: '#FFE066',
      gem: '#FF6F91',
      slices: ['#FF85A1', '#FFF6E5', '#68C5DB', '#FFD166', '#72D6A3', '#FFF6E5']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_gold;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rWheel = wheelRadius * S;
  const footH = 0.032 * S;
  const plinthH = 0.092 * S;
  const stepH = 0.056 * S;
  const baseW = Math.max(0.92 * S, rWheel * 1.56);
  const baseD = 0.64 * S;
  const stepW = baseW - 0.14 * S;
  const stepD = baseD - 0.14 * S;
  const deckTopY = footH + plinthH + stepH - 0.008 * S;
  const hubY = deckTopY + rWheel + 0.19 * S;
  const wheelThick = 0.088 * S;
  const wheelHalfT = wheelThick * 0.5;
  const colHalfW = Math.max(0.24 * S, rWheel * 0.44);
  const colZ = -0.11 * S;
  const wheelZ = 0.075 * S;
  const colW = 0.082 * S;
  const colD = 0.092 * S;
  const colTopY = hubY + 0.16 * S;
  const rHub = Math.max(0.085 * S, rWheel * 0.165);
  const rPeg = rWheel * 0.875;
  const rAxle = 0.032 * S;
  const rBulb = 0.022 * S;
  const clapperY = hubY + rWheel + 0.095 * S;
  const clapperZ = wheelZ + wheelHalfT + 0.028 * S;
  const marqueeArchTopY = clapperY + 0.28 * S;
  const marqueeW = Math.max(0.68 * S, rWheel * 1.16);
  const marqueeH = 0.21 * S;
  const marqueeD = 0.085 * S;
  const marqueeRecess = 0.018 * S;

  const L = strictLayout({
    S, rWheel, footH, plinthH, stepH, baseW, baseD, stepW, stepD, deckTopY,
    hubY, wheelThick, wheelHalfT, colHalfW, colZ, wheelZ, colW, colD, colTopY,
    rHub, rPeg, rAxle, rBulb, clapperY, clapperZ, marqueeArchTopY,
    marqueeW, marqueeH, marqueeD, marqueeRecess, segmentCount, hasMarqueeHeader
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStand = makeMat('mat_wheel_stand', 'primary_surface', {
    color: pal.stand, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matWood = makeMat('mat_wheel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_wheel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_wheel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFlapper = makeMat('mat_wheel_flapper', 'cloth_accent', {
    color: pal.flapper, roughness: 0.38, metalness: 0.05
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.20,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matCoreGem = makeMat('mat_hub_core_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_gold;
    const bHex = rHex(applied.accentColor, p.bulb);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_wheel_stand) matByName.mat_wheel_stand.color.set(p.stand);
    if (matByName.mat_wheel_wood) matByName.mat_wheel_wood.color.set(p.wood);
    if (matByName.mat_wheel_brass) matByName.mat_wheel_brass.color.set(p.brass);
    if (matByName.mat_wheel_iron) matByName.mat_wheel_iron.color.set(p.iron);
    if (matByName.mat_wheel_rubber) matByName.mat_wheel_rubber.color.set(p.rubber);
    if (matByName.mat_wheel_flapper) matByName.mat_wheel_flapper.color.set(p.flapper);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.20);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.50);
    }
    if (matByName.mat_hub_core_gem) {
      matByName.mat_hub_core_gem.color.set(gHex);
      setDayEmissive(matByName.mat_hub_core_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_hub_core_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Weighted Base Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.012 * S], [0.044 * S, L.footH], [0, L.footH]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.085 * S), 0, sz * (L.baseD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.022 * S, {
    segments: 2, smoothness: smooth, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH - 0.008 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.016 * S, {
    segments: 2, smoothness: smooth, taper: 0.90
  }));
  const stepMesh = markNamedPart(makeMesh('base_step_deck', stepGeo, matStand));
  stepMesh.position.set(0, L.footH - 0.008 * S + L.plinthH + L.stepH * 0.5 - 0.006 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW + 0.032 * S, 0.018 * S, L.stepD + 0.032 * S, 0.006 * S, 1, 2.8));
  const plinthTrim = makeMesh('base_brass_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.footH - 0.008 * S + L.plinthH + 0.006 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const trayGeo = makeRecessedPanel(0.16 * S, 0.024 * S, 0.16 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '+y' });
  for (const sx of [-1, 1]) {
    const tray = makeMesh(`prize_tray_${sx > 0 ? 'l' : 'r'}`, trayGeo, matBrass);
    tray.position.set(sx * (L.baseW * 0.5 - 0.11 * S), L.footH - 0.008 * S + L.plinthH + 0.009 * S, L.baseD * 0.20);
    animGroup.add(tray);
  }
  trayGeo.dispose();

  const matPlinthPlate = makeCanvasDecal('mat_plinth_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRIZE WHEEL', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 84, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('plinth_front_plate', plinthMesh, matPlinthPlate, [0.34 * S, 0.062 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Upright Columns, Crossbar, Rear Kick-Braces & Axle Housing
  const colH = L.colTopY - L.deckTopY + 0.025 * S;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, colH, L.colD, 0.016 * S, {
    segments: 2, smoothness: smooth, taper: 0.86
  }));
  const colFootCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.034 * S, 0.032 * S, L.colD + 0.034 * S, 0.008 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.026 * S, 0.032 * S], [0.032 * S, 0.054 * S], [0, 0.072 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const cx = sx * L.colHalfW;
    const col = markNamedPart(makeMesh(`stand_pillar_${sx > 0 ? 'l' : 'r'}`, colGeo, matStand));
    col.position.set(cx, L.deckTopY - 0.022 * S + colH * 0.5, L.colZ);
    animGroup.add(col);

    const collar = makeMesh(`stand_pillar_collar_${sx > 0 ? 'l' : 'r'}`, colFootCollarGeo, matBrass);
    collar.position.set(cx, L.deckTopY + 0.012 * S, L.colZ);
    animGroup.add(collar);

    makeStrutBetween(
      `stand_rear_brace_${sx > 0 ? 'l' : 'r'}`,
      [cx * 1.08, L.deckTopY + 0.01 * S, -L.stepD * 0.40],
      [cx, L.hubY - 0.06 * S, L.colZ - L.colD * 0.32],
      [0.024 * S, 0.020 * S],
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    if (!L.hasMarqueeHeader) {
      const fin = makeMesh(`stand_pillar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(cx, L.colTopY - 0.008 * S, L.colZ);
      animGroup.add(fin);
    }
  }
  colGeo.dispose(); colFootCollarGeo.dispose(); finialGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colHalfW * 2 + L.colW * 0.6, 0.095 * S, 0.082 * S, 0.014 * S, 2, smooth));
  const crossbar = markNamedPart(makeMesh('stand_crossbar', crossbarGeo, matIron));
  crossbar.position.set(0, L.hubY, L.colZ);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const rearHousingGeo = makeLatheProfile([
    [0, -0.055 * S], [0.068 * S, -0.055 * S], [0.088 * S, -0.036 * S], [0.088 * S, 0.022 * S],
    [0.064 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(18, 12));
  rearHousingGeo.rotateX(Math.PI * 0.5);
  const rearHousing = markNamedPart(makeMesh('rear_axle_housing', rearHousingGeo, matIron));
  rearHousing.position.set(0, L.hubY, L.colZ - 0.032 * S);
  animGroup.add(rearHousing);
  rearHousingGeo.dispose();

  const rearCapGeo = makeLatheProfile([
    [0, -0.024 * S], [0.046 * S, -0.024 * S], [0.052 * S, -0.008 * S], [0.052 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(16, 10));
  rearCapGeo.rotateX(Math.PI * 0.5);
  const rearCap = makeMesh('rear_bearing_cap', rearCapGeo, matBrass);
  rearCap.position.set(0, L.hubY, L.colZ - 0.082 * S);
  animGroup.add(rearCap);
  rearCapGeo.dispose();

  // Subtle asymmetric rear brake/tension lever on right upright (back-3/4 focal detail)
  const leverBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.082 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const leverBase = makeMesh('rear_brake_box', leverBaseGeo, matIron);
  leverBase.position.set(-L.colHalfW - L.colW * 0.48, L.hubY - 0.14 * S, L.colZ);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  makeStrutBetween(
    'rear_brake_arm',
    [-L.colHalfW - L.colW * 0.56, L.hubY - 0.14 * S, L.colZ],
    [-L.colHalfW - L.colW * 0.56 - 0.095 * S, L.hubY - 0.03 * S, L.colZ - 0.03 * S],
    [0.013 * S, 0.011 * S],
    matBrass,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  const brakeKnob = makeMesh('rear_brake_knob', new THREE.SphereGeometry(0.026 * S, 10, 8), matFlapper);
  brakeKnob.position.set(-L.colHalfW - L.colW * 0.56 - 0.095 * S, L.hubY - 0.03 * S, L.colZ - 0.03 * S);
  animGroup.add(brakeKnob);

  // Horizontal Axle Shaft bridging rear housing to wheel hub
  makeStrutBetween(
    'main_axle_shaft',
    [0, L.hubY, L.colZ - 0.015 * S],
    [0, L.hubY, L.wheelZ + 0.015 * S],
    [L.rAxle, L.rAxle],
    matBrass,
    { embed: 0.028 * S, radialSeg: 12, parent: animGroup }
  );

  // 3. Spinning Prize Wheel Assembly (rotor_pivot — Zeroed Rest Pose, local Z spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hubY, L.wheelZ], {
    role: 'wheel_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z' }
  }));

  const drumProfile = [
    [0, -L.wheelHalfT],
    [L.rWheel * 0.94, -L.wheelHalfT],
    [L.rWheel * 0.985, -L.wheelHalfT * 0.72],
    [L.rWheel, -L.wheelHalfT * 0.35],
    [L.rWheel, L.wheelHalfT * 0.35],
    [L.rWheel * 0.985, L.wheelHalfT * 0.72],
    [L.rWheel * 0.94, L.wheelHalfT],
    [0, L.wheelHalfT]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(36, 20));
  drumGeo.rotateX(Math.PI * 0.5);
  const wheelDrum = markNamedPart(makeMesh('wheel_drum', drumGeo, matWood));
  rotorPivot.add(wheelDrum);
  drumGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel * 0.975, 0.024 * S, 10, lodSeg(36, 20));
  const wheelRim = markNamedPart(makeMesh('wheel_outer_rim', rimGeo, matBrass));
  wheelRim.position.set(0, 0, L.wheelHalfT * 0.62);
  rotorPivot.add(wheelRim);
  rimGeo.dispose();

  // Rear wheel reinforcement spokes & hub plate (back-3/4 detail)
  const backHubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rHub * 1.12, -0.026 * S], [L.rHub * 1.24, 0], [0, 0]
  ], lodSeg(18, 12));
  backHubGeo.rotateX(Math.PI * 0.5);
  const backHub = makeMesh('wheel_rear_hub', backHubGeo, matIron);
  backHub.position.set(0, 0, -L.wheelHalfT + 0.008 * S);
  rotorPivot.add(backHub);
  backHubGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWheel * 1.62, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (let si = 0; si < 3; si++) {
    const spoke = makeMesh(`wheel_rear_spoke_${si}`, spokeGeo, matIron);
    spoke.position.set(0, 0, -L.wheelHalfT - 0.006 * S);
    spoke.rotation.z = (si * Math.PI) / 3;
    rotorPivot.add(spoke);
  }
  spokeGeo.dispose();

  // 512px Circular Prize Wheel Face Decal (clipCircle + shape: 'circle', <= 0.92 * flat cap)
  const sliceLabels = ['JACKPOT', '100', 'BONUS', '50', 'MYSTERY', '250', 'SPIN x2', '75', 'GRAND', '150', 'PRIZE', '200', 'GOLD', '50', 'LUCKY', '500'];
  const matWheelDial = makeCanvasDecal('mat_wheel_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.485;
    const stepAng = (Math.PI * 2) / L.segmentCount;

    for (let i = 0; i < L.segmentCount; i++) {
      const a0 = -Math.PI * 0.5 + i * stepAng - stepAng * 0.5;
      const a1 = a0 + stepAng;
      const sliceColor = pal.slices[i % pal.slices.length];
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rad, a0, a1);
      ctx2d.closePath();
      ctx2d.fillStyle = sliceColor;
      ctx2d.fill();
      ctx2d.strokeStyle = '#D9A74A';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();

      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(a0 + stepAng * 0.5);
      const isLight = sliceColor === '#FFF5E1' || sliceColor === '#FFF6E5' || sliceColor === '#FFD166' || sliceColor === '#F4B942';
      ctx2d.fillStyle = isLight ? '#2B1F16' : '#FFF8EB';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.textBaseline = 'middle';
      const label = sliceLabels[i % sliceLabels.length];
      ctx2d.fillText(label, rad * 0.80, 0, rad * 0.52);
      ctx2d.restore();
    }

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.96, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#E5B85A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.24, 0, Math.PI * 2);
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fill();
    ctx2d.strokeStyle = '#E5B85A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.40, metalness: 0.04 });

  const dialDiam = L.rWheel * 1.70;
  mountSurfaceDecal('wheel_front_dial', wheelDrum, matWheelDial, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: rotorPivot
  });

  // Radial Brass Pegs around the perimeter
  const pegGeo = makeLatheProfile([
    [0, -0.018 * S], [0.015 * S, -0.018 * S], [0.016 * S, 0.004 * S],
    [0.011 * S, 0.036 * S], [0.014 * S, 0.044 * S], [0.009 * S, 0.052 * S], [0, 0.054 * S]
  ], 10);
  pegGeo.rotateX(Math.PI * 0.5);
  for (let pi = 0; pi < L.segmentCount; pi++) {
    const ang = -Math.PI * 0.5 + (pi + 0.5) * ((Math.PI * 2) / L.segmentCount);
    const peg = makeMesh(`wheel_peg_${pi}`, pegGeo, matBrass);
    peg.position.set(Math.cos(ang) * L.rPeg, Math.sin(ang) * L.rPeg, L.wheelHalfT);
    rotorPivot.add(peg);
  }
  pegGeo.dispose();

  // Center Hub Cap & Energy Core Medallion (core_pivot)
  const hubCapGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rHub * 1.15, -0.014 * S], [L.rHub * 1.18, 0.010 * S],
    [L.rHub * 0.92, 0.034 * S], [L.rHub * 0.58, 0.042 * S], [0, 0.044 * S]
  ], lodSeg(22, 14));
  hubCapGeo.rotateX(Math.PI * 0.5);
  const hubCap = markNamedPart(makeMesh('wheel_hub_cap', hubCapGeo, matBrass));
  hubCap.position.set(0, 0, L.wheelHalfT);
  rotorPivot.add(hubCap);
  hubCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, L.wheelHalfT + 0.044 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHub * 0.48, 0)));
  const coreGem = makeMesh('hub_core_gem', coreGemGeo, matCoreGem, false);
  coreGem.scale.set(1.0, 1.0, 0.52);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // 4. Top Clapper Bracket & Hinged Pointer Flapper (clapper_pivot)
  const bracketPts = [
    [0, L.hubY + 0.02 * S, L.colZ],
    [0, L.hubY + L.rWheel * 0.62, L.colZ - 0.015 * S],
    [0, L.clapperY + 0.045 * S, L.colZ + 0.02 * S],
    [0, L.clapperY + 0.035 * S, L.clapperZ - 0.025 * S],
    [0, L.clapperY, L.clapperZ - 0.010 * S]
  ];
  const bracketGeo = makeTaperedTube(bracketPts, [0.034 * S, 0.030 * S, 0.026 * S, 0.022 * S, 0.020 * S], 18, 10, {
    profile: 'rect', aspect: 1.25, normalHint: [1, 0, 0]
  });
  const clapperBracket = markNamedPart(makeMesh('clapper_bracket', bracketGeo, matIron));
  animGroup.add(clapperBracket);
  bracketGeo.dispose();

  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', animGroup, [0, L.clapperY, L.clapperZ], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 38] }
  }));

  const clapperBoltGeo = makeLatheProfile([
    [0, -0.022 * S], [0.024 * S, -0.022 * S], [0.026 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  clapperBoltGeo.rotateX(Math.PI * 0.5);
  const clapperBolt = makeMesh('clapper_pivot_bolt', clapperBoltGeo, matBrass);
  clapperPivot.add(clapperBolt);
  clapperBoltGeo.dispose();

  const flapperPts = [
    [-0.036 * S, 0.020 * S],
    [0.036 * S, 0.020 * S],
    [0.028 * S, -0.048 * S],
    [0, -0.145 * S],
    [-0.028 * S, -0.048 * S]
  ];
  const flapperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flapperPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const flapperMesh = markNamedPart(makeMesh('clapper_pointer', flapperGeo, matFlapper));
  clapperPivot.add(flapperMesh);
  flapperGeo.dispose();

  // 5. Optional Carnival Marquee Header Arch & Chasing Bulbs (Structure Knob)
  let topSocketY = L.clapperY + 0.055 * S;
  let topSocketZ = L.colZ + 0.02 * S;

  if (L.hasMarqueeHeader) {
    const archPts = [
      [-L.colHalfW, L.colTopY - 0.03 * S, L.colZ],
      [-L.colHalfW * 0.96, L.hubY + L.rWheel * 0.72, L.colZ],
      [-L.marqueeW * 0.46, L.marqueeArchTopY - 0.08 * S, L.colZ + 0.01 * S],
      [0, L.marqueeArchTopY, L.colZ + 0.015 * S],
      [L.marqueeW * 0.46, L.marqueeArchTopY - 0.08 * S, L.colZ + 0.01 * S],
      [L.colHalfW * 0.96, L.hubY + L.rWheel * 0.72, L.colZ],
      [L.colHalfW, L.colTopY - 0.03 * S, L.colZ]
    ];
    const archGeo = makeTaperedTube(archPts, 0.028 * S, 24, 10, {
      profile: 'round', normalHint: [0, 0, 1]
    });
    const marqueeArch = markNamedPart(makeMesh('marquee_arch_frame', archGeo, matBrass));
    animGroup.add(marqueeArch);
    archGeo.dispose();

    const boardGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.026 * S, L.marqueeRecess, 0.012 * S, {
      upAxis: '+z'
    });
    const marqueeBoard = markNamedPart(makeMesh('marquee_header_board', boardGeo, matStand));
    marqueeBoard.position.set(0, L.marqueeArchTopY + 0.01 * S, L.colZ + 0.035 * S);
    animGroup.add(marqueeBoard);
    boardGeo.dispose();

    const matMarqueeSign = makeCanvasDecal('mat_marquee_sign_decal', (ctx2d, w, h) => {
      const grad = ctx2d.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, '#3C1B26');
      grad.addColorStop(1, '#1E0E15');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E0';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SPIN & WIN!', w * 0.5, h * 0.52, w - 48);
    }, {
      width: 512, height: 160, roughness: 0.32, metalness: 0.06,
      dayEmissive: bulbHex, dayEmissiveIntensity: 0.10,
      nightEmissive: bulbHex, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('marquee_sign_face', marqueeBoard, matMarqueeSign, [L.marqueeW - 0.064 * S, L.marqueeH - 0.064 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.marqueeRecess,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bulbSocketGeo = new THREE.CylinderGeometry(L.rBulb * 0.72, L.rBulb * 0.92, 0.018 * S, 8);
    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
    const bulbCount = 7;
    const bulbSpanW = L.marqueeW - 0.09 * S;
    for (let bi = 0; bi < bulbCount; bi++) {
      const u = bulbCount > 1 ? bi / (bulbCount - 1) : 0.5;
      const bx = (u - 0.5) * bulbSpanW;
      const by = L.marqueeArchTopY + 0.01 * S + L.marqueeH * 0.5 + 0.004 * S;
      const bz = L.colZ + 0.035 * S + L.marqueeD * 0.15;

      const sock = makeMesh(`marquee_bulb_socket_${bi}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, by + 0.006 * S, bz);
      animGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_${bi}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by + 0.022 * S, bz);
      animGroup.add(bulb);
    }
    bulbSocketGeo.dispose();
    bulbGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.044 * S, 0.024 * S], [0.022 * S, 0.052 * S], [0, 0.078 * S]
    ], 12);
    const crown = makeMesh('marquee_top_crown', crownGeo, matBrass);
    crown.position.set(0, L.marqueeArchTopY + 0.01 * S + L.marqueeH * 0.5 + 0.010 * S, L.colZ + 0.035 * S);
    animGroup.add(crown);
    crownGeo.dispose();

    topSocketY = L.marqueeArchTopY + 0.01 * S + L.marqueeH * 0.5 + 0.088 * S;
    topSocketZ = L.colZ + 0.035 * S;
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_sign_mount', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('prize_display_l', animGroup, [L.baseW * 0.5 - 0.11 * S, L.footH - 0.008 * S + L.plinthH + 0.016 * S, L.baseD * 0.20], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('prize_display_r', animGroup, [-(L.baseW * 0.5 - 0.11 * S), L.footH - 0.008 * S + L.plinthH + 0.016 * S, L.baseD * 0.20], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthMesh, stepMesh, crossbar], {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wheelDrum, {
    name: 'col_prize_wheel',
    type: 'box',
    parentNode: rotorPivot,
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