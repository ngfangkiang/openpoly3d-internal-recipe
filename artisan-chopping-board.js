// Asset: artisan_chopping_board | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Vinyl Chibi Culinary Prop

export const meta = {
  id: 'artisan_chopping_board',
  name: 'Artisan Chopping Board',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prep_prop', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['food', 'kitchen', 'chopping_board', 'cutting_board', 'knife', 'culinary', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the chopping board',
    top_stack: 'Main cutting deck center for placing additional food items or utensils'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'golden_bamboo', 'rustic_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardLength: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    hasChefKnife: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFreshProduce: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chef Prep Walnut Board',
      values: { colorway: 'warm_walnut', accentColor: '', boardLength: 0.48, hasChefKnife: true, hasFreshProduce: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Bamboo Board',
      values: { colorway: 'golden_bamboo', accentColor: '', boardLength: 0.38, hasChefKnife: false, hasFreshProduce: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Olive Butcher Block',
      values: { colorway: 'rustic_olive', accentColor: '', boardLength: 0.60, hasChefKnife: true, hasFreshProduce: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearthlit Night Prep Board',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', boardLength: 0.50, hasChefKnife: true, hasFreshProduce: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bamboo Board & Chef Knife',
      values: { colorway: 'golden_bamboo', accentColor: '#3B8C5A', boardLength: 0.44, hasChefKnife: true, hasFreshProduce: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'forged_chef_knife_block',
    'ceramic_spice_mortar',
    'rustic_sourdough_loaf',
    'glazed_herb_oil_cruet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'golden_bamboo', 'rustic_olive'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardLength = clamp(options.boardLength, 0.38, 0.60, 0.48);
  const hasChefKnife = options.hasChefKnife !== undefined ? Boolean(options.hasChefKnife) : true;
  const hasFreshProduce = options.hasFreshProduce !== undefined ? Boolean(options.hasFreshProduce) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardLength, hasChefKnife, hasFreshProduce, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_walnut:   { woodMain: '#8A5630', woodDeck: '#A66D42', batten: '#5C381E', hardware: '#D4A24C', leather: '#5A3620', ceramic: '#F4ECE1', oil: '#E8A828' },
    golden_bamboo: { woodMain: '#C79B58', woodDeck: '#D8B170', batten: '#8C6232', hardware: '#C49A45', leather: '#6B4226', ceramic: '#EEF2EC', oil: '#D99B26' },
    rustic_olive:  { woodMain: '#9B7042', woodDeck: '#B88954', batten: '#644424', hardware: '#BFA054', leather: '#4D2E1B', ceramic: '#F5EFE4', oil: '#F2AE30' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.oil);

  const S = scaleVal;
  const footH = 0.014 * S;
  const boardW = boardLength * S;
  const boardH = 0.036 * S;
  const boardD = Math.max(0.26 * S, boardW * 0.64);
  const rimBorder = 0.018 * S;
  const grooveGap = 0.013 * S;
  const grooveDepth = 0.008 * S;
  const islandW = boardW - (rimBorder + grooveGap) * 2;
  const islandD = boardD - (rimBorder + grooveGap) * 2;
  const islandH = grooveDepth + 0.003 * S;
  const deckY = footH + boardH;
  const handleLen = 0.115 * S;
  const handleW = 0.072 * S;
  const rHole = 0.015 * S;
  const rFoot = 0.020 * S;
  const rBowl = 0.044 * S;
  const rTomato = 0.036 * S;
  const rCarrot = 0.017 * S;

  const L = strictLayout({
    S, footH, boardW, boardH, boardD, rimBorder, grooveGap, grooveDepth,
    islandW, islandD, islandH, deckY, handleLen, handleW,
    rHole, rFoot, rBowl, rTomato, rCarrot
  });

  const matWoodMain = makeMat('mat_board_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matWoodDeck = makeMat('mat_board_wood_deck', 'wood_natural', { color: pal.woodDeck, roughness: 0.68, metalness: 0.02, weathering: roleProfile.weatheringPreset });
  const matBatten = makeMat('mat_board_batten', 'wood_natural', { color: pal.batten, roughness: 0.78, metalness: 0.02 });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', { color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', { color: '#C2CCD6', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92 });
  const matKnifeGrip = makeMat('mat_knife_grip', 'secondary_trim', { color: '#2F2722', roughness: 0.66, metalness: 0.04 });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', { color: '#32363C', roughness: 0.88, metalness: 0.0, microKind: 'rubber' });
  const matLeather = makeMat('mat_board_leather', 'cloth_accent', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
  const matCeramic = makeMat('mat_bowl_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.16, metalness: 0.04 });
  const matTomato = makeMat('mat_produce_tomato', 'organic_skin', { color: '#D93829', roughness: 0.16, metalness: 0.02 });
  const matTomatoFlesh = makeMat('mat_produce_tomato_flesh', 'organic_skin', { color: '#EE5D48', roughness: 0.14, metalness: 0.02 });
  const matCarrot = makeMat('mat_produce_carrot', 'organic_skin', { color: '#E86F24', roughness: 0.54, metalness: 0.0 });
  const matHerb = makeMat('mat_produce_herb', 'organic_skin', { color: '#3E8E41', roughness: 0.64, metalness: 0.0 });
  const matOilGlow = makeMat('mat_herb_oil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.oil);
    if (matByName.mat_board_wood_main) matByName.mat_board_wood_main.color.set(p.woodMain);
    if (matByName.mat_board_wood_deck) matByName.mat_board_wood_deck.color.set(p.woodDeck);
    if (matByName.mat_board_batten) matByName.mat_board_batten.color.set(p.batten);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.hardware);
    if (matByName.mat_board_leather) matByName.mat_board_leather.color.set(p.leather);
    if (matByName.mat_bowl_ceramic) matByName.mat_bowl_ceramic.color.set(p.ceramic);
    if (matByName.mat_herb_oil_glow) {
      matByName.mat_herb_oil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_herb_oil_glow, gHex, 0.06);
      setNightEmissive(matByName.mat_herb_oil_glow, gHex, 1.15);
    }
  });

  // 1. Primary Butcher-Block Frame with Carved Juice Groove Cavity
  const slabGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.rimBorder, L.grooveDepth, 0.006 * S, { upAxis: '+y' });
  const slabMesh = markNamedPart(makeMesh('board_main_slab', slabGeo, matWoodMain));
  slabMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // Raised Inner Cutting Island (creates true 3D perimeter juice groove with zero Z-fighting)
  const islandGeo = makeRoundedBox(L.islandW, L.islandH, L.islandD, 0.004 * S, 2, 2.35);
  const islandMesh = markNamedPart(makeMesh('board_inner_island', islandGeo, matWoodDeck));
  islandMesh.position.set(0, L.deckY - L.islandH * 0.5, 0);
  animGroup.add(islandMesh);
  islandGeo.dispose();

  // 2. Sculpted Left Paddle Handle with Hanging Hole, Brass Grommet & Leather Loop
  const holeCx = -L.handleLen * 0.62;
  const holePts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    holePts.push([holeCx + Math.cos(a) * L.rHole, Math.sin(a) * L.rHole]);
  }
  const paddlePts = [
    [0.022 * S, -L.handleW * 0.56],
    [-L.handleLen * 0.45, -L.handleW * 0.44],
    [-L.handleLen * 0.88, -L.handleW * 0.48],
    [-L.handleLen, 0],
    [-L.handleLen * 0.88, L.handleW * 0.48],
    [-L.handleLen * 0.45, L.handleW * 0.44],
    [0.022 * S, L.handleW * 0.56]
  ];
  const paddleH = L.boardH * 0.72;
  const paddleGeo = makeBeveledExtrude(paddlePts, paddleH, 0.005 * S, {
    axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 4, bevelSegments: 2, holes: [holePts]
  });
  const paddleMesh = markNamedPart(makeMesh('board_paddle_handle', paddleGeo, matWoodMain));
  paddleMesh.position.set(-L.boardW * 0.5, L.footH + L.boardH * 0.54, 0);
  animGroup.add(paddleMesh);
  paddleGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHole * 0.86, -paddleH * 0.56], [L.rHole * 1.28, -paddleH * 0.56],
    [L.rHole * 1.32, 0], [L.rHole * 1.28, paddleH * 0.56], [L.rHole * 0.86, paddleH * 0.56],
    [L.rHole * 0.82, 0], [L.rHole * 0.86, -paddleH * 0.56]
  ], 16));
  const grommetMesh = markNamedPart(makeMesh('handle_grommet', grommetGeo, matBrass));
  grommetMesh.position.set(-L.boardW * 0.5 + holeCx, L.footH + L.boardH * 0.54, 0);
  animGroup.add(grommetMesh);
  grommetGeo.dispose();

  const loopBaseX = -L.boardW * 0.5 + holeCx;
  const loopY = L.footH + L.boardH * 0.54;
  const loopPts = [
    [loopBaseX - L.rHole * 0.6, loopY + paddleH * 0.25, 0],
    [loopBaseX - 0.042 * S, loopY + 0.008 * S, 0.016 * S],
    [loopBaseX - 0.068 * S, L.footH + 0.008 * S, 0.006 * S],
    [loopBaseX - 0.068 * S, L.footH + 0.008 * S, -0.014 * S],
    [loopBaseX - 0.040 * S, loopY - 0.006 * S, -0.016 * S],
    [loopBaseX - L.rHole * 0.6, loopY - paddleH * 0.25, 0]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 16, 6, { profile: 'strap', aspect: 1.6, normalHint: [0, 1, 0] });
  animGroup.add(markNamedPart(makeMesh('handle_leather_loop', loopGeo, matLeather)));
  loopGeo.dispose();

  // Subtle Engraved Brass Hearth Emblem on Handle Neck (carries localized nightEmissive accent)
  const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.012 * S, 0.0045 * S], [0.008 * S, 0.0065 * S], [0, 0.0065 * S]
  ], 12));
  const emblemMesh = makeMesh('handle_crest_medallion', emblemGeo, matOilGlow, false);
  emblemMesh.position.set(-L.boardW * 0.5 - L.handleLen * 0.24, L.footH + L.boardH * 0.54 + paddleH * 0.5, 0);
  animGroup.add(emblemMesh);
  emblemGeo.dispose();

  // 3. Secondary Hardware: End-Grain Batten, Side Brass Lift Bar, Rim Rivets & Non-Slip Feet
  const battenGeo = makeRoundedBox(0.016 * S, L.boardH * 0.82, L.boardD * 0.86, 0.004 * S, 1, 2.5);
  const battenR = markNamedPart(makeMesh('board_batten_r', battenGeo, matBatten));
  battenR.position.set(L.boardW * 0.5 + 0.004 * S, L.footH + L.boardH * 0.5, 0);
  animGroup.add(battenR);
  battenGeo.dispose();

  const gripBarPts = [
    [L.boardW * 0.5 + 0.006 * S, L.footH + L.boardH * 0.52, -0.055 * S],
    [L.boardW * 0.5 + 0.032 * S, L.footH + L.boardH * 0.52, -0.048 * S],
    [L.boardW * 0.5 + 0.036 * S, L.footH + L.boardH * 0.52, 0],
    [L.boardW * 0.5 + 0.032 * S, L.footH + L.boardH * 0.52, 0.048 * S],
    [L.boardW * 0.5 + 0.006 * S, L.footH + L.boardH * 0.52, 0.055 * S]
  ];
  const gripBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(gripBarPts, 0.0062 * S, 14, 8));
  animGroup.add(markNamedPart(makeMesh('board_side_grip_r', gripBarGeo, matBrass)));
  gripBarGeo.dispose();

  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  for (const [mIdx, mz] of [[-0.055 * S], [0.055 * S]].map((v, i) => [i + 1, v[0]])) {
    const mnt = makeMesh(`grip_mount_${mIdx}`, mountGeo, matBrass);
    mnt.position.set(L.boardW * 0.5 + 0.010 * S, L.footH + L.boardH * 0.52, mz);
    animGroup.add(mnt);
  }
  mountGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.82, 0], [L.rFoot, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 12);
  const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  let cornerIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      cornerIdx += 1;
      const foot = makeMesh(`board_foot_${cornerIdx}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.5 - 0.042 * S), 0, sz * (L.boardD * 0.5 - 0.038 * S));
      animGroup.add(foot);

      const rivet = makeMesh(`board_rim_rivet_${cornerIdx}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 - L.rimBorder * 0.52), L.deckY - 0.001 * S, sz * (L.boardD * 0.5 - L.rimBorder * 0.52));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  rivetGeo.dispose();

  // Wood-Burned Artisan Brand Mark Decal on Front-Right Rim Corner
  const matBrandDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A2B14';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#4A2B14';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('board_brand_decal', islandMesh, matBrandDecal, [0.088 * S, 0.033 * S], {
    face: '+y',
    offsetUV: [L.islandW * 0.34, -L.islandD * 0.38],
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  // 4. Optional Structure A: Sculpted Chef's Knife (Analytically Contained Inside Cutting Island)
  if (hasChefKnife) {
    const knifeGroup = makeGroup('chef_knife_group');
    const knifeTotalLen = Math.min(0.24 * S, L.islandW * 0.74);
    const bladeLen = knifeTotalLen * 0.62;
    const gripLen = knifeTotalLen * 0.38;
    const bladeW = 0.044 * S;
    const bladeThick = 0.0045 * S;

    const bladePts = [
      [0, -bladeW * 0.36],
      [bladeLen * 0.45, -bladeW * 0.38],
      [bladeLen * 0.82, -bladeW * 0.24],
      [bladeLen, bladeW * 0.14],
      [bladeLen * 0.65, bladeW * 0.30],
      [0, bladeW * 0.32]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, bladeThick, 0.0014 * S, {
      axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('knife_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, bladeThick * 0.5 + 0.001 * S, 0);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const bolster = makeMesh('knife_bolster', bolsterGeo, matSteel);
    bolster.position.set(-0.006 * S, 0.008 * S, 0.006 * S);
    knifeGroup.add(bolster);
    bolsterGeo.dispose();

    const gripGeo = makeRoundedBox(gripLen, 0.017 * S, 0.022 * S, 0.006 * S, 2, 2.3);
    const gripMesh = markNamedPart(makeMesh('knife_handle', gripGeo, matKnifeGrip));
    gripMesh.position.set(-gripLen * 0.5 - 0.010 * S, 0.0085 * S, 0.006 * S);
    knifeGroup.add(gripMesh);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.016 * S, 0.021 * S, 0.003 * S, 1, 2.4));
    const pommel = makeMesh('knife_pommel_cap', pommelGeo, matBrass);
    pommel.position.set(-gripLen - 0.011 * S, 0.0085 * S, 0.006 * S);
    knifeGroup.add(pommel);
    pommelGeo.dispose();

    const kRivetGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.019 * S, 8);
    for (let i = 0; i < 3; i++) {
      const rv = makeMesh(`knife_rivet_${i + 1}`, kRivetGeo, matBrass);
      rv.position.set(-0.026 * S - i * (gripLen * 0.28), 0.0085 * S, 0.006 * S);
      knifeGroup.add(rv);
    }
    kRivetGeo.dispose();

    // Place knife cleanly in front-right zone so rotated endpoints stay strictly inside island bounds
    knifeGroup.position.set(L.islandW * 0.04, L.deckY, L.islandD * 0.24);
    knifeGroup.rotation.y = 0.14;
    animGroup.add(knifeGroup);
  }

  // 5. Optional Structure B: Fresh Culinary Produce & Glazed Ceramic Herb-Oil Bowl
  if (hasFreshProduce) {
    // Zone 1 (Back-Left): Whole Tomato + Calyx + Two Sliced Rounds
    const tomX = -L.islandW * 0.30;
    const tomZ = -L.islandD * 0.22;
    const tomGeo = makeSmoothBlob(L.rTomato, { wSeg: 14, hSeg: 10, amp: 0.05, freq: 3.0, scaleX: 1.06, scaleY: 0.78, scaleZ: 1.04, seed: 11 });
    const tomMesh = markNamedPart(makeMesh('tomato_whole', tomGeo, matTomato));
    tomMesh.position.set(tomX, L.deckY + L.rTomato * 0.72, tomZ);
    tomMesh.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
    animGroup.add(tomMesh);
    tomGeo.dispose();

    const calyxPts = [];
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rad = (i % 2 === 0 ? 0.019 : 0.007) * S;
      calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const calyxGeo = makeBeveledExtrude(calyxPts, 0.004 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 });
    const calyx = makeMesh('tomato_calyx', calyxGeo, matHerb);
    calyx.position.set(tomX, L.deckY + L.rTomato * 1.48, tomZ);
    animGroup.add(calyx);
    calyxGeo.dispose();

    const sliceGeo = makeLatheProfile([
      [0, 0], [L.rTomato * 0.76, 0], [L.rTomato * 0.80, 0.005 * S], [L.rTomato * 0.76, 0.010 * S], [0, 0.010 * S]
    ], 14);
    for (const [si, sx, sz] of [
      [1, tomX + L.rTomato * 1.65, tomZ + 0.012 * S],
      [2, tomX + L.rTomato * 2.55, tomZ - 0.022 * S]
    ]) {
      const sl = makeMesh(`tomato_slice_${si}`, sliceGeo, matTomatoFlesh);
      sl.position.set(sx, L.deckY, sz);
      sl.rotation.y = rand() * Math.PI;
      animGroup.add(sl);
    }
    sliceGeo.dispose();

    // Zone 2 (Front-Left): Tapered Carrot + 3 Chopped Medallions
    const carX = -L.islandW * 0.28;
    const carZ = L.islandD * 0.16;
    const carrotLen = 0.095 * S;
    const carrotGeo = makeLatheProfile([
      [0, 0], [L.rCarrot * 0.92, 0.005 * S], [L.rCarrot, 0.018 * S],
      [L.rCarrot * 0.72, carrotLen * 0.65], [L.rCarrot * 0.26, carrotLen], [0, carrotLen]
    ], 12);
    const carrotMesh = markNamedPart(makeMesh('carrot_body', carrotGeo, matCarrot));
    carrotMesh.rotation.z = -Math.PI * 0.5;
    carrotMesh.rotation.y = -0.22;
    carrotMesh.position.set(carX - carrotLen * 0.45, L.deckY + L.rCarrot * 0.86, carZ);
    animGroup.add(carrotMesh);
    carrotGeo.dispose();

    const coinGeo = makeLatheProfile([
      [0, 0], [L.rCarrot * 0.82, 0], [L.rCarrot * 0.86, 0.005 * S], [L.rCarrot * 0.82, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (const [ci, cx, cz] of [
      [1, carX + carrotLen * 0.66, carZ + 0.014 * S],
      [2, carX + carrotLen * 0.92, carZ - 0.008 * S],
      [3, carX + carrotLen * 1.06, carZ + 0.024 * S]
    ]) {
      const coin = makeMesh(`carrot_coin_${ci}`, coinGeo, matCarrot);
      coin.position.set(cx, L.deckY, cz);
      coin.rotation.y = rand() * Math.PI;
      animGroup.add(coin);
    }
    coinGeo.dispose();

    // Zone 3 (Back-Right): Glazed Ceramic Dipping Bowl with Golden Herb Oil + Fresh Herb Sprig
    const bowlX = L.islandW * 0.28;
    const bowlZ = -L.islandD * 0.16;
    const bowlH = 0.036 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [L.rBowl * 0.64, 0], [L.rBowl, bowlH * 0.68], [L.rBowl * 0.96, bowlH],
      [L.rBowl * 0.82, bowlH], [L.rBowl * 0.74, bowlH * 0.34], [0, bowlH * 0.26]
    ], 18);
    const bowlMesh = markNamedPart(makeMesh('pinch_bowl', bowlGeo, matCeramic));
    bowlMesh.position.set(bowlX, L.deckY, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const oilGeo = makeLatheProfile([
      [0, bowlH * 0.32], [L.rBowl * 0.72, bowlH * 0.34], [L.rBowl * 0.78, bowlH * 0.72], [0, bowlH * 0.72]
    ], 16);
    const oilMesh = markNamedPart(makeMesh('pinch_bowl_oil', oilGeo, matOilGlow, false));
    oilMesh.position.set(bowlX, L.deckY, bowlZ);
    animGroup.add(oilMesh);
    oilGeo.dispose();

    const stemX = bowlX - L.rBowl * 1.48;
    const stemZ = bowlZ + 0.018 * S;
    const stemGeo = makeTaperedTube([
      [stemX - 0.024 * S, L.deckY + 0.004 * S, stemZ + 0.018 * S],
      [stemX, L.deckY + 0.008 * S, stemZ],
      [stemX + 0.022 * S, L.deckY + 0.005 * S, stemZ - 0.022 * S]
    ], [0.0028 * S, 0.0022 * S, 0.0014 * S], 10, 6);
    animGroup.add(makeMesh('herb_stem', stemGeo, matHerb));
    stemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.45, scaleY: 0.32, scaleZ: 0.72, seed: 23 });
    for (const [li, lx, lz, ry] of [
      [1, stemX - 0.012 * S, stemZ + 0.006 * S, 0.6],
      [2, stemX + 0.006 * S, stemZ + 0.008 * S, -0.5],
      [3, stemX + 0.004 * S, stemZ - 0.012 * S, 0.8],
      [4, stemX + 0.018 * S, stemZ - 0.020 * S, -0.3]
    ]) {
      const lf = makeMesh(`herb_leaf_${li}`, leafGeo, matHerb);
      lf.position.set(lx, L.deckY + 0.006 * S, lz);
      lf.rotation.set((rand() - 0.5) * 0.14, ry, (rand() - 0.5) * 0.14);
      animGroup.add(lf);
    }
    leafGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.boardH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chopping_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}