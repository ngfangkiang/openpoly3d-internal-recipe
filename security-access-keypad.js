// Asset: security_access_keypad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted interactive security access keypad with hinged flip-up weather cover, OLED readout & optional RFID reader.

export const meta = {
  id: 'security_access_keypad',
  name: 'Security Access Keypad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_keypad', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['security', 'keypad', 'access', 'terminal', 'trigger', 'door_lock', 'sci_fi', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front keypad and badge-tap interaction point for keycards or status VFX',
    top_stack: 'Top surface of hinged protective cover for compact beacons or warning tags',
    wall_mount: 'Rear wall mounting anchor facing into host wall surface'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'clean_facility', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.22,
      max: 0.34,
      step: 0.02
    },
    hasCardReader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Slate Terminal',
      values: { colorway: 'tactical_slate', accentColor: '', panelWidth: 0.26, hasCardReader: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Facility Pad',
      values: { colorway: 'clean_facility', accentColor: '', panelWidth: 0.22, hasCardReader: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Vault Controller',
      values: { colorway: 'hazard_amber', accentColor: '', panelWidth: 0.34, hasCardReader: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Lockdown Alert Night',
      values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', panelWidth: 0.28, hasCardReader: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Industrial Entry',
      values: { colorway: 'hazard_amber', accentColor: '#00E5FF', panelWidth: 0.30, hasCardReader: false, openAmount: 0.9, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'security_keycard_badge',
    'wall_alarm_strobe_beacon',
    'armored_bulkhead_door',
    'biometric_hand_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'clean_facility', 'hazard_amber'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.22, 0.34, 0.26);
  const hasCardReader = options.hasCardReader !== undefined ? Boolean(options.hasCardReader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasCardReader, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: {
      chassis: '#3E4652',
      gasket: '#252A32',
      metal: '#B2BECB',
      keyCap: '#596370',
      okKey: '#3B8C5A',
      cancelKey: '#C93B4B',
      glass: '#8FD3F4',
      led: '#00E5FF'
    },
    clean_facility: {
      chassis: '#D8E0E8',
      gasket: '#3A414A',
      metal: '#8A96A6',
      keyCap: '#4A5462',
      okKey: '#2F9E66',
      cancelKey: '#D64550',
      glass: '#A8E0F8',
      led: '#2F6FD6'
    },
    hazard_amber: {
      chassis: '#D49A2A',
      gasket: '#2B3038',
      metal: '#505864',
      keyCap: '#3A414A',
      okKey: '#43A047',
      cancelKey: '#D32F2F',
      glass: '#B8D8E8',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = panelWidth * S;
  const bodyH = 0.38 * S;
  const bodyD = 0.084 * S;
  const gasketD = 0.014 * S;
  const chassisZ0 = gasketD - 0.004 * S;
  const chassisZCenter = chassisZ0 + bodyD * 0.5;
  const chassisFrontZ = chassisZ0 + bodyD;
  const recessBorder = 0.022 * S;
  const recessDepth = 0.014 * S;
  const recessFloorZ = chassisFrontZ - recessDepth;
  const screenW = bodyW - recessBorder * 2 - 0.012 * S;
  const screenH = 0.088 * S;
  const screenY = bodyH * 0.24;
  const deckW = bodyW - recessBorder * 2 - 0.010 * S;
  const deckH = bodyH * 0.52;
  const deckY = -bodyH * 0.14;
  const lidHingeY = bodyH * 0.5 - 0.006 * S;
  const lidHingeZ = chassisZCenter - 0.004 * S;
  const coverFrontZ = chassisFrontZ + 0.024 * S;
  const coverH = bodyH * 0.94;
  const rfidW = 0.068 * S;
  const rfidH = bodyH * 0.72;
  const rfidD = 0.056 * S;
  const rfidX = bodyW * 0.5 + 0.022 * S + rfidW * 0.5;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, gasketD, chassisZ0, chassisZCenter, chassisFrontZ,
    recessBorder, recessDepth, recessFloorZ, screenW, screenH, screenY,
    deckW, deckH, deckY, lidHingeY, lidHingeZ, coverFrontZ, coverH,
    rfidW, rfidH, rfidD, rfidX, hasCardReader
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matChassis = makeMat('mat_keypad_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_keypad_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_keypad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyCap = makeMat('mat_keypad_keycap', 'secondary_trim', {
    color: pal.keyCap, roughness: 0.62, metalness: 0.04
  });
  const matKeyOk = makeMat('mat_keypad_ok', 'cloth_accent', {
    color: pal.okKey, roughness: 0.44, metalness: 0.05
  });
  const matKeyCancel = makeMat('mat_keypad_cancel', 'cloth_accent', {
    color: pal.cancelKey, roughness: 0.44, metalness: 0.05
  });
  const matGlass = makeMat('mat_keypad_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, renderOrder: 3
  });
  const matLed = makeMat('mat_keypad_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_keypad_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3B52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 24, w - 48, 36);
    ctx2d.fillStyle = '#07131D';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACCESS CONTROL · SEC-04', w * 0.5, 42, w - 64);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ENTER PIN', w * 0.5, 104, w - 64);
    for (let i = 0; i < 4; i++) {
      const bx = 96 + i * 86;
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(bx, 134, 62, 54);
      if (i < 2) {
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.beginPath();
        ctx2d.arc(bx + 31, 161, 10, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(28, h - 40, 140, 14);
    ctx2d.fillStyle = '#8A96A6';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('READY', w - 28, h - 28, 120);
  }, {
    width: 512, height: 256, roughness: 0.24, metalness: 0.05,
    transparent: false,
    dayEmissive: '#4CEBFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRfidDecal = makeCanvasDecal('mat_keypad_rfid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 10;
    for (let r = 28; r <= 78; r += 24) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.36, h * 0.5, r, -0.7, 0.7);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.36, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TAP', w * 0.5, h - 30, w - 40);
  }, {
    width: 256, height: 256, roughness: 0.32, metalness: 0.06,
    transparent: false,
    dayEmissive: '#38B6D8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_keypad_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B2BECB';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D-SEC-KP10', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('24V DC · IP65 SEALED', w * 0.5, 86, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_keypad_chassis) matByName.mat_keypad_chassis.color.set(p.chassis);
    if (matByName.mat_keypad_gasket) matByName.mat_keypad_gasket.color.set(p.gasket);
    if (matByName.mat_keypad_metal) matByName.mat_keypad_metal.color.set(p.metal);
    if (matByName.mat_keypad_keycap) matByName.mat_keypad_keycap.color.set(p.keyCap);
    if (matByName.mat_keypad_ok) matByName.mat_keypad_ok.color.set(p.okKey);
    if (matByName.mat_keypad_cancel) matByName.mat_keypad_cancel.color.set(p.cancelKey);
    if (matByName.mat_keypad_glass) matByName.mat_keypad_glass.color.set(p.glass);
    if (matByName.mat_keypad_led) {
      matByName.mat_keypad_led.color.set(lHex);
      setDayEmissive(matByName.mat_keypad_led, lHex, 0.35);
      setNightEmissive(matByName.mat_keypad_led, lHex, 1.65);
    }
    if (matByName.mat_keypad_screen_decal) {
      setDayEmissive(matByName.mat_keypad_screen_decal, lHex, 0.35);
      setNightEmissive(matByName.mat_keypad_screen_decal, lHex, 1.25);
    }
    if (matByName.mat_keypad_rfid_decal) {
      setDayEmissive(matByName.mat_keypad_rfid_decal, lHex, 0.18);
      setNightEmissive(matByName.mat_keypad_rfid_decal, lHex, 0.95);
    }
  });

  // ---- Primary Wall Gasket & Armored Housing ----
  const gasketGeo = makeRoundedBox(L.bodyW + 0.018 * S, L.bodyH + 0.018 * S, L.gasketD, 0.010 * S, 2, smooth);
  const gasketMesh = markNamedPart(makeMesh('keypad_wall_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('keypad_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, 0, L.chassisZCenter);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rear spec plate & corner wall-anchor lugs (back_34 detail)
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const rBolt = 0.006 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.010 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const tab = makeMesh(`keypad_mount_tab_${tag}`, tabGeo, matMetal);
      tab.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), sy * (L.bodyH * 0.5 - 0.028 * S), 0.008 * S);
      animGroup.add(tab);

      const bolt = makeMesh(`keypad_mount_bolt_${tag}`, boltGeo, matGasket);
      bolt.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), sy * (L.bodyH * 0.5 - 0.028 * S), 0.016 * S);
      animGroup.add(bolt);
    }
  }
  tabGeo.dispose();
  boltGeo.dispose();

  mountSurfaceDecal('keypad_rear_spec_plate', gasketMesh, matSpecDecal, [L.bodyW * 0.62, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Bottom armored conduit elbow & collar gland
  const rPipe = 0.011 * S;
  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.012 * S], [0.016 * S, 0.018 * S],
    [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 10));
  const glandMesh = markNamedPart(makeMesh('keypad_conduit_gland', glandGeo, matMetal));
  glandMesh.rotation.x = Math.PI;
  glandMesh.position.set(-L.bodyW * 0.22, -L.bodyH * 0.5 + 0.008 * S, L.chassisZCenter - 0.006 * S);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const pipeGeo = makeTaperedTube([
    [-L.bodyW * 0.22, -L.bodyH * 0.5 - 0.014 * S, L.chassisZCenter - 0.006 * S],
    [-L.bodyW * 0.22, -L.bodyH * 0.5 - 0.056 * S, L.chassisZCenter - 0.006 * S],
    [-L.bodyW * 0.22, -L.bodyH * 0.5 - 0.072 * S, 0.018 * S],
    [-L.bodyW * 0.22, -L.bodyH * 0.5 - 0.072 * S, 0.0]
  ], rPipe, 14, 10, { capEnds: true });
  const pipeMesh = makeMesh('keypad_conduit_pipe', pipeGeo, matGasket);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const wallFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.009 * S], [0.014 * S, 0.014 * S], [0, 0.014 * S]
  ], 10));
  const wallFlange = makeMesh('keypad_conduit_flange', wallFlangeGeo, matMetal);
  wallFlange.rotation.x = Math.PI / 2;
  wallFlange.position.set(-L.bodyW * 0.22, -L.bodyH * 0.5 - 0.072 * S, 0.0);
  animGroup.add(wallFlange);
  wallFlangeGeo.dispose();

  // Secondary Top Eyebrow & Bottom Bumper Trim (stepped widths for zero coplanar faces)
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.016 * S, 0.020 * S, L.bodyD * 0.72, 0.006 * S, 1, 2.5));
  const browMesh = markNamedPart(makeMesh('keypad_top_brow', browGeo, matMetal));
  browMesh.position.set(0, L.bodyH * 0.5 + 0.004 * S, L.chassisZCenter - 0.004 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.020 * S, 0.018 * S, L.bodyD * 0.68, 0.006 * S, 1, 2.5));
  const chinMesh = makeMesh('keypad_bottom_chin', chinGeo, matMetal);
  chinMesh.position.set(0, -L.bodyH * 0.5 - 0.003 * S, L.chassisZCenter - 0.004 * S);
  animGroup.add(chinMesh);
  chinGeo.dispose();

  // ---- Upper Status LED Bar & Recessed OLED Display ----
  const ledHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.76, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const ledHood = makeMesh('keypad_led_hood', ledHoodGeo, matGasket);
  ledHood.position.set(0, L.bodyH * 0.5 - 0.036 * S, L.recessFloorZ + 0.006 * S);
  animGroup.add(ledHood);
  ledHoodGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.screenW * 0.64, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('keypad_status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.bodyH * 0.5 - 0.036 * S, L.recessFloorZ + 0.013 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, 0.016 * S, 0.008 * S, 0.007 * S, 0.004 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('keypad_screen_bezel', screenBezelGeo, matGasket));
  screenBezel.position.set(0, L.screenY, L.recessFloorZ + 0.005 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW - 0.018 * S, L.screenH - 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const screenBack = makeMesh('keypad_screen_backing', screenBackGeo, matGasket, false);
  screenBack.position.set(0, L.screenY, L.recessFloorZ + 0.006 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('keypad_screen_display', screenBack, matScreenDecal, [L.screenW - 0.020 * S, L.screenH - 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW - 0.016 * S, L.screenH - 0.016 * S, 0.004 * S, 0.002 * S, 1, 2.0);
  const screenGlass = makeMesh('keypad_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.recessFloorZ + 0.015 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // ---- Tactile 3x4 Keypad Deck & 12 Sculpted Keycaps ----
  const deckGeo = makeRoundedBox(L.deckW, L.deckH, 0.010 * S, 0.005 * S, 1, 2.2);
  const deckMesh = markNamedPart(makeMesh('keypad_button_deck', deckGeo, matGasket));
  deckMesh.position.set(0, L.deckY, L.recessFloorZ + 0.003 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const backlightGeo = makeRoundedBox(L.deckW - 0.016 * S, L.deckH - 0.016 * S, 0.004 * S, 0.002 * S, 1, 2.0);
  const backlightMesh = makeMesh('keypad_key_backlight', backlightGeo, matLed, false);
  backlightMesh.position.set(0, L.deckY, L.recessFloorZ + 0.007 * S);
  animGroup.add(backlightMesh);
  backlightGeo.dispose();

  const cols = 3;
  const rows = 4;
  const keySpanX = L.deckW - 0.022 * S;
  const keySpanY = L.deckH - 0.022 * S;
  const keyStepX = keySpanX / cols;
  const keyStepY = keySpanY / rows;
  const keyW = keyStepX * 0.78;
  const keyH = keyStepY * 0.74;
  const keyD = 0.016 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.3, 0.88));

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c + 1;
      const kx = (c - 1) * keyStepX;
      const ky = L.deckY + (1.5 - r) * keyStepY;
      let kMat = matKeyCap;
      if (r === 3 && c === 0) kMat = matKeyCancel;
      else if (r === 3 && c === 2) kMat = matKeyOk;
      const keyMesh = makeMesh(`keypad_key_${idx}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, L.recessFloorZ + 0.013 * S);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  // ---- Hinged Flip-Up Protective Weather Cover (lid_pivot <= baseCenter.z) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const hingeDz = L.coverFrontZ - L.lidHingeZ;
  const coverHalfW = L.bodyW * 0.5 + 0.010 * S;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`cover_hinge_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.position.set(sx * (coverHalfW - 0.028 * S), 0.004 * S, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const rPin = 0.006 * S;
  const pinLen = coverHalfW * 1.92;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5], [rPin, -pinLen * 0.5], [rPin, pinLen * 0.5], [0, pinLen * 0.5]
  ], 10);
  pinGeo.rotateZ(Math.PI / 2);
  const pinMesh = makeMesh('cover_hinge_pin', pinGeo, matMetal);
  pinMesh.position.set(0, 0.004 * S, 0);
  lidOffset.add(pinMesh);
  pinGeo.dispose();

  const coverTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverHalfW * 2, 0.014 * S, hingeDz + 0.010 * S, 0.004 * S, 1, 2.4));
  const coverTop = markNamedPart(makeMesh('cover_frame_top', coverTopGeo, matMetal));
  coverTop.position.set(0, 0.010 * S, hingeDz * 0.5 + 0.002 * S);
  lidOffset.add(coverTop);
  coverTopGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.coverH, 0.022 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cover_frame_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMetal);
    rail.position.set(sx * (coverHalfW - 0.006 * S), -L.coverH * 0.5 + 0.008 * S, hingeDz - 0.004 * S);
    lidOffset.add(rail);
  }
  sideRailGeo.dispose();

  const coverBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverHalfW * 2 - 0.016 * S, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const coverBot = makeMesh('cover_frame_bot', coverBotGeo, matMetal);
  coverBot.position.set(0, -L.coverH + 0.012 * S, hingeDz - 0.004 * S);
  lidOffset.add(coverBot);
  coverBotGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const liftTab = makeMesh('cover_lift_tab', liftTabGeo, matGasket);
  liftTab.position.set(0, -L.coverH + 0.012 * S, hingeDz + 0.012 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const coverGlassGeo = makeRoundedBox(coverHalfW * 2 - 0.028 * S, L.coverH - 0.028 * S, 0.006 * S, 0.003 * S, 1, 2.0);
  const coverGlass = markNamedPart(makeMesh('cover_window_glass', coverGlassGeo, matGlass, false));
  coverGlass.position.set(0, -L.coverH * 0.5 + 0.008 * S, hingeDz + 0.002 * S);
  lidOffset.add(coverGlass);
  coverGlassGeo.dispose();

  // ---- Optional Side RFID Keycard Reader Pod (hasCardReader) ----
  if (L.hasCardReader) {
    const bridgeGeo = makeRoundedBox(0.038 * S, L.rfidH * 0.62, L.rfidD * 0.66, 0.006 * S, 1, 2.4);
    const bridgeMesh = makeMesh('rfid_mount_bridge', bridgeGeo, matGasket);
    bridgeMesh.position.set(L.bodyW * 0.5 + 0.008 * S, -0.010 * S, L.chassisZ0 + L.rfidD * 0.5);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rfidW, L.rfidH, L.rfidD, 0.010 * S, 2, smooth, 0.94));
    const podMesh = markNamedPart(makeMesh('rfid_reader_pod', podGeo, matChassis));
    podMesh.position.set(L.rfidX, -0.010 * S, L.chassisZ0 + L.rfidD * 0.5);
    animGroup.add(podMesh);
    podGeo.dispose();

    const slotGeo = makeRecessedPanel(0.016 * S, L.rfidH * 0.72, L.rfidD * 0.56, 0.006 * S, 0.009 * S, 0.003 * S, { upAxis: '+x' });
    const slotMesh = markNamedPart(makeMesh('rfid_swipe_slot', slotGeo, matGasket));
    slotMesh.position.set(L.rfidX + L.rfidW * 0.5 - 0.003 * S, -0.010 * S, L.chassisZ0 + L.rfidD * 0.52);
    animGroup.add(slotMesh);
    slotGeo.dispose();

    const tapPadGeo = makeRoundedBox(L.rfidW * 0.74, L.rfidW * 0.74, 0.008 * S, 0.004 * S, 1, 2.2);
    const tapPad = makeMesh('rfid_tap_pad', tapPadGeo, matGasket);
    tapPad.position.set(L.rfidX, -0.010 * S, L.chassisZ0 + L.rfidD + 0.002 * S);
    animGroup.add(tapPad);
    tapPadGeo.dispose();

    mountSurfaceDecal('rfid_tap_decal', tapPad, matRfidDecal, [L.rfidW * 0.66, L.rfidW * 0.66], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });

    const rLed = 0.008 * S;
    const rfidLedGeo = new THREE.SphereGeometry(rLed, 10, 8);
    const rfidLed = makeMesh('rfid_status_led', rfidLedGeo, matLed, false);
    rfidLed.position.set(L.rfidX, -0.010 * S + L.rfidH * 0.36, L.chassisZ0 + L.rfidD + 0.002 * S);
    animGroup.add(rfidLed);
    rfidLedGeo.dispose();
  }

  // ---- Sockets & Analytical Collider ----
  addSocket('interior_socket', animGroup, [0, L.deckY, L.chassisFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.018 * S, hingeDz * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });

  addAutoCollider(animGroup, {
    name: 'col_keypad_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}