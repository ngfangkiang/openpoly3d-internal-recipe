// Asset: tactical_keypad_lock | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted tactical keypad lock with hinged blast visor, recessed OLED bay, 3x4 backlit matrix,
// prismatic steel deadbolt, and optional side biometric/keycard telemetry module.

export const meta = {
  id: 'tactical_keypad_lock',
  name: 'Tactical Keypad Lock',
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
  sceneTags: ['tactical', 'keypad', 'lock', 'security', 'trigger', 'military', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front keypad interaction center for keycard/hack VFX or hand prompts',
    top_stack: 'Top housing deck for mounting status beacons or compact sensors',
    slot_1: 'Right-side biometric/keycard swipe interaction point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spec_ops_olive',
      options: ['spec_ops_olive', 'cyber_graphite', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
      max: 0.36,
      step: 0.02
    },
    hasBiometricModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spec-Ops Olive Keypad',
      values: { colorway: 'spec_ops_olive', accentColor: '', housingWidth: 0.26, hasBiometricModule: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sealed Keypad',
      values: { colorway: 'cyber_graphite', accentColor: '', housingWidth: 0.20, hasBiometricModule: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Vault Terminal',
      values: { colorway: 'hazard_amber', accentColor: '', housingWidth: 0.34, hasBiometricModule: true, openAmount: 0.9, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ops Backlit Lock',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', housingWidth: 0.28, hasBiometricModule: true, openAmount: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Keypad',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', housingWidth: 0.30, hasBiometricModule: false, openAmount: 0.45, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'security_keycard_reader',
    'armored_blast_door_switch',
    'wall_laser_tripwire',
    'tactical_alarm_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spec_ops_olive', 'cyber_graphite', 'hazard_amber'], 'spec_ops_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.20, 0.36, 0.26);
  const hasBiometricModule = options.hasBiometricModule !== undefined ? Boolean(options.hasBiometricModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasBiometricModule, openAmount, nightMode, scale: scaleVal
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
    spec_ops_olive: {
      body: '#4A5645',
      rubber: '#2B3139',
      metal: '#8F9BA8',
      brass: '#D4A24C',
      keycap: '#38404A',
      accent: '#00E5FF',
      alert: '#FF3B6B',
      confirm: '#3FB950'
    },
    cyber_graphite: {
      body: '#3C4452',
      rubber: '#22272F',
      metal: '#B4C0CC',
      brass: '#8C9AA8',
      keycap: '#2D3440',
      accent: '#00E5FF',
      alert: '#FF3B6B',
      confirm: '#38BDF8'
    },
    hazard_amber: {
      body: '#C6862C',
      rubber: '#2B3038',
      metal: '#7D8794',
      brass: '#E2B44A',
      keycap: '#363C46',
      accent: '#FF9E2C',
      alert: '#FF3B6B',
      confirm: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.spec_ops_olive;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plateD = 0.018 * S;
  const bodyW = housingWidth * S;
  const bodyH = 0.38 * S;
  const bodyD = 0.082 * S;
  const plateW = bodyW + 0.048 * S;
  const plateH = bodyH + 0.048 * S;
  const bodyCenterZ = plateD + bodyD * 0.5 - 0.004 * S;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;
  const bayW = bodyW * 0.80;
  const bayH = bodyH * 0.78;
  const bayD = 0.024 * S;
  const bayRecess = 0.014 * S;
  const bayCenterY = 0.012 * S;
  const bayCenterZ = bodyFrontZ + bayD * 0.5 - 0.004 * S;
  const bayBackZ = bayCenterZ + bayD * 0.5 - bayRecess;
  const hingeY = bodyH * 0.5 - 0.012 * S;
  const hingeZ = bodyCenterZ - 0.004 * S;
  const hoodFrontZ = (bayCenterZ + bayD * 0.5 + 0.022 * S) - hingeZ;
  const hoodW = bodyW * 0.90;
  const hoodH = bodyH * 0.82;
  const bioW = 0.078 * S;
  const bioH = 0.21 * S;
  const bioD = 0.058 * S;
  const bioX = bodyW * 0.5 + bioW * 0.5 + 0.016 * S;
  const bioY = 0.018 * S;
  const bioZ = plateD + bioD * 0.5 + 0.004 * S;
  const boltMaxStroke = 0.038 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, plateD, bodyW, bodyH, bodyD, plateW, plateH,
    bodyCenterZ, bodyFrontZ, bayW, bayH, bayD, bayRecess,
    bayCenterY, bayCenterZ, bayBackZ,
    hingeY, hingeZ, hoodFrontZ, hoodW, hoodH,
    bioW, bioH, bioD, bioX, bioY, bioZ, boltMaxStroke, smoothVal
  });

  const matBody = makeMat('mat_keypad_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_keypad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.80, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_keypad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_keypad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeycap = makeMat('mat_keypad_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_keypad_glass', 'glass_clear', {
    color: '#9ADAF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_keypad_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAlert = makeMat('mat_keypad_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.14, metalness: 0.12,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.35
  });
  const matLedConfirm = makeMat('mat_keypad_confirm', 'emissive_core', {
    color: pal.confirm, roughness: 0.14, metalness: 0.12,
    emissive: pal.confirm, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: pal.confirm, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.confirm, nightEmissiveIntensity: 1.35
  });

  const matScreenDecal = makeCanvasDecal('mat_keypad_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A5C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(16, 16, w - 32, 34);
    ctx2d.fillStyle = '#061017';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SEC-LOCK // AES256', 24, 41, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('[ *  *  *  * ]', w * 0.5, h * 0.62, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ENTER PASSCODE', w * 0.5, h * 0.86, w - 48);
  }, {
    width: 512, height: 256,
    transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.26,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_keypad_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIL-SEC // UNIT 09', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.20 });

  const matHazardDecal = makeCanvasDecal('mat_keypad_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E2A832';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - 10, h);
      ctx2d.lineTo(i - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 48, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spec_ops_olive;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_keypad_body) matByName.mat_keypad_body.color.set(p.body);
    if (matByName.mat_keypad_rubber) matByName.mat_keypad_rubber.color.set(p.rubber);
    if (matByName.mat_keypad_metal) matByName.mat_keypad_metal.color.set(p.metal);
    if (matByName.mat_keypad_brass) matByName.mat_keypad_brass.color.set(p.brass);
    if (matByName.mat_keypad_keycap) matByName.mat_keypad_keycap.color.set(p.keycap);
    if (matByName.mat_keypad_led) {
      matByName.mat_keypad_led.color.set(aHex);
      setDayEmissive(matByName.mat_keypad_led, aHex, 0.28);
      setNightEmissive(matByName.mat_keypad_led, aHex, 1.55);
    }
    if (matByName.mat_keypad_alert) {
      matByName.mat_keypad_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_keypad_alert, p.alert, 0.24);
      setNightEmissive(matByName.mat_keypad_alert, p.alert, 1.35);
    }
    if (matByName.mat_keypad_confirm) {
      matByName.mat_keypad_confirm.color.set(p.confirm);
      setDayEmissive(matByName.mat_keypad_confirm, p.confirm, 0.24);
      setNightEmissive(matByName.mat_keypad_confirm, p.confirm, 1.35);
    }
    if (matByName.mat_keypad_oled) {
      setDayEmissive(matByName.mat_keypad_oled, aHex, 0.26);
      setNightEmissive(matByName.mat_keypad_oled, aHex, 1.15);
    }
  });

  // 1. Wall Backplate, Corner Hex Bolts & Top Armored Conduit
  const cut = 0.026 * S;
  const pHW = L.plateW * 0.5;
  const pHH = L.plateH * 0.5;
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-pHW + cut, pHH], [pHW - cut, pHH],
    [pHW, pHH - cut], [pHW, -pHH + cut],
    [pHW - cut, -pHH], [-pHW + cut, -pHH],
    [-pHW, -pHH + cut], [-pHW, pHH - cut]
  ], L.plateD, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', plateGeo, matRubber));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const rBolt = 0.011 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const mBolt = makeMesh(`wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      mBolt.rotation.x = Math.PI * 0.5;
      mBolt.position.set(sx * (pHW - 0.020 * S), sy * (pHH - 0.020 * S), L.plateD + 0.003 * S);
      animGroup.add(mBolt);
    }
  }
  boltGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.014 * S, 0.022 * S],
    [0.014 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  const topGland = markNamedPart(makeMesh('top_conduit_gland', glandGeo, matMetal));
  topGland.position.set(-L.bodyW * 0.24, L.bodyH * 0.5 - 0.006 * S, L.plateD + L.bodyD * 0.28);
  animGroup.add(topGland);
  glandGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.bodyH * 0.5 + 0.022 * S, L.plateD + L.bodyD * 0.28],
    [-L.bodyW * 0.24, L.bodyH * 0.5 + 0.056 * S, L.plateD + L.bodyD * 0.20],
    [-L.bodyW * 0.24, L.bodyH * 0.5 + 0.062 * S, L.plateD * 0.45]
  ], 0.010 * S, 12, 8);
  const topConduit = makeMesh('top_conduit_pipe', conduitGeo, matRubber);
  animGroup.add(topConduit);
  conduitGeo.dispose();

  // 2. Main Armored Chassis & Protective Rubber Side Bumpers
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.96
  }));
  const chassisMesh = markNamedPart(makeMesh('keypad_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = makeRoundedBox(0.022 * S, L.bodyH * 0.72, L.bodyD * 0.78, 0.008 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`rubber_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), 0, L.bodyCenterZ);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  mountSurfaceDecal('chassis_id_plaque', chassisMesh, matPlaqueDecal, [L.bodyW * 0.62, 0.026 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.41],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Recessed Control Bay, OLED Screen, Status LEDs & 3x4 Backlit Key Matrix
  const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, L.bayRecess, 0.006 * S, { upAxis: '+z' }));
  const controlBayMesh = markNamedPart(makeMesh('control_recess_bay', bayGeo, matRubber));
  controlBayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(controlBayMesh);
  bayGeo.dispose();

  const scrW = L.bayW * 0.78;
  const scrH = L.bayH * 0.27;
  const scrY = L.bayCenterY + L.bayH * 0.28;
  const scrBezelGeo = makeRecessedPanel(scrW + 0.014 * S, scrH + 0.014 * S, 0.012 * S, 0.007 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' });
  const scrBezel = markNamedPart(makeMesh('screen_bezel', scrBezelGeo, matMetal));
  scrBezel.position.set(0, scrY, L.bayBackZ + 0.003 * S);
  animGroup.add(scrBezel);
  scrBezelGeo.dispose();

  const scrBackGeo = makeRoundedBox(scrW, scrH, 0.006 * S, 0.002 * S, 1, 2.2);
  const scrBack = makeMesh('screen_backing', scrBackGeo, matRubber);
  scrBack.position.set(0, scrY, L.bayBackZ + 0.002 * S);
  animGroup.add(scrBack);
  scrBackGeo.dispose();

  mountSurfaceDecal('screen_oled_display', scrBack, matScreenDecal, [scrW * 0.94, scrH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const scrGlassGeo = makeRoundedBox(scrW * 0.98, scrH * 0.96, 0.004 * S, 0.002 * S, 1, 2.2);
  const scrGlass = makeMesh('screen_glass', scrGlassGeo, matGlass, false);
  scrGlass.position.set(0, scrY, L.bayBackZ + 0.010 * S);
  animGroup.add(scrGlass);
  scrGlassGeo.dispose();

  const ledY = scrY - scrH * 0.5 - 0.018 * S;
  const rLed = 0.0075 * S;
  const ledCollarGeo = new THREE.CylinderGeometry(rLed * 1.35, rLed * 1.45, 0.008 * S, 10);
  const ledDomeGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const ledDefs = [
    ['led_status_lock', -scrW * 0.28, matLedAlert],
    ['led_status_net', 0, matLed],
    ['led_status_ready', scrW * 0.28, matLedConfirm]
  ];
  for (const [ledName, lx, lMat] of ledDefs) {
    const collar = makeMesh(`${ledName}_collar`, ledCollarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(lx, ledY, L.bayBackZ + 0.003 * S);
    animGroup.add(collar);

    const dome = makeMesh(ledName, ledDomeGeo, lMat, false);
    dome.position.set(lx, ledY, L.bayBackZ + 0.007 * S);
    animGroup.add(dome);
  }
  ledCollarGeo.dispose();
  ledDomeGeo.dispose();

  const padW = L.bayW * 0.78;
  const padH = L.bayH * 0.50;
  const padY = L.bayCenterY - L.bayH * 0.17;
  const backlightGeo = makeRoundedBox(padW + 0.008 * S, padH + 0.008 * S, 0.005 * S, 0.003 * S, 1, 2.2);
  const backlightMesh = makeMesh('keypad_backlight_rim', backlightGeo, matLed, false);
  backlightMesh.position.set(0, padY, L.bayBackZ + 0.002 * S);
  animGroup.add(backlightMesh);
  backlightGeo.dispose();

  const padBedGeo = makeRoundedBox(padW, padH, 0.008 * S, 0.003 * S, 1, 2.2);
  const padBed = makeMesh('keypad_bed', padBedGeo, matRubber);
  padBed.position.set(0, padY, L.bayBackZ + 0.006 * S);
  animGroup.add(padBed);
  padBedGeo.dispose();

  const cols = 3;
  const rows = 4;
  const keyW = (padW * 0.86) / cols - 0.006 * S;
  const keyH = (padH * 0.86) / rows - 0.006 * S;
  const keyD = 0.012 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.0035 * S, 1, 2.5));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const idx = r * cols + c + 1;
      const kx = (c - 1) * (keyW + 0.008 * S);
      const ky = padY + (1.5 - r) * (keyH + 0.007 * S);
      let kMat = matKeycap;
      if (idx === 10) kMat = matLedAlert;
      if (idx === 12) kMat = matLedConfirm;
      const keyMesh = makeMesh(`keypad_key_${idx}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, L.bayBackZ + 0.012 * S);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  // 4. Hinged Protective Blast Hood (lid_pivot -> lid_open_offset, Z <= baseCenter.z)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.hoodW * 0.34), L.hingeY, L.hingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const rPin = 0.009 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, L.hoodW * 0.86, 10);
  const hingePin = markNamedPart(makeMesh('hinge_pin', pinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.020 * S, L.hoodFrontZ + 0.018 * S, 0.006 * S, 2, 2.4));
  const hoodTopArm = markNamedPart(makeMesh('hood_top_arm', armGeo, matBody));
  hoodTopArm.position.set(0, 0.012 * S, L.hoodFrontZ * 0.5 + 0.004 * S);
  lidOffset.add(hoodTopArm);
  armGeo.dispose();

  mountSurfaceDecal('hood_caution_decal', hoodTopArm, matHazardDecal, [L.hoodW * 0.78, 0.022 * S], {
    face: '+y',
    offsetUV: [0, -L.hoodFrontZ * 0.20],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const shieldThick = 0.018 * S;
  const shieldGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.hoodW, L.hoodH, shieldThick, 0.022 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' }));
  const hoodVisor = markNamedPart(makeMesh('hood_front_visor', shieldGeo, matBody));
  hoodVisor.position.set(0, -L.hoodH * 0.5 + 0.012 * S, L.hoodFrontZ + shieldThick * 0.35);
  lidOffset.add(hoodVisor);
  shieldGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.hoodW - 0.048 * S, L.hoodH - 0.052 * S, 0.006 * S, 0.003 * S, 1, 2.2);
  const visorGlass = makeMesh('hood_visor_glass', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, -L.hoodH * 0.5 + 0.012 * S, L.hoodFrontZ + shieldThick * 0.45);
  lidOffset.add(visorGlass);
  visorGlassGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.014 * S],
    [L.hoodFrontZ + 0.006 * S, 0.014 * S],
    [L.hoodFrontZ + 0.006 * S, -L.hoodH * 0.55],
    [L.hoodFrontZ * 0.42, -L.hoodH * 0.20],
    [0, -0.012 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matRubber);
    cheek.position.set(sx * (L.hoodW * 0.5 - 0.008 * S), 0, 0);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.44, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  const pullTab = makeMesh('hood_pull_tab', tabGeo, matBrass);
  pullTab.position.set(0, -L.hoodH + 0.010 * S, L.hoodFrontZ + shieldThick * 0.62);
  lidOffset.add(pullTab);
  tabGeo.dispose();

  // 5. Side Prismatic Steel Deadbolt & Manual Override Cylinder (-X side)
  const boltY = -L.bodyH * 0.14;
  const boltHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.048 * S, 0.008 * S, 1, 2.4));
  const boltHouse = markNamedPart(makeMesh('deadbolt_housing', boltHouseGeo, matMetal));
  boltHouse.position.set(-L.bodyW * 0.5 - 0.006 * S, boltY, L.bodyCenterZ);
  animGroup.add(boltHouse);
  boltHouseGeo.dispose();

  const overrideGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.020 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const overrideCyl = makeMesh('manual_override_cyl', overrideGeo, matBrass);
  overrideCyl.rotation.z = Math.PI * 0.5;
  overrideCyl.position.set(-L.bodyW * 0.5 - 0.008 * S, boltY + 0.062 * S, L.bodyCenterZ);
  animGroup.add(overrideCyl);
  overrideGeo.dispose();

  const boltPivot = markNamedPart(mountPivotAtLocal('bolt_pivot', animGroup, [-L.bodyW * 0.5 - 0.016 * S, boltY, L.bodyCenterZ], {
    role: 'deadbolt_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.boltMaxStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const boltOffset = makeOffsetGroup(boltPivot, 'bolt_slide_offset', {
    rot: [0, 0, 0],
    pos: [-(1 - openAmount) * L.boltMaxStroke, 0, 0]
  });
  const boltBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const boltBar = markNamedPart(makeMesh('deadbolt_bar', boltBarGeo, matMetal));
  boltBar.position.set(-0.014 * S, 0, 0);
  boltOffset.add(boltBar);
  boltBarGeo.dispose();

  // 6. Optional Side Biometric & Keycard Telemetry Module (+X side)
  if (hasBiometricModule) {
    const bioGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bioW, L.bioH, L.bioD, 0.012 * S, {
      segments: 2, smoothness: L.smoothVal
    }));
    const bioPod = markNamedPart(makeMesh('biometric_pod', bioGeo, matBody));
    bioPod.position.set(L.bioX, L.bioY, L.bioZ);
    animGroup.add(bioPod);
    bioGeo.dispose();

    makeStrutBetween('bio_bracket_top',
      [L.bodyW * 0.5 - 0.010 * S, L.bioY + L.bioH * 0.28, L.bioZ],
      [L.bioX - L.bioW * 0.5 + 0.010 * S, L.bioY + L.bioH * 0.28, L.bioZ],
      0.011 * S, matMetal, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('bio_bracket_bot',
      [L.bodyW * 0.5 - 0.010 * S, L.bioY - L.bioH * 0.28, L.bioZ],
      [L.bioX - L.bioW * 0.5 + 0.010 * S, L.bioY - L.bioH * 0.28, L.bioZ],
      0.011 * S, matMetal, { embed: 0.008 * S, parent: animGroup });

    const scanFrameGeo = makeRecessedPanel(L.bioW * 0.72, L.bioH * 0.42, 0.014 * S, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
    const scanFrame = makeMesh('bio_scan_frame', scanFrameGeo, matRubber);
    scanFrame.position.set(L.bioX, L.bioY + L.bioH * 0.10, L.bioZ + L.bioD * 0.5 + 0.003 * S);
    animGroup.add(scanFrame);
    scanFrameGeo.dispose();

    const scanGlowGeo = makeRoundedBox(L.bioW * 0.48, L.bioH * 0.26, 0.005 * S, 0.002 * S, 1, 2.2);
    const scanGlow = makeMesh('bio_scan_glow', scanGlowGeo, matLed, false);
    scanGlow.position.set(L.bioX, L.bioY + L.bioH * 0.10, L.bioZ + L.bioD * 0.5 + 0.005 * S);
    animGroup.add(scanGlow);
    scanGlowGeo.dispose();

    const cardTrackGeo = makeRecessedPanel(0.018 * S, L.bioH * 0.76, 0.022 * S, 0.004 * S, 0.010 * S, 0.002 * S, { upAxis: '+x' });
    const cardTrack = makeMesh('bio_card_slot', cardTrackGeo, matRubber);
    cardTrack.position.set(L.bioX + L.bioW * 0.5 + 0.004 * S, L.bioY, L.bioZ);
    animGroup.add(cardTrack);
    cardTrackGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.011 * S, 0.018 * S],
      [0.007 * S, 0.024 * S], [0.005 * S, 0.088 * S],
      [0.007 * S, 0.096 * S], [0, 0.102 * S]
    ], 10);
    const bioAnt = markNamedPart(makeMesh('bio_rf_antenna', antGeo, matRubber));
    bioAnt.position.set(L.bioX, L.bioY + L.bioH * 0.5 - 0.008 * S, L.bioZ - 0.006 * S);
    animGroup.add(bioAnt);
    antGeo.dispose();

    const cableGeo = makeTaperedTube([
      [L.bioX, L.bioY - L.bioH * 0.5 + 0.008 * S, L.bioZ],
      [L.bioX - 0.010 * S, L.bioY - L.bioH * 0.5 - 0.036 * S, L.bioZ],
      [L.bodyW * 0.34, -L.bodyH * 0.5 - 0.024 * S, L.bodyCenterZ],
      [L.bodyW * 0.24, -L.bodyH * 0.5 + 0.010 * S, L.bodyCenterZ]
    ], 0.0085 * S, 14, 8);
    const bioCable = makeMesh('bio_conduit_cable', cableGeo, matRubber);
    animGroup.add(bioCable);
    cableGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY - 0.03 * S, L.bayCenterZ + L.bayD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + 0.012 * S, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [
    hasBiometricModule ? L.bioX + L.bioW * 0.5 + 0.015 * S : L.bodyW * 0.5 + 0.018 * S,
    L.bioY,
    L.bodyCenterZ
  ], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([backplateMesh, chassisMesh, controlBayMesh], {
    name: 'col_keypad_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(lidOffset, {
    name: 'col_keypad_hood',
    type: 'box',
    parentNode: lidPivot,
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