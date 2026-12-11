// Asset: wooden_backgammon_board | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (tray_kit_boardgame) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'wooden_backgammon_board',
  name: 'Wooden Backgammon Board',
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
  affordances: ['collectible_pickup', 'boardgame_set', 'customizable_colorway'],
  sceneTags: ['boardgame', 'backgammon', 'wooden', 'tabletop', 'dice', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at the geometric center of the backgammon board',
    tabletop_center: 'Center divider bar anchor for stacking small tabletop tokens or dice'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_classic',
      options: ['walnut_classic', 'mahogany_royal', 'maple_tavern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasDiceCups: {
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
      label: 'Classic Walnut Set',
      values: { colorway: 'walnut_classic', accentColor: '', boardWidth: 0.54, hasDiceCups: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Maple Board',
      values: { colorway: 'maple_tavern', accentColor: '', boardWidth: 0.44, hasDiceCups: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Mahogany Tournament',
      values: { colorway: 'mahogany_royal', accentColor: '', boardWidth: 0.64, hasDiceCups: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Parlor Board',
      values: { colorway: 'mahogany_royal', accentColor: '#FF9E2C', boardWidth: 0.56, hasDiceCups: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Board Only',
      values: { colorway: 'walnut_classic', accentColor: '#2F6FD6', boardWidth: 0.60, hasDiceCups: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chess_set',
    'leather_dice_tray',
    'brass_sand_hourglass',
    'carved_domino_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_classic', 'mahogany_royal', 'maple_tavern'], 'walnut_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.44, 0.64, 0.54);
  const hasDiceCups = options.hasDiceCups !== undefined ? Boolean(options.hasDiceCups) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasDiceCups, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    walnut_classic: {
      wood: '#7D4F2D',
      woodDark: '#4B2D18',
      felt: '#26593B',
      ivory: '#F5EBD6',
      leather: '#5A3A22',
      brass: '#D4A24C',
      gem: '#FF9E2C',
      pointA: '#9E3228',
      pointB: '#EEDDBB'
    },
    mahogany_royal: {
      wood: '#6B2E22',
      woodDark: '#3E1A14',
      felt: '#1F3A52',
      ivory: '#FAF1DE',
      leather: '#48221A',
      brass: '#E2B452',
      gem: '#FF3B6B',
      pointA: '#B83B32',
      pointB: '#F2E2BE'
    },
    maple_tavern: {
      wood: '#A9794A',
      woodDark: '#6A4426',
      felt: '#3E5C3A',
      ivory: '#FFF6E5',
      leather: '#6E4728',
      brass: '#C99742',
      gem: '#00E5FF',
      pointA: '#7A3E24',
      pointB: '#E9D6B0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_classic;
  const gemHex = resolveHex(accentColor, pal.gem);
  const pointAHex = resolveHex(accentColor, pal.pointA);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = boardW * 0.74;
  const trayH = 0.044 * S;
  const footH = 0.008 * S;
  const barW = 0.036 * S;
  const barH = trayH + 0.005 * S;
  const halfW = (boardW - barW) * 0.5;
  const halfCenterX = (barW + halfW) * 0.5;
  const frameThick = 0.026 * S;
  const recessDepth = trayH * 0.56;
  const innerW = halfW - frameThick * 2;
  const innerD = boardD - frameThick * 2;
  const floorY = footH + trayH - recessDepth;
  const colStep = innerW / 6;
  const rChecker = Math.min(colStep * 0.41, 0.0175 * S);
  const checkerH = 0.0092 * S;
  const diceSize = 0.021 * S;
  const cubeSize = 0.027 * S;
  const rCupBot = 0.027 * S;
  const rCupTop = 0.035 * S;
  const cupH = 0.086 * S;
  const cupX = boardW * 0.5 + rCupTop + 0.026 * S;

  const L = strictLayout({
    S, boardW, boardD, trayH, footH, barW, barH, halfW, halfCenterX,
    frameThick, recessDepth, innerW, innerD, floorY, colStep,
    rChecker, checkerH, diceSize, cubeSize, rCupBot, rCupTop, cupH, cupX
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.62, metalness: 0.04, microKind: 'wood'
  });
  const matFelt = makeMat('mat_board_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_board_ivory', 'primary_surface', {
    color: pal.ivory, roughness: 0.34, metalness: 0.04
  });
  const matLeather = makeMat('mat_board_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_board_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.30 : 0.15,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.15,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_classic;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
    if (matByName.mat_board_ivory) matByName.mat_board_ivory.color.set(p.ivory);
    if (matByName.mat_board_leather) matByName.mat_board_leather.color.set(p.leather);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_gem) {
      matByName.mat_board_gem.color.set(gHex);
      setDayEmissive(matByName.mat_board_gem, gHex, 0.15);
      setNightEmissive(matByName.mat_board_gem, gHex, 1.30);
    }
  });

  const matFieldDecal = makeCanvasDecal('mat_board_field_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.felt;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.45)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    const padX = 12;
    const padY = 12;
    const usableW = w - padX * 2;
    const triW = usableW / 6;
    const triH = (h - padY * 2) * 0.42;

    for (let i = 0; i < 6; i++) {
      const x0 = padX + i * triW;
      const xMid = x0 + triW * 0.5;
      const x1 = x0 + triW;

      ctx2d.fillStyle = i % 2 === 0 ? pointAHex : pal.pointB;
      ctx2d.beginPath();
      ctx2d.moveTo(x0 + 2, padY);
      ctx2d.lineTo(x1 - 2, padY);
      ctx2d.lineTo(xMid, padY + triH);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = 'rgba(42, 24, 12, 0.35)';
      ctx2d.lineWidth = 2;
      ctx2d.stroke();

      ctx2d.fillStyle = i % 2 === 0 ? pal.pointB : pointAHex;
      ctx2d.beginPath();
      ctx2d.moveTo(x0 + 2, h - padY);
      ctx2d.lineTo(x1 - 2, h - padY);
      ctx2d.lineTo(xMid, h - padY - triH);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = 'rgba(255, 246, 229, 0.16)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(padX, h * 0.5);
    ctx2d.lineTo(w - padX, h * 0.5);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.02, transparent: false });

  const matDiePip5 = makeCanvasDecal('mat_die_pip5_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ivory;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B1B12';
    const r = w * 0.095;
    for (const [px, py] of [[0.26, 0.26], [0.74, 0.26], [0.50, 0.50], [0.26, 0.74], [0.74, 0.74]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * px, h * py, r, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.04, transparent: false });

  const matDiePip6 = makeCanvasDecal('mat_die_pip6_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.ivory;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B1B12';
    const r = w * 0.092;
    for (const [px, py] of [[0.28, 0.22], [0.72, 0.22], [0.28, 0.50], [0.72, 0.50], [0.28, 0.78], [0.72, 0.78]]) {
      ctx2d.beginPath();
      ctx2d.arc(w * px, h * py, r, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.04, transparent: false });

  const matCubeDecal = makeCanvasDecal('mat_doubling_cube_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.ivory;
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('64', w * 0.5, h * 0.53, w - 28);
  }, { width: 128, height: 128, roughness: 0.42, metalness: 0.14, transparent: false });

  // ---- Primary Massing: Left & Right Recessed Wooden Trays + Center Spine Bar ----
  const halfTrayGeo = makeRecessedPanel(L.halfW, L.trayH, L.boardD, L.frameThick, L.recessDepth, 0.0055 * S, { upAxis: '+y' });
  const leftTray = markNamedPart(makeMesh('board_tray_l', halfTrayGeo, matWood));
  leftTray.position.set(-L.halfCenterX, L.footH + L.trayH * 0.5, 0);
  animGroup.add(leftTray);

  const rightTray = markNamedPart(makeMesh('board_tray_r', halfTrayGeo, matWood));
  rightTray.position.set(L.halfCenterX, L.footH + L.trayH * 0.5, 0);
  animGroup.add(rightTray);
  halfTrayGeo.dispose();

  mountSurfaceDecal('board_field_l', leftTray, matFieldDecal, [L.innerW * 0.985, L.innerD * 0.985], {
    face: '+y', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.0028 * S, parent: animGroup
  });
  mountSurfaceDecal('board_field_r', rightTray, matFieldDecal, [L.innerW * 0.985, L.innerD * 0.985], {
    face: '+y', insideRecess: true, recessDepth: L.recessDepth, surfaceOffset: 0.0028 * S, parent: animGroup
  });

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.boardD - 0.006 * S, 0.005 * S, 2, 2.4));
  const centerBar = markNamedPart(makeMesh('board_center_bar', barGeo, matWoodDark));
  centerBar.position.set(0, L.footH + L.barH * 0.5, 0);
  animGroup.add(centerBar);
  barGeo.dispose();

  // ---- Secondary Hardware: Feet, Corner Brackets, Brass Hinges, Front Clasps & Rear Handle ----
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, L.footH * 0.65], [0.014 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.004 * S, 0.032 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boardW * 0.5 - 0.032 * S), 0, sz * (L.boardD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const corner = makeMesh(`board_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.boardW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.boardD * 0.5 - 0.012 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`board_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.012 * S), L.footH + L.trayH + 0.003 * S, sz * (L.boardD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW + 0.030 * S, 0.005 * S, 0.022 * S, 0.0018 * S, 1, 2.8));
  const hingePinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.0048 * S, -0.012 * S], [0.0048 * S, 0.012 * S], [0, 0.012 * S]
  ], 10));
  for (const [hzTag, hz] of [['f', L.boardD * 0.34], ['b', -L.boardD * 0.34]]) {
    const hPlate = markNamedPart(makeMesh(`board_hinge_plate_${hzTag}`, hingePlateGeo, matBrass));
    hPlate.position.set(0, L.footH + L.barH + 0.001 * S, hz);
    animGroup.add(hPlate);

    const hPin = makeMesh(`board_hinge_pin_${hzTag}`, hingePinGeo, matBrass);
    hPin.rotation.x = Math.PI * 0.5;
    hPin.position.set(0, L.footH + L.barH + 0.0045 * S, hz);
    animGroup.add(hPin);
  }
  hingePlateGeo.dispose();
  hingePinGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.020 * S, 0.014 * S], [0.020 * S, 0.014 * S], [0.016 * S, -0.014 * S], [-0.016 * S, -0.014 * S]],
    0.009 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0068 * S, 0)));
  for (const [cTag, cx] of [['l', -L.halfCenterX], ['r', L.halfCenterX]]) {
    const clasp = markNamedPart(makeMesh(`board_clasp_${cTag}`, claspGeo, matBrass));
    clasp.position.set(cx, L.footH + L.trayH * 0.52, L.boardD * 0.5 + 0.004 * S);
    animGroup.add(clasp);

    const gem = makeMesh(`board_clasp_gem_${cTag}`, gemGeo, matGem, false);
    gem.position.set(cx, L.footH + L.trayH * 0.52, L.boardD * 0.5 + 0.010 * S);
    animGroup.add(gem);
  }
  claspGeo.dispose();
  gemGeo.dispose();

  // Rear suitcase-style leather carrying handle (Back-3/4 visual detail)
  const handlePts = [
    [-0.068 * S, L.footH + L.trayH * 0.52, -L.boardD * 0.5 + 0.004 * S],
    [-0.056 * S, L.footH + L.trayH * 0.52, -L.boardD * 0.5 - 0.024 * S],
    [0, L.footH + L.trayH * 0.52, -L.boardD * 0.5 - 0.032 * S],
    [0.056 * S, L.footH + L.trayH * 0.52, -L.boardD * 0.5 - 0.024 * S],
    [0.068 * S, L.footH + L.trayH * 0.52, -L.boardD * 0.5 + 0.004 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const rearHandle = markNamedPart(makeMesh('board_rear_handle', handleGeo, matLeather));
  animGroup.add(rearHandle);
  handleGeo.dispose();

  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [mTag, mx] of [['l', -0.068 * S], ['r', 0.068 * S]]) {
    const hm = makeMesh(`board_handle_mount_${mTag}`, mountGeo, matBrass);
    hm.position.set(mx, L.footH + L.trayH * 0.52, -L.boardD * 0.5 - 0.003 * S);
    animGroup.add(hm);
  }
  mountGeo.dispose();

  // ---- Tertiary Pieces: Sculpted Checkers (Men), Playing Dice & Doubling Cube ----
  const checkerGeo = makeLatheProfile([
    [0, 0],
    [L.rChecker * 0.94, 0],
    [L.rChecker, L.checkerH * 0.25],
    [L.rChecker, L.checkerH * 0.78],
    [L.rChecker * 0.86, L.checkerH],
    [L.rChecker * 0.62, L.checkerH * 0.84],
    [0, L.checkerH * 0.78]
  ], 14);

  const zEdgeTop = -L.innerD * 0.5 + L.rChecker + 0.010 * S;
  const zEdgeBot = L.innerD * 0.5 - L.rChecker - 0.010 * S;
  const zStep = L.rChecker * 2 + 0.003 * S;
  const colCenterX = (halfSign, colIdx) => {
    const center = halfSign * L.halfCenterX;
    return center - L.innerW * 0.5 + L.colStep * (colIdx + 0.5);
  };

  // Authentic backgammon opening clusters (halfSign: -1 left, +1 right; side: -1 top, +1 bottom; count; isDark)
  const checkerGroups = [
    [-1, -1, 0, 3, true],
    [-1, +1, 0, 3, false],
    [-1, -1, 4, 2, false],
    [-1, +1, 4, 2, true],
    [+1, -1, 1, 3, true],
    [+1, +1, 1, 3, false],
    [+1, -1, 5, 2, false],
    [+1, +1, 5, 2, true]
  ];

  let pieceIdx = 0;
  for (const [hSign, sideSign, colIdx, count, isDark] of checkerGroups) {
    const baseX = colCenterX(hSign, colIdx);
    const zStart = sideSign < 0 ? zEdgeTop : zEdgeBot;
    const zDir = sideSign < 0 ? 1 : -1;
    for (let k = 0; k < count; k++) {
      pieceIdx++;
      const jitterX = (rand() - 0.5) * 0.002 * S;
      const jitterZ = (rand() - 0.5) * 0.002 * S;
      const cMesh = makeMesh(`board_checker_${isDark ? 'dark' : 'light'}_${pieceIdx}`, checkerGeo, isDark ? matWoodDark : matIvory);
      cMesh.position.set(baseX + jitterX, L.floorY + 0.002 * S, zStart + zDir * k * zStep + jitterZ);
      animGroup.add(cMesh);
    }
  }
  // Stacked hero checkers on home quadrant for tactile depth
  const stackDark = makeMesh('board_checker_stack_dark', checkerGeo, matWoodDark);
  stackDark.position.set(colCenterX(-1, 0), L.floorY + 0.002 * S + L.checkerH * 0.96, zEdgeTop);
  animGroup.add(stackDark);

  const stackLight = makeMesh('board_checker_stack_light', checkerGeo, matIvory);
  stackLight.position.set(colCenterX(+1, 1), L.floorY + 0.002 * S + L.checkerH * 0.96, zEdgeBot);
  animGroup.add(stackLight);
  checkerGeo.dispose();

  // Playing Dice resting in the open middle lane of the right playing field
  const dieGeo = makeRoundedBox(L.diceSize, L.diceSize, L.diceSize, 0.0038 * S, 2, 2.6);
  const die1 = markNamedPart(makeMesh('board_die_1', dieGeo, matIvory));
  die1.position.set(L.halfCenterX - 0.018 * S, L.floorY + 0.0025 * S + L.diceSize * 0.5, -0.008 * S);
  die1.rotation.y = 0.36;
  animGroup.add(die1);
  mountSurfaceDecal('board_die_1_top', die1, matDiePip5, [L.diceSize * 0.80, L.diceSize * 0.80], {
    face: '+y', surfaceOffset: 0.0018 * S, parent: animGroup
  });

  const die2 = markNamedPart(makeMesh('board_die_2', dieGeo, matIvory));
  die2.position.set(L.halfCenterX + 0.022 * S, L.floorY + 0.0025 * S + L.diceSize * 0.5, 0.014 * S);
  die2.rotation.y = -0.48;
  animGroup.add(die2);
  mountSurfaceDecal('board_die_2_top', die2, matDiePip6, [L.diceSize * 0.80, L.diceSize * 0.80], {
    face: '+y', surfaceOffset: 0.0018 * S, parent: animGroup
  });

  // Doubling Cube perched squarely on the center divider bar
  const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeSize, L.cubeSize, L.cubeSize, 0.0042 * S, 2, 2.6));
  const doublingCube = markNamedPart(makeMesh('board_doubling_cube', cubeGeo, matWoodDark));
  doublingCube.position.set(0, L.footH + L.barH + L.cubeSize * 0.5 - 0.001 * S, 0);
  animGroup.add(doublingCube);
  mountSurfaceDecal('board_doubling_cube_top', doublingCube, matCubeDecal, [L.cubeSize * 0.82, L.cubeSize * 0.82], {
    face: '+y', surfaceOffset: 0.002 * S, parent: animGroup
  });
  cubeGeo.dispose();

  // ---- Optional Structure Knob: Twin Leather Dice Cups & Spare Die ----
  if (hasDiceCups) {
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCupBot, 0],
      [L.rCupBot * 1.05, L.cupH * 0.14],
      [L.rCupTop * 0.96, L.cupH * 0.82],
      [L.rCupTop, L.cupH * 0.96],
      [L.rCupTop * 0.92, L.cupH],
      [L.rCupTop * 0.82, L.cupH],
      [L.rCupTop * 0.78, L.cupH * 0.20],
      [0, L.cupH * 0.16]
    ], 18);
    const cupBaseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCupBot * 1.07, 0],
      [L.rCupBot * 1.09, 0.011 * S],
      [L.rCupBot * 0.95, 0.011 * S],
      [0, 0.004 * S]
    ], 16));
    const cupTopRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCupTop * 0.80, L.cupH - 0.010 * S],
      [L.rCupTop * 1.04, L.cupH - 0.009 * S],
      [L.rCupTop * 1.04, L.cupH + 0.002 * S],
      [L.rCupTop * 0.80, L.cupH + 0.002 * S]
    ], 16));

    for (const [cupTag, cupZ] of [['1', -0.068 * S], ['2', 0.068 * S]]) {
      const cup = markNamedPart(makeMesh(`board_dice_cup_${cupTag}`, cupGeo, matLeather));
      cup.position.set(L.cupX, 0, cupZ);
      animGroup.add(cup);

      const baseRing = makeMesh(`board_cup_base_ring_${cupTag}`, cupBaseRingGeo, matBrass);
      baseRing.position.set(L.cupX, 0, cupZ);
      animGroup.add(baseRing);

      const topRing = makeMesh(`board_cup_top_ring_${cupTag}`, cupTopRingGeo, matBrass);
      topRing.position.set(L.cupX, 0, cupZ);
      animGroup.add(topRing);
    }
    cupGeo.dispose();
    cupBaseRingGeo.dispose();
    cupTopRingGeo.dispose();

    const spareDie = makeMesh('board_spare_die', dieGeo, matIvory);
    spareDie.position.set(L.cupX, L.diceSize * 0.5, 0);
    spareDie.rotation.y = 0.62;
    animGroup.add(spareDie);
    mountSurfaceDecal('board_spare_die_top', spareDie, matDiePip5, [L.diceSize * 0.80, L.diceSize * 0.80], {
      face: '+y', surfaceOffset: 0.0018 * S, parent: animGroup
    });
  }
  dieGeo.dispose();

  // ---- Sockets & Analytical Colliders ----
  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('tabletop_center', animGroup, [0, L.footH + L.barH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_backgammon_board',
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