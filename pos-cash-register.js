// Asset: pos_cash_register | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pos_cash_register',
  name: 'POS Cash Register',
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
  affordances: ['openable_drawer', 'touchscreen_terminal', 'receipt_printer', 'customizable_colorway'],
  sceneTags: ['retail', 'pos', 'cash_register', 'checkout', 'shop', 'terminal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front register deck for small pens, coin tray, or loyalty cards',
    interior_socket: 'Inside sliding cash drawer till for extra banknotes or keys',
    slot_1: 'Top of thermal receipt printer for receipt spindle or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_ivory',
      options: ['studio_ivory', 'matte_obsidian', 'cafe_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    hasCustomerDisplay: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Boutique Ivory POS',
      values: { colorway: 'studio_ivory', accentColor: '', registerWidth: 0.46, hasCustomerDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Till',
      values: { colorway: 'matte_obsidian', accentColor: '', registerWidth: 0.38, hasCustomerDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Supermarket POS',
      values: { colorway: 'cafe_mint', accentColor: '', registerWidth: 0.58, hasCustomerDisplay: true, openAmount: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Shift Glowing POS',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', registerWidth: 0.48, hasCustomerDisplay: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Cafe Register',
      values: { colorway: 'cafe_mint', accentColor: '#FF9E2C', registerWidth: 0.50, hasCustomerDisplay: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'barcode_scanner_dock',
    'card_payment_terminal',
    'cafe_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_ivory', 'matte_obsidian', 'cafe_mint'], 'studio_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.38, 0.58, 0.46);
  const hasCustomerDisplay = options.hasCustomerDisplay !== undefined ? Boolean(options.hasCustomerDisplay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasCustomerDisplay, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_ivory:   { shell: '#EFECE6', trim: '#383F4B', metal: '#C2CCD6', brass: '#D4A24C', key: '#2F6FD6', glow: '#00E5FF' },
    matte_obsidian: { shell: '#343A45', trim: '#22262E', metal: '#A8B3BE', brass: '#D9A74A', key: '#3B8C5A', glow: '#00E5FF' },
    cafe_mint:      { shell: '#A8D8C8', trim: '#3E4852', metal: '#CFD7DF', brass: '#E0AE52', key: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = registerWidth * S;
  const baseD = 0.42 * S;
  const footH = 0.014 * S;
  const housingH = 0.108 * S;
  const deckH = 0.036 * S;
  const deckY = footH + housingH;
  const deckTopY = deckY + deckH - 0.006 * S;
  const drawerW = baseW - 0.056 * S;
  const drawerH = housingH - 0.050 * S;
  const drawerD = baseD - 0.044 * S;
  const drawerStroke = 0.24 * S;
  const drawerCenterY = footH + housingH * 0.5;
  const standX = -0.05 * S;
  const screenW = 0.275 * S;
  const screenH = 0.192 * S;
  const screenD = 0.028 * S;
  const screenPivotY = deckTopY + 0.148 * S;
  const screenPivotZ = -0.015 * S;
  const printerW = 0.135 * S;
  const printerH = 0.110 * S;
  const printerD = 0.158 * S;
  const printerX = baseW * 0.5 - printerW * 0.5 - 0.026 * S;
  const printerZ = -0.020 * S;
  const printerTopY = deckTopY + printerH - 0.006 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, baseW, baseD, footH, housingH, deckH, deckY, deckTopY,
    drawerW, drawerH, drawerD, drawerStroke, drawerCenterY,
    standX, screenW, screenH, screenD, screenPivotY, screenPivotZ,
    printerW, printerH, printerD, printerX, printerZ, printerTopY,
    smooth, hasCustomerDisplay
  });

  const matShell = makeMat('mat_pos_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pos_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.06, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_pos_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pos_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pos_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKeyAccent = makeMat('mat_pos_key_accent', 'cloth_accent', {
    color: pal.key, roughness: 0.46, metalness: 0.04
  });
  const matKeyGreen = makeMat('mat_pos_key_green', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.46, metalness: 0.04
  });
  const matKeyRed = makeMat('mat_pos_key_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.46, metalness: 0.04
  });
  const matPaper = makeMat('mat_pos_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.84, metalness: 0.0
  });
  const matBillGreen = makeMat('mat_pos_bill_green', 'cloth_accent', {
    color: '#56A846', roughness: 0.82, metalness: 0.0
  });
  const matBillBlue = makeMat('mat_pos_bill_blue', 'cloth_accent', {
    color: '#4B82C8', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_pos_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false
  });
  const matGlow = makeMat('mat_pos_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenUi = makeCanvasDecal('mat_pos_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPENPOLY POS #04', 18, 29, w * 0.55);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('14:28', w - 72, 28, 60);

    const tileColors = ['#2F6FD6', '#3B8C5A', '#D4A24C', '#C93B4B', '#6B5CE7', '#00A3B5'];
    const labels = ['LATTE', 'MOCHA', 'PASTRY', 'TEA', 'COMBO', 'CAKE'];
    for (let i = 0; i < 6; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const tx = 18 + col * 102;
      const ty = 62 + row * 92;
      ctx2d.fillStyle = tileColors[i];
      ctx2d.fillRect(tx, ty, 92, 78);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText(labels[i], tx + 10, ty + 46, 72);
    }

    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(334, 62, 160, 296);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(334, 62, 160, 296);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('1x LATTE   5.50', 344, 96, 140);
    ctx2d.fillText('2x PASTRY  9.00', 344, 126, 140);
    ctx2d.fillText('1x COMBO  10.00', 344, 156, 140);
    ctx2d.fillStyle = '#334155';
    ctx2d.fillRect(344, 178, 140, 2);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TOT $24.50', 344, 214, 140);

    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(344, 286, 140, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('CHARGE', 368, 322, 100);

    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(18, 256, 300, 102);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CARD / NFC / CASH READY', 36, 314, 264);
  }, {
    width: 512, height: 384, roughness: 0.16, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matReceiptDecal = makeCanvasDecal('mat_pos_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CORNER CAFE', 46, 36, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillText('----------------', 26, 58, w - 32);
    ctx2d.fillText('LATTE      $5.50', 26, 86, w - 32);
    ctx2d.fillText('PASTRY x2  $9.00', 26, 112, w - 32);
    ctx2d.fillText('COMBO     $10.00', 26, 138, w - 32);
    ctx2d.fillText('----------------', 26, 160, w - 32);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TOTAL     $24.50', 26, 188, w - 32);
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(36 + i * 8, 206, bw, 32);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  const matVfdDecal = makeCanvasDecal('mat_pos_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('THANK YOU!', 18, 46, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TOTAL $24.50', 18, 96, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.30,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matNfcDecal = makeCanvasDecal('mat_pos_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    for (const rArc of [22, 40, 58]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, rArc, -Math.PI * 0.35, Math.PI * 0.35);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP TO PAY', 44, h - 26, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.06, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.90 : 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pos_shell) matByName.mat_pos_shell.color.set(p.shell);
    if (matByName.mat_pos_trim) matByName.mat_pos_trim.color.set(p.trim);
    if (matByName.mat_pos_metal) matByName.mat_pos_metal.color.set(p.metal);
    if (matByName.mat_pos_brass) matByName.mat_pos_brass.color.set(p.brass);
    if (matByName.mat_pos_key_accent) matByName.mat_pos_key_accent.color.set(p.key);
    if (matByName.mat_pos_glow) {
      matByName.mat_pos_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pos_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pos_glow, gHex, 1.45);
    }
    if (matByName.mat_pos_screen_ui) {
      setDayEmissive(matByName.mat_pos_screen_ui, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_pos_screen_ui, '#FFFFFF', 0.95);
    }
    if (matByName.mat_pos_vfd_decal) {
      setDayEmissive(matByName.mat_pos_vfd_decal, '#FFFFFF', 0.30);
      setNightEmissive(matByName.mat_pos_vfd_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_pos_nfc_decal) {
      setDayEmissive(matByName.mat_pos_nfc_decal, '#FFFFFF', 0.18);
      setNightEmissive(matByName.mat_pos_nfc_decal, '#FFFFFF', 0.90);
    }
  });

  const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.026 * S, L.footH * 0.65], [0.020 * S, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pos_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), 0, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const housingGeo = makeRecessedPanel(L.baseW, L.housingH, L.baseD, 0.022 * S, L.baseD - 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('pos_drawer_housing', housingGeo, matShell));
  housingMesh.position.set(0, L.drawerCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.housingH * 0.64, L.baseD * 0.78, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`pos_housing_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    strip.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.drawerCenterY, -0.008 * S);
    animGroup.add(strip);
  }
  sideTrimGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.baseW * 0.44, L.housingH * 0.56, 0.024 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('pos_rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(-L.baseW * 0.14, L.drawerCenterY, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const portGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  for (const [pIdx, px] of [[-0.045, matMetal], [-0.015, matKeyAccent], [0.015, matBrass], [0.045, matMetal]].entries()) {
    const port = makeMesh(`pos_rear_port_${pIdx + 1}`, portGeo, px[1]);
    port.position.set(-L.baseW * 0.14 + px[0] * S, L.drawerCenterY, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(port);
  }
  portGeo.dispose();

  const cableGeo = makeTaperedTube(
    [
      [L.baseW * 0.22, L.drawerCenterY, -L.baseD * 0.5 + 0.010 * S],
      [L.baseW * 0.22, L.drawerCenterY - 0.010 * S, -L.baseD * 0.5 - 0.036 * S],
      [L.baseW * 0.28, L.footH + 0.012 * S, -L.baseD * 0.5 - 0.048 * S],
      [L.baseW * 0.36, L.footH + 0.008 * S, -L.baseD * 0.5 - 0.016 * S]
    ],
    0.008 * S, 10, 8
  );
  const rearCable = makeMesh('pos_power_cable_stub', cableGeo, matRubber);
  animGroup.add(rearCable);
  cableGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.drawerCenterY, L.baseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const tillBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const tillBox = markNamedPart(makeMesh('pos_cash_till_box', tillBoxGeo, matTrim));
  tillBox.position.set(0, -0.002 * S, -L.drawerD * 0.5 - 0.006 * S);
  drawerOff.add(tillBox);
  tillBoxGeo.dispose();

  const dividerZ = makeMesh('pos_till_mid_divider', makeRoundedBox(L.drawerW - 0.028 * S, L.drawerH * 0.65, 0.008 * S, 0.002 * S, 1, 2.8), matTrim);
  dividerZ.position.set(0, -0.004 * S, -L.drawerD * 0.44);
  drawerOff.add(dividerZ);

  const billMats = [matBillGreen, matBillBlue, matKeyAccent];
  const billGeo = makeRoundedBox((L.drawerW - 0.068 * S) / 3, 0.016 * S, L.drawerD * 0.38, 0.003 * S, 1, 2.8);
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.008 * S, L.drawerD * 0.24, 0.002 * S, 1, 2.8));
  for (let b = 0; b < 3; b++) {
    const bx = (b - 1) * ((L.drawerW - 0.044 * S) / 3);
    const bills = makeMesh(`pos_cash_bills_${b + 1}`, billGeo, billMats[b]);
    bills.position.set(bx, -L.drawerH * 0.16, -L.drawerD * 0.68);
    bills.rotation.y = (rand() - 0.5) * 0.05;
    const clip = makeMesh(`pos_bill_clip_${b + 1}`, clipGeo, matMetal);
    clip.position.set(bx, -L.drawerH * 0.04, -L.drawerD * 0.72);
    drawerOff.add(bills, clip);
  }
  billGeo.dispose(); clipGeo.dispose();

  const coinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 10);
  for (let c = 0; c < 4; c++) {
    const cx = (c - 1.5) * ((L.drawerW - 0.056 * S) / 4);
    const coinStack = makeMesh(`pos_coin_stack_${c + 1}`, coinGeo, c % 2 === 0 ? matBrass : matMetal);
    coinStack.position.set(cx, -L.drawerH * 0.18, -L.drawerD * 0.22);
    drawerOff.add(coinStack);
  }
  coinGeo.dispose();

  const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.014 * S, L.housingH - 0.012 * S, 0.022 * S, 0.008 * S, 2, L.smooth));
  const drawerFront = markNamedPart(makeMesh('pos_drawer_front', frontGeo, matShell));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFront);
  frontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const drawerPull = makeMesh('pos_drawer_pull', pullGeo, matMetal);
  drawerPull.position.set(0, -0.010 * S, 0.026 * S);
  drawerOff.add(drawerPull);
  pullGeo.dispose();

  const lockGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const lockCyl = makeMesh('pos_drawer_lock', lockGeo, matBrass);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(-L.baseW * 0.34, 0.006 * S, 0.014 * S);
  const keyHead = makeMesh('pos_drawer_key', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.6)), matBrass);
  keyHead.position.set(-L.baseW * 0.34, 0.006 * S, 0.036 * S);
  keyHead.rotation.z = 0.25;
  drawerOff.add(lockCyl, keyHead);
  lockGeo.dispose();

  const slotGeo = makeRoundedBox(0.085 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const slot = makeMesh(`pos_media_slot_${sx > 0 ? 'l' : 'r'}`, slotGeo, matTrim);
    slot.position.set(sx * L.baseW * 0.22, 0.024 * S, 0.018 * S);
    drawerOff.add(slot);
  }
  slotGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.94, L.deckH, L.baseD * 0.90, 0.012 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('pos_upper_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckY + L.deckH * 0.5 - 0.006 * S, -0.008 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ledStrip = makeMesh('pos_status_led_strip', makeRoundedBox(L.baseW * 0.36, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
  ledStrip.position.set(L.standX, L.deckY + L.deckH * 0.52 - 0.006 * S, L.baseD * 0.45 - 0.006 * S);
  animGroup.add(ledStrip);

  const louverGeo = makeRoundedBox(L.baseW * 0.42, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  for (let v = 0; v < 3; v++) {
    const louver = makeMesh(`pos_rear_vent_${v + 1}`, louverGeo, matShell);
    louver.position.set(-0.04 * S, L.deckY + 0.006 * S + v * 0.009 * S, -L.baseD * 0.45 - 0.008 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.printerW, L.printerH, L.printerD, 0.016 * S, 2, L.smooth));
  const printerBody = markNamedPart(makeMesh('pos_receipt_printer', printerGeo, matShell));
  printerBody.position.set(L.printerX, L.deckTopY + L.printerH * 0.5 - 0.006 * S, L.printerZ);
  animGroup.add(printerBody);
  printerGeo.dispose();

  const chuteGeo = makeRoundedBox(L.printerW * 0.68, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.8);
  const printerChute = makeMesh('pos_printer_chute', chuteGeo, matTrim);
  printerChute.position.set(L.printerX, L.printerTopY - 0.002 * S, L.printerZ + 0.022 * S);
  const feedBtn = makeMesh('pos_printer_feed_btn', makeRoundedBox(0.020 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.6), matBrass);
  feedBtn.position.set(L.printerX + L.printerW * 0.30, L.printerTopY + 0.002 * S, L.printerZ + L.printerD * 0.28);
  const printerLed = makeMesh('pos_printer_led', new THREE.SphereGeometry(0.006 * S, 8, 6), matGlow, false);
  printerLed.position.set(L.printerX - L.printerW * 0.30, L.printerTopY + 0.002 * S, L.printerZ + L.printerD * 0.32);
  animGroup.add(printerChute, feedBtn, printerLed);
  chuteGeo.dispose();

  const receiptGeo = makeSubdividedSheet(0.068 * S, 0.095 * S, 0.003 * S, {
    segX: 4, segY: 8, curveZ: 0.028 * S, slopeZ: 0.018 * S, centered: false
  });
  const receiptMesh = markNamedPart(makeMesh('pos_printed_receipt', receiptGeo, matPaper));
  receiptMesh.position.set(L.printerX, L.printerTopY - 0.008 * S, L.printerZ + 0.022 * S);
  animGroup.add(receiptMesh);
  receiptGeo.dispose();

  mountSurfaceDecal('pos_receipt_text', receiptMesh, matReceiptDecal, [0.060 * S, 0.080 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0035 * S, conformToSurface: 'auto', parent: animGroup
  });

  const padBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.026 * S, 0.110 * S, 0.008 * S, 2, 2.5));
  const padBase = markNamedPart(makeMesh('pos_quick_keypad_base', padBaseGeo, matRubber));
  padBase.position.set(L.standX, L.deckTopY + 0.010 * S, 0.105 * S);
  padBase.rotation.x = 0.18;
  animGroup.add(padBase);
  padBaseGeo.dispose();

  const keyGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  for (let kr = 0; kr < 3; kr++) {
    for (let kc = 0; kc < 4; kc++) {
      let kMat = matShell;
      if (kc === 3 && kr === 2) kMat = matKeyGreen;
      else if (kc === 3 && kr === 0) kMat = matKeyRed;
      else if (kc === 3 && kr === 1) kMat = matKeyAccent;
      const key = makeMesh(`pos_keypad_key_${kr}_${kc}`, keyGeo, kMat);
      const kx = L.standX + (kc - 1.5) * 0.033 * S;
      const kzLocal = (kr - 1) * 0.028 * S;
      key.position.set(kx, L.deckTopY + 0.025 * S - kzLocal * 0.18, 0.105 * S + kzLocal);
      key.rotation.x = 0.18;
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  const standPts = [
    [-0.048 * S, 0], [0.048 * S, 0], [0.036 * S, 0.155 * S], [-0.024 * S, 0.155 * S]
  ];
  const standGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(standPts, 0.068 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const standArm = markNamedPart(makeMesh('pos_monitor_stand', standGeo, matMetal));
  standArm.position.set(L.standX, L.deckTopY - 0.008 * S, -0.022 * S);
  animGroup.add(standArm);
  standGeo.dispose();

  const standCollar = makeMesh('pos_stand_base_collar', makeRoundedBox(0.110 * S, 0.018 * S, 0.118 * S, 0.006 * S, 2, 2.5), matTrim);
  standCollar.position.set(L.standX, L.deckTopY + 0.004 * S, -0.022 * S);
  animGroup.add(standCollar);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [L.standX, L.screenPivotY, L.screenPivotZ], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 25] }
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.38, 0, 0] });

  const hingeCap = makeMesh('pos_screen_hinge_drum', new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.088 * S, 12), matTrim);
  hingeCap.rotation.z = Math.PI * 0.5;
  hingeCap.position.set(0, 0, 0);
  screenOff.add(hingeCap);

  const screenHousingGeo = makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.016 * S, 0.008 * S, 0.008 * S, { upAxis: '+z' });
  const screenHousing = markNamedPart(makeMesh('pos_touchscreen_housing', screenHousingGeo, matShell));
  screenHousing.position.set(0, 0.042 * S, 0.022 * S);
  screenOff.add(screenHousing);
  screenHousingGeo.dispose();

  mountSurfaceDecal('pos_screen_ui_decal', screenHousing, matScreenUi, [L.screenW - 0.036 * S, L.screenH - 0.036 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.002 * S, parent: screenOff
  });

  const screenGlass = makeMesh('pos_screen_glass', makeRoundedBox(L.screenW - 0.034 * S, L.screenH - 0.034 * S, 0.003 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(0, 0.042 * S, 0.022 * S + L.screenD * 0.5 - 0.003 * S);
  screenOff.add(screenGlass);

  const vesaHub = makeMesh('pos_screen_vesa_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.085 * S, 0.018 * S, 0.006 * S, 2, 2.6)), matTrim);
  vesaHub.position.set(0, 0.036 * S, 0.004 * S);
  screenOff.add(vesaHub);

  const msrReader = markNamedPart(makeMesh('pos_card_swipe_msr', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.125 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matTrim));
  msrReader.position.set(-L.screenW * 0.5 - 0.010 * S, 0.042 * S, 0.024 * S);
  const msrSlot = makeMesh('pos_card_swipe_slot', makeRoundedBox(0.006 * S, 0.118 * S, 0.014 * S, 0.002 * S, 1, 2.8), matRubber);
  msrSlot.position.set(-L.screenW * 0.5 - 0.018 * S, 0.042 * S, 0.032 * S);
  screenOff.add(msrReader, msrSlot);

  if (L.hasCustomerDisplay) {
    const poleX = L.baseW * 0.34;
    const poleZ = -L.baseD * 0.32;
    const poleH = 0.255 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S],
      [0.012 * S, 0.022 * S], [0.011 * S, poleH], [0, poleH]
    ], 12);
    const poleMesh = markNamedPart(makeMesh('pos_customer_pole', poleGeo, matMetal));
    poleMesh.position.set(poleX, L.deckTopY - 0.006 * S, poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const custPivot = markNamedPart(mountPivotAtLocal('customer_display_pivot', animGroup, [poleX, L.deckTopY + poleH - 0.006 * S, poleZ], {
      role: 'display_swivel',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-60, 60] }
    }));
    const custOff = makeOffsetGroup(custPivot, 'customer_display_offset', { rot: [0, 0.16, 0] });

    const vfdW = 0.155 * S;
    const vfdH = 0.078 * S;
    const vfdD = 0.028 * S;
    const vfdGeo = makeRecessedPanel(vfdW, vfdH, vfdD, 0.010 * S, 0.006 * S, 0.006 * S, { upAxis: '-z' });
    const vfdHead = markNamedPart(makeMesh('pos_customer_vfd_head', vfdGeo, matTrim));
    vfdHead.position.set(0, vfdH * 0.45, 0);
    custOff.add(vfdHead);
    vfdGeo.dispose();

    mountSurfaceDecal('pos_customer_vfd_ui', vfdHead, matVfdDecal, [vfdW - 0.024 * S, vfdH - 0.024 * S], {
      face: '-z', insideRecess: true, recessDepth: 0.006 * S, surfaceOffset: 0.002 * S, parent: custOff
    });

    const nfcX = -L.baseW * 0.5 - 0.044 * S;
    const nfcY = L.deckTopY + 0.056 * S;
    const nfcZ = 0.018 * S;
    makeStrutBetween('pos_nfc_mount_arm', [-L.baseW * 0.44, L.deckTopY + 0.006 * S, nfcZ], [nfcX + 0.018 * S, nfcY - 0.016 * S, nfcZ], 0.010 * S, matMetal, {
      parent: animGroup, embed: 0.012 * S
    });
    const nfcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.105 * S, 0.026 * S, 0.009 * S, 2, L.smooth));
    const nfcBody = markNamedPart(makeMesh('pos_nfc_terminal', nfcGeo, matShell));
    nfcBody.position.set(nfcX, nfcY, nfcZ);
    nfcBody.rotation.set(-0.42, -0.35, 0);
    animGroup.add(nfcBody);
    nfcGeo.dispose();

    mountSurfaceDecal('pos_nfc_tap_ui', nfcBody, matNfcDecal, [0.056 * S, 0.078 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.004 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.printerX, L.printerTopY + 0.002 * S, L.printerZ - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([housingMesh, deckMesh, printerBody, padBase], {
    name: 'col_pos_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(screenHousing, {
    name: 'col_pos_screen',
    type: 'box',
    parentNode: screenOff,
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