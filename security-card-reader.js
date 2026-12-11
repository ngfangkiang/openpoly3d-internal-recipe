// Asset: security_card_reader | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized security RFID & PIN access card reader with hinged weather hood and sliding keycard
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'security_card_reader',
  name: 'Security Card Reader',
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
  sceneTags: ['security', 'card_reader', 'keycard', 'access_control', 'terminal', 'trigger', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    card_slot: 'Side swipe channel anchor for keycards or small access tokens',
    vfx_status: 'Top status LED bar anchor for access granted or alert VFX',
    wall_mount: 'Rear wall-mounting contact plane facing -Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lab_slate',
      options: ['lab_slate', 'tactical_dark', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    readerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.32,
      step: 0.02
    },
    hasKeypad: {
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
      label: 'Lab Access Terminal',
      values: { colorway: 'lab_slate', accentColor: '', readerWidth: 0.24, hasKeypad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tap Scanner',
      values: { colorway: 'tactical_dark', accentColor: '', readerWidth: 0.20, hasKeypad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Reader',
      values: { colorway: 'industrial_amber', accentColor: '', readerWidth: 0.32, hasKeypad: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Security Lock',
      values: { colorway: 'tactical_dark', accentColor: '#00E5FF', readerWidth: 0.26, hasKeypad: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Contactless Badge Pad',
      values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', readerWidth: 0.28, hasKeypad: false, openAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'security_keycard_badge',
    'heavy_blast_door',
    'wall_alarm_beacon',
    'security_wall_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lab_slate', 'tactical_dark', 'industrial_amber'], 'lab_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const readerWidth = clamp(options.readerWidth, 0.20, 0.32, 0.24);
  const hasKeypad = options.hasKeypad !== undefined ? Boolean(options.hasKeypad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, readerWidth, hasKeypad, openAmount, nightMode, scale: scaleVal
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
    lab_slate:        { body: '#D9E1EA', trim: '#38414D', metal: '#A8B5C4', keycap: '#505B69', card: '#EEF5FB', accent: '#00E5FF' },
    tactical_dark:    { body: '#3B424D', trim: '#232830', metal: '#7D8896', keycap: '#4A5360', card: '#E2C285', accent: '#3FB950' },
    industrial_amber: { body: '#C98A32', trim: '#363A40', metal: '#8F9AA6', keycap: '#454C56', card: '#FFF6E5', accent: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.lab_slate;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = readerWidth * S;
  const bodyH = (hasKeypad ? 0.36 : 0.25) * S;
  const bodyD = 0.078 * S;
  const backW = bodyW + 0.036 * S;
  const backH = bodyH + 0.036 * S;
  const backD = 0.018 * S;
  const gasketD = 0.010 * S;
  const bodyCenterZ = gasketD + backD + bodyD * 0.5 - 0.010 * S;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;
  const bodyTopY = bodyH * 0.5;
  const bodyBotY = -bodyH * 0.5;
  const lidHingeY = bodyTopY + 0.008 * S;
  const lidHingeZ = bodyCenterZ - 0.006 * S;
  const slotW = 0.044 * S;
  const slotH = 0.165 * S;
  const slotD = 0.056 * S;
  const slotCenterX = -bodyW * 0.5 - slotW * 0.38;
  const slotCenterY = hasKeypad ? 0.035 * S : 0.005 * S;
  const slotCenterZ = bodyCenterZ + 0.004 * S;
  const screenBayW = bodyW * 0.78;
  const screenBayH = 0.088 * S;
  const screenBayD = 0.022 * S;
  const screenCenterY = bodyTopY - 0.082 * S;
  const nfcW = bodyW * 0.72;
  const nfcH = 0.072 * S;
  const nfcD = 0.014 * S;
  const nfcCenterY = screenCenterY - screenBayH * 0.5 - nfcH * 0.5 - 0.016 * S;
  const keypadW = bodyW * 0.76;
  const keypadH = 0.108 * S;
  const keypadD = 0.020 * S;
  const keypadCenterY = bodyBotY + 0.070 * S;
  const ledY = bodyTopY - 0.020 * S;
  const rBolt = 0.0075 * S;
  const rHinge = 0.010 * S;
  const rConduit = 0.014 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, backW, backH, backD, gasketD,
    bodyCenterZ, bodyFrontZ, bodyTopY, bodyBotY, lidHingeY, lidHingeZ,
    slotW, slotH, slotD, slotCenterX, slotCenterY, slotCenterZ,
    screenBayW, screenBayH, screenBayD, screenCenterY,
    nfcW, nfcH, nfcD, nfcCenterY,
    keypadW, keypadH, keypadD, keypadCenterY,
    ledY, rBolt, rHinge, rConduit,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.55, 2.35)
  });

  const matBody = makeMat('mat_reader_body', 'primary_surface', {
    color: pal.body, roughness: 0.50, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_reader_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_reader_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeycap = makeMat('mat_reader_keycap', 'secondary_trim', {
    color: pal.keycap, roughness: 0.44, metalness: 0.05
  });
  const matKeyCancel = makeMat('mat_reader_key_cancel', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.04
  });
  const matKeyOk = makeMat('mat_reader_key_ok', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.04
  });
  const matCard = makeMat('mat_reader_card', 'primary_surface', {
    color: pal.card, roughness: 0.36, metalness: 0.06
  });
  const matChip = makeMat('mat_reader_chip', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_reader_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_reader_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(26, 28, w - 52, 8);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#E6F9FF';
    ctx2d.fillText('TAP CARD', w * 0.5, h * 0.48, w - 56);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillStyle = '#6AEBFF';
    ctx2d.fillText('SEC-LVL 03  READY', w * 0.5, h * 0.77, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05,
    transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matNfcDecal = makeCanvasDecal('mat_reader_nfc_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6F4FF';
    ctx2d.lineWidth = 10;
    ctx2d.lineCap = 'round';
    const cx = w * 0.36;
    const cy = h * 0.5;
    for (const rad of [24, 46, 68]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, -0.68, 0.68);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.beginPath();
    ctx2d.arc(cx - 10, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RFID', w * 0.66, cy, w * 0.28);
  }, {
    width: 256, height: 128, roughness: 0.30, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#94A3B8', dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matCardDecal = makeCanvasDecal('mat_reader_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F7FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(24, h * 0.42, 42, 34);
    ctx2d.fillStyle = '#2C3542';
    ctx2d.fillRect(80, h * 0.44, w - 104, 12);
    ctx2d.fillRect(80, h * 0.64, w * 0.45, 10);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ID PASS', 18, h * 0.15, w - 36);
  }, { width: 256, height: 160, roughness: 0.32, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lab_slate;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_reader_body) matByName.mat_reader_body.color.set(p.body);
    if (matByName.mat_reader_trim) matByName.mat_reader_trim.color.set(p.trim);
    if (matByName.mat_reader_metal) matByName.mat_reader_metal.color.set(p.metal);
    if (matByName.mat_reader_keycap) matByName.mat_reader_keycap.color.set(p.keycap);
    if (matByName.mat_reader_card) matByName.mat_reader_card.color.set(p.card);
    if (matByName.mat_reader_led) {
      matByName.mat_reader_led.color.set(lHex);
      setDayEmissive(matByName.mat_reader_led, lHex, 0.35);
      setNightEmissive(matByName.mat_reader_led, lHex, 1.45);
    }
    if (matByName.mat_reader_screen_decal) {
      setDayEmissive(matByName.mat_reader_screen_decal, '#38BDF8', 0.28);
      setNightEmissive(matByName.mat_reader_screen_decal, lHex, 0.95);
    }
    if (matByName.mat_reader_nfc_decal) {
      setDayEmissive(matByName.mat_reader_nfc_decal, '#94A3B8', 0.08);
      setNightEmissive(matByName.mat_reader_nfc_decal, lHex, 0.65);
    }
  });

  // 1. Rear wall gasket, metal mounting backplate & 4 corner hex bolts
  const gasketGeo = makeRoundedBox(L.backW - 0.012 * S, L.backH - 0.012 * S, L.gasketD, 0.006 * S, { segments: 1, smoothness: 2.5 });
  const gasketMesh = markNamedPart(makeMesh('reader_wall_gasket', gasketGeo, matTrim));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backW, L.backH, L.backD, 0.010 * S, { segments: 2, smoothness: 2.45 }));
  const backplateMesh = markNamedPart(makeMesh('reader_backplate', backplateGeo, matMetal));
  backplateMesh.position.set(0, 0, L.gasketD + L.backD * 0.5 - 0.002 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`reader_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.backW * 0.5 - 0.014 * S), sy * (L.backH * 0.5 - 0.014 * S), L.gasketD + L.backD + 0.002 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const rearGlandGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.014 * S, 10);
  rearGlandGeo.rotateX(Math.PI * 0.5);
  const rearGland = makeMesh('reader_rear_gland', rearGlandGeo, matTrim);
  rearGland.position.set(0, -L.bodyH * 0.16, 0.007 * S);
  animGroup.add(rearGland);
  rearGlandGeo.dispose();

  // 2. Main sculpted reader chassis
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.018 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.96
  }));
  const chassisMesh = markNamedPart(makeMesh('reader_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const sideRibGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.72, L.bodyD * 0.52, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const sideRibL = makeMesh('reader_bumper_l', sideRibGeo, matTrim);
  sideRibL.position.set(L.bodyW * 0.5 - 0.002 * S, 0, L.bodyCenterZ - 0.004 * S);
  animGroup.add(sideRibL);
  sideRibGeo.dispose();

  // 3. Top status LED brow bezel & glowing lightbar
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.76, 0.024 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const ledBezel = markNamedPart(makeMesh('reader_led_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(0, L.ledY, L.bodyFrontZ + 0.003 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.bodyW * 0.56, 0.011 * S, 0.010 * S, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const ledBar = markNamedPart(makeMesh('reader_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.ledY, L.bodyFrontZ + 0.012 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const ledDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const dot = makeMesh(`reader_led_dot_${sx > 0 ? 'l' : 'r'}`, ledDotGeo, matLed, false);
    dot.position.set(sx * L.bodyW * 0.34, L.ledY, L.bodyFrontZ + 0.012 * S);
    animGroup.add(dot);
  }
  ledDotGeo.dispose();

  // 4. Recessed OLED display bay, screen backing, decal & protective glass
  const screenBayGeo = makeRecessedPanel(L.screenBayW, L.screenBayH, L.screenBayD, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('reader_display_bay', screenBayGeo, matTrim));
  screenBay.position.set(0, L.screenCenterY, L.bodyFrontZ + L.screenBayD * 0.5 - 0.006 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const screenPlateW = L.screenBayW - 0.026 * S;
  const screenPlateH = L.screenBayH - 0.026 * S;
  const screenPlateGeo = makeRoundedBox(screenPlateW, screenPlateH, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.6 });
  const screenPlate = makeMesh('reader_screen_plate', screenPlateGeo, matTrim, false);
  screenPlate.position.set(0, L.screenCenterY, L.bodyFrontZ + 0.005 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('reader_screen_decal', screenPlate, matScreenDecal, [screenPlateW * 0.96, screenPlateH * 0.94], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenPlateW * 0.99, screenPlateH * 0.98, 0.004 * S, 0.0015 * S, { segments: 1, smoothness: 2.6 });
  const screenGlass = makeMesh('reader_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenCenterY, L.bodyFrontZ + 0.013 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // 5. Contactless NFC / RFID tap pad
  const nfcFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.nfcW + 0.012 * S, L.nfcH + 0.012 * S, L.nfcD, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const nfcFrame = makeMesh('reader_nfc_frame', nfcFrameGeo, matMetal);
  nfcFrame.position.set(0, L.nfcCenterY, L.bodyFrontZ + L.nfcD * 0.5 - 0.006 * S);
  animGroup.add(nfcFrame);
  nfcFrameGeo.dispose();

  const nfcPadGeo = makeRoundedBox(L.nfcW, L.nfcH, L.nfcD, 0.005 * S, { segments: 1, smoothness: 2.4 });
  const nfcPad = markNamedPart(makeMesh('reader_nfc_pad', nfcPadGeo, matTrim));
  nfcPad.position.set(0, L.nfcCenterY, L.bodyFrontZ + L.nfcD * 0.5 - 0.001 * S);
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  mountSurfaceDecal('reader_nfc_icon', nfcPad, matNfcDecal, [L.nfcW * 0.78, L.nfcH * 0.72], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Optional lower 3x4 tactile PIN keypad (structure knob)
  if (hasKeypad) {
    const keypadBayGeo = makeRecessedPanel(L.keypadW, L.keypadH, L.keypadD, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
    const keypadBay = markNamedPart(makeMesh('reader_keypad_bay', keypadBayGeo, matTrim));
    keypadBay.position.set(0, L.keypadCenterY, L.bodyFrontZ + L.keypadD * 0.5 - 0.006 * S);
    animGroup.add(keypadBay);
    keypadBayGeo.dispose();

    const innerW = L.keypadW - 0.028 * S;
    const innerH = L.keypadH - 0.026 * S;
    const keyW = (innerW / 3) * 0.76;
    const keyH = (innerH / 4) * 0.72;
    const keyD = 0.013 * S;
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.003 * S, { segments: 1, smoothness: 2.4 }));
    let kIdx = 1;
    for (let row = 0; row < 4; row++) {
      const ky = L.keypadCenterY + (1.5 - row) * (innerH / 4);
      for (let col = 0; col < 3; col++) {
        const kx = (col - 1) * (innerW / 3);
        const kMat = (row === 3 && col === 0) ? matKeyCancel : ((row === 3 && col === 2) ? matKeyOk : matKeycap);
        const keyMesh = makeMesh(`reader_key_${kIdx}`, keyGeo, kMat);
        keyMesh.position.set(kx, ky, L.bodyFrontZ + 0.008 * S);
        animGroup.add(keyMesh);
        kIdx++;
      }
    }
    keyGeo.dispose();
  }

  // 7. Side magnetic / smart-card swipe channel (asymmetric -X hero feature) + prismatic sliding keycard
  const slotBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slotW, L.slotH, L.slotD * 0.42, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const slotBack = markNamedPart(makeMesh('reader_slot_housing', slotBackGeo, matTrim));
  slotBack.position.set(L.slotCenterX, L.slotCenterY, L.slotCenterZ - L.slotD * 0.24);
  animGroup.add(slotBack);
  slotBackGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.slotH + 0.006 * S, L.slotD * 0.78, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const railInner = makeMesh('reader_slot_rail_inner', railGeo, matMetal);
  railInner.position.set(L.slotCenterX + L.slotW * 0.26, L.slotCenterY, L.slotCenterZ + 0.004 * S);
  animGroup.add(railInner);

  const railOuter = makeMesh('reader_slot_rail_outer', railGeo, matMetal);
  railOuter.position.set(L.slotCenterX - L.slotW * 0.34, L.slotCenterY, L.slotCenterZ + 0.004 * S);
  animGroup.add(railOuter);
  railGeo.dispose();

  const cardSlidePivot = markNamedPart(mountPivotAtLocal('card_slide_pivot', animGroup, [
    L.slotCenterX - L.slotW * 0.04,
    L.slotCenterY,
    L.slotCenterZ + 0.018 * S
  ], {
    role: 'card_swipe_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.05 * S, 0.06 * S] },
    defaultOpenRatio: openAmount
  }));
  const cardSlideOffset = makeOffsetGroup(cardSlidePivot, 'card_slide_offset', { pos: [0, openAmount * 0.045 * S, 0] });

  const cardThick = 0.0045 * S;
  const cardH = 0.088 * S;
  const cardD = 0.058 * S;
  const cardGeo = makeRoundedBox(cardThick, cardH, cardD, 0.002 * S, { segments: 1, smoothness: 2.6 });
  const cardMesh = markNamedPart(makeMesh('reader_keycard', cardGeo, matCard));
  cardMesh.position.set(0, 0.014 * S, 0.016 * S);
  cardSlideOffset.add(cardMesh);
  cardGeo.dispose();

  const chipGeo = makeRoundedBox(cardThick + 0.0018 * S, 0.014 * S, 0.012 * S, 0.001 * S, { segments: 1, smoothness: 2.6 });
  const chipMesh = makeMesh('reader_card_chip', chipGeo, matChip, false);
  chipMesh.position.set(0, 0.020 * S, 0.022 * S);
  cardSlideOffset.add(chipMesh);
  chipGeo.dispose();

  mountSurfaceDecal('reader_card_decal', cardMesh, matCardDecal, [cardD * 0.90, cardH * 0.90], {
    face: '-x',
    surfaceOffset: 0.0025 * S,
    parent: cardSlideOffset
  });

  // 8. Bottom armored conduit collar & curved power cable returning to wall plane
  const conduitCollarGeo = new THREE.CylinderGeometry(L.rConduit * 1.45, L.rConduit * 1.35, 0.020 * S, 8);
  const conduitCollar = markNamedPart(makeMesh('reader_conduit_collar', conduitCollarGeo, matMetal));
  conduitCollar.position.set(L.bodyW * 0.16, L.bodyBotY - 0.006 * S, L.bodyCenterZ);
  animGroup.add(conduitCollar);
  conduitCollarGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.bodyW * 0.16, L.bodyBotY - 0.010 * S, L.bodyCenterZ],
    [L.bodyW * 0.16, L.bodyBotY - 0.044 * S, L.bodyCenterZ],
    [L.bodyW * 0.16, L.bodyBotY - 0.056 * S, L.bodyCenterZ * 0.55],
    [L.bodyW * 0.16, L.bodyBotY - 0.056 * S, L.gasketD + 0.004 * S]
  ], L.rConduit, 12, 8);
  const conduitMesh = markNamedPart(makeMesh('reader_conduit_pipe', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const wallFlangeGeo = new THREE.CylinderGeometry(L.rConduit * 1.7, L.rConduit * 1.7, 0.012 * S, 10);
  wallFlangeGeo.rotateX(Math.PI * 0.5);
  const wallFlange = makeMesh('reader_conduit_flange', wallFlangeGeo, matMetal);
  wallFlange.position.set(L.bodyW * 0.16, L.bodyBotY - 0.056 * S, 0.006 * S);
  animGroup.add(wallFlange);
  wallFlangeGeo.dispose();

  // 9. Speaker vents on right (+X) side for 3/4 view polish
  const ventGeo = makeRoundedBox(0.006 * S, 0.006 * S, 0.032 * S, 0.0015 * S, { segments: 1, smoothness: 2.5 });
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`reader_speaker_vent_${vi + 1}`, ventGeo, matMetal);
    vent.position.set(L.bodyW * 0.5 + 0.003 * S, L.bodyTopY - (0.068 + vi * 0.014) * S, L.bodyCenterZ + 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 10. Hinged flip-up protective weather hood (lid_pivot at upper-rear rim, opens around -X)
  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.028 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`reader_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.bodyW * 0.32), L.lidHingeY - 0.004 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(L.rHinge * 0.62, L.rHinge * 0.62, L.bodyW * 0.86, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('reader_hood_hinge_pin', hingePinGeo, matMetal);
  hingePin.position.set(0, 0, 0);
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const hoodW = L.bodyW + 0.026 * S;
  const hoodDepth = L.bodyFrontZ - L.lidHingeZ + 0.030 * S;
  const hoodDropH = L.bodyH * 0.90;

  const hoodTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.016 * S, hoodDepth, 0.005 * S, { segments: 1, smoothness: 2.4 }));
  const hoodTop = markNamedPart(makeMesh('reader_hood_top', hoodTopGeo, matTrim));
  hoodTop.position.set(0, 0.004 * S, hoodDepth * 0.5 - 0.004 * S);
  lidOffset.add(hoodTop);
  hoodTopGeo.dispose();

  const hoodCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [hoodDepth, 0],
    [hoodDepth, -hoodDropH],
    [hoodDepth - 0.022 * S, -hoodDropH],
    [0.012 * S, -0.024 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`reader_hood_cheek_${sx > 0 ? 'l' : 'r'}`, hoodCheekGeo, matTrim);
    cheek.position.set(sx * (hoodW * 0.5 - 0.006 * S), 0.002 * S, -0.002 * S);
    lidOffset.add(cheek);
  }
  hoodCheekGeo.dispose();

  const hoodLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, 0.018 * S, 0.018 * S, 0.005 * S, { segments: 1, smoothness: 2.4 }));
  const hoodLip = markNamedPart(makeMesh('reader_hood_lip', hoodLipGeo, matMetal));
  hoodLip.position.set(0, -hoodDropH + 0.006 * S, hoodDepth - 0.006 * S);
  lidOffset.add(hoodLip);
  hoodLipGeo.dispose();

  const hoodGlassGeo = makeRoundedBox(hoodW - 0.024 * S, hoodDropH - 0.022 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const hoodGlass = markNamedPart(makeMesh('reader_hood_shield', hoodGlassGeo, matGlass, false));
  hoodGlass.position.set(0, -hoodDropH * 0.5 + 0.003 * S, hoodDepth - 0.008 * S);
  lidOffset.add(hoodGlass);
  hoodGlassGeo.dispose();

  // 11. Sockets & Analytical Collider
  addSocket('card_slot', animGroup, [L.slotCenterX, L.slotCenterY, L.slotCenterZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('vfx_status', animGroup, [0, L.ledY, L.bodyFrontZ + 0.020 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_card_reader_body',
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