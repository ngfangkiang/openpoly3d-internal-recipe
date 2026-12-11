// Asset: steaming_dim_sum_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Steaming Yum Cha dim sum pushcart with stacked bamboo steamers, sculpted dumplings, hinged warming hood, sliding utensil drawer, and teahouse lantern.
// Rig: hinge_mechanism (lid_pivot + drawer_utensil_pivot) | Align: bottom-only | 4-View Studio Polish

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
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['dim_sum', 'cart', 'food_cart', 'teahouse', 'bamboo_steamer', 'retail', 'restaurant', 'vinyl_chibi'],
  region: ['east_asia', 'southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop staging area beside the steamer well for teapots, saucers, or dim sum plates',
    interior_socket: 'Inside sliding front utensil drawer for chopsticks, stamp cards, or small props',
    top_stack: 'Top crown of the warming hood for small menu cards or tabletop condiments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_red',
      options: ['imperial_red', 'jade_teahouse', 'stainless_modern']
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.90,
      max: 1.30,
      step: 0.05
    },
    steamerTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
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
      label: 'Imperial Yum Cha Cart',
      values: { colorway: 'imperial_red', cartWidth: 1.08, steamerTiers: 2, hasLanternPost: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Cart',
      values: { colorway: 'stainless_modern', cartWidth: 0.90, steamerTiers: 1, hasLanternPost: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Banquet Dim Sum Cart',
      values: { colorway: 'imperial_red', cartWidth: 1.30, steamerTiers: 3, hasLanternPost: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Jade Cart',
      values: { colorway: 'jade_teahouse', cartWidth: 1.15, steamerTiers: 3, hasLanternPost: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Counter Jade Cart',
      values: { colorway: 'jade_teahouse', cartWidth: 1.20, steamerTiers: 2, hasLanternPost: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_steamer_basket_stack',
    'teahouse_porcelain_tea_set',
    'red_silk_restaurant_lantern',
    'wooden_dim_sum_dining_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_red', 'jade_teahouse', 'stainless_modern'], 'imperial_red');
  const cartWidth = clamp(options.cartWidth, 0.90, 1.30, 1.08);
  const steamerTiers = clampInt(options.steamerTiers, 1, 3, 2);
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, cartWidth, steamerTiers, hasLanternPost, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_red: {
      lacquer: '#B83232', wood: '#6E4226', bamboo: '#D8B37A', steel: '#C2CCD6',
      brass: '#D4A24C', rubber: '#2C3038', ceramic: '#F5EFE4', lantern: '#E54232', glow: '#FF9E2C'
    },
    jade_teahouse: {
      lacquer: '#2E6F5E', wood: '#5E3B22', bamboo: '#DFBE86', steel: '#BCC8D0',
      brass: '#D9AE54', rubber: '#2A2E34', ceramic: '#F7F2E8', lantern: '#D9483B', glow: '#FFB347'
    },
    stainless_modern: {
      lacquer: '#46505E', wood: '#8C6239', bamboo: '#D5AE72', steel: '#CFD8E2',
      brass: '#C69C4E', rubber: '#262A30', ceramic: '#FFFFFF', lantern: '#E85D3F', glow: '#FFAA33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_red;

  const rWheel = 0.064 * S;
  const casterH = 0.145 * S;
  const lowerDeckH = 0.040 * S;
  const lowerShelfTopY = casterH + lowerDeckH;
  const bodyW = cartWidth * S;
  const bodyD = 0.62 * S;
  const counterY = 0.82 * S;
  const topThick = 0.046 * S;
  const apronH = 0.24 * S;
  const apronBotY = counterY - topThick - apronH;
  const apronCenterY = apronBotY + apronH * 0.5;
  const wellW = bodyW * 0.58;
  const wellD = bodyD * 0.72;
  const wellH = 0.056 * S;
  const wellX = -bodyW * 0.11;
  const rBasket = Math.min(wellW * 0.215, wellD * 0.34);
  const basketH = 0.072 * S;
  const stackTopH = steamerTiers * basketH + 0.048 * S;
  const hoodH = stackTopH + 0.036 * S;
  const drawerW = bodyW * 0.38;
  const drawerH = 0.12 * S;
  const drawerD = 0.42 * S;
  const drawerStroke = 0.24 * S;
  const drawerX = -bodyW * 0.22;
  const stagingX = wellX + wellW * 0.5 + (bodyW * 0.5 - (wellX + wellW * 0.5)) * 0.5;
  const postInsetX = bodyW * 0.5 - 0.048 * S;
  const postInsetZ = bodyD * 0.5 - 0.048 * S;
  const lanternPostX = bodyW * 0.5 - 0.045 * S;
  const lanternPostZ = -bodyD * 0.5 + 0.045 * S;
  const lanternPoleH = 0.88 * S;

  const L = strictLayout({
    S, rWheel, casterH, lowerDeckH, lowerShelfTopY, bodyW, bodyD, counterY, topThick,
    apronH, apronBotY, apronCenterY, wellW, wellD, wellH, wellX, rBasket, basketH,
    stackTopH, hoodH, drawerW, drawerH, drawerD, drawerStroke, drawerX, stagingX,
    postInsetX, postInsetZ, lanternPostX, lanternPostZ, lanternPoleH,
    steamerTiers, hasLanternPost
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matLacquer = makeMat('mat_cart_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.40, metalness: 0.05, clearcoat: 0.35, clearcoatRoughness: 0.28
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matBamboo = makeMat('mat_steamer_bamboo', 'secondary_trim', {
    color: pal.bamboo, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBambooBand = makeMat('mat_steamer_band', 'wood_natural', {
    color: '#A87C44', roughness: 0.72, metalness: 0.02, microKind: 'woven_basket'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_wheel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCeramic = makeMat('mat_ceramic_white', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.04
  });
  const matSoyBottle = makeMat('mat_soy_bottle', 'glass_clear', {
    color: '#4A2512', roughness: 0.14, metalness: 0.06
  });
  const matDumpling = makeMat('mat_dimsum_dough', 'organic_skin', {
    color: '#F7E7C8', roughness: 0.44, metalness: 0.02
  });
  const matSiuMai = makeMat('mat_siumai_wrap', 'organic_skin', {
    color: '#EBB03A', roughness: 0.48, metalness: 0.02
  });
  const matRoe = makeMat('mat_siumai_roe', 'cloth_accent', {
    color: '#E8532A', roughness: 0.34, metalness: 0.02
  });
  const matGlass = makeMat('mat_hood_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matSteam = makeMat('mat_steam_puff', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.86, metalness: 0.0,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLantern = makeMat('mat_lantern_glow', 'emissive_core', {
    color: pal.lantern, roughness: 0.38, metalness: 0.02, microKind: 'cloth_fold',
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45
  });
  const matWarmerLed = makeMat('mat_warmer_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.18, metalness: 0.05,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.15,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.35
  });

  const matMenuDecal = makeCanvasDecal('mat_dimsum_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#7A1C1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F6D98B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FCE6A6';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DIM SUM', w * 0.5, h * 0.40, w - 80);
    ctx2d.fillStyle = '#E5B952';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('FRESH STEAMED · YUM CHA', w * 0.5, h * 0.72, w - 90);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_red;
    if (matByName.mat_cart_lacquer) matByName.mat_cart_lacquer.color.set(p.lacquer);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_steamer_bamboo) matByName.mat_steamer_bamboo.color.set(p.bamboo);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_ceramic_white) matByName.mat_ceramic_white.color.set(p.ceramic);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(p.lantern);
      setDayEmissive(matByName.mat_lantern_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, p.glow, 1.45);
    }
    if (matByName.mat_warmer_glow) {
      matByName.mat_warmer_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_warmer_glow, p.glow, 0.15);
      setNightEmissive(matByName.mat_warmer_glow, p.glow, 1.35);
    }
  });

  // --- Primary Chassis: Lower Deck, Corner Posts, Upper Apron & Brushed Steel Countertop ---
  const lowerDeck = markNamedPart(makeMesh('cart_lower_deck', makeRoundedBox(L.bodyW - 0.02 * S, L.lowerDeckH, L.bodyD - 0.02 * S, 0.014 * S, 2, smooth), matWood));
  lowerDeck.position.set(0, L.casterH + L.lowerDeckH * 0.5, 0);
  animGroup.add(lowerDeck);

  const counterTop = markNamedPart(makeMesh('cart_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, L.topThick, L.bodyD + 0.028 * S, 0.016 * S, 2, smooth)), matSteel));
  counterTop.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(counterTop);

  const apronCore = markNamedPart(makeMesh('cart_upper_apron', makeRoundedBox(L.bodyW - 0.036 * S, L.apronH, L.bodyD - 0.036 * S, 0.012 * S, 2, smooth), matLacquer));
  apronCore.position.set(0, L.apronCenterY, 0);
  animGroup.add(apronCore);

  // Rear service louvered panel (-Z) for rich Back 3/4 view
  const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', makeRecessedPanel(L.bodyW * 0.78, L.apronH * 0.72, 0.026 * S, 0.022 * S, 0.012 * S, 0.005 * S), matLacquer));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.apronCenterY, -(L.bodyD - 0.036 * S) * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  for (const [li, lyOff] of [[1, 0.032], [2, 0.0], [3, -0.032]]) {
    const louver = makeMesh(`cart_rear_louver_${li}`, makeRoundedBox(L.bodyW * 0.56, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5), matBrass);
    louver.position.set(0, L.apronCenterY + lyOff * S, -(L.bodyD - 0.036 * S) * 0.5 - 0.012 * S);
    animGroup.add(louver);
  }

  // Front framed menu plaque (+Z right side, strictly proud of apron via mountOnBounds)
  const plaqueW = L.bodyW * 0.36;
  const plaqueH = L.apronH * 0.68;
  const plaqueFrame = markNamedPart(makeMesh('cart_menu_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.5)), matBrass));
  mountOnBounds(plaqueFrame, apronCore, '+z', 0.002 * S, [L.bodyW * 0.21, 0, 0], animGroup);
  mountSurfaceDecal('cart_menu_decal', plaqueFrame, matMenuDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Corner brass posts + lower shelf guard rails + bumper feet
  const postH = L.counterY - L.topThick - L.casterH + 0.012 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, postH, 0.044 * S, 0.010 * S, 2, 2.5));
  const bumperGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.038 * S, 0.014 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]], 12);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.postInsetX;
      const pz = sz * L.postInsetZ;
      const post = markNamedPart(makeMesh(`cart_corner_post_${tag}`, postGeo, matBrass));
      post.position.set(px, L.casterH + postH * 0.5, pz);
      animGroup.add(post);

      const bumper = makeMesh(`cart_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(px, L.casterH + 0.006 * S, pz);
      animGroup.add(bumper);
    }
  }
  postGeo.dispose();
  bumperGeo.dispose();

  // Lower shelf brass guard rails (back + both sides, keeping front open for easy viewing/access)
  const railY = L.lowerShelfTopY + 0.068 * S;
  makeStrutBetween('cart_rail_back', [-L.postInsetX, railY, -L.postInsetZ], [L.postInsetX, railY, -L.postInsetZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('cart_rail_left', [L.postInsetX, railY, -L.postInsetZ], [L.postInsetX, railY, L.postInsetZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S });
  makeStrutBetween('cart_rail_right', [-L.postInsetX, railY, -L.postInsetZ], [-L.postInsetX, railY, L.postInsetZ], 0.010 * S, matBrass, { parent: animGroup, embed: 0.014 * S });

  // 4 Sculpted Caster Wheels cleanly touching y = 0
  const tireGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.88, -0.018 * S], [L.rWheel, -0.010 * S],
    [L.rWheel, 0.010 * S], [L.rWheel * 0.88, 0.018 * S], [0, 0.018 * S]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rWheel * 0.46, -0.022 * S], [L.rWheel * 0.46, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.casterH - L.rWheel + 0.018 * S, 0.044 * S, 0.008 * S, 1, 2.6));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const wx = sx * (L.bodyW * 0.5 - 0.105 * S);
      const wz = sz * (L.bodyD * 0.5 - 0.095 * S);

      const tire = markNamedPart(makeMesh(`cart_wheel_${tag}`, tireGeo, matRubber));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(wx, L.rWheel, wz);
      const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(wx, L.rWheel, wz);
      const fork = makeMesh(`cart_caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(wx, L.rWheel + (L.casterH - L.rWheel) * 0.5 + 0.004 * S, wz);
      animGroup.add(tire, hub, fork);
    }
  }
  tireGeo.dispose();
  hubGeo.dispose();
  forkGeo.dispose();

  // Sculpted Tubular Brass Push Handle on the -X end
  const handlePts = [
    [-L.bodyW * 0.5 + 0.01 * S, L.counterY - 0.025 * S, -L.bodyD * 0.34],
    [-L.bodyW * 0.5 - 0.115 * S, L.counterY + 0.055 * S, -L.bodyD * 0.34],
    [-L.bodyW * 0.5 - 0.125 * S, L.counterY + 0.075 * S, 0],
    [-L.bodyW * 0.5 - 0.115 * S, L.counterY + 0.055 * S, L.bodyD * 0.34],
    [-L.bodyW * 0.5 + 0.01 * S, L.counterY - 0.025 * S, L.bodyD * 0.34]
  ];
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', makeTaperedTube(handlePts, 0.016 * S, 18, 10), matBrass));
  animGroup.add(pushHandle);

  // --- Sliding Front Utensil Drawer (prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_utensil_pivot', animGroup, [L.drawerX, L.apronCenterY, (L.bodyD - 0.036 * S) * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('cart_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('cart_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.012 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matLacquer);
  drawerFace.position.set(0, 0, 0.009 * S);
  const drawerPull = makeMesh('cart_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matBrass);
  drawerPull.position.set(0, 0, 0.026 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  // Chopsticks & sauce dish inside drawer
  for (const [ci, cx] of [[1, -0.055], [2, -0.042], [3, -0.022], [4, -0.009]]) {
    const stick = makeMesh(`drawer_chopstick_${ci}`, makeRoundedBox(0.007 * S, 0.007 * S, 0.21 * S, 0.002 * S, 1, 2.2), matBamboo);
    stick.position.set(cx * S, -L.drawerH * 0.22, -L.drawerD * 0.42);
    stick.rotation.y = (rand() - 0.5) * 0.06;
    drawerOff.add(stick);
  }
  const dipDishGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.036 * S, 0.018 * S], [0.032 * S, 0.018 * S], [0.022 * S, 0.005 * S], [0, 0.005 * S]], 12);
  const dipDish = makeMesh('drawer_dipping_dish', dipDishGeo, matCeramic);
  dipDish.position.set(0.075 * S, -L.drawerH * 0.34, -L.drawerD * 0.36);
  drawerOff.add(dipDish);
  dipDishGeo.dispose();

  // --- Recessed Stainless Steamer Well & Warm Indicator Strip ---
  const steamWell = markNamedPart(makeMesh('cart_steamer_well', makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.028 * S, L.wellH * 0.72, 0.008 * S, { upAxis: '+y' }), matSteel));
  steamWell.position.set(L.wellX, L.counterY + L.wellH * 0.5 - 0.006 * S, 0);
  animGroup.add(steamWell);

  const warmerStrip = makeMesh('cart_warmer_indicator', makeRoundedBox(L.wellW * 0.36, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.2), matWarmerLed, false);
  warmerStrip.position.set(L.wellX, L.counterY + L.wellH * 0.5, L.wellD * 0.5 + 0.002 * S);
  animGroup.add(warmerStrip);

  // --- Stacked Woven Bamboo Steamer Baskets + Sculpted Dim Sum + Steam Plumes ---
  const wellFloorY = L.counterY + 0.008 * S;
  const basketWallGeo = makeLatheProfile([
    [0, 0], [L.rBasket * 0.96, 0], [L.rBasket, 0.008 * S], [L.rBasket, L.basketH - 0.006 * S],
    [L.rBasket * 0.96, L.basketH], [L.rBasket * 0.87, L.basketH], [L.rBasket * 0.87, 0.014 * S], [0, 0.014 * S]
  ], 20);
  const basketBandGeo = makeLatheProfile([
    [L.rBasket * 0.98, 0], [L.rBasket * 1.03, 0.004 * S], [L.rBasket * 1.03, 0.014 * S], [L.rBasket * 0.98, 0.018 * S], [L.rBasket * 0.98, 0]
  ], 20);
  const bambooLidGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rBasket * 0.92, 0.010 * S], [L.rBasket * 1.02, 0], [L.rBasket * 1.03, 0.016 * S],
    [L.rBasket * 0.96, 0.034 * S], [L.rBasket * 0.45, 0.044 * S], [0, 0.046 * S]
  ], 20);

  // Stack A (left): open top steamer showcasing sculpted Har Gow & Siu Mai
  const stackAX = L.wellX - L.rBasket * 1.12;
  const stackAZ = 0.01 * S;
  for (let t = 0; t < L.steamerTiers; t++) {
    const ty = wellFloorY + t * (L.basketH - 0.004 * S);
    const tier = markNamedPart(makeMesh(`steamer_stack_a_tier_${t + 1}`, basketWallGeo, matBamboo));
    tier.position.set(stackAX, ty, stackAZ);
    tier.rotation.y = (rand() - 0.5) * 0.08;
    const band = makeMesh(`steamer_stack_a_band_${t + 1}`, basketBandGeo, matBambooBand);
    band.position.set(stackAX, ty + L.basketH * 0.65, stackAZ);
    animGroup.add(tier, band);
  }

  const topBasketFloorY = wellFloorY + (L.steamerTiers - 1) * (L.basketH - 0.004 * S) + 0.016 * S;
  const harGowGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.92, seed: 11 });
  const siuMaiGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.014 * S], [0.021 * S, 0.032 * S], [0.016 * S, 0.036 * S], [0, 0.034 * S]
  ], 12);
  const roeGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  const dimSumSpots = [
    [-0.038, -0.032, 'hargow'], [0.036, -0.028, 'hargow'],
    [-0.034, 0.036, 'siumai'], [0.038, 0.034, 'siumai']
  ];
  for (let di = 0; di < dimSumSpots.length; di++) {
    const [dx, dz, kind] = dimSumSpots[di];
    if (kind === 'hargow') {
      const hg = makeMesh(`dimsum_hargow_${di + 1}`, harGowGeo, matDumpling);
      hg.position.set(stackAX + dx * S, topBasketFloorY + 0.016 * S, stackAZ + dz * S);
      hg.rotation.y = di * 1.1 + 0.4;
      animGroup.add(hg);
    } else {
      const sm = makeMesh(`dimsum_siumai_${di + 1}`, siuMaiGeo, matSiuMai);
      sm.position.set(stackAX + dx * S, topBasketFloorY, stackAZ + dz * S);
      const roe = makeMesh(`dimsum_roe_${di + 1}`, roeGeo, matRoe);
      roe.position.set(stackAX + dx * S, topBasketFloorY + 0.034 * S, stackAZ + dz * S);
      animGroup.add(sm, roe);
    }
  }
  harGowGeo.dispose();
  siuMaiGeo.dispose();
  roeGeo.dispose();

  // Stack B (right): lidded bamboo steamer stack
  const stackBX = L.wellX + L.rBasket * 1.12;
  const stackBZ = -0.01 * S;
  const tiersB = Math.max(1, L.steamerTiers - 1);
  for (let t = 0; t < tiersB; t++) {
    const ty = wellFloorY + t * (L.basketH - 0.004 * S);
    const tier = markNamedPart(makeMesh(`steamer_stack_b_tier_${t + 1}`, basketWallGeo, matBamboo));
    tier.position.set(stackBX, ty, stackBZ);
    const band = makeMesh(`steamer_stack_b_band_${t + 1}`, basketBandGeo, matBambooBand);
    band.position.set(stackBX, ty + L.basketH * 0.65, stackBZ);
    animGroup.add(tier, band);
  }
  const lidBY = wellFloorY + tiersB * (L.basketH - 0.004 * S) - 0.004 * S;
  const bambooLid = markNamedPart(makeMesh('steamer_bamboo_lid', bambooLidGeo, matBamboo));
  bambooLid.position.set(stackBX, lidBY, stackBZ);
  animGroup.add(bambooLid);

  const lidHandlePts = [
    [stackBX - 0.032 * S, lidBY + 0.038 * S, stackBZ],
    [stackBX, lidBY + 0.062 * S, stackBZ],
    [stackBX + 0.032 * S, lidBY + 0.038 * S, stackBZ]
  ];
  const lidHandle = makeMesh('steamer_lid_handle', makeTaperedTube(lidHandlePts, 0.006 * S, 10, 8), matBambooBand);
  animGroup.add(lidHandle);

  basketWallGeo.dispose();
  basketBandGeo.dispose();
  bambooLidGeo.dispose();

  // Stylized Rising Steam Plumes (marked allowFloat = true as airborne VFX wisps)
  const steamBaseY = wellFloorY + L.steamerTiers * L.basketH + 0.028 * S;
  const steamConfigs = [
    { x: stackAX - 0.02 * S, y: steamBaseY + 0.03 * S, z: stackAZ, r: 0.036 * S, seed: 3 },
    { x: stackAX + 0.028 * S, y: steamBaseY + 0.095 * S, z: stackAZ - 0.015 * S, r: 0.046 * S, seed: 5 },
    { x: stackAX - 0.008 * S, y: steamBaseY + 0.165 * S, z: stackAZ + 0.01 * S, r: 0.032 * S, seed: 9 },
    { x: stackBX + 0.015 * S, y: lidBY + 0.085 * S, z: stackBZ + 0.02 * S, r: 0.030 * S, seed: 13 }
  ];
  for (let si = 0; si < steamConfigs.length; si++) {
    const sc = steamConfigs[si];
    const puffGeo = makeSmoothBlob(sc.r, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.4, scaleX: 1.15, scaleY: 1.25, scaleZ: 1.0, seed: sc.seed });
    const puff = makeMesh(`steam_plume_${si + 1}`, puffGeo, matSteam, false);
    puff.position.set(sc.x, sc.y, sc.z);
    puff.userData.allowFloat = true;
    animGroup.add(puff);
    puffGeo.dispose();
  }

  // --- Hinged Brass & Clear-Glass Steamer Warming Hood (lid_pivot at rear rim of well) ---
  const hoodHingeY = L.counterY + L.wellH - 0.010 * S;
  const hoodHingeZ = -L.wellD * 0.5 + 0.008 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, hoodHingeY, hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const hoodInnerW = L.wellW - 0.024 * S;
  const hoodInnerD = L.wellD - 0.020 * S;
  const hoodFrontZ = hoodInnerD;
  const hoodFrameThick = 0.016 * S;

  // Brass perimeter base & top arch rails for the warming hood
  const hoodRailFront = makeMesh('hood_rail_front', makeRoundedBox(hoodInnerW, hoodFrameThick, hoodFrameThick, 0.004 * S, 1, 2.4), matBrass);
  hoodRailFront.position.set(0, hoodFrameThick * 0.5, hoodFrontZ - hoodFrameThick * 0.5);
  const hoodRailRear = makeMesh('hood_rail_rear', makeRoundedBox(hoodInnerW, hoodFrameThick, hoodFrameThick, 0.004 * S, 1, 2.4), matBrass);
  hoodRailRear.position.set(0, hoodFrameThick * 0.5, hoodFrameThick * 0.5);
  const hoodRailTop = makeMesh('hood_rail_top', makeRoundedBox(hoodInnerW, hoodFrameThick, hoodFrameThick, 0.004 * S, 1, 2.4), matBrass);
  hoodRailTop.position.set(0, L.hoodH, hoodFrontZ * 0.5);
  const hoodHandle = makeMesh('hood_lift_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matBrass);
  hoodHandle.position.set(0, 0.042 * S, hoodFrontZ + 0.012 * S);
  lidOff.add(hoodRailFront, hoodRailRear, hoodRailTop, hoodHandle);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (hoodInnerW * 0.5 - hoodFrameThick * 0.5);
    const archPts = [
      [hx, 0.008 * S, 0.010 * S],
      [hx, L.hoodH * 0.88, hoodFrontZ * 0.16],
      [hx, L.hoodH, hoodFrontZ * 0.5],
      [hx, L.hoodH * 0.88, hoodFrontZ * 0.84],
      [hx, 0.008 * S, hoodFrontZ - 0.010 * S]
    ];
    const archRail = makeMesh(`hood_arch_${tag}`, makeTaperedTube(archPts, 0.0085 * S, 14, 8), matBrass);
    lidOff.add(archRail);
  }

  // Clear glass front/top sneeze-guard panels (FrontSide, depthWrite: false)
  const glassTop = markNamedPart(makeMesh('hood_glass_top', makeRoundedBox(hoodInnerW - 0.022 * S, 0.010 * S, hoodInnerD * 0.68, 0.003 * S, 1, 2.2), matGlass, false));
  glassTop.position.set(0, L.hoodH - 0.008 * S, hoodFrontZ * 0.5);
  const glassFront = makeMesh('hood_glass_front', makeRoundedBox(hoodInnerW - 0.022 * S, L.hoodH * 0.88, 0.010 * S, 0.003 * S, 1, 2.2), matGlass, false);
  glassFront.position.set(0, L.hoodH * 0.45, hoodFrontZ - 0.014 * S);
  glassFront.rotation.x = -0.14;
  lidOff.add(glassTop, glassFront);

  // --- Countertop Teapot & Condiments on the +X Staging Area ---
  const rTeapot = 0.062 * S;
  const teapotGeo = makeLatheProfile([
    [0, 0], [rTeapot * 0.65, 0], [rTeapot, 0.036 * S], [rTeapot * 0.94, 0.082 * S],
    [rTeapot * 0.58, 0.108 * S], [rTeapot * 0.62, 0.118 * S], [rTeapot * 0.22, 0.132 * S], [0, 0.134 * S]
  ], 16);
  const teapot = markNamedPart(makeMesh('cart_porcelain_teapot', teapotGeo, matCeramic));
  teapot.position.set(L.stagingX, L.counterY - 0.002 * S, -0.06 * S);
  animGroup.add(teapot);
  teapotGeo.dispose();

  const spoutPts = [
    [L.stagingX - rTeapot * 0.72, L.counterY + 0.045 * S, -0.06 * S],
    [L.stagingX - rTeapot * 1.25, L.counterY + 0.075 * S, -0.06 * S],
    [L.stagingX - rTeapot * 1.48, L.counterY + 0.112 * S, -0.06 * S]
  ];
  const teapotSpout = makeMesh('cart_teapot_spout', makeTaperedTube(spoutPts, [0.016 * S, 0.011 * S, 0.008 * S], 10, 8), matCeramic);
  const teapotHandlePts = [
    [L.stagingX + rTeapot * 0.68, L.counterY + 0.095 * S, -0.06 * S],
    [L.stagingX + rTeapot * 1.42, L.counterY + 0.072 * S, -0.06 * S],
    [L.stagingX + rTeapot * 0.72, L.counterY + 0.032 * S, -0.06 * S]
  ];
  const teapotHandle = makeMesh('cart_teapot_handle', makeTaperedTube(teapotHandlePts, 0.009 * S, 10, 8), matCeramic);
  animGroup.add(teapotSpout, teapotHandle);

  // Soy sauce cruet bottle on counter
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.024 * S], [0.026 * S, 0.072 * S],
    [0.013 * S, 0.098 * S], [0.016 * S, 0.112 * S], [0, 0.114 * S]
  ], 12);
  const soyBottle = makeMesh('cart_soy_sauce_bottle', bottleGeo, matSoyBottle);
  soyBottle.position.set(L.stagingX + 0.03 * S, L.counterY - 0.002 * S, 0.12 * S);
  animGroup.add(soyBottle);
  bottleGeo.dispose();

  // Lower shelf stacked porcelain bowls for visual storytelling
  const bowlGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.062 * S, 0.048 * S], [0.056 * S, 0.048 * S], [0.032 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  for (let bi = 0; bi < 3; bi++) {
    const bowl = makeMesh(`lower_shelf_bowl_${bi + 1}`, bowlGeo, matCeramic);
    bowl.position.set(-L.bodyW * 0.24, L.lowerShelfTopY - 0.002 * S + bi * 0.026 * S, 0.04 * S);
    animGroup.add(bowl);
  }
  const spareBasket = makeMesh('lower_shelf_spare_steamer', makeLatheProfile([
    [0, 0], [L.rBasket * 0.94, 0], [L.rBasket * 0.98, L.basketH], [L.rBasket * 0.86, L.basketH], [L.rBasket * 0.86, 0.012 * S], [0, 0.012 * S]
  ], 16), matBamboo);
  spareBasket.position.set(L.bodyW * 0.18, L.lowerShelfTopY - 0.002 * S, -0.02 * S);
  animGroup.add(spareBasket);
  bowlGeo.dispose();

  // --- Optional Iconic Teahouse Brass Lantern Pole & Glowing Pleated Lantern (+X rear corner) ---
  if (L.hasLanternPost) {
    const polePts = [
      [L.lanternPostX, L.counterY - 0.02 * S, L.lanternPostZ],
      [L.lanternPostX, L.counterY + L.lanternPoleH * 0.72, L.lanternPostZ],
      [L.lanternPostX + 0.04 * S, L.counterY + L.lanternPoleH, L.lanternPostZ + 0.04 * S],
      [L.lanternPostX + 0.15 * S, L.counterY + L.lanternPoleH - 0.015 * S, L.lanternPostZ + 0.12 * S],
      [L.lanternPostX + 0.18 * S, L.counterY + L.lanternPoleH - 0.08 * S, L.lanternPostZ + 0.14 * S]
    ];
    const lanternPole = markNamedPart(makeMesh('cart_lantern_pole', makeTaperedTube(polePts, [0.015 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.008 * S], 20, 10), matBrass));
    animGroup.add(lanternPole);

    const lx = L.lanternPostX + 0.18 * S;
    const ly = L.counterY + L.lanternPoleH - 0.21 * S;
    const lz = L.lanternPostZ + 0.14 * S;
    const rLantern = 0.095 * S;

    const lanternGeo = makeLatheProfile([
      [0, -0.105 * S], [rLantern * 0.44, -0.105 * S], [rLantern * 0.88, -0.068 * S],
      [rLantern, 0], [rLantern * 0.88, 0.068 * S], [rLantern * 0.44, 0.105 * S], [0, 0.105 * S]
    ], 16);
    const lanternBody = markNamedPart(makeMesh('cart_teahouse_lantern', lanternGeo, matLantern, false));
    lanternBody.position.set(lx, ly, lz);
    animGroup.add(lanternBody);
    lanternGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [rLantern * 0.50, 0], [rLantern * 0.50, 0.020 * S], [0, 0.020 * S]], 12);
    const capTop = makeMesh('lantern_cap_top', capGeo, matBrass);
    capTop.position.set(lx, ly + 0.098 * S, lz);
    const capBot = makeMesh('lantern_cap_bot', capGeo, matBrass);
    capBot.position.set(lx, ly - 0.118 * S, lz);
    const tassel = makeMesh('lantern_tassel', makeLatheProfile([[0, -0.075 * S], [0.016 * S, -0.075 * S], [0.009 * S, 0], [0, 0]], 10), matLacquer);
    tassel.position.set(lx, ly - 0.115 * S, lz);
    animGroup.add(capTop, capBot, tassel);
    capGeo.dispose();

    makeStrutBetween('lantern_hang_cord', [lx, ly + 0.115 * S, lz], [lx, L.counterY + L.lanternPoleH - 0.075 * S, lz], 0.005 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('tabletop_center', animGroup, [L.stagingX, L.counterY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOff, [0, L.hoodH + 0.008 * S, hoodFrontZ * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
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