// Asset: park_information_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Timber-framed outdoor park trail map kiosk with recessed corkboard, hinged glass door, gabled shingle canopy, gooseneck lamps & side brochure box.

export const meta = {
  id: 'park_information_board',
  name: 'Park Information Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_display_case', 'readable_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['park', 'signage', 'information_board', 'map', 'outdoor', 'kiosk', 'trail', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed display cabinet for pinned notices, keys, or trail badges',
    slot_1: 'Front wooden ledge beneath the map case for small brochures, lanterns, or props',
    top_stack: 'Center ridge or top beam mount for bird perches, signifiers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'pine_ranger', 'botanical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasGableRoof: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Park Map Kiosk',
      values: { colorway: 'cedar_park', accentColor: '', boardWidth: 1.45, hasGableRoof: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trailhead Post',
      values: { colorway: 'pine_ranger', accentColor: '', boardWidth: 1.10, hasGableRoof: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Visitor Pavilion Board',
      values: { colorway: 'cedar_park', accentColor: '', boardWidth: 1.85, hasGableRoof: true, openAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Illuminated Map',
      values: { colorway: 'botanical_slate', accentColor: '#FF9E2C', boardWidth: 1.50, hasGableRoof: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Botanical Display',
      values: { colorway: 'botanical_slate', accentColor: '#00E5FF', boardWidth: 1.65, hasGableRoof: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'trail_direction_signpost',
    'park_trash_bin',
    'stone_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'pine_ranger', 'botanical_slate'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.10, 1.85, 1.45);
  const hasGableRoof = options.hasGableRoof !== undefined ? Boolean(options.hasGableRoof) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasGableRoof, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cedar_park: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      roof: '#4A5D46',
      stone: '#808791',
      iron: '#3A414A',
      brass: '#D4A24C',
      cork: '#B98C5A',
      lamp: '#FF9E2C',
      paper: '#FFF6E5'
    },
    pine_ranger: {
      wood: '#7E5734',
      woodDark: '#4F341D',
      roof: '#2E6F40',
      stone: '#737B84',
      iron: '#333A42',
      brass: '#C99846',
      cork: '#AF8455',
      lamp: '#FFB347',
      paper: '#F7F1E3'
    },
    botanical_slate: {
      wood: '#6B584A',
      woodDark: '#433830',
      roof: '#495867',
      stone: '#8B919A',
      iron: '#2E343D',
      brass: '#DFB15B',
      cork: '#A8825C',
      lamp: '#00E5FF',
      paper: '#EEF5FB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = 0.25 * S;
  const plinthH = 0.28 * S;
  const plinthD = 0.25 * S;
  const plinthCapH = 0.046 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const boardW = boardWidth * S;
  const boardH = 0.96 * S;
  const boardD = 0.145 * S;
  const frameBorder = 0.072 * S;
  const recessDepth = 0.078 * S;
  const boardBotY = 0.92 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const postX = boardW * 0.5 + postW * 0.5 - 0.012 * S;
  const headerH = 0.12 * S;
  const headerY = boardTopY + headerH * 0.5 + 0.02 * S;
  const eaveY = boardTopY + headerH + 0.04 * S;
  const postTopY = hasGableRoof ? eaveY + 0.04 * S : boardTopY + headerH + 0.11 * S;
  const roofW = boardW + postW * 2 + 0.36 * S;
  const roofD = 0.82 * S;
  const roofPitchH = 0.40 * S;
  const doorW = boardW - 0.024 * S;
  const doorH = boardH - 0.024 * S;
  const doorThick = 0.028 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = boardD * 0.5 + doorThick * 0.5 + 0.008 * S;
  const corkW = boardW - frameBorder * 2 - 0.014 * S;
  const corkH = boardH - frameBorder * 2 - 0.014 * S;
  const corkThick = 0.016 * S;
  const shelfY = boardBotY - 0.036 * S;
  const topSocketY = hasGableRoof ? eaveY + roofPitchH + 0.055 * S : postTopY + 0.04 * S;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, plinthCapH,
    postW, postD, postX, postTopY,
    boardW, boardH, boardD, frameBorder, recessDepth,
    boardBotY, boardCenterY, boardTopY,
    headerH, headerY, eaveY,
    roofW, roofD, roofPitchH,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    corkW, corkH, corkThick, shelfY, topSocketY,
    hasGableRoof
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_board_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_board_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matPaper = makeMat('mat_board_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matPinRed = makeMat('mat_board_pin_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.38, metalness: 0.06
  });
  const matPinBlue = makeMat('mat_board_pin_blue', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.38, metalness: 0.06
  });
  const matLampBulb = makeMat('mat_board_lamp_bulb', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.15,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_roof) matByName.mat_board_roof.color.set(p.roof);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_paper) matByName.mat_board_paper.color.set(p.paper);
    if (matByName.mat_board_lamp_bulb) {
      matByName.mat_board_lamp_bulb.color.set(lHex);
      setDayEmissive(matByName.mat_board_lamp_bulb, lHex, 0.15);
      setNightEmissive(matByName.mat_board_lamp_bulb, lHex, 1.55);
    }
  });

  // ---- 1. Stone Plinths & Twin Timber Posts ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smooth, 0.86));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.028 * S, L.plinthCapH, L.plinthD + 0.028 * S, 0.012 * S, 2, L.smooth));
  const postLen = L.postTopY - L.plinthH * 0.72;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postLen, L.postD, 0.016 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.055 * S, L.postD + 0.032 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`stone_plinth_cap_${sideTag}`, plinthCapGeo, matStone);
    cap.position.set(px, L.plinthH + L.plinthCapH * 0.5, 0);
    animGroup.add(cap);

    const post = markNamedPart(makeMesh(`timber_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.plinthH * 0.72 + postLen * 0.5, 0);
    animGroup.add(post);

    const collar = makeMesh(`post_iron_collar_${sideTag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + L.plinthCapH + 0.036 * S, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`collar_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.plinthH + L.plinthCapH + 0.036 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(bolt);
    }

    // Diagonal knee braces from posts into lower cross-beam and upper header
    makeStrutBetween(
      `knee_brace_bot_${sideTag}`,
      [px - sx * (L.postW * 0.42), L.boardBotY - 0.28 * S, 0],
      [px - sx * (L.postW * 0.5 + 0.20 * S), L.boardBotY - 0.04 * S, 0],
      0.026 * S, matWoodDark, { embed: 0.025 * S, parent: animGroup }
    );
    makeStrutBetween(
      `knee_brace_top_${sideTag}`,
      [px - sx * (L.postW * 0.42), L.boardTopY - 0.14 * S, 0],
      [px - sx * (L.postW * 0.5 + 0.18 * S), L.headerY, 0],
      0.024 * S, matWoodDark, { embed: 0.025 * S, parent: animGroup }
    );
  }
  plinthGeo.dispose(); plinthCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose();

  // Lower cross stretcher beam & top header lintel beam
  const lowerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.7, 0.075 * S, 0.092 * S, 0.012 * S, 2, L.smooth));
  const lowerBeam = makeMesh('lower_stretcher_beam', lowerBeamGeo, matWoodDark);
  lowerBeam.position.set(0, L.boardBotY - 0.055 * S, 0);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const headerBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.14 * S, L.headerH, L.postD + 0.036 * S, 0.016 * S, 2, L.smooth));
  const headerBeam = markNamedPart(makeMesh('upper_header_beam', headerBeamGeo, matWoodDark));
  headerBeam.position.set(0, L.headerY, 0);
  animGroup.add(headerBeam);
  headerBeamGeo.dispose();

  // ---- 2. Recessed Display Cabinet, Corkboard & High-Res Park Map ----
  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.014 * S, { face: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('display_cabinet', cabinetGeo, matWood));
  cabinetMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const corkGeo = makeRoundedBox(L.corkW, L.corkH, L.corkThick, 0.004 * S, 1, 2.2);
  const corkMesh = markNamedPart(makeMesh('corkboard_backing', corkGeo, matCork));
  const corkFrontZ = L.boardD * 0.5 - L.recessDepth + L.corkThick + 0.006 * S;
  corkMesh.position.set(0, L.boardCenterY, corkFrontZ - L.corkThick * 0.5);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_park_map_decal', (ctx2d, w, h) => {
    // Parchment / ivory map poster background
    ctx2d.fillStyle = '#F4EBD6';
    ctx2d.fillRect(0, 0, w, h);

    // Outer forest-green border
    ctx2d.strokeStyle = '#2E6F40';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Header title bar
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.fillRect(20, 20, w - 40, 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GREENWOOD PARK TRAIL MAP', w * 0.5, 44, w - 64);

    // Left 68%: Park map area
    const mapX = 26;
    const mapY = 80;
    const mapW = Math.round(w * 0.62);
    const mapH = h - 104;
    ctx2d.fillStyle = '#DCECC8';
    ctx2d.fillRect(mapX, mapY, mapW, mapH);
    ctx2d.strokeStyle = '#56A846';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(mapX, mapY, mapW, mapH);

    // Stylized lake
    ctx2d.fillStyle = '#7EC4E8';
    ctx2d.beginPath();
    ctx2d.ellipse(mapX + mapW * 0.62, mapY + mapH * 0.55, mapW * 0.22, mapH * 0.24, -0.25, 0, Math.PI * 2);
    ctx2d.fill();

    // Forest patches
    ctx2d.fillStyle = '#56A846';
    for (const [tx, ty, tr] of [[0.22, 0.28, 22], [0.32, 0.24, 18], [0.78, 0.25, 20], [0.24, 0.76, 19]]) {
      ctx2d.beginPath();
      ctx2d.arc(mapX + mapW * tx, mapY + mapH * ty, tr, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Winding main trail
    ctx2d.strokeStyle = '#C96A2B';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([10, 6]);
    ctx2d.beginPath();
    ctx2d.moveTo(mapX + 24, mapY + mapH - 24);
    ctx2d.bezierCurveTo(mapX + mapW * 0.28, mapY + mapH * 0.45, mapX + mapW * 0.52, mapY + mapH * 0.18, mapX + mapW - 26, mapY + 34);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    // "YOU ARE HERE" red marker
    const pinX = mapX + mapW * 0.24;
    const pinY = mapY + mapH * 0.72;
    ctx2d.fillStyle = '#D93848';
    ctx2d.beginPath();
    ctx2d.arc(pinX, pinY, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(pinX, pinY, 4, 0, Math.PI * 2);
    ctx2d.fill();

    // Compass rose
    const cx = mapX + mapW - 34;
    const cy = mapY + mapH - 34;
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('N', cx, cy - 1, 24);

    // Right column: Legend & Pinned Notice Cards
    const sideX = mapX + mapW + 14;
    const sideW = w - sideX - 24;
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(sideX, mapY, sideW, mapH * 0.52);
    ctx2d.strokeStyle = '#B98C5A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(sideX, mapY, sideW, mapH * 0.52);

    ctx2d.fillStyle = '#3A414A';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('TRAIL LEGEND', sideX + 10, mapY + 22, sideW - 20);
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('• Pine Loop (2.4 km)', sideX + 10, mapY + 46, sideW - 20);
    ctx2d.fillText('• Lake Overlook', sideX + 10, mapY + 68, sideW - 20);
    ctx2d.fillText('• Picnic Grove', sideX + 10, mapY + 90, sideW - 20);

    // Lower pinned event card
    const cardY = mapY + mapH * 0.58;
    const cardH = mapH * 0.42;
    ctx2d.fillStyle = '#E8F3E8';
    ctx2d.fillRect(sideX, cardY, sideW, cardH);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.strokeRect(sideX, cardY, sideW, cardH);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('PARK HOURS', sideX + 10, cardY + 22, sideW - 20);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = '13px sans-serif';
    ctx2d.fillText('06:00 - 21:00 Daily', sideX + 10, cardY + 46, sideW - 20);
    ctx2d.fillText('Keep Trails Clean!', sideX + 10, cardY + 68, sideW - 20);
  }, {
    width: 512,
    height: 320,
    roughness: 0.62,
    metalness: 0.0,
    transparent: false,
    dayEmissive: '#FFF6E5',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8C2',
    nightEmissiveIntensity: 0.22
  });

  mountSurfaceDecal('park_map_poster', corkMesh, matMapDecal, [L.corkW * 0.93, L.corkH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3D Tactile Push-Pins at the 4 corners of the map
  const pinHeadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [pi, px, py, useRed] of [
    [1, -L.corkW * 0.42, L.corkH * 0.39, true],
    [2, L.corkW * 0.42, L.corkH * 0.39, false],
    [3, -L.corkW * 0.42, -L.corkH * 0.39, false],
    [4, L.corkW * 0.42, -L.corkH * 0.39, true]
  ]) {
    const pin = makeMesh(`map_push_pin_${pi}`, pinHeadGeo, useRed ? matPinRed : matPinBlue);
    pin.position.set(px, L.boardCenterY + py, corkFrontZ + 0.010 * S);
    animGroup.add(pin);
  }
  pinHeadGeo.dispose();

  // Front wooden info ledge / sill under cabinet
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, 0.042 * S, 0.14 * S, 0.010 * S, 2, L.smooth));
  const shelfMesh = markNamedPart(makeMesh('front_info_ledge', shelfGeo, matWoodDark));
  shelfMesh.position.set(0, L.shelfY, L.boardD * 0.5 + 0.042 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // Back-3/4 Polish: Rear reinforcement battens & Park Rules plaque
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.08 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  for (const [bi, by] of [[1, L.boardCenterY + L.boardH * 0.28], [2, L.boardCenterY - L.boardH * 0.28]]) {
    const batten = makeMesh(`rear_brace_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(0, by, -L.boardD * 0.5 - 0.012 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_rear_rules_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F3B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PROTECT OUR PARKS', w * 0.5, 42, w - 32);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('Stay on Marked Trails • Carry Out Litter', w * 0.5, 76, w - 32);
    ctx2d.fillText('Emergency Ranger Line: 999', w * 0.5, 102, w - 32);
  }, { width: 320, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });

  mountSurfaceDecal('rear_rules_plaque', cabinetMesh, matRearPlaque, [L.boardW * 0.56, L.boardH * 0.28], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Hinged Glass Showcase Door (door_l_pivot -> door_open_offset) ----
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.boardCenterY, L.doorHingeZ], {
    role: 'display_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.056 * S;
  const railH = 0.056 * S;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008 * S, 2, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - stileW * 2, railH, L.doorThick, 0.008 * S, 2, L.smooth));

  const doorStileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matWoodDark));
  doorStileL.position.set(stileW * 0.5, 0, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('door_stile_r', stileGeo, matWoodDark);
  doorStileR.position.set(L.doorW - stileW * 0.5, 0, 0);
  doorOffset.add(doorStileR);

  const doorRailTop = makeMesh('door_rail_top', railGeo, matWoodDark);
  doorRailTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
  doorOffset.add(doorRailTop);

  const doorRailBot = makeMesh('door_rail_bot', railGeo, matWoodDark);
  doorRailBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + railH * 0.5, 0);
  doorOffset.add(doorRailBot);
  stileGeo.dispose(); railGeo.dispose();

  const glassGeo = makeRoundedBox(L.doorW - stileW * 2 + 0.010 * S, L.doorH - railH * 2 + 0.010 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  // Door brass handle & lock plate + iron hinges
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const doorHandle = markNamedPart(makeMesh('door_brass_handle', handleGeo, matBrass));
  doorHandle.position.set(L.doorW - stileW * 0.5, 0, L.doorThick * 0.5 + 0.012 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hinge = makeMesh(`door_hinge_${hi}`, hingeGeo, matIron);
    hinge.position.set(0, hy, 0);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  // ---- 4. Gabled Shingle Roof OR Copper-Capped Open Top ----
  if (L.hasGableRoof) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.056 * S, 0.036 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('gable_shingle_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.eaveY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.058 * S, 0.088 * S, 0.014 * S, 2, L.smooth));
    const ridgeCap = markNamedPart(makeMesh('roof_ridge_cap', ridgeGeo, matWoodDark));
    ridgeCap.position.set(0, L.eaveY + L.roofPitchH + 0.024 * S, 0);
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    // Closed gable end triangles under roof overhang
    const gablePts = [
      [-L.roofD * 0.42, 0],
      [L.roofD * 0.42, 0],
      [0, L.roofPitchH * 0.88]
    ];
    const gableGeo = makeBeveledExtrude(gablePts, 0.046 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 });
    for (const [gTag, sx] of [['l', 1], ['r', -1]]) {
      const gable = makeMesh(`roof_gable_end_${gTag}`, gableGeo, matWood);
      gable.position.set(sx * L.postX, L.eaveY + 0.012 * S, 0);
      animGroup.add(gable);
    }
    gableGeo.dispose();

    // Twin turned brass ridge finials
    const finialGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.022 * S, 0.025 * S],
      [0.032 * S, 0.065 * S], [0.014 * S, 0.115 * S], [0, 0.135 * S]
    ], 12);
    for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
      const finial = makeMesh(`roof_finial_${fTag}`, finialGeo, matBrass);
      finial.position.set(sx * (L.roofW * 0.5 - 0.035 * S), L.eaveY + L.roofPitchH + 0.042 * S, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();
  } else {
    const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.20 * S, 0.048 * S, L.postD + 0.08 * S, 0.012 * S, 2, L.smooth));
    const capRail = markNamedPart(makeMesh('open_top_cap_rail', capRailGeo, matRoof));
    capRail.position.set(0, L.postTopY + 0.018 * S, 0);
    animGroup.add(capRail);
    capRailGeo.dispose();

    const postBallGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
      const ball = makeMesh(`post_cap_finial_${bTag}`, postBallGeo, matBrass);
      ball.position.set(sx * L.postX, L.postTopY + 0.072 * S, 0);
      animGroup.add(ball);
    }
    postBallGeo.dispose();
  }

  // ---- 5. Twin Gooseneck Overhead Park Lamps (Day/Night Decoupled) ----
  const hoodGeo = makeLatheProfile([
    [0, 0.088 * S], [0.024 * S, 0.088 * S], [0.034 * S, 0.062 * S],
    [0.082 * S, 0.012 * S], [0.090 * S, 0], [0, 0]
  ], 14);
  const bulbGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const lampSpanX = L.boardW * 0.30;

  for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
    const lx = sx * lampSpanX;
    const armPts = [
      [lx, L.headerY, L.postD * 0.40],
      [lx, L.headerY + 0.045 * S, L.boardD * 0.5 + 0.12 * S],
      [lx, L.headerY + 0.015 * S, L.boardD * 0.5 + 0.24 * S],
      [lx, L.headerY - 0.065 * S, L.boardD * 0.5 + 0.26 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], 12, 8);
    const arm = makeMesh(`lamp_arm_${lTag}`, armGeo, matIron);
    animGroup.add(arm);
    armGeo.dispose();

    const hood = markNamedPart(makeMesh(`lamp_hood_${lTag}`, hoodGeo, matBrass));
    hood.position.set(lx, L.headerY - 0.138 * S, L.boardD * 0.5 + 0.26 * S);
    animGroup.add(hood);

    const bulb = markNamedPart(makeMesh(`lamp_bulb_${lTag}`, bulbGeo, matLampBulb, false));
    bulb.position.set(lx, L.headerY - 0.142 * S, L.boardD * 0.5 + 0.26 * S);
    animGroup.add(bulb);
  }
  hoodGeo.dispose(); bulbGeo.dispose();

  // ---- 6. Hero Asymmetry: Side Trail Brochure Box on Left Post (+X) ----
  const boxW = 0.11 * S;
  const boxH = 0.26 * S;
  const boxD = 0.15 * S;
  const boxX = L.postX + L.postW * 0.5 + boxW * 0.5 - 0.010 * S;
  const boxY = L.boardCenterY - 0.12 * S;

  const brochureBoxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.016 * S, boxH * 0.72, 0.008 * S, { upAxis: '+y' });
  const brochureBox = markNamedPart(makeMesh('side_brochure_box', brochureBoxGeo, matWoodDark));
  brochureBox.position.set(boxX, boxY, 0.01 * S);
  animGroup.add(brochureBox);
  brochureBoxGeo.dispose();

  const flyerGeo = makeRoundedBox(0.010 * S, 0.18 * S, 0.105 * S, 0.002 * S, 1, 2.0);
  for (let fi = 0; fi < 3; fi++) {
    const flyer = makeMesh(`trail_brochure_${fi + 1}`, flyerGeo, matPaper);
    flyer.position.set(boxX - 0.016 * S + fi * 0.016 * S, boxY + 0.072 * S, 0.01 * S);
    flyer.rotation.z = (rand() - 0.5) * 0.08;
    flyer.rotation.y = (rand() - 0.5) * 0.05;
    animGroup.add(flyer);
  }
  flyerGeo.dispose();

  // Top rain flap above brochure box
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.028 * S, 0.016 * S, boxD + 0.024 * S, 0.004 * S, 1, 2.4));
  const flap = makeMesh('brochure_rain_flap', flapGeo, matBrass);
  flap.position.set(boxX + 0.004 * S, boxY + boxH * 0.5 + 0.052 * S, 0.01 * S);
  flap.rotation.z = -0.18;
  animGroup.add(flap);
  flapGeo.dispose();
  boltGeo.dispose();

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.boardCenterY, corkFrontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.024 * S, L.boardD * 0.5 + 0.058 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_park_info_board',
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