// Asset: retail_shopping_basket | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Dual-handle articulated retail shopping basket with hollow ribbed cavity, smart RFID rim indicator, and optional packed groceries.

export const meta = {
  id: 'retail_shopping_basket',
  name: 'Retail Shopping Basket',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'carry_handles', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'supermarket', 'basket', 'grocery', 'store', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor of the hollow basket cavity for groceries or small pickups',
    slot_1: 'Left interior cargo slot inside the basket',
    slot_2: 'Right interior cargo slot inside the basket',
    top_stack: 'Top rim reference point for nesting or stacking lightweight items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'supermarket_red',
      options: ['supermarket_red', 'organic_green', 'boutique_navy', 'sunshine_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.58,
      step: 0.03
    },
    hasGroceries: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Classic Red Grocery Basket',
      values: { colorway: 'supermarket_red', accentColor: '', basketWidth: 0.48, hasGroceries: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Express Basket',
      values: { colorway: 'boutique_navy', accentColor: '', basketWidth: 0.40, hasGroceries: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Organic Market Basket',
      values: { colorway: 'organic_green', accentColor: '', basketWidth: 0.58, hasGroceries: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart RFID Night Checkout',
      values: { colorway: 'boutique_navy', accentColor: '#00E5FF', basketWidth: 0.51, hasGroceries: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Sunshine Basket',
      values: { colorway: 'sunshine_yellow', accentColor: '#FF9E2C', basketWidth: 0.54, hasGroceries: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retail_checkout_counter',
    'retail_shopping_cart',
    'retail_display_shelf',
    'retail_barcode_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['supermarket_red', 'organic_green', 'boutique_navy', 'sunshine_yellow'], 'supermarket_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.40, 0.58, 0.48);
  const hasGroceries = options.hasGroceries !== undefined ? Boolean(options.hasGroceries) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, basketWidth, hasGroceries, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    supermarket_red: { shell: '#D93B43', trim: '#2E343E', metal: '#C2CDD8', badge: '#FFF6E5', led: '#00E5FF', labelBg: '#C93B4B' },
    organic_green:   { shell: '#3B8C5A', trim: '#2D3A32', metal: '#C8D2DC', badge: '#F7F1E1', led: '#56E39F', labelBg: '#2E6F40' },
    boutique_navy:   { shell: '#2B4C7E', trim: '#1F242D', metal: '#D4A24C', badge: '#EEF5FB', led: '#00E5FF', labelBg: '#2F6FD6' },
    sunshine_yellow: { shell: '#E8B230', trim: '#3A414A', metal: '#B8C4D0', badge: '#FFF8E7', led: '#FF9E2C', labelBg: '#D9822B' }
  };
  const pal = PALETTES[colorway] || PALETTES.supermarket_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = basketWidth * S;
  const bodyD = 0.34 * S;
  const bodyH = 0.24 * S;
  const footH = 0.016 * S;
  const wallT = 0.022 * S;
  const cavityD = bodyH - 0.024 * S;
  const cavityFloorY = footH + (bodyH - cavityD);
  const rimH = 0.028 * S;
  const rimW = bodyW + 0.036 * S;
  const rimD = bodyD + 0.036 * S;
  const rimY = footH + bodyH;
  const handleHingeX = bodyW * 0.5 + 0.008 * S;
  const handleHingeZ = 0.026 * S;
  const handlePivotY = rimY + rimH * 0.5 + 0.015 * S;
  const handleArmLen = 0.168 * S;
  const handleMaxRad = 1.618;
  const rHandleRod = 0.0075 * S;
  const rGrip = 0.014 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, wallT, cavityD, cavityFloorY,
    rimH, rimW, rimD, rimY, handleHingeX, handleHingeZ,
    handlePivotY, handleArmLen, handleMaxRad, rHandleRod, rGrip, smoothVal
  });

  const matShell = makeMat('mat_basket_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04,
    microKind: 'woven_basket', normalScale: 0.32
  });
  const matTrim = makeMat('mat_basket_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microKind: 'rubber', normalScale: 0.35
  });
  const matMetal = makeMat('mat_basket_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBadge = makeMat('mat_basket_badge', 'cloth_accent', {
    color: pal.badge, roughness: 0.58, metalness: 0.02
  });
  const matBread = makeMat('mat_grocery_bread', 'wood_natural', {
    color: '#C98A42', roughness: 0.84, metalness: 0.01, microKind: 'cork', normalScale: 0.45
  });
  const matCarton = makeMat('mat_grocery_carton', 'cloth_accent', {
    color: '#F4F7FA', roughness: 0.64, metalness: 0.02
  });
  const matCartonTop = makeMat('mat_grocery_carton_top', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.52, metalness: 0.02
  });
  const matAppleRed = makeMat('mat_grocery_apple_red', 'organic_skin', {
    color: '#D63838', roughness: 0.32, metalness: 0.02
  });
  const matAppleGreen = makeMat('mat_grocery_apple_green', 'organic_skin', {
    color: '#6BBF45', roughness: 0.34, metalness: 0.02
  });
  const matLeaf = makeMat('mat_grocery_leaf', 'organic_skin', {
    color: '#3E8E41', roughness: 0.78, metalness: 0.01
  });
  const matCanLabel = makeMat('mat_grocery_can_label', 'secondary_trim', {
    color: '#E05A3A', roughness: 0.44, metalness: 0.08
  });
  const matSmartLed = makeMat('mat_smart_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.supermarket_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_basket_shell) matByName.mat_basket_shell.color.set(p.shell);
    if (matByName.mat_basket_trim) matByName.mat_basket_trim.color.set(p.trim);
    if (matByName.mat_basket_metal) matByName.mat_basket_metal.color.set(p.metal);
    if (matByName.mat_basket_badge) matByName.mat_basket_badge.color.set(p.badge);
    if (matByName.mat_smart_led) {
      matByName.mat_smart_led.color.set(gHex);
      setDayEmissive(matByName.mat_smart_led, gHex, 0.18);
      setNightEmissive(matByName.mat_smart_led, gHex, 1.40);
    }
  });

  // 1. Primary Hollow Basket Tub
  const tubGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('basket_tub', tubGeo, matShell));
  tubMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  // Seamless Extruded Upper Rim Collar (zero seam Z-fighting)
  const rimOuterHalfW = L.rimW * 0.5;
  const rimOuterHalfD = L.rimD * 0.5;
  const rimInnerHalfW = L.bodyW * 0.5 - L.wallT + 0.002 * S;
  const rimInnerHalfD = L.bodyD * 0.5 - L.wallT + 0.002 * S;
  const rimOuterPts = [
    [-rimOuterHalfW, -rimOuterHalfD],
    [rimOuterHalfW, -rimOuterHalfD],
    [rimOuterHalfW, rimOuterHalfD],
    [-rimOuterHalfW, rimOuterHalfD]
  ];
  const rimInnerHole = [
    [-rimInnerHalfW, -rimInnerHalfD],
    [-rimInnerHalfW, rimInnerHalfD],
    [rimInnerHalfW, rimInnerHalfD],
    [rimInnerHalfW, -rimInnerHalfD]
  ];
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimH, 0.006 * S, {
    axis: 'y',
    cornerRadius: 0.022 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    holes: [rimInnerHole]
  }));
  const rimMesh = markNamedPart(makeMesh('basket_rim_collar', rimGeo, matShell));
  rimMesh.position.set(0, L.rimY, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 2. Base Skid Feet & Bottom Structural Runners
  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.058 * S, 0.008 * S, 2, L.smoothVal);
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH - 0.012 * S, 0.032 * S, 0.008 * S, 2, L.smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`basket_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), L.footH * 0.5 + 0.004 * S, sz * (L.bodyD * 0.5 - 0.040 * S));
      animGroup.add(foot);

      const post = makeMesh(`basket_corner_bumper_${tag}`, cornerPostGeo, matShell);
      post.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.footH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.008 * S));
      animGroup.add(post);
    }
  }
  footGeo.dispose();
  cornerPostGeo.dispose();

  const runnerGeo = makeRoundedBox(L.bodyW - 0.14 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, L.smoothVal);
  for (const sz of [-1, 1]) {
    const runner = makeMesh(`basket_bottom_runner_${sz > 0 ? 'f' : 'b'}`, runnerGeo, matTrim);
    runner.position.set(0, L.footH * 0.5 + 0.003 * S, sz * (L.bodyD * 0.26));
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  // 3. Exterior Ribbed Ventilation Slats (Front, Back, Left & Right for 4-view detail)
  const fbRibGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.72, 0.014 * S, 0.005 * S, 1, 2.5);
  const fbRibCount = 4;
  for (const sz of [-1, 1]) {
    for (let i = 0; i < fbRibCount; i++) {
      const u = (i / (fbRibCount - 1)) - 0.5;
      const rx = u * (L.bodyW - 0.12 * S);
      if (Math.abs(rx) < 0.095 * S) continue;
      const rib = makeMesh(`basket_rib_${sz > 0 ? 'f' : 'b'}_${i}`, fbRibGeo, matShell);
      rib.position.set(rx, L.footH + L.bodyH * 0.48, sz * (L.bodyD * 0.5 + 0.003 * S));
      animGroup.add(rib);
    }
  }
  fbRibGeo.dispose();

  const sideRibGeo = makeRoundedBox(0.014 * S, L.bodyH * 0.72, 0.016 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const [ri, rz] of [[-0.085, 0], [0, 1], [0.085, 2]]) {
      const rib = makeMesh(`basket_rib_${sx > 0 ? 'l' : 'r'}_${rz}`, sideRibGeo, matShell);
      rib.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.footH + L.bodyH * 0.48, ri * S);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // Horizontal mid-belly guard rails on sides
  const sideBeltGeo = makeRoundedBox(0.016 * S, 0.022 * S, L.bodyD - 0.048 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const belt = makeMesh(`basket_side_belt_${sx > 0 ? 'l' : 'r'}`, sideBeltGeo, matTrim);
    belt.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.52, 0);
    animGroup.add(belt);
  }
  sideBeltGeo.dispose();

  // 4. Front & Rear Molded Brand Plaques + Canvas Decals + Smart RFID LED Pod
  const plaqueW = 0.165 * S;
  const plaqueH = 0.092 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.006 * S, 2, 2.5));
  const frontPlaque = markNamedPart(makeMesh('basket_plaque_front', plaqueGeo, matBadge));
  frontPlaque.position.set(0, L.footH + L.bodyH * 0.54, L.bodyD * 0.5 + 0.005 * S);
  const rearPlaque = markNamedPart(makeMesh('basket_plaque_rear', plaqueGeo, matBadge));
  rearPlaque.position.set(0, L.footH + L.bodyH * 0.54, -(L.bodyD * 0.5 + 0.005 * S));
  animGroup.add(frontPlaque, rearPlaque);
  plaqueGeo.dispose();

  const matStoreDecal = makeCanvasDecal('mat_store_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D93B43';
    ctx2d.fillRect(16, 16, w - 32, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH MART', w * 0.5, 35, w - 44);
    ctx2d.fillStyle = '#2E343E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('EXPRESS BASKET', w * 0.5, 76, w - 40);
    for (let bx = 36; bx < w - 36; bx += 10) {
      ctx2d.fillRect(bx, 94, (bx % 20 === 0) ? 5 : 2, 18);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.04, transparent: false });

  mountSurfaceDecal('basket_front_logo', frontPlaque, matStoreDecal, [plaqueW * 0.88, plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('basket_rear_logo', rearPlaque, matStoreDecal, [plaqueW * 0.88, plaqueH * 0.84], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Smart RFID Rim Sensor Pod + Localized Emissive LED Bar
  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const rfidPod = markNamedPart(makeMesh('basket_rfid_pod', podGeo, matTrim));
  rfidPod.position.set(0, L.rimY, L.rimD * 0.5 + 0.006 * S);
  const ledGeo = makeRoundedBox(0.056 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const rfidLed = markNamedPart(makeMesh('basket_rfid_led', ledGeo, matSmartLed, false));
  rfidLed.position.set(0, L.rimY, L.rimD * 0.5 + 0.014 * S);
  animGroup.add(rfidPod, rfidLed);
  podGeo.dispose();
  ledGeo.dispose();

  // Asymmetric Promo Clip on Front-Right Rim
  const clipGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const promoClip = makeMesh('basket_promo_clip', clipGeo, matTrim);
  promoClip.position.set(-L.rimW * 0.34, L.rimY + 0.012 * S, L.rimD * 0.5 - 0.002 * S);
  promoClip.rotation.y = -0.06;
  const tagCardGeo = makeRoundedBox(0.058 * S, 0.044 * S, 0.006 * S, 0.003 * S, 1, 2.4);
  const promoCard = markNamedPart(makeMesh('basket_promo_card', tagCardGeo, matBadge));
  promoCard.position.set(-L.rimW * 0.34, L.rimY + 0.044 * S, L.rimD * 0.5 + 0.002 * S);
  promoCard.rotation.set(-0.12, -0.06, 0.08);
  animGroup.add(promoClip, promoCard);
  clipGeo.dispose();
  tagCardGeo.dispose();

  const matPromoDecal = makeCanvasDecal('mat_promo_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFD13B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SALE', w * 0.5, h * 0.52, w - 24);
  }, { width: 128, height: 96, roughness: 0.45, metalness: 0.02, transparent: false });
  mountSurfaceDecal('basket_promo_label', promoCard, matPromoDecal, [0.050 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 5. Articulated Dual Folding Carrying Handles (hinge_mechanism, Zeroed Rest Pose)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const pinGeo = makeLatheProfile([
    [0, -0.015 * S], [0.007 * S, -0.015 * S], [0.007 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const gripGeo = makeLatheProfile([
    [0, -0.072 * S],
    [L.rGrip * 0.78, -0.070 * S],
    [L.rGrip, -0.052 * S],
    [L.rGrip * 1.08, 0],
    [L.rGrip, 0.052 * S],
    [L.rGrip * 0.78, 0.070 * S],
    [0, 0.072 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rGrip * 0.88, -0.008 * S], [L.rGrip * 0.88, 0.008 * S], [0, 0.008 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const kTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const knuckle = makeMesh(`basket_hinge_knuckle_${kTag}`, knuckleGeo, matTrim);
      knuckle.position.set(sx * L.handleHingeX, L.rimY + L.rimH * 0.36, sz * L.handleHingeZ);
      animGroup.add(knuckle);

      const pin = makeMesh(`basket_hinge_pin_${kTag}`, pinGeo, matMetal);
      pin.rotation.z = -Math.PI * 0.5;
      pin.position.set(sx * (L.handleHingeX + 0.004 * S), L.handlePivotY, sz * L.handleHingeZ);
      animGroup.add(pin);
    }
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const buildFoldingHandle = (sideTag, dirZ) => {
    const isFront = dirZ > 0;
    const pivotName = isFront ? 'handle_f_pivot' : 'handle_b_pivot';
    const limitsX = isFront ? [-93, 0] : [0, 93];
    const hPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [0, L.handlePivotY, dirZ * L.handleHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: limitsX },
      defaultOpenRatio: openAmount
    }));
    const swingRad = (isFront ? -1 : 1) * openAmount * L.handleMaxRad;
    const hOff = makeOffsetGroup(hPivot, `${sideTag}_offset`, { rot: [swingRad, 0, 0] });

    const hw = L.handleHingeX;
    const armLen = L.handleArmLen;
    const pts = [
      [-hw, 0, 0],
      [-hw * 0.98, 0, dirZ * armLen * 0.58],
      [-hw * 0.84, 0, dirZ * armLen * 0.94],
      [-hw * 0.52, 0, dirZ * armLen],
      [0, 0, dirZ * armLen],
      [hw * 0.52, 0, dirZ * armLen],
      [hw * 0.84, 0, dirZ * armLen * 0.94],
      [hw * 0.98, 0, dirZ * armLen * 0.58],
      [hw, 0, 0]
    ];
    const rodGeo = makeTaperedTube(pts, L.rHandleRod, 24, 10, { profile: 'round', capEnds: true });
    const rodMesh = markNamedPart(makeMesh(`basket_${sideTag}_rod`, rodGeo, matMetal));
    hOff.add(rodMesh);
    rodGeo.dispose();

    const gripMesh = markNamedPart(makeMesh(`basket_${sideTag}_grip`, gripGeo, matTrim));
    gripMesh.rotation.z = -Math.PI * 0.5;
    gripMesh.position.set(0, 0, dirZ * armLen);
    hOff.add(gripMesh);

    for (const cx of [-0.074 * S, 0.074 * S]) {
      const col = makeMesh(`basket_${sideTag}_collar_${cx > 0 ? 'l' : 'r'}`, collarGeo, matMetal);
      col.rotation.z = -Math.PI * 0.5;
      col.position.set(cx, 0, dirZ * armLen);
      hOff.add(col);
    }
  };

  buildFoldingHandle('handle_f', 1);
  buildFoldingHandle('handle_b', -1);
  gripGeo.dispose();
  collarGeo.dispose();

  // 6. Optional Packed Groceries (Structure Knob)
  if (hasGroceries) {
    const innerHalfW = L.bodyW * 0.5 - L.wallT - 0.014 * S;
    const innerHalfD = L.bodyD * 0.5 - L.wallT - 0.014 * S;
    const floorY = L.cavityFloorY;

    // Milk Carton (Back-Left)
    const cartonW = 0.088 * S;
    const cartonH = 0.165 * S;
    const cartonD = 0.088 * S;
    const cartonX = innerHalfW * 0.48;
    const cartonZ = -innerHalfD * 0.34;
    const cartonBodyGeo = makeRoundedBox(cartonW, cartonH, cartonD, 0.008 * S, 2, 2.6);
    const cartonBody = markNamedPart(makeMesh('grocery_milk_carton', cartonBodyGeo, matCarton));
    cartonBody.position.set(cartonX, floorY + cartonH * 0.5, cartonZ);
    cartonBody.rotation.set(0.03, -0.18 + (rand() - 0.5) * 0.05, -0.02);
    animGroup.add(cartonBody);
    cartonBodyGeo.dispose();

    const gableGeo = makeBeveledExtrude([
      [-cartonD * 0.48, 0], [cartonD * 0.48, 0], [0, 0.044 * S]
    ], cartonW * 0.94, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    const cartonGable = makeMesh('grocery_milk_gable', gableGeo, matCartonTop);
    cartonGable.position.set(cartonX, floorY + cartonH - 0.004 * S, cartonZ);
    cartonGable.rotation.copy(cartonBody.rotation);
    animGroup.add(cartonGable);
    gableGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 10);
    const cartonCap = makeMesh('grocery_milk_cap', capGeo, matCartonTop);
    cartonCap.position.set(cartonX - 0.012 * S, floorY + cartonH + 0.018 * S, cartonZ + 0.022 * S);
    cartonCap.rotation.set(0.55, -0.18, 0);
    animGroup.add(cartonCap);
    capGeo.dispose();

    // Artisan French Baguette (Angled Back-Right)
    const breadPts = [
      [-innerHalfW * 0.25, floorY + 0.036 * S, -innerHalfD * 0.38],
      [-innerHalfW * 0.44, floorY + 0.140 * S, -innerHalfD * 0.32],
      [-innerHalfW * 0.62, floorY + 0.255 * S, -innerHalfD * 0.24]
    ];
    const breadGeo = makeTaperedTube(breadPts, [0.026 * S, 0.038 * S, 0.020 * S], 14, 10, {
      profile: 'round', capEnds: true
    });
    const breadMesh = markNamedPart(makeMesh('grocery_baguette', breadGeo, matBread));
    animGroup.add(breadMesh);
    breadGeo.dispose();

    // Soup Can (Front-Left)
    const rCan = 0.042 * S;
    const canH = 0.118 * S;
    const canX = innerHalfW * 0.46;
    const canZ = innerHalfD * 0.42;
    const canBodyGeo = makeLatheProfile([
      [0, 0], [rCan, 0], [rCan, canH], [0, canH]
    ], 14);
    const canRimGeo = makeLatheProfile([
      [0, 0], [rCan * 1.04, 0], [rCan * 1.04, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const canMesh = markNamedPart(makeMesh('grocery_soup_can', canBodyGeo, matCanLabel));
    canMesh.position.set(canX, floorY, canZ);
    const canTopRim = makeMesh('grocery_soup_can_top', canRimGeo, matMetal);
    canTopRim.position.set(canX, floorY + canH - 0.008 * S, canZ);
    const canBotRim = makeMesh('grocery_soup_can_bot', canRimGeo, matMetal);
    canBotRim.position.set(canX, floorY, canZ);
    animGroup.add(canMesh, canTopRim, canBotRim);
    canBodyGeo.dispose();
    canRimGeo.dispose();

    // Fresh Apples (Front-Right Cluster)
    const rApple = 0.038 * S;
    const appleGeo = makeSmoothBlob(rApple, {
      wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 11
    });
    const stemGeo = makeTaperedTube([[0, 0, 0], [0.004 * S, 0.020 * S, 0.003 * S]], [0.003 * S, 0.002 * S], 4, 6);
    const appleDefs = [
      { id: '1', x: -innerHalfW * 0.42, y: floorY + rApple * 0.94, z: innerHalfD * 0.38, mat: matAppleRed },
      { id: '2', x: -innerHalfW * 0.02, y: floorY + rApple * 0.94, z: innerHalfD * 0.36, mat: matAppleGreen },
      { id: '3', x: -innerHalfW * 0.22, y: floorY + rApple * 1.88, z: innerHalfD * 0.24, mat: matAppleRed }
    ];
    for (const a of appleDefs) {
      const apple = makeMesh(`grocery_apple_${a.id}`, appleGeo, a.mat);
      apple.position.set(a.x, a.y, a.z);
      apple.rotation.set((rand() - 0.5) * 0.2, rand() * 3.14, (rand() - 0.5) * 0.2);
      const stem = makeMesh(`grocery_apple_stem_${a.id}`, stemGeo, matTrim);
      stem.position.set(a.x, a.y + rApple * 0.85, a.z);
      animGroup.add(apple, stem);
    }
    appleGeo.dispose();
    stemGeo.dispose();

    // Leafy Greens Bunch (Center-Back)
    for (let li = 0; li < 3; li++) {
      const ang = (li - 1) * 0.38;
      const leafGeo = makeTaperedTube([
        [0, floorY + 0.02 * S, -innerHalfD * 0.28],
        [Math.sin(ang) * 0.035 * S, floorY + 0.14 * S, -innerHalfD * 0.24 + Math.cos(ang) * 0.02 * S],
        [Math.sin(ang) * 0.065 * S, floorY + 0.24 * S, -innerHalfD * 0.16 + Math.cos(ang) * 0.03 * S]
      ], [0.008 * S, 0.022 * S, 0.014 * S], 10, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true });
      const leaf = makeMesh(`grocery_leaf_${li + 1}`, leafGeo, matLeaf);
      animGroup.add(leaf);
      leafGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.22, L.cavityFloorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.bodyW * 0.22, L.cavityFloorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.rimH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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