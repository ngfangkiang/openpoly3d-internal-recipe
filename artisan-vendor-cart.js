// Asset: artisan_vendor_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | 2-Wheel Stylized Market Cart

export const meta = {
  id: 'artisan_vendor_cart',
  name: 'Artisan Vendor Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_display', 'openable_drawer', 'openable_cabinet', 'customizable_colorway'],
  sceneTags: ['vendor', 'cart', 'market', 'stall', 'retail', 'shop', 'wood', 'canopy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the vendor cart counter for scales, baskets, or hero merchandise',
    interior_socket: 'Inside the rear sliding cash drawer for coins, ledgers, or small pickups',
    slot_1: 'Front-left display counter slot for produce crates or featured wares',
    slot_2: 'Front-right display counter slot for signage, jars, or featured wares'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_market',
      options: ['artisan_market', 'coastal_bistro', 'night_bazaar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.20,
      max: 1.75,
      step: 0.05
    },
    hasCanopy: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Market Cart',
      values: { colorway: 'artisan_market', accentColor: '', widthSpan: 1.45, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Pushcart',
      values: { colorway: 'coastal_bistro', accentColor: '', widthSpan: 1.20, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Open-Service Stall',
      values: { colorway: 'artisan_market', accentColor: '', widthSpan: 1.70, hasCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Lantern Night Bazaar',
      values: { colorway: 'night_bazaar', accentColor: '#FF9E2C', widthSpan: 1.50, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Coastal Display Cart',
      values: { colorway: 'coastal_bistro', accentColor: '#00E5FF', widthSpan: 1.55, hasCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_produce_crate',
    'chalkboard_aframe_sign',
    'brass_market_scale',
    'woven_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_market', 'coastal_bistro', 'night_bazaar'], 'artisan_market');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.20, 1.75, 1.45);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    artisan_market: {
      wood: '#9C6B3F', woodDark: '#6B4425', clothA: '#C93B4B', clothB: '#FFF6E5',
      iron: '#3A414A', brass: '#D4A24C', wicker: '#C89B5E',
      produceA: '#D9433B', produceB: '#F2A93B', signBg: '#2C353D', glow: '#FF9E2C'
    },
    coastal_bistro: {
      wood: '#C9A276', woodDark: '#7C5A38', clothA: '#2F6FD6', clothB: '#F4F8FC',
      iron: '#454F5B', brass: '#D8B15E', wicker: '#D6B47C',
      produceA: '#56A846', produceB: '#F4C948', signBg: '#243B53', glow: '#FFE08A'
    },
    night_bazaar: {
      wood: '#6E452B', woodDark: '#432818', clothA: '#7B2D5F', clothB: '#E6B85C',
      iron: '#2B3038', brass: '#E2B24C', wicker: '#A67A46',
      produceA: '#E85D4A', produceB: '#3B8C5A', signBg: '#1F1B2E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_market;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = widthSpan * S;
  const cartD = 0.76 * S;
  const counterH = 0.82 * S;
  const topThick = 0.052 * S;
  const topW = cartW + 0.09 * S;
  const topD = cartD + 0.09 * S;
  const rWheel = 0.27 * S;
  const wheelThick = 0.056 * S;
  const bodyBotY = 0.24 * S;
  const bodyH = counterH - topThick - bodyBotY;
  const axleX = -cartW * 0.30;
  const legX = cartW * 0.36;
  const drawerW = cartW * 0.44;
  const drawerH = 0.115 * S;
  const drawerD = cartD * 0.56;
  const drawerStroke = 0.28 * S;
  const drawerY = bodyBotY + bodyH - drawerH * 0.5 - 0.036 * S;
  const doorBayW = cartW - 0.14 * S;
  const doorH = bodyH - drawerH - 0.095 * S;
  const doorW = doorBayW * 0.5 - 0.008 * S;
  const doorCenterY = bodyBotY + 0.038 * S + doorH * 0.5;
  const canopyEaveY = 1.88 * S;
  const canopyPeakY = 2.12 * S;

  const L = strictLayout({
    S, cartW, cartD, counterH, topThick, topW, topD, rWheel, wheelThick,
    bodyBotY, bodyH, axleX, legX, drawerW, drawerH, drawerD, drawerStroke,
    drawerY, doorBayW, doorH, doorW, doorCenterY, canopyEaveY, canopyPeakY,
    smooth: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matClothA = makeMat('mat_cart_cloth_a', 'cloth_accent', { color: pal.clothA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matClothB = makeMat('mat_cart_cloth_b', 'cloth_accent', { color: pal.clothB, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matWicker = makeMat('mat_cart_wicker', 'secondary_trim', { color: pal.wicker, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket' });
  const matProduceA = makeMat('mat_cart_produce_a', 'primary_surface', { color: pal.produceA, roughness: 0.38, metalness: 0.02 });
  const matProduceB = makeMat('mat_cart_produce_b', 'primary_surface', { color: pal.produceB, roughness: 0.42, metalness: 0.02 });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D6F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARKET CART', w * 0.5, h * 0.42, w - 84);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('FRESH ARTISAN GOODS', w * 0.5, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_market;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_cloth_a) matByName.mat_cart_cloth_a.color.set(p.clothA);
    if (matByName.mat_cart_cloth_b) matByName.mat_cart_cloth_b.color.set(p.clothB);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_wicker) matByName.mat_cart_wicker.color.set(p.wicker);
    if (matByName.mat_cart_produce_a) matByName.mat_cart_produce_a.color.set(p.produceA);
    if (matByName.mat_cart_produce_b) matByName.mat_cart_produce_b.color.set(p.produceB);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.65);
    }
  });

  // 1. Primary Cart Chassis & Butcher-Block Countertop
  const bodyGeo = makeRecessedPanel(L.cartW, L.bodyH, L.cartD, 0.048 * S, L.cartD * 0.68, 0.014 * S, { upAxis: '-z' });
  const cartBody = markNamedPart(makeMesh('cart_body', bodyGeo, matWood));
  cartBody.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(cartBody);
  bodyGeo.dispose();

  const innerShelfGeo = makeRoundedBox(L.cartW - 0.11 * S, 0.024 * S, L.cartD * 0.58, 0.006 * S, 1, 2.5);
  const innerShelf = makeMesh('cart_inner_shelf', innerShelfGeo, matWoodDark);
  innerShelf.position.set(0, L.bodyBotY + L.bodyH * 0.36, -0.02 * S);
  animGroup.add(innerShelf);
  innerShelfGeo.dispose();

  const supplyBoxGeo = makeRoundedBox(0.22 * S, 0.13 * S, 0.20 * S, 0.010 * S, 1, 2.4);
  for (const [si, sx] of [[1, -0.18 * S], [2, 0.16 * S]]) {
    const sBox = makeMesh(`cart_interior_box_${si}`, supplyBoxGeo, matWicker);
    sBox.position.set(sx, L.bodyBotY + L.bodyH * 0.36 + 0.075 * S, 0.02 * S);
    sBox.rotation.y = (rand() - 0.5) * 0.12;
    animGroup.add(sBox);
  }
  supplyBoxGeo.dispose();

  const topGeo = makeRoundedBox(L.topW, L.topThick, L.topD, 0.018 * S, 2, L.smooth);
  const counterTop = markNamedPart(makeMesh('cart_countertop', topGeo, matWoodDark));
  counterTop.position.set(0, L.counterH - L.topThick * 0.5, 0);
  animGroup.add(counterTop);
  topGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.topThick + 0.012 * S, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cg = makeMesh(`cart_top_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matBrass);
      cg.position.set(sx * (L.topW * 0.5 - 0.022 * S), L.counterH - L.topThick * 0.5, sz * (L.topD * 0.5 - 0.022 * S));
      animGroup.add(cg);
    }
  }
  cornerGuardGeo.dispose();

  // Front Wainscoting Panels & Signboard Plaque (+Z Face)
  const sideWainW = L.cartW * 0.23;
  const wainGeo = makeRecessedPanel(sideWainW, L.bodyH - 0.09 * S, 0.024 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  for (const sgn of [-1, 1]) {
    const wp = makeMesh(`cart_front_panel_${sgn > 0 ? 'l' : 'r'}`, wainGeo, matWoodDark);
    wp.position.set(sgn * (L.cartW * 0.34), L.bodyBotY + L.bodyH * 0.5, L.cartD * 0.5 + 0.012 * S);
    animGroup.add(wp);
  }
  wainGeo.dispose();

  const signW = L.cartW * 0.42;
  const signH = L.bodyH * 0.58;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.028 * S, 0.008 * S, 2, 2.6));
  const signFrame = markNamedPart(makeMesh('cart_front_sign_frame', signFrameGeo, matBrass));
  mountOnBounds(signFrame, cartBody, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);
  signFrameGeo.dispose();

  mountSurfaceDecal('cart_front_sign_decal', signFrame, matSignDecal, [signW * 0.90, signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Spoked Market Wheels (-X End), Axle & Turned Support Legs (+X End)
  const wheelZ = L.cartD * 0.5 + L.wheelThick * 0.5 + 0.018 * S;
  makeStrutBetween('cart_main_axle', [L.axleX, L.rWheel, -wheelZ - 0.02 * S], [L.axleX, L.rWheel, wheelZ + 0.02 * S], 0.022 * S, matIron, { parent: animGroup, embed: 0.01 * S });
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`cart_axle_bracket_${tag}`, [L.axleX, L.rWheel, sz * (L.cartD * 0.36)], [L.axleX, L.bodyBotY + 0.03 * S, sz * (L.cartD * 0.36)], 0.020 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const wheelGroup = markNamedPart(K.makeGroup(`cart_wheel_${tag}`));
    wheelGroup.position.set(L.axleX, L.rWheel, sz * wheelZ);
    animGroup.add(wheelGroup);

    const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.022 * S, 0.022 * S, 10, 20);
    const rimMesh = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matWoodDark);
    const tireBandGeo = new THREE.TorusGeometry(L.rWheel - 0.006 * S, 0.008 * S, 8, 20);
    const tireBand = makeMesh(`cart_wheel_band_${tag}`, tireBandGeo, matIron);
    const hubGeo = makeLatheProfile([[0, -0.042 * S], [0.052 * S, -0.042 * S], [0.056 * S, 0], [0.046 * S, 0.044 * S], [0, 0.044 * S]], 12);
    const hubMesh = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hubMesh.rotation.x = Math.PI * 0.5;
    wheelGroup.add(rimMesh, tireBand, hubMesh);
    rimGeo.dispose(); tireBandGeo.dispose(); hubGeo.dispose();

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sx2 = Math.cos(ang) * (L.rWheel - 0.024 * S);
      const sy2 = Math.sin(ang) * (L.rWheel - 0.024 * S);
      makeStrutBetween(`cart_wheel_spoke_${tag}_${si}`, [0, 0, 0], [sx2, sy2, 0], 0.011 * S, matWood, { parent: wheelGroup, embed: 0.012 * S });
    }
  }

  const legGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.030 * S, 0.06 * S], [0.026 * S, L.bodyBotY * 0.55],
    [0.038 * S, L.bodyBotY + 0.03 * S], [0, L.bodyBotY + 0.03 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.055 * S], [0, 0.055 * S]], 10);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const lz = sz * (L.cartD * 0.5 - 0.075 * S);
    const leg = markNamedPart(makeMesh(`cart_leg_${tag}`, legGeo, matWoodDark));
    leg.position.set(L.legX, 0, lz);
    const fer = makeMesh(`cart_leg_ferrule_${tag}`, ferruleGeo, matBrass);
    fer.position.set(L.legX, 0, lz);
    animGroup.add(leg, fer);
  }
  legGeo.dispose(); ferruleGeo.dispose();
  makeStrutBetween('cart_leg_stretcher', [L.legX, 0.13 * S, -L.cartD * 0.5 + 0.075 * S], [L.legX, 0.13 * S, L.cartD * 0.5 - 0.075 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('cart_underframe_tie_f', [L.axleX, L.bodyBotY - 0.015 * S, L.cartD * 0.34], [L.legX, L.bodyBotY - 0.015 * S, L.cartD * 0.34], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('cart_underframe_tie_b', [L.axleX, L.bodyBotY - 0.015 * S, -L.cartD * 0.34], [L.legX, L.bodyBotY - 0.015 * S, -L.cartD * 0.34], 0.016 * S, matIron, { parent: animGroup, embed: 0.015 * S });

  // Push Handles (+X End)
  const handleY = L.counterH - 0.10 * S;
  const handleEndX = L.cartW * 0.5 + 0.28 * S;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const hz = sz * (L.cartD * 0.34);
    makeStrutBetween(`cart_push_arm_${tag}`, [L.cartW * 0.5 - 0.03 * S, handleY, hz], [handleEndX, handleY + 0.03 * S, hz], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween(`cart_push_brace_${tag}`, [L.cartW * 0.5 - 0.02 * S, L.bodyBotY + 0.14 * S, hz], [handleEndX - 0.08 * S, handleY + 0.015 * S, hz], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
  }
  makeStrutBetween('cart_push_crossbar', [handleEndX, handleY + 0.03 * S, -L.cartD * 0.36], [handleEndX, handleY + 0.03 * S, L.cartD * 0.36], 0.020 * S, matWood, { parent: animGroup, embed: 0.01 * S });

  // 3. Rear Vendor Controls (-Z Face): Sliding Cash Drawer + Outward-Swinging Service Doors
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.drawerY, -L.cartD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_cash_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const drawerFront = makeMesh('cart_cash_drawer_front', drawerFrontGeo, matWoodDark);
  drawerFront.position.set(0, 0, -0.010 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('cart_cash_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  const doorGeo = makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.026 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const knobGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const doorHingeZ = -L.cartD * 0.5 + 0.010 * S;

  // Left rear door (+X hinge, leaf extends -X, -Y rotation swings OUTWARD into -Z)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorBayW * 0.5, L.doorCenterY, doorHingeZ], {
    role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });
  const doorLMesh = markNamedPart(makeMesh('cart_rear_door_l', doorGeo, matWoodDark));
  doorLMesh.position.set(-L.doorW * 0.5, 0, -0.012 * S);
  const knobL = makeMesh('cart_rear_knob_l', knobGeo, matBrass);
  knobL.position.set(-L.doorW + 0.038 * S, 0.02 * S, -0.030 * S);
  doorLOff.add(doorLMesh, knobL);

  // Right rear door (-X hinge, leaf extends +X, +Y rotation swings OUTWARD into -Z)
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.doorBayW * 0.5, L.doorCenterY, doorHingeZ], {
    role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, openAmount * 1.45, 0] });
  const doorRMesh = markNamedPart(makeMesh('cart_rear_door_r', doorGeo, matWoodDark));
  doorRMesh.position.set(L.doorW * 0.5, 0, -0.012 * S);
  const knobR = makeMesh('cart_rear_knob_r', knobGeo, matBrass);
  knobR.position.set(L.doorW - 0.038 * S, 0.02 * S, -0.030 * S);
  doorROff.add(doorRMesh, knobR);
  doorGeo.dispose(); knobGeo.dispose();

  // 4. Countertop Display Crates, Produce & Wicker Basket
  const crateW = 0.34 * S, crateH = 0.12 * S, crateD = 0.28 * S;
  const crateTilt = 0.16;
  const crateLift = crateD * 0.5 * Math.sin(crateTilt);
  const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.020 * S, crateH * 0.72, 0.006 * S, { upAxis: '+y' });
  const fruitGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 11 });
  const wedgeGeo = makeBeveledExtrude([[0, 0], [crateD * 0.85, 0], [0, crateLift * 1.65]], crateW * 0.86, 0.004 * S, { axis: 'x', bevelSegments: 1 });

  const crateXs = [-L.cartW * 0.27, L.cartW * 0.04];
  for (const [ci, cx] of crateXs.entries()) {
    const cGroup = K.makeGroup(`cart_display_crate_${ci + 1}`);
    cGroup.position.set(cx, L.counterH, 0.05 * S);
    animGroup.add(cGroup);

    const wedge = makeMesh(`cart_crate_wedge_${ci + 1}`, wedgeGeo, matWoodDark);
    wedge.position.set(0, 0, -crateD * 0.42);
    cGroup.add(wedge);

    const cMesh = markNamedPart(makeMesh(`cart_crate_box_${ci + 1}`, crateGeo, matWood));
    cMesh.position.set(0, crateH * 0.5 + crateLift, 0);
    cMesh.rotation.x = crateTilt;
    cGroup.add(cMesh);

    const fMat = ci === 0 ? matProduceA : matProduceB;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const fx = (col - 1) * 0.082 * S + (rand() - 0.5) * 0.012 * S;
        const fz = (row - 0.5) * 0.088 * S + (rand() - 0.5) * 0.010 * S;
        const fy = crateH * 0.62 + crateLift - fz * Math.sin(crateTilt) + 0.012 * S;
        const fruit = makeMesh(`cart_fruit_${ci + 1}_${row}_${col}`, fruitGeo, fMat);
        fruit.position.set(fx, fy, fz);
        fruit.rotation.set(rand() * 0.4, rand() * 3.14, rand() * 0.4);
        cGroup.add(fruit);
      }
    }
  }
  crateGeo.dispose(); fruitGeo.dispose(); wedgeGeo.dispose();

  const basketGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.145 * S, 0.095 * S], [0.132 * S, 0.105 * S],
    [0.102 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const basket = markNamedPart(makeMesh('cart_wicker_basket', basketGeo, matWicker));
  basket.position.set(L.cartW * 0.34, L.counterH, 0.04 * S);
  animGroup.add(basket);
  basketGeo.dispose();

  const loafGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.85, seed: 23 });
  for (const [li, lx, ly, lz, lry] of [[1, -0.025, 0.075, 0.01, 0.35], [2, 0.032, 0.092, -0.02, -0.45]]) {
    const loaf = makeMesh(`cart_bread_loaf_${li}`, loafGeo, matProduceB);
    loaf.position.set(L.cartW * 0.34 + lx * S, L.counterH + ly * S, 0.04 * S + lz * S);
    loaf.rotation.set(0.18 * li, lry, 0.12);
    animGroup.add(loaf);
  }
  loafGeo.dispose();

  // 5. Striped Canopy, Scalloped Valance & Hanging Market Lantern (Structure Knob)
  const buildLantern = (prefix, parent, pos) => {
    const lGroup = markNamedPart(K.makeGroup(`${prefix}_group`));
    lGroup.position.set(pos[0], pos[1], pos[2]);
    parent.add(lGroup);
    const capGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.048 * S, 0.032 * S], [0.016 * S, 0.055 * S], [0, 0.062 * S]], 10);
    const cap = makeMesh(`${prefix}_cap`, capGeo, matBrass);
    cap.position.set(0, 0.055 * S, 0);
    const base = makeMesh(`${prefix}_base`, makeRoundedBox(0.095 * S, 0.022 * S, 0.095 * S, 0.008 * S, 1, 2.6), matBrass);
    base.position.set(0, -0.068 * S, 0);
    const glass = makeMesh(`${prefix}_glass`, makeRoundedBox(0.082 * S, 0.115 * S, 0.082 * S, 0.010 * S, 1, 2.4), matGlass, false);
    const core = makeMesh(`${prefix}_core`, new THREE.OctahedronGeometry(0.026 * S, 1), matGlow, false);
    lGroup.add(cap, base, glass, core);
    capGeo.dispose();
  };

  if (hasCanopy) {
    const postH = L.canopyEaveY - (L.counterH - 0.02 * S);
    const postGeo = makeRoundedBox(0.048 * S, postH, 0.048 * S, 0.008 * S, 1, 2.5);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.042 * S, 0.066 * S, 0.008 * S, 1, 2.8));
    const postX = L.cartW * 0.5 - 0.048 * S;
    const postZ = L.cartD * 0.5 - 0.048 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * postX;
        const pz = sz * postZ;
        const post = markNamedPart(makeMesh(`cart_canopy_post_${tag}`, postGeo, matWoodDark));
        post.position.set(px, L.counterH - 0.02 * S + postH * 0.5, pz);
        const colBot = makeMesh(`cart_post_collar_${tag}`, collarGeo, matBrass);
        colBot.position.set(px, L.counterH + 0.018 * S, pz);
        animGroup.add(post, colBot);

        makeStrutBetween(
          `cart_canopy_brace_${tag}`,
          [px, L.canopyEaveY - 0.20 * S, pz],
          [px - sx * 0.18 * S, L.canopyEaveY - 0.02 * S, pz],
          0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S }
        );
      }
    }
    postGeo.dispose(); collarGeo.dispose();

    const canopyW = L.topW + 0.18 * S;
    const canopyHalfD = L.topD * 0.5 + 0.18 * S;
    const pitchH = L.canopyPeakY - L.canopyEaveY;
    const slopeLen = Math.hypot(canopyHalfD, pitchH);
    const slopeAng = Math.atan2(pitchH, canopyHalfD);
    const stripeCount = 7;
    const stripeW = canopyW / stripeCount;

    const ridgeGeo = makeRoundedBox(canopyW + 0.04 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.5);
    const ridgeBeam = markNamedPart(makeMesh('cart_canopy_ridge', ridgeGeo, matWoodDark));
    ridgeBeam.position.set(0, L.canopyPeakY, 0);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.032 * S, slopeLen + 0.02 * S, 0.008 * S, 1, 2.4);
    const valanceGeo = makeRoundedBox(stripeW - 0.006 * S, 0.105 * S, 0.022 * S, 0.010 * S, 1, 2.2);
    for (let i = 0; i < stripeCount; i++) {
      const cx = -canopyW * 0.5 + stripeW * (i + 0.5);
      const cMat = i % 2 === 0 ? matClothA : matClothB;
      for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        const panel = makeMesh(`cart_awning_${sideTag}_${i}`, stripeGeo, cMat);
        panel.position.set(cx, L.canopyEaveY + pitchH * 0.5, sz * canopyHalfD * 0.5);
        panel.rotation.x = sz * slopeAng;
        const val = makeMesh(`cart_valance_${sideTag}_${i}`, valanceGeo, cMat);
        val.position.set(cx, L.canopyEaveY - 0.046 * S, sz * canopyHalfD);
        animGroup.add(panel, val);
      }
    }
    stripeGeo.dispose(); valanceGeo.dispose();

    // Asymmetric Hanging Market Lantern (+X, +Z Post)
    const hookStart = [postX, L.canopyEaveY - 0.14 * S, postZ];
    const hookEnd = [postX + 0.20 * S, L.canopyEaveY - 0.10 * S, postZ + 0.08 * S];
    makeStrutBetween('cart_lantern_bracket', hookStart, hookEnd, 0.011 * S, matIron, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('cart_lantern_chain', hookEnd, [hookEnd[0], hookEnd[1] - 0.10 * S, hookEnd[2]], 0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
    buildLantern('cart_hanging_lantern', animGroup, [hookEnd[0], hookEnd[1] - 0.18 * S, hookEnd[2]]);
  } else {
    // Compact Countertop Lantern when Canopy is Removed (Preserves Night Mode Emissive)
    buildLantern('cart_counter_lantern', animGroup, [-L.cartW * 0.42, L.counterH + 0.082 * S, -L.cartD * 0.30]);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.cartW * 0.27, L.counterH + 0.16 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.cartW * 0.34, L.counterH + 0.14 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cartBody, counterTop], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasCanopy) {
    addCollider({
      name: 'col_cart_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, (L.canopyEaveY + L.canopyPeakY) * 0.5, 0],
      halfExtents: [(L.topW + 0.18 * S) * 0.5, (L.canopyPeakY - L.canopyEaveY + 0.12 * S) * 0.5, (L.topD + 0.36 * S) * 0.5],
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