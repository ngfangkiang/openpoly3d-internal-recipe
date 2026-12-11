// Asset: bookstore_outdoor_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Blueprint: Tiered wooden street-side bookstore display rack with angled book ledges,
// slide-out lower stock drawer, striped awning canopy, brass reading lamp & promo chalkboard.

export const meta = {
  id: 'bookstore_outdoor_rack',
  name: 'Bookstore Outdoor Rack',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['bookstore', 'books', 'rack', 'outdoor', 'retail', 'shop', 'street', 'display', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Primary waist-high book display ledge center for featured tomes or small props',
    interior_socket: 'Inside lower slide-out stock drawer for spare books or cashbox',
    top_stack: 'Upper display header shelf for plants, signage, or lantern props',
    slot_1: 'Upper-left featured book display slot',
    slot_2: 'Upper-right featured book display slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_cedar',
      options: ['paris_cedar', 'sage_garden', 'oxford_walnut']
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.90,
      max: 1.44,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasAwning: {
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
      label: 'Paris Cedar Bookstand',
      values: { colorway: 'paris_cedar', widthSpan: 1.16, shelfTiers: 3, hasAwning: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Cart',
      values: { colorway: 'sage_garden', widthSpan: 0.90, shelfTiers: 2, hasAwning: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Oxford Stall',
      values: { colorway: 'oxford_walnut', widthSpan: 1.44, shelfTiers: 3, hasAwning: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Lamp Stall',
      values: { colorway: 'oxford_walnut', widthSpan: 1.20, shelfTiers: 3, hasAwning: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Garden Stand',
      values: { colorway: 'sage_garden', widthSpan: 1.32, shelfTiers: 2, hasAwning: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_bookstore_signboard',
    'stacked_hardcover_books',
    'sidewalk_chalkboard_easel',
    'artisan_wooden_book_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_cedar', 'sage_garden', 'oxford_walnut'], 'paris_cedar');
  const widthSpan = clamp(options.widthSpan, 0.90, 1.44, 1.16);
  const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
  const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, widthSpan, shelfTiers, hasAwning, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    paris_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      awningA: '#C93B4B',
      awningB: '#FFF6E5',
      chalkBg: '#27302E',
      glow: '#FF9E2C',
      books: ['#C93B4B', '#2F6FD6', '#3B8C5A', '#D4A24C', '#7A4B94', '#D96B38', '#35607A']
    },
    sage_garden: {
      wood: '#789275',
      woodDark: '#516750',
      iron: '#3E464D',
      brass: '#CFA04E',
      awningA: '#3B8C5A',
      awningB: '#F8F2E4',
      chalkBg: '#2A3330',
      glow: '#FFD27A',
      books: ['#D96B38', '#E2C285', '#2F6FD6', '#C93B4B', '#5A7D62', '#8B5A3C', '#4E6B8A']
    },
    oxford_walnut: {
      wood: '#6B442A',
      woodDark: '#472B19',
      iron: '#2E333B',
      brass: '#DFB054',
      awningA: '#244A73',
      awningB: '#F4EBD9',
      chalkBg: '#23282E',
      glow: '#FFAE42',
      books: ['#8E2F3A', '#244A73', '#2E6F40', '#C48B3B', '#5C4373', '#A64D2E', '#4F5D6B']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_cedar;

  const rackW = widthSpan * S;
  const rackD = 0.62 * S;
  const footH = 0.08 * S;
  const cabH = 0.34 * S;
  const cabTopY = footH + cabH;
  const postW = 0.056 * S;
  const postD = 0.056 * S;
  const tierStepY = 0.34 * S;
  const topShelfY = cabTopY + (shelfTiers - 1) * tierStepY + 0.08 * S;
  const frameTopY = topShelfY + 0.34 * S;
  const awningTopY = frameTopY + 0.28 * S;
  const drawerW = rackW - postW * 2 - 0.06 * S;
  const drawerH = cabH - 0.08 * S;
  const drawerD = rackD - 0.12 * S;
  const drawerStroke = 0.30 * S;
  const shelfTilt = 0.24;

  const L = strictLayout({
    S, rackW, rackD, footH, cabH, cabTopY, postW, postD,
    tierStepY, topShelfY, frameTopY, awningTopY,
    drawerW, drawerH, drawerD, drawerStroke, shelfTilt,
    shelfTiers, hasAwning: hasAwning ? 1 : 0,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAwningA = makeMat('mat_rack_awning_a', 'cloth_accent', {
    color: pal.awningA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_rack_awning_b', 'cloth_accent', {
    color: pal.awningB, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPages = makeMat('mat_book_pages', 'secondary_trim', {
    color: '#F5EBD6', roughness: 0.84, metalness: 0.0
  });
  const matChalkFrame = makeMat('mat_chalk_frame', 'secondary_trim', {
    color: pal.chalkBg, roughness: 0.86, metalness: 0.02
  });
  const matLampBulb = makeMat('mat_rack_lamp_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.12, metalness: 0.08,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  const bookMats = pal.books.map((hex, idx) =>
    makeMat(`mat_book_cover_${idx + 1}`, 'primary_surface', {
      color: hex, roughness: 0.62, metalness: 0.03, microKind: 'leather'
    })
  );

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_cedar;
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_awning_a) matByName.mat_rack_awning_a.color.set(p.awningA);
    if (matByName.mat_rack_awning_b) matByName.mat_rack_awning_b.color.set(p.awningB);
    if (matByName.mat_chalk_frame) matByName.mat_chalk_frame.color.set(p.chalkBg);
    p.books.forEach((hex, idx) => {
      const m = matByName[`mat_book_cover_${idx + 1}`];
      if (m) m.color.set(hex);
    });
    if (matByName.mat_rack_lamp_glow) {
      matByName.mat_rack_lamp_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_rack_lamp_glow, p.glow, 0.20);
      setNightEmissive(matByName.mat_rack_lamp_glow, p.glow, 1.55);
    }
  });

  // 1. Primary Base: Feet, Corner Posts & Recessed Lower Storage Cabinet
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.048 * S], [0.034 * S, L.footH], [0, L.footH]
  ], 10);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.026 * S, L.postD + 0.016 * S, 0.006 * S, 1, 2.6));

  const postX = L.rackW * 0.5 - L.postW * 0.5;
  const frontZ = L.rackD * 0.5 - L.postD * 0.5;
  const rearZ = -L.rackD * 0.5 + L.postD * 0.5;
  const rearPostH = (hasAwning ? L.awningTopY : L.frameTopY) - L.footH;
  const frontPostH = L.cabTopY + 0.12 * S - L.footH;

  const frontPostGeo = makeRoundedBox(L.postW, frontPostH, L.postD, 0.010 * S, 2, L.smooth);
  const rearPostGeo = makeRoundedBox(L.postW, rearPostH, L.postD, 0.010 * S, 2, L.smooth);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const px = sx * postX;
      const pz = sz > 0 ? frontZ : rearZ;
      const foot = makeMesh(`rack_foot_${sideTag}_${zTag}`, footGeo, matIron);
      foot.position.set(px, 0, pz);
      const collar = makeMesh(`rack_foot_collar_${sideTag}_${zTag}`, footCollarGeo, matBrass);
      collar.position.set(px, L.footH + 0.010 * S, pz);
      animGroup.add(foot, collar);
    }

    const fPost = markNamedPart(makeMesh(`rack_post_front_${sideTag}`, frontPostGeo, matWoodDark));
    fPost.position.set(sx * postX, L.footH + frontPostH * 0.5, frontZ);
    const rPost = markNamedPart(makeMesh(`rack_post_rear_${sideTag}`, rearPostGeo, matWoodDark));
    rPost.position.set(sx * postX, L.footH + rearPostH * 0.5, rearZ);
    animGroup.add(fPost, rPost);

    // Tapered wooden side cheek bridging rear tall post down to front low post
    const cheekPts = [
      [-L.rackD * 0.5 + 0.02 * S, L.cabTopY - 0.01 * S],
      [L.rackD * 0.5 - 0.02 * S, L.cabTopY - 0.01 * S],
      [L.rackD * 0.5 - 0.02 * S, L.cabTopY + 0.11 * S],
      [-L.rackD * 0.5 + 0.16 * S, L.topShelfY + 0.16 * S],
      [-L.rackD * 0.5 + 0.02 * S, L.topShelfY + 0.16 * S]
    ];
    const cheekGeo = makeBeveledExtrude(cheekPts, 0.030 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
    });
    const cheek = markNamedPart(makeMesh(`rack_side_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.rackW * 0.5 - L.postW * 0.5), 0, 0);
    animGroup.add(cheek);
    cheekGeo.dispose();

    // Lower cabinet side panel
    const cabSide = makeMesh(`rack_cab_side_${sideTag}`, makeRoundedBox(0.032 * S, L.cabH - 0.02 * S, L.rackD - L.postD * 1.4, 0.006 * S, 1, 2.5), matWood);
    cabSide.position.set(sx * (L.rackW * 0.5 - L.postW * 0.5), L.footH + L.cabH * 0.5, 0);
    animGroup.add(cabSide);
  }
  footGeo.dispose();
  footCollarGeo.dispose();
  frontPostGeo.dispose();
  rearPostGeo.dispose();

  // Lower cabinet plinth floor, deck ceiling & hollow recessed shell (zero BLIND_SEALED_DOOR)
  const cabFloor = markNamedPart(makeMesh('rack_cab_floor', makeRoundedBox(L.rackW - 0.02 * S, 0.036 * S, L.rackD - 0.02 * S, 0.008 * S, 2, L.smooth), matWoodDark));
  cabFloor.position.set(0, L.footH + 0.018 * S, 0);
  const cabDeck = markNamedPart(makeMesh('rack_cab_deck', makeRoundedBox(L.rackW - 0.012 * S, 0.036 * S, L.rackD - 0.012 * S, 0.008 * S, 2, L.smooth), matWoodDark));
  cabDeck.position.set(0, L.cabTopY - 0.018 * S, 0);
  animGroup.add(cabFloor, cabDeck);

  // Back wainscoting panel spanning cabinet + upper shelves (detailed BACK 3/4 view)
  const backPanelH = L.frameTopY - L.footH - 0.04 * S;
  const backPanel = markNamedPart(makeMesh(
    'rack_back_panel',
    makeRecessedPanel(L.rackW - L.postW * 1.5, backPanelH, 0.036 * S, 0.042 * S, 0.016 * S, 0.006 * S),
    matWood
  ));
  backPanel.rotation.y = Math.PI;
  backPanel.position.set(0, L.footH + 0.02 * S + backPanelH * 0.5, rearZ + 0.004 * S);
  animGroup.add(backPanel);

  // Rear structural X-braces & brass grab bar for back-3/4 silhouette interest
  const braceZ = rearZ - 0.024 * S;
  makeStrutBetween('rack_rear_brace_a', [-postX + 0.02 * S, L.cabTopY + 0.04 * S, braceZ], [postX - 0.02 * S, L.frameTopY - 0.14 * S, braceZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('rack_rear_brace_b', [postX - 0.02 * S, L.cabTopY + 0.04 * S, braceZ], [-postX + 0.02 * S, L.frameTopY - 0.14 * S, braceZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('rack_rear_handle_bar', [-L.rackW * 0.28, L.cabTopY + 0.34 * S, rearZ - 0.055 * S], [L.rackW * 0.28, L.cabTopY + 0.34 * S, rearZ - 0.055 * S], 0.011 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`rack_rear_handle_arm_${sx > 0 ? 'l' : 'r'}`, [sx * L.rackW * 0.26, L.cabTopY + 0.34 * S, rearZ - 0.01 * S], [sx * L.rackW * 0.26, L.cabTopY + 0.34 * S, rearZ - 0.055 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
  }

  // 2. Slide-Out Lower Stock Drawer (prismatic_slide + hollow +Y cavity + spare books)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_stock_pivot', animGroup, [0, L.footH + L.cabH * 0.5, frontZ - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'rack_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matWood
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'rack_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.007 * S, 2, L.smooth)),
    matWoodDark
  );
  drawerFront.position.set(0, 0, 0.008 * S);

  const drawerPull = makeMesh(
    'rack_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.032 * S, 0.028 * S, 0.008 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0.012 * S, 0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Spare stock books tucked inside the drawer cavity
  const stockBookGeo = makeRoundedBox(0.16 * S, 0.032 * S, 0.22 * S, 0.005 * S, 1, 2.4);
  for (let sb = 0; sb < 3; sb++) {
    const sBook = makeMesh(`drawer_stock_book_${sb + 1}`, stockBookGeo, bookMats[(sb * 2) % bookMats.length]);
    sBook.position.set(-L.drawerW * 0.22 + sb * 0.012 * S, -L.drawerH * 0.28 + sb * 0.033 * S, -L.drawerD * 0.48);
    sBook.rotation.y = (sb - 1) * 0.09;
    drawerOff.add(sBook);
  }
  stockBookGeo.dispose();

  // 3. Stepped Tiered Book Display Shelves + Brass Retainer Rods + Curated Books
  const innerShelfW = L.rackW - L.postW * 2 - 0.014 * S;
  const shelfD = 0.22 * S;
  const shelfThick = 0.026 * S;
  const lipH = 0.044 * S;
  const rRod = 0.0065 * S;

  let midShelfCenterY = L.cabTopY + 0.10 * S;
  let midShelfCenterZ = 0.08 * S;

  for (let t = 0; t < L.shelfTiers; t++) {
    const tierFrac = L.shelfTiers > 1 ? t / (L.shelfTiers - 1) : 0;
    const sy = L.cabTopY + 0.06 * S + t * L.tierStepY;
    const sz = frontZ - 0.13 * S - tierFrac * 0.20 * S;

    if (t === 0) {
      midShelfCenterY = sy + 0.04 * S;
      midShelfCenterZ = sz;
    }

    const shelfGroup = makeGroup(`rack_tier_${t + 1}_group`);
    shelfGroup.position.set(0, sy, sz);
    shelfGroup.rotation.x = -L.shelfTilt;
    animGroup.add(shelfGroup);

    const plank = markNamedPart(makeMesh(
      `rack_shelf_plank_${t + 1}`,
      makeRoundedBox(innerShelfW, shelfThick, shelfD, 0.006 * S, 2, L.smooth),
      matWood
    ));
    const lip = makeMesh(
      `rack_shelf_lip_${t + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(innerShelfW + 0.006 * S, lipH, 0.022 * S, 0.005 * S, 1, 2.5)),
      matWoodDark
    );
    lip.position.set(0, lipH * 0.5 - shelfThick * 0.2, shelfD * 0.5 - 0.010 * S);

    const backStop = makeMesh(
      `rack_shelf_backstop_${t + 1}`,
      makeRoundedBox(innerShelfW, 0.15 * S, 0.018 * S, 0.005 * S, 1, 2.5),
      matWoodDark
    );
    backStop.position.set(0, 0.075 * S, -shelfD * 0.5 + 0.009 * S);
    shelfGroup.add(plank, lip, backStop);

    // Brass book-retainer bar across front of each shelf
    makeStrutBetween(
      `rack_shelf_rod_${t + 1}`,
      [-innerShelfW * 0.49, 0.068 * S, shelfD * 0.5 - 0.012 * S],
      [innerShelfW * 0.49, 0.068 * S, shelfD * 0.5 - 0.012 * S],
      rRod, matBrass, { parent: shelfGroup, embed: 0.014 * S }
    );

    // Populate curated books along the shelf
    const usableW = innerShelfW - 0.07 * S;
    let cursorX = -usableW * 0.5;
    let bIdx = 0;

    while (cursorX < usableW * 0.5 - 0.05 * S) {
      const isFaceOut = (t === L.shelfTiers - 1 && bIdx === 1) || (t === 0 && bIdx === 3);
      const bThick = (isFaceOut ? 0.135 : (0.032 + rand() * 0.022)) * S;
      if (cursorX + bThick > usableW * 0.5) break;

      const bH = (0.19 + rand() * 0.055) * S;
      const bD = (isFaceOut ? 0.028 : (0.145 + rand() * 0.020)) * S;
      const matCover = bookMats[(t * 3 + bIdx) % bookMats.length];

      const bookMesh = makeMesh(
        `rack_book_t${t + 1}_${bIdx + 1}`,
        makeRoundedBox(bThick, bH, bD, 0.004 * S, 1, 2.4),
        matCover
      );
      const bx = cursorX + bThick * 0.5;
      const by = shelfThick * 0.5 + bH * 0.5 - 0.002 * S;
      const bz = isFaceOut ? (-shelfD * 0.18) : (-shelfD * 0.04 + (rand() - 0.5) * 0.016 * S);
      bookMesh.position.set(bx, by, bz);

      if (isFaceOut) {
        bookMesh.rotation.x = -0.14;
      } else {
        bookMesh.rotation.z = (rand() - 0.5) * 0.07;
      }
      shelfGroup.add(bookMesh);

      if (!isFaceOut) {
        const pageBlock = makeMesh(
          `rack_book_pages_t${t + 1}_${bIdx + 1}`,
          makeRoundedBox(bThick * 0.72, bH * 0.90, bD * 0.90, 0.002 * S, 1, 2.4),
          matPages, false
        );
        pageBlock.position.set(bx, by + 0.004 * S, bz - 0.006 * S);
        pageBlock.rotation.z = bookMesh.rotation.z;
        shelfGroup.add(pageBlock);
      }

      cursorX += bThick + (0.005 + rand() * 0.007) * S;
      bIdx++;
    }
  }

  // 4. Upper Marquee Header Beam & Printed Bookstore Signboard Decal
  const headerBeam = markNamedPart(makeMesh(
    'rack_header_beam',
    makeRoundedBox(L.rackW + 0.02 * S, 0.068 * S, 0.072 * S, 0.010 * S, 2, L.smooth),
    matWoodDark
  ));
  headerBeam.position.set(0, L.frameTopY - 0.034 * S, rearZ);
  animGroup.add(headerBeam);

  const signW = Math.min(L.rackW * 0.78, 0.92 * S);
  const signH = 0.21 * S;
  const signFrame = markNamedPart(makeMesh(
    'rack_marquee_sign',
    bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.032 * S, 0.008 * S, 2, L.smooth)),
    matWoodDark
  ));
  signFrame.position.set(0, L.frameTopY - 0.02 * S, rearZ + 0.056 * S);
  animGroup.add(signFrame);

  const matMarqueeDecal = makeCanvasDecal('mat_rack_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#3A2618';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOOKS & TALES', w * 0.5, h * 0.42, w - 76);
    ctx2d.fillStyle = '#B8433E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH PICKS · OPEN DAILY', w * 0.5, h * 0.74, w - 84);
  }, { width: 512, height: 160, roughness: 0.45, metalness: 0.04, transparent: false });

  mountSurfaceDecal('rack_marquee_decal', signFrame, matMarqueeDecal, [signW * 0.90, signH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Asymmetric Side Promo Chalkboard mounted on right side post (-X)
  const chalkW = 0.24 * S;
  const chalkH = 0.30 * S;
  const chalkBoard = markNamedPart(makeMesh(
    'rack_side_chalkboard',
    makeRoundedBox(0.024 * S, chalkH, chalkW, 0.006 * S, 1, 2.5),
    matChalkFrame
  ));
  chalkBoard.position.set(-L.rackW * 0.5 - 0.018 * S, L.cabTopY + 0.28 * S, 0.02 * S);
  animGroup.add(chalkBoard);

  const matChalkDecal = makeCanvasDecal('mat_rack_chalk_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#27302E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFCA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFD27A';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('20% OFF', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('STAFF PICKS', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 256, roughness: 0.85, metalness: 0.0, transparent: false });

  mountSurfaceDecal('rack_chalk_decal', chalkBoard, matChalkDecal, [chalkW * 0.86, chalkH * 0.86], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Brass Corner Brackets & Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const br = makeMesh(`rack_corner_bracket_${tag}`, bracketGeo, matBrass);
    br.position.set(sx * (postX - 0.004 * S), L.cabTopY - 0.014 * S, frontZ + L.postD * 0.5 + 0.004 * S);
    const rv = makeMesh(`rack_corner_rivet_${tag}`, rivetGeo, matBrass);
    rv.position.set(sx * (postX - 0.004 * S), L.cabTopY - 0.014 * S, frontZ + L.postD * 0.5 + 0.014 * S);
    animGroup.add(br, rv);
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Hinged Striped Canvas Awning & Asymmetric Warm Brass Reading Lamp
  if (hasAwning) {
    const awningPivot = markNamedPart(mountPivotAtLocal('awning_pivot', animGroup, [0, L.awningTopY - 0.03 * S, rearZ], {
      role: 'awning_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-20, 14] },
      defaultOpenRatio: 0
    }));
    const awningOff = makeOffsetGroup(awningPivot, 'awning_tilt_offset', { rot: [0.30, 0, 0] });

    const awningW = L.rackW + 0.14 * S;
    const awningD = L.rackD + 0.16 * S;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;

    const stripeGeo = makeRoundedBox(stripeW - 0.003 * S, 0.032 * S, awningD, 0.008 * S, 1, 2.4);
    const scallopGeo = makeLatheProfile([
      [0, 0], [stripeW * 0.44, 0], [stripeW * 0.44, 0.022 * S], [0, 0.022 * S]
    ], 10);

    for (let i = 0; i < stripeCount; i++) {
      const matStripe = i % 2 === 0 ? matAwningA : matAwningB;
      const sxPos = -awningW * 0.5 + stripeW * (i + 0.5);
      const stripe = makeMesh(`rack_awning_stripe_${i + 1}`, stripeGeo, matStripe);
      stripe.position.set(sxPos, 0.016 * S, awningD * 0.46);
      awningOff.add(stripe);

      const valTab = makeMesh(`rack_awning_valance_${i + 1}`, makeRoundedBox(stripeW - 0.003 * S, 0.085 * S, 0.020 * S, 0.006 * S, 1, 2.4), matStripe);
      valTab.position.set(sxPos, -0.040 * S, awningD * 0.94);
      awningOff.add(valTab);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    const awningBar = makeMesh('rack_awning_front_bar', makeRoundedBox(awningW + 0.02 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.6), matIron);
    awningBar.position.set(0, -0.008 * S, awningD * 0.91);
    awningOff.add(awningBar);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(`rack_awning_arm_${tag}`, [sx * postX, -0.01 * S, 0.02 * S], [sx * postX, -0.01 * S, awningD * 0.90], 0.011 * S, matIron, { parent: awningOff, embed: 0.014 * S });
    }

    // Asymmetric Gooseneck Brass Reading Lamp on upper-left (+X) header
    const lampX = L.rackW * 0.28;
    const lampBaseY = L.frameTopY + 0.01 * S;
    const lampBaseZ = rearZ + 0.03 * S;
    const lampMount = makeMesh('rack_lamp_mount', makeRoundedBox(0.056 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.6), matBrass);
    lampMount.position.set(lampX, lampBaseY, lampBaseZ);
    animGroup.add(lampMount);

    makeStrutBetween('rack_lamp_stem_a', [lampX, lampBaseY, lampBaseZ], [lampX, lampBaseY + 0.07 * S, lampBaseZ + 0.16 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween('rack_lamp_stem_b', [lampX, lampBaseY + 0.07 * S, lampBaseZ + 0.16 * S], [lampX, lampBaseY + 0.01 * S, lampBaseZ + 0.26 * S], 0.008 * S, matBrass, { parent: animGroup, embed: 0.010 * S });

    const shadeGeo = makeLatheProfile([
      [0, 0.075 * S], [0.022 * S, 0.075 * S], [0.072 * S, 0.012 * S], [0.064 * S, 0], [0, 0.048 * S]
    ], 12);
    const lampShade = markNamedPart(makeMesh('rack_lamp_shade', shadeGeo, matIron));
    lampShade.position.set(lampX, lampBaseY - 0.055 * S, lampBaseZ + 0.26 * S);
    lampShade.rotation.x = -0.22;
    const lampBulb = markNamedPart(makeMesh('rack_lamp_bulb', new THREE.SphereGeometry(0.028 * S, 8, 6), matLampBulb, false));
    lampBulb.position.set(lampX, lampBaseY - 0.046 * S, lampBaseZ + 0.26 * S);
    animGroup.add(lampShade, lampBulb);
    shadeGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, midShelfCenterY, midShelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.frameTopY, rearZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rackW * 0.24, L.topShelfY + 0.06 * S, rearZ + 0.18 * S], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rackW * 0.24, L.topShelfY + 0.06 * S, rearZ + 0.18 * S], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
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