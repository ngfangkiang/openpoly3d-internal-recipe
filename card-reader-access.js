// Asset: card_reader_access | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized RFID/PIN access control card reader with hinged protective cover,
// recessed OLED status bay, optional 12-key keypad, and armored bottom conduit mount.

export const meta = {
  id: 'card_reader_access',
  name: 'Access Control Card Reader',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'openable_cover', 'night_illuminated'],
  sceneTags: ['security', 'access', 'card_reader', 'keypad', 'rfid', 'trigger', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front contactless RFID/NFC tap zone for keycards, badges, or status VFX',
    interior_socket: 'Underneath the flip-up protective shield facing the keypad and scanner bay',
    top_stack: 'Upper rim of the hinged protective cover for small status beacons or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'corporate_slate',
      options: ['corporate_slate', 'industrial_amber', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    readerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.28,
      step: 0.02
    },
    hasKeypad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConduitMount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Corporate Security Terminal',
      values: { colorway: 'corporate_slate', accentColor: '', readerWidth: 0.22, hasKeypad: true, hasConduitMount: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact RFID Badge Tap',
      values: { colorway: 'corporate_slate', accentColor: '', readerWidth: 0.18, hasKeypad: false, hasConduitMount: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial Checkpoint',
      values: { colorway: 'industrial_amber', accentColor: '', readerWidth: 0.28, hasKeypad: true, hasConduitMount: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Cyber Vault Night Scan',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', readerWidth: 0.24, hasKeypad: true, hasConduitMount: false, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Lockdown Swipe Terminal',
      values: { colorway: 'industrial_amber', accentColor: '#FF3B6B', readerWidth: 0.20, hasKeypad: false, hasConduitMount: true, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'security_keycard_badge',
    'armored_sliding_door',
    'wall_security_camera',
    'emergency_alarm_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['corporate_slate', 'industrial_amber', 'cyber_obsidian'], 'corporate_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const readerWidth = clamp(options.readerWidth, 0.18, 0.28, 0.22);
  const hasKeypad = options.hasKeypad !== undefined ? Boolean(options.hasKeypad) : true;
  const hasConduitMount = options.hasConduitMount !== undefined ? Boolean(options.hasConduitMount) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, readerWidth, hasKeypad, hasConduitMount, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    corporate_slate:  { body: '#4D5663', trim: '#2E343E', metal: '#B8C4D0', rubber: '#22272F', led: '#2ECC71', okKey: '#2ECC71', clrKey: '#FF9E2C' },
    industrial_amber: { body: '#C98A2C', trim: '#3A404A', metal: '#9AA6B2', rubber: '#252930', led: '#FF9E2C', okKey: '#3FB950', clrKey: '#E05252' },
    cyber_obsidian:   { body: '#272D38', trim: '#191D26', metal: '#7D8B9E', rubber: '#141820', led: '#00E5FF', okKey: '#00E5FF', clrKey: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.corporate_slate;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = readerWidth / 0.22;
  const wallPlateD = 0.012 * S;
  const gasketD = 0.008 * S;
  const bodyW = readerWidth;
  const bodyH = hasKeypad ? 0.34 * S : 0.21 * S;
  const bodyD = 0.068 * S;
  const bodyStartZ = wallPlateD + gasketD;
  const bodyCenterZ = bodyStartZ + bodyD * 0.5;
  const bodyFrontZ = bodyStartZ + bodyD;
  const bayW = bodyW * 0.80;
  const scanBayH = 0.135 * S;
  const scanBayD = 0.020 * S;
  const scanCenterY = hasKeypad ? bodyH * 0.72 : bodyH * 0.52;
  const keypadBayH = 0.132 * S;
  const keypadBayD = 0.018 * S;
  const keypadCenterY = bodyH * 0.27;
  const lidHingeY = bodyH + 0.004 * S;
  const lidHingeZ = bodyStartZ + bodyD * 0.34;
  const coverH = bodyH * 0.94;
  const coverW = bodyW * 0.90;
  const coverClearZ = bodyFrontZ + scanBayD + 0.016 * S;
  const rBolt = 0.0065 * S;
  const rLens = 0.013 * S;
  const rConduit = 0.014 * S;
  const rHinge = 0.010 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const L = strictLayout({
    S, wallPlateD, gasketD, bodyW, bodyH, bodyD,
    bodyStartZ, bodyCenterZ, bodyFrontZ,
    bayW, scanBayH, scanBayD, scanCenterY,
    keypadBayH, keypadBayD, keypadCenterY,
    lidHingeY, lidHingeZ, coverH, coverW, coverClearZ,
    rBolt, rLens, rConduit, rHinge, smooth,
    hasKeypad, hasConduitMount
  });

  const matBody = makeMat('mat_reader_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_reader_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.28,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_reader_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_reader_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_reader_glass', 'glass_clear', {
    color: '#A9DCFA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_reader_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matKeyOk = makeMat('mat_reader_key_ok', 'emissive_core', {
    color: pal.okKey,
    roughness: 0.30,
    metalness: 0.08,
    emissive: pal.okKey,
    emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: pal.okKey,
    dayEmissiveIntensity: 0.10,
    nightEmissive: pal.okKey,
    nightEmissiveIntensity: 0.85
  });
  const matKeyClr = makeMat('mat_reader_key_clr', 'emissive_core', {
    color: pal.clrKey,
    roughness: 0.30,
    metalness: 0.08,
    emissive: pal.clrKey,
    emissiveIntensity: nightMode ? 0.85 : 0.10,
    dayEmissive: pal.clrKey,
    dayEmissiveIntensity: 0.10,
    nightEmissive: pal.clrKey,
    nightEmissiveIntensity: 0.85
  });

  const matScreenDecal = makeCanvasDecal('mat_reader_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A54';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    const cx = w * 0.28;
    const cy = h * 0.52;
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    for (const rad of [24, 42, 60]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, -Math.PI * 0.38, Math.PI * 0.38);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6F7FF';
    ctx2d.fillRect(cx - 46, cy - 26, 36, 52);
    ctx2d.fillStyle = '#0B141E';
    ctx2d.fillRect(cx - 38, cy - 16, 14, 14);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RFID ACCESS', w * 0.46, h * 0.42, w * 0.48);

    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TAP BADGE', w * 0.46, h * 0.64, w * 0.48);

    ctx2d.fillStyle = '#2ECC71';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEC-LVL 03', w * 0.46, h * 0.82, w * 0.48);
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    emissive: '#38C8E8',
    emissiveIntensity: nightMode ? 0.95 : 0.20,
    dayEmissive: '#38C8E8',
    dayEmissiveIntensity: 0.20,
    nightEmissive: '#38C8E8',
    nightEmissiveIntensity: 0.95
  });

  const matRearPlateDecal = makeCanvasDecal('mat_reader_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACCESS-R4 IP66', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#9AA6B2';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('12V DC · TAMPER SEAL', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.corporate_slate;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_reader_body) matByName.mat_reader_body.color.set(p.body);
    if (matByName.mat_reader_trim) matByName.mat_reader_trim.color.set(p.trim);
    if (matByName.mat_reader_metal) matByName.mat_reader_metal.color.set(p.metal);
    if (matByName.mat_reader_rubber) matByName.mat_reader_rubber.color.set(p.rubber);
    if (matByName.mat_reader_led) {
      matByName.mat_reader_led.color.set(lHex);
      setDayEmissive(matByName.mat_reader_led, lHex, 0.22);
      setNightEmissive(matByName.mat_reader_led, lHex, 1.45);
    }
    if (matByName.mat_reader_key_ok) {
      matByName.mat_reader_key_ok.color.set(p.okKey);
      setDayEmissive(matByName.mat_reader_key_ok, p.okKey, 0.10);
      setNightEmissive(matByName.mat_reader_key_ok, p.okKey, 0.85);
    }
    if (matByName.mat_reader_key_clr) {
      matByName.mat_reader_key_clr.color.set(p.clrKey);
      setDayEmissive(matByName.mat_reader_key_clr, p.clrKey, 0.10);
      setNightEmissive(matByName.mat_reader_key_clr, p.clrKey, 0.85);
    }
    if (matByName.mat_reader_screen_decal) {
      setDayEmissive(matByName.mat_reader_screen_decal, '#38C8E8', 0.20);
      setNightEmissive(matByName.mat_reader_screen_decal, '#38C8E8', 0.95);
    }
  });

  // 1. Wall mounting backplate, weather gasket, rear wiring boss & mounting bolts
  const wallPlateW = L.bodyW + 0.028 * S;
  const wallPlateH = L.bodyH + 0.028 * S;
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallPlateW, wallPlateH, L.wallPlateD, 0.008 * S, 2, 2.5));
  const wallPlate = markNamedPart(makeMesh('reader_wall_plate', wallPlateGeo, matMetal));
  wallPlate.position.set(0, L.bodyH * 0.5, L.wallPlateD * 0.5);
  animGroup.add(wallPlate);
  wallPlateGeo.dispose();

  mountSurfaceDecal('reader_rear_spec_label', wallPlate, matRearPlateDecal, [wallPlateW * 0.62, 0.055 * S], {
    face: '-z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.005 * S], [0.017 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const grommet = makeMesh('reader_rear_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.bodyH * 0.36, 0.003 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const gasketGeo = makeRoundedBox(L.bodyW + 0.010 * S, L.bodyH + 0.010 * S, L.gasketD + 0.004 * S, 0.007 * S, 1, 2.4);
  const gasket = makeMesh('reader_wall_gasket', gasketGeo, matRubber);
  gasket.position.set(0, L.bodyH * 0.5, L.wallPlateD + L.gasketD * 0.5);
  animGroup.add(gasket);
  gasketGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.006 * S], [L.rBolt * 0.72, 0.009 * S], [0, 0.009 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`reader_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (wallPlateW * 0.5 - 0.012 * S), L.bodyH * 0.5 + sy * (wallPlateH * 0.5 - 0.012 * S), L.wallPlateD - 0.001 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main sculpted chassis, top cap, side armor ribs & bottom speaker grille
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.014 * S, {
    segments: 2,
    smoothness: L.smooth,
    taper: 0.96,
    taperAnchor: 'bottom'
  }));
  const chassis = markNamedPart(makeMesh('reader_chassis', chassisGeo, matBody));
  chassis.position.set(0, L.bodyH * 0.5, L.bodyCenterZ);
  animGroup.add(chassis);
  chassisGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.012 * S, L.bodyD * 0.78, 0.005 * S, 1, 2.6));
  const topCap = makeMesh('reader_top_cap', topCapGeo, matTrim);
  topCap.position.set(0, L.bodyH + 0.003 * S, L.bodyCenterZ - 0.003 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bodyH * 0.72, L.bodyD * 0.54, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`reader_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyH * 0.50, L.bodyCenterZ - 0.002 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 3. Upper recessed RFID/OLED scanner bay, status LED bar & optical sensor
  const scanBayGeo = makeRecessedPanel(L.bayW, L.scanBayH, L.scanBayD, 0.012 * S, 0.011 * S, 0.005 * S, { face: '+z' });
  const scanBay = markNamedPart(makeMesh('reader_scan_bay', scanBayGeo, matTrim));
  scanBay.position.set(0, L.scanCenterY, L.bodyFrontZ + L.scanBayD * 0.5 - 0.003 * S);
  animGroup.add(scanBay);
  scanBayGeo.dispose();

  const screenPlateW = L.bayW - 0.028 * S;
  const screenPlateH = L.scanBayH * 0.58;
  const screenBackGeo = makeRoundedBox(screenPlateW, screenPlateH, 0.006 * S, 0.002 * S, 1, 2.6);
  const screenBack = markNamedPart(makeMesh('reader_screen_plate', screenBackGeo, matRubber));
  screenBack.position.set(0, L.scanCenterY - 0.008 * S, L.bodyFrontZ + 0.006 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('reader_screen_ui', screenBack, matScreenDecal, [screenPlateW * 0.94, screenPlateH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenPlateW * 0.98, screenPlateH * 0.96, 0.004 * S, 0.002 * S, 1, 2.6);
  const screenGlass = makeMesh('reader_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.scanCenterY - 0.008 * S, L.bodyFrontZ + 0.014 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Status LED light bar across upper scanner rim + flanking LED pips
  const ledBarGeo = makeRoundedBox(L.bayW * 0.56, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('reader_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(-0.016 * S, L.scanCenterY + L.scanBayH * 0.34, L.bodyFrontZ + 0.011 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const ledPipGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [pIdx, px] of [[1, -L.bayW * 0.38], [2, -L.bayW * 0.38 + 0.016 * S]]) {
    const pip = makeMesh(`reader_led_pip_${pIdx}`, ledPipGeo, matLed, false);
    pip.position.set(px, L.scanCenterY + L.scanBayH * 0.34, L.bodyFrontZ + 0.011 * S);
    animGroup.add(pip);
  }
  ledPipGeo.dispose();

  // Optical biometric / proximity sensor lens on upper right of scanner bay
  const sensorBezelGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens, 0.008 * S], [L.rLens * 0.78, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const sensorBezel = makeMesh('reader_sensor_bezel', sensorBezelGeo, matMetal);
  sensorBezel.rotation.x = Math.PI * 0.5;
  sensorBezel.position.set(L.bayW * 0.32, L.scanCenterY + L.scanBayH * 0.32, L.bodyFrontZ + 0.006 * S);
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const sensorLensGeo = new THREE.SphereGeometry(L.rLens * 0.66, 12, 8);
  const sensorLens = makeMesh('reader_sensor_lens', sensorLensGeo, matGlass, false);
  sensorLens.scale.set(1, 1, 0.45);
  sensorLens.position.set(L.bayW * 0.32, L.scanCenterY + L.scanBayH * 0.32, L.bodyFrontZ + 0.015 * S);
  animGroup.add(sensorLens);
  sensorLensGeo.dispose();

  // 4. Optional 12-key tactile PIN keypad bay (structure knob)
  if (L.hasKeypad) {
    const keypadBayGeo = makeRecessedPanel(L.bayW, L.keypadBayH, L.keypadBayD, 0.011 * S, 0.010 * S, 0.005 * S, { face: '+z' });
    const keypadBay = markNamedPart(makeMesh('reader_keypad_bay', keypadBayGeo, matTrim));
    keypadBay.position.set(0, L.keypadCenterY, L.bodyFrontZ + L.keypadBayD * 0.5 - 0.003 * S);
    animGroup.add(keypadBay);
    keypadBayGeo.dispose();

    const keyW = (L.bayW - 0.044 * S) / 3;
    const keyH = (L.keypadBayH - 0.040 * S) / 4;
    const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW * 0.84, keyH * 0.80, 0.010 * S, 0.003 * S, 1, 2.5));
    const colSpan = keyW * 1.06;
    const rowSpan = keyH * 1.08;

    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const kx = (col - 1) * colSpan;
        const ky = L.keypadCenterY + (1.5 - row) * rowSpan;
        let kMat = matRubber;
        if (row === 3 && col === 0) kMat = matKeyClr;
        else if (row === 3 && col === 2) kMat = matKeyOk;
        const keyMesh = makeMesh(`reader_key_${row}_${col}`, keyGeo, kMat);
        keyMesh.position.set(kx, ky, L.bodyFrontZ + 0.009 * S);
        animGroup.add(keyMesh);
      }
    }
    keyGeo.dispose();
  } else {
    const speakerBarGeo = makeRoundedBox(L.bayW * 0.52, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    for (const [sIdx, sy] of [[1, 0.024 * S], [2, 0.036 * S]]) {
      const slot = makeMesh(`reader_speaker_slot_${sIdx}`, speakerBarGeo, matRubber);
      slot.position.set(0, sy, L.bodyFrontZ + 0.001 * S);
      animGroup.add(slot);
    }
    speakerBarGeo.dispose();
  }

  // 5. Optional armored bottom conduit gland, bent wall pipe & side magnetic swipe rail
  if (L.hasConduitMount) {
    const glandGeo = makeLatheProfile([
      [0, 0], [L.rConduit * 1.35, 0], [L.rConduit * 1.35, 0.012 * S],
      [L.rConduit * 1.08, 0.016 * S], [L.rConduit * 1.08, 0.030 * S], [0, 0.030 * S]
    ], 12);
    const gland = markNamedPart(makeMesh('reader_conduit_gland', glandGeo, matMetal));
    gland.rotation.x = Math.PI;
    gland.position.set(0, 0.006 * S, L.bodyCenterZ);
    animGroup.add(gland);
    glandGeo.dispose();

    const conduitPts = [
      [0, -0.020 * S, L.bodyCenterZ],
      [0, -0.052 * S, L.bodyCenterZ],
      [0, -0.072 * S, L.bodyCenterZ * 0.55],
      [0, -0.078 * S, 0.004 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, L.rConduit * 0.78, 12, 10, { capEnds: true });
    const conduitPipe = markNamedPart(makeMesh('reader_conduit_pipe', conduitGeo, matMetal));
    animGroup.add(conduitPipe);
    conduitGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, 0], [L.rConduit * 1.45, 0], [L.rConduit * 1.45, 0.010 * S], [0, 0.010 * S]
    ], 12);
    const flange = makeMesh('reader_conduit_flange', flangeGeo, matTrim);
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(0, -0.078 * S, 0.002 * S);
    animGroup.add(flange);
    flangeGeo.dispose();

    // Right-side (-X) vertical mag-stripe swipe rail
    const swipeRailH = L.bodyH * 0.74;
    const swipeRailGeo = makeRecessedPanel(0.022 * S, swipeRailH, 0.032 * S, 0.006 * S, 0.012 * S, 0.003 * S, { face: '-x' });
    const swipeRail = markNamedPart(makeMesh('reader_swipe_rail', swipeRailGeo, matTrim));
    swipeRail.position.set(-(L.bodyW * 0.5 + 0.009 * S), L.bodyH * 0.50, L.bodyCenterZ + 0.008 * S);
    animGroup.add(swipeRail);
    swipeRailGeo.dispose();

    const swipeAccentGeo = makeRoundedBox(0.006 * S, swipeRailH * 0.45, 0.006 * S, 0.002 * S, 1, 2.4);
    const swipeAccent = makeMesh('reader_swipe_led', swipeAccentGeo, matLed, false);
    swipeAccent.position.set(-(L.bodyW * 0.5 + 0.018 * S), L.bodyH * 0.50, L.bodyCenterZ + 0.022 * S);
    animGroup.add(swipeAccent);
    swipeAccentGeo.dispose();
  }

  // 6. Hinged weatherproof protective flip cover (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeBarrelGeo = makeLatheProfile([
    [0, -L.coverW * 0.44], [L.rHinge, -L.coverW * 0.44],
    [L.rHinge, L.coverW * 0.44], [0, L.coverW * 0.44]
  ], 12);
  const hingeBarrel = markNamedPart(makeMesh('reader_hinge_barrel', hingeBarrelGeo, matMetal));
  hingeBarrel.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`reader_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matTrim);
    knuckle.position.set(sx * L.coverW * 0.34, -0.004 * S, 0);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const coverBridgeLen = L.coverClearZ - L.lidHingeZ;
  const coverBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW, 0.010 * S, coverBridgeLen + 0.008 * S, 0.003 * S, 1, 2.5));
  const coverBridge = makeMesh('reader_cover_top_bridge', coverBridgeGeo, matTrim);
  coverBridge.position.set(0, 0.004 * S, coverBridgeLen * 0.5);
  lidOffset.add(coverBridge);
  coverBridgeGeo.dispose();

  const coverFramePts = [
    [-L.coverW * 0.5, 0],
    [L.coverW * 0.5, 0],
    [L.coverW * 0.47, -L.coverH],
    [-L.coverW * 0.47, -L.coverH]
  ];
  const innerW = L.coverW * 0.41;
  const coverHole = [
    [-innerW, -0.014 * S],
    [-innerW, -L.coverH + 0.020 * S],
    [innerW, -L.coverH + 0.020 * S],
    [innerW, -0.014 * S]
  ];
  const coverFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coverFramePts, 0.010 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1,
    holes: [coverHole]
  }));
  const coverFrame = markNamedPart(makeMesh('reader_cover_frame', coverFrameGeo, matTrim));
  coverFrame.position.set(0, 0.004 * S, coverBridgeLen);
  lidOffset.add(coverFrame);
  coverFrameGeo.dispose();

  const coverShieldGeo = makeRoundedBox(L.coverW * 0.84, L.coverH - 0.026 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const coverShield = markNamedPart(makeMesh('reader_cover_shield', coverShieldGeo, matGlass, false));
  coverShield.position.set(0, -L.coverH * 0.5 + 0.001 * S, coverBridgeLen + 0.001 * S);
  lidOffset.add(coverShield);
  coverShieldGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coverW * 0.32, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const liftTab = makeMesh('reader_cover_lift_tab', liftTabGeo, matMetal);
  liftTab.position.set(0, -L.coverH + 0.006 * S, coverBridgeLen + 0.010 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('slot_1', animGroup, [0, L.scanCenterY - 0.008 * S, L.bodyFrontZ + 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.bodyH * 0.45, L.bodyFrontZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, coverBridgeLen * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_reader_body',
    type: 'box',
    parentNode: animGroup,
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