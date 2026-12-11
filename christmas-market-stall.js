// Asset: christmas_market_stall | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'christmas_market_stall',
  name: 'Christmas Market Stall',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lights', 'counter_display', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'market', 'stall', 'winter', 'festive', 'cozy', 'booth', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left counter display slot for cocoa mugs, holiday treats, or small pickups',
    slot_2: 'Center counter display slot for festive trays, gifts, or register props',
    slot_3: 'Right counter display slot for ornaments, wrapped boxes, or lanterns',
    top_stack: 'Roof ridge mount for star toppers, signage, or snow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_crimson',
      options: ['alpine_crimson', 'nordic_pine', 'gingerbread_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    hasFestiveGoods: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSnowAndGarland: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Crimson Stall',
      values: { colorway: 'alpine_crimson', accentColor: '', stallWidth: 2.8, hasFestiveGoods: true, hasSnowAndGarland: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Booth',
      values: { colorway: 'nordic_pine', accentColor: '', stallWidth: 2.2, hasFestiveGoods: false, hasSnowAndGarland: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Festive Pavilion',
      values: { colorway: 'gingerbread_gold', accentColor: '', stallWidth: 3.4, hasFestiveGoods: true, hasSnowAndGarland: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern Lit Market',
      values: { colorway: 'alpine_crimson', accentColor: '#FF9E2C', stallWidth: 3.0, hasFestiveGoods: true, hasSnowAndGarland: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Snowy Garland Kiosk',
      values: { colorway: 'nordic_pine', accentColor: '#FFD166', stallWidth: 3.2, hasFestiveGoods: false, hasSnowAndGarland: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_street_lantern',
    'hot_cocoa_cart',
    'decorated_pine_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_crimson', 'nordic_pine', 'gingerbread_gold'], 'alpine_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 2.2, 3.4, 2.8);
  const hasFestiveGoods = options.hasFestiveGoods !== undefined ? Boolean(options.hasFestiveGoods) : true;
  const hasSnowAndGarland = options.hasSnowAndGarland !== undefined ? Boolean(options.hasSnowAndGarland) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, stallWidth, hasFestiveGoods, hasSnowAndGarland, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_crimson: {
      wood: '#945D35', darkWood: '#5E391F', awningA: '#C93B4B', awningB: '#FFF5E4',
      plinth: '#76808C', pine: '#2E6F40', brass: '#D4A24C', snow: '#EEF5FB',
      giftA: '#C93B4B', giftB: '#2F6FD6', glow: '#FF9E2C'
    },
    nordic_pine: {
      wood: '#A67A4E', darkWood: '#634326', awningA: '#2D6E45', awningB: '#F6EFE2',
      plinth: '#6E7A86', pine: '#235A34', brass: '#CFA650', snow: '#EEF5FB',
      giftA: '#2F6FD6', giftB: '#D4A24C', glow: '#FFBE42'
    },
    gingerbread_gold: {
      wood: '#7E4926', darkWood: '#4E2C16', awningA: '#B5383E', awningB: '#E9C882',
      plinth: '#7C746B', pine: '#357848', brass: '#E6B84C', snow: '#FFF7EC',
      giftA: '#3B8C5A', giftB: '#C93B4B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const deckH = 0.06 * S;
  const deckTopY = plinthH + deckH - 0.015 * S;
  const wallW = stallWidth * S;
  const wallD = 1.66 * S;
  const counterH = 0.94 * S;
  const postH = 2.34 * S;
  const roofW = wallW + 0.64 * S;
  const roofD = wallD + 0.78 * S;
  const pitchH = 0.86 * S;
  const roofThick = 0.12 * S;
  const roofSag = 0.065 * S;
  const roofBaseY = deckTopY + postH - 0.06 * S;
  const counterTopY = deckTopY + counterH + 0.055 * S;

  const L = strictLayout({
    S,
    plinthW: wallW + 0.72 * S,
    plinthH,
    plinthD: wallD + 0.86 * S,
    deckH,
    deckTopY,
    wallW,
    wallD,
    counterH,
    counterTopY,
    postH,
    roofW,
    roofD,
    pitchH,
    roofThick,
    roofSag,
    roofBaseY,
    hasFestiveGoods,
    hasSnowAndGarland
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_stall_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matPlinth = makeMat('mat_stall_plinth', 'stone_mineral', { color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matAwningA = makeMat('mat_stall_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matAwningB = makeMat('mat_stall_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
  const matPine = makeMat('mat_stall_pine', 'primary_surface', { color: pal.pine, roughness: 0.82, metalness: 0.02 });
  const matSnow = makeMat('mat_stall_snow', 'secondary_trim', { color: pal.snow, roughness: 0.84, metalness: 0.01 });
  const matBrass = makeMat('mat_stall_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: '#383E48', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matRedGloss = makeMat('mat_stall_berry_red', 'primary_surface', { color: '#D63344', roughness: 0.18, metalness: 0.08 });
  const matGiftA = makeMat('mat_stall_gift_a', 'cloth_accent', { color: pal.giftA, roughness: 0.48, metalness: 0.04 });
  const matGiftB = makeMat('mat_stall_gift_b', 'cloth_accent', { color: pal.giftB, roughness: 0.48, metalness: 0.04 });
  const matGinger = makeMat('mat_stall_gingerbread', 'primary_surface', { color: '#B56B35', roughness: 0.80, metalness: 0.02 });
  const matGlass = makeMat('mat_stall_lantern_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_stall_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
    if (matByName.mat_stall_dark_wood) matByName.mat_stall_dark_wood.color.set(p.darkWood);
    if (matByName.mat_stall_plinth) matByName.mat_stall_plinth.color.set(p.plinth);
    if (matByName.mat_stall_awning_a) matByName.mat_stall_awning_a.color.set(p.awningA);
    if (matByName.mat_stall_awning_b) matByName.mat_stall_awning_b.color.set(p.awningB);
    if (matByName.mat_stall_pine) matByName.mat_stall_pine.color.set(p.pine);
    if (matByName.mat_stall_snow) matByName.mat_stall_snow.color.set(p.snow);
    if (matByName.mat_stall_brass) matByName.mat_stall_brass.color.set(p.brass);
    if (matByName.mat_stall_gift_a) matByName.mat_stall_gift_a.color.set(p.giftA);
    if (matByName.mat_stall_gift_b) matByName.mat_stall_gift_b.color.set(p.giftB);
    if (matByName.mat_stall_glow) {
      matByName.mat_stall_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stall_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_stall_glow, gHex, 1.45);
    }
  });

  // --- 1. Grounded Plinth & Timber Floor Deck ---
  const plinth = markNamedPart(makeMesh('stall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, smooth), matPlinth));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const deck = markNamedPart(makeMesh('stall_deck', makeRoundedBox(L.wallW + 0.14 * S, L.deckH, L.wallD + 0.14 * S, 0.02 * S, 1, smooth), matDarkWood));
  deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.015 * S, 0);
  animGroup.add(deck);

  // --- 2. Timber Posts, Front Counter, Side Half-Walls & Back Chalet Wall ---
  const postW = 0.15 * S;
  const postX = L.wallW * 0.5 - postW * 0.45;
  const postZ = L.wallD * 0.5 - postW * 0.45;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.postH + 0.04 * S, postW, 0.024 * S, 1, 2.6));
  const capFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW + 0.04 * S, 0.10 * S, postW + 0.04 * S, 0.018 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const p = makeMesh(`stall_post_${tag}`, postGeo, matDarkWood);
      p.position.set(sx * postX, L.deckTopY + L.postH * 0.5 - 0.01 * S, sz * postZ);
      const pf = makeMesh(`stall_post_shoe_${tag}`, capFootGeo, matIron);
      pf.position.set(sx * postX, L.deckTopY + 0.04 * S, sz * postZ);
      animGroup.add(p, pf);
    }
  }
  postGeo.dispose();
  capFootGeo.dispose();

  const frontWall = markNamedPart(makeMesh(
    'stall_front_wall',
    makeRecessedPanel(L.wallW - postW * 1.1, L.counterH, 0.14 * S, 0.095 * S, 0.045 * S, 0.015 * S),
    matWood
  ));
  frontWall.position.set(0, L.deckTopY + L.counterH * 0.5 - 0.01 * S, postZ);
  animGroup.add(frontWall);

  const kickPlate = makeMesh('stall_front_kickplate', makeRoundedBox(L.wallW - postW * 0.9, 0.11 * S, 0.165 * S, 0.015 * S, 1, 2.5), matDarkWood);
  kickPlate.position.set(0, L.deckTopY + 0.045 * S, postZ);
  animGroup.add(kickPlate);

  const sideWallGeo = makeRoundedBox(0.11 * S, L.counterH, L.wallD - postW * 1.1, 0.02 * S, 1, smooth);
  const sideRailGeo = makeRoundedBox(0.08 * S, 0.10 * S, L.wallD - postW * 0.8, 0.015 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sw = makeMesh(`stall_side_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matWood);
    sw.position.set(sx * postX, L.deckTopY + L.counterH * 0.5 - 0.01 * S, 0);
    const sr = makeMesh(`stall_side_top_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matDarkWood);
    sr.position.set(sx * postX, L.deckTopY + L.postH - 0.12 * S, 0);
    animGroup.add(sw, sr);
  }
  sideWallGeo.dispose();
  sideRailGeo.dispose();

  const backWall = markNamedPart(makeMesh('stall_back_wall', makeRoundedBox(L.wallW - postW * 0.9, L.postH - 0.04 * S, 0.13 * S, 0.025 * S, 2, smooth), matWood));
  backWall.position.set(0, L.deckTopY + (L.postH - 0.04 * S) * 0.5 - 0.01 * S, -postZ);
  animGroup.add(backWall);

  const battenGeo = makeRoundedBox(L.wallW - postW * 0.7, 0.075 * S, 0.036 * S, 0.01 * S, 1, 2.5);
  for (const [bi, by] of [[1, 0.45], [2, 1.15], [3, 1.92]]) {
    const bt = makeMesh(`back_wall_batten_${bi}`, battenGeo, matDarkWood);
    bt.position.set(0, L.deckTopY + by * S, -postZ - 0.068 * S);
    animGroup.add(bt);
  }
  battenGeo.dispose();

  // Back-3/4 decorative window with warm interior glow + exterior crate shelf
  const backWinFrame = makeMesh('back_window_frame', makeRecessedPanel(0.76 * S, 0.64 * S, 0.12 * S, 0.075 * S, 0.06 * S, 0.014 * S), matDarkWood);
  backWinFrame.position.set(0, L.deckTopY + 1.54 * S, -postZ - 0.08 * S);
  backWinFrame.rotation.y = Math.PI;
  const backWinGlass = makeMesh('back_window_glow', makeRoundedBox(0.58 * S, 0.46 * S, 0.035 * S, 0.008 * S, 1, 2.5), matGlow, false);
  backWinGlass.position.set(0, L.deckTopY + 1.54 * S, -postZ - 0.095 * S);
  const backWinMullionV = makeMesh('back_win_mullion_v', makeRoundedBox(0.045 * S, 0.50 * S, 0.04 * S, 0.006 * S, 1, 2.5), matDarkWood);
  backWinMullionV.position.set(0, L.deckTopY + 1.54 * S, -postZ - 0.12 * S);
  const backWinMullionH = makeMesh('back_win_mullion_h', makeRoundedBox(0.60 * S, 0.045 * S, 0.04 * S, 0.006 * S, 1, 2.5), matDarkWood);
  backWinMullionH.position.set(0, L.deckTopY + 1.54 * S, -postZ - 0.128 * S);
  animGroup.add(backWinFrame, backWinGlass, backWinMullionV, backWinMullionH);

  // Overhanging Countertop & Front Fascia Beam + Knee Braces
  const counterTop = markNamedPart(makeMesh('stall_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.24 * S, 0.085 * S, 0.56 * S, 0.022 * S, 2, 2.5)), matDarkWood));
  counterTop.position.set(0, L.deckTopY + L.counterH + 0.015 * S, postZ + 0.09 * S);
  animGroup.add(counterTop);

  const frontBeam = makeMesh('stall_front_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW + 0.16 * S, 0.14 * S, 0.16 * S, 0.022 * S, 1, 2.5)), matDarkWood);
  frontBeam.position.set(0, L.deckTopY + L.postH - 0.11 * S, postZ);
  animGroup.add(frontBeam);

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `stall_knee_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * postX, L.deckTopY + L.postH - 0.52 * S, postZ],
      [sx * (postX - 0.42 * S), L.deckTopY + L.postH - 0.11 * S, postZ],
      0.036 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
    );
  }

  // Interior Back Display Shelf + Jars
  const shelfY = L.deckTopY + 1.42 * S;
  const backShelf = makeMesh('stall_interior_shelf', makeRoundedBox(L.wallW * 0.72, 0.055 * S, 0.28 * S, 0.012 * S, 1, 2.5), matDarkWood);
  backShelf.position.set(0, shelfY, -postZ + 0.18 * S);
  animGroup.add(backShelf);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `shelf_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.wallW * 0.26, shelfY - 0.22 * S, -postZ + 0.05 * S],
      [sx * L.wallW * 0.26, shelfY - 0.01 * S, -postZ + 0.26 * S],
      0.024 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
    );
  }
  const jarGeo = makeLatheProfile([
    [0, 0], [0.06 * S, 0], [0.072 * S, 0.05 * S], [0.068 * S, 0.15 * S],
    [0.048 * S, 0.18 * S], [0.056 * S, 0.21 * S], [0, 0.21 * S]
  ], 12);
  for (const [ji, jx] of [[1, -0.52], [2, -0.30], [3, 0.42]]) {
    const jar = makeMesh(`shelf_jar_${ji}`, jarGeo, ji === 2 ? matRedGloss : matBrass);
    jar.position.set(jx * S, shelfY + 0.022 * S, -postZ + 0.18 * S);
    animGroup.add(jar);
  }
  jarGeo.dispose();

  // --- 3. Flared Chalet Roof, Watertight Gables, Ridge Beam & Striped Awning ---
  const roofMesh = markNamedPart(makeMesh(
    'stall_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matDarkWood
  ));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);

  const ridgeBeam = makeMesh('stall_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.14 * S, 0.16 * S, 0.028 * S, 2, 2.5)), matWood);
  ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
  animGroup.add(ridgeBeam);

  const gHalfD = L.wallD * 0.48;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.12 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.016 * S });
  for (const sgn of [-1, 1]) {
    const g = makeMesh(`stall_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    g.position.set(sgn * (L.wallW * 0.455), L.roofBaseY, 0);
    animGroup.add(g);
  }
  gableGeo.dispose();

  // Front Striped Scalloped Awning
  const stripeCount = Math.max(7, Math.round(stallWidth * 3));
  const awningSpanW = L.wallW + 0.16 * S;
  const stripeW = awningSpanW / stripeCount;
  const awningY = L.roofBaseY - 0.06 * S;
  const awningZ = postZ + 0.36 * S;
  const slatGeo = makeRoundedBox(stripeW - 0.008 * S, 0.055 * S, 0.62 * S, 0.014 * S, 1, 2.4);
  const scallopGeo = makeRoundedBox(stripeW - 0.016 * S, 0.15 * S, 0.045 * S, 0.02 * S, 1, 2.2);
  for (let i = 0; i < stripeCount; i++) {
    const sx = -awningSpanW * 0.5 + (i + 0.5) * stripeW;
    const matStripe = i % 2 === 0 ? matAwningA : matAwningB;
    const slat = makeMesh(`awning_stripe_${i + 1}`, slatGeo, matStripe);
    slat.position.set(sx, awningY, awningZ);
    slat.rotation.x = 0.34;
    const val = makeMesh(`awning_valance_${i + 1}`, scallopGeo, matStripe);
    val.position.set(sx, awningY - 0.15 * S, awningZ + 0.28 * S);
    animGroup.add(slat, val);
  }
  slatGeo.dispose();
  scallopGeo.dispose();

  // Front Header Signboard with 512x256 Festive Decal
  const signW = L.wallW * 0.64;
  const signH = 0.36 * S;
  const signBoard = markNamedPart(makeMesh('stall_header_sign', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.075 * S, 0.018 * S, 2, 2.5)), matDarkWood));
  signBoard.position.set(0, L.roofBaseY + 0.36 * S, L.roofD * 0.5 - 0.26 * S);
  signBoard.rotation.x = -0.10;
  animGroup.add(signBoard);

  const headerDecalMat = makeCanvasDecal('mat_stall_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2214';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WINTER MARKET', w * 0.5, h * 0.52, w - 84);
    ctx2d.fillStyle = '#E6B84C';
    for (const sx of [52, w - 52]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, h * 0.5, 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('stall_header_sign_face', signBoard, headerDecalMat, [signW * 0.88, signH * 0.78], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // --- 4. Structure Knob A: Snow, Evergreen Garland, Wreath, Fairy Lights & Asymmetric Side Props ---
  if (hasSnowAndGarland) {
    // Sculpted Roof Snow Drifts
    const snowCapGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.48, scaleZ: 1.15, seed: 11 });
    const snowCount = Math.max(4, Math.round(stallWidth * 1.6));
    for (let i = 0; i < snowCount; i++) {
      const tx = -L.roofW * 0.38 + (i / Math.max(1, snowCount - 1)) * (L.roofW * 0.76);
      const sdF = makeMesh(`roof_snow_front_${i + 1}`, snowCapGeo, matSnow);
      sdF.position.set(tx, L.roofBaseY + 0.10 * S, L.roofD * 0.36);
      sdF.rotation.x = 0.36;
      const sdB = makeMesh(`roof_snow_back_${i + 1}`, snowCapGeo, matSnow);
      sdB.position.set(tx, L.roofBaseY + 0.10 * S, -L.roofD * 0.36);
      sdB.rotation.x = -0.36;
      animGroup.add(sdF, sdB);
    }
    const ridgeSnow = makeMesh('roof_snow_ridge', makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: (L.roofW / (0.36 * S)) * 0.92, scaleY: 0.62, scaleZ: 1.1, seed: 17 }), matSnow);
    ridgeSnow.position.set(0, L.roofBaseY + L.pitchH + 0.11 * S, 0);
    animGroup.add(ridgeSnow);
    snowCapGeo.dispose();

    // Draped Front Evergreen Garland + Glossy Berries + Glowing Fairy Bulbs
    const garlandY = L.deckTopY + L.postH - 0.14 * S;
    const garlandZ = postZ + 0.11 * S;
    const garlandPts = [];
    const segs = 12;
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const gx = -postX + u * postX * 2;
      const sag = Math.sin(u * Math.PI) * 0.16 * S;
      garlandPts.push([gx, garlandY - sag, garlandZ]);
    }
    const garland = markNamedPart(makeMesh('stall_garland', makeTaperedTube(garlandPts, 0.068 * S, 18, 8), matPine));
    animGroup.add(garland);

    const rBerry = 0.024 * S;
    const rBulb = 0.028 * S;
    const berryGeo = new THREE.SphereGeometry(rBerry, 8, 6);
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    const bulbCount = 9;
    for (let i = 0; i < bulbCount; i++) {
      const u = (i + 0.5) / bulbCount;
      const bx = -postX * 0.92 + u * postX * 1.84;
      const by = garlandY - Math.sin(u * Math.PI) * 0.16 * S;
      const bulb = makeMesh(`fairy_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, by - 0.072 * S, garlandZ + 0.02 * S);
      animGroup.add(bulb);
      if (i % 2 === 0) {
        const berry = makeMesh(`garland_berry_${i + 1}`, berryGeo, matRedGloss);
        berry.position.set(bx + 0.03 * S, by + 0.015 * S, garlandZ + 0.058 * S);
        animGroup.add(berry);
      }
    }
    berryGeo.dispose();
    bulbGeo.dispose();

    // Festive Front Counter Wreath + Bow
    const rWreath = 0.21 * S;
    const wreathY = L.deckTopY + L.counterH * 0.50;
    const wreathZ = postZ + 0.095 * S;
    const wreath = markNamedPart(makeMesh('stall_front_wreath', new THREE.TorusGeometry(rWreath, 0.055 * S, 10, 20), matPine));
    wreath.position.set(0, wreathY, wreathZ);
    animGroup.add(wreath);
    const bowLoopGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.045 * S, 0.02 * S, 1, 2.3);
    for (const sx of [-1, 1]) {
      const bow = makeMesh(`wreath_bow_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matRedGloss);
      bow.position.set(sx * 0.068 * S, wreathY + rWreath + 0.015 * S, wreathZ + 0.03 * S);
      bow.rotation.z = -sx * 0.35;
      animGroup.add(bow);
    }
    bowLoopGeo.dispose();

    // Hero Asymmetric Accent 1 (Left Post +X): Hanging Brass Lantern
    const lantX = postX + 0.24 * S;
    const lantTopY = L.deckTopY + L.postH - 0.26 * S;
    makeStrutBetween('lantern_bracket_arm', [postX, lantTopY, postZ], [lantX + 0.04 * S, lantTopY, postZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_bracket_strut', [postX, lantTopY - 0.24 * S, postZ], [lantX - 0.04 * S, lantTopY, postZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lantX, lantTopY, postZ], [lantX, lantTopY - 0.14 * S, postZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lantCap = makeMesh('hanging_lantern_cap', makeLatheProfile([[0, 0], [0.12 * S, 0], [0.06 * S, 0.09 * S], [0, 0.11 * S]], 8), matBrass);
    lantCap.position.set(lantX, lantTopY - 0.22 * S, postZ);
    const lantGlass = makeMesh('hanging_lantern_glass', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.095 * S, 0.18 * S], [0, 0.18 * S]], 8), matGlass, false);
    lantGlass.position.set(lantX, lantTopY - 0.40 * S, postZ);
    const lantCore = makeMesh('hanging_lantern_flame', new THREE.OctahedronGeometry(0.048 * S, 0), matGlow, false);
    lantCore.position.set(lantX, lantTopY - 0.31 * S, postZ);
    const lantBase = makeMesh('hanging_lantern_base', makeRoundedBox(0.18 * S, 0.045 * S, 0.18 * S, 0.012 * S, 1, 2.5), matBrass);
    lantBase.position.set(lantX, lantTopY - 0.42 * S, postZ);
    animGroup.add(lantCap, lantGlass, lantCore, lantBase);

    // Hero Asymmetric Accent 2 (Right Post -X): Hanging Cocoa Menu Signboard
    const sideSignX = -postX - 0.24 * S;
    const sideArmY = L.deckTopY + L.postH - 0.34 * S;
    makeStrutBetween('menu_sign_arm', [-postX, sideArmY, postZ], [sideSignX - 0.18 * S, sideArmY, postZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    const menuBoard = markNamedPart(makeMesh('menu_side_sign', makeRoundedBox(0.36 * S, 0.42 * S, 0.055 * S, 0.012 * S, 1, 2.5), matDarkWood));
    menuBoard.position.set(sideSignX - 0.02 * S, sideArmY - 0.32 * S, postZ);
    animGroup.add(menuBoard);
    for (const dx of [-0.11 * S, 0.11 * S]) {
      makeStrutBetween(`menu_chain_${dx > 0 ? 'l' : 'r'}`, [sideSignX - 0.02 * S + dx, sideArmY, postZ], [sideSignX - 0.02 * S + dx, sideArmY - 0.12 * S, postZ], 0.01 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }
    const menuDecalMat = makeCanvasDecal('mat_stall_menu_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#263038';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF5E4';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HOT COCOA', w * 0.5, h * 0.36, w - 40);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.font = 'bold 30px Georgia, serif';
      ctx2d.fillText('COOKIES', w * 0.5, h * 0.68, w - 40);
    }, { width: 256, height: 256, roughness: 0.50, metalness: 0.05 });
    mountSurfaceDecal('menu_side_sign_face', menuBoard, menuDecalMat, [0.30 * S, 0.35 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Plinth Snow Pillows (clamped strictly inside plinth bounds)
    const driftGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.0, seed: 23 });
    for (const [di, dx, dz] of [
      [1, L.plinthW * 0.5 - 0.38 * S, L.plinthD * 0.5 - 0.28 * S],
      [2, -(L.plinthW * 0.5 - 0.38 * S), -(L.plinthD * 0.5 - 0.28 * S)]
    ]) {
      const drift = makeMesh(`plinth_snow_drift_${di}`, driftGeo, matSnow);
      drift.position.set(dx, L.plinthH + 0.04 * S, dz);
      animGroup.add(drift);
    }
    driftGeo.dispose();
  }

  // --- 5. Structure Knob B: Festive Counter Goods, Cocoa Urn, Gifts & Mini Tree ---
  if (hasFestiveGoods) {
    const goodsZ = postZ + 0.08 * S;

    // Brass Hot Cocoa Urn + 2 Mugs (Left Counter)
    const urnX = L.wallW * 0.28;
    const urnGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.095 * S, 0.05 * S], [0.145 * S, 0.14 * S],
      [0.14 * S, 0.30 * S], [0.105 * S, 0.36 * S], [0.12 * S, 0.39 * S],
      [0.05 * S, 0.44 * S], [0.025 * S, 0.48 * S], [0, 0.49 * S]
    ], 14);
    const cocoaUrn = markNamedPart(makeMesh('cocoa_brass_urn', urnGeo, matBrass));
    cocoaUrn.position.set(urnX, L.counterTopY - 0.008 * S, goodsZ - 0.02 * S);
    animGroup.add(cocoaUrn);
    urnGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [0.045 * S, 0], [0.05 * S, 0.10 * S], [0.042 * S, 0.10 * S], [0, 0.08 * S]
    ], 10);
    for (const [mi, mx, mz] of [[1, urnX - 0.21 * S, goodsZ + 0.09 * S], [2, urnX - 0.33 * S, goodsZ + 0.03 * S]]) {
      const mug = makeMesh(`cocoa_mug_${mi}`, mugGeo, mi === 1 ? matRedGloss : matAwningB);
      mug.position.set(mx, L.counterTopY - 0.006 * S, mz);
      animGroup.add(mug);
    }
    mugGeo.dispose();

    // Gingerbread Cookie Tray (Center Counter)
    const tray = markNamedPart(makeMesh('gingerbread_tray', makeRoundedBox(0.56 * S, 0.038 * S, 0.32 * S, 0.01 * S, 1, 2.5), matWood));
    tray.position.set(0, L.counterTopY + 0.012 * S, goodsZ + 0.02 * S);
    animGroup.add(tray);

    const cookieGeo = makeRoundedBox(0.11 * S, 0.035 * S, 0.14 * S, 0.015 * S, 1, 2.2);
    for (const [ci, cx] of [[1, -0.16 * S], [2, 0], [3, 0.16 * S]]) {
      const ck = makeMesh(`gingerbread_treat_${ci}`, cookieGeo, matGinger);
      ck.position.set(cx, L.counterTopY + 0.044 * S, goodsZ + 0.02 * S);
      ck.rotation.y = (rand() - 0.5) * 0.25;
      animGroup.add(ck);
    }
    cookieGeo.dispose();

    // Wrapped Holiday Gift Boxes (Right Counter + Grounded Plinth Crate)
    const giftSpecs = [
      { id: 'gift_counter_1', x: -L.wallW * 0.24, y: L.counterTopY, z: goodsZ - 0.02 * S, w: 0.24 * S, h: 0.20 * S, d: 0.24 * S, mat: matGiftA, rotY: 0.18 },
      { id: 'gift_counter_2', x: -L.wallW * 0.24, y: L.counterTopY + 0.195 * S, z: goodsZ - 0.02 * S, w: 0.16 * S, h: 0.14 * S, d: 0.16 * S, mat: matGiftB, rotY: -0.28 },
      { id: 'gift_plinth_crate', x: -L.wallW * 0.36, y: L.plinthH - 0.01 * S, z: postZ + 0.32 * S, w: 0.34 * S, h: 0.28 * S, d: 0.30 * S, mat: matGiftA, rotY: 0.12 }
    ];
    for (const g of giftSpecs) {
      const box = makeMesh(g.id, makeRoundedBox(g.w, g.h, g.d, 0.018 * S, 1, 2.4), g.mat);
      box.position.set(g.x, g.y + g.h * 0.5, g.z);
      box.rotation.y = g.rotY;
      const ribA = makeMesh(`${g.id}_rib_a`, makeRoundedBox(g.w + 0.018 * S, g.h + 0.018 * S, 0.042 * S, 0.008 * S, 1, 2.5), matBrass);
      ribA.position.copy(box.position);
      ribA.rotation.y = g.rotY;
      const ribB = makeMesh(`${g.id}_rib_b`, makeRoundedBox(0.042 * S, g.h + 0.026 * S, g.d + 0.018 * S, 0.008 * S, 1, 2.5), matBrass);
      ribB.position.copy(box.position);
      ribB.rotation.y = g.rotY;
      animGroup.add(box, ribA, ribB);
    }

    // Mini Tabletop Pine Tree (Far Right Counter)
    const treeX = -L.wallW * 0.40;
    const treeZ = goodsZ + 0.05 * S;
    const pot = makeMesh('mini_pine_pot', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.085 * S, 0.11 * S], [0, 0.11 * S]], 10), matRedGloss);
    pot.position.set(treeX, L.counterTopY - 0.006 * S, treeZ);
    animGroup.add(pot);
    for (const [ti, ty, rBot, hTier] of [[1, 0.10, 0.145, 0.15], [2, 0.21, 0.115, 0.14], [3, 0.31, 0.080, 0.13]]) {
      const tier = makeMesh(`mini_pine_tier_${ti}`, makeLatheProfile([[0, 0], [rBot * S, 0], [0, hTier * S]], 10), matPine);
      tier.position.set(treeX, L.counterTopY + ty * S, treeZ);
      animGroup.add(tier);
    }
    const starTop = makeMesh('mini_pine_star', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matGlow, false);
    starTop.position.set(treeX, L.counterTopY + 0.455 * S, treeZ);
    animGroup.add(starTop);
  }

  // --- 6. Standard Sockets & Analytical Collider ---
  const slotZ = postZ + 0.08 * S;
  addSocket('slot_1', animGroup, [L.wallW * 0.28, L.counterTopY, slotZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_2', animGroup, [0, L.counterTopY, slotZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('slot_3', animGroup, [-L.wallW * 0.28, L.counterTopY, slotZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.pitchH + 0.16 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider(animGroup, {
    name: 'col_christmas_market_stall',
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