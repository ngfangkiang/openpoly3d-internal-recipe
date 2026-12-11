// Asset: mic_stand_boom | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Articulated studio boom microphone stand with tripod base, counterweight, shock mount, condenser mic, and optional pop filter.
export const meta = {
  id: 'mic_stand_boom',
  name: 'Studio Boom Mic Stand',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_boom', 'studio_equipment', 'customizable_colorway'],
  sceneTags: ['microphone', 'boom_stand', 'music', 'stage', 'studio', 'recording', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Condenser microphone shock-mount capsule socket for studio FX or alternate mics',
    top_stack: 'Boom arm tip 5/8-inch threaded mount for accessories or lighting clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_black',
      options: ['studio_black', 'chrome_vintage', 'stage_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.62,
      max: 1.02,
      step: 0.05
    },
    hasPopFilter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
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
      label: 'Studio Black Vocal Rig',
      values: { colorway: 'studio_black', accentColor: '', standHeight: 1.38, boomLength: 0.82, hasPopFilter: true, boomTilt: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Low Amp / Drum Boom',
      values: { colorway: 'studio_black', accentColor: '', standHeight: 1.10, boomLength: 0.62, hasPopFilter: false, boomTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Stage Gold Overhead',
      values: { colorway: 'stage_gold', accentColor: '', standHeight: 1.65, boomLength: 1.02, hasPopFilter: true, boomTilt: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Live On-Air Studio',
      values: { colorway: 'studio_black', accentColor: '#00E5FF', standHeight: 1.42, boomLength: 0.86, hasPopFilter: true, boomTilt: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Chrome Vintage Stage',
      values: { colorway: 'chrome_vintage', accentColor: '#FF3B6B', standHeight: 1.30, boomLength: 0.78, hasPopFilter: false, boomTilt: 0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_monitor_wedge',
    'studio_mixing_console',
    'acoustic_guitar_stand',
    'broadcast_studio_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_black', 'chrome_vintage', 'stage_gold'], 'studio_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.65, 1.38);
  const boomLength = clamp(options.boomLength, 0.62, 1.02, 0.82);
  const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
  const boomTilt = clamp(options.boomTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, boomLength, hasPopFilter, boomTilt, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_black:   { mast: '#2C313A', hardware: '#B8C4D0', rubber: '#1F2329', mic: '#383F4B', pop: '#23272F', led: '#00E5FF' },
    chrome_vintage: { mast: '#AEB8C4', hardware: '#DCE4EC', rubber: '#262A30', mic: '#8A95A5', pop: '#2B3038', led: '#FF3B6B' },
    stage_gold:     { mast: '#2A2D34', hardware: '#D4A24C', rubber: '#1E2126', mic: '#3C362E', pop: '#242220', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const rFootSpan = 0.31 * S;
  const hubY = 0.14 * S;
  const clutchY = standHeight * 0.56;
  const boomHubY = standHeight;
  const rMastLower = 0.017 * S;
  const rMastUpper = 0.013 * S;
  const rBoomMain = 0.011 * S;
  const rBoomTip = 0.0085 * S;
  const boomRear = boomLength * 0.30;
  const boomFront = boomLength * 0.70;
  const previewTiltRad = boomTilt * 0.62;
  const rMicBody = 0.028 * S;
  const rPopFrame = 0.078 * S;

  const L = strictLayout({
    S,
    standH: standHeight,
    boomLen: boomLength,
    rFootSpan,
    hubY,
    clutchY,
    boomHubY,
    rMastLower,
    rMastUpper,
    rBoomMain,
    rBoomTip,
    boomRear,
    boomFront,
    previewTiltRad,
    rMicBody,
    rPopFrame,
    hasPopFilter: hasPopFilter ? 1 : 0
  });

  const matMast = makeMat('mat_stand_mast', 'primary_surface', {
    color: pal.mast, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_stand_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMicBody = makeMat('mat_mic_body', 'primary_surface', {
    color: pal.mic, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matPopMesh = makeMat('mat_pop_mesh', 'cloth_accent', {
    color: pal.pop, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matStageLed = makeMat('mat_stage_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_black;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_mast) matByName.mat_stand_mast.color.set(p.mast);
    if (matByName.mat_stand_hardware) matByName.mat_stand_hardware.color.set(p.hardware);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.mic);
    if (matByName.mat_pop_mesh) matByName.mat_pop_mesh.color.set(p.pop);
    if (matByName.mat_stage_led) {
      matByName.mat_stage_led.color.set(lHex);
      setDayEmissive(matByName.mat_stage_led, lHex, 0.22);
      setNightEmissive(matByName.mat_stage_led, lHex, 1.45);
    }
  });

  const tripodHubGeo = makeLatheProfile([
    [0, 0.042 * S], [0.028 * S, 0.042 * S], [0.036 * S, 0.068 * S],
    [0.042 * S, 0.115 * S], [0.038 * S, 0.175 * S], [0.026 * S, 0.195 * S], [0, 0.195 * S]
  ], 14);
  const tripodHub = markNamedPart(makeMesh('stand_tripod_hub', tripodHubGeo, matMast));
  animGroup.add(tripodHub);
  tripodHubGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, 0.048 * S], [0.030 * S, 0.048 * S], [0.034 * S, 0.072 * S], [0.028 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const lowerCollar = makeMesh('stand_lower_collar', lowerCollarGeo, matHardware);
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.030 * S, 0.066 * S, 0.011 * S, 2, 2.4));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const legAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const dirX = Math.sin(ang);
    const dirZ = Math.cos(ang);
    const tag = i + 1;

    const clevis = makeMesh(`stand_leg_clevis_${tag}`, clevisGeo, matMast);
    clevis.position.set(dirX * 0.038 * S, L.hubY, dirZ * 0.038 * S);
    clevis.rotation.y = ang;
    animGroup.add(clevis);

    const pTop = [dirX * 0.042 * S, L.hubY, dirZ * 0.042 * S];
    const pFoot = [dirX * L.rFootSpan, 0.022 * S, dirZ * L.rFootSpan];
    makeStrutBetween(`stand_tripod_leg_${tag}`, pTop, pFoot, [0.013 * S, 0.011 * S], matMast, {
      parent: animGroup, embed: 0.014 * S, radialSeg: 10
    });

    const pBraceA = [dirX * 0.028 * S, 0.068 * S, dirZ * 0.028 * S];
    const pBraceB = [dirX * (L.rFootSpan * 0.56), 0.072 * S, dirZ * (L.rFootSpan * 0.56)];
    makeStrutBetween(`stand_leg_brace_${tag}`, pBraceA, pBraceB, 0.007 * S, matHardware, {
      parent: animGroup, embed: 0.010 * S, radialSeg: 8
    });

    const foot = markNamedPart(makeMesh(`stand_rubber_foot_${tag}`, footPadGeo, matRubber));
    foot.position.set(dirX * L.rFootSpan, 0.015 * S, dirZ * L.rFootSpan);
    foot.rotation.y = ang;
    animGroup.add(foot);
  }
  footPadGeo.dispose();
  clevisGeo.dispose();

  const lowerMastGeo = makeLatheProfile([
    [0, 0.07 * S], [L.rMastLower, 0.07 * S], [L.rMastLower, L.clutchY], [0, L.clutchY]
  ], 12);
  const lowerMast = markNamedPart(makeMesh('stand_lower_mast', lowerMastGeo, matMast));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.042 * S], [0.022 * S, L.clutchY - 0.042 * S], [0.028 * S, L.clutchY - 0.022 * S],
    [0.030 * S, L.clutchY + 0.022 * S], [0.025 * S, L.clutchY + 0.046 * S], [0.018 * S, L.clutchY + 0.058 * S],
    [0, L.clutchY + 0.058 * S]
  ], 14);
  const clutchMesh = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matRubber));
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const clutchRingGeo = new THREE.TorusGeometry(0.028 * S, 0.005 * S, 8, 16);
  const clutchRing = makeMesh('stand_clutch_ring', clutchRingGeo, matHardware);
  clutchRing.rotation.x = Math.PI * 0.5;
  clutchRing.position.set(0, L.clutchY + 0.038 * S, 0);
  animGroup.add(clutchRing);
  clutchRingGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.clutchY + 0.02 * S], [L.rMastUpper, L.clutchY + 0.02 * S], [L.rMastUpper, L.boomHubY], [0, L.boomHubY]
  ], 12);
  const upperMast = markNamedPart(makeMesh('stand_upper_mast', upperMastGeo, matHardware));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const mastCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, 2.5));
  const mastCap = makeMesh('stand_top_collar', mastCapGeo, matMast);
  mastCap.position.set(0, L.boomHubY - 0.016 * S, 0);
  animGroup.add(mastCap);
  mastCapGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const badgePlate = makeMesh('stand_spec_plate', badgePlateGeo, matMast);
  badgePlate.position.set(0, L.hubY + 0.024 * S, 0.039 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_stand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-48V', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('stand_badge_decal', badgePlate, matBadgeDecal, [0.038 * S, 0.022 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.6));
  for (const [ci, cy] of [[1, L.clutchY * 0.55], [2, L.clutchY + (L.boomHubY - L.clutchY) * 0.50]]) {
    const clip = makeMesh(`stand_cable_clip_${ci}`, clipGeo, matRubber);
    clip.position.set(0, cy, -0.015 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const mastCableGeo = makeTaperedTube([
    [0, L.boomHubY - 0.04 * S, -0.028 * S],
    [0.014 * S, L.clutchY + (L.boomHubY - L.clutchY) * 0.50, -0.032 * S],
    [-0.012 * S, L.clutchY * 0.55, -0.030 * S],
    [-0.035 * S, 0.16 * S, -0.065 * S],
    [-0.14 * S, 0.014 * S, -0.18 * S],
    [-0.24 * S, 0.012 * S, -0.11 * S],
    [-0.19 * S, 0.012 * S, -0.01 * S],
    [-0.10 * S, 0.012 * S, -0.08 * S]
  ], 0.0055 * S, 24, 8);
  const mastCable = markNamedPart(makeMesh('stand_xlr_cable', mastCableGeo, matRubber));
  animGroup.add(mastCable);
  mastCableGeo.dispose();

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_arm_pivot', animGroup, [0, L.boomHubY, 0], {
    role: 'boom_tilt_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-55, 55], y: [-180, 180] }
  }));
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_tilt_offset', { rot: [-L.previewTiltRad, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  const knuckleMesh = markNamedPart(makeMesh('boom_swivel_knuckle', knuckleGeo, matMast));
  boomOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const washerGeo = makeLatheProfile([
    [0, -0.008 * S], [0.026 * S, -0.008 * S], [0.026 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const washer = makeMesh(`boom_knuckle_washer_${sgn > 0 ? 'l' : 'r'}`, washerGeo, matHardware);
    washer.rotation.z = Math.PI * 0.5;
    washer.position.set(sgn * 0.032 * S, 0, 0);
    boomOffset.add(washer);
  }
  washerGeo.dispose();

  makeStrutBetween('boom_lock_stem', [0.028 * S, 0, 0], [0.072 * S, 0, 0], 0.007 * S, matHardware, {
    parent: boomOffset, embed: 0.008 * S, radialSeg: 8
  });
  const tHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.022 * S, 0.008 * S, 2, 2.4));
  const tHandle = markNamedPart(makeMesh('boom_lock_tbar', tHandleGeo, matRubber));
  tHandle.position.set(0.076 * S, 0, 0);
  boomOffset.add(tHandle);
  tHandleGeo.dispose();

  const boomTubeGeo = makeTaperedTube([
    [0, 0, -L.boomRear],
    [0, 0, L.boomFront * 0.62]
  ], L.rBoomMain, 10, 12);
  const boomTube = markNamedPart(makeMesh('boom_main_tube', boomTubeGeo, matMast));
  boomOffset.add(boomTube);
  boomTubeGeo.dispose();

  const boomExtCollarGeo = makeLatheProfile([
    [0, -0.022 * S], [0.017 * S, -0.022 * S], [0.020 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const boomExtCollar = makeMesh('boom_ext_collar', boomExtCollarGeo, matRubber);
  boomExtCollar.rotation.x = Math.PI * 0.5;
  boomExtCollar.position.set(0, 0, L.boomFront * 0.62);
  boomOffset.add(boomExtCollar);
  boomExtCollarGeo.dispose();

  const boomTipShaftGeo = makeTaperedTube([
    [0, 0, L.boomFront * 0.58],
    [0, 0, L.boomFront]
  ], L.rBoomTip, 8, 10);
  const boomTipShaft = makeMesh('boom_tip_shaft', boomTipShaftGeo, matHardware);
  boomOffset.add(boomTipShaft);
  boomTipShaftGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -0.055 * S], [0.018 * S, -0.055 * S], [0.036 * S, -0.030 * S],
    [0.038 * S, 0.015 * S], [0.024 * S, 0.045 * S], [0, 0.045 * S]
  ], 14);
  const counterweight = markNamedPart(makeMesh('boom_counterweight', cwGeo, matMast));
  counterweight.rotation.x = Math.PI * 0.5;
  counterweight.position.set(0, 0, -L.boomRear - 0.018 * S);
  boomOffset.add(counterweight);
  cwGeo.dispose();

  const cwRingGeo = new THREE.TorusGeometry(0.037 * S, 0.0055 * S, 8, 16);
  const cwRing = makeMesh('boom_counterweight_ring', cwRingGeo, matHardware);
  cwRing.position.set(0, 0, -L.boomRear - 0.028 * S);
  boomOffset.add(cwRing);
  cwRingGeo.dispose();

  const micPivot = markNamedPart(mountPivotAtLocal('mic_mount_pivot', boomOffset, [0, 0, L.boomFront], {
    role: 'mic_angle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] }
  }));
  const micOffset = makeOffsetGroup(micPivot, 'mic_angle_offset', { rot: [L.previewTiltRad * 0.85, 0, 0] });

  const threadBaseGeo = makeLatheProfile([
    [0, -0.018 * S], [0.016 * S, -0.018 * S], [0.019 * S, 0.006 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const threadBase = makeMesh('mic_thread_adapter', threadBaseGeo, matHardware);
  micOffset.add(threadBase);
  threadBaseGeo.dispose();

  const mountArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.034 * S, 0.006 * S, 1, 2.6));
  const mountArm = makeMesh('mic_shock_bracket', mountArmGeo, matMast);
  mountArm.position.set(0, -0.032 * S, 0.018 * S);
  micOffset.add(mountArm);
  mountArmGeo.dispose();

  const shockCenterY = -0.095 * S;
  const shockCenterZ = 0.055 * S;
  const shockRingGeo = new THREE.TorusGeometry(0.048 * S, 0.0065 * S, 8, 18);
  for (const [si, sy] of [[1, shockCenterY + 0.026 * S], [2, shockCenterY - 0.026 * S]]) {
    const ring = makeMesh(`mic_shock_ring_${si}`, shockRingGeo, matMast);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, sy, shockCenterZ);
    micOffset.add(ring);
  }
  shockRingGeo.dispose();

  makeStrutBetween('mic_shock_bridge', [0, -0.038 * S, 0.022 * S], [0, shockCenterY + 0.024 * S, shockCenterZ - 0.042 * S], 0.008 * S, matHardware, {
    parent: micOffset, embed: 0.008 * S, radialSeg: 8
  });

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const ox = Math.cos(a) * 0.046 * S;
    const oz = Math.sin(a) * 0.046 * S;
    const ix = Math.cos(a) * (L.rMicBody - 0.002 * S);
    const iz = Math.sin(a) * (L.rMicBody - 0.002 * S);
    makeStrutBetween(`mic_elastic_band_${i + 1}`, [ox, shockCenterY + 0.025 * S, shockCenterZ + oz], [ix, shockCenterY - 0.022 * S, shockCenterZ + iz], 0.0032 * S, matRubber, {
      parent: micOffset, embed: 0.004 * S, radialSeg: 6
    });
  }

  const micBodyGeo = makeLatheProfile([
    [0, -0.095 * S], [0.014 * S, -0.095 * S], [0.016 * S, -0.072 * S],
    [L.rMicBody * 0.88, -0.062 * S], [L.rMicBody, 0.018 * S], [L.rMicBody * 0.96, 0.032 * S], [0, 0.032 * S]
  ], 16);
  const micBody = markNamedPart(makeMesh('condenser_mic_body', micBodyGeo, matMicBody));
  micBody.position.set(0, shockCenterY, shockCenterZ);
  micOffset.add(micBody);
  micBodyGeo.dispose();

  const micLedRingGeo = new THREE.TorusGeometry(L.rMicBody * 0.98, 0.0038 * S, 8, 18);
  const micLedRing = markNamedPart(makeMesh('condenser_phantom_led', micLedRingGeo, matStageLed, false));
  micLedRing.rotation.x = Math.PI * 0.5;
  micLedRing.position.set(0, shockCenterY + 0.028 * S, shockCenterZ);
  micOffset.add(micLedRing);
  micLedRingGeo.dispose();

  const micGrilleGeo = makeLatheProfile([
    [0, 0.030 * S], [L.rMicBody * 0.94, 0.030 * S], [L.rMicBody * 1.04, 0.058 * S],
    [L.rMicBody * 0.96, 0.092 * S], [L.rMicBody * 0.58, 0.112 * S], [0, 0.116 * S]
  ], 16);
  const micGrille = markNamedPart(makeMesh('condenser_mic_grille', micGrilleGeo, matHardware));
  micGrille.position.set(0, shockCenterY, shockCenterZ);
  micOffset.add(micGrille);
  micGrilleGeo.dispose();

  const micGrilleBandGeo = new THREE.TorusGeometry(L.rMicBody * 1.05, 0.0035 * S, 6, 16);
  const micGrilleBand = makeMesh('condenser_grille_band', micGrilleBandGeo, matMast);
  micGrilleBand.rotation.x = Math.PI * 0.5;
  micGrilleBand.position.set(0, shockCenterY + 0.062 * S, shockCenterZ);
  micOffset.add(micGrilleBand);
  micGrilleBandGeo.dispose();

  const micSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const micSwitch = makeMesh('condenser_pad_switch', micSwitchGeo, matRubber);
  micSwitch.position.set(0, shockCenterY - 0.018 * S, shockCenterZ + L.rMicBody * 0.96);
  micOffset.add(micSwitch);
  micSwitchGeo.dispose();

  const micTailCableGeo = makeTaperedTube([
    [0, shockCenterY - 0.095 * S, shockCenterZ],
    [0, shockCenterY - 0.135 * S, shockCenterZ - 0.025 * S],
    [-0.022 * S, shockCenterY - 0.075 * S, -0.04 * S],
    [-0.014 * S, -0.012 * S, -0.10 * S]
  ], 0.005 * S, 14, 8);
  const micTailCable = makeMesh('mic_xlr_pigtail', micTailCableGeo, matRubber);
  micOffset.add(micTailCable);
  micTailCableGeo.dispose();

  if (hasPopFilter) {
    const clampZ = L.boomFront - 0.14 * S;
    const popClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.042 * S, 0.008 * S, 2, 2.5));
    const popClamp = markNamedPart(makeMesh('pop_filter_clamp', popClampGeo, matMast));
    popClamp.position.set(0, 0, clampZ);
    boomOffset.add(popClamp);
    popClampGeo.dispose();

    const thumbGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.006 * S, 0.018 * S], [0.014 * S, 0.020 * S], [0.014 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const thumbScrew = makeMesh('pop_clamp_knob', thumbGeo, matHardware);
    thumbScrew.rotation.z = Math.PI * 0.5;
    thumbScrew.position.set(-0.016 * S, 0, clampZ);
    boomOffset.add(thumbScrew);
    thumbGeo.dispose();

    const popCenterY = -0.022 * S;
    const popCenterZ = L.boomFront + 0.165 * S;
    const gooseneckGeo = makeTaperedTube([
      [0.018 * S, -0.006 * S, clampZ],
      [0.088 * S, -0.068 * S, clampZ + 0.085 * S],
      [0.105 * S, -0.095 * S, clampZ + 0.195 * S],
      [0.072 * S, -0.068 * S, popCenterZ - 0.012 * S],
      [L.rPopFrame * 0.74, popCenterY - L.rPopFrame * 0.62, popCenterZ]
    ], 0.0062 * S, 20, 8);
    const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', gooseneckGeo, matRubber));
    boomOffset.add(gooseneck);
    gooseneckGeo.dispose();

    const popFrameGeo = new THREE.TorusGeometry(L.rPopFrame, 0.0075 * S, 10, 24);
    const popFrame = markNamedPart(makeMesh('pop_filter_frame', popFrameGeo, matMast));
    popFrame.position.set(0, popCenterY, popCenterZ);
    boomOffset.add(popFrame);
    popFrameGeo.dispose();

    const popScreenGeo = new THREE.CylinderGeometry(L.rPopFrame - 0.004 * S, L.rPopFrame - 0.004 * S, 0.004 * S, 20);
    const popScreen = markNamedPart(makeMesh('pop_filter_screen', popScreenGeo, matPopMesh));
    popScreen.rotation.x = Math.PI * 0.5;
    popScreen.position.set(0, popCenterY, popCenterZ);
    boomOffset.add(popScreen);
    popScreenGeo.dispose();
  }

  addSocket('slot_1', micOffset, [0, shockCenterY + 0.065 * S, shockCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'vfx_status']
  });
  addSocket('top_stack', boomOffset, [0, 0.018 * S, L.boomFront], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([tripodHub, lowerMast, upperMast], {
    name: 'col_stand_mast',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boomOffset, {
    name: 'col_boom_arm',
    type: 'box',
    parentNode: boomOffset,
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