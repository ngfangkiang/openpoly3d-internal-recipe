// Asset: guild_bounty_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized medieval RPG guild bounty board with pitched shingled canopy, recessed cork bay, dynamic bounty posters, pinned dagger, and swinging brass lantern.
export const meta = {
  id: 'guild_bounty_board',
  name: 'Guild Bounty Board',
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
  affordances: ['placeable_floor', 'quest_board', 'illuminated_sign', 'customizable_colorway'],
  sceneTags: ['guild', 'bounty_board', 'signage', 'medieval', 'fantasy', 'quest', 'notice_board', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front interaction anchor where adventurers stand to read posted bounties',
    slot_1: 'Bottom wooden ledge slot for small props, scrolls, or candles',
    top_stack: 'Roof ridge peak anchor for floating quest markers or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'adventurer_oak',
      options: ['adventurer_oak', 'royal_walnut', 'ironwood_watch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.25,
      max: 2.05,
      step: 0.05
    },
    posterCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasLanternAndCrest: {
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
      values: { colorway: 'adventurer_oak', accentColor: '', boardWidth: 1.62, posterCount: 4, hasLanternAndCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Village Notice Post',
      values: { colorway: 'ironwood_watch', accentColor: '', boardWidth: 1.25, posterCount: 2, hasLanternAndCrest: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Citadel Bounty Board',
      values: { colorway: 'royal_walnut', accentColor: '', boardWidth: 2.05, posterCount: 6, hasLanternAndCrest: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Watch',
      values: { colorway: 'ironwood_watch', accentColor: '#FF9E2C', boardWidth: 1.68, posterCount: 5, hasLanternAndCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Outpost Board',
      values: { colorway: 'royal_walnut', accentColor: '#00E5FF', boardWidth: 1.85, posterCount: 3, hasLanternAndCrest: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'medieval_tavern_signpost',
    'wooden_quest_barrel',
    'wrought_iron_street_lantern',
    'wax_sealed_scroll_bundle'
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
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['adventurer_oak', 'royal_walnut', 'ironwood_watch'], 'adventurer_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.25, 2.05, 1.62);
  const posterCount = clampInt(options.posterCount, 2, 6, 4);
  const hasLanternAndCrest = options.hasLanternAndCrest !== undefined ? Boolean(options.hasLanternAndCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, posterCount, hasLanternAndCrest, nightMode, scale: scaleVal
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
      wood: '#946238',
      woodDark: '#5C3A21',
      cork: '#B88958',
      stone: '#7A818B',
      iron: '#3A414A',
      brass: '#D4A24C',
      wax: '#C93B4B',
      glow: '#FF9E2C'
    },
    royal_walnut: {
      wood: '#6B4229',
      woodDark: '#422819',
      cork: '#A67A4B',
      stone: '#848B94',
      iron: '#333942',
      brass: '#E2B44F',
      wax: '#2F6FD6',
      glow: '#FFB84D'
    },
    ironwood_watch: {
      wood: '#635345',
      woodDark: '#3E342C',
      cork: '#9E7B56',
      stone: '#6B727C',
      iron: '#2E343D',
      brass: '#C49A48',
      wax: '#B83344',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.adventurer_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const panelW = boardWidth * S;
  const panelH = 1.10 * S;
  const panelD = 0.12 * S;
  const borderW = 0.075 * S;
  const recessD = 0.042 * S;
  const plinthW = 0.30 * S;
  const plinthH = 0.18 * S;
  const plinthD = 0.34 * S;
  const postW = 0.135 * S;
  const postD = 0.135 * S;
  const postX = panelW * 0.5 + postW * 0.42;
  const postH = 2.06 * S;
  const postBaseY = plinthH - 0.014 * S;
  const postTopY = postBaseY + postH;
  const panelBotY = plinthH + 0.60 * S;
  const panelCenterY = panelBotY + panelH * 0.5;
  const panelTopY = panelBotY + panelH;
  const headerW = panelW + postW * 1.45;
  const headerH = 0.21 * S;
  const headerD = 0.155 * S;
  const headerY = panelTopY + headerH * 0.46;
  const roofW = panelW + 0.62 * S;
  const roofD = 0.82 * S;
  const roofPitchH = 0.44 * S;
  const roofThick = 0.062 * S;
  const roofSag = 0.052 * S;
  const roofEaveY = postTopY - 0.05 * S;
  const roofPeakY = roofEaveY + roofPitchH;
  const ledgeW = panelW * 0.94;
  const ledgeH = 0.052 * S;
  const ledgeD = 0.145 * S;
  const ledgeY = panelBotY - ledgeH * 0.35;
  const ledgeZ = panelD * 0.5 + ledgeD * 0.42;
  const recessBackZ = panelD * 0.5 - recessD;
  const lanternPivotX = postX + 0.41 * S;
  const lanternPivotY = postTopY - 0.20 * S;

  const L = strictLayout({
    S, smooth, panelW, panelH, panelD, borderW, recessD,
    plinthW, plinthH, plinthD, postW, postD, postX, postH, postBaseY, postTopY,
    panelBotY, panelCenterY, panelTopY, headerW, headerH, headerD, headerY,
    roofW, roofD, roofPitchH, roofThick, roofSag, roofEaveY, roofPeakY,
    ledgeW, ledgeH, ledgeD, ledgeY, ledgeZ, recessBackZ,
    lanternPivotX, lanternPivotY, posterCount, hasLanternAndCrest
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_board_roof_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matParchment = makeMat('mat_board_parchment', 'cloth_accent', {
    color: '#F3E5C8', roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matWax = makeMat('mat_board_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.42, metalness: 0.04
  });
  const matGlow = makeMat('mat_bounty_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.adventurer_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_roof_wood) matByName.mat_board_roof_wood.color.set(p.woodDark);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_wax) matByName.mat_board_wax.color.set(p.wax);
    if (matByName.mat_bounty_glow) {
      matByName.mat_bounty_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bounty_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bounty_glow, gHex, 1.55);
    }
  });

  // 1. Stone Footing Plinths & Timber Support Posts
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH * 0.68, L.plinthD, 0.016 * S, 1, 2.8, 0.94)));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW * 0.82, L.plinthH * 0.38, L.plinthD * 0.82, 0.012 * S, 1, 2.8, 0.92)));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.055 * S, L.postD + 0.032 * S, 0.010 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinthBase = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthBaseGeo, matStone));
    plinthBase.position.set(px, L.plinthH * 0.34, 0);
    animGroup.add(plinthBase);

    const plinthCap = makeMesh(`stone_plinth_cap_${tag}`, plinthCapGeo, matStone);
    plinthCap.position.set(px, L.plinthH * 0.81, 0);
    animGroup.add(plinthCap);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const lowerCollar = makeMesh(`post_iron_collar_bot_${tag}`, collarGeo, matIron);
    lowerCollar.position.set(px, L.plinthH + 0.06 * S, 0);
    animGroup.add(lowerCollar);

    const upperCollar = makeMesh(`post_iron_collar_top_${tag}`, collarGeo, matIron);
    upperCollar.position.set(px, L.panelTopY + 0.02 * S, 0);
    animGroup.add(upperCollar);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`post_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.panelTopY + 0.02 * S, sz * (L.postD * 0.5 + 0.016 * S));
      animGroup.add(bolt);
    }

    // Angled knee-braces tying posts to bottom rail and upper header
    makeStrutBetween(
      `knee_brace_top_${tag}`,
      [px - sx * (L.postW * 0.35), L.panelTopY - 0.16 * S, 0],
      [px - sx * (0.34 * S), L.headerY - 0.03 * S, 0],
      [0.034 * S, 0.034 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      `knee_brace_bot_${tag}`,
      [px - sx * (L.postW * 0.35), L.panelBotY - 0.24 * S, 0],
      [px - sx * (0.28 * S), L.panelBotY + 0.02 * S, 0],
      [0.034 * S, 0.034 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
    );
    void sideIdx;
  }
  plinthBaseGeo.dispose(); plinthCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // Lower cross tie-beam connecting the two posts
  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + L.postW * 0.6, 0.085 * S, 0.095 * S, 0.012 * S, 1, L.smooth));
  const tieBeam = makeMesh('lower_tie_beam', tieBeamGeo, matWoodDark);
  tieBeam.position.set(0, L.plinthH + 0.24 * S, 0);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // 2. Recessed Notice Board Frame & Cork Backing
  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.panelW, L.panelH, L.panelD, L.borderW, L.recessD, 0.014 * S, { face: '+z' }
  ));
  const frameMesh = markNamedPart(makeMesh('board_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.panelCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkW = L.panelW - L.borderW * 2 - 0.008 * S;
  const corkH = L.panelH - L.borderW * 2 - 0.008 * S;
  const corkThick = 0.012 * S;
  const corkGeo = makeRoundedBox(corkW, corkH, corkThick, 0.004 * S, 1, 2.2);
  const corkMesh = markNamedPart(makeMesh('board_cork_backing', corkGeo, matCork));
  corkMesh.position.set(0, L.panelCenterY, L.recessBackZ + corkThick * 0.5 + 0.002 * S);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // 4 Wrought-Iron Corner Brackets on Front Frame
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const brk = makeMesh(`frame_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matIron);
      brk.position.set(sx * (L.panelW * 0.5 - 0.048 * S), L.panelCenterY + sy * (L.panelH * 0.5 - 0.048 * S), L.panelD * 0.5 + 0.006 * S);
      animGroup.add(brk);

      const bBolt = makeMesh(`frame_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bBolt.position.set(sx * (L.panelW * 0.5 - 0.048 * S), L.panelCenterY + sy * (L.panelH * 0.5 - 0.048 * S), L.panelD * 0.5 + 0.016 * S);
      animGroup.add(bBolt);
    }
  }
  bracketGeo.dispose();

  // Back-3/4 Carpentry Detail: 3 Horizontal Ledger Planks + X-Braces + Iron Straps
  const backPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW - 0.08 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  for (const [idx, yFrac] of [[1, -0.34], [2, 0.0], [3, 0.34]]) {
    const bp = makeMesh(`back_ledger_plank_${idx}`, backPlankGeo, matWoodDark);
    bp.position.set(0, L.panelCenterY + L.panelH * yFrac, -L.panelD * 0.5 - 0.012 * S);
    animGroup.add(bp);
  }
  backPlankGeo.dispose();

  const backZ = -L.panelD * 0.5 - 0.024 * S;
  makeStrutBetween(
    'back_cross_brace_1',
    [-L.panelW * 0.40, L.panelCenterY - L.panelH * 0.34, backZ],
    [L.panelW * 0.40, L.panelCenterY + L.panelH * 0.34, backZ],
    [0.026 * S, 0.026 * S],
    matWood,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'back_cross_brace_2',
    [L.panelW * 0.40, L.panelCenterY - L.panelH * 0.34, backZ - 0.018 * S],
    [-L.panelW * 0.40, L.panelCenterY + L.panelH * 0.34, backZ - 0.018 * S],
    [0.026 * S, 0.026 * S],
    matWood,
    { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
  );

  // 3. Carved Header Beam & "GUILD BOUNTIES" Canvas Decal
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.018 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('header_sign_beam', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_bounty_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD BOUNTIES', w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 128, roughness: 0.48, metalness: 0.14 });
  mountSurfaceDecal('header_bounty_decal', headerMesh, matHeaderDecal, [L.panelW * 0.84, L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Pitched Flared Shingled Roof Canopy & Gable Pediments
  const roofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }));
  const roofMesh = markNamedPart(makeMesh('roof_canopy', roofGeo, matWoodDark));
  roofMesh.position.set(0, L.roofEaveY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.06 * S, 0.082 * S, 0.115 * S, 0.018 * S, 1, 2.6));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_cap', ridgeGeo, matWood));
  ridgeMesh.position.set(0, L.roofPeakY + 0.032 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.052 * S, 0.025 * S], [0.024 * S, 0.065 * S],
    [0.038 * S, 0.105 * S], [0.012 * S, 0.155 * S], [0, 0.175 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.5 - 0.04 * S), L.roofPeakY + 0.055 * S, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Gable end triangular pediments (left & right) + front pediment fascia
  const gablePts = [
    [-L.roofD * 0.40, 0],
    [L.roofD * 0.40, 0],
    [0, L.roofPitchH - 0.03 * S]
  ];
  const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.06 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const gable = makeMesh(`roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gable.position.set(sx * (L.postX + 0.01 * S), L.roofEaveY + 0.01 * S, 0);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  // Top-Down Shingle Row Ribs for Silhouette Depth
  const shingleStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW - 0.04 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    for (const [rowIdx, frac] of [[1, 0.28], [2, 0.62]]) {
      const zPos = sz * (L.roofD * 0.44 * (1 - frac));
      const yPos = L.roofEaveY + L.roofPitchH * frac + 0.018 * S;
      const strip = makeMesh(`roof_shingle_rib_${sz > 0 ? 'f' : 'b'}_${rowIdx}`, shingleStripGeo, matWood);
      strip.position.set(0, yPos, zPos);
      strip.rotation.x = sz * Math.atan2(L.roofPitchH, L.roofD * 0.5) * 0.92;
      animGroup.add(strip);
    }
  }
  shingleStripGeo.dispose();

  // 5. Bottom Quest Ledge & Cozy Rolled Scroll + Wax Inkpot
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.012 * S, 1, L.smooth));
  const ledgeMesh = markNamedPart(makeMesh('board_bottom_ledge', ledgeGeo, matWood));
  ledgeMesh.position.set(0, L.ledgeY, L.ledgeZ);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `ledge_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.ledgeW * 0.34), L.ledgeY - 0.14 * S, L.panelD * 0.35],
      [sx * (L.ledgeW * 0.34), L.ledgeY - 0.01 * S, L.ledgeZ + L.ledgeD * 0.25],
      [0.020 * S, 0.016 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Rolled Bounty Scroll resting on the -X side of the bottom ledge
  const rScroll = 0.028 * S;
  const scrollGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.13 * S], [rScroll, -0.13 * S], [rScroll * 0.96, 0], [rScroll, 0.13 * S], [0, 0.13 * S]
  ], 10));
  const scrollMesh = makeMesh('ledge_bounty_scroll', scrollGeo, matParchment);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = 0.18;
  scrollMesh.position.set(-L.ledgeW * 0.32, L.ledgeY + L.ledgeH * 0.5 + rScroll - 0.005 * S, L.ledgeZ + 0.008 * S);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const ribbonGeo = new THREE.TorusGeometry(rScroll * 1.02, 0.006 * S, 6, 12);
  const scrollRibbon = makeMesh('ledge_scroll_ribbon', ribbonGeo, matWax);
  scrollRibbon.rotation.y = Math.PI * 0.5 + 0.18;
  scrollRibbon.position.copy(scrollMesh.position);
  animGroup.add(scrollRibbon);
  ribbonGeo.dispose();

  // 6. Dynamic Bounty Posters (2..6) with Custom Canvas Art, Wax Seals & Pinned Dagger
  const posterSpecs = [
    { title: 'WYVERN', reward: '1200 GP', badge: '#B83344', wMul: 1.06, hMul: 1.08 },
    { title: 'GOBLIN KING', reward: '650 GP', badge: '#3B6E4C', wMul: 0.96, hMul: 0.98 },
    { title: 'BANDIT RAID', reward: '400 GP', badge: '#4E5866', wMul: 1.00, hMul: 0.95 },
    { title: 'LOST RELIC', reward: '900 GP', badge: '#2F6FD6', wMul: 0.94, hMul: 1.04 },
    { title: 'DIRE WOLF', reward: '520 GP', badge: '#7A4E2D', wMul: 0.98, hMul: 0.96 },
    { title: 'CRYPT LICH', reward: '1500 GP', badge: '#7C3AED', wMul: 1.02, hMul: 1.02 }
  ];

  const cols = posterCount <= 2 ? 2 : posterCount <= 4 ? 2 : 3;
  const rows = posterCount <= 2 ? 1 : 2;
  const cellW = (corkW - 0.08 * S) / cols;
  const cellH = (corkH - 0.08 * S) / rows;
  const basePosterW = Math.min(cellW * 0.80, 0.36 * S);
  const basePosterH = Math.min(cellH * 0.80, 0.41 * S);
  const posterThick = 0.008 * S;
  const posterZ = L.recessBackZ + corkThick + posterThick * 0.5 + 0.004 * S;

  const tackGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const rSeal = 0.022 * S;
  const sealGeo = makeLatheProfile([
    [0, 0], [rSeal, 0], [rSeal * 0.92, 0.008 * S], [0, 0.009 * S]
  ], 10);

  for (let i = 0; i < posterCount; i++) {
    const spec = posterSpecs[i % posterSpecs.length];
    const row = Math.floor(i / cols);
    const itemsInRow = row === rows - 1 ? posterCount - row * cols : cols;
    const colInRow = i - row * cols;

    const rowSpan = itemsInRow * cellW;
    const px = -rowSpan * 0.5 + (colInRow + 0.5) * cellW + (rand() - 0.5) * 0.028 * S;
    const py = rows === 1
      ? L.panelCenterY + (rand() - 0.5) * 0.04 * S
      : L.panelCenterY + (row === 0 ? 0.24 : -0.24) * corkH + (rand() - 0.5) * 0.022 * S;
    const tiltZ = (rand() - 0.5) * 0.095;

    const pW = basePosterW * spec.wMul;
    const pH = basePosterH * spec.hMul;
    const pGeo = makeRoundedBox(pW, pH, posterThick, 0.003 * S, 1, 2.2);
    const pMesh = makeMesh(`bounty_poster_${i + 1}`, pGeo, matParchment);
    pMesh.position.set(px, py, posterZ + (i % 2) * 0.002 * S);
    pMesh.rotation.z = tiltZ;
    animGroup.add(pMesh);
    pGeo.dispose();

    const matPosterDecal = makeCanvasDecal(`mat_poster_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F3E5C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4C2E';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = '#5A2218';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('WANTED', w * 0.5, 48, w - 40);

      ctx2d.fillStyle = spec.badge;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.44, 54, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.44 - 32);
      ctx2d.lineTo(w * 0.5 + 26, h * 0.44 + 18);
      ctx2d.lineTo(w * 0.5 - 26, h * 0.44 + 18);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = '#3A2416';
      ctx2d.font = 'bold 24px Georgia, serif';
      ctx2d.fillText(spec.title, w * 0.5, h * 0.72, w - 36);

      ctx2d.fillStyle = '#8F5B14';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.fillText(spec.reward, w * 0.5, h * 0.86, w - 36);
    }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0 });

    mountSurfaceDecal(`bounty_poster_art_${i + 1}`, pMesh, matPosterDecal, [pW * 0.92, pH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const tack = makeMesh(`poster_tack_${i + 1}`, tackGeo, matBrass);
    tack.position.set(px - Math.sin(tiltZ) * (pH * 0.42), py + Math.cos(tiltZ) * (pH * 0.42), posterZ + posterThick * 0.65);
    animGroup.add(tack);

    const seal = makeMesh(`poster_wax_seal_${i + 1}`, sealGeo, matWax);
    seal.rotation.x = Math.PI * 0.5;
    seal.position.set(px + pW * 0.28, py - pH * 0.34, posterZ + posterThick * 0.55);
    animGroup.add(seal);

    // Hero Asymmetry: Pinned Iron Dagger skewering the top-right corner of the #1 high-bounty poster
    if (i === 0 && posterCount >= 3) {
      const daggerGroup = new THREE.Group();
      daggerGroup.name = 'pinned_bounty_dagger';
      daggerGroup.position.set(px + pW * 0.34, py + pH * 0.36, posterZ + 0.008 * S);
      daggerGroup.rotation.set(0.52, -0.22, -0.45);

      const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.14 * S, 0.026 * S, 0.032 * S, 0.010 * S, 0.35));
      const blade = makeMesh('dagger_blade', bladeGeo, matIron);
      blade.rotation.x = Math.PI;
      blade.position.set(0, 0.06 * S, 0);
      daggerGroup.add(blade);
      bladeGeo.dispose();

      const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.8));
      const guard = makeMesh('dagger_guard', guardGeo, matBrass);
      guard.position.set(0, 0.065 * S, 0);
      daggerGroup.add(guard);
      guardGeo.dispose();

      const hiltGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.045 * S], [0.013 * S, 0.088 * S],
        [0.022 * S, 0.105 * S], [0, 0.122 * S]
      ], 8);
      const hilt = makeMesh('dagger_hilt', hiltGeo, matWoodDark);
      hilt.position.set(0, 0.072 * S, 0);
      daggerGroup.add(hilt);
      hiltGeo.dispose();

      animGroup.add(daggerGroup);
    }
  }
  tackGeo.dispose(); sealGeo.dispose(); boltGeo.dispose();

  // 7. Optional Gilded Guild Crest & Swinging Wrought-Iron Brass Lantern
  if (hasLanternAndCrest) {
    // Heraldic Guild Shield Crest mounted centered above header beam
    const shieldPts = [
      [-0.14 * S, 0.13 * S], [0.14 * S, 0.13 * S],
      [0.13 * S, -0.02 * S], [0, -0.16 * S], [-0.13 * S, -0.02 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.036 * S, 0.009 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const shieldMesh = markNamedPart(makeMesh('guild_shield_crest', shieldGeo, matBrass));
    shieldMesh.position.set(0, L.roofEaveY + 0.16 * S, L.roofD * 0.24);
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    const crestInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.095 * S, 0.088 * S], [0.095 * S, 0.088 * S], [0.088 * S, -0.01 * S], [0, -0.105 * S], [-0.088 * S, -0.01 * S]],
      0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const crestInlay = makeMesh('guild_shield_inlay', crestInlayGeo, matWax);
    crestInlay.position.set(0, L.roofEaveY + 0.16 * S, L.roofD * 0.24 + 0.018 * S);
    animGroup.add(crestInlay);
    crestInlayGeo.dispose();

    const crestGem = makeMesh('guild_shield_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matGlow, false);
    crestGem.position.set(0, L.roofEaveY + 0.165 * S, L.roofD * 0.24 + 0.034 * S);
    animGroup.add(crestGem);

    // Overhanging Wrought-Iron Scroll Arm on +X Post
    const armCurve = [
      [L.postX + L.postW * 0.30, L.postTopY - 0.26 * S, 0],
      [L.postX + 0.18 * S, L.postTopY - 0.16 * S, 0],
      [L.lanternPivotX, L.lanternPivotY + 0.03 * S, 0],
      [L.lanternPivotX + 0.04 * S, L.lanternPivotY + 0.06 * S, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armCurve, [0.018 * S, 0.016 * S, 0.014 * S, 0.010 * S], 12, 8));
    const armMesh = markNamedPart(makeMesh('lantern_iron_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [L.postX + L.postW * 0.30, L.postTopY - 0.50 * S, 0],
      [L.postX + 0.26 * S, L.postTopY - 0.18 * S, 0],
      [0.012 * S, 0.011 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    // Swinging Lantern Pivot (Zeroed Rest Pose + Gentle Sway Idle Motion)
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternPivotX, L.lanternPivotY, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));

    // Chain link bridging arm to lantern cap
    makeStrutBetween(
      'lantern_chain_link',
      [0, 0.02 * S, 0],
      [0, -0.10 * S, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: lanternPivot }
    );

    const rLantern = 0.095 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.09 * S], [0.018 * S, -0.09 * S], [0.028 * S, -0.12 * S],
      [rLantern * 1.12, -0.175 * S], [rLantern * 0.92, -0.195 * S], [0, -0.195 * S]
    ], 8));
    const lanternCap = makeMesh('lantern_brass_cap', capGeo, matBrass);
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const baseBowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.375 * S], [rLantern * 0.88, -0.375 * S], [rLantern * 0.72, -0.415 * S],
      [0.022 * S, -0.455 * S], [0, -0.470 * S]
    ], 8));
    const lanternBase = makeMesh('lantern_brass_base', baseBowlGeo, matBrass);
    lanternPivot.add(lanternBase);
    baseBowlGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.192 * S], [rLantern * 0.78, -0.192 * S], [rLantern * 0.68, -0.378 * S], [0, -0.378 * S]
    ], 8);
    const lanternGlass = makeMesh('lantern_glass_pane', glassGeo, matGlass, false);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.235 * S], [0.024 * S, -0.265 * S], [0.036 * S, -0.315 * S],
      [0.028 * S, -0.355 * S], [0, -0.365 * S]
    ], 8);
    const lanternCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanternPivot.add(lanternCore);
    flameGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
      makeStrutBetween(
        `lantern_cage_rib_${c + 1}`,
        [Math.cos(ang) * rLantern * 0.86, -0.185 * S, Math.sin(ang) * rLantern * 0.86],
        [Math.cos(ang) * rLantern * 0.76, -0.382 * S, Math.sin(ang) * rLantern * 0.76],
        [0.007 * S, 0.007 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 5, parent: lanternPivot }
      );
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.panelD * 0.5 + 0.45 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.ledgeW * 0.24, L.ledgeY + L.ledgeH * 0.5, L.ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofPeakY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([frameMesh, headerMesh], {
    name: 'col_board_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(roofMesh, {
    name: 'col_roof_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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