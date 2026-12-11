// Asset: studio_boom_pole_prop | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Film-set telescoping shotgun microphone boom pole on weighted studio C-stand cradle.
// Articulated boom tilt hinge, prismatic telescoping extension, and counter-leveled shock mount.

export const meta = {
  id: 'studio_boom_pole_prop',
  name: 'Studio Boom Pole Prop',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'telescoping_boom', 'articulated_mic_mount', 'customizable_colorway'],
  sceneTags: ['boom_pole', 'microphone', 'film_set', 'audio', 'studio', 'broadcast', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    mic_tip: 'Front tip of the shotgun microphone for windscreens, acoustic cones, or recording VFX',
    top_stack: 'Top of the grip head knuckle for mounting tally lights or cable hooks',
    interior_socket: 'Rear grip accessory point for clipping audio packs or coiled XLR loops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cinema_carbon',
      options: ['cinema_carbon', 'broadcast_silver', 'vintage_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleLength: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.00,
      max: 1.75,
      step: 0.05
    },
    hasWindscreen: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWirelessPack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cinema Carbon Boom',
      values: { colorway: 'cinema_carbon', accentColor: '', poleLength: 1.35, hasWindscreen: true, hasWirelessPack: true, extendAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bare Shotgun',
      values: { colorway: 'broadcast_silver', accentColor: '', poleLength: 1.00, hasWindscreen: false, hasWirelessPack: false, extendAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Reach Cinema Rig',
      values: { colorway: 'cinema_carbon', accentColor: '', poleLength: 1.75, hasWindscreen: true, hasWirelessPack: true, extendAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Broadcast Tally',
      values: { colorway: 'vintage_brass', accentColor: '#FF3B6B', poleLength: 1.45, hasWindscreen: true, hasWirelessPack: true, extendAmount: 0.65, nightMode: true }
    },
    alt_silhouette: {
      label: 'Studio Bare Mic Pack',
      values: { colorway: 'broadcast_silver', accentColor: '#00E5FF', poleLength: 1.25, hasWindscreen: false, hasWirelessPack: true, extendAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_cinema_clapperboard',
    'studio_field_audio_mixer',
    'broadcast_fresnel_spotlight',
    'rolling_equipment_flight_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cinema_carbon', 'broadcast_silver', 'vintage_brass'], 'cinema_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleLength = clamp(options.poleLength, 1.00, 1.75, 1.35);
  const hasWindscreen = options.hasWindscreen !== undefined ? Boolean(options.hasWindscreen) : true;
  const hasWirelessPack = options.hasWirelessPack !== undefined ? Boolean(options.hasWirelessPack) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleLength, hasWindscreen, hasWirelessPack, extendAmount, nightMode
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
    cinema_carbon:    { pole: '#2E343D', metal: '#B8C4D0', dark: '#3A414A', brass: '#D4A24C', rubber: '#262A30', fur: '#8A8F98', accent: '#E0483E', led: '#FF3B6B' },
    broadcast_silver: { pole: '#A6B3C2', metal: '#CFD9E3', dark: '#46505E', brass: '#D9A74A', rubber: '#2A3038', fur: '#B8B4AC', accent: '#2F6FD6', led: '#00E5FF' },
    vintage_brass:    { pole: '#4B4036', metal: '#C7A258', dark: '#39322C', brass: '#E2B454', rubber: '#2B2520', fur: '#9E9384', accent: '#D67D2F', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cinema_carbon;
  const ledHex = resolveHex(accentColor, pal.led);

  const L = strictLayout({
    footH: 0.032,
    legSpan: 0.44,
    hubY: 0.34,
    spreaderY: 0.15,
    riserLowerH: 0.62,
    standH: 1.18,
    boomPivotY: 1.22,
    rRiserBot: 0.022,
    rRiserTop: 0.015,
    rLeg: 0.013,
    poleLen: poleLength,
    poleRear: poleLength * 0.35,
    poleFrontBase: poleLength * 0.65,
    stage2Len: poleLength * 0.48,
    maxSlide: poleLength * 0.38,
    rPoleBase: 0.018,
    rPoleExt: 0.013,
    rCollar: 0.025,
    rGrip: 0.025,
    rCable: 0.0055,
    micLen: 0.27,
    rMic: 0.013,
    rWindscreen: 0.044,
    boomTiltRad: -0.36,
    micLevelRad: 0.44,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matPole = makeMat('mat_boom_pole', 'primary_surface', {
    color: pal.pole, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.36,
    microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_boom_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_boom_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.35, metalness: 0.50, hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_boom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_boom_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.46, metalness: 0.08
  });
  const matFur = makeMat('mat_boom_windscreen', 'cloth_accent', {
    color: pal.fur, roughness: 0.91, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_boom_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_boom_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3B4E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CH 04  518.2 MHz', 18, 42, w - 36);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('48V PHANTOM   RF OK', 18, 72, w - 36);

    for (let i = 0; i < 14; i++) {
      ctx2d.fillStyle = i < 9 ? '#3FB950' : (i < 12 ? '#FFCA3A' : '#FF3B6B');
      ctx2d.fillRect(18 + i * 16, 90, 11, 24);
    }
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('PEAK -6dB   BAT 92%', 18, 138, w - 36);
  }, {
    width: 256, height: 160, roughness: 0.18, metalness: 0.05,
    transparent: false,
    dayEmissive: '#3A7CA5', dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cinema_carbon;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_boom_pole) matByName.mat_boom_pole.color.set(p.pole);
    if (matByName.mat_boom_metal) matByName.mat_boom_metal.color.set(p.metal);
    if (matByName.mat_boom_dark) matByName.mat_boom_dark.color.set(p.dark);
    if (matByName.mat_boom_brass) matByName.mat_boom_brass.color.set(p.brass);
    if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
    if (matByName.mat_boom_accent) matByName.mat_boom_accent.color.set(p.accent);
    if (matByName.mat_boom_windscreen) matByName.mat_boom_windscreen.color.set(p.fur);
    if (matByName.mat_boom_led) {
      matByName.mat_boom_led.color.set(lHex);
      setDayEmissive(matByName.mat_boom_led, lHex, 0.22);
      setNightEmissive(matByName.mat_boom_led, lHex, 1.45);
    }
    if (matByName.mat_boom_oled_decal) {
      setDayEmissive(matByName.mat_boom_oled_decal, '#3A7CA5', 0.24);
      setNightEmissive(matByName.mat_boom_oled_decal, '#00E5FF', 0.95);
    }
  });

  // 1. Weighted Studio C-Stand / Tripod Floor Base
  const standBaseGroup = animGroup;
  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.034, 0.016], [0.022, L.footH], [0, L.footH]
  ], 12);
  const legAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];

  for (let i = 0; i < legAngles.length; i++) {
    const ang = legAngles[i];
    const fx = Math.sin(ang) * L.legSpan;
    const fz = Math.cos(ang) * L.legSpan;
    const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    standBaseGroup.add(foot);

    makeStrutBetween(`stand_leg_${i + 1}`, [0, L.hubY, 0], [fx, L.footH * 0.65, fz], [L.rLeg * 1.15, L.rLeg], matDark, {
      parent: standBaseGroup, embed: 0.015, radialSeg: 10
    });
    makeStrutBetween(`stand_spreader_${i + 1}`, [0, L.spreaderY, 0], [fx * 0.56, L.spreaderY + 0.04, fz * 0.56], 0.009, matMetal, {
      parent: standBaseGroup, embed: 0.012, radialSeg: 8
    });
  }
  footGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.040, 0.018], [0.038, 0.068], [0.030, 0.082], [0, 0.082]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('stand_center_hub', hubGeo, matDark));
  hubMesh.position.set(0, L.hubY - 0.04, 0);
  standBaseGroup.add(hubMesh);
  hubGeo.dispose();

  const spreaderCollarGeo = makeLatheProfile([
    [0, 0], [0.030, 0], [0.033, 0.012], [0.033, 0.044], [0.026, 0.052], [0, 0.052]
  ], 12);
  const spreaderCollar = makeMesh('stand_spreader_collar', spreaderCollarGeo, matMetal);
  spreaderCollar.position.set(0, L.spreaderY - 0.026, 0);
  standBaseGroup.add(spreaderCollar);
  spreaderCollarGeo.dispose();

  const riserBotGeo = makeLatheProfile([
    [0, 0], [L.rRiserBot, 0], [L.rRiserBot, L.riserLowerH], [0, L.riserLowerH]
  ], 14);
  const riserBot = markNamedPart(makeMesh('stand_riser_lower', riserBotGeo, matDark));
  riserBot.position.set(0, L.spreaderY - 0.02, 0);
  standBaseGroup.add(riserBot);
  riserBotGeo.dispose();

  const riserLockY = L.spreaderY - 0.02 + L.riserLowerH;
  const riserCollarGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.032, 0.014], [0.032, 0.058], [0.024, 0.070], [0, 0.070]
  ], 14);
  const riserCollar = makeMesh('stand_riser_collar', riserCollarGeo, matRubber);
  riserCollar.position.set(0, riserLockY - 0.025, 0);
  standBaseGroup.add(riserCollar);
  riserCollarGeo.dispose();

  const standKnobStem = makeStrutBetween('stand_lock_stem', [0.020, riserLockY + 0.01, 0], [0.068, riserLockY + 0.01, 0], 0.007, matMetal, {
    parent: standBaseGroup, embed: 0.008, radialSeg: 8
  });
  const standKnobHead = makeMesh('stand_lock_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.068, 0.020, 0.006, 2, L.smoothness)), matDark);
  standKnobHead.position.set(0.072, riserLockY + 0.01, 0);
  standBaseGroup.add(standKnobHead);

  const riserTopLen = L.standH - riserLockY + 0.06;
  const riserTopGeo = makeLatheProfile([
    [0, 0], [L.rRiserTop, 0], [L.rRiserTop, riserTopLen], [0, riserTopLen]
  ], 14);
  const riserTop = markNamedPart(makeMesh('stand_riser_upper', riserTopGeo, matMetal));
  riserTop.position.set(0, riserLockY - 0.04, 0);
  standBaseGroup.add(riserTop);
  riserTopGeo.dispose();

  const spudGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.026, 0.018], [0.020, 0.056], [0, 0.056]
  ], 12);
  const spudMesh = makeMesh('stand_top_spud', spudGeo, matBrass);
  spudMesh.position.set(0, L.standH - 0.01, 0);
  standBaseGroup.add(spudMesh);
  spudGeo.dispose();

  // 2. Articulated Grip Head & Boom Tilt Pivot
  const boomTiltPivot = markNamedPart(mountPivotAtLocal('boom_tilt_pivot', animGroup, [0, L.boomPivotY, 0], {
    role: 'boom_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: 0
  }));
  const boomTiltOff = makeOffsetGroup(boomTiltPivot, 'boom_tilt_offset', { rot: [L.boomTiltRad, 0, 0] });

  const gripHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.074, 0.088, 0.012, 2, L.smoothness));
  const gripHead = markNamedPart(makeMesh('boom_grip_head', gripHeadGeo, matDark));
  boomTiltOff.add(gripHead);
  gripHeadGeo.dispose();

  const discGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.016], [0, 0.016]], 14);
  const frictionDisc = makeMesh('boom_friction_disc', discGeo, matMetal);
  frictionDisc.rotation.z = Math.PI * 0.5;
  frictionDisc.position.set(-0.034, 0, 0);
  boomTiltOff.add(frictionDisc);
  discGeo.dispose();

  makeStrutBetween('boom_grip_lever_arm', [0.030, 0, 0], [0.115, 0, 0], 0.008, matMetal, {
    parent: boomTiltOff, embed: 0.010, radialSeg: 8
  });
  const gripLeverBar = makeMesh('boom_grip_lever_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.11, 0.007, 2, L.smoothness)), matAccent);
  gripLeverBar.position.set(0.118, 0, 0);
  boomTiltOff.add(gripLeverBar);

  // Stage 1 Base Carbon Pole (Lathe +Y rotated +PI/2 around X -> +Z)
  const basePoleLen = L.poleRear + L.poleFrontBase;
  const basePoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleBase, 0], [L.rPoleBase, basePoleLen], [0, basePoleLen]
  ], 16);
  const basePole = markNamedPart(makeMesh('boom_pole_stage1', basePoleGeo, matPole));
  basePole.rotation.x = Math.PI * 0.5;
  basePole.position.set(0, 0, -L.poleRear);
  boomTiltOff.add(basePole);
  basePoleGeo.dispose();

  // Rear Padded Foam Handgrip
  const gripLen = Math.min(0.30, L.poleRear * 0.72);
  const gripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.92, 0], [L.rGrip, 0.016], [L.rGrip, gripLen - 0.016], [L.rGrip * 0.92, gripLen], [0, gripLen]
  ], 16);
  const handGrip = markNamedPart(makeMesh('boom_foam_handgrip', gripGeo, matRubber));
  handGrip.rotation.x = Math.PI * 0.5;
  handGrip.position.set(0, 0, -L.poleRear + 0.04);
  boomTiltOff.add(handGrip);
  gripGeo.dispose();

  const trimRingGeo = makeLatheProfile([
    [0, 0], [L.rGrip + 0.003, 0], [L.rGrip + 0.003, 0.014], [0, 0.014]
  ], 14);
  for (const [idx, rz] of [[1, -L.poleRear + 0.032], [2, -L.poleRear + 0.04 + gripLen]]) {
    const ring = makeMesh(`boom_grip_ring_${idx}`, trimRingGeo, matAccent);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, 0, rz);
    boomTiltOff.add(ring);
  }
  trimRingGeo.dispose();

  // Rear XLR Tail Boot & Rubber Bumper
  const tailBootGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.022, 0.018], [0.021, 0.048], [0, 0.048]
  ], 14);
  const tailBoot = makeMesh('boom_rear_xlr_boot', tailBootGeo, matDark);
  tailBoot.rotation.x = -Math.PI * 0.5;
  tailBoot.position.set(0, 0, -L.poleRear + 0.012);
  boomTiltOff.add(tailBoot);
  tailBootGeo.dispose();

  // Front Twist-Lock Knurled Collar on Stage 1
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.90, 0], [L.rCollar, 0.010], [L.rCollar, 0.056], [L.rCollar * 0.86, 0.068], [0, 0.068]
  ], 16);
  const stage1Collar = markNamedPart(makeMesh('boom_lock_collar_1', collarGeo, matRubber));
  stage1Collar.rotation.x = Math.PI * 0.5;
  stage1Collar.position.set(0, 0, L.poleFrontBase - 0.048);
  boomTiltOff.add(stage1Collar);

  const stage1AccentBand = makeMesh('boom_collar_band_1', makeLatheProfile([
    [0, 0], [L.rCollar + 0.002, 0], [L.rCollar + 0.002, 0.010], [0, 0.010]
  ], 14), matAccent);
  stage1AccentBand.rotation.x = Math.PI * 0.5;
  stage1AccentBand.position.set(0, 0, L.poleFrontBase - 0.020);
  boomTiltOff.add(stage1AccentBand);

  // Coiled XLR Cable wrapping along rear-to-mid pole
  const coilPts = [];
  const coilStartZ = -L.poleRear + 0.01;
  const coilEndZ = L.poleFrontBase - 0.08;
  const coilSamples = 36;
  const coilTurns = 3.5;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const z = coilStartZ + t * (coilEndZ - coilStartZ);
    const ang = t * Math.PI * 2 * coilTurns + 0.4;
    const rCoil = (i === 0 || i === coilSamples) ? L.rPoleBase * 0.55 : L.rPoleBase + 0.014;
    const yOff = (i === 0 || i === coilSamples) ? 0 : -0.004;
    coilPts.push([Math.cos(ang) * rCoil, Math.sin(ang) * rCoil + yOff, z]);
  }
  const coiledCableGeo = makeTaperedTube(coilPts, L.rCable, 36, 7, { profile: 'round' });
  const coiledCable = markNamedPart(makeMesh('boom_coiled_xlr_cable', coiledCableGeo, matRubber));
  boomTiltOff.add(coiledCable);
  coiledCableGeo.dispose();

  // Optional Inline Wireless Plug-On Transmitter Pack with 512px OLED Screen
  if (hasWirelessPack) {
    const packZ = -L.poleRear + gripLen + 0.11;
    const packClamp = makeMesh('wireless_pack_clamp', makeRoundedBox(0.048, 0.052, 0.042, 0.008, 2, L.smoothness), matDark);
    packClamp.position.set(0, -0.024, packZ);
    boomTiltOff.add(packClamp);

    const packBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.096, 0.118, 0.012, 2, L.smoothness));
    const packBody = markNamedPart(makeMesh('wireless_transmitter_pack', packBodyGeo, matDark));
    packBody.position.set(0, -0.074, packZ);
    boomTiltOff.add(packBody);
    packBodyGeo.dispose();

    const oledBezel = makeMesh('wireless_oled_bezel', makeRecessedPanel(0.016, 0.056, 0.086, 0.007, 0.008, 0.003, { upAxis: '+x' }), matMetal);
    oledBezel.position.set(0.036, -0.072, packZ);
    boomTiltOff.add(oledBezel);

    mountSurfaceDecal('wireless_oled_screen', packBody, matOledDecal, [0.072, 0.044], {
      face: '+x',
      surfaceOffset: 0.0085,
      parent: boomTiltOff
    });

    const antGeo = makeLatheProfile([[0, 0], [0.006, 0], [0.004, 0.085], [0.0055, 0.092], [0, 0.095]], 10);
    const antenna = makeMesh('wireless_sma_antenna', antGeo, matRubber);
    antenna.position.set(-0.022, -0.030, packZ - 0.042);
    antenna.rotation.x = -0.35;
    boomTiltOff.add(antenna);
    antGeo.dispose();

    const statusLed = makeMesh('wireless_status_led', new THREE.SphereGeometry(0.008, 10, 8), matLed, false);
    statusLed.position.set(0.038, -0.040, packZ + 0.044);
    boomTiltOff.add(statusLed);
  }

  // 3. Prismatic Telescoping Extension Stage (`boom_extend_pivot`)
  const boomExtendPivot = markNamedPart(mountPivotAtLocal('boom_extend_pivot', boomTiltOff, [0, 0, L.poleFrontBase], {
    role: 'boom_telescoping_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxSlide] },
    defaultOpenRatio: extendAmount
  }));
  const boomExtendOff = makeOffsetGroup(boomExtendPivot, 'boom_extend_offset', { pos: [0, 0, extendAmount * L.maxSlide] });

  const stage2Overlap = L.maxSlide + 0.14;
  const stage2TotalLen = stage2Overlap + L.stage2Len;
  const stage2Geo = makeLatheProfile([
    [0, 0], [L.rPoleExt, 0], [L.rPoleExt, stage2TotalLen], [0, stage2TotalLen]
  ], 14);
  const stage2Pole = markNamedPart(makeMesh('boom_pole_stage2', stage2Geo, matPole));
  stage2Pole.rotation.x = Math.PI * 0.5;
  stage2Pole.position.set(0, 0, -stage2Overlap);
  boomExtendOff.add(stage2Pole);
  stage2Geo.dispose();

  const stage2Collar = makeMesh('boom_lock_collar_2', collarGeo, matRubber);
  stage2Collar.scale.set(0.82, 0.85, 0.82);
  stage2Collar.rotation.x = Math.PI * 0.5;
  stage2Collar.position.set(0, 0, L.stage2Len * 0.45);
  boomExtendOff.add(stage2Collar);
  collarGeo.dispose();

  const tipThreadGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.017, 0.018], [0.012, 0.036], [0, 0.036]
  ], 12);
  const tipAdapter = makeMesh('boom_tip_thread_adapter', tipThreadGeo, matBrass);
  tipAdapter.rotation.x = Math.PI * 0.5;
  tipAdapter.position.set(0, 0, L.stage2Len - 0.012);
  boomExtendOff.add(tipAdapter);
  tipThreadGeo.dispose();

  // 4. Articulated Shock Mount & Shotgun Microphone (`mic_mount_pivot`)
  const micMountPivot = markNamedPart(mountPivotAtLocal('mic_mount_pivot', boomExtendOff, [0, 0, L.stage2Len + 0.016], {
    role: 'mic_swivel_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 60] },
    defaultOpenRatio: 0
  }));
  const micMountOff = makeOffsetGroup(micMountPivot, 'mic_mount_offset', { rot: [L.micLevelRad, 0, 0] });

  const swivelBase = makeMesh('mic_swivel_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, 0.038, 0.008, 2, L.smoothness)), matDark);
  swivelBase.position.set(0, 0.018, 0);
  micMountOff.add(swivelBase);

  const wingKnobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022, -0.007], [0.022, -0.007], [0.026, 0.007], [-0.026, 0.007]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const wingKnob = makeMesh('mic_swivel_thumbscrew', wingKnobGeo, matAccent);
  wingKnob.rotation.y = Math.PI * 0.5;
  wingKnob.position.set(0.026, 0.022, 0);
  micMountOff.add(wingKnob);
  wingKnobGeo.dispose();

  // Shock Mount Twin Lyre Suspension Spine
  const spineBar = makeMesh('shock_mount_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.018, 0.145, 0.005, 2, L.smoothness)), matDark);
  spineBar.position.set(0, 0.048, 0.025);
  micMountOff.add(spineBar);

  const lyreGeo = new THREE.TorusGeometry(0.026, 0.0055, 8, 16);
  const micCenterY = 0.092;
  for (const [lIdx, lz] of [[1, -0.025], [2, 0.075]]) {
    const lyre = makeMesh(`shock_mount_lyre_${lIdx}`, lyreGeo, matRubber);
    lyre.position.set(0, micCenterY - 0.014, lz);
    micMountOff.add(lyre);

    const cradleClip = makeMesh(`shock_mount_clip_${lIdx}`, makeRoundedBox(0.030, 0.024, 0.018, 0.005, 1, L.smoothness), matDark);
    cradleClip.position.set(0, micCenterY, lz);
    micMountOff.add(cradleClip);
  }
  lyreGeo.dispose();

  // Shotgun Microphone Barrel
  const micGeo = makeLatheProfile([
    [0, 0], [L.rMic * 0.88, 0], [L.rMic, 0.016], [L.rMic, L.micLen - 0.022],
    [L.rMic * 0.94, L.micLen - 0.008], [L.rMic * 0.55, L.micLen], [0, L.micLen]
  ], 16);
  const shotgunMic = markNamedPart(makeMesh('shotgun_mic_body', micGeo, matDark));
  shotgunMic.rotation.x = Math.PI * 0.5;
  shotgunMic.position.set(0, micCenterY, -0.072);
  micMountOff.add(shotgunMic);
  micGeo.dispose();

  const micXlrPlug = makeMesh('shotgun_mic_xlr_plug', makeLatheProfile([
    [0, 0], [0.011, 0], [0.012, 0.032], [0, 0.032]
  ], 12), matBrass);
  micXlrPlug.rotation.x = -Math.PI * 0.5;
  micXlrPlug.position.set(0, micCenterY, -0.068);
  micMountOff.add(micXlrPlug);

  const micTallyRing = makeMesh('shotgun_mic_tally_ring', makeLatheProfile([
    [0, 0], [L.rMic + 0.0025, 0], [L.rMic + 0.0025, 0.010], [0, 0.010]
  ], 14), matLed, false);
  micTallyRing.rotation.x = Math.PI * 0.5;
  micTallyRing.position.set(0, micCenterY, -0.048);
  micMountOff.add(micTallyRing);

  // Acoustic Interference Slot Louvers (visible when windscreen is off)
  if (!hasWindscreen) {
    const slotGeo = makeRoundedBox(L.rMic * 2.12, 0.005, 0.012, 0.0015, 1, 2.4);
    for (let sIdx = 0; sIdx < 5; sIdx++) {
      const slot = makeMesh(`mic_interference_slot_${sIdx + 1}`, slotGeo, matMetal);
      slot.position.set(0, micCenterY, 0.035 + sIdx * 0.028);
      micMountOff.add(slot);
    }
    slotGeo.dispose();
  }

  // Short Jumper XLR Cable looping from Mic Plug to Boom Tip
  const jumperGeo = makeTaperedTube([
    [0, micCenterY, -0.095],
    [-0.022, micCenterY - 0.028, -0.102],
    [-0.024, 0.026, -0.062],
    [0, 0.0, -0.022]
  ], 0.0045, 14, 7, { profile: 'round' });
  const jumperCable = makeMesh('mic_jumper_xlr_cable', jumperGeo, matRubber);
  micMountOff.add(jumperCable);
  jumperGeo.dispose();

  // Optional Furry Deadcat / Blimp Windscreen
  if (hasWindscreen) {
    const furGeo = makeSmoothBlob(L.rWindscreen, {
      wSeg: 18, hSeg: 14, amp: 0.09, freq: 5.5, scaleX: 1.0, scaleY: 1.0, scaleZ: 3.55, seed: 19
    });
    const furMesh = markNamedPart(makeMesh('mic_deadcat_windscreen', furGeo, matFur));
    furMesh.position.set(0, micCenterY, 0.072);
    micMountOff.add(furMesh);
    furGeo.dispose();

    const blimpCollarGeo = makeLatheProfile([
      [0, 0], [L.rWindscreen * 0.72, 0], [L.rWindscreen * 0.78, 0.016], [L.rMic + 0.004, 0.030], [0, 0.030]
    ], 14);
    const blimpCollar = makeMesh('mic_windscreen_collar', blimpCollarGeo, matRubber);
    blimpCollar.rotation.x = -Math.PI * 0.5;
    blimpCollar.position.set(0, micCenterY, -0.062);
    micMountOff.add(blimpCollar);
    blimpCollarGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('mic_tip', micMountOff, [0, micCenterY, hasWindscreen ? 0.23 : L.micLen - 0.07], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', boomTiltOff, [0, 0.044, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', boomTiltOff, [0, -0.04, -L.poleRear + 0.18], [0, 0, 0], {
    accepts: ['pickup', 'tool']
  });

  addAutoCollider([hubMesh, riserBot, riserTop], {
    name: 'col_stand_base',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(boomTiltOff, {
    name: 'col_boom_assembly',
    type: 'box',
    parentNode: boomTiltOff,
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