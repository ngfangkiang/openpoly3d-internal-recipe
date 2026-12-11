// Asset: taco_truck_serving_window | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi food truck serving window kiosk with flip-up striped awning hatch,
// sliding glass pass-through, rear kitchen prep drawer, backlit taco marquee, and condiment bar.

export const meta = {
  id: 'taco_truck_serving_window',
  name: 'Taco Truck Serving Window',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['retail_counter', 'openable_awning', 'sliding_window', 'surface_placement', 'night_signage'],
  sceneTags: ['taco_truck', 'serving_window', 'street_food', 'kiosk', 'retail', 'counter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Customer-facing stainless serving ledge center for taco trays and drinks',
    slot_1: 'Left pass-through counter pickup bay inside the serving window',
    slot_2: 'Right pass-through counter pickup bay inside the serving window',
    interior_socket: 'Inside rear kitchen prep drawer for utensils or order pads',
    top_stack: 'Top center roof or marquee crown for rooftop mascot props or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fiesta_teal',
      options: ['fiesta_teal', 'sunset_rojo', 'chrome_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.55,
      max: 2.25,
      step: 0.05
    },
    hasCondimentBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMarqueeSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Fiesta Teal Taco Window',
      values: { colorway: 'fiesta_teal', accentColor: '', widthSpan: 1.90, hasCondimentBar: true, hasMarqueeSign: true, openAmount: 0.75, nightMode: false }
    },
    compact_min: {
      label: 'Closed Chrome Kiosk',
      values: { colorway: 'chrome_retro', accentColor: '', widthSpan: 1.55, hasCondimentBar: false, hasMarqueeSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sunset Cantina',
      values: { colorway: 'sunset_rojo', accentColor: '', widthSpan: 2.25, hasCondimentBar: true, hasMarqueeSign: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Taco Stand',
      values: { colorway: 'fiesta_teal', accentColor: '#FF9E2C', widthSpan: 1.95, hasCondimentBar: true, hasMarqueeSign: true, openAmount: 0.85, nightMode: true }
    },
    alt_silhouette: {
      label: 'Express Walk-Up Counter',
      values: { colorway: 'sunset_rojo', accentColor: '#00E5FF', widthSpan: 1.80, hasCondimentBar: false, hasMarqueeSign: true, openAmount: 0.65, nightMode: false }
    }
  },
  relatedAssets: [
    'street_taco_platter',
    'food_truck_a_frame_menu',
    'horchata_beverage_dispenser',
    'patio_bistro_barstool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fiesta_teal', 'sunset_rojo', 'chrome_retro'], 'fiesta_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.55, 2.25, 1.90);
  const hasCondimentBar = options.hasCondimentBar !== undefined ? Boolean(options.hasCondimentBar) : true;
  const hasMarqueeSign = options.hasMarqueeSign !== undefined ? Boolean(options.hasMarqueeSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasCondimentBar, hasMarqueeSign, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    fiesta_teal:  { body: '#279B98', stripe: '#E84C3D', cream: '#FFF6E5', steel: '#C2CDD8', dark: '#2E343E', wood: '#9C6B3F', brass: '#D4A24C', glow: '#FF9E2C' },
    sunset_rojo:  { body: '#D9433B', stripe: '#F2B83B', cream: '#FFF4DC', steel: '#C6D0DA', dark: '#352B2B', wood: '#8B5A32', brass: '#E0AC48', glow: '#FF7043' },
    chrome_retro: { body: '#4A6FA5', stripe: '#D9433B', cream: '#F5F7FA', steel: '#CFD8E2', dark: '#262C36', wood: '#7E5434', brass: '#C9A252', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.fiesta_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = widthSpan;
  const bodyD = 0.56;
  const plinthH = 0.09;
  const lowerH = 0.71;
  const counterThick = 0.04;
  const counterY = plinthH + lowerH + counterThick;
  const pierW = 0.14;
  const winW = bodyW - pierW * 2;
  const winH = 0.78;
  const winTopY = counterY + winH;
  const lintelH = 0.14;
  const roofY = winTopY + lintelH;
  const marqueeH = 0.28;
  const topRoofY = hasMarqueeSign ? roofY + marqueeH : roofY;
  const ledgeD = 0.28;
  const rearLedgeD = 0.16;
  const winSlideStroke = winW * 0.44;
  const drawerW = Math.min(0.48, bodyW * 0.28);
  const drawerH = 0.14;
  const drawerD = 0.36;
  const drawerStroke = 0.26;
  const rBulb = 0.019;
  const rHinge = 0.015;
  const rBottle = 0.025;

  const L = strictLayout({
    bodyW, bodyD, plinthH, lowerH, counterThick, counterY,
    pierW, winW, winH, winTopY, lintelH, roofY, marqueeH, topRoofY,
    ledgeD, rearLedgeD, winSlideStroke, drawerW, drawerH, drawerD, drawerStroke,
    rBulb, rHinge, rBottle, hasCondimentBar, hasMarqueeSign
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matBody = makeMat('mat_taco_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.08, weathering: 'subtle' });
  const matStripe = makeMat('mat_taco_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
  const matCream = makeMat('mat_taco_cream', 'cloth_accent', { color: pal.cream, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
  const matSteel = makeMat('mat_taco_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_taco_rubber', 'secondary_trim', { color: pal.dark, roughness: 0.88, metalness: 0.04, microKind: 'rubber' });
  const matWood = makeMat('mat_taco_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matBrass = makeMat('mat_taco_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matGlass = makeMat('mat_taco_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_taco_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSalsaRed = makeMat('mat_salsa_red', 'secondary_trim', { color: '#D93829', roughness: 0.38, metalness: 0.04 });
  const matSalsaGreen = makeMat('mat_salsa_green', 'secondary_trim', { color: '#4EA832', roughness: 0.38, metalness: 0.04 });
  const matCrema = makeMat('mat_salsa_crema', 'secondary_trim', { color: '#FFF6E5', roughness: 0.40, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fiesta_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_taco_body) matByName.mat_taco_body.color.set(p.body);
    if (matByName.mat_taco_stripe) matByName.mat_taco_stripe.color.set(p.stripe);
    if (matByName.mat_taco_cream) matByName.mat_taco_cream.color.set(p.cream);
    if (matByName.mat_taco_steel) matByName.mat_taco_steel.color.set(p.steel);
    if (matByName.mat_taco_rubber) matByName.mat_taco_rubber.color.set(p.dark);
    if (matByName.mat_taco_wood) matByName.mat_taco_wood.color.set(p.wood);
    if (matByName.mat_taco_brass) matByName.mat_taco_brass.color.set(p.brass);
    if (matByName.mat_taco_glow) {
      matByName.mat_taco_glow.color.set(gHex);
      setDayEmissive(matByName.mat_taco_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_taco_glow, gHex, 1.55);
    }
  });

  // 1. Plinth & Corner Bumpers
  const plinthMesh = markNamedPart(makeMesh('kiosk_base_plinth', makeRoundedBox(L.bodyW - 0.03, L.plinthH, L.bodyD - 0.03, 0.014, 2, smooth), matDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.plinthH + 0.012, 0.11, 0.016, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ft = makeMesh(`kiosk_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
      ft.position.set(sx * (L.bodyW * 0.5 - 0.045), L.plinthH * 0.5 + 0.004, sz * (L.bodyD * 0.5 - 0.045));
      animGroup.add(ft);
    }
  }
  footGeo.dispose();

  // 2. Lower Counter Cabinet Body + Front Wainscot + Rear Kitchen Panel
  const lowerBody = markNamedPart(makeMesh('kiosk_lower_cabinet', makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.022, 2, smooth), matBody));
  lowerBody.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBody);

  const kickPlate = makeMesh('kiosk_kick_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.06, 0.15, 0.018, 0.006, 1, 2.6)), matSteel);
  kickPlate.position.set(0, L.plinthH + 0.095, L.bodyD * 0.5 + 0.006);
  animGroup.add(kickPlate);

  const liveryBelt = makeMesh('kiosk_livery_stripe', makeRoundedBox(L.bodyW + 0.016, 0.085, L.bodyD + 0.016, 0.010, 2, 2.5), matStripe);
  liveryBelt.position.set(0, L.plinthH + L.lowerH - 0.11, 0);
  animGroup.add(liveryBelt);

  const frontRecess = makeMesh('kiosk_front_wainscot', makeRecessedPanel(L.bodyW * 0.54, 0.34, 0.032, 0.028, 0.016, 0.006, { upAxis: '+z' }), matCream);
  frontRecess.position.set(L.bodyW * 0.14, L.plinthH + 0.37, L.bodyD * 0.5 + 0.012);
  animGroup.add(frontRecess);

  // Side Menu Plaque mounted cleanly proud of front fascia (zero Z-fighting)
  const menuFrame = markNamedPart(makeMesh('kiosk_menu_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.36, 0.026, 0.010, 2, 2.5)), matWood));
  mountOnBounds(menuFrame, lowerBody, '+z', 0.004, [-L.bodyW * 0.28, -0.02, 0], animGroup);

  const matMenuDecal = makeCanvasDecal('mat_taco_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESH TACOS', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AL PASTOR', 28, 102, w - 120);
    ctx2d.fillText('CARNE ASADA', 28, 144, w - 120);
    ctx2d.fillText('QUESADILLA', 28, 186, w - 120);
    ctx2d.fillText('HORCHATA', 28, 228, w - 120);
    ctx2d.fillStyle = '#56D364';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('$3', w - 28, 102, 70);
    ctx2d.fillText('$4', w - 28, 144, 70);
    ctx2d.fillText('$6', w - 28, 186, 70);
    ctx2d.fillText('$3', w - 28, 228, 70);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.05, transparent: false });
  mountSurfaceDecal('kiosk_menu_face', menuFrame, matMenuDecal, [0.40, 0.30], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // Rear (-Z) Kitchen Service Panels, Louver Vent & Articulated Prep Drawer
  const rearBay = makeMesh('kiosk_rear_panel', makeRecessedPanel(L.bodyW * 0.44, 0.44, 0.032, 0.026, 0.018, 0.006, { upAxis: '-z' }), matSteel);
  rearBay.position.set(-L.bodyW * 0.22, L.plinthH + 0.34, -L.bodyD * 0.5 - 0.008);
  animGroup.add(rearBay);

  const louverGeo = makeRoundedBox(L.bodyW * 0.34, 0.022, 0.018, 0.005, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`kiosk_rear_louver_${i + 1}`, louverGeo, matDark);
    lv.position.set(-L.bodyW * 0.22, L.plinthH + 0.22 + i * 0.055, -L.bodyD * 0.5 - 0.016);
    lv.rotation.x = 0.24;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_prep_pivot', animGroup, [L.bodyW * 0.22, L.plinthH + L.lowerH - 0.14, -L.bodyD * 0.5], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount * 0.5
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_prep_offset', { pos: [0, 0, -openAmount * 0.5 * L.drawerStroke] });
  const drawerBox = makeMesh('kitchen_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' }), matSteel);
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFront = makeMesh('kitchen_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016, L.drawerH + 0.012, 0.022, 0.007, 2, 2.5)), matSteel);
  drawerFront.position.set(0, 0, -0.010);
  const drawerPull = makeMesh('kitchen_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.020, 0.024, 0.006, 1, 2.6)), matBrass);
  drawerPull.position.set(0, 0, -0.028);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // 3. Stainless Serving Countertop, Front Ledge & Corbel Brackets
  const counterSlab = markNamedPart(makeMesh('kiosk_counter_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.04, L.counterThick, L.bodyD + L.ledgeD + L.rearLedgeD, 0.014, 2, 2.5)), matSteel));
  counterSlab.position.set(0, L.counterY - L.counterThick * 0.5, (L.ledgeD - L.rearLedgeD) * 0.5);
  animGroup.add(counterSlab);

  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.ledgeD - 0.04, 0], [L.ledgeD - 0.06, -0.035], [0.03, -0.18], [0, -0.18]],
    0.026, 0.005, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  for (const [ci, cx] of [[-L.bodyW * 0.36], [0], [L.bodyW * 0.36]].map((v, i) => [i + 1, v[0]])) {
    const corbel = makeMesh(`kiosk_ledge_corbel_${ci}`, corbelGeo, matSteel);
    corbel.position.set(cx, L.counterY - L.counterThick + 0.006, L.bodyD * 0.5 - 0.01);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  // 4. Open Window Frame Piers, Lintel & Window Track Rails
  const pierGeo = makeRoundedBox(L.pierW, L.winH + 0.02, L.bodyD - 0.02, 0.018, 2, smooth);
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.bodyW * 0.5 - L.pierW * 0.5);
    const pier = markNamedPart(makeMesh(`kiosk_pier_${tag}`, pierGeo, matBody));
    pier.position.set(px, L.counterY + L.winH * 0.5, 0);
    animGroup.add(pier);

    const trimStrip = makeMesh(`kiosk_pier_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.winH, L.bodyD + 0.008, 0.006, 1, 2.6)), matSteel);
    trimStrip.position.set(sgn * (L.bodyW * 0.5 - L.pierW + 0.008), L.counterY + L.winH * 0.5, 0);
    animGroup.add(trimStrip);

    for (let r = 0; r < 3; r++) {
      const rv = makeMesh(`kiosk_pier_rivet_${tag}_${r + 1}`, rivetGeo, matBrass);
      rv.position.set(px, L.counterY + 0.14 + r * 0.25, L.bodyD * 0.5 - 0.005);
      animGroup.add(rv);
    }
  }
  pierGeo.dispose();
  rivetGeo.dispose();

  const lintelMesh = markNamedPart(makeMesh('kiosk_upper_lintel', makeRoundedBox(L.bodyW + 0.03, L.lintelH, L.bodyD + 0.03, 0.018, 2, smooth), matBody));
  lintelMesh.position.set(0, L.winTopY + L.lintelH * 0.5, 0);
  animGroup.add(lintelMesh);

  const roofCap = makeMesh('kiosk_roof_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.07, 0.032, L.bodyD + 0.07, 0.010, 2, 2.5)), matSteel);
  roofCap.position.set(0, L.roofY - 0.008, 0);
  animGroup.add(roofCap);

  // Track rails & Rear kitchen ticket rail
  const trackGeo = makeRoundedBox(L.winW + 0.02, 0.026, 0.088, 0.006, 1, 2.6);
  const trackBot = makeMesh('window_track_bottom', trackGeo, matDark);
  trackBot.position.set(0, L.counterY + 0.012, 0);
  const trackTop = makeMesh('window_track_top', trackGeo, matDark);
  trackTop.position.set(0, L.winTopY - 0.012, 0);
  animGroup.add(trackBot, trackTop);
  trackGeo.dispose();

  makeStrutBetween('kitchen_ticket_rail', [-L.winW * 0.42, L.winTopY - 0.055, -L.bodyD * 0.5 + 0.03], [L.winW * 0.42, L.winTopY - 0.055, -L.bodyD * 0.5 + 0.03], 0.009, matSteel, { parent: animGroup });
  const ticketGeo = makeRoundedBox(0.085, 0.11, 0.006, 0.002, 1, 2.4);
  for (let t = 0; t < 3; t++) {
    const tk = makeMesh(`kitchen_order_ticket_${t + 1}`, ticketGeo, matCream);
    tk.position.set(-L.winW * 0.24 + t * 0.14, L.winTopY - 0.11, -L.bodyD * 0.5 + 0.03);
    tk.rotation.z = (rand() - 0.5) * 0.08;
    animGroup.add(tk);
  }
  ticketGeo.dispose();

  // 5. Fixed Left Glass Pane + Sliding Right Glass Pane (prismatic_slide)
  const paneW = L.winW * 0.51;
  const paneH = L.winH - 0.032;
  const sashGeo = makeRecessedPanel(paneW, paneH, 0.022, 0.028, 0.012, 0.004, { omitBack: true, upAxis: '+z' });
  const glassGeo = makeRoundedBox(paneW - 0.052, paneH - 0.052, 0.006, 0.002, 1, 2.4);

  const fixedSash = markNamedPart(makeMesh('window_sash_fixed', sashGeo, matSteel));
  fixedSash.position.set(-L.winW * 0.25, L.counterY + L.winH * 0.5, -0.020);
  const fixedGlass = makeMesh('window_glass_fixed', glassGeo, matGlass, false);
  fixedGlass.position.set(-L.winW * 0.25, L.counterY + L.winH * 0.5, -0.020);
  animGroup.add(fixedSash, fixedGlass);

  const winSlidePivot = markNamedPart(mountPivotAtLocal('window_slide_pivot', animGroup, [L.winW * 0.25, L.counterY + L.winH * 0.5, 0.020], {
    role: 'window_slide', kind: 'prismatic_slide', axes: ['x'],
    limitsMeters: { x: [-L.winSlideStroke, 0] }, defaultOpenRatio: openAmount
  }));
  const winSlideOff = makeOffsetGroup(winSlidePivot, 'window_slide_offset', { pos: [-openAmount * L.winSlideStroke, 0, 0] });
  const slideSash = makeMesh('window_sash_sliding', sashGeo, matSteel);
  const slideGlass = makeMesh('window_glass_sliding', glassGeo, matGlass, false);
  const slideHandle = makeMesh('window_slide_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.11, 0.032, 0.006, 1, 2.5)), matBrass);
  slideHandle.position.set(-paneW * 0.44, -0.06, 0.016);
  winSlideOff.add(slideSash, slideGlass, slideHandle);
  sashGeo.dispose();
  glassGeo.dispose();

  // 6. Hinged Flip-Up Striped Serving Awning Hatch (lid_pivot -> opens -X upward/forward)
  const hingeY = L.winTopY + 0.016;
  const hingeZ = L.bodyD * 0.5 + 0.018;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, hingeY, hingeZ], {
    role: 'awning_hinge', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hatchW = L.winW + 0.08;
  const hatchH = L.winH + 0.04;
  const hatchThick = 0.038;
  const hatchFrame = markNamedPart(makeMesh('awning_hatch_frame', bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, hatchThick, 0.014, 2, 2.5)), matSteel));
  hatchFrame.position.set(0, -hatchH * 0.5, hatchThick * 0.5);
  lidOff.add(hatchFrame);

  // Festive alternating awning stripes on the outer face
  const stripeCount = 7;
  const stripeW = (hatchW - 0.07) / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW - 0.004, hatchH - 0.06, 0.014, 0.005, 1, 2.4);
  for (let i = 0; i < stripeCount; i++) {
    const sx = -(hatchW - 0.07) * 0.5 + stripeW * (i + 0.5);
    const st = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, i % 2 === 0 ? matStripe : matCream);
    st.position.set(sx, -hatchH * 0.5, hatchThick + 0.004);
    lidOff.add(st);
  }
  stripeGeo.dispose();

  // Scalloped front valence & under-awning festoon bulbs
  const valence = makeMesh('awning_front_valence', makeRoundedBox(hatchW + 0.012, 0.045, 0.085, 0.010, 2, 2.5), matStripe);
  valence.position.set(0, -hatchH + 0.018, 0.012);
  lidOff.add(valence);

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  const sockGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.014, 0.018], [0, 0.018]], 8);
  const bulbCount = 5;
  for (let b = 0; b < bulbCount; b++) {
    const bx = -hatchW * 0.40 + (hatchW * 0.80) * (b / (bulbCount - 1));
    const sk = makeMesh(`awning_bulb_sock_${b + 1}`, sockGeo, matBrass);
    sk.position.set(bx, -hatchH + 0.068, -0.008);
    sk.rotation.x = -Math.PI * 0.5;
    const bl = makeMesh(`awning_bulb_${b + 1}`, bulbGeo, matGlow, false);
    bl.position.set(bx, -hatchH + 0.068, -0.024);
    lidOff.add(sk, bl);
  }

  // Twin external hinge barrels on lintel
  const barrelGeo = makeLatheProfile([[0, -0.045], [L.rHinge, -0.045], [L.rHinge, 0.045], [0, 0.045]], 10);
  for (const sgn of [-1, 1]) {
    const hb = makeMesh(`awning_hinge_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matBrass);
    hb.rotation.z = Math.PI * 0.5;
    hb.position.set(sgn * (hatchW * 0.34), hingeY, hingeZ - 0.004);
    animGroup.add(hb);
  }
  barrelGeo.dispose();

  // 7. Rooftop Backlit Marquee Sign (structure knob)
  if (hasMarqueeSign) {
    const mqW = L.bodyW * 0.82;
    const mqD = 0.22;
    const mqBox = markNamedPart(makeMesh('kiosk_marquee_box', bakeConvexEdgeHighlight(makeRoundedBox(mqW, L.marqueeH, mqD, 0.020, 2, smooth)), matBody));
    mqBox.position.set(0, L.roofY + L.marqueeH * 0.5 - 0.01, 0.06);
    animGroup.add(mqBox);

    const mqTrim = makeMesh('kiosk_marquee_trim', makeRecessedPanel(mqW - 0.04, L.marqueeH - 0.04, 0.030, 0.022, 0.016, 0.006, { upAxis: '+z' }), matBrass);
    mqTrim.position.set(0, L.roofY + L.marqueeH * 0.5 - 0.01, 0.06 + mqD * 0.5 + 0.006);
    animGroup.add(mqTrim);

    const matSignDecal = makeCanvasDecal('mat_marquee_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D9433B';
      ctx2d.lineWidth = 12;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#D9433B';
      ctx2d.font = 'bold 74px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('EL SOL TACOS', w * 0.5, 112, w - 56);
      ctx2d.fillStyle = '#279B98';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('STREET FOOD  •  OPEN LATE', w * 0.5, 156, w - 64);
    }, {
      width: 512, height: 192, roughness: 0.36, metalness: 0.04, transparent: false,
      dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFE08A', nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('kiosk_marquee_face', mqTrim, matSignDecal, [mqW - 0.11, L.marqueeH - 0.10], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
      const mBulb = makeMesh(`marquee_bulb_${sgn > 0 ? 'l' : 'r'}`, bulbGeo, matGlow, false);
      mBulb.position.set(sgn * (mqW * 0.5 + 0.018), L.roofY + L.marqueeH * 0.5 - 0.01, 0.06 + mqD * 0.35);
      animGroup.add(mBulb);
    }
  }
  bulbGeo.dispose();
  sockGeo.dispose();

  // 8. Customer Condiment Bar, Salsa Bottles, Napkin Dispenser & Tip Jar (structure knob)
  if (hasCondimentBar) {
    const ledgeZ = L.bodyD * 0.5 + L.ledgeD * 0.52;
    const caddyX = -L.bodyW * 0.30;
    const caddy = markNamedPart(makeMesh('condiment_wood_caddy', makeRecessedPanel(0.24, 0.075, 0.13, 0.016, 0.055, 0.005, { upAxis: '+y' }), matWood));
    caddy.position.set(caddyX, L.counterY + 0.036, ledgeZ);
    animGroup.add(caddy);

    const bottleGeo = makeLatheProfile([
      [0, 0], [L.rBottle, 0], [L.rBottle, 0.115], [0.016, 0.135], [0.006, 0.175], [0, 0.175]
    ], 10);
    const salsaMats = [matSalsaGreen, matSalsaRed, matCrema];
    for (let s = 0; s < 3; s++) {
      const bt = makeMesh(`salsa_bottle_${s + 1}`, bottleGeo, salsaMats[s]);
      bt.position.set(caddyX - 0.065 + s * 0.065, L.counterY + 0.016, ledgeZ);
      bt.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(bt);
    }
    bottleGeo.dispose();

    const napkinBox = markNamedPart(makeMesh('napkin_dispenser', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.145, 0.10, 0.012, 2, 2.5)), matSteel));
    napkinBox.position.set(L.bodyW * 0.33, L.counterY + 0.072, ledgeZ);
    napkinBox.rotation.y = -0.18;
    const napkinPeek = makeMesh('napkin_stack_peek', makeRoundedBox(0.075, 0.085, 0.012, 0.003, 1, 2.4), matCream);
    napkinPeek.position.set(L.bodyW * 0.33 - 0.009, L.counterY + 0.078, ledgeZ + 0.048);
    napkinPeek.rotation.y = -0.18;
    animGroup.add(napkinBox, napkinPeek);

    const jarGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.046, 0.095], [0.034, 0.115], [0.038, 0.128], [0, 0.128]], 10);
    const tipJar = makeMesh('customer_tip_jar', jarGeo, matGlass, false);
    tipJar.position.set(L.bodyW * 0.21, L.counterY, ledgeZ - 0.02);
    const jarLid = makeMesh('customer_tip_jar_lid', makeRoundedBox(0.076, 0.016, 0.076, 0.006, 1, 2.4), matBrass);
    jarLid.position.set(L.bodyW * 0.21, L.counterY + 0.128, ledgeZ - 0.02);
    animGroup.add(tipJar, jarLid);
    jarGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY, L.bodyD * 0.5 + L.ledgeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.winW * 0.22, L.counterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.winW * 0.22, L.counterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', drawerOff, [0, 0.01, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topRoofY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerBody, counterSlab], {
    name: 'col_kiosk_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lintelMesh, roofCap], {
    name: 'col_kiosk_header',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hatchFrame, {
    name: 'col_awning_hatch',
    type: 'box',
    parentNode: lidOff,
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