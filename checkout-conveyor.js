// Asset: checkout_conveyor | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'checkout_conveyor',
  name: 'Retail Checkout Conveyor',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['retail', 'supermarket', 'checkout', 'conveyor', 'counter', 'pos', 'shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the rubber conveyor belt for placing grocery items and baskets',
    slot_1: 'Flush barcode scanner bed for active item scanning',
    slot_2: 'Stainless steel bagging chute for packed grocery bags',
    interior_socket: 'Inside the sliding cash register drawer for bills and coins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'supermarket_green',
      options: ['supermarket_green', 'express_navy', 'organic_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.70,
      max: 2.50,
      step: 0.10
    },
    hasLaneLight: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Supermarket Lane 04',
      values: { colorway: 'supermarket_green', accentColor: '', widthSpan: 2.10, hasLaneLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Lane',
      values: { colorway: 'express_navy', accentColor: '', widthSpan: 1.70, hasLaneLight: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Organic Checkout',
      values: { colorway: 'organic_oak', accentColor: '', widthSpan: 2.50, hasLaneLight: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Late Night Express',
      values: { colorway: 'express_navy', accentColor: '#00E5FF', widthSpan: 2.20, hasLaneLight: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Market Counter',
      values: { colorway: 'organic_oak', accentColor: '#FF9E2C', widthSpan: 2.00, hasLaneLight: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'shopping_cart',
    'grocery_shelving_unit',
    'self_checkout_kiosk',
    'price_scanner_gun'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['supermarket_green', 'express_navy', 'organic_oak'], 'supermarket_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.70, 2.50, 2.10);
  const hasLaneLight = options.hasLaneLight !== undefined ? Boolean(options.hasLaneLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasLaneLight, openAmount, nightMode, scale: S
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
    supermarket_green: { body: '#F0F3F5', trim: '#2E343D', accent: '#2E8B57', steel: '#C0CCD8', belt: '#2B3038', glow: '#00E5FF' },
    express_navy:      { body: '#E5EAF0', trim: '#252B34', accent: '#2F6FD6', steel: '#B8C4D0', belt: '#282D35', glow: '#38BDF8' },
    organic_oak:       { body: '#B98758', trim: '#3B342E', accent: '#C95A3B', steel: '#C2C9D1', belt: '#2F3237', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.supermarket_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const counterW = widthSpan * S;
  const counterH = 0.82 * S;
  const counterD = 0.84 * S;
  const plinthH = 0.095 * S;
  const topThick = 0.058 * S;
  const bodyH = counterH - plinthH - topThick;
  const beltW = counterW * 0.54;
  const beltD = counterD * 0.56;
  const beltCenterX = -counterW * 0.5 + beltW * 0.5 + 0.075 * S;
  const beltCenterZ = -0.02 * S;
  const scannerW = 0.34 * S;
  const scannerX = beltCenterX + beltW * 0.5 + 0.045 * S + scannerW * 0.5;
  const bagStartX = scannerX + scannerW * 0.5 + 0.035 * S;
  const bagEndX = counterW * 0.5 - 0.045 * S;
  const bagW = Math.max(0.28 * S, bagEndX - bagStartX);
  const bagCenterX = bagStartX + bagW * 0.5;
  const drawerW = 0.42 * S;
  const drawerH = 0.115 * S;
  const drawerD = 0.38 * S;
  const drawerStroke = 0.28 * S;
  const drawerY = counterH - topThick - drawerH * 0.5 - 0.038 * S;
  const rRoller = 0.024 * S;
  const rPole = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, counterW, counterH, counterD, plinthH, topThick, bodyH,
    beltW, beltD, beltCenterX, beltCenterZ,
    scannerW, scannerX, bagStartX, bagEndX, bagW, bagCenterX,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    rRoller, rPole, smooth
  });

  const isWood = colorway === 'organic_oak';
  const matBody = makeMat('mat_checkout_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.72 : 0.44,
    metalness: isWood ? 0.02 : 0.06,
    microKind: isWood ? 'wood' : 'panel_lines'
  });
  const matTrim = makeMat('mat_checkout_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.06, microKind: 'rubber'
  });
  const matBelt = makeMat('mat_checkout_belt', 'secondary_trim', {
    color: pal.belt, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_checkout_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matAccent = makeMat('mat_checkout_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.48, metalness: 0.05
  });
  const matGlass = makeMat('mat_checkout_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_checkout_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLaser = makeMat('mat_scanner_laser', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.12, metalness: 0.05,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.40 : 0.45,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.40
  });
  const matPaper = makeMat('mat_receipt_paper', 'primary_surface', {
    color: '#FFFDF8', roughness: 0.84, metalness: 0.0
  });

  const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LANE 04  •  POS READY', 26, 44, w - 52);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('01 ORGANIC MILK 1L       $4.50', 26, 98, w - 52);
    ctx2d.fillText('02 SOURDOUGH LOAF        $5.80', 26, 132, w - 52);
    ctx2d.fillText('03 FRESH APPLES 1KG      $6.20', 26, 166, w - 52);
    ctx2d.fillText('04 ARABICA COFFEE       $12.40', 26, 200, w - 52);
    ctx2d.fillStyle = '#10B981';
    ctx2d.fillRect(14, h - 78, w - 28, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TOTAL:  $28.90', 30, h - 35, w - 60);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: '#D6F2FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#D6F2FF', nightEmissiveIntensity: 1.15
  });

  const matLaneSign = makeCanvasDecal('mat_lane_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111827';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#10B981';
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPEN', w * 0.5, 62, w - 64);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.fillText('04', w * 0.5, 196, w - 52);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.fillText('EXPRESS CHECKOUT', w * 0.5, 232, w - 52);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.20, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#E0F7FF', nightEmissiveIntensity: 1.25
  });

  const matDividerDecal = makeCanvasDecal('mat_divider_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEXT CUSTOMER', w * 0.5, h * 0.66, w - 24);
  }, { width: 256, height: 64, transparent: false, roughness: 0.42, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.supermarket_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_checkout_body) matByName.mat_checkout_body.color.set(p.body);
    if (matByName.mat_checkout_trim) matByName.mat_checkout_trim.color.set(p.trim);
    if (matByName.mat_checkout_accent) matByName.mat_checkout_accent.color.set(p.accent);
    if (matByName.mat_checkout_steel) matByName.mat_checkout_steel.color.set(p.steel);
    if (matByName.mat_checkout_belt) matByName.mat_checkout_belt.color.set(p.belt);
    if (matByName.mat_checkout_glow) {
      matByName.mat_checkout_glow.color.set(gHex);
      setDayEmissive(matByName.mat_checkout_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_checkout_glow, gHex, 1.45);
    }
    if (matByName.mat_scanner_laser) {
      setDayEmissive(matByName.mat_scanner_laser, '#FF3B4E', 0.45);
      setNightEmissive(matByName.mat_scanner_laser, '#FF3B4E', 1.40);
    }
    if (matByName.mat_pos_screen_decal) {
      setDayEmissive(matByName.mat_pos_screen_decal, '#D6F2FF', 0.35);
      setNightEmissive(matByName.mat_pos_screen_decal, '#D6F2FF', 1.15);
    }
    if (matByName.mat_lane_sign_decal) {
      setDayEmissive(matByName.mat_lane_sign_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_lane_sign_decal, '#E0F7FF', 1.25);
    }
  });

  const mainGroup = makeGroup('counter_chassis_group');
  animGroup.add(mainGroup);

  // 1. Primary Massing: Recessed Kickplate Plinth, Main Cabinet Body, Countertop Deck
  const plinthGeo = makeRoundedBox(L.counterW - 0.08 * S, L.plinthH, L.counterD - 0.09 * S, 0.014 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('checkout_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  mainGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(L.counterW - 0.02 * S, L.bodyH + 0.016 * S, L.counterD - 0.03 * S, 0.022 * S, 2, L.smooth);
  const bodyMesh = markNamedPart(makeMesh('checkout_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  mainGroup.add(bodyMesh);
  bodyGeo.dispose();

  const topDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.topThick, L.counterD, 0.016 * S, 2, L.smooth));
  const topDeck = markNamedPart(makeMesh('checkout_countertop', topDeckGeo, matSteel));
  topDeck.position.set(0, L.counterH - L.topThick * 0.5, 0);
  mainGroup.add(topDeck);
  topDeckGeo.dispose();

  // Brand Accent Stripe & Lower Protective Bumper Rails (Front +Z and Rear -Z)
  const stripeGeo = makeRoundedBox(L.counterW - 0.004 * S, 0.075 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.012 * S, 0.042 * S, 0.028 * S, 0.010 * S, 2, 2.4));
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const stripe = makeMesh(`checkout_brand_stripe_${tag}`, stripeGeo, matAccent);
    stripe.position.set(0, L.plinthH + L.bodyH * 0.72, sz * (L.counterD * 0.5 - 0.010 * S));
    const bumper = makeMesh(`checkout_bumper_${tag}`, bumperGeo, matTrim);
    bumper.position.set(0, L.plinthH + 0.055 * S, sz * (L.counterD * 0.5 - 0.004 * S));
    mainGroup.add(stripe, bumper);
  }
  stripeGeo.dispose();
  bumperGeo.dispose();

  // 2. Conveyor Belt Trough, Matte Rubber Belt, Ribs, Drive Rollers & Side Guard Rails
  const troughGeo = makeRecessedPanel(L.beltW + 0.04 * S, 0.036 * S, L.beltD + 0.04 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('conveyor_trough', troughGeo, matTrim));
  troughMesh.position.set(L.beltCenterX, L.counterH - 0.004 * S, L.beltCenterZ);
  mainGroup.add(troughMesh);
  troughGeo.dispose();

  const beltGeo = makeRoundedBox(L.beltW, 0.024 * S, L.beltD, 0.008 * S, 2, 2.4);
  const beltMesh = markNamedPart(makeMesh('conveyor_belt_surface', beltGeo, matBelt));
  beltMesh.position.set(L.beltCenterX, L.counterH + 0.004 * S, L.beltCenterZ);
  mainGroup.add(beltMesh);
  beltGeo.dispose();

  const cleatCount = 10;
  const cleatGeo = makeRoundedBox(0.014 * S, 0.006 * S, L.beltD - 0.03 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < cleatCount; i++) {
    const t = (i + 0.5) / cleatCount - 0.5;
    const cleat = makeMesh(`conveyor_cleat_${i + 1}`, cleatGeo, matTrim);
    cleat.position.set(L.beltCenterX + t * (L.beltW - 0.08 * S), L.counterH + 0.016 * S, L.beltCenterZ);
    mainGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rollerGeo = makeLatheProfile([
    [0, -L.beltD * 0.5],
    [L.rRoller, -L.beltD * 0.5],
    [L.rRoller, L.beltD * 0.5],
    [0, L.beltD * 0.5]
  ], 14);
  for (const [rTag, rx] of [['infeed', L.beltCenterX - L.beltW * 0.5], ['outfeed', L.beltCenterX + L.beltW * 0.5]]) {
    const roller = markNamedPart(makeMesh(`conveyor_roller_${rTag}`, rollerGeo, matSteel));
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(rx, L.counterH + 0.002 * S, L.beltCenterZ);
    mainGroup.add(roller);
  }
  rollerGeo.dispose();

  const guardRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltW + 0.06 * S, 0.032 * S, 0.026 * S, 0.008 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`conveyor_guard_rail_${sz > 0 ? 'f' : 'b'}`, guardRailGeo, matSteel);
    rail.position.set(L.beltCenterX, L.counterH + 0.018 * S, L.beltCenterZ + sz * (L.beltD * 0.5 + 0.024 * S));
    mainGroup.add(rail);
  }
  guardRailGeo.dispose();

  // Next Customer Divider Bar resting cleanly on the conveyor belt
  const dividerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0], [0.024 * S, 0], [0.016 * S, 0.038 * S], [-0.016 * S, 0.038 * S]],
    L.beltD * 0.72, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const dividerMesh = markNamedPart(makeMesh('next_customer_divider', dividerGeo, matAccent));
  dividerMesh.position.set(L.beltCenterX - L.beltW * 0.16, L.counterH + 0.015 * S, L.beltCenterZ);
  mainGroup.add(dividerMesh);
  dividerGeo.dispose();
  mountSurfaceDecal('divider_label_decal', dividerMesh, matDividerDecal, [L.beltD * 0.56, 0.024 * S], {
    face: '+x',
    surfaceOffset: 0.004 * S,
    parent: mainGroup
  });

  // 3. Barcode Scanner & Scale Bed with Recessed Laser Emitter + Glass Window
  const scannerHousingGeo = makeRecessedPanel(L.scannerW, 0.032 * S, 0.36 * S, 0.026 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' });
  const scannerBed = markNamedPart(makeMesh('barcode_scanner_bed', scannerHousingGeo, matTrim));
  scannerBed.position.set(L.scannerX, L.counterH + 0.004 * S, 0);
  mainGroup.add(scannerBed);
  scannerHousingGeo.dispose();

  const laserBarGeo = makeRoundedBox(L.scannerW * 0.56, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  const laserBar = makeMesh('scanner_laser_bar', laserBarGeo, matLaser, false);
  laserBar.position.set(L.scannerX, L.counterH + 0.008 * S, 0);
  const laserCross = makeMesh('scanner_laser_cross', laserBarGeo, matLaser, false);
  laserCross.rotation.y = Math.PI * 0.5;
  laserCross.position.set(L.scannerX, L.counterH + 0.008 * S, 0);
  mainGroup.add(laserBar, laserCross);
  laserBarGeo.dispose();

  const scanGlassGeo = makeRoundedBox(L.scannerW - 0.056 * S, 0.006 * S, 0.30 * S, 0.002 * S, 1, 2.6);
  const scanGlass = makeMesh('scanner_glass_window', scanGlassGeo, matGlass, false);
  scanGlass.position.set(L.scannerX, L.counterH + 0.018 * S, 0);
  mainGroup.add(scanGlass);
  scanGlassGeo.dispose();

  // Vertical Scanner Hood behind the bed (-Z side)
  const scanTowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scannerW * 0.92, 0.19 * S, 0.11 * S, 0.016 * S, 2, L.smooth));
  const scanTower = markNamedPart(makeMesh('scanner_vertical_hood', scanTowerGeo, matTrim));
  scanTower.position.set(L.scannerX, L.counterH + 0.095 * S, -0.25 * S);
  mainGroup.add(scanTower);
  scanTowerGeo.dispose();

  const towerGlassGeo = makeRoundedBox(L.scannerW * 0.66, 0.11 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const towerGlass = makeMesh('scanner_hood_glass', towerGlassGeo, matGlass, false);
  towerGlass.position.set(L.scannerX, L.counterH + 0.105 * S, -0.192 * S);
  mainGroup.add(towerGlass);
  towerGlassGeo.dispose();

  // 4. Articulated POS Touchscreen Terminal (pos_screen_pivot) + Card PIN Pad + Receipt Printer
  const posBaseX = L.scannerX + 0.05 * S;
  const posBaseZ = 0.24 * S;
  const posPedestalGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.058 * S, 0.022 * S], [0.022 * S, 0.032 * S], [0.020 * S, 0.22 * S], [0, 0.22 * S]
  ], 14);
  const posPedestal = markNamedPart(makeMesh('pos_stand_post', posPedestalGeo, matSteel));
  posPedestal.position.set(posBaseX, L.counterH - 0.006 * S, posBaseZ);
  mainGroup.add(posPedestal);
  posPedestalGeo.dispose();

  const posPivot = markNamedPart(mountPivotAtLocal('pos_screen_pivot', animGroup, [posBaseX, L.counterH + 0.22 * S, posBaseZ], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] }
  }));
  const posOffset = makeOffsetGroup(posPivot, 'pos_screen_offset', { rot: [-0.22, 0, 0] });

  const posFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.21 * S, 0.036 * S, 0.014 * S, 2, L.smooth));
  const posFrame = markNamedPart(makeMesh('pos_monitor_frame', posFrameGeo, matTrim));
  posFrame.position.set(0, 0.06 * S, 0);
  posOffset.add(posFrame);
  posFrameGeo.dispose();

  mountSurfaceDecal('pos_screen_face', posFrame, matPosScreen, [0.275 * S, 0.172 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: posOffset
  });

  const posStatusStrip = makeMesh('pos_status_led', makeRoundedBox(0.14 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlow, false);
  posStatusStrip.position.set(0, 0.168 * S, 0.006 * S);
  posOffset.add(posStatusStrip);

  // Card Payment PIN Pad angled toward customer
  const pinX = L.scannerX - 0.14 * S;
  const pinZ = 0.26 * S;
  makeStrutBetween('pinpad_arm', [pinX, L.counterH - 0.006 * S, pinZ], [pinX, L.counterH + 0.10 * S, pinZ + 0.02 * S], 0.014 * S, matSteel, { parent: mainGroup });
  const pinBodyGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.135 * S, 0.008 * S, 2, 2.4);
  const pinBody = markNamedPart(makeMesh('card_pin_pad', pinBodyGeo, matTrim));
  pinBody.position.set(pinX, L.counterH + 0.112 * S, pinZ + 0.025 * S);
  pinBody.rotation.x = 0.42;
  mainGroup.add(pinBody);
  pinBodyGeo.dispose();

  // Thermal Receipt Printer with curled receipt paper
  const prtX = L.scannerX + 0.21 * S;
  const prtZ = -0.22 * S;
  const prtGeo = makeRoundedBox(0.13 * S, 0.115 * S, 0.15 * S, 0.012 * S, 2, L.smooth);
  const prtMesh = markNamedPart(makeMesh('receipt_printer', prtGeo, matTrim));
  prtMesh.position.set(prtX, L.counterH + 0.056 * S, prtZ);
  const receiptStub = makeMesh('receipt_paper_stub', makeRoundedBox(0.068 * S, 0.055 * S, 0.005 * S, 0.002 * S, 1, 2.4), matPaper);
  receiptStub.position.set(prtX, L.counterH + 0.132 * S, prtZ + 0.015 * S);
  receiptStub.rotation.x = 0.28;
  mainGroup.add(prtMesh, receiptStub);
  prtGeo.dispose();

  // 5. Bagging Chute & Stainless Bag-Rack Hooks (+X end)
  const chuteGeo = makeRecessedPanel(L.bagW, 0.044 * S, L.counterD - 0.14 * S, 0.024 * S, 0.028 * S, 0.006 * S, { upAxis: '+y' });
  const chuteMesh = markNamedPart(makeMesh('bagging_chute_deck', chuteGeo, matSteel));
  chuteMesh.position.set(L.bagCenterX, L.counterH - 0.002 * S, 0);
  mainGroup.add(chuteMesh);
  chuteGeo.dispose();

  for (const sz of [-1, 1]) {
    const rackZ = sz * 0.16 * S;
    makeStrutBetween(`bag_rack_post_${sz > 0 ? 'f' : 'b'}`,
      [L.bagEndX - 0.04 * S, L.counterH - 0.008 * S, rackZ],
      [L.bagEndX - 0.04 * S, L.counterH + 0.26 * S, rackZ],
      0.011 * S, matSteel, { parent: mainGroup });
  }
  makeStrutBetween('bag_rack_crossbar',
    [L.bagEndX - 0.04 * S, L.counterH + 0.25 * S, -0.17 * S],
    [L.bagEndX - 0.04 * S, L.counterH + 0.25 * S, 0.17 * S],
    0.011 * S, matSteel, { parent: mainGroup });

  // 6. Sliding Cash Register Drawer (drawer_cash_pivot — prismatic_slide along +Z)
  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.036 * S, 0.05 * S, 0.020 * S, 0.032 * S, 0.005 * S, { upAxis: '+z' });
  const drawerBay = makeMesh('cash_drawer_bay_frame', drawerBayGeo, matTrim);
  drawerBay.position.set(L.scannerX, L.drawerY, L.counterD * 0.5 - 0.018 * S);
  mainGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.scannerX, L.drawerY, L.counterD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cash_drawer_tray', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  // Internal bill & coin compartment dividers inside the upward-opening tray
  const billDivGeo = makeRoundedBox(0.010 * S, L.drawerH * 0.62, L.drawerD - 0.05 * S, 0.002 * S, 1, 2.5);
  for (const dx of [-0.11 * S, 0, 0.11 * S]) {
    const div = makeMesh(`cash_drawer_divider_${dx < 0 ? 'l' : dx > 0 ? 'r' : 'c'}`, billDivGeo, matSteel);
    div.position.set(dx, -0.006 * S, -L.drawerD * 0.5);
    drawerOff.add(div);
  }
  billDivGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const drawerFront = makeMesh('cash_drawer_front', drawerFrontGeo, matSteel);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerHandle = makeMesh('cash_drawer_handle', makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6), matTrim);
  drawerHandle.position.set(0, 0.006 * S, 0.024 * S);
  const drawerLock = makeMesh('cash_drawer_keylock', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.010 * S, 10), matAccent);
  drawerLock.rotation.x = Math.PI * 0.5;
  drawerLock.position.set(L.drawerW * 0.36, 0.006 * S, 0.021 * S);
  drawerOff.add(drawerFront, drawerHandle, drawerLock);
  drawerFrontGeo.dispose();

  // 7. Rear Service Paneling, Louvered Motor Vents & Impulse Front Rack (Back-3/4 Polish)
  const rearDoorGeo = makeRecessedPanel(L.counterW * 0.36, L.bodyH * 0.64, 0.026 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  for (const [tag, rx] of [['left', -L.counterW * 0.24], ['right', L.counterW * 0.24]]) {
    const rPanel = makeMesh(`rear_service_panel_${tag}`, rearDoorGeo, matBody);
    rPanel.position.set(rx, L.plinthH + L.bodyH * 0.40, -L.counterD * 0.5 + 0.010 * S);
    mainGroup.add(rPanel);
  }
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(0.28 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`motor_vent_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(-L.counterW * 0.24, L.plinthH + 0.16 * S + i * 0.032 * S, -L.counterD * 0.5 + 0.002 * S);
    mainGroup.add(slat);
  }
  louverGeo.dispose();

  // Front-left compact impulse shelf rack (adds rich retail asymmetry)
  const rackW = 0.44 * S;
  const rackX = -L.counterW * 0.28;
  const rackShelfGeo = makeRecessedPanel(rackW, 0.032 * S, 0.12 * S, 0.012 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' });
  for (const [tier, ry] of [[1, L.plinthH + 0.24 * S], [2, L.plinthH + 0.44 * S]]) {
    const shelf = makeMesh(`impulse_rack_tier_${tier}`, rackShelfGeo, matSteel);
    shelf.position.set(rackX, ry, L.counterD * 0.5 + 0.045 * S);
    mainGroup.add(shelf);
  }
  rackShelfGeo.dispose();

  // 8. Optional Tall Illuminated Lane Number Pylon (hasLaneLight structure knob)
  let laneGroup = null;
  if (hasLaneLight) {
    laneGroup = makeGroup('lane_light_pylon_group');
    animGroup.add(laneGroup);

    const poleX = L.bagEndX - 0.06 * S;
    const poleZ = -L.counterD * 0.5 + 0.11 * S;
    const poleH = 1.08 * S;

    const poleGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.056 * S, 0.028 * S], [L.rPole, 0.045 * S], [L.rPole * 0.88, poleH], [0, poleH]
    ], 14);
    const poleMesh = markNamedPart(makeMesh('lane_light_pole', poleGeo, matSteel));
    poleMesh.position.set(poleX, L.counterH - 0.008 * S, poleZ);
    laneGroup.add(poleMesh);
    poleGeo.dispose();

    const signBoxY = L.counterH + poleH + 0.12 * S;
    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.095 * S, 0.020 * S, 2, L.smooth));
    const signBox = markNamedPart(makeMesh('lane_number_lightbox', signBoxGeo, matTrim));
    signBox.position.set(poleX, signBoxY, poleZ);
    laneGroup.add(signBox);
    signBoxGeo.dispose();

    mountSurfaceDecal('lane_sign_front', signBox, matLaneSign, [0.22 * S, 0.22 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: laneGroup
    });
    mountSurfaceDecal('lane_sign_rear', signBox, matLaneSign, [0.22 * S, 0.22 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: laneGroup
    });

    const beaconGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.045 * S], [0.024 * S, 0.072 * S], [0, 0.078 * S]
    ], 12);
    const beaconMesh = markNamedPart(makeMesh('lane_status_beacon', beaconGeo, matGlow, false));
    beaconMesh.position.set(poleX, signBoxY + 0.136 * S, poleZ);
    laneGroup.add(beaconMesh);
    beaconGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [L.beltCenterX, L.counterH + 0.016 * S, L.beltCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.scannerX, L.counterH + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bagCenterX, L.counterH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(mainGroup, {
    name: 'col_checkout_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (laneGroup) {
    addAutoCollider(laneGroup, {
      name: 'col_lane_pylon',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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