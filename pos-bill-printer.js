// Asset: pos_bill_printer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Thermal POS bill printer with hollow paper bay, hinged top cover, internal roll & emerging receipt.

export const meta = {
  id: 'pos_bill_printer',
  name: 'Thermal Bill Printer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'counter',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'openable_container', 'interactive_device', 'customizable_colorway'],
  sceneTags: ['retail', 'pos', 'printer', 'bill', 'receipt', 'tech', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermal paper bay for loading 80mm receipt paper rolls',
    top_stack: 'Top cover crown for stacking small POS accessories or coin trays',
    slot_1: 'Front-top paper exit slot for extruded receipt or ticket pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'cloud_ivory', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.34,
      step: 0.02
    },
    hasPrintedReceipt: {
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
      min: 0.8,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian POS Printer',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyWidth: 0.28, hasPrintedReceipt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Unit',
      values: { colorway: 'cloud_ivory', accentColor: '', bodyWidth: 0.22, hasPrintedReceipt: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Mint Service Printer',
      values: { colorway: 'mint_retro', accentColor: '', bodyWidth: 0.34, hasPrintedReceipt: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Shift Terminal',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', bodyWidth: 0.28, hasPrintedReceipt: true, openAmount: 0.4, nightMode: true, scale: 1.1 }
    },
    alt_silhouette: {
      label: 'Open Reload Bay',
      values: { colorway: 'cloud_ivory', accentColor: '#FF9E2C', bodyWidth: 0.32, hasPrintedReceipt: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pos_cash_drawer',
    'handheld_barcode_scanner',
    'card_payment_terminal',
    'thermal_paper_roll_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeSubdividedSheet, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'cloud_ivory', 'mint_retro'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.22, 0.34, 0.28);
  const hasPrintedReceipt = options.hasPrintedReceipt !== undefined ? Boolean(options.hasPrintedReceipt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPrintedReceipt, openAmount, nightMode, scale: scaleVal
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
    matte_obsidian: { body: '#363C46', trim: '#232830', accent: '#00E5FF', steel: '#B8C4D0', button: '#4E5766', paper: '#FAF6EE' },
    cloud_ivory:    { body: '#EAE4D8', trim: '#525964', accent: '#2F6FD6', steel: '#C2CDD8', button: '#D4A24C', paper: '#FFFDF8' },
    mint_retro:     { body: '#7CB8A8', trim: '#2E4347', accent: '#FF9E2C', steel: '#C4CED6', button: '#E2C285', paper: '#FAF5E8' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = bodyWidth * S;
  const footH = 0.014 * S;
  const skirtH = 0.024 * S;
  const baseH = 0.145 * S;
  const baseD = 0.285 * S;
  const wallT = 0.022 * S;
  const bayDepth = baseH * 0.72;
  const bodyBotY = footH + skirtH * 0.5;
  const bodyCenterY = bodyBotY + baseH * 0.5;
  const lidHingeY = bodyBotY + baseH;
  const lidHingeZ = -baseD * 0.5 + 0.012 * S;
  const frontDeckD = 0.048 * S;
  const lidD = baseD - frontDeckD - 0.012 * S;
  const lidH = 0.036 * S;
  const lidArchH = 0.022 * S;
  const rRoll = Math.min(bayDepth * 0.44, (baseD - wallT * 2 - frontDeckD) * 0.40);
  const rollW = baseW - wallT * 2 - 0.022 * S;
  const rCore = rRoll * 0.34;
  const rRoller = 0.011 * S;
  const rHinge = 0.010 * S;
  const rLed = 0.0065 * S;
  const rJack = 0.009 * S;
  const receiptW = Math.min(rollW * 0.92, 0.18 * S);
  const receiptH = 0.165 * S;

  const L = strictLayout({
    S, baseW, footH, skirtH, baseH, baseD, wallT, bayDepth,
    bodyBotY, bodyCenterY, lidHingeY, lidHingeZ, frontDeckD,
    lidD, lidH, lidArchH, rRoll, rollW, rCore, rRoller, rHinge,
    rLed, rJack, receiptW, receiptH, hasPrintedReceipt
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.08
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: '#1E2228', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_printer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matButton = makeMat('mat_printer_button', 'metal_hardware', {
    color: pal.button, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.65
  });
  const matPaper = makeMat('mat_receipt_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matCardboard = makeMat('mat_roll_core', 'wood_natural', {
    color: '#8C6D4F', roughness: 0.86, metalness: 0.02
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_status_amber', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.10,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });
  const matSwitchRed = makeMat('mat_power_rocker', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });

  const matOledDecal = makeCanvasDecal('mat_oled_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('READY 80MM', 18, 44, w - 36);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('ONLINE  PAPER 92%', 18, 78, w - 36);
    ctx2d.fillStyle = '#1C364A';
    ctx2d.fillRect(18, 92, w - 36, 18);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(20, 94, (w - 40) * 0.88, 14);
  }, {
    width: 256, height: 128, roughness: 0.14, metalness: 0.10, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBrandDecal = makeCanvasDecal('mat_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BP-88 PRO', 14, 42, w - 28);
  }, { width: 160, height: 64, roughness: 0.34, metalness: 0.25 });

  const matSerialDecal = makeCanvasDecal('mat_rear_serial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E4DA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1D2229';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('THERMAL BP-88V  24V DC', 14, 30, w - 28);
    for (let i = 0; i < 26; i++) {
      ctx2d.fillRect(16 + i * 8, 42, (i % 3 === 0 ? 5 : 2), 46);
    }
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SN: OP3D-88024-MY', 14, 108, w - 28);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

  const matTopIconDecal = makeCanvasDecal('mat_lid_guide', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#9BA7B6';
    ctx2d.fillRect(w * 0.5 - 26, 20, 52, 10);
  }, { width: 128, height: 128, roughness: 0.45, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_steel) matByName.mat_printer_steel.color.set(p.steel);
    if (matByName.mat_printer_button) matByName.mat_printer_button.color.set(p.button);
    if (matByName.mat_receipt_paper) matByName.mat_receipt_paper.color.set(p.paper);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.35);
      setNightEmissive(matByName.mat_status_led, lHex, 1.55);
    }
    if (matByName.mat_status_amber) {
      setDayEmissive(matByName.mat_status_amber, '#FF9E2C', 0.16);
      setNightEmissive(matByName.mat_status_amber, '#FF9E2C', 1.15);
    }
    if (matByName.mat_oled_display) {
      setDayEmissive(matByName.mat_oled_display, lHex, 0.25);
      setNightEmissive(matByName.mat_oled_display, lHex, 1.15);
    }
  });

  // --- Primary Chassis: Feet, Skirt & Hollow Paper Bay ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, L.footH * 0.45], [0.018 * S, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = makeRoundedBox(L.baseW - 0.018 * S, L.skirtH, L.baseD - 0.018 * S, 0.010 * S, 2, smooth);
  const skirtMesh = markNamedPart(makeMesh('printer_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5 - 0.002 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const chassisGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.bayDepth, 0.014 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('printer_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side accent trim ribs & right-side lid release latch button
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.018 * S, L.baseD * 0.78, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`printer_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matTrim);
    rib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.bodyBotY + L.baseH * 0.56, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.034 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const latchBtn = markNamedPart(makeMesh('lid_release_latch', latchGeo, matButton));
  latchBtn.position.set(-L.baseW * 0.5 - 0.003 * S, L.lidHingeY - 0.032 * S, L.baseD * 0.5 - 0.072 * S);
  animGroup.add(latchBtn);
  latchGeo.dispose();

  // --- Front Control Fascia (+Z): OLED Screen, Buttons, LEDs & Brand Badge ---
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.028 * S, L.baseH * 0.72, 0.016 * S, 0.007 * S, 2, 2.4));
  const fasciaMesh = markNamedPart(makeMesh('front_control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(0, L.bodyBotY + L.baseH * 0.48, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const oledW = Math.min(L.baseW * 0.42, 0.115 * S);
  const oledH = 0.044 * S;
  const oledFrameGeo = makeRecessedPanel(oledW, oledH, 0.014 * S, 0.006 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' });
  const oledFrame = markNamedPart(makeMesh('front_oled_bezel', oledFrameGeo, matSteel));
  oledFrame.position.set(L.baseW * 0.16, L.bodyBotY + L.baseH * 0.62, L.baseD * 0.5 + 0.013 * S);
  animGroup.add(oledFrame);
  oledFrameGeo.dispose();

  mountSurfaceDecal('front_oled_screen', oledFrame, matOledDecal, [oledW - 0.014 * S, oledH - 0.014 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  mountSurfaceDecal('front_brand_badge', fasciaMesh, matBrandDecal, [0.068 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.16, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const feedBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const feedBtn = markNamedPart(makeMesh('btn_paper_feed', feedBtnGeo, matButton));
  feedBtn.position.set(-L.baseW * 0.24, L.bodyBotY + L.baseH * 0.58, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(feedBtn);
  feedBtnGeo.dispose();

  const pwrBtnGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.010 * S], [0.009 * S, 0.013 * S], [0, 0.013 * S]
  ], 12);
  const pwrBtn = markNamedPart(makeMesh('btn_power', pwrBtnGeo, matSteel));
  pwrBtn.rotation.x = Math.PI * 0.5;
  pwrBtn.position.set(-L.baseW * 0.24, L.bodyBotY + L.baseH * 0.30, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(pwrBtn);
  pwrBtnGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(L.rLed * 1.35, L.rLed * 1.45, 0.008 * S, 10);
  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledOffsets = [
    ['power', -L.baseW * 0.08, matLed],
    ['ready', -L.baseW * 0.14, matLed],
    ['paper', -L.baseW * 0.20, matLedAmber]
  ];
  for (const [tag, lx, lMat] of ledOffsets) {
    const bezel = makeMesh(`led_bezel_${tag}`, ledBezelGeo, matSteel);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(lx, L.bodyBotY + L.baseH * 0.76, L.baseD * 0.5 + 0.011 * S);
    animGroup.add(bezel);

    const lens = makeMesh(`led_lens_${tag}`, ledLensGeo, lMat, false);
    lens.position.set(lx, L.bodyBotY + L.baseH * 0.76, L.baseD * 0.5 + 0.015 * S);
    animGroup.add(lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  // --- Front Top Paper Exit Deck & Serrated Tear Bar ---
  const frontDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.006 * S, 0.022 * S, L.frontDeckD, 0.006 * S, 1, 2.4));
  const frontDeck = markNamedPart(makeMesh('paper_exit_deck', frontDeckGeo, matBody));
  frontDeck.position.set(0, L.lidHingeY + 0.006 * S, L.baseD * 0.5 - L.frontDeckD * 0.5);
  animGroup.add(frontDeck);
  frontDeckGeo.dispose();

  const exitSlotGeo = makeRoundedBox(L.receiptW + 0.016 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const exitSlot = makeMesh('paper_exit_slot_trim', exitSlotGeo, matRubber);
  exitSlot.position.set(0, L.lidHingeY + 0.014 * S, L.baseD * 0.5 - L.frontDeckD + 0.012 * S);
  animGroup.add(exitSlot);
  exitSlotGeo.dispose();

  const tearBarPts = [
    [-L.receiptW * 0.52, -0.004 * S],
    [L.receiptW * 0.52, -0.004 * S],
    [L.receiptW * 0.52, 0.005 * S],
    [L.receiptW * 0.44, 0.001 * S],
    [L.receiptW * 0.36, 0.005 * S],
    [L.receiptW * 0.28, 0.001 * S],
    [L.receiptW * 0.20, 0.005 * S],
    [L.receiptW * 0.12, 0.001 * S],
    [L.receiptW * 0.04, 0.005 * S],
    [-L.receiptW * 0.04, 0.001 * S],
    [-L.receiptW * 0.12, 0.005 * S],
    [-L.receiptW * 0.20, 0.001 * S],
    [-L.receiptW * 0.28, 0.005 * S],
    [-L.receiptW * 0.36, 0.001 * S],
    [-L.receiptW * 0.44, 0.005 * S],
    [-L.receiptW * 0.52, 0.001 * S]
  ];
  const tearBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tearBarPts, 0.005 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }));
  const tearBar = markNamedPart(makeMesh('metal_tear_bar', tearBarGeo, matSteel));
  tearBar.position.set(0, L.lidHingeY + 0.019 * S, L.baseD * 0.5 - L.frontDeckD + 0.018 * S);
  animGroup.add(tearBar);
  tearBarGeo.dispose();

  // --- Rear Back-3/4 I/O Port Bay, Rocker Switch, Louvers & Serial Plate (-Z) ---
  const ioW = L.baseW * 0.72;
  const ioH = 0.046 * S;
  const ioBayGeo = makeRecessedPanel(ioW, ioH, 0.016 * S, 0.006 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ioBay = markNamedPart(makeMesh('rear_io_bay', ioBayGeo, matTrim));
  ioBay.position.set(0, L.bodyBotY + 0.036 * S, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(ioBay);
  ioBayGeo.dispose();

  const dcJackGeo = makeLatheProfile([
    [0, 0], [L.rJack, 0], [L.rJack, 0.010 * S], [L.rJack * 0.55, 0.010 * S], [L.rJack * 0.55, 0.004 * S], [0, 0.004 * S]
  ], 12);
  const dcJack = makeMesh('rear_port_dc24v', dcJackGeo, matSteel);
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(-ioW * 0.32, L.bodyBotY + 0.036 * S, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const usbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.2));
  const usbPort = makeMesh('rear_port_usb', usbGeo, matSteel);
  usbPort.position.set(-ioW * 0.10, L.bodyBotY + 0.036 * S, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(usbPort);
  usbGeo.dispose();

  const rjGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.002 * S, 1, 2.2));
  const rjPort = makeMesh('rear_port_drawer_rj11', rjGeo, matSteel);
  rjPort.position.set(ioW * 0.12, L.bodyBotY + 0.036 * S, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rjPort);
  rjGeo.dispose();

  const rockerGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const rockerSwitch = markNamedPart(makeMesh('rear_main_switch', rockerGeo, matSwitchRed));
  rockerSwitch.position.set(ioW * 0.34, L.bodyBotY + 0.036 * S, -L.baseD * 0.5 - 0.006 * S);
  rockerSwitch.rotation.x = 0.22;
  animGroup.add(rockerSwitch);
  rockerGeo.dispose();

  const ventGeo = makeRoundedBox(L.baseW * 0.56, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`rear_vent_louver_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.bodyBotY + 0.076 * S + vi * 0.014 * S, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('rear_serial_plate', chassisMesh, matSerialDecal, [0.095 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [0, 0.034 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Thermal Paper Bay: Cradle Rails, Paper Roll & Spindle ---
  const bayCenterY = L.lidHingeY - L.bayDepth + L.rRoll + 0.008 * S;
  const bayCenterZ = -0.016 * S;

  const guideCheekGeo = makeRoundedBox(0.008 * S, L.bayDepth * 0.65, L.rRoll * 1.45, 0.003 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`bay_paper_guide_${sx > 0 ? 'l' : 'r'}`, guideCheekGeo, matTrim);
    cheek.position.set(sx * (L.rollW * 0.5 + 0.006 * S), bayCenterY - 0.004 * S, bayCenterZ);
    animGroup.add(cheek);
  }
  guideCheekGeo.dispose();

  const rollGeo = makeLatheProfile([
    [0, -L.rollW * 0.5],
    [L.rRoll, -L.rollW * 0.5],
    [L.rRoll, L.rollW * 0.5],
    [0, L.rollW * 0.5]
  ], 24);
  const paperRoll = markNamedPart(makeMesh('thermal_paper_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(0, bayCenterY, bayCenterZ);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -L.rollW * 0.51],
    [L.rCore, -L.rollW * 0.51],
    [L.rCore, L.rollW * 0.51],
    [0, L.rollW * 0.51]
  ], 16);
  const paperCore = makeMesh('paper_roll_core', coreGeo, matCardboard);
  paperCore.rotation.z = Math.PI * 0.5;
  paperCore.position.set(0, bayCenterY, bayCenterZ);
  animGroup.add(paperCore);
  coreGeo.dispose();

  const printHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.008 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  const printHead = markNamedPart(makeMesh('thermal_print_head', printHeadGeo, matSteel));
  printHead.position.set(0, L.lidHingeY - 0.014 * S, L.baseD * 0.5 - L.frontDeckD - 0.010 * S);
  animGroup.add(printHead);
  printHeadGeo.dispose();

  // --- Hinged Top Cover (lid_pivot -> lid_open_offset, Hollow Vaulted Shell) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rHinge, -0.018 * S], [L.rHinge, 0.018 * S], [0, 0.018 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.30), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidGeo = makeVaultedChestBox(L.baseW * 0.99, L.baseW * 0.94, L.lidH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.016 * S
  });
  const lidMesh = markNamedPart(makeMesh('printer_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const crownStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.76, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const crownStrip = makeMesh('lid_crown_inlay', crownStripGeo, matTrim);
  crownStrip.position.set(0, L.lidH + L.lidArchH - 0.002 * S, L.lidD * 0.5);
  lidOffset.add(crownStrip);
  crownStripGeo.dispose();

  mountSurfaceDecal('lid_top_guide_icon', lidMesh, matTopIconDecal, [0.056 * S, 0.056 * S], {
    face: '+y',
    offsetUV: [0, 0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Rubber platen feed roller mounted under the front lip of the hinged lid
  const rollerGeo = makeLatheProfile([
    [0, -L.rollW * 0.48], [L.rRoller, -L.rollW * 0.48], [L.rRoller, L.rollW * 0.48], [0, L.rollW * 0.48]
  ], 14);
  const platenRoller = markNamedPart(makeMesh('lid_platen_roller', rollerGeo, matRubber));
  platenRoller.rotation.z = Math.PI * 0.5;
  platenRoller.position.set(0, 0.004 * S, L.lidD - 0.016 * S);
  lidOffset.add(platenRoller);
  rollerGeo.dispose();

  const rollerPinGeo = makeLatheProfile([
    [0, -L.rollW * 0.53], [L.rRoller * 0.42, -L.rollW * 0.53], [L.rRoller * 0.42, L.rollW * 0.53], [0, L.rollW * 0.53]
  ], 10);
  const rollerPin = makeMesh('lid_platen_axle', rollerPinGeo, matSteel);
  rollerPin.rotation.z = Math.PI * 0.5;
  rollerPin.position.set(0, 0.004 * S, L.lidD - 0.016 * S);
  lidOffset.add(rollerPin);
  rollerPinGeo.dispose();

  // --- Structure Knob: Emerging Printed Thermal Bill / Receipt ---
  if (L.hasPrintedReceipt) {
    const receiptGeo = makeSubdividedSheet(L.receiptW, L.receiptH, 0.0022 * S, {
      segX: 8,
      segY: 14,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.0,
      curveZ: 0.028 * S,
      slopeZ: 0.022 * S,
      centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('printed_bill_receipt', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.lidHingeY + 0.008 * S, L.baseD * 0.5 - L.frontDeckD + 0.014 * S);
    animGroup.add(receiptMesh);
    receiptGeo.dispose();

    const matReceiptDecal = makeCanvasDecal('mat_bill_print_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF6EE';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#20262E';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('OPENPOLY CAFE', 26, 44, w - 52);
      ctx2d.font = '16px monospace';
      ctx2d.fillText('ORDER #0418   10:42', 26, 72, w - 52);
      ctx2d.fillRect(20, 86, w - 40, 3);

      const items = [
        ['1x FLAT WHITE', '$4.50'],
        ['2x CROISSANT', '$7.00'],
        ['1x MATCHA ROLL', '$3.00'],
        ['SERVICE TAX', '$0.85']
      ];
      let yy = 122;
      ctx2d.font = '18px monospace';
      for (const [label, price] of items) {
        ctx2d.fillText(label, 22, yy, w - 110);
        ctx2d.fillText(price, w - 84, yy, 64);
        yy += 34;
      }

      ctx2d.fillRect(20, yy - 8, w - 40, 4);
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('TOTAL', 22, yy + 28, 100);
      ctx2d.fillText('$15.35', w - 108, yy + 28, 88);

      const barY = yy + 52;
      for (let bi = 0; bi < 28; bi++) {
        ctx2d.fillRect(24 + bi * 7.4, barY, (bi % 4 === 0 ? 4.5 : 2.2), 46);
      }
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('THANK YOU · VISIT AGAIN', 24, barY + 70, w - 48);
    }, { width: 256, height: 384, roughness: 0.82, metalness: 0.0, transparent: false });

    mountSurfaceDecal('printed_bill_text', receiptMesh, matReceiptDecal, [L.receiptW * 0.90, L.receiptH * 0.88], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, bayCenterY, bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lidHingeY + 0.018 * S, L.baseD * 0.5 - L.frontDeckD + 0.014 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_printer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_printer_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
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