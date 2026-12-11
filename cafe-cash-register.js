// Asset: cafe_cash_register | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop cafe POS cash register with prismatic cash drawer, tilting touchscreen,
// thermal receipt printer, customer rear display, and toggleable NFC card terminal.

export const meta = {
  id: 'cafe_cash_register',
  name: 'Cafe Cash Register',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_drawer', 'point_of_sale', 'countertop_fixture', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee_shop', 'cash_register', 'pos', 'retail', 'counter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash drawer till for coins, bills, or key pickups',
    top_stack: 'Flat counter deck beside printer for mugs, pens, or small cafe props',
    slot_1: 'Front checkout tap zone for cards, receipts, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_brass',
      options: ['espresso_brass', 'mint_patisserie', 'matte_barista']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    registerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.38,
      max: 0.52,
      step: 0.02
    },
    hasCardTerminal: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Brass POS',
      values: { colorway: 'espresso_brass', accentColor: '', registerWidth: 0.44, hasCardTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Till',
      values: { colorway: 'mint_patisserie', accentColor: '', registerWidth: 0.38, hasCardTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Barista Checkout',
      values: { colorway: 'matte_barista', accentColor: '', registerWidth: 0.52, hasCardTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow',
      values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', registerWidth: 0.46, hasCardTerminal: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Patisserie Stand',
      values: { colorway: 'mint_patisserie', accentColor: '#00E5FF', registerWidth: 0.48, hasCardTerminal: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_espresso_machine',
    'pastry_display_case',
    'wooden_cafe_counter',
    'ceramic_coffee_mug_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_brass', 'mint_patisserie', 'matte_barista'], 'espresso_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.38, 0.52, 0.44);
  const hasCardTerminal = options.hasCardTerminal !== undefined ? Boolean(options.hasCardTerminal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasCardTerminal, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    espresso_brass:  { body: '#F2E6D2', wood: '#6E4726', trim: '#D4A24C', dark: '#2E2A27', bill: '#6FA37A', keyCap: '#FFF6E5', glow: '#FF9E2C' },
    mint_patisserie: { body: '#8ECBB4', wood: '#C8A176', trim: '#C2CDD8', dark: '#343D46', bill: '#77B58C', keyCap: '#FFF9F0', glow: '#FFE082' },
    matte_barista:   { body: '#3B424D', wood: '#523622', trim: '#D48A4C', dark: '#1F242B', bill: '#5E9970', keyCap: '#D8DEE6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = registerWidth * S;
  const bodyD = 0.38 * S;
  const footH = 0.016 * S;
  const plinthH = 0.115 * S;
  const plinthCenterY = footH + plinthH * 0.5;
  const deckY = footH + plinthH;
  const deckCapH = 0.022 * S;
  const drawerW = bodyW - 0.056 * S;
  const drawerH = plinthH - 0.048 * S;
  const drawerD = bodyD * 0.78;
  const drawerStroke = bodyD * 0.56;
  const screenW = Math.min(bodyW * 0.62, 0.28 * S);
  const screenH = 0.185 * S;
  const screenPivotY = deckY + deckCapH + 0.115 * S;
  const screenX = -bodyW * 0.11;
  const printerX = bodyW * 0.29;
  const termX = -(bodyW * 0.5 + 0.072 * S);
  const rFoot = 0.020 * S;
  const rCoin = 0.014 * S;
  const rBell = 0.036 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, plinthCenterY, deckY, deckCapH,
    drawerW, drawerH, drawerD, drawerStroke,
    screenW, screenH, screenPivotY, screenX, printerX, termX,
    rFoot, rCoin, rBell,
    smooth: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_reg_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matTrim = makeMat('mat_reg_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_reg_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: pal.keyCap, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matGlow = makeMat('mat_reg_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A333E';
    ctx2d.fillRect(14, 14, w - 28, 46);
    ctx2d.fillStyle = '#F5E8D3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CAFE POS', 28, 46, 180);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText('#042', w - 96, 46, 76);

    const tiles = [
      ['LATTE', '#D4A24C', 14, 74],
      ['MOCHA', '#9C6B3F', 146, 74],
      ['MATCHA', '#56A846', 14, 166],
      ['PASTRY', '#C95B4B', 146, 166]
    ];
    for (const [label, col, tx, ty] of tiles) {
      ctx2d.fillStyle = col;
      ctx2d.fillRect(tx, ty, 120, 78);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(label, tx + 14, ty + 46, 94);
    }

    ctx2d.fillStyle = '#262E37';
    ctx2d.fillRect(280, 74, 218, 170);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('1x LATTE   5.50', 294, 112, 190);
    ctx2d.fillText('1x MOCHA   6.00', 294, 144, 190);
    ctx2d.fillText('1x BUN     3.00', 294, 176, 190);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TOTAL    $14.50', 294, 226, 192);

    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.fillRect(280, 256, 218, 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CHARGE $14.50', 302, 288, 176);

    ctx2d.fillStyle = '#3A434E';
    ctx2d.fillRect(14, 256, 252, 48);
    ctx2d.fillStyle = '#E8DFD2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPEN DRAWER', 54, 287, 180);
  }, {
    width: 512, height: 320, roughness: 0.24, metalness: 0.04, transparent: false,
    dayEmissive: '#384654', dayEmissiveIntensity: 0.22,
    nightEmissive: '#8EC5E8', nightEmissiveIntensity: 0.72
  });

  const matCustDisplay = makeCanvasDecal('mat_cust_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121920';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4A58';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('TOTAL $14.50', 18, 60, w - 36);
    ctx2d.fillStyle = '#B8E8D4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('THANK YOU!', 62, 102, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matReceiptDecal = makeCanvasDecal('mat_receipt_paper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#3B342E';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('ROAST CAFE', 16, 30, w - 32);
    ctx2d.fillRect(14, 42, w - 28, 2);
    ctx2d.font = '13px monospace';
    ctx2d.fillText('LATTE    5.50', 14, 72, w - 28);
    ctx2d.fillText('MOCHA    6.00', 14, 98, w - 28);
    ctx2d.fillText('PASTRY   3.00', 14, 124, w - 28);
    ctx2d.fillRect(14, 140, w - 28, 2);
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('TOTAL   14.50', 14, 170, w - 28);
    ctx2d.fillStyle = '#6E645B';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('HAVE A NICE DAY', 12, 210, w - 24);
  }, { width: 128, height: 256, roughness: 0.86, metalness: 0.0, transparent: false, doubleSide: true });

  const matNfcDecal = makeCanvasDecal('mat_nfc_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    for (const r of [14, 24, 34]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, r, -Math.PI * 0.35, Math.PI * 0.35);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TAP CARD', 18, h - 22, w - 36);
  }, {
    width: 128, height: 128, roughness: 0.20, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.80,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_reg_body) matByName.mat_reg_body.color.set(p.body);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_trim) matByName.mat_reg_trim.color.set(p.trim);
    if (matByName.mat_reg_dark) matByName.mat_reg_dark.color.set(p.dark);
    if (matByName.mat_reg_bill) matByName.mat_reg_bill.color.set(p.bill);
    if (matByName.mat_reg_paper) matByName.mat_reg_paper.color.set(p.keyCap);
    if (matByName.mat_reg_glow) {
      matByName.mat_reg_glow.color.set(g);
      setDayEmissive(matByName.mat_reg_glow, g, 0.22);
      setNightEmissive(matByName.mat_reg_glow, g, 1.40);
    }
    if (matByName.mat_pos_screen_decal) {
      setDayEmissive(matByName.mat_pos_screen_decal, '#384654', 0.22);
      setNightEmissive(matByName.mat_pos_screen_decal, '#8EC5E8', 0.72);
    }
    if (matByName.mat_cust_display_decal) {
      setDayEmissive(matByName.mat_cust_display_decal, g, 0.18);
      setNightEmissive(matByName.mat_cust_display_decal, g, 0.85);
    }
    if (matByName.mat_nfc_screen_decal) {
      setDayEmissive(matByName.mat_nfc_screen_decal, g, 0.16);
      setNightEmissive(matByName.mat_nfc_screen_decal, g, 0.80);
    }
  });

  // 1. Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`reg_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.040 * S), 0, sz * (L.bodyD * 0.5 - 0.040 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow Cash Drawer Plinth Housing (+Z Cavity)
  const plinthGeo = makeRecessedPanel(L.bodyW, L.plinthH, L.bodyD, 0.022 * S, L.bodyD * 0.84, 0.012 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('register_plinth_housing', plinthGeo, matBody));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Walnut Side Cheeks & Brass Corner Rivets
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.plinthH - 0.016 * S, L.bodyD - 0.026 * S, 0.006 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`register_wood_cheek_${tag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.plinthCenterY, 0);
    animGroup.add(cheek);
    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`register_cheek_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), L.plinthCenterY + L.plinthH * 0.28, sz * (L.bodyD * 0.5 - 0.036 * S));
      animGroup.add(rivet);
    }
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  // Rear Service Panel, Vent Louvers & Power Cord (-Z Back Detail)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.58, L.plinthH * 0.56, 0.016 * S, 0.010 * S, 0.007 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('register_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.plinthCenterY, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.24, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`register_rear_louver_${i + 1}`, louverGeo, matTrim);
    lv.position.set(-L.bodyW * 0.12, L.plinthCenterY - 0.016 * S + i * 0.016 * S, -L.bodyD * 0.5 - 0.009 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const powerSwitch = makeMesh('register_rear_power_switch', makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
  powerSwitch.position.set(L.bodyW * 0.14, L.plinthCenterY + 0.008 * S, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(powerSwitch);

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.16, L.plinthCenterY - 0.018 * S, -L.bodyD * 0.5 + 0.008 * S],
    [L.bodyW * 0.18, L.plinthCenterY - 0.022 * S, -L.bodyD * 0.5 - 0.036 * S],
    [L.bodyW * 0.14, 0.014 * S, -L.bodyD * 0.5 - 0.052 * S],
    [L.bodyW * 0.06, 0.008 * S, -L.bodyD * 0.5 - 0.044 * S]
  ], 0.0065 * S, 14, 8);
  animGroup.add(makeMesh('register_power_cord', cordGeo, matDark));
  cordGeo.dispose();

  // 3. Articulated Prismatic Cash Drawer (drawer_cash_pivot)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.plinthCenterY, L.bodyD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_cash_tray', drawerBoxGeo, matDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.038 * S, L.plinthH - 0.032 * S, 0.020 * S, 0.007 * S, 2, L.smooth));
  const drawerFront = markNamedPart(makeMesh('drawer_front_face', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.4));
  const pullMesh = makeMesh('drawer_brass_pull', pullGeo, matTrim);
  pullMesh.position.set(0, -0.004 * S, 0.024 * S);
  drawerOff.add(pullMesh);
  pullGeo.dispose();

  const lockGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 10);
  const lockMesh = makeMesh('drawer_key_lock', lockGeo, matTrim);
  lockMesh.rotation.x = Math.PI * 0.5;
  lockMesh.position.set(-L.drawerW * 0.34, 0.006 * S, 0.014 * S);
  drawerOff.add(lockMesh);
  lockGeo.dispose();

  const statusLed = makeMesh('drawer_status_led', makeRoundedBox(0.036 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
  statusLed.position.set(L.drawerW * 0.34, 0.018 * S, 0.017 * S);
  drawerOff.add(statusLed);

  // Till Interior Dividers, Bills & Coin Stacks
  const divGeo = makeRoundedBox(0.008 * S, L.drawerH * 0.62, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.5);
  for (const dx of [-L.drawerW * 0.22, 0, L.drawerW * 0.22]) {
    const div = makeMesh(`drawer_divider_${dx < 0 ? 'r' : dx > 0 ? 'l' : 'c'}`, divGeo, matWood);
    div.position.set(dx, -0.004 * S, -L.drawerD * 0.5);
    drawerOff.add(div);
  }
  divGeo.dispose();

  const billGeo = makeRoundedBox(L.drawerW * 0.18, 0.012 * S, L.drawerD * 0.42, 0.002 * S, 1, 2.4);
  const clipGeo = makeRoundedBox(0.012 * S, 0.006 * S, L.drawerD * 0.36, 0.002 * S, 1, 2.4);
  for (const [bi, bx] of [[1, -L.drawerW * 0.34], [2, -L.drawerW * 0.11]]) {
    const bill = makeMesh(`drawer_bill_stack_${bi}`, billGeo, matBill);
    bill.position.set(bx, -L.drawerH * 0.22, -L.drawerD * 0.62);
    const clip = makeMesh(`drawer_bill_clip_${bi}`, clipGeo, matTrim);
    clip.position.set(bx, -L.drawerH * 0.10, -L.drawerD * 0.62);
    drawerOff.add(bill, clip);
  }
  billGeo.dispose();
  clipGeo.dispose();

  const coinGeo = makeLatheProfile([[0, 0], [L.rCoin, 0], [L.rCoin, 0.018 * S], [0, 0.018 * S]], 10);
  for (const [ci, cx, cz] of [[1, L.drawerW * 0.11, -0.072 * S], [2, L.drawerW * 0.33, -0.072 * S], [3, L.drawerW * 0.33, -0.145 * S]]) {
    const coin = makeMesh(`drawer_coin_stack_${ci}`, coinGeo, matTrim);
    coin.position.set(cx, -L.drawerH * 0.30, cz);
    drawerOff.add(coin);
  }
  coinGeo.dispose();

  // 4. Upper Counter Deck Cap
  const deckCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.94, L.deckCapH, L.bodyD * 0.90, 0.008 * S, 2, L.smooth));
  const deckCap = markNamedPart(makeMesh('register_upper_deck', deckCapGeo, matWood));
  deckCap.position.set(0, L.deckY + L.deckCapH * 0.5 - 0.003 * S, -0.006 * S);
  animGroup.add(deckCap);
  deckCapGeo.dispose();

  // 5. Thermal Receipt Printer & Curled Printed Paper Slip (+X Side)
  const printerW = 0.125 * S;
  const printerH = 0.092 * S;
  const printerD = 0.145 * S;
  const printerTopY = L.deckY + L.deckCapH + printerH - 0.006 * S;
  const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(printerW, printerH, printerD, 0.016 * S, 2, L.smooth, 0.92));
  const printerMesh = markNamedPart(makeMesh('receipt_printer_body', printerGeo, matBody));
  printerMesh.position.set(L.printerX, L.deckY + L.deckCapH + printerH * 0.5 - 0.006 * S, -0.032 * S);
  animGroup.add(printerMesh);
  printerGeo.dispose();

  const slotBezel = makeMesh('receipt_slot_bezel', makeRoundedBox(printerW * 0.72, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.5), matTrim);
  slotBezel.position.set(L.printerX, printerTopY + 0.003 * S, -0.022 * S);
  const slotGap = makeMesh('receipt_slot_mouth', makeRoundedBox(printerW * 0.60, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5), matDark);
  slotGap.position.set(L.printerX, printerTopY + 0.007 * S, -0.022 * S);
  const feedBtn = makeMesh('receipt_feed_button', makeRoundedBox(0.018 * S, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
  feedBtn.position.set(L.printerX + printerW * 0.28, printerTopY + 0.003 * S, 0.012 * S);
  animGroup.add(slotBezel, slotGap, feedBtn);

  const receiptGeo = makeSubdividedSheet(0.062 * S, 0.088 * S, 0.0025 * S, {
    segX: 4, segY: 8, curveZ: 0.026 * S, slopeZ: 0.018 * S, centered: false
  });
  const receiptMesh = markNamedPart(makeMesh('receipt_paper_slip', receiptGeo, matReceiptDecal));
  receiptMesh.position.set(L.printerX, printerTopY + 0.004 * S, -0.022 * S);
  animGroup.add(receiptMesh);
  receiptGeo.dispose();

  // Tactile Mini Hotkey Pad (Front-Left Deck)
  const keypadBaseGeo = makeRoundedBox(0.115 * S, 0.018 * S, 0.095 * S, 0.006 * S, 2, 2.5);
  const keypadBase = markNamedPart(makeMesh('register_hotkey_deck', keypadBaseGeo, matDark));
  keypadBase.position.set(L.printerX, L.deckY + L.deckCapH + 0.008 * S, 0.098 * S);
  keypadBase.rotation.x = 0.22;
  animGroup.add(keypadBase);
  keypadBaseGeo.dispose();

  const keyGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.4);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const isActionKey = row === 2 && col === 2;
      const key = makeMesh(`register_key_${row}_${col}`, keyGeo, isActionKey ? matTrim : matPaper);
      key.position.set(
        L.printerX + (col - 1) * 0.030 * S,
        L.deckY + L.deckCapH + 0.017 * S - (row - 1) * 0.0055 * S,
        0.098 * S + (row - 1) * 0.025 * S
      );
      key.rotation.x = 0.22;
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  // 6. Articulated POS Touchscreen Display (screen_tilt_pivot)
  const standBase = makeMesh('pos_stand_foot', bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.018 * S, 0.115 * S, 0.007 * S, 2, 2.5)), matTrim);
  standBase.position.set(L.screenX, L.deckY + L.deckCapH + 0.007 * S, -0.018 * S);
  animGroup.add(standBase);

  makeStrutBetween('pos_stand_neck_l', [L.screenX - 0.032 * S, L.deckY + L.deckCapH + 0.010 * S, -0.026 * S], [L.screenX - 0.032 * S, L.screenPivotY, -0.012 * S], 0.012 * S, matDark, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('pos_stand_neck_r', [L.screenX + 0.032 * S, L.deckY + L.deckCapH + 0.010 * S, -0.026 * S], [L.screenX + 0.032 * S, L.screenPivotY, -0.012 * S], 0.012 * S, matDark, { parent: animGroup, embed: 0.012 * S });

  const hingeKnuckle = makeMesh('pos_hinge_knuckle', makeLatheProfile([[0, -0.048 * S], [0.016 * S, -0.048 * S], [0.016 * S, 0.048 * S], [0, 0.048 * S]], 12), matTrim);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(L.screenX, L.screenPivotY, -0.012 * S);
  animGroup.add(hingeKnuckle);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [L.screenX, L.screenPivotY, -0.012 * S], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 20] }
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.36, 0, 0] });

  const bezelGeo = makeRecessedPanel(L.screenW, L.screenH, 0.026 * S, 0.015 * S, 0.008 * S, 0.008 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('pos_tablet_bezel', bezelGeo, matBody));
  bezelMesh.position.set(0, L.screenH * 0.16, 0.016 * S);
  screenOff.add(bezelMesh);
  bezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(L.screenW - 0.034 * S, L.screenH - 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const screenBack = makeMesh('pos_screen_backplane', screenBackGeo, matDark);
  screenBack.position.set(0, L.screenH * 0.16, 0.022 * S);
  screenOff.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('pos_screen_ui_decal', screenBack, matPosScreen, [L.screenW - 0.040 * S, L.screenH - 0.040 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: screenOff
  });

  const screenGlass = makeMesh('pos_screen_glass', makeRoundedBox(L.screenW - 0.034 * S, L.screenH - 0.034 * S, 0.003 * S, 0.002 * S, 1, 2.5), matGlass, false);
  screenGlass.position.set(0, L.screenH * 0.16, 0.028 * S);
  screenOff.add(screenGlass);

  // Rear Customer Price Display (-Z Side of POS Tablet for back_34 richness)
  const custBoxW = L.screenW * 0.72;
  const custBoxH = L.screenH * 0.44;
  const custBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(custBoxW, custBoxH, 0.018 * S, 0.006 * S, 2, 2.5));
  const custBox = markNamedPart(makeMesh('customer_price_display', custBoxGeo, matDark));
  custBox.position.set(0, L.screenH * 0.24, -0.004 * S);
  screenOff.add(custBox);
  custBoxGeo.dispose();

  mountSurfaceDecal('customer_price_ui_decal', custBox, matCustDisplay, [custBoxW * 0.86, custBoxH * 0.78], {
    face: '-z', surfaceOffset: 0.003 * S, parent: screenOff
  });

  const rearAccentBar = makeMesh('pos_rear_brass_bar', makeRoundedBox(L.screenW * 0.76, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
  rearAccentBar.position.set(0, L.screenH * 0.24 - custBoxH * 0.5 - 0.016 * S, -0.002 * S);
  screenOff.add(rearAccentBar);

  // 7. Toggleable Structure Cluster: Contactless NFC Card Terminal + Cafe Service Bell
  if (hasCardTerminal) {
    const dockBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.125 * S, 0.008 * S, 2, 2.4));
    const dockBase = markNamedPart(makeMesh('nfc_terminal_dock', dockBaseGeo, matDark));
    dockBase.position.set(L.termX, 0.011 * S, 0.045 * S);
    animGroup.add(dockBase);
    dockBaseGeo.dispose();

    const readerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.024 * S, 0.118 * S, 0.008 * S, 2, L.smooth));
    const readerMesh = markNamedPart(makeMesh('nfc_terminal_body', readerGeo, matBody));
    readerMesh.position.set(L.termX, 0.056 * S, 0.048 * S);
    readerMesh.rotation.x = 0.48;
    animGroup.add(readerMesh);
    readerGeo.dispose();

    const nfcScreenMesh = makeMesh('nfc_screen_plate', makeRoundedBox(0.058 * S, 0.006 * S, 0.052 * S, 0.002 * S, 1, 2.5), matDark);
    nfcScreenMesh.position.set(L.termX, 0.076 * S, 0.032 * S);
    nfcScreenMesh.rotation.x = 0.48;
    animGroup.add(nfcScreenMesh);

    mountSurfaceDecal('nfc_tap_ui_decal', nfcScreenMesh, matNfcDecal, [0.052 * S, 0.046 * S], {
      face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const nfcLed = makeMesh('nfc_status_bar', makeRoundedBox(0.048 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5), matGlow, false);
    nfcLed.position.set(L.termX, 0.088 * S, 0.004 * S);
    nfcLed.rotation.x = 0.48;
    animGroup.add(nfcLed);

    const pinGeo = makeRoundedBox(0.013 * S, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.5);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const pin = makeMesh(`nfc_pin_key_${r}_${c}`, pinGeo, matPaper);
        pin.position.set(
          L.termX + (c - 1) * 0.019 * S,
          0.056 * S - r * 0.008 * S,
          0.070 * S + r * 0.015 * S
        );
        pin.rotation.x = 0.48;
        animGroup.add(pin);
      }
    }
    pinGeo.dispose();

    const termCordGeo = makeTaperedTube([
      [L.termX, 0.016 * S, -0.010 * S],
      [L.termX - 0.008 * S, 0.012 * S, -0.075 * S],
      [-(L.bodyW * 0.5 + 0.018 * S), 0.022 * S, -0.095 * S],
      [-(L.bodyW * 0.5 - 0.012 * S), 0.036 * S, -0.080 * S]
    ], 0.005 * S, 16, 8);
    animGroup.add(makeMesh('nfc_terminal_cord', termCordGeo, matDark));
    termCordGeo.dispose();

    // Brass Cafe Service Bell (Beside Rear-Right Side of Dock)
    const bellBaseGeo = makeLatheProfile([[0, 0], [L.rBell * 1.06, 0], [L.rBell * 1.02, 0.012 * S], [0, 0.012 * S]], 14);
    const bellDomeGeo = makeLatheProfile([
      [0, 0], [L.rBell, 0], [L.rBell * 0.94, 0.018 * S], [L.rBell * 0.65, 0.034 * S], [0.008 * S, 0.042 * S], [0, 0.042 * S]
    ], 14);
    const bellPlungerGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 10);
    const bellBase = makeMesh('cafe_service_bell_base', bellBaseGeo, matWood);
    bellBase.position.set(L.termX, 0, -0.115 * S);
    const bellDome = markNamedPart(makeMesh('cafe_service_bell_dome', bellDomeGeo, matTrim));
    bellDome.position.set(L.termX, 0.010 * S, -0.115 * S);
    const bellBtn = makeMesh('cafe_service_bell_button', bellPlungerGeo, matDark);
    bellBtn.position.set(L.termX, 0.050 * S, -0.115 * S);
    animGroup.add(bellBase, bellDome, bellBtn);
    bellBaseGeo.dispose();
    bellDomeGeo.dispose();
    bellPlungerGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, 0.008 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.screenX, L.deckY + L.deckCapH, 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasCardTerminal ? L.termX : 0, hasCardTerminal ? 0.088 * S : L.deckY + L.deckCapH, 0.055 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOff, {
    name: 'col_cash_drawer',
    type: 'box',
    parentNode: drawerOff,
    layer: 'mechanism'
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