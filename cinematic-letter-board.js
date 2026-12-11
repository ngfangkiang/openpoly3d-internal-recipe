// Asset: cinematic_letter_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (hinged glass marquee door + prismatic letter drawer)
// Features: recessed backlit lightbox, 3D letter track rails, toggleable marquee bulbs, day/night emissive

export const meta = {
  id: 'cinematic_letter_board',
  name: 'Cinematic Letter Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'openable_container', 'customizable_colorway'],
  sceneTags: ['cinema', 'marquee', 'letterboard', 'signage', 'lightbox', 'retro', 'theater', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the letter board cornice for small props or trophy toppers',
    interior_socket: 'Inside the pull-out spare-letters storage drawer tray',
    slot_1: 'Front plinth ledge right side for a cinema ticket stub or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_cinema',
      options: ['vintage_cinema', 'midnight_noir', 'studio_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.32,
      step: 0.06
    },
    rowCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasMarqueeBulbs: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Cinema Marquee',
      values: {
        colorway: 'vintage_cinema',
        accentColor: '',
        boardWidth: 0.96,
        rowCount: 4,
        hasMarqueeBulbs: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Studio Oak Board',
      values: {
        colorway: 'studio_oak',
        accentColor: '',
        boardWidth: 0.72,
        rowCount: 3,
        hasMarqueeBulbs: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Premiere Marquee',
      values: {
        colorway: 'vintage_cinema',
        accentColor: '',
        boardWidth: 1.32,
        rowCount: 5,
        hasMarqueeBulbs: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Noir Lightbox',
      values: {
        colorway: 'midnight_noir',
        accentColor: '#00E5FF',
        boardWidth: 1.08,
        rowCount: 4,
        hasMarqueeBulbs: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Open Studio Board',
      values: {
        colorway: 'studio_oak',
        accentColor: '#FF9E2C',
        boardWidth: 1.14,
        rowCount: 3,
        hasMarqueeBulbs: false,
        openAmount: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'vintage_cinema_popcorn_cart',
    'velvet_rope_stanchion',
    'retro_ticket_booth_sign',
    'art_deco_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_cinema', 'midnight_noir', 'studio_oak'], 'vintage_cinema');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.72, 1.32, 0.96);
  const rowCount = clampInt(options.rowCount, 3, 5, 4);
  const hasMarqueeBulbs = options.hasMarqueeBulbs !== undefined ? Boolean(options.hasMarqueeBulbs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, rowCount, hasMarqueeBulbs, openAmount, nightMode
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
    vintage_cinema: {
      frame: '#6E3E26',
      plinth: '#542E1B',
      brass: '#D4A24C',
      iron: '#3A414A',
      felt: '#8E2836',
      screenBg: '#FFF6E5',
      tileDark: '#23272E',
      bulb: '#FF9E2C',
      switchCap: '#C93B4B'
    },
    midnight_noir: {
      frame: '#2E333B',
      plinth: '#22262D',
      brass: '#B8C4D0',
      iron: '#3E4652',
      felt: '#254C8A',
      screenBg: '#EEF5FB',
      tileDark: '#1C2026',
      bulb: '#00E5FF',
      switchCap: '#2F6FD6'
    },
    studio_oak: {
      frame: '#9C6B3F',
      plinth: '#7C522E',
      brass: '#D9AA52',
      iron: '#4A3A2E',
      felt: '#3B6E52',
      screenBg: '#FFF4DE',
      tileDark: '#2C2622',
      bulb: '#FF9E2C',
      switchCap: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_cinema;
  const glowHex = resolveHex(accentColor, pal.bulb);

  const footH = 0.036;
  const plinthW = boardWidth + 0.08;
  const plinthH = 0.16;
  const plinthD = 0.34;
  const collarH = 0.034;
  const boardW = boardWidth;
  const boardH = 0.28 + rowCount * 0.115;
  const boardD = 0.135;
  const frameBorder = 0.056;
  const recessD = 0.048;
  const plinthCenterY = footH + plinthH * 0.5;
  const collarY = footH + plinthH + collarH * 0.5;
  const boardBottomY = footH + plinthH + collarH - 0.008;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const boardZ = -0.02;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const drawerW = plinthW - 0.14;
  const drawerH = plinthH - 0.052;
  const drawerD = plinthD * 0.62;
  const crestH = hasMarqueeBulbs ? 0.11 : 0.0;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    footH, plinthW, plinthH, plinthD, collarH,
    boardW, boardH, boardD, frameBorder, recessD,
    plinthCenterY, collarY, boardBottomY, boardCenterY, boardTopY, boardZ,
    innerW, innerH, drawerW, drawerH, drawerD, crestH, smoothness
  });

  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.74, metalness: 0.03
  });
  const matPlinth = makeMat('mat_board_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.78, metalness: 0.03
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFelt = makeMat('mat_drawer_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matTile = makeMat('mat_letter_tile', 'primary_surface', {
    color: pal.tileDark, roughness: 0.44, metalness: 0.06
  });
  const matSwitch = makeMat('mat_power_switch', 'cloth_accent', {
    color: pal.switchCap, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_marquee_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, side: THREE.FrontSide, depthWrite: false
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_letterboard_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#C9B89A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#B8333E';
    ctx2d.fillRect(24, 22, w - 48, 42);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('★  NOW SHOWING  ★', w * 0.5, 43, w - 72);

    const lines = [
      'GRAND PREMIERE',
      'CINEMA NIGHT',
      'FEATURE FILM',
      'TONIGHT 8 PM',
      'ADMIT ONE'
    ];
    const topY = 82;
    const usableH = h - topY - 24;
    const stepY = usableH / rowCount;
    for (let r = 0; r < rowCount; r++) {
      const cy = topY + (r + 0.5) * stepY;
      ctx2d.fillStyle = '#D8CCB8';
      ctx2d.fillRect(26, cy + stepY * 0.30, w - 52, 4);
      ctx2d.fillStyle = '#22262E';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText(lines[r % lines.length], w * 0.5, cy - 2, w - 76);
    }
  }, {
    width: 512,
    height: 384,
    roughness: 0.42,
    metalness: 0.04,
    transparent: false,
    emissive: pal.screenBg,
    emissiveIntensity: nightMode ? 0.78 : 0.08,
    dayEmissive: pal.screenBg,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.screenBg,
    nightEmissiveIntensity: 0.78
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_cinema;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_plinth) matByName.mat_board_plinth.color.set(p.plinth);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_drawer_felt) matByName.mat_drawer_felt.color.set(p.felt);
    if (matByName.mat_letter_tile) matByName.mat_letter_tile.color.set(p.tileDark);
    if (matByName.mat_power_switch) matByName.mat_power_switch.color.set(p.switchCap);
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_marquee_bulb, bHex, 0.14);
      setNightEmissive(matByName.mat_marquee_bulb, bHex, 1.45);
    }
    if (matByName.mat_letterboard_screen) {
      setDayEmissive(matByName.mat_letterboard_screen, p.screenBg, 0.08);
      setNightEmissive(matByName.mat_letterboard_screen, p.screenBg, 0.78);
    }
  });

  const footGeo = makeLatheProfile(
    [[0, 0], [0.036, 0], [0.038, 0.010], [0.030, L.footH], [0, L.footH]],
    lodSeg(14, 8)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.06), 0, sz * (L.plinthD * 0.5 - 0.055));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRecessedPanel(
    L.plinthW, L.plinthH, L.plinthD,
    0.052, L.drawerD * 0.85, 0.014,
    { upAxis: '+z' }
  );
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW + 0.018, 0.018, L.plinthD + 0.018, 0.006, 2, L.smoothness
  ));
  const plinthTrim = makeMesh('plinth_top_trim', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, L.footH + L.plinthH - 0.004, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boardW * 0.84, L.collarH + 0.016, L.boardD + 0.036, 0.010, 2, L.smoothness
  ));
  const collarMesh = markNamedPart(makeMesh('plinth_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.collarY, L.boardZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const switchHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.062, 0.052, 0.006, 2, 2.4));
  const switchHousing = markNamedPart(makeMesh('power_switch_housing', switchHousingGeo, matIron));
  switchHousing.position.set(L.plinthW * 0.5 + 0.006, L.plinthCenterY, 0.04);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const switchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.034, 0.022, 0.006, 1, 2.2));
  const switchLever = makeMesh('power_switch_lever', switchLeverGeo, matSwitch);
  switchLever.position.set(L.plinthW * 0.5 + 0.022, L.plinthCenterY + (nightMode ? 0.008 : -0.008), 0.04);
  switchLever.rotation.z = nightMode ? -0.32 : 0.32;
  animGroup.add(switchLever);
  switchLeverGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_tray_pivot',
    animGroup,
    [0, L.plinthCenterY - 0.004, L.plinthD * 0.5 - L.drawerD * 0.5 - 0.012],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.14] },
      defaultOpenRatio: openAmount * 0.78
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * 0.11]
  });

  const drawerBoxGeo = makeRecessedPanel(
    L.drawerW, L.drawerH, L.drawerD,
    0.018, L.drawerH * 0.74, 0.006,
    { upAxis: '+y' }
  );
  const drawerBox = markNamedPart(makeMesh('letter_drawer_box', drawerBoxGeo, matFrame));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const feltPadGeo = makeRoundedBox(L.drawerW - 0.044, 0.012, L.drawerD - 0.044, 0.003, 1, 2.2);
  const feltPad = makeMesh('drawer_felt_liner', feltPadGeo, matFelt);
  feltPad.position.set(0, -L.drawerH * 0.24, 0);
  drawerOffset.add(feltPad);
  feltPadGeo.dispose();

  const divGeo = makeRoundedBox(0.010, L.drawerH * 0.54, L.drawerD - 0.044, 0.003, 1, 2.2);
  for (const [dIdx, dx] of [-L.drawerW * 0.18, L.drawerW * 0.18].entries()) {
    const divMesh = makeMesh(`drawer_divider_${dIdx + 1}`, divGeo, matPlinth);
    divMesh.position.set(dx, -L.drawerH * 0.04, 0);
    drawerOffset.add(divMesh);
  }
  divGeo.dispose();

  const spareTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.010, 0.046, 0.002, 1, 2.4));
  for (let ti = 0; ti < 6; ti++) {
    const col = ti % 3;
    const row = Math.floor(ti / 3);
    const spareTile = makeMesh(`drawer_spare_tile_${ti + 1}`, spareTileGeo, matTile);
    spareTile.position.set(
      (col - 1) * (L.drawerW * 0.28) + (row === 0 ? -0.022 : 0.022),
      -L.drawerH * 0.15 + row * 0.011,
      (row - 0.5) * 0.055
    );
    spareTile.rotation.y = (ti % 2 === 0 ? 0.08 : -0.09);
    drawerOffset.add(spareTile);
  }
  spareTileGeo.dispose();

  const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.020, 0.024, 0.006, 2, 2.4));
  const pullBar = makeMesh('drawer_brass_pull', pullBarGeo, matBrass);
  pullBar.position.set(0, 0.004, L.drawerD * 0.5 + 0.012);
  drawerOffset.add(pullBar);
  pullBarGeo.dispose();

  const boardGeo = makeRecessedPanel(
    L.boardW, L.boardH, L.boardD,
    L.frameBorder, L.recessD, 0.014,
    { upAxis: '+z' }
  );
  const boardMesh = markNamedPart(makeMesh('board_housing', boardGeo, matFrame));
  boardMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const screenBackZ = L.boardZ + L.boardD * 0.5 - L.recessD + 0.008;
  const screenPlateGeo = makeRoundedBox(L.innerW - 0.008, L.innerH - 0.008, 0.012, 0.004, 1, 2.2);
  const screenPlate = markNamedPart(makeMesh('screen_backing_plate', screenPlateGeo, matTile));
  screenPlate.position.set(0, L.boardCenterY, screenBackZ);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('letterboard_screen_decal', screenPlate, matScreenDecal, [L.innerW - 0.016, L.innerH - 0.016], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.024, 0.009, 0.012, 0.002, 1, 2.4));
  const tileBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.036, 0.008, 0.002, 1, 2.4));
  const usableScreenH = L.innerH - 0.11;
  const rowStepY = usableScreenH / rowCount;
  const topRowY = L.boardCenterY + L.innerH * 0.5 - 0.095;
  const railZ = screenBackZ + 0.012;

  for (let r = 0; r < rowCount; r++) {
    const ry = topRowY - (r + 0.5) * rowStepY;
    const rail = makeMesh(`track_rail_${r + 1}`, railGeo, matBrass);
    rail.position.set(0, ry - rowStepY * 0.30, railZ);
    animGroup.add(rail);

    const tileCount = Math.min(8, Math.max(4, Math.floor((L.innerW - 0.14) / 0.095)));
    for (let t = 0; t < tileCount; t++) {
      const tx = ((t + 0.5) / tileCount - 0.5) * (L.innerW - 0.16);
      if ((r + t) % 3 === 1) continue;
      const tile = makeMesh(`letter_tile_${r + 1}_${t + 1}`, tileBlockGeo, matTile);
      tile.position.set(tx, ry - rowStepY * 0.12, railZ + 0.004);
      animGroup.add(tile);
    }
  }
  railGeo.dispose();
  tileBlockGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, L.boardD + 0.014, 0.010, 2, 2.5));
  const rRivet = 0.009;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const brk = makeMesh(`corner_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(
        sx * (L.boardW * 0.5 - 0.024),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.024),
        L.boardZ
      );
      animGroup.add(brk);

      const rv = makeMesh(`corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rv.position.set(
        sx * (L.boardW * 0.5 - 0.022),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.022),
        L.boardZ + L.boardD * 0.5 + 0.009
      );
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boardW + 0.036, 0.026, L.boardD + 0.032, 0.008, 2, L.smoothness
  ));
  const topCap = markNamedPart(makeMesh('board_top_cornice', topCapGeo, matPlinth));
  topCap.position.set(0, L.boardTopY + 0.008, L.boardZ);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.026, 0.006, 8, 14);
  for (const [ri, rx] of [-L.boardW * 0.34, L.boardW * 0.34].entries()) {
    const ring = makeMesh(`top_hanging_ring_${ri + 1}`, topRingGeo, matBrass);
    ring.position.set(rx, L.boardTopY + 0.030, L.boardZ);
    animGroup.add(ring);
  }
  topRingGeo.dispose();

  if (hasMarqueeBulbs) {
    const crestPts = [
      [-L.boardW * 0.32, 0],
      [L.boardW * 0.32, 0],
      [L.boardW * 0.24, L.crestH * 0.56],
      [L.boardW * 0.11, L.crestH * 0.78],
      [0, L.crestH],
      [-L.boardW * 0.11, L.crestH * 0.78],
      [-L.boardW * 0.24, L.crestH * 0.56]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.038, 0.008, {
      axis: 'z', cornerRadius: 0.008, bevelSegments: 2
    }));
    const crest = markNamedPart(makeMesh('marquee_crest', crestGeo, matBrass));
    crest.position.set(0, L.boardTopY + 0.016, L.boardZ);
    animGroup.add(crest);
    crestGeo.dispose();

    const crestMedallionGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.048, lodSeg(14, 8));
    crestMedallionGeo.rotateX(Math.PI * 0.5);
    const crestMedallion = makeMesh('marquee_crest_gem', crestMedallionGeo, matBulb, false);
    crestMedallion.position.set(0, L.boardTopY + 0.016 + L.crestH * 0.48, L.boardZ + 0.006);
    animGroup.add(crestMedallion);
    crestMedallionGeo.dispose();

    const rBulb = 0.016;
    const bulbSocketGeo = new THREE.CylinderGeometry(0.014, 0.017, 0.016, lodSeg(10, 6));
    bulbSocketGeo.rotateX(Math.PI * 0.5);
    const bulbGlobeGeo = new THREE.SphereGeometry(rBulb, lodSeg(12, 8), lodSeg(10, 6));

    const topBulbCount = Math.max(5, Math.round(L.boardW / 0.13));
    const bulbZ = L.boardZ + L.boardD * 0.5 + 0.016;
    for (let bi = 0; bi < topBulbCount; bi++) {
      const bx = ((bi + 0.5) / topBulbCount - 0.5) * (L.boardW - 0.12);
      const by = L.boardTopY + 0.008;
      const sock = makeMesh(`marquee_socket_top_${bi + 1}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, by, bulbZ);
      animGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_top_${bi + 1}`, bulbGlobeGeo, matBulb, false);
      bulb.position.set(bx, by, bulbZ + 0.014);
      animGroup.add(bulb);
    }

    const sideBulbCount = rowCount + 1;
    for (const sx of [-1, 1]) {
      const sideX = sx * (L.boardW * 0.5 + 0.012);
      for (let si = 0; si < sideBulbCount; si++) {
        const sy = L.boardBottomY + 0.08 + (si / Math.max(1, sideBulbCount - 1)) * (L.boardH - 0.16);
        const sock = makeMesh(`marquee_socket_${sx > 0 ? 'l' : 'r'}_${si + 1}`, bulbSocketGeo, matBrass);
        sock.rotation.y = sx * Math.PI * 0.5;
        sock.position.set(sideX, sy, L.boardZ + L.boardD * 0.18);
        animGroup.add(sock);

        const bulb = makeMesh(`marquee_bulb_${sx > 0 ? 'l' : 'r'}_${si + 1}`, bulbGlobeGeo, matBulb, false);
        bulb.position.set(sideX + sx * 0.014, sy, L.boardZ + L.boardD * 0.18);
        animGroup.add(bulb);
      }
    }
    bulbSocketGeo.dispose();
    bulbGlobeGeo.dispose();
  }

  const doorW = L.innerW + 0.036;
  const doorH = L.innerH + 0.036;
  const doorFrameThick = 0.024;
  const doorDepth = 0.022;
  const doorPivotX = -doorW * 0.5;
  const doorPivotZ = L.boardZ + L.boardD * 0.5 + 0.012;

  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [doorPivotX, L.boardCenterY, doorPivotZ],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameThick, doorH, doorDepth, 0.005, 2, 2.4));
  const doorStileL = makeMesh('marquee_door_stile_l', stileGeo, matBrass);
  doorStileL.position.set(doorFrameThick * 0.5, 0, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('marquee_door_stile_r', stileGeo, matBrass);
  doorStileR.position.set(doorW - doorFrameThick * 0.5, 0, 0);
  doorOffset.add(doorStileR);
  stileGeo.dispose();

  const hRailW = doorW - doorFrameThick * 2 + 0.006;
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(hRailW, doorFrameThick, doorDepth - 0.004, 0.005, 2, 2.4));
  const doorRailTop = makeMesh('marquee_door_rail_top', hRailGeo, matBrass);
  doorRailTop.position.set(doorW * 0.5, doorH * 0.5 - doorFrameThick * 0.5, 0);
  doorOffset.add(doorRailTop);

  const doorRailBot = makeMesh('marquee_door_rail_bot', hRailGeo, matBrass);
  doorRailBot.position.set(doorW * 0.5, -doorH * 0.5 + doorFrameThick * 0.5, 0);
  doorOffset.add(doorRailBot);
  hRailGeo.dispose();

  const glassGeo = makeRoundedBox(
    doorW - doorFrameThick * 1.85,
    doorH - doorFrameThick * 1.85,
    0.006,
    0.002,
    1,
    2.2
  );
  const glassPane = markNamedPart(makeMesh('marquee_door_glass', glassGeo, matGlass, false));
  glassPane.position.set(doorW * 0.5, 0, -0.002);
  doorOffset.add(glassPane);
  glassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.048, 0.024, 0.005, 1, 2.4));
  const doorLatch = makeMesh('marquee_door_latch', latchGeo, matIron);
  doorLatch.position.set(doorW + 0.006, 0, 0.008);
  doorOffset.add(doorLatch);
  latchGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.042, lodSeg(10, 6));
  for (const [ki, ky] of [-doorH * 0.32, doorH * 0.32].entries()) {
    const kn = makeMesh(`door_hinge_knuckle_${ki + 1}`, knuckleGeo, matIron);
    kn.position.set(doorPivotX - 0.004, L.boardCenterY + ky, doorPivotZ - 0.002);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(
    L.boardW * 0.72, L.boardH * 0.62, 0.024,
    0.028, 0.010, 0.006,
    { upAxis: '-z' }
  );
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matIron));
  rearPanel.position.set(0, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.004);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(L.boardW * 0.42, 0.012, 0.012, 0.003, 1, 2.2);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`rear_vent_louver_${vi + 1}`, ventGeo, matBrass);
    vent.position.set(0, L.boardCenterY + 0.075 - vi * 0.036, L.boardZ - L.boardD * 0.5 - 0.012);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const buttressPts = [
    [0, 0],
    [0.095, 0],
    [0.024, 0.20],
    [0, 0.20]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.026, 0.005, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  for (const [bi, bx] of [-L.boardW * 0.30, L.boardW * 0.30].entries()) {
    const buttress = makeMesh(`rear_support_buttress_${bi + 1}`, buttressGeo, matPlinth);
    buttress.rotation.y = Math.PI;
    buttress.position.set(bx, L.footH + L.plinthH - 0.006, L.boardZ - L.boardD * 0.5 + 0.008);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const grommetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.024, lodSeg(10, 6));
  grommetGeo.rotateX(Math.PI * 0.5);
  const grommet = makeMesh('rear_power_grommet', grommetGeo, matIron);
  grommet.position.set(L.boardW * 0.22, L.plinthCenterY, -L.plinthD * 0.5 - 0.006);
  animGroup.add(grommet);
  grommetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.022 + L.crestH, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.34, L.footH + L.plinthH + 0.006, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardMesh, {
    name: 'col_board_housing',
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