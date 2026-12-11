// Asset: wooden_tournament_chess | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Staunton Tournament Set

export const meta = {
  id: 'wooden_tournament_chess',
  name: 'Wooden Tournament Chess',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_set', 'customizable_colorway'],
  sceneTags: ['chess', 'boardgame', 'wooden', 'tournament', 'staunton', 'pickup', 'tabletop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the wooden tournament chess set',
    slot_1: 'Side tabletop slot for a captured-piece tray or small tabletop accessory'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_maple',
      options: ['walnut_maple', 'ebony_boxwood', 'mahogany_rosewood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardSize: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.62,
      step: 0.05
    },
    pieceFormation: {
      type: 'select',
      group: 'structure',
      default: 'sicilian_midgame',
      options: ['opening_ranks', 'sicilian_midgame', 'endgame_duel']
    },
    hasChessClock: {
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
      label: 'Walnut Sicilian Match',
      values: {
        colorway: 'walnut_maple',
        accentColor: '',
        boardSize: 0.52,
        pieceFormation: 'sicilian_midgame',
        hasChessClock: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Endgame Board',
      values: {
        colorway: 'ebony_boxwood',
        accentColor: '',
        boardSize: 0.42,
        pieceFormation: 'endgame_duel',
        hasChessClock: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Championship Opening',
      values: {
        colorway: 'mahogany_rosewood',
        accentColor: '',
        boardSize: 0.62,
        pieceFormation: 'opening_ranks',
        hasChessClock: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Late-Night Blitz Match',
      values: {
        colorway: 'ebony_boxwood',
        accentColor: '#FF9E2C',
        boardSize: 0.54,
        pieceFormation: 'sicilian_midgame',
        hasChessClock: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Rosewood Exhibition Set',
      values: {
        colorway: 'mahogany_rosewood',
        accentColor: '#D4A24C',
        boardSize: 0.50,
        pieceFormation: 'opening_ranks',
        hasChessClock: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'analog_chess_clock',
    'velvet_dice_tray',
    'wooden_go_goban',
    'ivory_domino_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_maple', 'ebony_boxwood', 'mahogany_rosewood'], 'walnut_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardSize = clamp(options.boardSize, 0.42, 0.62, 0.52);
  const pieceFormation = pick(options.pieceFormation, ['opening_ranks', 'sicilian_midgame', 'endgame_duel'], 'sicilian_midgame');
  const hasChessClock = options.hasChessClock !== undefined ? Boolean(options.hasChessClock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardSize, pieceFormation, hasChessClock, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'mahogany_rosewood' ? 'legendary' : colorway === 'ebony_boxwood' ? 'epic' : 'rare'
  });

  const PALETTES = {
    walnut_maple: {
      cabinet: '#6B4226',
      lightSq: '#EED6B0',
      darkSq: '#7D4E2D',
      lightPiece: '#F2DFC0',
      darkPiece: '#4A2C1A',
      brass: '#D4A24C',
      felt: '#1F5C3B',
      jewel: '#FF9E2C'
    },
    ebony_boxwood: {
      cabinet: '#2E2B2E',
      lightSq: '#EFE3C8',
      darkSq: '#3D3739',
      lightPiece: '#F4E8CE',
      darkPiece: '#262328',
      brass: '#C9B27C',
      felt: '#1A4B3C',
      jewel: '#00E5FF'
    },
    mahogany_rosewood: {
      cabinet: '#5C261E',
      lightSq: '#F2DAB8',
      darkSq: '#6E2F24',
      lightPiece: '#F5E4C8',
      darkPiece: '#4D1F18',
      brass: '#E2B454',
      felt: '#6B1F2A',
      jewel: '#FF5A5F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_maple;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const boardW = boardSize * S;
  const footH = 0.014 * S;
  const boardH = 0.046 * S;
  const rimW = boardW * 0.095;
  const playBedW = boardW - rimW * 1.45;
  const playBedH = 0.010 * S;
  const playFieldW = playBedW - 0.014 * S;
  const sqSize = playFieldW / 8;
  const boardTopY = footH + boardH;
  const playTopY = boardTopY + playBedH;

  const clockW = 0.074 * S;
  const clockH = 0.088 * S;
  const clockD = 0.168 * S;
  const clockFootH = 0.008 * S;
  const clockGap = 0.030 * S;
  const clockX = boardW * 0.5 + clockGap + clockW * 0.5;
  const rDial = clockD * 0.195;

  const L = strictLayout({
    S,
    boardW,
    footH,
    boardH,
    rimW,
    playBedW,
    playBedH,
    playFieldW,
    sqSize,
    boardTopY,
    playTopY,
    clockW,
    clockH,
    clockD,
    clockFootH,
    clockGap,
    clockX,
    rDial,
    rFoot: 0.016 * S,
    rKnob: 0.011 * S,
    pieceBaseUnit: sqSize * 0.38,
    pieceHeightUnit: sqSize * 1.55
  });

  const matCabinet = makeMat('mat_chess_cabinet', 'wood_natural', {
    color: pal.cabinet,
    roughness: 0.74,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matLightPiece = makeMat('mat_piece_light', 'wood_natural', {
    color: pal.lightPiece,
    roughness: 0.44,
    metalness: 0.03
  });
  const matDarkPiece = makeMat('mat_piece_dark', 'wood_natural', {
    color: pal.darkPiece,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBrass = makeMat('mat_chess_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matFelt = makeMat('mat_chess_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matClockGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.30,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matJewel = makeMat('mat_chess_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_maple;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_chess_cabinet) matByName.mat_chess_cabinet.color.set(p.cabinet);
    if (matByName.mat_piece_light) matByName.mat_piece_light.color.set(p.lightPiece);
    if (matByName.mat_piece_dark) matByName.mat_piece_dark.color.set(p.darkPiece);
    if (matByName.mat_chess_brass) matByName.mat_chess_brass.color.set(p.brass);
    if (matByName.mat_chess_felt) matByName.mat_chess_felt.color.set(p.felt);
    if (matByName.mat_chess_jewel) {
      matByName.mat_chess_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_chess_jewel, jHex, 0.20);
      setNightEmissive(matByName.mat_chess_jewel, jHex, 1.35);
    }
  });

  // 1. Primary Board Cabinet & Molded Playing Bed
  const cabinetGeo = makeRoundedBox(L.boardW, L.boardH, L.boardW, 0.011 * S, 2, 2.35, 0.96);
  const cabinetMesh = markNamedPart(makeMesh('chess_board_cabinet', cabinetGeo, matCabinet));
  cabinetMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const playBedGeo = makeRoundedBox(L.playBedW, L.playBedH, L.playBedW, 0.004 * S, 1, 2.6);
  const playBedMesh = markNamedPart(makeMesh('chess_playing_bed', playBedGeo, matCabinet));
  playBedMesh.position.set(0, L.boardTopY + L.playBedH * 0.5, 0);
  animGroup.add(playBedMesh);
  playBedGeo.dispose();

  const matBoardGrid = makeCanvasDecal('mat_chessboard_grid_decal', (ctx2d, w, h) => {
    const pad = Math.round(w * 0.065);
    const gridSpan = w - pad * 2;
    const cell = gridSpan / 8;

    ctx2d.fillStyle = pal.cabinet;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(pad - 6, pad - 6, gridSpan + 12, gridSpan + 12);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const isLight = (r + f) % 2 === 0;
        ctx2d.fillStyle = isLight ? pal.lightSq : pal.darkSq;
        const x0 = pad + f * cell;
        const y0 = pad + r * cell;
        ctx2d.fillRect(x0, y0, cell + 0.5, cell + 0.5);
        ctx2d.fillStyle = isLight ? 'rgba(130, 88, 42, 0.08)' : 'rgba(20, 12, 6, 0.12)';
        ctx2d.fillRect(x0, y0 + cell * 0.25, cell, 2);
        ctx2d.fillRect(x0, y0 + cell * 0.68, cell, 1.5);
      }
    }

    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const files = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    for (let i = 0; i < 8; i++) {
      const cx = pad + (i + 0.5) * cell;
      const cy = pad + (i + 0.5) * cell;
      ctx2d.fillText(files[i], cx, h - pad * 0.48, cell * 0.8);
      ctx2d.fillText(files[i], cx, pad * 0.48, cell * 0.8);
      const rankLabel = String(8 - i);
      ctx2d.fillText(rankLabel, pad * 0.48, cy, pad * 0.8);
      ctx2d.fillText(rankLabel, w - pad * 0.48, cy, pad * 0.8);
    }
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.06, transparent: false });

  mountSurfaceDecal('chessboard_grid_decal', playBedMesh, matBoardGrid, [L.playFieldW, L.playFieldW], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // 2. Feet, Brass Corner Brackets, Rivets & Front/Back Piece Drawers
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot * 1.05, L.footH * 0.45],
    [L.rFoot * 0.88, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], lodSeg(12, 8));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.boardH + 0.004 * S, 0.034 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boardW * 0.5 - 0.042 * S), 0, sz * (L.boardW * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const corner = makeMesh(`board_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boardW * 0.5 - 0.011 * S), L.footH + L.boardH * 0.5, sz * (L.boardW * 0.5 - 0.011 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.008 * S), L.boardTopY + 0.003 * S, sz * (L.boardW * 0.5 - 0.008 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.boardW * 0.54, L.boardH * 0.62, 0.012 * S, 0.003 * S, 1, 2.6);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.010 * S], [0.026 * S, 0.010 * S], [0.020 * S, -0.010 * S], [-0.020 * S, -0.010 * S]],
    0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const pullKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.55, 0],
    [L.rKnob * 0.45, 0.006 * S],
    [L.rKnob * 1.0, 0.011 * S],
    [L.rKnob * 0.72, 0.016 * S],
    [0, 0.017 * S]
  ], lodSeg(10, 8));

  for (const [dTag, sz] of [['front', 1], ['back', -1]]) {
    const drawer = markNamedPart(makeMesh(`board_drawer_${dTag}`, drawerFaceGeo, matCabinet));
    drawer.position.set(0, L.footH + L.boardH * 0.48, sz * (L.boardW * 0.5 + 0.003 * S));
    animGroup.add(drawer);

    const esc = makeMesh(`board_drawer_plate_${dTag}`, escutcheonGeo, matBrass);
    esc.position.set(0, L.footH + L.boardH * 0.48, sz * (L.boardW * 0.5 + 0.009 * S));
    animGroup.add(esc);

    const knob = makeMesh(`board_drawer_knob_${dTag}`, pullKnobGeo, matBrass);
    knob.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    knob.position.set(0, L.footH + L.boardH * 0.48, sz * (L.boardW * 0.5 + 0.010 * S));
    animGroup.add(knob);
  }
  drawerFaceGeo.dispose();
  escutcheonGeo.dispose();
  pullKnobGeo.dispose();

  const claspJewel = makeMesh('board_front_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0))), matJewel, false);
  claspJewel.position.set(0, L.footH + L.boardH * 0.48, L.boardW * 0.5 + 0.025 * S);
  animGroup.add(claspJewel);

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.boardH * 0.48, L.boardW * 0.30, 0.002 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('board_side_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(-(L.boardW * 0.5 + 0.003 * S), L.footH + L.boardH * 0.50, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_chess_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRANDMASTER', w * 0.5, h * 0.5, w - 22);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

  mountSurfaceDecal('board_plaque_engraving', plaqueMesh, matPlaqueDecal, [L.boardW * 0.27, L.boardH * 0.38], {
    face: '-x',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 3. Sculpted Staunton Chess Piece Geometries
  const segPiece = lodSeg(10, 8);
  const segHero = lodSeg(12, 8);
  const uR = L.pieceBaseUnit;
  const uH = L.pieceHeightUnit;

  const pawnGeo = makeLatheProfile([
    [0, 0], [uR * 0.78, 0], [uR * 0.78, uH * 0.08], [uR * 0.58, uH * 0.16],
    [uR * 0.30, uH * 0.42], [uR * 0.44, uH * 0.47], [uR * 0.24, uH * 0.52],
    [uR * 0.42, uH * 0.65], [uR * 0.36, uH * 0.76], [0, uH * 0.80]
  ], segPiece);

  const rookGeo = makeLatheProfile([
    [0, 0], [uR * 0.88, 0], [uR * 0.88, uH * 0.10], [uR * 0.68, uH * 0.19],
    [uR * 0.44, uH * 0.64], [uR * 0.64, uH * 0.74], [uR * 0.66, uH * 0.90],
    [uR * 0.44, uH * 0.90], [uR * 0.44, uH * 0.82], [0, uH * 0.82]
  ], segPiece);

  const rookMerlonGeo = makeRoundedBox(uR * 0.34, uH * 0.12, uR * 0.26, uR * 0.05, 1, 2.5);

  const knightBaseGeo = makeLatheProfile([
    [0, 0], [uR * 0.90, 0], [uR * 0.90, uH * 0.10], [uR * 0.68, uH * 0.20],
    [uR * 0.56, uH * 0.30], [0, uH * 0.32]
  ], segPiece);

  const knightHeadGeo = makeBeveledExtrude([
    [-uR * 0.52, uH * 0.26],
    [uR * 0.46, uH * 0.26],
    [uR * 0.34, uH * 0.56],
    [uR * 0.68, uH * 0.72],
    [uR * 0.58, uH * 0.86],
    [uR * 0.14, uH * 0.98],
    [-uR * 0.04, uH * 1.08],
    [-uR * 0.28, uH * 0.98],
    [-uR * 0.58, uH * 0.74],
    [-uR * 0.60, uH * 0.46]
  ], uR * 0.64, uR * 0.12, { axis: 'x', cornerRadius: uR * 0.08, bevelSegments: 1 });

  const bishopGeo = makeLatheProfile([
    [0, 0], [uR * 0.88, 0], [uR * 0.88, uH * 0.10], [uR * 0.66, uH * 0.20],
    [uR * 0.34, uH * 0.58], [uR * 0.52, uH * 0.64], [uR * 0.30, uH * 0.70],
    [uR * 0.54, uH * 0.88], [uR * 0.32, uH * 1.06], [uR * 0.16, uH * 1.12],
    [uR * 0.20, uH * 1.18], [0, uH * 1.22]
  ], segPiece);

  const queenGeo = makeLatheProfile([
    [0, 0], [uR * 0.95, 0], [uR * 0.95, uH * 0.11], [uR * 0.74, uH * 0.22],
    [uR * 0.38, uH * 0.72], [uR * 0.62, uH * 0.80], [uR * 0.38, uH * 0.88],
    [uR * 0.66, uH * 1.12], [uR * 0.46, uH * 1.20], [uR * 0.22, uH * 1.28],
    [uR * 0.24, uH * 1.36], [0, uH * 1.40]
  ], segHero);

  const kingGeo = makeLatheProfile([
    [0, 0], [uR * 0.98, 0], [uR * 0.98, uH * 0.12], [uR * 0.76, uH * 0.24],
    [uR * 0.40, uH * 0.78], [uR * 0.64, uH * 0.86], [uR * 0.42, uH * 0.94],
    [uR * 0.66, uH * 1.22], [uR * 0.50, uH * 1.32], [0, uH * 1.35]
  ], segHero);

  const kingCrossVGeo = makeRoundedBox(uR * 0.16, uH * 0.24, uR * 0.16, uR * 0.03, 1, 2.5);
  const kingCrossHGeo = makeRoundedBox(uR * 0.42, uH * 0.11, uR * 0.16, uR * 0.03, 1, 2.5);
  const feltBaseGeo = makeLatheProfile([
    [0, 0], [uR * 0.96, 0], [uR * 0.96, 0.0025 * S], [0, 0.0025 * S]
  ], 8);

  const squarePos = (fileIdx, rankIdx) => {
    const x = (fileIdx - 3.5) * L.sqSize;
    const z = (3.5 - rankIdx) * L.sqSize;
    return [x, L.playTopY - 0.0012 * S, z];
  };

  const placePiece = (type, side, fileIdx, rankIdx, idx) => {
    const mat = side === 'w' ? matLightPiece : matDarkPiece;
    const [px, py, pz] = squarePos(fileIdx, rankIdx);
    const jitter = pieceFormation === 'opening_ranks' ? 0.0005 * S : 0.0016 * S;
    const ox = (rand() - 0.5) * 2 * jitter;
    const oz = (rand() - 0.5) * 2 * jitter;
    const yaw = (side === 'w' ? Math.PI : 0) + (rand() - 0.5) * (pieceFormation === 'opening_ranks' ? 0.08 : 0.28);
    const prefix = `piece_${side}_${type}_${idx}`;

    if (type === 'pawn') {
      const m = makeMesh(prefix, pawnGeo, mat);
      m.position.set(px + ox, py, pz + oz);
      m.rotation.y = yaw;
      animGroup.add(m);
    } else if (type === 'rook') {
      const m = makeMesh(prefix, rookGeo, mat);
      m.position.set(px + ox, py, pz + oz);
      m.rotation.y = yaw;
      animGroup.add(m);
      for (let k = 0; k < 4; k++) {
        const a = yaw + k * Math.PI * 0.5;
        const mer = makeMesh(`${prefix}_m${k + 1}`, rookMerlonGeo, mat);
        mer.position.set(px + ox + Math.cos(a) * uR * 0.50, py + uH * 0.93, pz + oz + Math.sin(a) * uR * 0.50);
        mer.rotation.y = -a;
        animGroup.add(mer);
      }
    } else if (type === 'knight') {
      const b = makeMesh(`${prefix}_base`, knightBaseGeo, mat);
      b.position.set(px + ox, py, pz + oz);
      animGroup.add(b);
      const h = makeMesh(prefix, knightHeadGeo, mat);
      h.position.set(px + ox, py, pz + oz);
      h.rotation.y = side === 'w' ? Math.PI + (rand() - 0.5) * 0.25 : (rand() - 0.5) * 0.25;
      animGroup.add(h);
    } else if (type === 'bishop') {
      const m = makeMesh(prefix, bishopGeo, mat);
      m.position.set(px + ox, py, pz + oz);
      m.rotation.y = yaw;
      animGroup.add(m);
    } else if (type === 'queen') {
      const m = markNamedPart(makeMesh(prefix, queenGeo, mat));
      m.position.set(px + ox, py, pz + oz);
      m.rotation.y = yaw;
      animGroup.add(m);
      const fp = makeMesh(`${prefix}_felt`, feltBaseGeo, matFelt);
      fp.position.set(px + ox, py + 0.0005 * S, pz + oz);
      animGroup.add(fp);
    } else if (type === 'king') {
      const m = markNamedPart(makeMesh(prefix, kingGeo, mat));
      m.position.set(px + ox, py, pz + oz);
      m.rotation.y = yaw;
      animGroup.add(m);
      const cv = makeMesh(`${prefix}_cross_v`, kingCrossVGeo, matBrass);
      cv.position.set(px + ox, py + uH * 1.44, pz + oz);
      cv.rotation.y = yaw;
      animGroup.add(cv);
      const ch = makeMesh(`${prefix}_cross_h`, kingCrossHGeo, matBrass);
      ch.position.set(px + ox, py + uH * 1.48, pz + oz);
      ch.rotation.y = yaw;
      animGroup.add(ch);
      const fp = makeMesh(`${prefix}_felt`, feltBaseGeo, matFelt);
      fp.position.set(px + ox, py + 0.0005 * S, pz + oz);
      animGroup.add(fp);
    }
  };

  const FORMATIONS = {
    opening_ranks: [
      ['rook', 'w', 0, 0], ['knight', 'w', 1, 0], ['bishop', 'w', 2, 0], ['queen', 'w', 3, 0],
      ['king', 'w', 4, 0], ['bishop', 'w', 5, 0], ['knight', 'w', 6, 0], ['rook', 'w', 7, 0],
      ['pawn', 'w', 0, 1], ['pawn', 'w', 1, 1], ['pawn', 'w', 2, 1], ['pawn', 'w', 3, 1],
      ['pawn', 'w', 4, 1], ['pawn', 'w', 5, 1], ['pawn', 'w', 6, 1], ['pawn', 'w', 7, 1],
      ['rook', 'b', 0, 7], ['knight', 'b', 1, 7], ['bishop', 'b', 2, 7], ['queen', 'b', 3, 7],
      ['king', 'b', 4, 7], ['bishop', 'b', 5, 7], ['knight', 'b', 6, 7], ['rook', 'b', 7, 7],
      ['pawn', 'b', 0, 6], ['pawn', 'b', 1, 6], ['pawn', 'b', 2, 6], ['pawn', 'b', 3, 6],
      ['pawn', 'b', 4, 6], ['pawn', 'b', 5, 6], ['pawn', 'b', 6, 6], ['pawn', 'b', 7, 6]
    ],
    sicilian_midgame: [
      ['rook', 'w', 0, 0], ['rook', 'w', 3, 0], ['king', 'w', 6, 0], ['queen', 'w', 3, 1],
      ['bishop', 'w', 4, 2], ['knight', 'w', 2, 2], ['knight', 'w', 3, 3],
      ['pawn', 'w', 0, 1], ['pawn', 'w', 1, 1], ['pawn', 'w', 2, 1], ['pawn', 'w', 4, 3],
      ['pawn', 'w', 5, 1], ['pawn', 'w', 6, 1], ['pawn', 'w', 7, 2],
      ['rook', 'b', 0, 7], ['rook', 'b', 5, 7], ['king', 'b', 6, 7], ['queen', 'b', 2, 6],
      ['bishop', 'b', 4, 6], ['knight', 'b', 2, 5], ['knight', 'b', 5, 5],
      ['pawn', 'b', 0, 5], ['pawn', 'b', 1, 6], ['pawn', 'b', 3, 5], ['pawn', 'b', 4, 5],
      ['pawn', 'b', 5, 6], ['pawn', 'b', 6, 6], ['pawn', 'b', 7, 6]
    ],
    endgame_duel: [
      ['king', 'w', 4, 2], ['rook', 'w', 3, 5], ['knight', 'w', 5, 4],
      ['pawn', 'w', 1, 3], ['pawn', 'w', 6, 2],
      ['king', 'b', 5, 6], ['rook', 'b', 0, 6], ['bishop', 'b', 2, 4],
      ['pawn', 'b', 1, 5], ['pawn', 'b', 6, 5]
    ]
  };

  const activePieces = FORMATIONS[pieceFormation] || FORMATIONS.sicilian_midgame;
  for (let i = 0; i < activePieces.length; i++) {
    const [type, side, fIdx, rIdx] = activePieces[i];
    placePiece(type, side, fIdx, rIdx, i + 1);
  }

  // 4. Optional Analog Tournament Chess Clock & Captured Pawns
  if (hasChessClock) {
    const clockBodyGeo = makeRoundedBox(L.clockW, L.clockH, L.clockD, 0.008 * S, 2, 2.45);
    const clockBody = markNamedPart(makeMesh('tournament_chess_clock', clockBodyGeo, matCabinet));
    clockBody.position.set(L.clockX, L.clockFootH + L.clockH * 0.5, 0);
    animGroup.add(clockBody);
    clockBodyGeo.dispose();

    const clockFootGeo = makeRoundedBox(0.014 * S, L.clockFootH + 0.003 * S, 0.014 * S, 0.003 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cf = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clockFootGeo, matBrass);
        cf.position.set(L.clockX + sx * (L.clockW * 0.34), L.clockFootH * 0.5, sz * (L.clockD * 0.38));
        animGroup.add(cf);
      }
    }
    clockFootGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDial * 0.86, 0],
      [L.rDial * 1.12, 0],
      [L.rDial * 1.12, 0.008 * S],
      [L.rDial * 0.92, 0.009 * S],
      [L.rDial * 0.86, 0.004 * S]
    ], lodSeg(16, 10)));

    const dialCapGeo = makeLatheProfile([
      [0, 0], [L.rDial * 0.90, 0], [L.rDial * 0.90, 0.004 * S], [0, 0.004 * S]
    ], lodSeg(16, 10));

    const lensGeo = makeLatheProfile([
      [0, 0], [L.rDial * 0.92, 0], [L.rDial * 0.92, 0.003 * S], [0, 0.005 * S]
    ], lodSeg(14, 10));

    const plungerGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0.017 * S, 0.017 * S], [0, 0.018 * S]
    ], lodSeg(10, 8));

    const drawClockFace = (minDeg, hrDeg, showFlag) => (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#FAF3E3';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#3B2814';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.93, 0, Math.PI * 2);
      ctx2d.stroke();

      for (let t = 0; t < 12; t++) {
        const a = (t / 12) * Math.PI * 2 - Math.PI * 0.5;
        ctx2d.strokeStyle = '#2B1F14';
        ctx2d.lineWidth = t % 3 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
        ctx2d.stroke();
      }

      if (showFlag) {
        ctx2d.fillStyle = '#D93829';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 5, cy - r * 0.76);
        ctx2d.lineTo(cx - 24, cy - r * 0.62);
        ctx2d.lineTo(cx - 8, cy - r * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
      }

      const drawHand = (deg, len, lw, col) => {
        const rad = ((deg - 90) * Math.PI) / 180;
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = lw;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(rad) * r * len, cy + Math.sin(rad) * r * len);
        ctx2d.stroke();
      };
      drawHand(hrDeg, 0.48, 6, '#1E1A16');
      drawHand(minDeg, 0.70, 4, '#1E1A16');

      ctx2d.fillStyle = pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    };

    const matDialA = makeCanvasDecal('mat_clock_dial_a', drawClockFace(336, 355, true), {
      width: 256, height: 256, roughness: 0.36, metalness: 0.05, clipCircle: true
    });
    const matDialB = makeCanvasDecal('mat_clock_dial_b', drawClockFace(295, 345, false), {
      width: 256, height: 256, roughness: 0.36, metalness: 0.05, clipCircle: true
    });

    for (const [ci, sz, dialMat, dropY] of [[1, 1, matDialA, 0.005 * S], [2, -1, matDialB, 0.0]]) {
      const dz = sz * L.clockD * 0.255;
      const dy = L.clockFootH + L.clockH * 0.52;

      const bezel = makeMesh(`clock_bezel_${ci}`, bezelGeo, matBrass);
      bezel.rotation.z = -Math.PI * 0.5;
      bezel.position.set(L.clockX + L.clockW * 0.5 - 0.002 * S, dy, dz);
      animGroup.add(bezel);

      const cap = makeMesh(`clock_dial_cap_${ci}`, dialCapGeo, matLightPiece);
      cap.rotation.z = -Math.PI * 0.5;
      cap.position.set(L.clockX + L.clockW * 0.5 - 0.001 * S, dy, dz);
      animGroup.add(cap);

      mountSurfaceDecal(`clock_dial_face_${ci}`, cap, dialMat, [L.rDial * 1.68, L.rDial * 1.68], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0032 * S,
        parent: animGroup
      });

      const lens = makeMesh(`clock_lens_${ci}`, lensGeo, matClockGlass, false);
      lens.rotation.z = -Math.PI * 0.5;
      lens.position.set(L.clockX + L.clockW * 0.5 + 0.0055 * S, dy, dz);
      animGroup.add(lens);

      const plunger = makeMesh(`clock_plunger_${ci}`, plungerGeo, matBrass);
      plunger.position.set(L.clockX, L.clockFootH + L.clockH - 0.004 * S - dropY, dz);
      animGroup.add(plunger);
    }

    const clockLed = makeMesh('clock_active_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.006 * S, 0))), matJewel, false);
    clockLed.position.set(L.clockX + L.clockW * 0.5 + 0.003 * S, L.clockFootH + L.clockH * 0.80, 0);
    animGroup.add(clockLed);

    bezelGeo.dispose();
    dialCapGeo.dispose();
    lensGeo.dispose();
    plungerGeo.dispose();

    // Two captured pawns neatly parked beside the clock on the floor
    if (pieceFormation !== 'opening_ranks') {
      const capTrayGeo = makeRoundedBox(L.clockW * 0.96, 0.009 * S, L.clockW * 0.96, 0.003 * S, 1, 2.5);
      const capTray = markNamedPart(makeMesh('captured_piece_coaster', capTrayGeo, matFelt));
      capTray.position.set(L.clockX, 0.0045 * S, L.clockD * 0.5 + L.clockW * 0.58 + 0.016 * S);
      animGroup.add(capTray);
      capTrayGeo.dispose();

      const cp1 = makeMesh('captured_pawn_w', pawnGeo, matLightPiece);
      cp1.position.set(L.clockX - 0.016 * S, 0.008 * S, L.clockD * 0.5 + L.clockW * 0.58 + 0.006 * S);
      animGroup.add(cp1);

      const cp2 = makeMesh('captured_pawn_b', pawnGeo, matDarkPiece);
      cp2.position.set(L.clockX + 0.016 * S, 0.008 * S, L.clockD * 0.5 + L.clockW * 0.58 + 0.024 * S);
      animGroup.add(cp2);
    }
  }

  pawnGeo.dispose();
  rookGeo.dispose();
  rookMerlonGeo.dispose();
  knightBaseGeo.dispose();
  knightHeadGeo.dispose();
  bishopGeo.dispose();
  queenGeo.dispose();
  kingGeo.dispose();
  kingCrossVGeo.dispose();
  kingCrossHGeo.dispose();
  feltBaseGeo.dispose();

  // 5. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.boardTopY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('slot_1', animGroup, [-(L.boardW * 0.5 + 0.075 * S), 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_tournament_chess',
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