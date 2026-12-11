// Asset: supermarket_checkout_belt | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'supermarket_checkout_belt',
  name: 'Supermarket Checkout Belt',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['retail_counter', 'openable_drawer', 'conveyor_belt', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['supermarket', 'checkout', 'retail', 'conveyor', 'pos', 'counter', 'grocery', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of conveyor belt deck for placing grocery items or baskets',
    interior_socket: 'Inside sliding cash register drawer for bills and coins',
    slot_1: 'Stainless steel bagging tray at the exit end of the checkout lane',
    slot_2: 'Customer-side counter ledge for impulse items or card payment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fresh_market_green',
      options: ['fresh_market_green', 'metro_blue', 'organic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneLength: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.90,
      max: 2.70,
      step: 0.10
    },
    laneConfig: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['express', 'standard', 'deluxe']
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
      label: 'Fresh Market Checkout',
      values: { colorway: 'fresh_market_green', accentColor: '', laneLength: 2.30, laneConfig: 'standard', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Express Self-Check Lane',
      values: { colorway: 'metro_blue', accentColor: '', laneLength: 1.90, laneConfig: 'express', openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Deluxe Hypermarket Lane',
      values: { colorway: 'organic_slate', accentColor: '', laneLength: 2.70, laneConfig: 'deluxe', openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Late-Night Open Lane',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', laneLength: 2.35, laneConfig: 'deluxe', openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Organic Express Counter',
      values: { colorway: 'organic_slate', accentColor: '#FF9E2C', laneLength: 2.15, laneConfig: 'express', openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'grocery_shopping_cart',
    'supermarket_display_gondola',
    'retail_refrigerated_cooler',
    'handheld_shopping_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fresh_market_green', 'metro_blue', 'organic_slate'], 'fresh_market_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneLength = clamp(options.laneLength, 1.90, 2.70, 2.30);
  const laneConfig = pick(options.laneConfig, ['express', 'standard', 'deluxe'], 'standard');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, laneLength, laneConfig, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fresh_market_green: { body: '#F2F4F0', brand: '#3B8C5A', dark: '#343B44', rubber: '#2C3138', steel: '#C6D0DA', glow: '#3FB950', laser: '#FF3B6B' },
    metro_blue:         { body: '#EEF3F8', brand: '#2F6FD6', dark: '#2E3542', rubber: '#282D36', steel: '#C2CDD8', glow: '#00E5FF', laser: '#FF3B6B' },
    organic_slate:      { body: '#E8E3D9', brand: '#9C6B3F', dark: '#3A3E46', rubber: '#2E3034', steel: '#B8C2CC', glow: '#FF9E2C', laser: '#FF5252' }
  };
  const pal = PALETTES[colorway] || PALETTES.fresh_market_green;
  const glowHex = resolveHex(accentColor, pal.glow);
  const laserHex = resolveHex(accentColor, pal.laser);

  const hasLanePole = laneConfig !== 'express';
  const hasGroceryProps = laneConfig !== 'express';
  const hasDeluxeExtras = laneConfig === 'deluxe';

  const totalW = laneLength * S;
  const counterH = 0.82 * S;
  const counterD = 0.86 * S;
  const plinthH = 0.10 * S;
  const topThick = 0.044 * S;
  const bodyH = counterH - plinthH - topThick;
  const beltStartX = -totalW * 0.5 + 0.06 * S;
  const beltEndX = 0.08 * S;
  const beltLen = beltEndX - beltStartX;
  const beltCenterX = (beltStartX + beltEndX) * 0.5;
  const beltD = 0.46 * S;
  const beltCenterZ = -0.11 * S;
  const scanCenterX = 0.27 * S;
  const bagStartX = 0.46 * S;
  const bagEndX = totalW * 0.5 - 0.05 * S;
  const bagW = Math.max(0.36 * S, bagEndX - bagStartX);
  const bagCenterX = (bagStartX + bagEndX) * 0.5;
  const drawerW = 0.36 * S;
  const drawerH = 0.115 * S;
  const drawerD = 0.38 * S;
  const drawerStroke = 0.24 * S;
  const poleH = 1.12 * S;
  const rRoller = 0.018 * S;
  const rPole = 0.024 * S;

  const L = strictLayout({
    S, totalW, counterH, counterD, plinthH, topThick, bodyH,
    beltStartX, beltEndX, beltLen, beltCenterX, beltD, beltCenterZ,
    scanCenterX, bagStartX, bagEndX, bagW, bagCenterX,
    drawerW, drawerH, drawerD, drawerStroke, poleH, rRoller, rPole,
    hasLanePole, hasGroceryProps, hasDeluxeExtras
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_checkout_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.05 });
  const matBrand = makeMat('mat_checkout_brand', 'secondary_trim', { color: pal.brand, roughness: 0.48, metalness: 0.06 });
  const matSteel = makeMat('mat_checkout_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_checkout_dark', 'metal_hardware', { color: pal.dark, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
  const matRubber = makeMat('mat_checkout_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matGlass = makeMat('mat_checkout_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_checkout_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLaser = makeMat('mat_checkout_laser', 'emissive_core', {
    color: laserHex, roughness: 0.12, metalness: 0.10,
    emissive: laserHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: laserHex, dayEmissiveIntensity: 0.45,
    nightEmissive: laserHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBoxWarm = makeMat('mat_grocery_warm', 'cloth_accent', { color: '#E89B3C', roughness: 0.68, metalness: 0.02 });
  const matBoxRed = makeMat('mat_grocery_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.64, metalness: 0.02 });
  const matMilk = makeMat('mat_grocery_milk', 'primary_surface', { color: '#FFF6E5', roughness: 0.52, metalness: 0.02 });

  const matPosScreen = makeCanvasDecal('mat_pos_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#253549';
    ctx2d.fillRect(14, 14, w - 28, 42);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('POS LANE 04', 26, 42, w - 60);
    ctx2d.fillStyle = '#E8F1F8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('ORGANIC MILK      $4.50', 26, 94, w - 52);
    ctx2d.fillText('OAT CEREAL        $5.90', 26, 126, w - 52);
    ctx2d.fillText('TOMATO SOUP x2    $6.40', 26, 158, w - 52);
    ctx2d.fillStyle = '#2B4A3E';
    ctx2d.fillRect(14, h - 78, w - 28, 62);
    ctx2d.fillStyle = '#5BFF9B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('TOTAL: $16.80', 28, h - 38, w - 56);
  }, {
    width: 384, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#385C72', dayEmissiveIntensity: 0.35,
    nightEmissive: '#6ED4FF', nightEmissiveIntensity: 0.95
  });

  const matLaneSign = makeCanvasDecal('mat_lane_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2632';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#A8F0C6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPEN', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.fillText('04', w * 0.5, 182, w - 40);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('LANE', w * 0.5, 224, w - 40);
  }, {
    width: 256, height: 256, transparent: false, roughness: 0.20, metalness: 0.05,
    dayEmissive: '#3B5E4A', dayEmissiveIntensity: 0.25,
    nightEmissive: '#8CF5B8', nightEmissiveIntensity: 1.05
  });

  const matDividerDecal = makeCanvasDecal('mat_divider_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEXT CUSTOMER', w * 0.5, h * 0.64, w - 24);
  }, { width: 256, height: 64, transparent: false, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fresh_market_green;
    const gHex = rHex(applied.accentColor, p.glow);
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_checkout_body) matByName.mat_checkout_body.color.set(p.body);
    if (matByName.mat_checkout_brand) matByName.mat_checkout_brand.color.set(p.brand);
    if (matByName.mat_checkout_steel) matByName.mat_checkout_steel.color.set(p.steel);
    if (matByName.mat_checkout_dark) matByName.mat_checkout_dark.color.set(p.dark);
    if (matByName.mat_checkout_rubber) matByName.mat_checkout_rubber.color.set(p.rubber);
    if (matByName.mat_checkout_glow) {
      matByName.mat_checkout_glow.color.set(gHex);
      setDayEmissive(matByName.mat_checkout_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_checkout_glow, gHex, 1.45);
    }
    if (matByName.mat_checkout_laser) {
      matByName.mat_checkout_laser.color.set(lHex);
      setDayEmissive(matByName.mat_checkout_laser, lHex, 0.45);
      setNightEmissive(matByName.mat_checkout_laser, lHex, 1.55);
    }
  });

  // 1. Recessed Toe-Kick Plinth & Main Counter Chassis
  const plinth = markNamedPart(makeMesh('checkout_plinth', makeRoundedBox(L.totalW - 0.08 * S, L.plinthH, L.counterD - 0.08 * S, 0.012 * S, 2, smooth), matDark));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const mainBody = markNamedPart(makeMesh('checkout_cabinet_body', makeRoundedBox(L.totalW - 0.02 * S, L.bodyH, L.counterD - 0.02 * S, 0.018 * S, 2, smooth), matBody));
  mainBody.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(mainBody);

  // Lower brand color accent band wrapping both sides cleanly stepped proud
  const bandH = 0.16 * S;
  const bandY = L.plinthH + bandH * 0.5 + 0.04 * S;
  const frontBand = makeMesh('checkout_brand_band_front', makeRoundedBox(L.totalW - 0.04 * S, bandH, 0.016 * S, 0.005 * S, 1, 2.5), matBrand);
  frontBand.position.set(0, bandY, L.counterD * 0.5 - 0.004 * S);
  const backBand = makeMesh('checkout_brand_band_back', makeRoundedBox(L.totalW - 0.04 * S, bandH, 0.016 * S, 0.005 * S, 1, 2.5), matBrand);
  backBand.position.set(0, bandY, -L.counterD * 0.5 + 0.004 * S);
  animGroup.add(frontBand, backBand);

  // Stainless steel countertop deck
  const deckMesh = markNamedPart(makeMesh('checkout_counter_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW, L.topThick, L.counterD, 0.014 * S, 2, smooth)), matSteel));
  deckMesh.position.set(0, L.counterH - L.topThick * 0.5, 0);
  animGroup.add(deckMesh);

  // Corner bumper guards (4 corners)
  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH - 0.04 * S, 0.046 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const g = makeMesh(`checkout_corner_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matSteel);
      g.position.set(sx * (L.totalW * 0.5 - 0.014 * S), L.plinthH + L.bodyH * 0.5, sz * (L.counterD * 0.5 - 0.014 * S));
      animGroup.add(g);
    }
  }
  guardGeo.dispose();

  // 2. Conveyor Belt Recessed Bed, Rubber Belt, Cleats, Rollers & Guide Rails
  const beltBed = markNamedPart(makeMesh('conveyor_belt_bed', makeRecessedPanel(L.beltLen + 0.04 * S, 0.042 * S, L.beltD + 0.05 * S, 0.022 * S, 0.024 * S, 0.007 * S, { upAxis: '+y' }), matDark));
  beltBed.position.set(L.beltCenterX, L.counterH + 0.012 * S, L.beltCenterZ);
  animGroup.add(beltBed);

  const beltSurf = markNamedPart(makeMesh('conveyor_belt_surface', makeRoundedBox(L.beltLen - 0.02 * S, 0.022 * S, L.beltD - 0.01 * S, 0.008 * S, 2, 2.5), matRubber));
  beltSurf.position.set(L.beltCenterX, L.counterH + 0.018 * S, L.beltCenterZ);
  animGroup.add(beltSurf);

  const cleatCount = 7;
  const cleatGeo = makeRoundedBox(0.018 * S, 0.008 * S, L.beltD - 0.05 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < cleatCount; i++) {
    const t = (i + 0.5) / cleatCount;
    const cx = L.beltStartX + 0.05 * S + t * (L.beltLen - 0.10 * S);
    const cleat = makeMesh(`conveyor_cleat_${i + 1}`, cleatGeo, matDark);
    cleat.position.set(cx, L.counterH + 0.030 * S, L.beltCenterZ);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const rollerGeo = makeLatheProfile([[0, 0], [L.rRoller, 0], [L.rRoller, L.beltD - 0.02 * S], [0, L.beltD - 0.02 * S]], 10);
  for (const [rTag, rx] of [['in', L.beltStartX + 0.012 * S], ['out', L.beltEndX - 0.012 * S]]) {
    const roller = makeMesh(`conveyor_roller_${rTag}`, rollerGeo, matSteel);
    roller.rotation.x = Math.PI * 0.5;
    roller.position.set(rx, L.counterH + 0.018 * S, L.beltCenterZ - (L.beltD - 0.02 * S) * 0.5);
    animGroup.add(roller);
  }
  rollerGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beltLen + 0.04 * S, 0.030 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [tag, rz] of [['front', L.beltCenterZ + L.beltD * 0.5 + 0.024 * S], ['back', L.beltCenterZ - L.beltD * 0.5 - 0.024 * S]]) {
    const rail = makeMesh(`conveyor_rail_${tag}`, railGeo, matSteel);
    rail.position.set(L.beltCenterX, L.counterH + 0.026 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // 3. Barcode Scanner Flatbed & Vertical Tower + Laser Window
  const scannerBed = markNamedPart(makeMesh('barcode_scanner_bed', makeRecessedPanel(0.28 * S, 0.026 * S, 0.28 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }), matDark));
  scannerBed.position.set(L.scanCenterX, L.counterH + 0.009 * S, L.beltCenterZ);
  animGroup.add(scannerBed);

  const scannerGlass = makeMesh('barcode_scanner_glass', makeRoundedBox(0.22 * S, 0.010 * S, 0.22 * S, 0.003 * S, 1, 2.4), matGlass, false);
  scannerGlass.position.set(L.scanCenterX, L.counterH + 0.016 * S, L.beltCenterZ);
  const scannerLaser = makeMesh('barcode_scanner_laser', makeRoundedBox(0.14 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2), matLaser, false);
  scannerLaser.position.set(L.scanCenterX, L.counterH + 0.014 * S, L.beltCenterZ);
  animGroup.add(scannerGlass, scannerLaser);

  const scannerTower = markNamedPart(makeMesh('barcode_scanner_tower', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.068 * S, 0.012 * S, 2, 2.5)), matDark));
  scannerTower.position.set(L.scanCenterX, L.counterH + 0.078 * S, L.beltCenterZ - 0.16 * S);
  const scannerWindow = makeMesh('barcode_scanner_window', makeRoundedBox(0.15 * S, 0.08 * S, 0.014 * S, 0.004 * S, 1, 2.4), matLaser, false);
  scannerWindow.position.set(L.scanCenterX, L.counterH + 0.084 * S, L.beltCenterZ - 0.125 * S);
  animGroup.add(scannerTower, scannerWindow);

  // 4. Sliding Cash Register Drawer (Prismatic Slide) + Recessed Alcove on Cashier Side (+Z)
  const drawerY = L.counterH - L.topThick - L.drawerH * 0.5 - 0.032 * S;
  const drawerAlcove = makeMesh('cash_drawer_alcove', makeRecessedPanel(L.drawerW + 0.04 * S, L.drawerH + 0.035 * S, 0.048 * S, 0.016 * S, 0.036 * S, 0.005 * S, { upAxis: '+z' }), matDark);
  drawerAlcove.position.set(L.scanCenterX, drawerY, L.counterD * 0.5 - 0.008 * S);
  animGroup.add(drawerAlcove);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.scanCenterX, drawerY, L.counterD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('cash_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('cash_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matDark);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, -0.010 * S, 0.024 * S);
  const drawerLock = makeMesh('cash_drawer_lock', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 8), matSteel);
  drawerLock.rotation.x = Math.PI * 0.5;
  drawerLock.position.set(L.drawerW * 0.34, 0.022 * S, 0.016 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull, drawerLock);

  const divGeo = makeRoundedBox(0.010 * S, L.drawerH * 0.56, L.drawerD * 0.76, 0.002 * S, 1, 2.2);
  for (const dx of [-0.09 * S, 0, 0.09 * S]) {
    const div = makeMesh(`cash_drawer_divider_${dx < 0 ? 'l' : dx > 0 ? 'r' : 'c'}`, divGeo, matSteel);
    div.position.set(dx, -0.006 * S, -L.drawerD * 0.5);
    drawerOff.add(div);
  }
  divGeo.dispose();

  // 5. POS Touchscreen Terminal, Receipt Printer & Customer Card Reader
  const posX = L.scanCenterX - 0.02 * S;
  const posZ = 0.24 * S;
  const posBase = makeMesh('pos_stand_base', makeRoundedBox(0.16 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.5), matDark);
  posBase.position.set(posX, L.counterH + 0.012 * S, posZ);
  animGroup.add(posBase);
  makeStrutBetween('pos_stand_neck', [posX, L.counterH + 0.02 * S, posZ], [posX, L.counterH + 0.21 * S, posZ - 0.02 * S], 0.020 * S, matDark, { parent: animGroup });

  const posScreenPivot = markNamedPart(mountPivotAtLocal('pos_screen_pivot', animGroup, [posX, L.counterH + 0.22 * S, posZ - 0.02 * S], {
    role: 'screen_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] }
  }));
  const posScreenOff = makeOffsetGroup(posScreenPivot, 'pos_screen_offset', { rot: [-0.28, 0, 0] });
  const posHousing = markNamedPart(makeMesh('pos_monitor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.036 * S, 0.012 * S, 2, 2.6)), matDark));
  posHousing.position.set(0, 0.04 * S, 0);
  posScreenOff.add(posHousing);
  mountSurfaceDecal('pos_screen_display', posHousing, matPosScreen, [0.275 * S, 0.178 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: posScreenOff
  });

  const printer = markNamedPart(makeMesh('receipt_printer', makeRoundedBox(0.13 * S, 0.11 * S, 0.15 * S, 0.012 * S, 2, 2.5), matDark));
  printer.position.set(posX + 0.20 * S, L.counterH + 0.055 * S, posZ - 0.01 * S);
  const receiptPaper = makeMesh('receipt_paper_stub', makeRoundedBox(0.068 * S, 0.055 * S, 0.008 * S, 0.002 * S, 1, 2.2), matMilk);
  receiptPaper.position.set(posX + 0.20 * S, L.counterH + 0.125 * S, posZ - 0.03 * S);
  receiptPaper.rotation.x = 0.22;
  animGroup.add(printer, receiptPaper);

  // Customer-facing PIN pad card terminal on swivel stalk (-Z side)
  const pinX = L.scanCenterX - 0.18 * S;
  const pinZ = -L.counterD * 0.5 + 0.12 * S;
  makeStrutBetween('pinpad_stalk', [pinX, L.counterH - 0.01 * S, pinZ], [pinX, L.counterH + 0.13 * S, pinZ], 0.014 * S, matSteel, { parent: animGroup });
  const pinPad = markNamedPart(makeMesh('customer_pin_pad', makeRoundedBox(0.095 * S, 0.032 * S, 0.145 * S, 0.008 * S, 2, 2.5), matDark));
  pinPad.position.set(pinX, L.counterH + 0.145 * S, pinZ);
  pinPad.rotation.x = -0.45;
  const pinScreen = makeMesh('customer_pin_screen', makeRoundedBox(0.068 * S, 0.008 * S, 0.042 * S, 0.002 * S, 1, 2.2), matGlow, false);
  pinScreen.position.set(pinX, L.counterH + 0.168 * S, pinZ + 0.022 * S);
  pinScreen.rotation.x = -0.45;
  animGroup.add(pinPad, pinScreen);

  // 6. Stainless Steel Bagging Well & Chrome Bag-Holder Frame (+X Zone)
  const bagTray = markNamedPart(makeMesh('bagging_well_tray', makeRecessedPanel(L.bagW, 0.044 * S, L.counterD - 0.12 * S, 0.024 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
  bagTray.position.set(L.bagCenterX, L.counterH + 0.012 * S, 0);
  const bagDivider = makeMesh('bagging_lane_divider', bakeConvexEdgeHighlight(makeRoundedBox(L.bagW - 0.06 * S, 0.045 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matBrand);
  bagDivider.position.set(L.bagCenterX, L.counterH + 0.026 * S, 0);
  animGroup.add(bagTray, bagDivider);

  const rackX = L.bagEndX - 0.03 * S;
  makeStrutBetween('bag_rack_post_f', [rackX, L.counterH - 0.01 * S, 0.16 * S], [rackX, L.counterH + 0.28 * S, 0.16 * S], 0.010 * S, matSteel, { parent: animGroup });
  makeStrutBetween('bag_rack_post_b', [rackX, L.counterH - 0.01 * S, -0.16 * S], [rackX, L.counterH + 0.28 * S, -0.16 * S], 0.010 * S, matSteel, { parent: animGroup });
  makeStrutBetween('bag_rack_bar', [rackX, L.counterH + 0.27 * S, -0.17 * S], [rackX, L.counterH + 0.27 * S, 0.17 * S], 0.010 * S, matSteel, { parent: animGroup });

  // 7. Customer-Side (-Z) Cart Bumper Rail & Recessed Service Panels (Back-3/4 Polish)
  const bumperY = L.plinthH + 0.24 * S;
  const bumperZ = -L.counterD * 0.5 - 0.030 * S;
  const bumperRail = markNamedPart(makeMesh('cart_bumper_rail', makeRoundedBox(L.totalW - 0.08 * S, 0.046 * S, 0.034 * S, 0.012 * S, 2, 2.5), matRubber));
  bumperRail.position.set(0, bumperY, bumperZ);
  animGroup.add(bumperRail);

  for (const bx of [-L.totalW * 0.38, 0, L.totalW * 0.38]) {
    makeStrutBetween(`bumper_standoff_${bx < 0 ? 'l' : bx > 0 ? 'r' : 'c'}`, [bx, bumperY, -L.counterD * 0.5 + 0.01 * S], [bx, bumperY, bumperZ + 0.005 * S], 0.014 * S, matSteel, { parent: animGroup });
  }

  const servicePanel = markNamedPart(makeMesh('rear_service_panel', makeRecessedPanel(0.54 * S, 0.36 * S, 0.026 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matBody));
  servicePanel.position.set(L.bagCenterX - 0.06 * S, L.plinthH + 0.44 * S, -L.counterD * 0.5 - 0.002 * S);
  animGroup.add(servicePanel);

  const louverGeo = makeRoundedBox(0.36 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matDark);
    lv.position.set(L.bagCenterX - 0.06 * S, L.plinthH + 0.36 * S + i * 0.042 * S, -L.counterD * 0.5 - 0.008 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Subtle status LED accent strip under front/rear lip
  const ledStrip = makeMesh('checkout_status_led', makeRoundedBox(L.beltLen * 0.85, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(L.beltCenterX, L.counterH - L.topThick - 0.012 * S, -L.counterD * 0.5 - 0.002 * S);
  animGroup.add(ledStrip);

  // 8. Structure Knob: Illuminated Lane Number Pole (standard & deluxe)
  if (L.hasLanePole) {
    const poleX = L.scanCenterX + 0.16 * S;
    const poleZ = -0.26 * S;
    const poleFlange = makeMesh('lane_pole_flange', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.022 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]], 12), matDark);
    poleFlange.position.set(poleX, L.counterH - 0.004 * S, poleZ);
    const poleShaft = markNamedPart(makeMesh('lane_pole_shaft', makeLatheProfile([[0, 0], [L.rPole, 0], [L.rPole, L.poleH], [0, L.poleH]], 12), matSteel));
    poleShaft.position.set(poleX, L.counterH, poleZ);
    animGroup.add(poleFlange, poleShaft);

    const signY = L.counterH + L.poleH + 0.12 * S;
    const signBox = markNamedPart(makeMesh('lane_sign_lightbox', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.28 * S, 0.088 * S, 0.020 * S, 2, 2.5)), matBrand));
    signBox.position.set(poleX, signY, poleZ);
    animGroup.add(signBox);

    mountSurfaceDecal('lane_sign_face_front', signBox, matLaneSign, [0.22 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('lane_sign_face_back', signBox, matLaneSign, [0.22 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const beaconCap = makeMesh('lane_sign_beacon', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.044 * S, 0.052 * S], [0.028 * S, 0.072 * S], [0, 0.076 * S]], 12), matGlow, false);
    beaconCap.position.set(poleX, signY + 0.138 * S, poleZ);
    animGroup.add(beaconCap);
  }

  // 9. Structure Knob: "NEXT CUSTOMER" Divider Bar & Grocery Items on Belt (standard & deluxe)
  if (L.hasGroceryProps) {
    const beltTopY = L.counterH + 0.029 * S;
    const divPts = [[-0.024 * S, 0], [0.024 * S, 0], [0, 0.042 * S]];
    const divGeoBar = makeBeveledExtrude(divPts, 0.34 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const dividerBar = markNamedPart(makeMesh('next_customer_divider', divGeoBar, matDark));
    dividerBar.position.set(L.beltCenterX + 0.18 * S, beltTopY - 0.002 * S, L.beltCenterZ);
    animGroup.add(dividerBar);
    divGeoBar.dispose();

    const divDecalHost = makeMesh('divider_label_strip', makeRoundedBox(0.012 * S, 0.028 * S, 0.28 * S, 0.002 * S, 1, 2.2), matDark);
    divDecalHost.position.set(L.beltCenterX + 0.194 * S, beltTopY + 0.018 * S, L.beltCenterZ);
    divDecalHost.rotation.z = 0.50;
    animGroup.add(divDecalHost);
    mountSurfaceDecal('divider_text_decal', divDecalHost, matDividerDecal, [0.24 * S, 0.024 * S], { face: '+x', surfaceOffset: 0.003 * S, parent: animGroup });

    // Milk carton
    const milkX = L.beltCenterX - 0.26 * S;
    const milkZ = L.beltCenterZ + 0.06 * S;
    const milkBase = markNamedPart(makeMesh('grocery_milk_carton', makeRoundedBox(0.088 * S, 0.165 * S, 0.088 * S, 0.008 * S, 1, 2.4), matMilk));
    milkBase.position.set(milkX, beltTopY + 0.081 * S, milkZ);
    milkBase.rotation.y = 0.18;
    const milkRoof = makeMesh('grocery_milk_gable', makeBeveledExtrude([[-0.042 * S, 0], [0.042 * S, 0], [0, 0.048 * S]], 0.084 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), matBrand);
    milkRoof.position.set(milkX, beltTopY + 0.162 * S, milkZ);
    milkRoof.rotation.y = 0.18;
    animGroup.add(milkBase, milkRoof);

    // Cereal box
    const cerX = L.beltCenterX - 0.06 * S;
    const cerZ = L.beltCenterZ - 0.08 * S;
    const cerealBox = markNamedPart(makeMesh('grocery_cereal_box', makeRoundedBox(0.18 * S, 0.24 * S, 0.068 * S, 0.008 * S, 1, 2.4), matBoxWarm));
    cerealBox.position.set(cerX, beltTopY + 0.118 * S, cerZ);
    cerealBox.rotation.y = -0.14;
    animGroup.add(cerealBox);

    // Soup can
    const rCan = 0.040 * S;
    const canGeo = makeLatheProfile([[0, 0], [rCan, 0], [rCan, 0.115 * S], [rCan * 0.94, 0.118 * S], [0, 0.118 * S]], 14);
    const soupCan = makeMesh('grocery_soup_can', canGeo, matBoxRed);
    soupCan.position.set(L.beltCenterX - 0.16 * S, beltTopY - 0.002 * S, L.beltCenterZ - 0.09 * S);
    animGroup.add(soupCan);
    canGeo.dispose();
  }

  // 10. Structure Knob: Deluxe Impulse-Buy Rack & Sneeze-Guard Glass Shield
  if (L.hasDeluxeExtras) {
    const impX = L.beltCenterX;
    const impZ = -L.counterD * 0.5 - 0.095 * S;
    const impW = Math.min(0.86 * S, L.beltLen * 0.78);
    const impFrame = markNamedPart(makeMesh('impulse_rack_frame', makeRecessedPanel(impW, 0.34 * S, 0.16 * S, 0.018 * S, 0.13 * S, 0.006 * S, { upAxis: '-z' }), matDark));
    impFrame.position.set(impX, L.plinthH + 0.48 * S, impZ);
    const impShelfMid = makeMesh('impulse_rack_shelf', makeRoundedBox(impW - 0.03 * S, 0.016 * S, 0.13 * S, 0.004 * S, 1, 2.4), matSteel);
    impShelfMid.position.set(impX, L.plinthH + 0.48 * S, impZ - 0.006 * S);
    animGroup.add(impFrame, impShelfMid);

    const snackGeo = makeRoundedBox(0.085 * S, 0.11 * S, 0.055 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
      const sx = impX - impW * 0.34 + i * (impW * 0.225);
      const sn = makeMesh(`impulse_snack_pack_${i + 1}`, snackGeo, i % 2 === 0 ? matBoxWarm : matBoxRed);
      sn.position.set(sx, L.plinthH + 0.545 * S, impZ - 0.018 * S);
      animGroup.add(sn);
    }
    snackGeo.dispose();

    // Sneeze guard glass shield behind scanner
    const sgX = L.scanCenterX;
    const sgZ = -0.34 * S;
    const sgPanel = markNamedPart(makeMesh('sneeze_guard_glass', makeRoundedBox(0.62 * S, 0.52 * S, 0.012 * S, 0.006 * S, 1, 2.4), matGlass, false));
    sgPanel.position.set(sgX, L.counterH + 0.28 * S, sgZ);
    animGroup.add(sgPanel);
    for (const sx of [-0.24 * S, 0.24 * S]) {
      const clampBracket = makeMesh(`sneeze_guard_clamp_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.065 * S, 0.038 * S, 0.006 * S, 1, 2.5), matSteel);
      clampBracket.position.set(sgX + sx, L.counterH + 0.032 * S, sgZ);
      animGroup.add(clampBracket);
    }
  }

  // 11. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [L.beltCenterX, L.counterH + 0.03 * S, L.beltCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.bagCenterX, L.counterH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.scanCenterX, L.counterH + 0.01 * S, -L.counterD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_checkout_counter',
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