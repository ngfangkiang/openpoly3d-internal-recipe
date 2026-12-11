// Asset: steel_control_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Industrial steel electrical control cabinet with hinged door, DIN-rail breakers, analog gauge, E-stop, rotary disconnect, and conduit pipes.

export const meta = {
  id: 'steel_control_box',
  name: 'Steel Control Box',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['industrial', 'steel', 'control_box', 'electrical', 'cabinet', 'switch', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed breaker bay for fuses, keycards, or diagnostic modules',
    top_stack: 'Top hood surface for stacking toolboxes, clipboards, or warning beacons',
    pipe_port_1: 'Top conduit compression port for routing external cables or pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_gray',
      options: ['industrial_gray', 'hazard_yellow', 'military_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasConduitPipes: {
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
      label: 'Factory Gray Control Box',
      values: { colorway: 'industrial_gray', accentColor: '', boxHeight: 0.86, hasConduitPipes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Junction Box',
      values: { colorway: 'military_olive', accentColor: '', boxHeight: 0.68, hasConduitPipes: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Hazard Switchgear',
      values: { colorway: 'hazard_yellow', accentColor: '', boxHeight: 1.08, hasConduitPipes: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Telemetry Box',
      values: { colorway: 'industrial_gray', accentColor: '#00E5FF', boxHeight: 0.90, hasConduitPipes: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Service-Open Hazard Panel',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', boxHeight: 0.82, hasConduitPipes: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_circuit_breaker_panel',
    'heavy_emergency_pull_lever',
    'armored_cable_conduit_junction',
    'analog_pressure_gauge_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_gray', 'hazard_yellow', 'military_olive'], 'industrial_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.68, 1.08, 0.86);
  const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasConduitPipes, openAmount, nightMode, scale: scaleVal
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
    industrial_gray: {
      steel: '#7E8A97',
      frame: '#343C46',
      hardware: '#B8C4D0',
      hazard: '#E8B931',
      estop: '#D9383A',
      copper: '#C67B42',
      wireA: '#2F6FD6',
      wireB: '#D95338',
      led: '#00E5FF',
      runLed: '#3FB950',
      warnLed: '#FF9E2C'
    },
    hazard_yellow: {
      steel: '#D9A426',
      frame: '#2C323B',
      hardware: '#A9B5C2',
      hazard: '#2C323B',
      estop: '#D9383A',
      copper: '#C67B42',
      wireA: '#2F6FD6',
      wireB: '#3FB950',
      led: '#FF9E2C',
      runLed: '#3FB950',
      warnLed: '#FF4B4B'
    },
    military_olive: {
      steel: '#5A6E56',
      frame: '#2F3733',
      hardware: '#B4BEC6',
      hazard: '#D4A24C',
      estop: '#C93B4B',
      copper: '#B8733F',
      wireA: '#D4A24C',
      wireB: '#C93B4B',
      led: '#3FB950',
      runLed: '#00E5FF',
      warnLed: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_gray;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.055 * S;
  const boxW = 0.62 * S;
  const boxH = boxHeight * S;
  const boxD = 0.34 * S;
  const bodyCenterY = footH + boxH * 0.5;
  const hoodH = 0.036 * S;
  const hoodTopY = footH + boxH + hoodH;
  const doorW = boxW - 0.036 * S;
  const doorH = boxH - 0.040 * S;
  const doorThick = 0.034 * S;
  const doorHingeX = -boxW * 0.5 + 0.018 * S;
  const doorHingeZ = boxD * 0.5 + 0.008 * S;
  const rGauge = 0.088 * S;
  const rEstop = 0.034 * S;
  const rLamp = 0.020 * S;
  const rPipe = 0.022 * S;
  const rBeacon = 0.044 * S;

  const L = strictLayout({
    S, footH, boxW, boxH, boxD, bodyCenterY, hoodH, hoodTopY,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    rGauge, rEstop, rLamp, rPipe, rBeacon
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matSteel = makeMat('mat_ctrl_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.42,
    metalness: 0.40,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_ctrl_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.76,
    metalness: 0.10,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_ctrl_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHazard = makeMat('mat_ctrl_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.14
  });
  const matEstop = makeMat('mat_ctrl_estop', 'cloth_accent', {
    color: pal.estop,
    roughness: 0.34,
    metalness: 0.06
  });
  const matCopper = makeMat('mat_ctrl_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWireA = makeMat('mat_ctrl_wire_a', 'cloth_accent', {
    color: pal.wireA,
    roughness: 0.68,
    metalness: 0.04
  });
  const matWireB = makeMat('mat_ctrl_wire_b', 'cloth_accent', {
    color: pal.wireB,
    roughness: 0.68,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_ctrl_glass', 'glass_clear', {
    color: '#A9DFF8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLedPrimary = makeMat('mat_ctrl_led_primary', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedRun = makeMat('mat_ctrl_led_run', 'emissive_core', {
    color: pal.runLed,
    roughness: 0.16,
    metalness: 0.08,
    emissive: pal.runLed,
    emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.runLed,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.runLed,
    nightEmissiveIntensity: 1.25
  });
  const matLedWarn = makeMat('mat_ctrl_led_warn', 'emissive_core', {
    color: pal.warnLed,
    roughness: 0.16,
    metalness: 0.08,
    emissive: pal.warnLed,
    emissiveIntensity: nightMode ? 1.30 : 0.18,
    dayEmissive: pal.warnLed,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.warnLed,
    nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_gray;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ctrl_steel) matByName.mat_ctrl_steel.color.set(p.steel);
    if (matByName.mat_ctrl_frame) matByName.mat_ctrl_frame.color.set(p.frame);
    if (matByName.mat_ctrl_hardware) matByName.mat_ctrl_hardware.color.set(p.hardware);
    if (matByName.mat_ctrl_hazard) matByName.mat_ctrl_hazard.color.set(p.hazard);
    if (matByName.mat_ctrl_estop) matByName.mat_ctrl_estop.color.set(p.estop);
    if (matByName.mat_ctrl_wire_a) matByName.mat_ctrl_wire_a.color.set(p.wireA);
    if (matByName.mat_ctrl_wire_b) matByName.mat_ctrl_wire_b.color.set(p.wireB);
    if (matByName.mat_ctrl_led_primary) {
      matByName.mat_ctrl_led_primary.color.set(lHex);
      setDayEmissive(matByName.mat_ctrl_led_primary, lHex, 0.25);
      setNightEmissive(matByName.mat_ctrl_led_primary, lHex, 1.55);
    }
    if (matByName.mat_ctrl_led_run) {
      matByName.mat_ctrl_led_run.color.set(p.runLed);
      setDayEmissive(matByName.mat_ctrl_led_run, p.runLed, 0.22);
      setNightEmissive(matByName.mat_ctrl_led_run, p.runLed, 1.25);
    }
    if (matByName.mat_ctrl_led_warn) {
      matByName.mat_ctrl_led_warn.color.set(p.warnLed);
      setDayEmissive(matByName.mat_ctrl_led_warn, p.warnLed, 0.18);
      setNightEmissive(matByName.mat_ctrl_led_warn, p.warnLed, 1.30);
    }
  });

  // 1. Primary Enclosure (hollow +Z bay) & Grounded Pedestal Feet
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.044 * S, L.boxD * 0.68, 0.016 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('control_box_body', bodyGeo, matSteel));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.94, L.footH * 0.55, L.boxD * 0.90, 0.010 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('control_box_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH * 0.72, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.012 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFrame);
      foot.position.set(sx * (L.boxW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Top Rain-Hood Cap
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.036 * S, L.hoodH, L.boxD + 0.044 * S, 0.012 * S, 2, smooth));
  const hoodMesh = markNamedPart(makeMesh('top_rain_hood', hoodGeo, matSteel));
  hoodMesh.position.set(0, L.footH + L.boxH + L.hoodH * 0.42, 0.014 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // Rear Wall-Mount Flanges, Cooling Louver Fins & Grounding Lug (back_34 polish)
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.064 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ear = makeMesh(`back_mount_ear_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, earGeo, matHardware);
      ear.position.set(sx * (L.boxW * 0.5 + 0.016 * S), L.bodyCenterY + sy * (L.boxH * 0.36), -L.boxD * 0.5 + 0.014 * S);
      animGroup.add(ear);

      const bolt = makeMesh(`back_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matFrame);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.boxW * 0.5 + 0.028 * S), L.bodyCenterY + sy * (L.boxH * 0.36), -L.boxD * 0.5 - 0.002 * S);
      animGroup.add(bolt);
    }
  }
  earGeo.dispose();
  boltGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.68, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`rear_cooling_fin_${i + 1}`, finGeo, matFrame);
    const fy = L.bodyCenterY - L.boxH * 0.24 + i * (L.boxH * 0.095);
    fin.position.set(0, fy, -L.boxD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const groundLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const groundLug = makeMesh('rear_ground_lug', groundLugGeo, matCopper);
  groundLug.position.set(L.boxW * 0.32, L.footH + 0.08 * S, -L.boxD * 0.5 - 0.008 * S);
  animGroup.add(groundLug);
  groundLugGeo.dispose();

  // 2. Recessed Interior Breaker Bay (visible when openAmount > 0)
  const bayBackZ = L.boxD * 0.5 - L.boxD * 0.68 + 0.014 * S;
  const subplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.78, L.boxH * 0.80, 0.016 * S, 0.005 * S, 1, 2.8));
  const subplate = markNamedPart(makeMesh('interior_backplate', subplateGeo, matFrame));
  subplate.position.set(0, L.bodyCenterY, bayBackZ);
  animGroup.add(subplate);
  subplateGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.70, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const railTopY = L.bodyCenterY + L.boxH * 0.16;
  const railBotY = L.bodyCenterY - L.boxH * 0.14;
  for (const [rName, ry] of [['din_rail_top', railTopY], ['din_rail_bot', railBotY]]) {
    const rail = makeMesh(rName, railGeo, matHardware);
    rail.position.set(0, ry, bayBackZ + 0.016 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const breakerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.062 * S, 0.007 * S, 1, 2.8));
  const breakerSwitchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.028 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const bx = (-1.5 + i) * 0.092 * S;
    const brk = makeMesh(`circuit_breaker_${i + 1}`, breakerBodyGeo, matSteel);
    brk.position.set(bx, railTopY, bayBackZ + 0.052 * S);
    animGroup.add(brk);

    const sw = makeMesh(`breaker_toggle_${i + 1}`, breakerSwitchGeo, i === 0 ? matEstop : matHazard);
    sw.position.set(bx, railTopY + 0.010 * S, bayBackZ + 0.088 * S);
    sw.rotation.x = i % 2 === 0 ? -0.35 : 0.35;
    animGroup.add(sw);
  }
  breakerBodyGeo.dispose();
  breakerSwitchGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.boxH * 0.24, 0.014 * S, 0.003 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const bus = makeMesh(`copper_busbar_${i + 1}`, busbarGeo, matCopper);
    bus.position.set((-1 + i) * 0.075 * S - 0.08 * S, railBotY, bayBackZ + 0.034 * S);
    animGroup.add(bus);
  }
  busbarGeo.dispose();

  const wirePathA = [
    [-0.14 * S, railTopY - 0.055 * S, bayBackZ + 0.042 * S],
    [-0.15 * S, L.bodyCenterY + 0.01 * S, bayBackZ + 0.062 * S],
    [-0.08 * S, railBotY + 0.055 * S, bayBackZ + 0.044 * S]
  ];
  const wirePathB = [
    [0.05 * S, railTopY - 0.055 * S, bayBackZ + 0.042 * S],
    [0.14 * S, L.bodyCenterY - 0.01 * S, bayBackZ + 0.068 * S],
    [0.12 * S, railBotY - 0.02 * S, bayBackZ + 0.044 * S]
  ];
  const wireGeoA = makeTaperedTube(wirePathA, 0.011 * S, 12, 8);
  const wireGeoB = makeTaperedTube(wirePathB, 0.011 * S, 12, 8);
  animGroup.add(makeMesh('interior_wire_harness_a', wireGeoA, matWireA));
  animGroup.add(makeMesh('interior_wire_harness_b', wireGeoB, matWireB));
  wireGeoA.dispose();
  wireGeoB.dispose();

  // 3. Side Rotary Disconnect Lever (asymmetric focal hardware on +X side)
  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.12 * S, 0.009 * S, 2, smooth));
  const shroudMesh = markNamedPart(makeMesh('disconnect_shroud', shroudGeo, matFrame));
  shroudMesh.position.set(L.boxW * 0.5 + 0.012 * S, L.bodyCenterY + L.boxH * 0.10, 0.02 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.boxW * 0.5 + 0.032 * S, L.bodyCenterY + L.boxH * 0.10, 0.02 * S], {
    role: 'disconnect_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 60] }
  }));
  const leverHubGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.036 * S, 12);
  const leverHub = makeMesh('disconnect_hub', leverHubGeo, matHardware);
  leverHub.rotation.z = Math.PI * 0.5;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.135 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const leverArm = makeMesh('disconnect_arm', leverArmGeo, matHardware);
  leverArm.position.set(0.018 * S, 0.062 * S, 0);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.038 * S, 0.009 * S, 2, 2.4));
  const leverGrip = makeMesh('disconnect_grip', leverGripGeo, matEstop);
  leverGrip.position.set(0.020 * S, 0.132 * S, 0);
  leverPivot.add(leverGrip);
  leverGripGeo.dispose();

  // 4. Optional Top Conduit Pipes & Status Beacon (structure knob)
  if (hasConduitPipes) {
    const glandGeo = new THREE.CylinderGeometry(L.rPipe * 1.48, L.rPipe * 1.62, 0.042 * S, 10);
    for (const [idx, px] of [[1, 0.11 * S], [2, 0.21 * S]]) {
      const gland = makeMesh(`conduit_gland_${idx}`, glandGeo, matHardware);
      gland.position.set(px, L.hoodTopY + 0.012 * S, -0.02 * S);
      animGroup.add(gland);

      const pipePts = [
        [px, L.hoodTopY + 0.020 * S, -0.02 * S],
        [px, L.hoodTopY + (0.14 + idx * 0.035) * S, -0.02 * S],
        [px, L.hoodTopY + (0.19 + idx * 0.035) * S, -0.08 * S],
        [px, L.hoodTopY + (0.19 + idx * 0.035) * S, -L.boxD * 0.52]
      ];
      const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 16, 10);
      animGroup.add(markNamedPart(makeMesh(`conduit_pipe_${idx}`, pipeGeo, matHardware)));
      pipeGeo.dispose();
    }
    glandGeo.dispose();

    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.28, 0.038 * S, 14);
    const beaconBase = makeMesh('top_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-0.16 * S, L.hoodTopY + 0.016 * S, 0.02 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.56, 0.068 * S, 12);
    const beaconCore = makeMesh('top_beacon_core', beaconCoreGeo, matLedPrimary, false);
    beaconCore.position.set(-0.16 * S, L.hoodTopY + 0.062 * S, 0.02 * S);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const domePairs = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon, 0.062 * S],
      [L.rBeacon * 0.82, 0.095 * S],
      [L.rBeacon * 0.42, 0.112 * S],
      [0, 0.116 * S]
    ];
    const beaconDomeGeo = makeLatheProfile(domePairs, 16);
    const beaconDome = markNamedPart(makeMesh('top_beacon_dome', beaconDomeGeo, matGlass, false));
    beaconDome.position.set(-0.16 * S, L.hoodTopY + 0.032 * S, 0.02 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();
  }

  // 5. Hinged Front Steel Door (door_l_pivot at -X edge, swings outward +Z via negative Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const doorCenterX = L.doorW * 0.5;
  const doorFrontZ = L.doorThick * 0.5;

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.011 * S, 2, smooth));
  const doorMesh = markNamedPart(makeMesh('control_box_door', doorGeo, matSteel));
  doorMesh.position.set(doorCenterX, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const gasketGeo = makeRoundedBox(L.doorW * 0.94, L.doorH * 0.94, 0.012 * S, 0.006 * S, 1, 2.8);
  const gasketMesh = makeMesh('door_inner_gasket', gasketGeo, matFrame);
  gasketMesh.position.set(doorCenterX, 0, -L.doorThick * 0.5 - 0.002 * S);
  doorOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Heavy-Duty Barrel Hinges along -X pivot axis
  const knuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  for (const [hName, hy] of [['hinge_knuckle_top', L.doorH * 0.30], ['hinge_knuckle_bot', -L.doorH * 0.30]]) {
    const knuckle = makeMesh(hName, knuckleGeo, matHardware);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Quarter-Turn Cam Latch Handle on +X door edge
  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.115 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matFrame));
  latchPlate.position.set(L.doorW - 0.048 * S, -0.02 * S, doorFrontZ + 0.006 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.026 * S, 0.005 * S, 1, 2.6));
  const latchHandle = makeMesh('door_latch_handle', latchHandleGeo, matHardware);
  latchHandle.position.set(L.doorW - 0.048 * S, -0.02 * S, doorFrontZ + 0.024 * S);
  doorOffset.add(latchHandle);
  latchHandleGeo.dispose();

  // Analog Voltage Dial Gauge (upper-left of door)
  const gaugeX = doorCenterX - L.doorW * 0.20;
  const gaugeY = L.doorH * 0.24;
  const bezelPairs = [
    [0, 0],
    [L.rGauge * 1.14, 0],
    [L.rGauge * 1.14, 0.022 * S],
    [L.rGauge * 0.96, 0.032 * S],
    [L.rGauge * 0.92, 0.016 * S],
    [0, 0.016 * S]
  ];
  const bezelGeo = makeLatheProfile(bezelPairs, 20);
  const gaugeBezel = markNamedPart(makeMesh('analog_gauge_bezel', bezelGeo, matFrame));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(gaugeX, gaugeY, doorFrontZ - 0.004 * S);
  doorOffset.add(gaugeBezel);
  bezelGeo.dispose();

  const gaugeFaceGeo = new THREE.CylinderGeometry(L.rGauge * 0.92, L.rGauge * 0.92, 0.010 * S, 20);
  const gaugeFaceHost = makeMesh('analog_gauge_face', gaugeFaceGeo, matHardware);
  gaugeFaceHost.rotation.x = Math.PI * 0.5;
  gaugeFaceHost.position.set(gaugeX, gaugeY, doorFrontZ + 0.014 * S);
  doorOffset.add(gaugeFaceHost);
  gaugeFaceGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_ctrl_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F3EFE6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2C323B';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    for (let t = 0; t <= 10; t++) {
      const ang = Math.PI * 0.78 + (t / 10) * Math.PI * 1.44;
      ctx2d.strokeStyle = t >= 8 ? '#D9383A' : '#2C323B';
      ctx2d.lineWidth = t % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * rad * 0.72, cy + Math.sin(ang) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.90, cy + Math.sin(ang) * rad * 0.90);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2C323B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('440V AC', cx, cy + rad * 0.46, w * 0.60);
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2C323B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.36,
    metalness: 0.05,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.04,
    nightEmissive: '#A9DFF8',
    nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('analog_gauge_dial', gaugeFaceHost, matDialDecal, [L.rGauge * 1.70, L.rGauge * 1.70], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.94, L.rGauge * 0.94, 0.008 * S, 20);
  const gaugeGlass = makeMesh('analog_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(gaugeX, gaugeY, doorFrontZ + 0.026 * S);
  doorOffset.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 3 Pilot Indicator Lamps (upper-right of door)
  const lampBezelGeo = new THREE.CylinderGeometry(L.rLamp * 1.28, L.rLamp * 1.38, 0.018 * S, 12);
  const lampLensGeo = new THREE.SphereGeometry(L.rLamp * 0.95, 12, 8);
  const lampSpecs = [
    ['lamp_pwr', matLedPrimary, L.doorH * 0.32],
    ['lamp_run', matLedRun, L.doorH * 0.23],
    ['lamp_warn', matLedWarn, L.doorH * 0.14]
  ];
  const lampX = doorCenterX + L.doorW * 0.18;
  for (const [lName, lMat, ly] of lampSpecs) {
    const lb = makeMesh(`${lName}_bezel`, lampBezelGeo, matHardware);
    lb.rotation.x = Math.PI * 0.5;
    lb.position.set(lampX, ly, doorFrontZ + 0.006 * S);
    doorOffset.add(lb);

    const ll = makeMesh(`${lName}_lens`, lampLensGeo, lMat, false);
    ll.scale.set(1, 1, 0.65);
    ll.position.set(lampX, ly, doorFrontZ + 0.014 * S);
    doorOffset.add(ll);
  }
  lampBezelGeo.dispose();
  lampLensGeo.dispose();

  // Emergency Stop Mushroom Button (mid-left of door)
  const estopX = doorCenterX - L.doorW * 0.18;
  const estopY = -L.doorH * 0.04;
  const collarPts = [
    [-0.048 * S, 0.024 * S], [-0.024 * S, 0.048 * S],
    [0.024 * S, 0.048 * S], [0.048 * S, 0.024 * S],
    [0.048 * S, -0.024 * S], [0.024 * S, -0.048 * S],
    [-0.024 * S, -0.048 * S], [-0.048 * S, -0.024 * S]
  ];
  const estopCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
  const estopCollar = markNamedPart(makeMesh('estop_collar', estopCollarGeo, matHazard));
  estopCollar.position.set(estopX, estopY, doorFrontZ + 0.005 * S);
  doorOffset.add(estopCollar);
  estopCollarGeo.dispose();

  const estopStemGeo = new THREE.CylinderGeometry(L.rEstop * 0.52, L.rEstop * 0.58, 0.024 * S, 12);
  const estopStem = makeMesh('estop_stem', estopStemGeo, matFrame);
  estopStem.rotation.x = Math.PI * 0.5;
  estopStem.position.set(estopX, estopY, doorFrontZ + 0.020 * S);
  doorOffset.add(estopStem);
  estopStemGeo.dispose();

  const estopCapPairs = [
    [0, 0],
    [L.rEstop * 0.92, 0],
    [L.rEstop * 1.06, 0.012 * S],
    [L.rEstop * 0.88, 0.024 * S],
    [0, 0.028 * S]
  ];
  const estopCapGeo = makeLatheProfile(estopCapPairs, 16);
  const estopCap = markNamedPart(makeMesh('estop_button', estopCapGeo, matEstop));
  estopCap.rotation.x = Math.PI * 0.5;
  estopCap.position.set(estopX, estopY, doorFrontZ + 0.026 * S);
  doorOffset.add(estopCap);
  estopCapGeo.dispose();

  // Tactile Selector Toggle Switch (mid-right of door)
  const selBaseGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.016 * S, 12);
  const selBase = makeMesh('selector_switch_base', selBaseGeo, matHardware);
  selBase.rotation.x = Math.PI * 0.5;
  selBase.position.set(doorCenterX + L.doorW * 0.08, estopY, doorFrontZ + 0.006 * S);
  doorOffset.add(selBase);
  selBaseGeo.dispose();

  const selKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  const selKnob = makeMesh('selector_switch_knob', selKnobGeo, matFrame);
  selKnob.position.set(doorCenterX + L.doorW * 0.08, estopY, doorFrontZ + 0.020 * S);
  selKnob.rotation.z = -0.45;
  doorOffset.add(selKnob);
  selKnobGeo.dispose();

  // High-Voltage Hazard & Spec Stencil Decal (lower door face)
  const matHazardDecal = makeCanvasDecal('mat_ctrl_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx + 18 - h * 0.25, 22);
      ctx2d.lineTo(sx - h * 0.25, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION 440V', w * 0.5, h * 0.56, w - 40);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOCKOUT BEFORE SERVICE', w * 0.5, h * 0.82, w - 40);
  }, { width: 320, height: 140, roughness: 0.44, metalness: 0.08 });

  mountSurfaceDecal('door_hazard_plate', doorMesh, matHazardDecal, [L.doorW * 0.68, L.doorH * 0.22], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.29],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY - L.boxH * 0.05, bayBackZ + 0.085 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hoodTopY, 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('pipe_port_1', animGroup, [0.16 * S, L.hoodTopY + 0.02 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_control_box_body',
    type: 'box',
    parentNode: animGroup,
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