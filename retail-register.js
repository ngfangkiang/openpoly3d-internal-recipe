// Asset: retail_register | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Countertop POS Register

export const meta = {
  id: 'retail_register',
  name: 'Retail POS Cash Register',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_pos', 'openable_drawer', 'tilting_display', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'register', 'pos', 'checkout', 'cashier', 'commercial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding cash drawer tray for bills, coins, or small key pickups',
    tabletop_center: 'Front counter deck center in front of the POS touchscreen',
    top_stack: 'Flat top of the thermal printer deck for small signage or card stands'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ceramic_studio',
      options: ['ceramic_studio', 'midnight_pos', 'vintage_boutique']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.62,
      step: 0.02
    },
    hasScannerAndCardReader: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ceramic Studio POS',
      values: { colorway: 'ceramic_studio', accentColor: '', registerWidth: 0.48, hasScannerAndCardReader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cafe Register',
      values: { colorway: 'midnight_pos', accentColor: '', registerWidth: 0.40, hasScannerAndCardReader: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Boutique Checkout',
      values: { colorway: 'vintage_boutique', accentColor: '', registerWidth: 0.62, hasScannerAndCardReader: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Shift Neon POS',
      values: { colorway: 'midnight_pos', accentColor: '#00E5FF', registerWidth: 0.50, hasScannerAndCardReader: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Boutique Till',
      values: { colorway: 'vintage_boutique', accentColor: '#FF9E2C', registerWidth: 0.56, hasScannerAndCardReader: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'retail_display_shelf',
    'retail_shopping_basket',
    'retail_barcode_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ceramic_studio', 'midnight_pos', 'vintage_boutique'], 'ceramic_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.40, 0.62, 0.48);
  const hasScannerAndCardReader = options.hasScannerAndCardReader !== undefined ? Boolean(options.hasScannerAndCardReader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasScannerAndCardReader, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    ceramic_studio:   { body: '#EEF2F6', trim: '#B8C4D0', dark: '#343B46', accent: '#2F6FD6', glow: '#00E5FF', keyPay: '#3B8C5A', keyClr: '#C93B4B' },
    midnight_pos:     { body: '#2C323C', trim: '#8F9AA8', dark: '#1D2128', accent: '#3B8C5A', glow: '#00E5FF', keyPay: '#2F6FD6', keyClr: '#E04F5F' },
    vintage_boutique: { body: '#3B6E5C', trim: '#D4A24C', dark: '#3A3128', accent: '#C93B4B', glow: '#FF9E2C', keyPay: '#D4A24C', keyClr: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.ceramic_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const sm = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const footH = 0.018 * S;
  const baseW = registerWidth * S;
  const baseH = 0.118 * S;
  const baseD = 0.38 * S;
  const deckH = 0.044 * S;
  const deckY = footH + baseH;
  const drawerW = baseW - 0.044 * S;
  const drawerH = baseH - 0.028 * S;
  const drawerD = baseD - 0.044 * S;
  const drawerStroke = 0.24 * S;
  const screenW = clamp(baseW * 0.62, 0.24 * S, 0.34 * S, 0.29 * S);
  const screenH = 0.205 * S;
  const screenD = 0.028 * S;
  const screenPivotY = deckY + deckH + 0.145 * S;
  const screenPivotZ = -0.02 * S;
  const printerW = baseW * 0.30;
  const printerH = 0.095 * S;
  const printerD = 0.155 * S;
  const poleH = 0.255 * S;

  const L = strictLayout({
    S, sm, footH, baseW, baseH, baseD, deckH, deckY,
    drawerW, drawerH, drawerD, drawerStroke,
    screenW, screenH, screenD, screenPivotY, screenPivotZ,
    printerW, printerH, printerD, poleH,
    hasScannerAndCardReader
  });

  const matBody = makeMat('mat_reg_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.05, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_reg_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_reg_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.14
  });
  const matRubber = makeMat('mat_reg_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKeyCream = makeMat('mat_reg_key_cream', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.46, metalness: 0.02
  });
  const matKeyPay = makeMat('mat_reg_key_pay', 'cloth_accent', {
    color: pal.keyPay, roughness: 0.42, metalness: 0.04
  });
  const matKeyClr = makeMat('mat_reg_key_clr', 'cloth_accent', {
    color: pal.keyClr, roughness: 0.42, metalness: 0.04
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: '#F7F3E8', roughness: 0.88, metalness: 0.0
  });
  const matBillGreen = makeMat('mat_reg_bill_green', 'cloth_accent', {
    color: '#5CA86E', roughness: 0.82, metalness: 0.0
  });
  const matBillBlue = makeMat('mat_reg_bill_blue', 'cloth_accent', {
    color: '#4F84C4', roughness: 0.82, metalness: 0.0
  });
  const matCoinGold = makeMat('mat_reg_coin_gold', 'metal_hardware', {
    color: '#E5B44B', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#CBEBF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false
  });
  const matGlow = makeMat('mat_reg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLaser = makeMat('mat_reg_laser', 'emissive_core', {
    color: '#FF3B6B', roughness: 0.14, metalness: 0.08,
    emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.50
  });

  const matPosScreen = makeCanvasDecal('mat_reg_pos_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OPENPOLY POS', 20, 34, 240);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('REG #01', w - 110, 33, 95);

    const tiles = [
      ['COFFEE', '#2F6FD6'], ['PASTRY', '#D4A24C'], ['TEA', '#3B8C5A'],
      ['SNACK', '#C93B4B'], ['DRINK', '#00A8C6'], ['GIFT', '#8B5CF6']
    ];
    for (let i = 0; i < tiles.length; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = 18 + col * 92;
      const ty = 70 + row * 92;
      ctx2d.fillStyle = tiles[i][1];
      ctx2d.fillRect(tx, ty, 80, 78);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(tiles[i][0], tx + 8, ty + 46, 66);
    }

    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(306, 70, 188, 210);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(306, 70, 188, 210);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('1x LATTE    $5.50', 318, 104, 166);
    ctx2d.fillText('2x MUFFIN   $9.00', 318, 134, 166);
    ctx2d.fillText('1x BAG     $28.00', 318, 164, 166);
    ctx2d.fillStyle = '#334155';
    ctx2d.fillRect(318, 188, 164, 2);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TOTAL', 318, 222, 80);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('$42.50', 318, 260, 166);

    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(18, 294, 476, 68);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CHARGE  $42.50', 148, 338, 260);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matCustScreen = makeCanvasDecal('mat_reg_cust_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('TOTAL  $42.50', 28, 72, w - 56);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('THANK YOU!', 130, 110, w - 56);
  }, {
    width: 384, height: 128, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matReceiptDecal = makeCanvasDecal('mat_reg_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('RETAIL SHOP', 44, 38, w - 48);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('----------------', 24, 64, w - 48);
    ctx2d.fillText('LATTE      5.50', 24, 92, w - 48);
    ctx2d.fillText('MUFFIN     9.00', 24, 118, w - 48);
    ctx2d.fillText('TOTE BAG  28.00', 24, 144, w - 48);
    ctx2d.fillText('----------------', 24, 170, w - 48);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TOTAL    $42.50', 24, 204, w - 48);
  }, { width: 256, height: 256, transparent: false, roughness: 0.88, metalness: 0.0 });

  const matNfcDecal = makeCanvasDecal('mat_reg_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18202C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    for (let r = 24; r <= 68; r += 22) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.56, r, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP CARD', 68, h - 22, w - 40);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.24, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.90 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ceramic_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reg_body) matByName.mat_reg_body.color.set(p.body);
    if (matByName.mat_reg_trim) matByName.mat_reg_trim.color.set(p.trim);
    if (matByName.mat_reg_dark) matByName.mat_reg_dark.color.set(p.dark);
    if (matByName.mat_reg_key_pay) matByName.mat_reg_key_pay.color.set(p.keyPay);
    if (matByName.mat_reg_key_clr) matByName.mat_reg_key_clr.color.set(p.keyClr);
    if (matByName.mat_reg_glow) {
      matByName.mat_reg_glow.color.set(gHex);
      setDayEmissive(matByName.mat_reg_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_reg_glow, gHex, 1.45);
    }
    if (matByName.mat_reg_laser) {
      setDayEmissive(matByName.mat_reg_laser, '#FF3B6B', 0.25);
      setNightEmissive(matByName.mat_reg_laser, '#FF3B6B', 1.50);
    }
    if (matByName.mat_reg_pos_screen) {
      setDayEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_reg_cust_screen) {
      setDayEmissive(matByName.mat_reg_cust_screen, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_reg_cust_screen, '#FFFFFF', 1.15);
    }
    if (matByName.mat_reg_nfc_decal) {
      setDayEmissive(matByName.mat_reg_nfc_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_reg_nfc_decal, '#FFFFFF', 0.90);
    }
  });

  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.45],
    [rFoot * 0.85, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`register_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.022 * S, L.baseD * 0.84, 0.008 * S, { upAxis: '+z' });
  const baseHousing = markNamedPart(makeMesh('register_base_housing', baseGeo, matBody));
  baseHousing.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseHousing);
  baseGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.010 * S, 0.014 * S, L.baseD + 0.008 * S, 0.005 * S, 2, L.sm));
  const trimBand = markNamedPart(makeMesh('register_base_trim', trimBandGeo, matTrim));
  trimBand.position.set(0, L.deckY - 0.003 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const ventGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.14 * S, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 3; vi++) {
      const vent = makeMesh(`register_side_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, ventGeo, matDark);
      vent.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * (0.34 + vi * 0.16), -0.04 * S);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.baseW * 0.54, L.baseH * 0.56, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('register_rear_io_bay', rearBayGeo, matDark));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let pi = 0; pi < 3; pi++) {
    const port = makeMesh(`register_rear_port_${pi + 1}`, portGeo, matTrim);
    port.position.set((-0.055 + pi * 0.045) * S, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const pwrSwitch = makeMesh('register_power_switch', makeRoundedBox(0.020 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.5), matKeyClr);
  pwrSwitch.position.set(0.088 * S, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(pwrSwitch);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.footH + L.baseH * 0.48, L.baseD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.015 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('register_drawer_tray', trayGeo, matDark));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerTray);
  trayGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, L.sm));
  const drawerFace = markNamedPart(makeMesh('register_drawer_face', faceGeo, matBody));
  drawerFace.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFace);
  faceGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.34, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const drawerHandle = markNamedPart(makeMesh('register_drawer_handle', handleGeo, matTrim));
  drawerHandle.position.set(0, -0.014 * S, 0.024 * S);
  drawerOff.add(drawerHandle);
  handleGeo.dispose();

  const rLock = 0.013 * S;
  const lockGeo = makeLatheProfile([
    [0, 0], [rLock, 0], [rLock, 0.012 * S], [rLock * 0.78, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const drawerLock = makeMesh('register_drawer_keylock', lockGeo, matTrim);
  drawerLock.rotation.x = Math.PI * 0.5;
  drawerLock.position.set(L.drawerW * 0.34, 0.006 * S, 0.016 * S);
  drawerOff.add(drawerLock);
  lockGeo.dispose();

  const tillInnerW = L.drawerW - 0.034 * S;
  const tillInnerD = L.drawerD - 0.034 * S;
  const divLongGeo = makeRoundedBox(0.008 * S, L.drawerH * 0.68, tillInnerD * 0.62, 0.002 * S, 1, 2.4);
  for (let di = 0; di < 3; di++) {
    const dx = (-0.25 + di * 0.25) * tillInnerW;
    const divMesh = makeMesh(`drawer_bill_divider_${di + 1}`, divLongGeo, matRubber);
    divMesh.position.set(dx, -0.002 * S, -L.drawerD * 0.5 - tillInnerD * 0.16);
    drawerOff.add(divMesh);
  }
  divLongGeo.dispose();

  const coinCrossDiv = makeMesh('drawer_coin_divider', makeRoundedBox(tillInnerW, L.drawerH * 0.64, 0.008 * S, 0.002 * S, 1, 2.4), matRubber);
  coinCrossDiv.position.set(0, -0.004 * S, -L.drawerD * 0.5 + tillInnerD * 0.15);
  drawerOff.add(coinCrossDiv);

  const billW = tillInnerW * 0.20;
  const billD = tillInnerD * 0.48;
  const billGeo = makeRoundedBox(billW, 0.016 * S, billD, 0.003 * S, 1, 2.5);
  const clipGeo = makeRoundedBox(billW * 0.42, 0.007 * S, billD * 0.55, 0.002 * S, 1, 2.5);
  for (let bi = 0; bi < 4; bi++) {
    const bx = (-0.375 + bi * 0.25) * tillInnerW;
    const billMat = bi % 2 === 0 ? matBillGreen : matBillBlue;
    const bill = makeMesh(`drawer_bill_stack_${bi + 1}`, billGeo, billMat);
    bill.position.set(bx, -L.drawerH * 0.20, -L.drawerD * 0.5 - tillInnerD * 0.17);
    drawerOff.add(bill);

    const clip = makeMesh(`drawer_bill_clip_${bi + 1}`, clipGeo, matTrim);
    clip.position.set(bx, -L.drawerH * 0.08, -L.drawerD * 0.5 - tillInnerD * 0.22);
    drawerOff.add(clip);
  }
  billGeo.dispose();
  clipGeo.dispose();

  const rCoin = 0.014 * S;
  const coinGeo = makeLatheProfile([
    [0, 0], [rCoin, 0], [rCoin, 0.022 * S], [rCoin * 0.92, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (let ci = 0; ci < 3; ci++) {
    const cx = (-0.28 + ci * 0.28) * tillInnerW;
    const coin = makeMesh(`drawer_coin_stack_${ci + 1}`, coinGeo, ci === 1 ? matTrim : matCoinGold);
    coin.position.set(cx, -L.drawerH * 0.30, -L.drawerD * 0.5 + tillInnerD * 0.32);
    drawerOff.add(coin);
  }
  coinGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.deckH, L.baseD * 0.90, 0.012 * S, 2, L.sm, 0.96));
  const upperDeck = markNamedPart(makeMesh('register_upper_deck', deckGeo, matBody));
  upperDeck.position.set(0, L.deckY + L.deckH * 0.5 - 0.006 * S, -0.012 * S);
  animGroup.add(upperDeck);
  deckGeo.dispose();

  const deckTopY = L.deckY + L.deckH - 0.006 * S;
  const statusLed = makeMesh('register_status_led', makeRoundedBox(L.baseW * 0.28, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.5), matGlow, false);
  statusLed.position.set(0, L.deckY + L.deckH * 0.45, L.baseD * 0.445 - 0.010 * S);
  animGroup.add(statusLed);

  const printerX = -L.baseW * 0.29;
  const printerZ = -0.045 * S;
  const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.printerW, L.printerH, L.printerD, 0.014 * S, 2, L.sm, 0.93));
  const printerBody = markNamedPart(makeMesh('register_printer_body', printerGeo, matBody));
  printerBody.position.set(printerX, deckTopY + L.printerH * 0.5 - 0.008 * S, printerZ);
  animGroup.add(printerBody);
  printerGeo.dispose();

  const printerSlot = makeMesh('register_printer_slot', makeRoundedBox(L.printerW * 0.72, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.5), matDark);
  printerSlot.position.set(printerX, deckTopY + L.printerH - 0.009 * S, printerZ + 0.018 * S);
  animGroup.add(printerSlot);

  const tearBar = makeMesh('register_printer_tearbar', makeRoundedBox(L.printerW * 0.68, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matTrim);
  tearBar.position.set(printerX, deckTopY + L.printerH - 0.001 * S, printerZ + 0.026 * S);
  animGroup.add(tearBar);

  const feedBtn = makeMesh('register_printer_feed_btn', makeRoundedBox(0.020 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matKeyPay);
  feedBtn.position.set(printerX - L.printerW * 0.30, deckTopY + L.printerH - 0.006 * S, printerZ + L.printerD * 0.32);
  animGroup.add(feedBtn);

  const receiptW = L.printerW * 0.58;
  const receiptH = 0.092 * S;
  const receiptGeo = makeRoundedBox(receiptW, receiptH, 0.004 * S, 0.001 * S, 1, 2.4);
  const receiptPaper = markNamedPart(makeMesh('register_receipt_paper', receiptGeo, matPaper));
  receiptPaper.position.set(printerX, deckTopY + L.printerH + receiptH * 0.42, printerZ + 0.028 * S);
  receiptPaper.rotation.x = 0.24;
  animGroup.add(receiptPaper);
  receiptGeo.dispose();

  mountSurfaceDecal('register_receipt_print', receiptPaper, matReceiptDecal, [receiptW * 0.88, receiptH * 0.86], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const keypadW = L.baseW * 0.42;
  const keypadD = 0.115 * S;
  const keypadX = L.baseW * 0.20;
  const keypadZ = L.baseD * 0.24;
  const keypadDeck = markNamedPart(makeMesh('register_keypad_deck', makeRoundedBox(keypadW, 0.022 * S, keypadD, 0.008 * S, 2, L.sm), matDark));
  keypadDeck.position.set(keypadX, deckTopY + 0.008 * S, keypadZ);
  keypadDeck.rotation.x = 0.18;
  animGroup.add(keypadDeck);

  const keyGeo = makeRoundedBox(0.024 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.5);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const kx = keypadX + (-1.5 + col) * (keypadW * 0.215);
      const kz = keypadZ + (-1 + row) * (keypadD * 0.27);
      const ky = deckTopY + 0.020 * S - (-1 + row) * 0.0055 * S;
      let kMat = matKeyCream;
      if (col === 3 && row === 2) kMat = matKeyPay;
      else if (col === 3 && row === 0) kMat = matKeyClr;
      const keyMesh = makeMesh(`register_key_${row + 1}_${col + 1}`, keyGeo, kMat);
      keyMesh.position.set(kx, ky, kz);
      keyMesh.rotation.x = 0.18;
      animGroup.add(keyMesh);
    }
  }
  keyGeo.dispose();

  const standX = L.baseW * 0.10;
  const standBase = makeMesh('register_screen_stand_base', makeRoundedBox(0.095 * S, 0.018 * S, 0.095 * S, 0.007 * S, 2, L.sm), matTrim);
  standBase.position.set(standX, deckTopY + 0.005 * S, L.screenPivotZ - 0.025 * S);
  animGroup.add(standBase);

  const neckPts = [
    [-0.036 * S, 0], [0.024 * S, 0], [0.036 * S, 0.145 * S], [-0.014 * S, 0.145 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, 0.056 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const screenNeck = markNamedPart(makeMesh('register_screen_neck', neckGeo, matTrim));
  screenNeck.position.set(standX, deckTopY + 0.006 * S, L.screenPivotZ - 0.028 * S);
  animGroup.add(screenNeck);
  neckGeo.dispose();

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [standX, L.screenPivotY, L.screenPivotZ], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] }
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.24, 0, 0] });

  const bezelGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.018 * S, 0.010 * S, 0.008 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('register_screen_bezel', bezelGeo, matDark));
  screenBezel.position.set(0, 0.032 * S, 0.016 * S);
  screenOff.add(screenBezel);
  bezelGeo.dispose();

  const screenRearCap = makeMesh('register_screen_rear_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.86, L.screenH * 0.78, 0.014 * S, 0.006 * S, 2, L.sm)), matBody);
  screenRearCap.position.set(0, 0.032 * S, 0.001 * S);
  screenOff.add(screenRearCap);

  const screenRearBadge = makeMesh('register_screen_rear_badge', makeRoundedBox(0.055 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
  screenRearBadge.position.set(0, 0.050 * S, -0.005 * S);
  screenOff.add(screenRearBadge);

  const screenGlass = makeMesh('register_screen_glass', makeRoundedBox(L.screenW - 0.038 * S, L.screenH - 0.038 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, 0.032 * S, 0.016 * S + L.screenD * 0.5 - 0.001 * S);
  screenOff.add(screenGlass);

  mountSurfaceDecal('register_pos_ui_decal', screenBezel, matPosScreen, [L.screenW - 0.042 * S, L.screenH - 0.042 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.002 * S, parent: screenOff
  });

  const msrRail = markNamedPart(makeMesh('register_msr_card_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.screenH * 0.62, 0.028 * S, 0.006 * S, 2, 2.5)), matTrim));
  msrRail.position.set(-L.screenW * 0.5 - 0.008 * S, 0.032 * S, 0.016 * S);
  screenOff.add(msrRail);

  const poleX = L.baseW * 0.36;
  const poleZ = -L.baseD * 0.34;
  const rPole = 0.013 * S;
  const poleGeo = makeLatheProfile([
    [0, 0], [rPole * 1.9, 0], [rPole * 1.9, 0.016 * S],
    [rPole, 0.024 * S], [rPole * 0.88, L.poleH], [0, L.poleH]
  ], 12);
  const custPole = markNamedPart(makeMesh('register_customer_pole', poleGeo, matTrim));
  custPole.position.set(poleX, deckTopY - 0.006 * S, poleZ);
  animGroup.add(custPole);
  poleGeo.dispose();

  const custW = 0.185 * S;
  const custH = 0.078 * S;
  const custD = 0.032 * S;
  const custHeadGeo = makeRecessedPanel(custW, custH, custD, 0.012 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const custHead = markNamedPart(makeMesh('register_customer_display', custHeadGeo, matDark));
  custHead.position.set(poleX, deckTopY + L.poleH + custH * 0.25, poleZ);
  custHead.rotation.set(0.14, Math.PI, 0);
  animGroup.add(custHead);
  custHeadGeo.dispose();

  mountSurfaceDecal('register_cust_display_decal', custHead, matCustScreen, [custW - 0.028 * S, custH - 0.026 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  if (L.hasScannerAndCardReader) {
    const scanX = L.baseW * 0.5 + 0.088 * S;
    const scanZ = 0.04 * S;
    const cradleBase = markNamedPart(makeMesh('register_scanner_cradle', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.024 * S, 0.135 * S, 0.008 * S, 2, L.sm)), matDark));
    cradleBase.position.set(scanX, 0.012 * S, scanZ);
    animGroup.add(cradleBase);

    makeStrutBetween('register_scanner_mast', [scanX, 0.018 * S, scanZ - 0.035 * S], [scanX, 0.125 * S, scanZ - 0.012 * S], 0.012 * S, matTrim, { parent: animGroup });

    const scanGrip = makeMesh('register_scanner_handle', makeRoundedBox(0.034 * S, 0.105 * S, 0.038 * S, 0.010 * S, 2, 2.4), matRubber);
    scanGrip.position.set(scanX, 0.105 * S, scanZ - 0.008 * S);
    scanGrip.rotation.x = 0.24;
    animGroup.add(scanGrip);

    const scanHead = markNamedPart(makeMesh('register_scanner_head', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.092 * S, 0.012 * S, 2, L.sm)), matBody));
    scanHead.position.set(scanX, 0.162 * S, scanZ + 0.018 * S);
    scanHead.rotation.x = 0.22;
    animGroup.add(scanHead);

    const scanWindow = makeMesh('register_scanner_window', makeRoundedBox(0.040 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matLaser, false);
    scanWindow.position.set(scanX, 0.156 * S, scanZ + 0.062 * S);
    scanWindow.rotation.x = 0.22;
    animGroup.add(scanWindow);

    const cordGeo = makeTaperedTube([
      [scanX, 0.048 * S, scanZ - 0.024 * S],
      [scanX - 0.020 * S, 0.024 * S, scanZ - 0.075 * S],
      [L.baseW * 0.5 - 0.010 * S, 0.035 * S, -0.05 * S]
    ], 0.006 * S, 14, 6);
    const scanCord = makeMesh('register_scanner_cord', cordGeo, matRubber);
    animGroup.add(scanCord);
    cordGeo.dispose();

    const cardX = -L.baseW * 0.5 - 0.088 * S;
    const cardZ = 0.055 * S;
    const cardFoot = makeMesh('register_card_reader_stand', bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.026 * S, 0.112 * S, 0.008 * S, 2, L.sm)), matDark);
    cardFoot.position.set(cardX, 0.013 * S, cardZ);
    animGroup.add(cardFoot);

    const cardW = 0.092 * S;
    const cardH = 0.132 * S;
    const cardD = 0.034 * S;
    const cardBody = markNamedPart(makeMesh('register_card_reader_body', bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, cardD, 0.010 * S, 2, L.sm)), matBody));
    cardBody.position.set(cardX, 0.072 * S, cardZ + 0.004 * S);
    cardBody.rotation.x = -0.58;
    animGroup.add(cardBody);

    mountSurfaceDecal('register_card_nfc_decal', cardBody, matNfcDecal, [cardW * 0.78, cardH * 0.42], {
      face: '+z', offsetUV: [0, 0.026 * S], surfaceOffset: 0.004 * S, parent: animGroup
    });

    const chipSlot = makeMesh('register_card_chip_slot', makeRoundedBox(cardW * 0.64, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.4), matDark);
    chipSlot.position.set(cardX, 0.034 * S, cardZ + 0.044 * S);
    chipSlot.rotation.x = -0.58;
    animGroup.add(chipSlot);
  }

  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [0, deckTopY, L.baseD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [printerX, deckTopY + L.printerH, printerZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_register_drawer',
    type: 'box',
    parentNode: drawerOff,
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