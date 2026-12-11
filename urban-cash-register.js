// Asset: urban_cash_register | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Countertop urban POS cash register with prismatic cash drawer, tilting screen, thermal printer & optional card terminal.
export const meta = {
  id: 'urban_cash_register',
  name: 'Urban Cash Register',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'openable_drawer', 'pos_terminal', 'customizable_colorway'],
  sceneTags: ['urban', 'cash_register', 'pos', 'retail', 'shop', 'countertop', 'drawer', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash drawer tray for currency bundles, keys, or small loot pickups',
    top_stack: 'Top service ledge beside receipt printer for small countertop props or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_graphite',
      options: ['metro_graphite', 'bodega_cream', 'cafe_mint']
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
      max: 0.60,
      step: 0.04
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
      label: 'Metro Graphite POS',
      values: { colorway: 'metro_graphite', accentColor: '', registerWidth: 0.48, hasCardTerminal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bodega Register',
      values: { colorway: 'bodega_cream', accentColor: '', registerWidth: 0.40, hasCardTerminal: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cafe Counter POS',
      values: { colorway: 'cafe_mint', accentColor: '', registerWidth: 0.60, hasCardTerminal: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Bodega Open',
      values: { colorway: 'metro_graphite', accentColor: '#00E5FF', registerWidth: 0.52, hasCardTerminal: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Cash-Only Register',
      values: { colorway: 'bodega_cream', accentColor: '#FF9E2C', registerWidth: 0.48, hasCardTerminal: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'shop_checkout_counter',
    'barcode_hand_scanner',
    'acrylic_tip_jar',
    'countertop_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_graphite', 'bodega_cream', 'cafe_mint'], 'metro_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.40, 0.60, 0.48);
  const hasCardTerminal = options.hasCardTerminal !== undefined ? Boolean(options.hasCardTerminal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasCardTerminal, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_graphite: {
      body: '#444B56', trim: '#2A2F38', chrome: '#C2CDD8', keyLight: '#DCE2EA',
      keyConfirm: '#3B8C5A', keyAlert: '#C93B4B', bill: '#4A935E', led: '#00E5FF'
    },
    bodega_cream: {
      body: '#DDD5C4', trim: '#3A3E46', chrome: '#B8C4D0', keyLight: '#F4EFE4',
      keyConfirm: '#3B8C5A', keyAlert: '#D9534F', bill: '#4A935E', led: '#3FB950'
    },
    cafe_mint: {
      body: '#6CA89A', trim: '#2E363B', chrome: '#D4A24C', keyLight: '#F5F1E6',
      keyConfirm: '#2F6FD6', keyAlert: '#E07A5F', bill: '#4A935E', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = registerWidth * S;
  const baseH = 0.115 * S;
  const baseD = 0.42 * S;
  const footH = 0.016 * S;
  const baseTopY = footH + baseH;
  const drawerW = baseW - 0.044 * S;
  const drawerH = baseH - 0.042 * S;
  const drawerD = baseD * 0.80;
  const drawerStroke = 0.24 * S;
  const upperW = baseW * 0.90;
  const upperD = 0.36 * S;
  const upperBaseY = baseTopY - 0.008 * S;
  const turretTopY = upperBaseY + 0.145 * S;
  const screenW = Math.min(0.24 * S, upperW * 0.56);
  const screenH = 0.165 * S;
  const poleH = 0.135 * S;
  const smoothVal = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, baseTopY,
    drawerW, drawerH, drawerD, drawerStroke,
    upperW, upperD, upperBaseY, turretTopY,
    screenW, screenH, poleH, smoothVal,
    hasCardTerminal
  });

  const matBody = makeMat('mat_reg_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_reg_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_reg_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyLight = makeMat('mat_reg_key_light', 'secondary_trim', {
    color: pal.keyLight, roughness: 0.54, metalness: 0.02
  });
  const matKeyConfirm = makeMat('mat_reg_key_confirm', 'cloth_accent', {
    color: pal.keyConfirm, roughness: 0.52, metalness: 0.02
  });
  const matKeyAlert = makeMat('mat_reg_key_alert', 'cloth_accent', {
    color: pal.keyAlert, roughness: 0.52, metalness: 0.02
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: pal.bill, roughness: 0.78, metalness: 0.0
  });
  const matCoin = makeMat('mat_reg_coin', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_reg_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPosScreen = makeCanvasDecal('mat_reg_pos_screen', (ctx, w, h) => {
    ctx.fillStyle = '#141B24';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#1E2A38';
    ctx.fillRect(14, 14, w - 28, 46);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 26px monospace';
    ctx.fillText('URBAN POS #04', 28, 46, w - 56);
    ctx.fillStyle = '#DCE6F2';
    ctx.font = '22px monospace';
    ctx.fillText('1x COLD BREW       $4.50', 26, 98, w - 52);
    ctx.fillText('1x SESAME BAGEL    $3.25', 26, 134, w - 52);
    ctx.fillText('CITY TAX (8.8%)    $0.68', 26, 170, w - 52);
    ctx.fillStyle = '#2B3A4C';
    ctx.fillRect(24, 192, w - 48, 3);
    ctx.fillStyle = '#3FB950';
    ctx.font = 'bold 34px monospace';
    ctx.fillText('TOTAL   $8.43', 26, 242, w - 52);
    ctx.fillStyle = '#2F6FD6';
    ctx.fillRect(24, 262, 190, 40);
    ctx.fillStyle = '#3B8C5A';
    ctx.fillRect(230, 262, w - 254, 40);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('CARD TAP', 62, 289, 140);
    ctx.fillText('OPEN CASH', 265, 289, 170);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  const matCustDisplay = makeCanvasDecal('mat_reg_cust_display', (ctx, w, h) => {
    ctx.fillStyle = '#0B1218';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#223242';
    ctx.lineWidth = 6;
    ctx.strokeRect(5, 5, w - 10, h - 10);
    ctx.fillStyle = '#7C93A8';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('AMOUNT DUE', 18, 28, w - 36);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 46px monospace';
    ctx.fillText('$  8.43', 22, 78, w - 44);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.16, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matCardScreen = makeCanvasDecal('mat_reg_card_screen', (ctx, w, h) => {
    ctx.fillStyle = '#121A22';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 6;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.44, i * 16, -Math.PI * 0.78, -Math.PI * 0.22);
      ctx.stroke();
    }
    ctx.fillStyle = '#E8F2FC';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText('TAP CARD', 44, h * 0.72, w - 88);
    ctx.fillStyle = '#3FB950';
    ctx.font = 'bold 22px monospace';
    ctx.fillText('$8.43', 78, h * 0.90, w - 110);
  }, {
    width: 256, height: 192, transparent: false, roughness: 0.18, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.75 : 0.16,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.75
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_graphite;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_reg_body) matByName.mat_reg_body.color.set(p.body);
    if (matByName.mat_reg_trim) matByName.mat_reg_trim.color.set(p.trim);
    if (matByName.mat_reg_chrome) matByName.mat_reg_chrome.color.set(p.chrome);
    if (matByName.mat_reg_key_light) matByName.mat_reg_key_light.color.set(p.keyLight);
    if (matByName.mat_reg_key_confirm) matByName.mat_reg_key_confirm.color.set(p.keyConfirm);
    if (matByName.mat_reg_key_alert) matByName.mat_reg_key_alert.color.set(p.keyAlert);
    if (matByName.mat_reg_led) {
      matByName.mat_reg_led.color.set(g);
      setDayEmissive(matByName.mat_reg_led, g, 0.22);
      setNightEmissive(matByName.mat_reg_led, g, 1.45);
    }
    if (matByName.mat_reg_pos_screen) {
      setDayEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.72);
    }
    if (matByName.mat_reg_cust_display) {
      setDayEmissive(matByName.mat_reg_cust_display, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_reg_cust_display, '#FFFFFF', 0.85);
    }
    if (matByName.mat_reg_card_screen) {
      setDayEmissive(matByName.mat_reg_card_screen, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_reg_card_screen, '#FFFFFF', 0.75);
    }
  });

  // 1. Rubber Countertop Feet
  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`reg_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow Cash Drawer Housing
  const housingGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.018 * S, L.baseD * 0.86, 0.008 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('register_base_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.baseH * 0.34, L.baseD * 0.86, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`reg_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    strip.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(strip);
  }
  sideTrimGeo.dispose();

  // 3. Prismatic Sliding Cash Drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.footH + L.baseH * 0.5, L.baseD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cash_drawer_tray', trayGeo, matTrim));
  trayMesh.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
  drawerOff.add(trayMesh);
  trayGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.012 * S, L.baseH - 0.014 * S, 0.022 * S, 0.007 * S, 2, L.smoothVal));
  const drawerFront = markNamedPart(makeMesh('cash_drawer_front', drawerFrontGeo, matBody));
  drawerFront.position.set(0, 0, 0.009 * S);
  drawerOff.add(drawerFront);
  drawerFrontGeo.dispose();

  const handleBar = makeMesh('cash_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matChrome);
  handleBar.position.set(0, -0.012 * S, 0.026 * S);
  drawerOff.add(handleBar);

  const mediaSlot = makeMesh('cash_drawer_media_slot', makeRoundedBox(L.baseW * 0.24, 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4), matTrim);
  mediaSlot.position.set(-L.baseW * 0.28, 0.018 * S, 0.020 * S);
  drawerOff.add(mediaSlot);

  const rLock = 0.012 * S;
  const lockGeo = makeLatheProfile([[0, 0], [rLock, 0], [rLock, 0.012 * S], [rLock * 0.72, 0.016 * S], [0, 0.016 * S]], 10);
  const lockCyl = makeMesh('cash_drawer_lock', lockGeo, matChrome);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.baseW * 0.32, 0.014 * S, 0.016 * S);
  drawerOff.add(lockCyl);
  lockGeo.dispose();

  // Interior cash compartments, bills & coins
  const trayFloorY = -L.drawerH * 0.5 + L.drawerH * 0.24;
  const divXGeo = makeRoundedBox(0.008 * S, L.drawerH * 0.58, L.drawerD - 0.028 * S, 0.002 * S, 1, 2.4);
  for (const dx of [-L.drawerW * 0.16, L.drawerW * 0.16]) {
    const div = makeMesh(`cash_divider_${dx > 0 ? 'l' : 'r'}`, divXGeo, matTrim);
    div.position.set(dx, trayFloorY + L.drawerH * 0.29, -L.drawerD * 0.5 - 0.004 * S);
    drawerOff.add(div);
  }
  divXGeo.dispose();

  const crossDiv = makeMesh('cash_divider_cross', makeRoundedBox(L.drawerW - 0.028 * S, L.drawerH * 0.54, 0.008 * S, 0.002 * S, 1, 2.4), matTrim);
  crossDiv.position.set(0, trayFloorY + L.drawerH * 0.27, -L.drawerD * 0.34);
  drawerOff.add(crossDiv);

  const billW = L.drawerW * 0.25;
  const billD = L.drawerD * 0.44;
  const billGeo = makeRoundedBox(billW, 0.016 * S, billD, 0.003 * S, 1, 2.4);
  const clipGeo = makeRoundedBox(billW * 0.26, 0.006 * S, billD * 0.55, 0.002 * S, 1, 2.4);
  for (const [bi, bx] of [[1, -L.drawerW * 0.31], [2, 0], [3, L.drawerW * 0.31]]) {
    const stack = makeMesh(`cash_bill_stack_${bi}`, billGeo, matBill);
    stack.position.set(bx, trayFloorY + 0.009 * S, -L.drawerD * 0.64);
    const clip = makeMesh(`cash_bill_clip_${bi}`, clipGeo, matChrome);
    clip.position.set(bx, trayFloorY + 0.020 * S, -L.drawerD * 0.68);
    drawerOff.add(stack, clip);
  }
  billGeo.dispose();
  clipGeo.dispose();

  const rCoin = 0.016 * S;
  const coinGeo = makeLatheProfile([[0, 0], [rCoin, 0], [rCoin, 0.018 * S], [0, 0.018 * S]], 10);
  for (const [ci, cx] of [[1, -L.drawerW * 0.30], [2, 0], [3, L.drawerW * 0.30]]) {
    const coins = makeMesh(`cash_coin_stack_${ci}`, coinGeo, matCoin);
    coins.position.set(cx, trayFloorY + 0.001 * S, -L.drawerD * 0.17);
    drawerOff.add(coins);
  }
  coinGeo.dispose();

  // 4. Sculpted Sloped Upper Register Console (axis: 'x' -> u maps to +Z, v maps to +Y)
  const uRear = -L.upperD * 0.5;
  const uFront = L.upperD * 0.5;
  const consolePts = [
    [uRear, 0],
    [uFront, 0],
    [uFront, 0.042 * S],
    [0.01 * S, 0.115 * S],
    [-0.02 * S, 0.145 * S],
    [uRear, 0.145 * S]
  ];
  const consoleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(consolePts, L.upperW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const consoleMesh = markNamedPart(makeMesh('register_upper_console', consoleGeo, matBody));
  consoleMesh.position.set(0, L.upperBaseY, -0.01 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  // Sloped Keypad Deck & Tactile Keys
  const slopeAng = Math.atan2(0.073 * S, uFront - 0.01 * S);
  const keypadGroup = makeGroup('register_keypad_group');
  keypadGroup.position.set(-L.upperW * 0.10, L.upperBaseY + 0.082 * S, 0.082 * S);
  keypadGroup.rotation.x = slopeAng;
  animGroup.add(keypadGroup);

  const deckW = L.upperW * 0.64;
  const deckD = 0.145 * S;
  const deckWell = markNamedPart(makeMesh('register_keypad_deck', makeRoundedBox(deckW, 0.012 * S, deckD, 0.004 * S, 1, 2.5), matTrim));
  keypadGroup.add(deckWell);

  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const cols = 4;
  const rows = 3;
  const stepX = (deckW * 0.72) / cols;
  const stepZ = (deckD * 0.78) / rows;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const kMat = (r === 0 && c === 3) ? matKeyAlert : matKeyLight;
      const key = makeMesh(`reg_key_${r}_${c}`, keyGeo, kMat);
      key.position.set(-deckW * 0.36 + (c + 0.5) * stepX, 0.010 * S, -deckD * 0.38 + (r + 0.5) * stepZ);
      keypadGroup.add(key);
    }
  }
  keyGeo.dispose();

  const totalKey = makeMesh('reg_key_total', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.068 * S, 0.005 * S, 1, 2.6)), matKeyConfirm);
  totalKey.position.set(deckW * 0.34, 0.011 * S, 0.018 * S);
  const subKey = makeMesh('reg_key_subtotal', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.013 * S, 0.028 * S, 0.004 * S, 1, 2.6)), matKeyAlert);
  subKey.position.set(deckW * 0.34, 0.010 * S, -0.038 * S);
  keypadGroup.add(totalKey, subKey);

  // 5. Tilting Operator POS Touchscreen
  const screenX = -L.upperW * 0.14;
  const screenZ = -0.045 * S;
  const screenNeck = makeMesh('pos_screen_neck', makeRoundedBox(0.056 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.5), matTrim);
  screenNeck.position.set(screenX, L.turretTopY + 0.016 * S, screenZ - 0.008 * S);
  animGroup.add(screenNeck);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_tilt_pivot', animGroup, [screenX, L.turretTopY + 0.042 * S, screenZ], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 20] }
  }));
  const screenOff = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.22, 0, 0] });

  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, 0.026 * S, 0.012 * S, 0.010 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('pos_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(0, L.screenH * 0.42, 0);
  screenOff.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackShell = makeMesh('pos_screen_back', bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.88, L.screenH * 0.84, 0.014 * S, 0.006 * S, 1, 2.6)), matBody);
  screenBackShell.position.set(0, L.screenH * 0.42, -0.015 * S);
  screenOff.add(screenBackShell);

  mountSurfaceDecal('pos_screen_ui', screenBezel, matPosScreen, [L.screenW - 0.026 * S, L.screenH - 0.026 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.002 * S,
    parent: screenOff
  });

  const screenGlass = makeMesh('pos_screen_glass', makeRoundedBox(L.screenW - 0.024 * S, L.screenH - 0.024 * S, 0.003 * S, 0.001 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, L.screenH * 0.42, 0.011 * S);
  screenOff.add(screenGlass);

  const statusLed = makeMesh('pos_status_led', makeRoundedBox(0.028 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4), matLed, false);
  statusLed.position.set(L.screenW * 0.34, L.screenH * 0.42 - L.screenH * 0.46, 0.013 * S);
  screenOff.add(statusLed);

  // 6. Thermal Receipt Printer Bay & Paper Strip (Upper-Right)
  const printerX = L.upperW * 0.28;
  const printerZ = -0.045 * S;
  const printerW = Math.min(0.115 * S, L.upperW * 0.28);
  const printerLid = markNamedPart(makeMesh('receipt_printer_bay', bakeConvexEdgeHighlight(makeRoundedBox(printerW, 0.036 * S, 0.115 * S, 0.012 * S, 2, L.smoothVal)), matTrim));
  printerLid.position.set(printerX, L.turretTopY + 0.010 * S, printerZ);
  animGroup.add(printerLid);

  const tearBar = makeMesh('receipt_tear_bar', makeRoundedBox(printerW * 0.80, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4), matChrome);
  tearBar.position.set(printerX, L.turretTopY + 0.028 * S, printerZ + 0.024 * S);
  animGroup.add(tearBar);

  const receiptGeo = makeSubdividedSheet(printerW * 0.62, 0.088 * S, 0.0025 * S, {
    segX: 4, segY: 8, curveZ: 0.032 * S, slopeZ: 0.022 * S, centered: false
  });
  const receiptMesh = markNamedPart(makeMesh('receipt_paper_strip', receiptGeo, matPaper));
  receiptMesh.position.set(printerX, L.turretTopY + 0.020 * S, printerZ + 0.018 * S);
  receiptMesh.rotation.x = -0.18;
  animGroup.add(receiptMesh);
  receiptGeo.dispose();

  // 7. Elevated Customer Pole Display (Facing -Z)
  const poleX = L.upperW * 0.28;
  const poleZ = -L.upperD * 0.38;
  const rPole = 0.013 * S;
  const poleGeo = makeLatheProfile([[0, 0], [rPole * 1.45, 0], [rPole * 1.45, 0.018 * S], [rPole, 0.024 * S], [rPole, L.poleH], [0, L.poleH]], 10);
  const poleMesh = markNamedPart(makeMesh('customer_display_pole', poleGeo, matChrome));
  poleMesh.position.set(poleX, L.turretTopY - 0.010 * S, poleZ);
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const custHeadW = 0.165 * S;
  const custHeadH = 0.068 * S;
  const custHeadGeo = makeRecessedPanel(custHeadW, custHeadH, 0.032 * S, 0.009 * S, 0.008 * S, 0.006 * S, { upAxis: '+z' });
  const custHead = markNamedPart(makeMesh('customer_display_head', custHeadGeo, matTrim));
  custHead.position.set(poleX, L.turretTopY + L.poleH + custHeadH * 0.36, poleZ);
  custHead.rotation.y = Math.PI;
  animGroup.add(custHead);
  custHeadGeo.dispose();

  mountSurfaceDecal('customer_display_ui', custHead, matCustDisplay, [custHeadW - 0.020 * S, custHeadH - 0.020 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 8. Rear Service Panel, Louvers, Power Switch & Coiled Power Cord (-Z Back 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.upperW * 0.68, 0.072 * S, 0.022 * S, 0.010 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('rear_io_service_bay', rearBayGeo, matTrim));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(-L.upperW * 0.06, L.upperBaseY + 0.072 * S, -L.upperD * 0.5 - 0.005 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.upperW * 0.36, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matBody);
    louver.position.set(-L.upperW * 0.16, L.upperBaseY + 0.056 * S + li * 0.015 * S, -L.upperD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerSwitch = makeMesh('rear_power_switch', makeRoundedBox(0.022 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.4), matKeyAlert);
  powerSwitch.position.set(L.upperW * 0.18, L.upperBaseY + 0.072 * S, -L.upperD * 0.5 - 0.012 * S);
  animGroup.add(powerSwitch);

  const rCord = 0.0065 * S;
  const cordPts = [
    [L.upperW * 0.08, L.upperBaseY + 0.055 * S, -L.upperD * 0.5],
    [L.upperW * 0.08, L.upperBaseY + 0.045 * S, -L.baseD * 0.5 - 0.024 * S],
    [L.upperW * 0.12, L.footH + 0.045 * S, -L.baseD * 0.5 - 0.032 * S],
    [L.upperW * 0.14, L.footH + 0.010 * S, -L.baseD * 0.5 - 0.018 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, rCord, 14, 8);
  const powerCord = makeMesh('rear_power_cord', cordGeo, matTrim);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 9. Optional Asymmetric Side Contactless Card Terminal (+X Structure Knob)
  if (L.hasCardTerminal) {
    const termX = L.baseW * 0.5 + 0.072 * S;
    const termY = L.footH + L.baseH * 0.72;
    const termZ = 0.035 * S;

    makeStrutBetween(
      'card_terminal_arm',
      [L.baseW * 0.5 - 0.012 * S, L.footH + L.baseH * 0.52, termZ],
      [termX, termY - 0.024 * S, termZ],
      0.012 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
    );

    const cardGroup = makeGroup('card_terminal_group');
    cardGroup.position.set(termX, termY, termZ);
    cardGroup.rotation.set(0.32, 0.14, 0);
    animGroup.add(cardGroup);

    const cardBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.135 * S, 0.009 * S, 2, L.smoothVal));
    const cardBody = markNamedPart(makeMesh('card_terminal_body', cardBodyGeo, matTrim));
    cardGroup.add(cardBody);
    cardBodyGeo.dispose();

    const nfcBar = makeMesh('card_terminal_nfc_led', makeRoundedBox(0.056 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4), matLed, false);
    nfcBar.position.set(0, 0.015 * S, -0.052 * S);
    cardGroup.add(nfcBar);

    mountSurfaceDecal('card_terminal_ui', cardBody, matCardScreen, [0.062 * S, 0.048 * S], {
      face: '+y',
      offsetUV: [0, 0.022 * S],
      surfaceOffset: 0.0025 * S,
      parent: cardGroup
    });

    const pinKeyGeo = makeRoundedBox(0.014 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    for (let pr = 0; pr < 2; pr++) {
      for (let pc = 0; pc < 3; pc++) {
        const pk = makeMesh(`card_pin_key_${pr}_${pc}`, pinKeyGeo, pc === 2 && pr === 1 ? matKeyConfirm : matKeyLight);
        pk.position.set((pc - 1) * 0.021 * S, 0.015 * S, 0.024 * S + pr * 0.019 * S);
        cardGroup.add(pk);
      }
    }
    pinKeyGeo.dispose();

    const cardCordPts = [
      [termX, termY - 0.010 * S, termZ - 0.055 * S],
      [termX + 0.018 * S, termY - 0.032 * S, termZ - 0.095 * S],
      [L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.45, -0.075 * S],
      [L.baseW * 0.5 - 0.010 * S, L.footH + L.baseH * 0.48, -0.065 * S]
    ];
    const cardCordGeo = makeTaperedTube(cardCordPts, 0.005 * S, 12, 8);
    const cardCord = makeMesh('card_terminal_cord', cardCordGeo, matTrim);
    animGroup.add(cardCord);
    cardCordGeo.dispose();
  }

  // 10. Sockets & Colliders
  addSocket('interior_socket', drawerOff, [0, trayFloorY + 0.025 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.upperW * 0.28, L.turretTopY + 0.028 * S, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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