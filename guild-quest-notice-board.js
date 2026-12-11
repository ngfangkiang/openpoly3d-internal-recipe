// Asset: guild_quest_notice_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'guild_quest_notice_board',
  name: 'Guild Quest Notice Board',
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
  affordances: ['placeable_floor', 'quest_hub', 'light_source', 'customizable_colorway'],
  sceneTags: ['guild', 'quest', 'notice_board', 'signage', 'fantasy', 'tavern', 'town_square', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left side of the front bulletin ledge for inkwells, maps, or small props',
    slot_2: 'Right side of the front bulletin ledge for candles, pouches, or scrolls',
    top_stack: 'Center ridge of the shingled roof for perched familiars or quest signifiers',
    wall_mount: 'Center front face of the notice board for floating quest markers or hero posters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'adventurer_oak',
      options: ['adventurer_oak', 'royal_ironwood', 'emerald_ranger']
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
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    noticeCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 3,
      max: 8,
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
      label: 'Adventurer Guild Board',
      values: { colorway: 'adventurer_oak', accentColor: '', boardWidth: 1.65, noticeCount: 6, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Village Outpost Notice',
      values: { colorway: 'emerald_ranger', accentColor: '', boardWidth: 1.25, noticeCount: 3, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Bounty Board',
      values: { colorway: 'royal_ironwood', accentColor: '', boardWidth: 2.15, noticeCount: 8, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Quest Lantern',
      values: { colorway: 'adventurer_oak', accentColor: '#FF9E2C', boardWidth: 1.70, noticeCount: 6, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Guild Bulletin',
      values: { colorway: 'royal_ironwood', accentColor: '#00E5FF', boardWidth: 1.90, noticeCount: 5, hasLantern: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tavern_hanging_sign',
    'medieval_waystone_signpost',
    'guild_quest_scroll_stand',
    'wrought_iron_street_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['adventurer_oak', 'royal_ironwood', 'emerald_ranger'], 'adventurer_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.25, 2.15, 1.65);
  const noticeCount = clampInt(options.noticeCount, 3, 8, 6);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    adventurer_oak: {
      timber: '#8E5B34',
      timberDark: '#633D21',
      cork: '#B48452',
      shingle: '#7D3C34',
      stone: '#7B828C',
      iron: '#3A414A',
      brass: '#D8A64A',
      seal: '#C93B4B',
      parchment: '#F4E5C3',
      leather: '#5A3A22',
      glow: '#FF9E2C'
    },
    royal_ironwood: {
      timber: '#5C463B',
      timberDark: '#3E2E26',
      cork: '#9A7856',
      shingle: '#2F4D7A',
      stone: '#88909B',
      iron: '#303640',
      brass: '#E2B653',
      seal: '#2F6FD6',
      parchment: '#F6ECD4',
      leather: '#4B3224',
      glow: '#00E5FF'
    },
    emerald_ranger: {
      timber: '#7F5636',
      timberDark: '#553720',
      cork: '#AD8558',
      shingle: '#2E6644',
      stone: '#78807A',
      iron: '#3B4248',
      brass: '#CFA049',
      seal: '#D14E3B',
      parchment: '#F2E4C2',
      leather: '#523822',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.adventurer_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postW = 0.145 * S;
  const plinthW = 0.30 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.34 * S;
  const postSpanX = boardWidth * S;
  const halfPostX = postSpanX * 0.5;
  const postH = 1.96 * S;
  const boardInnerW = postSpanX - postW * 0.85;
  const boardH = 1.06 * S;
  const boardD = 0.085 * S;
  const boardBotY = 0.86 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const recessBorder = 0.068 * S;
  const recessDepth = 0.026 * S;
  const corkFaceZ = boardD * 0.5 - recessDepth;
  const roofEaveY = plinthH + postH - 0.16 * S;
  const roofW = postSpanX + 0.54 * S;
  const roofD = 0.84 * S;
  const roofPitchH = 0.44 * S;
  const roofSag = 0.052 * S;
  const roofThick = 0.048 * S;
  const shelfY = boardBotY - 0.036 * S;
  const shelfD = 0.19 * S;

  const L = strictLayout({
    S, postW, plinthW, plinthH, plinthD, postSpanX, halfPostX, postH,
    boardInnerW, boardH, boardD, boardBotY, boardCenterY, boardTopY,
    recessBorder, recessDepth, corkFaceZ,
    roofEaveY, roofW, roofD, roofPitchH, roofSag, roofThick,
    shelfY, shelfD, noticeCount, hasLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weatherVal, aoMode: 'cool'
  });
  const matTimber = makeMat('mat_timber_frame', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: weatherVal
  });
  const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
    color: pal.timberDark, roughness: 0.78, metalness: 0.02, weathering: weatherVal
  });
  const matCork = makeMat('mat_cork_board', 'primary_surface', {
    color: pal.cork, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matShingle = makeMat('mat_roof_shingle', 'secondary_trim', {
    color: pal.shingle, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'roof_tiles', weathering: weatherVal
  });
  const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_crest', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_parchment_paper', 'cloth_accent', {
    color: pal.parchment, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matWaxSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.42, metalness: 0.04
  });
  const matLeather = makeMat('mat_scroll_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.adventurer_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_timber_frame) matByName.mat_timber_frame.color.set(p.timber);
    if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
    if (matByName.mat_cork_board) matByName.mat_cork_board.color.set(p.cork);
    if (matByName.mat_roof_shingle) matByName.mat_roof_shingle.color.set(p.shingle);
    if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
    if (matByName.mat_brass_crest) matByName.mat_brass_crest.color.set(p.brass);
    if (matByName.mat_parchment_paper) matByName.mat_parchment_paper.color.set(p.parchment);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_scroll_leather) matByName.mat_scroll_leather.color.set(p.leather);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.65);
    }
  });

  const frameGroup = makeGroup('board_frame_group');
  animGroup.add(frameGroup);

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 2, smoothVal, 0.90));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.84, 0.068 * S, L.plinthD * 0.84, 0.016 * S, 2, smoothVal));
  const ironShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.13 * S, L.postW + 0.026 * S, 0.012 * S, 1, 3.0));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.018 * S, 2, smoothVal);
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.halfPostX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthBaseGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    frameGroup.add(plinth);

    const cap = makeMesh(`stone_collar_${tag}`, plinthCapGeo, matStone);
    cap.position.set(px, L.plinthH + 0.030 * S, 0);
    frameGroup.add(cap);

    const shoe = makeMesh(`post_iron_shoe_${tag}`, ironShoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.105 * S, 0);
    frameGroup.add(shoe);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
    post.position.set(px, L.plinthH + L.postH * 0.5, 0);
    frameGroup.add(post);

    for (const sz of [-1, 1]) {
      const rShoe = makeMesh(`shoe_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rShoe.position.set(px, L.plinthH + 0.115 * S, sz * (L.postW * 0.5 + 0.016 * S));
      frameGroup.add(rShoe);

      const rTop = makeMesh(`brace_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rTop.position.set(px, L.boardTopY + 0.06 * S, sz * (L.postW * 0.5 + 0.012 * S));
      frameGroup.add(rTop);
    }

    makeStrutBetween(
      `knee_brace_inner_${tag}`,
      [px - sx * (L.postW * 0.42), L.boardTopY - 0.18 * S, 0],
      [px - sx * (L.postW * 0.42 + 0.24 * S), L.boardTopY + 0.06 * S, 0],
      0.032 * S,
      matTimberDark,
      { embed: 0.022 * S, radialSeg: 8, parent: frameGroup }
    );

    makeStrutBetween(
      `eave_brace_${tag}`,
      [px, L.roofEaveY - 0.22 * S, 0],
      [px + sx * 0.16 * S, L.roofEaveY + 0.03 * S, 0],
      0.028 * S,
      matTimberDark,
      { embed: 0.02 * S, radialSeg: 8, parent: frameGroup }
    );
  }
  plinthBaseGeo.dispose();
  plinthCapGeo.dispose();
  ironShoeGeo.dispose();
  postGeo.dispose();

  const lowerBeamGeo = makeRoundedBox(L.postSpanX + L.postW * 0.6, 0.105 * S, L.postW * 0.86, 0.016 * S, 2, smoothVal);
  const lowerBeam = markNamedPart(makeMesh('lower_crossbeam', lowerBeamGeo, matTimberDark));
  lowerBeam.position.set(0, L.boardBotY - 0.052 * S, 0);
  frameGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const upperBeamGeo = makeRoundedBox(L.postSpanX + L.postW * 1.15, 0.125 * S, L.postW * 0.96, 0.018 * S, 2, smoothVal);
  const upperBeam = markNamedPart(makeMesh('upper_lintel_beam', upperBeamGeo, matTimberDark));
  upperBeam.position.set(0, L.boardTopY + 0.062 * S, 0);
  frameGroup.add(upperBeam);
  upperBeamGeo.dispose();

  const tieBeamGeo = makeRoundedBox(L.postSpanX + L.postW * 0.3, 0.08 * S, 0.08 * S, 0.014 * S, 1, 2.5);
  const tieBeam = makeMesh('lower_foot_stretcher', tieBeamGeo, matTimberDark);
  tieBeam.position.set(0, L.plinthH + 0.11 * S, 0);
  frameGroup.add(tieBeam);
  tieBeamGeo.dispose();

  const panelFrameGeo = makeRecessedPanel(L.boardInnerW, L.boardH, L.boardD, L.recessBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const panelFrame = markNamedPart(makeMesh('notice_board_frame', panelFrameGeo, matTimber));
  panelFrame.position.set(0, L.boardCenterY, 0);
  frameGroup.add(panelFrame);
  panelFrameGeo.dispose();

  const corkW = L.boardInnerW - L.recessBorder * 1.92;
  const corkH = L.boardH - L.recessBorder * 1.92;
  const corkGeo = makeRoundedBox(corkW, corkH, 0.012 * S, 0.004 * S, 1, 2.2);
  const corkBoard = markNamedPart(makeMesh('notice_cork_surface', corkGeo, matCork));
  corkBoard.position.set(0, L.boardCenterY, L.corkFaceZ + 0.004 * S);
  frameGroup.add(corkBoard);
  corkGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.082 * S, L.boardD + 0.022 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const brk = makeMesh(`board_corner_iron_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.boardInnerW * 0.5 - 0.032 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.032 * S), 0);
      frameGroup.add(brk);
    }
  }
  cornerBracketGeo.dispose();

  const backBattenCount = Math.max(4, Math.round(L.boardInnerW / (0.28 * S)));
  const battenGeo = makeRoundedBox(0.042 * S, L.boardH - 0.08 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < backBattenCount; i++) {
    const u = backBattenCount === 1 ? 0 : (i / (backBattenCount - 1) - 0.5);
    const bx = u * (L.boardInnerW - 0.24 * S);
    const batten = makeMesh(`back_plank_batten_${i + 1}`, battenGeo, matTimberDark);
    batten.position.set(bx, L.boardCenterY, -(L.boardD * 0.5 + 0.010 * S));
    frameGroup.add(batten);
  }
  battenGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardInnerW - 0.06 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  for (const sy of [-0.28, 0.28]) {
    const strap = makeMesh(`back_iron_strap_${sy > 0 ? 'top' : 'bot'}`, backStrapGeo, matIron);
    strap.position.set(0, L.boardCenterY + sy * L.boardH, -(L.boardD * 0.5 + 0.024 * S));
    frameGroup.add(strap);
  }
  backStrapGeo.dispose();

  makeStrutBetween(
    'back_diagonal_brace',
    [-(L.boardInnerW * 0.42), L.boardBotY + 0.10 * S, -(L.boardD * 0.5 + 0.022 * S)],
    [L.boardInnerW * 0.42, L.boardTopY - 0.10 * S, -(L.boardD * 0.5 + 0.022 * S)],
    0.022 * S,
    matTimberDark,
    { embed: 0.01 * S, radialSeg: 8, parent: frameGroup }
  );

  const shelfGeo = makeRoundedBox(L.boardInnerW + 0.08 * S, 0.052 * S, L.shelfD, 0.014 * S, 2, smoothVal);
  const shelfMesh = markNamedPart(makeMesh('bulletin_reading_ledge', shelfGeo, matTimber));
  shelfMesh.position.set(0, L.shelfY, L.boardD * 0.5 + L.shelfD * 0.5 - 0.018 * S);
  frameGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const brX = sx * (L.boardInnerW * 0.34);
    makeStrutBetween(
      `shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [brX, L.shelfY - 0.14 * S, L.boardD * 0.42],
      [brX, L.shelfY - 0.018 * S, L.boardD * 0.5 + L.shelfD * 0.72],
      0.016 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: frameGroup }
    );
  }

  const scrollBodyGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.02 * S], [0.030 * S, 0.24 * S], [0.028 * S, 0.26 * S], [0, 0.26 * S]
  ], 12);
  const rolledScroll = markNamedPart(makeMesh('ledge_quest_scroll', scrollBodyGeo, matParchment));
  rolledScroll.rotation.z = Math.PI * 0.5;
  rolledScroll.rotation.y = 0.22;
  rolledScroll.position.set(-L.boardInnerW * 0.26, L.shelfY + 0.026 * S + 0.028 * S, L.boardD * 0.5 + L.shelfD * 0.46);
  frameGroup.add(rolledScroll);
  scrollBodyGeo.dispose();

  const scrollBandGeo = new THREE.TorusGeometry(0.031 * S, 0.006 * S, 8, 14);
  const scrollBand = makeMesh('ledge_scroll_ribbon', scrollBandGeo, matWaxSeal);
  scrollBand.rotation.y = Math.PI * 0.5 + 0.22;
  scrollBand.position.set(-L.boardInnerW * 0.26 - 0.125 * S, L.shelfY + 0.026 * S + 0.028 * S, L.boardD * 0.5 + L.shelfD * 0.46 - 0.028 * S);
  frameGroup.add(scrollBand);
  scrollBandGeo.dispose();

  const inkwellGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.032 * S], [0.024 * S, 0.068 * S], [0.028 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const inkwell = makeMesh('ledge_inkwell', inkwellGeo, matIron);
  inkwell.position.set(L.boardInnerW * 0.30, L.shelfY + 0.024 * S, L.boardD * 0.5 + L.shelfD * 0.48);
  frameGroup.add(inkwell);
  inkwellGeo.dispose();

  const roofGroup = makeGroup('shingled_roof_group');
  animGroup.add(roofGroup);

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('guild_shingle_roof', roofGeo, matShingle));
  roofMesh.position.set(0, L.roofEaveY, 0);
  roofGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeTopY = L.roofEaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
  const ridgeBeamGeo = makeRoundedBox(L.roofW + 0.08 * S, 0.072 * S, 0.088 * S, 0.018 * S, 2, smoothVal);
  const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeBeamGeo, matTimberDark));
  ridgeBeam.position.set(0, ridgeTopY + 0.026 * S, 0);
  roofGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.044 * S, 0.032 * S], [0.026 * S, 0.075 * S], [0.038 * S, 0.115 * S], [0.012 * S, 0.155 * S], [0, 0.165 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.5 - 0.02 * S), ridgeTopY + 0.048 * S, 0);
    roofGroup.add(fin);
  }
  finialGeo.dispose();

  const gableHalfD = L.roofD * 0.41;
  const gableGeo = makeBeveledExtrude(
    [[-gableHalfD, 0], [gableHalfD, 0], [0, L.roofPitchH * 0.86]],
    0.055 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`roof_gable_infill_${sx > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
    gable.position.set(sx * L.halfPostX, L.roofEaveY + 0.015 * S, 0);
    roofGroup.add(gable);
  }
  gableGeo.dispose();

  const rafterCount = 5;
  const rafterGeo = makeRoundedBox(0.052 * S, 0.058 * S, L.roofD * 0.88, 0.008 * S, 1, 2.5);
  for (let i = 0; i < rafterCount; i++) {
    const u = i / (rafterCount - 1) - 0.5;
    const rx = u * (L.roofW - 0.24 * S);
    const rafter = makeMesh(`roof_rafter_${i + 1}`, rafterGeo, matTimberDark);
    rafter.position.set(rx, L.roofEaveY - 0.005 * S, 0);
    roofGroup.add(rafter);
  }
  rafterGeo.dispose();

  const bannerW = Math.min(L.boardInnerW * 0.78, 1.18 * S);
  const bannerH = 0.20 * S;
  const headerPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(bannerW, bannerH, 0.046 * S, 0.014 * S, 2, smoothVal));
  const headerPlaque = markNamedPart(makeMesh('guild_header_plaque', headerPlaqueGeo, matTimberDark));
  headerPlaque.position.set(0, L.boardTopY + 0.14 * S, L.postW * 0.5 + 0.022 * S);
  frameGroup.add(headerPlaque);
  headerPlaqueGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_guild_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B653';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8E3A8';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD QUESTS', w * 0.5, h * 0.52, w - 42);
  }, { width: 384, height: 96, roughness: 0.36, metalness: 0.22 });

  mountSurfaceDecal('guild_header_text_decal', headerPlaque, matHeaderDecal, [bannerW * 0.88, bannerH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const crestMedallionGeo = makeLatheProfile([
    [0, -0.018 * S], [0.095 * S, -0.018 * S], [0.105 * S, 0], [0.092 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const crestMedallion = markNamedPart(makeMesh('guild_crest_medallion', crestMedallionGeo, matBrass));
  crestMedallion.rotation.x = Math.PI * 0.5;
  crestMedallion.position.set(0, L.boardTopY + 0.31 * S, L.postW * 0.5 + 0.028 * S);
  frameGroup.add(crestMedallion);
  crestMedallionGeo.dispose();

  const matCrestEmblem = makeCanvasDecal('mat_guild_crest_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C95D';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.34);
    ctx2d.lineTo(w * 0.66, h * 0.68);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.34, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#8C2D2D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.30, clipCircle: true });

  mountSurfaceDecal('guild_crest_emblem_decal', crestMedallion, matCrestEmblem, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const crestGem = makeMesh('guild_crest_gem', crestGemGeo, matLanternCore, false);
  crestGem.position.set(0, L.boardTopY + 0.31 * S, L.postW * 0.5 + 0.056 * S);
  frameGroup.add(crestGem);
  crestGemGeo.dispose();

  const matPosterBounty = makeCanvasDecal('mat_poster_bounty', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E5C0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4625';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#8C2323';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOUNTY', w * 0.5, 56, w - 48);
    ctx2d.fillStyle = '#3B281B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.47, 46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.33);
    ctx2d.lineTo(w * 0.62, h * 0.55);
    ctx2d.lineTo(w * 0.38, h * 0.55);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#5C3A21';
    ctx2d.fillRect(46, h * 0.72, w - 92, 10);
    ctx2d.fillRect(64, h * 0.80, w - 128, 10);
    ctx2d.fillStyle = '#9E2A2B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('500 GOLD', w * 0.5, h - 24, w - 48);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  const matPosterMap = makeCanvasDecal('mat_poster_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE0B8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A5430';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2F4D3A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ESCORT QUEST', w * 0.5, 50, w - 44);
    ctx2d.strokeStyle = '#8B3A2B';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([10, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(44, h * 0.75);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.36, w - 46, h * 0.52);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#B8332A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('X', w - 48, h * 0.55, 40);
    ctx2d.fillStyle = '#523B24';
    ctx2d.fillRect(40, h * 0.82, w - 80, 9);
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.02 });

  const matPosterRank = makeCanvasDecal('mat_poster_rank', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E5573';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#2B4263';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RANK S', w * 0.5, 54, w - 44);
    ctx2d.fillStyle = '#4A3623';
    for (let ln = 0; ln < 5; ln++) {
      ctx2d.fillRect(40, 82 + ln * 24, w - 80 - (ln % 2) * 28, 10);
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w - 58, h - 46, 20, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  const posterMats = [matPosterBounty, matPosterMap, matPosterRank];
  const rSeal = 0.022 * S;
  const sealGeo = new THREE.SphereGeometry(rSeal, 10, 8);
  sealGeo.scale(1.0, 1.0, 0.36);

  const cols = noticeCount <= 4 ? noticeCount : Math.ceil(noticeCount / 2);
  const rows = noticeCount <= 4 ? 1 : 2;
  const usableW = corkW - 0.14 * S;
  const usableH = corkH - 0.14 * S;
  const flyerW = Math.min(0.28 * S, (usableW / cols) * 0.82);
  const flyerH = rows === 1 ? Math.min(0.42 * S, usableH * 0.78) : Math.min(0.36 * S, (usableH / 2) * 0.84);
  const flyerThick = 0.008 * S;

  for (let i = 0; i < noticeCount; i++) {
    const row = rows === 1 ? 0 : Math.floor(i / cols);
    const itemsInRow = rows === 1 ? noticeCount : (row === 0 ? cols : noticeCount - cols);
    const col = rows === 1 ? i : (i - row * cols);

    const uX = itemsInRow === 1 ? 0 : (col / (itemsInRow - 1) - 0.5);
    const uY = rows === 1 ? 0 : (row === 0 ? 0.25 : -0.25);

    const jitterX = (rand() - 0.5) * 0.032 * S;
    const jitterY = (rand() - 0.5) * 0.036 * S;
    const tiltZ = (rand() - 0.5) * 0.11;
    const px = uX * (usableW - flyerW) + jitterX;
    const py = L.boardCenterY + uY * usableH + jitterY;
    const pz = L.corkFaceZ + 0.015 * S + (i % 2) * 0.004 * S;

    const pW = flyerW * (0.92 + (i % 3) * 0.06);
    const pH = flyerH * (0.92 + ((i + 1) % 3) * 0.06);
    const paperGeo = makeRoundedBox(pW, pH, flyerThick, 0.002 * S, 1, 2.0);
    const paper = makeMesh(`quest_notice_${i + 1}`, paperGeo, matParchment);
    paper.position.set(px, py, pz);
    paper.rotation.z = tiltZ;
    frameGroup.add(paper);
    paperGeo.dispose();

    mountSurfaceDecal(`quest_notice_decal_${i + 1}`, paper, posterMats[i % posterMats.length], [pW * 0.94, pH * 0.94], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: frameGroup
    });

    const seal = makeMesh(`quest_wax_seal_${i + 1}`, sealGeo, matWaxSeal);
    seal.position.set(
      px - Math.sin(tiltZ) * (pH * 0.42),
      py + Math.cos(tiltZ) * (pH * 0.42),
      pz + flyerThick * 0.5 + 0.006 * S
    );
    frameGroup.add(seal);

    const pin = makeMesh(`quest_brass_pin_${i + 1}`, rivetGeo, matBrass);
    pin.position.set(seal.position.x, seal.position.y, seal.position.z + 0.007 * S);
    frameGroup.add(pin);
  }
  sealGeo.dispose();

  const pouchGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.058 * S, 0.04 * S], [0.054 * S, 0.28 * S], [0.062 * S, 0.30 * S], [0.062 * S, 0.33 * S], [0, 0.33 * S]
  ], 12);
  const scrollTube = markNamedPart(makeMesh('side_scroll_tube', pouchGeo, matLeather));
  scrollTube.position.set(-(L.halfPostX + L.postW * 0.5 + 0.068 * S), L.boardCenterY - 0.18 * S, 0.01 * S);
  scrollTube.rotation.z = 0.08;
  frameGroup.add(scrollTube);
  pouchGeo.dispose();

  makeStrutBetween(
    'scroll_tube_hook',
    [-(L.halfPostX + L.postW * 0.42), L.boardCenterY + 0.16 * S, 0.01 * S],
    [-(L.halfPostX + L.postW * 0.5 + 0.072 * S), L.boardCenterY + 0.12 * S, 0.01 * S],
    0.014 * S,
    matIron,
    { embed: 0.016 * S, radialSeg: 8, parent: frameGroup }
  );

  if (hasLantern) {
    const lanternGroup = makeGroup('hanging_lantern_group');
    animGroup.add(lanternGroup);

    const armStartX = L.halfPostX + L.postW * 0.35;
    const armY = L.boardTopY + 0.04 * S;
    const lanternX = L.halfPostX + 0.40 * S;
    const armCurveGeo = makeTaperedTube([
      [armStartX, armY, 0],
      [armStartX + 0.14 * S, armY + 0.06 * S, 0],
      [lanternX - 0.06 * S, armY + 0.09 * S, 0],
      [lanternX, armY + 0.03 * S, 0]
    ], [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_crane_arm', armCurveGeo, matIron));
    lanternGroup.add(armMesh);
    armCurveGeo.dispose();

    makeStrutBetween(
      'lantern_crane_brace',
      [armStartX, armY - 0.22 * S, 0],
      [armStartX + 0.20 * S, armY + 0.055 * S, 0],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: lanternGroup }
    );

    const lanternTopY = armY - 0.12 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [lanternX, armY + 0.03 * S, 0],
      [lanternX, lanternTopY, 0],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: lanternGroup }
    );

    const lanternRoofGeo = makeLatheProfile([
      [0, 0.11 * S], [0.028 * S, 0.088 * S], [0.042 * S, 0.062 * S], [0.125 * S, 0], [0.112 * S, -0.014 * S], [0, -0.014 * S]
    ], 6);
    const lanternRoof = markNamedPart(makeMesh('guild_lantern_hood', lanternRoofGeo, matBrass));
    lanternRoof.position.set(lanternX, lanternTopY - 0.08 * S, 0);
    lanternGroup.add(lanternRoof);
    lanternRoofGeo.dispose();

    const lanternBodyH = 0.21 * S;
    const lanternGlassY = lanternTopY - 0.08 * S - lanternBodyH * 0.5;
    const glassGeo = makeLatheProfile([
      [0, -lanternBodyH * 0.5], [0.072 * S, -lanternBodyH * 0.5], [0.092 * S, lanternBodyH * 0.5], [0, lanternBodyH * 0.5]
    ], 6);
    const glassMesh = markNamedPart(makeMesh('guild_lantern_glass', glassGeo, matLanternGlass, false));
    glassMesh.position.set(lanternX, lanternGlassY, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.055 * S], [0.036 * S, -0.032 * S], [0.044 * S, 0.008 * S], [0.022 * S, 0.052 * S], [0, 0.072 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('guild_lantern_core', flameGeo, matLanternCore, false));
    flameMesh.position.set(lanternX, lanternGlassY, 0);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.052 * S], [0.024 * S, -0.038 * S], [0.088 * S, 0], [0.098 * S, 0.016 * S], [0, 0.016 * S]
    ], 6);
    const lanternBase = makeMesh('guild_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternX, lanternGlassY - lanternBodyH * 0.5 - 0.010 * S, 0);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rCage = 0.088 * S;
      const cx = lanternX + Math.cos(ang) * rCage;
      const cz = Math.sin(ang) * rCage;
      makeStrutBetween(
        `lantern_cage_rib_${k + 1}`,
        [cx * 0.96 + lanternX * 0.04, lanternGlassY - lanternBodyH * 0.5, cz * 0.96],
        [cx, lanternGlassY + lanternBodyH * 0.5, cz],
        0.007 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
      );
    }
  }
  rivetGeo.dispose();

  addSocket('slot_1', animGroup, [-L.boardInnerW * 0.14, L.shelfY + 0.028 * S, L.boardD * 0.5 + L.shelfD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', animGroup, [L.boardInnerW * 0.14, L.shelfY + 0.028 * S, L.boardD * 0.5 + L.shelfD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, ridgeTopY + 0.062 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.boardCenterY, L.boardD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(frameGroup, {
    name: 'col_board_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(roofGroup, {
    name: 'col_roof_canopy',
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