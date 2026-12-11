// Asset: wooden_street_cart | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan wooden street vendor cart with spoked wheels, recessed supply drawer, optional striped awning, and market cargo.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'wooden_street_cart',
  name: 'Wooden Street Cart',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'market_stall', 'customizable_colorway'],
  sceneTags: ['market', 'cart', 'street', 'vendor', 'wood', 'crafting', 'merchant', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the hollow wooden cart bed for cargo or merchant wares',
    slot_1: 'Rear-left cart bed cargo bay for barrels, crates, or sacks',
    slot_2: 'Front-right cart bed display spot for bottles, baskets, or lanterns',
    top_stack: 'Top crown of the awning ridge or bed rim for signs or rooftop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'market_cedar', 'midnight_ironwood']
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    hasAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCargoLoad: {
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
      label: 'Artisan Market Cart',
      values: { colorway: 'artisan_oak', cartLength: 1.38, hasAwning: true, hasCargoLoad: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Handcart',
      values: { colorway: 'market_cedar', cartLength: 1.15, hasAwning: false, hasCargoLoad: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Merchant Stall Cart',
      values: { colorway: 'artisan_oak', cartLength: 1.65, hasAwning: true, hasCargoLoad: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Lantern Vendor Cart',
      values: { colorway: 'midnight_ironwood', cartLength: 1.45, hasAwning: true, hasCargoLoad: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Cargo Handcart',
      values: { colorway: 'market_cedar', cartLength: 1.30, hasAwning: false, hasCargoLoad: true, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_market_crate',
    'oak_merchant_barrel',
    'hanging_brass_street_lantern',
    'canvas_market_umbrella'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'market_cedar', 'midnight_ironwood'], 'artisan_oak');
  const cartLength = clamp(options.cartLength, 1.15, 1.65, 1.38);
  const hasAwning = options.hasAwning !== undefined ? Boolean(options.hasAwning) : true;
  const hasCargoLoad = options.hasCargoLoad !== undefined ? Boolean(options.hasCargoLoad) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cartLength, hasAwning, hasCargoLoad, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      clothA: '#C93B4B',
      clothB: '#FFF6E5',
      sack: '#D7B98A',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      fruitA: '#D9433B',
      fruitB: '#F29F3D',
      glow: '#FF9E2C'
    },
    market_cedar: {
      wood: '#B46A3E',
      darkWood: '#754126',
      clothA: '#3B8C5A',
      clothB: '#F7EFE0',
      sack: '#CFAF7E',
      iron: '#42474F',
      brass: '#E0B254',
      leather: '#61391E',
      fruitA: '#E04F3E',
      fruitB: '#F5B841',
      glow: '#FFB14A'
    },
    midnight_ironwood: {
      wood: '#68503D',
      darkWood: '#463528',
      clothA: '#2F6FD6',
      clothB: '#E8EEF5',
      sack: '#B59E7C',
      iron: '#2B313B',
      brass: '#CFA049',
      leather: '#432B1A',
      fruitA: '#C93B4B',
      fruitB: '#E89B3C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;

  const S = scaleVal;
  const cartW = 0.88 * S;
  const cartL = cartLength * S;
  const rWheel = 0.34 * S;
  const wheelThick = 0.068 * S;
  const wheelZ = -0.12 * S;
  const wheelTrackHalfX = cartW * 0.5 + 0.072 * S;
  const axleY = rWheel;
  const chassisBotY = axleY + 0.044 * S;
  const chassisH = 0.076 * S;
  const bedFloorY = chassisBotY + chassisH;
  const bedWallH = 0.28 * S;
  const bedTopY = bedFloorY + bedWallH;
  const wallThick = 0.048 * S;
  const drawerW = 0.42 * S;
  const drawerH = 0.14 * S;
  const drawerD = 0.32 * S;
  const drawerCenterY = bedFloorY - drawerH * 0.5 - 0.012 * S;
  const drawerFrontZ = cartL * 0.5 - 0.028 * S;
  const drawerMaxSlide = 0.24 * S;
  const legX = cartW * 0.5 - 0.088 * S;
  const legZ = cartL * 0.5 - 0.14 * S;
  const canopyEaveY = 1.66 * S;
  const canopyPitchH = 0.25 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, cartW, cartL, rWheel, wheelThick, wheelZ, wheelTrackHalfX,
    axleY, chassisBotY, chassisH, bedFloorY, bedWallH, bedTopY, wallThick,
    drawerW, drawerH, drawerD, drawerCenterY, drawerFrontZ, drawerMaxSlide,
    legX, legZ, canopyEaveY, canopyPitchH, smooth
  });

  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y', weathering: 'subtle'
  });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matClothA = makeMat('mat_cart_cloth_a', 'cloth_accent', {
    color: pal.clothA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matClothB = makeMat('mat_cart_cloth_b', 'cloth_accent', {
    color: pal.clothB, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSack = makeMat('mat_cart_sack', 'cloth_accent', {
    color: pal.sack, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matFruitA = makeMat('mat_cart_fruit_a', 'primary_surface', {
    color: pal.fruitA, roughness: 0.28, metalness: 0.02
  });
  const matFruitB = makeMat('mat_cart_fruit_b', 'primary_surface', {
    color: pal.fruitB, roughness: 0.32, metalness: 0.02
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#9ADAF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_cart_lantern_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.darkWood);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cart_cloth_a) matByName.mat_cart_cloth_a.color.set(p.clothA);
    if (matByName.mat_cart_cloth_b) matByName.mat_cart_cloth_b.color.set(p.clothB);
    if (matByName.mat_cart_sack) matByName.mat_cart_sack.color.set(p.sack);
    if (matByName.mat_cart_fruit_a) matByName.mat_cart_fruit_a.color.set(p.fruitA);
    if (matByName.mat_cart_fruit_b) matByName.mat_cart_fruit_b.color.set(p.fruitB);
    if (matByName.mat_cart_lantern_glow) {
      matByName.mat_cart_lantern_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_cart_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_cart_lantern_glow, p.glow, 1.55);
    }
  });

  const cartBodyGroup = makeGroup('cart_body_group');
  animGroup.add(cartBodyGroup);

  // 1. Undercarriage Chassis Rails, Crossbeams & Axle Assembly
  const sideRailGeo = makeRoundedBox(0.068 * S, L.chassisH, L.cartL - 0.04 * S, 0.012 * S, 2, L.smooth);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`chassis_rail_${sideTag}`, sideRailGeo, matDarkWood);
    rail.position.set(sx * (L.cartW * 0.5 - 0.088 * S), L.chassisBotY + L.chassisH * 0.5, 0);
    cartBodyGroup.add(rail);
  }
  sideRailGeo.dispose();

  const crossBeamGeo = makeRoundedBox(L.cartW - 0.10 * S, L.chassisH * 0.84, 0.062 * S, 0.010 * S, 2, L.smooth);
  for (const [ci, cz] of [[1, -L.cartL * 0.40], [2, L.wheelZ], [3, L.cartL * 0.40]]) {
    const beam = makeMesh(`chassis_crossbeam_${ci}`, crossBeamGeo, matDarkWood);
    beam.position.set(0, L.chassisBotY + L.chassisH * 0.46, cz);
    cartBodyGroup.add(beam);
  }
  crossBeamGeo.dispose();

  const axleShaftGeo = makeRoundedBox(L.wheelTrackHalfX * 2 + 0.04 * S, 0.056 * S, 0.056 * S, 0.014 * S, 2, 2.4);
  const axleShaft = markNamedPart(makeMesh('cart_axle_shaft', axleShaftGeo, matIron));
  axleShaft.position.set(0, L.axleY, L.wheelZ);
  cartBodyGroup.add(axleShaft);
  axleShaftGeo.dispose();

  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.092 * S, 0.012 * S, 2, 2.6));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pillow = makeMesh(`axle_pillow_${sideTag}`, pillowGeo, matIron);
    pillow.position.set(sx * (L.cartW * 0.5 - 0.088 * S), L.axleY + 0.036 * S, L.wheelZ);
    cartBodyGroup.add(pillow);
  }
  pillowGeo.dispose();

  // 2. Front Kickstand Support Legs & Braces (grounded flush at y = 0)
  const legH = L.chassisBotY + 0.018 * S;
  const legGeo = makeRoundedBox(0.064 * S, legH - 0.026 * S, 0.064 * S, 0.012 * S, 2, L.smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.038 * S, 0.078 * S, 0.010 * S, 2, 2.6));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const leg = makeMesh(`support_leg_${sideTag}`, legGeo, matDarkWood);
    leg.position.set(sx * L.legX, 0.026 * S + (legH - 0.026 * S) * 0.5, L.legZ);
    cartBodyGroup.add(leg);

    const shoe = makeMesh(`support_shoe_${sideTag}`, shoeGeo, matIron);
    shoe.position.set(sx * L.legX, 0.019 * S, L.legZ);
    cartBodyGroup.add(shoe);

    makeStrutBetween(
      `support_brace_${sideTag}`,
      [sx * L.legX, 0.18 * S, L.legZ],
      [sx * L.legX, L.chassisBotY + 0.02 * S, L.legZ - 0.22 * S],
      0.018 * S, matIron, { embed: 0.018 * S, parent: cartBodyGroup }
    );
  }
  legGeo.dispose();
  shoeGeo.dispose();

  // 3. Front Pull Shafts & Turned Crossbar Handle (+Z)
  const handleTipZ = L.cartL * 0.5 + 0.46 * S;
  const handleTipY = 0.56 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const shaftPts = [
      [sx * L.legX, L.chassisBotY + L.chassisH * 0.5, L.cartL * 0.5 - 0.14 * S],
      [sx * L.legX, L.chassisBotY + L.chassisH * 0.55, L.cartL * 0.5 + 0.12 * S],
      [sx * (L.legX - 0.025 * S), handleTipY, handleTipZ]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.028 * S, 0.025 * S, 0.022 * S], 12, 8, { profile: 'rect', squareness: 0.55 });
    const shaftMesh = makeMesh(`pull_shaft_${sideTag}`, shaftGeo, matDarkWood);
    cartBodyGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, -0.024 * S], [0.027 * S, -0.024 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const ferrule = makeMesh(`pull_ferrule_${sideTag}`, ferruleGeo, matBrass);
    ferrule.rotation.x = Math.PI / 2;
    ferrule.position.set(sx * (L.legX - 0.025 * S), handleTipY, handleTipZ - 0.015 * S);
    cartBodyGroup.add(ferrule);
    ferruleGeo.dispose();
  }

  const barSpan = (L.legX - 0.025 * S) * 2 + 0.06 * S;
  const handleBarGeo = makeLatheProfile([
    [0, -barSpan * 0.5],
    [0.026 * S, -barSpan * 0.5],
    [0.022 * S, -barSpan * 0.36],
    [0.025 * S, 0],
    [0.022 * S, barSpan * 0.36],
    [0.026 * S, barSpan * 0.5],
    [0, barSpan * 0.5]
  ], 12);
  const handleBar = markNamedPart(makeMesh('cart_pull_handle', handleBarGeo, matWood));
  handleBar.rotation.z = Math.PI / 2;
  handleBar.position.set(0, handleTipY, handleTipZ - 0.045 * S);
  cartBodyGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripWrapGeo = makeLatheProfile([
    [0, -0.095 * S], [0.029 * S, -0.095 * S], [0.030 * S, 0], [0.029 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const gripWrap = makeMesh('cart_pull_grip_leather', gripWrapGeo, matLeather);
  gripWrap.rotation.z = Math.PI / 2;
  gripWrap.position.set(0, handleTipY, handleTipZ - 0.045 * S);
  cartBodyGroup.add(gripWrap);
  gripWrapGeo.dispose();

  // 4. Hollow Wooden Cart Bed, Plank Rails, Iron Corner Brackets & Rear Push Bar
  const bedGeo = makeRecessedPanel(
    L.cartW, L.bedWallH, L.cartL,
    L.wallThick, L.bedWallH - 0.042 * S, 0.014 * S,
    { upAxis: '+y' }
  );
  const bedMesh = markNamedPart(makeMesh('cart_wooden_bed', bedGeo, matWood));
  bedMesh.position.set(0, L.bedFloorY + L.bedWallH * 0.5, 0);
  cartBodyGroup.add(bedMesh);
  bedGeo.dispose();

  const sideTrimGeo = makeRoundedBox(0.018 * S, 0.032 * S, L.cartL - 0.08 * S, 0.006 * S, 1, 2.5);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [ri, ry] of [[1, L.bedFloorY + 0.085 * S], [2, L.bedTopY - 0.042 * S]]) {
      const trim = makeMesh(`bed_side_trim_${sideTag}_${ri}`, sideTrimGeo, matDarkWood);
      trim.position.set(sx * (L.cartW * 0.5 + 0.006 * S), ry, 0);
      cartBodyGroup.add(trim);
    }
  }
  sideTrimGeo.dispose();

  const endTrimGeo = makeRoundedBox(L.cartW - 0.08 * S, 0.032 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
    const trim = makeMesh(`bed_end_trim_${endTag}`, endTrimGeo, matDarkWood);
    trim.position.set(0, L.bedTopY - 0.042 * S, sz * (L.cartL * 0.5 + 0.006 * S));
    cartBodyGroup.add(trim);
  }
  endTrimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bedWallH + 0.016 * S, 0.056 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`bed_corner_iron_${tag}`, cornerGeo, matIron);
      corner.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.bedFloorY + L.bedWallH * 0.5, sz * (L.cartL * 0.5 - 0.012 * S));
      cartBodyGroup.add(corner);

      const rTop = makeMesh(`bed_rivet_top_${tag}`, rivetGeo, matBrass);
      rTop.position.set(sx * (L.cartW * 0.5 + 0.015 * S), L.bedTopY - 0.045 * S, sz * (L.cartL * 0.5 - 0.012 * S));
      cartBodyGroup.add(rTop);

      const rBot = makeMesh(`bed_rivet_bot_${tag}`, rivetGeo, matBrass);
      rBot.position.set(sx * (L.cartW * 0.5 + 0.015 * S), L.bedFloorY + 0.055 * S, sz * (L.cartL * 0.5 - 0.012 * S));
      cartBodyGroup.add(rBot);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear push-bar & decorative iron straps on -Z (back_34 detail)
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `rear_push_arm_${sideTag}`,
      [sx * (L.cartW * 0.36), L.bedTopY - 0.05 * S, -L.cartL * 0.5 + 0.01 * S],
      [sx * (L.cartW * 0.36), L.bedTopY + 0.09 * S, -L.cartL * 0.5 - 0.14 * S],
      0.018 * S, matIron, { embed: 0.016 * S, parent: cartBodyGroup }
    );
  }
  const rearBarGeo = makeLatheProfile([
    [0, -L.cartW * 0.40], [0.021 * S, -L.cartW * 0.40], [0.021 * S, L.cartW * 0.40], [0, L.cartW * 0.40]
  ], 10);
  const rearBar = makeMesh('rear_push_bar', rearBarGeo, matWood);
  rearBar.rotation.z = Math.PI / 2;
  rearBar.position.set(0, L.bedTopY + 0.09 * S, -L.cartL * 0.5 - 0.14 * S);
  cartBodyGroup.add(rearBar);
  rearBarGeo.dispose();

  // Front merchant signboard decal on +Z bed bulkhead
  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH GOODS', w * 0.5, h * 0.40, w - 44);
    ctx2d.fillStyle = '#E0B254';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STREET MARKET', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('cart_front_sign_decal', bedMesh, matSignDecal, [0.44 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: cartBodyGroup
  });

  // 5. Under-Bed Recessed Supply Drawer Housing & Articulated Prismatic Slide Drawer
  const drawerBayGeo = makeRecessedPanel(
    L.drawerW + 0.056 * S, L.drawerH + 0.044 * S, L.drawerD,
    0.026 * S, L.drawerD - 0.032 * S, 0.010 * S,
    { face: '+z' }
  );
  const drawerBay = markNamedPart(makeMesh('cart_drawer_housing', drawerBayGeo, matDarkWood));
  drawerBay.position.set(0, L.drawerCenterY, L.drawerFrontZ - L.drawerD * 0.5);
  cartBodyGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerCenterY, L.drawerFrontZ - L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerMaxSlide]);

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW - 0.008 * S, L.drawerH - 0.008 * S, L.drawerD - 0.036 * S,
    0.022 * S, L.drawerH * 0.68, 0.008 * S,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('cart_supply_drawer', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, 0.016 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const drawerPull = makeMesh('drawer_brass_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0.004 * S, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  const coinStackGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [ci, cx, cz] of [[1, -0.075, 0.02], [2, 0.065, -0.01], [3, -0.01, -0.04]]) {
    const coins = makeMesh(`drawer_coins_${ci}`, coinStackGeo, matBrass);
    coins.position.set(cx * S, -L.drawerH * 0.22, cz * S);
    drawerOffset.add(coins);
  }
  coinStackGeo.dispose();

  // 6. Articulated Wooden Spoked Wheels (wheel_l_pivot / wheel_r_pivot)
  const rInnerRim = L.rWheel - 0.056 * S;
  const rMidRim = L.rWheel - 0.015 * S;
  const wheelTireGeo = makeLatheProfile([
    [rMidRim, -L.wheelThick * 0.5],
    [L.rWheel, -L.wheelThick * 0.44],
    [L.rWheel, L.wheelThick * 0.44],
    [rMidRim, L.wheelThick * 0.5],
    [rMidRim - 0.006 * S, L.wheelThick * 0.46],
    [rMidRim - 0.006 * S, -L.wheelThick * 0.46],
    [rMidRim, -L.wheelThick * 0.5]
  ], 24);
  const wheelFelloeGeo = makeLatheProfile([
    [rInnerRim, -L.wheelThick * 0.42],
    [rMidRim + 0.004 * S, -L.wheelThick * 0.42],
    [rMidRim + 0.004 * S, L.wheelThick * 0.42],
    [rInnerRim, L.wheelThick * 0.42],
    [rInnerRim, -L.wheelThick * 0.42]
  ], 24);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.056 * S, -0.058 * S],
    [0.068 * S, -0.024 * S],
    [0.068 * S, 0.024 * S],
    [0.056 * S, 0.058 * S],
    [0, 0.058 * S]
  ], 14);
  const wheelCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.026 * S], [0.016 * S, 0.036 * S], [0, 0.038 * S]
  ], 12);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelTrackHalfX, L.axleY, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`wheel_${sideTag}_iron_tire`, wheelTireGeo, matWheelIron);
    tire.rotation.z = Math.PI / 2;
    wPivot.add(tire);

    const felloe = makeMesh(`wheel_${sideTag}_wood_rim`, wheelFelloeGeo, matWheelWood);
    felloe.rotation.z = Math.PI / 2;
    wPivot.add(felloe);

    const hub = makeMesh(`wheel_${sideTag}_hub`, wheelHubGeo, matWheelWood);
    hub.rotation.z = Math.PI / 2;
    wPivot.add(hub);

    const cap = makeMesh(`wheel_${sideTag}_brass_cap`, wheelCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    cap.position.set(sx * 0.052 * S, 0, 0);
    wPivot.add(cap);

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const sy = Math.sin(ang) * (rInnerRim + 0.012 * S);
      const sz = Math.cos(ang) * (rInnerRim + 0.012 * S);
      makeStrutBetween(
        `wheel_${sideTag}_spoke_${si + 1}`,
        [0, 0, 0],
        [0, sy, sz],
        [0.017 * S, 0.013 * S],
        matWood,
        { embedA: 0.02 * S, embedB: 0.015 * S, radialSeg: 8, parent: wPivot }
      );
    }
  }
  wheelTireGeo.dispose();
  wheelFelloeGeo.dispose();
  wheelHubGeo.dispose();
  wheelCapGeo.dispose();

  // 7. Optional Striped Cloth Awning Canopy & Hanging Brass Street Lantern
  let canopyGroup = null;
  if (hasAwning) {
    canopyGroup = makeGroup('cart_awning_group');
    animGroup.add(canopyGroup);

    const postH = L.canopyEaveY - L.bedTopY + 0.04 * S;
    const postGeo = makeRoundedBox(0.052 * S, postH, 0.052 * S, 0.010 * S, 2, L.smooth);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.036 * S, 0.066 * S, 0.008 * S, 2, 2.6));
    const postX = L.cartW * 0.5 - 0.040 * S;
    const postZ = L.cartL * 0.5 - 0.040 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const post = makeMesh(`awning_post_${tag}`, postGeo, matDarkWood);
        post.position.set(sx * postX, L.bedTopY - 0.03 * S + postH * 0.5, sz * postZ);
        canopyGroup.add(post);

        const collar = makeMesh(`awning_collar_${tag}`, collarGeo, matBrass);
        collar.position.set(sx * postX, L.bedTopY + 0.022 * S, sz * postZ);
        canopyGroup.add(collar);

        makeStrutBetween(
          `awning_brace_${tag}`,
          [sx * postX, L.canopyEaveY - 0.18 * S, sz * postZ],
          [sx * (postX - 0.14 * S), L.canopyEaveY - 0.01 * S, sz * postZ],
          0.014 * S, matDarkWood, { embed: 0.016 * S, parent: canopyGroup }
        );
      }
    }
    postGeo.dispose();
    collarGeo.dispose();

    const roofW = L.cartW + 0.24 * S;
    const roofD = L.cartL + 0.22 * S;
    const canopyRoofGeo = makeFlaredRoof(roofW, L.canopyPitchH, roofD, 0.034 * S, 0.032 * S, { ridgeAxis: 'z' });
    const canopyRoof = markNamedPart(makeMesh('cart_awning_roof', canopyRoofGeo, matClothA));
    canopyRoof.position.set(0, L.canopyEaveY, 0);
    canopyGroup.add(canopyRoof);
    canopyRoofGeo.dispose();

    // Alternating cream awning stripes layered proud on roof slopes
    const stripeCount = 3;
    const stripeW = roofD / (stripeCount * 2 + 1);
    const stripeGeo = makeFlaredRoof(roofW + 0.008 * S, L.canopyPitchH, stripeW, 0.014 * S, 0.032 * S, { ridgeAxis: 'z' });
    for (let si = 0; si < stripeCount; si++) {
      const sz = -roofD * 0.34 + si * (roofD * 0.34);
      const stripe = makeMesh(`awning_stripe_${si + 1}`, stripeGeo, matClothB);
      stripe.position.set(0, L.canopyEaveY + 0.016 * S, sz);
      canopyGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Wooden ridge pole + brass end finials
    const ridgePoleGeo = makeLatheProfile([
      [0, -roofD * 0.54], [0.026 * S, -roofD * 0.54], [0.026 * S, roofD * 0.54], [0, roofD * 0.54]
    ], 10);
    const ridgePole = makeMesh('awning_ridge_pole', ridgePoleGeo, matDarkWood);
    ridgePole.rotation.x = Math.PI / 2;
    ridgePole.position.set(0, L.canopyEaveY + L.canopyPitchH + 0.012 * S, 0);
    canopyGroup.add(ridgePole);
    ridgePoleGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.032 * S, 0.025 * S], [0.014 * S, 0.055 * S], [0, 0.068 * S]
    ], 10);
    for (const [endTag, sz] of [['f', 1], ['b', -1]]) {
      const finial = makeMesh(`awning_finial_${endTag}`, finialGeo, matBrass);
      finial.rotation.x = sz > 0 ? Math.PI / 2 : -Math.PI / 2;
      finial.position.set(0, L.canopyEaveY + L.canopyPitchH + 0.012 * S, sz * (roofD * 0.52));
      canopyGroup.add(finial);
    }
    finialGeo.dispose();

    // Scalloped eave valance panels on left & right sides
    const valanceGeo = makeRoundedBox(0.018 * S, 0.088 * S, roofD - 0.04 * S, 0.008 * S, 1, 2.2);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const valance = makeMesh(`awning_valance_${sideTag}`, valanceGeo, matClothA);
      valance.position.set(sx * (roofW * 0.5 - 0.014 * S), L.canopyEaveY - 0.044 * S, 0);
      canopyGroup.add(valance);
    }
    valanceGeo.dispose();

    // Asymmetric Hero Accent: Hanging Brass Street Lantern on front-left (+X, +Z) post
    const lanternArmPts = [
      [postX, L.canopyEaveY - 0.08 * S, postZ],
      [postX + 0.12 * S, L.canopyEaveY - 0.04 * S, postZ + 0.08 * S],
      [postX + 0.20 * S, L.canopyEaveY - 0.08 * S, postZ + 0.14 * S]
    ];
    const lanternArmGeo = makeTaperedTube(lanternArmPts, [0.013 * S, 0.011 * S, 0.009 * S], 10, 8);
    canopyGroup.add(makeMesh('lantern_scroll_arm', lanternArmGeo, matIron));
    lanternArmGeo.dispose();

    const lx = postX + 0.20 * S;
    const lyTop = L.canopyEaveY - 0.08 * S;
    const lz = postZ + 0.14 * S;
    makeStrutBetween('lantern_hang_chain', [lx, lyTop, lz], [lx, lyTop - 0.085 * S, lz], 0.008 * S, matIron, {
      embed: 0.012 * S, parent: canopyGroup
    });

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.048 * S, 0.032 * S], [0.018 * S, 0.056 * S], [0, 0.064 * S]
    ], 8);
    const lanternCap = makeMesh('lantern_brass_cap', lanternCapGeo, matBrass);
    lanternCap.position.set(lx, lyTop - 0.13 * S, lz);
    canopyGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, -0.052 * S], [0.044 * S, -0.052 * S], [0.056 * S, 0.052 * S], [0, 0.052 * S]
    ], 8);
    const lanternGlass = makeMesh('lantern_glass_housing', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lx, lyTop - 0.18 * S, lz);
    canopyGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('cart_lantern_core', lanternCoreGeo, matLanternGlow, false));
    lanternCore.position.set(lx, lyTop - 0.18 * S, lz);
    canopyGroup.add(lanternCore);
    lanternCoreGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.026 * S], [0.036 * S, -0.026 * S], [0.052 * S, 0.010 * S], [0, 0.010 * S]
    ], 8);
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lx, lyTop - 0.236 * S, lz);
    canopyGroup.add(lanternBase);
    lanternBaseGeo.dispose();
  } else {
    // Compact side-mounted brass corner lamp when awning is off (keeps nightMode glowing)
    const lampX = L.cartW * 0.5 + 0.045 * S;
    const lampY = L.bedTopY + 0.06 * S;
    const lampZ = L.cartL * 0.5 - 0.12 * S;
    makeStrutBetween(
      'side_lamp_bracket',
      [L.cartW * 0.5 - 0.01 * S, L.bedTopY - 0.04 * S, lampZ],
      [lampX, lampY - 0.04 * S, lampZ],
      0.012 * S, matIron, { embed: 0.014 * S, parent: cartBodyGroup }
    );
    const lampBaseGeo = makeLatheProfile([
      [0, -0.02 * S], [0.042 * S, -0.02 * S], [0.048 * S, 0.015 * S], [0, 0.015 * S]
    ], 8);
    const lampBase = makeMesh('side_lamp_base', lampBaseGeo, matBrass);
    lampBase.position.set(lampX, lampY - 0.035 * S, lampZ);
    cartBodyGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const lampCore = markNamedPart(makeMesh('cart_lantern_core', lampCoreGeo, matLanternGlow, false));
    lampCore.position.set(lampX, lampY + 0.015 * S, lampZ);
    cartBodyGroup.add(lampCore);
    lampCoreGeo.dispose();

    const lampCapGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.036 * S, 0.034 * S], [0, 0.048 * S]
    ], 8);
    const lampCap = makeMesh('side_lamp_cap', lampCapGeo, matBrass);
    lampCap.position.set(lampX, lampY + 0.042 * S, lampZ);
    cartBodyGroup.add(lampCap);
    lampCapGeo.dispose();
  }

  // 8. Optional Curated Market Cargo Load (strictly inside hollow bed cavity)
  if (hasCargoLoad) {
    const cargoY = L.bedFloorY + 0.040 * S;

    // Rear-Left Oak Supply Barrel
    const rBarrelEnd = 0.115 * S;
    const rBarrelBelly = 0.145 * S;
    const barrelH = 0.34 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [rBarrelEnd, 0],
      [rBarrelBelly, barrelH * 0.35],
      [rBarrelBelly, barrelH * 0.65],
      [rBarrelEnd, barrelH],
      [0, barrelH]
    ], 16);
    const barrelX = 0.18 * S;
    const barrelZ = -L.cartL * 0.24;
    const barrel = markNamedPart(makeMesh('cargo_oak_barrel', barrelGeo, matDarkWood));
    barrel.position.set(barrelX, cargoY, barrelZ);
    cartBodyGroup.add(barrel);
    barrelGeo.dispose();

    const hoopGeo = makeLatheProfile([
      [rBarrelBelly - 0.008 * S, -0.016 * S],
      [rBarrelBelly + 0.008 * S, -0.016 * S],
      [rBarrelBelly + 0.008 * S, 0.016 * S],
      [rBarrelBelly - 0.008 * S, 0.016 * S],
      [rBarrelBelly - 0.008 * S, -0.016 * S]
    ], 16);
    for (const [hi, hy] of [[1, barrelH * 0.22], [2, barrelH * 0.78]]) {
      const hoop = makeMesh(`cargo_barrel_hoop_${hi}`, hoopGeo, matIron);
      hoop.position.set(barrelX, cargoY + hy, barrelZ);
      cartBodyGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Rear-Right Wooden Produce Crate with Stacked Fruit
    const crateW = 0.28 * S;
    const crateH = 0.22 * S;
    const crateD = 0.30 * S;
    const crateX = -0.17 * S;
    const crateZ = -L.cartL * 0.22;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.024 * S, crateH * 0.72, 0.008 * S, { upAxis: '+y' });
    const crate = markNamedPart(makeMesh('cargo_produce_crate', crateGeo, matWood));
    crate.position.set(crateX, cargoY + crateH * 0.5, crateZ);
    crate.rotation.y = (rand() - 0.5) * 0.08;
    cartBodyGroup.add(crate);
    crateGeo.dispose();

    const rFruit = 0.044 * S;
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleY: 0.92, seed: 11 });
    const fruitOffsets = [
      [-0.055, 0.0, -0.055, true],
      [0.055, 0.0, -0.055, false],
      [-0.055, 0.0, 0.055, false],
      [0.055, 0.0, 0.055, true],
      [0.0, rFruit * 1.45, -0.01, true],
      [0.02, rFruit * 1.45, 0.06, false]
    ];
    for (const [fi, [fx, fy, fz, isRed]] of fruitOffsets.entries()) {
      const fruit = makeMesh(`cargo_fruit_${fi + 1}`, fruitGeo, isRed ? matFruitA : matFruitB);
      fruit.position.set(crateX + fx * S, cargoY + crateH * 0.68 + fy, crateZ + fz * S);
      cartBodyGroup.add(fruit);
    }
    fruitGeo.dispose();

    // Front-Left Burlap Grain Sack
    const sackGeo = makeSmoothBlob(0.155 * S, {
      wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.08, scaleY: 1.18, scaleZ: 0.92, seed: 23
    });
    const sackX = 0.14 * S;
    const sackZ = L.cartL * 0.22;
    const sack = markNamedPart(makeMesh('cargo_grain_sack', sackGeo, matSack));
    sack.position.set(sackX, cargoY + 0.145 * S, sackZ);
    sack.rotation.set(0.05, 0.22, -0.04);
    cartBodyGroup.add(sack);
    sackGeo.dispose();

    const sackTieGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0], [0.042 * S, 0.022 * S], [0.072 * S, 0.065 * S], [0, 0.058 * S]
    ], 10);
    const sackTie = makeMesh('cargo_sack_collar', sackTieGeo, matLeather);
    sackTie.position.set(sackX - 0.01 * S, cargoY + 0.295 * S, sackZ + 0.01 * S);
    cartBodyGroup.add(sackTie);
    sackTieGeo.dispose();

    // Front-Right Apothecary Glass Bottles
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.052 * S, 0.095 * S], [0.020 * S, 0.145 * S],
      [0.022 * S, 0.195 * S], [0.028 * S, 0.205 * S], [0, 0.205 * S]
    ], 12);
    const corkGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.020 * S, 0.032 * S], [0, 0.032 * S]
    ], 8);
    for (const [bi, bx, bz] of [[1, -0.20, L.cartL * 0.20], [2, -0.10, L.cartL * 0.28]]) {
      const bottle = makeMesh(`cargo_bottle_${bi}`, bottleGeo, matGlass, false);
      bottle.position.set(bx * S, cargoY, bz);
      cartBodyGroup.add(bottle);

      const cork = makeMesh(`cargo_bottle_cork_${bi}`, corkGeo, matLeather);
      cork.position.set(bx * S, cargoY + 0.195 * S, bz);
      cartBodyGroup.add(cork);
    }
    bottleGeo.dispose();
    corkGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bedFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0.18 * S, L.bedFloorY + 0.04 * S, -L.cartL * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.17 * S, L.bedFloorY + 0.04 * S, L.cartL * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasAwning ? L.canopyEaveY + L.canopyPitchH + 0.03 * S : L.bedTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cartBodyGroup, {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_cart_awning',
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