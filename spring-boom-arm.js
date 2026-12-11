// Asset: spring_boom_arm | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Articulated studio broadcast spring boom arm with C-clamp, dual-stage helical springs, XLR cable routing, and optional shock mount + pop filter.

export const meta = {
  id: 'spring_boom_arm',
  name: 'Spring Boom Arm',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'articulated_boom', 'studio_mic_mount', 'customizable_colorway'],
  sceneTags: ['boom_arm', 'studio', 'podcast', 'microphone', 'creator', 'streaming', 'articulated', 'spring'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    custom_mic_mount: '5/8-inch threaded boom tip mount for condenser microphones, shock mounts, or studio lights',
    top_stack: 'Top center of desk clamp turret for optional cable guide or compact clip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'broadcast_silver', 'creator_coral']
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
    hasShockMount: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Matte Broadcast',
      values: { colorway: 'studio_matte', accentColor: '', armReach: 0.42, hasShockMount: true, extendAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Arm',
      values: { colorway: 'broadcast_silver', accentColor: '', armReach: 0.34, hasShockMount: false, extendAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Extended Pro Reach',
      values: { colorway: 'studio_matte', accentColor: '', armReach: 0.52, hasShockMount: true, extendAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'On-Air Night Stream',
      values: { colorway: 'studio_matte', accentColor: '#FF3B6B', armReach: 0.45, hasShockMount: true, extendAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Creator Coral Minimal',
      values: { colorway: 'creator_coral', accentColor: '#00E5FF', armReach: 0.48, hasShockMount: false, extendAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'podcast_audio_mixer',
    'led_ring_key_light',
    'acoustic_foam_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'broadcast_silver', 'creator_coral'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.34, 0.52, 0.42);
  const hasShockMount = options.hasShockMount !== undefined ? Boolean(options.hasShockMount) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, hasShockMount, extendAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_matte:     { frame: '#2E333B', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#22262C', accent: '#FF3B6B', glow: '#FF3B6B' },
    broadcast_silver: { frame: '#8E99A8', steel: '#D8E0E8', brass: '#D4A24C', rubber: '#2A2F38', accent: '#2F6FD6', glow: '#00E5FF' },
    creator_coral:    { frame: '#D65A5A', steel: '#C8D2DC', brass: '#E2B45A', rubber: '#2E333B', accent: '#FFF6E5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const glowHex = resolveHex(accentColor, pal.glow);

  const clampH = 0.096 * S;
  const clampW = 0.064 * S;
  const turretH = 0.052 * S;
  const shoulderY = clampH + turretH;
  const lowerLen = armReach * S;
  const upperLen = armReach * 0.96 * S;
  const railGap = 0.036 * S;
  const armHalfW = 0.020 * S;
  const rTube = 0.0085 * S;
  const rSpringWire = 0.0028 * S;
  const rSpringCoil = 0.0092 * S;
  const rKnob = 0.022 * S;
  const rShockOuter = 0.054 * S;
  const rShockInner = 0.027 * S;
  const rPopScreen = 0.056 * S;
  const lowerPitch = -0.22 - extendAmount * 0.20;
  const elbowPitch = 0.36 - extendAmount * 0.14;
  const wristPitch = -(lowerPitch + elbowPitch);

  const L = strictLayout({
    S, clampH, clampW, turretH, shoulderY, lowerLen, upperLen,
    railGap, armHalfW, rTube, rSpringWire, rSpringCoil, rKnob,
    rShockOuter, rShockInner, rPopScreen, lowerPitch, elbowPitch, wristPitch,
    hasShockMount
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_boom_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78, microKind: 'metal'
  });
  const matSteel = makeMat('mat_boom_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_boom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_boom_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_boom_knurl', 'secondary_trim', {
    color: pal.rubber, roughness: 0.72, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_boom_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.56, metalness: 0.04
  });
  const matGlow = makeMat('mat_boom_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boom_frame) matByName.mat_boom_frame.color.set(p.frame);
    if (matByName.mat_boom_steel) matByName.mat_boom_steel.color.set(p.steel);
    if (matByName.mat_boom_brass) matByName.mat_boom_brass.color.set(p.brass);
    if (matByName.mat_boom_rubber) matByName.mat_boom_rubber.color.set(p.rubber);
    if (matByName.mat_boom_knurl) matByName.mat_boom_knurl.color.set(p.rubber);
    if (matByName.mat_boom_accent) matByName.mat_boom_accent.color.set(p.accent);
    if (matByName.mat_boom_glow) {
      matByName.mat_boom_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boom_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_boom_glow, gHex, 1.45);
    }
  });

  function makeHelixPoints(pA, pB, coilRadius, turns, samples) {
    const a = new THREE.Vector3(pA[0], pA[1], pA[2]);
    const b = new THREE.Vector3(pB[0], pB[1], pB[2]);
    const axis = new THREE.Vector3().subVectors(b, a);
    const len = axis.length();
    const dir = axis.clone().normalize();
    const upRef = Math.abs(dir.y) > 0.92 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const uVec = new THREE.Vector3().crossVectors(dir, upRef).normalize();
    const vVec = new THREE.Vector3().crossVectors(dir, uVec).normalize();
    const pts = [];
    for (let i = 0; i <= samples; i++) {
      const t = i / samples;
      const env = t < 0.10 ? (t / 0.10) : (t > 0.90 ? (1 - t) / 0.10 : 1.0);
      const ang = t * turns * Math.PI * 2;
      const r = coilRadius * env;
      const px = a.x + dir.x * (t * len) + (uVec.x * Math.cos(ang) + vVec.x * Math.sin(ang)) * r;
      const py = a.y + dir.y * (t * len) + (uVec.y * Math.cos(ang) + vVec.y * Math.sin(ang)) * r;
      const pz = a.z + dir.z * (t * len) + (uVec.z * Math.cos(ang) + vVec.z * Math.sin(ang)) * r;
      pts.push([px, py, pz]);
    }
    return pts;
  }

  // ---- 1. Desk C-Clamp & Swivel Base ----
  const clampPts = [
    [-0.048 * S, 0.0],
    [0.046 * S, 0.0],
    [0.046 * S, 0.019 * S],
    [-0.022 * S, 0.019 * S],
    [-0.022 * S, 0.075 * S],
    [0.046 * S, 0.075 * S],
    [0.046 * S, L.clampH],
    [-0.048 * S, L.clampH]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, L.clampW, 0.0045 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const clampMesh = markNamedPart(makeMesh('desk_c_clamp', clampGeo, matFrame));
  clampMesh.position.set(0, 0, 0);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const padTop = makeMesh('clamp_pad_top', makeRoundedBox(L.clampW * 0.84, 0.008 * S, 0.056 * S, 0.003 * S, 1, smoothVal), matRubber);
  padTop.position.set(0, 0.073 * S, 0.014 * S);
  const padBot = makeMesh('clamp_pad_bottom', makeRoundedBox(L.clampW * 0.78, 0.008 * S, 0.044 * S, 0.003 * S, 1, smoothVal), matRubber);
  padBot.position.set(0, 0.036 * S, 0.014 * S);
  animGroup.add(padTop, padBot);

  const screwGeo = makeLatheProfile([
    [0, -0.014 * S], [0.007 * S, -0.014 * S], [0.007 * S, 0.036 * S],
    [0.018 * S, 0.036 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const clampScrew = markNamedPart(makeMesh('clamp_screw_shaft', screwGeo, matSteel));
  clampScrew.position.set(0, 0.002 * S, 0.014 * S);
  const tHandle = makeMesh('clamp_t_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.011 * S, 0.011 * S, 0.004 * S, 1, smoothVal)), matSteel);
  tHandle.position.set(0, 0.007 * S, 0.014 * S);
  animGroup.add(clampScrew, tHandle);
  screwGeo.dispose();

  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`clamp_t_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.0075 * S, 8, 6), matRubber);
    cap.position.set(sgn * 0.044 * S, 0.007 * S, 0.014 * S);
    animGroup.add(cap);
  }

  const matBadgeDecal = makeCanvasDecal('mat_boom_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-ARM', w * 0.5, h * 0.40, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('STUDIO MK-II', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('clamp_back_badge', clampMesh, matBadgeDecal, [0.044 * S, 0.024 * S], {
    face: '-z', offsetUV: [0, 0.002 * S], surfaceOffset: 0.003 * S, parent: animGroup
  });

  const collarGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.025 * S, 0.010 * S],
    [0.020 * S, 0.014 * S], [0.020 * S, L.turretH], [0, L.turretH]
  ], 14);
  const turretBase = markNamedPart(makeMesh('clamp_turret_housing', collarGeo, matFrame));
  turretBase.position.set(0, L.clampH - 0.004 * S, 0);
  animGroup.add(turretBase);
  collarGeo.dispose();

  const baseLed = makeMesh('base_status_ring', new THREE.TorusGeometry(0.0215 * S, 0.0026 * S, 8, 18), matGlow, false);
  baseLed.rotation.x = Math.PI * 0.5;
  baseLed.position.set(0, L.clampH + 0.014 * S, 0);
  animGroup.add(baseLed);

  const lockKnobGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.014 * S],
    [0.013 * S, 0.016 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const baseLockKnob = makeMesh('base_swivel_knob', lockKnobGeo, matKnurl);
  baseLockKnob.rotation.z = -Math.PI * 0.5;
  baseLockKnob.position.set(0.016 * S, L.clampH + 0.028 * S, 0);
  animGroup.add(baseLockKnob);
  lockKnobGeo.dispose();

  // ---- 2. Swivel & Lower Scissor Arm ----
  const baseYawPivot = markNamedPart(mountPivotAtLocal('base_yaw_pivot', animGroup, [0, L.shoulderY, 0], {
    role: 'base_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const stemGeo = makeLatheProfile([
    [0, -0.014 * S], [0.014 * S, -0.014 * S], [0.014 * S, 0.012 * S],
    [0.019 * S, 0.016 * S], [0.019 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const swivelStem = makeMesh('swivel_stem', stemGeo, matSteel);
  baseYawPivot.add(swivelStem);
  stemGeo.dispose();

  const lowerArmPivot = markNamedPart(mountPivotAtLocal('lower_arm_pivot', baseYawPivot, [0, 0.026 * S, 0], {
    role: 'shoulder_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-45, 35] }, defaultOpenRatio: extendAmount
  }));
  const lowerOff = makeOffsetGroup(lowerArmPivot, 'lower_arm_offset', { rot: [L.lowerPitch, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armHalfW * 2.2, 0.044 * S, L.railGap + 0.026 * S, 0.008 * S, 2, smoothVal));
  const shoulderClevis = markNamedPart(makeMesh('shoulder_clevis', clevisGeo, matFrame));
  shoulderClevis.position.set(0, 0.004 * S, 0);
  lowerOff.add(shoulderClevis);

  const tensionKnobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.012 * S],
    [L.rKnob, 0.015 * S], [L.rKnob, 0.030 * S], [L.rKnob * 0.72, 0.034 * S], [0, 0.034 * S]
  ], 14);
  const shoulderKnob = markNamedPart(makeMesh('shoulder_tension_knob', tensionKnobGeo, matKnurl));
  shoulderKnob.rotation.z = -Math.PI * 0.5;
  shoulderKnob.position.set(L.armHalfW * 1.05, 0, 0);
  const shoulderBolt = makeMesh('shoulder_bolt_cap', new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.012 * S, 6), matBrass);
  shoulderBolt.rotation.z = Math.PI * 0.5;
  shoulderBolt.position.set(-L.armHalfW * 1.15, 0, 0);
  lowerOff.add(shoulderKnob, shoulderBolt);

  // Twin parallel lower scissor rails
  const lowerRearZ = -L.railGap * 0.5;
  const lowerFrontZ = L.railGap * 0.5;
  makeStrutBetween('lower_rail_rear', [0, 0.006 * S, lowerRearZ], [0, L.lowerLen, lowerRearZ], L.rTube, matFrame, { parent: lowerOff, embed: 0.010 * S, radialSeg: 10 });
  makeStrutBetween('lower_rail_front', [0, 0.006 * S, lowerFrontZ], [0, L.lowerLen, lowerFrontZ], L.rTube, matFrame, { parent: lowerOff, embed: 0.010 * S, radialSeg: 10 });

  // Dual external helical tension springs on lower arm
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, smoothVal));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.armHalfW + 0.006 * S);
    const botAnchor = [sx, 0.022 * S, lowerRearZ - 0.010 * S];
    const topAnchor = [sx, L.lowerLen * 0.76, lowerFrontZ + 0.006 * S];

    const lugB = makeMesh(`lower_spring_lug_bot_${tag}`, lugGeo, matBrass);
    lugB.position.set(sx - sgn * 0.004 * S, botAnchor[1], botAnchor[2] + 0.004 * S);
    const lugT = makeMesh(`lower_spring_lug_top_${tag}`, lugGeo, matBrass);
    lugT.position.set(sx - sgn * 0.004 * S, topAnchor[1], topAnchor[2] - 0.004 * S);
    lowerOff.add(lugB, lugT);

    const hPts = makeHelixPoints(botAnchor, topAnchor, L.rSpringCoil, 9, 44);
    const springGeo = makeTaperedTube(hPts, L.rSpringWire, 44, 6);
    const springMesh = markNamedPart(makeMesh(`lower_tension_spring_${tag}`, springGeo, matSteel));
    lowerOff.add(springMesh);
    springGeo.dispose();
  }

  // Lower cable clip & braided XLR cable
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armHalfW * 1.4, 0.022 * S, L.railGap + 0.026 * S, 0.005 * S, 1, smoothVal));
  const lowerClip = makeMesh('lower_cable_clip', clipGeo, matAccent);
  lowerClip.position.set(0, L.lowerLen * 0.45, 0);
  lowerOff.add(lowerClip);

  const lowerCableGeo = makeTaperedTube([
    [0, -0.015 * S, lowerRearZ - 0.016 * S],
    [0, L.lowerLen * 0.22, lowerRearZ - 0.024 * S],
    [0, L.lowerLen * 0.45, lowerRearZ - 0.014 * S],
    [0, L.lowerLen * 0.78, lowerRearZ - 0.022 * S],
    [0, L.lowerLen + 0.010 * S, lowerRearZ - 0.012 * S]
  ], 0.0042 * S, 18, 6);
  lowerOff.add(makeMesh('lower_xlr_cable', lowerCableGeo, matRubber));
  lowerCableGeo.dispose();

  // ---- 3. Elbow Hub & Upper Scissor Arm ----
  const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', lowerOff, [0, L.lowerLen, 0], {
    role: 'elbow_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-110, 25] }, defaultOpenRatio: extendAmount
  }));
  const elbowOff = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [L.elbowPitch, 0, 0] });

  const elbowHub = markNamedPart(makeMesh('elbow_joint_hub', clevisGeo, matFrame));
  elbowHub.position.set(0, 0, 0);
  elbowOff.add(elbowHub);
  clevisGeo.dispose();

  const elbowKnob = markNamedPart(makeMesh('elbow_tension_knob', tensionKnobGeo, matKnurl));
  elbowKnob.rotation.z = -Math.PI * 0.5;
  elbowKnob.position.set(L.armHalfW * 1.05, 0, 0);
  const elbowLedRing = makeMesh('elbow_onair_ring', new THREE.TorusGeometry(0.016 * S, 0.0028 * S, 8, 16), matGlow, false);
  elbowLedRing.rotation.y = Math.PI * 0.5;
  elbowLedRing.position.set(-L.armHalfW * 1.12, 0, 0);
  const elbowCap = makeMesh('elbow_bolt_cap', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 8), matBrass);
  elbowCap.rotation.z = Math.PI * 0.5;
  elbowCap.position.set(-L.armHalfW * 1.08, 0, 0);
  elbowOff.add(elbowKnob, elbowLedRing, elbowCap);
  tensionKnobGeo.dispose();

  // Twin parallel upper scissor rails along +Z
  const upBotY = -L.railGap * 0.5;
  const upTopY = L.railGap * 0.5;
  makeStrutBetween('upper_rail_top', [0, upTopY, 0.006 * S], [0, upTopY, L.upperLen], L.rTube, matFrame, { parent: elbowOff, embed: 0.010 * S, radialSeg: 10 });
  makeStrutBetween('upper_rail_bottom', [0, upBotY, 0.006 * S], [0, upBotY, L.upperLen], L.rTube, matFrame, { parent: elbowOff, embed: 0.010 * S, radialSeg: 10 });

  // Dual external helical tension springs on upper arm
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.armHalfW + 0.006 * S);
    const rearAnchor = [sx, upTopY + 0.010 * S, 0.024 * S];
    const fwdAnchor = [sx, upBotY - 0.006 * S, L.upperLen * 0.72];

    const lugR = makeMesh(`upper_spring_lug_rear_${tag}`, lugGeo, matBrass);
    lugR.position.set(sx - sgn * 0.004 * S, rearAnchor[1] - 0.004 * S, rearAnchor[2]);
    const lugF = makeMesh(`upper_spring_lug_fwd_${tag}`, lugGeo, matBrass);
    lugF.position.set(sx - sgn * 0.004 * S, fwdAnchor[1] + 0.004 * S, fwdAnchor[2]);
    elbowOff.add(lugR, lugF);

    const hPts = makeHelixPoints(rearAnchor, fwdAnchor, L.rSpringCoil * 0.92, 8, 40);
    const springGeo = makeTaperedTube(hPts, L.rSpringWire, 40, 6);
    const springMesh = markNamedPart(makeMesh(`upper_tension_spring_${tag}`, springGeo, matSteel));
    elbowOff.add(springMesh);
    springGeo.dispose();
  }
  lugGeo.dispose();

  const upperClip = makeMesh('upper_cable_clip', clipGeo, matAccent);
  upperClip.rotation.x = Math.PI * 0.5;
  upperClip.position.set(0, 0, L.upperLen * 0.48);
  elbowOff.add(upperClip);
  clipGeo.dispose();

  const upperCableGeo = makeTaperedTube([
    [0, upBotY - 0.014 * S, 0.0],
    [0, upBotY - 0.022 * S, L.upperLen * 0.25],
    [0, upBotY - 0.014 * S, L.upperLen * 0.48],
    [0, upBotY - 0.022 * S, L.upperLen * 0.78],
    [0, upBotY - 0.010 * S, L.upperLen + 0.008 * S]
  ], 0.0042 * S, 18, 6);
  elbowOff.add(makeMesh('upper_xlr_cable', upperCableGeo, matRubber));
  upperCableGeo.dispose();

  // ---- 4. Wrist Knuckle & 5/8" Threaded Mic Mount ----
  const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOff, [0, 0, L.upperLen], {
    role: 'wrist_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 95] }
  }));
  const wristOff = makeOffsetGroup(wristPivot, 'wrist_offset', { rot: [L.wristPitch, 0, 0] });

  const wristClevis = markNamedPart(makeMesh('wrist_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.007 * S, 2, smoothVal)), matFrame));
  wristClevis.position.set(0, 0, 0);
  wristOff.add(wristClevis);

  const wristKnobGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.012 * S],
    [0.015 * S, 0.015 * S], [0.015 * S, 0.025 * S], [0, 0.025 * S]
  ], 12);
  const wristKnob = makeMesh('wrist_lock_knob', wristKnobGeo, matKnurl);
  wristKnob.rotation.z = -Math.PI * 0.5;
  wristKnob.position.set(0.016 * S, 0, 0);
  wristOff.add(wristKnob);
  wristKnobGeo.dispose();

  const studGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.010 * S],
    [0.009 * S, 0.012 * S], [0.009 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  const micStud = markNamedPart(makeMesh('mic_thread_adapter', studGeo, matBrass));
  micStud.position.set(0, 0.018 * S, 0);
  wristOff.add(micStud);
  studGeo.dispose();

  // ---- 5. Conditional Broadcast Spider Shock Mount & Pop Filter ----
  let micMountY = 0.048 * S;
  if (L.hasShockMount) {
    const shockBaseY = 0.056 * S;
    const shockHub = makeMesh('shock_mount_stem', bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.042 * S, 0.005 * S, 1, smoothVal)), matFrame);
    shockHub.position.set(0, shockBaseY, 0.018 * S);
    wristOff.add(shockHub);

    const shockCenterZ = 0.082 * S;
    const outerRingTop = markNamedPart(makeMesh('shock_outer_ring_top', new THREE.TorusGeometry(L.rShockOuter, 0.0055 * S, 8, 22), matFrame));
    outerRingTop.rotation.x = Math.PI * 0.5;
    outerRingTop.position.set(0, shockBaseY + 0.022 * S, shockCenterZ);
    const outerRingBot = makeMesh('shock_outer_ring_bot', new THREE.TorusGeometry(L.rShockOuter, 0.0055 * S, 8, 22), matFrame);
    outerRingBot.rotation.x = Math.PI * 0.5;
    outerRingBot.position.set(0, shockBaseY - 0.022 * S, shockCenterZ);
    wristOff.add(outerRingTop, outerRingBot);

    const innerCradleGeo = makeLatheProfile([
      [L.rShockInner - 0.004 * S, -0.020 * S], [L.rShockInner, -0.020 * S],
      [L.rShockInner, 0.020 * S], [L.rShockInner - 0.004 * S, 0.020 * S],
      [L.rShockInner - 0.004 * S, -0.020 * S]
    ], 16);
    const innerCradle = markNamedPart(makeMesh('shock_inner_cradle', innerCradleGeo, matSteel));
    innerCradle.position.set(0, shockBaseY, shockCenterZ);
    wristOff.add(innerCradle);
    innerCradleGeo.dispose();

    const cradleLed = makeMesh('shock_live_pip', new THREE.SphereGeometry(0.005 * S, 8, 6), matGlow, false);
    cradleLed.position.set(0, shockBaseY, shockCenterZ - L.rShockOuter - 0.003 * S);
    wristOff.add(cradleLed);

    // 4 outer posts & criss-cross elastic suspension bands
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ox = Math.cos(ang) * L.rShockOuter;
      const oz = shockCenterZ + Math.sin(ang) * L.rShockOuter;
      const ix = Math.cos(ang) * L.rShockInner;
      const iz = shockCenterZ + Math.sin(ang) * L.rShockInner;

      makeStrutBetween(`shock_cage_post_${i + 1}`, [ox, shockBaseY - 0.022 * S, oz], [ox, shockBaseY + 0.022 * S, oz], 0.0038 * S, matFrame, { parent: wristOff, embed: 0.004 * S, radialSeg: 6 });
      makeStrutBetween(`shock_band_up_${i + 1}`, [ox, shockBaseY + 0.020 * S, oz], [ix, shockBaseY - 0.012 * S, iz], 0.0022 * S, matAccent, { parent: wristOff, embed: 0.003 * S, radialSeg: 6 });
      makeStrutBetween(`shock_band_dn_${i + 1}`, [ox, shockBaseY - 0.020 * S, oz], [ix, shockBaseY + 0.012 * S, iz], 0.0022 * S, matAccent, { parent: wristOff, embed: 0.003 * S, radialSeg: 6 });
    }

    // Pop-filter gooseneck & circular acoustic mesh screen
    const gooseGeo = makeTaperedTube([
      [-0.014 * S, shockBaseY, 0.020 * S],
      [-0.068 * S, shockBaseY + 0.018 * S, 0.065 * S],
      [-0.072 * S, shockBaseY + 0.042 * S, 0.132 * S],
      [-0.018 * S, shockBaseY + 0.048 * S, 0.165 * S]
    ], 0.0045 * S, 16, 6);
    wristOff.add(makeMesh('pop_filter_gooseneck', gooseGeo, matRubber));
    gooseGeo.dispose();

    const popRim = markNamedPart(makeMesh('pop_filter_rim', new THREE.TorusGeometry(L.rPopScreen, 0.005 * S, 8, 22), matFrame));
    popRim.position.set(0, shockBaseY + 0.048 * S, 0.168 * S);
    const popDisc = makeMesh('pop_filter_disc', new THREE.CylinderGeometry(L.rPopScreen - 0.003 * S, L.rPopScreen - 0.003 * S, 0.003 * S, 18), matRubber);
    popDisc.rotation.x = Math.PI * 0.5;
    popDisc.position.set(0, shockBaseY + 0.048 * S, 0.168 * S);
    wristOff.add(popRim, popDisc);

    const matPopMeshDecal = makeCanvasDecal('mat_pop_mesh_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3E4652';
      ctx2d.lineWidth = 3;
      const step = 16;
      for (let x = 0; x <= w; x += step) {
        ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#525964';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.15 });
    const popDecalDia = (L.rPopScreen - 0.005 * S) * 1.84;
    mountSurfaceDecal('pop_filter_mesh_front', popDisc, matPopMeshDecal, [popDecalDia, popDecalDia], {
      face: '+z', shape: 'circle', surfaceOffset: 0.002 * S, parent: wristOff
    });

    micMountY = shockBaseY;
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('custom_mic_mount', wristOff, [0, micMountY, L.hasShockMount ? 0.082 * S : 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.clampH, 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([clampMesh, turretBase], {
    name: 'col_boom_clamp', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider([elbowHub, wristClevis], {
    name: 'col_boom_arm', type: 'box', parentNode: elbowPivot, layer: 'prop'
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