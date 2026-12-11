// Asset: factory_control_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial wall/floor electrical control box with hinged access door, E-stop, telemetry screen, analog gauge, and side breaker lever.
// Rig: hinge_mechanism (door_l_pivot + lever_pivot) | Zeroed rest pose | 5-tier PBR roughness ladder.

export const meta = {
  id: 'factory_control_box',
  name: 'Factory Control Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['factory', 'industrial', 'control_box', 'switch', 'electrical', 'trigger', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside electrical cabinet cavity for fuses, keycards, or glowing power cells',
    top_stack: 'Top deck center for stacking tools, clipboards, or small industrial props',
    pipe_port_top: 'Top conduit port for modular factory piping or cable runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_steel',
      options: ['hazard_steel', 'safety_yellow', 'cleanroom_gray']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.50,
      max: 0.84,
      step: 0.04
    },
    hasTopBeacon: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Steel Control Box',
      values: { colorway: 'hazard_steel', accentColor: '', boxWidth: 0.64, hasTopBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cleanroom Box',
      values: { colorway: 'cleanroom_gray', accentColor: '', boxWidth: 0.50, hasTopBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Open Breaker Cabinet',
      values: { colorway: 'safety_yellow', accentColor: '', boxWidth: 0.84, hasTopBeacon: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Diagnostics',
      values: { colorway: 'hazard_steel', accentColor: '#00E5FF', boxWidth: 0.68, hasTopBeacon: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Safety Junction Box',
      values: { colorway: 'safety_yellow', accentColor: '#FF3B6B', boxWidth: 0.76, hasTopBeacon: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_power_conduit',
    'factory_emergency_siren',
    'heavy_floor_cable_ramp',
    'warehouse_fuse_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_steel', 'safety_yellow', 'cleanroom_gray'], 'hazard_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.50, 0.84, 0.64);
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTopBeacon, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hazard_steel:   { body: '#4A5564', trim: '#2B313B', metal: '#B8C4D0', accent: '#FF9E2C', estop: '#D9383A', shroud: '#E8B630', copper: '#D48A4C' },
    safety_yellow:  { body: '#D9A426', trim: '#2A2F36', metal: '#C4CED8', accent: '#FF3B6B', estop: '#C92A2A', shroud: '#2B313B', copper: '#D4924A' },
    cleanroom_gray: { body: '#C8D0D8', trim: '#3D4652', metal: '#9AA6B4', accent: '#00E5FF', estop: '#E03E3E', shroud: '#F2C14E', copper: '#C98A52' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_steel;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.76 * S;
  const boxD = 0.36 * S;
  const footH = 0.048 * S;
  const plinthH = 0.068 * S;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + boxH * 0.5;
  const topCapH = 0.036 * S;
  const topDeckY = cabBotY + boxH + topCapH;
  const doorW = boxW - 0.024 * S;
  const doorH = boxH - 0.024 * S;
  const doorT = 0.034 * S;
  const rFoot = 0.038 * S;
  const rGauge = 0.072 * S;
  const rBeacon = 0.056 * S;
  const rEstop = 0.034 * S;
  const rLed = 0.015 * S;
  const rHinge = 0.014 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, plinthH, cabBotY, cabCenterY, topCapH, topDeckY,
    doorW, doorH, doorT, rFoot, rGauge, rBeacon, rEstop, rLed, rHinge, smoothness
  });

  const matBody = makeMat('mat_ctrl_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_ctrl_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.72
  });
  const matRubber = makeMat('mat_ctrl_rubber', 'stone_mineral', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_ctrl_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_ctrl_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEstop = makeMat('mat_ctrl_estop', 'cloth_accent', {
    color: pal.estop, roughness: 0.34, metalness: 0.06
  });
  const matShroud = makeMat('mat_ctrl_shroud', 'secondary_trim', {
    color: pal.shroud, roughness: 0.42, metalness: 0.14
  });
  const matGlass = makeMat('mat_ctrl_glass', 'glass_clear', {
    color: '#A8E2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_ctrl_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedGreen = makeMat('mat_ctrl_led_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.35 : 0.35,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_steel;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_ctrl_body) matByName.mat_ctrl_body.color.set(p.body);
    if (matByName.mat_ctrl_trim) matByName.mat_ctrl_trim.color.set(p.trim);
    if (matByName.mat_ctrl_metal) matByName.mat_ctrl_metal.color.set(p.metal);
    if (matByName.mat_ctrl_copper) matByName.mat_ctrl_copper.color.set(p.copper);
    if (matByName.mat_ctrl_estop) matByName.mat_ctrl_estop.color.set(p.estop);
    if (matByName.mat_ctrl_shroud) matByName.mat_ctrl_shroud.color.set(p.shroud);
    if (matByName.mat_ctrl_beacon) {
      matByName.mat_ctrl_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_ctrl_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_ctrl_beacon, gHex, 1.55);
    }
    if (matByName.mat_ctrl_led_green) {
      setDayEmissive(matByName.mat_ctrl_led_green, '#3FB950', 0.35);
      setNightEmissive(matByName.mat_ctrl_led_green, '#3FB950', 1.35);
    }
  });

  // Base plinth and 4 leveling rubber feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.04 * S, L.plinthH, L.boxD + 0.04 * S, 0.012 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('ctrl_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, 0.016 * S], [L.rFoot * 0.72, 0.024 * S],
    [L.rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ctrl_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.045 * S), 0, sz * (L.boxD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Main hollow steel cabinet enclosure (+Z front opening cavity)
  const cabGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.042 * S, L.boxD * 0.70, 0.016 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('ctrl_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Top sloped rain-hood cap stepped proud of main cabinet
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.028 * S, L.topCapH, L.boxD + 0.028 * S, 0.012 * S, 2, L.smoothness, 0.96));
  const capMesh = markNamedPart(makeMesh('ctrl_top_cap', capGeo, matTrim));
  capMesh.position.set(0, L.cabBotY + L.boxH + L.topCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Interior DIN rails, modular breakers, copper busbars & cable harness
  const innerBackZ = -L.boxD * 0.5 + L.boxD * 0.30;
  const dinW = L.boxW - 0.14 * S;
  const dinGeo = makeRoundedBox(dinW, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  for (const [ri, ry] of [[1, L.cabCenterY + 0.14 * S], [2, L.cabCenterY - 0.12 * S]]) {
    const rail = makeMesh(`ctrl_din_rail_${ri}`, dinGeo, matMetal);
    rail.position.set(0, ry, innerBackZ + 0.008 * S);
    animGroup.add(rail);
  }
  dinGeo.dispose();

  const breakerCount = Math.max(3, Math.floor((dinW - 0.04 * S) / (0.095 * S)));
  const breakerSpan = (breakerCount - 1) * 0.088 * S;
  const breakerGeo = makeRoundedBox(0.068 * S, 0.115 * S, 0.056 * S, 0.008 * S, 1, 2.6);
  const toggleGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < breakerCount; i++) {
    const bx = -breakerSpan * 0.5 + i * 0.088 * S;
    const brk = makeMesh(`ctrl_breaker_${i + 1}`, breakerGeo, matTrim);
    brk.position.set(bx, L.cabCenterY + 0.14 * S, innerBackZ + 0.036 * S);
    animGroup.add(brk);
    const tog = makeMesh(`ctrl_breaker_toggle_${i + 1}`, toggleGeo, i === 0 ? matEstop : matShroud);
    tog.position.set(bx, L.cabCenterY + 0.148 * S, innerBackZ + 0.068 * S);
    animGroup.add(tog);
  }
  breakerGeo.dispose();
  toggleGeo.dispose();

  const busGeo = makeRoundedBox(0.026 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (const [bi, bx] of [[1, -0.10 * S], [2, 0], [3, 0.10 * S]]) {
    const bus = makeMesh(`ctrl_copper_busbar_${bi}`, busGeo, matCopper);
    bus.position.set(bx, L.cabCenterY - 0.12 * S, innerBackZ + 0.026 * S);
    animGroup.add(bus);
  }
  busGeo.dispose();

  const wireGeo = makeTaperedTube([
    [-0.10 * S, L.cabBotY + 0.015 * S, innerBackZ + 0.03 * S],
    [-0.12 * S, L.cabCenterY - 0.22 * S, innerBackZ + 0.05 * S],
    [-0.08 * S, L.cabCenterY - 0.14 * S, innerBackZ + 0.04 * S],
    [0.08 * S, L.cabCenterY - 0.14 * S, innerBackZ + 0.04 * S],
    [0.12 * S, L.cabCenterY - 0.22 * S, innerBackZ + 0.05 * S],
    [0.10 * S, L.cabBotY + 0.015 * S, innerBackZ + 0.03 * S]
  ], 0.011 * S, 14, 8);
  animGroup.add(makeMesh('ctrl_interior_harness', wireGeo, matRubber));
  wireGeo.dispose();

  // Rear wall-mount ears, cooling fins & serial nameplate (back_34 detail)
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, -0.042 * S], [0.038 * S, -0.042 * S], [0.028 * S, 0.042 * S], [-0.028 * S, 0.042 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ear = makeMesh(`ctrl_mount_ear_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, earGeo, matMetal);
      ear.position.set(sx * (L.boxW * 0.5 - 0.012 * S), L.cabCenterY + sy * (L.boxH * 0.36), -L.boxD * 0.5 - 0.004 * S);
      animGroup.add(ear);
    }
  }
  earGeo.dispose();

  const finGeo = makeRoundedBox(L.boxW * 0.68, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.5);
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`ctrl_rear_fin_${f + 1}`, finGeo, matTrim);
    fin.position.set(0, L.cabCenterY + 0.24 * S - f * 0.068 * S, -L.boxD * 0.5 - 0.012 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matBackPlate = makeCanvasDecal('mat_ctrl_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CTRL-480V INDUSTRIAL', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('IP65 // 3-PHASE // 60HZ', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('ctrl_rear_nameplate', cabMesh, matBackPlate, [L.boxW * 0.52, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.18 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Left-side heavy barrel hinges & louver vent
  const hingeGeo = makeLatheProfile([
    [0, -0.044 * S], [L.rHinge, -0.044 * S], [L.rHinge, 0.044 * S], [0, 0.044 * S]
  ], 10);
  for (const [hi, hy] of [[1, L.cabCenterY + L.boxH * 0.30], [2, L.cabCenterY - L.boxH * 0.30]]) {
    const hng = makeMesh(`ctrl_hinge_barrel_${hi}`, hingeGeo, matMetal);
    hng.position.set(-L.boxW * 0.5 - 0.002 * S, hy, L.boxD * 0.5 - 0.004 * S);
    animGroup.add(hng);
  }
  hingeGeo.dispose();

  // Right-side (+X) rotary disconnect housing & articulated lever_pivot
  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.16 * S, 0.13 * S, 0.010 * S, 1, 2.5));
  const switchBox = markNamedPart(makeMesh('ctrl_side_switch_housing', switchBoxGeo, matTrim));
  switchBox.position.set(L.boxW * 0.5 + 0.022 * S, L.cabCenterY + 0.04 * S, 0.02 * S);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5 + 0.048 * S, L.cabCenterY + 0.04 * S, 0.02 * S], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.35 : 0.25, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.012 * S], [0.028 * S, -0.012 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  leverHubGeo.rotateZ(-Math.PI * 0.5);
  leverOffset.add(makeMesh('ctrl_lever_hub', leverHubGeo, matMetal));
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.012 * S, 0, 0],
    [0.048 * S, 0.06 * S, 0],
    [0.056 * S, 0.175 * S, 0]
  ], [0.013 * S, 0.012 * S, 0.011 * S], 10, 8);
  leverOffset.add(makeMesh('ctrl_lever_arm', leverArmGeo, matMetal));
  leverArmGeo.dispose();

  const leverGripGeo = makeLatheProfile([
    [0, -0.048 * S], [0.019 * S, -0.048 * S], [0.022 * S, -0.036 * S],
    [0.022 * S, 0.036 * S], [0.019 * S, 0.048 * S], [0, 0.048 * S]
  ], 10);
  leverGripGeo.rotateZ(-Math.PI * 0.5);
  const leverGrip = markNamedPart(makeMesh('ctrl_lever_grip', leverGripGeo, matEstop));
  leverGrip.position.set(0.072 * S, 0.175 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Top lifting eye-bolts (top_down detail)
  const eyeRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const ring = makeMesh(`ctrl_lift_eye_${sx > 0 ? 'l' : 'r'}`, eyeRingGeo, matMetal);
    ring.position.set(sx * (L.boxW * 0.40), L.topDeckY + 0.018 * S, -0.02 * S);
    animGroup.add(ring);
  }
  eyeRingGeo.dispose();

  // Structure toggle: Top industrial strobe beacon + protective cage + side conduit manifold
  if (hasTopBeacon) {
    const beaconX = L.boxW * 0.24;
    const beaconZ = -0.02 * S;
    const bBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.024 * S],
      [L.rBeacon * 0.96, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const bBase = markNamedPart(makeMesh('ctrl_beacon_base', bBaseGeo, matTrim));
    bBase.position.set(beaconX, L.topDeckY - 0.006 * S, beaconZ);
    animGroup.add(bBase);
    bBaseGeo.dispose();

    const bDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.88, 0.068 * S],
      [L.rBeacon * 0.72, 0.104 * S], [L.rBeacon * 0.36, 0.122 * S], [0, 0.126 * S]
    ], 14);
    const bDome = markNamedPart(makeMesh('ctrl_beacon_dome', bDomeGeo, matBeacon, false));
    bDome.position.set(beaconX, L.topDeckY + 0.032 * S, beaconZ);
    animGroup.add(bDome);
    bDomeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.06, 0.006 * S, 6, 16);
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('ctrl_beacon_cage_ring', cageRingGeo, matMetal);
    cageRing.position.set(beaconX, L.topDeckY + 0.092 * S, beaconZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2;
      const cx = beaconX + Math.cos(ang) * L.rBeacon * 1.06;
      const cz = beaconZ + Math.sin(ang) * L.rBeacon * 1.06;
      makeStrutBetween(
        `ctrl_beacon_cage_bar_${ci + 1}`,
        [cx, L.topDeckY + 0.020 * S, cz],
        [cx, L.topDeckY + 0.155 * S, cz],
        0.005 * S,
        matMetal,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Asymmetric left-side steel conduit manifold sweeping down from top deck
    const glandGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.026 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const gland = makeMesh('ctrl_conduit_gland', glandGeo, matMetal);
    gland.position.set(-L.boxW * 0.28, L.topDeckY - 0.006 * S, -0.04 * S);
    animGroup.add(gland);
    glandGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [-L.boxW * 0.28, L.topDeckY + 0.032 * S, -0.04 * S],
      [-L.boxW * 0.28, L.topDeckY + 0.11 * S, -0.04 * S],
      [-L.boxW * 0.5 - 0.042 * S, L.topDeckY + 0.11 * S, -0.04 * S],
      [-L.boxW * 0.5 - 0.042 * S, L.cabCenterY + 0.14 * S, -0.04 * S],
      [-L.boxW * 0.5 + 0.010 * S, L.cabCenterY + 0.14 * S, -0.04 * S]
    ], 0.017 * S, 18, 8);
    animGroup.add(markNamedPart(makeMesh('ctrl_side_conduit', conduitGeo, matTrim)));
    conduitGeo.dispose();
  }

  // Articulated Front Access Door (door_l_pivot at -X front hinge edge; opens outward via negative Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.boxW * 0.5 + 0.012 * S, L.cabCenterY, L.boxD * 0.5], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorT, 0.012 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('ctrl_front_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Recessed LCD telemetry screen bay (upper-left of front door)
  const screenW = L.doorW * 0.46;
  const screenH = 0.20 * S;
  const screenX = L.doorW * 0.29;
  const screenY = L.doorH * 0.24;
  const screenBayD = 0.026 * S;
  const screenBayGeo = makeRecessedPanel(screenW, screenH, screenBayD, 0.018 * S, 0.014 * S, 0.005 * S, { face: '+z' });
  const screenBay = markNamedPart(makeMesh('ctrl_screen_bezel', screenBayGeo, matTrim));
  screenBay.position.set(screenX, screenY, L.doorT + screenBayD * 0.5 - 0.004 * S);
  doorOffset.add(screenBay);
  screenBayGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_ctrl_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3A52';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SYS: ONLINE', 18, 40, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('480.2 V', 18, 92, w - 36);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 18; px <= w - 18; px += 12) {
      const py = 142 + Math.sin(px * 0.08) * 20;
      if (px === 18) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.20, metalness: 0.05,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.20
  });
  mountSurfaceDecal('ctrl_screen_display', screenBay, matScreenDecal, [screenW - 0.042 * S, screenH - 0.042 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.003 * S,
    parent: doorOffset
  });

  const glassPaneGeo = makeRoundedBox(screenW - 0.036 * S, screenH - 0.036 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const glassPane = makeMesh('ctrl_screen_glass', glassPaneGeo, matGlass, false);
  glassPane.position.set(screenX, screenY, L.doorT + screenBayD - 0.006 * S);
  doorOffset.add(glassPane);
  glassPaneGeo.dispose();

  // Analog pressure/voltage circular dial gauge (upper-right of front door)
  const gaugeX = L.doorW * 0.74;
  const gaugeY = L.doorH * 0.24;
  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 16);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('ctrl_analog_gauge', gaugeBodyGeo, matMetal));
  gaugeBody.position.set(gaugeX, gaugeY, L.doorT - 0.004 * S);
  doorOffset.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_ctrl_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.65); ctx2d.stroke();
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.75, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });
  mountSurfaceDecal('ctrl_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  // Emergency Stop (E-Stop) mushroom button & shroud (mid-right)
  const estopX = L.doorW * 0.74;
  const estopY = -L.doorH * 0.04;
  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const shroud = makeMesh('ctrl_estop_shroud', shroudGeo, matShroud);
  shroud.position.set(estopX, estopY, L.doorT + 0.008 * S);
  doorOffset.add(shroud);
  shroudGeo.dispose();

  const estopGeo = makeLatheProfile([
    [0, 0], [L.rEstop * 0.48, 0], [L.rEstop * 0.48, 0.024 * S],
    [L.rEstop, 0.028 * S], [L.rEstop, 0.044 * S], [L.rEstop * 0.75, 0.054 * S], [0, 0.056 * S]
  ], 14);
  estopGeo.rotateX(Math.PI * 0.5);
  const estop = markNamedPart(makeMesh('ctrl_estop_button', estopGeo, matEstop));
  estop.position.set(estopX, estopY, L.doorT + 0.014 * S);
  doorOffset.add(estop);
  estopGeo.dispose();

  // Pilot indicator LEDs & tactile pushbuttons (mid-left)
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.25, 0], [L.rLed * 1.25, 0.014 * S], [L.rLed * 0.95, 0.018 * S], [0, 0.018 * S]
  ], 10);
  ledBezelGeo.rotateX(Math.PI * 0.5);
  const ledLensGeo = new THREE.SphereGeometry(L.rLed * 0.86, 10, 8);
  const ledStartX = L.doorW * 0.16;
  const ledStepX = L.doorW * 0.13;
  for (let li = 0; li < 3; li++) {
    const lx = ledStartX + li * ledStepX;
    const ly = -L.doorH * 0.01;
    const bez = makeMesh(`ctrl_led_bezel_${li + 1}`, ledBezelGeo, matMetal);
    bez.position.set(lx, ly, L.doorT - 0.002 * S);
    doorOffset.add(bez);
    const lensMat = li === 0 ? matLedGreen : (li === 1 ? matBeacon : matEstop);
    const lens = makeMesh(`ctrl_led_lens_${li + 1}`, ledLensGeo, lensMat, false);
    lens.position.set(lx, ly, L.doorT + 0.015 * S);
    doorOffset.add(lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  // Quarter-turn chrome cam latch on right edge of door
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const latch = markNamedPart(makeMesh('ctrl_door_latch', latchGeo, matMetal));
  latch.position.set(L.doorW - 0.036 * S, -L.doorH * 0.24, L.doorT + 0.010 * S);
  doorOffset.add(latch);
  latchGeo.dispose();

  // Lower front yellow/black hazard warning stencil decal
  const matHazardDecal = makeCanvasDecal('mat_ctrl_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2026';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 18, h); ctx2d.lineTo(sx - 36, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(28, 16, w - 56, h - 32);
    ctx2d.strokeStyle = '#E8B630';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 20, w - 64, h - 40);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION // 480V', w * 0.5, h * 0.62, w - 84);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('ctrl_front_hazard_sign', doorMesh, matHazardDecal, [L.doorW * 0.72, 0.13 * S], {
    face: '+z',
    offsetUV: [-0.02 * S, -L.doorH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Strongly-bound sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.cabCenterY - 0.04 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_top', animGroup, [-L.boxW * 0.28, L.topDeckY, -0.04 * S], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_control_box_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_control_box_door',
    type: 'box',
    parentNode: doorOffset,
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