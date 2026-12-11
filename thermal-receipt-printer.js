// Asset: thermal_receipt_printer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop POS thermal receipt printer with hollow paper roll bay, hinged clamshell lid, serrated tear bar, and rear I/O alcove.
export const meta = {
  id: 'thermal_receipt_printer',
  name: 'Thermal Receipt Printer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['printer', 'pos', 'receipt', 'thermal', 'retail', 'office', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside thermal paper roll bay for replacement rolls or pickups',
    top_stack: 'Top crown of closed printer lid for stacking small countertop props',
    slot_1: 'Front paper exit slot for dispensed receipt slips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pos_obsidian',
      options: ['pos_obsidian', 'clinic_ivory', 'retro_beige']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    printerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasReceiptStrip: {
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
      label: 'POS Obsidian Printer',
      values: { colorway: 'pos_obsidian', accentColor: '', printerWidth: 0.36, hasReceiptStrip: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standby Unit',
      values: { colorway: 'clinic_ivory', accentColor: '', printerWidth: 0.30, hasReceiptStrip: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Open Reload Bay',
      values: { colorway: 'retro_beige', accentColor: '', printerWidth: 0.44, hasReceiptStrip: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Checkout',
      values: { colorway: 'pos_obsidian', accentColor: '#00E5FF', printerWidth: 0.38, hasReceiptStrip: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Paper-Out Ivory',
      values: { colorway: 'clinic_ivory', accentColor: '#FF9E2C', printerWidth: 0.42, hasReceiptStrip: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pos_barcode_scanner',
    'cash_register_drawer',
    'card_payment_terminal',
    'receipt_roll_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pos_obsidian', 'clinic_ivory', 'retro_beige'], 'pos_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const printerWidth = clamp(options.printerWidth, 0.30, 0.44, 0.36);
  const hasReceiptStrip = options.hasReceiptStrip !== undefined ? Boolean(options.hasReceiptStrip) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, printerWidth, hasReceiptStrip, openAmount, nightMode, scale: scaleVal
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
    pos_obsidian: { body: '#2E343D', trim: '#1F242B', rubber: '#181B20', metal: '#B8C4D0', paper: '#F7F3EA', led: '#00E5FF', warn: '#FF9E2C', btn: '#4A5463' },
    clinic_ivory: { body: '#E8ECF0', trim: '#525B66', rubber: '#2C3138', metal: '#C2CDD8', paper: '#FFFDF8', led: '#2ECC71', warn: '#FF9E2C', btn: '#3B7DD8' },
    retro_beige:  { body: '#D8CEB8', trim: '#5A5348', rubber: '#2E2B26', metal: '#A9B2BC', paper: '#FAF4E4', led: '#3FB950', warn: '#FF6B4A', btn: '#C94B3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pos_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = printerWidth * S;
  const bodyD = 0.44 * S;
  const footH = 0.018 * S;
  const baseH = 0.205 * S;
  const wallThick = 0.032 * S;
  const cavityDepth = baseH * 0.76;
  const lidH = 0.082 * S;
  const lidArchH = 0.032 * S;
  const lidDepth = bodyD - 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -bodyD * 0.5 + 0.020 * S;
  const paperW = bodyW - wallThick * 2 - 0.030 * S;
  const rRoll = 0.068 * S;
  const rCore = 0.022 * S;
  const rFoot = 0.026 * S;
  const rPlaten = 0.015 * S;
  const rHinge = 0.015 * S;
  const receiptLen = 0.19 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, wallThick, cavityDepth,
    lidH, lidArchH, lidDepth, lidHingeY, lidHingeZ,
    paperW, rRoll, rCore, rFoot, rPlaten, rHinge, receiptLen, smooth
  });

  const matBody = makeMat('mat_printer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_printer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.04
  });
  const matRubber = makeMat('mat_printer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_printer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matButton = makeMat('mat_printer_button', 'secondary_trim', {
    color: pal.btn, roughness: 0.48, metalness: 0.06
  });
  const matPaper = makeMat('mat_printer_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matLedPower = makeMat('mat_printer_led_power', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matLedWarn = makeMat('mat_printer_led_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
  });
  const matGlass = makeMat('mat_printer_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });

  const matStatusDecal = makeCanvasDecal('mat_printer_status_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3B4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('ONLINE · 80MM', 26, 62, w - 52);
    ctx2d.fillStyle = '#8FA6BC';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('THERMAL POS-80V', 26, 108, w - 150);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#00E5FF' : '#35495E';
      ctx2d.fillRect(w - 110 + i * 20, 110 - (i + 1) * 14, 12, (i + 1) * 14);
    }
  }, {
    width: 512, height: 144, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.55
  });

  const matRearSpecDecal = makeCanvasDecal('mat_printer_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C333B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1A2027';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TP-80 THERMAL POS', 18, 34, w - 36);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('DC 24V 2.5A  USB/LAN/DK', 18, 60, w - 36);
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(18 + i * 9, 76, bw, 32);
    }
  }, { width: 256, height: 128, transparent: false, roughness: 0.52, metalness: 0.02 });

  const matReceiptDecal = makeCanvasDecal('mat_printer_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PIXEL MART POS', w * 0.5, 42, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('ORDER #0482 · LANE 02', w * 0.5, 68, w - 32);
    ctx2d.fillText('------------------------', w * 0.5, 92, w - 24);
    ctx2d.textAlign = 'left';
    const rows = [
      ['LATTE ART', '$4.50'],
      ['CROISSANT', '$3.25'],
      ['USB-C CABLE', '$12.00'],
      ['SUBTOTAL', '$19.75'],
      ['TAX 6%', '$1.19']
    ];
    rows.forEach(([label, price], idx) => {
      const yy = 126 + idx * 34;
      ctx2d.fillText(label, 20, yy, w * 0.58);
      ctx2d.textAlign = 'right';
      ctx2d.fillText(price, w - 20, yy, w * 0.32);
      ctx2d.textAlign = 'left';
    });
    ctx2d.textAlign = 'center';
    ctx2d.fillText('------------------------', w * 0.5, 304, w - 24);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TOTAL   $20.94', w * 0.5, 340, w - 32);
    for (let i = 0; i < 22; i++) {
      ctx2d.fillRect(28 + i * 9, 368, (i % 2 === 0) ? 5 : 2, 56);
    }
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('THANK YOU!', w * 0.5, 462, w - 32);
  }, { width: 256, height: 512, transparent: false, doubleSide: true, roughness: 0.82, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pos_obsidian;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_printer_body) matByName.mat_printer_body.color.set(p.body);
    if (matByName.mat_printer_trim) matByName.mat_printer_trim.color.set(p.trim);
    if (matByName.mat_printer_rubber) matByName.mat_printer_rubber.color.set(p.rubber);
    if (matByName.mat_printer_metal) matByName.mat_printer_metal.color.set(p.metal);
    if (matByName.mat_printer_button) matByName.mat_printer_button.color.set(p.btn);
    if (matByName.mat_printer_paper) matByName.mat_printer_paper.color.set(p.paper);
    if (matByName.mat_printer_led_power) {
      matByName.mat_printer_led_power.color.set(gHex);
      setDayEmissive(matByName.mat_printer_led_power, gHex, 0.35);
      setNightEmissive(matByName.mat_printer_led_power, gHex, 1.65);
    }
    if (matByName.mat_printer_led_warn) {
      matByName.mat_printer_led_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_printer_led_warn, p.warn, 0.20);
      setNightEmissive(matByName.mat_printer_led_warn, p.warn, 1.25);
    }
    if (matByName.mat_printer_status_decal) {
      setDayEmissive(matByName.mat_printer_status_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_printer_status_decal, gHex, 0.55);
    }
  });

  // --- Primary Lower Chassis with Hollow Upward Paper Cavity ---
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, L.wallThick, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('printer_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.85], [L.rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`printer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.048 * S), 0, sz * (L.bodyD * 0.5 - 0.056 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.baseH * 0.54, L.bodyD * 0.82, 0.006 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const skirt = makeMesh(`printer_side_skirt_${sx > 0 ? 'l' : 'r'}`, skirtGeo, matTrim);
    skirt.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.footH + L.baseH * 0.34, 0);
    animGroup.add(skirt);
  }
  skirtGeo.dispose();

  // --- Front Control Console, Buttons, Status LEDs & Asymmetric Release Lever ---
  const frontBezelW = L.bodyW * 0.86;
  const frontBezelH = L.baseH * 0.62;
  const frontBezelD = 0.028 * S;
  const frontBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBezelW, frontBezelH, frontBezelD, 0.008 * S, 2, L.smooth));
  const frontBezel = markNamedPart(makeMesh('printer_front_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, L.footH + L.baseH * 0.52, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const dispW = frontBezelW * 0.54;
  const dispH = frontBezelH * 0.44;
  const dispFrameGeo = makeRecessedPanel(dispW, dispH, 0.014 * S, 0.008 * S, 0.006 * S, 0.003 * S, { upAxis: '+z' });
  const dispFrame = markNamedPart(makeMesh('printer_status_panel', dispFrameGeo, matRubber));
  dispFrame.position.set(-frontBezelW * 0.16, L.footH + L.baseH * 0.54, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.006 * S);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  mountSurfaceDecal('printer_status_decal', dispFrame, matStatusDecal, [dispW * 0.84, dispH * 0.78], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const btnFeedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const btnFeed = markNamedPart(makeMesh('printer_btn_feed', btnFeedGeo, matButton));
  btnFeed.position.set(frontBezelW * 0.28, L.footH + L.baseH * 0.44, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.008 * S);
  animGroup.add(btnFeed);
  btnFeedGeo.dispose();

  const btnPowerGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.010 * S, 0.017 * S], [0, 0.017 * S]], 12);
  const btnPower = makeMesh('printer_btn_power', btnPowerGeo, matMetal);
  btnPower.rotation.x = Math.PI * 0.5;
  btnPower.position.set(frontBezelW * 0.28, L.footH + L.baseH * 0.68, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.002 * S);
  animGroup.add(btnPower);
  btnPowerGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  const ledPower = markNamedPart(makeMesh('printer_led_power', ledGeo, matLedPower, false));
  ledPower.position.set(-frontBezelW * 0.32, L.footH + L.baseH * 0.74, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.008 * S);
  const ledPaper = makeMesh('printer_led_paper', ledGeo, matLedWarn, false);
  ledPaper.position.set(-frontBezelW * 0.22, L.footH + L.baseH * 0.74, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.008 * S);
  const ledReady = makeMesh('printer_led_ready', ledGeo, matLedPower, false);
  ledReady.position.set(-frontBezelW * 0.12, L.footH + L.baseH * 0.74, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.008 * S);
  animGroup.add(ledPower, ledPaper, ledReady);
  ledGeo.dispose();

  const ledLensGeo = makeRoundedBox(frontBezelW * 0.34, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const ledLens = makeMesh('printer_led_lens', ledLensGeo, matGlass, false);
  ledLens.position.set(-frontBezelW * 0.22, L.footH + L.baseH * 0.74, L.bodyD * 0.5 + frontBezelD * 0.5 + 0.012 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Asymmetric right-side (-X) lid release latch lever
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.028 * S], [0.018 * S, -0.028 * S], [0.024 * S, 0.024 * S], [-0.012 * S, 0.028 * S]],
    0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const releaseLever = markNamedPart(makeMesh('printer_release_lever', latchGeo, matButton));
  releaseLever.position.set(-L.bodyW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.74, L.bodyD * 0.22);
  animGroup.add(releaseLever);
  latchGeo.dispose();

  // --- Rear I/O Port Bay, Cooling Louvers & Spec Label (Back-3/4 Polish) ---
  const alcoveW = L.bodyW * 0.78;
  const alcoveH = L.baseH * 0.42;
  const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, 0.022 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+z' });
  const rearAlcove = markNamedPart(makeMesh('printer_rear_alcove', alcoveGeo, matTrim));
  rearAlcove.rotation.y = Math.PI;
  rearAlcove.position.set(0, L.footH + L.baseH * 0.30, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearAlcove);
  alcoveGeo.dispose();

  const portZ = -L.bodyD * 0.5 - 0.004 * S;
  const portY = L.footH + L.baseH * 0.30;
  const dcPortGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const dcPort = makeMesh('printer_port_dc', dcPortGeo, matMetal);
  dcPort.rotation.x = -Math.PI * 0.5;
  dcPort.position.set(-alcoveW * 0.30, portY, portZ);
  const usbPortGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const usbPort = makeMesh('printer_port_usb', usbPortGeo, matMetal);
  usbPort.position.set(-alcoveW * 0.08, portY, portZ);
  const lanPortGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const lanPort = makeMesh('printer_port_lan', lanPortGeo, matMetal);
  lanPort.position.set(alcoveW * 0.14, portY, portZ);
  const dkPortGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const dkPort = makeMesh('printer_port_dk', dkPortGeo, matRubber);
  dkPort.position.set(alcoveW * 0.32, portY, portZ);
  animGroup.add(dcPort, usbPort, lanPort, dkPort);
  dcPortGeo.dispose(); usbPortGeo.dispose(); lanPortGeo.dispose(); dkPortGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.42, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`printer_rear_vent_${vi + 1}`, ventGeo, matRubber);
    vent.position.set(-L.bodyW * 0.18, L.footH + L.baseH * (0.64 + vi * 0.095), -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('printer_rear_spec_decal', baseMesh, matRearSpecDecal, [L.bodyW * 0.30, L.baseH * 0.28], {
    face: '-z',
    offsetUV: [L.bodyW * 0.22, L.baseH * 0.22],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Thermal Paper Roll & Printhead Assembly ---
  const rollY = L.footH + L.baseH * 0.56;
  const rollZ = -0.022 * S;
  const paperRollGeo = makeLatheProfile([
    [0, -L.paperW * 0.5], [L.rRoll, -L.paperW * 0.5],
    [L.rRoll, L.paperW * 0.5], [0, L.paperW * 0.5]
  ], 20);
  const paperRoll = markNamedPart(makeMesh('printer_paper_roll', paperRollGeo, matPaper));
  paperRoll.rotation.z = Math.PI * 0.5;
  paperRoll.position.set(0, rollY, rollZ);
  animGroup.add(paperRoll);
  paperRollGeo.dispose();

  const rollCoreGeo = makeLatheProfile([
    [0, -(L.paperW * 0.5 + 0.008 * S)], [L.rCore, -(L.paperW * 0.5 + 0.008 * S)],
    [L.rCore, L.paperW * 0.5 + 0.008 * S], [0, L.paperW * 0.5 + 0.008 * S]
  ], 14);
  const rollCore = makeMesh('printer_roll_core', rollCoreGeo, matRubber);
  rollCore.rotation.z = Math.PI * 0.5;
  rollCore.position.set(0, rollY, rollZ);
  animGroup.add(rollCore);
  rollCoreGeo.dispose();

  const guideGeo = makeRoundedBox(0.018 * S, L.baseH * 0.42, 0.056 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const guide = makeMesh(`printer_roll_guide_${sx > 0 ? 'l' : 'r'}`, guideGeo, matTrim);
    guide.position.set(sx * (L.paperW * 0.5 + 0.010 * S), rollY - 0.014 * S, rollZ);
    animGroup.add(guide);
  }
  guideGeo.dispose();

  const printheadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paperW + 0.016 * S, 0.028 * S, 0.036 * S, 0.005 * S, 2, 2.5));
  const printheadBar = markNamedPart(makeMesh('printer_printhead_bar', printheadGeo, matMetal));
  printheadBar.position.set(0, L.footH + L.baseH - 0.022 * S, L.bodyD * 0.5 - L.wallThick - 0.024 * S);
  animGroup.add(printheadBar);
  printheadGeo.dispose();

  // --- Hinged Clamshell Top Lid (Zeroed Rest Pose + Offset Sink) ---
  const hingeGeo = makeLatheProfile([[0, -0.026 * S], [L.rHinge, -0.026 * S], [L.rHinge, 0.026 * S], [0, 0.026 * S]], 12);
  for (const sx of [-1, 1]) {
    const hingeKnuckle = makeMesh(`printer_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hingeKnuckle.rotation.z = Math.PI * 0.5;
    hingeKnuckle.position.set(sx * L.bodyW * 0.30, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hingeKnuckle);
  }
  hingeGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidShellGeo = makeVaultedChestBox(
    L.bodyW * 0.99, L.bodyW * 0.93, L.lidH * 0.70,
    L.lidDepth, L.lidDepth * 0.92, L.lidArchH,
    { hollow: true, wallThickness: 0.022 * S }
  );
  const lidShell = markNamedPart(makeMesh('printer_lid_shell', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidH * 0.35, L.lidDepth * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidCrownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.68, 0.012 * S, L.lidDepth * 0.44, 0.005 * S, 2, L.smooth));
  const lidCrownTrim = makeMesh('printer_lid_crown_trim', lidCrownTrimGeo, matTrim);
  lidCrownTrim.position.set(0, L.lidH * 0.70 + L.lidArchH - 0.002 * S, L.lidDepth * 0.44);
  lidOffset.add(lidCrownTrim);
  lidCrownTrimGeo.dispose();

  const exitCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.paperW + 0.036 * S, 0.024 * S, 0.038 * S, 0.006 * S, 2, 2.5));
  const exitCollar = markNamedPart(makeMesh('printer_exit_collar', exitCollarGeo, matTrim));
  exitCollar.position.set(0, L.lidH * 0.68, L.lidDepth - 0.032 * S);
  lidOffset.add(exitCollar);
  exitCollarGeo.dispose();

  const tearPts = [];
  const teeth = 14;
  const tearW = L.paperW + 0.012 * S;
  tearPts.push([-tearW * 0.5, -0.010 * S]);
  tearPts.push([tearW * 0.5, -0.010 * S]);
  tearPts.push([tearW * 0.5, 0.004 * S]);
  for (let ti = teeth; ti >= 0; ti--) {
    const tx = -tearW * 0.5 + (ti / teeth) * tearW;
    const ty = (ti % 2 === 0) ? 0.004 * S : 0.011 * S;
    tearPts.push([tx, ty]);
  }
  const tearBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tearPts, 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 }));
  const tearBar = markNamedPart(makeMesh('printer_tear_bar', tearBarGeo, matMetal));
  tearBar.position.set(0, L.lidH * 0.78, L.lidDepth - 0.018 * S);
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  const platenGeo = makeLatheProfile([
    [0, -L.paperW * 0.5], [L.rPlaten, -L.paperW * 0.5],
    [L.rPlaten, L.paperW * 0.5], [0, L.paperW * 0.5]
  ], 14);
  const platenRoller = markNamedPart(makeMesh('printer_platen_roller', platenGeo, matRubber));
  platenRoller.rotation.z = Math.PI * 0.5;
  platenRoller.position.set(0, 0.010 * S, L.lidDepth - 0.034 * S);
  lidOffset.add(platenRoller);
  platenGeo.dispose();

  if (hasReceiptStrip) {
    const receiptGeo = makeSubdividedSheet(L.paperW * 0.86, L.receiptLen, 0.003 * S, {
      segX: 4, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 1.0,
      curveZ: 0.048 * S, slopeZ: 0.034 * S, centered: false
    });
    const receiptMesh = markNamedPart(makeMesh('printer_receipt_strip', receiptGeo, matReceiptDecal));
    receiptMesh.position.set(0, L.lidH * 0.74, L.lidDepth - 0.030 * S);
    receiptMesh.rotation.x = 0.16;
    lidOffset.add(receiptMesh);
    receiptGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, rollY, rollZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH * 0.70 + L.lidArchH + 0.006 * S, L.lidDepth * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH * 0.82, L.lidDepth - 0.030 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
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