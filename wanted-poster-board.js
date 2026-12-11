// Asset: wanted_poster_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized Frontier/Town Bounty & Wanted Poster Board with Pitched Shingle Canopy,
// Layered 3D Posters, Canvas Decals, Pinned Dagger, and Asymmetric Brass Lantern.

export const meta = {
  id: 'wanted_poster_board',
  name: 'Wanted Poster Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'quest_board', 'readable_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['wanted', 'poster', 'board', 'bounty', 'signage', 'town', 'western', 'tavern', 'quest'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground standing point in front of the notice board for NPCs or players reading bounties',
    slot_1: 'Front wooden ledger shelf for placing small bounty pouches, candles, or inkwells',
    top_stack: 'Center ridge of the pitched roof canopy for perched birds or quest signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frontier_oak',
      options: ['frontier_oak', 'tavern_walnut', 'ironwood_bounty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 1.95,
      step: 0.1
    },
    posterCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Frontier Bounty Board',
      values: { colorway: 'frontier_oak', accentColor: '', boardWidth: 1.55, posterCount: 4, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Outpost Notice Stand',
      values: { colorway: 'tavern_walnut', accentColor: '', boardWidth: 1.15, posterCount: 2, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Marshal Grand Bulletin',
      values: { colorway: 'ironwood_bounty', accentColor: '#FF3B6B', boardWidth: 1.95, posterCount: 5, hasLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Watch Board',
      values: { colorway: 'frontier_oak', accentColor: '#FF9E2C', boardWidth: 1.65, posterCount: 5, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lanternless Wide Board',
      values: { colorway: 'tavern_walnut', accentColor: '#00E5FF', boardWidth: 1.85, posterCount: 3, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sheriff_lantern_post',
    'wooden_hitching_post',
    'bounty_reward_strongbox',
    'saloon_swinging_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeDiamondBlade,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frontier_oak', 'tavern_walnut', 'ironwood_bounty'], 'frontier_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 1.95, 1.55);
  const posterCount = clampInt(options.posterCount, 2, 5, 4);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, posterCount, hasLantern, nightMode, scale: scaleVal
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
    frontier_oak:    { wood: '#9C6B3F', darkWood: '#6E4726', cork: '#B8895A', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', seal: '#C93B4B', glow: '#FF9E2C' },
    tavern_walnut:   { wood: '#7D4E2D', darkWood: '#4E2F1A', cork: '#A97A4E', stone: '#6D7480', iron: '#313740', brass: '#DFB054', seal: '#B83344', glow: '#FFB347' },
    ironwood_bounty: { wood: '#695343', darkWood: '#43352B', cork: '#9E8268', stone: '#5E6672', iron: '#2C323B', brass: '#C8A45D', seal: '#D64550', glow: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.frontier_oak;
  const sealHex = resolveHex(accentColor, pal.seal);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const boardW = boardWidth * S;
  const boardH = 1.06 * S;
  const boardD = 0.11 * S;
  const frameBorder = 0.075 * S;
  const recessDepth = 0.042 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const plinthW = 0.24 * S;
  const plinthH = 0.18 * S;
  const plinthD = 0.56 * S;
  const postX = boardW * 0.5 + postW * 0.42;
  const boardCenterY = 1.38 * S;
  const boardBotY = boardCenterY - boardH * 0.5;
  const boardTopY = boardCenterY + boardH * 0.5;
  const postTopY = boardTopY + 0.34 * S;
  const roofW = boardW + postW * 2 + 0.42 * S;
  const roofD = 0.78 * S;
  const roofPitchH = 0.34 * S;
  const roofThick = 0.055 * S;
  const roofEaveY = postTopY - 0.04 * S;
  const roofRidgeTopY = roofEaveY + roofPitchH + roofThick + 0.055 * S;
  const corkFrontZ = boardD * 0.5 - recessDepth + 0.014 * S;
  const ledgeTopY = boardBotY + 0.045 * S;
  const ledgeZ = boardD * 0.5 + 0.068 * S;

  const L = strictLayout({
    S, smooth, boardW, boardH, boardD, frameBorder, recessDepth,
    postW, postD, plinthW, plinthH, plinthD, postX,
    boardCenterY, boardBotY, boardTopY, postTopY,
    roofW, roofD, roofPitchH, roofThick, roofEaveY, roofRidgeTopY,
    corkFrontZ, ledgeTopY, ledgeZ, posterCount, hasLantern
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.85, metalness: 0.01, microKind: 'cork'
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_poster_paper', 'cloth_accent', {
    color: '#F3E3C3', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: sealHex, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.11, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
    const sHex = rHex(applied.accentColor, p.seal);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(sHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  // ---- 1. Ground Stone Plinths, Iron Shoes & Main Timber Posts ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.86));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.068 * S, L.postD + 0.032 * S, 0.010 * S, 1, 2.8));
  const postH = L.postTopY - (L.plinthH - 0.03 * S);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018 * S, 2, L.smooth, 0.94));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`post_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shoe = makeMesh(`post_iron_shoe_${sideTag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.024 * S, 0);
    animGroup.add(shoe);

    const post = markNamedPart(makeMesh(`main_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.plinthH - 0.03 * S + postH * 0.5, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `foot_brace_${sideTag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthH + 0.34 * S, sz * (L.postD * 0.35)],
        [px, L.plinthH * 0.72, sz * (L.plinthD * 0.38)],
        [0.032 * S, 0.036 * S],
        matDarkWood,
        { embed: 0.022 * S, parent: animGroup }
      );

      const shoeRivet = makeMesh(`shoe_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      shoeRivet.position.set(px, L.plinthH + 0.026 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(shoeRivet);
    }

    // Upper diagonal knee braces supporting header beam
    makeStrutBetween(
      `upper_brace_${sideTag}`,
      [px - sx * (L.postW * 0.38), L.boardTopY + 0.02 * S, 0],
      [px - sx * 0.24 * S, L.postTopY - 0.07 * S, 0],
      [0.030 * S, 0.032 * S],
      matDarkWood,
      { embed: 0.024 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  shoeGeo.dispose();
  postGeo.dispose();

  // ---- 2. Crossbeams, Recessed Notice Board & Cork Surface ----
  const headerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW * 1.4, 0.11 * S, 0.145 * S, 0.016 * S, 2, L.smooth));
  const headerBeam = markNamedPart(makeMesh('header_beam', headerBeamGeo, matDarkWood));
  headerBeam.position.set(0, L.postTopY - 0.055 * S, 0);
  animGroup.add(headerBeam);
  headerBeamGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW * 0.4, 0.088 * S, 0.125 * S, 0.014 * S, 1, L.smooth));
  const lowerRail = makeMesh('lower_cross_rail', lowerRailGeo, matDarkWood);
  lowerRail.position.set(0, L.boardBotY - 0.038 * S, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const boardFrame = markNamedPart(makeMesh('notice_board_frame', boardFrameGeo, matWood));
  boardFrame.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const corkW = L.boardW - L.frameBorder * 2 - 0.008 * S;
  const corkH = L.boardH - L.frameBorder * 2 - 0.008 * S;
  const corkThick = 0.018 * S;
  const corkGeo = makeRoundedBox(corkW, corkH, corkThick, 0.004 * S, 1, 2.4);
  const corkMesh = markNamedPart(makeMesh('notice_board_cork', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, L.corkFrontZ - corkThick * 0.5);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // Front & back corner iron brackets with brass rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.034 * S);
      const by = L.boardCenterY + sy * (L.boardH * 0.5 - 0.034 * S);
      for (const sz of [-1, 1]) {
        const bTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
        const brk = makeMesh(`frame_bracket_${bTag}`, bracketGeo, matIron);
        brk.position.set(bx, by, sz * (L.boardD * 0.5 + 0.004 * S));
        animGroup.add(brk);

        const rv = makeMesh(`frame_rivet_${bTag}`, rivetGeo, matBrass);
        rv.position.set(bx, by, sz * (L.boardD * 0.5 + 0.014 * S));
        animGroup.add(rv);
      }
    }
  }
  bracketGeo.dispose();

  // ---- 3. Back-3/4 Polish: Rear Battens, Diagonal Braces & Municipal Stamp ----
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.boardH - 0.06 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [bi, bxFrac] of [[-0.32, 'l'], [0, 'c'], [0.32, 'r']].entries()) {
    const batten = makeMesh(`rear_batten_${bxFrac[1]}_${bi}`, battenGeo, matDarkWood);
    batten.position.set(L.boardW * bxFrac[0], L.boardCenterY, -L.boardD * 0.5 - 0.011 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  makeStrutBetween(
    'rear_diag_brace_1',
    [-L.boardW * 0.34, L.boardBotY + 0.12 * S, -L.boardD * 0.5 - 0.020 * S],
    [L.boardW * 0.34, L.boardTopY - 0.12 * S, -L.boardD * 0.5 - 0.020 * S],
    [0.022 * S, 0.022 * S],
    matIron,
    { embed: 0.012 * S, parent: animGroup }
  );

  // ---- 4. Top Carved Header Sign ("WANTED") ----
  const signW = Math.min(L.boardW * 0.68, 0.92 * S);
  const signH = 0.20 * S;
  const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-signW * 0.5, -signH * 0.44],
      [signW * 0.5, -signH * 0.44],
      [signW * 0.46, signH * 0.46],
      [0, signH * 0.56],
      [-signW * 0.46, signH * 0.46]
    ],
    0.044 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const headerSign = markNamedPart(makeMesh('wanted_header_sign', signGeo, matDarkWood));
  headerSign.position.set(0, L.boardTopY + 0.11 * S, 0.026 * S);
  animGroup.add(headerSign);
  signGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_wanted_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WANTED', w * 0.5, h * 0.54, w - 56);
  }, { width: 512, height: 128, roughness: 0.46, metalness: 0.12 });
  mountSurfaceDecal('header_sign_decal', headerSign, matHeaderDecal, [signW * 0.84, signH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 5. Front Wooden Ledger Shelf & Small Inkwell ----
  const ledgeW = L.boardW * 0.62;
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledgeW, 0.042 * S, 0.14 * S, 0.009 * S, 1, L.smooth));
  const ledgeMesh = markNamedPart(makeMesh('bounty_ledger_shelf', ledgeGeo, matWood));
  ledgeMesh.position.set(0, L.ledgeTopY - 0.021 * S, L.ledgeZ);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `ledge_corbel_${sx > 0 ? 'l' : 'r'}`,
      [sx * (ledgeW * 0.36), L.ledgeTopY - 0.036 * S, L.ledgeZ + 0.02 * S],
      [sx * (ledgeW * 0.36), L.boardBotY - 0.05 * S, L.boardD * 0.5 - 0.01 * S],
      [0.018 * S, 0.022 * S],
      matIron,
      { embed: 0.015 * S, parent: animGroup }
    );
  }

  const inkBottleGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.025 * S], [0.026 * S, 0.058 * S],
    [0.014 * S, 0.068 * S], [0.016 * S, 0.088 * S], [0, 0.088 * S]
  ], 10);
  const inkBottle = makeMesh('shelf_ink_bottle', inkBottleGeo, matIron);
  inkBottle.position.set(-ledgeW * 0.32, L.ledgeTopY - 0.004 * S, L.ledgeZ + 0.01 * S);
  animGroup.add(inkBottle);
  inkBottleGeo.dispose();

  // ---- 6. Pitched Shingled Roof Canopy (Top-Down Detail) ----
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.055 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('canopy_roof_shell', roofGeo, matDarkWood));
  roofMesh.position.set(0, L.roofEaveY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeY = L.roofEaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, 0.055 * S, { ridgeAxis: 'x' }) + L.roofThick;
  const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06 * S, 0.068 * S, 0.11 * S, 0.018 * S, 2, L.smooth));
  const ridgeCap = markNamedPart(makeMesh('roof_ridge_cap', ridgeCapGeo, matWood));
  ridgeCap.position.set(0, ridgeY + 0.012 * S, 0);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  // Layered roof shingle rows on both +Z and -Z slopes
  const shingleRows = 3;
  for (const sz of [-1, 1]) {
    for (let r = 0; r < shingleRows; r++) {
      const zFrac = 0.22 + r * 0.28;
      const zPos = sz * (L.roofD * 0.5 * zFrac);
      const ySurf = L.roofEaveY + evalFlaredRoofY(0, zPos, L.roofW, L.roofPitchH, L.roofD, 0.055 * S, { ridgeAxis: 'x' }) + L.roofThick;
      const slopeAng = Math.atan2(L.roofPitchH, L.roofD * 0.5) * sz;
      const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.08 * S, 0.022 * S, 0.115 * S, 0.005 * S, 1, 2.5));
      const strip = makeMesh(`roof_shingle_${sz > 0 ? 'f' : 'b'}_${r + 1}`, stripGeo, r % 2 === 0 ? matWood : matDarkWood);
      strip.position.set((rand() - 0.5) * 0.012 * S, ySurf + 0.004 * S, zPos);
      strip.rotation.x = slopeAng;
      animGroup.add(strip);
      stripGeo.dispose();
    }
  }

  // Gable trim panels at roof ends
  const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.roofD * 0.44, 0], [L.roofD * 0.44, 0], [0, L.roofPitchH * 0.88]],
    0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gable.position.set(sx * (L.roofW * 0.44), L.roofEaveY + 0.01 * S, 0);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  // ---- 7. Layered 3D Wanted Posters + Crisp Canvas Decals + Pinned Dagger ----
  const posterSpecs = [
    { id: 'outlaw',  title: 'WANTED',  sub: 'DEAD OR ALIVE', reward: '5,000 G', icon: 'hat',    xFrac: -0.25, yFrac:  0.10, w: 0.36, h: 0.46, rotZ:  0.045, hasSeal: true },
    { id: 'bandit',  title: 'REWARD',  sub: 'RED BANDIT',    reward: '2,500 G', icon: 'mask',   xFrac:  0.22, yFrac:  0.14, w: 0.33, h: 0.42, rotZ: -0.055, hasSeal: false },
    { id: 'beast',   title: 'BOUNTY',  sub: 'CANYON DRAKE',  reward: '1,800 G', icon: 'horns',  xFrac:  0.02, yFrac: -0.18, w: 0.31, h: 0.38, rotZ:  0.032, hasSeal: true },
    { id: 'notice',  title: 'NOTICE',  sub: 'TOWN MARSHAL',  reward: 'CURFEW',  icon: 'star',   xFrac: -0.32, yFrac: -0.22, w: 0.27, h: 0.34, rotZ: -0.048, hasSeal: false },
    { id: 'urgent',  title: 'URGENT',  sub: 'LOST CARGO',    reward: '900 G',   icon: 'map',    xFrac:  0.34, yFrac: -0.19, w: 0.26, h: 0.33, rotZ:  0.062, hasSeal: false }
  ];

  const rTack = 0.013 * S;
  const tackGeo = new THREE.SphereGeometry(rTack, 8, 6);
  const sealGeo = new THREE.CylinderGeometry(0.026 * S, 0.029 * S, 0.010 * S, 10);
  const activeCount = Math.min(L.posterCount, posterSpecs.length);

  for (let i = 0; i < activeCount; i++) {
    const ps = posterSpecs[i];
    const pw = Math.min(ps.w * S, corkW * 0.38);
    const ph = Math.min(ps.h * S, corkH * 0.56);
    const px = ps.xFrac * (corkW - pw * 0.85);
    const py = L.boardCenterY + ps.yFrac * (corkH - ph * 0.85);
    const pz = L.corkFrontZ + 0.005 * S + i * 0.0038 * S;

    const sheetGeo = makeRoundedBox(pw, ph, 0.008 * S, 0.002 * S, 1, 2.4);
    const sheetMesh = markNamedPart(makeMesh(`wanted_poster_${i + 1}_${ps.id}`, sheetGeo, matPaper));
    sheetMesh.position.set(px, py, pz);
    sheetMesh.rotation.z = ps.rotZ;
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const decalMat = makeCanvasDecal(`mat_poster_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E0BA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#5A3A22';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      ctx2d.fillStyle = '#3B1E12';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(ps.title, w * 0.5, 62, w - 64);

      // Portrait frame
      ctx2d.fillStyle = '#E4CDA0';
      ctx2d.fillRect(42, 92, w - 84, 142);
      ctx2d.strokeStyle = '#4E301B';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(42, 92, w - 84, 142);

      // Stylized silhouette illustration
      ctx2d.fillStyle = '#3A261A';
      if (ps.icon === 'hat') {
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 168, 32, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillRect(w * 0.5 - 56, 134, 112, 14);
        ctx2d.fillRect(w * 0.5 - 32, 108, 64, 30);
        ctx2d.fillStyle = '#A83232';
        ctx2d.fillRect(w * 0.5 - 24, 174, 48, 22);
      } else if (ps.icon === 'mask') {
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 162, 36, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2E0BA';
        ctx2d.fillRect(w * 0.5 - 22, 152, 14, 9);
        ctx2d.fillRect(w * 0.5 + 8, 152, 14, 9);
      } else if (ps.icon === 'horns') {
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, 172, 30, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 22, 150);
        ctx2d.lineTo(w * 0.5 - 48, 108);
        ctx2d.lineTo(w * 0.5 - 8, 142);
        ctx2d.moveTo(w * 0.5 + 22, 150);
        ctx2d.lineTo(w * 0.5 + 48, 108);
        ctx2d.lineTo(w * 0.5 + 8, 142);
        ctx2d.fill();
      } else if (ps.icon === 'star') {
        ctx2d.fillStyle = '#8A6228';
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
          const ang = (k * Math.PI) / 5 - Math.PI / 2;
          const rad = k % 2 === 0 ? 44 : 18;
          const sxp = w * 0.5 + Math.cos(ang) * rad;
          const syp = 162 + Math.sin(ang) * rad;
          if (k === 0) ctx2d.moveTo(sxp, syp);
          else ctx2d.lineTo(sxp, syp);
        }
        ctx2d.closePath();
        ctx2d.fill();
      } else {
        ctx2d.strokeStyle = '#6E3B24';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 - 32, 130);
        ctx2d.lineTo(w * 0.5 + 32, 194);
        ctx2d.moveTo(w * 0.5 + 32, 130);
        ctx2d.lineTo(w * 0.5 - 32, 194);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#4B2A18';
      ctx2d.font = 'bold 20px Georgia, serif';
      ctx2d.fillText(ps.sub, w * 0.5, 260, w - 64);

      ctx2d.fillStyle = '#8F2424';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.fillText(ps.reward, w * 0.5, 304, w - 64);
    }, { width: 256, height: 356, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal(`poster_art_${i + 1}`, sheetMesh, decalMat, [pw * 0.94, ph * 0.94], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const tack = makeMesh(`poster_tack_${i + 1}`, tackGeo, i % 2 === 0 ? matBrass : matIron);
    tack.position.set(px - Math.sin(ps.rotZ) * (ph * 0.42), py + Math.cos(ps.rotZ) * (ph * 0.42), pz + 0.006 * S);
    animGroup.add(tack);

    if (ps.hasSeal) {
      const seal = makeMesh(`poster_wax_seal_${i + 1}`, sealGeo, matSeal);
      seal.rotation.x = Math.PI * 0.5;
      seal.position.set(px + pw * 0.28, py - ph * 0.34, pz + 0.007 * S);
      animGroup.add(seal);
    }
  }
  tackGeo.dispose();
  sealGeo.dispose();

  // Hero Asymmetric Detail: Pinned Iron Bounty Dagger on lower-right cork edge
  const daggerGroup = new THREE.Group();
  daggerGroup.name = 'pinned_bounty_dagger';
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.16 * S, 0.028 * S, 0.018 * S, 0.010 * S, 0.25));
  const daggerBlade = makeMesh('dagger_blade', bladeGeo, matIron);
  daggerBlade.rotation.x = Math.PI * 0.5;
  daggerGroup.add(daggerBlade);
  bladeGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const daggerGuard = makeMesh('dagger_guard', guardGeo, matBrass);
  daggerGuard.position.set(0, 0, 0.005 * S);
  daggerGroup.add(daggerGuard);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.018 * S, 0.055 * S], [0.015 * S, 0.105 * S], [0.022 * S, 0.118 * S], [0, 0.128 * S]
  ], 10);
  const daggerGrip = makeMesh('dagger_grip', gripGeo, matSeal);
  daggerGrip.rotation.x = Math.PI * 0.5;
  daggerGrip.position.set(0, 0, 0.012 * S);
  daggerGroup.add(daggerGrip);
  gripGeo.dispose();

  daggerGroup.position.set(corkW * 0.36, L.boardCenterY - corkH * 0.28, L.corkFrontZ + 0.075 * S);
  daggerGroup.rotation.set(0.18, -0.22, -0.35);
  animGroup.add(daggerGroup);

  // ---- 8. Asymmetric Side Brass Lantern & Wrought-Iron Bracket (Optional Structure Knob) ----
  if (L.hasLantern) {
    const armOriginX = L.postX + L.postW * 0.36;
    const armY = L.boardTopY + 0.14 * S;
    const lanternX = L.postX + 0.34 * S;

    const armTubeGeo = makeTaperedTube(
      [
        [armOriginX - 0.03 * S, armY, 0],
        [armOriginX + 0.14 * S, armY + 0.04 * S, 0],
        [lanternX, armY + 0.02 * S, 0],
        [lanternX + 0.04 * S, armY - 0.04 * S, 0]
      ],
      [0.020 * S, 0.018 * S, 0.015 * S, 0.011 * S],
      14, 8
    );
    const lanternArm = markNamedPart(makeMesh('lantern_iron_arm', armTubeGeo, matIron));
    animGroup.add(lanternArm);
    armTubeGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [armOriginX - 0.02 * S, armY - 0.24 * S, 0],
      [lanternX - 0.08 * S, armY + 0.01 * S, 0],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.018 * S, parent: animGroup }
    );

    const lanternTopY = armY - 0.11 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [lanternX, armY + 0.015 * S, 0],
      [lanternX, lanternTopY + 0.01 * S, 0],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, parent: animGroup }
    );

    const rLantern = 0.088 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.15, 0], [rLantern * 0.92, 0.055 * S], [rLantern * 0.36, 0.095 * S], [0, 0.11 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.095 * S, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const glassH = 0.16 * S;
    const glassBotY = lanternTopY - 0.095 * S - glassH;
    const glassGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.72, 0], [rLantern * 0.88, glassH * 0.55], [rLantern * 0.82, glassH], [0, glassH]
    ], 12);
    const lanternGlass = makeMesh('lantern_glass_body', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, glassBotY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, -0.048 * S], [rLantern * 0.45, -0.042 * S], [rLantern * 0.95, -0.006 * S], [rLantern * 0.95, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const lanternBase = makeMesh('lantern_brass_base', baseGeo, matBrass);
    lanternBase.position.set(lanternX, glassBotY, 0);
    animGroup.add(lanternBase);
    baseGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + Math.PI / 4;
      const cx = lanternX + Math.cos(ang) * (rLantern * 0.90);
      const cz = Math.sin(ang) * (rLantern * 0.90);
      makeStrutBetween(
        `lantern_cage_bar_${c + 1}`,
        [cx, glassBotY, cz],
        [cx, glassBotY + glassH + 0.008 * S, cz],
        [0.007 * S, 0.007 * S],
        matBrass,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const flameGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11
    });
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    lanternFlame.position.set(lanternX, glassBotY + glassH * 0.44, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ledgeTopY, L.ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofRidgeTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wanted_board_main',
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