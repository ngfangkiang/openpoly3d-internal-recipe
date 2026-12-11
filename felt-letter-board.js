// Asset: felt_letter_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Tabletop & counter felt letter board with recessed oak frame, slide-out letter storage drawer, rear easel struts, and optional brass sign lamps.

export const meta = {
  id: 'felt_letter_board',
  name: 'Felt Letter Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'signage_display', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['signage', 'letter_board', 'cafe', 'menu', 'board', 'prop', 'wood', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside slide-out letter tray drawer for spare tile packs or small tools',
    top_stack: 'Top center rim of wooden frame for clip-on badges or small decor',
    slot_1: 'Front wooden resting ledge for display cards, chalk, or mini props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'espresso_bistro', 'sage_studio']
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
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    hasTopLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Warm Oak Cafe Board',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 0.78, hasTopLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Counter Board',
      values: { colorway: 'sage_studio', accentColor: '', boardWidth: 0.58, hasTopLamp: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Espresso Menu Board',
      values: { colorway: 'espresso_bistro', accentColor: '', boardWidth: 1.04, hasTopLamp: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lit Bistro Board',
      values: { colorway: 'espresso_bistro', accentColor: '#FF9E2C', boardWidth: 0.82, hasTopLamp: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unlit Studio Board',
      values: { colorway: 'warm_oak', accentColor: '#00E5FF', boardWidth: 0.94, hasTopLamp: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sidewalk_a_frame_chalkboard',
    'brass_counter_service_bell',
    'cafe_menu_clipboard_stand',
    'neon_open_window_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'espresso_bistro', 'sage_studio'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.58, 1.04, 0.78);
  const hasTopLamp = options.hasTopLamp !== undefined ? Boolean(options.hasTopLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopLamp, openAmount, nightMode, scale: scaleVal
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
    warm_oak:        { wood: '#9C6B3F', darkWood: '#6E4726', felt: '#2C313A', brass: '#D4A24C', iron: '#3A414A', tile: '#FFF6E5', glow: '#FF9E2C' },
    espresso_bistro: { wood: '#5E3B24', darkWood: '#3D2517', felt: '#22262E', brass: '#E2B45A', iron: '#2E333B', tile: '#FBF2DE', glow: '#FFB347' },
    sage_studio:     { wood: '#6F8B74', darkWood: '#4B6350', felt: '#343A44', brass: '#D8AE5C', iron: '#434B56', tile: '#FFF8EE', glow: '#FFD07A' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const S = scaleVal;
  const footH = 0.030 * S;
  const plinthW = (boardWidth + 0.06) * S;
  const plinthH = 0.155 * S;
  const plinthD = 0.30 * S;
  const plinthWall = 0.026 * S;
  const plinthCenterY = footH + plinthH * 0.5;
  const plinthTopY = footH + plinthH;
  const drawerRecessD = plinthD - 0.036 * S;
  const drawerW = plinthW - 2 * plinthWall - 0.016 * S;
  const drawerH = plinthH - 2 * plinthWall - 0.016 * S;
  const drawerD = drawerRecessD - 0.016 * S;
  const drawerTravel = drawerD * 0.72;
  const boardW = boardWidth * S;
  const boardH = 0.80 * S;
  const boardD = 0.066 * S;
  const frameBorder = 0.054 * S;
  const boardRecessD = 0.024 * S;
  const boardBottomY = plinthTopY + 0.026 * S;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const boardCenterZ = 0.018 * S;
  const feltW = boardW - 2 * frameBorder - 0.008 * S;
  const feltH = boardH - 2 * frameBorder - 0.008 * S;
  const feltThick = 0.012 * S;
  const feltBackZ = boardCenterZ + boardD * 0.5 - boardRecessD;
  const feltCenterZ = feltBackZ + feltThick * 0.5;
  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthWall, plinthCenterY, plinthTopY,
    drawerRecessD, drawerW, drawerH, drawerD, drawerTravel,
    boardW, boardH, boardD, frameBorder, boardRecessD,
    boardBottomY, boardCenterY, boardTopY, boardCenterZ,
    feltW, feltH, feltThick, feltBackZ, feltCenterZ, hasTopLamp
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matFelt = makeMat('mat_board_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTile = makeMat('mat_board_tile', 'primary_surface', {
    color: pal.tile, roughness: 0.42, metalness: 0.04
  });
  const matLampGlow = makeMat('mat_board_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matLetterDecal = makeCanvasDecal('mat_letter_board_face', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);

    for (let y = 10; y < h; y += 14) {
      ctx2d.fillStyle = '#1B1F26';
      ctx2d.fillRect(0, y, w, 4);
      ctx2d.fillStyle = '#333944';
      ctx2d.fillRect(0, y + 4, w, 2);
    }

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';

    const drawGrooveText = (text, y, fontPx, fill, maxW) => {
      ctx2d.font = `700 ${fontPx}px "Trebuchet MS", Arial, sans-serif`;
      ctx2d.fillStyle = 'rgba(10, 12, 16, 0.55)';
      ctx2d.fillText(text, w * 0.5 + 3, y + 4, maxW);
      ctx2d.fillStyle = fill;
      ctx2d.fillText(text, w * 0.5, y, maxW);
    };

    drawGrooveText('OPEN DAILY', 84, 34, '#E8C476', w - 96);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.22, 124, w * 0.56, 4);

    drawGrooveText('FRESH BREW', 186, 52, '#FFF6E5', w - 84);
    drawGrooveText('& WARM', 252, 48, '#FFF6E5', w - 84);
    drawGrooveText('PASTRIES', 316, 52, '#FFF6E5', w - 84);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.30, 366, w * 0.40, 3);

    drawGrooveText('CRAFTED LOCAL', 406, 28, '#E6D8C0', w - 96);
    drawGrooveText('8:00 AM - 6:00 PM', 452, 30, '#FFCF7A', w - 96);
  }, {
    width: 512,
    height: 512,
    roughness: 0.84,
    metalness: 0.02,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_tile) matByName.mat_board_tile.color.set(p.tile);
    if (matByName.mat_board_lamp_glow) {
      matByName.mat_board_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_lamp_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_board_lamp_glow, gHex, 1.55);
    }
  });

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.plinthWall, L.drawerRecessD, 0.012 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('board_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.068 * S, 0.010 * S, 1, smooth));
  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.plinthH * 0.54, L.plinthD * 0.72, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
    const trim = makeMesh(`plinth_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matBrass);
    trim.position.set(sx * (L.plinthW * 0.5 + 0.004 * S), L.plinthCenterY, 0);
    animGroup.add(trim);
  }
  footGeo.dispose();
  sideTrimGeo.dispose();

  const powerLed = makeMesh('plinth_status_jewel', new THREE.SphereGeometry(0.010 * S, 8, 6), matLampGlow, false);
  powerLed.position.set(L.plinthW * 0.5 + 0.010 * S, L.plinthCenterY + 0.016 * S, L.plinthD * 0.24);
  animGroup.add(powerLed);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_letters_pivot', animGroup, [0, L.plinthCenterY, L.plinthD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerTravel] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, openAmount * L.drawerTravel] });

  const drawerTrayGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.70, 0.005 * S, { upAxis: '+y' });
  const drawerTray = markNamedPart(makeMesh('letter_drawer_tray', drawerTrayGeo, matDarkWood));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5 - 0.008 * S);
  drawerOffset.add(drawerTray);
  drawerTrayGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.010 * S, 0.018 * S, 0.006 * S, 1, smooth));
  const drawerFace = markNamedPart(makeMesh('letter_drawer_front', drawerFaceGeo, matWood));
  drawerFace.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPts = [
    [-0.056 * S, 0, 0.012 * S],
    [-0.044 * S, 0, 0.036 * S],
    [0, 0, 0.042 * S],
    [0.044 * S, 0, 0.036 * S],
    [0.056 * S, 0, 0.012 * S]
  ];
  const pullGeo = makeTaperedTube(pullPts, 0.008 * S, 12, 8, { profile: 'round', capEnds: true });
  const drawerPull = markNamedPart(makeMesh('letter_drawer_pull', pullGeo, matBrass));
  drawerOffset.add(drawerPull);
  pullGeo.dispose();

  const bossGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.010 * S, 8);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`drawer_pull_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
    boss.rotation.x = Math.PI * 0.5;
    boss.position.set(sx * 0.056 * S, 0, 0.016 * S);
    drawerOffset.add(boss);
  }
  bossGeo.dispose();

  const labelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const labelFrame = makeMesh('drawer_label_plate', labelFrameGeo, matBrass);
  labelFrame.position.set(L.drawerW * 0.30, 0, 0.017 * S);
  drawerOffset.add(labelFrame);
  labelFrameGeo.dispose();

  const divGeo = makeRoundedBox(0.008 * S, L.drawerH * 0.54, L.drawerD - 0.036 * S, 0.002 * S, 1, 2.2);
  for (const [dIdx, dx] of [[1, -L.drawerW * 0.16], [2, L.drawerW * 0.16]]) {
    const div = makeMesh(`drawer_divider_${dIdx}`, divGeo, matWood);
    div.position.set(dx, -L.drawerH * 0.08, -L.drawerD * 0.5 - 0.008 * S);
    drawerOffset.add(div);
  }
  divGeo.dispose();

  const spareTileGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  const drawerFloorY = -L.drawerH * 0.5 + L.drawerH * 0.30;
  for (const [tIdx, tx, tz] of [
    [1, -L.drawerW * 0.32, -L.drawerD * 0.30],
    [2, -L.drawerW * 0.28, -L.drawerD * 0.64],
    [3, -0.02 * S, -L.drawerD * 0.36],
    [4, 0.04 * S, -L.drawerD * 0.66],
    [5, L.drawerW * 0.30, -L.drawerD * 0.34],
    [6, L.drawerW * 0.32, -L.drawerD * 0.62]
  ]) {
    const tile = makeMesh(`drawer_spare_tile_${tIdx}`, spareTileGeo, matTile);
    tile.position.set(tx, drawerFloorY + 0.009 * S, tz - 0.008 * S);
    tile.rotation.y = (rand() - 0.5) * 0.24;
    drawerOffset.add(tile);
  }
  spareTileGeo.dispose();

  const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.boardRecessD, 0.014 * S, { upAxis: '+z' });
  const boardFrame = markNamedPart(makeMesh('letter_board_frame', boardFrameGeo, matWood));
  boardFrame.position.set(0, L.boardCenterY, L.boardCenterZ);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const feltGeo = makeRoundedBox(L.feltW, L.feltH, L.feltThick, 0.004 * S, 1, 2.2);
  const feltPanel = markNamedPart(makeMesh('letter_board_felt', feltGeo, matFelt));
  feltPanel.position.set(0, L.boardCenterY, L.feltCenterZ);
  animGroup.add(feltPanel);
  feltGeo.dispose();

  mountSurfaceDecal('letter_board_face_decal', feltPanel, matLetterDecal, [L.feltW * 0.96, L.feltH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.boardD + 0.022 * S, 0.010 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const cradle = makeMesh(`board_cradle_post_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matDarkWood);
    cradle.position.set(sx * (L.boardW * 0.34), L.plinthTopY + 0.016 * S, L.boardCenterZ);
    animGroup.add(cradle);

    makeStrutBetween(
      `rear_easel_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.boardW * 0.34), L.plinthTopY - 0.012 * S, -L.plinthD * 0.38],
      [sx * (L.boardW * 0.34), L.boardCenterY + L.boardH * 0.14, L.boardCenterZ - L.boardD * 0.5 + 0.010 * S],
      [0.018 * S, 0.015 * S],
      matDarkWood,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      `rear_brass_stay_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.boardW * 0.34), L.plinthTopY + 0.02 * S, -L.plinthD * 0.18],
      [sx * (L.boardW * 0.34), L.boardCenterY - L.boardH * 0.04, L.boardCenterZ - L.boardD * 0.5 - 0.068 * S],
      0.007 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
  }
  cradleGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.062 * S, L.boardD + 0.014 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.boardW * 0.5 - 0.024 * S);
      const cy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.024 * S);
      const bracket = makeMesh(`frame_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matBrass);
      bracket.position.set(cx, cy, L.boardCenterZ);
      animGroup.add(bracket);

      const rivetF = makeMesh(`frame_rivet_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivetF.position.set(cx, cy, L.boardCenterZ + L.boardD * 0.5 + 0.009 * S);
      animGroup.add(rivetF);

      const rivetB = makeMesh(`frame_rivet_b_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rivetB.position.set(cx, cy, L.boardCenterZ - L.boardD * 0.5 - 0.009 * S);
      animGroup.add(rivetB);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  const rearBackGeo = makeRoundedBox(L.boardW - 2 * L.frameBorder + 0.016 * S, L.boardH - 2 * L.frameBorder + 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.3);
  const rearBack = markNamedPart(makeMesh('board_rear_backing', rearBackGeo, matDarkWood));
  rearBack.position.set(0, L.boardCenterY, L.boardCenterZ - L.boardD * 0.5 - 0.004 * S);
  animGroup.add(rearBack);
  rearBackGeo.dispose();

  const turnBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.014 * S, 0.009 * S, 0.003 * S, 1, 2.4));
  for (const [bIdx, bx, by] of [
    [1, -L.boardW * 0.24, L.boardCenterY + L.boardH * 0.36],
    [2, L.boardW * 0.24, L.boardCenterY + L.boardH * 0.36],
    [3, -L.boardW * 0.24, L.boardCenterY - L.boardH * 0.36],
    [4, L.boardW * 0.24, L.boardCenterY - L.boardH * 0.36]
  ]) {
    const btn = makeMesh(`rear_turn_button_${bIdx}`, turnBtnGeo, matIron);
    btn.position.set(bx, by, L.boardCenterZ - L.boardD * 0.5 - 0.012 * S);
    btn.rotation.z = (bIdx % 2 === 0 ? 1 : -1) * 0.12;
    animGroup.add(btn);
  }
  turnBtnGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const hanger = makeMesh('rear_wall_hanger', hangerGeo, matBrass);
  hanger.position.set(0, L.boardTopY - 0.044 * S, L.boardCenterZ - L.boardD * 0.5 - 0.011 * S);
  animGroup.add(hanger);
  hangerGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.90, 0.022 * S, 0.056 * S, 0.006 * S, 1, smooth));
  const ledge = markNamedPart(makeMesh('front_letter_ledge', ledgeGeo, matDarkWood));
  ledge.position.set(0, L.plinthTopY + 0.011 * S, L.boardCenterZ + L.boardD * 0.5 + 0.024 * S);
  animGroup.add(ledge);
  ledgeGeo.dispose();

  const ledgeTileGeo = makeRoundedBox(0.032 * S, 0.040 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  for (const [ltIdx, ltx, rotY] of [
    [1, -L.boardW * 0.30, 0.08],
    [2, -L.boardW * 0.24, -0.06],
    [3, L.boardW * 0.28, -0.10]
  ]) {
    const lt = makeMesh(`ledge_display_tile_${ltIdx}`, ledgeTileGeo, matTile);
    lt.position.set(ltx, L.plinthTopY + 0.022 * S + 0.019 * S, L.boardCenterZ + L.boardD * 0.5 + 0.028 * S);
    lt.rotation.set(-0.18, rotY, 0);
    animGroup.add(lt);
  }
  ledgeTileGeo.dispose();

  if (L.hasTopLamp) {
    const lampSpanX = L.boardW * 0.28;
    const flangeGeo = new THREE.CylinderGeometry(0.020 * S, 0.024 * S, 0.014 * S, 10);
    const shadeProfile = [
      [0, 0.058 * S],
      [0.016 * S, 0.058 * S],
      [0.020 * S, 0.042 * S],
      [0.048 * S, 0.008 * S],
      [0.052 * S, 0],
      [0.044 * S, 0],
      [0.016 * S, 0.036 * S],
      [0, 0.038 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, 14);
    const bulbGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);

    for (const sx of [-1, 1]) {
      const lx = sx * lampSpanX;
      const flange = makeMesh(`lamp_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
      flange.position.set(lx, L.boardTopY + 0.004 * S, L.boardCenterZ);
      animGroup.add(flange);

      const armPts = [
        [lx, L.boardTopY - 0.010 * S, L.boardCenterZ],
        [lx, L.boardTopY + 0.072 * S, L.boardCenterZ + 0.012 * S],
        [lx, L.boardTopY + 0.118 * S, L.boardCenterZ + 0.088 * S],
        [lx, L.boardTopY + 0.098 * S, L.boardCenterZ + 0.156 * S]
      ];
      const armGeo = makeTaperedTube(armPts, 0.0085 * S, 14, 8, { profile: 'round', capEnds: true });
      const arm = markNamedPart(makeMesh(`lamp_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass));
      animGroup.add(arm);
      armGeo.dispose();

      const shade = markNamedPart(makeMesh(`lamp_shade_${sx > 0 ? 'l' : 'r'}`, shadeGeo, matBrass));
      shade.position.set(lx, L.boardTopY + 0.058 * S, L.boardCenterZ + 0.150 * S);
      shade.rotation.x = -0.34;
      animGroup.add(shade);

      const bulb = markNamedPart(makeMesh(`lamp_bulb_${sx > 0 ? 'l' : 'r'}`, bulbGeo, matLampGlow, false));
      bulb.position.set(lx, L.boardTopY + 0.068 * S, L.boardCenterZ + 0.144 * S);
      animGroup.add(bulb);
    }
    flangeGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();

    makeStrutBetween(
      'lamp_crossbar',
      [-lampSpanX, L.boardTopY + 0.098 * S, L.boardCenterZ + 0.056 * S],
      [lampSpanX, L.boardTopY + 0.098 * S, L.boardCenterZ + 0.056 * S],
      0.0065 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  addSocket('interior_socket', drawerOffset, [0, drawerFloorY + 0.012 * S, -L.drawerD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY, L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY + 0.022 * S, L.boardCenterZ + L.boardD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardFrame, {
    name: 'col_board_frame',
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