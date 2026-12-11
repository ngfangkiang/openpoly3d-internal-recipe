// Asset: biometric_turnstile_gate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'biometric_turnstile_gate',
  name: 'Biometric Turnstile Gate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_gate', 'biometric_scanner', 'customizable_colorway'],
  sceneTags: ['security', 'turnstile', 'biometric', 'gate', 'scifi', 'office', 'metro', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left cabinet rear top deck mount for auxiliary security beacon or badge dock',
    slot_2: 'Right cabinet rear top deck mount for auxiliary terminal or intercom unit',
    interior_socket: 'Center walkway floor clearance anchor for pass-through trigger or status VFX',
    top_stack: 'Top center of overhead facial-scanner arch (or right deck when arch is disabled)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_chrome',
      options: ['brushed_chrome', 'obsidian_sec', 'clinical_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.60,
      max: 1.05,
      step: 0.05
    },
    hasOverheadArch: {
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
      label: 'Metro Security Gate',
      values: { colorway: 'brushed_chrome', accentColor: '', laneWidth: 0.75, hasOverheadArch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Profile Lane',
      values: { colorway: 'clinical_white', accentColor: '', laneWidth: 0.60, hasOverheadArch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'ADA Wide Access Portal',
      values: { colorway: 'obsidian_sec', accentColor: '#22E58A', laneWidth: 1.05, hasOverheadArch: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lockdown Terminal',
      values: { colorway: 'obsidian_sec', accentColor: '#00E5FF', laneWidth: 0.80, hasOverheadArch: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Lobby Barrier',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', laneWidth: 0.90, hasOverheadArch: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_biometric_keypad',
    'security_bollards_pair',
    'cctv_dome_camera',
    'metal_detector_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_chrome', 'obsidian_sec', 'clinical_white'], 'brushed_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 0.60, 1.05, 0.75);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, laneWidth, hasOverheadArch, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_chrome: { body: '#B8C4D0', trim: '#2E343D', metal: '#8C9AA8', floor: '#343A42', glass: '#8FD3F4', accent: '#00E5FF', alert: '#FF9E2C' },
    obsidian_sec:   { body: '#363D47', trim: '#1E232A', metal: '#7E8A98', floor: '#282D34', glass: '#68B8E8', accent: '#22E58A', alert: '#FF4B5C' },
    clinical_white: { body: '#E6ECF2', trim: '#3A424D', metal: '#9AA8B6', floor: '#424952', glass: '#9CE0FA', accent: '#2F80ED', alert: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_chrome;
  const accentHex = resolveHex(accentColor, pal.accent);
  const alertHex = pal.alert;

  const S = scaleVal;
  const laneW = laneWidth * S;
  const cabW = 0.28 * S;
  const cabH = 0.98 * S;
  const cabD = 1.28 * S;
  const cabCenterX = (laneW + cabW) * 0.5;
  const basePlateH = 0.026 * S;
  const totalW = laneW + cabW * 2 + 0.08 * S;
  const totalD = cabD + 0.14 * S;
  const hingeX = laneW * 0.5 - 0.008 * S;
  const hingeY = basePlateH + cabH * 0.52;
  const hingeZ = 0.04 * S;
  const wingW = laneW * 0.5 - 0.024 * S;
  const wingH = 0.64 * S;
  const wingThick = 0.018 * S;
  const rHinge = 0.026 * S;
  const archClearH = 2.08 * S;
  const archBeamH = 0.14 * S;
  const archZ = -0.18 * S;
  const archPostW = 0.095 * S;
  const archPostD = 0.135 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const L = strictLayout({
    S, laneW, cabW, cabH, cabD, cabCenterX, basePlateH, totalW, totalD,
    hingeX, hingeY, hingeZ, wingW, wingH, wingThick, rHinge,
    archClearH, archBeamH, archZ, archPostW, archPostD, smooth
  });

  const matBody = makeMat('mat_gate_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_gate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFloor = makeMat('mat_gate_floor', 'stone_mineral', {
    color: pal.floor, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_gate_emissive', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.32,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAlert = makeMat('mat_gate_alert', 'emissive_core', {
    color: alertHex, roughness: 0.18, metalness: 0.10,
    emissive: alertHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: alertHex, dayEmissiveIntensity: 0.22,
    nightEmissive: alertHex, nightEmissiveIntensity: 1.15
  });

  const matScannerUI = makeCanvasDecal('mat_scanner_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A56';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 5;
    for (const rRing of [58, 42, 26]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, rRing, 0.25, Math.PI * 1.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIOMETRIC ID', w * 0.5, h * 0.84, w - 36);
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matLaneArrow = makeCanvasDecal('mat_lane_arrow_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334458';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.78, h * 0.52);
    ctx2d.lineTo(w * 0.62, h * 0.52);
    ctx2d.lineTo(w * 0.62, h * 0.82);
    ctx2d.lineTo(w * 0.38, h * 0.82);
    ctx2d.lineTo(w * 0.38, h * 0.52);
    ctx2d.lineTo(w * 0.22, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 192, height: 192, roughness: 0.22, metalness: 0.10,
    transparent: false,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_chrome;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gate_body) matByName.mat_gate_body.color.set(p.body);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_metal) matByName.mat_gate_metal.color.set(p.metal);
    if (matByName.mat_gate_floor) matByName.mat_gate_floor.color.set(p.floor);
    if (matByName.mat_gate_glass) matByName.mat_gate_glass.color.set(p.glass);
    if (matByName.mat_gate_emissive) {
      matByName.mat_gate_emissive.color.set(aHex);
      setDayEmissive(matByName.mat_gate_emissive, aHex, 0.32);
      setNightEmissive(matByName.mat_gate_emissive, aHex, 1.45);
    }
    if (matByName.mat_gate_alert) {
      matByName.mat_gate_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_gate_alert, p.alert, 0.22);
      setNightEmissive(matByName.mat_gate_alert, p.alert, 1.15);
    }
    if (matByName.mat_scanner_ui_decal) {
      setDayEmissive(matByName.mat_scanner_ui_decal, aHex, 0.25);
      setNightEmissive(matByName.mat_scanner_ui_decal, aHex, 1.10);
    }
    if (matByName.mat_lane_arrow_decal) {
      setDayEmissive(matByName.mat_lane_arrow_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_lane_arrow_decal, aHex, 1.05);
    }
  });

  // 1. Floor Threshold Plinth & Walkway Guide Strips
  const floorDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.basePlateH, L.totalD, 0.008 * S, 2, 2.5));
  const floorDeck = markNamedPart(makeMesh('gate_floor_plate', floorDeckGeo, matFloor));
  floorDeck.position.set(0, L.basePlateH * 0.5, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.09 * S, 0], [0.09 * S, L.basePlateH * 0.85], [0.015 * S, L.basePlateH * 0.85]],
    L.totalW - 0.04 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [rTag, sz, rotY] of [['front', 1, Math.PI], ['rear', -1, 0]]) {
    const ramp = makeMesh(`gate_threshold_ramp_${rTag}`, rampGeo, matMetal);
    ramp.rotation.y = rotY;
    ramp.position.set(0, 0, sz * (L.totalD * 0.5 + 0.042 * S));
    animGroup.add(ramp);
  }
  rampGeo.dispose();

  const guideStripGeo = makeRoundedBox(0.036 * S, 0.008 * S, L.cabD * 0.82, 0.003 * S, 1, 2.6);
  for (const [gIdx, gx] of [[1, -L.laneW * 0.26], [2, 0], [3, L.laneW * 0.26]]) {
    const strip = makeMesh(`gate_walkway_strip_${gIdx}`, guideStripGeo, gIdx === 2 ? matEmissive : matMetal, false);
    strip.position.set(gx, L.basePlateH + 0.003 * S, 0);
    animGroup.add(strip);
  }
  guideStripGeo.dispose();

  // 2. Twin Sculpted Side Cabinets (Left +X & Right -X)
  const cabBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD - 0.16 * S, 0.026 * S, 2, L.smooth, 0.97));
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.016 * S, L.cabH - 0.02 * S, 0.14 * S, 0.048 * S, 2, 2.2));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, 0.032 * S, L.cabD - 0.08 * S, 0.014 * S, 2, 2.4));
  const ledRailGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.cabD - 0.24 * S, 0.004 * S, 1, 2.5);
  const plinthFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, 0.034 * S, L.cabD - 0.10 * S, 0.010 * S, 1, 2.6));
  const sideHatchGeo = makeRecessedPanel(0.026 * S, L.cabH * 0.44, L.cabD * 0.42, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '+x' });
  const endBezelGeo = makeRecessedPanel(L.cabW * 0.62, 0.16 * S, 0.024 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const rBolt = 0.009 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);

  const cabGroups = {};
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cabGrp = makeGroup(`gate_cabinet_${side}_grp`);
    cabGrp.position.set(sx * L.cabCenterX, L.basePlateH, 0);
    animGroup.add(cabGrp);
    cabGroups[side] = cabGrp;

    const flange = makeMesh(`gate_cab_flange_${side}`, plinthFlangeGeo, matTrim);
    flange.position.set(0, 0.017 * S, 0);
    cabGrp.add(flange);

    const body = markNamedPart(makeMesh(`gate_cabinet_${side}`, cabBodyGeo, matBody));
    body.position.set(0, L.cabH * 0.5, 0);
    cabGrp.add(body);

    const pocketGeo = makeRecessedPanel(0.038 * S, L.wingH + 0.09 * S, 0.14 * S, 0.022 * S, 0.022 * S, 0.006 * S, {
      upAxis: sx > 0 ? '-x' : '+x'
    });
    const pocket = makeMesh(`gate_hinge_pocket_${side}`, pocketGeo, matTrim);
    pocket.position.set(-sx * (L.cabW * 0.5 - 0.008 * S), L.cabH * 0.52, L.hingeZ);
    cabGrp.add(pocket);
    pocketGeo.dispose();

    const topCap = makeMesh(`gate_top_deck_${side}`, topCapGeo, matTrim);
    topCap.position.set(0, L.cabH + 0.012 * S, 0);
    cabGrp.add(topCap);

    const ledOuter = makeMesh(`gate_led_rail_${side}`, ledRailGeo, matEmissive, false);
    ledOuter.position.set(sx * (L.cabW * 0.5 - 0.004 * S), L.cabH - 0.042 * S, 0);
    cabGrp.add(ledOuter);

    const hatch = makeMesh(`gate_service_hatch_${side}`, sideHatchGeo, matTrim);
    hatch.rotation.y = sx > 0 ? 0 : Math.PI;
    hatch.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabH * 0.42, -0.06 * S);
    cabGrp.add(hatch);

    for (const [fTag, sz] of [['front', 1], ['rear', -1]]) {
      const cap = makeMesh(`gate_endcap_${side}_${fTag}`, endCapGeo, matBody);
      cap.position.set(0, L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.085 * S));
      cabGrp.add(cap);

      const bezel = makeMesh(`gate_status_bezel_${side}_${fTag}`, endBezelGeo, matTrim);
      bezel.rotation.y = sz > 0 ? 0 : Math.PI;
      bezel.position.set(0, L.cabH * 0.72, sz * (L.cabD * 0.5 - 0.012 * S));
      cabGrp.add(bezel);

      mountSurfaceDecal(`gate_arrow_${side}_${fTag}`, cap, matLaneArrow, [L.cabW * 0.46, 0.115 * S], {
        face: sz > 0 ? '+z' : '-z',
        offsetUV: [0, L.cabH * 0.22],
        surfaceOffset: 0.014 * S,
        parent: cabGrp
      });

      const bolt = makeMesh(`gate_flange_bolt_${side}_${fTag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.005 * S), 0.036 * S, sz * (L.cabD * 0.36));
      cabGrp.add(bolt);
    }
  }
  cabBodyGeo.dispose(); endCapGeo.dispose(); topCapGeo.dispose();
  ledRailGeo.dispose(); plinthFlangeGeo.dispose(); sideHatchGeo.dispose();
  endBezelGeo.dispose(); boltGeo.dispose();

  // Hero Asymmetric Biometric Palm & RFID Reader Console (Right Cabinet Front Entry)
  const readerPod = markNamedPart(makeGroup('biometric_reader_pod'));
  readerPod.position.set(-L.cabCenterX, L.basePlateH + L.cabH + 0.018 * S, L.cabD * 0.32);
  animGroup.add(readerPod);

  const readerPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.085 * S, 0.22 * S, 0.016 * S, 2, 2.4, 0.90));
  const readerPedestal = makeMesh('biometric_reader_base', readerPedestalGeo, matTrim);
  readerPedestal.position.set(0, 0.034 * S, 0);
  readerPod.add(readerPedestal);
  readerPedestalGeo.dispose();

  const readerTilt = makeGroup('biometric_reader_tilt');
  readerTilt.position.set(0, 0.082 * S, 0.012 * S);
  readerTilt.rotation.x = 0.42;
  readerPod.add(readerTilt);

  const consoleFrameGeo = makeRecessedPanel(0.19 * S, 0.032 * S, 0.21 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const consoleFrame = makeMesh('biometric_screen_frame', consoleFrameGeo, matBody);
  readerTilt.add(consoleFrame);
  consoleFrameGeo.dispose();

  mountSurfaceDecal('biometric_scan_display', consoleFrame, matScannerUI, [0.145 * S, 0.165 * S], {
    face: '+y',
    surfaceOffset: 0.005 * S,
    parent: readerTilt
  });

  const scanLedBar = makeMesh('biometric_scan_led', makeRoundedBox(0.15 * S, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5), matEmissive, false);
  scanLedBar.position.set(0, 0.018 * S, 0.095 * S);
  readerTilt.add(scanLedBar);

  // Left Cabinet Rear Exit RFID Tap Pad (Asymmetric Functional Balance)
  const exitPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.15 * S, 0.010 * S, 2, 2.4));
  const exitPad = makeMesh('rfid_exit_pad', exitPadGeo, matTrim);
  exitPad.position.set(L.cabCenterX, L.basePlateH + L.cabH + 0.032 * S, -L.cabD * 0.30);
  animGroup.add(exitPad);
  exitPadGeo.dispose();

  const exitLedDot = makeMesh('rfid_exit_led', makeRoundedBox(0.065 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5), matAlert, false);
  exitLedDot.position.set(L.cabCenterX, L.basePlateH + L.cabH + 0.045 * S, -L.cabD * 0.30 + 0.052 * S);
  animGroup.add(exitLedDot);

  // 3. Articulated Swing Barrier Wings (Zeroed door_l_pivot / door_r_pivot)
  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.wingH * 0.44],
    [L.rHinge * 0.85, -L.wingH * 0.44],
    [L.rHinge, -L.wingH * 0.40],
    [L.rHinge, L.wingH * 0.40],
    [L.rHinge * 0.85, L.wingH * 0.44],
    [0, L.wingH * 0.44]
  ], 14);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.065 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const edgeGlowGeo = makeRoundedBox(0.012 * S, L.wingH * 0.78, L.wingThick + 0.006 * S, 0.004 * S, 1, 2.5);

  const wingOffsets = {};
  const openRad = openAmount * 1.44;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const pivotName = `door_${side}_pivot`;
    const wingPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.hingeX, L.hingeY, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-84, 84] },
      defaultOpenRatio: openAmount
    }));
    const wingOffset = makeOffsetGroup(wingPivot, `door_${side}_open_offset`, { rot: [0, sx * openRad, 0] });
    wingOffsets[side] = wingOffset;

    const barrel = makeMesh(`gate_hinge_barrel_${side}`, hingeBarrelGeo, matMetal);
    wingOffset.add(barrel);

    for (const [cTag, cy] of [['top', L.wingH * 0.28], ['bot', -L.wingH * 0.28]]) {
      const clmp = makeMesh(`gate_wing_clamp_${side}_${cTag}`, clampGeo, matMetal);
      clmp.position.set(-sx * 0.028 * S, cy, 0);
      wingOffset.add(clmp);
    }

    const wingPts = sx > 0
      ? [[0, -L.wingH * 0.44], [-L.wingW * 0.86, -L.wingH * 0.44], [-L.wingW, -L.wingH * 0.30], [-L.wingW, L.wingH * 0.34], [-L.wingW * 0.86, L.wingH * 0.48], [0, L.wingH * 0.48]]
      : [[0, -L.wingH * 0.44], [L.wingW * 0.86, -L.wingH * 0.44], [L.wingW, -L.wingH * 0.30], [L.wingW, L.wingH * 0.34], [L.wingW * 0.86, L.wingH * 0.48], [0, L.wingH * 0.48]];
    const wingGeo = makeBeveledExtrude(wingPts, L.wingThick, 0.004 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    });
    const wingMesh = markNamedPart(makeMesh(`gate_glass_wing_${side}`, wingGeo, matGlass, false));
    wingOffset.add(wingMesh);
    wingGeo.dispose();

    const edgeStrip = makeMesh(`gate_wing_edge_led_${side}`, edgeGlowGeo, matEmissive, false);
    edgeStrip.position.set(-sx * (L.wingW - 0.008 * S), 0.02 * S, 0);
    wingOffset.add(edgeStrip);
  }
  hingeBarrelGeo.dispose(); clampGeo.dispose(); edgeGlowGeo.dispose();

  // 4. Optional Overhead Biometric Facial-Recognition Arch (Structure Knob)
  let archHeaderMesh = null;
  if (hasOverheadArch) {
    const archGrp = markNamedPart(makeGroup('biometric_overhead_arch'));
    animGroup.add(archGrp);

    const postBaseY = L.basePlateH + L.cabH;
    const postH = L.archClearH - postBaseY + L.archBeamH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archPostW, postH, L.archPostD, 0.018 * S, 2, 2.4));
    const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.archPostW + 0.036 * S, 0.042 * S, L.archPostD + 0.036 * S, 0.010 * S, 1, 2.5));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const collar = makeMesh(`arch_post_collar_${side}`, postCollarGeo, matMetal);
      collar.position.set(sx * L.cabCenterX, postBaseY + 0.018 * S, L.archZ);
      archGrp.add(collar);

      const post = makeMesh(`arch_stanchion_${side}`, postGeo, matBody);
      post.position.set(sx * L.cabCenterX, postBaseY + postH * 0.5 - 0.012 * S, L.archZ);
      archGrp.add(post);

      makeStrutBetween(`arch_gusset_${side}`,
        [sx * (L.cabCenterX - L.archPostW * 0.35), L.archClearH - 0.14 * S, L.archZ],
        [sx * (L.cabCenterX - 0.22 * S), L.archClearH + 0.02 * S, L.archZ],
        0.016 * S, matMetal, { embed: 0.018 * S, parent: archGrp }
      );
    }
    postGeo.dispose(); postCollarGeo.dispose();

    const headerW = L.laneW + L.cabW + L.archPostW;
    const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, L.archBeamH, L.archPostD + 0.03 * S, 0.024 * S, 2, 2.35));
    archHeaderMesh = markNamedPart(makeMesh('arch_header_beam', headerGeo, matBody));
    archHeaderMesh.position.set(0, L.archClearH + L.archBeamH * 0.5, L.archZ);
    archGrp.add(archHeaderMesh);
    headerGeo.dispose();

    const headerLedGeo = makeRoundedBox(headerW * 0.68, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    for (const [hTag, sz] of [['front', 1], ['rear', -1]]) {
      const hLed = makeMesh(`arch_status_bar_${hTag}`, headerLedGeo, matEmissive, false);
      hLed.position.set(0, L.archClearH + L.archBeamH * 0.72, L.archZ + sz * ((L.archPostD + 0.03 * S) * 0.5 + 0.003 * S));
      archGrp.add(hLed);
    }
    headerLedGeo.dispose();

    const camPodGeo = makeRecessedPanel(0.26 * S, 0.095 * S, 0.095 * S, 0.018 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
    const camPod = markNamedPart(makeMesh('facial_scanner_pod', camPodGeo, matTrim));
    camPod.position.set(0, L.archClearH + L.archBeamH * 0.36, L.archZ + L.archPostD * 0.42);
    archGrp.add(camPod);
    camPodGeo.dispose();

    const rLens = 0.022 * S;
    const lensGeo = makeLatheProfile([
      [0, -0.014 * S], [rLens, -0.014 * S], [rLens, 0.010 * S], [rLens * 0.72, 0.016 * S], [0, 0.016 * S]
    ], 12);
    for (const [lTag, lx, lMat] of [['ir', -0.058 * S, matMetal], ['core', 0, matEmissive], ['opt', 0.058 * S, matGlass]]) {
      const lens = makeMesh(`facial_lens_${lTag}`, lensGeo, lMat, false);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(lx, L.archClearH + L.archBeamH * 0.36, L.archZ + L.archPostD * 0.42 + 0.034 * S);
      archGrp.add(lens);
    }
    lensGeo.dispose();

    const finGeo = makeRoundedBox(0.012 * S, 0.068 * S, 0.022 * S, 0.003 * S, 1, 2.5);
    for (const [fIdx, fx] of [[1, -0.06], [2, -0.02], [3, 0.02], [4, 0.06]]) {
      const fin = makeMesh(`arch_rear_heatsink_${fIdx}`, finGeo, matMetal);
      fin.position.set(fx * S, L.archClearH + L.archBeamH * 0.40, L.archZ - (L.archPostD + 0.03 * S) * 0.5 - 0.006 * S);
      archGrp.add(fin);
    }
    finGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders (<= 5 total)
  addSocket('slot_1', animGroup, [L.cabCenterX, L.basePlateH + L.cabH + 0.028 * S, 0.24 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.cabCenterX, L.basePlateH + L.cabH + 0.028 * S, -0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.basePlateH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup,
    hasOverheadArch
      ? [0, L.archClearH + L.archBeamH + 0.005 * S, L.archZ]
      : [-L.cabCenterX, L.basePlateH + L.cabH + 0.028 * S, -0.10 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(cabGroups.l, { name: 'col_gate_left_cab', type: 'box', parentNode: cabGroups.l, layer: 'mechanism' });
  addAutoCollider(cabGroups.r, { name: 'col_gate_right_cab', type: 'box', parentNode: cabGroups.r, layer: 'mechanism' });
  addAutoCollider(wingOffsets.l, { name: 'col_gate_wing_l', type: 'box', parentNode: wingOffsets.l, layer: 'mechanism' });
  addAutoCollider(wingOffsets.r, { name: 'col_gate_wing_r', type: 'box', parentNode: wingOffsets.r, layer: 'mechanism' });
  if (archHeaderMesh) {
    addAutoCollider(archHeaderMesh, { name: 'col_gate_arch_header', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }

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