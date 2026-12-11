// Asset: checkered_chess_board | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'checkered_chess_board',
  name: 'Checkered Chess Board',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_set', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['boardgame', 'chess', 'checkered', 'tabletop', 'strategy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the checkered chess board',
    top_stack: 'Top center of the playing grid for placing trophies, timers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_ivory',
      options: ['walnut_ivory', 'obsidian_marble', 'emerald_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardSize: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.64,
      step: 0.02
    },
    hasChessPieces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerClasps: {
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
      label: 'Walnut & Ivory Heirloom',
      values: { colorway: 'walnut_ivory', accentColor: '', boardSize: 0.54, hasChessPieces: true, hasCornerClasps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Empty Board',
      values: { colorway: 'walnut_ivory', accentColor: '', boardSize: 0.42, hasChessPieces: false, hasCornerClasps: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tournament Set',
      values: { colorway: 'emerald_royal', accentColor: '', boardSize: 0.64, hasChessPieces: true, hasCornerClasps: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Arcane Obsidian Match',
      values: { colorway: 'obsidian_marble', accentColor: '#00E5FF', boardSize: 0.56, hasChessPieces: true, hasCornerClasps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Marble Match',
      values: { colorway: 'obsidian_marble', accentColor: '#FF9E2C', boardSize: 0.50, hasChessPieces: true, hasCornerClasps: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_chess_clock',
    'velvet_dice_tray',
    'ivory_chess_king_piece',
    'brass_boardgame_tokens'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_ivory', 'obsidian_marble', 'emerald_royal'], 'walnut_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardSize = clamp(options.boardSize, 0.42, 0.64, 0.54);
  const hasChessPieces = options.hasChessPieces !== undefined ? Boolean(options.hasChessPieces) : true;
  const hasCornerClasps = options.hasCornerClasps !== undefined ? Boolean(options.hasCornerClasps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardSize, hasChessPieces, hasCornerClasps, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    walnut_ivory: {
      frame: '#7D4E2A',
      trimWood: '#5A361C',
      brass: '#D4A24C',
      lightSq: '#F4E6CC',
      darkSq: '#6E4223',
      lightPiece: '#FFF6E5',
      darkPiece: '#3C281E',
      gem: '#FF9E2C'
    },
    obsidian_marble: {
      frame: '#3A414A',
      trimWood: '#252A32',
      brass: '#B8C4D0',
      lightSq: '#E6ECEF',
      darkSq: '#323944',
      lightPiece: '#EEF5FB',
      darkPiece: '#232830',
      gem: '#00E5FF'
    },
    emerald_royal: {
      frame: '#5C3A21',
      trimWood: '#264E36',
      brass: '#E0B24C',
      lightSq: '#F5EBD6',
      darkSq: '#2E6F40',
      lightPiece: '#FFF5DF',
      darkPiece: '#1F3F2B',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const frameW = boardSize * S;
  const footH = 0.016 * S;
  const skirtH = 0.018 * S;
  const frameH = 0.056 * S;
  const borderW = frameW * 0.105;
  const recessD = 0.018 * S;
  const frameBotY = footH + skirtH - 0.004 * S;
  const rimTopY = frameBotY + frameH;
  const playW = frameW - borderW * 2 - 0.008 * S;
  const slabH = 0.016 * S;
  const playTopY = rimTopY - 0.005 * S;
  const gridSpan = playW * 0.84;
  const cellW = gridSpan / 8;
  const L = strictLayout({
    S, frameW, footH, skirtH, frameH, borderW, recessD,
    frameBotY, rimTopY, playW, slabH, playTopY, gridSpan, cellW
  });

  const matFrame = makeMat('mat_chess_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.74, metalness: 0.02
  });
  const matTrimWood = makeMat('mat_chess_trim_wood', 'secondary_trim', {
    color: pal.trimWood, roughness: 0.68, metalness: 0.03
  });
  const matBrass = makeMat('mat_chess_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLightPiece = makeMat('mat_chess_piece_light', 'primary_surface', {
    color: pal.lightPiece, roughness: 0.38, metalness: 0.04
  });
  const matDarkPiece = makeMat('mat_chess_piece_dark', 'stone_mineral', {
    color: pal.darkPiece, roughness: 0.30, metalness: 0.08
  });
  const matGem = makeMat('mat_chess_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chess_frame) matByName.mat_chess_frame.color.set(p.frame);
    if (matByName.mat_chess_trim_wood) matByName.mat_chess_trim_wood.color.set(p.trimWood);
    if (matByName.mat_chess_brass) matByName.mat_chess_brass.color.set(p.brass);
    if (matByName.mat_chess_piece_light) matByName.mat_chess_piece_light.color.set(p.lightPiece);
    if (matByName.mat_chess_piece_dark) matByName.mat_chess_piece_dark.color.set(p.darkPiece);
    if (matByName.mat_chess_gem) {
      matByName.mat_chess_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chess_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_chess_gem, gHex, 1.35);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, L.footH * 0.45],
    [0.024 * S, L.footH], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const footOffset = L.frameW * 0.5 - 0.052 * S;
  for (const [fxIdx, sx] of [[-1, -1], [1, 1]]) {
    for (const [fzIdx, sz] of [[-1, -1], [1, 1]]) {
      const fTag = `${fxIdx > 0 ? 'l' : 'r'}_${fzIdx > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`chess_foot_${fTag}`, footGeo, matBrass);
      foot.position.set(sx * footOffset, 0, sz * footOffset);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.frameW + 0.016 * S, L.skirtH, L.frameW + 0.016 * S, 0.007 * S, 2, 2.4)
  );
  const skirtMesh = markNamedPart(makeMesh('chess_lower_skirt', skirtGeo, matTrimWood));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const frameGeo = makeRecessedPanel(
    L.frameW, L.frameH, L.frameW, L.borderW, L.recessD, 0.010 * S, { upAxis: '+y' }
  );
  const frameMesh = markNamedPart(makeMesh('chess_frame_base', frameGeo, matFrame));
  frameMesh.position.set(0, L.frameBotY + L.frameH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const slabGeo = makeRoundedBox(L.playW, L.slabH, L.playW, 0.004 * S, 1, 2.5);
  const slabMesh = markNamedPart(makeMesh('chess_play_slab', slabGeo, matTrimWood));
  slabMesh.position.set(0, L.playTopY - L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_chess_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trimWood;
    ctx2d.fillRect(0, 0, w, h);

    const pad = Math.round(w * 0.08);
    const gridPx = w - pad * 2;
    const sq = gridPx / 8;

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(pad - 6, pad - 6, gridPx + 12, gridPx + 12);

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isLight = (r + c) % 2 === 0;
        const x0 = pad + c * sq;
        const y0 = pad + r * sq;
        ctx2d.fillStyle = isLight ? pal.lightSq : pal.darkSq;
        ctx2d.fillRect(x0, y0, sq + 0.5, sq + 0.5);

        ctx2d.fillStyle = isLight ? 'rgba(110,66,35,0.06)' : 'rgba(255,255,255,0.05)';
        ctx2d.fillRect(x0 + 2, y0 + 2, sq - 4, 3);
        ctx2d.strokeStyle = 'rgba(0,0,0,0.14)';
        ctx2d.lineWidth = 1;
        ctx2d.strokeRect(x0 + 0.5, y0 + 0.5, sq - 1, sq - 1);
      }
    }

    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const files = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];
    for (let i = 0; i < 8; i++) {
      const cx = pad + (i + 0.5) * sq;
      const cy = pad + (i + 0.5) * sq;
      ctx2d.fillText(files[i], cx, h - pad * 0.45, sq * 0.8);
      ctx2d.fillText(files[i], cx, pad * 0.45, sq * 0.8);
      ctx2d.fillText(ranks[i], pad * 0.45, cy, pad * 0.7);
      ctx2d.fillText(ranks[i], w - pad * 0.45, cy, pad * 0.7);
    }
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.04 });

  mountSurfaceDecal('chess_grid_decal', slabMesh, matGridDecal, [L.playW * 0.96, L.playW * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const inlayBarH = 0.006 * S;
  const inlayBarT = 0.009 * S;
  const inlaySpan = L.playW + inlayBarT * 1.4;
  const inlayOffset = L.playW * 0.5 + inlayBarT * 0.45;
  const inlayGeoX = bakeConvexEdgeHighlight(makeRoundedBox(inlaySpan, inlayBarH, inlayBarT, 0.002 * S, 1, 2.4));
  const inlayGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(inlayBarT, inlayBarH, L.playW - 0.004 * S, 0.002 * S, 1, 2.4));
  for (const [tag, sz] of [['n', -1], ['s', 1]]) {
    const bar = makeMesh(`chess_inlay_strip_${tag}`, inlayGeoX, matBrass);
    bar.position.set(0, L.rimTopY + inlayBarH * 0.35, sz * inlayOffset);
    animGroup.add(bar);
  }
  for (const [tag, sx] of [['w', -1], ['e', 1]]) {
    const bar = makeMesh(`chess_inlay_strip_${tag}`, inlayGeoZ, matBrass);
    bar.position.set(sx * inlayOffset, L.rimTopY + inlayBarH * 0.35, 0);
    animGroup.add(bar);
  }
  inlayGeoX.dispose();
  inlayGeoZ.dispose();

  const drawerFaceW = L.frameW * 0.56;
  const drawerFaceH = L.frameH * 0.56;
  const drawerFaceD = 0.012 * S;
  const drawerGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerFaceW, drawerFaceH, drawerFaceD, 0.004 * S, 1, 2.4));
  const pullPts = [
    [-0.036 * S, 0, 0],
    [-0.032 * S, 0, 0.016 * S],
    [0.032 * S, 0, 0.016 * S],
    [0.036 * S, 0, 0]
  ];
  const pullGeo = makeTaperedTube(pullPts, 0.0045 * S, 10, 6, { profile: 'round' });
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const dFace = markNamedPart(makeMesh(`chess_drawer_face_${tag}`, drawerGeo, matTrimWood));
    dFace.position.set(0, L.frameBotY + L.frameH * 0.48, sz * (L.frameW * 0.5 + drawerFaceD * 0.30));
    animGroup.add(dFace);

    const pull = makeMesh(`chess_drawer_pull_${tag}`, pullGeo, matBrass);
    pull.position.set(0, L.frameBotY + L.frameH * 0.48, sz * (L.frameW * 0.5 + drawerFaceD * 0.70));
    if (sz < 0) pull.rotation.y = Math.PI;
    animGroup.add(pull);
  }
  drawerGeo.dispose();
  pullGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [0.008 * S, -0.022 * S], [0.009 * S, 0], [0.008 * S, 0.022 * S], [0, 0.022 * S]
  ], 10));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const hinge = makeMesh(`chess_hinge_${tag}`, hingeGeo, matBrass);
    hinge.rotation.x = Math.PI * 0.5;
    hinge.position.set(sx * (L.frameW * 0.5 + 0.006 * S), L.frameBotY + L.frameH * 0.52, 0);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4));
  const plaque = makeMesh('chess_front_plaque', plaqueGeo, matBrass);
  plaque.position.set(0, L.rimTopY + 0.003 * S, L.frameW * 0.5 - L.borderW * 0.46);
  animGroup.add(plaque);
  plaqueGeo.dispose();

  const cornerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const gemInset = L.frameW * 0.5 - L.borderW * 0.48;
  let gemIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const gem = makeMesh(`chess_corner_gem_${gemIdx}`, cornerGemGeo, matGem, false);
      gem.position.set(sx * gemInset, L.rimTopY + 0.005 * S, sz * gemInset);
      gem.scale.set(1.0, 0.55, 1.0);
      animGroup.add(gem);
      gemIdx += 1;
    }
  }
  cornerGemGeo.dispose();

  if (hasCornerClasps) {
    const claspW = 0.056 * S;
    const claspH = L.frameH + 0.008 * S;
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(claspW, claspH, claspW, 0.008 * S, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const claspPos = L.frameW * 0.5 - claspW * 0.36;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const clasp = makeMesh(`chess_corner_clasp_${cTag}`, claspGeo, matBrass);
        clasp.position.set(sx * claspPos, L.frameBotY + L.frameH * 0.5, sz * claspPos);
        animGroup.add(clasp);

        const rivTop = makeMesh(`chess_clasp_rivet_${cTag}_a`, rivetGeo, matBrass);
        rivTop.position.set(sx * (claspPos + claspW * 0.32), L.frameBotY + L.frameH * 0.78, sz * (L.frameW * 0.5 + 0.010 * S));
        animGroup.add(rivTop);

        const rivBot = makeMesh(`chess_clasp_rivet_${cTag}_b`, rivetGeo, matBrass);
        rivBot.position.set(sx * (L.frameW * 0.5 + 0.010 * S), L.frameBotY + L.frameH * 0.28, sz * (claspPos + claspW * 0.32));
        animGroup.add(rivBot);
      }
    }
    claspGeo.dispose();
    rivetGeo.dispose();
  }

  if (hasChessPieces) {
    const pieceBaseY = L.playTopY + 0.004 * S;
    const rUnit = L.cellW * 0.34;
    const squareXZ = (col, row) => [
      (-3.5 + col) * L.cellW,
      (-3.5 + row) * L.cellW
    ];

    const kingGeo = makeLatheProfile([
      [0, 0], [rUnit * 1.05, 0], [rUnit * 1.02, 0.010 * S], [rUnit * 0.78, 0.018 * S],
      [rUnit * 0.54, 0.050 * S], [rUnit * 0.74, 0.058 * S], [rUnit * 0.58, 0.066 * S],
      [rUnit * 0.80, 0.088 * S], [rUnit * 0.42, 0.095 * S], [0, 0.098 * S]
    ], 12);
    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, 0.022 * S, 0.007 * S, 0.002 * S, 1, 2.4));
    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4));
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0)));

    const queenGeo = makeLatheProfile([
      [0, 0], [rUnit * 1.00, 0], [rUnit * 0.96, 0.010 * S], [rUnit * 0.72, 0.018 * S],
      [rUnit * 0.48, 0.048 * S], [rUnit * 0.70, 0.056 * S], [rUnit * 0.54, 0.064 * S],
      [rUnit * 0.76, 0.080 * S], [rUnit * 0.36, 0.086 * S], [rUnit * 0.32, 0.096 * S], [0, 0.098 * S]
    ], 12);

    const rookGeo = makeLatheProfile([
      [0, 0], [rUnit * 0.98, 0], [rUnit * 0.95, 0.010 * S], [rUnit * 0.76, 0.018 * S],
      [rUnit * 0.64, 0.056 * S], [rUnit * 0.84, 0.064 * S], [rUnit * 0.84, 0.076 * S], [0, 0.076 * S]
    ], 12);
    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(rUnit * 0.42, 0.010 * S, rUnit * 0.34, 0.0015 * S, 1, 2.4));

    const knightBaseGeo = makeLatheProfile([
      [0, 0], [rUnit * 0.96, 0], [rUnit * 0.92, 0.010 * S], [rUnit * 0.70, 0.022 * S], [0, 0.024 * S]
    ], 12);
    const knightHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.010 * S, 0], [0.011 * S, 0], [0.013 * S, 0.024 * S],
      [0.020 * S, 0.036 * S], [0.014 * S, 0.046 * S], [0.002 * S, 0.054 * S],
      [-0.009 * S, 0.058 * S], [-0.014 * S, 0.042 * S], [-0.013 * S, 0.018 * S]
    ], rUnit * 0.82, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));

    const pawnGeo = makeLatheProfile([
      [0, 0], [rUnit * 0.86, 0], [rUnit * 0.82, 0.009 * S], [rUnit * 0.56, 0.016 * S],
      [rUnit * 0.42, 0.038 * S], [rUnit * 0.58, 0.043 * S], [rUnit * 0.36, 0.048 * S],
      [rUnit * 0.54, 0.058 * S], [rUnit * 0.42, 0.068 * S], [0, 0.071 * S]
    ], 12);

    const pieces = [
      { id: 'king_w', kind: 'king', col: 4, row: 7, light: true },
      { id: 'queen_w', kind: 'queen', col: 3, row: 5, light: true },
      { id: 'rook_w', kind: 'rook', col: 0, row: 7, light: true },
      { id: 'knight_w', kind: 'knight', col: 5, row: 5, light: true },
      { id: 'pawn_w', kind: 'pawn', col: 4, row: 4, light: true },
      { id: 'king_b', kind: 'king', col: 4, row: 0, light: false },
      { id: 'queen_b', kind: 'queen', col: 3, row: 2, light: false },
      { id: 'rook_b', kind: 'rook', col: 7, row: 0, light: false },
      { id: 'knight_b', kind: 'knight', col: 2, row: 2, light: false },
      { id: 'pawn_b', kind: 'pawn', col: 4, row: 3, light: false }
    ];

    for (const pc of pieces) {
      const [px, pz] = squareXZ(pc.col, pc.row);
      const pMat = pc.light ? matLightPiece : matDarkPiece;
      const yawJitter = (rand() - 0.5) * 0.24;

      if (pc.kind === 'king') {
        const m = markNamedPart(makeMesh(`chess_${pc.id}`, kingGeo, pMat));
        m.position.set(px, pieceBaseY, pz);
        m.rotation.y = yawJitter;
        animGroup.add(m);

        const cv = makeMesh(`chess_${pc.id}_cross_v`, crossVGeo, matBrass);
        cv.position.set(px, pieceBaseY + 0.106 * S, pz);
        cv.rotation.y = yawJitter;
        animGroup.add(cv);

        const ch = makeMesh(`chess_${pc.id}_cross_h`, crossHGeo, matBrass);
        ch.position.set(px, pieceBaseY + 0.110 * S, pz);
        ch.rotation.y = yawJitter;
        animGroup.add(ch);

        const kg = makeMesh(`chess_${pc.id}_gem`, crownGemGeo, matGem, false);
        kg.position.set(px, pieceBaseY + 0.088 * S, pz + (pc.light ? -rUnit * 0.72 : rUnit * 0.72));
        animGroup.add(kg);
      } else if (pc.kind === 'queen') {
        const m = markNamedPart(makeMesh(`chess_${pc.id}`, queenGeo, pMat));
        m.position.set(px, pieceBaseY, pz);
        m.rotation.y = yawJitter;
        animGroup.add(m);
      } else if (pc.kind === 'rook') {
        const m = makeMesh(`chess_${pc.id}`, rookGeo, pMat);
        m.position.set(px, pieceBaseY, pz);
        animGroup.add(m);
        for (let k = 0; k < 4; k++) {
          const a = k * Math.PI * 0.5 + Math.PI * 0.25;
          const mer = makeMesh(`chess_${pc.id}_merlon_${k + 1}`, merlonGeo, pMat);
          mer.position.set(px + Math.cos(a) * rUnit * 0.58, pieceBaseY + 0.080 * S, pz + Math.sin(a) * rUnit * 0.58);
          mer.rotation.y = -a;
          animGroup.add(mer);
        }
      } else if (pc.kind === 'knight') {
        const kb = makeMesh(`chess_${pc.id}_base`, knightBaseGeo, pMat);
        kb.position.set(px, pieceBaseY, pz);
        animGroup.add(kb);
        const kh = makeMesh(`chess_${pc.id}_head`, knightHeadGeo, pMat);
        kh.position.set(px, pieceBaseY + 0.020 * S, pz);
        kh.rotation.y = (pc.light ? Math.PI : 0) + yawJitter;
        animGroup.add(kh);
      } else {
        const m = makeMesh(`chess_${pc.id}`, pawnGeo, pMat);
        m.position.set(px, pieceBaseY, pz);
        animGroup.add(m);
      }
    }

    kingGeo.dispose();
    crossVGeo.dispose();
    crossHGeo.dispose();
    crownGemGeo.dispose();
    queenGeo.dispose();
    rookGeo.dispose();
    merlonGeo.dispose();
    knightBaseGeo.dispose();
    knightHeadGeo.dispose();
    pawnGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.rimTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.rimTopY + 0.002 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chess_board',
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