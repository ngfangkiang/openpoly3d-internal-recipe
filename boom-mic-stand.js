// Asset: boom_mic_stand | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy tripod boom mic stand with articulating boom clutch, counterweight, shock-mounted condenser mic, and pop filter.
// Rig: hinge_mechanism (boom_arm_pivot + mic_head_pivot) | alignMode: bottom-only

export const meta = {
  id: 'boom_mic_stand',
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
  sceneTags: ['music', 'stage', 'studio', 'microphone', 'boom_stand', 'audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Standard 5/8-inch boom tip thread for microphones, shock mounts, or studio accessories',
    slot_1: 'Mid-column clamp mount for lyric tablets, phone holders, or guitar pick trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stage_matte',
      options: ['stage_matte', 'studio_chrome', 'broadcast_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.75,
      step: 0.05
    },
    boomLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    hasPopFilterAndMic: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -0.50,
      max: 0.80,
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
      label: 'Stage Matte Vocal Rig',
      values: { colorway: 'stage_matte', accentColor: '', standHeight: 1.35, boomLength: 0.78, hasPopFilterAndMic: true, boomTilt: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Low Amp Bare Stand',
      values: { colorway: 'studio_chrome', accentColor: '', standHeight: 0.95, boomLength: 0.55, hasPopFilterAndMic: false, boomTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Broadcast Boom',
      values: { colorway: 'broadcast_brass', accentColor: '', standHeight: 1.75, boomLength: 1.05, hasPopFilterAndMic: true, boomTilt: 0.45, nightMode: false }
    },
    night_or_state: {
      label: 'Live Stage +48V Active',
      values: { colorway: 'stage_matte', accentColor: '#00E5FF', standHeight: 1.40, boomLength: 0.80, hasPopFilterAndMic: true, boomTilt: 0.20, nightMode: true }
    },
    alt_silhouette: {
      label: 'Overhead Chrome Stand',
      values: { colorway: 'studio_chrome', accentColor: '#FF9E2C', standHeight: 1.25, boomLength: 0.90, hasPopFilterAndMic: false, boomTilt: -0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_wedge_monitor',
    'studio_condenser_mic_kit',
    'acoustic_guitar_amp',
    'studio_mixing_console'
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
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stage_matte', 'studio_chrome', 'broadcast_brass'], 'stage_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.95, 1.75, 1.35);
  const boomLength = clamp(options.boomLength, 0.55, 1.05, 0.78);
  const hasPopFilterAndMic = options.hasPopFilterAndMic !== undefined ? Boolean(options.hasPopFilterAndMic) : true;
  const boomTilt = clamp(options.boomTilt, -0.50, 0.80, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, boomLength, hasPopFilterAndMic, boomTilt, nightMode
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
    stage_matte: {
      stand: '#2E333B',
      chrome: '#B8C4D0',
      trim: '#D4A24C',
      rubber: '#20242A',
      grille: '#8D99A6',
      popMesh: '#1E2228',
      glow: '#00E5FF'
    },
    studio_chrome: {
      stand: '#9AA7B5',
      chrome: '#DCE4EC',
      trim: '#3A414A',
      rubber: '#262B33',
      grille: '#C6D0DA',
      popMesh: '#2A2F38',
      glow: '#3FB950'
    },
    broadcast_brass: {
      stand: '#3B3532',
      chrome: '#D4A24C',
      trim: '#E6B84C',
      rubber: '#241E1B',
      grille: '#C8A96B',
      popMesh: '#2B2420',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stage_matte;
  const glowHex = resolveHex(accentColor, pal.glow);

  const legSpread = 0.34;
  const footH = 0.032;
  const rFoot = 0.028;
  const hubY = 0.16;
  const rHub = 0.044;
  const rColLower = 0.020;
  const rColUpper = 0.014;
  const clutchY = standHeight * 0.56;
  const rBoom = 0.012;
  const boomRear = boomLength * 0.28;
  const boomFront = boomLength * 0.72;
  const rMic = 0.034;
  const micBodyH = 0.145;
  const rPop = 0.078;

  const L = strictLayout({
    standHeight,
    boomLength,
    legSpread,
    footH,
    rFoot,
    hubY,
    rHub,
    rColLower,
    rColUpper,
    clutchY,
    rBoom,
    boomRear,
    boomFront,
    rMic,
    micBodyH,
    rPop
  });

  const matStand = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.stand,
    roughness: 0.44,
    metalness: 0.46,
    hdrMetalness: 0.78,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGrille = makeMat('mat_mic_grille', 'metal_hardware', {
    color: pal.grille,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.86,
    microKind: 'knurled_grip'
  });
  const matPopMesh = makeMat('mat_pop_mesh', 'cloth_accent', {
    color: pal.popMesh,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matGlow = makeMat('mat_mic_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stage_matte;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.stand);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_mic_grille) matByName.mat_mic_grille.color.set(p.grille);
    if (matByName.mat_pop_mesh) matByName.mat_pop_mesh.color.set(p.popMesh);
    if (matByName.mat_mic_glow) {
      matByName.mat_mic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mic_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_mic_glow, gHex, 1.55);
    }
  });

  // 1. Tripod Base Hub & 3 Splayed Counterbalanced Legs (Front leg aligned with +Z boom load)
  const hubGeo = makeLatheProfile([
    [0, 0.06],
    [L.rHub * 0.62, 0.06],
    [L.rHub * 0.72, 0.085],
    [L.rHub * 1.04, 0.11],
    [L.rHub * 1.04, L.hubY + 0.02],
    [L.rHub * 0.78, L.hubY + 0.055],
    [L.rColLower * 1.25, L.hubY + 0.075],
    [0, L.hubY + 0.075]
  ], 14);
  const tripodHub = markNamedPart(makeMesh('tripod_hub', hubGeo, matStand));
  animGroup.add(tripodHub);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubY + 0.048],
    [L.rHub * 0.86, L.hubY + 0.048],
    [L.rHub * 0.86, L.hubY + 0.072],
    [0, L.hubY + 0.072]
  ], 14);
  const hubCollar = makeMesh('tripod_hub_collar', hubCollarGeo, matTrim);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const baseLedRing = makeMesh('base_status_led', new THREE.TorusGeometry(L.rHub * 0.84, 0.0045, 8, 20), matGlow, false);
  baseLedRing.rotation.x = Math.PI * 0.5;
  baseLedRing.position.set(0, L.hubY + 0.044, 0);
  animGroup.add(baseLedRing);

  const hubLockStem = makeMesh('tripod_lock_stem', makeRoundedBox(0.018, 0.018, 0.042, 0.005, 1, 2.5), matChrome);
  hubLockStem.position.set(0, L.hubY - 0.015, -L.rHub - 0.015);
  const hubLockHandle = makeMesh('tripod_lock_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.022, 0.020, 0.007, 2, 2.4)), matRubber);
  hubLockHandle.position.set(0, L.hubY - 0.015, -L.rHub - 0.036);
  animGroup.add(hubLockStem, hubLockHandle);

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.72, L.footH],
    [0, L.footH]
  ], 12);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.042, 0.038, 0.008, 2, 2.4));

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3;
    const sinA = Math.sin(ang);
    const cosA = Math.cos(ang);
    const fx = sinA * L.legSpread;
    const fz = cosA * L.legSpread;
    const hx = sinA * (L.rHub * 0.85);
    const hz = cosA * (L.rHub * 0.85);

    const foot = markNamedPart(makeMesh(`tripod_foot_${i + 1}`, footGeo, matRubber));
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const knuckle = makeMesh(`tripod_knuckle_${i + 1}`, knuckleGeo, matTrim);
    knuckle.position.set(hx, L.hubY - 0.005, hz);
    knuckle.rotation.y = ang;
    animGroup.add(knuckle);

    makeStrutBetween(`tripod_leg_${i + 1}`, [fx, L.footH * 0.72, fz], [hx, L.hubY - 0.005, hz], [0.012, 0.014], matStand, {
      parent: animGroup, embed: 0.014, radialSeg: 10
    });

    const midX = fx * 0.56;
    const midZ = fz * 0.56;
    const midY = L.footH * 0.72 + (L.hubY - 0.005 - L.footH * 0.72) * 0.44;
    makeStrutBetween(`tripod_stay_${i + 1}`, [midX, midY, midZ], [sinA * (L.rHub * 0.55), 0.075, cosA * (L.rHub * 0.55)], 0.008, matChrome, {
      parent: animGroup, embed: 0.012, radialSeg: 8
    });
  }
  footGeo.dispose();
  knuckleGeo.dispose();

  // 2. Telescoping Vertical Mast, Knurled Height Clutch & Cable Clips
  const lowerColGeo = makeLatheProfile([
    [0, L.hubY + 0.04],
    [L.rColLower, L.hubY + 0.04],
    [L.rColLower, L.clutchY + 0.02],
    [0, L.clutchY + 0.02]
  ], 14);
  const lowerCol = markNamedPart(makeMesh('mast_lower_column', lowerColGeo, matStand));
  animGroup.add(lowerCol);
  lowerColGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.095, 0.014, 0.004, 1, 2.5));
  const badgePlate = makeMesh('stand_spec_badge_plate', badgePlateGeo, matTrim);
  badgePlate.position.set(0, L.hubY + 0.19, L.rColLower + 0.003);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_stand_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MK-48', w * 0.5, h * 0.42, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRO BOOM', w * 0.5, h * 0.68, w - 24);
  }, { width: 128, height: 192, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('stand_spec_decal', badgePlate, matBadgeDecal, [0.044, 0.082], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.048],
    [L.rColLower * 1.48, L.clutchY - 0.048],
    [L.rColLower * 1.72, L.clutchY - 0.032],
    [L.rColLower * 1.72, L.clutchY + 0.032],
    [L.rColLower * 1.48, L.clutchY + 0.048],
    [0, L.clutchY + 0.048]
  ], 14);
  const clutchMesh = markNamedPart(makeMesh('mast_height_clutch', clutchGeo, matRubber));
  animGroup.add(clutchMesh);
  clutchGeo.dispose();

  const clutchRingGeo = new THREE.TorusGeometry(L.rColLower * 1.56, 0.0055, 8, 18);
  for (const [idx, dy] of [[-1, -0.038], [1, 0.038]]) {
    const ring = makeMesh(`mast_clutch_ring_${idx < 0 ? 'bot' : 'top'}`, clutchRingGeo, matTrim);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.clutchY + dy, 0);
    animGroup.add(ring);
  }
  clutchRingGeo.dispose();

  const clutchKnob = makeMesh('mast_clutch_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.034, 0.022, 0.007, 2, 2.4)), matTrim);
  clutchKnob.position.set(L.rColLower * 1.78 + 0.008, L.clutchY, 0);
  animGroup.add(clutchKnob);

  const upperColGeo = makeLatheProfile([
    [0, L.clutchY + 0.02],
    [L.rColUpper, L.clutchY + 0.02],
    [L.rColUpper, L.standHeight - 0.01],
    [0, L.standHeight - 0.01]
  ], 12);
  const upperCol = markNamedPart(makeMesh('mast_upper_column', upperColGeo, matChrome));
  animGroup.add(upperCol);
  upperColGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.028, 0.044, 0.007, 1, 2.5));
  for (const [idx, cy] of [[1, L.hubY + (L.clutchY - L.hubY) * 0.62], [2, L.clutchY + (L.standHeight - L.clutchY) * 0.52]]) {
    const clip = makeMesh(`mast_cable_clip_${idx}`, clipGeo, matRubber);
    clip.position.set(0, cy, -L.rColLower - 0.010);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Top Swivel Yoke & Articulating Boom Arm (hinge_mechanism)
  const yokeGeo = makeLatheProfile([
    [0, L.standHeight - 0.055],
    [L.rColUpper * 1.65, L.standHeight - 0.055],
    [L.rColUpper * 1.95, L.standHeight - 0.035],
    [L.rColUpper * 1.95, L.standHeight + 0.022],
    [L.rColUpper * 1.55, L.standHeight + 0.036],
    [0, L.standHeight + 0.036]
  ], 14);
  const topYoke = markNamedPart(makeMesh('boom_swivel_yoke', yokeGeo, matStand));
  animGroup.add(topYoke);
  yokeGeo.dispose();

  const yokeHandleStem = makeMesh('boom_clamp_stem', makeRoundedBox(0.048, 0.018, 0.018, 0.005, 1, 2.5), matChrome);
  yokeHandleStem.position.set(L.rColUpper * 2.1 + 0.012, L.standHeight, 0);
  const yokeHandleBar = markNamedPart(makeMesh('boom_clamp_tbar', bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.095, 0.008, 2, 2.4)), matRubber));
  yokeHandleBar.position.set(L.rColUpper * 2.1 + 0.038, L.standHeight, 0);
  const yokeWasher = makeMesh('boom_clamp_washer', makeRoundedBox(0.016, 0.048, 0.048, 0.008, 2, 2.4), matTrim);
  yokeWasher.position.set(-L.rColUpper * 1.95 - 0.004, L.standHeight, 0);
  animGroup.add(yokeHandleStem, yokeHandleBar, yokeWasher);

  const boomPivot = markNamedPart(mountPivotAtLocal('boom_arm_pivot', animGroup, [0, L.standHeight, 0], {
    role: 'boom_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 45] },
    defaultOpenRatio: 0.5
  }));
  const boomPitchRad = -boomTilt * 0.72;
  const boomOffset = makeOffsetGroup(boomPivot, 'boom_tilt_offset', { rot: [boomPitchRad, 0, 0] });

  const boomTubeGeo = makeLatheProfile([
    [0, -L.boomRear],
    [L.rBoom, -L.boomRear],
    [L.rBoom, L.boomFront],
    [0, L.boomFront]
  ], 12);
  const boomTube = markNamedPart(makeMesh('boom_arm_tube', boomTubeGeo, matStand));
  boomTube.rotation.x = Math.PI * 0.5;
  boomOffset.add(boomTube);
  boomTubeGeo.dispose();

  const cwGeo = makeLatheProfile([
    [0, -L.boomRear - 0.055],
    [0.026, -L.boomRear - 0.055],
    [0.038, -L.boomRear - 0.030],
    [0.038, -L.boomRear + 0.032],
    [0.022, -L.boomRear + 0.058],
    [0, -L.boomRear + 0.058]
  ], 14);
  const counterweight = markNamedPart(makeMesh('boom_counterweight', cwGeo, matRubber));
  counterweight.rotation.x = Math.PI * 0.5;
  boomOffset.add(counterweight);
  cwGeo.dispose();

  const cwCapGeo = makeLatheProfile([
    [0, -L.boomRear - 0.066],
    [0.022, -L.boomRear - 0.066],
    [0.026, -L.boomRear - 0.052],
    [0, -L.boomRear - 0.052]
  ], 12);
  const cwCap = makeMesh('boom_counterweight_cap', cwCapGeo, matTrim);
  cwCap.rotation.x = Math.PI * 0.5;
  boomOffset.add(cwCap);
  cwCapGeo.dispose();

  const boomLockGeo = makeLatheProfile([
    [0, L.boomFront * 0.44],
    [L.rBoom * 1.62, L.boomFront * 0.44],
    [L.rBoom * 1.62, L.boomFront * 0.54],
    [0, L.boomFront * 0.54]
  ], 12);
  const boomLockRing = makeMesh('boom_extension_lock', boomLockGeo, matTrim);
  boomLockRing.rotation.x = Math.PI * 0.5;
  boomOffset.add(boomLockRing);
  boomLockGeo.dispose();

  const boomClip = makeMesh('boom_cable_clip', makeRoundedBox(0.026, 0.034, 0.026, 0.006, 1, 2.5), matRubber);
  boomClip.position.set(0, -L.rBoom - 0.009, L.boomFront * 0.25);
  boomOffset.add(boomClip);

  const threadAdapterGeo = makeLatheProfile([
    [0, L.boomFront - 0.015],
    [L.rBoom * 1.45, L.boomFront - 0.015],
    [L.rBoom * 1.45, L.boomFront + 0.016],
    [L.rBoom * 0.85, L.boomFront + 0.032],
    [0, L.boomFront + 0.032]
  ], 12);
  const threadAdapter = markNamedPart(makeMesh('boom_thread_adapter', threadAdapterGeo, matTrim));
  threadAdapter.rotation.x = Math.PI * 0.5;
  boomOffset.add(threadAdapter);
  threadAdapterGeo.dispose();

  // 4. Articulated Mic Head Pivot & Optional Studio Condenser Mic + Shock Mount + Pop Filter
  const micHeadPivot = markNamedPart(mountPivotAtLocal('mic_head_pivot', boomOffset, [0, 0, L.boomFront + 0.024], {
    role: 'mic_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] }
  }));
  const micHeadOffset = makeOffsetGroup(micHeadPivot, 'mic_head_offset', { rot: [-boomPitchRad, 0, 0] });

  const micSwivelKnuckle = makeMesh('mic_swivel_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.038, 0.042, 0.008, 2, 2.4)), matStand);
  micSwivelKnuckle.position.set(0, 0, 0.012);
  const micThumbWheel = makeMesh('mic_tilt_thumbwheel', makeRoundedBox(0.016, 0.034, 0.034, 0.008, 2, 2.4), matTrim);
  micThumbWheel.position.set(0.022, 0, 0.012);
  micHeadOffset.add(micSwivelKnuckle, micThumbWheel);

  if (hasPopFilterAndMic) {
    const micCenterZ = 0.068;
    const micBaseY = -0.055;

    // Elastic Shock Mount Cradle
    const ringGeo = new THREE.TorusGeometry(L.rMic * 1.52, 0.006, 8, 22);
    for (const [tag, ry] of [['bot', micBaseY + 0.025], ['top', micBaseY + 0.095]]) {
      const cageRing = makeMesh(`shock_mount_ring_${tag}`, ringGeo, matTrim);
      cageRing.rotation.x = Math.PI * 0.5;
      cageRing.position.set(0, ry, micCenterZ);
      micHeadOffset.add(cageRing);
    }
    ringGeo.dispose();

    makeStrutBetween('shock_mount_bridge', [0, 0, 0.024], [0, micBaseY + 0.060, micCenterZ - L.rMic * 1.48], 0.009, matStand, {
      parent: micHeadOffset, embed: 0.010, radialSeg: 8
    });

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2 + Math.PI / 4;
      const sx = Math.cos(a) * L.rMic * 1.52;
      const sz = micCenterZ + Math.sin(a) * L.rMic * 1.52;
      makeStrutBetween(`shock_mount_post_${k + 1}`, [sx, micBaseY + 0.025, sz], [sx, micBaseY + 0.095, sz], 0.005, matChrome, {
        parent: micHeadOffset, embed: 0.006, radialSeg: 6
      });
      const ix = Math.cos(a) * (L.rMic * 0.96);
      const iz = micCenterZ + Math.sin(a) * (L.rMic * 0.96);
      makeStrutBetween(`shock_elastic_${k + 1}`, [sx, micBaseY + 0.090, sz], [ix, micBaseY + 0.032, iz], 0.0035, matRubber, {
        parent: micHeadOffset, embed: 0.006, radialSeg: 6
      });
    }

    // Large-Diaphragm Studio Condenser Microphone
    const micBodyGeo = makeLatheProfile([
      [0, micBaseY - 0.012],
      [L.rMic * 0.56, micBaseY - 0.012],
      [L.rMic * 0.84, micBaseY + 0.008],
      [L.rMic * 0.96, micBaseY + L.micBodyH * 0.45],
      [L.rMic, micBaseY + L.micBodyH],
      [0, micBaseY + L.micBodyH]
    ], 16);
    const micBody = markNamedPart(makeMesh('condenser_mic_body', micBodyGeo, matStand));
    micBody.position.set(0, 0, micCenterZ);
    micHeadOffset.add(micBody);
    micBodyGeo.dispose();

    const micLedRing = makeMesh('mic_phantom_led', new THREE.TorusGeometry(L.rMic * 1.01, 0.0042, 8, 22), matGlow, false);
    micLedRing.rotation.x = Math.PI * 0.5;
    micLedRing.position.set(0, micBaseY + L.micBodyH - 0.004, micCenterZ);
    micHeadOffset.add(micLedRing);

    const grilleBaseY = micBaseY + L.micBodyH;
    const grilleGeo = makeLatheProfile([
      [0, grilleBaseY - 0.005],
      [L.rMic * 0.98, grilleBaseY - 0.005],
      [L.rMic * 1.06, grilleBaseY + 0.022],
      [L.rMic * 1.04, grilleBaseY + 0.068],
      [L.rMic * 0.78, grilleBaseY + 0.096],
      [L.rMic * 0.36, grilleBaseY + 0.108],
      [0, grilleBaseY + 0.110]
    ], 16);
    const micGrille = markNamedPart(makeMesh('condenser_mic_grille', grilleGeo, matGrille));
    micGrille.position.set(0, 0, micCenterZ);
    micHeadOffset.add(micGrille);
    grilleGeo.dispose();

    const grilleBand = makeMesh('mic_grille_band', new THREE.TorusGeometry(L.rMic * 1.06, 0.0045, 8, 22), matTrim);
    grilleBand.rotation.x = Math.PI * 0.5;
    grilleBand.position.set(0, grilleBaseY + 0.044, micCenterZ);
    micHeadOffset.add(grilleBand);

    const matMicDecal = makeCanvasDecal('mat_mic_brand_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242930';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('U-48', w * 0.5, h * 0.62, w - 20);
    }, { width: 128, height: 64, roughness: 0.30, metalness: 0.30 });
    mountSurfaceDecal('mic_brand_decal', micBody, matMicDecal, [0.036, 0.018], {
      face: '+z',
      offsetUV: [0, 0.025],
      surfaceOffset: 0.003,
      conformToSurface: 'auto',
      parent: micHeadOffset
    });

    // XLR Connector Boot & Draped Studio Cable anchored to Boom Arm
    const xlrBootGeo = makeLatheProfile([
      [0, micBaseY - 0.058],
      [0.011, micBaseY - 0.058],
      [0.014, micBaseY - 0.022],
      [0.016, micBaseY - 0.006],
      [0, micBaseY - 0.006]
    ], 10);
    const xlrBoot = makeMesh('mic_xlr_boot', xlrBootGeo, matRubber);
    xlrBoot.position.set(0, 0, micCenterZ);
    micHeadOffset.add(xlrBoot);
    xlrBootGeo.dispose();

    const xlrCableGeo = makeTaperedTube([
      [0, micBaseY - 0.052, micCenterZ],
      [0.012, micBaseY - 0.115, micCenterZ - 0.025],
      [0.008, micBaseY - 0.095, -0.045],
      [0, -0.018, -0.095]
    ], 0.0055, 16, 8);
    const xlrCable = markNamedPart(makeMesh('mic_xlr_cable', xlrCableGeo, matRubber));
    micHeadOffset.add(xlrCable);
    xlrCableGeo.dispose();

    // Gooseneck Dual-Layer Pop Filter
    const popClamp = makeMesh('pop_filter_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.038, 0.032, 0.007, 1, 2.5)), matStand);
    popClamp.position.set(0, 0, L.boomFront - 0.135);
    boomOffset.add(popClamp);

    const popY = grilleBaseY + 0.048;
    const popZ = micCenterZ + L.rMic + 0.068;
    const gooseneckGeo = makeTaperedTube([
      [0, 0, -0.145],
      [-0.068, -0.025, -0.085],
      [-0.082, popY * 0.45, micCenterZ + 0.025],
      [-L.rPop * 0.92, popY, popZ - 0.006]
    ], 0.0065, 18, 8);
    const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', gooseneckGeo, matRubber));
    micHeadOffset.add(gooseneck);
    gooseneckGeo.dispose();

    const popHoop = markNamedPart(makeMesh('pop_filter_hoop', new THREE.TorusGeometry(L.rPop, 0.008, 10, 24), matStand));
    popHoop.position.set(0, popY, popZ);
    micHeadOffset.add(popHoop);

    const popDiscGeo = makeLatheProfile([
      [0, -0.003],
      [L.rPop * 0.95, -0.003],
      [L.rPop * 0.95, 0.003],
      [0, 0.003]
    ], 20);
    const popDisc = makeMesh('pop_filter_mesh_disc', popDiscGeo, matPopMesh);
    popDisc.rotation.x = Math.PI * 0.5;
    popDisc.position.set(0, popY, popZ);
    micHeadOffset.add(popDisc);
    popDiscGeo.dispose();
  }

  addSocket('top_stack', micHeadOffset, [0, 0.035, 0.015], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [0, L.clutchY + 0.08, L.rColUpper + 0.015], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([tripodHub, lowerCol, upperCol], {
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