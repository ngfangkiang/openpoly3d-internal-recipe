// Asset: wooden_hunter_quest_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wooden Hunter's Guild Quest & Bounty Notice Board with flared shingle roof, pinned notices, hunter dagger, antler crest, and swaying iron lantern.

export const meta = {
  id: 'wooden_hunter_quest_board',
  name: 'Wooden Hunter Quest Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'quest_hub', 'world_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['hunter', 'quest', 'bounty', 'board', 'wooden', 'guild', 'signage', 'medieval', 'fantasy', 'tavern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left side of front wooden ledger shelf for inkwells, scrolls, or small props',
    slot_2: 'Right side of front wooden ledger shelf for pouches, lanterns, or bounty tokens',
    top_stack: 'Top center of roof ridge for quest status signifiers or perched birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_ranger',
      options: ['oak_ranger', 'pine_frontier', 'dark_ironwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.05,
      step: 0.05
    },
    noticeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasLantern: {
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
      label: 'Oak Ranger Guild Board',
      values: { colorway: 'oak_ranger', accentColor: '', boardWidth: 1.65, noticeCount: 5, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frontier Post',
      values: { colorway: 'pine_frontier', accentColor: '', boardWidth: 1.35, noticeCount: 3, hasLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ironwood Bounty Hall',
      values: { colorway: 'dark_ironwood', accentColor: '', boardWidth: 2.05, noticeCount: 7, hasLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Moonlit Hunter Vigil',
      values: { colorway: 'dark_ironwood', accentColor: '#FF9E2C', boardWidth: 1.70, noticeCount: 6, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Day Outpost Board',
      values: { colorway: 'pine_frontier', accentColor: '#3B8C5A', boardWidth: 1.85, noticeCount: 4, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_iron_lantern_post',
    'wooden_bounty_barrel_cluster',
    'hunters_guild_weapon_rack',
    'tavern_hanging_wood_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_ranger', 'pine_frontier', 'dark_ironwood'], 'oak_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.35, 2.05, 1.65);
  const noticeCount = clampInt(options.noticeCount, 3, 7, 5);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, noticeCount, hasLantern, nightMode, scale: scaleVal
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
    oak_ranger:    { wood: '#9C6B3F', darkWood: '#6A4424', cork: '#B98E5C', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', wax: '#C93B4B', leather: '#5A3A22', bone: '#EAE0CC', glow: '#FF9E2C' },
    pine_frontier: { wood: '#B6854E', darkWood: '#7D542E', cork: '#C8A06C', stone: '#868D96', iron: '#434B54', brass: '#DEB156', wax: '#B83B3B', leather: '#6B4628', bone: '#F2EAD9', glow: '#FFB347' },
    dark_ironwood: { wood: '#6E4C32', darkWood: '#463020', cork: '#9A744B', stone: '#5F6670', iron: '#2C323B', brass: '#C89844', wax: '#A8283A', leather: '#472D1C', bone: '#DDD2BC', glow: '#FF8C24' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_ranger;
  const glowHex = resolveHex(accentColor, pal.glow);
  const waxHex = resolveHex(accentColor, pal.wax);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.06 * S;
  const boardD = 0.088 * S;
  const borderW = 0.078 * S;
  const recessD = 0.032 * S;
  const postW = 0.118 * S;
  const postD = 0.118 * S;
  const plinthH = 0.19 * S;
  const plinthW = 0.27 * S;
  const plinthD = 0.38 * S;
  const postX = boardW * 0.5 + postW * 0.44;
  const boardBotY = 0.82 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const postBotY = plinthH * 0.65;
  const postTopY = boardTopY + 0.22 * S;
  const postLen = postTopY - postBotY;
  const roofW = boardW + postW * 2 + 0.46 * S;
  const roofD = 0.72 * S;
  const roofPitchH = 0.34 * S;
  const roofThick = 0.064 * S;
  const roofSag = 0.042 * S;
  const roofBaseY = postTopY - 0.035 * S;
  const shelfY = boardBotY - 0.07 * S;
  const shelfD = 0.19 * S;
  const corkFrontZ = boardD * 0.5 - recessD + 0.008 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, boardW, boardH, boardD, borderW, recessD,
    postW, postD, plinthH, plinthW, plinthD, postX,
    boardBotY, boardCenterY, boardTopY, postBotY, postTopY, postLen,
    roofW, roofD, roofPitchH, roofThick, roofSag, roofBaseY,
    shelfY, shelfD, corkFrontZ, smooth, noticeCount
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_parchment', 'cloth_accent', {
    color: '#F3E5C6', roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matParchmentAged = makeMat('mat_parchment_aged', 'cloth_accent', {
    color: '#E6CFA4', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
    color: waxHex, roughness: 0.42, metalness: 0.04
  });
  const matLeather = makeMat('mat_hunter_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matBone = makeMat('mat_antler_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.54, metalness: 0.02, microTexture: true, microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_ranger;
    const gHex = rHex(applied.accentColor, p.glow);
    const wHex = rHex(applied.accentColor, p.wax);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
    if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
    if (matByName.mat_antler_bone) matByName.mat_antler_bone.color.set(p.bone);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.55);
    }
  });

  // ---- Primary: Stone Plinths, Timber Posts, Crossbeams & Knee Braces ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.84));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.068 * S, L.postD + 0.032 * S, 0.010 * S, 1, 2.5));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postLen, L.postD, 0.016 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const postMeshes = [];
  const plinthMeshes = [];

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthMeshes.push(plinth);

    const collar = makeMesh(`post_base_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.024 * S, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBotY + L.postLen * 0.5, 0);
    animGroup.add(post);
    postMeshes.push(post);

    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`collar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(px, L.plinthH + 0.026 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(rMesh);

      makeStrutBetween(
        `foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH - 0.02 * S, sz * (L.plinthD * 0.36)],
        [px, L.plinthH + 0.32 * S, sz * (L.postD * 0.30)],
        [0.026 * S, 0.022 * S],
        matDarkWood,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    makeStrutBetween(
      `inner_knee_brace_${tag}`,
      [px - sx * (L.postW * 0.35), L.boardBotY - 0.34 * S, 0],
      [px - sx * (0.34 * S), L.boardBotY + 0.02 * S, 0],
      [0.032 * S, 0.028 * S],
      matWood,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const bandY = sideIdx === 0 ? L.boardTopY - 0.06 * S : L.boardTopY - 0.06 * S;
    const postStrap = makeMesh(`post_top_strap_${tag}`, collarGeo, matIron);
    postStrap.position.set(px, bandY, 0);
    animGroup.add(postStrap);
  }
  plinthGeo.dispose();
  collarGeo.dispose();
  postGeo.dispose();

  const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW * 0.85, 0.095 * S, 0.105 * S, 0.014 * S, 2, L.smooth));
  const lowerBeam = markNamedPart(makeMesh('lower_crossbeam', lowerBeamGeo, matDarkWood));
  lowerBeam.position.set(0, L.boardBotY - 0.042 * S, 0);
  animGroup.add(lowerBeam);

  const upperBeam = markNamedPart(makeMesh('upper_crossbeam', lowerBeamGeo, matDarkWood));
  upperBeam.position.set(0, L.boardTopY + 0.048 * S, 0);
  animGroup.add(upperBeam);
  lowerBeamGeo.dispose();

  // ---- Primary: Recessed Notice Board + Cork Backing + Rear Structural Bracing ----
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.borderW, L.recessD, 0.012 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('quest_board_panel', boardGeo, matWood));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const corkW = L.boardW - L.borderW * 2 - 0.012 * S;
  const corkH = L.boardH - L.borderW * 2 - 0.012 * S;
  const corkGeo = makeRoundedBox(corkW, corkH, 0.012 * S, 0.004 * S, 1, 2.4);
  const corkMesh = markNamedPart(makeMesh('quest_cork_surface', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, L.corkFrontZ - 0.006 * S);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const brkF = makeMesh(`board_bracket_f_${tag}`, cornerBracketGeo, matIron);
      brkF.position.set(sx * (L.boardW * 0.5 - 0.048 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.048 * S), L.boardD * 0.5 + 0.008 * S);
      animGroup.add(brkF);

      const brkB = makeMesh(`board_bracket_b_${tag}`, cornerBracketGeo, matIron);
      brkB.position.set(sx * (L.boardW * 0.5 - 0.048 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.048 * S), -L.boardD * 0.5 - 0.008 * S);
      animGroup.add(brkB);

      const rvF = makeMesh(`bracket_rivet_f_${tag}`, rivetGeo, matBrass);
      rvF.position.set(sx * (L.boardW * 0.5 - 0.048 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.048 * S), L.boardD * 0.5 + 0.020 * S);
      animGroup.add(rvF);
    }
  }
  cornerBracketGeo.dispose();

  // Back-3/4 craftsmanship: rear horizontal battens, non-coplanar X-braces, and rear guild medallion
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.08 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, 2.4));
  for (const [bIdx, by] of [[1, L.boardCenterY + L.boardH * 0.30], [2, L.boardCenterY - L.boardH * 0.30]]) {
    const batten = makeMesh(`rear_batten_${bIdx}`, battenGeo, matDarkWood);
    batten.position.set(0, by, -L.boardD * 0.5 - 0.014 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const bxSpan = L.boardW * 0.42;
  const bySpan = L.boardH * 0.36;
  makeStrutBetween(
    'rear_x_brace_1',
    [-bxSpan, L.boardCenterY - bySpan, -L.boardD * 0.5 - 0.018 * S],
    [bxSpan, L.boardCenterY + bySpan, -L.boardD * 0.5 - 0.018 * S],
    [0.024 * S, 0.024 * S],
    matWood,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_x_brace_2',
    [bxSpan, L.boardCenterY - bySpan, -L.boardD * 0.5 - 0.034 * S],
    [-bxSpan, L.boardCenterY + bySpan, -L.boardD * 0.5 - 0.034 * S],
    [0.024 * S, 0.024 * S],
    matWood,
    { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
  );

  const rearDiscGeo = makeLatheProfile([
    [0, 0], [0.14 * S, 0], [0.15 * S, 0.014 * S], [0.135 * S, 0.028 * S], [0, 0.032 * S]
  ], 18);
  const rearDisc = markNamedPart(makeMesh('rear_guild_medallion', rearDiscGeo, matDarkWood));
  rearDisc.rotation.x = -Math.PI * 0.5;
  rearDisc.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.044 * S);
  animGroup.add(rearDisc);
  rearDiscGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  const rearBoss = makeMesh('rear_medallion_boss', rearBossGeo, matBrass);
  rearBoss.scale.set(1.0, 1.0, 0.45);
  rearBoss.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.078 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // ---- Secondary: Front Bounty Ledger Shelf & Brackets ----
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.84, 0.044 * S, L.shelfD, 0.010 * S, 2, L.smooth));
  const shelfMesh = markNamedPart(makeMesh('bounty_ledger_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, L.boardD * 0.5 + L.shelfD * 0.46);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.boardW * 0.30);
    makeStrutBetween(
      `shelf_bracket_${tag}`,
      [bx, L.shelfY - 0.14 * S, L.boardD * 0.42],
      [bx, L.shelfY - 0.012 * S, L.boardD * 0.5 + L.shelfD * 0.72],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // ---- Primary: Flared Wooden Shingle Roof Canopy, Gable Trusses & Ridge Finials ----
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('roof_canopy', roofGeo, matDarkWood));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeLocalY = evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'x' });
  const ridgeWorldY = L.roofBaseY + ridgeLocalY + L.roofThick * 0.65;

  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05 * S, 0.068 * S, 0.095 * S, 0.016 * S, 2, L.smooth));
  const ridgeCap = markNamedPart(makeMesh('roof_ridge_cap', ridgeCapGeo, matWood));
  ridgeCap.position.set(0, ridgeWorldY, 0);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const shingleTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.06 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    for (const [rowIdx, zFrac] of [[1, 0.24], [2, 0.44]]) {
      const tz = sz * L.roofD * zFrac;
      const ty = L.roofBaseY + evalFlaredRoofY(0, tz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, { ridgeAxis: 'x' }) + L.roofThick * 0.58;
      const trim = makeMesh(`roof_shingle_course_${sz > 0 ? 'f' : 'b'}_${rowIdx}`, shingleTrimGeo, matWood);
      trim.position.set(0, ty, tz);
      trim.rotation.x = sz * 0.72;
      animGroup.add(trim);
    }
  }
  shingleTrimGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, 0.03 * S], [0.024 * S, 0.06 * S],
    [0.036 * S, 0.11 * S], [0.014 * S, 0.16 * S], [0, 0.20 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.roofW * 0.5 - 0.03 * S);
    const finial = makeMesh(`roof_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(fx, ridgeWorldY + 0.015 * S, 0);
    animGroup.add(finial);

    const gableX = sx * L.postX;
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `gable_rafter_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [gableX, L.postTopY - 0.02 * S, sz * (L.roofD * 0.36)],
        [gableX, ridgeWorldY - 0.04 * S, 0],
        [0.032 * S, 0.028 * S],
        matWood,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  finialGeo.dispose();

  // ---- Secondary: Header Guild Signboard + Hunter Antler & Shield Crest ----
  const headerW = Math.min(L.boardW * 0.74, 1.24 * S);
  const headerH = 0.20 * S;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.042 * S, 0.010 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('guild_header_sign', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.boardTopY + 0.065 * S, L.boardD * 0.5 + 0.042 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText("HUNTER'S GUILD", w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.12 });

  mountSurfaceDecal('guild_header_decal', headerMesh, matHeaderDecal, [headerW * 0.90, headerH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hunter Antler & Buckler Crest mounted above header sign under front gable
  const crestY = L.boardTopY + 0.24 * S;
  const crestZ = L.boardD * 0.5 + 0.048 * S;
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.10 * S, 0.10 * S], [0.10 * S, 0.10 * S],
    [0.095 * S, -0.02 * S], [0, -0.12 * S], [-0.095 * S, -0.02 * S]
  ], 0.032 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  const shieldCrest = markNamedPart(makeMesh('hunter_gable_crest', shieldGeo, matIron));
  shieldCrest.position.set(0, crestY, crestZ);
  animGroup.add(shieldCrest);
  shieldGeo.dispose();

  const crestGem = makeMesh('crest_brass_emblem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matBrass);
  crestGem.scale.set(0.9, 1.2, 0.45);
  crestGem.position.set(0, crestY, crestZ + 0.024 * S);
  animGroup.add(crestGem);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mainAntlerPts = [
      [sx * 0.06 * S, crestY + 0.02 * S, crestZ],
      [sx * 0.16 * S, crestY + 0.08 * S, crestZ + 0.03 * S],
      [sx * 0.26 * S, crestY + 0.18 * S, crestZ + 0.06 * S],
      [sx * 0.30 * S, crestY + 0.28 * S, crestZ + 0.04 * S]
    ];
    const antlerGeo = makeTaperedTube(mainAntlerPts, [0.022 * S, 0.017 * S, 0.012 * S, 0.005 * S], 12, 8);
    const antler = markNamedPart(makeMesh(`hunter_antler_${tag}`, antlerGeo, matBone));
    animGroup.add(antler);
    antlerGeo.dispose();

    const tinePts = [
      [sx * 0.17 * S, crestY + 0.10 * S, crestZ + 0.03 * S],
      [sx * 0.19 * S, crestY + 0.19 * S, crestZ + 0.08 * S],
      [sx * 0.16 * S, crestY + 0.25 * S, crestZ + 0.09 * S]
    ];
    const tineGeo = makeTaperedTube(tinePts, [0.013 * S, 0.009 * S, 0.004 * S], 8, 6);
    const tine = makeMesh(`hunter_antler_tine_${tag}`, tineGeo, matBone);
    animGroup.add(tine);
    tineGeo.dispose();
  }

  // ---- Tertiary: Pinned Quest Parchments, Decals, Wax Seals & Hero Throwing Dagger ----
  const matBountyHero = makeCanvasDecal('mat_bounty_hero_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5C3A21';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#8C2323';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WANTED', w * 0.5, 58, w - 48);
    ctx2d.fillStyle = '#3A281A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 138, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F3E5C6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 - 16, 132, 9, 0, Math.PI * 2);
    ctx2d.arc(w * 0.5 + 16, 132, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4A311D';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('DIRE WYVERN', w * 0.5, 214, w - 44);
    ctx2d.fillStyle = '#B87B1E';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('500 GOLD', w * 0.5, 246, w - 48);
  }, { width: 256, height: 288, roughness: 0.80, metalness: 0.0 });

  const matBountyContract = makeCanvasDecal('mat_bounty_contract_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D3A9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4C2F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3E2716';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('QUEST', w * 0.5, 54, w - 40);
    ctx2d.fillStyle = '#5B4028';
    for (let li = 0; li < 5; li++) {
      ctx2d.fillRect(34, 86 + li * 28, w - 68 - (li % 2) * 26, 10);
    }
    ctx2d.fillStyle = '#A8283A';
    ctx2d.beginPath();
    ctx2d.arc(w - 52, h - 46, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 288, roughness: 0.82, metalness: 0.0 });

  const noticeSlots = [
    { fx: -0.29, fy: 0.20, w: 0.30, h: 0.36, isHero: true,  decal: matBountyHero,     tilt: 0.0,   layer: 0 },
    { fx: 0.02,  fy: 0.21, w: 0.26, h: 0.32, isHero: false, decal: matBountyContract, tilt: 0.0,   layer: 1 },
    { fx: 0.30,  fy: 0.19, w: 0.28, h: 0.34, isHero: false, decal: matBountyContract, tilt: 0.0,   layer: 2 },
    { fx: -0.24, fy: -0.22, w: 0.24, h: 0.28, isHero: false, decal: null,             tilt: -0.05, layer: 1 },
    { fx: 0.18,  fy: -0.23, w: 0.27, h: 0.30, isHero: false, decal: null,             tilt: 0.04,  layer: 2 },
    { fx: -0.02, fy: -0.18, w: 0.22, h: 0.26, isHero: false, decal: null,             tilt: -0.03, layer: 3 },
    { fx: 0.34,  fy: -0.18, w: 0.20, h: 0.24, isHero: false, decal: null,             tilt: 0.06,  layer: 3 }
  ];

  const waxSealGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.015 * S]
  ], 10);

  let daggerAnchorPos = null;
  for (let i = 0; i < L.noticeCount; i++) {
    const slot = noticeSlots[i];
    const pw = slot.w * S;
    const ph = slot.h * S;
    const pThick = 0.007 * S;
    const px = slot.fx * corkW;
    const py = L.boardCenterY + slot.fy * corkH;
    const pz = L.corkFrontZ + pThick * 0.5 + slot.layer * 0.0085 * S;

    const paperGeo = makeRoundedBox(pw, ph, pThick, 0.003 * S, 1, 2.2);
    const paperMat = i % 2 === 0 ? matParchment : matParchmentAged;
    const paperMesh = makeMesh(`quest_notice_${i + 1}`, paperGeo, paperMat);
    paperMesh.position.set(px, py, pz);
    const microTilt = slot.decal ? 0 : slot.tilt + (rand() - 0.5) * 0.03;
    paperMesh.rotation.z = microTilt;
    animGroup.add(paperMesh);
    paperGeo.dispose();

    if (slot.decal) {
      mountSurfaceDecal(`quest_notice_decal_${i + 1}`, paperMesh, slot.decal, [pw * 0.90, ph * 0.90], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }

    if (i === 2) {
      daggerAnchorPos = [px + pw * 0.16, py + ph * 0.28, pz + pThick * 0.5];
    } else {
      const seal = makeMesh(`notice_pin_${i + 1}`, waxSealGeo, i % 2 === 0 ? matWax : matBrass);
      seal.rotation.x = Math.PI * 0.5;
      seal.position.set(px, py + ph * 0.38, pz + pThick * 0.45);
      animGroup.add(seal);
    }
  }
  waxSealGeo.dispose();

  // Hunter's Iron Throwing Dagger pinning the right-hand quest contract
  if (daggerAnchorPos) {
    const [dx, dy, dz] = daggerAnchorPos;
    const daggerGroup = new THREE.Group();
    daggerGroup.name = 'pinned_hunter_dagger';
    daggerGroup.position.set(dx, dy, dz);
    daggerGroup.rotation.set(0.28, -0.22, -0.35);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.016 * S, 0.03 * S], [0.012 * S, 0.12 * S], [-0.012 * S, 0.12 * S], [-0.016 * S, 0.03 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const blade = makeMesh('hunter_dagger_blade', bladeGeo, matIron);
    blade.rotation.x = Math.PI * 0.5;
    blade.position.set(0, 0, -0.025 * S);
    daggerGroup.add(blade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const guard = makeMesh('hunter_dagger_guard', guardGeo, matBrass);
    guard.position.set(0, 0, 0.095 * S);
    daggerGroup.add(guard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.015 * S, 0.045 * S], [0.013 * S, 0.095 * S], [0.020 * S, 0.115 * S], [0, 0.125 * S]
    ], 10);
    const grip = makeMesh('hunter_dagger_grip', gripGeo, matLeather);
    grip.rotation.x = Math.PI * 0.5;
    grip.position.set(0, 0, 0.105 * S);
    daggerGroup.add(grip);
    gripGeo.dispose();

    animGroup.add(daggerGroup);
  }

  // ---- Secondary Hero Asymmetry: Side Leather Scroll Satchel on +X Post ----
  const satchelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.24 * S, 0.13 * S, 0.022 * S, 2, L.smooth, 0.92));
  const satchel = markNamedPart(makeMesh('side_scroll_satchel', satchelGeo, matLeather));
  satchel.position.set(L.postX + L.postW * 0.5 + 0.042 * S, L.boardCenterY - 0.16 * S, 0);
  animGroup.add(satchel);
  satchelGeo.dispose();

  const scrollGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.18 * S], [0, 0.18 * S]
  ], 10);
  const scrollMesh = makeMesh('satchel_rolled_scroll', scrollGeo, matParchment);
  scrollMesh.position.set(L.postX + L.postW * 0.5 + 0.045 * S, L.boardCenterY - 0.06 * S, 0.018 * S);
  scrollMesh.rotation.z = -0.14;
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // ---- Optional Structure: Cantilevered Iron Bracket & Swaying Hunter's Lantern (-X Post) ----
  if (hasLantern) {
    const armY = L.boardTopY - 0.05 * S;
    const armOutX = -L.postX - 0.36 * S;
    const hookX = -L.postX - 0.30 * S;

    makeStrutBetween(
      'lantern_arm_bar',
      [-L.postX + 0.02 * S, armY, 0],
      [armOutX, armY, 0],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_brace',
      [-L.postX + 0.01 * S, armY - 0.26 * S, 0],
      [hookX + 0.04 * S, armY - 0.008 * S, 0],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );

    const scrollCurve = makeTaperedTube([
      [-L.postX - 0.04 * S, armY - 0.12 * S, 0],
      [-L.postX - 0.14 * S, armY - 0.10 * S, 0],
      [-L.postX - 0.19 * S, armY - 0.03 * S, 0],
      [-L.postX - 0.14 * S, armY - 0.015 * S, 0]
    ], [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S], 10, 6);
    const scrollIron = makeMesh('lantern_bracket_scroll', scrollCurve, matIron);
    animGroup.add(scrollIron);
    scrollCurve.dispose();

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [hookX, armY - 0.015 * S, 0], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 2.5, swayHz: 0.65 }
    }));

    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12);
    const topRing = makeMesh('lantern_hang_ring', ringGeo, matIron);
    topRing.position.set(0, -0.024 * S, 0);
    lanternPivot.add(topRing);

    const chainRing = makeMesh('lantern_chain_link', ringGeo, matIron);
    chainRing.rotation.y = Math.PI * 0.5;
    chainRing.position.set(0, -0.062 * S, 0);
    lanternPivot.add(chainRing);
    ringGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.088 * S, 0.022 * S], [0.042 * S, 0.078 * S], [0.024 * S, 0.098 * S], [0, 0.106 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matIron));
    lanternCap.position.set(0, -0.185 * S, 0);
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.012 * S], [0.072 * S, 0.038 * S], [0.085 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const lanternBase = markNamedPart(makeMesh('lantern_base_cup', baseGeo, matIron));
    lanternBase.position.set(0, -0.455 * S, 0);
    lanternPivot.add(lanternBase);
    baseGeo.dispose();

    const glassGeo = makeRoundedBox(0.118 * S, 0.198 * S, 0.118 * S, 0.016 * S, 1, 2.2);
    const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.288 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11 });
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    lanternFlame.position.set(0, -0.305 * S, 0);
    lanternPivot.add(lanternFlame);
    flameGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `lantern_cage_strut_${tag}`,
          [sx * 0.066 * S, -0.182 * S, sz * 0.066 * S],
          [sx * 0.060 * S, -0.392 * S, sz * 0.060 * S],
          [0.007 * S, 0.007 * S],
          matBrass,
          { embed: 0.010 * S, radialSeg: 6, parent: lanternPivot }
        );
      }
    }
  }

  rivetGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [-L.boardW * 0.24, L.shelfY + 0.022 * S, L.boardD * 0.5 + L.shelfD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', animGroup, [L.boardW * 0.24, L.shelfY + 0.022 * S, L.boardD * 0.5 + L.shelfD * 0.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, ridgeWorldY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([boardMesh, ...postMeshes, ...plinthMeshes], {
    name: 'col_quest_board_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(roofMesh, {
    name: 'col_quest_board_roof',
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