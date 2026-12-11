// Asset: wish_board | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festival wooden wish board with flared canopy roof, hanging ema plaques, glowing side lanterns, and writing shelf.
// Rig: static_diorama (zeroed lantern sway pivots) | Archetype: interactive_prop (#11)

export const meta = {
  id: 'wish_board',
  name: 'Festival Wish Board',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['holiday', 'festival', 'wish', 'board', 'shrine', 'signage', 'lantern', 'wood', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front standing position for citizens writing or hanging a wish plaque',
    top_stack: 'Writing shelf surface for placing extra inkpots, brushes, or small offerings',
    slot_1: 'Left hanging rail anchor for a player-authored wish plaque or charm',
    slot_2: 'Center hanging rail anchor for a player-authored wish plaque or charm',
    slot_3: 'Right hanging rail anchor for a player-authored wish plaque or charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shrine_vermilion',
      options: ['shrine_vermilion', 'cozy_cedar', 'moonlit_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.95,
      min: 1.55,
      max: 2.35,
      step: 0.05
    },
    plaqueRows: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLanterns: {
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
      label: 'Festival Vermilion Board',
      values: { colorway: 'shrine_vermilion', accentColor: '', boardWidth: 1.95, plaqueRows: 2, hasLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Village Cedar Board',
      values: { colorway: 'cozy_cedar', accentColor: '', boardWidth: 1.55, plaqueRows: 1, hasLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Wish Pavilion',
      values: { colorway: 'shrine_vermilion', accentColor: '#FF9E2C', boardWidth: 2.35, plaqueRows: 3, hasLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Lantern Night Board',
      values: { colorway: 'moonlit_indigo', accentColor: '#00E5FF', boardWidth: 2.05, plaqueRows: 2, hasLanterns: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Cedar Plaque Rack',
      values: { colorway: 'cozy_cedar', accentColor: '#FF3B6B', boardWidth: 2.20, plaqueRows: 3, hasLanterns: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'festival_paper_lantern',
    'wooden_ema_plaque_set',
    'shrine_offering_box',
    'stone_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shrine_vermilion', 'cozy_cedar', 'moonlit_indigo'], 'shrine_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.55, 2.35, 1.95);
  const plaqueRows = clampInt(options.plaqueRows, 1, 3, 2);
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, plaqueRows, hasLanterns, nightMode, scale: scaleVal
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
    shrine_vermilion: {
      wood: '#8C4E2E',
      frame: '#B83A2D',
      plaque: '#E8C998',
      plaqueAlt: '#FFF4DE',
      roof: '#3B424D',
      stone: '#7B828C',
      iron: '#353B45',
      brass: '#D9A74A',
      ribbon: '#C93B4B',
      glow: '#FF9E2C',
      bannerBg: '#4A211B',
      bannerInk: '#FFF6E5'
    },
    cozy_cedar: {
      wood: '#9A683B',
      frame: '#6E4726',
      plaque: '#EAD2A6',
      plaqueAlt: '#F8E9CA',
      roof: '#4F5D4E',
      stone: '#838990',
      iron: '#3B4048',
      brass: '#D4A24C',
      ribbon: '#D4573B',
      glow: '#FFB347',
      bannerBg: '#3D2B1B',
      bannerInk: '#FFF6E5'
    },
    moonlit_indigo: {
      wood: '#5E473B',
      frame: '#2E4369',
      plaque: '#E2D4BC',
      plaqueAlt: '#EEF5FB',
      roof: '#2A3347',
      stone: '#6B7485',
      iron: '#2D3440',
      brass: '#D6B15C',
      ribbon: '#4F7FD6',
      glow: '#00E5FF',
      bannerBg: '#1D2942',
      bannerInk: '#EEF5FB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.shrine_vermilion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = boardWidth * S;
  const postHalfX = frameW * 0.5;
  const plinthW = 0.28 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.44 * S;
  const postW = 0.125 * S;
  const postD = 0.125 * S;
  const postH = 2.04 * S;
  const postBaseY = plinthH - 0.02 * S;
  const eaveY = postBaseY + postH;
  const boardBotY = 0.72 * S;
  const boardTopY = 1.76 * S;
  const boardH = boardTopY - boardBotY;
  const boardInnerW = frameW - postW * 1.12;
  const boardThick = 0.068 * S;
  const headerH = 0.24 * S;
  const headerW = boardInnerW * 0.86;
  const headerY = boardTopY + 0.14 * S;
  const roofW = frameW + 0.62 * S;
  const roofD = 0.88 * S;
  const roofPitchH = 0.34 * S;
  const roofThick = 0.055 * S;
  const roofBaseY = eaveY + 0.015 * S;
  const roofSag = 0.12;
  const shelfW = 0.52 * S;
  const shelfD = 0.20 * S;
  const shelfY = boardBotY + 0.05 * S;
  const shelfX = postHalfX - postW * 0.5 - shelfW * 0.5 - 0.08 * S;
  const shelfZ = boardThick * 0.5 + shelfD * 0.5 + 0.015 * S;
  const railZ = boardThick * 0.5 + 0.045 * S;

  const L = strictLayout({
    S, frameW, postHalfX, plinthW, plinthH, plinthD,
    postW, postD, postH, postBaseY, eaveY,
    boardBotY, boardTopY, boardH, boardInnerW, boardThick,
    headerH, headerW, headerY,
    roofW, roofD, roofPitchH, roofThick, roofBaseY, roofSag,
    shelfW, shelfD, shelfY, shelfX, shelfZ, railZ,
    plaqueRows, hasLanterns: hasLanterns ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_wish_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matFrame = makeMat('mat_wish_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.56, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matPlaque = makeMat('mat_wish_plaque', 'wood_natural', {
    color: pal.plaque, roughness: 0.68, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matPlaqueAlt = makeMat('mat_wish_plaque_alt', 'cloth_accent', {
    color: pal.plaqueAlt, roughness: 0.64, metalness: 0.02
  });
  const matRoof = makeMat('mat_wish_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.62, metalness: 0.05, microTexture: true, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_wish_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_wish_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_wish_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRibbon = makeMat('mat_wish_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLanternGlow = makeMat('mat_wish_lantern_glow', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.44,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHeaderDecal = makeCanvasDecal('mat_wish_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.ribbon;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const drawStar = (cx, cy, rOuter, rInner) => {
      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const r = i % 2 === 0 ? rOuter : rInner;
        const px = cx + Math.cos(ang) * r;
        const py = cy + Math.sin(ang) * r;
        if (i === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    };
    drawStar(58, h * 0.5, 22, 10);
    drawStar(w - 58, h * 0.5, 22, 10);
    ctx2d.fillStyle = pal.bannerInk;
    ctx2d.font = 'bold 50px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WISH BOARD', w * 0.5, h * 0.52, w - 165);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

  const matPlaqueEmblem = makeCanvasDecal('mat_wish_plaque_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(20, 26, w - 40, h - 52);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.56, h * 0.40, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WISH', w * 0.5, h * 0.75, w - 64);
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shrine_vermilion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wish_wood) matByName.mat_wish_wood.color.set(p.wood);
    if (matByName.mat_wish_frame) matByName.mat_wish_frame.color.set(p.frame);
    if (matByName.mat_wish_plaque) matByName.mat_wish_plaque.color.set(p.plaque);
    if (matByName.mat_wish_plaque_alt) matByName.mat_wish_plaque_alt.color.set(p.plaqueAlt);
    if (matByName.mat_wish_roof) matByName.mat_wish_roof.color.set(p.roof);
    if (matByName.mat_wish_stone) matByName.mat_wish_stone.color.set(p.stone);
    if (matByName.mat_wish_iron) matByName.mat_wish_iron.color.set(p.iron);
    if (matByName.mat_wish_brass) matByName.mat_wish_brass.color.set(p.brass);
    if (matByName.mat_wish_ribbon) matByName.mat_wish_ribbon.color.set(p.ribbon);
    if (matByName.mat_wish_lantern_glow) {
      setDayEmissive(matByName.mat_wish_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_wish_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Grounded stone footings, iron base collars, and twin main timber posts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.90));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.095 * S, L.postD + 0.032 * S, 0.012 * S, 1, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, smooth);
  const footBraceGeo = makeRoundedBox(0.08 * S, 0.075 * S, L.plinthD * 0.82, 0.012 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfX;

    const plinth = markNamedPart(makeMesh(`wish_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const shoe = makeMesh(`wish_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.038 * S, 0);
    animGroup.add(shoe);

    const post = markNamedPart(makeMesh(`wish_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const footBeam = makeMesh(`wish_foot_brace_${tag}`, footBraceGeo, matWood);
    footBeam.position.set(px, L.plinthH + 0.055 * S, 0);
    animGroup.add(footBeam);

    // Front and rear stabilizer struts from stone plinth edge into post
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `wish_foot_strut_${tag}_${fTag}`,
        [px, L.plinthH + 0.02 * S, sz * (L.plinthD * 0.38)],
        [px, L.plinthH + 0.34 * S, sz * (L.postD * 0.35)],
        [0.024 * S, 0.022 * S],
        matWood,
        { embed: 0.022 * S, parent: animGroup }
      );
    }

    // Upper knee brace from post into top tie beam
    makeStrutBetween(
      `wish_eave_brace_${tag}`,
      [px - sx * 0.04 * S, L.eaveY - 0.28 * S, 0],
      [px - sx * 0.26 * S, L.eaveY - 0.04 * S, 0],
      [0.024 * S, 0.024 * S],
      matWood,
      { embed: 0.025 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose(); shoeGeo.dispose(); postGeo.dispose(); footBraceGeo.dispose();

  // Horizontal structural beams (low sill, bottom board rail, top board rail, eave tie beam)
  const sillGeo = makeRoundedBox(L.frameW + 0.06 * S, 0.085 * S, 0.095 * S, 0.012 * S, 1, smooth);
  const sillMesh = makeMesh('wish_lower_sill', sillGeo, matWood);
  sillMesh.position.set(0, 0.34 * S, 0);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const tieBeamGeo = makeRoundedBox(L.frameW + 0.34 * S, 0.105 * S, 0.135 * S, 0.015 * S, 2, smooth);
  const tieBeam = markNamedPart(makeMesh('wish_eave_beam', tieBeamGeo, matFrame));
  tieBeam.position.set(0, L.eaveY - 0.04 * S, 0);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // 2. Main Recessed Wish Board Frame & Back-3/4 Timber Cross-Bracing
  const boardGeo = makeRecessedPanel(L.boardInnerW, L.boardH, L.boardThick, 0.055 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('wish_board_panel', boardGeo, matWood));
  boardMesh.position.set(0, L.boardBotY + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Back-view slatted trim & diagonal braces for full 360-degree polish
  const backZ = -L.boardThick * 0.5 - 0.016 * S;
  const backBattenGeo = makeRoundedBox(L.boardInnerW - 0.06 * S, 0.055 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  for (const [bi, by] of [[1, L.boardBotY + 0.14 * S], [2, L.boardTopY - 0.14 * S]]) {
    const batten = makeMesh(`wish_back_batten_${bi}`, backBattenGeo, matFrame);
    batten.position.set(0, by, backZ);
    animGroup.add(batten);
  }
  backBattenGeo.dispose();

  makeStrutBetween(
    'wish_back_brace_1',
    [-L.boardInnerW * 0.42, L.boardBotY + 0.14 * S, backZ - 0.006 * S],
    [L.boardInnerW * 0.42, L.boardTopY - 0.14 * S, backZ - 0.006 * S],
    0.018 * S,
    matWood,
    { embed: 0.015 * S, parent: animGroup }
  );
  makeStrutBetween(
    'wish_back_brace_2',
    [L.boardInnerW * 0.42, L.boardBotY + 0.14 * S, backZ - 0.006 * S],
    [-L.boardInnerW * 0.42, L.boardTopY - 0.14 * S, backZ - 0.006 * S],
    0.018 * S,
    matWood,
    { embed: 0.015 * S, parent: animGroup }
  );

  // Brass corner brackets and rivets on front frame corners
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bx = sx * (L.boardInnerW * 0.5 - 0.03 * S);
      const by = L.boardBotY + L.boardH * 0.5 + sy * (L.boardH * 0.5 - 0.03 * S);
      const brk = makeMesh(`wish_frame_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(bx, by, L.boardThick * 0.5 + 0.006 * S);
      animGroup.add(brk);

      const rv = makeMesh(`wish_frame_rivet_${tag}`, rivetGeo, matIron);
      rv.position.set(bx, by, L.boardThick * 0.5 + 0.019 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // 3. Header Signboard Plaque with Canvas Decal
  const headerGeo = makeRecessedPanel(L.headerW, L.headerH, 0.056 * S, 0.026 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const headerMesh = markNamedPart(makeMesh('wish_header_sign', headerGeo, matFrame));
  headerMesh.position.set(0, L.headerY, 0.038 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('wish_header_decal', headerMesh, matHeaderDecal, [L.headerW * 0.86, L.headerH * 0.72], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Flared Festival Canopy Roof, Ridge Beam, Finials & Rafters
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('wish_canopy_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgePeakY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08 * S, 0.085 * S, 0.095 * S, 0.016 * S, 2, smooth));
  const ridgeBeam = markNamedPart(makeMesh('wish_roof_ridge', ridgeBeamGeo, matFrame));
  ridgeBeam.position.set(0, ridgePeakY + 0.026 * S, 0);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.115 * S, 0.016 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`wish_ridge_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.position.set(sx * (L.roofW * 0.5 + 0.03 * S), ridgePeakY + 0.028 * S, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Underside rafters & gable brackets
  const rafterCount = 5;
  for (let i = 0; i < rafterCount; i++) {
    const t = rafterCount === 1 ? 0 : (i / (rafterCount - 1)) * 2 - 1;
    const rx = t * (L.frameW * 0.46);
    for (const sz of [-1, 1]) {
      const eaveZ = sz * (L.roofD * 0.42);
      const yEave = L.roofBaseY + evalFlaredRoofY(rx, eaveZ, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') - 0.02 * S;
      const yTop = L.roofBaseY + evalFlaredRoofY(rx, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') - 0.03 * S;
      makeStrutBetween(
        `wish_rafter_${i + 1}_${sz > 0 ? 'f' : 'b'}`,
        [rx, yTop, 0],
        [rx, yEave, eaveZ],
        0.022 * S,
        matWood,
        { embed: 0.018 * S, parent: animGroup }
      );
    }
  }

  // 5. Horizontal Hanging Rails & Ema Wish Plaques (Controlled by plaqueRows)
  const plaqueW = 0.135 * S;
  const plaqueH = 0.165 * S;
  const plaqueThick = 0.018 * S;
  const plaqueGeo = makeBeveledExtrude(
    [
      [-plaqueW * 0.5, -plaqueH * 0.5],
      [plaqueW * 0.5, -plaqueH * 0.5],
      [plaqueW * 0.5, plaqueH * 0.22],
      [0, plaqueH * 0.5],
      [-plaqueW * 0.5, plaqueH * 0.22]
    ],
    plaqueThick,
    0.004 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );

  const usableW = L.boardInnerW - 0.24 * S;
  const plaquesPerRow = Math.max(4, Math.min(8, Math.floor(usableW / (plaqueW + 0.065 * S))));
  const rowSpanY = L.boardH - 0.24 * S;
  const rRail = 0.013 * S;
  const railGeo = new THREE.CylinderGeometry(rRail, rRail, L.boardInnerW - 0.06 * S, 10);
  railGeo.rotateZ(Math.PI / 2);

  let featuredPlaqueMesh = null;
  for (let row = 0; row < L.plaqueRows; row++) {
    const fracY = L.plaqueRows === 1 ? 0.56 : 0.84 - (row / (L.plaqueRows - 1)) * 0.58;
    const railY = L.boardBotY + 0.12 * S + fracY * rowSpanY;

    const rail = makeMesh(`wish_plaque_rail_${row + 1}`, railGeo, matIron);
    rail.position.set(0, railY, L.railZ);
    animGroup.add(rail);

    // Rail standoffs into board frame
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `wish_rail_standoff_${row + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.boardInnerW * 0.45), railY, L.boardThick * 0.42],
        [sx * (L.boardInnerW * 0.45), railY, L.railZ],
        0.012 * S,
        matBrass,
        { embed: 0.014 * S, parent: animGroup }
      );
    }

    const rowCount = row % 2 === 1 ? Math.max(3, plaquesPerRow - 1) : plaquesPerRow;
    const stepX = rowCount > 1 ? (usableW - plaqueW) / (rowCount - 1) : 0;

    for (let col = 0; col < rowCount; col++) {
      const px = rowCount > 1 ? -((rowCount - 1) * 0.5 * stepX) + col * stepX : 0;
      const cordLen = (0.042 + (row === 0 && col === Math.floor(rowCount / 2) ? 0.0 : (rand() - 0.5) * 0.012)) * S;
      const py = railY - cordLen - plaqueH * 0.48;
      const pz = L.railZ + 0.008 * S;
      const isCenterHero = row === 0 && col === Math.floor(rowCount / 2);
      const pMat = (row + col) % 3 === 0 ? matPlaqueAlt : matPlaque;

      makeStrutBetween(
        `wish_cord_${row + 1}_${col + 1}`,
        [px, railY, L.railZ],
        [px, py + plaqueH * 0.44, pz],
        0.0045 * S,
        matRibbon,
        { embed: 0.008 * S, radialSeg: 6, shadow: false, parent: animGroup }
      );

      const plaque = makeMesh(`wish_plaque_${row + 1}_${col + 1}`, plaqueGeo, pMat);
      plaque.position.set(px, py, pz);
      if (!isCenterHero) {
        plaque.rotation.set(
          (rand() - 0.5) * 0.06,
          (rand() - 0.5) * 0.08,
          (rand() - 0.5) * 0.14
        );
      } else {
        featuredPlaqueMesh = markNamedPart(plaque);
      }
      animGroup.add(plaque);
    }
  }
  railGeo.dispose();
  plaqueGeo.dispose();

  if (featuredPlaqueMesh) {
    mountSurfaceDecal('wish_featured_plaque_decal', featuredPlaqueMesh, matPlaqueEmblem, [plaqueW * 0.82, plaqueH * 0.72], {
      face: '+z',
      offsetUV: [0, -0.012 * S],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 6. Asymmetric Writing Shelf, Ink/Brush Cup, Blank Plaque Stack & Ribbon Tassel
  const shelfGeo = makeRoundedBox(L.shelfW, 0.036 * S, L.shelfD, 0.009 * S, 1, smooth);
  const shelfMesh = markNamedPart(makeMesh('wish_writing_shelf', shelfGeo, matWood));
  shelfMesh.position.set(L.shelfX, L.shelfY, L.shelfZ);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    const bx = L.shelfX + sx * (L.shelfW * 0.34);
    makeStrutBetween(
      `wish_shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
      [bx, L.shelfY - 0.14 * S, L.boardThick * 0.40],
      [bx, L.shelfY - 0.012 * S, L.shelfZ + L.shelfD * 0.24],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, parent: animGroup }
    );
  }

  const shelfTopY = L.shelfY + 0.018 * S;
  const rCup = 0.034 * S;
  const cupH = 0.082 * S;
  const cupGeo = makeLatheProfile([
    [0, 0],
    [rCup * 0.84, 0],
    [rCup, cupH * 0.45],
    [rCup * 0.94, cupH],
    [rCup * 0.74, cupH],
    [rCup * 0.70, cupH * 0.22],
    [0, cupH * 0.22]
  ], 14);
  const cupMesh = makeMesh('wish_brush_cup', cupGeo, matFrame);
  cupMesh.position.set(L.shelfX + L.shelfW * 0.28, shelfTopY, L.shelfZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // Calligraphy brush resting inside the cup
  makeStrutBetween(
    'wish_calligraphy_brush',
    [L.shelfX + L.shelfW * 0.28 - 0.008 * S, shelfTopY + 0.02 * S, L.shelfZ - 0.005 * S],
    [L.shelfX + L.shelfW * 0.28 + 0.045 * S, shelfTopY + 0.165 * S, L.shelfZ + 0.022 * S],
    [0.006 * S, 0.009 * S],
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  // Neat stack of 3 blank wooden wish plaques on the left side of the writing shelf
  const stackGeo = makeRoundedBox(0.145 * S, 0.016 * S, 0.105 * S, 0.004 * S, 1, 2.5);
  for (let si = 0; si < 3; si++) {
    const blank = makeMesh(`wish_blank_stack_${si + 1}`, stackGeo, matPlaque);
    blank.position.set(L.shelfX - L.shelfW * 0.18, shelfTopY + 0.008 * S + si * 0.0165 * S, L.shelfZ);
    blank.rotation.y = (si - 1) * 0.08;
    animGroup.add(blank);
  }
  stackGeo.dispose();

  // Asymmetric festival ribbon knot & charm on opposite post (-X)
  const knotGeo = makeRoundedBox(0.058 * S, 0.045 * S, 0.042 * S, 0.012 * S, 1, 2.4);
  const knot = makeMesh('wish_post_ribbon_knot', knotGeo, matRibbon);
  knot.position.set(-L.postHalfX, L.boardBotY + 0.28 * S, L.postD * 0.5 + 0.012 * S);
  animGroup.add(knot);
  knotGeo.dispose();

  const tailGeo = makeRoundedBox(0.026 * S, 0.19 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [ti, dx, rz] of [[1, -0.018, 0.14], [2, 0.018, -0.18]]) {
    const tail = makeMesh(`wish_ribbon_tail_${ti}`, tailGeo, matRibbon);
    tail.position.set(-L.postHalfX + dx * S, L.boardBotY + 0.17 * S, L.postD * 0.5 + 0.014 * S);
    tail.rotation.z = rz;
    animGroup.add(tail);
  }
  tailGeo.dispose();

  // 7. Optional Hanging Paper Lanterns on Zeroed Sway Pivots (hasLanterns)
  if (hasLanterns) {
    const rLantern = 0.125 * S;
    const lanternH = 0.28 * S;
    const lanternBodyGeo = makeLatheProfile([
      [0, -lanternH * 0.5],
      [rLantern * 0.42, -lanternH * 0.5],
      [rLantern * 0.88, -lanternH * 0.30],
      [rLantern, 0],
      [rLantern * 0.88, lanternH * 0.30],
      [rLantern * 0.42, lanternH * 0.5],
      [0, lanternH * 0.5]
    ], 16);
    const rCap = rLantern * 0.48;
    const capLanternGeo = makeLatheProfile([
      [0, 0],
      [rCap, 0],
      [rCap * 0.92, 0.028 * S],
      [0, 0.028 * S]
    ], 14);
    const tasselGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.024 * S, -0.095 * S],
      [0, -0.105 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const hookX = sx * (L.postHalfX + 0.22 * S);
      const hookY = L.eaveY - 0.05 * S;
      const hookZ = 0.14 * S;

      // Iron hanging bracket bridging post to lantern hook
      makeStrutBetween(
        `wish_lantern_arm_${tag}`,
        [sx * L.postHalfX, L.eaveY - 0.04 * S, 0.02 * S],
        [hookX, hookY, hookZ],
        0.014 * S,
        matIron,
        { embed: 0.022 * S, parent: animGroup }
      );
      makeStrutBetween(
        `wish_lantern_brace_${tag}`,
        [sx * L.postHalfX, L.eaveY - 0.20 * S, 0.02 * S],
        [hookX - sx * 0.04 * S, hookY - 0.01 * S, hookZ * 0.8],
        0.010 * S,
        matIron,
        { embed: 0.018 * S, parent: animGroup }
      );

      const lanternPivot = markNamedPart(mountPivotAtLocal(`lantern_${tag}_pivot`, animGroup, [hookX, hookY, hookZ], {
        role: 'hanging_lantern',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 18], z: [-18, 18] },
        idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
      }));

      const chainLen = 0.12 * S;
      makeStrutBetween(
        `wish_lantern_chain_${tag}`,
        [0, 0, 0],
        [0, -chainLen, 0],
        0.006 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternPivot }
      );

      const bodyCenterY = -chainLen - lanternH * 0.5 - 0.015 * S;
      const bodyMesh = makeMesh(`wish_lantern_body_${tag}`, lanternBodyGeo, matLanternGlow, false);
      bodyMesh.position.set(0, bodyCenterY, 0);
      lanternPivot.add(bodyMesh);

      const topCap = makeMesh(`wish_lantern_cap_top_${tag}`, capLanternGeo, matIron);
      topCap.position.set(0, bodyCenterY + lanternH * 0.48, 0);
      lanternPivot.add(topCap);

      const botCap = makeMesh(`wish_lantern_cap_bot_${tag}`, capLanternGeo, matIron);
      botCap.position.set(0, bodyCenterY - lanternH * 0.48 - 0.026 * S, 0);
      lanternPivot.add(botCap);

      const tassel = makeMesh(`wish_lantern_tassel_${tag}`, tasselGeo, matRibbon, false);
      tassel.position.set(0, bodyCenterY - lanternH * 0.48 - 0.024 * S, 0);
      lanternPivot.add(tassel);
    }
    lanternBodyGeo.dispose(); capLanternGeo.dispose(); tasselGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.shelfZ + L.shelfD * 0.5 + 0.45 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.shelfX, shelfTopY, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const slotRailY = L.boardBotY + L.boardH * 0.55;
  addSocket('slot_1', animGroup, [-L.boardInnerW * 0.28, slotRailY, L.railZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, slotRailY, L.railZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.boardInnerW * 0.28, slotRailY, L.railZ + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([boardMesh, headerMesh], {
    name: 'col_wish_board_frame',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  addAutoCollider(roofMesh, {
    name: 'col_wish_board_roof',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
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