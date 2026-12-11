// Asset: wooden_village_notice_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy wooden village notice board with stone plinths, flared timber shingle roof,
// recessed cork board with pinned parchment notices, ledger shelf, and optional swaying brass lantern.

export const meta = {
  id: 'wooden_village_notice_board',
  name: 'Wooden Village Notice Board',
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
  affordances: ['placeable_floor', 'quest_board', 'illumination_source', 'customizable_colorway'],
  sceneTags: ['village', 'medieval', 'notice_board', 'signage', 'wooden', 'rpg', 'quest', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front standing position for villagers or players reading posted notices',
    slot_1: 'Left side of front wooden ledger shelf for resting candles, inkwells, or scrolls',
    slot_2: 'Right side of front wooden ledger shelf for resting small props or pouches',
    top_stack: 'Roof ridge peak for mounting weathervanes, perched birds, or quest icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'village_oak',
      options: ['village_oak', 'nordic_pine', 'tavern_walnut']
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
      min: 1.20,
      max: 2.00,
      step: 0.10
    },
    noticeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 2,
      max: 6,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Village Oak Notice Board',
      values: { colorway: 'village_oak', accentColor: '', boardWidth: 1.55, noticeCount: 5, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Hamlet Post',
      values: { colorway: 'nordic_pine', accentColor: '', boardWidth: 1.20, noticeCount: 2, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tavern Bounty Board',
      values: { colorway: 'tavern_walnut', accentColor: '#FF9E2C', boardWidth: 2.00, noticeCount: 6, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Board',
      values: { colorway: 'village_oak', accentColor: '#FF9E2C', boardWidth: 1.60, noticeCount: 5, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Nordic Road Sign',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', boardWidth: 1.80, noticeCount: 3, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_wooden_signpost',
    'village_stone_well',
    'hanging_tavern_lantern',
    'wooden_market_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['village_oak', 'nordic_pine', 'tavern_walnut'], 'village_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.20, 2.00, 1.55);
  const noticeCount = clampInt(options.noticeCount, 2, 6, 5);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, noticeCount, hasLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    village_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', roof: '#5B4334', cork: '#B8895A', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', seal: '#C93B4B', glow: '#FF9E2C', moss: '#4E8C44' },
    nordic_pine:   { wood: '#B38554', darkWood: '#7A5636', roof: '#4A5564', cork: '#C9A276', stone: '#86909C', iron: '#353C45', brass: '#C9A85B', seal: '#2F6FD6', glow: '#FFB84D', moss: '#3B7A4A' },
    tavern_walnut: { wood: '#6E472B', darkWood: '#4B2E1B', roof: '#46332B', cork: '#9E734B', stone: '#686E78', iron: '#2F343D', brass: '#E2B252', seal: '#B83344', glow: '#FF9424', moss: '#45753C' }
  };
  const pal = PALETTES[colorway] || PALETTES.village_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.02 * S;
  const boardD = 0.13 * S;
  const postW = 0.14 * S;
  const postX = boardW * 0.5 + postW * 0.5 - 0.015 * S;
  const plinthH = 0.24 * S;
  const plinthW = 0.30 * S;
  const plinthD = 0.30 * S;
  const boardBotY = 0.90 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const postH = boardTopY + 0.24 * S;
  const roofBaseY = boardTopY + 0.12 * S;
  const roofW = boardW + postW * 2 + 0.44 * S;
  const roofD = 0.88 * S;
  const roofPitchH = 0.38 * S;
  const shelfW = boardW * 0.86;
  const shelfH = 0.044 * S;
  const shelfD = 0.16 * S;
  const shelfY = boardBotY - 0.045 * S;
  const shelfZ = boardD * 0.5 + shelfD * 0.5 - 0.010 * S;
  const shelfTopY = shelfY + shelfH * 0.5;
  const backingFrontZ = boardD * 0.5 - 0.034 * S + 0.010 * S;
  const lanternX = postX + 0.30 * S;
  const lanternPivotY = boardTopY - 0.02 * S;
  const lanternZ = 0.06 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, postW, postX, plinthH, plinthW, plinthD,
    boardBotY, boardCenterY, boardTopY, postH, roofBaseY, roofW, roofD, roofPitchH,
    shelfW, shelfH, shelfD, shelfY, shelfZ, shelfTopY, backingFrontZ,
    lanternX, lanternPivotY, lanternZ, noticeCount, hasLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_board_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle' });
  const matRoof = makeMat('mat_board_roof', 'wood_natural', { color: pal.roof, roughness: 0.80, metalness: 0.02, microKind: 'roof_tiles', weathering: 'subtle' });
  const matCork = makeMat('mat_board_cork', 'primary_surface', { color: pal.cork, roughness: 0.86, metalness: 0.01, microKind: 'cork' });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matPaperA = makeMat('mat_notice_paper_a', 'cloth_accent', { color: '#FFF6E5', roughness: 0.84, metalness: 0.0 });
  const matPaperB = makeMat('mat_notice_paper_b', 'cloth_accent', { color: '#F2E2C4', roughness: 0.86, metalness: 0.0 });
  const matSeal = makeMat('mat_wax_seal', 'secondary_trim', { color: sealHex, roughness: 0.42, metalness: 0.04 });
  const matMoss = makeMat('mat_base_moss', 'organic_skin', { color: pal.moss, roughness: 0.88, metalness: 0.0 });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.village_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_board_roof) matByName.mat_board_roof.color.set(p.roof);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(sHex);
    if (matByName.mat_base_moss) matByName.mat_base_moss.color.set(p.moss);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
  });

  // 1. Stone Plinths, Iron Collar Straps, Ground Moss & Twin Timber Posts
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: 2.3, taper: 0.84
  })));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.068 * S, L.postW + 0.028 * S, 0.008 * S, 1, 2.8));
  const postLen = L.postH - L.plinthH + 0.04 * S;
  const postGeo = makeRoundedBox(L.postW, postLen, L.postW, 0.018 * S, { segments: 2, smoothness: smooth });
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.postX;
    const plinth = markNamedPart(makeMesh(`stone_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`post_iron_collar_${sideTag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.030 * S, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`timber_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.plinthH - 0.04 * S + postLen * 0.5, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`collar_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(px, L.plinthH + 0.030 * S, sz * (L.postW * 0.5 + 0.016 * S));
      animGroup.add(rv);
    }

    const mossGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.3, scaleY: 0.45, scaleZ: 1.1, seed: sx > 0 ? 11 : 23 });
    const moss = makeMesh(`plinth_moss_${sideTag}`, mossGeo, matMoss);
    moss.position.set(px + sx * 0.11 * S, 0.032 * S, 0.08 * S);
    animGroup.add(moss);
    mossGeo.dispose();
  }
  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose();

  // 2. Lower Crossbeam, Upper Header Beam & Diagonal Knee Braces
  const beamW = L.postX * 2 + 0.04 * S;
  const beamD = L.postW * 0.80;
  const lowerBeamGeo = makeRoundedBox(beamW, 0.095 * S, beamD, 0.014 * S, { segments: 2, smoothness: smooth });
  const lowerBeam = markNamedPart(makeMesh('lower_crossbeam', lowerBeamGeo, matDarkWood));
  lowerBeam.position.set(0, L.boardBotY - 0.035 * S, 0);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const upperBeamGeo = makeRoundedBox(beamW + 0.18 * S, 0.105 * S, beamD + 0.012 * S, 0.015 * S, { segments: 2, smoothness: smooth });
  const upperBeam = markNamedPart(makeMesh('upper_header_beam', upperBeamGeo, matDarkWood));
  upperBeam.position.set(0, L.boardTopY + 0.042 * S, 0);
  animGroup.add(upperBeam);
  upperBeamGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `knee_brace_outer_${sideTag}`,
      [sx * L.postX, L.boardTopY - 0.16 * S, 0],
      [sx * (L.postX + 0.22 * S), L.roofBaseY + 0.04 * S, 0],
      [0.034 * S, 0.030 * S],
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `knee_brace_lower_${sideTag}`,
      [sx * L.postX, L.boardBotY - 0.28 * S, 0],
      [sx * (L.postX - 0.24 * S), L.boardBotY - 0.035 * S, 0],
      [0.032 * S, 0.028 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 3. Recessed Notice Board Frame, Cork Backing, Corner Iron Brackets & Back-Side Cross Bracing
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.075 * S, 0.034 * S, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('notice_board_frame', frameGeo, matDarkWood));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backingW = L.boardW - 0.145 * S;
  const backingH = L.boardH - 0.145 * S;
  const backingGeo = makeRoundedBox(backingW, backingH, 0.014 * S, 0.003 * S, 1, 2.2);
  const backingMesh = markNamedPart(makeMesh('notice_cork_backing', backingGeo, matCork));
  backingMesh.position.set(0, L.boardCenterY, L.backingFrontZ - 0.007 * S);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11 * S, 0], [0.11 * S, 0.034 * S], [0.034 * S, 0.034 * S], [0.034 * S, 0.11 * S], [0, 0.11 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const br = makeMesh(`frame_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, bracketGeo, matIron);
        br.position.set(sx * (L.boardW * 0.5 - 0.010 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.010 * S), sz * (L.boardD * 0.5 + 0.006 * S));
        br.rotation.z = (sx > 0 ? (sy > 0 ? Math.PI : Math.PI * 0.5) : (sy > 0 ? -Math.PI * 0.5 : 0));
        animGroup.add(br);
      }
    }
  }
  bracketGeo.dispose();

  const backSlatGeo = makeRoundedBox(L.boardW - 0.06 * S, 0.065 * S, 0.020 * S, 0.005 * S, 1, 2.4);
  for (const [sIdx, fy] of [[1, -0.32], [2, 0.0], [3, 0.32]]) {
    const slat = makeMesh(`back_support_slat_${sIdx}`, backSlatGeo, matWood);
    slat.position.set(0, L.boardCenterY + fy * L.boardH, -L.boardD * 0.5 - 0.008 * S);
    animGroup.add(slat);
  }
  backSlatGeo.dispose();

  makeStrutBetween(
    'back_x_brace_1',
    [-L.boardW * 0.42, L.boardCenterY - L.boardH * 0.38, -L.boardD * 0.5 - 0.022 * S],
    [L.boardW * 0.42, L.boardCenterY + L.boardH * 0.38, -L.boardD * 0.5 - 0.022 * S],
    [0.022 * S, 0.022 * S],
    matDarkWood,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'back_x_brace_2',
    [L.boardW * 0.42, L.boardCenterY - L.boardH * 0.38, -L.boardD * 0.5 - 0.022 * S],
    [-L.boardW * 0.42, L.boardCenterY + L.boardH * 0.38, -L.boardD * 0.5 - 0.022 * S],
    [0.022 * S, 0.022 * S],
    matDarkWood,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Pitched Flared Shingle Roof, Gable Pediments, Ridge Beam & Finials
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.058 * S, 0.048 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('timber_shingle_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = makeRoundedBox(L.roofW + 0.06 * S, 0.072 * S, 0.088 * S, 0.014 * S, { segments: 2, smoothness: smooth });
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matDarkWood));
  ridgeMesh.position.set(0, L.roofBaseY + L.roofPitchH + 0.020 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.022 * S], [0.024 * S, 0.044 * S],
    [0.034 * S, 0.072 * S], [0.016 * S, 0.105 * S], [0, 0.120 * S]
  ], 12);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const fin = makeMesh(`roof_ridge_finial_${sideTag}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.5 + 0.025 * S), L.roofBaseY + L.roofPitchH + 0.020 * S, 0);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const gablePts = [
    [-L.roofD * 0.40, 0], [L.roofD * 0.40, 0], [0, L.roofPitchH * 0.90]
  ];
  const gableGeo = makeBeveledExtrude(gablePts, 0.044 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gable = makeMesh(`roof_gable_${sideTag}`, gableGeo, matWood);
    gable.position.set(sx * (L.postX + 0.01 * S), L.roofBaseY + 0.008 * S, 0);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  // 5. Front Town Crest Header Plaque with Canvas Decal
  const plaqueW = Math.min(L.boardW * 0.56, 0.92 * S);
  const plaqueH = 0.15 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-plaqueW * 0.5, -plaqueH * 0.44], [plaqueW * 0.5, -plaqueH * 0.44],
      [plaqueW * 0.46, plaqueH * 0.44], [0, plaqueH * 0.56], [-plaqueW * 0.46, plaqueH * 0.44]
    ],
    0.032 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const plaqueMesh = markNamedPart(makeMesh('header_crest_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, L.boardTopY + 0.055 * S, L.postW * 0.5 + 0.010 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VILLAGE NOTICES', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });
  mountSurfaceDecal('header_plaque_text', plaqueMesh, matHeaderDecal, [plaqueW * 0.86, plaqueH * 0.70], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Front Wooden Ledger Shelf & Corbels
  const shelfGeo = makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.010 * S, { segments: 2, smoothness: smooth });
  const shelfMesh = markNamedPart(makeMesh('front_ledger_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, L.shelfZ);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    makeStrutBetween(
      `shelf_corbel_${sideTag}`,
      [sx * (L.shelfW * 0.36), L.shelfY - 0.13 * S, L.boardD * 0.42],
      [sx * (L.shelfW * 0.36), L.shelfY - 0.012 * S, L.shelfZ + L.shelfD * 0.32],
      [0.022 * S, 0.018 * S],
      matDarkWood,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 7. Pinned Parchment Notices, Wax Seals, Tacks & Poster Canvas Decals
  const matBountyDecal = makeCanvasDecal('mat_poster_bounty', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7E7C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8B2635';
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOUNTY', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = '#3A281A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F7E7C8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.44, h * 0.46, 7, 0, Math.PI * 2);
    ctx2d.arc(w * 0.56, h * 0.46, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A281A';
    ctx2d.font = 'bold 28px serif';
    ctx2d.fillText('250 GOLD', w * 0.5, h - 42, w - 40);
  }, { width: 256, height: 320, roughness: 0.84, metalness: 0.0 });

  const matMarketDecal = makeCanvasDecal('mat_poster_market', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MARKET', w * 0.5, 56, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 38, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4B2E1B';
    ctx2d.fillRect(42, h * 0.72, w - 84, 10);
    ctx2d.fillRect(58, h * 0.82, w - 116, 10);
  }, { width: 256, height: 320, roughness: 0.84, metalness: 0.0 });

  const matQuestDecal = makeCanvasDecal('mat_poster_quest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E2C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HERBS', w * 0.5, 56, w - 36);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.48, 28, 48, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#4B2E1B';
    ctx2d.fillRect(44, h * 0.74, w - 88, 10);
    ctx2d.fillRect(62, h * 0.84, w - 124, 10);
  }, { width: 256, height: 320, roughness: 0.84, metalness: 0.0 });

  const posterDecals = [matBountyDecal, matMarketDecal, matQuestDecal];
  const noticeSlots = [
    { fx: -0.30, fy: 0.21, w: 0.27, h: 0.34, seal: true },
    { fx: 0.02,  fy: 0.20, w: 0.29, h: 0.36, seal: true },
    { fx: 0.32,  fy: 0.19, w: 0.25, h: 0.31, seal: false },
    { fx: -0.26, fy: -0.21, w: 0.26, h: 0.30, seal: false },
    { fx: 0.06,  fy: -0.22, w: 0.25, h: 0.32, seal: true },
    { fx: 0.33,  fy: -0.20, w: 0.24, h: 0.28, seal: false }
  ];

  const rTack = 0.013 * S;
  const rSeal = 0.024 * S;
  const tackGeo = new THREE.SphereGeometry(rTack, 8, 6);
  const sealGeo = new THREE.CylinderGeometry(rSeal, rSeal * 1.08, 0.008 * S, 10);
  sealGeo.rotateX(Math.PI * 0.5);

  for (let i = 0; i < L.noticeCount; i++) {
    const slot = noticeSlots[i];
    const nw = slot.w * S;
    const nh = slot.h * S;
    const nx = slot.fx * backingW;
    const ny = L.boardCenterY + slot.fy * backingH;
    const nz = L.backingFrontZ + 0.004 * S + i * 0.0022 * S;
    const tilt = (rand() - 0.5) * 0.14;

    const noteGeo = makeRoundedBox(nw, nh, 0.008 * S, 0.002 * S, 1, 2.2);
    const noteMat = i % 2 === 0 ? matPaperA : matPaperB;
    const noteMesh = markNamedPart(makeMesh(`notice_sheet_${i + 1}`, noteGeo, noteMat));
    noteMesh.position.set(nx, ny, nz);
    noteMesh.rotation.z = tilt;
    animGroup.add(noteMesh);
    noteGeo.dispose();

    const decalMat = posterDecals[i % posterDecals.length];
    mountSurfaceDecal(`notice_art_${i + 1}`, noteMesh, decalMat, [nw * 0.90, nh * 0.90], {
      face: '+z',
      surfaceOffset: 0.0028 * S,
      parent: noteMesh
    });

    const tack = makeMesh(`notice_tack_${i + 1}`, tackGeo, matBrass);
    tack.position.set(0, nh * 0.42, 0.006 * S);
    noteMesh.add(tack);

    if (slot.seal) {
      const seal = makeMesh(`notice_seal_${i + 1}`, sealGeo, matSeal);
      seal.position.set(nw * 0.24, -nh * 0.30, 0.006 * S);
      noteMesh.add(seal);
    }
  }
  tackGeo.dispose(); sealGeo.dispose(); rivetGeo.dispose();

  // 8. Optional Asymmetric Forged Iron Bracket & Swaying Brass Lantern
  if (L.hasLantern) {
    makeStrutBetween(
      'lantern_bracket_arm',
      [L.postX, L.lanternPivotY + 0.08 * S, L.lanternZ],
      [L.lanternX + 0.04 * S, L.lanternPivotY + 0.08 * S, L.lanternZ],
      [0.018 * S, 0.015 * S],
      matIron,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const scrollGeo = makeTaperedTube([
      [L.postX + 0.03 * S, L.lanternPivotY - 0.14 * S, L.lanternZ],
      [L.postX + 0.14 * S, L.lanternPivotY - 0.08 * S, L.lanternZ],
      [L.postX + 0.22 * S, L.lanternPivotY + 0.04 * S, L.lanternZ],
      [L.lanternX - 0.02 * S, L.lanternPivotY + 0.08 * S, L.lanternZ]
    ], 0.013 * S, 12, 8, { profile: 'round' });
    const scrollMesh = makeMesh('lantern_bracket_scroll', scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matIron);
    hookRing.position.set(L.lanternX, L.lanternPivotY + 0.056 * S, L.lanternZ);
    animGroup.add(hookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternPivotY + 0.040 * S, L.lanternZ], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
    }));

    const chainLink = makeMesh('lantern_chain_link', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matIron);
    chainLink.position.set(0, -0.022 * S, 0);
    chainLink.rotation.y = Math.PI * 0.5;
    lanternPivot.add(chainLink);

    const capGeo = makeLatheProfile([
      [0, 0.055 * S], [0.024 * S, 0.044 * S], [0.065 * S, 0.026 * S],
      [0.105 * S, 0.0], [0.095 * S, -0.014 * S], [0, -0.014 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternCap.position.set(0, -0.092 * S, 0);
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const rLanternGlass = 0.068 * S;
    const glassH = 0.16 * S;
    const glassGeo = new THREE.CylinderGeometry(rLanternGlass, rLanternGlass * 0.86, glassH, 10);
    const lanternGlass = makeMesh('lantern_glass_body', glassGeo, matGlass, false);
    lanternGlass.position.set(0, -0.180 * S, 0);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(0, -0.185 * S, 0);
    lanternPivot.add(lanternCore);
    coreGeo.dispose();

    const baseCupGeo = makeLatheProfile([
      [0, 0.012 * S], [0.082 * S, 0.012 * S], [0.072 * S, -0.022 * S], [0.036 * S, -0.042 * S], [0, -0.055 * S]
    ], 12);
    const lanternBase = makeMesh('lantern_brass_base', baseCupGeo, matBrass);
    lanternBase.position.set(0, -0.268 * S, 0);
    lanternPivot.add(lanternBase);
    baseCupGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const ang = (m * Math.PI * 0.5) + Math.PI * 0.25;
      const mx = Math.cos(ang) * 0.076 * S;
      const mz = Math.sin(ang) * 0.076 * S;
      makeStrutBetween(
        `lantern_cage_rib_${m + 1}`,
        [mx, -0.098 * S, mz],
        [mx * 0.90, -0.266 * S, mz * 0.90],
        [0.007 * S, 0.007 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternPivot }
      );
    }
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.roofD * 0.5 + 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [-L.shelfW * 0.30, L.shelfTopY, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', animGroup, [L.shelfW * 0.30, L.shelfTopY, L.shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.roofPitchH + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_notice_board',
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