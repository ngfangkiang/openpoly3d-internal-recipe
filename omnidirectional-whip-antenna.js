// Asset: omnidirectional_whip_antenna | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Grounded bottom-only whip mast with fold-down spring hinge

export const meta = {
  id: 'omnidirectional_whip_antenna',
  name: 'Omnidirectional Whip Antenna',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foldable_mast', 'comms_relay', 'customizable_colorway'],
  sceneTags: ['antenna', 'radio', 'comms', 'whip', 'retro_tech', 'tactical', 'signal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top front deck of transceiver housing for small diagnostic tools or status beacons',
    slot_1: 'Side auxiliary mount port for external battery pack or signal repeater module',
    custom_rf_tip: 'Whip antenna tip corona node for RF pulse or warning strobe VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'arctic_survey', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.4,
      min: 1.0,
      max: 2.0,
      step: 0.1
    },
    hasGroundPlane: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAngle: {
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
      label: 'Field Tactical Whip',
      values: { colorway: 'tactical_olive', accentColor: '', mastHeight: 1.4, hasGroundPlane: true, foldAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Compact Mast',
      values: { colorway: 'tactical_olive', accentColor: '', mastHeight: 1.0, hasGroundPlane: false, foldAngle: 0.8, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'High-Gain Base Array',
      values: { colorway: 'hazard_amber', accentColor: '', mastHeight: 2.0, hasGroundPlane: true, foldAngle: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Relay',
      values: { colorway: 'arctic_survey', accentColor: '#00E5FF', mastHeight: 1.5, hasGroundPlane: true, foldAngle: 0.1, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Bare Whip',
      values: { colorway: 'arctic_survey', accentColor: '#FF9E2C', mastHeight: 1.7, hasGroundPlane: false, foldAngle: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'field_radio_transceiver',
    'portable_solar_battery_pack',
    'directional_yagi_antenna',
    'rugged_comms_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'arctic_survey', 'hazard_amber'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.0, 2.0, 1.4);
  const hasGroundPlane = options.hasGroundPlane !== undefined ? Boolean(options.hasGroundPlane) : true;
  const foldAngle = clamp(options.foldAngle, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasGroundPlane, foldAngle, nightMode, scale: scaleVal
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
    tactical_olive: {
      chassis: '#4C5B46',
      rubber: '#2B3036',
      ceramic: '#D8D3C8',
      steel: '#A8B3BE',
      brass: '#D4A24C',
      beacon: '#FF4B3E',
      screenBg: '#0E1F1A',
      screenFg: '#4BF2A1'
    },
    arctic_survey: {
      chassis: '#DCE4EC',
      rubber: '#343C46',
      ceramic: '#8FA4B8',
      steel: '#B8C4D0',
      brass: '#C99A44',
      beacon: '#00E5FF',
      screenBg: '#0C1B2A',
      screenFg: '#4AD8FF'
    },
    hazard_amber: {
      chassis: '#D98A2B',
      rubber: '#2A2D32',
      ceramic: '#E4DFD2',
      steel: '#9AA5B1',
      brass: '#E2B44C',
      beacon: '#FF9E2C',
      screenBg: '#1F160C',
      screenFg: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const footH = 0.032 * S;
  const plinthW = 0.42 * S;
  const plinthH = 0.068 * S;
  const plinthD = 0.36 * S;
  const plinthCenterY = footH + plinthH * 0.5;
  const plinthTopY = footH + plinthH;

  const boxW = 0.34 * S;
  const boxH = 0.24 * S;
  const boxD = 0.27 * S;
  const boxCenterY = plinthTopY + boxH * 0.5 - 0.008 * S;
  const boxTopY = plinthTopY + boxH - 0.008 * S;

  const panelW = 0.22 * S;
  const panelH = 0.125 * S;
  const panelD = 0.034 * S;
  const panelRecess = 0.013 * S;
  const panelZ = boxD * 0.5 + 0.011 * S;
  const panelY = boxCenterY + 0.022 * S;

  const collarH = 0.115 * S;
  const collarBaseY = boxTopY - 0.010 * S;
  const collarTopY = collarBaseY + collarH;
  const rCollarBase = 0.088 * S;
  const rCollarMid = 0.056 * S;
  const rCollarTop = 0.044 * S;
  const radialHubY = collarBaseY + collarH * 0.62;
  const radialLen = 0.36 * S;
  const rRadial = 0.009 * S;

  const hingeY = collarTopY + 0.036 * S;
  const rSpring = 0.032 * S;
  const springH = 0.105 * S;
  const mastLen = mastHeight * S;
  const coilCenterY = springH + mastLen * 0.34;
  const coilH = 0.13 * S;
  const rCoil = 0.028 * S;
  const rWhipBase = 0.017 * S;
  const rWhipMid = 0.012 * S;
  const rWhipTip = 0.0065 * S;
  const rBeacon = 0.026 * S;
  const mastTipY = springH + mastLen;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthCenterY, plinthTopY,
    boxW, boxH, boxD, boxCenterY, boxTopY,
    panelW, panelH, panelD, panelRecess, panelZ, panelY,
    collarH, collarBaseY, collarTopY, rCollarBase, rCollarMid, rCollarTop,
    radialHubY, radialLen, rRadial,
    hingeY, rSpring, springH, mastLen, coilCenterY, coilH, rCoil,
    rWhipBase, rWhipMid, rWhipTip, rBeacon, mastTipY
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matChassis = makeMat('mat_antenna_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.48,
    metalness: 0.14,
    hdrMetalness: 0.28,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_antenna_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_antenna_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.42,
    metalness: 0.04
  });
  const matSteel = makeMat('mat_antenna_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_antenna_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_antenna_glass', 'glass_clear', {
    color: '#AEE4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_antenna_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTelemetryDecal = makeCanvasDecal('mat_antenna_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.screenFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.screenFg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('146.520 MHz', 26, 56, w - 52);

    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('OMNI-WHIP  SWR 1.1:1', 26, 92, w - 52);

    const bars = 12;
    for (let i = 0; i < bars; i++) {
      ctx2d.fillStyle = i < 9 ? pal.screenFg : '#FF9E2C';
      const bx = 26 + i * 36;
      const bh = 18 + i * 5;
      ctx2d.fillRect(bx, h - 26 - bh, 24, bh);
    }
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    dayEmissive: pal.screenFg,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.screenFg,
    nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_antenna_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -h; i < w + h; i += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 16, 0);
      ctx2d.lineTo(i + 16 - 24, 24);
      ctx2d.lineTo(i - 24, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('RF HAZARD · TX 50W', 22, 68, w - 44);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('50 OHM · OMNI 360 DEG', 22, 102, w - 44);
  }, { width: 320, height: 128, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_antenna_chassis) matByName.mat_antenna_chassis.color.set(p.chassis);
    if (matByName.mat_antenna_rubber) matByName.mat_antenna_rubber.color.set(p.rubber);
    if (matByName.mat_antenna_ceramic) matByName.mat_antenna_ceramic.color.set(p.ceramic);
    if (matByName.mat_antenna_steel) matByName.mat_antenna_steel.color.set(p.steel);
    if (matByName.mat_antenna_brass) matByName.mat_antenna_brass.color.set(p.brass);
    if (matByName.mat_antenna_beacon) {
      matByName.mat_antenna_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_antenna_beacon, bHex, 0.24);
      setNightEmissive(matByName.mat_antenna_beacon, bHex, 1.45);
    }
    if (matByName.mat_antenna_telemetry_decal) {
      setDayEmissive(matByName.mat_antenna_telemetry_decal, p.screenFg, 0.16);
      setNightEmissive(matByName.mat_antenna_telemetry_decal, p.screenFg, 0.85);
    }
  });

  // --- Base Plinth & Shock Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.92
  }));
  const plinthMesh = markNamedPart(makeMesh('antenna_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.010 * S, 0.072 * S, 0.012 * S, 2, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.052 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.046 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthD * 0.5 - 0.046 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  // --- Main Transceiver / Matching-Network Housing ---
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }));
  const housingMesh = markNamedPart(makeMesh('transceiver_housing', housingGeo, matChassis));
  housingMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  // --- Front Recessed SWR Telemetry Panel & Controls ---
  const panelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.016 * S, L.panelRecess, 0.006 * S, { upAxis: '+z' }));
  const panelMesh = markNamedPart(makeMesh('telemetry_panel_frame', panelGeo, matRubber));
  panelMesh.position.set(0, L.panelY, L.panelZ);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  mountSurfaceDecal('telemetry_swr_screen', panelMesh, matTelemetryDecal, [L.panelW - 0.040 * S, L.panelH - 0.040 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.panelRecess,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.panelW - 0.034 * S, L.panelH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('telemetry_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.panelY, L.panelZ + L.panelD * 0.5 - 0.004 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Rotary gain knob, toggle switch & front status LED below screen
  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const gainKnob = markNamedPart(makeMesh('gain_tuner_knob', knobGeo, matBrass));
  gainKnob.rotation.x = Math.PI * 0.5;
  gainKnob.position.set(-0.072 * S, L.boxCenterY - 0.068 * S, L.boxD * 0.5 - 0.004 * S);
  animGroup.add(gainKnob);
  knobGeo.dispose();

  const toggleGuardGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const toggleGuard = makeMesh('power_toggle_bezel', toggleGuardGeo, matSteel);
  toggleGuard.position.set(0.012 * S, L.boxCenterY - 0.068 * S, L.boxD * 0.5 + 0.004 * S);
  animGroup.add(toggleGuard);
  toggleGuardGeo.dispose();

  const toggleBat = makeStrutBetween(
    'power_toggle_switch',
    [0.012 * S, L.boxCenterY - 0.068 * S, L.boxD * 0.5 + 0.006 * S],
    [0.012 * S, L.boxCenterY - 0.056 * S, L.boxD * 0.5 + 0.028 * S],
    [0.005 * S, 0.0065 * S],
    matBrass,
    { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(toggleBat);

  const ledBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 10);
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0.078 * S, L.boxCenterY - 0.068 * S, L.boxD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCoreGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const ledCore = makeMesh('status_led_core', ledCoreGeo, matBeacon, false);
  ledCore.position.set(0.078 * S, L.boxCenterY - 0.068 * S, L.boxD * 0.5 + 0.009 * S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  // --- Rear Heatsink Fins & RF Hazard Plate (Back-3/4 Polish) ---
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.092 * S, 0.028 * S, 0.003 * S, 1, 2.4));
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`rear_heatsink_fin_${i + 3}`, finGeo, matSteel);
    fin.position.set(i * 0.044 * S, L.boxCenterY + 0.046 * S, -L.boxD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('rear_rf_hazard_plate', housingMesh, matHazardDecal, [0.19 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Side Protective Carry Handles ---
  for (const sx of [-1, 1]) {
    const xBase = sx * (L.boxW * 0.5 - 0.012 * S);
    const xOut = sx * (L.boxW * 0.5 + 0.036 * S);
    const handleGeo = makeTaperedTube([
      [xBase, L.boxCenterY + 0.065 * S, 0.068 * S],
      [xOut, L.boxCenterY + 0.065 * S, 0.062 * S],
      [xOut, L.boxCenterY + 0.065 * S, -0.062 * S],
      [xBase, L.boxCenterY + 0.065 * S, -0.068 * S]
    ], 0.011 * S, 16, 8);
    const handleMesh = makeMesh(`side_guard_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matSteel);
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }

  // --- Asymmetric External Coaxial Feed Cable & Bulkhead N-Connector ---
  const nPortGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0.014 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const nPort = markNamedPart(makeMesh('coax_bulkhead_connector', nPortGeo, matBrass));
  nPort.rotation.z = -Math.PI * 0.5;
  nPort.position.set(L.boxW * 0.5 - 0.006 * S, L.boxCenterY - 0.028 * S, -0.042 * S);
  animGroup.add(nPort);
  nPortGeo.dispose();

  const coaxGeo = makeTaperedTube([
    [L.boxW * 0.5 + 0.026 * S, L.boxCenterY - 0.028 * S, -0.042 * S],
    [L.boxW * 0.5 + 0.068 * S, L.boxCenterY + 0.015 * S, -0.055 * S],
    [L.boxW * 0.5 + 0.048 * S, L.boxTopY + 0.038 * S, -0.040 * S],
    [L.rCollarMid * 0.85, L.collarBaseY + L.collarH * 0.36, -0.015 * S]
  ], 0.011 * S, 20, 8);
  const coaxCable = markNamedPart(makeMesh('coax_feed_cable', coaxGeo, matRubber));
  animGroup.add(coaxCable);
  coaxGeo.dispose();

  // --- Top Feedpoint Turret Flange & Ribbed Ceramic Isolator ---
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollarBase, 0],
    [L.rCollarBase, 0.022 * S],
    [L.rCollarMid * 1.18, 0.032 * S],
    [L.rCollarMid * 1.18, 0.046 * S],
    [L.rCollarMid * 0.92, 0.052 * S],
    [L.rCollarMid * 1.14, 0.064 * S],
    [L.rCollarMid * 0.90, 0.074 * S],
    [L.rCollarMid * 1.08, 0.086 * S],
    [L.rCollarTop, 0.098 * S],
    [L.rCollarTop, L.collarH],
    [0, L.collarH]
  ], 18);
  const collarMesh = markNamedPart(makeMesh('feedpoint_isolator_collar', collarGeo, matCeramic));
  collarMesh.position.set(0, L.collarBaseY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangeRingGeo = makeLatheProfile([
    [0, 0], [L.rCollarBase * 1.08, 0], [L.rCollarBase * 1.08, 0.020 * S], [0, 0.020 * S]
  ], 16);
  const flangeRing = makeMesh('feedpoint_base_flange', flangeRingGeo, matSteel);
  flangeRing.position.set(0, L.collarBaseY, 0);
  animGroup.add(flangeRing);
  flangeRingGeo.dispose();

  const flangeBoltGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.012 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const fBolt = makeMesh(`flange_bolt_${i + 1}`, flangeBoltGeo, matBrass);
    fBolt.position.set(Math.cos(ang) * L.rCollarBase * 0.86, L.collarBaseY + 0.020 * S, Math.sin(ang) * L.rCollarBase * 0.86);
    animGroup.add(fBolt);
  }
  flangeBoltGeo.dispose();

  // --- Optional 4-Element Radial Ground-Plane Counterpoise (Structure Knob) ---
  if (hasGroundPlane) {
    const hubRingGeo = makeLatheProfile([
      [0, 0], [L.rCollarMid * 1.24, 0], [L.rCollarMid * 1.24, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const hubRing = markNamedPart(makeMesh('ground_plane_hub', hubRingGeo, matBrass));
    hubRing.position.set(0, L.radialHubY - 0.012 * S, 0);
    animGroup.add(hubRing);
    hubRingGeo.dispose();

    const tipBallGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const droopAng = 0.62;
    for (let i = 0; i < 4; i++) {
      const az = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const pStart = [dx * (L.rCollarMid * 1.05), L.radialHubY, dz * (L.rCollarMid * 1.05)];
      const pEnd = [
        dx * (L.rCollarMid * 1.05 + Math.cos(droopAng) * L.radialLen),
        L.radialHubY - Math.sin(droopAng) * L.radialLen,
        dz * (L.rCollarMid * 1.05 + Math.cos(droopAng) * L.radialLen)
      ];
      makeStrutBetween(`ground_plane_radial_${i + 1}`, pStart, pEnd, [L.rRadial, L.rRadial * 0.72], matSteel, {
        embed: 0.012 * S, radialSeg: 8, parent: animGroup
      });

      const tipBall = makeMesh(`radial_tip_weight_${i + 1}`, tipBallGeo, matBrass);
      tipBall.position.set(pEnd[0], pEnd[1], pEnd[2]);
      animGroup.add(tipBall);
    }
    tipBallGeo.dispose();
  }

  // --- Stationary Lower Hinge Clevis Yoke ---
  const clevisBaseGeo = makeRoundedBox(0.068 * S, 0.026 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  const clevisBase = makeMesh('mast_hinge_clevis_base', clevisBaseGeo, matSteel);
  clevisBase.position.set(0, L.collarTopY + 0.006 * S, 0);
  animGroup.add(clevisBase);
  clevisBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.044 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`mast_hinge_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
    cheek.position.set(sx * 0.026 * S, L.hingeY - 0.006 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.078 * S, 10);
  const hingePin = makeMesh('mast_hinge_pin', pinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, 0);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // --- Articulated Whip Mast Hinge (lever_pivot, Zeroed Rest Pose) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'mast_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-88, 12] },
    defaultOpenRatio: foldAngle
  }));
  const mastOffset = makeOffsetGroup(leverPivot, 'mast_fold_offset', { rot: [-foldAngle * 1.48, 0, 0] });

  // Upper knuckle tongue & helical shock spring
  const knuckleGeo = makeRoundedBox(0.034 * S, 0.036 * S, 0.038 * S, 0.007 * S, 1, 2.4);
  const knuckleMesh = makeMesh('mast_hinge_knuckle', knuckleGeo, matBrass);
  knuckleMesh.position.set(0, 0.010 * S, 0);
  mastOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const springCoreGeo = makeLatheProfile([
    [0, 0.014 * S], [0.018 * S, 0.014 * S], [0.016 * S, L.springH], [0, L.springH]
  ], 12);
  const springCore = makeMesh('shock_spring_damper_core', springCoreGeo, matRubber);
  mastOffset.add(springCore);
  springCoreGeo.dispose();

  const springCoilGeo = wrapRibbonOnSurface(L.rSpring, 0.022 * S, L.springH - 0.008 * S, {
    turns: 5.5, samples: 44, thickness: 0.009 * S, width: 0.010 * S, profile: 'round'
  });
  const springCoil = markNamedPart(makeMesh('shock_mount_spring', springCoilGeo, matSteel));
  mastOffset.add(springCoil);
  springCoilGeo.dispose();

  const springCapGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const springCap = makeMesh('shock_spring_top_cap', springCapGeo, matBrass);
  springCap.position.set(0, L.springH - 0.008 * S, 0);
  mastOffset.add(springCap);
  springCapGeo.dispose();

  // Tapered Omnidirectional Whip Rod (watertight lathe)
  const whipGeo = makeLatheProfile([
    [0, L.springH],
    [L.rWhipBase, L.springH],
    [L.rWhipBase * 0.92, L.coilCenterY - L.coilH * 0.5],
    [L.rWhipMid, L.coilCenterY + L.coilH * 0.5],
    [L.rWhipMid * 0.78, L.springH + L.mastLen * 0.72],
    [L.rWhipTip, L.mastTipY],
    [0, L.mastTipY]
  ], 14);
  const whipMesh = markNamedPart(makeMesh('whip_antenna_rod', whipGeo, matSteel));
  mastOffset.add(whipMesh);
  whipGeo.dispose();

  // Center-Loading RF Phasing Coil Assembly
  const coilGeo = makeLatheProfile([
    [0, 0],
    [L.rWhipBase * 1.15, 0],
    [L.rCoil, 0.018 * S],
    [L.rCoil * 0.92, 0.034 * S],
    [L.rCoil * 1.06, 0.050 * S],
    [L.rCoil * 0.92, 0.066 * S],
    [L.rCoil * 1.06, 0.082 * S],
    [L.rCoil * 0.92, 0.098 * S],
    [L.rCoil, L.coilH - 0.018 * S],
    [L.rWhipMid * 1.22, L.coilH],
    [0, L.coilH]
  ], 16);
  const loadingCoil = markNamedPart(makeMesh('center_loading_coil', coilGeo, matRubber));
  loadingCoil.position.set(0, L.coilCenterY - L.coilH * 0.5, 0);
  mastOffset.add(loadingCoil);
  coilGeo.dispose();

  const coilRingGeo = new THREE.TorusGeometry(L.rCoil * 0.96, 0.0045 * S, 6, 16);
  for (const [rIdx, ry] of [[1, -L.coilH * 0.38], [2, L.coilH * 0.38]]) {
    const cRing = makeMesh(`loading_coil_ring_${rIdx}`, coilRingGeo, matBrass);
    cRing.rotation.x = Math.PI * 0.5;
    cRing.position.set(0, L.coilCenterY + ry, 0);
    mastOffset.add(cRing);
  }
  coilRingGeo.dispose();

  // Top Corona Ball & Glowing RF Status Beacon
  const tipCollarGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.020 * S], [0, 0.020 * S]
  ], 12);
  const tipCollar = makeMesh('tip_beacon_collar', tipCollarGeo, matBrass);
  tipCollar.position.set(0, L.mastTipY - 0.016 * S, 0);
  mastOffset.add(tipCollar);
  tipCollarGeo.dispose();

  const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.68, 12, 10);
  const beaconCore = markNamedPart(makeMesh('rf_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, L.mastTipY + L.rBeacon * 0.55, 0);
  mastOffset.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 14, 10);
  const beaconDome = makeMesh('rf_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.mastTipY + L.rBeacon * 0.55, 0);
  mastOffset.add(beaconDome);
  beaconDomeGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('top_stack', animGroup, [0, L.boxTopY, 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.boxW * 0.5 - 0.012 * S, L.boxCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('custom_rf_tip', mastOffset, [0, L.mastTipY + L.rBeacon * 1.55, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, housingMesh, collarMesh], {
    name: 'col_antenna_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([springCoil, whipMesh, loadingCoil, beaconDome], {
    name: 'col_whip_mast',
    type: 'capsule',
    parentNode: mastOffset,
    axis: 'y',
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