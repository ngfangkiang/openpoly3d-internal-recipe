// Asset: shogi_board_set | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese Ashitsuki Shogiban (Kaya wood board on kuchinashi legs) with pentagonal koma pieces, komadai stands, komabako box & folded sensu fan.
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
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_set', 'customizable_colorway'],
  sceneTags: ['shogi', 'boardgame', 'japanese', 'wood', 'tabletop', 'strategy', 'pickup', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the Shogi board set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kaya_classic',
      options: ['kaya_classic', 'lacquer_royal', 'cedar_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.20,
      min: 0.14,
      max: 0.28,
      step: 0.02
    },
    pieceLayout: {
      type: 'select',
      group: 'structure',
      default: 'midgame',
      options: ['midgame', 'opening', 'endgame']
    },
    hasKomadaiAndBox: {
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
      label: 'Classic Kaya Shogiban',
      values: { colorway: 'kaya_classic', accentColor: '', boardHeight: 0.20, pieceLayout: 'midgame', hasKomadaiAndBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Endgame Board',
      values: { colorway: 'cedar_artisan', accentColor: '', boardHeight: 0.14, pieceLayout: 'endgame', hasKomadaiAndBox: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Tournament Lacquer Set',
      values: { colorway: 'lacquer_royal', accentColor: '', boardHeight: 0.28, pieceLayout: 'opening', hasKomadaiAndBox: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Gold Inlay Set',
      values: { colorway: 'lacquer_royal', accentColor: '#FF9E2C', boardHeight: 0.22, pieceLayout: 'midgame', hasKomadaiAndBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Opening Board',
      values: { colorway: 'kaya_classic', accentColor: '#C93B4B', boardHeight: 0.18, pieceLayout: 'opening', hasKomadaiAndBox: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'go_board_goban_set',
    'wooden_chess_box_set',
    'dice_tray_cup_set',
    'mahjong_tile_rack_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kaya_classic', 'lacquer_royal', 'cedar_artisan'], 'kaya_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardHeight = clamp(options.boardHeight, 0.14, 0.28, 0.20);
  const pieceLayout = pick(options.pieceLayout, ['midgame', 'opening', 'endgame'], 'midgame');
  const hasKomadaiAndBox = options.hasKomadaiAndBox !== undefined ? Boolean(options.hasKomadaiAndBox) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardHeight, pieceLayout, hasKomadaiAndBox, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    kaya_classic: {
      board: '#D8A85B', darkWood: '#6E4726', piece: '#F1D9A6', lacquer: '#2A1D18',
      cord: '#C93B4B', brass: '#D4A24C', fanPaper: '#FFF6E5', glow: '#FF9E2C'
    },
    lacquer_royal: {
      board: '#C99345', darkWood: '#2A1C16', piece: '#F5E2B8', lacquer: '#1E1A22',
      cord: '#A82638', brass: '#E6B84C', fanPaper: '#F8ECD4', glow: '#FFAE34'
    },
    cedar_artisan: {
      board: '#B87B44', darkWood: '#5A3A22', piece: '#EAD09E', lacquer: '#3B281E',
      cord: '#2F6FD6', brass: '#C49A48', fanPaper: '#F4EAD6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kaya_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = 0.34 * S;
  const boardD = 0.375 * S;
  const legH = Math.max(0.068 * S, boardHeight * 0.42 * S);
  const slabH = Math.max(0.072 * S, boardHeight * 0.58 * S);
  const boardTopY = legH + slabH;
  const gridW = boardW * 0.88;
  const gridD = boardD * 0.88;
  const cellW = gridW / 9;
  const cellD = gridD / 9;
  const komadaiW = 0.114 * S;
  const komadaiD = 0.114 * S;
  const komadaiTopY = boardTopY - 0.018 * S;
  const komadaiX = boardW * 0.5 + komadaiW * 0.5 + 0.026 * S;
  const komadaiZ = 0.082 * S;
  const boxW = 0.094 * S;
  const boxH = 0.056 * S;
  const boxD = 0.094 * S;
  const boxX = komadaiX;
  const boxZ = -0.104 * S;
  const L = strictLayout({
    S, boardW, boardD, legH, slabH, boardTopY, gridW, gridD, cellW, cellD,
    komadaiW, komadaiD, komadaiTopY, komadaiX, komadaiZ, boxW, boxH, boxD, boxX, boxZ
  });

  const matBoard = makeMat('mat_shogi_board', 'wood_natural', {
    color: pal.board, roughness: 0.68, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_shogi_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.74, metalness: 0.03
  });
  const matPiece = makeMat('mat_shogi_koma', 'wood_natural', {
    color: pal.piece, roughness: 0.56, metalness: 0.02
  });
  const matLacquer = makeMat('mat_shogi_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.20, metalness: 0.08
  });
  const matCord = makeMat('mat_shogi_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFanPaper = makeMat('mat_shogi_fan_paper', 'cloth_accent', {
    color: pal.fanPaper, roughness: 0.80, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_shogi_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_shogi_inlay_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kaya_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shogi_board) matByName.mat_shogi_board.color.set(p.board);
    if (matByName.mat_shogi_dark_wood) matByName.mat_shogi_dark_wood.color.set(p.darkWood);
    if (matByName.mat_shogi_koma) matByName.mat_shogi_koma.color.set(p.piece);
    if (matByName.mat_shogi_lacquer) matByName.mat_shogi_lacquer.color.set(p.lacquer);
    if (matByName.mat_shogi_cord) matByName.mat_shogi_cord.color.set(p.cord);
    if (matByName.mat_shogi_fan_paper) matByName.mat_shogi_fan_paper.color.set(p.fanPaper);
    if (matByName.mat_shogi_brass) matByName.mat_shogi_brass.color.set(p.brass);
    if (matByName.mat_shogi_inlay_glow) {
      matByName.mat_shogi_inlay_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shogi_inlay_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_shogi_inlay_glow, gHex, 1.25);
    }
  });

  const slabGeo = makeRoundedBox(L.boardW, L.slabH, L.boardD, 0.011 * S, 2, 2.35);
  const slabMesh = markNamedPart(makeMesh('shogi_board_slab', slabGeo, matBoard));
  slabMesh.position.set(0, L.legH + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.012 * S, 0.018 * S, L.boardD + 0.012 * S, 0.005 * S, 1, 2.8));
  const apronMesh = markNamedPart(makeMesh('shogi_board_apron', apronGeo, matDarkWood));
  apronMesh.position.set(0, L.legH + 0.016 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const rLegBase = 0.024 * S;
  const rLegBelly = 0.032 * S;
  const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rLegBase * 0.86, 0],
    [rLegBase * 0.96, L.legH * 0.14],
    [rLegBelly, L.legH * 0.44],
    [rLegBelly * 0.82, L.legH * 0.72],
    [rLegBase * 0.68, L.legH * 0.88],
    [rLegBelly * 0.94, L.legH + 0.012 * S],
    [0, L.legH + 0.012 * S]
  ], 8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.005 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`shogi_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matDarkWood);
      leg.position.set(sx * (L.boardW * 0.5 - 0.056 * S), 0, sz * (L.boardD * 0.5 - 0.058 * S));
      leg.rotation.y = Math.PI / 8;
      animGroup.add(leg);

      const bracket = makeMesh(`shogi_corner_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.boardW * 0.5 - 0.006 * S), L.legH + 0.017 * S, sz * (L.boardD * 0.5 - 0.006 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`shogi_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 + 0.011 * S), L.legH + 0.017 * S, sz * (L.boardD * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }
  }
  legGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const [tag, ix, iz, ry] of [
    ['front', 0, L.boardD * 0.5 + 0.002 * S, 0],
    ['back', 0, -(L.boardD * 0.5 + 0.002 * S), Math.PI],
    ['left', L.boardW * 0.5 + 0.002 * S, 0, Math.PI * 0.5],
    ['right', -(L.boardW * 0.5 + 0.002 * S), 0, -Math.PI * 0.5]
  ]) {
    const inlay = makeMesh(`shogi_mon_inlay_${tag}`, inlayGeo, matGlow, false);
    inlay.position.set(ix, L.legH + L.slabH * 0.54, iz);
    inlay.rotation.y = ry;
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_shogi_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const padX = w * 0.055;
    const padY = h * 0.055;
    const gw = w - padX * 2;
    const gh = h - padY * 2;
    ctx2d.strokeStyle = '#1E1610';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(padX, padY, gw, gh);
    ctx2d.lineWidth = 2.4;
    for (let i = 1; i < 9; i++) {
      const x = padX + (gw * i) / 9;
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + gh);
      ctx2d.stroke();
      const y = padY + (gh * i) / 9;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + gw, y);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1E1610';
    for (const [hx, hy] of [[3, 3], [6, 3], [3, 6], [6, 6]]) {
      ctx2d.beginPath();
      ctx2d.arc(padX + (gw * hx) / 9, padY + (gh * hy) / 9, 5.5, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.font = 'bold 16px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const ranks = ['一', '二', '三', '四', '五', '六', '七', '八', '九'];
    for (let i = 0; i < 9; i++) {
      ctx2d.fillText(String(9 - i), padX + (gw * (i + 0.5)) / 9, padY * 0.48, gw / 9);
      ctx2d.fillText(ranks[i], w - padX * 0.48, padY + (gh * (i + 0.5)) / 9, padX * 0.85);
    }
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.02 });

  mountSurfaceDecal('shogi_board_grid', slabMesh, matGridDecal, [L.boardW * 0.96, L.boardD * 0.96], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const makeKomaGeo = (wK, dK, hK) => {
    const pts = [
      [-wK * 0.50, -dK * 0.48],
      [wK * 0.50, -dK * 0.48],
      [wK * 0.40, dK * 0.16],
      [0, dK * 0.52],
      [-wK * 0.40, dK * 0.16]
    ];
    const g = makeBeveledExtrude(pts, hK, 0.0018 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    g.computeBoundingBox();
    return g;
  };

  const kingGeo = makeKomaGeo(0.026 * S, 0.030 * S, 0.0105 * S);
  const majorGeo = makeKomaGeo(0.023 * S, 0.027 * S, 0.0092 * S);
  const pawnGeo = makeKomaGeo(0.020 * S, 0.024 * S, 0.0082 * S);
  const kingLiftY = -kingGeo.boundingBox.min.y;
  const majorLiftY = -majorGeo.boundingBox.min.y;
  const pawnLiftY = -pawnGeo.boundingBox.min.y;
  const crownBarGeo = makeRoundedBox(0.010 * S, 0.0028 * S, 0.012 * S, 0.001 * S, 1, 2.5);

  const LAYOUTS = {
    midgame: [
      [4, 8, 'king', 1, false], [3, 7, 'major', 1, false], [5, 7, 'major', 1, false],
      [7, 6, 'major', 1, false], [1, 7, 'major', 1, false], [4, 5, 'pawn', 1, false], [7, 5, 'pawn', 1, false],
      [4, 0, 'king', -1, false], [5, 1, 'major', -1, false], [3, 1, 'major', -1, false],
      [1, 2, 'major', -1, false], [6, 3, 'pawn', -1, true], [4, 3, 'pawn', -1, false], [2, 3, 'pawn', -1, false]
    ],
    opening: [
      [4, 8, 'king', 1, false], [3, 8, 'major', 1, false], [5, 8, 'major', 1, false],
      [2, 8, 'major', 1, false], [6, 8, 'major', 1, false], [7, 7, 'major', 1, false], [1, 7, 'major', 1, false],
      [2, 6, 'pawn', 1, false], [6, 6, 'pawn', 1, false],
      [4, 0, 'king', -1, false], [3, 0, 'major', -1, false], [5, 0, 'major', -1, false],
      [2, 0, 'major', -1, false], [6, 0, 'major', -1, false], [1, 1, 'major', -1, false], [7, 1, 'major', -1, false],
      [2, 2, 'pawn', -1, false], [6, 2, 'pawn', -1, false]
    ],
    endgame: [
      [4, 8, 'king', 1, false], [3, 7, 'major', 1, false], [5, 6, 'major', 1, false], [4, 4, 'pawn', 1, true],
      [4, 1, 'king', -1, false], [5, 1, 'major', -1, false], [3, 2, 'major', -1, false], [4, 2, 'pawn', -1, false]
    ]
  };

  const activePieces = LAYOUTS[pieceLayout] || LAYOUTS.midgame;
  for (let i = 0; i < activePieces.length; i++) {
    const [col, row, tier, dir, promoted] = activePieces[i];
    const geo = tier === 'king' ? kingGeo : (tier === 'major' ? majorGeo : pawnGeo);
    const liftY = tier === 'king' ? kingLiftY : (tier === 'major' ? majorLiftY : pawnLiftY);
    const px = -L.gridW * 0.5 + (col + 0.5) * L.cellW;
    const pz = -L.gridD * 0.5 + (row + 0.5) * L.cellD;
    const yaw = (dir > 0 ? Math.PI : 0) + (rand() - 0.5) * 0.08;
    const koma = makeMesh(`shogi_koma_${i + 1}`, geo, matPiece);
    koma.position.set(px, L.boardTopY + liftY - 0.0005 * S, pz);
    koma.rotation.y = yaw;
    animGroup.add(koma);

    if (tier === 'king' || promoted) {
      const capMat = tier === 'king' ? matBrass : matCord;
      const capH = tier === 'king' ? 0.0105 * S : 0.0082 * S;
      const cap = makeMesh(`shogi_koma_mark_${i + 1}`, crownBarGeo, capMat);
      cap.position.set(px, L.boardTopY + capH + 0.0012 * S, pz);
      cap.rotation.y = yaw;
      animGroup.add(cap);
    }
  }

  if (hasKomadaiAndBox) {
    const kTopH = 0.018 * S;
    const kBaseH = 0.016 * S;
    const kTopGeo = makeRoundedBox(L.komadaiW, kTopH, L.komadaiD, 0.006 * S, 2, 2.4);
    const kBaseGeo = makeRoundedBox(L.komadaiW * 0.72, kBaseH, L.komadaiD * 0.72, 0.005 * S, 1, 2.6);
    const pillarH = L.komadaiTopY - kTopH - kBaseH;
    const rPillar = 0.019 * S;
    const kPillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPillar * 1.15, 0],
      [rPillar * 0.78, pillarH * 0.25],
      [rPillar * 1.08, pillarH * 0.52],
      [rPillar * 0.76, pillarH * 0.78],
      [rPillar * 1.18, pillarH + 0.014 * S],
      [0, pillarH + 0.014 * S]
    ], 10));

    for (const [sideTag, sx, sz] of [['sente', L.komadaiX, L.komadaiZ], ['gote', -L.komadaiX, -L.komadaiZ]]) {
      const kTop = markNamedPart(makeMesh(`komadai_top_${sideTag}`, kTopGeo, matBoard));
      kTop.position.set(sx, L.komadaiTopY - kTopH * 0.5, sz);
      animGroup.add(kTop);

      const kBase = makeMesh(`komadai_base_${sideTag}`, kBaseGeo, matDarkWood);
      kBase.position.set(sx, kBaseH * 0.5, sz);
      animGroup.add(kBase);

      const kPillar = makeMesh(`komadai_pillar_${sideTag}`, kPillarGeo, matDarkWood);
      kPillar.position.set(sx, kBaseH - 0.004 * S, sz);
      animGroup.add(kPillar);

      for (const [ci, ox, oz] of [[1, -0.024 * S, -0.016 * S], [2, 0.022 * S, 0.018 * S]]) {
        const capKoma = makeMesh(`captured_koma_${sideTag}_${ci}`, pawnGeo, matPiece);
        capKoma.position.set(sx + ox, L.komadaiTopY + pawnLiftY - 0.0005 * S, sz + oz);
        capKoma.rotation.y = (sideTag === 'sente' ? Math.PI : 0) + (rand() - 0.5) * 0.14;
        animGroup.add(capKoma);
      }
    }
    kTopGeo.dispose(); kBaseGeo.dispose(); kPillarGeo.dispose();

    const boxBodyGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.007 * S, 2, 2.5);
    const boxBody = markNamedPart(makeMesh('komabako_box', boxBodyGeo, matLacquer));
    boxBody.position.set(L.boxX, L.boxH * 0.5, L.boxZ);
    animGroup.add(boxBody);
    boxBodyGeo.dispose();

    const boxLidGeo = makeRoundedBox(L.boxW + 0.008 * S, 0.014 * S, L.boxD + 0.008 * S, 0.005 * S, 1, 2.6);
    const boxLid = makeMesh('komabako_lid', boxLidGeo, matLacquer);
    boxLid.position.set(L.boxX, L.boxH + 0.005 * S, L.boxZ);
    animGroup.add(boxLid);
    boxLidGeo.dispose();

    const strapPtsX = [
      [L.boxX - L.boxW * 0.52, 0.004 * S, L.boxZ],
      [L.boxX - L.boxW * 0.52, L.boxH + 0.015 * S, L.boxZ],
      [L.boxX + L.boxW * 0.52, L.boxH + 0.015 * S, L.boxZ],
      [L.boxX + L.boxW * 0.52, 0.004 * S, L.boxZ]
    ];
    const strapGeoX = makeTaperedTube(strapPtsX, 0.0042 * S, 12, 6, { profile: 'strap' });
    animGroup.add(makeMesh('komabako_silk_cord', strapGeoX, matCord));
    strapGeoX.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.8));
    const clasp = makeMesh('komabako_brass_knot', claspGeo, matBrass);
    clasp.position.set(L.boxX, L.boxH + 0.017 * S, L.boxZ);
    animGroup.add(clasp);
    claspGeo.dispose();

    const matBoxDecal = makeCanvasDecal('mat_komabako_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#E6B84C';
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('将棋', w * 0.5, h * 0.52, w - 30);
    }, { width: 128, height: 128, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('komabako_front_crest', boxBody, matBoxDecal, [L.boxW * 0.68, L.boxH * 0.68], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const fanX = -L.komadaiX;
    const fanZ = 0.098 * S;
    const fanYaw = 0.22;
    const fanBodyGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.128 * S, 0.004 * S, 1, 2.5);
    const fanBody = markNamedPart(makeMesh('sensu_fan_body', fanBodyGeo, matFanPaper));
    fanBody.position.set(fanX, 0.006 * S, fanZ);
    fanBody.rotation.y = fanYaw;
    animGroup.add(fanBody);
    fanBodyGeo.dispose();

    const fanGuardGeo = makeRoundedBox(0.025 * S, 0.004 * S, 0.132 * S, 0.0015 * S, 1, 2.8);
    const fanGuard = makeMesh('sensu_fan_guard', fanGuardGeo, matDarkWood);
    fanGuard.position.set(fanX, 0.012 * S, fanZ);
    fanGuard.rotation.y = fanYaw;
    animGroup.add(fanGuard);
    fanGuardGeo.dispose();

    const fanPinGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.015 * S, 8);
    const fanPin = makeMesh('sensu_fan_rivet', fanPinGeo, matBrass);
    fanPin.position.set(fanX - Math.sin(fanYaw) * 0.052 * S, 0.008 * S, fanZ - Math.cos(fanYaw) * 0.052 * S);
    animGroup.add(fanPin);
    fanPinGeo.dispose();
  }

  kingGeo.dispose(); majorGeo.dispose(); pawnGeo.dispose(); crownBarGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.boardTopY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_shogi_board_set', type: 'box', parentNode: animGroup, layer: 'pickup' });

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