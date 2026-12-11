// Asset: security_keypad_wall | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted tactical security keypad with recessed LCD display, 3x4 tactile keys, optional RFID scanner, and hinged flip-up protective cover.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'security_keypad_wall',
  name: 'Security Keypad Wall',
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
  affordances: ['placeable_wall', 'interactive_trigger', 'hinged_cover', 'customizable_colorway'],
  sceneTags: ['security', 'keypad', 'wall', 'access', 'trigger', 'panel', 'scifi', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed keypad bay beneath the flip-up protective cover for status VFX or keycard interaction',
    slot_1: 'Side RFID reader or front access interaction anchor for keycards and trigger indicators',
    top_stack: 'Top brow of the hinged protective cover for compact status beacons or wall props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'clean_lab', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.32,
      step: 0.02
    },
    hasCardScanner: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Slate Keypad',
      values: { colorway: 'tactical_slate', accentColor: '', panelWidth: 0.24, hasCardScanner: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Keypad',
      values: { colorway: 'clean_lab', accentColor: '', panelWidth: 0.20, hasCardScanner: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Vault Terminal',
      values: { colorway: 'hazard_amber', accentColor: '', panelWidth: 0.32, hasCardScanner: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Active Terminal',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', panelWidth: 0.26, hasCardScanner: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Lockdown Panel',
      values: { colorway: 'clean_lab', accentColor: '#FF3B6B', panelWidth: 0.28, hasCardScanner: false, openAmount: 0.8, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'security_keycard_badge',
    'wall_mounted_alarm_beacon',
    'armored_blast_door',
    'wall_conduit_junction_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'clean_lab', 'hazard_amber'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.20, 0.32, 0.24);
  const hasCardScanner = options.hasCardScanner !== undefined ? Boolean(options.hasCardScanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasCardScanner, openAmount, nightMode, scale: scaleVal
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
      plate: '#323944',
      chassis: '#4B5565',
      bezel: '#252B34',
      keycap: '#CBD4DF',
      hardware: '#A8B5C4',
      active: '#00E5FF',
      alert: '#FF9E2C',
      cancel: '#D94350',
      screenBg: '#0D2230',
      screenFg: '#4DF3FF'
    },
    clean_lab: {
      plate: '#5C6673',
      chassis: '#DCE3EC',
      bezel: '#3A424E',
      keycap: '#F3F7FB',
      hardware: '#B4C0CE',
      active: '#22D68A',
      alert: '#FF9E2C',
      cancel: '#E04858',
      screenBg: '#102A24',
      screenFg: '#52F5AE'
    },
    hazard_amber: {
      plate: '#33363D',
      chassis: '#D4942A',
      bezel: '#272A30',
      keycap: '#D8DDE4',
      hardware: '#9AA4B2',
      active: '#FF9E2C',
      alert: '#FF3B6B',
      cancel: '#C93B4B',
      screenBg: '#2A1B0A',
      screenFg: '#FFC25C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const activeHex = resolveHex(accentColor, pal.active);
  const screenFgHex = resolveHex(accentColor, pal.screenFg);

  const S = scaleVal;
  const bodyW = panelWidth * S;
  const bodyH = 0.34 * S;
  const bodyD = 0.068 * S;
  const plateW = bodyW + 0.056 * S;
  const plateH = bodyH + 0.062 * S;
  const plateD = 0.018 * S;
  const bezelW = 0.020 * S;
  const recessD = 0.018 * S;
  const bodyCenterZ = plateD - 0.004 * S + bodyD * 0.5;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;
  const recessFloorZ = bodyFrontZ - recessD;
  const lidHingeY = bodyH * 0.5 - 0.008 * S;
  const lidHingeZ = bodyCenterZ - 0.004 * S;
  const scannerW = 0.058 * S;
  const scannerH = bodyH * 0.72;
  const scannerD = 0.052 * S;
  const rBolt = 0.0085 * S;
  const rPin = 0.0075 * S;
  const rConduit = 0.014 * S;
  const rLed = 0.0065 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plateW, plateH, plateD, bezelW, recessD,
    bodyCenterZ, bodyFrontZ, recessFloorZ, lidHingeY, lidHingeZ,
    scannerW, scannerH, scannerD, rBolt, rPin, rConduit, rLed,
    hasCardScanner, openAmount
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matPlate = makeMat('mat_wall_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.84, metalness: 0.06, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_keypad_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.52, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_keypad_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matKeycap = makeMat('mat_keypad_keycap', 'primary_surface', {
    color: pal.keycap, roughness: 0.48, metalness: 0.05
  });
  const matCancelKey = makeMat('mat_keypad_cancel_key', 'cloth_accent', {
    color: pal.cancel, roughness: 0.42, metalness: 0.06
  });
  const matEnterKey = makeMat('mat_keypad_enter_key', 'emissive_core', {
    color: activeHex, roughness: 0.30, metalness: 0.12,
    emissive: activeHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
    dayEmissive: activeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: activeHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matHardware = makeMat('mat_keypad_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_cover_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLedActive = makeMat('mat_led_active', 'emissive_core', {
    color: activeHex, roughness: 0.14, metalness: 0.10,
    emissive: activeHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
    dayEmissive: activeHex, dayEmissiveIntensity: 0.38,
    nightEmissive: activeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAlert = makeMat('mat_led_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.14, metalness: 0.10,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_keypad_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = screenFgHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = screenFgHex;
    ctx2d.globalAlpha = 0.14;
    for (let sy = 22; sy < h - 20; sy += 16) {
      ctx2d.fillRect(16, sy, w - 32, 3);
    }
    ctx2d.globalAlpha = 1.0;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('ACCESS LOCKED', 28, 28, w - 120);
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('PIN: * * * *', 28, 94, w - 56);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SEC-LVL 04 // READY', 28, 184, w - 56);
    for (let bi = 0; bi < 4; bi++) {
      const bh = 16 + bi * 10;
      ctx2d.fillRect(w - 86 + bi * 16, 66 - bh, 10, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08,
    transparent: false,
    dayEmissive: screenFgHex, dayEmissiveIntensity: 0.26,
    nightEmissive: screenFgHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_keypad_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 // KEYPAD', w * 0.5, h * 0.52, w - 24);
  }, {
    width: 256, height: 64, roughness: 0.36, metalness: 0.20, transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const act = rHex(applied.accentColor, p.active);
    const scr = rHex(applied.accentColor, p.screenFg);
    if (matByName.mat_wall_plate) matByName.mat_wall_plate.color.set(p.plate);
    if (matByName.mat_keypad_chassis) matByName.mat_keypad_chassis.color.set(p.chassis);
    if (matByName.mat_keypad_bezel) matByName.mat_keypad_bezel.color.set(p.bezel);
    if (matByName.mat_keypad_keycap) matByName.mat_keypad_keycap.color.set(p.keycap);
    if (matByName.mat_keypad_cancel_key) matByName.mat_keypad_cancel_key.color.set(p.cancel);
    if (matByName.mat_keypad_hardware) matByName.mat_keypad_hardware.color.set(p.hardware);
    if (matByName.mat_keypad_enter_key) {
      matByName.mat_keypad_enter_key.color.set(act);
      setDayEmissive(matByName.mat_keypad_enter_key, act, 0.16);
      setNightEmissive(matByName.mat_keypad_enter_key, act, 0.85);
    }
    if (matByName.mat_led_active) {
      matByName.mat_led_active.color.set(act);
      setDayEmissive(matByName.mat_led_active, act, 0.38);
      setNightEmissive(matByName.mat_led_active, act, 1.55);
    }
    if (matByName.mat_led_alert) {
      matByName.mat_led_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_led_alert, p.alert, 0.22);
      setNightEmissive(matByName.mat_led_alert, p.alert, 1.15);
    }
    if (matByName.mat_keypad_screen_decal) {
      setDayEmissive(matByName.mat_keypad_screen_decal, scr, 0.26);
      setNightEmissive(matByName.mat_keypad_screen_decal, scr, 1.15);
    }
  });

  // 1. Primary Wall-Mounting Backplate & Corner Security Bolts
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, {
    segments: 2, smoothness: smoothVal, flatAxes: ['z']
  }));
  const plateMesh = markNamedPart(makeMesh('keypad_wall_plate', plateGeo, matPlate));
  plateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rearBossGeo = makeRoundedBox(L.bodyW * 0.62, L.bodyH * 0.54, 0.012 * S, 0.005 * S, 1, 2.4);
  const rearBoss = makeMesh('keypad_rear_service_plate', rearBossGeo, matBezel);
  rearBoss.position.set(0, 0, 0.006 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.45, L.rBolt * 1.45, 0.005 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.plateW * 0.5 - 0.018 * S);
      const by = sy * (L.plateH * 0.5 - 0.018 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const washer = makeMesh(`mount_washer_${tag}`, washerGeo, matBezel);
      washer.rotation.x = Math.PI * 0.5;
      washer.position.set(bx, by, L.plateD + 0.002 * S);
      animGroup.add(washer);

      const bolt = makeMesh(`mount_bolt_${tag}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, by, L.plateD + 0.007 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  // 2. Armored Top & Bottom Wall Conduits (4-view & top-down detail)
  const conduitTopGeo = makeTaperedTube(
    [[0, L.bodyH * 0.5 - 0.012 * S, L.bodyCenterZ], [0, L.plateH * 0.5 + 0.022 * S, L.bodyCenterZ], [0, L.plateH * 0.5 + 0.022 * S, 0.004 * S]],
    L.rConduit, 10, 10, { capEnds: true }
  );
  const conduitTop = markNamedPart(makeMesh('keypad_conduit_top', conduitTopGeo, matHardware));
  animGroup.add(conduitTop);
  conduitTopGeo.dispose();

  const conduitBotGeo = makeTaperedTube(
    [[-L.bodyW * 0.24, -L.bodyH * 0.5 + 0.012 * S, L.bodyCenterZ], [-L.bodyW * 0.24, -L.plateH * 0.5 - 0.020 * S, L.bodyCenterZ], [-L.bodyW * 0.24, -L.plateH * 0.5 - 0.020 * S, 0.004 * S]],
    L.rConduit * 0.85, 10, 10, { capEnds: true }
  );
  const conduitBot = makeMesh('keypad_conduit_bottom', conduitBotGeo, matHardware);
  animGroup.add(conduitBot);
  conduitBotGeo.dispose();

  const collarGeo = new THREE.CylinderGeometry(L.rConduit * 1.38, L.rConduit * 1.38, 0.016 * S, 8);
  const topCollar = makeMesh('conduit_collar_top', collarGeo, matBezel);
  topCollar.position.set(0, L.bodyH * 0.5 + 0.004 * S, L.bodyCenterZ);
  animGroup.add(topCollar);
  const botCollar = makeMesh('conduit_collar_bot', collarGeo, matBezel);
  botCollar.position.set(-L.bodyW * 0.24, -L.bodyH * 0.5 - 0.004 * S, L.bodyCenterZ);
  animGroup.add(botCollar);
  collarGeo.dispose();

  // 3. Main Recessed Keypad Chassis + Side Cooling Fins + Top Nameplate Brow
  const chassisGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bodyW, L.bodyH, L.bodyD, L.bezelW, L.recessD, 0.010 * S, { upAxis: '+z' }
  ));
  const chassisMesh = markNamedPart(makeMesh('keypad_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const browW = L.bodyW * 0.76;
  const browH = 0.028 * S;
  const browD = 0.026 * S;
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(browW, browH, browD, 0.006 * S, 2, 2.4));
  const browMesh = markNamedPart(makeMesh('keypad_header_brow', browGeo, matBezel));
  browMesh.position.set(0, L.bodyH * 0.5 - browH * 0.42, L.bodyFrontZ + 0.006 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  mountSurfaceDecal('keypad_header_label', browMesh, matHeaderDecal, [browW * 0.84, browH * 0.68], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const finGeo = makeRoundedBox(0.012 * S, 0.010 * S, L.bodyD * 0.52, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    if (sx > 0 && L.hasCardScanner) continue;
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`chassis_vent_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matBezel);
      fin.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), -0.045 * S + fi * 0.028 * S, L.bodyCenterZ);
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  // 4. Recessed LCD Display & Status LED Strip
  const innerW = L.bodyW - L.bezelW * 2 - 0.010 * S;
  const screenW = innerW * 0.94;
  const screenH = 0.088 * S;
  const screenY = L.bodyH * 0.5 - L.bezelW - screenH * 0.5 - 0.014 * S;

  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.010 * S, 0.004 * S, 1, 2.2);
  const screenBack = markNamedPart(makeMesh('keypad_lcd_screen', screenBackGeo, matBezel));
  screenBack.position.set(0, screenY, L.recessFloorZ + 0.005 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('keypad_lcd_graphics', screenBack, matScreenDecal, [screenW * 0.92, screenH * 0.86], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ledBarY = screenY - screenH * 0.5 - 0.018 * S;
  const ledHousingGeo = makeRoundedBox(screenW * 0.72, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledHousing = makeMesh('keypad_led_bar', ledHousingGeo, matBezel);
  ledHousing.position.set(0, ledBarY, L.recessFloorZ + 0.006 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledSpecs = [
    ['led_status_active', -screenW * 0.22, matLedActive],
    ['led_status_standby', 0, matLedAlert],
    ['led_status_lock', screenW * 0.22, matCancelKey]
  ];
  for (const [lName, lx, lMat] of ledSpecs) {
    const led = makeMesh(lName, ledGeo, lMat, false);
    led.scale.set(1.2, 0.85, 0.75);
    led.position.set(lx, ledBarY, L.recessFloorZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 5. Tactile 3x4 Keypad Grid (12 Individual Sculpted Keycaps)
  const padW = innerW * 0.94;
  const padH = 0.148 * S;
  const padCenterY = -L.bodyH * 0.5 + L.bezelW + padH * 0.5 + 0.010 * S;

  const padTrayGeo = makeRoundedBox(padW, padH, 0.010 * S, 0.004 * S, 1, 2.4);
  const padTray = markNamedPart(makeMesh('keypad_button_tray', padTrayGeo, matBezel));
  padTray.position.set(0, padCenterY, L.recessFloorZ + 0.005 * S);
  animGroup.add(padTray);
  padTrayGeo.dispose();

  const cols = 3;
  const rows = 4;
  const keyGapX = 0.008 * S;
  const keyGapY = 0.007 * S;
  const keyW = (padW - 0.018 * S - keyGapX * (cols - 1)) / cols;
  const keyH = (padH - 0.016 * S - keyGapY * (rows - 1)) / rows;
  const keyD = 0.014 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.5));

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const kx = (col - 1) * (keyW + keyGapX);
      const ky = padCenterY + (1.5 - row) * (keyH + keyGapY);
      let kMat = matKeycap;
      if (row === 3 && col === 0) kMat = matCancelKey;
      if (row === 3 && col === 2) kMat = matEnterKey;
      const keyMesh = makeMesh(`keypad_key_r${row + 1}_c${col + 1}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, L.recessFloorZ + 0.010 * S + keyD * 0.42);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.0028 * S, 8, 6);
  const homePip = makeMesh('keypad_key5_homing_pip', pipGeo, matBezel, false);
  homePip.position.set(0, padCenterY + 0.5 * (keyH + keyGapY), L.recessFloorZ + 0.010 * S + keyD * 0.92);
  animGroup.add(homePip);
  pipGeo.dispose();

  // 6. Optional Side RFID / Keycard Scanner Module (Structure Knob)
  let slot1Pos = [0, ledBarY, L.bodyFrontZ + 0.025 * S];
  if (L.hasCardScanner) {
    const scX = L.bodyW * 0.5 + L.scannerW * 0.5 - 0.010 * S;
    const scY = -0.012 * S;
    const scZ = L.plateD + L.scannerD * 0.5 - 0.004 * S;

    const scBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scannerW, L.scannerH, L.scannerD, 0.008 * S, 2, smoothVal));
    const scBody = markNamedPart(makeMesh('rfid_scanner_body', scBodyGeo, matChassis));
    scBody.position.set(scX, scY, scZ);
    animGroup.add(scBody);
    scBodyGeo.dispose();

    const lipGeo = makeRoundedBox(0.012 * S, L.scannerH * 0.84, 0.020 * S, 0.004 * S, 1, 2.4);
    for (const [li, lxOff] of [[1, -0.012 * S], [2, 0.012 * S]]) {
      const lip = makeMesh(`rfid_swipe_lip_${li}`, lipGeo, matBezel);
      lip.position.set(scX + lxOff, scY, scZ + L.scannerD * 0.5 + 0.006 * S);
      animGroup.add(lip);
    }
    lipGeo.dispose();

    const scLedGeo = makeRoundedBox(0.007 * S, L.scannerH * 0.56, 0.008 * S, 0.0025 * S, 1, 2.2);
    const scLed = markNamedPart(makeMesh('rfid_scanner_led', scLedGeo, matLedActive, false));
    scLed.position.set(scX, scY, scZ + L.scannerD * 0.5 + 0.003 * S);
    animGroup.add(scLed);
    scLedGeo.dispose();

    const scCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scannerW * 0.88, 0.016 * S, L.scannerD * 0.90, 0.004 * S, 1, 2.4));
    for (const [ci, sy] of [['top', 1], ['bot', -1]]) {
      const cap = makeMesh(`rfid_scanner_cap_${ci}`, scCapGeo, matHardware);
      cap.position.set(scX, scY + sy * (L.scannerH * 0.5 + 0.003 * S), scZ);
      animGroup.add(cap);
    }
    scCapGeo.dispose();

    slot1Pos = [scX, scY, scZ + L.scannerD * 0.5 + 0.018 * S];
  }

  // 7. Hinged Flip-Up Protective Tamper Cover (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.55, 0, 0] });

  const hingeSpan = L.bodyW * 0.72;
  const hingePin = makeStrutBetween(
    'cover_hinge_pin',
    [-hingeSpan * 0.5, 0, 0],
    [hingeSpan * 0.5, 0, 0],
    L.rPin, matHardware, { embed: 0.006 * S, radialSeg: 10, parent: lidOffset }
  );
  markNamedPart(hingePin);

  const knuckleGeo = new THREE.CylinderGeometry(L.rPin * 1.75, L.rPin * 1.75, 0.024 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cover_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matBezel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (hingeSpan * 0.34), 0, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const coverW = L.bodyW + 0.012 * S;
  const coverH = L.bodyH * 0.76;
  const coverArmD = (L.bodyFrontZ - L.lidHingeZ) + 0.026 * S;
  const shieldZ = coverArmD;

  const topFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, 0.016 * S, coverArmD, 0.005 * S, 1, 2.4));
  const topFrame = markNamedPart(makeMesh('cover_frame_top', topFrameGeo, matHardware));
  topFrame.position.set(0, 0.006 * S, coverArmD * 0.5);
  lidOffset.add(topFrame);
  topFrameGeo.dispose();

  const sideFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, coverH, 0.022 * S, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sideFrame = makeMesh(`cover_frame_side_${sx > 0 ? 'l' : 'r'}`, sideFrameGeo, matHardware);
    sideFrame.position.set(sx * (coverW * 0.5 - 0.007 * S), -coverH * 0.5 + 0.004 * S, shieldZ - 0.006 * S);
    lidOffset.add(sideFrame);
  }
  sideFrameGeo.dispose();

  const botFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.4));
  const botFrame = makeMesh('cover_frame_bottom', botFrameGeo, matHardware);
  botFrame.position.set(0, -coverH + 0.006 * S, shieldZ - 0.005 * S);
  lidOffset.add(botFrame);
  botFrameGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW * 0.34, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const liftTab = markNamedPart(makeMesh('cover_thumb_tab', liftTabGeo, matBezel));
  liftTab.position.set(0, -coverH + 0.004 * S, shieldZ + 0.010 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const shieldGeo = makeRoundedBox(coverW - 0.024 * S, coverH - 0.020 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const shieldMesh = markNamedPart(makeMesh('cover_polycarbonate_shield', shieldGeo, matGlass, false));
  shieldMesh.position.set(0, -coverH * 0.5 + 0.004 * S, shieldZ);
  lidOffset.add(shieldMesh);
  shieldGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, padCenterY, L.recessFloorZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.016 * S, coverArmD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_keypad_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_keypad_cover',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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