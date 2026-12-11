// Asset: studio_mic_boom | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Articulated studio broadcast mic boom with C-clamp, dual-rail scissor arms, spider shock mount, condenser mic, and optional pop filter.

export const meta = {
  id: 'studio_mic_boom',
  name: 'Studio Mic Boom',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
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
  affordances: ['workstation_accessory', 'articulated_boom', 'studio_audio', 'customizable_colorway'],
  sceneTags: ['microphone', 'mic', 'boom', 'studio', 'podcast', 'creator', 'audio', 'arm'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Upper clamp deck mount for small audio dongles or clip-on studio accessories',
    slot_1: 'Front capsule vocal focal point for audio VFX or windscreen attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_obsidian',
      options: ['broadcast_obsidian', 'studio_silver', 'sakura_streamer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.56,
      step: 0.04
    },
    hasPopFilter: {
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
      step: 0.1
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Broadcast Boom',
      values: { colorway: 'broadcast_obsidian', accentColor: '', armReach: 0.42, hasPopFilter: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver Desk Arm',
      values: { colorway: 'studio_silver', accentColor: '', armReach: 0.32, hasPopFilter: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Pro Podcast Rig',
      values: { colorway: 'broadcast_obsidian', accentColor: '#FF9E2C', armReach: 0.56, hasPopFilter: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'On-Air Streamer Live',
      values: { colorway: 'sakura_streamer', accentColor: '#00E5FF', armReach: 0.44, hasPopFilter: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Condenser Studio Arm',
      values: { colorway: 'studio_silver', accentColor: '#FF3B6B', armReach: 0.50, hasPopFilter: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_audio_interface',
    'studio_monitor_speaker',
    'creator_ring_light',
    'studio_headphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_obsidian', 'studio_silver', 'sakura_streamer'], 'broadcast_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.32, 0.56, 0.42);
  const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, armReach, hasPopFilter, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    broadcast_obsidian: { body: '#2C313A', metal: '#98A4B2', brass: '#D4A24C', rubber: '#1F2329', cord: '#C93B4B', glow: '#FF3B6B' },
    studio_silver:      { body: '#C4CDD8', metal: '#5A6472', brass: '#D8AE5E', rubber: '#2D333B', cord: '#2F6FD6', glow: '#00E5FF' },
    sakura_streamer:    { body: '#F0D5DC', metal: '#B8C4D0', brass: '#E6B86A', rubber: '#4E444B', cord: '#FF6B9D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    baseW: 0.132 * S,
    baseH: 0.112 * S,
    baseD: 0.152 * S,
    footH: 0.022 * S,
    clampTopY: 0.112 * S,
    turretTopY: 0.174 * S,
    turretZ: -0.016 * S,
    lowerArmLen: armReach * S,
    upperArmLen: armReach * 0.94 * S,
    railOffsetZ: 0.020 * S,
    rMic: 0.032 * S,
    micLen: 0.156 * S,
    rPop: 0.072 * S
  });

  const matBody = makeMat('mat_boom_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_boom_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_boom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
    color: pal.metal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'knurled_grip'
  });
  const matCord = makeMat('mat_shock_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPopMesh = makeMat('mat_pop_mesh', 'cloth_accent', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_onair_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boom_body) matByName.mat_boom_body.color.set(p.body);
    if (matByName.mat_boom_metal) matByName.mat_boom_metal.color.set(p.metal);
    if (matByName.mat_boom_brass) matByName.mat_boom_brass.color.set(p.brass);
    if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
    if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.metal);
    if (matByName.mat_shock_cord) matByName.mat_shock_cord.color.set(p.cord);
    if (matByName.mat_onair_glow) {
      matByName.mat_onair_glow.color.set(gHex);
      setDayEmissive(matByName.mat_onair_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_onair_glow, gHex, 1.55);
    }
  });

  // 1. Heavy Desk C-Clamp Plinth Base (y = 0)
  const rubberPad = makeMesh('clamp_rubber_pad', makeRoundedBox(L.baseW - 0.012 * S, 0.008 * S, L.baseD - 0.012 * S, 0.003 * S, 1, 2.4), matRubber);
  rubberPad.position.set(0, 0.004 * S, 0);
  animGroup.add(rubberPad);

  const lowerJaw = markNamedPart(makeMesh('clamp_lower_jaw', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.footH, L.baseD, 0.007 * S, 2, 2.4)), matBody));
  lowerJaw.position.set(0, 0.006 * S + L.footH * 0.5, 0);
  animGroup.add(lowerJaw);

  const clampSpine = markNamedPart(makeMesh('clamp_c_spine', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, L.baseH - 0.008 * S, 0.048 * S, 0.008 * S, 2, 2.4)), matBody));
  clampSpine.position.set(0, 0.008 * S + (L.baseH - 0.008 * S) * 0.5, -L.baseD * 0.5 + 0.026 * S);
  animGroup.add(clampSpine);

  const upperJaw = markNamedPart(makeMesh('clamp_upper_jaw', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, 0.026 * S, L.baseD * 0.92, 0.008 * S, 2, 2.4)), matBody));
  upperJaw.position.set(0, L.clampTopY - 0.013 * S, -0.004 * S);
  animGroup.add(upperJaw);

  const screwGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.011 * S, 0.016 * S],
    [0.011 * S, 0.056 * S], [0.024 * S, 0.058 * S], [0.024 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  const clampScrew = makeMesh('clamp_thumbscrew', screwGeo, matMetal);
  clampScrew.position.set(0, L.footH + 0.002 * S, 0.028 * S);
  animGroup.add(clampScrew);
  screwGeo.dispose();

  const frontPanel = makeMesh('clamp_front_panel', makeRecessedPanel(L.baseW * 0.72, 0.020 * S, 0.014 * S, 0.004 * S, 0.006 * S, 0.002 * S), matMetal);
  frontPanel.position.set(0, L.clampTopY - 0.013 * S, L.baseD * 0.46 + 0.002 * S);
  animGroup.add(frontPanel);

  const baseLedStrip = makeMesh('clamp_status_led', makeRoundedBox(0.054 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
  baseLedStrip.position.set(0, L.clampTopY - 0.013 * S, L.baseD * 0.46 + 0.008 * S);
  animGroup.add(baseLedStrip);

  const matBadgeDecal = makeCanvasDecal('mat_boom_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO BOOM 48V', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.15 });
  mountSurfaceDecal('clamp_top_badge', upperJaw, matBadgeDecal, [0.078 * S, 0.020 * S], {
    face: '+y', offsetUV: [0, -0.044 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear XLR pass-through port & strain clip (back_34 detail)
  const rearPortGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const rearXlrPort = makeMesh('clamp_rear_xlr_port', rearPortGeo, matMetal);
  rearXlrPort.rotation.x = -Math.PI * 0.5;
  rearXlrPort.position.set(0, L.baseH * 0.52, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearXlrPort);
  rearPortGeo.dispose();

  const turretGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0.026 * S, 0.018 * S],
    [0.024 * S, 0.056 * S], [0.028 * S, 0.062 * S], [0.028 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const baseTurret = markNamedPart(makeMesh('base_turret_collar', turretGeo, matMetal));
  baseTurret.position.set(0, L.clampTopY - 0.006 * S, L.turretZ);
  animGroup.add(baseTurret);
  turretGeo.dispose();

  const turretLockKnob = makeMesh('base_lock_knob', makeBeveledExtrude(makeCogPoints(6, 0.016 * S, 0.012 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }), matBrass);
  turretLockKnob.position.set(0.032 * S, L.clampTopY + 0.032 * S, L.turretZ);
  animGroup.add(turretLockKnob);

  // 2. Swivel Base Joint (Zeroed Rest Pose)
  const baseSwivelPivot = markNamedPart(mountPivotAtLocal('base_swivel_pivot', animGroup, [0, L.turretTopY, L.turretZ], {
    role: 'boom_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
  }));
  const baseSwivelOff = makeOffsetGroup(baseSwivelPivot, 'base_swivel_offset', { rot: [0, openAmount * 0.20, 0] });

  const swivelHub = makeMesh('swivel_yoke_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.056 * S, 0.010 * S, 2, 2.4)), matBody);
  swivelHub.position.set(0, 0.020 * S, 0);
  baseSwivelOff.add(swivelHub);

  const boltCapGeo = makeLatheProfile([[0, -0.034 * S], [0.014 * S, -0.034 * S], [0.014 * S, 0.034 * S], [0, 0.034 * S]], 10);
  const lowerBolt = makeMesh('lower_knuckle_bolt', boltCapGeo, matBrass);
  lowerBolt.rotation.z = -Math.PI * 0.5;
  lowerBolt.position.set(0, 0.036 * S, 0);
  baseSwivelOff.add(lowerBolt);

  // 3. Lower Scissor Boom Arm Joint (Zeroed Rest Pose)
  const lowerArmPivot = markNamedPart(mountPivotAtLocal('lower_arm_pivot', baseSwivelOff, [0, 0.036 * S, 0], {
    role: 'boom_lower_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-55, 35] }, defaultOpenRatio: openAmount
  }));
  const lowerArmOff = makeOffsetGroup(lowerArmPivot, 'lower_arm_offset', { rot: [-0.36 + openAmount * 0.30, 0, 0] });

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lowerArmLen + 0.024 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  for (const [rTag, rz] of [['front', L.railOffsetZ], ['rear', -L.railOffsetZ]]) {
    const rail = markNamedPart(makeMesh(`lower_arm_rail_${rTag}`, lowerRailGeo, matBody));
    rail.position.set(0, L.lowerArmLen * 0.5, rz);
    lowerArmOff.add(rail);
  }
  lowerRailGeo.dispose();

  for (const [sTag, sx] of [['l', 0.020 * S], ['r', -0.020 * S]]) {
    makeStrutBetween(
      `lower_tension_spring_${sTag}`,
      [sx, 0.055 * S, -L.railOffsetZ * 0.85],
      [sx, L.lowerArmLen - 0.055 * S, L.railOffsetZ * 0.85],
      0.007 * S, matMetal, { parent: lowerArmOff, embed: 0.008 * S, radialSeg: 10 }
    );
  }

  const lowerClip = makeMesh('lower_cable_clip', makeRoundedBox(0.030 * S, 0.024 * S, 0.056 * S, 0.005 * S, 1, 2.4), matRubber);
  lowerClip.position.set(0, L.lowerArmLen * 0.5, 0);
  lowerArmOff.add(lowerClip);

  const lowerCableGeo = makeTaperedTube([
    [0, -0.01 * S, -L.railOffsetZ - 0.014 * S],
    [0, L.lowerArmLen * 0.35, -L.railOffsetZ - 0.018 * S],
    [0, L.lowerArmLen * 0.70, -L.railOffsetZ - 0.016 * S],
    [0, L.lowerArmLen + 0.015 * S, -L.railOffsetZ - 0.012 * S]
  ], 0.0055 * S, 14, 8);
  lowerArmOff.add(makeMesh('lower_xlr_cable', lowerCableGeo, matRubber));
  lowerCableGeo.dispose();

  // 4. Elbow Friction Clutch Joint (Zeroed Rest Pose)
  const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', lowerArmOff, [0, L.lowerArmLen, 0], {
    role: 'boom_elbow_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-40, 95] }, defaultOpenRatio: openAmount
  }));
  const elbowOff = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [1.56 - openAmount * 0.24, 0, 0] });

  const elbowDrumGeo = makeLatheProfile([
    [0, -0.028 * S], [0.028 * S, -0.028 * S], [0.032 * S, -0.022 * S],
    [0.032 * S, 0.022 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const elbowDrum = markNamedPart(makeMesh('elbow_clutch_drum', elbowDrumGeo, matMetal));
  elbowDrum.rotation.z = -Math.PI * 0.5;
  elbowOff.add(elbowDrum);
  elbowDrumGeo.dispose();

  const elbowKnob = markNamedPart(makeMesh(
    'elbow_tension_knob',
    bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(6, 0.028 * S, 0.021 * S, 0.45), 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 })),
    matBrass
  ));
  elbowKnob.position.set(0.036 * S, 0, 0);
  elbowOff.add(elbowKnob);

  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.upperArmLen + 0.020 * S, 0.015 * S, 0.005 * S, 2, 2.4));
  for (const [rTag, rz] of [['front', L.railOffsetZ * 0.92], ['rear', -L.railOffsetZ * 0.92]]) {
    const rail = markNamedPart(makeMesh(`upper_arm_rail_${rTag}`, upperRailGeo, matBody));
    rail.position.set(0, L.upperArmLen * 0.5, rz);
    elbowOff.add(rail);
  }
  upperRailGeo.dispose();

  for (const [sTag, sx] of [['l', 0.018 * S], ['r', -0.018 * S]]) {
    makeStrutBetween(
      `upper_tension_spring_${sTag}`,
      [sx, 0.050 * S, L.railOffsetZ * 0.78],
      [sx, L.upperArmLen - 0.050 * S, -L.railOffsetZ * 0.78],
      0.0065 * S, matMetal, { parent: elbowOff, embed: 0.008 * S, radialSeg: 10 }
    );
  }

  const upperClip = makeMesh('upper_cable_clip', makeRoundedBox(0.028 * S, 0.022 * S, 0.052 * S, 0.005 * S, 1, 2.4), matRubber);
  upperClip.position.set(0, L.upperArmLen * 0.52, 0);
  elbowOff.add(upperClip);

  const upperCableGeo = makeTaperedTube([
    [0, -0.010 * S, -L.railOffsetZ - 0.012 * S],
    [0, L.upperArmLen * 0.45, -L.railOffsetZ - 0.016 * S],
    [0, L.upperArmLen + 0.010 * S, -L.railOffsetZ - 0.010 * S]
  ], 0.005 * S, 12, 8);
  elbowOff.add(makeMesh('upper_xlr_cable', upperCableGeo, matRubber));
  upperCableGeo.dispose();

  // 5. Microphone Head Swivel, Spider Shock Mount & Condenser Mic (Zeroed Rest Pose)
  const micHeadPivot = markNamedPart(mountPivotAtLocal('mic_head_pivot', elbowOff, [0, L.upperArmLen, 0], {
    role: 'mic_tilt_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'y'],
    limitsDeg: { x: [-85, 85], y: [-120, 120] }
  }));
  const micHeadOff = makeOffsetGroup(micHeadPivot, 'mic_head_offset', { rot: [-1.20 - openAmount * 0.06, 0, 0] });

  const wristKnuckle = markNamedPart(makeMesh('wrist_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, 2.4)), matMetal));
  micHeadOff.add(wristKnuckle);

  const wristKnob = makeMesh('wrist_tension_knob', makeBeveledExtrude(makeCogPoints(6, 0.018 * S, 0.013 * S, 0.45), 0.012 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }), matBrass);
  wristKnob.position.set(-0.026 * S, 0, 0);
  micHeadOff.add(wristKnob);

  const studGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.032 * S], [0, 0.032 * S]], 10);
  const threadStud = makeMesh('wrist_thread_stud', studGeo, matBrass);
  threadStud.position.set(0, -0.046 * S, 0);
  micHeadOff.add(threadStud);
  studGeo.dispose();

  // Spider Shock Mount Basket
  const shockCenterY = -0.105 * S;
  const shockRingGeo = new THREE.TorusGeometry(0.056 * S, 0.0055 * S, 8, 18);
  const shockRingUp = markNamedPart(makeMesh('shock_ring_upper', shockRingGeo, matBody));
  shockRingUp.rotation.x = Math.PI * 0.5;
  shockRingUp.position.set(0, shockCenterY + 0.034 * S, 0);
  const shockRingLow = makeMesh('shock_ring_lower', shockRingGeo, matBody);
  shockRingLow.rotation.x = Math.PI * 0.5;
  shockRingLow.position.set(0, shockCenterY - 0.034 * S, 0);
  micHeadOff.add(shockRingUp, shockRingLow);
  shockRingGeo.dispose();

  makeStrutBetween('shock_yoke_bridge_l', [0, -0.040 * S, 0], [0.056 * S, shockCenterY + 0.034 * S, 0], 0.006 * S, matMetal, { parent: micHeadOff, embed: 0.006 * S });
  makeStrutBetween('shock_yoke_bridge_r', [0, -0.040 * S, 0], [-0.056 * S, shockCenterY + 0.034 * S, 0], 0.006 * S, matMetal, { parent: micHeadOff, embed: 0.006 * S });

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rx = Math.cos(ang) * 0.056 * S;
    const rz = Math.sin(ang) * 0.056 * S;
    const ix = Math.cos(ang) * (L.rMic + 0.002 * S);
    const iz = Math.sin(ang) * (L.rMic + 0.002 * S);
    makeStrutBetween(`shock_post_${i + 1}`, [rx, shockCenterY + 0.034 * S, rz], [rx, shockCenterY - 0.034 * S, rz], 0.004 * S, matMetal, { parent: micHeadOff, embed: 0.004 * S });
    makeStrutBetween(`shock_cord_up_${i + 1}`, [rx, shockCenterY + 0.032 * S, rz], [ix, shockCenterY + 0.012 * S, iz], 0.003 * S, matCord, { parent: micHeadOff, embed: 0.004 * S });
    makeStrutBetween(`shock_cord_low_${i + 1}`, [rx, shockCenterY - 0.032 * S, rz], [ix, shockCenterY - 0.012 * S, iz], 0.003 * S, matCord, { parent: micHeadOff, embed: 0.004 * S });
  }

  // Hero Broadcast Condenser Microphone
  const micBodyGeo = makeLatheProfile([
    [0, -0.068 * S], [0.014 * S, -0.068 * S], [0.018 * S, -0.058 * S],
    [L.rMic * 0.92, -0.044 * S], [L.rMic, -0.022 * S], [L.rMic, 0.030 * S],
    [L.rMic * 0.96, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const micBody = markNamedPart(makeMesh('condenser_mic_body', micBodyGeo, matBody));
  micBody.position.set(0, shockCenterY, 0);
  micHeadOff.add(micBody);
  micBodyGeo.dispose();

  const onAirRing = markNamedPart(makeMesh('mic_onair_ring', new THREE.TorusGeometry(L.rMic * 0.98, 0.0045 * S, 8, 18), matGlow, false));
  onAirRing.rotation.x = Math.PI * 0.5;
  onAirRing.position.set(0, shockCenterY + 0.038 * S, 0);
  micHeadOff.add(onAirRing);

  const grilleGeo = makeLatheProfile([
    [0, 0], [L.rMic * 0.96, 0], [L.rMic * 0.98, 0.022 * S],
    [L.rMic * 0.92, 0.052 * S], [L.rMic * 0.68, 0.072 * S],
    [L.rMic * 0.34, 0.080 * S], [0, 0.082 * S]
  ], 16);
  const micGrille = markNamedPart(makeMesh('condenser_mic_grille', grilleGeo, matGrille));
  micGrille.position.set(0, shockCenterY + 0.040 * S, 0);
  micHeadOff.add(micGrille);
  grilleGeo.dispose();

  for (const [gTag, gx] of [['l', L.rMic * 0.96], ['r', -L.rMic * 0.96]]) {
    const rib = makeMesh(`mic_grille_rib_${gTag}`, makeRoundedBox(0.006 * S, 0.068 * S, 0.010 * S, 0.002 * S, 1, 2.4), matBrass);
    rib.position.set(gx, shockCenterY + 0.074 * S, 0);
    micHeadOff.add(rib);
  }

  const micControlPlate = makeMesh('mic_control_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.4)), matMetal);
  micControlPlate.position.set(0, shockCenterY - 0.004 * S, L.rMic - 0.001 * S);
  micHeadOff.add(micControlPlate);

  const muteBtn = makeMesh('mic_mute_button', makeRoundedBox(0.012 * S, 0.012 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false);
  muteBtn.position.set(0, shockCenterY + 0.004 * S, L.rMic + 0.004 * S);
  micHeadOff.add(muteBtn);

  const xlrLoopGeo = makeTaperedTube([
    [0, shockCenterY - 0.064 * S, 0],
    [0, shockCenterY - 0.095 * S, -0.028 * S],
    [0, shockCenterY - 0.045 * S, -0.068 * S],
    [0, 0.005 * S, -0.022 * S]
  ], 0.005 * S, 14, 8);
  micHeadOff.add(makeMesh('mic_xlr_pigtail', xlrLoopGeo, matRubber));
  xlrLoopGeo.dispose();

  // 6. Optional Gooseneck Pop Filter (Structure Knob)
  if (hasPopFilter) {
    const popClamp = makeMesh('pop_filter_clamp', makeRoundedBox(0.026 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.4), matRubber);
    popClamp.position.set(0.022 * S, -0.010 * S, 0.012 * S);
    micHeadOff.add(popClamp);

    const gooseneckGeo = makeTaperedTube([
      [0.022 * S, -0.012 * S, 0.014 * S],
      [0.072 * S, -0.026 * S, 0.048 * S],
      [0.068 * S, -0.054 * S, 0.118 * S],
      [0.016 * S, -0.056 * S, 0.132 * S],
      [0, -0.052 * S, 0.128 * S]
    ], 0.0055 * S, 18, 8);
    micHeadOff.add(markNamedPart(makeMesh('pop_filter_gooseneck', gooseneckGeo, matRubber)));
    gooseneckGeo.dispose();

    const popRim = markNamedPart(makeMesh('pop_filter_rim', new THREE.TorusGeometry(L.rPop, 0.0075 * S, 10, 22), matBody));
    popRim.position.set(0, shockCenterY + 0.058 * S, 0.126 * S);
    micHeadOff.add(popRim);

    const popMeshGeo = new THREE.CylinderGeometry(L.rPop - 0.004 * S, L.rPop - 0.004 * S, 0.003 * S, 20);
    const popMesh = makeMesh('pop_filter_screen', popMeshGeo, matPopMesh);
    popMesh.rotation.x = Math.PI * 0.5;
    popMesh.position.set(0, shockCenterY + 0.058 * S, 0.126 * S);
    micHeadOff.add(popMesh);
    popMeshGeo.dispose();
  }

  boltCapGeo.dispose();

  addSocket('tabletop_center', animGroup, [0, L.clampTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', micHeadOff, [0, shockCenterY + 0.065 * S, L.rMic + 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, { name: 'col_boom_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addCollider({
    name: 'col_mic_head', type: 'sphere', parentNode: micHeadOff,
    center: [0, shockCenterY + 0.01 * S, 0.02 * S], radius: 0.115 * S, layer: 'prop'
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