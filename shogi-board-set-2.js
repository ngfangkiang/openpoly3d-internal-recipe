// Asset: shogi_board_set | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese Shogiban (9x9 Shogi Board Set) with carved kuchinashi feet,
// twin komadai piece stands, pentagonal kanji koma pieces, and turn-indicator crystal.

export const meta = {
  id: 'shogi_board_set',
  name: 'Shogi Board Set',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_set', 'customizable_colorway'],
  sceneTags: ['shogi', 'boardgame', 'japanese', 'tabletop', 'wood', 'strategy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or inspecting the shogi board set',
    tabletop_center: 'Center of the 9x9 shogi playing surface for placing custom pieces or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kaya_gold',
      options: ['kaya_gold', 'hinoki_ivory', 'urushi_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.12,
      min: 0.08,
      max: 0.18,
      step: 0.02
    },
    pieceLayout: {
      type: 'select',
      group: 'structure',
      default: 'midgame',
      options: ['opening', 'midgame', 'endgame']
    },
    hasKomadai: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Kaya Midgame',
      values: {
        colorway: 'kaya_gold',
        accentColor: '',
        boardThickness: 0.12,
        pieceLayout: 'midgame',
        hasKomadai: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Hinoki Endgame',
      values: {
        colorway: 'hinoki_ivory',
        accentColor: '',
        boardThickness: 0.08,
        pieceLayout: 'endgame',
        hasKomadai: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Master Shogiban',
      values: {
        colorway: 'kaya_gold',
        accentColor: '#FF9E2C',
        boardThickness: 0.18,
        pieceLayout: 'opening',
        hasKomadai: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Moonlit Urushi Match',
      values: {
        colorway: 'urushi_lacquer',
        accentColor: '#00E5FF',
        boardThickness: 0.14,
        pieceLayout: 'midgame',
        hasKomadai: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Lacquer Opening Board',
      values: {
        colorway: 'urushi_lacquer',
        accentColor: '#FF3B6B',
        boardThickness: 0.10,
        pieceLayout: 'opening',
        hasKomadai: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'go_board_goban_set',
    'wooden_chess_board_set',
    'mahjong_tile_tray_set',
    'lacquer_dice_cup_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile, mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kaya_gold', 'hinoki_ivory', 'urushi_lacquer'], 'kaya_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardThickness = clamp(options.boardThickness, 0.08, 0.18, 0.12);
  const pieceLayout = pick(options.pieceLayout, ['opening', 'midgame', 'endgame'], 'midgame');
  const hasKomadai = options.hasKomadai !== undefined ? Boolean(options.hasKomadai) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardThickness, pieceLayout, hasKomadai, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'urushi_lacquer' ? 'epic' : 'rare'
  });

  const PALETTES = {
    kaya_gold: {
      board: '#D8A85C',
      boardGridBg: '#DFB36B',
      darkWood: '#6B4223',
      piece: '#F2D69B',
      pieceBg: '#F4DCA6',
      velvet: '#8E2430',
      brass: '#D4A24C',
      gem: '#3FB950',
      ink: '#1E1813'
    },
    hinoki_ivory: {
      board: '#E6C994',
      boardGridBg: '#ECD2A2',
      darkWood: '#8A5A32',
      piece: '#FAF0D2',
      pieceBg: '#FCF3DA',
      velvet: '#2C4C7E',
      brass: '#C9A45A',
      gem: '#FF9E2C',
      ink: '#221C16'
    },
    urushi_lacquer: {
      board: '#3A2322',
      boardGridBg: '#4A2B29',
      darkWood: '#231618',
      piece: '#E8CFA0',
      pieceBg: '#EDD6AB',
      velvet: '#6C1D3A',
      brass: '#E6B84C',
      gem: '#00E5FF',
      ink: '#1A1312'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kaya_gold;
  const gemHex = resolveHex(accentColor, pal.gem);

  const boardW = 0.34 * S;
  const boardD = 0.37 * S;
  const boardH = boardThickness * S;
  const footH = 0.074 * S;
  const boardTopY = footH + boardH;
  const gridW = boardW * 0.86;
  const gridD = boardD * 0.86;
  const cellW = gridW / 9;
  const cellD = gridD / 9;
  const komadaiW = 0.114 * S;
  const komadaiD = 0.114 * S;
  const komadaiTopH = 0.024 * S;
  const komadaiTotalH = Math.max(footH + 0.065 * S, boardTopY - 0.014 * S);
  const komadaiOffsetX = boardW * 0.5 + komadaiW * 0.5 + 0.030 * S;
  const komadaiOffsetZ = 0.058 * S;
  const rPedestal = 0.036 * S;
  const rGem = 0.017 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, boardTopY,
    gridW, gridD, cellW, cellD,
    komadaiW, komadaiD, komadaiTopH, komadaiTotalH,
    komadaiOffsetX, komadaiOffsetZ, rPedestal, rGem
  });

  const matBoardWood = makeMat('mat_shogi_board_wood', 'wood_natural', {
    color: pal.board,
    roughness: colorway === 'urushi_lacquer' ? 0.44 : 0.66,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_shogi_dark_wood', 'wood_natural', {
    color: pal.darkWood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matPieceWood = makeMat('mat_shogi_piece_wood', 'wood_natural', {
    color: pal.piece,
    roughness: 0.56,
    metalness: 0.02
  });
  const matVelvet = makeMat('mat_shogi_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_shogi_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_shogi_turn_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kaya_gold;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_shogi_board_wood) matByName.mat_shogi_board_wood.color.set(p.board);
    if (matByName.mat_shogi_dark_wood) matByName.mat_shogi_dark_wood.color.set(p.darkWood);
    if (matByName.mat_shogi_piece_wood) matByName.mat_shogi_piece_wood.color.set(p.piece);
    if (matByName.mat_shogi_velvet) matByName.mat_shogi_velvet.color.set(p.velvet);
    if (matByName.mat_shogi_brass) matByName.mat_shogi_brass.color.set(p.brass);
    if (matByName.mat_shogi_turn_gem) {
      matByName.mat_shogi_turn_gem.color.set(gHex);
      setDayEmissive(matByName.mat_shogi_turn_gem, gHex, 0.24);
      setNightEmissive(matByName.mat_shogi_turn_gem, gHex, 1.45);
    }
  });

  // 1. Primary Shogiban Slab
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, 2.35);
  const boardMesh = markNamedPart(makeMesh('shogi_board_slab', boardGeo, matBoardWood));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Recessed underside resonance plaque & side lacquer trim inlays for 4-view polish
  const underPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.44, 0.012 * S, L.boardD * 0.44, 0.004 * S, 1, 2.8));
  const underPlate = makeMesh('shogi_under_plate', underPlateGeo, matDarkWood);
  underPlate.position.set(0, L.footH - 0.002 * S, 0);
  animGroup.add(underPlate);
  underPlateGeo.dispose();

  const sideTrimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.78, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const sideTrimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, L.boardD * 0.78, 0.003 * S, 1, 2.6));
  const trimY = L.footH + L.boardH * 0.22;
  for (const sz of [-1, 1]) {
    const trimFB = makeMesh(`shogi_side_trim_${sz > 0 ? 'f' : 'b'}`, sideTrimFBGeo, matBrass);
    trimFB.position.set(0, trimY, sz * (L.boardD * 0.5 + 0.0015 * S));
    animGroup.add(trimFB);
  }
  for (const sx of [-1, 1]) {
    const trimLR = makeMesh(`shogi_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimLRGeo, matBrass);
    trimLR.position.set(sx * (L.boardW * 0.5 + 0.0015 * S), trimY, 0);
    animGroup.add(trimLR);
  }
  sideTrimFBGeo.dispose();
  sideTrimLRGeo.dispose();

  // 2. Four Carved Kuchinashi (Gardenia) Wooden Feet + Brass Collars
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.025 * S, L.footH * 0.18],
    [0.032 * S, L.footH * 0.46],
    [0.028 * S, L.footH * 0.74],
    [0.019 * S, L.footH * 0.92],
    [0.022 * S, L.footH + 0.012 * S],
    [0, L.footH + 0.012 * S]
  ], 8));
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.018 * S, L.footH - 0.012 * S],
    [0.027 * S, L.footH - 0.010 * S],
    [0.027 * S, L.footH + 0.004 * S],
    [0.018 * S, L.footH + 0.004 * S]
  ], 12));

  const footOffX = L.boardW * 0.5 - 0.056 * S;
  const footOffZ = L.boardD * 0.5 - 0.060 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = markNamedPart(makeMesh(`shogi_foot_${tag}`, footGeo, matDarkWood));
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      foot.rotation.y = Math.PI / 8;
      animGroup.add(foot);

      const collar = makeMesh(`shogi_foot_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  collarGeo.dispose();

  // 3. High-Resolution 9x9 Shogi Grid Surface Decal
  const gridLineColor = colorway === 'urushi_lacquer' ? '#E6B84C' : '#1E1813';
  const matGridDecal = makeCanvasDecal('mat_shogi_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardGridBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle woodgrain streaks
    ctx2d.strokeStyle = colorway === 'urushi_lacquer' ? 'rgba(255,215,140,0.06)' : 'rgba(110,68,26,0.08)';
    ctx2d.lineWidth = 2;
    for (let g = 0; g < 26; g++) {
      const gx = (g + 0.5) * (w / 26);
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 0);
      ctx2d.lineTo(gx + (g % 2 === 0 ? 4 : -4), h);
      ctx2d.stroke();
    }

    const padX = Math.round(w * 0.06);
    const padY = Math.round(h * 0.06);
    const spanW = w - padX * 2;
    const spanH = h - padY * 2;

    // Outer frame border
    ctx2d.strokeStyle = gridLineColor;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(padX, padY, spanW, spanH);

    // 9x9 Grid lines
    ctx2d.lineWidth = 2.6;
    for (let i = 1; i < 9; i++) {
      const x = padX + (spanW * i) / 9;
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + spanH);
      ctx2d.stroke();

      const y = padY + (spanH * i) / 9;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + spanW, y);
      ctx2d.stroke();
    }

    // 4 Star-point (hoshi) dots at (3,3), (6,3), (3,6), (6,6)
    ctx2d.fillStyle = gridLineColor;
    for (const cx of [3, 6]) {
      for (const cy of [3, 6]) {
        ctx2d.beginPath();
        ctx2d.arc(padX + (spanW * cx) / 9, padY + (spanH * cy) / 9, 5.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }

    // Coordinate labels along top and right margins
    ctx2d.font = 'bold 16px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const ranks = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
    for (let i = 0; i < 9; i++) {
      const colX = padX + (spanW * (i + 0.5)) / 9;
      ctx2d.fillText(String(9 - i), colX, padY * 0.48, spanW / 10);
      const rowY = padY + (spanH * (i + 0.5)) / 9;
      ctx2d.fillText(ranks[i], w - padX * 0.48, rowY, padX * 0.85);
    }
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04, transparent: false });

  mountSurfaceDecal('shogi_grid_decal', boardMesh, matGridDecal, [L.gridW, L.gridD], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Kanji Decals for Koma Pieces (Shared across piece tiers)
  const makeKanjiMat = (matName, glyph, isPromoted) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.pieceBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = isPromoted ? '#C93B4B' : pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = isPromoted ? '#C93B4B' : pal.ink;
    ctx2d.font = 'bold 74px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(glyph, w * 0.5, h * 0.54, w * 0.78);
  }, { width: 128, height: 128, roughness: 0.46, metalness: 0.02, transparent: false });

  const kanjiMats = {
    king: makeKanjiMat('mat_koma_king', '王', false),
    rook: makeKanjiMat('mat_koma_rook', '飛', false),
    bishop: makeKanjiMat('mat_koma_bishop', '角', false),
    gold: makeKanjiMat('mat_koma_gold', '金', false),
    pawn: makeKanjiMat('mat_koma_pawn', '歩', false),
    dragon: makeKanjiMat('mat_koma_dragon', '龍', true)
  };

  // Pre-build 3 canonical pentagonal Koma geometries (large / medium / small)
  const buildKomaGeo = (w, d, h) => {
    const hw = w * 0.5;
    const hd = d * 0.5;
    // 5-sided shogi pentagon pointing toward -Z (top of board in local space)
    const pts = [
      [-hw * 0.92, hd],
      [hw * 0.92, hd],
      [hw * 0.78, -hd * 0.46],
      [0, -hd],
      [-hw * 0.78, -hd * 0.46]
    ];
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, h, 0.0018 * S, {
      axis: 'y',
      cornerRadius: 0.0022 * S,
      bevelSegments: 1
    }));
  };

  const komaGeos = {
    large: { geo: buildKomaGeo(0.024 * S, 0.028 * S, 0.0095 * S), w: 0.024 * S, d: 0.028 * S, h: 0.0095 * S },
    medium: { geo: buildKomaGeo(0.022 * S, 0.026 * S, 0.0085 * S), w: 0.022 * S, d: 0.026 * S, h: 0.0085 * S },
    small: { geo: buildKomaGeo(0.019 * S, 0.023 * S, 0.0075 * S), w: 0.019 * S, d: 0.023 * S, h: 0.0075 * S }
  };

  const placeKoma = (name, parentNode, px, py, pz, tier, kanjiKey, facingSente, jitter = true) => {
    const spec = komaGeos[tier] || komaGeos.medium;
    const holder = makeGroup(`${name}_grp`);
    holder.position.set(px, py, pz);
    const microYaw = jitter ? (rand() - 0.5) * 0.08 : 0;
    holder.rotation.y = (facingSente ? 0 : Math.PI) + microYaw;
    parentNode.add(holder);

    const mesh = makeMesh(name, spec.geo, matPieceWood);
    mesh.position.set(0, spec.h * 0.5, 0);
    holder.add(mesh);

    mountSurfaceDecal(`${name}_kanji`, mesh, kanjiMats[kanjiKey] || kanjiMats.pawn, [spec.w * 0.56, spec.d * 0.52], {
      face: '+y',
      offsetUV: [0, 0.0012 * S],
      surfaceOffset: 0.0018 * S,
      parent: holder
    });
    return holder;
  };

  // Helper mapping (col 0..8 left-to-right, row 0..8 back-to-front) to board surface coordinates
  const innerSpanW = L.gridW * 0.88;
  const innerSpanD = L.gridD * 0.88;
  const gridPos = (col, row) => [
    ((col + 0.5) / 9 - 0.5) * innerSpanW,
    ((row + 0.5) / 9 - 0.5) * innerSpanD
  ];

  // Piece formations by layout structure knob
  // [col, row, tier, kanjiKey, facingSente]
  const FORMATIONS = {
    opening: [
      [4, 8, 'large', 'king', true],
      [3, 8, 'medium', 'gold', true],
      [5, 8, 'medium', 'gold', true],
      [7, 7, 'large', 'rook', true],
      [1, 7, 'large', 'bishop', true],
      [2, 6, 'small', 'pawn', true],
      [4, 6, 'small', 'pawn', true],
      [6, 6, 'small', 'pawn', true],
      [4, 0, 'large', 'king', false],
      [3, 0, 'medium', 'gold', false],
      [5, 0, 'medium', 'gold', false],
      [1, 1, 'large', 'rook', false],
      [7, 1, 'large', 'bishop', false],
      [2, 2, 'small', 'pawn', false],
      [4, 2, 'small', 'pawn', false],
      [6, 2, 'small', 'pawn', false]
    ],
    midgame: [
      [6, 7, 'large', 'king', true],
      [5, 7, 'medium', 'gold', true],
      [6, 6, 'medium', 'gold', true],
      [7, 5, 'large', 'rook', true],
      [2, 5, 'large', 'bishop', true],
      [4, 4, 'large', 'dragon', true],
      [3, 5, 'small', 'pawn', true],
      [5, 5, 'small', 'pawn', true],
      [2, 1, 'large', 'king', false],
      [3, 1, 'medium', 'gold', false],
      [2, 2, 'medium', 'gold', false],
      [1, 3, 'large', 'rook', false],
      [6, 3, 'large', 'bishop', false],
      [4, 3, 'small', 'pawn', false],
      [5, 3, 'small', 'pawn', false],
      [7, 2, 'small', 'pawn', false]
    ],
    endgame: [
      [7, 7, 'large', 'king', true],
      [6, 7, 'medium', 'gold', true],
      [4, 3, 'large', 'dragon', true],
      [2, 3, 'medium', 'gold', true],
      [1, 1, 'large', 'king', false],
      [2, 1, 'medium', 'gold', false],
      [5, 5, 'large', 'dragon', false],
      [6, 5, 'small', 'pawn', false]
    ]
  };

  const activePieces = FORMATIONS[pieceLayout] || FORMATIONS.midgame;
  activePieces.forEach(([col, row, tier, kanjiKey, facingSente], idx) => {
    const [gx, gz] = gridPos(col, row);
    placeKoma(`shogi_koma_${idx + 1}`, animGroup, gx, L.boardTopY + 0.001 * S, gz, tier, kanjiKey, facingSente, true);
  });

  // 5. Twin Komadai (Traditional Side Piece Stands) + Captured Pieces
  if (hasKomadai) {
    const kBaseH = 0.018 * S;
    const kStemH = L.komadaiTotalH - L.komadaiTopH - kBaseH;
    const kBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.komadaiW * 0.88, kBaseH, L.komadaiD * 0.88, 0.005 * S, 1, 2.6));
    const kStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, kBaseH - 0.008 * S],
      [0.028 * S, kBaseH - 0.008 * S],
      [0.022 * S, kBaseH + kStemH * 0.28],
      [0.017 * S, kBaseH + kStemH * 0.56],
      [0.025 * S, kBaseH + kStemH + 0.008 * S],
      [0, kBaseH + kStemH + 0.008 * S]
    ], 12));
    const kTopGeo = makeRecessedPanel(L.komadaiW, L.komadaiTopH, L.komadaiD, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
    const kLinerGeo = makeRoundedBox(L.komadaiW - 0.030 * S, 0.004 * S, L.komadaiD - 0.030 * S, 0.002 * S, 1, 2.5);

    for (const [sideTag, sx, sz, senteSide] of [
      ['sente', -1, 1, true],
      ['gote', 1, -1, false]
    ]) {
      const kx = sx * L.komadaiOffsetX;
      const kz = sz * L.komadaiOffsetZ;
      const kGroup = makeGroup(`komadai_${sideTag}_grp`);
      kGroup.position.set(kx, 0, kz);
      animGroup.add(kGroup);

      const kBase = makeMesh(`komadai_${sideTag}_base`, kBaseGeo, matDarkWood);
      kBase.position.set(0, kBaseH * 0.5, 0);
      kGroup.add(kBase);

      const kStem = makeMesh(`komadai_${sideTag}_stem`, kStemGeo, matDarkWood);
      kGroup.add(kStem);

      const kTop = markNamedPart(makeMesh(`komadai_${sideTag}_top`, kTopGeo, matBoardWood));
      kTop.position.set(0, L.komadaiTotalH - L.komadaiTopH * 0.5, 0);
      kGroup.add(kTop);

      const kLiner = makeMesh(`komadai_${sideTag}_liner`, kLinerGeo, matVelvet);
      kLiner.position.set(0, L.komadaiTotalH - 0.006 * S, 0);
      kGroup.add(kLiner);

      // 2 captured pieces resting cleanly inside the recessed komadai tray
      const trayFloorY = L.komadaiTotalH - 0.004 * S;
      placeKoma(`komadai_${sideTag}_koma_1`, kGroup, -0.020 * S, trayFloorY, -0.012 * S, 'medium', 'gold', senteSide, true);
      placeKoma(`komadai_${sideTag}_koma_2`, kGroup, 0.019 * S, trayFloorY, 0.015 * S, 'small', 'pawn', senteSide, true);
    }

    kBaseGeo.dispose();
    kStemGeo.dispose();
    kTopGeo.dispose();
    kLinerGeo.dispose();
  }

  komaGeos.large.geo.dispose();
  komaGeos.medium.geo.dispose();
  komaGeos.small.geo.dispose();

  // 6. Focal Turn-Indicator Pedestal + Spinning Energy Crystal (core_pivot)
  const pedX = hasKomadai ? L.komadaiOffsetX : (L.boardW * 0.5 + L.rPedestal + 0.028 * S);
  const pedZ = hasKomadai ? (L.boardD * 0.34) : (L.boardD * 0.26);
  const pedH = 0.026 * S;

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedestal, 0],
    [L.rPedestal * 0.92, pedH * 0.58],
    [L.rPedestal * 0.76, pedH],
    [0, pedH]
  ], 12));
  const pedMesh = markNamedPart(makeMesh('turn_marker_pedestal', pedGeo, matDarkWood));
  pedMesh.position.set(pedX, 0, pedZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const pedRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPedestal * 0.62, pedH - 0.004 * S],
    [L.rPedestal * 0.82, pedH - 0.002 * S],
    [L.rPedestal * 0.82, pedH + 0.006 * S],
    [L.rPedestal * 0.62, pedH + 0.006 * S]
  ], 14));
  const pedRing = makeMesh('turn_marker_bezel', pedRingGeo, matBrass);
  pedRing.position.set(pedX, 0, pedZ);
  animGroup.add(pedRing);
  pedRingGeo.dispose();

  const pedPadGeo = makeLatheProfile([
    [0, pedH - 0.001 * S],
    [L.rPedestal * 0.60, pedH - 0.001 * S],
    [L.rPedestal * 0.60, pedH + 0.004 * S],
    [0, pedH + 0.004 * S]
  ], 12);
  const pedPad = makeMesh('turn_marker_velvet', pedPadGeo, matVelvet);
  pedPad.position.set(pedX, 0, pedZ);
  animGroup.add(pedPad);
  pedPadGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [pedX, pedH + L.rGem * 1.15, pedZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
  }));

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('turn_marker_crystal', gemGeo, matGem, false));
  gemMesh.scale.set(0.95, 1.25, 0.95);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('pickup_center', animGroup, [0, L.boardTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('tabletop_center', animGroup, [0, L.boardTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(boardMesh, {
    name: 'col_shogi_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_shogi_set_bounds',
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