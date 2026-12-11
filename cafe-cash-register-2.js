// Asset: cafe_cash_register | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique cafe POS cash register with sliding cash till, tilting touchscreen, receipt printer, and optional customer pole display.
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
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_drawer', 'pos_terminal', 'customizable_colorway'],
  sceneTags: ['cafe', 'retail', 'shop', 'cash_register', 'pos', 'counter', 'coffee_shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding cash drawer tray for bills, coins, or small register keys',
    top_stack: 'Top coin tray surface for placing a pen, small receipt clip, or service bell',
    slot_1: 'Countertop side anchor adjacent to the register for a tip jar or card dock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_brass',
      options: ['espresso_brass', 'sage_boutique', 'midnight_barista']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Brass Cafe POS',
      values: { colorway: 'espresso_brass', accentColor: '', registerWidth: 0.48, hasCustomerDisplay: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Counter Till',
      values: { colorway: 'sage_boutique', accentColor: '', registerWidth: 0.40, hasCustomerDisplay: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Open Barista Register',
      values: { colorway: 'espresso_brass', accentColor: '', registerWidth: 0.60, hasCustomerDisplay: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Cafe Shift',
      values: { colorway: 'midnight_barista', accentColor: '#00E5FF', registerWidth: 0.52, hasCustomerDisplay: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Wide Boutique Till',
      values: { colorway: 'sage_boutique', accentColor: '#FF9E2C', registerWidth: 0.56, hasCustomerDisplay: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'espresso_coffee_machine',
    'cafe_pastry_display_case',
    'wooden_cafe_counter',
    'ceramic_tip_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSubdividedSheet, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_brass', 'sage_boutique', 'midnight_barista'], 'espresso_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const registerWidth = clamp(options.registerWidth, 0.40, 0.60, 0.48);
  const hasCustomerDisplay = options.hasCustomerDisplay !== undefined ? Boolean(options.hasCustomerDisplay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, registerWidth, hasCustomerDisplay, openAmount, nightMode, scale: scaleVal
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
    espresso_brass:   { shell: '#F2E4CE', wood: '#6E4726', dark: '#363C45', metal: '#D4A24C', keyCap: '#FFF8EC', accent: '#FF9E2C', led: '#3FB950', paper: '#FBF9F4' },
    sage_boutique:    { shell: '#8AB09B', wood: '#9C6B3F', dark: '#3A434A', metal: '#C4CFD9', keyCap: '#F5F2EB', accent: '#FF6B5B', led: '#00E5FF', paper: '#FBF9F4' },
    midnight_barista: { shell: '#3B424E', wood: '#5A3A22', dark: '#252A32', metal: '#D6884B', keyCap: '#525A66', accent: '#00E5FF', led: '#00E5FF', paper: '#F3F4F6' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_brass;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = registerWidth * S;
  const bodyD = 0.42 * S;
  const footH = 0.016 * S;
  const drawerBoxH = 0.116 * S;
  const drawerBoxCenterY = footH + drawerBoxH * 0.5;
  const deckBaseY = footH + drawerBoxH - 0.008 * S;
  const consoleTopH = 0.152 * S;
  const consoleTopY = deckBaseY + consoleTopH;
  const drawerSlideMax = bodyD * 0.56;
  const drawerInnerW = bodyW - 0.056 * S;
  const drawerInnerH = drawerBoxH - 0.032 * S;
  const drawerInnerD = bodyD * 0.76;
  const screenX = -bodyW * 0.11;
  const screenPivotY = consoleTopY + 0.072 * S;
  const screenPivotZ = -bodyD * 0.13;
  const screenW = Math.max(0.22 * S, bodyW * 0.54);
  const screenH = 0.175 * S;
  const screenD = 0.030 * S;
  const printerX = bodyW * 0.29;
  const printerZ = -bodyD * 0.18;
  const poleX = -bodyW * 0.36;
  const poleZ = -bodyD * 0.35;
  const poleH = 0.175 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, drawerBoxH, drawerBoxCenterY, deckBaseY, consoleTopH, consoleTopY,
    drawerSlideMax, drawerInnerW, drawerInnerH, drawerInnerD,
    screenX, screenPivotY, screenPivotZ, screenW, screenH, screenD,
    printerX, printerZ, poleX, poleZ, poleH
  });

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.65, 2.4);

  const matShell = makeMat('mat_reg_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, clearcoat: 0.15, clearcoatRoughness: 0.35, weathering: 'none'
  });
  const matWood = makeMat('mat_reg_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matDark = makeMat('mat_reg_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_reg_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_reg_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyCap = makeMat('mat_reg_keycap', 'primary_surface', {
    color: pal.keyCap, roughness: 0.46, metalness: 0.02
  });
  const matAccentKey = makeMat('mat_reg_accent_key', 'cloth_accent', {
    color: accentHex, roughness: 0.38, metalness: 0.04
  });
  const matPaper = makeMat('mat_reg_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matBill = makeMat('mat_reg_bill', 'cloth_accent', {
    color: '#5D9B6B', roughness: 0.82, metalness: 0.0
  });
  const matCoin = makeMat('mat_reg_coin', 'metal_hardware', {
    color: '#E8B84B', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_reg_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.28, depthWrite: false
  });
  const matLed = makeMat('mat_reg_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPosScreen = makeCanvasDecal('mat_reg_pos_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#273445';
    ctx2d.fillRect(0, 0, w, 52);
    ctx2d.fillStyle = '#F2E4CE';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('CAFE POS · ORDER #042', 20, 34, w - 40);

    const rows = [
      ['1x Oat Latte', '$4.80'],
      ['1x Butter Croissant', '$3.90'],
      ['1x Matcha Cookie', '$3.20']
    ];
    ctx2d.font = '20px monospace';
    rows.forEach(([item, price], idx) => {
      const ry = 94 + idx * 42;
      ctx2d.fillStyle = '#DCE6F2';
      ctx2d.fillText(item, 24, ry, w * 0.62);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.fillText(price, w - 120, ry, 100);
      ctx2d.strokeStyle = '#2E3D50';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(20, ry + 12);
      ctx2d.lineTo(w - 20, ry + 12);
      ctx2d.stroke();
    });

    ctx2d.fillStyle = '#2E7D5B';
    ctx2d.fillRect(20, h - 78, w - 40, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('TOTAL   $11.90', 40, h - 40, w - 80);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matCustScreen = makeCanvasDecal('mat_reg_cust_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2D3C4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#4FFFB0';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('$11.90', 22, 56, w - 44);
    ctx2d.fillStyle = '#A8DADC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('THANK YOU · CAFE', 24, 92, w - 48);
  }, {
    width: 256, height: 112, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#4FFFB0', emissiveIntensity: nightMode ? 1.05 : 0.25,
    dayEmissive: '#4FFFB0', dayEmissiveIntensity: 0.25,
    nightEmissive: '#4FFFB0', nightEmissiveIntensity: 1.05
  });

  const matBadgeDecal = makeCanvasDecal('mat_reg_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 26px serif';
    ctx2d.fillText('ROAST & CO.', 28, 43, w - 56);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.35 });

  const matReceiptDecal = makeCanvasDecal('mat_reg_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF9F4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('ROAST CAFE', 34, 34, w - 68);
    ctx2d.fillRect(16, 46, w - 32, 3);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('LATTE     4.80', 18, 76, w - 36);
    ctx2d.fillText('CROISSANT 3.90', 18, 102, w - 36);
    ctx2d.fillText('COOKIE    3.20', 18, 128, w - 36);
    ctx2d.fillRect(16, 144, w - 32, 3);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('TOTAL    11.90', 18, 174, w - 36);
  }, { width: 192, height: 224, roughness: 0.86, metalness: 0.0 });

  const matNfcDecal = makeCanvasDecal('mat_reg_nfc_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    for (const r of [16, 30, 44]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.42, h * 0.5, r, -0.75, 0.75);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E6F4F1';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TAP', 24, h - 18, w - 48);
  }, {
    width: 128, height: 128, transparent: false, roughness: 0.20, metalness: 0.08,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.90 : 0.16,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.90
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_reg_shell) matByName.mat_reg_shell.color.set(p.shell);
    if (matByName.mat_reg_wood) matByName.mat_reg_wood.color.set(p.wood);
    if (matByName.mat_reg_dark) matByName.mat_reg_dark.color.set(p.dark);
    if (matByName.mat_reg_metal) matByName.mat_reg_metal.color.set(p.metal);
    if (matByName.mat_reg_keycap) matByName.mat_reg_keycap.color.set(p.keyCap);
    if (matByName.mat_reg_accent_key) matByName.mat_reg_accent_key.color.set(aHex);
    if (matByName.mat_reg_paper) matByName.mat_reg_paper.color.set(p.paper);
    if (matByName.mat_reg_led) {
      matByName.mat_reg_led.color.set(lHex);
      setDayEmissive(matByName.mat_reg_led, lHex, 0.28);
      setNightEmissive(matByName.mat_reg_led, lHex, 1.45);
    }
    if (matByName.mat_reg_pos_screen) {
      setDayEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_reg_pos_screen, '#FFFFFF', 0.95);
    }
    if (matByName.mat_reg_cust_screen) {
      setDayEmissive(matByName.mat_reg_cust_screen, '#4FFFB0', 0.25);
      setNightEmissive(matByName.mat_reg_cust_screen, '#4FFFB0', 1.05);
    }
    if (matByName.mat_reg_nfc_decal) {
      setDayEmissive(matByName.mat_reg_nfc_decal, '#00E5FF', 0.16);
      setNightEmissive(matByName.mat_reg_nfc_decal, '#00E5FF', 0.90);
    }
  });

  // 1. Rubber Feet
  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.92, L.footH * 0.65], [rFoot * 0.78, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const foot = makeMesh(`reg_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), 0, sz * (L.bodyD * 0.5 - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Cash Drawer Housing (True +Z Recessed Cavity)
  const drawerHousingGeo = makeRecessedPanel(
    L.bodyW, L.drawerBoxH, L.bodyD,
    0.022 * S, L.bodyD * 0.80, 0.010 * S,
    { upAxis: '+z' }
  );
  const drawerHousing = markNamedPart(makeMesh('drawer_housing', drawerHousingGeo, matShell));
  drawerHousing.position.set(0, L.drawerBoxCenterY, 0);
  animGroup.add(drawerHousing);
  drawerHousingGeo.dispose();

  // Lower brass corner bumpers & walnut side trim strips
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.drawerBoxH * 0.74, L.bodyD * 0.86, 0.005 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`drawer_side_trim_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWood);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), L.drawerBoxCenterY, -0.008 * S);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // 3. Articulated Sliding Cash Drawer (prismatic_slide along +Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.drawerBoxCenterY, L.bodyD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.030 * S, L.drawerBoxH - 0.018 * S, 0.024 * S, 0.008 * S, 2, smoothVal));
  const drawerFront = markNamedPart(makeMesh('drawer_front_face', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  // Brass drawer pull handle + keyhole lock
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.28, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  const handleBar = makeMesh('drawer_handle_bar', handleBarGeo, matMetal);
  handleBar.position.set(0, -0.006 * S, 0.036 * S);
  drawerOffset.add(handleBar);
  handleBarGeo.dispose();

  const handlePostGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const post = makeMesh(`drawer_handle_post_${sx > 0 ? 'l' : 'r'}`, handlePostGeo, matMetal);
    post.position.set(sx * (L.bodyW * 0.115), -0.006 * S, 0.024 * S);
    drawerOffset.add(post);
  }
  handlePostGeo.dispose();

  const rKeyLock = 0.012 * S;
  const lockGeo = makeLatheProfile([
    [0, 0], [rKeyLock, 0], [rKeyLock, 0.012 * S], [rKeyLock * 0.72, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const lockCyl = makeMesh('drawer_key_lock', lockGeo, matMetal);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(L.bodyW * 0.34, 0.002 * S, 0.014 * S);
  drawerOffset.add(lockCyl);
  lockGeo.dispose();

  mountSurfaceDecal('drawer_brand_plate', drawerFront, matBadgeDecal, [0.11 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-L.bodyW * 0.28, 0.004 * S],
    surfaceOffset: 0.0035 * S,
    parent: drawerOffset
  });

  // Upward-opening hollow cash tray inside drawer
  const trayGeo = makeRecessedPanel(
    L.drawerInnerW, L.drawerInnerH, L.drawerInnerD,
    0.012 * S, L.drawerInnerH * 0.74, 0.006 * S,
    { upAxis: '+y' }
  );
  const trayMesh = markNamedPart(makeMesh('drawer_cash_tray', trayGeo, matDark));
  trayMesh.position.set(0, -0.002 * S, -L.drawerInnerD * 0.5);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  // Interior till dividers, bills & coins
  const trayFloorY = -L.drawerInnerH * 0.24;
  const divGeo = makeRoundedBox(0.008 * S, L.drawerInnerH * 0.62, L.drawerInnerD * 0.88, 0.002 * S, 1, 2.5);
  for (const [dIdx, dx] of [-L.drawerInnerW * 0.16, L.drawerInnerW * 0.16].entries()) {
    const div = makeMesh(`till_divider_${dIdx + 1}`, divGeo, matDark);
    div.position.set(dx, trayFloorY + L.drawerInnerH * 0.31, -L.drawerInnerD * 0.5);
    drawerOffset.add(div);
  }
  divGeo.dispose();

  const billW = L.drawerInnerW * 0.24;
  const billD = L.drawerInnerD * 0.38;
  const billGeo = makeRoundedBox(billW, 0.016 * S, billD, 0.002 * S, 1, 2.5);
  for (const [bIdx, bx] of [-L.drawerInnerW * 0.31, 0, L.drawerInnerW * 0.31].entries()) {
    const bill = makeMesh(`till_bill_stack_${bIdx + 1}`, billGeo, matBill);
    bill.position.set(bx, trayFloorY + 0.008 * S, -L.drawerInnerD * 0.68);
    bill.rotation.y = (rand() - 0.5) * 0.08;
    drawerOffset.add(bill);
  }
  billGeo.dispose();

  const rCoin = 0.016 * S;
  const coinGeo = makeLatheProfile([
    [0, 0], [rCoin, 0], [rCoin, 0.022 * S], [rCoin * 0.92, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const [cIdx, cx] of [-L.drawerInnerW * 0.28, 0, L.drawerInnerW * 0.28].entries()) {
    const coinStack = makeMesh(`till_coin_stack_${cIdx + 1}`, coinGeo, matCoin);
    coinStack.position.set(cx, trayFloorY, -L.drawerInnerD * 0.24);
    drawerOffset.add(coinStack);
  }
  coinGeo.dispose();

  // 4. Upper Sloped POS Console Body (G2 Beveled Wedge Extrusion along X)
  const wedgePts = [
    [-L.bodyD * 0.47, 0],
    [L.bodyD * 0.44, 0],
    [L.bodyD * 0.44, 0.044 * S],
    [0.02 * S, 0.114 * S],
    [-0.04 * S, L.consoleTopH],
    [-L.bodyD * 0.47, L.consoleTopH]
  ];
  const consoleW = L.bodyW - 0.028 * S;
  const consoleGeo = makeBeveledExtrude(wedgePts, consoleW, 0.012 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    cornerSegments: 4,
    bevelSegments: 2
  });
  const consoleBody = markNamedPart(makeMesh('register_console_body', consoleGeo, matShell));
  consoleBody.position.set(0, L.deckBaseY, 0);
  animGroup.add(consoleBody);
  consoleGeo.dispose();

  // Wooden Side Cheeks (60-30-10 warm boutique contrast)
  const cheekPts = [
    [-L.bodyD * 0.44, 0.008 * S],
    [L.bodyD * 0.41, 0.008 * S],
    [L.bodyD * 0.41, 0.040 * S],
    [0.01 * S, 0.106 * S],
    [-0.04 * S, L.consoleTopH - 0.008 * S],
    [-L.bodyD * 0.44, L.consoleTopH - 0.008 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.016 * S, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.012 * S,
    cornerSegments: 3,
    bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`console_wood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood);
    cheek.position.set(sx * (consoleW * 0.5 + 0.005 * S), L.deckBaseY, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 5. Slanted Tactile Keypad Bay
  const keypadSlope = Math.atan2(0.068 * S, L.bodyD * 0.42 - 0.02 * S);
  const keypadGroup = makeGroup('keypad_bay_group');
  keypadGroup.position.set(-L.bodyW * 0.03, L.deckBaseY + 0.082 * S, L.bodyD * 0.225);
  keypadGroup.rotation.x = keypadSlope;
  animGroup.add(keypadGroup);

  const kpW = L.bodyW * 0.76;
  const kpD = 0.132 * S;
  const kpBezelGeo = makeRecessedPanel(kpW, 0.018 * S, kpD, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+y' });
  const kpBezel = markNamedPart(makeMesh('keypad_bezel', kpBezelGeo, matDark));
  keypadGroup.add(kpBezel);
  kpBezelGeo.dispose();

  const keyCols = 4;
  const keyRows = 3;
  const keyPitchX = (kpW - 0.088 * S) / keyCols;
  const keyPitchZ = (kpD - 0.034 * S) / keyRows;
  const keyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyPitchX * 0.78, 0.016 * S, keyPitchZ * 0.74, 0.004 * S, 1, 2.4));
  for (let r = 0; r < keyRows; r++) {
    for (let c = 0; c < keyCols; c++) {
      const kx = -kpW * 0.5 + 0.026 * S + (c + 0.5) * keyPitchX;
      const kz = -kpD * 0.5 + 0.017 * S + (r + 0.5) * keyPitchZ;
      const keyMesh = makeMesh(`reg_key_${r}_${c}`, keyCapGeo, matKeyCap);
      keyMesh.position.set(kx, 0.008 * S, kz);
      keypadGroup.add(keyMesh);
    }
  }
  keyCapGeo.dispose();

  // Oversized Focal PAY / TOTAL Keycap
  const payKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.020 * S, kpD * 0.68, 0.006 * S, 1, 2.4));
  const payKey = markNamedPart(makeMesh('reg_pay_key', payKeyGeo, matAccentKey));
  payKey.position.set(kpW * 0.5 - 0.038 * S, 0.010 * S, 0);
  keypadGroup.add(payKey);
  payKeyGeo.dispose();

  // 6. Tilting Main POS Touchscreen (screen_pivot)
  const standBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.075 * S, 0.006 * S, 1, smoothVal));
  const standBase = makeMesh('screen_stand_base', standBaseGeo, matMetal);
  standBase.position.set(L.screenX, L.consoleTopY + 0.006 * S, L.screenPivotZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const standNeck = makeStrutBetween(
    'screen_stand_neck',
    [L.screenX, L.consoleTopY + 0.006 * S, L.screenPivotZ],
    [L.screenX, L.screenPivotY + 0.006 * S, L.screenPivotZ],
    [0.018 * S, 0.015 * S],
    matMetal,
    { embed: 0.008 * S, radialSeg: 12, parent: animGroup }
  );
  markNamedPart(standNeck);

  const screenPivot = markNamedPart(mountPivotAtLocal('screen_pivot', animGroup, [L.screenX, L.screenPivotY, L.screenPivotZ], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 35] }
  }));
  const screenOffset = makeOffsetGroup(screenPivot, 'screen_tilt_offset', { rot: [-0.20, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.018 * S, -0.028 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const hingeKnuckle = makeMesh('screen_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  screenOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const screenHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW, L.screenH, L.screenD, 0.012 * S, 2, smoothVal));
  const screenHousing = markNamedPart(makeMesh('pos_screen_housing', screenHousingGeo, matDark));
  screenHousing.position.set(0, L.screenH * 0.42, 0.016 * S);
  screenOffset.add(screenHousing);
  screenHousingGeo.dispose();

  const screenRimGeo = makeRoundedBox(L.screenW + 0.008 * S, L.screenH + 0.008 * S, L.screenD * 0.55, 0.012 * S, 2, smoothVal);
  const screenRim = makeMesh('pos_screen_trim', screenRimGeo, matMetal);
  screenRim.position.set(0, L.screenH * 0.42, 0.010 * S);
  screenOffset.add(screenRim);
  screenRimGeo.dispose();

  mountSurfaceDecal('pos_screen_ui', screenHousing, matPosScreen, [L.screenW * 0.88, L.screenH * 0.82], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: screenOffset
  });

  const screenGlassGeo = makeRoundedBox(L.screenW * 0.90, L.screenH * 0.84, 0.003 * S, 0.001 * S, 1, 2.5);
  const screenGlass = makeMesh('pos_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenH * 0.42, 0.016 * S + L.screenD * 0.5 + 0.005 * S);
  screenOffset.add(screenGlass);
  screenGlassGeo.dispose();

  // Rear of screen detail (back_34 polish)
  const screenRearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.screenW * 0.42, 0.026 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const screenRearBadge = makeMesh('pos_screen_rear_badge', screenRearBadgeGeo, matMetal);
  screenRearBadge.position.set(0, L.screenH * 0.56, 0.016 * S - L.screenD * 0.5 - 0.003 * S);
  screenOffset.add(screenRearBadge);
  screenRearBadgeGeo.dispose();

  // 7. Integrated Thermal Receipt Printer & Curled Paper Receipt
  const printerW = L.bodyW * 0.27;
  const printerH = 0.068 * S;
  const printerD = 0.135 * S;
  const printerGeo = bakeConvexEdgeHighlight(makeRoundedBox(printerW, printerH, printerD, 0.014 * S, 2, smoothVal));
  const printerMesh = markNamedPart(makeMesh('receipt_printer_housing', printerGeo, matShell));
  printerMesh.position.set(L.printerX, L.consoleTopY + printerH * 0.42, L.printerZ);
  animGroup.add(printerMesh);
  printerGeo.dispose();

  const slotGeo = makeRoundedBox(printerW * 0.72, 0.010 * S, 0.018 * S, 0.002 * S, 1, 2.5);
  const paperSlot = makeMesh('receipt_paper_slot', slotGeo, matDark);
  paperSlot.position.set(L.printerX, L.consoleTopY + printerH * 0.88, L.printerZ + 0.018 * S);
  animGroup.add(paperSlot);
  slotGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(printerW * 0.74, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5));
  const tearBar = makeMesh('receipt_tear_bar', tearBarGeo, matMetal);
  tearBar.position.set(L.printerX, L.consoleTopY + printerH * 0.94, L.printerZ + 0.028 * S);
  animGroup.add(tearBar);
  tearBarGeo.dispose();

  const printerLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const printerLed = makeMesh('printer_status_led', printerLedGeo, matLed, false);
  printerLed.position.set(L.printerX + printerW * 0.34, L.consoleTopY + printerH * 0.62, L.printerZ + printerD * 0.5 - 0.002 * S);
  animGroup.add(printerLed);
  printerLedGeo.dispose();

  // Curled thermal paper receipt emerging from slot
  const receiptGeo = makeSubdividedSheet(printerW * 0.58, 0.088 * S, 0.0025 * S, {
    segX: 4, segY: 8, curveZ: 0.026 * S, slopeZ: 0.012 * S, centered: false
  });
  const receiptMesh = markNamedPart(makeMesh('receipt_paper_curl', receiptGeo, matReceiptDecal));
  receiptMesh.position.set(L.printerX, L.consoleTopY + printerH * 0.84, L.printerZ + 0.018 * S);
  receiptMesh.rotation.x = 0.14;
  animGroup.add(receiptMesh);
  receiptGeo.dispose();

  // Top-right shallow coin/pen tray (top_down polish)
  const coinTrayGeo = makeRecessedPanel(L.bodyW * 0.26, 0.014 * S, 0.072 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '+y' });
  const coinTray = makeMesh('top_coin_tray', coinTrayGeo, matDark);
  coinTray.position.set(L.printerX, L.consoleTopY + 0.003 * S, -0.012 * S);
  animGroup.add(coinTray);
  coinTrayGeo.dispose();

  // 8. Optional Customer Pole Display & Side NFC Card Reader (hasCustomerDisplay structure knob)
  if (hasCustomerDisplay) {
    const rPole = 0.011 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [rPole * 2.1, 0], [rPole * 2.0, 0.014 * S], [rPole, 0.022 * S],
      [rPole, L.poleH], [rPole * 1.35, L.poleH + 0.012 * S], [0, L.poleH + 0.012 * S]
    ], 14);
    const poleMesh = markNamedPart(makeMesh('customer_display_pole', poleGeo, matMetal));
    poleMesh.position.set(L.poleX, L.consoleTopY - 0.008 * S, L.poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const custW = 0.145 * S;
    const custH = 0.068 * S;
    const custD = 0.032 * S;
    const custBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(custW, custH, custD, 0.009 * S, 2, smoothVal));
    const custBox = markNamedPart(makeMesh('customer_display_head', custBoxGeo, matDark));
    custBox.position.set(L.poleX, L.consoleTopY + L.poleH + custH * 0.42, L.poleZ);
    animGroup.add(custBox);
    custBoxGeo.dispose();

    mountSurfaceDecal('customer_display_ui', custBox, matCustScreen, [custW * 0.86, custH * 0.78], {
      face: '-z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    // Side NFC Tap-to-Pay Card Reader (asymmetric focal accent)
    const nfcX = L.bodyW * 0.5 + 0.032 * S;
    const nfcY = L.deckBaseY + 0.088 * S;
    const nfcZ = L.bodyD * 0.14;
    makeStrutBetween(
      'nfc_mount_arm',
      [L.bodyW * 0.5 - 0.015 * S, nfcY - 0.018 * S, nfcZ],
      [nfcX, nfcY, nfcZ],
      [0.010 * S, 0.009 * S],
      matMetal,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );

    const nfcGroup = makeGroup('nfc_reader_group');
    nfcGroup.position.set(nfcX, nfcY, nfcZ);
    nfcGroup.rotation.set(0.38, 0.25, -0.18);
    animGroup.add(nfcGroup);

    const nfcPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, smoothVal));
    const nfcPad = markNamedPart(makeMesh('nfc_card_reader', nfcPadGeo, matDark));
    nfcGroup.add(nfcPad);
    nfcPadGeo.dispose();

    mountSurfaceDecal('nfc_tap_icon', nfcPad, matNfcDecal, [0.050 * S, 0.056 * S], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: nfcGroup
    });

    const nfcLedGeo = makeRoundedBox(0.038 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const nfcLed = makeMesh('nfc_status_strip', nfcLedGeo, matLed, false);
    nfcLed.position.set(0, 0.012 * S, -0.034 * S);
    nfcGroup.add(nfcLed);
    nfcLedGeo.dispose();
  }

  // 9. Rear Service Bay, Louvers & Power Cable (back_34 Polish)
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.56, 0.072 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.deckBaseY + 0.078 * S, -L.bodyD * 0.47 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const powerSwitchGeo = makeRoundedBox(0.022 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const powerSwitch = makeMesh('rear_power_switch', powerSwitchGeo, matAccentKey);
  powerSwitch.position.set(-L.bodyW * 0.18, L.deckBaseY + 0.078 * S, -L.bodyD * 0.47 - 0.006 * S);
  animGroup.add(powerSwitch);
  powerSwitchGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.24, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matMetal);
    fin.position.set(L.bodyW * 0.10, L.deckBaseY + 0.056 * S + i * 0.015 * S, -L.bodyD * 0.47 - 0.005 * S);
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const rCable = 0.007 * S;
  const cableGeo = makeTaperedTube([
    [-L.bodyW * 0.08, L.deckBaseY + 0.068 * S, -L.bodyD * 0.45],
    [-L.bodyW * 0.08, L.deckBaseY + 0.052 * S, -L.bodyD * 0.52],
    [-L.bodyW * 0.14, L.footH + 0.024 * S, -L.bodyD * 0.53],
    [-L.bodyW * 0.22, L.footH + 0.009 * S, -L.bodyD * 0.49]
  ], rCable, 12, 8);
  const cableMesh = makeMesh('rear_power_cable', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 10. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.012 * S, -L.drawerInnerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [L.printerX, L.consoleTopY + 0.010 * S, -0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.095 * S, 0, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_register_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(screenOffset, {
    name: 'col_register_screen',
    type: 'box',
    parentNode: screenOffset,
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