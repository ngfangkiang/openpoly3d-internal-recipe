// Asset: receipt_thermal_printer | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop POS thermal receipt printer with hinged paper bay, internal roll, serrated tear-bar, rear I/O bay & printed receipt

export const meta = {
  id: 'receipt_thermal_printer',
  name: 'Receipt Thermal Printer',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_cover', 'pos_terminal_prop', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'pos', 'printer', 'receipt', 'thermal', 'office', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside paper roll bay for replacement thermal paper rolls or status VFX',
    top_stack: 'Top center of hinged printer cover for stacking small POS cards or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pos',
      options: ['obsidian_pos', 'pearl_clinic', 'mint_cafe']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.24,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian POS Printer',
      values: { colorway: 'obsidian_pos', accentColor: '', printerWidth: 0.28, hasPrintedReceipt: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pearl 58mm',
      values: { colorway: 'pearl_clinic', accentColor: '', printerWidth: 0.24, hasPrintedReceipt: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Mint Cafe Reload',
      values: { colorway: 'mint_cafe', accentColor: '', printerWidth: 0.34, hasPrintedReceipt: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Checkout',
      values: { colorway: 'obsidian_pos', accentColor: '#00E5FF', printerWidth: 0.30, hasPrintedReceipt: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Paper Bay Service',
      values: { colorway: 'mint_cafe', accentColor: '#FF9E2C', printerWidth: 0.32, hasPrintedReceipt: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pos_touchscreen_terminal',
    'cash_register_drawer',
    'barcode_handheld_scanner',
    'contactless_card_reader'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pos', 'pearl_clinic', 'mint_cafe'], 'obsidian_pos');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.24, 0.34, 0.28);
  const hasPrintedReceipt = options.hasPrintedReceipt !== undefined ? Boolean(options.hasPrintedReceipt) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, printerWidth, hasPrintedReceipt, openAmount, nightMode, scale: scaleVal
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
    obsidian_pos: {
      body: '#2F353F', trim: '#1E2229', accentTrim: '#4E5766', metal: '#C4CED8',
      rubber: '#23262C', paper: '#F7F3E8', core: '#5A4A3A', led: '#2EE67A', badgeBg: '#191D24', badgeInk: '#E8EEF5'
    },
    pearl_clinic: {
      body: '#E7EBF0', trim: '#535D6B', accentTrim: '#B8C2CE', metal: '#CFD7E0',
      rubber: '#343A44', paper: '#FAFBFD', core: '#6B5A48', led: '#2F6FD6', badgeBg: '#3A4350', badgeInk: '#F5F8FC'
    },
    mint_cafe: {
      body: '#67B39A', trim: '#3D524B', accentTrim: '#F2E8D5', metal: '#D4A24C',
      rubber: '#2B3330', paper: '#FFF8EB', core: '#72563C', led: '#FF9E2C', badgeBg: '#2F403A', badgeInk: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pos;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = printerWidth * S;
  const bodyD = 0.33 * S;
  const footH = 0.015 * S;
  const skirtH = 0.024 * S;
  const chassisH = 0.145 * S;
  const wallThick = 0.022 * S;
  const lidH = 0.032 * S;
  const lidArchH = 0.028 * S;
  const lidD = bodyD * 0.78;
  const lidHingeY = footH + skirtH + chassisH;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const rFoot = 0.024 * S;
  const rRoll = 0.056 * S;
  const rCore = 0.018 * S;
  const rRoller = 0.012 * S;
  const rollW = bodyW - wallThick * 2 - 0.022 * S;
  const receiptW = rollW * 0.96;
  const receiptH = 0.165 * S;
  const slotZ = lidHingeZ + lidD + 0.014 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, skirtH, chassisH, wallThick,
    lidH, lidArchH, lidD, lidHingeY, lidHingeZ,
    rFoot, rRoll, rCore, rRoller, rollW, receiptW, receiptH, slotZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.05,
    microKind: 'rubber'
  });
  const matAccentTrim = makeMat('mat_printer_accent_trim', 'secondary_trim', {
    color: pal.accentTrim, roughness: 0.48, metalness: 0.08
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matCore = makeMat('mat_printer_core', 'wood_natural', {
    color: pal.core, roughness: 0.84, metalness: 0.0
  });
  const matLed = makeMat('mat_printer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedAmber = makeMat('mat_printer_led_amber', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 0.95 : 0.16,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.95
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#9AD4F5', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pos;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_accent_trim) matByName.mat_printer_accent_trim.color.set(p.accentTrim);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_paper) matByName.mat_printer_paper.color.set(p.paper);
    if (matByName.mat_printer_core) matByName.mat_printer_core.color.set(p.core);
    if (matByName.mat_printer_led) {
      matByName.mat_printer_led.color.set(gHex);
      setDayEmissive(matByName.mat_printer_led, gHex, 0.26);
      setNightEmissive(matByName.mat_printer_led, gHex, 1.45);
    }
    if (matByName.mat_printer_led_amber) {
      setDayEmissive(matByName.mat_printer_led_amber, '#FF9E2C', 0.16);
      setNightEmissive(matByName.mat_printer_led_amber, '#FF9E2C', 0.95);
    }
  });

  // 1. Feet & Stepped Lower Skirt
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.94, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = makeRoundedBox(L.bodyW - 0.018 * S, L.skirtH + 0.008 * S, L.bodyD - 0.018 * S, 0.010 * S, 2, L.smooth);
  const skirtMesh = markNamedPart(makeMesh('printer_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Main Hollow Chassis Bay (+Y Cavity)
  const chassisGeo = makeRecessedPanel(L.bodyW, L.chassisH, L.bodyD, L.wallThick, L.chassisH * 0.76, 0.014 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('printer_chassis_main', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.skirtH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Side sculpted accent ribs
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.chassisH * 0.44, L.bodyD * 0.68, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`printer_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matAccentTrim);
    rib.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.footH + L.skirtH + L.chassisH * 0.50, -0.012 * S);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 3. Internal Thermal Paper Roll, Core, Spindle & Platen Roller
  const bayCenterY = L.footH + L.skirtH + L.chassisH * 0.56;
  const bayCenterZ = -0.022 * S;
  const rollGeo = makeLatheProfile([
    [0, -L.rollW * 0.5],
    [L.rRoll, -L.rollW * 0.5],
    [L.rRoll, L.rollW * 0.5],
    [0, L.rollW * 0.5]
  ], 18);
  const paperRoll = markNamedPart(makeMesh('printer_paper_roll', rollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(0, bayCenterY, bayCenterZ);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, -(L.rollW * 0.5 + 0.004 * S)],
    [L.rCore, -(L.rollW * 0.5 + 0.004 * S)],
    [L.rCore, L.rollW * 0.5 + 0.004 * S],
    [0, L.rollW * 0.5 + 0.004 * S]
  ], 12);
  const paperCore = makeMesh('printer_paper_core', coreGeo, matCore);
  paperCore.rotation.z = Math.PI * 0.5;
  paperCore.position.set(0, bayCenterY, bayCenterZ);
  animGroup.add(paperCore);
  coreGeo.dispose();

  const platenGeo = makeLatheProfile([
    [0, -L.rollW * 0.5],
    [L.rRoller, -L.rollW * 0.5],
    [L.rRoller, L.rollW * 0.5],
    [0, L.rollW * 0.5]
  ], 12);
  const platenRoller = markNamedPart(makeMesh('printer_platen_roller', platenGeo, matRubber));
  platenRoller.rotation.z = Math.PI * 0.5;
  platenRoller.position.set(0, L.lidHingeY - 0.016 * S, L.slotZ - 0.012 * S);
  animGroup.add(platenRoller);
  platenGeo.dispose();

  const headBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  const headBar = makeMesh('printer_thermal_head', headBarGeo, matMetal);
  headBar.position.set(0, L.lidHingeY - 0.018 * S, L.slotZ + 0.012 * S);
  animGroup.add(headBar);
  headBarGeo.dispose();

  // Front top cowl & exit slot collar
  const frontCowlD = L.bodyD - L.lidD - 0.020 * S;
  const frontCowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.008 * S, L.lidH * 0.92, frontCowlD, 0.010 * S, 2, L.smooth));
  const frontCowl = markNamedPart(makeMesh('printer_front_cowl', frontCowlGeo, matBody));
  frontCowl.position.set(0, L.lidHingeY + L.lidH * 0.42, L.bodyD * 0.5 - frontCowlD * 0.5 - 0.004 * S);
  animGroup.add(frontCowl);
  frontCowlGeo.dispose();

  const slotLipGeo = makeRoundedBox(L.rollW + 0.014 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6);
  const slotLip = makeMesh('printer_slot_lip', slotLipGeo, matTrim);
  slotLip.position.set(0, L.lidHingeY + 0.004 * S, L.slotZ);
  animGroup.add(slotLip);
  slotLipGeo.dispose();

  // 4. Front Control Fascia (+Z Face)
  const bezelH = L.chassisH * 0.78;
  const bezelW = L.bodyW * 0.88;
  const bezelD = 0.018 * S;
  const bezelY = L.footH + L.skirtH + L.chassisH * 0.52;
  const bezelZ = L.bodyD * 0.5 + 0.002 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(bezelW, bezelH, bezelD, 0.008 * S, 2, L.smooth));
  const frontBezel = markNamedPart(makeMesh('printer_front_bezel', bezelGeo, matTrim));
  frontBezel.position.set(0, bezelY, bezelZ);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  // Recessed control panel bay on front-right (-X)
  const ctrlBayW = bezelW * 0.42;
  const ctrlBayH = bezelH * 0.62;
  const ctrlBayD = 0.022 * S;
  const ctrlBayX = -bezelW * 0.24;
  const ctrlBayZ = bezelZ + bezelD * 0.5 + 0.004 * S;
  const ctrlBayGeo = makeRecessedPanel(ctrlBayW, ctrlBayH, ctrlBayD, 0.009 * S, 0.009 * S, 0.003 * S, { face: '+z' });
  const ctrlBay = markNamedPart(makeMesh('printer_control_recess', ctrlBayGeo, matAccentTrim));
  ctrlBay.position.set(ctrlBayX, bezelY, ctrlBayZ);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  // Feed button + glowing LED ring inside control bay
  const ctrlFloorZ = ctrlBayZ + ctrlBayD * 0.5 - 0.009 * S;
  const feedBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.6));
  const feedBtn = markNamedPart(makeMesh('printer_btn_feed', feedBtnGeo, matBody));
  feedBtn.position.set(ctrlBayX - ctrlBayW * 0.18, bezelY - 0.006 * S, ctrlFloorZ + 0.005 * S);
  animGroup.add(feedBtn);
  feedBtnGeo.dispose();

  const feedHaloGeo = makeRoundedBox(0.038 * S, 0.028 * S, 0.006 * S, 0.006 * S, 1, 2.4);
  const feedHalo = makeMesh('printer_btn_feed_ring', feedHaloGeo, matLed, false);
  feedHalo.position.set(ctrlBayX - ctrlBayW * 0.18, bezelY - 0.006 * S, ctrlFloorZ + 0.002 * S);
  animGroup.add(feedHalo);
  feedHaloGeo.dispose();

  // Status LEDs + protective glass lens bar
  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ledSpecs = [
    ['printer_led_power', 0.018 * S, matLed],
    ['printer_led_paper', 0.002 * S, matLedAmber],
    ['printer_led_net', -0.014 * S, matLed]
  ];
  for (const [ledName, dy, ledMat] of ledSpecs) {
    const led = makeMesh(ledName, ledGeo, ledMat, false);
    led.position.set(ctrlBayX + ctrlBayW * 0.24, bezelY + dy, ctrlFloorZ + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(0.018 * S, ctrlBayH * 0.68, 0.004 * S, 0.002 * S, 1, 2.4);
  const ledLens = makeMesh('printer_led_lens', lensGeo, matGlass, false);
  ledLens.position.set(ctrlBayX + ctrlBayW * 0.24, bezelY, ctrlFloorZ + 0.009 * S);
  animGroup.add(ledLens);
  lensGeo.dispose();

  // High-contrast cover release latch on front-left (+X)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const releaseLatch = markNamedPart(makeMesh('printer_release_latch', latchGeo, matMetal));
  releaseLatch.position.set(bezelW * 0.36, bezelY + bezelH * 0.22, bezelZ + bezelD * 0.5 + 0.002 * S);
  animGroup.add(releaseLatch);
  latchGeo.dispose();

  // Front brand badge decal
  const matFrontBadge = makeCanvasDecal('mat_printer_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.badgeInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TM-880 PRO', 18, h * 0.36, w - 36);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 17px monospace';
    ctx2d.fillText('THERMAL POS 80MM', 18, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('printer_front_badge', frontBezel, matFrontBadge, [bezelW * 0.42, bezelH * 0.44], {
    face: '+z',
    offsetUV: [bezelW * 0.18, -bezelH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear I/O Service Bay, Ports, Rocker Switch & Vent Louvers (-Z Face)
  const ioBayW = L.bodyW * 0.64;
  const ioBayH = L.chassisH * 0.46;
  const ioBayD = 0.028 * S;
  const ioBayY = L.footH + L.skirtH + L.chassisH * 0.34;
  const ioBayZ = -L.bodyD * 0.5 - 0.006 * S;
  const ioBayGeo = makeRecessedPanel(ioBayW, ioBayH, ioBayD, 0.010 * S, 0.012 * S, 0.004 * S, { face: '-z' });
  const rearIoBay = markNamedPart(makeMesh('printer_rear_io_bay', ioBayGeo, matTrim));
  rearIoBay.position.set(0, ioBayY, ioBayZ);
  animGroup.add(rearIoBay);
  ioBayGeo.dispose();

  const ioFloorZ = ioBayZ - ioBayD * 0.5 + 0.012 * S;
  const pwrPortGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 10);
  const pwrPort = makeMesh('printer_port_power', pwrPortGeo, matMetal);
  pwrPort.rotation.x = Math.PI * 0.5;
  pwrPort.position.set(-ioBayW * 0.28, ioBayY, ioFloorZ - 0.008 * S);
  animGroup.add(pwrPort);
  pwrPortGeo.dispose();

  const usbGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.010 * S, 0.002 * S, 1, 2.8);
  const usbPort = makeMesh('printer_port_usb', usbGeo, matMetal);
  usbPort.position.set(0, ioBayY, ioFloorZ - 0.004 * S);
  animGroup.add(usbPort);
  usbGeo.dispose();

  const rjGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.002 * S, 1, 2.8);
  const rjPort = makeMesh('printer_port_rj11', rjGeo, matRubber);
  rjPort.position.set(ioBayW * 0.28, ioBayY, ioFloorZ - 0.004 * S);
  animGroup.add(rjPort);
  rjGeo.dispose();

  // Rear rocker switch & louvered vent slats on -Z
  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  const rearSwitch = markNamedPart(makeMesh('printer_rear_switch', switchGeo, matRubber));
  rearSwitch.position.set(L.bodyW * 0.39, ioBayY, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(rearSwitch);
  switchGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.54, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.6);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`printer_rear_vent_${vi + 1}`, ventGeo, matTrim);
    vent.position.set(0, L.footH + L.skirtH + L.chassisH * (0.68 + vi * 0.09), -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // Rear compliance spec label decal
  const matRearLabel = makeCanvasDecal('mat_printer_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EAECEF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('DC 24V / 2.5A  CE FC', 12, 24, w - 24);
    for (let bi = 0; bi < 18; bi++) {
      const bw = (bi % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(14 + bi * 10, 34, bw, 22);
    }
  }, { width: 200, height: 64, roughness: 0.72, metalness: 0.0 });
  mountSurfaceDecal('printer_rear_label', chassisMesh, matRearLabel, [0.068 * S, 0.024 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.36, -L.chassisH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hinged Top Paper-Bay Cover (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  // Visible hinge knuckles bridging rear rim and lid
  const hingeGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.009 * S, -0.016 * S],
    [0.009 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`printer_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bodyW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Hollow vaulted clamshell lid (clears internal paper roll cleanly)
  const lidGeo = makeVaultedChestBox(L.bodyW, L.bodyW * 0.96, L.lidH, L.lidD, L.lidD * 0.95, L.lidArchH, {
    hollow: true,
    wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('printer_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down sculpted grip crest on lid
  const lidCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.012 * S, L.lidD * 0.44, 0.005 * S, 1, 2.5));
  const lidCrest = makeMesh('printer_lid_trim', lidCrestGeo, matAccentTrim);
  lidCrest.position.set(0, L.lidH + L.lidArchH * 0.86, L.lidD * 0.50);
  lidOffset.add(lidCrest);
  lidCrestGeo.dispose();

  // Serrated stainless steel tear-bar along front edge of lid
  const teethCount = 12;
  const barW = L.rollW;
  const barH = 0.014 * S;
  const toothPts = [[-barW * 0.5, 0], [barW * 0.5, 0], [barW * 0.5, barH * 0.55]];
  for (let ti = teethCount; ti >= 0; ti--) {
    const tx = -barW * 0.5 + (ti / teethCount) * barW;
    const ty = (ti % 2 === 0) ? barH : barH * 0.55;
    toothPts.push([tx, ty]);
  }
  const tearBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toothPts, 0.006 * S, 0.0015 * S, {
    axis: 'z', bevelSegments: 1
  }));
  const tearBar = markNamedPart(makeMesh('printer_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(0, L.lidH * 0.58, L.lidD + 0.003 * S);
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  // 7. Extruded Curved Thermal Receipt & High-Res Printed Decal (Structure Knob)
  if (hasPrintedReceipt) {
    const receiptGeo = makeSubdividedSheet(L.receiptW, L.receiptH, 0.003 * S, {
      segX: 6, segY: 14, curveZ: 0.032 * S, slopeZ: 0.020 * S, centered: true
    });
    const receiptMesh = markNamedPart(makeMesh('printer_receipt_sheet', receiptGeo, matPaper));
    receiptMesh.position.set(0, L.lidHingeY + L.receiptH * 0.5 - 0.018 * S, L.slotZ);
    animGroup.add(receiptMesh);
    receiptGeo.dispose();

    const matReceiptDecal = makeCanvasDecal('mat_printer_receipt_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262E';
      ctx2d.textAlign = 'center';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('OPENPOLY CAFE', w * 0.5, 44, w - 28);
      ctx2d.font = '15px monospace';
      ctx2d.fillText('ORDER #0482  POS-01', w * 0.5, 74, w - 28);
      ctx2d.fillText('------------------------', w * 0.5, 98, w - 24);

      ctx2d.textAlign = 'left';
      ctx2d.font = '17px monospace';
      ctx2d.fillText('1x OAT LATTE', 20, 134, w * 0.62);
      ctx2d.fillText('1x CROISSANT', 20, 166, w * 0.62);
      ctx2d.fillText('1x MATCHA ROLL', 20, 198, w * 0.62);
      ctx2d.fillText('TAX (6%)', 20, 238, w * 0.62);

      ctx2d.textAlign = 'right';
      ctx2d.fillText('4.50', w - 20, 134, w * 0.30);
      ctx2d.fillText('3.25', w - 20, 166, w * 0.30);
      ctx2d.fillText('5.00', w - 20, 198, w * 0.30);
      ctx2d.fillText('0.77', w - 20, 238, w * 0.30);

      ctx2d.textAlign = 'center';
      ctx2d.fillText('========================', w * 0.5, 268, w - 24);
      ctx2d.font = 'bold 22px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('TOTAL', 20, 304, w * 0.45);
      ctx2d.textAlign = 'right';
      ctx2d.fillText('$13.52', w - 20, 304, w * 0.45);

      // Stylized barcode at bottom
      ctx2d.fillStyle = '#1C2026';
      for (let bi = 0; bi < 26; bi++) {
        const bw = (bi % 4 === 0) ? 5 : (bi % 2 === 0 ? 3 : 2);
        ctx2d.fillRect(28 + bi * 7.6, 344, bw, 58);
      }
      ctx2d.textAlign = 'center';
      ctx2d.font = '14px monospace';
      ctx2d.fillText('THANK YOU! COME AGAIN', w * 0.5, 434, w - 28);
    }, { width: 256, height: 480, roughness: 0.80, metalness: 0.0 });

    mountSurfaceDecal('printer_receipt_decal', receiptMesh, matReceiptDecal, [L.receiptW * 0.90, L.receiptH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      conformToSurface: 'auto',
      conformSegX: 6,
      conformSegY: 12,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, bayCenterY, bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_printer_body',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}