// Asset: retail_pos_terminal | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop POS checkout terminal with prismatic cash drawer, tilting dual-display touchscreen,
// hinged thermal receipt printer, and optional countertop NFC/EMV payment dock.

export const meta = {
  id: 'retail_pos_terminal',
  name: 'Retail POS Terminal',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['retail_checkout', 'openable_drawer', 'hinged_printer_lid', 'customizable_colorway'],
  sceneTags: ['retail', 'pos', 'terminal', 'checkout', 'cash_register', 'shop', 'fintech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash drawer till for bills, coins, or small receipt props',
    top_stack: 'Flat cash drawer top deck beside the printer for small retail accessories',
    slot_1: 'Countertop contactless card tap zone on the terminal or payment dock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_frost',
      options: ['studio_frost', 'obsidian_pro', 'cafe_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    terminalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.56,
      step: 0.02
    },
    hasPaymentDock: {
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
      step: 0.2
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
      label: 'Studio Frost POS',
      values: { colorway: 'studio_frost', accentColor: '', terminalWidth: 0.46, hasPaymentDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Kiosk Till',
      values: { colorway: 'obsidian_pro', accentColor: '', terminalWidth: 0.38, hasPaymentDock: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Open Checkout',
      values: { colorway: 'obsidian_pro', accentColor: '', terminalWidth: 0.56, hasPaymentDock: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Register',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', terminalWidth: 0.48, hasPaymentDock: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boutique Cafe Till',
      values: { colorway: 'cafe_terracotta', accentColor: '#FF9E2C', terminalWidth: 0.44, hasPaymentDock: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'handheld_barcode_scanner',
    'retail_checkout_counter',
    'contactless_card_reader',
    'thermal_receipt_roll_pack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_frost', 'obsidian_pro', 'cafe_terracotta'], 'studio_frost');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const terminalWidth = clamp(options.terminalWidth, 0.38, 0.56, 0.46);
  const hasPaymentDock = options.hasPaymentDock !== undefined ? Boolean(options.hasPaymentDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, terminalWidth, hasPaymentDock, openAmount, nightMode, scale: S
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
    studio_frost:    { body: '#E8EDF2', trim: '#3A424E', metal: '#BAC4D0', rubber: '#262B33', card: '#2F6FD6', led: '#00E5FF', bill: '#4F9A65' },
    obsidian_pro:    { body: '#2E343E', trim: '#1E232B', metal: '#9AA6B5', rubber: '#181B20', card: '#D4A24C', led: '#3FB950', bill: '#4F9A65' },
    cafe_terracotta: { body: '#EDE4D8', trim: '#5B4638', metal: '#D4A24C', rubber: '#332922', card: '#C93B4B', led: '#FF9E2C', bill: '#4F9A65' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_frost;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.45;

  const baseW = terminalWidth * S;
  const baseH = 0.102 * S;
  const baseD = 0.40 * S;
  const footH = 0.014 * S;
  const deckY = footH + baseH;
  const drawerW = baseW - 0.044 * S;
  const drawerH = baseH - 0.028 * S;
  const drawerD = baseD - 0.056 * S;
  const drawerStroke = 0.21 * S;
  const standX = 0.068 * S;
  const standZ = -0.095 * S;
  const screenPivotY = deckY + 0.215 * S;
  const screenPivotZ = standZ + 0.040 * S;
  const screenW = 0.255 * S;
  const screenH = 0.178 * S;
  const screenD = 0.024 * S;
  const printerW = 0.112 * S;
  const printerH = 0.104 * S;
  const printerD = 0.140 * S;
  const printerX = -baseW * 0.5 + 0.064 * S;
  const printerZ = 0.075 * S;
  const printerHingeY = deckY + printerH;
  const printerHingeZ = printerZ - printerD * 0.5 + 0.008 * S;
  const dockW = 0.106 * S;
  const dockH = 0.048 * S;
  const dockD = 0.168 * S;
  const dockX = baseW * 0.5 + dockW * 0.5 + 0.032 * S;
  const dockZ = 0.055 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, deckY,
    drawerW, drawerH, drawerD, drawerStroke,
    standX, standZ, screenPivotY, screenPivotZ, screenW, screenH, screenD,
    printerW, printerH, printerD, printerX, printerZ, printerHingeY, printerHingeZ,
    dockW, dockH, dockD, dockX, dockZ
  });

  const matBody = makeMat('mat_pos_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_pos_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.10
  });
  const matMetal = makeMat('mat_pos_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pos_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_pos_paper', 'cloth_accent', {
    color: '#F6F3EC', roughness: 0.86, metalness: 0.0
  });
  const matBill = makeMat('mat_pos_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.82, metalness: 0.0
  });
  const matCard = makeMat('mat_pos_card', 'secondary_trim', {
    color: pal.card, roughness: 0.34, metalness: 0.14
  });
  const matGlass = makeMat('mat_pos_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_pos_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2736';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('POS REGISTER #01', 18, 30, 220);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('10:42 AM  ONLINE', w - 165, 29, 150);

    const tileColors = ['#2F6FD6', '#3B8C5A', '#D4A24C', '#C93B4B', '#5A67D8', '#2C7A7B'];
    const labels = ['COFFEE', 'PASTRY', 'SANDWICH', 'JUICE', 'MERCH', 'COMBO'];
    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = 18 + col * 102;
      const ty = 64 + row * 94;
      ctx2d.fillStyle = tileColors[i];
      ctx2d.fillRect(tx, ty, 92, 82);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.fillText(labels[i], tx + 8, ty + 46, 76);
    }

    ctx2d.fillStyle = '#1A2330';
    ctx2d.fillRect(334, 64, 160, 176);
    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('Latte x1      $4.50', 344, 92, 140);
    ctx2d.fillText('Croissant     $3.80', 344, 118, 140);
    ctx2d.fillText('Combo Box    $14.20', 344, 144, 140);
    ctx2d.fillStyle = '#2E3B4E';
    ctx2d.fillRect(344, 162, 140, 2);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TOTAL $22.50', 344, 198, 142);

    ctx2d.fillStyle = '#2ECC71';
    ctx2d.fillRect(334, 250, 160, 50);
    ctx2d.fillStyle = '#0B1A12';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CHARGE NOW', 350, 282, 130);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.24, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matCustDecal = makeCanvasDecal('mat_pos_cust_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TOTAL DUE', 20, 38, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('$22.50', 20, 90, w - 40);
    ctx2d.fillStyle = '#DCE6F2';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('TAP OR INSERT CARD', 20, 114, w - 40);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.26, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.80 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.80
  });

  const matReceiptDecal = makeCanvasDecal('mat_pos_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F3EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#262B33';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('MARKET POS', 14, 28, w - 28);
    ctx2d.font = '12px monospace';
    ctx2d.fillText('----------------', 10, 48, w - 20);
    ctx2d.fillText('LATTE     4.50', 12, 72, w - 24);
    ctx2d.fillText('PASTRY    3.80', 12, 94, w - 24);
    ctx2d.fillText('COMBO    14.20', 12, 116, w - 24);
    ctx2d.fillText('----------------', 10, 138, w - 20);
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('TOTAL   $22.50', 12, 162, w - 24);
    for (let b = 0; b < 18; b++) {
      ctx2d.fillRect(14 + b * 5.5, 184, b % 3 === 0 ? 3 : 1.5, 36);
    }
  }, { width: 128, height: 256, transparent: false, roughness: 0.86, metalness: 0.0 });

  const matDockDecal = makeCanvasDecal('mat_pos_dock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TAP CARD', 20, 42, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('$22.50', 20, 88, w - 40);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('NFC / CHIP READY', 20, 114, w - 40);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.24, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.78 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_frost;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pos_body) matByName.mat_pos_body.color.set(p.body);
    if (matByName.mat_pos_trim) matByName.mat_pos_trim.color.set(p.trim);
    if (matByName.mat_pos_metal) matByName.mat_pos_metal.color.set(p.metal);
    if (matByName.mat_pos_rubber) matByName.mat_pos_rubber.color.set(p.rubber);
    if (matByName.mat_pos_card) matByName.mat_pos_card.color.set(p.card);
    if (matByName.mat_pos_led) {
      matByName.mat_pos_led.color.set(gHex);
      setDayEmissive(matByName.mat_pos_led, gHex, 0.35);
      setNightEmissive(matByName.mat_pos_led, gHex, 1.45);
    }
    if (matByName.mat_pos_screen_decal) {
      setDayEmissive(matByName.mat_pos_screen_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_pos_screen_decal, '#FFFFFF', 0.85);
    }
    if (matByName.mat_pos_cust_decal) {
      setDayEmissive(matByName.mat_pos_cust_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_pos_cust_decal, '#FFFFFF', 0.80);
    }
    if (matByName.mat_pos_dock_decal) {
      setDayEmissive(matByName.mat_pos_dock_decal, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_pos_dock_decal, '#FFFFFF', 0.78);
    }
  });

  // 1. Cash Drawer Housing (Recessed +Z Cavity) & Rubber Feet
  const housingGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.016 * S, L.baseD * 0.84, 0.008 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('pos_cash_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const topDeckTrim = makeMesh('pos_deck_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.016 * S, 0.008 * S, L.baseD - 0.016 * S, 0.004 * S, 1, smooth)), matTrim);
  topDeckTrim.position.set(0, L.deckY + 0.002 * S, 0);
  animGroup.add(topDeckTrim);

  const rFoot = 0.018 * S;
  const footGeo = new THREE.CylinderGeometry(rFoot, rFoot * 1.12, L.footH, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pos_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear I/O Bay & Louvers for Back-3/4 Polish
  const rearBay = markNamedPart(makeMesh('pos_rear_io_bay', makeRecessedPanel(L.baseW * 0.44, L.baseH * 0.56, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' }), matTrim));
  rearBay.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);

  const portGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.002 * S, 1, 2.8);
  for (const [pi, px] of [[-0.048, 'pwr'], [-0.018, 'lan'], [0.012, 'usb1'], [0.042, 'usb2']].map((v, i) => [i, v[0]])) {
    const port = makeMesh(`pos_rear_port_${pi}`, portGeo, pi === 0 ? matRubber : matMetal);
    port.position.set(px * S, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.003 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  // 2. Prismatic Sliding Cash Drawer & Interior Till
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('pos_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFront = markNamedPart(makeMesh('pos_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.006 * S, 2, smooth)), matBody));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFront);

  const checkSlot = makeMesh('pos_drawer_check_slot', makeRoundedBox(L.drawerW * 0.48, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.8), matRubber);
  checkSlot.position.set(-L.drawerW * 0.14, 0.012 * S, 0.018 * S);
  const lockCyl = makeMesh('pos_drawer_lock', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 10), matMetal);
  lockCyl.rotation.x = Math.PI / 2;
  lockCyl.position.set(L.drawerW * 0.34, 0.002 * S, 0.018 * S);
  const drawerPull = makeMesh('pos_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8)), matMetal);
  drawerPull.position.set(0, -L.drawerH * 0.24, 0.020 * S);
  drawerOff.add(checkSlot, lockCyl, drawerPull);

  // Interior Bill Compartments & Bills
  const divGeo = makeRoundedBox(0.008 * S, L.drawerH * 0.62, L.drawerD * 0.56, 0.002 * S, 1, 2.8);
  const billGeo = makeRoundedBox(L.drawerW * 0.24, 0.012 * S, L.drawerD * 0.44, 0.002 * S, 1, 2.8);
  const clipGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.042 * S, 0.002 * S, 1, 2.8);
  for (const [idx, frac] of [-0.18, 0.18].entries()) {
    const div = makeMesh(`pos_till_divider_${idx}`, divGeo, matRubber);
    div.position.set(frac * L.drawerW, -0.004 * S, -L.drawerD * 0.58);
    drawerOff.add(div);
  }
  for (const [bi, bxFrac] of [-0.32, 0.0, 0.32].entries()) {
    const bills = makeMesh(`pos_bill_stack_${bi}`, billGeo, matBill);
    bills.position.set(bxFrac * L.drawerW, -L.drawerH * 0.22, -L.drawerD * 0.58);
    const clip = makeMesh(`pos_bill_clip_${bi}`, clipGeo, matMetal);
    clip.position.set(bxFrac * L.drawerW, -L.drawerH * 0.12, -L.drawerD * 0.52);
    drawerOff.add(bills, clip);
  }
  divGeo.dispose(); billGeo.dispose(); clipGeo.dispose();

  // 3. Sculpted Aluminum Stand Pedestal & Articulated Touchscreen Display
  const standFoot = markNamedPart(makeMesh('pos_stand_base', bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.018 * S, 0.135 * S, 0.008 * S, 2, smooth)), matMetal));
  standFoot.position.set(L.standX, L.deckY + 0.009 * S, L.standZ);
  animGroup.add(standFoot);

  const neckPts = [
    [-0.022 * S, 0],
    [0.026 * S, 0],
    [0.056 * S, 0.205 * S],
    [0.014 * S, 0.218 * S],
    [-0.022 * S, 0.075 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, 0.068 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const standNeck = markNamedPart(makeMesh('pos_stand_neck', neckGeo, matMetal));
  standNeck.position.set(L.standX, L.deckY + 0.010 * S, L.standZ);
  animGroup.add(standNeck);
  neckGeo.dispose();

  const hingeKnuckle = makeMesh('pos_screen_hinge_knuckle', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.105 * S, 12), matTrim);
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(L.standX, L.screenPivotY, L.screenPivotZ);
  animGroup.add(hingeKnuckle);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [L.standX, L.screenPivotY, L.screenPivotZ], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] },
    defaultOpenRatio: openAmount
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.38 - openAmount * 0.12, 0, 0] });

  const screenBodyGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.014 * S, 0.008 * S, 0.008 * S, { upAxis: '+z' });
  const screenBody = markNamedPart(makeMesh('pos_touchscreen_frame', screenBodyGeo, matTrim));
  screenBody.position.set(0, 0.018 * S, 0.020 * S);
  screenOff.add(screenBody);
  screenBodyGeo.dispose();

  mountSurfaceDecal('pos_screen_ui_decal', screenBody, matScreenDecal, [L.screenW - 0.032 * S, L.screenH - 0.032 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.005 * S,
    surfaceOffset: 0.002 * S,
    parent: screenOff
  });

  const screenGlass = makeMesh('pos_screen_glass', makeRoundedBox(L.screenW - 0.024 * S, L.screenH - 0.024 * S, 0.003 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(0, 0.018 * S, 0.020 * S + L.screenD * 0.5 - 0.001 * S);
  screenOff.add(screenGlass);

  const statusLed = makeMesh('pos_status_led_bar', makeRoundedBox(0.056 * S, 0.005 * S, 0.005 * S, 0.002 * S, 1, 2.6), matLed, false);
  statusLed.position.set(0, 0.018 * S + L.screenH * 0.5 - 0.007 * S, 0.020 * S + L.screenD * 0.5 + 0.001 * S);
  screenOff.add(statusLed);

  // Rear Customer-Facing Display & Aluminum Backplate (Back-3/4 Hero Detail)
  const rearShell = makeMesh('pos_screen_rear_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW - 0.018 * S, L.screenH - 0.018 * S, 0.010 * S, 0.006 * S, 2, smooth)), matBody);
  rearShell.position.set(0, 0.018 * S, 0.006 * S);
  screenOff.add(rearShell);

  const custFrame = markNamedPart(makeMesh('pos_customer_display', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.58, L.screenH * 0.44, 0.012 * S, 0.005 * S, 2, smooth)), matTrim));
  custFrame.position.set(0, 0.032 * S, -0.003 * S);
  screenOff.add(custFrame);

  mountSurfaceDecal('pos_customer_ui_decal', custFrame, matCustDecal, [L.screenW * 0.50, L.screenH * 0.34], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: screenOff
  });

  // 4. Thermal Receipt Printer & Hinged Paper Lid (lid_pivot at Upper-Rear Rim)
  const printerBodyGeo = makeRecessedPanel(L.printerW, L.printerH, L.printerD, 0.014 * S, L.printerH * 0.64, 0.008 * S, { upAxis: '+y' });
  const printerBody = markNamedPart(makeMesh('pos_receipt_printer', printerBodyGeo, matBody));
  printerBody.position.set(L.printerX, L.deckY + L.printerH * 0.5, L.printerZ);
  animGroup.add(printerBody);
  printerBodyGeo.dispose();

  const rollGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, L.printerW - 0.036 * S, 12);
  rollGeo.rotateZ(Math.PI / 2);
  const paperRoll = makeMesh('pos_paper_roll', rollGeo, matPaper);
  paperRoll.position.set(L.printerX, L.deckY + L.printerH * 0.56, L.printerZ - 0.006 * S);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  const printerLed = makeMesh('pos_printer_led', new THREE.SphereGeometry(0.0055 * S, 8, 6), matLed, false);
  printerLed.position.set(L.printerX - L.printerW * 0.30, L.deckY + L.printerH * 0.78, L.printerZ + L.printerD * 0.5 + 0.002 * S);
  const feedBtn = makeMesh('pos_printer_feed_btn', makeRoundedBox(0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.8), matMetal);
  feedBtn.position.set(L.printerX + L.printerW * 0.28, L.deckY + L.printerH * 0.78, L.printerZ + L.printerD * 0.5 + 0.002 * S);
  animGroup.add(printerLed, feedBtn);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.printerX, L.printerHingeY, L.printerHingeZ], {
    role: 'printer_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidCover = markNamedPart(makeMesh('pos_printer_lid', bakeConvexEdgeHighlight(makeRoundedBox(L.printerW - 0.006 * S, 0.018 * S, L.printerD - 0.014 * S, 0.007 * S, 2, smooth)), matTrim));
  lidCover.position.set(0, 0.006 * S, (L.printerD - 0.014 * S) * 0.5 - 0.002 * S);
  const tearBar = makeMesh('pos_printer_tear_bar', makeRoundedBox(L.printerW - 0.028 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.8), matMetal);
  tearBar.position.set(0, 0.016 * S, L.printerD - 0.024 * S);
  const receiptMesh = markNamedPart(makeMesh('pos_receipt_strip', makeRoundedBox(0.068 * S, 0.088 * S, 0.0025 * S, 0.001 * S, 1, 2.8), matPaper));
  receiptMesh.position.set(0, 0.052 * S, L.printerD - 0.030 * S);
  receiptMesh.rotation.x = 0.22;
  lidOffset.add(lidCover, tearBar, receiptMesh);

  mountSurfaceDecal('pos_receipt_text_decal', receiptMesh, matReceiptDecal, [0.062 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.002 * S,
    parent: lidOffset
  });

  // 5. Optional Countertop NFC/EMV Payment Dock & Data Cable (Structure Knob)
  if (hasPaymentDock) {
    const dockBase = markNamedPart(makeMesh('pos_payment_dock_base', bakeConvexEdgeHighlight(makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.012 * S, 2, smooth)), matTrim));
    dockBase.position.set(L.dockX, L.dockH * 0.5, L.dockZ);
    animGroup.add(dockBase);

    const readerFace = markNamedPart(makeMesh('pos_card_reader_body', bakeConvexEdgeHighlight(makeRoundedBox(L.dockW - 0.010 * S, 0.028 * S, L.dockD * 0.92, 0.010 * S, 2, smooth)), matBody));
    readerFace.position.set(L.dockX, L.dockH + 0.016 * S, L.dockZ - 0.006 * S);
    readerFace.rotation.x = 0.26;
    animGroup.add(readerFace);

    mountSurfaceDecal('pos_dock_oled_decal', readerFace, matDockDecal, [L.dockW * 0.72, L.dockD * 0.34], {
      face: '+y',
      offsetUV: [0, 0.036 * S],
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const nfcRing = makeMesh('pos_nfc_led_ring', makeRoundedBox(L.dockW * 0.58, 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.6), matLed, false);
    nfcRing.position.set(L.dockX, L.dockH + 0.044 * S, L.dockZ - L.dockD * 0.34);
    nfcRing.rotation.x = 0.26;
    animGroup.add(nfcRing);

    const keyGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.6);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const keyMesh = makeMesh(`pos_keypad_${r}_${c}`, keyGeo, matRubber);
        const kzOff = 0.012 * S + r * 0.018 * S;
        keyMesh.position.set(L.dockX + (c - 1) * 0.024 * S, L.dockH + 0.030 * S - kzOff * 0.26, L.dockZ + kzOff);
        keyMesh.rotation.x = 0.26;
        animGroup.add(keyMesh);
      }
    }
    keyGeo.dispose();

    const chipCard = markNamedPart(makeMesh('pos_emv_card', makeRoundedBox(0.054 * S, 0.003 * S, 0.068 * S, 0.002 * S, 1, 2.8), matCard));
    chipCard.position.set(L.dockX, L.dockH * 0.58, L.dockZ + L.dockD * 0.5 + 0.022 * S);
    chipCard.rotation.x = 0.14;
    const chipPad = makeMesh('pos_emv_chip', makeRoundedBox(0.012 * S, 0.0035 * S, 0.010 * S, 0.001 * S, 1, 2.6), matMetal);
    chipPad.position.set(L.dockX - 0.010 * S, L.dockH * 0.59, L.dockZ + L.dockD * 0.5 + 0.016 * S);
    chipPad.rotation.x = 0.14;
    animGroup.add(chipCard, chipPad);

    const cablePts = [
      [L.baseW * 0.5 - 0.008 * S, L.footH + 0.028 * S, L.dockZ - 0.035 * S],
      [L.baseW * 0.5 + 0.016 * S, 0.016 * S, L.dockZ - 0.055 * S],
      [L.dockX - L.dockW * 0.5 + 0.006 * S, 0.022 * S, L.dockZ - 0.035 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0055 * S, 12, 8);
    const cableMesh = makeMesh('pos_dock_cable', cableGeo, matRubber);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, 0.010 * S, -L.drawerD * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.baseW * 0.28, L.deckY + 0.006 * S, L.baseD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasPaymentDock ? L.dockX : L.printerX, hasPaymentDock ? L.dockH + 0.045 * S : L.deckY + L.printerH + 0.025 * S, hasPaymentDock ? L.dockZ : L.printerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(housingMesh, { name: 'col_pos_drawer_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(screenOff, { name: 'col_pos_display', type: 'box', parentNode: screenOff, layer: 'prop' });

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