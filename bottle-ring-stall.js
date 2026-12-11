// Asset: bottle_ring_stall | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Carnival bottle ring toss booth with striped pitched awning, glowing marquee, glass bottle pyramid, and tossing rings.

export const meta = {
  id: 'bottle_ring_stall',
  name: 'Bottle Ring Stall',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'minigame_station', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['carnival', 'fairground', 'minigame', 'ring_toss', 'bottle', 'stall', 'booth', 'festival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Player standing position directly in front of the ring toss counter',
    tabletop_center: 'Center of the front player counter for placing score cards or extra rings',
    slot_1: 'Right-front counter tray slot for coin cups or ring stacks',
    top_stack: 'Top ridge of the stall canopy for festive flags or balloons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_fair',
      options: ['crimson_fair', 'coastal_mint', 'royal_starlight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stallWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.00,
      step: 0.10
    },
    bottleRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasPrizeShelf: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Carnival Stall',
      values: { colorway: 'crimson_fair', accentColor: '', stallWidth: 2.50, bottleRows: 3, hasPrizeShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pier Ring Booth',
      values: { colorway: 'coastal_mint', accentColor: '', stallWidth: 2.00, bottleRows: 2, hasPrizeShelf: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Festival Pavilion',
      values: { colorway: 'royal_starlight', accentColor: '#FFCA3A', stallWidth: 3.00, bottleRows: 3, hasPrizeShelf: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Starlight Night Fairground',
      values: { colorway: 'royal_starlight', accentColor: '#FF9E2C', stallWidth: 2.60, bottleRows: 3, hasPrizeShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Boardwalk Mint Kiosk',
      values: { colorway: 'coastal_mint', accentColor: '#00E5FF', stallWidth: 2.30, bottleRows: 2, hasPrizeShelf: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carnival_prize_plushie',
    'festival_ticket_kiosk',
    'balloon_dart_board_stall',
    'fairground_string_light_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_fair', 'coastal_mint', 'royal_starlight'], 'crimson_fair');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stallWidth = clamp(options.stallWidth, 2.00, 3.00, 2.50);
  const bottleRows = clampInt(options.bottleRows, 2, 3, 3);
  const hasPrizeShelf = options.hasPrizeShelf !== undefined ? Boolean(options.hasPrizeShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, stallWidth, bottleRows, hasPrizeShelf, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_fair: {
      stripeA: '#C93B4B', stripeB: '#FFF5E1', wood: '#9C6B3F', darkWood: '#6E4726',
      skirt: '#B83242', felt: '#2E6F40', brass: '#D4A24C', iron: '#3A414A',
      ringA: '#FFB703', ringB: '#2F6FD6', ringC: '#E63946',
      glass: '#8FD3F4', sodaA: '#FF6B35', sodaB: '#3FB950', sodaC: '#FF3B6B',
      plush: '#E09F5A', bulb: '#FFAE42'
    },
    coastal_mint: {
      stripeA: '#2A9D8F', stripeB: '#F8F4E8', wood: '#B07D4F', darkWood: '#755030',
      skirt: '#238276', felt: '#264653', brass: '#E0B25A', iron: '#43505C',
      ringA: '#F4A261', ringB: '#E76F51', ringC: '#E9C46A',
      glass: '#A8E6F7', sodaA: '#00C2D1', sodaB: '#FF8A5B', sodaC: '#F9C74F',
      plush: '#F2C6A0', bulb: '#FFE082'
    },
    royal_starlight: {
      stripeA: '#2F4FA8', stripeB: '#FAF2DF', wood: '#7D5434', darkWood: '#4E3320',
      skirt: '#243C82', felt: '#5C2C6D', brass: '#E6B84C', iron: '#2F3542',
      ringA: '#FFCA3A', ringB: '#FF595E', ringC: '#00E5FF',
      glass: '#9AD4FA', sodaA: '#9B5DE5', sodaB: '#00BBF9', sodaC: '#F15BB5',
      plush: '#D8A47F', bulb: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_fair;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const stallW = stallWidth * S;
  const stallD = 1.48 * S;
  const plinthW = stallW + 0.24 * S;
  const plinthD = stallD + 0.26 * S;
  const plinthH = 0.11 * S;
  const deckH = 0.028 * S;
  const floorY = plinthH + deckH;
  const counterH = 0.88 * S;
  const counterTopH = 0.075 * S;
  const counterTopY = floorY + counterH + counterTopH;
  const counterD = 0.42 * S;
  const counterFrontZ = stallD * 0.5;
  const counterCenterZ = counterFrontZ - counterD * 0.5;
  const postW = 0.105 * S;
  const postH = 2.28 * S;
  const eaveY = floorY + postH;
  const roofPeakH = 0.56 * S;
  const roofOverhangX = 0.20 * S;
  const roofOverhangZ = 0.26 * S;
  const roofW = stallW + roofOverhangX * 2;
  const roofD = stallD + roofOverhangZ * 2;
  const backWallThick = 0.095 * S;
  const backWallZ = -stallD * 0.5 + backWallThick * 0.5;
  const bottleTableW = Math.min(stallW * 0.62, 1.42 * S);
  const bottleTableD = 0.54 * S;
  const bottleTableH = 0.66 * S;
  const bottleTableZ = -0.10 * S;
  const bottleTableTopY = floorY + bottleTableH + 0.022 * S;
  const rBottle = 0.046 * S;
  const bottleH = 0.245 * S;
  const rRing = 0.068 * S;
  const rRingTube = 0.013 * S;
  const rBulb = 0.032 * S;

  const L = strictLayout({
    S, stallW, stallD, plinthW, plinthD, plinthH, deckH, floorY,
    counterH, counterTopH, counterTopY, counterD, counterFrontZ, counterCenterZ,
    postW, postH, eaveY, roofPeakH, roofOverhangX, roofOverhangZ, roofW, roofD,
    backWallThick, backWallZ, bottleTableW, bottleTableD, bottleTableH, bottleTableZ, bottleTableTopY,
    rBottle, bottleH, rRing, rRingTube, rBulb, bottleRows, hasPrizeShelf: hasPrizeShelf ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_stall_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_stall_darkwood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03, weathering: 'subtle' });
  const matSkirt = makeMat('mat_stall_skirt', 'primary_surface', { color: pal.skirt, roughness: 0.62, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
  const matStripeA = makeMat('mat_awning_primary', 'cloth_accent', { color: pal.stripeA, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matStripeB = makeMat('mat_awning_cream', 'cloth_accent', { color: pal.stripeB, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold' });
  const matFelt = makeMat('mat_target_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.85 });
  const matRingA = makeMat('mat_ring_a', 'secondary_trim', { color: pal.ringA, roughness: 0.42, metalness: 0.04 });
  const matRingB = makeMat('mat_ring_b', 'secondary_trim', { color: pal.ringB, roughness: 0.42, metalness: 0.04 });
  const matRingC = makeMat('mat_ring_c', 'secondary_trim', { color: pal.ringC, roughness: 0.42, metalness: 0.04 });
  const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
  });
  const matSodaA = makeMat('mat_soda_a', 'secondary_trim', { color: pal.sodaA, roughness: 0.16, metalness: 0.05 });
  const matSodaB = makeMat('mat_soda_b', 'secondary_trim', { color: pal.sodaB, roughness: 0.16, metalness: 0.05 });
  const matSodaC = makeMat('mat_soda_c', 'secondary_trim', { color: pal.sodaC, roughness: 0.16, metalness: 0.05 });
  const matPlush = makeMat('mat_prize_plush', 'organic_skin', { color: pal.plush, roughness: 0.78, metalness: 0.0, microKind: 'cloth' });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.05,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_fair;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_stall_wood) matByName.mat_stall_wood.color.set(p.wood);
    if (matByName.mat_stall_darkwood) matByName.mat_stall_darkwood.color.set(p.darkWood);
    if (matByName.mat_stall_skirt) matByName.mat_stall_skirt.color.set(p.skirt);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.stripeA);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.stripeB);
    if (matByName.mat_target_felt) matByName.mat_target_felt.color.set(p.felt);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_ring_a) matByName.mat_ring_a.color.set(p.ringA);
    if (matByName.mat_ring_b) matByName.mat_ring_b.color.set(p.ringB);
    if (matByName.mat_ring_c) matByName.mat_ring_c.color.set(p.ringC);
    if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
    if (matByName.mat_soda_a) matByName.mat_soda_a.color.set(p.sodaA);
    if (matByName.mat_soda_b) matByName.mat_soda_b.color.set(p.sodaB);
    if (matByName.mat_soda_c) matByName.mat_soda_c.color.set(p.sodaC);
    if (matByName.mat_prize_plush) matByName.mat_prize_plush.color.set(p.plush);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.45);
    }
  });

  // 1. Stepped Boardwalk Plinth & Floor Deck
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('stall_plinth_base', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW - 0.09 * S, L.deckH, L.plinthD - 0.09 * S, 0.012 * S, 2, smooth);
  const deckMesh = markNamedPart(makeMesh('stall_floor_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Front & Side Booth Counter Skirt + Wainscoting Trim + Countertop
  const frontSkirtGeo = makeRoundedBox(L.stallW - 0.04 * S, L.counterH, L.counterD, 0.018 * S, 2, smooth, 0.98);
  const frontSkirt = markNamedPart(makeMesh('stall_front_counter', frontSkirtGeo, matSkirt));
  frontSkirt.position.set(0, L.floorY + L.counterH * 0.5 - 0.008 * S, L.counterCenterZ);
  animGroup.add(frontSkirt);
  frontSkirtGeo.dispose();

  const trimStripH = 0.055 * S;
  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.02 * S, trimStripH, 0.032 * S, 0.008 * S, 1, 2.8));
  for (const [ti, ty] of [[1, L.floorY + 0.08 * S], [2, L.floorY + L.counterH - 0.07 * S]]) {
    const tMesh = makeMesh(`counter_front_trim_${ti}`, frontTrimGeo, matStripeB);
    tMesh.position.set(0, ty, L.counterFrontZ + 0.008 * S);
    animGroup.add(tMesh);
  }
  frontTrimGeo.dispose();

  const slatCount = Math.max(4, Math.round(stallWidth * 2.2));
  const slatSpan = L.stallW - 0.24 * S;
  const slatGeo = makeRoundedBox(0.055 * S, L.counterH - 0.22 * S, 0.026 * S, 0.007 * S, 1, 2.6);
  for (let i = 0; i < slatCount; i++) {
    const u = slatCount > 1 ? i / (slatCount - 1) : 0.5;
    const sx = -slatSpan * 0.5 + u * slatSpan;
    const slat = makeMesh(`counter_front_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matStripeB : matBrass);
    slat.position.set(sx, L.floorY + L.counterH * 0.5, L.counterFrontZ + 0.006 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const counterTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stallW + 0.14 * S, L.counterTopH, L.counterD + 0.14 * S, 0.018 * S, 2, smooth));
  const counterTop = markNamedPart(makeMesh('stall_counter_top', counterTopGeo, matWood));
  counterTop.position.set(0, L.floorY + L.counterH + L.counterTopH * 0.5 - 0.006 * S, L.counterCenterZ + 0.03 * S);
  animGroup.add(counterTop);
  counterTopGeo.dispose();

  const sideWallLen = L.stallD - L.counterD - L.backWallThick;
  const sideWallCenterZ = -L.stallD * 0.5 + L.backWallThick + sideWallLen * 0.5;
  const sideSkirtGeo = makeRoundedBox(0.085 * S, L.counterH - 0.04 * S, sideWallLen + 0.04 * S, 0.014 * S, 2, smooth);
  const sideCapGeo = makeRoundedBox(0.125 * S, 0.05 * S, sideWallLen + 0.04 * S, 0.012 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideWall = makeMesh(`stall_side_wall_${sideTag}`, sideSkirtGeo, matSkirt);
    sideWall.position.set(sx * (L.stallW * 0.5 - 0.055 * S), L.floorY + (L.counterH - 0.04 * S) * 0.5 - 0.008 * S, sideWallCenterZ);
    animGroup.add(sideWall);

    const sideCap = makeMesh(`stall_side_cap_${sideTag}`, sideCapGeo, matWood);
    sideCap.position.set(sx * (L.stallW * 0.5 - 0.055 * S), L.floorY + L.counterH - 0.025 * S, sideWallCenterZ);
    animGroup.add(sideCap);
  }
  sideSkirtGeo.dispose();
  sideCapGeo.dispose();

  // 3. Back Wall + Rear Exterior Detailing (Back-3/4 Polish)
  const backWallH = L.postH - 0.06 * S;
  const backWallGeo = makeRoundedBox(L.stallW - 0.06 * S, backWallH, L.backWallThick, 0.016 * S, 2, smooth);
  const backWall = markNamedPart(makeMesh('stall_back_wall', backWallGeo, matDarkWood));
  backWall.position.set(0, L.floorY + backWallH * 0.5 - 0.008 * S, L.backWallZ);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const backClapboardGeo = makeRoundedBox(L.stallW - 0.16 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (let bi = 0; bi < 4; bi++) {
    const by = L.floorY + 0.28 * S + bi * 0.46 * S;
    const bSlat = makeMesh(`back_exterior_board_${bi + 1}`, backClapboardGeo, bi % 2 === 0 ? matWood : matSkirt);
    bSlat.position.set(0, by, L.backWallZ - L.backWallThick * 0.5 - 0.008 * S);
    animGroup.add(bSlat);
  }
  backClapboardGeo.dispose();

  const rearBreakerGeo = makeRecessedPanel(0.28 * S, 0.34 * S, 0.08 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' });
  const rearBreaker = makeMesh('back_utility_breaker', rearBreakerGeo, matIron);
  rearBreaker.position.set(L.stallW * 0.28, L.floorY + 1.15 * S, L.backWallZ - L.backWallThick * 0.5 - 0.036 * S);
  animGroup.add(rearBreaker);
  rearBreakerGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.stallW * 0.28, L.floorY + 0.99 * S, L.backWallZ - L.backWallThick * 0.5 - 0.03 * S],
    [L.stallW * 0.28 + 0.08 * S, L.floorY + 0.65 * S, L.backWallZ - L.backWallThick * 0.5 - 0.06 * S],
    [L.stallW * 0.22, L.floorY + 0.28 * S, L.backWallZ - L.backWallThick * 0.5 - 0.04 * S],
    [L.stallW * 0.16, L.floorY + 0.04 * S, L.backWallZ - L.backWallThick * 0.5 - 0.02 * S]
  ], 0.014 * S, 12, 8);
  animGroup.add(makeMesh('back_power_cable', cordGeo, matIron));
  cordGeo.dispose();

  makeStrutBetween('back_brace_l', [-L.stallW * 0.44, L.floorY + 0.18 * S, L.backWallZ - L.backWallThick * 0.5 - 0.018 * S], [-L.stallW * 0.10, L.floorY + 1.85 * S, L.backWallZ - L.backWallThick * 0.5 - 0.018 * S], 0.026 * S, matDarkWood, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('back_brace_r', [L.stallW * 0.44, L.floorY + 0.18 * S, L.backWallZ - L.backWallThick * 0.5 - 0.018 * S], [L.stallW * 0.10, L.floorY + 1.85 * S, L.backWallZ - L.backWallThick * 0.5 - 0.018 * S], 0.026 * S, matDarkWood, { embed: 0.02 * S, parent: animGroup });

  // 4. Corner Timber Posts, Foot Collars, Knee Braces & Top Header Beams
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, 2, smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.065 * S, L.postW + 0.036 * S, 0.012 * S, 1, 2.8));
  const postX = L.stallW * 0.5 - L.postW * 0.5 - 0.015 * S;
  const postFrontZ = L.counterFrontZ - L.postW * 0.5 - 0.03 * S;
  const postBackZ = -L.stallD * 0.5 + L.postW * 0.5 + 0.015 * S;

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [zTag, pz] of [['f', postFrontZ], ['b', postBackZ]]) {
      const post = markNamedPart(makeMesh(`stall_post_${sTag}_${zTag}`, postGeo, matWood));
      post.position.set(sx * postX, L.floorY + L.postH * 0.5 - 0.012 * S, pz);
      animGroup.add(post);

      const collar = makeMesh(`post_collar_${sTag}_${zTag}`, collarGeo, matBrass);
      collar.position.set(sx * postX, zTag === 'f' ? L.counterTopY + 0.028 * S : L.floorY + 0.032 * S, pz);
      animGroup.add(collar);
    }

    makeStrutBetween(
      `front_knee_brace_${sTag}`,
      [sx * postX, L.eaveY - 0.36 * S, postFrontZ],
      [sx * (postX - 0.32 * S), L.eaveY - 0.05 * S, postFrontZ],
      0.028 * S, matDarkWood, { embed: 0.025 * S, parent: animGroup }
    );
    makeStrutBetween(
      `side_knee_brace_${sTag}`,
      [sx * postX, L.eaveY - 0.34 * S, postFrontZ],
      [sx * postX, L.eaveY - 0.05 * S, postFrontZ - 0.30 * S],
      0.026 * S, matDarkWood, { embed: 0.025 * S, parent: animGroup }
    );
  }
  postGeo.dispose();
  collarGeo.dispose();

  const frontHeaderGeo = makeRoundedBox(L.stallW + 0.08 * S, 0.11 * S, 0.115 * S, 0.015 * S, 2, smooth);
  const frontHeader = makeMesh('stall_front_header', frontHeaderGeo, matDarkWood);
  frontHeader.position.set(0, L.eaveY - 0.04 * S, postFrontZ);
  animGroup.add(frontHeader);
  frontHeaderGeo.dispose();

  // 5. Striped Pitched Carnival Awning Roof + Scalloped Valance (Top-Down & 4-View Hero)
  const roofSlopeLen = Math.hypot(L.roofD * 0.5, L.roofPeakH);
  const roofPitchRad = Math.atan2(L.roofPeakH, L.roofD * 0.5);
  const stripeCount = Math.max(7, Math.round(stallWidth * 3.2) | 1);
  const stripeW = L.roofW / stripeCount;
  const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, 0.058 * S, roofSlopeLen + 0.04 * S, 0.014 * S, 2, smooth);

  for (let i = 0; i < stripeCount; i++) {
    const sx = -L.roofW * 0.5 + (i + 0.5) * stripeW;
    const matSt = i % 2 === 0 ? matStripeA : matStripeB;
    for (const [sideTag, sz] of [['f', 1], ['b', -1]]) {
      const panel = makeMesh(`awning_stripe_${sideTag}_${i + 1}`, stripeGeo, matSt);
      panel.position.set(sx, L.eaveY + L.roofPeakH * 0.5 + 0.02 * S, sz * (L.roofD * 0.25));
      panel.rotation.x = sz * roofPitchRad;
      animGroup.add(panel);
    }
  }
  stripeGeo.dispose();

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06 * S, 0.085 * S, 0.11 * S, 0.024 * S, 2, smooth));
  const ridgeCap = markNamedPart(makeMesh('awning_ridge_cap', ridgeCapGeo, matBrass));
  ridgeCap.position.set(0, L.eaveY + L.roofPeakH + 0.045 * S, 0);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const gablePts = [
    [-L.roofD * 0.46, 0],
    [L.roofD * 0.46, 0],
    [0, L.roofPeakH + 0.02 * S]
  ];
  const gableGeo = makeBeveledExtrude(gablePts, 0.065 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.015 * S, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`awning_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gable.position.set(sx * (L.stallW * 0.5 - 0.03 * S), L.eaveY + 0.01 * S, 0);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  const scallopPts = [
    [-stripeW * 0.47, 0.06 * S],
    [stripeW * 0.47, 0.06 * S],
    [stripeW * 0.42, -0.07 * S],
    [stripeW * 0.22, -0.145 * S],
    [0, -0.165 * S],
    [-stripeW * 0.22, -0.145 * S],
    [-stripeW * 0.42, -0.07 * S]
  ];
  const scallopGeo = makeBeveledExtrude(scallopPts, 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
  for (let i = 0; i < stripeCount; i++) {
    const sx = -L.roofW * 0.5 + (i + 0.5) * stripeW;
    const matSc = i % 2 === 0 ? matStripeA : matStripeB;
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const flap = makeMesh(`awning_valance_${zTag}_${i + 1}`, scallopGeo, matSc);
      flap.position.set(sx, L.eaveY - 0.03 * S, sz * (L.roofD * 0.5 - 0.015 * S));
      animGroup.add(flap);
    }
  }
  scallopGeo.dispose();

  // 6. Grand Arched Carnival Marquee Signboard + Canvas Decal + Glowing Bulbs
  const marqW = Math.min(L.stallW * 0.78, 1.88 * S);
  const marqH = 0.44 * S;
  const marqY = L.eaveY + 0.30 * S;
  const marqZ = L.roofD * 0.5 - 0.05 * S;
  const marqPts = [
    [-marqW * 0.5, -marqH * 0.46],
    [marqW * 0.5, -marqH * 0.46],
    [marqW * 0.48, marqH * 0.22],
    [marqW * 0.28, marqH * 0.48],
    [0, marqH * 0.56],
    [-marqW * 0.28, marqH * 0.48],
    [-marqW * 0.48, marqH * 0.22]
  ];
  const marqGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(marqPts, 0.075 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
  const marqBoard = markNamedPart(makeMesh('marquee_sign_board', marqGeo, matDarkWood));
  marqBoard.position.set(0, marqY, marqZ);
  animGroup.add(marqBoard);
  marqGeo.dispose();

  makeStrutBetween('marquee_support_l', [-marqW * 0.32, L.eaveY - 0.02 * S, postFrontZ], [-marqW * 0.32, marqY - 0.04 * S, marqZ - 0.02 * S], 0.026 * S, matIron, { embed: 0.025 * S, parent: animGroup });
  makeStrutBetween('marquee_support_r', [marqW * 0.32, L.eaveY - 0.02 * S, postFrontZ], [marqW * 0.32, marqY - 0.04 * S, marqZ - 0.02 * S], 0.026 * S, matIron, { embed: 0.025 * S, parent: animGroup });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1810';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RING TOSS', w * 0.5, h * 0.54, w - 110);
    ctx2d.fillStyle = '#FFCA3A';
    for (const sx of [56, w - 56]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, h * 0.52, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 192, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('marquee_front_decal', marqBoard, matMarqueeDecal, [marqW * 0.84, marqH * 0.66], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);
  const bulbSocketGeo = new THREE.CylinderGeometry(L.rBulb * 0.65, L.rBulb * 0.78, 0.026 * S, 8);
  const marqBulbCount = 7;
  for (let i = 0; i < marqBulbCount; i++) {
    const u = i / (marqBulbCount - 1);
    const bx = -marqW * 0.42 + u * marqW * 0.84;
    const archLift = Math.sin(u * Math.PI) * marqH * 0.24;
    const by = marqY + marqH * 0.25 + archLift;
    const sock = makeMesh(`marquee_socket_${i + 1}`, bulbSocketGeo, matBrass);
    sock.rotation.x = Math.PI * 0.5;
    sock.position.set(bx, by, marqZ + 0.042 * S);
    animGroup.add(sock);

    const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(bx, by, marqZ + 0.068 * S);
    animGroup.add(bulb);
  }

  for (let i = 0; i < 5; i++) {
    const u = i / 4;
    const bx = -L.stallW * 0.38 + u * L.stallW * 0.76;
    const eaveBulb = makeMesh(`eave_bulb_${i + 1}`, bulbGeo, matBulb, false);
    eaveBulb.position.set(bx, L.eaveY - 0.115 * S, postFrontZ - 0.03 * S);
    animGroup.add(eaveBulb);
  }
  bulbGeo.dispose();
  bulbSocketGeo.dispose();

  // 7. Bottle Target Pedestal Table + Felt Pad + Glass Bottle Pyramid
  const bTableGeo = makeRoundedBox(L.bottleTableW, L.bottleTableH, L.bottleTableD, 0.018 * S, 2, smooth, 0.96);
  const bTable = markNamedPart(makeMesh('bottle_target_table', bTableGeo, matWood));
  bTable.position.set(0, L.floorY + L.bottleTableH * 0.5 - 0.008 * S, L.bottleTableZ);
  animGroup.add(bTable);
  bTableGeo.dispose();

  const feltGeo = makeRoundedBox(L.bottleTableW - 0.06 * S, 0.026 * S, L.bottleTableD - 0.06 * S, 0.008 * S, 1, 2.5);
  const feltMesh = markNamedPart(makeMesh('bottle_target_felt', feltGeo, matFelt));
  feltMesh.position.set(0, L.floorY + L.bottleTableH + 0.009 * S, L.bottleTableZ);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  const bottleProfile = [
    [0, 0],
    [L.rBottle * 0.94, 0],
    [L.rBottle, 0.018 * S],
    [L.rBottle, L.bottleH * 0.52],
    [L.rBottle * 0.72, L.bottleH * 0.68],
    [L.rBottle * 0.34, L.bottleH * 0.78],
    [L.rBottle * 0.31, L.bottleH * 0.94],
    [L.rBottle * 0.38, L.bottleH * 0.965],
    [L.rBottle * 0.36, L.bottleH],
    [0, L.bottleH]
  ];
  const bottleGeo = makeLatheProfile(bottleProfile, 14);
  const liquidProfile = [
    [0, 0.014 * S],
    [L.rBottle * 0.80, 0.014 * S],
    [L.rBottle * 0.82, L.bottleH * 0.50],
    [L.rBottle * 0.54, L.bottleH * 0.62],
    [0, L.bottleH * 0.62]
  ];
  const liquidGeo = makeLatheProfile(liquidProfile, 12);
  const capGeo = new THREE.CylinderGeometry(L.rBottle * 0.39, L.rBottle * 0.41, 0.016 * S, 10);
  const sodaMats = [matSodaA, matSodaB, matSodaC];

  const pitchX = L.rBottle * 2.55;
  const pitchZ = L.rBottle * 2.45;
  const colsPerRow = L.bottleRows === 3 ? 5 : 4;
  let bottleIdx = 0;
  let heroBottlePos = [0, L.bottleTableTopY, L.bottleTableZ];
  let heroBottlePos2 = [pitchX, L.bottleTableTopY, L.bottleTableZ];

  for (let row = 0; row < L.bottleRows; row++) {
    const countInRow = colsPerRow - (row % 2 === 1 ? 1 : 0);
    const bz = L.bottleTableZ + (row - (L.bottleRows - 1) * 0.5) * pitchZ;
    for (let col = 0; col < countInRow; col++) {
      bottleIdx += 1;
      const bx = (col - (countInRow - 1) * 0.5) * pitchX;
      const by = L.bottleTableTopY - 0.004 * S;
      const bSoda = makeMesh(`bottle_liquid_${bottleIdx}`, liquidGeo, sodaMats[(bottleIdx - 1) % 3]);
      bSoda.position.set(bx, by, bz);
      animGroup.add(bSoda);

      const bGlass = makeMesh(`bottle_glass_${bottleIdx}`, bottleGeo, matGlass);
      bGlass.position.set(bx, by, bz);
      animGroup.add(bGlass);

      const bCap = makeMesh(`bottle_cap_${bottleIdx}`, capGeo, matBrass);
      bCap.position.set(bx, by + L.bottleH + 0.005 * S, bz);
      animGroup.add(bCap);

      if (row === L.bottleRows - 1 && col === Math.floor(countInRow * 0.5)) {
        heroBottlePos = [bx, by, bz];
      }
      if (row === 0 && col === 0) {
        heroBottlePos2 = [bx, by, bz];
      }
    }
  }
  bottleGeo.dispose();
  liquidGeo.dispose();
  capGeo.dispose();

  // 8. Tossing Rings (Looped on Bottle Necks + Stacked on Player Counter + Coin Dish)
  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rRingTube, 10, 18);
  const ringMats = [matRingA, matRingB, matRingC];

  const ringedHero1 = markNamedPart(makeMesh('tossed_ring_win_1', ringGeo, matRingA));
  ringedHero1.position.set(heroBottlePos[0], heroBottlePos[1] + L.bottleH * 0.64, heroBottlePos[2]);
  ringedHero1.rotation.set(Math.PI * 0.5 + 0.22, 0, 0.14);
  animGroup.add(ringedHero1);

  const ringedHero2 = makeMesh('tossed_ring_win_2', ringGeo, matRingC);
  ringedHero2.position.set(heroBottlePos2[0], heroBottlePos2[1] + L.bottleH * 0.62, heroBottlePos2[2]);
  ringedHero2.rotation.set(Math.PI * 0.5 - 0.18, 0, -0.16);
  animGroup.add(ringedHero2);

  const stackX = -L.stallW * 0.30;
  const stackZ = L.counterCenterZ + 0.03 * S;
  for (let ri = 0; ri < 4; ri++) {
    const rMesh = makeMesh(`counter_ring_stack_${ri + 1}`, ringGeo, ringMats[ri % 3]);
    rMesh.rotation.set(Math.PI * 0.5, 0, ri * 0.45);
    rMesh.position.set(
      stackX + (rand() - 0.5) * 0.012 * S,
      L.counterTopY + L.rRingTube * (1 + ri * 1.85) - 0.004 * S,
      stackZ + (rand() - 0.5) * 0.012 * S
    );
    animGroup.add(rMesh);
  }

  const strayRing = makeMesh('counter_ring_ready', ringGeo, matRingB);
  strayRing.rotation.set(Math.PI * 0.5, 0, 0.35);
  strayRing.position.set(stackX + L.rRing * 2.35, L.counterTopY + L.rRingTube - 0.003 * S, stackZ + 0.04 * S);
  animGroup.add(strayRing);

  const dishProfile = [
    [0, 0], [0.065 * S, 0], [0.088 * S, 0.022 * S], [0.082 * S, 0.032 * S], [0.056 * S, 0.012 * S], [0, 0.012 * S]
  ];
  const dishGeo = makeLatheProfile(dishProfile, 14);
  const coinDish = markNamedPart(makeMesh('counter_coin_dish', dishGeo, matBrass));
  coinDish.position.set(L.stallW * 0.31, L.counterTopY - 0.004 * S, L.counterCenterZ + 0.02 * S);
  animGroup.add(coinDish);
  dishGeo.dispose();

  // 9. Optional Back Prize Shelf + Vinyl Prizes + Festive Pennant Bunting
  if (hasPrizeShelf) {
    const shelfW = L.stallW * 0.76;
    const shelfY = L.floorY + 1.56 * S;
    const shelfZ = L.backWallZ + L.backWallThick * 0.5 + 0.14 * S;
    const shelfGeo = makeRoundedBox(shelfW, 0.045 * S, 0.26 * S, 0.01 * S, 2, smooth);
    const shelfMesh = markNamedPart(makeMesh('prize_back_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, shelfY, shelfZ);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * shelfW * 0.38, shelfY - 0.20 * S, L.backWallZ + L.backWallThick * 0.5],
        [sx * shelfW * 0.38, shelfY - 0.015 * S, shelfZ + 0.08 * S],
        0.018 * S, matIron, { embed: 0.02 * S, parent: animGroup }
      );
    }

    const trophyProfile = [
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.025 * S], [0.022 * S, 0.055 * S],
      [0.024 * S, 0.11 * S], [0.078 * S, 0.16 * S], [0.092 * S, 0.25 * S],
      [0.074 * S, 0.25 * S], [0.056 * S, 0.16 * S], [0, 0.15 * S]
    ];
    const trophyGeo = makeLatheProfile(trophyProfile, 14);
    const trophy = markNamedPart(makeMesh('prize_gold_trophy', trophyGeo, matBrass));
    trophy.position.set(0, shelfY + 0.02 * S, shelfZ);
    animGroup.add(trophy);
    trophyGeo.dispose();

    const plushX = -shelfW * 0.30;
    const plushBodyGeo = makeSmoothBlob(0.088 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.9, seed: 11 });
    const plushHeadGeo = makeSmoothBlob(0.075 * S, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.05, scaleY: 0.96, scaleZ: 0.98, seed: 19 });
    const plushEarGeo = new THREE.SphereGeometry(0.028 * S, 8, 8);
    const plushBody = markNamedPart(makeMesh('prize_plush_body', plushBodyGeo, matPlush));
    plushBody.position.set(plushX, shelfY + 0.105 * S, shelfZ);
    animGroup.add(plushBody);
    const plushHead = makeMesh('prize_plush_head', plushHeadGeo, matPlush);
    plushHead.position.set(plushX, shelfY + 0.235 * S, shelfZ + 0.01 * S);
    animGroup.add(plushHead);
    for (const ex of [-1, 1]) {
      const ear = makeMesh(`prize_plush_ear_${ex > 0 ? 'l' : 'r'}`, plushEarGeo, matDarkWood);
      ear.position.set(plushX + ex * 0.056 * S, shelfY + 0.295 * S, shelfZ + 0.005 * S);
      animGroup.add(ear);
    }
    plushBodyGeo.dispose();
    plushHeadGeo.dispose();
    plushEarGeo.dispose();

    const giftBoxGeo = makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.016 * S, 2, smooth);
    const giftBox = markNamedPart(makeMesh('prize_gift_box', giftBoxGeo, matStripeA));
    giftBox.position.set(shelfW * 0.30, shelfY + 0.10 * S, shelfZ);
    giftBox.rotation.y = -0.22;
    animGroup.add(giftBox);
    giftBoxGeo.dispose();

    const ribbonGeo = makeRoundedBox(0.192 * S, 0.172 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    const giftRibbon = makeMesh('prize_gift_ribbon', ribbonGeo, matBrass);
    giftRibbon.position.set(shelfW * 0.30, shelfY + 0.10 * S, shelfZ);
    giftRibbon.rotation.y = -0.22;
    animGroup.add(giftRibbon);
    ribbonGeo.dispose();

    const flagPts = [[-0.065 * S, 0], [0.065 * S, 0], [0, -0.13 * S]];
    const flagGeo = makeBeveledExtrude(flagPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
    const flagCount = 6;
    for (let fi = 0; fi < flagCount; fi++) {
      const u = (fi + 0.5) / flagCount;
      const fx = -L.stallW * 0.42 + u * L.stallW * 0.84;
      const sagY = Math.sin(u * Math.PI) * 0.11 * S;
      const flag = makeMesh(`bunting_flag_${fi + 1}`, flagGeo, ringMats[fi % 3]);
      flag.position.set(fx, L.eaveY - 0.14 * S - sagY, postFrontZ - 0.08 * S);
      animGroup.add(flag);
    }
    flagGeo.dispose();
  }

  // 10. Hero Asymmetry: Left Hanging Price Placard + Right Ring Peg Rack & Hanging Lantern
  const signBracketX = postX + 0.02 * S;
  const signY = L.eaveY - 0.46 * S;
  makeStrutBetween(
    'price_sign_arm',
    [signBracketX, signY + 0.18 * S, postFrontZ - 0.02 * S],
    [signBracketX + 0.40 * S, signY + 0.18 * S, postFrontZ - 0.02 * S],
    0.020 * S, matIron, { embed: 0.025 * S, parent: animGroup }
  );
  makeStrutBetween(
    'price_sign_chain_1',
    [signBracketX + 0.12 * S, signY + 0.18 * S, postFrontZ - 0.02 * S],
    [signBracketX + 0.12 * S, signY + 0.05 * S, postFrontZ - 0.02 * S],
    0.008 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );
  makeStrutBetween(
    'price_sign_chain_2',
    [signBracketX + 0.34 * S, signY + 0.18 * S, postFrontZ - 0.02 * S],
    [signBracketX + 0.34 * S, signY + 0.05 * S, postFrontZ - 0.02 * S],
    0.008 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );

  const priceBoardGeo = makeRoundedBox(0.32 * S, 0.22 * S, 0.032 * S, 0.010 * S, 1, 2.8);
  const priceBoard = markNamedPart(makeMesh('side_price_placard', priceBoardGeo, matDarkWood));
  priceBoard.position.set(signBracketX + 0.23 * S, signY - 0.05 * S, postFrontZ - 0.02 * S);
  animGroup.add(priceBoard);
  priceBoardGeo.dispose();

  const matPriceDecal = makeCanvasDecal('mat_price_placard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232B2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF5E1';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3 RINGS', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('1 COIN', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 176, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('price_placard_front', priceBoard, matPriceDecal, [0.27 * S, 0.17 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Right-side hanging carnival lantern + peg rack with spare rings
  const lanternX = -postX - 0.26 * S;
  const lanternTopY = L.eaveY - 0.22 * S;
  makeStrutBetween(
    'lantern_hook_arm',
    [-postX, lanternTopY + 0.06 * S, postFrontZ - 0.02 * S],
    [lanternX, lanternTopY + 0.06 * S, postFrontZ - 0.02 * S],
    0.018 * S, matIron, { embed: 0.025 * S, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_drop_chain',
    [lanternX, lanternTopY + 0.06 * S, postFrontZ - 0.02 * S],
    [lanternX, lanternTopY - 0.06 * S, postFrontZ - 0.02 * S],
    0.009 * S, matIron, { embed: 0.015 * S, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.075 * S, 0.045 * S], [0.032 * S, 0.08 * S], [0, 0.08 * S]
  ], 12);
  const lanternCap = makeMesh('side_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternTopY - 0.12 * S, postFrontZ - 0.02 * S);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlobeGeo = new THREE.SphereGeometry(0.076 * S, 12, 10);
  const lanternGlobe = markNamedPart(makeMesh('side_lantern_globe', lanternGlobeGeo, matBulb, false));
  lanternGlobe.position.set(lanternX, lanternTopY - 0.19 * S, postFrontZ - 0.02 * S);
  animGroup.add(lanternGlobe);
  lanternGlobeGeo.dispose();

  const pegY = L.counterTopY + 0.36 * S;
  makeStrutBetween(
    'side_ring_peg',
    [-postX, pegY, postFrontZ - 0.02 * S],
    [-postX - 0.14 * S, pegY + 0.03 * S, postFrontZ - 0.02 * S],
    0.014 * S, matBrass, { embed: 0.02 * S, parent: animGroup }
  );
  for (let pi = 0; pi < 2; pi++) {
    const hungRing = makeMesh(`side_hung_ring_${pi + 1}`, ringGeo, ringMats[(pi + 1) % 3]);
    hungRing.position.set(-postX - (0.06 + pi * 0.042) * S, pegY - L.rRing * 0.72, postFrontZ - 0.02 * S);
    hungRing.rotation.set(0, Math.PI * 0.5, 0.12);
    animGroup.add(hungRing);
  }
  ringGeo.dispose();

  // 11. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.counterTopY, L.counterCenterZ + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.stallW * 0.31, L.counterTopY + 0.03 * S, L.counterCenterZ + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.eaveY + L.roofPeakH + 0.088 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, frontSkirt, counterTop], {
    name: 'col_stall_counter',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_stall_backwall',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.floorY + backWallH * 0.5, L.backWallZ],
    halfExtents: [L.stallW * 0.5, backWallH * 0.5, L.backWallThick * 0.75],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stall_roof',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.eaveY + L.roofPeakH * 0.5, 0],
    halfExtents: [L.roofW * 0.5, L.roofPeakH * 0.55, L.roofD * 0.5],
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