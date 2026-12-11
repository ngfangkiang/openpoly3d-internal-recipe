// Asset: steaming_dim_sum_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: Rolling dim sum trolley, sunken steam well, hinged warming hood, sliding utensil drawer, stacked bamboo steamers, dumplings & steam puffs

export const meta = {
  id: 'steaming_dim_sum_cart',
  name: 'Steaming Dim Sum Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['dim_sum', 'cart', 'restaurant', 'teahouse', 'steamer', 'food_service', 'retail', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the service cart counter for placing trays, teapots, or extra steamers',
    top_stack: 'Top crown of the hinged warming hood for lightweight menu cards or garnish trays',
    interior_socket: 'Inside the sliding front utensil drawer for chopsticks, napkins, or order stamps',
    slot_1: 'Above the open bamboo steamer well for ambient steam or culinary aroma VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_crimson',
      options: ['imperial_crimson', 'teahouse_rosewood', 'brushed_canton']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.88,
      max: 1.28,
      step: 0.05
    },
    steamerTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasLanternPost: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.15
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Crimson Trolley',
      values: { colorway: 'imperial_crimson', accentColor: '', cartLength: 1.08, steamerTiers: 3, hasLanternPost: true, openAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Canton Express',
      values: { colorway: 'brushed_canton', accentColor: '', cartLength: 0.88, steamerTiers: 1, hasLanternPost: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Banquet Dim Sum Cart',
      values: { colorway: 'imperial_crimson', accentColor: '', cartLength: 1.28, steamerTiers: 4, hasLanternPost: true, openAmount: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Lantern Cart',
      values: { colorway: 'teahouse_rosewood', accentColor: '#FF9E2C', cartLength: 1.12, steamerTiers: 3, hasLanternPost: true, openAmount: 0.50, nightMode: true }
    },
    alt_silhouette: {
      label: 'Rosewood Tea Service Cart',
      values: { colorway: 'teahouse_rosewood', accentColor: '#00E5FF', cartLength: 0.98, steamerTiers: 2, hasLanternPost: false, openAmount: 0.20, nightMode: false }
    }
  },
  relatedAssets: [
    'bamboo_dim_sum_steamer_set',
    'teahouse_porcelain_tea_set',
    'lacquered_restaurant_round_table',
    'canton_kitchen_hanging_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_crimson', 'teahouse_rosewood', 'brushed_canton'], 'imperial_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartLength = clamp(options.cartLength, 0.88, 1.28, 1.08);
  const steamerTiers = clampInt(options.steamerTiers, 1, 4, 3);
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cartLength, steamerTiers, hasLanternPost, openAmount, nightMode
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
    imperial_crimson: {
      body: '#A6282E', trim: '#5B1A1E', brass: '#D8A84E', steel: '#C2CDD8',
      bamboo: '#CFA466', rattan: '#7A5229', porcelain: '#F7F3E8', glow: '#FF9E2C'
    },
    teahouse_rosewood: {
      body: '#6E3A28', trim: '#462318', brass: '#D4A24C', steel: '#BAC5D0',
      bamboo: '#D6AE72', rattan: '#6E4726', porcelain: '#FAF5EA', glow: '#FFB347'
    },
    brushed_canton: {
      body: '#5E6B78', trim: '#38414C', brass: '#CFA052', steel: '#CFD9E2',
      bamboo: '#D4AA6A', rattan: '#7D542B', porcelain: '#F4F7FA', glow: '#FFE08A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const cartW = cartLength;
  const cartD = 0.62;
  const rWheel = 0.068;
  const casterTotalH = rWheel * 2 + 0.036;
  const lowerShelfY = casterTotalH + 0.024;
  const cabinetBotY = 0.43;
  const deckY = 0.78;
  const cabinetH = deckY - cabinetBotY - 0.036;
  const wellW = cartW * 0.44;
  const wellD = cartD * 0.68;
  const wellX = -cartW * 0.21;
  const wellZ = -0.015;
  const lidDomeH = 0.145;
  const drawerW = cartW * 0.34;
  const drawerH = 0.115;
  const drawerD = cartD * 0.54;
  const drawerStroke = 0.24;
  const rSteamer = Math.min(0.125, cartW * 0.125);
  const tierH = 0.078;

  const L = strictLayout({
    smooth, cartW, cartD, rWheel, casterTotalH, lowerShelfY,
    cabinetBotY, deckY, cabinetH, wellW, wellD, wellX, wellZ,
    lidDomeH, drawerW, drawerH, drawerD, drawerStroke, rSteamer, tierH,
    steamerTiers, hasLanternPost
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBamboo = makeMat('mat_cart_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matRattan = makeMat('mat_cart_rattan', 'wood_natural', {
    color: pal.rattan, roughness: 0.74, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPorcelain = makeMat('mat_cart_porcelain', 'secondary_trim', {
    color: pal.porcelain, roughness: 0.18, metalness: 0.04
  });
  const matBao = makeMat('mat_dimsum_bao', 'organic_skin', {
    color: '#FFF6E8', roughness: 0.66, metalness: 0.01
  });
  const matSiuMai = makeMat('mat_dimsum_siumai', 'cloth_accent', {
    color: '#F2B83B', roughness: 0.56, metalness: 0.02
  });
  const matRoe = makeMat('mat_dimsum_roe', 'cloth_accent', {
    color: '#E8532A', roughness: 0.28, metalness: 0.05
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#E8F6FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matSteam = makeMat('mat_cart_steam', 'cloth_accent', {
    color: '#FFFDF8', roughness: 0.86, metalness: 0.0, transparent: true, opacity: 0.46, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_bamboo) matByName.mat_cart_bamboo.color.set(p.bamboo);
    if (matByName.mat_cart_rattan) matByName.mat_cart_rattan.color.set(p.rattan);
    if (matByName.mat_cart_porcelain) matByName.mat_cart_porcelain.color.set(p.porcelain);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.45);
    }
  });

  // --- 1. Rolling Base Chassis, 4 Casters & Corner Posts ---
  const lowerShelfGeo = makeRoundedBox(L.cartW - 0.04, 0.038, L.cartD - 0.04, 0.012, 2, L.smooth);
  const lowerShelf = markNamedPart(makeMesh('cart_lower_shelf', lowerShelfGeo, matTrim));
  lowerShelf.position.set(0, L.lowerShelfY, 0);
  animGroup.add(lowerShelf);
  lowerShelfGeo.dispose();

  const tireGeo = makeLatheProfile([
    [0, -0.022], [L.rWheel * 0.82, -0.022], [L.rWheel, -0.012],
    [L.rWheel, 0.012], [L.rWheel * 0.82, 0.022], [0, 0.022]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.026], [L.rWheel * 0.44, -0.026], [L.rWheel * 0.44, 0.026], [0, 0.026]
  ], 10);
  const forkTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.024, 0.068, 0.008, 1, 2.8));
  const forkSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, L.rWheel + 0.032, 0.044, 0.004, 1, 2.8));
  const postH = L.deckY - L.lowerShelfY + 0.012;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, postH, 0.044, 0.012, 2, L.smooth));

  const postX = L.cartW * 0.5 - 0.056;
  const postZ = L.cartD * 0.5 - 0.056;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * postX;
      const cz = sz * postZ;

      const tire = markNamedPart(makeMesh(`cart_caster_wheel_${tag}`, tireGeo, matRubber));
      tire.rotation.x = Math.PI * 0.5;
      tire.position.set(cx, L.rWheel, cz);
      const hub = makeMesh(`cart_caster_hub_${tag}`, hubGeo, matBrass);
      hub.rotation.x = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);

      const forkTop = makeMesh(`cart_caster_plate_${tag}`, forkTopGeo, matSteel);
      forkTop.position.set(cx, L.casterTotalH - 0.006, cz);
      const forkA = makeMesh(`cart_caster_fork_a_${tag}`, forkSideGeo, matSteel);
      forkA.position.set(cx, L.rWheel + 0.044, cz + 0.028);
      const forkB = makeMesh(`cart_caster_fork_b_${tag}`, forkSideGeo, matSteel);
      forkB.position.set(cx, L.rWheel + 0.044, cz - 0.028);

      const post = markNamedPart(makeMesh(`cart_corner_post_${tag}`, postGeo, matTrim));
      post.position.set(cx, L.lowerShelfY + postH * 0.5 - 0.010, cz);
      animGroup.add(tire, hub, forkTop, forkA, forkB, post);
    }
  }
  tireGeo.dispose(); hubGeo.dispose(); forkTopGeo.dispose(); forkSideGeo.dispose(); postGeo.dispose();

  // Lower shelf brass guard rails
  const railY = L.lowerShelfY + 0.072;
  makeStrutBetween('cart_lower_rail_front', [-postX, railY, postZ], [postX, railY, postZ], 0.0085, matBrass, { parent: animGroup, embed: 0.015 });
  makeStrutBetween('cart_lower_rail_back', [-postX, railY, -postZ], [postX, railY, -postZ], 0.0085, matBrass, { parent: animGroup, embed: 0.015 });
  makeStrutBetween('cart_lower_rail_left', [-postX, railY, -postZ], [-postX, railY, postZ], 0.0085, matBrass, { parent: animGroup, embed: 0.015 });
  makeStrutBetween('cart_lower_rail_right', [postX, railY, -postZ], [postX, railY, postZ], 0.0085, matBrass, { parent: animGroup, embed: 0.015 });

  // Lower shelf props: stacked porcelain plates + ribbed brass-trimmed teapot
  const plateGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.098, 0.016], [0.092, 0.019], [0.062, 0.006], [0, 0.006]
  ], 14);
  for (let i = 0; i < 4; i++) {
    const plate = makeMesh(`cart_lower_plate_${i + 1}`, plateGeo, matPorcelain);
    plate.position.set(-L.cartW * 0.26, L.lowerShelfY + 0.019 + i * 0.017, 0.03 + (rand() - 0.5) * 0.012);
    animGroup.add(plate);
  }
  plateGeo.dispose();

  const teapotX = L.cartW * 0.22;
  const teapotZ = -0.04;
  const teapotY = L.lowerShelfY + 0.019;
  const teapotGeo = makeLatheProfile([
    [0, 0], [0.062, 0], [0.088, 0.042], [0.090, 0.092], [0.064, 0.132],
    [0.052, 0.145], [0.058, 0.156], [0.020, 0.168], [0, 0.172]
  ], 14);
  const teapot = markNamedPart(makeMesh('cart_lower_teapot', teapotGeo, matPorcelain));
  teapot.position.set(teapotX, teapotY, teapotZ);
  const spoutGeo = makeTaperedTube([
    [teapotX - 0.072, teapotY + 0.068, teapotZ],
    [teapotX - 0.118, teapotY + 0.105, teapotZ],
    [teapotX - 0.132, teapotY + 0.142, teapotZ]
  ], [0.017, 0.012, 0.008], 10, 8);
  const teapotSpout = makeMesh('cart_teapot_spout', spoutGeo, matPorcelain);
  const teapotHandleGeo = makeTaperedTube([
    [teapotX + 0.072, teapotY + 0.125, teapotZ],
    [teapotX + 0.126, teapotY + 0.108, teapotZ],
    [teapotX + 0.120, teapotY + 0.058, teapotZ],
    [teapotX + 0.074, teapotY + 0.044, teapotZ]
  ], 0.0085, 12, 8);
  const teapotHandle = makeMesh('cart_teapot_handle', teapotHandleGeo, matBrass);
  animGroup.add(teapot, teapotSpout, teapotHandle);
  teapotGeo.dispose(); spoutGeo.dispose(); teapotHandleGeo.dispose();

  // --- 2. Upper Cabinet Body, Wainscot Plaque, Rear Service Louvers & Push Handle ---
  const cabCenterY = L.cabinetBotY + L.cabinetH * 0.5;
  const cabGeo = makeRoundedBox(L.cartW - 0.032, L.cabinetH, L.cartD - 0.032, 0.016, 2, L.smooth);
  const cabMesh = markNamedPart(makeMesh('cart_upper_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Brass corner trim rails on upper cabinet
  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.016, 0.022, L.cartD - 0.016, 0.008, 1, 2.8));
  const trimBot = makeMesh('cart_cabinet_trim_bot', trimBandGeo, matBrass);
  trimBot.position.set(0, L.cabinetBotY + 0.010, 0);
  animGroup.add(trimBot);
  trimBandGeo.dispose();

  // Front (+Z) recessed menu plaque mounted proud of cabinet front
  const plaqueW = Math.min(0.42, L.cartW * 0.40);
  const plaqueH = 0.18;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022, 0.008, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('cart_front_plaque_frame', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, cabMesh, '+z', 0.004, [-L.cartW * 0.18, 0.015, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A1216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C9953B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIM SUM', w * 0.5, h * 0.38, w - 72);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FRESH STEAMED', w * 0.5, h * 0.72, w - 76);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.18 });
  mountSurfaceDecal('cart_front_sign_decal', plaqueFrame, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Front brass steam-heat dial gauge (circular decal + glowing pilot gem)
  const rDial = 0.036;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.018], [rDial * 0.90, 0.022], [0, 0.022]], 14);
  const dialMesh = makeMesh('cart_heat_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(-L.cartW * 0.42, cabCenterY + 0.055, L.cartD * 0.5 - 0.012);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_cart_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2A1E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.56, cy - r * 0.44);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('cart_heat_dial_face', dialMesh, matDialDecal, [rDial * 1.66, rDial * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const pilotLamp = makeMesh('cart_burner_pilot', new THREE.SphereGeometry(0.012, 8, 6), matGlow, false);
  pilotLamp.position.set(-L.cartW * 0.42, cabCenterY - 0.015, L.cartD * 0.5 - 0.006);
  animGroup.add(pilotLamp);

  // Rear (-Z) service panel with louvers & brass towel bar (prevents blank back view)
  const rearPanelGeo = makeRecessedPanel(L.cartW * 0.76, L.cabinetH * 0.68, 0.026, 0.026, 0.014, 0.006, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, cabCenterY, -L.cartD * 0.5 + 0.014);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.30, 0.012, 0.014, 0.003, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`cart_rear_louver_${i + 1}`, louverGeo, matBrass);
    louver.position.set(-L.cartW * 0.18, cabCenterY - 0.045 + i * 0.030, -L.cartD * 0.5 - 0.002);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  makeStrutBetween('cart_rear_towel_bar', [L.cartW * 0.06, cabCenterY + 0.02, -L.cartD * 0.5 - 0.042], [L.cartW * 0.34, cabCenterY + 0.02, -L.cartD * 0.5 - 0.042], 0.009, matBrass, { parent: animGroup, embed: 0.008 });
  makeStrutBetween('cart_rear_towel_post_l', [L.cartW * 0.06, cabCenterY + 0.02, -L.cartD * 0.5 + 0.006], [L.cartW * 0.06, cabCenterY + 0.02, -L.cartD * 0.5 - 0.042], 0.008, matBrass, { parent: animGroup, embed: 0.012 });
  makeStrutBetween('cart_rear_towel_post_r', [L.cartW * 0.34, cabCenterY + 0.02, -L.cartD * 0.5 + 0.006], [L.cartW * 0.34, cabCenterY + 0.02, -L.cartD * 0.5 - 0.042], 0.008, matBrass, { parent: animGroup, embed: 0.012 });

  // Curved brass push handle on left (-X) side
  const handleX = -L.cartW * 0.5;
  const handleGripX = handleX - 0.135;
  const handleGripY = L.deckY + 0.105;
  for (const sz of [-1, 1]) {
    const armZ = sz * (L.cartD * 0.32);
    const armGeo = makeTaperedTube([
      [handleX + 0.022, L.deckY - 0.032, armZ],
      [handleX - 0.075, L.deckY + 0.015, armZ],
      [handleGripX, handleGripY, armZ]
    ], 0.012, 12, 8);
    animGroup.add(makeMesh(`cart_push_arm_${sz > 0 ? 'f' : 'b'}`, armGeo, matBrass));
    armGeo.dispose();
  }
  const gripGeo = makeLatheProfile([
    [0, -L.cartD * 0.34], [0.018, -L.cartD * 0.34], [0.020, 0], [0.018, L.cartD * 0.34], [0, L.cartD * 0.34]
  ], 12);
  const pushGrip = markNamedPart(makeMesh('cart_push_handle_grip', gripGeo, matTrim));
  pushGrip.rotation.x = Math.PI * 0.5;
  pushGrip.position.set(handleGripX, handleGripY, 0);
  animGroup.add(pushGrip);
  gripGeo.dispose();

  // --- 3. Sliding Front Utensil Drawer (prismatic_slide) ---
  const drawerX = L.cartW * 0.24;
  const drawerY = cabCenterY + 0.01;
  const drawerZ = L.cartD * 0.5 - 0.016;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_utensil_pivot', animGroup, [drawerX, drawerY, drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.74, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_utensil_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018, L.drawerH + 0.014, 0.022, 0.007, 2, 2.6));
  const drawerFront = makeMesh('cart_utensil_drawer_front', drawerFrontGeo, matBody);
  drawerFront.position.set(0, 0, 0.008);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, 0.022, 0.024, 0.006, 1, 2.6));
  const drawerPull = makeMesh('cart_utensil_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.026);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  // Chopstick bundles inside sliding drawer
  const stickGeo = makeRoundedBox(0.008, 0.008, L.drawerD * 0.62, 0.002, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const stick = makeMesh(`cart_drawer_chopstick_${i + 1}`, stickGeo, matBamboo);
    stick.position.set(-0.045 + i * 0.028, -0.012, -L.drawerD * 0.48);
    stick.rotation.y = (rand() - 0.5) * 0.08;
    drawerOff.add(stick);
  }
  stickGeo.dispose();

  // --- 4. Brushed Stainless Counter Deck & Sunken Steam Well ---
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.018, 0.036, L.cartD + 0.018, 0.012, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('cart_counter_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckY - 0.018, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const wellRimGeo = makeRecessedPanel(L.wellW, 0.052, L.wellD, 0.028, 0.038, 0.008, { upAxis: '+y' });
  const wellRim = markNamedPart(makeMesh('cart_steam_well', wellRimGeo, matSteel));
  wellRim.position.set(L.wellX, L.deckY + 0.012, L.wellZ);
  animGroup.add(wellRim);
  wellRimGeo.dispose();

  const wellGlowGeo = makeRoundedBox(L.wellW - 0.072, 0.008, L.wellD - 0.072, 0.002, 1, 2.6);
  const wellGlow = makeMesh('cart_steam_grate_glow', wellGlowGeo, matGlow, false);
  wellGlow.position.set(L.wellX, L.deckY + 0.006, L.wellZ);
  animGroup.add(wellGlow);
  wellGlowGeo.dispose();

  // Hero open bamboo basket inside steam well showing steamed dumplings & buns
  const rHeroBasket = Math.min(L.wellW * 0.40, L.wellD * 0.42);
  const heroBasketGeo = makeLatheProfile([
    [0, 0], [rHeroBasket, 0], [rHeroBasket * 1.03, 0.068], [rHeroBasket * 0.90, 0.068],
    [rHeroBasket * 0.88, 0.014], [0, 0.014]
  ], 18);
  const heroBasket = markNamedPart(makeMesh('cart_hero_open_steamer', heroBasketGeo, matBamboo));
  heroBasket.position.set(L.wellX, L.deckY + 0.014, L.wellZ);
  const heroBandGeo = new THREE.TorusGeometry(rHeroBasket * 1.02, 0.008, 6, 18);
  const heroBand = makeMesh('cart_hero_steamer_band', heroBandGeo, matRattan);
  heroBand.rotation.x = Math.PI * 0.5;
  heroBand.position.set(L.wellX, L.deckY + 0.068, L.wellZ);
  animGroup.add(heroBasket, heroBand);
  heroBasketGeo.dispose(); heroBandGeo.dispose();

  // Dumplings inside hero open basket (2 fluffy Char Siu Bao + 3 golden Siu Mai with roe)
  const baoGeo = makeSmoothBlob(0.036, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.08, seed: 11 });
  const siuMaiGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.026, 0.028], [0.021, 0.036], [0, 0.034]
  ], 10);
  const roeGeo = new THREE.SphereGeometry(0.0075, 6, 5);
  const bunY = L.deckY + 0.052;
  for (const [bi, bx, bz] of [[1, -0.044, -0.026], [2, 0.042, -0.028]]) {
    const bao = makeMesh(`cart_char_siu_bao_${bi}`, baoGeo, matBao);
    bao.position.set(L.wellX + bx, bunY, L.wellZ + bz);
    animGroup.add(bao);
  }
  for (const [si, sx, sz] of [[1, -0.046, 0.036], [2, 0.0, 0.046], [3, 0.046, 0.034]]) {
    const sm = makeMesh(`cart_siu_mai_${si}`, siuMaiGeo, matSiuMai);
    sm.position.set(L.wellX + sx, L.deckY + 0.028, L.wellZ + sz);
    const roe = makeMesh(`cart_siu_mai_roe_${si}`, roeGeo, matRoe);
    roe.position.set(L.wellX + sx, L.deckY + 0.064, L.wellZ + sz);
    animGroup.add(sm, roe);
  }
  baoGeo.dispose(); siuMaiGeo.dispose(); roeGeo.dispose();

  // --- 5. Hinged Warming Hood (lid_pivot at upper-rear rim of steam well) ---
  const lidHingeY = L.deckY + 0.036;
  const lidHingeZ = L.wellZ - L.wellD * 0.5 + 0.010;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, lidHingeY, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const hoodRimGeo = makeRecessedPanel(L.wellW + 0.012, 0.032, L.wellD + 0.012, 0.022, 0.024, 0.006, { upAxis: '-y' });
  const hoodRim = markNamedPart(makeMesh('cart_hood_brass_rim', hoodRimGeo, matBrass));
  hoodRim.position.set(0, 0.016, L.wellD * 0.5);
  const hoodGlassGeo = makeRoundedBox(L.wellW - 0.024, L.lidDomeH, L.wellD - 0.024, 0.038, 2, 2.2, 0.84);
  const hoodGlass = markNamedPart(makeMesh('cart_hood_glass_dome', hoodGlassGeo, matGlass, false));
  hoodGlass.position.set(0, L.lidDomeH * 0.5 + 0.014, L.wellD * 0.5);
  const hoodHandleGeo = makeTaperedTube([
    [-0.065, L.lidDomeH * 0.42, L.wellD - 0.012],
    [-0.065, L.lidDomeH * 0.42, L.wellD + 0.040],
    [0.065, L.lidDomeH * 0.42, L.wellD + 0.040],
    [0.065, L.lidDomeH * 0.42, L.wellD - 0.012]
  ], 0.0085, 12, 8);
  const hoodHandle = makeMesh('cart_hood_handle', hoodHandleGeo, matBrass);
  lidOffset.add(hoodRim, hoodGlass, hoodHandle);
  hoodRimGeo.dispose(); hoodGlassGeo.dispose(); hoodHandleGeo.dispose();

  // --- 6. Stacked Bamboo Steamer Tower (structure knob: steamerTiers) ---
  const stackX = L.cartW * 0.22;
  const stackZ = -0.04;
  const tierGeo = makeLatheProfile([
    [0, 0], [L.rSteamer, 0], [L.rSteamer * 1.02, L.tierH], [0, L.tierH]
  ], 18);
  const tierBandGeo = new THREE.TorusGeometry(L.rSteamer * 1.015, 0.0075, 6, 18);

  for (let t = 0; t < L.steamerTiers; t++) {
    const ty = L.deckY + t * (L.tierH - 0.004);
    const tierMesh = markNamedPart(makeMesh(`cart_steamer_tier_${t + 1}`, tierGeo, matBamboo));
    tierMesh.position.set(stackX + (rand() - 0.5) * 0.004, ty, stackZ + (rand() - 0.5) * 0.004);
    const bandMesh = makeMesh(`cart_steamer_band_${t + 1}`, tierBandGeo, matRattan);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(tierMesh.position.x, ty + L.tierH * 0.84, tierMesh.position.z);
    animGroup.add(tierMesh, bandMesh);
  }
  tierGeo.dispose(); tierBandGeo.dispose();

  const stackTopY = L.deckY + L.steamerTiers * (L.tierH - 0.004);
  const steamerLidGeo = makeLatheProfile([
    [0, 0], [L.rSteamer * 1.04, 0], [L.rSteamer * 1.04, 0.022],
    [L.rSteamer * 0.74, 0.052], [0, 0.062]
  ], 18);
  const steamerLid = markNamedPart(makeMesh('cart_steamer_top_lid', steamerLidGeo, matBamboo));
  steamerLid.position.set(stackX, stackTopY, stackZ);
  const lidHandleGeo = makeTaperedTube([
    [stackX - 0.042, stackTopY + 0.048, stackZ],
    [stackX, stackTopY + 0.088, stackZ],
    [stackX + 0.042, stackTopY + 0.048, stackZ]
  ], 0.008, 10, 6);
  const steamerLidHandle = makeMesh('cart_steamer_lid_handle', lidHandleGeo, matRattan);
  animGroup.add(steamerLid, steamerLidHandle);
  steamerLidGeo.dispose(); lidHandleGeo.dispose();

  // Front-right soy sauce bottle & chili oil jar
  const soyGeo = makeLatheProfile([
    [0, 0], [0.028, 0], [0.030, 0.052], [0.014, 0.088], [0.016, 0.106], [0, 0.108]
  ], 12);
  const soyBottle = makeMesh('cart_soy_bottle', soyGeo, matTrim);
  soyBottle.position.set(L.cartW * 0.36, L.deckY, L.cartD * 0.28);
  const chiliGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.028, 0.046], [0.022, 0.054], [0, 0.056]
  ], 12);
  const chiliJar = makeMesh('cart_chili_jar', chiliGeo, matRoe);
  chiliJar.position.set(L.cartW * 0.25, L.deckY, L.cartD * 0.30);
  animGroup.add(soyBottle, chiliJar);
  soyGeo.dispose(); chiliGeo.dispose();

  // --- 7. Stylized Rising Steam Puffs (allowFloat VFX accents) ---
  const puffGeo = makeSmoothBlob(0.044, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: 23 });
  const steamCoords = [
    [L.wellX - 0.03, L.deckY + 0.17 + openAmount * 0.08, L.wellZ + 0.02, 0.85],
    [L.wellX + 0.04, L.deckY + 0.26 + openAmount * 0.10, L.wellZ - 0.02, 1.05],
    [stackX + 0.02, stackTopY + 0.12, stackZ + 0.01, 0.82],
    [stackX - 0.03, stackTopY + 0.21, stackZ - 0.02, 0.96]
  ];
  for (let i = 0; i < steamCoords.length; i++) {
    const [px, py, pz, ps] = steamCoords[i];
    const puff = makeMesh(`cart_steam_puff_${i + 1}`, puffGeo, matSteam, false);
    puff.position.set(px, py, pz);
    puff.scale.setScalar(ps);
    puff.userData.allowFloat = true;
    animGroup.add(puff);
  }
  puffGeo.dispose();

  // --- 8. Optional Tea-House Brass Lantern Post (rear-right corner, clear of lid sweep) ---
  if (L.hasLanternPost) {
    const lx = L.cartW * 0.5 - 0.055;
    const lz = -L.cartD * 0.5 + 0.055;
    const postTopY = L.deckY + 0.54;
    makeStrutBetween('cart_lantern_pole', [lx, L.deckY - 0.015, lz], [lx, postTopY, lz], 0.013, matBrass, { parent: animGroup, embed: 0.015 });
    const hookArmGeo = makeTaperedTube([
      [lx, postTopY - 0.01, lz],
      [lx - 0.06, postTopY + 0.045, lz + 0.04],
      [lx - 0.13, postTopY + 0.02, lz + 0.08]
    ], 0.009, 10, 6);
    animGroup.add(makeMesh('cart_lantern_arm', hookArmGeo, matBrass));
    hookArmGeo.dispose();

    const lanX = lx - 0.13;
    const lanZ = lz + 0.08;
    const lanY = postTopY - 0.095;
    const lanternGeo = makeLatheProfile([
      [0, 0], [0.036, 0.008], [0.066, 0.052], [0.068, 0.092], [0.038, 0.132], [0, 0.140]
    ], 12);
    const lanternBody = markNamedPart(makeMesh('cart_teahouse_lantern', lanternGeo, matGlow, false));
    lanternBody.position.set(lanX, lanY, lanZ);
    const capGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.034, 0.016], [0, 0.020]], 10);
    const capTop = makeMesh('cart_lantern_cap_top', capGeo, matBrass);
    capTop.position.set(lanX, lanY + 0.134, lanZ);
    const capBot = makeMesh('cart_lantern_cap_bot', capGeo, matBrass);
    capBot.rotation.x = Math.PI;
    capBot.position.set(lanX, lanY + 0.006, lanZ);
    animGroup.add(lanternBody, capTop, capBot);
    lanternGeo.dispose(); capGeo.dispose();
  }

  // --- 9. Standard Sockets & Analytical Collider ---
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.014, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.010, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.wellX, L.deckY + 0.16, L.wellZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dim_sum_cart_body',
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