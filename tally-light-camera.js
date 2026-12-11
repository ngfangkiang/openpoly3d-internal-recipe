// Asset: tally_light_camera | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Studio broadcast camera on a 3-leg fluid-head tripod with prominent ON-AIR tally beacon,
// articulated flip-out LCD monitor, pan handle, rear V-mount battery, and optional cinema matte box.

export const meta = {
  id: 'tally_light_camera',
  name: 'Tally Light Broadcast Camera',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['studio_camera', 'tally_indicator', 'articulated_monitor', 'customizable_colorway'],
  sceneTags: ['camera', 'tally_light', 'broadcast', 'creator_studio', 'cinema', 'tripod', 'streaming', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cold-shoe accessory mount above the camera handle for mics or monitors',
    slot_1: 'Front lens accessory mount for teleprompters or filter attachments',
    vfx_status: 'Tally beacon light emitter anchor for live On-Air or Preview status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'broadcast_graphite',
      options: ['broadcast_graphite', 'cinema_titanium', 'retro_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.10
    },
    hasMatteBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
      min: 0.0,
      max: 1.0,
      step: 0.2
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
      label: 'Broadcast Graphite Live Rig',
      values: { colorway: 'broadcast_graphite', accentColor: '', tripodHeight: 1.15, hasMatteBox: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Studio Cam',
      values: { colorway: 'cinema_titanium', accentColor: '', tripodHeight: 0.85, hasMatteBox: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cinema Pedestal Rig',
      values: { colorway: 'broadcast_graphite', accentColor: '', tripodHeight: 1.45, hasMatteBox: true, openAmount: 1.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'On-Air Dark Studio Live',
      values: { colorway: 'broadcast_graphite', accentColor: '#FF2A4B', tripodHeight: 1.25, hasMatteBox: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Ivory Preview Rig',
      values: { colorway: 'retro_ivory', accentColor: '#22E584', tripodHeight: 1.05, hasMatteBox: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_boom_microphone',
    'broadcast_teleprompter_rig',
    'studio_softbox_key_light',
    'live_switcher_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['broadcast_graphite', 'cinema_titanium', 'retro_ivory'], 'broadcast_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.85, 1.45, 1.15);
  const hasMatteBox = options.hasMatteBox !== undefined ? Boolean(options.hasMatteBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, tripodHeight, hasMatteBox, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    broadcast_graphite: { body: '#2E343D', trim: '#525B69', metal: '#B8C4D0', rubber: '#1F2329', grip: '#3A312C', tally: '#FF2A4B', screen: '#00E5FF' },
    cinema_titanium:    { body: '#49525E', trim: '#2E343C', metal: '#CFD9E3', rubber: '#22262C', grip: '#4B372A', tally: '#FF3B4E', screen: '#38BDF8' },
    retro_ivory:        { body: '#E6DFD3', trim: '#6B7482', metal: '#D4A24C', rubber: '#2C313A', grip: '#6E4726', tally: '#22E584', screen: '#FFB02E' }
  };
  const pal = PALETTES[colorway] || PALETTES.broadcast_graphite;
  const tallyHex = resolveHex(accentColor, pal.tally);

  const tripodH = tripodHeight * S;
  const legSpreadR = (0.34 + (tripodHeight - 0.85) * 0.14) * S;
  const spiderR = 0.088 * S;
  const spiderH = 0.068 * S;
  const headY = tripodH + spiderH + 0.058 * S;
  const bodyW = 0.21 * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.34 * S;
  const bodyCenterY = 0.155 * S;
  const lensLen = 0.24 * S;
  const rLens = 0.068 * S;
  const handleTopY = bodyCenterY + bodyH * 0.5 + 0.095 * S;
  const beaconBaseY = handleTopY + 0.018 * S;
  const monW = 0.165 * S;
  const monH = 0.112 * S;
  const monD = 0.022 * S;

  const L = strictLayout({
    S,
    tripodH,
    legSpreadR,
    spiderR,
    spiderH,
    headY,
    bodyW,
    bodyH,
    bodyD,
    bodyCenterY,
    lensLen,
    rLens,
    handleTopY,
    beaconBaseY,
    monW,
    monH,
    monD,
    hasMatteBox,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_cam_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cam_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.18
  });
  const matMetal = makeMat('mat_cam_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cam_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_cam_knurl', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matGrip = makeMat('mat_cam_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cam_glass', 'glass_clear', {
    color: '#63B8E8', roughness: 0.08, metalness: 0.18,
    transparent: true, opacity: 0.68, depthWrite: false
  });
  const matTally = makeMat('mat_cam_tally', 'emissive_core', {
    color: tallyHex, roughness: 0.12, metalness: 0.08,
    emissive: tallyHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.48,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLedGreen = makeMat('mat_cam_led_green', 'emissive_core', {
    color: '#22E584', roughness: 0.16, metalness: 0.06,
    emissive: '#22E584', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#22E584', dayEmissiveIntensity: 0.22,
    nightEmissive: '#22E584', nightEmissiveIntensity: 1.15
  });

  const matMonitorDecal = makeCanvasDecal('mat_cam_monitor_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = tallyHex;
    ctx2d.beginPath();
    ctx2d.arc(44, 42, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('REC  LIVE', 68, 51, 180);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('4K 24P', w - 122, 50, 104);

    ctx2d.strokeStyle = 'rgba(124,232,255,0.45)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24, h * 0.28, w * 0.52, h * 0.40);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 14, h * 0.48);
    ctx2d.lineTo(w * 0.5 + 14, h * 0.48);
    ctx2d.moveTo(w * 0.5, h * 0.48 - 14);
    ctx2d.lineTo(w * 0.5, h * 0.48 + 14);
    ctx2d.stroke();

    for (let i = 0; i < 18; i++) {
      const bh = 16 + ((i * 29) % 44);
      ctx2d.fillStyle = i > 14 ? '#FF4D6A' : '#22E584';
      ctx2d.fillRect(28 + i * 24, h - 26 - bh, 16, bh);
    }
  }, {
    width: 512, height: 320, roughness: 0.14, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matRearOledDecal = makeCanvasDecal('mat_cam_rear_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1018';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A5E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CAM 01  01:14:22', 24, 62, w - 48);
    ctx2d.fillStyle = '#FFB02E';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ISO 800  F2.8  5600K', 24, 114, w - 48);
  }, {
    width: 384, height: 144, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  const matTallyBadge = makeCanvasDecal('mat_cam_tally_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A0A12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = tallyHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ON AIR 01', w * 0.5, h * 0.65, w - 36);
  }, {
    width: 256, height: 96, roughness: 0.14, metalness: 0.05, transparent: false,
    dayEmissive: tallyHex, dayEmissiveIntensity: 0.36,
    nightEmissive: tallyHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.broadcast_graphite;
    const tHex = rHex(applied.accentColor, p.tally);
    if (matByName.mat_cam_body) matByName.mat_cam_body.color.set(p.body);
    if (matByName.mat_cam_trim) matByName.mat_cam_trim.color.set(p.trim);
    if (matByName.mat_cam_metal) matByName.mat_cam_metal.color.set(p.metal);
    if (matByName.mat_cam_rubber) matByName.mat_cam_rubber.color.set(p.rubber);
    if (matByName.mat_cam_grip) matByName.mat_cam_grip.color.set(p.grip);
    if (matByName.mat_cam_tally) {
      matByName.mat_cam_tally.color.set(tHex);
      setDayEmissive(matByName.mat_cam_tally, tHex, 0.48);
      setNightEmissive(matByName.mat_cam_tally, tHex, 1.85);
    }
    if (matByName.mat_cam_tally_badge) {
      setDayEmissive(matByName.mat_cam_tally_badge, tHex, 0.36);
      setNightEmissive(matByName.mat_cam_tally_badge, tHex, 1.25);
    }
    if (matByName.mat_cam_led_green) {
      setDayEmissive(matByName.mat_cam_led_green, '#22E584', 0.22);
      setNightEmissive(matByName.mat_cam_led_green, '#22E584', 1.15);
    }
    if (matByName.mat_cam_monitor_ui) {
      setDayEmissive(matByName.mat_cam_monitor_ui, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_cam_monitor_ui, '#FFFFFF', 0.85);
    }
    if (matByName.mat_cam_rear_oled) {
      setDayEmissive(matByName.mat_cam_rear_oled, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_cam_rear_oled, '#FFFFFF', 0.78);
    }
  });

  // ---- 1. Studio 3-Leg Tripod & Mid-Level Spreader ----
  const spiderGeo = makeLatheProfile([
    [0, 0], [L.spiderR * 0.72, 0], [L.spiderR, L.spiderH * 0.35],
    [L.spiderR * 0.96, L.spiderH], [0, L.spiderH]
  ], 16);
  const tripodSpider = markNamedPart(makeMesh('tripod_spider_bowl', spiderGeo, matTrim));
  tripodSpider.position.set(0, L.tripodH, 0);
  animGroup.add(tripodSpider);
  spiderGeo.dispose();

  const spreaderY = L.tripodH * 0.42;
  const spreaderHubGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.050 * S, 0.028 * S], [0.036 * S, 0.050 * S], [0, 0.050 * S]
  ], 14);
  const spreaderHub = markNamedPart(makeMesh('tripod_spreader_hub', spreaderHubGeo, matTrim));
  spreaderHub.position.set(0, spreaderY - 0.025 * S, 0);
  animGroup.add(spreaderHub);
  spreaderHubGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const lockKnobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.016 * S, 0.018 * S], [0, 0.018 * S]], 10);

  const legAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tx = Math.cos(ang);
    const tz = -Math.sin(ang);
    const footX = dx * L.legSpreadR;
    const footZ = dz * L.legSpreadR;
    const midX = dx * (L.legSpreadR * 0.56 + L.spiderR * 0.44);
    const midZ = dz * (L.legSpreadR * 0.56 + L.spiderR * 0.44);
    const topX = dx * (L.spiderR * 0.84);
    const topZ = dz * (L.spiderR * 0.84);

    const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(footX, 0, footZ);
    animGroup.add(foot);

    makeStrutBetween(
      `tripod_leg_lower_${idx + 1}`,
      [footX, 0.024 * S, footZ],
      [midX, spreaderY, midZ],
      [0.014 * S, 0.016 * S],
      matMetal,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    const collar = makeMesh(`tripod_leg_collar_${idx + 1}`, collarGeo, matTrim);
    collar.position.set(midX, spreaderY, midZ);
    collar.rotation.y = ang;
    animGroup.add(collar);

    const lockKnob = makeMesh(`tripod_leg_lock_${idx + 1}`, lockKnobGeo, matTally, false);
    lockKnob.position.set(midX + dx * 0.026 * S, spreaderY, midZ + dz * 0.026 * S);
    lockKnob.rotation.set(Math.PI * 0.5, 0, -ang);
    animGroup.add(lockKnob);

    for (const sideSgn of [-1, 1]) {
      const lat = sideSgn * 0.020 * S;
      makeStrutBetween(
        `tripod_leg_upper_${idx + 1}_${sideSgn > 0 ? 'a' : 'b'}`,
        [midX + tx * lat, spreaderY + 0.010 * S, midZ + tz * lat],
        [topX + tx * lat, L.tripodH + L.spiderH * 0.52, topZ + tz * lat],
        0.011 * S,
        matRubber,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
      );
    }

    makeStrutBetween(
      `tripod_spreader_arm_${idx + 1}`,
      [0, spreaderY, 0],
      [midX, spreaderY, midZ],
      0.011 * S,
      matMetal,
      { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
    );
  }
  footGeo.dispose();
  collarGeo.dispose();
  lockKnobGeo.dispose();

  const fluidBaseGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.052 * S], [0.064 * S, 0.066 * S], [0, 0.066 * S]
  ], 16);
  const fluidBase = markNamedPart(makeMesh('fluid_head_base', fluidBaseGeo, matBody));
  fluidBase.position.set(0, L.tripodH + L.spiderH - 0.008 * S, 0);
  animGroup.add(fluidBase);
  fluidBaseGeo.dispose();

  const panDialGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 12);
  const panDial = makeMesh('fluid_head_drag_dial', panDialGeo, matKnurl);
  panDial.rotation.z = Math.PI * 0.5;
  panDial.position.set(0.082 * S, L.tripodH + L.spiderH + 0.024 * S, -0.018 * S);
  animGroup.add(panDial);
  panDialGeo.dispose();

  // ---- 2. Articulated Camera Tilt Head & Pan Handle Lever ----
  const cameraTiltPivot = markNamedPart(mountPivotAtLocal('camera_tilt_pivot', animGroup, [0, L.headY, 0], {
    role: 'camera_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.195 * S, 0.010 * S, 2, 2.5));
  const cradleMesh = markNamedPart(makeMesh('fluid_head_cradle', cradleGeo, matTrim));
  cradleMesh.position.set(0, 0.018 * S, 0);
  cameraTiltPivot.add(cradleMesh);
  cradleGeo.dispose();

  const dovetailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.024 * S, 0.255 * S, 0.006 * S, 1, 2.8));
  const dovetailMesh = makeMesh('camera_quick_release_plate', dovetailGeo, matMetal);
  dovetailMesh.position.set(0, 0.046 * S, 0.012 * S);
  cameraTiltPivot.add(dovetailMesh);
  dovetailGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', cameraTiltPivot, [-0.078 * S, 0.016 * S, -0.048 * S], {
    role: 'pan_handle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 20] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [-openAmount * 0.22, 0, 0] });

  const rosetteGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0, 0.018 * S]], 12);
  const rosette = makeMesh('pan_handle_rosette', rosetteGeo, matMetal);
  rosette.rotation.z = Math.PI * 0.5;
  rosette.position.set(-0.004 * S, 0, 0);
  leverOffset.add(rosette);
  rosetteGeo.dispose();

  makeStrutBetween('pan_handle_arm', [-0.012 * S, 0, 0], [-0.056 * S, -0.075 * S, -0.255 * S], 0.010 * S, matMetal, {
    parent: leverOffset, embed: 0.012 * S, radialSeg: 10
  });
  const panGripGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.020 * S, 0.024 * S], [0.021 * S, 0.115 * S], [0.016 * S, 0.132 * S], [0, 0.132 * S]
  ], 12);
  const panGrip = markNamedPart(makeMesh('pan_handle_grip', panGripGeo, matKnurl));
  panGrip.position.set(-0.056 * S, -0.075 * S, -0.255 * S);
  panGrip.rotation.set(-Math.PI * 0.62, 0.14, 0);
  leverOffset.add(panGrip);
  panGripGeo.dispose();

  // ---- 3. Hero Broadcast Camera Body ----
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.026 * S, 2, L.smoothness);
  const bodyMesh = markNamedPart(makeMesh('camera_chassis_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  cameraTiltPivot.add(bodyMesh);
  bodyGeo.dispose();

  const topArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, 0.022 * S, L.bodyD - 0.028 * S, 0.008 * S, 2, 2.5));
  const topArmor = makeMesh('camera_top_cheeseplate', topArmorGeo, matTrim);
  topArmor.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.004 * S, 0);
  cameraTiltPivot.add(topArmor);
  topArmorGeo.dispose();

  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.018 * S, L.bodyH - 0.022 * S, 0.026 * S, 0.010 * S, 2, 2.5));
  const frontBezel = makeMesh('camera_front_mount_plate', frontBezelGeo, matTrim);
  frontBezel.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.004 * S);
  cameraTiltPivot.add(frontBezel);
  frontBezelGeo.dispose();

  // Left Side (+X) Recessed Control Bay + Articulated Flip-Out LCD Monitor (door_l_pivot)
  const leftBayGeo = makeRecessedPanel(0.036 * S, L.bodyH * 0.72, L.bodyD * 0.64, 0.016 * S, 0.022 * S, 0.005 * S, { upAxis: '+x' });
  const leftBay = markNamedPart(makeMesh('camera_left_control_bay', leftBayGeo, matTrim));
  leftBay.position.set(L.bodyW * 0.5 - 0.008 * S, L.bodyCenterY, -0.010 * S);
  cameraTiltPivot.add(leftBay);
  leftBayGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.013 * S, 0.012 * S], [0, 0.012 * S]], 10);
  for (const [dIdx, dz] of [[-0.065, 1], [-0.022, 2], [0.022, 3]].entries()) {
    const dial = makeMesh(`camera_audio_dial_${dIdx + 1}`, dialGeo, matMetal);
    dial.rotation.z = -Math.PI * 0.5;
    dial.position.set(L.bodyW * 0.5 - 0.004 * S, L.bodyCenterY - 0.036 * S, dz[0] * S);
    cameraTiltPivot.add(dial);
  }
  dialGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cameraTiltPivot, [
    L.bodyW * 0.5 + 0.014 * S, L.bodyCenterY + 0.006 * S, 0.088 * S
  ], {
    role: 'monitor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 0] },
    defaultOpenRatio: openAmount
  }));
  const monitorOffset = makeOffsetGroup(doorLPivot, 'monitor_door_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.044 * S], [0, 0.044 * S]], 10);
  const hingeKnuckle = makeMesh('monitor_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, -0.022 * S, 0);
  monitorOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const monFrameGeo = makeRecessedPanel(L.monD, L.monH, L.monW, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+x' });
  const monFrame = markNamedPart(makeMesh('camera_flip_monitor', monFrameGeo, matBody));
  monFrame.position.set(L.monD * 0.5 + 0.002 * S, 0, -L.monW * 0.5 - 0.006 * S);
  monitorOffset.add(monFrame);
  monFrameGeo.dispose();

  mountSurfaceDecal('camera_monitor_screen', monFrame, matMonitorDecal, [L.monW * 0.84, L.monH * 0.78], {
    face: '+x',
    surfaceOffset: 0.0035 * S,
    parent: monitorOffset
  });

  // Right Side (-X) Recessed Cooling Louvers & Sculpted Cinema Grip
  const rightVentGeo = makeRecessedPanel(0.032 * S, L.bodyH * 0.56, L.bodyD * 0.46, 0.014 * S, 0.020 * S, 0.005 * S, { upAxis: '-x' });
  const rightVent = makeMesh('camera_right_vent_bay', rightVentGeo, matTrim);
  rightVent.position.set(-L.bodyW * 0.5 + 0.006 * S, L.bodyCenterY + 0.010 * S, -0.042 * S);
  cameraTiltPivot.add(rightVent);
  rightVentGeo.dispose();

  const sideGripGeo = makeRoundedBox(0.048 * S, 0.125 * S, 0.068 * S, 0.016 * S, 2, 2.3);
  const sideGrip = markNamedPart(makeMesh('camera_side_handgrip', sideGripGeo, matGrip));
  sideGrip.position.set(-L.bodyW * 0.5 - 0.016 * S, L.bodyCenterY - 0.012 * S, 0.072 * S);
  cameraTiltPivot.add(sideGrip);
  sideGripGeo.dispose();

  const recBtnGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0, 0.014 * S]], 10);
  const recBtn = makeMesh('camera_rec_trigger', recBtnGeo, matTally, false);
  recBtn.position.set(-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY + 0.052 * S, 0.080 * S);
  cameraTiltPivot.add(recBtn);
  recBtnGeo.dispose();

  // Rear (-Z) V-Mount Battery, Operator Telemetry OLED & EVF Eyepiece (Back 3/4 Polish)
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.132 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const battMesh = markNamedPart(makeMesh('camera_vmount_battery', battGeo, matRubber));
  battMesh.position.set(-0.016 * S, L.bodyCenterY - 0.022 * S, -L.bodyD * 0.5 - 0.026 * S);
  cameraTiltPivot.add(battMesh);
  battGeo.dispose();

  const ledGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const led = makeMesh(`battery_charge_led_${i + 1}`, ledGeo, matLedGreen, false);
    led.position.set(-0.044 * S + i * 0.018 * S, L.bodyCenterY + 0.022 * S, -L.bodyD * 0.5 - 0.058 * S);
    cameraTiltPivot.add(led);
  }
  ledGeo.dispose();

  const rearOledHostGeo = makeRecessedPanel(0.136 * S, 0.056 * S, 0.018 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const rearOledHost = markNamedPart(makeMesh('camera_rear_oled_panel', rearOledHostGeo, matTrim));
  rearOledHost.position.set(0.010 * S, L.bodyCenterY + 0.072 * S, -L.bodyD * 0.5 - 0.006 * S);
  cameraTiltPivot.add(rearOledHost);
  rearOledHostGeo.dispose();

  mountSurfaceDecal('camera_rear_oled_decal', rearOledHost, matRearOledDecal, [0.116 * S, 0.038 * S], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: cameraTiltPivot
  });

  const evfGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.045 * S], [0.038 * S, 0.088 * S], [0.030 * S, 0.092 * S], [0, 0.074 * S]
  ], 14);
  const evfMesh = markNamedPart(makeMesh('camera_evf_eyecup', evfGeo, matRubber));
  evfMesh.rotation.x = -Math.PI * 0.5;
  evfMesh.position.set(0.078 * S, L.bodyCenterY + 0.056 * S, -L.bodyD * 0.5 + 0.008 * S);
  cameraTiltPivot.add(evfMesh);
  evfGeo.dispose();

  const bncGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.010 * S, 0.020 * S], [0, 0.020 * S]], 10);
  for (const [bIdx, by] of [[1, -0.048], [2, -0.016]]) {
    const bnc = makeMesh(`camera_sdi_port_${bIdx}`, bncGeo, matMetal);
    bnc.rotation.x = -Math.PI * 0.5;
    bnc.position.set(0.072 * S, L.bodyCenterY + by * S, -L.bodyD * 0.5 + 0.004 * S);
    cameraTiltPivot.add(bnc);
  }
  bncGeo.dispose();

  // ---- 4. Sculpted Broadcast Zoom Lens & Optional Cinema Matte Box ----
  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens * 1.12, 0],
    [L.rLens * 1.12, 0.026 * S],
    [L.rLens * 0.94, 0.034 * S],
    [L.rLens * 0.94, 0.095 * S],
    [L.rLens * 1.06, 0.105 * S],
    [L.rLens * 1.06, 0.175 * S],
    [L.rLens * 1.14, 0.190 * S],
    [L.rLens * 1.14, L.lensLen],
    [L.rLens * 0.96, L.lensLen],
    [L.rLens * 0.96, L.lensLen - 0.022 * S],
    [0, L.lensLen - 0.022 * S]
  ], 20);
  const lensMesh = markNamedPart(makeMesh('camera_zoom_lens', lensGeo, matBody));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
  cameraTiltPivot.add(lensMesh);
  lensGeo.dispose();

  const focusRingGeo = makeLatheProfile([
    [L.rLens * 1.07, 0.045 * S], [L.rLens * 1.13, 0.050 * S], [L.rLens * 1.13, 0.088 * S], [L.rLens * 1.07, 0.093 * S]
  ], 18);
  const focusRing = makeMesh('camera_lens_focus_ring', focusRingGeo, matKnurl);
  focusRing.rotation.x = Math.PI * 0.5;
  focusRing.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
  cameraTiltPivot.add(focusRing);
  focusRingGeo.dispose();

  const zoomRingGeo = makeLatheProfile([
    [L.rLens * 1.10, 0.118 * S], [L.rLens * 1.17, 0.123 * S], [L.rLens * 1.17, 0.162 * S], [L.rLens * 1.10, 0.167 * S]
  ], 18);
  const zoomRing = makeMesh('camera_lens_zoom_ring', zoomRingGeo, matKnurl);
  zoomRing.rotation.x = Math.PI * 0.5;
  zoomRing.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
  cameraTiltPivot.add(zoomRing);
  zoomRingGeo.dispose();

  const accentBandGeo = makeLatheProfile([
    [L.rLens * 1.13, 0.172 * S], [L.rLens * 1.16, 0.174 * S], [L.rLens * 1.16, 0.184 * S], [L.rLens * 1.13, 0.186 * S]
  ], 18);
  const accentBand = makeMesh('camera_lens_accent_ring', accentBandGeo, matTally, false);
  accentBand.rotation.x = Math.PI * 0.5;
  accentBand.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
  cameraTiltPivot.add(accentBand);
  accentBandGeo.dispose();

  const lensGlassGeo = new THREE.SphereGeometry(L.rLens * 0.92, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
  const lensGlass = markNamedPart(makeMesh('camera_lens_glass', lensGlassGeo, matGlass, false));
  lensGlass.rotation.x = Math.PI * 0.5;
  lensGlass.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + L.lensLen - 0.044 * S);
  cameraTiltPivot.add(lensGlass);
  lensGlassGeo.dispose();

  if (L.hasMatteBox) {
    const rodStartZ = L.bodyD * 0.5 - 0.04 * S;
    const rodEndZ = L.bodyD * 0.5 + L.lensLen + 0.055 * S;
    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `camera_support_rod_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * 0.048 * S, 0.048 * S, rodStartZ],
        [sgn * 0.048 * S, 0.048 * S, rodEndZ],
        0.008 * S,
        matMetal,
        { parent: cameraTiltPivot, embed: 0.010 * S, radialSeg: 8 }
      );
    }

    const matteGeo = makeRecessedPanel(0.245 * S, 0.185 * S, 0.095 * S, 0.018 * S, 0.072 * S, 0.008 * S, { upAxis: '+z' });
    const matteBox = markNamedPart(makeMesh('camera_matte_box', matteGeo, matRubber));
    matteBox.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + L.lensLen + 0.028 * S);
    cameraTiltPivot.add(matteBox);
    matteGeo.dispose();

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.242 * S, 0.010 * S, 0.115 * S, 0.003 * S, 1, 2.6));
    const frenchFlag = markNamedPart(makeMesh('camera_matte_french_flag', flagGeo, matTrim));
    frenchFlag.position.set(0, L.bodyCenterY + 0.114 * S, L.bodyD * 0.5 + L.lensLen + 0.110 * S);
    frenchFlag.rotation.x = 0.36;
    cameraTiltPivot.add(frenchFlag);
    flagGeo.dispose();

    const matteBridgeGeo = makeRoundedBox(0.112 * S, 0.042 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    const matteBridge = makeMesh('camera_matte_rod_clamp', matteBridgeGeo, matMetal);
    matteBridge.position.set(0, 0.068 * S, L.bodyD * 0.5 + L.lensLen + 0.016 * S);
    cameraTiltPivot.add(matteBridge);
    matteBridgeGeo.dispose();
  }

  // ---- 5. Studio Top Handle, Shotgun Mic & Prominent TALLY LIGHT Beacon ----
  const handlePostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.088 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  for (const [pIdx, pz] of [[1, 0.112 * S], [2, -0.105 * S]]) {
    const post = makeMesh(`camera_handle_post_${pIdx}`, handlePostGeo, matMetal);
    post.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.044 * S, pz);
    cameraTiltPivot.add(post);
  }
  handlePostGeo.dispose();

  const handleBarGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.285 * S, 0.012 * S, 2, 2.4);
  const handleBar = markNamedPart(makeMesh('camera_top_handle', handleBarGeo, matGrip));
  handleBar.position.set(0, L.handleTopY, 0.006 * S);
  cameraTiltPivot.add(handleBar);
  handleBarGeo.dispose();

  // Prominent Tally Light Beacon Housing + Core Pivot (energy_core)
  const tallyPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.048 * S, 0.072 * S, 0.010 * S, 2, 2.5));
  const tallyPlinth = markNamedPart(makeMesh('tally_beacon_housing', tallyPlinthGeo, matBody));
  tallyPlinth.position.set(0, L.beaconBaseY + 0.018 * S, 0.112 * S);
  cameraTiltPivot.add(tallyPlinth);
  tallyPlinthGeo.dispose();

  const guardEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.018 * S, 0.056 * S], [-0.018 * S, 0.056 * S]],
    0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`tally_guard_ear_${sgn > 0 ? 'l' : 'r'}`, guardEarGeo, matMetal);
    ear.position.set(sgn * 0.062 * S, L.beaconBaseY + 0.006 * S, 0.112 * S);
    cameraTiltPivot.add(ear);
  }
  guardEarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cameraTiltPivot, [0, L.beaconBaseY + 0.042 * S, 0.112 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const tallyBarGeo = makeRoundedBox(0.098 * S, 0.032 * S, 0.058 * S, 0.010 * S, 2, 2.2);
  const tallyBar = markNamedPart(makeMesh('tally_light_bar', tallyBarGeo, matTally, false));
  tallyBar.position.set(0, 0.010 * S, 0);
  corePivot.add(tallyBar);
  tallyBarGeo.dispose();

  const tallyDomeGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.018 * S], [0.018 * S, 0.030 * S], [0, 0.034 * S]
  ], 14);
  const tallyDome = markNamedPart(makeMesh('tally_light_dome', tallyDomeGeo, matTally, false));
  tallyDome.position.set(0, 0.022 * S, 0);
  corePivot.add(tallyDome);
  tallyDomeGeo.dispose();

  mountSurfaceDecal('tally_on_air_badge', tallyPlinth, matTallyBadge, [0.096 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0038 * S,
    parent: cameraTiltPivot
  });

  // Asymmetric Hero Detail: Side-Mounted Shotgun Condenser Microphone (-X)
  makeStrutBetween(
    'shotgun_mic_mount',
    [-0.020 * S, L.handleTopY, 0.052 * S],
    [-0.082 * S, L.handleTopY + 0.018 * S, 0.052 * S],
    0.008 * S,
    matMetal,
    { parent: cameraTiltPivot, embed: 0.010 * S, radialSeg: 8 }
  );
  const micGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.015 * S, 0.070 * S], [0.022 * S, 0.074 * S],
    [0.022 * S, 0.185 * S], [0.014 * S, 0.200 * S], [0, 0.204 * S]
  ], 12);
  const micMesh = markNamedPart(makeMesh('camera_shotgun_mic', micGeo, matRubber));
  micMesh.rotation.x = Math.PI * 0.5;
  micMesh.position.set(-0.082 * S, L.handleTopY + 0.018 * S, 0.012 * S);
  cameraTiltPivot.add(micMesh);
  micGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', cameraTiltPivot, [0, L.handleTopY + 0.018 * S, -0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', cameraTiltPivot, [0, L.bodyCenterY, L.bodyD * 0.5 + L.lensLen + (L.hasMatteBox ? 0.085 * S : 0.012 * S)], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('vfx_status', corePivot, [0, 0.042 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cameraTiltPivot, {
    name: 'col_camera_head',
    type: 'box',
    parentNode: cameraTiltPivot,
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