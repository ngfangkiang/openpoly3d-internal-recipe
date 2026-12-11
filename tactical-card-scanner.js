// Asset: tactical_card_scanner | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'tactical_card_scanner',
  name: 'Tactical Card Scanner',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'interactive_trigger', 'hinged_cover', 'keycard_reader', 'customizable_colorway'],
  sceneTags: ['tactical', 'scanner', 'keycard', 'security', 'trigger', 'terminal', 'sci_fi', 'military'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Magnetic card-swipe channel entrance for keycard pickups or scan VFX',
    interior_socket: 'Front recessed display and keypad bay for holographic UI or status VFX',
    top_stack: 'Upper rear housing shelf behind the hinged hood for small props or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'stealth_carbon', 'arctic_specops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasAntennaModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasInsertedCard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Tactical Olive Terminal',
      values: { colorway: 'tactical_olive', accentColor: '', scale: 1.0, hasAntennaModule: true, hasInsertedCard: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stealth Reader',
      values: { colorway: 'stealth_carbon', accentColor: '', scale: 0.75, hasAntennaModule: false, hasInsertedCard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Arctic Command Unit',
      values: { colorway: 'arctic_specops', accentColor: '', scale: 1.35, hasAntennaModule: true, hasInsertedCard: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Lockdown Mode',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', scale: 1.0, hasAntennaModule: true, hasInsertedCard: false, openAmount: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Arctic Field Reader',
      values: { colorway: 'arctic_specops', accentColor: '#FF9E2C', scale: 1.1, hasAntennaModule: false, hasInsertedCard: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'tactical_access_keycard',
    'armored_blast_door',
    'security_wall_camera',
    'emergency_override_lever'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'stealth_carbon', 'arctic_specops'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const hasAntennaModule = options.hasAntennaModule !== undefined ? Boolean(options.hasAntennaModule) : true;
  const hasInsertedCard = options.hasInsertedCard !== undefined ? Boolean(options.hasInsertedCard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, hasAntennaModule, hasInsertedCard, openAmount, nightMode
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
    tactical_olive: { armor: '#4E5B47', frame: '#323840', trim: '#D4A24C', rubber: '#282D34', card: '#E2E8F0', led: '#00E5FF', alert: '#E63946' },
    stealth_carbon: { armor: '#3A414A', frame: '#262B33', trim: '#8E9AA8', rubber: '#1E2229', card: '#CBD5E1', led: '#FF3B6B', alert: '#FF9E2C' },
    arctic_specops: { armor: '#D6DFE8', frame: '#363E48', trim: '#FF7A2F', rubber: '#2A3038', card: '#F8FAFC', led: '#00E5FF', alert: '#E63946' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const mountW = 0.31 * S;
  const mountH = 0.52 * S;
  const mountD = 0.024 * S;
  const chassisW = 0.25 * S;
  const chassisH = 0.44 * S;
  const chassisD = 0.115 * S;
  const chassisCenterZ = mountD - 0.006 * S + chassisD * 0.5;
  const chassisFrontZ = chassisCenterZ + chassisD * 0.5;
  const screenW = 0.186 * S;
  const screenH = 0.122 * S;
  const screenD = 0.024 * S;
  const screenY = 0.095 * S;
  const keypadW = 0.168 * S;
  const keypadH = 0.155 * S;
  const keypadD = 0.020 * S;
  const keypadY = -0.088 * S;
  const swipeX = chassisW * 0.5 + 0.030 * S;
  const swipeH = 0.34 * S;
  const swipeD = 0.086 * S;
  const swipeSlotGap = 0.015 * S;
  const swipeCenterZ = chassisFrontZ - 0.016 * S;
  const lidHingeY = chassisH * 0.5 - 0.014 * S;
  const lidHingeZ = chassisCenterZ - 0.008 * S;
  const hoodW = chassisW + 0.024 * S;
  const hoodFrontZ = chassisFrontZ + 0.044 * S;
  const hoodDropH = 0.375 * S;
  const rBolt = 0.011 * S;
  const rPin = 0.008 * S;
  const rAntenna = 0.014 * S;

  const L = strictLayout({
    S, mountW, mountH, mountD, chassisW, chassisH, chassisD,
    chassisCenterZ, chassisFrontZ, screenW, screenH, screenD, screenY,
    keypadW, keypadH, keypadD, keypadY, swipeX, swipeH, swipeD, swipeSlotGap, swipeCenterZ,
    lidHingeY, lidHingeZ, hoodW, hoodFrontZ, hoodDropH, rBolt, rPin, rAntenna,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45),
    hasAntennaModule, hasInsertedCard
  });

  const matArmor = makeMat('mat_scanner_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.52, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_scanner_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_scanner_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_scanner_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAlert = makeMat('mat_scanner_alert', 'secondary_trim', {
    color: pal.alert, roughness: 0.36, metalness: 0.08
  });
  const matConfirm = makeMat('mat_scanner_confirm', 'secondary_trim', {
    color: '#38B05A', roughness: 0.36, metalness: 0.08
  });
  const matCard = makeMat('mat_scanner_card', 'primary_surface', {
    color: pal.card, roughness: 0.32, metalness: 0.06
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_scanner_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_scanner_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#123044';
    ctx2d.fillRect(16, 16, w - 32, 46);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SEC-04 // RFID', 28, 48, w - 120);
    ctx2d.fillStyle = '#38B05A';
    ctx2d.fillRect(w - 92, 24, 68, 28);
    ctx2d.fillStyle = '#07141C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LIVE', w - 58, 44, 60);

    for (let i = 0; i < 8; i++) {
      const barH = 26 + ((i * 19 + 11) % 62);
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(32 + i * 26, 168 - barH, 16, barH);
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, 128, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.76, 128, 18, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D6F4FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('INSERT KEYCARD', 28, 224, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_scanner_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let y = -w; y < h + w; y += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y + 28);
      ctx2d.lineTo(w, y + 46);
      ctx2d.lineTo(0, y + 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(8, h * 0.36, w - 16, h * 0.28);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SWIPE', w * 0.5, h * 0.54, w - 24);
  }, { width: 128, height: 256, roughness: 0.45, metalness: 0.10 });

  const matCardDecal = makeCanvasDecal('mat_scanner_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F2937';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(18, 72, 42, 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LVL-4 OPS', w * 0.5, 36, w - 20);
    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('AUTH KEY', w * 0.5, 168, w - 20);
    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(16, h - 34, w - 32, 16);
  }, { width: 128, height: 256, roughness: 0.34, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_scanner_armor) matByName.mat_scanner_armor.color.set(p.armor);
    if (matByName.mat_scanner_frame) matByName.mat_scanner_frame.color.set(p.frame);
    if (matByName.mat_scanner_trim) matByName.mat_scanner_trim.color.set(p.trim);
    if (matByName.mat_scanner_rubber) matByName.mat_scanner_rubber.color.set(p.rubber);
    if (matByName.mat_scanner_alert) matByName.mat_scanner_alert.color.set(p.alert);
    if (matByName.mat_scanner_card) matByName.mat_scanner_card.color.set(p.card);
    if (matByName.mat_scanner_led) {
      matByName.mat_scanner_led.color.set(lHex);
      setDayEmissive(matByName.mat_scanner_led, lHex, 0.42);
      setNightEmissive(matByName.mat_scanner_led, lHex, 1.45);
    }
    if (matByName.mat_scanner_screen_decal) {
      setDayEmissive(matByName.mat_scanner_screen_decal, lHex, 0.45);
      setNightEmissive(matByName.mat_scanner_screen_decal, lHex, 1.25);
    }
  });

  // 1. Rear Wall Mounting Plate & Conduit Boss
  const mw = L.mountW * 0.5;
  const mh = L.mountH * 0.5;
  const cut = 0.036 * S;
  const mountPts = [
    [-mw + cut, mh], [mw - cut, mh], [mw, mh - cut], [mw, -mh + cut],
    [mw - cut, -mh], [-mw + cut, -mh], [-mw, -mh + cut], [-mw, mh - cut]
  ];
  const mountPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mountPts, L.mountD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const mountPlate = markNamedPart(makeMesh('wall_mount_plate', mountPlateGeo, matFrame));
  mountPlate.position.set(0, 0, L.mountD * 0.5);
  animGroup.add(mountPlate);
  mountPlateGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.011 * S], [L.rBolt * 0.72, 0.015 * S], [0, 0.015 * S]
  ], 6);
  for (const [bIdx, bx, by] of [
    ['tl', mw - 0.028 * S, mh - 0.030 * S],
    ['tr', -mw + 0.028 * S, mh - 0.030 * S],
    ['bl', mw - 0.028 * S, -mh + 0.030 * S],
    ['br', -mw + 0.028 * S, -mh + 0.030 * S]
  ]) {
    const bolt = makeMesh(`mount_bolt_${bIdx}`, boltGeo, matTrim);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.mountD - 0.003 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const conduitGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.052 * S, 0.010 * S, 2, L.smoothness));
  const conduitBox = makeMesh('conduit_junction_boss', conduitGeo, matFrame);
  conduitBox.position.set(-0.045 * S, -L.chassisH * 0.5 - 0.020 * S, L.mountD + 0.022 * S);
  animGroup.add(conduitBox);
  conduitGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0.015 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  const cableGland = makeMesh('conduit_cable_gland', glandGeo, matTrim);
  cableGland.rotation.x = Math.PI;
  cableGland.position.set(-0.045 * S, -L.chassisH * 0.5 - 0.042 * S, L.mountD + 0.024 * S);
  animGroup.add(cableGland);
  glandGeo.dispose();

  // 2. Main Armored Chassis & Corner Bumpers
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.018 * S, 2, L.smoothness, 0.96));
  const chassisMesh = markNamedPart(makeMesh('scanner_chassis', chassisGeo, matArmor));
  chassisMesh.position.set(0, 0, L.chassisCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.046 * S, 0.058 * S, 0.048 * S, 0.012 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bTag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const bumper = makeMesh(`corner_bumper_${bTag}`, bumperGeo, matRubber);
      bumper.position.set(
        sx * (L.chassisW * 0.5 - 0.012 * S),
        sy * (L.chassisH * 0.5 - 0.016 * S),
        L.chassisFrontZ - 0.020 * S
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const ventGeo = makeRoundedBox(0.012 * S, 0.010 * S, 0.058 * S, 0.003 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`side_vent_rib_${vi + 1}`, ventGeo, matFrame);
    vent.position.set(-L.chassisW * 0.5 - 0.003 * S, -0.05 * S + vi * 0.024 * S, L.chassisCenterZ);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 3. Status Lightbar & Emergency Override Button
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.92, 0.032 * S, 0.024 * S, 0.006 * S, 2, L.smoothness));
  const ledHousing = markNamedPart(makeMesh('status_led_housing', ledHousingGeo, matFrame));
  ledHousing.position.set(0, L.screenY + L.screenH * 0.5 + 0.026 * S, L.chassisFrontZ + 0.006 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.screenW * 0.72, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.screenY + L.screenH * 0.5 + 0.026 * S, L.chassisFrontZ + 0.015 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const overrideCollarGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.016 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const overrideCollar = makeMesh('override_collar', overrideCollarGeo, matTrim);
  overrideCollar.rotation.x = Math.PI * 0.5;
  overrideCollar.position.set(-L.chassisW * 0.5 - 0.002 * S, -0.135 * S, L.chassisCenterZ + 0.012 * S);
  overrideCollar.rotation.set(0, 0, Math.PI * 0.5);
  animGroup.add(overrideCollar);
  overrideCollarGeo.dispose();

  const overrideBtnGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const overrideBtn = markNamedPart(makeMesh('override_button', overrideBtnGeo, matAlert));
  overrideBtn.rotation.set(0, 0, Math.PI * 0.5);
  overrideBtn.position.set(-L.chassisW * 0.5 - 0.008 * S, -0.135 * S, L.chassisCenterZ + 0.012 * S);
  animGroup.add(overrideBtn);
  overrideBtnGeo.dispose();

  // 4. Recessed OLED Screen Bay & Tactile Keypad Bay
  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('screen_bezel', screenBezelGeo, matFrame));
  screenBezel.position.set(0, L.screenY, L.chassisFrontZ + L.screenD * 0.5 - 0.004 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW - 0.030 * S, L.screenH - 0.030 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const screenBack = makeMesh('screen_display_plate', screenBackGeo, matRubber, false);
  screenBack.position.set(0, L.screenY, L.chassisFrontZ + L.screenD - 0.016 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('screen_oled_ui', screenBack, matScreenDecal, [L.screenW - 0.032 * S, L.screenH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW - 0.028 * S, L.screenH - 0.028 * S, 0.004 * S, 0.001 * S, 1, 2.0);
  const screenGlass = markNamedPart(makeMesh('screen_protective_glass', screenGlassGeo, matGlass, false));
  screenGlass.position.set(0, L.screenY, L.chassisFrontZ + L.screenD - 0.006 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const keypadBezelGeo = makeRecessedPanel(L.keypadW, L.keypadH, L.keypadD, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const keypadBezel = markNamedPart(makeMesh('keypad_bezel', keypadBezelGeo, matFrame));
  keypadBezel.position.set(0, L.keypadY, L.chassisFrontZ + L.keypadD * 0.5 - 0.004 * S);
  animGroup.add(keypadBezel);
  keypadBezelGeo.dispose();

  const keyGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      let keyMat = matRubber;
      if (row === 3 && col === 0) keyMat = matAlert;
      else if (row === 3 && col === 2) keyMat = matConfirm;
      const keyMesh = makeMesh(`keypad_key_${row}_${col}`, keyGeo, keyMat);
      keyMesh.position.set(
        (col - 1) * 0.044 * S,
        L.keypadY + (1.5 - row) * 0.031 * S,
        L.chassisFrontZ + L.keypadD - 0.004 * S
      );
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  // 5. Side Magnetic Card-Swipe Channel (+X Side)
  const cheekThick = 0.022 * S;
  const swipeSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.swipeH, 0.026 * S, 0.008 * S, 2, L.smoothness));
  const swipeSpine = markNamedPart(makeMesh('swipe_rail_spine', swipeSpineGeo, matFrame));
  swipeSpine.position.set(L.swipeX - 0.004 * S, -0.01 * S, L.chassisCenterZ - 0.012 * S);
  animGroup.add(swipeSpine);
  swipeSpineGeo.dispose();

  const innerCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekThick, L.swipeH, L.swipeD, 0.007 * S, 2, L.smoothness));
  const innerCheek = makeMesh('swipe_cheek_inner', innerCheekGeo, matArmor);
  innerCheek.position.set(L.swipeX - L.swipeSlotGap * 0.5 - cheekThick * 0.5, -0.01 * S, L.swipeCenterZ);
  animGroup.add(innerCheek);

  const outerCheek = markNamedPart(makeMesh('swipe_cheek_outer', innerCheekGeo, matArmor));
  outerCheek.position.set(L.swipeX + L.swipeSlotGap * 0.5 + cheekThick * 0.5, -0.01 * S, L.swipeCenterZ);
  animGroup.add(outerCheek);
  innerCheekGeo.dispose();

  mountSurfaceDecal('swipe_hazard_stripe', outerCheek, matHazardDecal, [L.swipeD * 0.72, L.swipeH * 0.68], {
    face: '+x',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const scanStripGeo = makeRoundedBox(0.006 * S, L.swipeH * 0.76, 0.010 * S, 0.002 * S, 1, 2.0);
  const scanStrip = markNamedPart(makeMesh('swipe_laser_strip', scanStripGeo, matLed, false));
  scanStrip.position.set(L.swipeX, -0.01 * S, L.swipeCenterZ - L.swipeD * 0.32);
  animGroup.add(scanStrip);
  scanStripGeo.dispose();

  // 6. Optional Sliding Tactical Keycard (Prismatic Slide)
  if (L.hasInsertedCard) {
    const cardPivot = markNamedPart(mountPivotAtLocal('card_slide_pivot', animGroup, [L.swipeX, 0.035 * S, L.swipeCenterZ + 0.012 * S], {
      role: 'card_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-0.08 * S, 0.06 * S] },
      defaultOpenRatio: 0.0
    }));
    const cardOffset = makeOffsetGroup(cardPivot, 'card_slide_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const cardGeo = makeRoundedBox(0.006 * S, 0.145 * S, 0.088 * S, 0.002 * S, 1, 2.2);
    const cardMesh = markNamedPart(makeMesh('tactical_keycard', cardGeo, matCard));
    cardOffset.add(cardMesh);
    cardGeo.dispose();

    mountSurfaceDecal('keycard_front_label', cardMesh, matCardDecal, [0.082 * S, 0.136 * S], {
      face: '+x',
      surfaceOffset: 0.002 * S,
      parent: cardOffset
    });

    const lanyardGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
    const lanyardRing = makeMesh('keycard_lanyard_ring', lanyardGeo, matTrim);
    lanyardRing.position.set(0, 0.078 * S, 0.022 * S);
    cardOffset.add(lanyardRing);
    lanyardGeo.dispose();
  }

  // 7. Hinged Armored Protective Hood (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const knuckleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.016 * S, -0.018 * S], [0.016 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  for (const [kTag, kx] of [['l', L.chassisW * 0.28], ['r', -L.chassisW * 0.28]]) {
    const baseKnuckle = makeMesh(`hinge_base_knuckle_${kTag}`, knuckleGeo, matFrame);
    baseKnuckle.rotation.z = Math.PI * 0.5;
    baseKnuckle.position.set(kx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(baseKnuckle);

    const lidKnuckle = makeMesh(`hinge_lid_knuckle_${kTag}`, knuckleGeo, matTrim);
    lidKnuckle.rotation.z = Math.PI * 0.5;
    lidKnuckle.position.set(kx * 0.62, 0, 0);
    lidOffset.add(lidKnuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.chassisW * 0.36], [L.rPin, -L.chassisW * 0.36], [L.rPin, L.chassisW * 0.36], [0, L.chassisW * 0.36]
  ], 8);
  const hingePin = makeMesh('hinge_axle_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const hoodDepthFromHinge = L.hoodFrontZ - L.lidHingeZ;
  const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.022 * S, hoodDepthFromHinge + 0.016 * S, 0.007 * S, 2, L.smoothness));
  const hoodTop = markNamedPart(makeMesh('hood_top_canopy', hoodTopGeo, matArmor));
  hoodTop.position.set(0, 0.014 * S, hoodDepthFromHinge * 0.5);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const hoodFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hoodW, L.hoodDropH, 0.020 * S, 0.026 * S, 0.012 * S, 0.005 * S, { upAxis: '+z', omitBack: true }));
  const hoodFront = markNamedPart(makeMesh('hood_front_visor_frame', hoodFrontGeo, matFrame));
  hoodFront.position.set(0, -L.hoodDropH * 0.5 + 0.016 * S, hoodDepthFromHinge);
  lidOffset.add(hoodFront);
  hoodFrontGeo.dispose();

  const hoodGlassGeo = makeRoundedBox(L.hoodW - 0.054 * S, L.hoodDropH - 0.054 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const hoodGlass = markNamedPart(makeMesh('hood_ballistic_glass', hoodGlassGeo, matGlass, false));
  hoodGlass.position.set(0, -L.hoodDropH * 0.5 + 0.016 * S, hoodDepthFromHinge + 0.001 * S);
  lidOffset.add(hoodGlass);
  hoodGlassGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.hoodDropH * 0.82, 0.044 * S, 0.004 * S, 1, L.smoothness));
  for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
    const flange = makeMesh(`hood_side_flange_${fTag}`, flangeGeo, matArmor);
    flange.position.set(sx * (L.hoodW * 0.5 - 0.007 * S), -L.hoodDropH * 0.41 + 0.012 * S, hoodDepthFromHinge - 0.018 * S);
    lidOffset.add(flange);
  }
  flangeGeo.dispose();

  const handleBarGeo = makeRoundedBox(L.hoodW * 0.46, 0.016 * S, 0.018 * S, 0.005 * S, 2, 2.2);
  const handleBar = markNamedPart(makeMesh('hood_grab_handle', handleBarGeo, matTrim));
  handleBar.position.set(0, -L.hoodDropH + 0.028 * S, hoodDepthFromHinge + 0.024 * S);
  lidOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const [hTag, hx] of [['l', L.hoodW * 0.19], ['r', -L.hoodW * 0.19]]) {
    makeStrutBetween(
      `hood_handle_post_${hTag}`,
      [hx, -L.hoodDropH + 0.028 * S, hoodDepthFromHinge + 0.002 * S],
      [hx, -L.hoodDropH + 0.028 * S, hoodDepthFromHinge + 0.024 * S],
      0.006 * S, matFrame, { embed: 0.005 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  // 8. Optional Asymmetric Top-Right Tactical Comms Antenna Module (-X Side)
  if (L.hasAntennaModule) {
    const commsX = -L.chassisW * 0.5 - 0.030 * S;
    const commsY = L.chassisH * 0.24;
    const commsZ = L.mountD + 0.032 * S;
    const commsBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.115 * S, 0.056 * S, 0.010 * S, 2, L.smoothness));
    const commsBox = markNamedPart(makeMesh('comms_transceiver_box', commsBoxGeo, matFrame));
    commsBox.position.set(commsX, commsY, commsZ);
    animGroup.add(commsBox);
    commsBoxGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0], [L.rAntenna * 1.25, 0], [L.rAntenna * 1.25, 0.028 * S],
      [L.rAntenna * 0.85, 0.036 * S], [L.rAntenna * 0.62, 0.165 * S],
      [L.rAntenna * 0.78, 0.180 * S], [0, 0.195 * S]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('comms_antenna_mast', mastGeo, matRubber));
    mastMesh.position.set(commsX, commsY + 0.052 * S, commsZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    const tipBeacon = makeMesh('comms_antenna_tip', tipGeo, matLed, false);
    tipBeacon.position.set(commsX, commsY + 0.246 * S, commsZ);
    animGroup.add(tipBeacon);
    tipGeo.dispose();

    const cablePts = [
      [commsX, commsY - 0.050 * S, commsZ],
      [commsX - 0.024 * S, commsY - 0.110 * S, commsZ + 0.010 * S],
      [commsX - 0.012 * S, commsY - 0.165 * S, commsZ + 0.008 * S],
      [-L.chassisW * 0.5 + 0.008 * S, commsY - 0.175 * S, commsZ + 0.006 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.008 * S, 14, 8, { profile: 'round' });
    const cableMesh = makeMesh('comms_armored_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 9. Standard Sockets & Colliders
  addSocket('slot_1', animGroup, [L.swipeX, L.swipeH * 0.45, L.swipeCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.screenY, L.chassisFrontZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chassisH * 0.5 + 0.005 * S, L.mountD + 0.028 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_scanner_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_scanner_hood',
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