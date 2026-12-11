// Asset: royal_chess_board | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop heirloom chess set with inlaid 8x8 board, Staunton lathe pieces, and optional twin-dial chess clock caddy.
export const meta = {
  id: 'royal_chess_board',
  name: 'Royal Chess Board',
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
  affordances: ['collectible_pickup', 'tabletop_boardgame', 'customizable_colorway'],
  sceneTags: ['chess', 'boardgame', 'tabletop', 'pickup', 'strategy', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the chess board',
    tabletop_center: 'Center of the 8x8 playing field for hero pieces or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_ivory',
      options: ['walnut_ivory', 'ebony_marble', 'emerald_jade']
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
      min: 0.40,
      max: 0.64,
      step: 0.04
    },
    pieceSet: {
      type: 'select',
      group: 'structure',
      default: 'midgame',
      options: ['opening', 'midgame', 'empty']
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Grandmaster Walnut Set',
      values: { colorway: 'walnut_ivory', accentColor: '', boardSize: 0.52, pieceSet: 'midgame', hasChessClock: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Board',
      values: { colorway: 'ebony_marble', accentColor: '', boardSize: 0.40, pieceSet: 'empty', hasChessClock: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tournament Opening Setup',
      values: { colorway: 'walnut_ivory', accentColor: '', boardSize: 0.62, pieceSet: 'opening', hasChessClock: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Arcane Emerald Study',
      values: { colorway: 'emerald_jade', accentColor: '#00E5FF', boardSize: 0.56, pieceSet: 'midgame', hasChessClock: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ebony Classic Opening',
      values: { colorway: 'ebony_marble', accentColor: '#FF9E2C', boardSize: 0.48, pieceSet: 'opening', hasChessClock: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_dice_tray',
    'vintage_chess_clock',
    'medieval_goblet_set',
    'tabletop_card_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_ivory', 'ebony_marble', 'emerald_jade'], 'walnut_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardSize = clamp(options.boardSize, 0.40, 0.64, 0.52);
  const pieceSet = pick(options.pieceSet, ['opening', 'midgame', 'empty'], 'midgame');
  const hasChessClock = options.hasChessClock !== undefined ? Boolean(options.hasChessClock) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardSize, pieceSet, hasChessClock, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'epic'
  });

  const PALETTES = {
    walnut_ivory: {
      frame: '#6E4726',
      trim: '#D4A24C',
      felt: '#2E6F40',
      lightPiece: '#FFF6E5',
      darkPiece: '#4A2E1A',
      sqLight: '#EFE0C4',
      sqDark: '#7C4F2B',
      gem: '#FF9E2C',
      clockWood: '#8B5A32'
    },
    ebony_marble: {
      frame: '#323740',
      trim: '#B8C4D0',
      felt: '#7A2633',
      lightPiece: '#F2F5FA',
      darkPiece: '#242932',
      sqLight: '#E4E9F0',
      sqDark: '#444C59',
      gem: '#00E5FF',
      clockWood: '#3D4450'
    },
    emerald_jade: {
      frame: '#2B4C3F',
      trim: '#E0B454',
      felt: '#1F3A32',
      lightPiece: '#F6F2DF',
      darkPiece: '#1E5242',
      sqLight: '#E9E6D3',
      sqDark: '#356E59',
      gem: '#00E5FF',
      clockWood: '#33594A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_ivory;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boardW = boardSize * S;
  const boardD = boardSize * S;
  const boardH = 0.048 * S;
  const footH = 0.014 * S;
  const frameBorder = 0.046 * S;
  const recessDepth = 0.008 * S;
  const playFieldW = boardW - frameBorder * 2;
  const cellSize = playFieldW / 8;
  const boardTopY = footH + boardH;
  const slabH = 0.006 * S;
  const playSurfaceY = boardTopY - recessDepth + slabH;
  const rFoot = 0.024 * S;
  const caddyW = 0.112 * S;
  const caddyD = boardD * 0.88;
  const caddyH = boardH * 0.78;
  const caddyX = boardW * 0.5 + caddyW * 0.5 - 0.014 * S;
  const clockW = caddyW * 0.78;
  const clockD = caddyD * 0.42;
  const clockH = 0.072 * S;
  const rDial = clockD * 0.19;
  const rPieceBase = cellSize * 0.36;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, frameBorder, recessDepth,
    playFieldW, cellSize, boardTopY, slabH, playSurfaceY, rFoot,
    caddyW, caddyD, caddyH, caddyX, clockW, clockD, clockH, rDial, rPieceBase
  });

  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matClockWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.clockWood, roughness: 0.68, metalness: 0.03
  });
  const matFelt = makeMat('mat_board_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLightPiece = makeMat('mat_chess_light', 'primary_surface', {
    color: pal.lightPiece, roughness: 0.36, metalness: 0.04, aoMode: 'warm'
  });
  const matDarkPiece = makeMat('mat_chess_dark', 'secondary_trim', {
    color: pal.darkPiece, roughness: 0.32, metalness: 0.08
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matGem = makeMat('mat_board_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_ivory;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.clockWood);
    if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
    if (matByName.mat_chess_light) matByName.mat_chess_light.color.set(p.lightPiece);
    if (matByName.mat_chess_dark) matByName.mat_chess_dark.color.set(p.darkPiece);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.trim);
    if (matByName.mat_board_gem) {
      matByName.mat_board_gem.color.set(gHex);
      setDayEmissive(matByName.mat_board_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_board_gem, gHex, 1.35);
    }
  });

  // 1. Primary Board Plinth & Inlaid 8x8 Field
  const frameGeo = makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.010 * S, { upAxis: '+y' }
  );
  const frameMesh = markNamedPart(makeMesh('chess_board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const slabGeo = makeRoundedBox(L.playFieldW - 0.004 * S, L.slabH, L.playFieldW - 0.004 * S, 0.002 * S, 1, 2.5);
  const slabMesh = markNamedPart(makeMesh('chess_playfield_slab', slabGeo, matFrame));
  slabMesh.position.set(0, L.playSurfaceY - L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_chess_grid_decal', (ctx2d, w, h) => {
    const pad = Math.round(w * 0.045);
    const gridW = w - pad * 2;
    const sq = gridW / 8;

    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(pad - 4, pad - 4, gridW + 8, gridW + 8);

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const isLight = (r + c) % 2 === 0;
        ctx2d.fillStyle = isLight ? pal.sqLight : pal.sqDark;
        ctx2d.fillRect(pad + c * sq, pad + r * sq, sq + 0.5, sq + 0.5);
        ctx2d.fillStyle = isLight ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
        ctx2d.fillRect(pad + c * sq + 3, pad + r * sq + 3, sq - 6, sq - 6);
      }
    }

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = 'bold 15px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const files = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    for (let i = 0; i < 8; i++) {
      ctx2d.fillText(files[i], pad + (i + 0.5) * sq, h - pad * 0.48, sq * 0.8);
      ctx2d.fillText(files[i], pad + (i + 0.5) * sq, pad * 0.48, sq * 0.8);
      ctx2d.fillText(String(8 - i), pad * 0.48, pad + (i + 0.5) * sq, pad * 0.8);
      ctx2d.fillText(String(8 - i), w - pad * 0.48, pad + (i + 0.5) * sq, pad * 0.8);
    }
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.04, transparent: false });

  mountSurfaceDecal('chess_grid_surface', slabMesh, matGridDecal, [L.playFieldW - 0.008 * S, L.playFieldW - 0.008 * S], {
    face: '+y',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // 2. Corner Bun Feet, Brass Corner Brackets, Rivets, Gems & Side Drawer Pulls
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.48],
    [L.rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boardW * 0.5 - 0.042 * S), 0, sz * (L.boardD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`board_corner_bracket_${tag}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.footH + L.boardH * 0.5, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(bracket);

      const gem = makeMesh(`board_corner_gem_${tag}`, gemGeo, matGem, false);
      gem.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardTopY + 0.004 * S, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(gem);

      const rivA = makeMesh(`board_rivet_a_${tag}`, rivetGeo, matBrass);
      rivA.position.set(sx * (L.boardW * 0.5 - 0.040 * S), L.boardTopY + 0.003 * S, sz * (L.boardD * 0.5 - 0.012 * S));
      animGroup.add(rivA);

      const rivB = makeMesh(`board_rivet_b_${tag}`, rivetGeo, matBrass);
      rivB.position.set(sx * (L.boardW * 0.5 - 0.012 * S), L.boardTopY + 0.003 * S, sz * (L.boardD * 0.5 - 0.040 * S));
      animGroup.add(rivB);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();
  gemGeo.dispose();

  const drawerFaceGeo = makeRoundedBox(L.boardW * 0.42, L.boardH * 0.56, 0.012 * S, 0.004 * S, 1, 2.5);
  const pullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.005 * S, 0.008 * S], [0.011 * S, 0.014 * S], [0, 0.016 * S]
  ], 10));
  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    const dFace = makeMesh(`board_drawer_${sideTag}`, drawerFaceGeo, matClockWood);
    dFace.position.set(0, L.footH + L.boardH * 0.48, sz * (L.boardD * 0.5 + 0.002 * S));
    animGroup.add(dFace);

    const pull = makeMesh(`board_drawer_pull_${sideTag}`, pullGeo, matBrass);
    pull.rotation.x = sz * Math.PI * 0.5;
    pull.position.set(0, L.footH + L.boardH * 0.48, sz * (L.boardD * 0.5 + 0.007 * S));
    animGroup.add(pull);
  }
  drawerFaceGeo.dispose();
  pullGeo.dispose();

  // 3. Sculpted Staunton Chess Piece Geometries (Watertight Lathe + Finials)
  const rB = L.rPieceBase;
  const pawnGeo = makeLatheProfile([
    [0, 0], [rB * 0.86, 0], [rB * 0.88, 0.005 * S], [rB * 0.72, 0.010 * S],
    [rB * 0.42, 0.022 * S], [rB * 0.54, 0.027 * S], [rB * 0.36, 0.030 * S],
    [rB * 0.56, 0.037 * S], [rB * 0.44, 0.043 * S], [0, 0.045 * S]
  ], 10);
  const rookGeo = makeLatheProfile([
    [0, 0], [rB * 0.94, 0], [rB * 0.96, 0.006 * S], [rB * 0.78, 0.012 * S],
    [rB * 0.52, 0.036 * S], [rB * 0.74, 0.042 * S], [rB * 0.74, 0.053 * S],
    [rB * 0.52, 0.053 * S], [rB * 0.52, 0.047 * S], [0, 0.047 * S]
  ], 10);
  const knightBaseGeo = makeLatheProfile([
    [0, 0], [rB * 0.94, 0], [rB * 0.96, 0.006 * S], [rB * 0.74, 0.013 * S],
    [rB * 0.56, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const knightHeadGeo = makeBeveledExtrude([
    [-rB * 0.50, 0], [rB * 0.52, 0], [rB * 0.62, 0.016 * S],
    [rB * 0.36, 0.034 * S], [rB * 0.14, 0.042 * S], [-rB * 0.18, 0.036 * S],
    [-rB * 0.56, 0.024 * S], [-rB * 0.48, 0.014 * S], [-rB * 0.24, 0.014 * S]
  ], rB * 0.64, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 });
  const bishopGeo = makeLatheProfile([
    [0, 0], [rB * 0.94, 0], [rB * 0.96, 0.006 * S], [rB * 0.74, 0.013 * S],
    [rB * 0.40, 0.034 * S], [rB * 0.62, 0.039 * S], [rB * 0.38, 0.042 * S],
    [rB * 0.56, 0.052 * S], [rB * 0.24, 0.061 * S], [rB * 0.22, 0.065 * S], [0, 0.066 * S]
  ], 10);
  const queenGeo = makeLatheProfile([
    [0, 0], [rB * 1.00, 0], [rB * 1.02, 0.007 * S], [rB * 0.78, 0.014 * S],
    [rB * 0.44, 0.042 * S], [rB * 0.72, 0.048 * S], [rB * 0.46, 0.052 * S],
    [rB * 0.70, 0.064 * S], [rB * 0.42, 0.068 * S], [rB * 0.24, 0.073 * S], [0, 0.074 * S]
  ], 10);
  const kingGeo = makeLatheProfile([
    [0, 0], [rB * 1.04, 0], [rB * 1.06, 0.007 * S], [rB * 0.82, 0.015 * S],
    [rB * 0.48, 0.046 * S], [rB * 0.76, 0.052 * S], [rB * 0.48, 0.056 * S],
    [rB * 0.68, 0.069 * S], [rB * 0.34, 0.073 * S], [0, 0.074 * S]
  ], 10);
  const crossVGeo = makeRoundedBox(0.005 * S, 0.014 * S, 0.005 * S, 0.0012 * S, 1, 2.4);
  const crossHGeo = makeRoundedBox(0.012 * S, 0.0045 * S, 0.005 * S, 0.0012 * S, 1, 2.4);

  const sqToXZ = (fileIdx, rankIdx) => [
    -L.playFieldW * 0.5 + (fileIdx + 0.5) * L.cellSize,
    L.playFieldW * 0.5 - (rankIdx + 0.5) * L.cellSize
  ];

  const placePiece = (name, type, side, x, y, z, yawRad = 0, lieFlat = false) => {
    const mat = side === 'w' ? matLightPiece : matDarkPiece;
    const grp = new THREE.Group();
    grp.name = name;
    grp.position.set(x, y, z);
    grp.rotation.y = yawRad;
    if (lieFlat) {
      grp.rotation.z = Math.PI * 0.5;
      grp.position.y += rB * 0.78;
    }

    if (type === 'P') {
      grp.add(makeMesh(`${name}_body`, pawnGeo, mat));
    } else if (type === 'R') {
      grp.add(makeMesh(`${name}_body`, rookGeo, mat));
    } else if (type === 'N') {
      grp.add(makeMesh(`${name}_base`, knightBaseGeo, mat));
      const head = makeMesh(`${name}_head`, knightHeadGeo, mat);
      head.position.set(0, 0.018 * S, 0);
      head.rotation.y = side === 'w' ? 0 : Math.PI;
      grp.add(head);
    } else if (type === 'B') {
      grp.add(makeMesh(`${name}_body`, bishopGeo, mat));
    } else if (type === 'Q') {
      grp.add(makeMesh(`${name}_body`, queenGeo, mat));
    } else if (type === 'K') {
      grp.add(makeMesh(`${name}_body`, kingGeo, mat));
      const cV = makeMesh(`${name}_cross_v`, crossVGeo, matBrass);
      cV.position.set(0, 0.078 * S, 0);
      grp.add(cV);
      const cH = makeMesh(`${name}_cross_h`, crossHGeo, matBrass);
      cH.position.set(0, 0.080 * S, 0);
      grp.add(cH);
    }
    animGroup.add(grp);
    return grp;
  };

  if (pieceSet === 'opening') {
    const backRow = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    for (let f = 0; f < 8; f++) {
      const [wx, wz] = sqToXZ(f, 0);
      placePiece(`piece_w_${backRow[f]}_${f}`, backRow[f], 'w', wx, L.playSurfaceY, wz);
      const [wpx, wpz] = sqToXZ(f, 1);
      placePiece(`piece_w_P_${f}`, 'P', 'w', wpx, L.playSurfaceY, wpz);

      const [bx, bz] = sqToXZ(f, 7);
      placePiece(`piece_b_${backRow[f]}_${f}`, backRow[f], 'b', bx, L.playSurfaceY, bz);
      const [bpx, bpz] = sqToXZ(f, 6);
      placePiece(`piece_b_P_${f}`, 'P', 'b', bpx, L.playSurfaceY, bpz);
    }
  } else if (pieceSet === 'midgame') {
    const midgameLayout = [
      ['K', 'w', 6, 0], ['R', 'w', 5, 0], ['Q', 'w', 3, 2], ['B', 'w', 2, 3],
      ['N', 'w', 5, 2], ['P', 'w', 4, 3], ['P', 'w', 5, 1], ['P', 'w', 6, 1],
      ['K', 'b', 6, 7], ['R', 'b', 4, 7], ['Q', 'b', 3, 5], ['B', 'b', 4, 5],
      ['N', 'b', 2, 5], ['P', 'b', 3, 4], ['P', 'b', 6, 6], ['P', 'b', 7, 5]
    ];
    for (const [idx, [type, side, f, r]] of midgameLayout.entries()) {
      const [px, pz] = sqToXZ(f, r);
      const pNode = placePiece(`piece_${side}_${type}_${idx}`, type, side, px, L.playSurfaceY, pz);
      if (type === 'K') markNamedPart(pNode);
    }
  }

  // 4. Optional Attached Side Caddy + Twin-Dial Vintage Chess Clock
  if (hasChessClock) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.45, 0.006 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('chess_side_caddy', caddyGeo, matFrame));
    caddyMesh.position.set(L.caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyFootGeo = makeLatheProfile([
      [0, 0], [L.rFoot * 0.56, 0], [L.rFoot * 0.72, L.footH * 0.5],
      [L.rFoot * 0.60, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 10);
    for (const sz of [-1, 1]) {
      const cf = makeMesh(`caddy_foot_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matBrass);
      cf.position.set(L.caddyX + L.caddyW * 0.24, 0, sz * (L.caddyD * 0.5 - 0.032 * S));
      animGroup.add(cf);
    }
    caddyFootGeo.dispose();

    const trayFloorY = L.footH + L.caddyH - L.caddyH * 0.45 + 0.003 * S;
    const feltGeo = makeRoundedBox(L.caddyW - 0.028 * S, 0.005 * S, L.caddyD - 0.028 * S, 0.002 * S, 1, 2.4);
    const feltMesh = makeMesh('caddy_felt_liner', feltGeo, matFelt);
    feltMesh.position.set(L.caddyX, trayFloorY, 0);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    // Vintage Twin-Dial Analog Chess Clock seated in rear half of caddy
    const clockZ = -L.caddyD * 0.22;
    const clockBaseY = trayFloorY + 0.002 * S;
    const clockGeo = makeRoundedBox(L.clockW, L.clockH, L.clockD, 0.012 * S, 2, 2.35);
    const clockMesh = markNamedPart(makeMesh('chess_clock_body', clockGeo, matClockWood));
    clockMesh.position.set(L.caddyX, clockBaseY + L.clockH * 0.5, clockZ);
    animGroup.add(clockMesh);
    clockGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDial * 0.86, 0], [L.rDial * 1.14, 0], [L.rDial * 1.14, 0.007 * S],
      [L.rDial * 0.92, 0.010 * S], [L.rDial * 0.86, 0.006 * S]
    ], 16));
    const dialPlateGeo = new THREE.CylinderGeometry(L.rDial * 0.90, L.rDial * 0.90, 0.004 * S, 14);
    const glassDomeGeo = makeLatheProfile([
      [0, 0.005 * S], [L.rDial * 0.65, 0.004 * S], [L.rDial * 0.90, 0], [L.rDial * 0.88, -0.001 * S]
    ], 14);
    const plungerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.012 * S], [0.012 * S, 0.014 * S], [0, 0.016 * S]
    ], 10));

    const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#FFF9EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A2A1A';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();

      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.76, cy + Math.sin(a) * rad * 0.76);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
        ctx2d.lineWidth = i % 3 === 0 ? 5 : 2.5;
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(cx - 4, cy - rad * 0.68, 12, 10);

      ctx2d.strokeStyle = '#242932';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.42, cy - rad * 0.30);
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx - rad * 0.14, cy - rad * 0.58);
      ctx2d.stroke();
    }, { width: 128, height: 128, roughness: 0.30, metalness: 0.05, clipCircle: true });

    for (const [dIdx, dzOff, plungerLift] of [[1, -L.clockD * 0.24, 0.002 * S], [2, L.clockD * 0.24, 0.009 * S]]) {
      const dz = clockZ + dzOff;
      const dialY = clockBaseY + L.clockH * 0.52;
      const dialX = L.caddyX + L.clockW * 0.5;

      const bezel = makeMesh(`clock_bezel_${dIdx}`, bezelGeo, matBrass);
      bezel.rotation.z = -Math.PI * 0.5;
      bezel.position.set(dialX - 0.002 * S, dialY, dz);
      animGroup.add(bezel);

      const plate = makeMesh(`clock_dial_plate_${dIdx}`, dialPlateGeo, matLightPiece);
      plate.rotation.z = -Math.PI * 0.5;
      plate.position.set(dialX, dialY, dz);
      animGroup.add(plate);

      mountSurfaceDecal(`clock_dial_face_${dIdx}`, plate, matDialDecal, [L.rDial * 1.68, L.rDial * 1.68], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0025 * S,
        parent: animGroup
      });

      const dome = makeMesh(`clock_glass_${dIdx}`, glassDomeGeo, matGlass, false);
      dome.rotation.z = -Math.PI * 0.5;
      dome.position.set(dialX + 0.005 * S, dialY, dz);
      animGroup.add(dome);

      const plunger = makeMesh(`clock_plunger_${dIdx}`, plungerGeo, matBrass);
      plunger.position.set(L.caddyX, clockBaseY + L.clockH - 0.004 * S + plungerLift, dz);
      animGroup.add(plunger);
    }

    const activeGem = makeMesh('clock_active_indicator', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0))), matGem, false);
    activeGem.position.set(L.caddyX, clockBaseY + L.clockH + 0.004 * S, clockZ);
    animGroup.add(activeGem);

    bezelGeo.dispose();
    dialPlateGeo.dispose();
    glassDomeGeo.dispose();
    plungerGeo.dispose();

    // Captured pieces resting neatly inside the front felt bay in midgame mode
    if (pieceSet === 'midgame') {
      placePiece('captured_w_P_1', 'P', 'w', L.caddyX - 0.012 * S, trayFloorY + 0.002 * S, L.caddyD * 0.18, 0.35, true);
      placePiece('captured_b_P_1', 'P', 'b', L.caddyX + 0.012 * S, trayFloorY + 0.002 * S, L.caddyD * 0.32, -0.45, true);
      placePiece('captured_b_R_1', 'R', 'b', L.caddyX, trayFloorY + 0.002 * S, L.caddyD * 0.07, 0.15, false);
    }
  }

  pawnGeo.dispose();
  rookGeo.dispose();
  knightBaseGeo.dispose();
  knightHeadGeo.dispose();
  bishopGeo.dispose();
  queenGeo.dispose();
  kingGeo.dispose();
  crossVGeo.dispose();
  crossHGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.boardTopY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('tabletop_center', animGroup, [0, L.playSurfaceY + 0.003 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_chess_board_main',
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