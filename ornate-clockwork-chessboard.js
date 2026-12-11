// Asset: ornate_clockwork_chessboard | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Ornate mahogany & brass clockwork chessboard with recessed front piece drawer,
// exposed intermeshing side/rear gear trains, wind-up key, twin-dial chess clock, and lathe chess pieces.

export const meta = {
  id: 'ornate_clockwork_chessboard',
  name: 'Ornate Clockwork Mechanical Chessboard',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'clockwork_mechanism', 'customizable_colorway'],
  sceneTags: ['clockwork', 'chessboard', 'steampunk', 'mechanical', 'boardgame', 'ornate', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding front velvet drawer for captured chess pieces or small relics',
    top_stack: 'Center of the inlaid chessboard playing field for hero pieces or trophies',
    slot_1: 'Side console dock for timers, status crystals, or small tabletop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'obsidian_brass', 'ivory_automaton']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasChessClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pieceFormation: {
      type: 'select',
      group: 'structure',
      default: 'midgame',
      options: ['midgame', 'opening', 'empty_board']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Clockwork',
      values: { colorway: 'royal_mahogany', accentColor: '', boardWidth: 0.78, hasChessClock: true, pieceFormation: 'midgame', openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Travel Board',
      values: { colorway: 'ivory_automaton', accentColor: '', boardWidth: 0.64, hasChessClock: false, pieceFormation: 'empty_board', openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tournament Automaton',
      values: { colorway: 'royal_mahogany', accentColor: '', boardWidth: 0.96, hasChessClock: true, pieceFormation: 'opening', openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Nocturne Obsidian Clockwork',
      values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', boardWidth: 0.80, hasChessClock: true, pieceFormation: 'midgame', openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ivory Salon Opening Set',
      values: { colorway: 'ivory_automaton', accentColor: '#FF9E2C', boardWidth: 0.88, hasChessClock: false, pieceFormation: 'opening', openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'brass_mechanical_chess_clock',
    'clockwork_automaton_bust',
    'ornate_brass_oil_lamp',
    'velvet_chess_piece_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCogPoints,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'obsidian_brass', 'ivory_automaton'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.64, 0.96, 0.78);
  const hasChessClock = options.hasChessClock !== undefined ? Boolean(options.hasChessClock) : true;
  const pieceFormation = pick(options.pieceFormation, ['midgame', 'opening', 'empty_board'], 'midgame');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasChessClock, pieceFormation, openAmount, nightMode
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
    royal_mahogany: {
      wood: '#7A4226', darkWood: '#4C2614', brass: '#D4A24C', iron: '#3A414A',
      lightSq: '#EAD8B8', darkSq: '#5E341E', lightPiece: '#F5ECDA', darkPiece: '#2C313A',
      velvet: '#8C2332', glow: '#FF9E2C'
    },
    obsidian_brass: {
      wood: '#353A44', darkWood: '#22262E', brass: '#E0B052', iron: '#4F5866',
      lightSq: '#CBD3DE', darkSq: '#2A303B', lightPiece: '#DCE3EC', darkPiece: '#1E222A',
      velvet: '#234A78', glow: '#00E5FF'
    },
    ivory_automaton: {
      wood: '#B4916A', darkWood: '#75583B', brass: '#C99546', iron: '#4B443E',
      lightSq: '#FFF6E5', darkSq: '#7E5738', lightPiece: '#FFF6E5', darkPiece: '#5B3A29',
      velvet: '#2E6E4E', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = boardWidth / 0.78;
  const W = boardWidth;
  const D = boardWidth;
  const footH = 0.052 * S;
  const plinthH = 0.036 * S;
  const bodyH = 0.156 * S;
  const bodyBotY = footH + plinthH - 0.004 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const crownH = 0.030 * S;
  const crownY = bodyBotY + bodyH + crownH * 0.5 - 0.003 * S;
  const crownTopY = crownY + crownH * 0.5;
  const boardPlateW = W * 0.84;
  const boardPlateH = 0.016 * S;
  const boardTopY = crownTopY + boardPlateH;
  const drawerW = W * 0.72;
  const drawerH = bodyH * 0.58;
  const drawerD = D * 0.38;
  const drawerTravel = D * 0.30;
  const drawerCenterY = bodyCenterY - 0.004 * S;
  const rGearMain = 0.048 * S;
  const rGearAux = 0.032 * S;
  const rGearRear = 0.044 * S;
  const clockW = 0.128 * S;
  const clockH = 0.148 * S;
  const clockD = 0.256 * S;
  const clockX = W * 0.5 + 0.034 * S + clockW * 0.5;
  const clockTopY = footH + clockH;

  const L = strictLayout({
    S, W, D, footH, plinthH, bodyH, bodyBotY, bodyCenterY,
    crownH, crownY, crownTopY, boardPlateW, boardPlateH, boardTopY,
    drawerW, drawerH, drawerD, drawerTravel, drawerCenterY,
    rGearMain, rGearAux, rGearRear, clockW, clockH, clockD, clockX, clockTopY,
    hasChessClock, smoothness: roleProfile.smoothness
  });

  const matWood = makeMat('mat_chess_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_chess_darkwood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.03
  });
  const matBrass = makeMat('mat_chess_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chess_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_chess_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLightPiece = makeMat('mat_piece_light', 'stone_mineral', {
    color: pal.lightPiece, roughness: 0.36, metalness: 0.04
  });
  const matDarkPiece = makeMat('mat_piece_dark', 'stone_mineral', {
    color: pal.darkPiece, roughness: 0.32, metalness: 0.08
  });
  const matGlass = makeMat('mat_clock_glass', 'glass_clear', {
    color: '#A8DFF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_clockwork_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBoardDecal = makeCanvasDecal('mat_chessboard_grid_decal', (ctx, w, h) => {
    ctx.fillStyle = pal.darkWood;
    ctx.fillRect(0, 0, w, h);
    const pad = Math.round(w * 0.07);
    const gridW = w - pad * 2;
    const cell = gridW / 8;

    ctx.strokeStyle = pal.brass;
    ctx.lineWidth = 6;
    ctx.strokeRect(pad - 10, pad - 10, gridW + 20, gridW + 20);
    ctx.lineWidth = 2;
    ctx.strokeRect(pad - 2, pad - 2, gridW + 4, gridW + 4);

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? pal.lightSq : pal.darkSq;
        const x = pad + c * cell;
        const y = pad + r * cell;
        ctx.fillRect(x, y, cell, cell);
        ctx.strokeStyle = 'rgba(212,162,76,0.28)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 2, y + 2, cell - 4, cell - 4);
      }
    }

    ctx.fillStyle = pal.brass;
    ctx.font = 'bold 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const files = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    for (let i = 0; i < 8; i++) {
      ctx.fillText(files[i], pad + (i + 0.5) * cell, h - pad * 0.45, cell * 0.8);
      ctx.fillText(files[i], pad + (i + 0.5) * cell, pad * 0.45, cell * 0.8);
      const rank = String(8 - i);
      ctx.fillText(rank, pad * 0.45, pad + (i + 0.5) * cell, pad * 0.7);
      ctx.fillText(rank, w - pad * 0.45, pad + (i + 0.5) * cell, pad * 0.7);
    }
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.14 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plaque_decal', (ctx, w, h) => {
    ctx.fillStyle = '#2B2118';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#D4A24C';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#E6B84C';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('HOROLOGIUM CHESS', w * 0.5, h * 0.38, w - 28);
    ctx.font = '13px monospace';
    ctx.fillStyle = '#C8B08A';
    ctx.fillText('NO. 1889 · CAL. IV', w * 0.5, h * 0.68, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.30 });

  const matDialDecal = makeCanvasDecal('mat_clock_dial_decal', (ctx, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx.fillStyle = '#FAF1DC';
    ctx.beginPath();
    ctx.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6E4726';
    ctx.lineWidth = 6;
    ctx.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      ctx.strokeStyle = i % 3 === 0 ? '#2A221B' : '#7A634A';
      ctx.lineWidth = i % 3 === 0 ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx.stroke();
    }

    ctx.strokeStyle = '#22262E';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + rad * 0.48, cy - rad * 0.28);
    ctx.stroke();

    ctx.strokeStyle = '#C93B4B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - rad * 0.22, cy - rad * 0.62);
    ctx.stroke();

    ctx.fillStyle = '#D4A24C';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.10,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chess_wood) matByName.mat_chess_wood.color.set(p.wood);
    if (matByName.mat_chess_darkwood) matByName.mat_chess_darkwood.color.set(p.darkWood);
    if (matByName.mat_chess_brass) matByName.mat_chess_brass.color.set(p.brass);
    if (matByName.mat_chess_iron) matByName.mat_chess_iron.color.set(p.iron);
    if (matByName.mat_chess_velvet) matByName.mat_chess_velvet.color.set(p.velvet);
    if (matByName.mat_piece_light) matByName.mat_piece_light.color.set(p.lightPiece);
    if (matByName.mat_piece_dark) matByName.mat_piece_dark.color.set(p.darkPiece);
    if (matByName.mat_clockwork_glow) {
      matByName.mat_clockwork_glow.color.set(gHex);
      setDayEmissive(matByName.mat_clockwork_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_clockwork_glow, gHex, 1.45);
    }
    if (matByName.mat_clock_dial_decal) {
      setDayEmissive(matByName.mat_clock_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_clock_dial_decal, gHex, 0.45);
    }
  });

  // --- 1. Turned Brass Claw Feet & Stepped Lower Plinth ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.044 * S, 0.016 * S], [0.040 * S, 0.034 * S],
    [0.026 * S, 0.046 * S], [0.036 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cabinet_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.W * 0.5 - 0.068 * S), 0, sz * (L.D * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.032 * S, L.plinthH, L.D + 0.032 * S, 0.012 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('cabinet_lower_plinth', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // --- 2. Main Cabinet Body with Recessed +Z Drawer Cavity ---
  const bodyGeo = makeRecessedPanel(L.W, L.bodyH, L.D, 0.044 * S, L.D * 0.44, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cabinet_main_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Corner brass filigree pilasters & rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.008 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`cabinet_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBrass);
      pilaster.position.set(sx * (L.W * 0.5 - 0.014 * S), L.bodyCenterY, sz * (L.D * 0.5 - 0.014 * S));
      animGroup.add(pilaster);

      for (const ry of [-0.046 * S, 0.046 * S]) {
        const rivet = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        rivet.position.set(sx * (L.W * 0.5 - 0.012 * S), L.bodyCenterY + ry, sz * (L.D * 0.5 + 0.009 * S));
        animGroup.add(rivet);
      }
    }
  }
  pilasterGeo.dispose();

  // --- 3. Upper Stepped Crown Collar, Corner Gems & Inlaid Chessboard ---
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.040 * S, L.crownH, L.D + 0.040 * S, 0.012 * S, 2, 2.35));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_collar', crownGeo, matDarkWood));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const boardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardPlateW, L.boardPlateH, L.boardPlateW, 0.006 * S, 1, 2.6));
  const boardPlateMesh = markNamedPart(makeMesh('chessboard_inlay_plate', boardPlateGeo, matDarkWood));
  boardPlateMesh.position.set(0, L.crownTopY + L.boardPlateH * 0.5, 0);
  animGroup.add(boardPlateMesh);
  boardPlateGeo.dispose();

  mountSurfaceDecal('chessboard_grid_decal', boardPlateMesh, matBoardDecal, [L.boardPlateW * 0.96, L.boardPlateW * 0.96], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Stepped brass perimeter frame around the board inlay (non-overlapping mitered bars)
  const railSpan = L.boardPlateW + 0.022 * S;
  const railThick = 0.014 * S;
  const railH = L.boardPlateH + 0.006 * S;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, railH, railThick, 0.004 * S, 1, 2.8));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railH, L.boardPlateW - 0.004 * S, 0.004 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const rX = makeMesh(`board_frame_z_${sgn > 0 ? 'f' : 'b'}`, railXGeo, matBrass);
    rX.position.set(0, L.crownTopY + railH * 0.5 - 0.002 * S, sgn * (L.boardPlateW * 0.5 + railThick * 0.5 - 0.002 * S));
    animGroup.add(rX);

    const rZ = makeMesh(`board_frame_x_${sgn > 0 ? 'l' : 'r'}`, railZGeo, matBrass);
    rZ.position.set(sgn * (L.boardPlateW * 0.5 + railThick * 0.5 - 0.002 * S), L.crownTopY + railH * 0.5 - 0.002 * S, 0);
    animGroup.add(rZ);
  }
  railXGeo.dispose(); railZGeo.dispose();

  // 4 Corner Brass Bezels & Localized Glowing Runes on Crown Top
  const bezelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.010 * S], [0.015 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(10, 8));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const cornerOff = L.W * 0.5 - 0.024 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bezel = makeMesh(`crown_bezel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bezelGeo, matBrass);
      bezel.position.set(sx * cornerOff, L.crownTopY - 0.002 * S, sz * cornerOff);
      animGroup.add(bezel);

      const gem = makeMesh(`crown_gem_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, gemGeo, matGlow, false);
      gem.position.set(sx * cornerOff, L.crownTopY + 0.012 * S, sz * cornerOff);
      animGroup.add(gem);
    }
  }
  bezelGeo.dispose(); gemGeo.dispose();

  // --- 4. Sliding Front Storage Drawer (hinge_mechanism prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.drawerCenterY, L.D * 0.5 - 0.022 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerTravel]
  });

  const trayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.68, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drawer_storage_tray', trayGeo, matDarkWood));
  trayMesh.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.038 * S, 0.008 * S, L.drawerD - 0.038 * S, 0.002 * S, 1, 2.2);
  const linerMesh = makeMesh('drawer_velvet_liner', linerGeo, matVelvet);
  linerMesh.position.set(0, -L.drawerH * 0.18, -L.drawerD * 0.5);
  drawerOffset.add(linerMesh);
  linerGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const faceMesh = markNamedPart(makeMesh('drawer_front_plate', faceGeo, matWood));
  faceMesh.position.set(0, 0, 0.010 * S);
  drawerOffset.add(faceMesh);
  faceGeo.dispose();

  const pullBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.022 * S], [0.072 * S, 0.022 * S], [0.056 * S, -0.022 * S], [-0.056 * S, -0.022 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const pullBack = makeMesh('drawer_escutcheon', pullBackGeo, matBrass);
  pullBack.position.set(0, 0, 0.023 * S);
  drawerOffset.add(pullBack);
  pullBackGeo.dispose();

  const pullRing = makeMesh('drawer_pull_ring', new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14), matBrass);
  pullRing.rotation.x = Math.PI * 0.35;
  pullRing.position.set(0, -0.006 * S, 0.036 * S);
  drawerOffset.add(pullRing);

  const keyGem = makeMesh('drawer_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGlow, false);
  keyGem.position.set(0, 0.006 * S, 0.030 * S);
  drawerOffset.add(keyGem);

  // Spare stored pawns resting inside the velvet drawer
  const sparePawnGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.017 * S, 0.007 * S], [0.011 * S, 0.016 * S],
    [0.008 * S, 0.036 * S], [0.013 * S, 0.044 * S], [0.011 * S, 0.054 * S], [0, 0.058 * S]
  ], lodSeg(10, 8));
  for (const [idx, px, matP] of [[1, -0.095 * S, matLightPiece], [2, 0.095 * S, matDarkPiece]]) {
    const sp = makeMesh(`drawer_spare_pawn_${idx}`, sparePawnGeo, matP);
    sp.rotation.z = Math.PI * 0.5;
    sp.position.set(px, -L.drawerH * 0.06, -L.drawerD * 0.44);
    drawerOffset.add(sp);
  }
  sparePawnGeo.dispose();

  // --- 5. Left Flank (-X) Recessed Clockwork Gear Bay & Wind-Up Key ---
  const gearBayGeo = makeRecessedPanel(0.034 * S, L.bodyH * 0.72, L.D * 0.64, 0.016 * S, 0.024 * S, 0.006 * S, { upAxis: '-x' });
  const gearBayMesh = markNamedPart(makeMesh('clockwork_side_bay', gearBayGeo, matIron));
  gearBayMesh.position.set(-L.W * 0.5 - 0.004 * S, L.bodyCenterY, 0);
  animGroup.add(gearBayMesh);
  gearBayGeo.dispose();

  const gearMainPivot = markNamedPart(mountPivotAtLocal('gear_main_pivot', animGroup, [-L.W * 0.5 - 0.008 * S, L.bodyCenterY, 0.062 * S], {
    role: 'clockwork_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'x' }
  }));
  const gearMainOff = makeOffsetGroup(gearMainPivot, 'gear_main_offset', { rot: [openAmount * Math.PI, 0, 0] });
  const cogMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGearMain, L.rGearMain * 0.76, 0.45),
    0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearMainOff.add(makeMesh('clockwork_gear_main', cogMainGeo, matBrass));
  cogMainGeo.dispose();
  const axleMain = makeMesh('clockwork_axle_main', new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.032 * S, 10), matIron);
  axleMain.rotation.z = Math.PI * 0.5;
  axleMain.position.set(0.008 * S, 0, 0);
  gearMainOff.add(axleMain);

  const gearAuxPivot = markNamedPart(mountPivotAtLocal('gear_aux_pivot', animGroup, [-L.W * 0.5 - 0.008 * S, L.bodyCenterY + 0.012 * S, -0.022 * S], {
    role: 'clockwork_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -12, spinAxis: 'x' }
  }));
  const gearAuxOff = makeOffsetGroup(gearAuxPivot, 'gear_aux_offset', { rot: [-openAmount * Math.PI * 1.5, 0, 0] });
  const cogAuxGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(9, L.rGearAux, L.rGearAux * 0.72, 0.45),
    0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearAuxOff.add(makeMesh('clockwork_gear_aux', cogAuxGeo, matBrass));
  cogAuxGeo.dispose();

  const windupPivot = markNamedPart(mountPivotAtLocal('windup_key_pivot', animGroup, [-L.W * 0.5 - 0.016 * S, L.bodyCenterY, -0.142 * S], {
    role: 'windup_key',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'x' }
  }));
  const windupOff = makeOffsetGroup(windupPivot, 'windup_key_offset', { rot: [openAmount * Math.PI * 1.25, 0, 0] });
  const keyShaftGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.022 * S], [0.008 * S, 0.068 * S], [0.014 * S, 0.076 * S], [0, 0.076 * S]
  ], lodSeg(10, 8));
  const keyShaft = makeMesh('windup_key_shaft', keyShaftGeo, matBrass);
  keyShaft.rotation.z = Math.PI * 0.5;
  keyShaft.position.set(0.024 * S, 0, 0);
  windupOff.add(keyShaft);
  keyShaftGeo.dispose();

  const keyBowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.044 * S, 0.036 * S], [-0.012 * S, 0.044 * S], [0.012 * S, 0.044 * S], [0.044 * S, 0.036 * S],
      [0.048 * S, 0.0], [0.044 * S, -0.036 * S], [0.012 * S, -0.044 * S], [-0.012 * S, -0.044 * S],
      [-0.044 * S, -0.036 * S], [-0.048 * S, 0.0]
    ],
    0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const keyBow = markNamedPart(makeMesh('windup_key_bow', keyBowGeo, matBrass));
  keyBow.position.set(-0.056 * S, 0, 0);
  windupOff.add(keyBow);
  keyBowGeo.dispose();

  // Localized core glow lamp inside the gear bay
  const bayCoreMesh = makeMesh('gear_bay_core_lamp', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 10), matGlow, false);
  bayCoreMesh.rotation.z = Math.PI * 0.5;
  bayCoreMesh.position.set(-L.W * 0.5 - 0.004 * S, L.bodyCenterY - 0.022 * S, 0.148 * S);
  animGroup.add(bayCoreMesh);

  // --- 6. Back Face (-Z) Escapement Wheel, Brass Nameplate & Carry Handles ---
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W * 0.42, L.bodyH * 0.62, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPanelMesh = markNamedPart(makeMesh('rear_inspection_plate', rearPanelGeo, matBrass));
  rearPanelMesh.position.set(0.11 * S, L.bodyCenterY, -L.D * 0.5 - 0.006 * S);
  animGroup.add(rearPanelMesh);
  rearPanelGeo.dispose();

  mountSurfaceDecal('rear_plaque_decal', rearPanelMesh, matRearPlateDecal, [L.W * 0.36, L.bodyH * 0.48], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gearRearPivot = markNamedPart(mountPivotAtLocal('gear_rear_pivot', animGroup, [-0.145 * S, L.bodyCenterY, -L.D * 0.5 - 0.012 * S], {
    role: 'escapement_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z' }
  }));
  const gearRearOff = makeOffsetGroup(gearRearPivot, 'gear_rear_offset', { rot: [0, 0, openAmount * Math.PI] });
  const cogRearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rGearRear, L.rGearRear * 0.76, 0.42),
    0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearRearOff.add(makeMesh('rear_escapement_cog', cogRearGeo, matBrass));
  cogRearGeo.dispose();
  const rearAxle = makeMesh('rear_escapement_axle', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 10), matIron);
  rearAxle.rotation.x = Math.PI * 0.5;
  rearAxle.position.set(0, 0, 0.008 * S);
  gearRearOff.add(rearAxle);

  // --- 7. Right Flank (+X) Louver & Optional Twin-Dial Mechanical Chess Clock ---
  const ventPanelGeo = makeRecessedPanel(0.024 * S, L.bodyH * 0.54, L.D * 0.44, 0.014 * S, 0.016 * S, 0.005 * S, { upAxis: '+x' });
  const ventPanel = makeMesh('cabinet_side_vent', ventPanelGeo, matIron);
  ventPanel.position.set(L.W * 0.5 + 0.004 * S, L.bodyCenterY, 0);
  animGroup.add(ventPanel);
  ventPanelGeo.dispose();

  let clockGroup = null;
  if (hasChessClock) {
    clockGroup = makeGroup('chess_clock_console');
    animGroup.add(clockGroup);

    const clockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clockW, L.clockH, L.clockD, 0.014 * S, 2, 2.3));
    const clockBody = markNamedPart(makeMesh('chess_clock_housing', clockBodyGeo, matWood));
    clockBody.position.set(L.clockX, L.footH + L.clockH * 0.5, 0);
    clockGroup.add(clockBody);
    clockBodyGeo.dispose();

    // Support brass feet for the chess clock console seated flat on y = 0
    const cFootGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.018 * S], [0.018 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], lodSeg(10, 8));
    for (const sz of [-1, 1]) {
      const cf = makeMesh(`clock_foot_${sz > 0 ? 'f' : 'b'}`, cFootGeo, matBrass);
      cf.position.set(L.clockX, 0, sz * (L.clockD * 0.34));
      clockGroup.add(cf);
    }
    cFootGeo.dispose();

    // Twin solid brass bridge struts connecting cabinet to clock console
    for (const sz of [-1, 1]) {
      makeStrutBetween(`clock_bridge_strut_${sz > 0 ? 'f' : 'b'}`,
        [L.W * 0.5 - 0.012 * S, L.bodyCenterY, sz * 0.072 * S],
        [L.clockX - L.clockW * 0.5 + 0.014 * S, L.bodyCenterY, sz * 0.072 * S],
        0.012 * S, matBrass, { embed: 0.012 * S, parent: clockGroup }
      );
    }

    // Twin circular brass dials on +X face + glass lenses + top plunger buttons
    const rDial = 0.044 * S;
    const dialBezelGeo = makeLatheProfile([
      [0, 0], [rDial + 0.008 * S, 0], [rDial + 0.008 * S, 0.016 * S],
      [rDial, 0.018 * S], [rDial, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(14, 10));
    const dialFaceGeo = new THREE.CylinderGeometry(rDial * 0.94, rDial * 0.94, 0.008 * S, lodSeg(14, 10));
    const lensGeo = new THREE.CylinderGeometry(rDial * 0.96, rDial * 0.96, 0.004 * S, lodSeg(14, 10));
    const btnGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [0.020 * S, 0.026 * S], [0.018 * S, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(10, 8));

    for (const [dIdx, dz, btnLift] of [[1, 0.056 * S, 0.0], [2, -0.056 * S, 0.008 * S]]) {
      const bezel = makeMesh(`clock_dial_bezel_${dIdx}`, dialBezelGeo, matBrass);
      bezel.rotation.z = -Math.PI * 0.5;
      bezel.position.set(L.clockX + L.clockW * 0.5 - 0.002 * S, L.footH + L.clockH * 0.52, dz);
      clockGroup.add(bezel);

      const faceDisk = makeMesh(`clock_dial_disk_${dIdx}`, dialFaceGeo, matDarkWood);
      faceDisk.rotation.z = -Math.PI * 0.5;
      faceDisk.position.set(L.clockX + L.clockW * 0.5 + 0.008 * S, L.footH + L.clockH * 0.52, dz);
      clockGroup.add(faceDisk);

      mountSurfaceDecal(`clock_dial_face_${dIdx}`, faceDisk, matDialDecal, [rDial * 1.72, rDial * 1.72], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.003 * S,
        parent: clockGroup
      });

      const lens = makeMesh(`clock_dial_lens_${dIdx}`, lensGeo, matGlass, false);
      lens.rotation.z = -Math.PI * 0.5;
      lens.position.set(L.clockX + L.clockW * 0.5 + 0.015 * S, L.footH + L.clockH * 0.52, dz);
      clockGroup.add(lens);

      const btn = makeMesh(`clock_plunger_${dIdx}`, btnGeo, matBrass);
      btn.position.set(L.clockX, L.clockTopY - 0.006 * S + btnLift, dz);
      clockGroup.add(btn);
    }
    dialBezelGeo.dispose(); dialFaceGeo.dispose(); lensGeo.dispose(); btnGeo.dispose();

    const clockGem = makeMesh('clock_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0))), matGlow, false);
    clockGem.position.set(L.clockX + L.clockW * 0.5 + 0.004 * S, L.footH + L.clockH * 0.86, 0);
    clockGroup.add(clockGem);
  }

  // --- 8. Sculpted 3D Mechanical Chess Pieces (pieceFormation structure knob) ---
  if (pieceFormation !== 'empty_board') {
    const piecesGroup = makeGroup('chess_pieces_group');
    animGroup.add(piecesGroup);

    const gridSpan = L.boardPlateW * 0.825;
    const sq = gridSpan / 8;
    const pieceBaseY = L.boardTopY - 0.002 * S;
    const lSeg = lodSeg(10, 8);

    const kingGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.025 * S, 0.010 * S], [0.018 * S, 0.022 * S],
      [0.013 * S, 0.056 * S], [0.021 * S, 0.068 * S], [0.016 * S, 0.084 * S],
      [0.022 * S, 0.098 * S], [0.012 * S, 0.106 * S], [0, 0.112 * S]
    ], lSeg);
    const queenGeo = makeLatheProfile([
      [0, 0], [0.025 * S, 0], [0.024 * S, 0.010 * S], [0.017 * S, 0.020 * S],
      [0.012 * S, 0.050 * S], [0.019 * S, 0.064 * S], [0.022 * S, 0.086 * S],
      [0.010 * S, 0.092 * S], [0.011 * S, 0.098 * S], [0, 0.102 * S]
    ], lSeg);
    const rookGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.023 * S, 0.010 * S], [0.016 * S, 0.020 * S],
      [0.015 * S, 0.056 * S], [0.021 * S, 0.064 * S], [0.021 * S, 0.078 * S], [0, 0.078 * S]
    ], lSeg);
    const bishopGeo = makeLatheProfile([
      [0, 0], [0.023 * S, 0], [0.022 * S, 0.009 * S], [0.015 * S, 0.020 * S],
      [0.011 * S, 0.050 * S], [0.017 * S, 0.068 * S], [0.011 * S, 0.082 * S], [0, 0.088 * S]
    ], lSeg);
    const knightBaseGeo = makeLatheProfile([
      [0, 0], [0.023 * S, 0], [0.022 * S, 0.009 * S], [0.016 * S, 0.022 * S], [0.014 * S, 0.036 * S], [0, 0.036 * S]
    ], lSeg);
    const knightHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.012 * S, 0], [0.014 * S, 0], [0.018 * S, 0.024 * S], [0.022 * S, 0.038 * S],
      [0.012 * S, 0.046 * S], [-0.004 * S, 0.050 * S], [-0.018 * S, 0.036 * S], [-0.016 * S, 0.016 * S]
    ], 0.016 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const pawnGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.019 * S, 0.008 * S], [0.013 * S, 0.018 * S],
      [0.009 * S, 0.038 * S], [0.014 * S, 0.048 * S], [0.012 * S, 0.058 * S], [0, 0.062 * S]
    ], lSeg);
    const collarGeo = new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 6, 12);
    const crossVGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
    const crossHGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.4);

    const LAYOUTS = {
      midgame: [
        ['K', 'l', 6, 7], ['Q', 'l', 3, 5], ['R', 'l', 4, 7], ['B', 'l', 2, 4], ['N', 'l', 5, 5],
        ['P', 'l', 4, 4], ['P', 'l', 5, 6], ['P', 'l', 6, 6], ['P', 'l', 1, 5],
        ['K', 'd', 6, 0], ['Q', 'd', 4, 1], ['R', 'd', 3, 0], ['B', 'd', 1, 3], ['N', 'd', 2, 2],
        ['P', 'd', 3, 3], ['P', 'd', 5, 1], ['P', 'd', 6, 1], ['P', 'd', 7, 2]
      ],
      opening: [
        ['R', 'l', 0, 7], ['N', 'l', 1, 7], ['B', 'l', 2, 7], ['Q', 'l', 3, 7],
        ['K', 'l', 4, 7], ['B', 'l', 5, 7], ['N', 'l', 6, 7], ['R', 'l', 7, 7],
        ['P', 'l', 1, 6], ['P', 'l', 3, 4], ['P', 'l', 4, 4], ['P', 'l', 6, 6],
        ['R', 'd', 0, 0], ['N', 'd', 1, 0], ['B', 'd', 2, 0], ['Q', 'd', 3, 0],
        ['K', 'd', 4, 0], ['B', 'd', 5, 0], ['N', 'd', 6, 0], ['R', 'd', 7, 0],
        ['P', 'd', 1, 1], ['P', 'd', 3, 3], ['P', 'd', 4, 3], ['P', 'd', 6, 1]
      ]
    };
    const pieces = LAYOUTS[pieceFormation] || LAYOUTS.midgame;

    for (let i = 0; i < pieces.length; i++) {
      const [kind, side, col, row] = pieces[i];
      const matP = side === 'l' ? matLightPiece : matDarkPiece;
      const px = (col - 3.5) * sq;
      const pz = (row - 3.5) * sq;
      const pName = `piece_${side}_${kind.toLowerCase()}_${i + 1}`;

      if (kind === 'N') {
        const baseM = makeMesh(`${pName}_base`, knightBaseGeo, matP);
        baseM.position.set(px, pieceBaseY, pz);
        piecesGroup.add(baseM);
        const headM = makeMesh(`${pName}_head`, knightHeadGeo, matP);
        headM.position.set(px, pieceBaseY + 0.032 * S, pz);
        headM.rotation.y = side === 'l' ? Math.PI : 0;
        piecesGroup.add(headM);
      } else {
        const geoMap = { K: kingGeo, Q: queenGeo, R: rookGeo, B: bishopGeo, P: pawnGeo };
        const mesh = makeMesh(pName, geoMap[kind], matP);
        mesh.position.set(px, pieceBaseY, pz);
        piecesGroup.add(mesh);

        if (kind === 'K' || kind === 'Q') {
          const collar = makeMesh(`${pName}_collar`, collarGeo, matBrass);
          collar.rotation.x = Math.PI * 0.5;
          collar.position.set(px, pieceBaseY + 0.064 * S, pz);
          piecesGroup.add(collar);
        }
        if (kind === 'K') {
          const cV = makeMesh(`${pName}_cross_v`, crossVGeo, matBrass);
          cV.position.set(px, pieceBaseY + 0.118 * S, pz);
          piecesGroup.add(cV);
          const cH = makeMesh(`${pName}_cross_h`, crossHGeo, matBrass);
          cH.position.set(px, pieceBaseY + 0.121 * S, pz);
          piecesGroup.add(cH);
        }
      }
    }

    kingGeo.dispose(); queenGeo.dispose(); rookGeo.dispose(); bishopGeo.dispose();
    knightBaseGeo.dispose(); knightHeadGeo.dispose(); pawnGeo.dispose();
    collarGeo.dispose(); crossVGeo.dispose(); crossHGeo.dispose();
  }

  rivetGeo.dispose();

  // --- 9. Hardware Interface Sockets & Analytical Colliders ---
  addSocket('interior_socket', drawerOffset, [0, 0.010 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    hasChessClock ? L.clockX : L.W * 0.5 + 0.025 * S,
    hasChessClock ? L.clockTopY : L.crownTopY,
    0
  ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh, crownMesh, boardPlateMesh], {
    name: 'col_chessboard_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (clockGroup) {
    addAutoCollider(clockGroup, {
      name: 'col_chess_clock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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