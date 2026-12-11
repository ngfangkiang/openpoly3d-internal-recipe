// Asset: carbon_monoxide_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'carbon_monoxide_detector',
  name: 'Carbon Monoxide Detector',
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
  affordances: ['placeable_wall', 'interactive_alarm', 'openable_hatch', 'customizable_colorway'],
  sceneTags: ['safety', 'sensor', 'detector', 'alarm', 'electronics', 'smart_home', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-opening service bay for 9V battery cell or diagnostic sensor module',
    top_stack: 'Top crown of hinged service lid for status beacon or small clip-on sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clean_white',
      options: ['clean_white', 'industrial_yellow', 'slate_smart']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasConduitGuard: {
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
      label: 'Home Safety White',
      values: {
        colorway: 'clean_white',
        accentColor: '',
        housingWidth: 0.30,
        hasConduitGuard: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Smart Sensor',
      values: {
        colorway: 'slate_smart',
        accentColor: '',
        housingWidth: 0.24,
        hasConduitGuard: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Industrial Heavy Monitor',
      values: {
        colorway: 'industrial_yellow',
        accentColor: '',
        housingWidth: 0.38,
        hasConduitGuard: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Alarm Alert',
      values: {
        colorway: 'slate_smart',
        accentColor: '#FF3B30',
        housingWidth: 0.32,
        hasConduitGuard: true,
        openAmount: 0.0,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Calibration Mode',
      values: {
        colorway: 'industrial_yellow',
        accentColor: '#00E5FF',
        housingWidth: 0.34,
        hasConduitGuard: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_smoke_alarm',
    'emergency_pull_station',
    'smart_thermostat_panel',
    'fire_extinguisher_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clean_white', 'industrial_yellow', 'slate_smart'], 'clean_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.24, 0.38, 0.30);
  const hasConduitGuard = options.hasConduitGuard !== undefined ? Boolean(options.hasConduitGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasConduitGuard, openAmount, nightMode, scale: scaleVal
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
    clean_white: {
      body: '#EEF2F6',
      backplate: '#CBD5E1',
      trim: '#363E4A',
      metal: '#B8C4D0',
      button: '#D94336',
      alarm: '#FF3B30',
      power: '#2ECC71',
      lcdGlow: '#38BDF8',
      battery: '#2B3544',
      copper: '#D48A42'
    },
    industrial_yellow: {
      body: '#EAB308',
      backplate: '#3E4652',
      trim: '#262B33',
      metal: '#A6B2BF',
      button: '#C93B4B',
      alarm: '#FF5722',
      power: '#3FB950',
      lcdGlow: '#FF9E2C',
      battery: '#1E242E',
      copper: '#D4A24C'
    },
    slate_smart: {
      body: '#475569',
      backplate: '#293240',
      trim: '#1E242E',
      metal: '#CBD5E1',
      button: '#E05A47',
      alarm: '#FF3B6B',
      power: '#00E5FF',
      lcdGlow: '#00E5FF',
      battery: '#2D3748',
      copper: '#D99B52'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clean_white;
  const alarmHex = resolveHex(accentColor, pal.alarm);
  const lcdGlowHex = resolveHex(accentColor, pal.lcdGlow);

  const S = scaleVal;
  const baseW = housingWidth * S;
  const baseH = 0.29 * S;
  const baseD = 0.115 * S;
  const backW = baseW + 0.036 * S;
  const backH = baseH + 0.032 * S;
  const backD = 0.022 * S;
  const lidH = 0.034 * S;
  const lidArchH = 0.020 * S;
  const lidHingeY = baseH;
  const lidHingeZ = -baseD * 0.5;
  const lcdW = baseW * 0.72;
  const lcdH = baseH * 0.34;
  const lcdD = 0.022 * S;
  const lcdY = baseH * 0.71;
  const rSpeaker = baseW * 0.165;
  const rLed = 0.0085 * S;
  const rSensor = 0.028 * S;
  const rScrew = 0.009 * S;
  const rRail = 0.0095 * S;
  const rGland = 0.017 * S;
  const sideVentD = 0.016 * S;
  const sideVentH = baseH * 0.44;
  const sideVentL = baseD * 0.54;

  const L = strictLayout({
    S, baseW, baseH, baseD, backW, backH, backD,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    lcdW, lcdH, lcdD, lcdY,
    rSpeaker, rLed, rSensor, rScrew, rRail, rGland,
    sideVentD, sideVentH, sideVentL,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_detector_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBackplate = makeMat('mat_detector_backplate', 'secondary_trim', {
    color: pal.backplate,
    roughness: 0.68,
    metalness: 0.08,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_detector_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.06,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_detector_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_detector_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matButton = makeMat('mat_detector_button', 'secondary_trim', {
    color: pal.button,
    roughness: 0.36,
    metalness: 0.04
  });
  const matBattery = makeMat('mat_detector_battery', 'secondary_trim', {
    color: pal.battery,
    roughness: 0.62,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLedPower = makeMat('mat_detector_led_power', 'emissive_core', {
    color: pal.power,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.power,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: pal.power,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.power,
    nightEmissiveIntensity: 1.25
  });
  const matLedAlarm = makeMat('mat_detector_led_alarm', 'emissive_core', {
    color: alarmHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: alarmHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: alarmHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: alarmHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_detector_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#13222A';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#0F1B22';
    ctx2d.fillRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = '#7DD3FC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CO LEVEL', 36, 62, 180);

    ctx2d.fillStyle = '#2ECC71';
    ctx2d.fillRect(w - 118, 36, 72, 28);
    ctx2d.fillStyle = '#0F1B22';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SAFE', w - 82, 57, 64);

    ctx2d.fillStyle = '#E0F2FE';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('000', 36, 166, 250);

    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PPM', 300, 162, 95);

    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 194, 58, 26);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillRect(94, 201, 7, 12);
    ctx2d.fillStyle = '#2ECC71';
    ctx2d.fillRect(41, 199, 13, 16);
    ctx2d.fillRect(58, 199, 13, 16);
    ctx2d.fillRect(75, 199, 13, 16);

    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('PEAK 002 | 9V OK', w - 36, 215, 250);
  }, {
    width: 512,
    height: 256,
    roughness: 0.24,
    metalness: 0.08,
    transparent: false,
    emissive: lcdGlowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: lcdGlowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lcdGlowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matBackLabel = makeCanvasDecal('mat_detector_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CO-3D ELECTROCHEMICAL', w * 0.5, 38, w - 28);

    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('POWER: 9V DC / 120V AC', w * 0.5, 68, w - 28);
    ctx2d.fillText('ALARM: 85dB @ 3M', w * 0.5, 94, w - 28);

    ctx2d.fillStyle = '#B91C1C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TEST WEEKLY - DO NOT PAINT', w * 0.5, 118, w - 28);
  }, {
    width: 256,
    height: 128,
    roughness: 0.65,
    metalness: 0.02,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clean_white;
    const aHex = rHex(applied.accentColor, p.alarm);
    const lHex = rHex(applied.accentColor, p.lcdGlow);
    if (matByName.mat_detector_body) matByName.mat_detector_body.color.set(p.body);
    if (matByName.mat_detector_backplate) matByName.mat_detector_backplate.color.set(p.backplate);
    if (matByName.mat_detector_trim) matByName.mat_detector_trim.color.set(p.trim);
    if (matByName.mat_detector_metal) matByName.mat_detector_metal.color.set(p.metal);
    if (matByName.mat_detector_copper) matByName.mat_detector_copper.color.set(p.copper);
    if (matByName.mat_detector_button) matByName.mat_detector_button.color.set(p.button);
    if (matByName.mat_detector_battery) matByName.mat_detector_battery.color.set(p.battery);
    if (matByName.mat_detector_led_power) {
      matByName.mat_detector_led_power.color.set(p.power);
      setDayEmissive(matByName.mat_detector_led_power, p.power, 0.24);
      setNightEmissive(matByName.mat_detector_led_power, p.power, 1.25);
    }
    if (matByName.mat_detector_led_alarm) {
      matByName.mat_detector_led_alarm.color.set(aHex);
      setDayEmissive(matByName.mat_detector_led_alarm, aHex, 0.18);
      setNightEmissive(matByName.mat_detector_led_alarm, aHex, 1.55);
    }
    if (matByName.mat_detector_lcd_decal) {
      setDayEmissive(matByName.mat_detector_lcd_decal, lHex, 0.22);
      setNightEmissive(matByName.mat_detector_lcd_decal, lHex, 1.05);
    }
  });

  // 1. Wall mounting backplate & 4 corner fasteners
  const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.012 * S, 2, L.smoothness));
  const backMesh = markNamedPart(makeMesh('detector_backplate', backGeo, matBackplate));
  backMesh.position.set(0, L.baseH * 0.5, -L.baseD * 0.5 - L.backD * 0.5 + 0.009 * S);
  animGroup.add(backMesh);
  backGeo.dispose();

  mountSurfaceDecal('detector_back_plate_decal', backMesh, matBackLabel, [L.backW * 0.62, L.backH * 0.34], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screwGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rScrew * 0.9, -0.006 * S],
    [L.rScrew, 0.002 * S],
    [L.rScrew * 0.65, 0.006 * S],
    [0, 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`detector_mount_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(
        sx * (L.backW * 0.5 - 0.014 * S),
        L.baseH * 0.5 + sy * (L.backH * 0.5 - 0.014 * S),
        -L.baseD * 0.5 + 0.004 * S
      );
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 2. Main hollow housing with upper service cavity
  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.024 * S, L.baseH * 0.36, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('detector_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Recessed front LCD display bezel, screen, decal & polycarbonate lens
  const lcdBezelZ = L.baseD * 0.5 + L.lcdD * 0.5 - 0.004 * S;
  const lcdBezelGeo = makeRecessedPanel(L.lcdW, L.lcdH, L.lcdD, 0.013 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const lcdBezel = markNamedPart(makeMesh('detector_lcd_bezel', lcdBezelGeo, matTrim));
  lcdBezel.position.set(0, L.lcdY, lcdBezelZ);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  const lcdScreenW = L.lcdW - 0.028 * S;
  const lcdScreenH = L.lcdH - 0.028 * S;
  const lcdScreenGeo = makeRoundedBox(lcdScreenW, lcdScreenH, 0.008 * S, 0.002 * S, 1, 2.5);
  const lcdScreen = markNamedPart(makeMesh('detector_lcd_screen', lcdScreenGeo, matTrim));
  lcdScreen.position.set(0, L.lcdY, L.baseD * 0.5 + 0.007 * S);
  animGroup.add(lcdScreen);
  lcdScreenGeo.dispose();

  mountSurfaceDecal('detector_lcd_decal', lcdScreen, matLcdDecal, [lcdScreenW * 0.96, lcdScreenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdScreenW + 0.004 * S, lcdScreenH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const lcdGlass = markNamedPart(makeMesh('detector_lcd_glass', lcdGlassGeo, matGlass, false));
  lcdGlass.position.set(0, L.lcdY, L.baseD * 0.5 + 0.019 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // 4. Three status LEDs (Power, Fault, Alarm)
  const ledCollarGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rLed * 1.42, -0.006 * S],
    [L.rLed * 1.42, 0.004 * S],
    [L.rLed * 1.10, 0.007 * S],
    [0, 0.007 * S]
  ], 12);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledY = L.baseH * 0.465;
  const ledSpecs = [
    ['power', -L.baseW * 0.22, matLedPower],
    ['fault', 0, matCopper],
    ['alarm', L.baseW * 0.22, matLedAlarm]
  ];
  for (const [tag, lx, lMat] of ledSpecs) {
    const collar = makeMesh(`detector_led_collar_${tag}`, ledCollarGeo, matTrim);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(lx, ledY, L.baseD * 0.5 + 0.002 * S);
    animGroup.add(collar);

    const dome = markNamedPart(makeMesh(`detector_led_${tag}`, ledDomeGeo, lMat, false));
    dome.position.set(lx, ledY, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(dome);
  }
  ledCollarGeo.dispose();
  ledDomeGeo.dispose();

  // 5. Lower-left acoustic siren grille boss + louver slats
  const speakerX = -L.baseW * 0.19;
  const speakerY = L.baseH * 0.23;
  const speakerGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rSpeaker, -0.008 * S],
    [L.rSpeaker, 0.006 * S],
    [L.rSpeaker * 0.88, 0.012 * S],
    [0, 0.012 * S]
  ], 20);
  const speakerBoss = markNamedPart(makeMesh('detector_siren_grille', speakerGeo, matTrim));
  speakerBoss.rotation.x = Math.PI * 0.5;
  speakerBoss.position.set(speakerX, speakerY, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(speakerBoss);
  speakerGeo.dispose();

  const speakerRingGeo = new THREE.TorusGeometry(L.rSpeaker * 0.86, 0.0045 * S, 8, 20);
  const speakerRing = makeMesh('detector_siren_ring', speakerRingGeo, matMetal);
  speakerRing.position.set(speakerX, speakerY, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(speakerRing);
  speakerRingGeo.dispose();

  for (let i = -1; i <= 1; i++) {
    const slatW = L.rSpeaker * (i === 0 ? 1.48 : 1.18);
    const slatGeo = makeRoundedBox(slatW, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const slat = makeMesh(`detector_siren_slat_${i + 2}`, slatGeo, matBody);
    slat.position.set(speakerX, speakerY + i * 0.018 * S, L.baseD * 0.5 + 0.015 * S);
    animGroup.add(slat);
    slatGeo.dispose();
  }

  // 6. Lower-right chunky tactile TEST / SILENCE button
  const btnX = L.baseW * 0.22;
  const btnY = L.baseH * 0.23;
  const btnCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.068 * S, 0.016 * S, 0.012 * S, 2, 2.3));
  const btnCollar = markNamedPart(makeMesh('detector_test_collar', btnCollarGeo, matTrim));
  btnCollar.position.set(btnX, btnY, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(btnCollar);
  btnCollarGeo.dispose();

  const btnCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.050 * S, 0.022 * S, 0.012 * S, 2, 2.2));
  const btnCap = markNamedPart(makeMesh('detector_test_button', btnCapGeo, matButton));
  btnCap.position.set(btnX, btnY, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(btnCap);
  btnCapGeo.dispose();

  // 7. Left & right recessed air-intake vents (native +/-X orientation)
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(
      L.sideVentD, L.sideVentH, L.sideVentL,
      0.009 * S, 0.007 * S, 0.004 * S,
      { upAxis: sx > 0 ? '+x' : '-x' }
    );
    const vent = makeMesh(`detector_side_vent_${sideTag}`, ventGeo, matTrim);
    vent.position.set(sx * (L.baseW * 0.5 + L.sideVentD * 0.5 - 0.004 * S), L.baseH * 0.48, 0.004 * S);
    animGroup.add(vent);
    ventGeo.dispose();
  }

  // 8. Interior electrochemical CO sensor canister & 9V battery inside upper service bay
  const bayFloorY = L.baseH - L.baseH * 0.36;
  const sensorGeo = makeLatheProfile([
    [0, 0],
    [L.rSensor, 0],
    [L.rSensor, 0.052 * S],
    [L.rSensor * 0.82, 0.062 * S],
    [0, 0.062 * S]
  ], 14);
  const sensorCell = markNamedPart(makeMesh('detector_co_sensor_cell', sensorGeo, matMetal));
  sensorCell.position.set(-L.baseW * 0.21, bayFloorY - 0.008 * S, 0);
  animGroup.add(sensorCell);
  sensorGeo.dispose();

  const sensorRingGeo = new THREE.TorusGeometry(L.rSensor * 0.76, 0.0038 * S, 8, 14);
  const sensorRing = makeMesh('detector_co_sensor_ring', sensorRingGeo, matCopper);
  sensorRing.rotation.x = Math.PI * 0.5;
  sensorRing.position.set(-L.baseW * 0.21, bayFloorY + 0.054 * S, 0);
  animGroup.add(sensorRing);
  sensorRingGeo.dispose();

  const batGeo = makeRoundedBox(0.064 * S, 0.056 * S, 0.042 * S, 0.006 * S, 1, 2.5);
  const batBody = markNamedPart(makeMesh('detector_battery_9v', batGeo, matBattery));
  batBody.position.set(L.baseW * 0.16, bayFloorY + 0.022 * S, 0);
  animGroup.add(batBody);
  batGeo.dispose();

  const batCapGeo = makeRoundedBox(0.066 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.5);
  const batCap = makeMesh('detector_battery_cap', batCapGeo, matCopper);
  batCap.position.set(L.baseW * 0.16, bayFloorY + 0.052 * S, 0);
  animGroup.add(batCap);
  batCapGeo.dispose();

  const termGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 8);
  for (const [ti, tx] of [[1, -0.014 * S], [2, 0.014 * S]]) {
    const term = makeMesh(`detector_battery_term_${ti}`, termGeo, matMetal);
    term.position.set(L.baseW * 0.16 + tx, bayFloorY + 0.062 * S, 0);
    animGroup.add(term);
  }
  termGeo.dispose();

  // 9. Hinged top service & calibration cover (Zeroed Rest Pose at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.30, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW * 1.01, L.baseW * 0.94, L.lidH,
    L.baseD * 1.01, L.baseD * 0.92, L.lidArchH,
    { hollow: true, wallThickness: 0.018 * S }
  );
  const lidMesh = markNamedPart(makeMesh('detector_service_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidGripGeo = makeRoundedBox(L.baseW * 0.54, 0.007 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let i = -1; i <= 1; i++) {
    const grip = makeMesh(`detector_lid_ridge_${i + 2}`, lidGripGeo, matTrim);
    grip.position.set(0, L.lidH + L.lidArchH - 0.002 * S, L.baseD * 0.5 + i * 0.022 * S);
    lidOffset.add(grip);
  }
  lidGripGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.010 * S], [0.026 * S, 0.010 * S], [0.020 * S, -0.016 * S], [-0.020 * S, -0.016 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const latch = markNamedPart(makeMesh('detector_lid_latch', latchGeo, matMetal));
  latch.position.set(0, 0.002 * S, L.baseD + 0.004 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`detector_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * L.baseW * 0.28, 0.004 * S, 0.002 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 10. Optional industrial bumper guard rails & lower cable conduit gland
  if (hasConduitGuard) {
    const railX = L.baseW * 0.5 + 0.024 * S;
    const railZ = L.baseD * 0.22;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const railGeo = makeTaperedTube([
        [sx * (L.baseW * 0.5 - 0.010 * S), L.baseH * 0.16, railZ],
        [sx * railX, L.baseH * 0.20, railZ],
        [sx * railX, L.baseH * 0.78, railZ],
        [sx * (L.baseW * 0.5 - 0.010 * S), L.baseH * 0.82, railZ]
      ], L.rRail, 16, 10, { capEnds: true });
      const rail = markNamedPart(makeMesh(`detector_guard_rail_${sideTag}`, railGeo, matMetal));
      animGroup.add(rail);
      railGeo.dispose();

      makeStrutBetween(
        `detector_guard_strut_${sideTag}`,
        [sx * (L.baseW * 0.5 - 0.012 * S), L.baseH * 0.49, railZ],
        [sx * railX, L.baseH * 0.49, railZ],
        L.rRail * 0.75,
        matTrim,
        { embed: 0.008 * S, parent: animGroup }
      );
    }

    const glandGeo = makeLatheProfile([
      [0, 0],
      [L.rGland * 1.15, 0],
      [L.rGland * 1.15, 0.014 * S],
      [L.rGland * 0.88, 0.020 * S],
      [L.rGland * 0.96, 0.032 * S],
      [L.rGland * 0.62, 0.044 * S],
      [0, 0.044 * S]
    ], 12);
    const gland = markNamedPart(makeMesh('detector_conduit_gland', glandGeo, matMetal));
    gland.rotation.x = Math.PI;
    gland.position.set(L.baseW * 0.26, 0.012 * S, -0.006 * S);
    animGroup.add(gland);
    glandGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_detector_body',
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