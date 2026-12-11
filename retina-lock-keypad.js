// Asset: retina_lock_keypad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted biometric retina scanner and tactile keypad with hinged armored visor and optional RFID reader.

export const meta = {
  id: 'retina_lock_keypad',
  name: 'Retina Lock Keypad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'biometric_scanner', 'customizable_colorway'],
  sceneTags: ['scifi', 'security', 'keypad', 'biometric', 'retina', 'lock', 'trigger', 'terminal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Biometric scanner focal interaction point for scan-beam VFX or status icons',
    top_stack: 'Top center of hinged armored visor for small status beacons or security tags',
    slot_1: 'Bottom armored conduit port for wall cable routing or power junction pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'lab_ivory', 'vault_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasKeycardReader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      label: 'Tactical Retina Terminal',
      values: { colorway: 'tactical_slate', accentColor: '', panelWidth: 0.32, hasKeycardReader: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Lab Keypad',
      values: { colorway: 'lab_ivory', accentColor: '', panelWidth: 0.26, hasKeycardReader: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Vault Lockdown Unit',
      values: { colorway: 'vault_crimson', accentColor: '', panelWidth: 0.40, hasKeycardReader: true, openAmount: 1.0, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Active Night Biometric Scan',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', panelWidth: 0.34, hasKeycardReader: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Scanner',
      values: { colorway: 'lab_ivory', accentColor: '#FF9E2C', panelWidth: 0.36, hasKeycardReader: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'security_keycard_badge',
    'armored_bulkhead_door',
    'wall_laser_tripwire',
    'cctv_dome_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'lab_ivory', 'vault_crimson'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.26, 0.40, 0.32);
  const hasKeycardReader = options.hasKeycardReader !== undefined ? Boolean(options.hasKeycardReader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasKeycardReader, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: { body: '#454E5B', trim: '#2B313B', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22272F', key: '#586270', accent: '#00E5FF', alert: '#FF3B6B' },
    lab_ivory:      { body: '#DFE5EC', trim: '#566272', metal: '#C6D0DA', brass: '#CFA052', rubber: '#323842', key: '#EEF3F7', accent: '#3FB950', alert: '#FF5A36' },
    vault_crimson:  { body: '#5D2932', trim: '#2B2428', metal: '#AEB8C4', brass: '#E0AE4C', rubber: '#1F1E22', key: '#4B3A40', accent: '#FF9E2C', alert: '#FF2A55' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = panelWidth * S;
  const bodyH = 0.50 * S;
  const bodyD = 0.088 * S;
  const backPlateW = bodyW + 0.044 * S;
  const backPlateH = bodyH + 0.044 * S;
  const backPlateD = 0.022 * S;
  const bodyCenterZ = backPlateD - 0.006 * S + bodyD * 0.5;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;
  const recessDepth = 0.024 * S;
  const cavityBackZ = bodyFrontZ - recessDepth;
  const scannerY = bodyH * 0.22;
  const rScanner = Math.min(bodyW * 0.25, 0.074 * S);
  const rLens = rScanner * 0.68;
  const screenY = -bodyH * 0.02;
  const screenW = bodyW * 0.68;
  const screenH = 0.068 * S;
  const keypadCenterY = -bodyH * 0.27;
  const keypadW = bodyW * 0.68;
  const keypadH = bodyH * 0.34;
  const lidHingeY = bodyH * 0.45;
  const lidHingeZ = bodyCenterZ - 0.008 * S;
  const lidW = bodyW * 0.86;
  const lidSpanZ = bodyFrontZ - lidHingeZ + 0.052 * S;
  const lidDropY = bodyH * 0.50;
  const readerW = 0.064 * S;
  const readerH = 0.20 * S;
  const readerD = 0.068 * S;
  const readerX = bodyW * 0.5 + 0.018 * S + readerW * 0.5;
  const readerY = -bodyH * 0.08;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, backPlateW, backPlateH, backPlateD,
    bodyCenterZ, bodyFrontZ, recessDepth, cavityBackZ,
    scannerY, rScanner, rLens, screenY, screenW, screenH,
    keypadCenterY, keypadW, keypadH,
    lidHingeY, lidHingeZ, lidW, lidSpanZ, lidDropY,
    readerW, readerH, readerD, readerX, readerY, smoothness
  });

  const matBody = makeMat('mat_keypad_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_keypad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.14
  });
  const matRubber = makeMat('mat_keypad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_keypad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_keypad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKey = makeMat('mat_keypad_key', 'primary_surface', {
    color: pal.key, roughness: 0.42, metalness: 0.05
  });
  const matAlert = makeMat('mat_keypad_alert', 'emissive_core', {
    color: pal.alert, roughness: 0.18, metalness: 0.10,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.15
  });
  const matCore = makeMat('mat_retina_core', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.40,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_scanner_glass', 'glass_clear', {
    color: '#A8E4FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  const matScreenDecal = makeCanvasDecal('mat_oled_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = accentHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RETINA ID', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#9CEEFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SCAN READY', w * 0.5, h * 0.72, w - 48);
    for (let i = 0; i < 8; i++) {
      const barH = 14 + ((i * 19) % 28);
      ctx2d.fillStyle = i < 5 ? accentHex : '#234458';
      ctx2d.fillRect(36 + i * 24, h - 28 - barH, 14, barH);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.06,
    transparent: false,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.30,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matReticleDecal = makeCanvasDecal('mat_retina_reticle', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.08, cx, cy, rad);
    grad.addColorStop(0, '#07131D');
    grad.addColorStop(0.55, '#0F2A3D');
    grad.addColorStop(1, '#061018');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.52, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.58, cy + Math.sin(a) * rad * 0.58);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.16, metalness: 0.10,
    clipCircle: true,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.42,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.42,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_security_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillRect(0, h - 28, w, 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SEC-04', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_keypad_body) matByName.mat_keypad_body.color.set(p.body);
    if (matByName.mat_keypad_trim) matByName.mat_keypad_trim.color.set(p.trim);
    if (matByName.mat_keypad_rubber) matByName.mat_keypad_rubber.color.set(p.rubber);
    if (matByName.mat_keypad_metal) matByName.mat_keypad_metal.color.set(p.metal);
    if (matByName.mat_keypad_brass) matByName.mat_keypad_brass.color.set(p.brass);
    if (matByName.mat_keypad_key) matByName.mat_keypad_key.color.set(p.key);
    if (matByName.mat_keypad_alert) {
      matByName.mat_keypad_alert.color.set(p.alert);
      setDayEmissive(matByName.mat_keypad_alert, p.alert, 0.25);
      setNightEmissive(matByName.mat_keypad_alert, p.alert, 1.15);
    }
    if (matByName.mat_retina_core) {
      matByName.mat_retina_core.color.set(aHex);
      setDayEmissive(matByName.mat_retina_core, aHex, 0.40);
      setNightEmissive(matByName.mat_retina_core, aHex, 1.55);
    }
    if (matByName.mat_oled_screen) {
      setDayEmissive(matByName.mat_oled_screen, aHex, 0.30);
      setNightEmissive(matByName.mat_oled_screen, aHex, 0.95);
    }
    if (matByName.mat_retina_reticle) {
      setDayEmissive(matByName.mat_retina_reticle, aHex, 0.42);
      setNightEmissive(matByName.mat_retina_reticle, aHex, 1.25);
    }
  });

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.012 * S, 2, L.smoothness));
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 6);
  boltGeo.rotateX(Math.PI / 2);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.backPlateW * 0.5 - 0.018 * S), sy * (L.backPlateH * 0.5 - 0.018 * S), L.backPlateD + 0.002 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, L.recessDepth, 0.010 * S, { face: '+z' });
  const chassis = markNamedPart(makeMesh('keypad_chassis', chassisGeo, matBody));
  chassis.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.84, L.bodyD * 0.72, 0.008 * S, 2, 2.3));
  const sideRivetGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
  sideRivetGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), 0, L.bodyCenterZ - 0.004 * S);
    animGroup.add(bumper);

    for (const sy of [-0.30, 0.30]) {
      const sRivet = makeMesh(`bumper_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, sideRivetGeo, matBrass);
      sRivet.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), sy * L.bodyH, L.bodyCenterZ - 0.004 * S);
      animGroup.add(sRivet);
    }
  }
  bumperGeo.dispose();
  sideRivetGeo.dispose();

  const conduitCollarGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.022 * S, 0.016 * S],
    [0.022 * S, 0.036 * S],
    [0.026 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  const conduitCollar = markNamedPart(makeMesh('bottom_conduit_collar', conduitCollarGeo, matMetal));
  conduitCollar.position.set(0, -L.bodyH * 0.5 - 0.034 * S, L.bodyCenterZ - 0.010 * S);
  animGroup.add(conduitCollar);
  conduitCollarGeo.dispose();

  const cableGeo = makeTaperedTube([
    [0, -L.bodyH * 0.5 - 0.028 * S, L.bodyCenterZ - 0.010 * S],
    [0, -L.bodyH * 0.5 - 0.064 * S, L.bodyCenterZ - 0.012 * S],
    [0, -L.bodyH * 0.5 - 0.072 * S, L.backPlateD * 0.5]
  ], [0.013 * S, 0.012 * S, 0.012 * S], 10, 8);
  const powerCable = makeMesh('bottom_power_cable', cableGeo, matRubber);
  animGroup.add(powerCable);
  cableGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rScanner * 1.12, 0],
    [L.rScanner * 1.12, 0.016 * S],
    [L.rScanner * 1.02, 0.034 * S],
    [L.rScanner * 0.86, 0.040 * S],
    [L.rLens * 1.04, 0.032 * S],
    [L.rLens * 1.04, 0.016 * S],
    [0, 0.016 * S]
  ], 20));
  bezelGeo.rotateX(Math.PI / 2);
  const scannerBezel = markNamedPart(makeMesh('retina_scanner_bezel', bezelGeo, matTrim));
  scannerBezel.position.set(0, L.scannerY, L.cavityBackZ - 0.004 * S);
  animGroup.add(scannerBezel);
  bezelGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + i * (Math.PI / 2);
    const lug = makeMesh(`scanner_lug_${i + 1}`, lugGeo, matMetal);
    lug.position.set(Math.cos(ang) * L.rScanner * 1.05, L.scannerY + Math.sin(ang) * L.rScanner * 1.05, L.cavityBackZ + 0.016 * S);
    lug.rotation.z = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.scannerY, L.cavityBackZ + 0.014 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 14, spinAxis: 'z' }
  }));

  const discGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  discGeo.rotateX(Math.PI / 2);
  const scannerDisc = markNamedPart(makeMesh('retina_optic_disc', discGeo, matTrim, false));
  corePivot.add(scannerDisc);
  discGeo.dispose();

  mountSurfaceDecal('retina_reticle_decal', scannerDisc, matReticleDecal, [L.rLens * 1.78, L.rLens * 1.78], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: corePivot
  });

  const irisRing = makeMesh('retina_glow_ring', new THREE.TorusGeometry(L.rLens * 0.90, 0.0048 * S, 8, 24), matCore, false);
  irisRing.position.set(0, 0, 0.014 * S);
  corePivot.add(irisRing);

  const domeGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rLens * 0.45, 0.020 * S],
    [L.rLens * 0.82, 0.013 * S],
    [L.rLens * 0.98, 0.002 * S],
    [0, 0.002 * S]
  ], 18);
  domeGeo.rotateX(Math.PI / 2);
  const lensDome = markNamedPart(makeMesh('retina_glass_dome', domeGeo, matGlass, false));
  lensDome.position.set(0, L.scannerY, L.cavityBackZ + 0.028 * S);
  animGroup.add(lensDome);
  domeGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledReady = makeMesh('status_led_ready', ledGeo, matCore, false);
  ledReady.position.set(-L.bodyW * 0.34, L.scannerY + L.rScanner * 0.82, L.cavityBackZ + 0.008 * S);
  animGroup.add(ledReady);

  const ledAlert = makeMesh('status_led_alert', ledGeo, matAlert, false);
  ledAlert.position.set(L.bodyW * 0.34, L.scannerY + L.rScanner * 0.82, L.cavityBackZ + 0.008 * S);
  animGroup.add(ledAlert);
  ledGeo.dispose();

  const screenBackingGeo = makeRoundedBox(L.screenW, L.screenH, 0.012 * S, 0.004 * S, 1, 2.6);
  const screenBacking = markNamedPart(makeMesh('oled_screen_backing', screenBackingGeo, matTrim));
  screenBacking.position.set(0, L.screenY, L.cavityBackZ + 0.006 * S);
  animGroup.add(screenBacking);
  screenBackingGeo.dispose();

  mountSurfaceDecal('keypad_oled_decal', screenBacking, matScreenDecal, [L.screenW * 0.90, L.screenH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(L.screenW * 0.94, L.screenH * 0.88, 0.004 * S, 0.002 * S, 1, 2.4);
  const screenGlass = makeMesh('oled_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.cavityBackZ + 0.020 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const keypadWellGeo = makeRoundedBox(L.keypadW, L.keypadH, 0.010 * S, 0.005 * S, 1, 2.5);
  const keypadWell = markNamedPart(makeMesh('keypad_bed_plate', keypadWellGeo, matRubber));
  keypadWell.position.set(0, L.keypadCenterY, L.cavityBackZ + 0.005 * S);
  animGroup.add(keypadWell);
  keypadWellGeo.dispose();

  const keyCols = 3;
  const keyRows = 4;
  const keyW = (L.keypadW * 0.86) / keyCols - 0.009 * S;
  const keyH = (L.keypadH * 0.86) / keyRows - 0.008 * S;
  const keyD = 0.016 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.4));

  for (let r = 0; r < keyRows; r++) {
    for (let c = 0; c < keyCols; c++) {
      const kx = (c - 1) * (keyW + 0.010 * S);
      const ky = L.keypadCenterY + (1.5 - r) * (keyH + 0.008 * S);
      let kMat = matKey;
      if (r === 3 && c === 0) kMat = matAlert;
      else if (r === 3 && c === 2) kMat = matCore;
      const keyMesh = makeMesh(`keypad_btn_${r + 1}_${c + 1}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, L.cavityBackZ + 0.014 * S);
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.036 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`visor_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * L.lidW * 0.34, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, 0.016 * S, L.lidSpanZ, 0.006 * S, 2, 2.4));
  const hoodTop = markNamedPart(makeMesh('visor_hood_top', hoodTopGeo, matBody));
  hoodTop.position.set(0, 0.012 * S, L.lidSpanZ * 0.5);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const cheekPts = [
    [0, 0.014 * S],
    [L.lidSpanZ, 0.014 * S],
    [L.lidSpanZ, -L.lidDropY],
    [L.lidSpanZ - 0.038 * S, -L.lidDropY],
    [0.012 * S, -L.lidDropY * 0.25],
    [0, -0.018 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.014 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`visor_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * (L.lidW * 0.5 - 0.008 * S), 0, 0);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const frontShieldGeo = makeRecessedPanel(L.lidW - 0.016 * S, L.lidDropY, 0.018 * S, 0.028 * S, 0.010 * S, 0.005 * S, { face: '+z' });
  const frontShield = markNamedPart(makeMesh('visor_front_frame', frontShieldGeo, matBody));
  frontShield.position.set(0, 0.006 * S - L.lidDropY * 0.5, L.lidSpanZ - 0.009 * S);
  lidOffset.add(frontShield);
  frontShieldGeo.dispose();

  const visorWindowGeo = makeRoundedBox(L.lidW - 0.072 * S, L.lidDropY - 0.056 * S, 0.006 * S, 0.003 * S, 1, 2.2);
  const visorWindow = makeMesh('visor_clear_shield', visorWindowGeo, matGlass, false);
  visorWindow.position.set(0, 0.006 * S - L.lidDropY * 0.5, L.lidSpanZ - 0.008 * S);
  lidOffset.add(visorWindow);
  visorWindowGeo.dispose();

  const gripLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.42, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const gripLip = makeMesh('visor_pull_tab', gripLipGeo, matBrass);
  gripLip.position.set(0, 0.006 * S - L.lidDropY + 0.010 * S, L.lidSpanZ + 0.006 * S);
  lidOffset.add(gripLip);
  gripLipGeo.dispose();

  if (hasKeycardReader) {
    for (const sy of [-0.052 * S, 0.052 * S]) {
      makeStrutBetween(
        `reader_strut_${sy > 0 ? 't' : 'b'}`,
        [L.bodyW * 0.5 - 0.010 * S, L.readerY + sy, L.bodyCenterZ],
        [L.readerX - L.readerW * 0.36, L.readerY + sy, L.bodyCenterZ],
        0.012 * S,
        matMetal,
        { parent: animGroup, radialSeg: 8 }
      );
    }

    const readerBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.readerW, L.readerH, L.readerD * 0.45, 0.008 * S, 2, 2.4));
    const readerBack = markNamedPart(makeMesh('keycard_reader_body', readerBackGeo, matTrim));
    readerBack.position.set(L.readerX, L.readerY, L.bodyCenterZ - L.readerD * 0.16);
    animGroup.add(readerBack);
    readerBackGeo.dispose();

    const cheekW = L.readerW * 0.36;
    const readerCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(cheekW, L.readerH * 0.94, L.readerD * 0.58, 0.006 * S, 1, 2.4));
    for (const [idx, sx] of [[-1, -1], [1, 1]]) {
      const rCheek = makeMesh(`keycard_slot_wall_${idx > 0 ? 'outer' : 'inner'}`, readerCheekGeo, matBody);
      rCheek.position.set(L.readerX + sx * (L.readerW * 0.5 - cheekW * 0.5), L.readerY, L.bodyCenterZ + L.readerD * 0.24);
      animGroup.add(rCheek);
    }
    readerCheekGeo.dispose();

    const rfidStripGeo = makeRoundedBox(0.010 * S, L.readerH * 0.58, 0.008 * S, 0.003 * S, 1, 2.2);
    const rfidStrip = makeMesh('keycard_status_strip', rfidStripGeo, matCore, false);
    rfidStrip.position.set(L.readerX + L.readerW * 0.5 + 0.002 * S, L.readerY, L.bodyCenterZ + L.readerD * 0.24);
    animGroup.add(rfidStrip);
    rfidStripGeo.dispose();

    const flexGeo = makeTaperedTube([
      [L.readerX, L.readerY - L.readerH * 0.48, L.bodyCenterZ - 0.006 * S],
      [L.readerX, L.readerY - L.readerH * 0.66, L.bodyCenterZ - 0.008 * S],
      [L.bodyW * 0.5 - 0.008 * S, L.readerY - L.readerH * 0.66, L.bodyCenterZ - 0.008 * S]
    ], 0.008 * S, 10, 8);
    const flexCable = makeMesh('keycard_flex_cable', flexGeo, matRubber);
    animGroup.add(flexCable);
    flexGeo.dispose();

    mountSurfaceDecal('reader_security_badge', readerBack, matBadgeDecal, [L.readerW * 0.78, L.readerW * 0.42], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, L.scannerY, L.bodyFrontZ + 0.028 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.022 * S, L.lidSpanZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, -L.bodyH * 0.5 - 0.036 * S, L.bodyCenterZ - 0.010 * S], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_retina_keypad_body',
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