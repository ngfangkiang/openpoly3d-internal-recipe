// Asset: studio_boom_arm | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Articulated studio broadcast microphone boom arm with C-clamp desk mount, dual-mode arm frame, and shock mount.
// Rig: hinge_mechanism (swivel_base_pivot -> arm_lower_pivot -> arm_upper_pivot -> mic_head_pivot).

export const meta = {
  id: 'studio_boom_arm',
  name: 'Studio Broadcast Boom Arm',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['articulated_arm', 'studio_equipment', 'desk_clamp', 'customizable_colorway'],
  sceneTags: ['boom_arm', 'microphone', 'podcast', 'studio', 'streaming', 'creator_studio', 'broadcast'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary 5/8-inch studio mount at the boom head for microphones, cameras, or key lights',
    top_stack: 'Top surface of the desk clamp housing for cable clips or compact studio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_obsidian',
      options: ['studio_obsidian', 'broadcast_white', 'vintage_brass']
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
      min: 0.34,
      max: 0.52,
      step: 0.03
    },
    armStyle: {
      type: 'select',
      group: 'structure',
      default: 'scissor_spring',
      options: ['scissor_spring', 'low_profile_tube']
    },
    hasShockMount: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    reachExtension: {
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
      label: 'Obsidian Broadcast Boom',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '',
        armReach: 0.42,
        armStyle: 'scissor_spring',
        hasShockMount: true,
        reachExtension: 0.35,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact White Tube Arm',
      values: {
        colorway: 'broadcast_white',
        accentColor: '',
        armReach: 0.34,
        armStyle: 'low_profile_tube',
        hasShockMount: false,
        reachExtension: 0.10,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Extended Vintage Brass',
      values: {
        colorway: 'vintage_brass',
        accentColor: '',
        armReach: 0.52,
        armStyle: 'scissor_spring',
        hasShockMount: true,
        reachExtension: 0.85,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'On-Air Night Studio',
      values: {
        colorway: 'studio_obsidian',
        accentColor: '#FF3B6B',
        armReach: 0.45,
        armStyle: 'scissor_spring',
        hasShockMount: true,
        reachExtension: 0.55,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Low-Profile Streamer Rig',
      values: {
        colorway: 'broadcast_white',
        accentColor: '#00E5FF',
        armReach: 0.46,
        armStyle: 'low_profile_tube',
        hasShockMount: true,
        reachExtension: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'podcast_audio_mixer',
    'creator_ring_light',
    'acoustic_foam_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_white', 'vintage_brass'], 'studio_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.34, 0.52, 0.42);
  const armStyle = pick(options.armStyle, ['scissor_spring', 'low_profile_tube'], 'scissor_spring');
  const hasShockMount = options.hasShockMount !== undefined ? Boolean(options.hasShockMount) : true;
  const reachExtension = clamp(options.reachExtension, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, armReach, armStyle, hasShockMount, reachExtension, nightMode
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
    studio_obsidian: { body: '#2B3038', hardware: '#B8C4D0', spring: '#8E99A8', rubber: '#1F232A', accent: '#C93B4B', glow: '#FF3B6B' },
    broadcast_white: { body: '#E8EDF2', hardware: '#9AA7B4', spring: '#B8C4D0', rubber: '#323842', accent: '#2F6FD6', glow: '#00E5FF' },
    vintage_brass:   { body: '#46382E', hardware: '#D4A24C', spring: '#C49545', rubber: '#26201C', accent: '#B85D32', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const lowerLen = armReach;
  const upperLen = armReach * 0.94;
  const lowerPitch = -0.34 + reachExtension * 0.50;
  const upperPitch = 1.62 - reachExtension * 0.48;
  const headCounterPitch = -(lowerPitch + upperPitch);

  const L = strictLayout({
    clampW: 0.088,
    clampH: 0.132,
    clampD: 0.118,
    jawGapY: 0.056,
    screwTopY: 0.044,
    turretBaseY: 0.132,
    turretH: 0.048,
    rTurret: 0.028,
    riserH: 0.052,
    lowerLen,
    upperLen,
    lowerPitch,
    upperPitch,
    headCounterPitch,
    rJoint: 0.022,
    rKnob: 0.024,
    rTube: 0.015,
    scissorSepZ: 0.024,
    rShockOuter: 0.056,
    rShockInner: 0.032,
    shockDepth: 0.052,
    rPopFilter: 0.068,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_boom_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_boom_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSpring = makeMat('mat_boom_spring', 'metal_hardware', {
    color: pal.spring, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_boom_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.65
  });
  const matMeshScreen = makeMat('mat_boom_pop_mesh', 'cloth_accent', {
    color: '#2A2F38', roughness: 0.84, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_boom_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boom_body) matByName.mat_boom_body.color.set(p.body);
    if (matByName.mat_boom_hardware) matByName.mat_boom_hardware.color.set(p.hardware);
    if (matByName.mat_boom_spring) matByName.mat_boom_spring.color.set(p.spring);
    if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
    if (matByName.mat_boom_accent) matByName.mat_boom_accent.color.set(p.accent);
    if (matByName.mat_boom_led) {
      matByName.mat_boom_led.color.set(gHex);
      setDayEmissive(matByName.mat_boom_led, gHex, 0.22);
      setNightEmissive(matByName.mat_boom_led, gHex, 1.55);
    }
  });

  // ---- 1. Desk C-Clamp Base & Rear XLR Pass-Through ----
  const clampProfile = [
    [-0.056, 0.018],
    [0.054, 0.018],
    [0.054, 0.044],
    [-0.018, 0.044],
    [-0.018, 0.102],
    [0.058, 0.102],
    [0.058, 0.132],
    [-0.056, 0.132]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampProfile, L.clampW, 0.008, {
    axis: 'x', cornerRadius: 0.009, bevelSegments: 2
  }));
  const clampMesh = markNamedPart(makeMesh('clamp_c_frame', clampGeo, matBody));
  clampMesh.position.set(0, 0, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const topPad = makeMesh('clamp_pad_top', makeRoundedBox(0.072, 0.012, 0.064, 0.004, 2, 2.4), matRubber);
  topPad.position.set(0, 0.100, 0.020);
  animGroup.add(topPad);

  const screwShaftGeo = makeLatheProfile([
    [0, 0.002], [0.012, 0.002], [0.012, 0.014], [0.008, 0.016],
    [0.008, 0.070], [0.020, 0.072], [0.022, 0.080], [0, 0.080]
  ], 12);
  const screwShaft = markNamedPart(makeMesh('clamp_lead_screw', screwShaftGeo, matHardware));
  screwShaft.position.set(0, 0, 0.022);
  animGroup.add(screwShaft);
  screwShaftGeo.dispose();

  const screwPad = makeMesh('clamp_screw_pad', makeLatheProfile([
    [0, 0], [0.023, 0], [0.023, 0.009], [0, 0.009]
  ], 12), matRubber);
  screwPad.position.set(0, 0.078, 0.022);
  animGroup.add(screwPad);

  const tBarGeo = makeLatheProfile([
    [0, -0.044], [0.007, -0.044], [0.007, -0.036], [0.0055, -0.036],
    [0.0055, 0.036], [0.007, 0.036], [0.007, 0.044], [0, 0.044]
  ], 10);
  const tBar = makeMesh('clamp_t_handle', tBarGeo, matHardware);
  tBar.rotation.z = Math.PI / 2;
  tBar.position.set(0, 0.008, 0.022);
  animGroup.add(tBar);
  tBarGeo.dispose();

  const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTurret + 0.005, 0], [L.rTurret + 0.005, 0.012],
    [L.rTurret, 0.016], [L.rTurret, L.turretH], [0, L.turretH]
  ], 14));
  const turretSocket = markNamedPart(makeMesh('clamp_turret_socket', turretGeo, matBody));
  turretSocket.position.set(0, L.turretBaseY - 0.004, -0.012);
  animGroup.add(turretSocket);
  turretGeo.dispose();

  const clampLockKnob = makeMesh('clamp_swivel_thumbscrew', makeLatheProfile([
    [0, 0], [0.007, 0], [0.007, 0.018], [0.015, 0.020], [0.015, 0.032], [0, 0.032]
  ], 12), matHardware);
  clampLockKnob.rotation.z = -Math.PI / 2;
  clampLockKnob.position.set(L.rTurret - 0.004, L.turretBaseY + 0.022, -0.012);
  animGroup.add(clampLockKnob);

  const rearXlrPort = markNamedPart(makeMesh('clamp_rear_xlr_port', makeRoundedBox(0.036, 0.038, 0.024, 0.006, 2, 2.4), matRubber));
  rearXlrPort.position.set(0, 0.078, -0.058);
  const rearXlrRing = makeMesh('clamp_rear_xlr_ring', makeLatheProfile([
    [0, 0], [0.012, 0], [0.012, 0.010], [0, 0.010]
  ], 12), matHardware);
  rearXlrRing.rotation.x = -Math.PI / 2;
  rearXlrRing.position.set(0, 0.078, -0.068);
  animGroup.add(rearXlrPort, rearXlrRing);

  const baseLedDot = makeMesh('clamp_status_led', makeLatheProfile([
    [0, 0], [0.0055, 0], [0.0055, 0.006], [0, 0.006]
  ], 10), matLed, false);
  baseLedDot.rotation.x = Math.PI / 2;
  baseLedDot.position.set(0.024, 0.118, 0.056);
  animGroup.add(baseLedDot);

  const matBrandBadge = makeCanvasDecal('mat_boom_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO BOOM', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('clamp_side_badge', clampMesh, matBrandBadge, [0.064, 0.018], {
    face: '+x',
    offsetUV: [-0.008, 0.052],
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // ---- 2. Swivel Base Pivot (Y-axis 360°) ----
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_base_pivot', animGroup, [0, L.turretBaseY + L.turretH - 0.006, -0.012], {
    role: 'boom_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const riserPost = makeMesh('swivel_riser_post', makeLatheProfile([
    [0, -0.010], [0.016, -0.010], [0.016, 0.012], [0.022, 0.016], [0.022, L.riserH], [0, L.riserH]
  ], 14), matHardware);
  swivelPivot.add(riserPost);

  const lowerYokeBase = makeMesh('swivel_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.028, 0.044, 0.007, 2, 2.4)), matBody);
  lowerYokeBase.position.set(0, L.riserH + 0.008, 0);
  swivelPivot.add(lowerYokeBase);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`swivel_yoke_cheek_${tag}`, makeRoundedBox(0.012, 0.036, 0.038, 0.004, 2, 2.4), matBody);
    cheek.position.set(sx * 0.022, L.riserH + 0.028, 0);
    swivelPivot.add(cheek);
  }

  // ---- 3. Lower Arm Hinge Pivot (X-axis Pitch) ----
  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', swivelPivot, [0, L.riserH + 0.034, 0], {
    role: 'lower_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 35] },
    defaultOpenRatio: reachExtension
  }));
  const lowerOff = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', { rot: [L.lowerPitch, 0, 0] });

  const lowerHub = markNamedPart(makeMesh('lower_joint_hub', makeLatheProfile([
    [0, -0.028], [L.rJoint, -0.028], [L.rJoint, 0.028], [0, 0.028]
  ], 14), matHardware));
  lowerHub.rotation.z = Math.PI / 2;
  lowerOff.add(lowerHub);

  const lowerKnob = makeMesh('lower_tension_knob', makeLatheProfile([
    [0, 0], [0.010, 0], [0.010, 0.012], [L.rKnob, 0.015], [L.rKnob, 0.028], [0.016, 0.031], [0, 0.031]
  ], 14), matAccent);
  lowerKnob.rotation.z = -Math.PI / 2;
  lowerKnob.position.set(0.024, 0, 0);
  lowerOff.add(lowerKnob);

  if (armStyle === 'scissor_spring') {
    for (const [ri, rz] of [['front', L.scissorSepZ], ['rear', -L.scissorSepZ]]) {
      const rail = markNamedPart(makeMesh(`lower_scissor_rail_${ri}`, bakeConvexEdgeHighlight(makeRoundedBox(0.020, L.lowerLen, 0.014, 0.004, 2, 2.4)), matBody));
      rail.position.set(0, L.lowerLen * 0.5, rz);
      lowerOff.add(rail);
    }
    for (const frac of [0.22, 0.52, 0.80]) {
      const tie = makeMesh(`lower_cross_brace_${Math.round(frac * 100)}`, makeRoundedBox(0.028, 0.014, L.scissorSepZ * 2 + 0.014, 0.004, 1, 2.4), matHardware);
      tie.position.set(0, L.lowerLen * frac, 0);
      lowerOff.add(tie);
    }
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const coilPts = [];
      const turns = 12;
      const yStart = L.lowerLen * 0.14;
      const ySpan = L.lowerLen * 0.52;
      for (let i = 0; i <= turns * 6; i++) {
        const t = i / (turns * 6);
        const ang = t * turns * Math.PI * 2;
        coilPts.push([
          sx * 0.024 + Math.cos(ang) * 0.007,
          yStart + t * ySpan,
          Math.sin(ang) * 0.007
        ]);
      }
      const springGeo = makeTaperedTube(coilPts, 0.0022, 54, 6);
      const springMesh = markNamedPart(makeMesh(`lower_tension_spring_${tag}`, springGeo, matSpring));
      lowerOff.add(springMesh);
      springGeo.dispose();

      const anchorBot = makeMesh(`lower_spring_anchor_bot_${tag}`, makeRoundedBox(0.012, 0.012, 0.014, 0.003, 1, 2.4), matHardware);
      anchorBot.position.set(sx * 0.020, yStart - 0.006, 0);
      const anchorTop = makeMesh(`lower_spring_anchor_top_${tag}`, makeRoundedBox(0.012, 0.012, 0.014, 0.003, 1, 2.4), matHardware);
      anchorTop.position.set(sx * 0.020, yStart + ySpan + 0.006, 0);
      lowerOff.add(anchorBot, anchorTop);
    }
  } else {
    const lowerTube = markNamedPart(makeMesh('lower_enclosed_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.lowerLen, 0.044, 0.012, 2, L.smoothness)), matBody));
    lowerTube.position.set(0, L.lowerLen * 0.5, 0);
    lowerOff.add(lowerTube);

    const cableCover = makeMesh('lower_cable_channel_cover', makeRoundedBox(0.018, L.lowerLen * 0.82, 0.010, 0.003, 1, 2.4), matRubber);
    cableCover.position.set(0, L.lowerLen * 0.5, -0.022);
    lowerOff.add(cableCover);

    const accentStripe = makeMesh('lower_trim_stripe', makeRoundedBox(0.039, L.lowerLen * 0.14, 0.047, 0.005, 1, 2.4), matAccent);
    accentStripe.position.set(0, L.lowerLen * 0.18, 0);
    lowerOff.add(accentStripe);
  }

  const lowerCableGeo = makeTaperedTube([
    [0, -0.010, -0.028],
    [0, L.lowerLen * 0.12, -0.038],
    [0, L.lowerLen * 0.50, -0.036],
    [0, L.lowerLen * 0.88, -0.038],
    [0, L.lowerLen + 0.012, -0.024]
  ], 0.0042, 16, 7);
  const lowerCable = makeMesh('lower_xlr_cable', lowerCableGeo, matRubber);
  lowerOff.add(lowerCable);
  lowerCableGeo.dispose();

  // ---- 4. Upper Arm Elbow Pivot (X-axis Pitch) ----
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', lowerOff, [0, L.lowerLen, 0], {
    role: 'elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 125] },
    defaultOpenRatio: reachExtension
  }));
  const upperOff = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [L.upperPitch, 0, 0] });

  const elbowHousing = markNamedPart(makeMesh('elbow_joint_housing', bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.030], [L.rJoint + 0.004, -0.030], [L.rJoint + 0.004, 0.030], [0, 0.030]
  ], 16)), matBody));
  elbowHousing.rotation.z = Math.PI / 2;
  upperOff.add(elbowHousing);

  const elbowClutch = markNamedPart(makeMesh('elbow_clutch_wheel', makeLatheProfile([
    [0, 0], [0.012, 0], [0.012, 0.012], [L.rKnob + 0.004, 0.016], [L.rKnob + 0.004, 0.030], [0.016, 0.033], [0, 0.033]
  ], 14), matAccent));
  elbowClutch.rotation.z = -Math.PI / 2;
  elbowClutch.position.set(0.026, 0, 0);
  upperOff.add(elbowClutch);

  const elbowCapR = makeMesh('elbow_endcap_r', makeLatheProfile([
    [0, 0], [0.018, 0], [0.015, 0.010], [0, 0.010]
  ], 12), matHardware);
  elbowCapR.rotation.z = Math.PI / 2;
  elbowCapR.position.set(-0.028, 0, 0);
  upperOff.add(elbowCapR);

  if (armStyle === 'scissor_spring') {
    for (const [ri, rz] of [['top', -L.scissorSepZ * 0.85], ['bot', L.scissorSepZ * 0.85]]) {
      const uRail = markNamedPart(makeMesh(`upper_scissor_rail_${ri}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.upperLen, 0.013, 0.004, 2, 2.4)), matBody));
      uRail.position.set(0, L.upperLen * 0.5, rz);
      upperOff.add(uRail);
    }
    for (const frac of [0.28, 0.65]) {
      const uTie = makeMesh(`upper_cross_brace_${Math.round(frac * 100)}`, makeRoundedBox(0.025, 0.013, L.scissorSepZ * 1.7 + 0.014, 0.004, 1, 2.4), matHardware);
      uTie.position.set(0, L.upperLen * frac, 0);
      upperOff.add(uTie);
    }
    const upperSpringPts = [];
    const uTurns = 10;
    const uy0 = L.upperLen * 0.14;
    const uySpan = L.upperLen * 0.44;
    for (let i = 0; i <= uTurns * 6; i++) {
      const t = i / (uTurns * 6);
      const ang = t * uTurns * Math.PI * 2;
      upperSpringPts.push([Math.cos(ang) * 0.006, uy0 + t * uySpan, Math.sin(ang) * 0.006]);
    }
    const uSpringGeo = makeTaperedTube(upperSpringPts, 0.0020, 46, 6);
    const uSpring = markNamedPart(makeMesh('upper_internal_spring', uSpringGeo, matSpring));
    upperOff.add(uSpring);
    uSpringGeo.dispose();
  } else {
    const upperTube = markNamedPart(makeMesh('upper_enclosed_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.upperLen, 0.038, 0.010, 2, L.smoothness)), matBody));
    upperTube.position.set(0, L.upperLen * 0.5, 0);
    upperOff.add(upperTube);

    const upperCover = makeMesh('upper_cable_channel_cover', makeRoundedBox(0.016, L.upperLen * 0.80, 0.009, 0.003, 1, 2.4), matRubber);
    upperCover.position.set(0, L.upperLen * 0.5, 0.019);
    upperOff.add(upperCover);
  }

  const upperCableGeo = makeTaperedTube([
    [0, -0.012, 0.024],
    [0, L.upperLen * 0.16, 0.032],
    [0, L.upperLen * 0.55, 0.030],
    [0, L.upperLen * 0.90, 0.028],
    [0, L.upperLen + 0.010, 0.016]
  ], 0.0038, 16, 7);
  const upperCable = makeMesh('upper_xlr_cable', upperCableGeo, matRubber);
  upperOff.add(upperCable);
  upperCableGeo.dispose();

  // ---- 5. Mic Head Tilt Pivot (Counter-Leveled Horizon Mount) ----
  const micHeadPivot = markNamedPart(mountPivotAtLocal('mic_head_pivot', upperOff, [0, L.upperLen, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const headOff = makeOffsetGroup(micHeadPivot, 'mic_head_offset', { rot: [L.headCounterPitch, 0, 0] });

  const wristClevis = markNamedPart(makeMesh('head_wrist_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.036, 0.040, 0.008, 2, 2.4)), matBody));
  wristClevis.position.set(0, 0, 0);
  headOff.add(wristClevis);

  const wristThumb = makeMesh('head_tilt_thumbscrew', makeLatheProfile([
    [0, 0], [0.007, 0], [0.007, 0.014], [0.016, 0.017], [0.016, 0.028], [0, 0.028]
  ], 12), matHardware);
  wristThumb.rotation.z = -Math.PI / 2;
  wristThumb.position.set(0.016, 0, 0);
  headOff.add(wristThumb);

  const neckSpindle = makeMesh('head_mount_spindle', makeLatheProfile([
    [0, -0.006], [0.012, -0.006], [0.012, -0.026], [0.018, -0.030], [0.018, -0.044], [0, -0.044]
  ], 14), matHardware);
  neckSpindle.position.set(0, -0.010, 0);
  headOff.add(neckSpindle);

  const onAirLedRing = markNamedPart(makeMesh('head_on_air_led_ring', new THREE.TorusGeometry(0.019, 0.0042, 8, 18), matLed, false));
  onAirLedRing.rotation.x = Math.PI / 2;
  onAirLedRing.position.set(0, -0.044, 0);
  headOff.add(onAirLedRing);

  let micSocketPos = [0, -0.072, 0];

  if (hasShockMount) {
    const shockCenterY = -0.105;
    micSocketPos = [0, shockCenterY, 0];

    const yokeArmL = makeStrutBetween('shock_yoke_l', [0.012, -0.048, 0], [L.rShockOuter, shockCenterY + 0.022, 0], 0.0055, matBody, { parent: headOff, embed: 0.008 });
    const yokeArmR = makeStrutBetween('shock_yoke_r', [-0.012, -0.048, 0], [-L.rShockOuter, shockCenterY + 0.022, 0], 0.0055, matBody, { parent: headOff, embed: 0.008 });
    void yokeArmL;
    void yokeArmR;

    const outerRingTop = markNamedPart(makeMesh('shock_cage_ring_top', new THREE.TorusGeometry(L.rShockOuter, 0.0052, 8, 22), matBody));
    outerRingTop.rotation.x = Math.PI / 2;
    outerRingTop.position.set(0, shockCenterY + 0.024, 0);

    const outerRingBot = makeMesh('shock_cage_ring_bot', new THREE.TorusGeometry(L.rShockOuter * 0.96, 0.0050, 8, 22), matBody);
    outerRingBot.rotation.x = Math.PI / 2;
    outerRingBot.position.set(0, shockCenterY - 0.024, 0);
    headOff.add(outerRingTop, outerRingBot);

    const innerCollar = markNamedPart(makeMesh('shock_inner_mic_collar', new THREE.TorusGeometry(L.rShockInner, 0.0085, 10, 20), matRubber));
    innerCollar.rotation.x = Math.PI / 2;
    innerCollar.position.set(0, shockCenterY, 0);
    headOff.add(innerCollar);

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      makeStrutBetween(
        `shock_cage_post_${i + 1}`,
        [cx * L.rShockOuter, shockCenterY + 0.024, cz * L.rShockOuter],
        [cx * L.rShockOuter * 0.96, shockCenterY - 0.024, cz * L.rShockOuter * 0.96],
        0.0042, matHardware, { parent: headOff, embed: 0.004 }
      );
      makeStrutBetween(
        `shock_band_up_${i + 1}`,
        [cx * (L.rShockOuter - 0.003), shockCenterY + 0.022, cz * (L.rShockOuter - 0.003)],
        [cx * (L.rShockInner + 0.004), shockCenterY - 0.006, cz * (L.rShockInner + 0.004)],
        0.0022, matAccent, { parent: headOff, embed: 0.003 }
      );
      makeStrutBetween(
        `shock_band_dn_${i + 1}`,
        [cx * (L.rShockOuter * 0.96 - 0.003), shockCenterY - 0.022, cz * (L.rShockOuter * 0.96 - 0.003)],
        [cx * (L.rShockInner + 0.004), shockCenterY + 0.006, cz * (L.rShockInner + 0.004)],
        0.0022, matAccent, { parent: headOff, embed: 0.003 }
      );
    }

    const goosePts = [
      [0, -0.044, 0.012],
      [0.055, -0.052, 0.056],
      [0.068, -0.088, 0.112],
      [0.018, shockCenterY, 0.116]
    ];
    const gooseGeo = makeTaperedTube(goosePts, [0.0048, 0.0042, 0.0040, 0.0042], 18, 8);
    const gooseNeck = markNamedPart(makeMesh('pop_filter_gooseneck', gooseGeo, matRubber));
    headOff.add(gooseNeck);
    gooseGeo.dispose();

    const popRim = markNamedPart(makeMesh('pop_filter_rim', new THREE.TorusGeometry(L.rPopFilter, 0.0055, 8, 22), matBody));
    popRim.position.set(0, shockCenterY, 0.116);
    headOff.add(popRim);

    const popDiscGeo = makeLatheProfile([
      [0, -0.002], [L.rPopFilter - 0.003, -0.002], [L.rPopFilter - 0.003, 0.002], [0, 0.002]
    ], 20);
    const popDisc = makeMesh('pop_filter_screen', popDiscGeo, matMeshScreen);
    popDisc.rotation.x = Math.PI / 2;
    popDisc.position.set(0, shockCenterY, 0.116);
    headOff.add(popDisc);
    popDiscGeo.dispose();

    const matPopWeave = makeCanvasDecal('mat_pop_filter_weave', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242931';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3C4450';
      ctx2d.lineWidth = 2;
      for (let y = 8; y < h; y += 10) {
        ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
      }
      for (let x = 8; x < w; x += 10) {
        ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
      }
    }, { width: 128, height: 128, roughness: 0.85, metalness: 0.05, clipCircle: true });
    mountSurfaceDecal('pop_filter_weave_decal', popDisc, matPopWeave, [L.rPopFilter * 1.72, L.rPopFilter * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035,
      parent: headOff
    });
  } else {
    const threadAdapter = markNamedPart(makeMesh('head_thread_adapter', makeLatheProfile([
      [0, 0], [0.015, 0], [0.015, -0.012], [0.010, -0.014], [0.010, -0.032], [0, -0.032]
    ], 14), matHardware));
    threadAdapter.position.set(0, -0.050, 0);
    headOff.add(threadAdapter);
    micSocketPos = [0, -0.082, 0];
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('slot_1', headOff, micSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.turretBaseY, 0.020], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([clampMesh, turretSocket, screwShaft], {
    name: 'col_boom_clamp',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lowerOff, {
    name: 'col_boom_lower_arm',
    type: 'box',
    parentNode: lowerOff,
    layer: 'prop'
  });
  addAutoCollider(upperOff, {
    name: 'col_boom_upper_arm',
    type: 'box',
    parentNode: upperOff,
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