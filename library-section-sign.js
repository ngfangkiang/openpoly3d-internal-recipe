// Asset: library_section_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Double-sided library aisle section sign with twin oak stanchions, hanging Dewey sub-plaque,
// carved open-book pediment crest, and dual warm brass gallery reading lamps.

export const meta = {
  id: 'library_section_sign',
  name: 'Library Section Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['library', 'sign', 'wayfinding', 'signage', 'campus', 'books', 'interior', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Floor waypoint directly in front of the library aisle sign',
    top_stack: 'Top crown of the open-book pediment crest for small decorative toppers or status markers',
    slot_1: 'Center ledge on the lower wooden stretcher rail for resting a small book or return basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'royal_navy', 'sage_archive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasSubPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasReadingLamps: {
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
      label: 'Heritage Oak Aisle Sign',
      values: { colorway: 'heritage_oak', accentColor: '', boardWidth: 0.96, hasSubPlaque: true, hasReadingLamps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Archive Marker',
      values: { colorway: 'sage_archive', accentColor: '', boardWidth: 0.76, hasSubPlaque: false, hasReadingLamps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Reading Hall Sign',
      values: { colorway: 'royal_navy', accentColor: '', boardWidth: 1.20, hasSubPlaque: true, hasReadingLamps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Study Illumination',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', boardWidth: 1.00, hasSubPlaque: true, hasReadingLamps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Gallery Wayfinder',
      values: { colorway: 'royal_navy', accentColor: '#00E5FF', boardWidth: 1.12, hasSubPlaque: false, hasReadingLamps: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'library_book_return_cart',
    'wooden_library_bookshelf',
    'brass_bankers_reading_lamp',
    'library_study_carrel_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'royal_navy', 'sage_archive'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.76, 1.20, 0.96);
  const hasSubPlaque = options.hasSubPlaque !== undefined ? Boolean(options.hasSubPlaque) : true;
  const hasReadingLamps = options.hasReadingLamps !== undefined ? Boolean(options.hasReadingLamps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasSubPlaque, hasReadingLamps, nightMode, scale: scaleVal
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
    heritage_oak: { wood: '#9C6B3F', darkWood: '#6E4726', board: '#234D38', cream: '#FFF6E5', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C' },
    royal_navy:   { wood: '#7D5434', darkWood: '#4E331E', board: '#1E3A5F', cream: '#F7F1E3', brass: '#E0B254', iron: '#2F3640', glow: '#FFD27A' },
    sage_archive: { wood: '#A87C52', darkWood: '#735032', board: '#3B6354', cream: '#FFF9ED', brass: '#C99A49', iron: '#434B54', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);
  const boardW = boardWidth * S;
  const boardH = 0.54 * S;
  const boardCoreD = 0.044 * S;
  const frameD = 0.072 * S;
  const frameRailW = 0.048 * S;
  const postX = boardW * 0.5 + 0.105 * S;
  const rPost = 0.038 * S;
  const footH = 0.032 * S;
  const plinthBotH = 0.088 * S;
  const plinthBotW = postX * 2 + 0.28 * S;
  const plinthBotD = 0.38 * S;
  const plinthMidH = 0.074 * S;
  const plinthMidW = postX * 2 + 0.18 * S;
  const plinthMidD = 0.28 * S;
  const plinthTopY = footH * 0.72 + plinthBotH + plinthMidH - 0.014 * S;
  const stretcherY = 0.52 * S;
  const stretcherH = 0.064 * S;
  const crossbarY = 2.08 * S;
  const crossbarH = 0.082 * S;
  const crossbarD = 0.096 * S;
  const chainDrop = 0.145 * S;
  const boardCenterY = crossbarY - crossbarH * 0.5 - chainDrop - boardH * 0.5;
  const subW = boardW * 0.68;
  const subH = 0.175 * S;
  const subCoreD = 0.036 * S;
  const subChainDrop = 0.082 * S;
  const subCenterY = boardCenterY - boardH * 0.5 - subChainDrop - subH * 0.5;
  const pedimentH = 0.165 * S;
  const topCrownY = crossbarY + crossbarH * 0.5 + pedimentH + 0.125 * S;

  const L = strictLayout({
    S, smooth, boardW, boardH, boardCoreD, frameD, frameRailW, postX, rPost,
    footH, plinthBotH, plinthBotW, plinthBotD, plinthMidH, plinthMidW, plinthMidD, plinthTopY,
    stretcherY, stretcherH, crossbarY, crossbarH, crossbarD, chainDrop, boardCenterY,
    subW, subH, subCoreD, subChainDrop, subCenterY, pedimentH, topCrownY,
    hasSubPlaque, hasReadingLamps
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_sign_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', {
    color: pal.board, roughness: 0.54, metalness: 0.04
  });
  const matCream = makeMat('mat_sign_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.46, metalness: 0.02
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLampGlow = makeMat('mat_sign_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_dark_wood) matByName.mat_sign_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_cream) matByName.mat_sign_cream.color.set(p.cream);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_lamp_glow) {
      matByName.mat_sign_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_lamp_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_sign_lamp_glow, gHex, 1.65);
    }
  });

  // 1. Weighted Stepped Plinth & Leveling Feet
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.012 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthBotW * 0.5 - 0.075 * S), L.footH * 0.5, sz * (L.plinthBotD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.020 * S, 2, L.smooth, 0.93));
  const plinthBot = markNamedPart(makeMesh('sign_plinth_base', plinthBotGeo, matDarkWood));
  plinthBot.position.set(0, L.footH * 0.72 + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthMidW, L.plinthMidH, L.plinthMidD, 0.018 * S, 2, L.smooth, 0.92));
  const plinthMid = markNamedPart(makeMesh('sign_plinth_tier', plinthMidGeo, matWood));
  plinthMid.position.set(0, L.footH * 0.72 + L.plinthBotH - 0.014 * S + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthBoltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, plinthBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthMidW * 0.5 - 0.045 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthMidD * 0.5 - 0.045 * S));
      animGroup.add(bolt);
    }
  }
  plinthBoltGeo.dispose();

  // 2. Twin Fluted Stanchion Posts, Collars & Acorn Finials
  const postBaseY = L.plinthTopY - 0.018 * S;
  const postTopY = L.crossbarY + L.crossbarH * 0.5 + 0.065 * S;
  const postH = postTopY - postBaseY;

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.95, 0], [L.rPost * 1.90, 0.022 * S],
    [L.rPost * 1.48, 0.046 * S], [L.rPost * 1.28, 0.088 * S],
    [L.rPost * 1.12, 0.108 * S], [0, 0.108 * S]
  ], 16));
  const postShaftGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.06, 0], [L.rPost * 1.02, postH * 0.25],
    [L.rPost * 0.96, postH * 0.72], [L.rPost * 1.04, postH], [0, postH]
  ], 14);
  const midRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.28, 0.006 * S], [L.rPost * 1.36, 0.022 * S],
    [L.rPost * 1.28, 0.038 * S], [0, 0.044 * S]
  ], 14));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.32, 0], [L.rPost * 1.18, 0.024 * S],
    [L.rPost * 0.76, 0.042 * S], [L.rPost * 1.24, 0.084 * S],
    [L.rPost * 1.10, 0.125 * S], [L.rPost * 0.42, 0.168 * S], [0, 0.184 * S]
  ], 16));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const collar = makeMesh(`post_base_collar_${tag}`, baseCollarGeo, matBrass);
    collar.position.set(px, L.plinthTopY - 0.008 * S, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`stanchion_post_${tag}`, postShaftGeo, matWood));
    post.position.set(px, postBaseY, 0);
    animGroup.add(post);

    const lowerRing = makeMesh(`post_mid_ring_${tag}`, midRingGeo, matBrass);
    lowerRing.position.set(px, L.stretcherY - 0.022 * S, 0);
    animGroup.add(lowerRing);

    const upperRing = makeMesh(`post_top_ring_${tag}`, midRingGeo, matBrass);
    upperRing.position.set(px, L.crossbarY - L.crossbarH * 0.5 - 0.036 * S, 0);
    animGroup.add(upperRing);

    const finial = markNamedPart(makeMesh(`post_finial_${tag}`, finialGeo, matBrass));
    finial.position.set(px, postTopY - 0.012 * S, 0);
    animGroup.add(finial);
  }
  baseCollarGeo.dispose();
  postShaftGeo.dispose();
  midRingGeo.dispose();
  finialGeo.dispose();

  // 3. Lower Stretcher Rail & Top Crossbeam
  const stretcherW = L.postX * 2 - L.rPost * 0.8;
  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(stretcherW, L.stretcherH, 0.092 * S, 0.014 * S, 2, L.smooth));
  const stretcher = markNamedPart(makeMesh('lower_stretcher_rail', stretcherGeo, matDarkWood));
  stretcher.position.set(0, L.stretcherY, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  const crossbarW = L.postX * 2 + 0.18 * S;
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarW, L.crossbarH, L.crossbarD, 0.018 * S, 2, L.smooth));
  const crossbar = markNamedPart(makeMesh('top_crossbeam', crossbarGeo, matDarkWood));
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarW + 0.032 * S, 0.028 * S, L.crossbarD + 0.028 * S, 0.008 * S, 2, L.smooth));
  const capRail = makeMesh('top_crossbeam_cornice', capRailGeo, matWood);
  capRail.position.set(0, L.crossbarY + L.crossbarH * 0.5 + 0.006 * S, 0);
  animGroup.add(capRail);
  capRailGeo.dispose();

  // 4. Sculpted Arched Pediment & 3D Open-Book Crest Emblem
  const pedW = L.boardW * 0.56;
  const pedPts = [
    [-pedW * 0.5, 0],
    [pedW * 0.5, 0],
    [pedW * 0.42, L.pedimentH * 0.45],
    [pedW * 0.22, L.pedimentH * 0.88],
    [0, L.pedimentH],
    [-pedW * 0.22, L.pedimentH * 0.88],
    [-pedW * 0.42, L.pedimentH * 0.45]
  ];
  const pedimentGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedPts, 0.068 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const pediment = markNamedPart(makeMesh('pediment_crest', pedimentGeo, matWood));
  pediment.position.set(0, L.crossbarY + L.crossbarH * 0.5 + 0.008 * S, 0);
  animGroup.add(pediment);
  pedimentGeo.dispose();

  const bookBaseY = L.crossbarY + L.crossbarH * 0.5 + L.pedimentH - 0.008 * S;
  const bookSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.145 * S, 0.010 * S, 2, L.smooth));
  const bookSpine = markNamedPart(makeMesh('crest_book_spine', bookSpineGeo, matBrass));
  bookSpine.position.set(0, bookBaseY + 0.018 * S, 0);
  animGroup.add(bookSpine);
  bookSpineGeo.dispose();

  const pageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.132 * S, 0.007 * S, 2, L.smooth));
  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.128 * S, 0.016 * S, 0.144 * S, 0.005 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const page = makeMesh(`crest_book_page_${tag}`, pageGeo, matCream);
    page.position.set(sx * 0.062 * S, bookBaseY + 0.046 * S, 0);
    page.rotation.z = sx * 0.34;
    animGroup.add(page);

    const cover = makeMesh(`crest_book_cover_${tag}`, coverGeo, matDarkWood);
    cover.position.set(sx * 0.066 * S, bookBaseY + 0.030 * S, 0);
    cover.rotation.z = sx * 0.34;
    animGroup.add(cover);
  }
  pageGeo.dispose();
  coverGeo.dispose();

  const crestGemGeo = new THREE.OctahedronGeometry(0.024 * S, 0);
  const crestGem = makeMesh('pediment_status_gem', crestGemGeo, matLampGlow, false);
  crestGem.position.set(0, L.crossbarY + L.crossbarH * 0.5 + L.pedimentH * 0.48, 0.040 * S);
  animGroup.add(crestGem);
  const crestGemBack = makeMesh('pediment_status_gem_back', crestGemGeo, matLampGlow, false);
  crestGemBack.position.set(0, L.crossbarY + L.crossbarH * 0.5 + L.pedimentH * 0.48, -0.040 * S);
  animGroup.add(crestGemBack);
  crestGemGeo.dispose();

  // 5. Main Double-Sided Framed Library Section Signboard + Decals
  const coreW = L.boardW - L.frameRailW * 1.45;
  const coreH = L.boardH - L.frameRailW * 1.45;
  const boardCoreGeo = makeRoundedBox(coreW, coreH, L.boardCoreD, 0.008 * S, 1, 2.8);
  const boardCore = markNamedPart(makeMesh('main_sign_panel', boardCoreGeo, matBoard));
  boardCore.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardCore);
  boardCoreGeo.dispose();

  const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameRailW, L.frameD, 0.012 * S, 2, L.smooth));
  const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameRailW, L.boardH - L.frameRailW * 1.75, L.frameD - 0.008 * S, 0.011 * S, 2, L.smooth));
  for (const sy of [-1, 1]) {
    const hRail = makeMesh(`sign_frame_${sy > 0 ? 'top' : 'bot'}`, railHorizGeo, matWood);
    hRail.position.set(0, L.boardCenterY + sy * (L.boardH * 0.5 - L.frameRailW * 0.5), 0);
    animGroup.add(hRail);
  }
  for (const sx of [-1, 1]) {
    const vRail = makeMesh(`sign_frame_${sx > 0 ? 'l' : 'r'}`, railVertGeo, matWood);
    vRail.position.set(sx * (L.boardW * 0.5 - L.frameRailW * 0.5), L.boardCenterY, 0);
    animGroup.add(vRail);
  }
  railHorizGeo.dispose();
  railVertGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, L.frameD + 0.012 * S, 0.010 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.boardW * 0.5 - 0.022 * S);
      const cy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S);
      const brk = makeMesh(`sign_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matBrass);
      brk.position.set(cx, cy, 0);
      animGroup.add(brk);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`sign_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        rv.position.set(cx, cy, sz * (L.frameD * 0.5 + 0.009 * S));
        animGroup.add(rv);
      }
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const drawMainSignFace = (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = '#E6C275';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('PUBLIC LIBRARY · SECTION 04', w * 0.5, h * 0.24, w - 84);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.36);
    ctx2d.lineTo(w * 0.82, h * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('FICTION &', w * 0.5, h * 0.55, w - 80);
    ctx2d.fillText('LITERATURE', w * 0.5, h * 0.77, w - 80);
  };

  const matMainDecal = makeCanvasDecal('mat_library_main_decal', drawMainSignFace, {
    width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: false
  });
  const decalW = coreW * 0.94;
  const decalH = coreH * 0.92;
  mountSurfaceDecal('sign_face_front', boardCore, matMainDecal, [decalW, decalH], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('sign_face_back', boardCore, matMainDecal, [decalW, decalH], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Twin Brass Suspension Chains & Eyelets (Crossbeam -> Main Board)
  const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
  const rChain = 0.009 * S;
  const hangerX = L.boardW * 0.34;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * hangerX;
    const topY = L.crossbarY - L.crossbarH * 0.5;
    const botY = L.boardCenterY + L.boardH * 0.5;

    makeStrutBetween(`main_chain_${tag}`, [hx, topY, 0], [hx, botY, 0], rChain, matBrass, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    const rTop = makeMesh(`main_ring_top_${tag}`, ringGeo, matBrass);
    rTop.position.set(hx, topY - 0.016 * S, 0);
    animGroup.add(rTop);

    const rBot = makeMesh(`main_ring_bot_${tag}`, ringGeo, matBrass);
    rBot.position.set(hx, botY + 0.016 * S, 0);
    animGroup.add(rBot);
  }

  // 6. Optional Hanging Dewey Decimal Sub-Plaque
  if (L.hasSubPlaque) {
    const subCoreGeo = makeRoundedBox(L.subW - 0.036 * S, L.subH - 0.036 * S, L.subCoreD, 0.006 * S, 1, 2.8);
    const subCore = markNamedPart(makeMesh('dewey_sub_plaque', subCoreGeo, matCream));
    subCore.position.set(0, L.subCenterY, 0);
    animGroup.add(subCore);
    subCoreGeo.dispose();

    const subRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, 0.028 * S, L.subCoreD + 0.018 * S, 0.007 * S, 2, L.smooth));
    for (const sy of [-1, 1]) {
      const sr = makeMesh(`sub_frame_${sy > 0 ? 'top' : 'bot'}`, subRailGeo, matDarkWood);
      sr.position.set(0, L.subCenterY + sy * (L.subH * 0.5 - 0.014 * S), 0);
      animGroup.add(sr);
    }
    subRailGeo.dispose();

    const subCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.subH + 0.006 * S, L.subCoreD + 0.022 * S, 0.007 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
      const sc = makeMesh(`sub_endcap_${sx > 0 ? 'l' : 'r'}`, subCapGeo, matBrass);
      sc.position.set(sx * (L.subW * 0.5 - 0.010 * S), L.subCenterY, 0);
      animGroup.add(sc);
    }
    subCapGeo.dispose();

    const drawSubPlaqueFace = (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B2118';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 42px Georgia, serif';
      ctx2d.fillText('DEWEY 800–899 · STACKS A–M', w * 0.5, h * 0.52, w - 56);
    };
    const matSubDecal = makeCanvasDecal('mat_library_sub_decal', drawSubPlaqueFace, {
      width: 512, height: 128, roughness: 0.46, metalness: 0.04, transparent: false
    });
    mountSurfaceDecal('sub_face_front', subCore, matSubDecal, [(L.subW - 0.048 * S) * 0.94, (L.subH - 0.042 * S) * 0.90], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('sub_face_back', subCore, matSubDecal, [(L.subW - 0.048 * S) * 0.94, (L.subH - 0.042 * S) * 0.90], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const subChainX = L.subW * 0.34;
    const subTopY = L.boardCenterY - L.boardH * 0.5;
    const subBotY = L.subCenterY + L.subH * 0.5;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cx = sx * subChainX;
      makeStrutBetween(`sub_chain_${tag}`, [cx, subTopY, 0], [cx, subBotY, 0], rChain * 0.85, matBrass, {
        embed: 0.015 * S, radialSeg: 8, parent: animGroup
      });
      const rSub = makeMesh(`sub_ring_${tag}`, ringGeo, matBrass);
      rSub.position.set(cx, subBotY + 0.012 * S, 0);
      animGroup.add(rSub);
    }

    const dropFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.012 * S, 0.018 * S], [0.024 * S, 0.048 * S],
      [0.016 * S, 0.072 * S], [0.026 * S, 0.088 * S], [0, 0.092 * S]
    ], 12));
    const dropFinial = makeMesh('sub_drop_finial', dropFinialGeo, matBrass);
    dropFinial.position.set(0, L.subCenterY - L.subH * 0.5 - 0.082 * S, 0);
    animGroup.add(dropFinial);
    dropFinialGeo.dispose();
  }

  // 7. Optional Twin Swan-Neck Brass Gallery Reading Lamps (Front & Back)
  if (L.hasReadingLamps) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.032 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
    ], 14));
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.056 * S, 0.086 * S, 0.016 * S, 2, L.smooth, 0.78));
    const bulbGeo = makeRoundedBox(0.26 * S, 0.024 * S, 0.038 * S, 0.008 * S, 1, 2.6);
    const lensGeo = makeRoundedBox(0.28 * S, 0.014 * S, 0.058 * S, 0.005 * S, 1, 2.4);

    for (const sz of [1, -1]) {
      const sideTag = sz > 0 ? 'front' : 'back';
      const mountZ = sz * (L.crossbarD * 0.5);
      const lampY = L.crossbarY + 0.005 * S;

      const rosette = makeMesh(`lamp_rosette_${sideTag}`, rosetteGeo, matBrass);
      rosette.rotation.x = sz * Math.PI * 0.5;
      rosette.position.set(0, lampY, mountZ - sz * 0.006 * S);
      animGroup.add(rosette);

      const armPts = [
        [0, lampY, mountZ - sz * 0.015 * S],
        [0, lampY + 0.042 * S, mountZ + sz * 0.095 * S],
        [0, lampY + 0.026 * S, mountZ + sz * 0.195 * S],
        [0, lampY - 0.034 * S, mountZ + sz * 0.235 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.010 * S], 12, 8, { capEnds: true });
      const armMesh = markNamedPart(makeMesh(`reading_lamp_arm_${sideTag}`, armGeo, matBrass));
      animGroup.add(armMesh);
      armGeo.dispose();

      const hoodZ = mountZ + sz * 0.235 * S;
      const hoodY = lampY - 0.044 * S;
      const hoodTilt = sz * 0.34;

      const hood = markNamedPart(makeMesh(`reading_lamp_hood_${sideTag}`, hoodGeo, matBrass));
      hood.position.set(0, hoodY, hoodZ);
      hood.rotation.x = hoodTilt;
      animGroup.add(hood);

      const bulb = makeMesh(`reading_lamp_bulb_${sideTag}`, bulbGeo, matLampGlow, false);
      bulb.position.set(0, hoodY - 0.016 * S, hoodZ - sz * 0.006 * S);
      bulb.rotation.x = hoodTilt;
      animGroup.add(bulb);

      const lens = makeMesh(`reading_lamp_lens_${sideTag}`, lensGeo, matGlass, false);
      lens.position.set(0, hoodY - 0.028 * S, hoodZ - sz * 0.010 * S);
      lens.rotation.x = hoodTilt;
      animGroup.add(lens);
    }

    rosetteGeo.dispose();
    hoodGeo.dispose();
    bulbGeo.dispose();
    lensGeo.dispose();
  }

  // 8. Asymmetric Focal Detail: Side Aisle Number Brass Bracket & Tag
  const sideTagY = L.boardCenterY + 0.06 * S;
  const sideArmStartX = L.postX + L.rPost * 0.4;
  const sideArmEndX = L.postX + 0.145 * S;
  makeStrutBetween('aisle_tag_arm', [sideArmStartX, sideTagY, 0], [sideArmEndX, sideTagY, 0], 0.009 * S, matBrass, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });
  const sideRing = makeMesh('aisle_tag_ring', ringGeo, matBrass);
  sideRing.rotation.y = Math.PI * 0.5;
  sideRing.position.set(sideArmEndX - 0.018 * S, sideTagY - 0.022 * S, 0);
  animGroup.add(sideRing);

  const sideTagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.056 * S], [0.046 * S, 0.056 * S], [0.046 * S, -0.042 * S], [0, -0.068 * S], [-0.046 * S, -0.042 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const sideTag = markNamedPart(makeMesh('aisle_number_tag', sideTagGeo, matBrass));
  sideTag.position.set(sideArmEndX - 0.018 * S, sideTagY - 0.082 * S, 0);
  animGroup.add(sideTag);
  sideTagGeo.dispose();
  ringGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.plinthBotD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.stretcherY + L.stretcherH * 0.5, 0], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_library_sign_frame',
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