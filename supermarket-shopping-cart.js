// Asset: supermarket_shopping_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi tubular steel supermarket cart with tapered wire basket, 4 swivel casters, hinged child-seat gate, scanner dock, and optional groceries.
// Rig: hinge_mechanism (lid_pivot at rear basket rim -> lid_open_offset), alignMode: bottom-only, +Z front.

export const meta = {
  id: 'supermarket_shopping_cart',
  name: 'Supermarket Shopping Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cargo_carrier', 'customizable_colorway'],
  sceneTags: ['retail', 'supermarket', 'shopping_cart', 'grocery', 'store', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Main basket floor center for stacking grocery bags or boxes',
    interior_socket: 'Inside upper basket cavity for loose items and produce pickups',
    seat_point: 'Fold-out child seat tray mounted on the hinged rear gate',
    top_stack: 'Lower tubular bottle rack for heavy cases and packs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'fresh_market_green', 'metro_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.04
    },
    hasGroceries: {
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
      label: 'Classic Market Cart',
      values: { colorway: 'classic_red', accentColor: '', basketLength: 0.92, hasGroceries: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Basket',
      values: { colorway: 'fresh_market_green', accentColor: '', basketLength: 0.76, hasGroceries: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Hypermarket Family Cart',
      values: { colorway: 'metro_cobalt', accentColor: '', basketLength: 1.12, hasGroceries: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Scanner Night Cart',
      values: { colorway: 'metro_cobalt', accentColor: '#00E5FF', basketLength: 0.96, hasGroceries: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Nesting Cart',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', basketLength: 1.04, hasGroceries: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'supermarket_display_shelf',
    'handheld_shopping_basket',
    'produce_weighing_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'fresh_market_green', 'metro_cobalt'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketLength = clamp(options.basketLength, 0.76, 1.12, 0.92);
  const hasGroceries = options.hasGroceries !== undefined ? Boolean(options.hasGroceries) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketLength, hasGroceries, openAmount, nightMode, scale: scaleVal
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
    classic_red:        { plastic: '#D63842', steel: '#C8D2DC', darkMetal: '#3A414C', rubber: '#282C34', paper: '#C79B63', carton: '#F5EFE2', produce: '#4AA648', citrus: '#F29B30', glow: '#FF9E2C' },
    fresh_market_green: { plastic: '#2E9658', steel: '#C6D2D8', darkMetal: '#364042', rubber: '#272C2E', paper: '#C99E67', carton: '#FFF5E0', produce: '#56B446', citrus: '#F5B83D', glow: '#00E5FF' },
    metro_cobalt:       { plastic: '#2B6CD4', steel: '#C2CEDC', darkMetal: '#343B48', rubber: '#252932', paper: '#C2955D', carton: '#EEF4FB', produce: '#44A052', citrus: '#FF8A4C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = 0.56 * S;
  const cartL = basketLength * S;
  const halfL = cartL * 0.5;
  const halfWRear = cartW * 0.5;
  const halfWFront = cartW * 0.42;
  const rWheel = 0.062 * S;
  const tireW = 0.036 * S;
  const chassisY = 0.165 * S;
  const trayY = chassisY + 0.024 * S;
  const basketBotY = 0.50 * S;
  const basketTopY = 0.88 * S;
  const handleY = 0.98 * S;
  const handleZ = -halfL - 0.11 * S;
  const seatHingeY = basketTopY - 0.035 * S;
  const seatHingeZ = -halfL + 0.022 * S;
  const rTube = 0.015 * S;
  const rWire = 0.0065 * S;
  const wheelX = halfWRear * 0.84;
  const wheelZFront = halfL * 0.68;
  const wheelZRear = -halfL * 0.76;

  const L = strictLayout({
    S, cartW, cartL, halfL, halfWRear, halfWFront,
    rWheel, tireW, chassisY, trayY, basketBotY, basketTopY,
    handleY, handleZ, seatHingeY, seatHingeZ, rTube, rWire,
    wheelX, wheelZFront, wheelZRear, hasGroceries
  });

  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_cart_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPlastic = makeMat('mat_cart_plastic', 'primary_surface', {
    color: pal.plastic, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matPaper = makeMat('mat_cart_paper', 'wood_natural', {
    color: pal.paper, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
  });
  const matCarton = makeMat('mat_cart_carton', 'secondary_trim', {
    color: pal.carton, roughness: 0.64, metalness: 0.02
  });
  const matProduce = makeMat('mat_cart_produce', 'cloth_accent', {
    color: pal.produce, roughness: 0.72, metalness: 0.02
  });
  const matCitrus = makeMat('mat_cart_citrus', 'organic_skin', {
    color: pal.citrus, roughness: 0.48, metalness: 0.02
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_plastic) matByName.mat_cart_plastic.color.set(p.plastic);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_dark_metal) matByName.mat_cart_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cart_carton) matByName.mat_cart_carton.color.set(p.carton);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(g);
      setDayEmissive(matByName.mat_cart_glow, g, 0.18);
      setNightEmissive(matByName.mat_cart_glow, g, 1.40);
    }
  });

  // 1. Four Swivel Caster Wheels (Tire + Hub + Fork Yoke + Swivel Stem)
  const tireGeo = makeLatheProfile([
    [0, -L.tireW * 0.5],
    [L.rWheel * 0.86, -L.tireW * 0.5],
    [L.rWheel, -L.tireW * 0.32],
    [L.rWheel, L.tireW * 0.32],
    [L.rWheel * 0.86, L.tireW * 0.5],
    [0, L.tireW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.tireW * 0.54],
    [L.rWheel * 0.48, -L.tireW * 0.54],
    [L.rWheel * 0.52, 0],
    [L.rWheel * 0.48, L.tireW * 0.54],
    [0, L.tireW * 0.54]
  ], 12);
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.018 * S],
    [0.014 * S, 0.024 * S],
    [0.014 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 10);

  const casterCoords = [
    ['fl', L.wheelX, L.wheelZFront],
    ['fr', -L.wheelX, L.wheelZFront],
    ['bl', L.wheelX, L.wheelZRear],
    ['br', -L.wheelX, L.wheelZRear]
  ];
  for (const [tag, cx, cz] of casterCoords) {
    const tire = markNamedPart(makeMesh(`cart_wheel_${tag}`, tireGeo, matRubber));
    tire.rotation.z = Math.PI * 0.5;
    tire.position.set(cx, L.rWheel, cz);
    const hub = makeMesh(`cart_hub_${tag}`, hubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(cx, L.rWheel, cz);
    const stem = makeMesh(`cart_caster_stem_${tag}`, stemGeo, matDarkMetal);
    stem.position.set(cx, L.chassisY - 0.044 * S, cz + 0.016 * S);
    animGroup.add(tire, hub, stem);

    for (const sx of [-1, 1]) {
      const axX = cx + sx * (L.tireW * 0.5 + 0.006 * S);
      makeStrutBetween(
        `cart_fork_${tag}_${sx > 0 ? 'l' : 'r'}`,
        [axX, L.rWheel, cz],
        [cx + sx * 0.014 * S, L.chassisY - 0.024 * S, cz + 0.016 * S],
        0.0075 * S,
        matDarkMetal,
        { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );
    }
  }
  tireGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

  // 2. Tubular Steel U-Base Chassis & Lower Bottle Rack
  const basePath = [
    [L.wheelX, L.chassisY, -L.halfL * 0.86],
    [L.wheelX, L.chassisY, L.halfL * 0.72],
    [L.halfWFront * 0.78, L.chassisY, L.halfL * 0.94],
    [0, L.chassisY, L.halfL * 0.98],
    [-L.halfWFront * 0.78, L.chassisY, L.halfL * 0.94],
    [-L.wheelX, L.chassisY, L.halfL * 0.72],
    [-L.wheelX, L.chassisY, -L.halfL * 0.86]
  ];
  const baseFrame = markNamedPart(makeMesh(
    'cart_base_frame',
    makeTaperedTube(basePath, L.rTube, 28, 10, { capEnds: true }),
    matSteel
  ));
  animGroup.add(baseFrame);

  makeStrutBetween('cart_base_cross_rear', [L.wheelX, L.chassisY, L.wheelZRear], [-L.wheelX, L.chassisY, L.wheelZRear], L.rTube * 0.88, matSteel, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('cart_base_cross_mid', [L.wheelX, L.chassisY, 0.04 * S], [-L.wheelX, L.chassisY, 0.04 * S], L.rTube * 0.82, matSteel, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('cart_base_cross_front', [L.wheelX, L.chassisY, L.wheelZFront], [-L.wheelX, L.chassisY, L.wheelZFront], L.rTube * 0.82, matSteel, { parent: animGroup, embed: 0.014 * S });

  for (let i = -2; i <= 2; i++) {
    const rx = i * (L.wheelX * 0.38);
    makeStrutBetween(`cart_tray_bar_${i + 3}`, [rx, L.trayY, L.wheelZRear - 0.02 * S], [rx, L.trayY, L.wheelZFront + 0.06 * S], L.rWire, matSteel, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
  }

  // 3. Rear Swept Handle Uprights & Front Support A-Frame Struts
  for (const sgn of [1, -1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const uprightPts = [
      [sgn * L.wheelX, L.chassisY, L.wheelZRear - 0.02 * S],
      [sgn * (L.halfWRear * 0.94), L.basketBotY - 0.04 * S, -L.halfL * 0.90],
      [sgn * L.halfWRear, L.basketTopY - 0.02 * S, -L.halfL],
      [sgn * L.halfWRear, L.handleY, L.handleZ]
    ];
    const upright = markNamedPart(makeMesh(
      `cart_upright_${side}`,
      makeTaperedTube(uprightPts, L.rTube * 0.95, 20, 10, { capEnds: true }),
      matSteel
    ));
    animGroup.add(upright);

    makeStrutBetween(
      `cart_front_strut_${side}`,
      [sgn * L.wheelX, L.chassisY, L.halfL * 0.22],
      [sgn * (L.halfWFront * 0.96), L.basketBotY + 0.01 * S, L.halfL * 0.46],
      L.rTube * 0.85,
      matSteel,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `cart_rear_brace_${side}`,
      [sgn * L.wheelX, L.chassisY, L.wheelZRear + 0.08 * S],
      [sgn * (L.halfWRear * 0.92), L.basketBotY + 0.01 * S, -L.halfL * 0.34],
      L.rTube * 0.78,
      matSteel,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
  }

  // 4. Push Handle Bar, End-Caps, Coin Lock & Smart Scanner Dock (Asymmetric Hero Detail)
  const handleGeo = makeLatheProfile([
    [0, -L.halfWRear],
    [0.020 * S, -L.halfWRear],
    [0.022 * S, -L.halfWRear * 0.65],
    [0.022 * S, L.halfWRear * 0.65],
    [0.020 * S, L.halfWRear],
    [0, L.halfWRear]
  ], 14);
  const handleBar = markNamedPart(makeMesh('cart_push_handle', handleGeo, matPlastic));
  handleBar.rotation.z = Math.PI * 0.5;
  handleBar.position.set(0, L.handleY, L.handleZ);
  animGroup.add(handleBar);
  handleGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  for (const sgn of [1, -1]) {
    const cap = makeMesh(`cart_handle_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matPlastic);
    cap.position.set(sgn * (L.halfWRear + 0.004 * S), L.handleY, L.handleZ + 0.006 * S);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Right-side coin deposit lock box (-X)
  const coinLock = markNamedPart(makeMesh('cart_coin_lock', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.058 * S, 0.064 * S, 0.010 * S, 2, 2.6)), matDarkMetal));
  coinLock.position.set(-L.halfWRear * 0.62, L.handleY - 0.012 * S, L.handleZ + 0.018 * S);
  const coinSlot = makeMesh('cart_coin_slot', makeRoundedBox(0.032 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matSteel);
  coinSlot.position.set(-L.halfWRear * 0.62, L.handleY + 0.018 * S, L.handleZ + 0.018 * S);
  animGroup.add(coinLock, coinSlot);

  // Left-side smart barcode scanner cradle + night LED (+X)
  const scannerCradle = markNamedPart(makeMesh('cart_scanner_dock', bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.072 * S, 0.012 * S, 2, 2.5)), matDarkMetal));
  scannerCradle.position.set(L.halfWRear * 0.58, L.handleY + 0.006 * S, L.handleZ + 0.022 * S);
  scannerCradle.rotation.x = -0.25;
  const scannerLed = makeMesh('cart_scanner_led', makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4), matGlow, false);
  scannerLed.position.set(L.halfWRear * 0.58, L.handleY + 0.036 * S, L.handleZ + 0.004 * S);
  animGroup.add(scannerCradle, scannerLed);

  // 5. Tapered Open Wire-Grid Basket (Top Rim + Bottom Rim + Stepped Wire Grids)
  const topRimPts = [
    [L.halfWRear, L.basketTopY, -L.halfL],
    [L.halfWFront, L.basketTopY, L.halfL],
    [-L.halfWFront, L.basketTopY, L.halfL],
    [-L.halfWRear, L.basketTopY, -L.halfL]
  ];
  const botRearW = L.halfWRear * 0.88;
  const botFrontW = L.halfWFront * 0.86;
  const botRimPts = [
    [botRearW, L.basketBotY, -L.halfL * 0.92],
    [botFrontW, L.basketBotY, L.halfL * 0.90],
    [-botFrontW, L.basketBotY, L.halfL * 0.90],
    [-botRearW, L.basketBotY, -L.halfL * 0.92]
  ];
  const topRim = markNamedPart(makeMesh('cart_basket_top_rim', makeTaperedTube(topRimPts, L.rTube * 0.85, 32, 8, { closed: true }), matSteel));
  const botRim = markNamedPart(makeMesh('cart_basket_bot_rim', makeTaperedTube(botRimPts, L.rTube * 0.78, 32, 8, { closed: true }), matSteel));
  animGroup.add(topRim, botRim);

  // Basket floor wire grid (longitudinal & transverse stepped in Y to avoid Z-fighting)
  const floorLongCount = 5;
  for (let i = 0; i < floorLongCount; i++) {
    const t = (i + 1) / (floorLongCount + 1);
    const s = -1 + 2 * t;
    makeStrutBetween(
      `cart_floor_long_${i + 1}`,
      [s * botRearW, L.basketBotY + 0.004 * S, -L.halfL * 0.92],
      [s * botFrontW, L.basketBotY + 0.004 * S, L.halfL * 0.90],
      L.rWire * 0.85,
      matSteel,
      { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
    );
  }
  const floorCrossCount = 5;
  for (let i = 0; i < floorCrossCount; i++) {
    const u = (i + 1) / (floorCrossCount + 1);
    const zPos = -L.halfL * 0.92 + u * (L.halfL * 1.82);
    const xSpan = botRearW + u * (botFrontW - botRearW);
    makeStrutBetween(
      `cart_floor_cross_${i + 1}`,
      [xSpan, L.basketBotY - 0.004 * S, zPos],
      [-xSpan, L.basketBotY - 0.004 * S, zPos],
      L.rWire * 0.85,
      matSteel,
      { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
    );
  }

  // Left & right flared side wire walls (horizontals outer, verticals stepped 0.007*S inner)
  for (const sgn of [1, -1]) {
    const side = sgn > 0 ? 'l' : 'r';
    for (let hIdx = 1; hIdx <= 3; hIdx++) {
      const f = hIdx / 4;
      const yH = L.basketBotY + f * (L.basketTopY - L.basketBotY);
      const xRear = sgn * (botRearW + f * (L.halfWRear - botRearW));
      const xFront = sgn * (botFrontW + f * (L.halfWFront - botFrontW));
      const zRear = -L.halfL * (0.92 + f * 0.08);
      const zFront = L.halfL * (0.90 + f * 0.10);
      makeStrutBetween(`cart_side_h_${side}_${hIdx}`, [xRear, yH, zRear], [xFront, yH, zFront], L.rWire * 0.85, matSteel, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
    }
    for (let vIdx = 0; vIdx < 5; vIdx++) {
      const u = (vIdx + 0.5) / 5;
      const xBot = sgn * (botRearW + u * (botFrontW - botRearW) - 0.007 * S);
      const xTop = sgn * (L.halfWRear + u * (L.halfWFront - L.halfWRear) - 0.007 * S);
      const zBot = -L.halfL * 0.92 + u * (L.halfL * 1.82);
      const zTop = -L.halfL + u * (L.halfL * 2.0);
      makeStrutBetween(`cart_side_v_${side}_${vIdx + 1}`, [xBot, L.basketBotY, zBot], [xTop, L.basketTopY, zTop], L.rWire * 0.82, matSteel, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
    }
  }

  // Front tapered wire grille
  for (let hIdx = 1; hIdx <= 3; hIdx++) {
    const f = hIdx / 4;
    const yH = L.basketBotY + f * (L.basketTopY - L.basketBotY);
    const xSpan = botFrontW + f * (L.halfWFront - botFrontW);
    const zF = L.halfL * (0.90 + f * 0.10);
    makeStrutBetween(`cart_front_h_${hIdx}`, [xSpan, yH, zF], [-xSpan, yH, zF], L.rWire * 0.85, matSteel, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
  }
  for (let vIdx = 0; vIdx < 4; vIdx++) {
    const s = -0.66 + vIdx * 0.44;
    makeStrutBetween(
      `cart_front_v_${vIdx + 1}`,
      [s * botFrontW, L.basketBotY, L.halfL * 0.90 - 0.007 * S],
      [s * L.halfWFront, L.basketTopY, L.halfL - 0.007 * S],
      L.rWire * 0.82,
      matSteel,
      { parent: animGroup, embed: 0.010 * S, radialSeg: 6 }
    );
  }

  // Front corner protective bumper guards + Front branded nose plaque with Decal & Night Reflector
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.056 * S, 0.056 * S, 0.014 * S, 2, 2.4));
  for (const sgn of [1, -1]) {
    const topBump = makeMesh(`cart_bumper_top_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matPlastic);
    topBump.position.set(sgn * L.halfWFront, L.basketTopY, L.halfL);
    const botBump = makeMesh(`cart_bumper_bot_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matPlastic);
    botBump.position.set(sgn * botFrontW, L.basketBotY, L.halfL * 0.90);
    animGroup.add(topBump, botBump);
  }
  bumperGeo.dispose();

  const plaqueW = L.halfWFront * 1.15;
  const plaqueH = 0.125 * S;
  const plaqueY = (L.basketBotY + L.basketTopY) * 0.52;
  const plaqueZ = L.halfL * 0.97 + 0.014 * S;
  const nosePlaque = markNamedPart(makeMesh(
    'cart_front_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)),
    matPlastic
  ));
  nosePlaque.position.set(0, plaqueY, plaqueZ);
  nosePlaque.rotation.x = -0.10;
  animGroup.add(nosePlaque);

  const frontReflector = makeMesh('cart_front_reflector', makeRoundedBox(plaqueW * 0.72, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
  frontReflector.position.set(0, L.basketBotY + 0.032 * S, L.halfL * 0.92 + 0.012 * S);
  animGroup.add(frontReflector);

  const matPlaqueDecal = makeCanvasDecal('mat_cart_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2E35';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D63842';
    ctx2d.fillRect(16, 16, w - 32, 26);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH MART', w * 0.5, 29, w - 44);
    ctx2d.fillStyle = '#2A2E35';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CART #07', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.05 });
  mountSurfaceDecal('cart_front_logo_decal', nosePlaque, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Articulated Rear Child-Seat Flap / Nesting Gate (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatHingeY, L.seatHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const gateW = L.halfWRear * 1.76;
  const gateH = (L.basketTopY - L.basketBotY) * 0.86;
  const gateBack = markNamedPart(makeMesh(
    'cart_child_seat_back',
    bakeConvexEdgeHighlight(makeRoundedBox(gateW, gateH * 0.58, 0.022 * S, 0.009 * S, 2, 2.5)),
    matPlastic
  ));
  gateBack.position.set(0, -gateH * 0.34, 0.012 * S);
  lidOffset.add(gateBack);

  const seatFlapD = 0.20 * S;
  const seatFlap = markNamedPart(makeMesh(
    'cart_child_seat_tray',
    bakeConvexEdgeHighlight(makeRoundedBox(gateW * 0.94, 0.022 * S, seatFlapD, 0.008 * S, 2, 2.5)),
    matPlastic
  ));
  seatFlap.position.set(0, -gateH * 0.58, seatFlapD * 0.5 + 0.012 * S);
  lidOffset.add(seatFlap);

  const buckle = makeMesh('cart_seat_buckle', makeRoundedBox(0.054 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.5), matDarkMetal);
  buckle.position.set(0, -gateH * 0.34, 0.028 * S);
  lidOffset.add(buckle);

  for (const sgn of [1, -1]) {
    makeStrutBetween(
      `cart_gate_rail_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * gateW * 0.48, -0.01 * S, 0.006 * S],
      [sgn * gateW * 0.44, -gateH * 0.94, 0.006 * S],
      L.rWire,
      matSteel,
      { parent: lidOffset, embed: 0.008 * S, radialSeg: 6 }
    );
  }
  makeStrutBetween('cart_gate_bot_bar', [gateW * 0.44, -gateH * 0.94, 0.006 * S], [-gateW * 0.44, -gateH * 0.94, 0.006 * S], L.rWire, matSteel, { parent: lidOffset, embed: 0.008 * S, radialSeg: 6 });

  // 7. Optional Curated Stylized Groceries (Positioned Forward of Child-Seat Sweep Zone)
  if (L.hasGroceries) {
    const floorY = L.basketBotY + 0.012 * S;
    const bagH = 0.28 * S;
    const bagX = -0.10 * S;
    const bagZ = L.halfL * 0.30;
    const groceryBag = markNamedPart(makeMesh(
      'cart_grocery_bag',
      makeRoundedBox(0.18 * S, bagH, 0.14 * S, 0.016 * S, 2, 2.4, 1.08),
      matPaper
    ));
    groceryBag.position.set(bagX, floorY + bagH * 0.5, bagZ);
    groceryBag.rotation.set(0, 0.08 + (rand() - 0.5) * 0.04, 0.03);
    animGroup.add(groceryBag);

    const baguetteGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.03 * S], [0.032 * S, 0.12 * S], [0.032 * S, 0.24 * S], [0.020 * S, 0.31 * S], [0, 0.34 * S]
    ], 10);
    const baguette = makeMesh('cart_baguette', baguetteGeo, matPaper);
    baguette.position.set(bagX - 0.03 * S, floorY + bagH * 0.52, bagZ - 0.01 * S);
    baguette.rotation.set(-0.18, 0.15, 0.24);
    animGroup.add(baguette);
    baguetteGeo.dispose();

    const greens = makeMesh('cart_leafy_greens', makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: 11 }), matProduce);
    greens.position.set(bagX + 0.038 * S, floorY + bagH + 0.015 * S, bagZ + 0.015 * S);
    animGroup.add(greens);

    // Stylized Milk Carton
    const milkH = 0.20 * S;
    const milkX = 0.11 * S;
    const milkZ = L.halfL * 0.24;
    const milkBody = markNamedPart(makeMesh('cart_milk_carton', makeRoundedBox(0.095 * S, milkH, 0.095 * S, 0.010 * S, 2, 2.5), matCarton));
    milkBody.position.set(milkX, floorY + milkH * 0.5, milkZ);
    milkBody.rotation.y = -0.14;
    const gableGeo = makeBeveledExtrude([[-0.045 * S, 0], [0.045 * S, 0], [0, 0.044 * S]], 0.088 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 });
    const milkTop = makeMesh('cart_milk_gable', gableGeo, matPlastic);
    milkTop.position.set(milkX, floorY + milkH - 0.004 * S, milkZ);
    milkTop.rotation.y = -0.14;
    animGroup.add(milkBody, milkTop);
    gableGeo.dispose();

    // Cereal / Snack Box
    const boxH = 0.24 * S;
    const cerealBox = markNamedPart(makeMesh('cart_cereal_box', makeRoundedBox(0.16 * S, boxH, 0.068 * S, 0.008 * S, 2, 2.5), matPlastic));
    cerealBox.position.set(0.02 * S, floorY + boxH * 0.5, L.halfL * 0.56);
    cerealBox.rotation.y = 0.10;
    animGroup.add(cerealBox);

    // Three Plump Vinyl Citrus Fruits
    const orangeGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.4, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 19 });
    for (const [idx, ox, oz] of [[1, 0.10, L.halfL * 0.48], [2, 0.14, L.halfL * 0.62], [3, -0.11, L.halfL * 0.60]]) {
      const fruit = makeMesh(`cart_fruit_${idx}`, orangeGeo, matCitrus);
      fruit.position.set(ox * S, floorY + 0.038 * S, oz);
      animGroup.add(fruit);
    }
    orangeGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.basketBotY + 0.015 * S, L.halfL * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.basketBotY + 0.14 * S, L.halfL * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('seat_point', lidOffset, [0, -gateH * 0.54, seatFlapD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.trayY + 0.015 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cart_body',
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