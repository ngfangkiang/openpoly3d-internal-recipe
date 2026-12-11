// Asset: stencil_letter_sheet | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'stencil_letter_sheet',
  name: 'Stencil Letter Sheet',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_hinge', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['stencil', 'letter', 'typography', 'craft', 'drafting', 'signmaking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 30, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stenciled cardstock workbed beneath the hinged stencil plate',
    top_stack: 'Top surface of the hinged stencil letter sheet for resting rulers or notes',
    slot_1: 'Side craft dock slot for ink pots, brushes, or registration weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_brass',
      options: ['studio_brass', 'drafting_mylar', 'vintage_craft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasToolKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Brass Stencil Set',
      values: { colorway: 'studio_brass', accentColor: '', sheetWidth: 0.78, hasToolKit: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mylar Sheet',
      values: { colorway: 'drafting_mylar', accentColor: '', sheetWidth: 0.64, hasToolKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Signmaker Folio',
      values: { colorway: 'vintage_craft', accentColor: '', sheetWidth: 0.96, hasToolKit: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Drafting Table',
      values: { colorway: 'drafting_mylar', accentColor: '#00E5FF', sheetWidth: 0.82, hasToolKit: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Vintage Tin Stencil',
      values: { colorway: 'vintage_craft', accentColor: '#FF9E2C', sheetWidth: 0.90, hasToolKit: false, openAmount: 0.50, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'calligraphy_ink_bottle',
    'architect_drafting_ruler',
    'wooden_craft_toolbox',
    'rubber_stamp_carousel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_brass', 'drafting_mylar', 'vintage_craft'], 'studio_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheetWidth = clamp(options.sheetWidth, 0.64, 0.96, 0.78);
  const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheetWidth, hasToolKit, openAmount, nightMode, scale: scaleVal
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
    studio_brass: {
      board: '#9C6B3F',
      mat: '#2D6B62',
      paper: '#FFF6E5',
      stencil: '#D4A24C',
      hardware: '#C79B44',
      darkMetal: '#3A414A',
      woodTool: '#7D4E2A',
      ink: '#1F4E8C',
      accent: '#FF9E2C'
    },
    drafting_mylar: {
      board: '#4B5563',
      mat: '#26313E',
      paper: '#F4F7FB',
      stencil: '#6BAAD6',
      hardware: '#B8C4D0',
      darkMetal: '#2E3440',
      woodTool: '#525C6B',
      ink: '#0EA5E9',
      accent: '#00E5FF'
    },
    vintage_craft: {
      board: '#6E4726',
      mat: '#4A5D3F',
      paper: '#F7EBD3',
      stencil: '#B5453E',
      hardware: '#D4A24C',
      darkMetal: '#3B342E',
      woodTool: '#8C5830',
      ink: '#8C2D2D',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_brass;
  const accentHex = resolveHex(accentColor, pal.accent);
  const inkHex = resolveHex(accentColor, pal.ink);

  const S = scaleVal;
  const boardW = sheetWidth * S;
  const boardD = 0.56 * S;
  const boardH = 0.036 * S;
  const footH = 0.016 * S;
  const frameBorder = 0.038 * S;
  const recessDepth = boardH * 0.44;
  const bedY = footH + boardH - recessDepth;
  const matW = boardW - frameBorder * 2.25;
  const matD = boardD - frameBorder * 2.25;
  const matH = 0.008 * S;
  const paperW = matW * 0.90;
  const paperD = matD * 0.86;
  const paperH = 0.0045 * S;
  const sheetW = paperW * 0.97;
  const sheetD = paperD * 0.96;
  const sheetThick = 0.007 * S;
  const hingeY = footH + boardH + 0.011 * S;
  const hingeZ = -sheetD * 0.5 - 0.012 * S;
  const caddyW = 0.19 * S;
  const caddyD = boardD * 0.94;
  const caddyH = boardH * 0.92;
  const caddyX = boardW * 0.5 + caddyW * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, frameBorder, recessDepth, bedY,
    matW, matD, matH, paperW, paperD, paperH, sheetW, sheetD, sheetThick,
    hingeY, hingeZ, caddyW, caddyD, caddyH, caddyX, hasToolKit
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBoard = makeMat('mat_stencil_board', 'wood_natural', {
    color: pal.board, roughness: 0.74, metalness: 0.03
  });
  const matCuttingMat = makeMat('mat_cutting_mat', 'secondary_trim', {
    color: pal.mat, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_stencil_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matStencil = makeMat('mat_stencil_plate', 'primary_surface', {
    color: pal.stencil,
    roughness: colorway === 'drafting_mylar' ? 0.34 : 0.28,
    metalness: colorway === 'drafting_mylar' ? 0.14 : 0.54,
    hdrMetalness: colorway === 'drafting_mylar' ? 0.22 : 0.88,
    microKind: 'metal'
  });
  const matHardware = makeMat('mat_stencil_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_stencil_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matToolWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: pal.woodTool, roughness: 0.70, metalness: 0.02
  });
  const matInk = makeMat('mat_stencil_ink', 'secondary_trim', {
    color: inkHex, roughness: 0.16, metalness: 0.08
  });
  const matGlass = makeMat('mat_ink_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matAccent = makeMat('mat_stencil_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    const iHex = rHex(applied.accentColor, p.ink);
    if (matByName.mat_stencil_board) matByName.mat_stencil_board.color.set(p.board);
    if (matByName.mat_cutting_mat) matByName.mat_cutting_mat.color.set(p.mat);
    if (matByName.mat_stencil_paper) matByName.mat_stencil_paper.color.set(p.paper);
    if (matByName.mat_stencil_plate) {
      matByName.mat_stencil_plate.color.set(p.stencil);
      const isMylar = applied.colorway === 'drafting_mylar';
      setBasePbr(matByName.mat_stencil_plate, {
        roughness: isMylar ? 0.34 : 0.28,
        metalness: isMylar ? 0.14 : 0.54,
        hdrMetalness: isMylar ? 0.22 : 0.88
      });
    }
    if (matByName.mat_stencil_hardware) matByName.mat_stencil_hardware.color.set(p.hardware);
    if (matByName.mat_stencil_dark_metal) matByName.mat_stencil_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.woodTool);
    if (matByName.mat_stencil_ink) matByName.mat_stencil_ink.color.set(iHex);
    if (matByName.mat_stencil_accent) {
      matByName.mat_stencil_accent.color.set(aHex);
      setDayEmissive(matByName.mat_stencil_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_stencil_accent, aHex, 1.45);
    }
  });

  // 1. Primary Drafting Board Base (Hollow Recessed Bed + Corner Hardware + Back Detail)
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const boardMesh = markNamedPart(makeMesh('board_base', boardGeo, matBoard));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const footGeo = makeRoundedBox(0.068 * S, L.footH + 0.004 * S, 0.068 * S, 0.010 * S, 2, smoothVal);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.boardH + 0.006 * S, 0.056 * S, 0.008 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`board_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkMetal);
      foot.position.set(sx * (L.boardW * 0.5 - 0.048 * S), L.footH * 0.5 + 0.002 * S, sz * (L.boardD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const cap = makeMesh(`board_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matHardware);
      cap.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.footH + L.boardH * 0.5 + 0.002 * S, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(cap);

      const rivet = makeMesh(`board_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkMetal);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.footH + L.boardH + 0.006 * S, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Rear Hanging Loop & Maker Nameplate (Back-3/4 Polish)
  const backLoopPts = [
    [-0.075 * S, 0, 0.008 * S],
    [-0.068 * S, 0, -0.024 * S],
    [0, 0, -0.032 * S],
    [0.068 * S, 0, -0.024 * S],
    [0.075 * S, 0, 0.008 * S]
  ];
  const backLoopGeo = makeTaperedTube(backLoopPts, 0.0065 * S, 14, 8, { profile: 'round' });
  const backLoop = markNamedPart(makeMesh('board_back_handle', backLoopGeo, matHardware));
  backLoop.position.set(0, L.footH + L.boardH * 0.52, -L.boardD * 0.5);
  animGroup.add(backLoop);
  backLoopGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6));
  const backPlate = makeMesh('board_back_plate', backPlateGeo, matHardware);
  backPlate.position.set(-L.boardW * 0.28, L.footH + L.boardH * 0.52, -L.boardD * 0.5 - 0.003 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 2. Cutting Mat, Stenciled Cardstock Sheet, Registration Rails & LED Alignment Strip
  const cutMatGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.004 * S, 1, 2.4);
  const cutMatMesh = markNamedPart(makeMesh('cutting_mat', cutMatGeo, matCuttingMat));
  cutMatMesh.position.set(0, L.bedY + L.matH * 0.5, 0);
  animGroup.add(cutMatMesh);
  cutMatGeo.dispose();

  const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.002 * S, 1, 2.6);
  const paperMesh = markNamedPart(makeMesh('stenciled_paper', paperGeo, matPaper));
  paperMesh.position.set(0, L.bedY + L.matH + L.paperH * 0.5 + 0.001 * S, 0.004 * S);
  animGroup.add(paperMesh);
  paperGeo.dispose();

  const matPaperDecal = makeCanvasDecal('mat_stenciled_paper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(80, 95, 115, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = inkHex;
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('A B C D E', w * 0.5, h * 0.36, w - 72);
    ctx2d.fillText('F H L O T', w * 0.5, h * 0.68, w - 72);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TYPE SPECIMEN · STENCIL SERIES 04', w * 0.5, h * 0.89, w - 80);
  }, { width: 512, height: 384, roughness: 0.86, metalness: 0.0 });
  mountSurfaceDecal('paper_stenciled_text', paperMesh, matPaperDecal, [L.paperW * 0.94, L.paperD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // Left & Front Alignment Stop Rails + Corner Thumbscrews
  const railLeftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.010 * S, L.matD * 0.92, 0.003 * S, 1, 2.6));
  const railLeft = makeMesh('align_rail_left', railLeftGeo, matHardware);
  railLeft.position.set(-L.paperW * 0.5 - 0.014 * S, L.bedY + L.matH + 0.005 * S, 0.004 * S);
  animGroup.add(railLeft);
  railLeftGeo.dispose();

  const railFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW * 0.86, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const railFront = makeMesh('align_rail_front', railFrontGeo, matDarkMetal);
  railFront.position.set(0, L.bedY + L.matH + 0.0045 * S, L.paperD * 0.5 + 0.015 * S);
  animGroup.add(railFront);
  railFrontGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.009 * S], [0.015 * S, 0.010 * S],
    [0.015 * S, 0.019 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const screw = makeMesh(`clamp_thumbscrew_${sx > 0 ? 'l' : 'r'}`, screwGeo, matHardware);
    screw.position.set(sx * (L.sheetW * 0.42), L.footH + L.boardH - 0.002 * S, L.hingeZ - 0.020 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Localized LED Light-Guide Strip along Rear Registration Channel
  const ledGeo = makeRoundedBox(L.sheetW * 0.56, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('led_guide_strip', ledGeo, matAccent, false));
  ledStrip.position.set(0, L.bedY + L.matH + 0.004 * S, -L.paperD * 0.5 - 0.012 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  // Fixed Rear Hinge Mounts & Pin
  const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const hMount = makeMesh(`hinge_base_${sx > 0 ? 'l' : 'r'}`, mountGeo, matDarkMetal);
    hMount.position.set(sx * (L.sheetW * 0.30), L.hingeY - 0.006 * S, L.hingeZ - 0.004 * S);
    animGroup.add(hMount);
  }
  mountGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, L.sheetW * 0.72, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('hinge_pin', pinGeo, matHardware);
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 3. Hinged Stencil Letter Sheet (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  // Build True 3D Stencil Cutout Holes for 2 Rows of 5 Bold Stencil Letters (A B C D E / F H L O T)
  const rectHole = (cx, cy, w, h) => [
    [cx - w * 0.5, cy - h * 0.5],
    [cx + w * 0.5, cy - h * 0.5],
    [cx + w * 0.5, cy + h * 0.5],
    [cx - w * 0.5, cy + h * 0.5]
  ];

  const stencilHoles = [];
  const marginX = L.sheetW * 0.075;
  const usableW = L.sheetW - marginX * 2;
  const colStep = usableW / 5;
  const cellW = colStep * 0.68;
  const cellH = L.sheetD * 0.25;
  const rowTopY = L.sheetD * 0.145;
  const rowBotY = -L.sheetD * 0.145;
  const stroke = Math.min(cellW, cellH) * 0.21;
  const bridge = Math.max(0.0055 * S, stroke * 0.34);

  const addLetterHoles = (ch, cx, cy) => {
    const hw = cellW * 0.5;
    const hh = cellH * 0.5;
    if (ch === 'A') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy - bridge * 0.25, stroke, cellH - stroke - bridge));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy - bridge * 0.25, stroke, cellH - stroke - bridge));
      stencilHoles.push(rectHole(cx, cy + hh - stroke * 0.5, cellW * 0.72, stroke));
      stencilHoles.push(rectHole(cx, cy - hh * 0.12, cellW - stroke * 2 - bridge * 1.8, stroke * 0.88));
    } else if (ch === 'B') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + stroke * 0.35, cy + hh - stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.88));
      stencilHoles.push(rectHole(cx + stroke * 0.35, cy, cellW - stroke - bridge * 1.4, stroke * 0.82));
      stencilHoles.push(rectHole(cx + stroke * 0.35, cy - hh + stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.88));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy + hh * 0.5, stroke * 0.9, hh - stroke - bridge));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy - hh * 0.5, stroke * 0.9, hh - stroke - bridge));
    } else if (ch === 'C') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH - stroke * 0.6));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy + hh - stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.9));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy - hh + stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.9));
    } else if (ch === 'D') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + stroke * 0.35, cy + hh - stroke * 0.5, cellW - stroke - bridge * 1.5, stroke * 0.88));
      stencilHoles.push(rectHole(cx + stroke * 0.35, cy - hh + stroke * 0.5, cellW - stroke - bridge * 1.5, stroke * 0.88));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy, stroke, cellH - stroke * 2 - bridge * 1.8));
    } else if (ch === 'E') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy + hh - stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.86));
      stencilHoles.push(rectHole(cx + stroke * 0.25, cy, (cellW - stroke) * 0.78, stroke * 0.82));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy - hh + stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.86));
    } else if (ch === 'F') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy + hh - stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.88));
      stencilHoles.push(rectHole(cx + stroke * 0.25, cy + hh * 0.04, (cellW - stroke) * 0.76, stroke * 0.84));
    } else if (ch === 'H') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx, cy, cellW - stroke * 2 - bridge * 1.8, stroke * 0.9));
    } else if (ch === 'L') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH));
      stencilHoles.push(rectHole(cx + stroke * 0.45, cy - hh + stroke * 0.5, cellW - stroke - bridge * 1.4, stroke * 0.9));
    } else if (ch === 'O') {
      stencilHoles.push(rectHole(cx - hw + stroke * 0.5, cy, stroke, cellH - stroke * 0.8));
      stencilHoles.push(rectHole(cx + hw - stroke * 0.5, cy, stroke, cellH - stroke * 0.8));
      stencilHoles.push(rectHole(cx, cy + hh - stroke * 0.5, cellW - stroke * 1.4, stroke * 0.88));
      stencilHoles.push(rectHole(cx, cy - hh + stroke * 0.5, cellW - stroke * 1.4, stroke * 0.88));
    } else if (ch === 'T') {
      stencilHoles.push(rectHole(cx, cy + hh - stroke * 0.5, cellW, stroke * 0.92));
      stencilHoles.push(rectHole(cx, cy - stroke * 0.5 - bridge * 0.4, stroke, cellH - stroke - bridge * 1.4));
    }
  };

  const row1 = ['A', 'B', 'C', 'D', 'E'];
  const row2 = ['F', 'H', 'L', 'O', 'T'];
  for (let i = 0; i < 5; i++) {
    const cx = -usableW * 0.5 + colStep * (i + 0.5);
    addLetterHoles(row1[i], cx, rowTopY);
    addLetterHoles(row2[i], cx, rowBotY);
  }

  const sheetOutline = [
    [-L.sheetW * 0.5, -L.sheetD * 0.5],
    [L.sheetW * 0.5, -L.sheetD * 0.5],
    [L.sheetW * 0.5, L.sheetD * 0.5],
    [-L.sheetW * 0.5, L.sheetD * 0.5]
  ];
  const sheetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sheetOutline, L.sheetThick, 0.0018 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1,
    holes: stencilHoles
  }));
  const sheetMesh = markNamedPart(makeMesh('stencil_sheet_plate', sheetGeo, matStencil));
  sheetMesh.rotation.x = -Math.PI * 0.5;
  sheetMesh.position.set(0, -0.001 * S, L.sheetD * 0.5 + 0.012 * S);
  lidOffset.add(sheetMesh);
  sheetGeo.dispose();

  // Hinged Rear Spine Bar & Knuckles Bridging Stencil Sheet to Hinge Pin
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.96, 0.013 * S, 0.030 * S, 0.004 * S, 1, 2.5));
  const spineMesh = markNamedPart(makeMesh('stencil_header_bar', spineGeo, matHardware));
  spineMesh.position.set(0, 0.003 * S, 0.022 * S);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matHardware);
    kn.position.set(sx * (L.sheetW * 0.21), 0, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_stencil_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ALPHA-NUM STENCIL SHEET · 36MM', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 64, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('stencil_header_label', spineMesh, matHeaderDecal, [L.sheetW * 0.62, 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  // Front Graduated Ruler Edge Bar & Interactive Lift Tab Affordance
  const rulerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sheetW * 0.96, 0.011 * S, 0.032 * S, 0.0035 * S, 1, 2.5));
  const rulerBar = markNamedPart(makeMesh('stencil_ruler_bar', rulerBarGeo, matHardware));
  rulerBar.position.set(0, 0.0025 * S, L.sheetD + 0.004 * S);
  lidOffset.add(rulerBar);
  rulerBarGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_stencil_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2F36';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 40; i++) {
      const tx = 16 + (i / 40) * (w - 32);
      const tall = i % 5 === 0 ? h * 0.58 : h * 0.32;
      ctx2d.beginPath(); ctx2d.moveTo(tx, h); ctx2d.lineTo(tx, h - tall); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0   5   10   15   20   25   30   35   40 CM', w * 0.5, 22, w - 32);
  }, { width: 512, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('stencil_ruler_scale', rulerBar, matRulerDecal, [L.sheetW * 0.90, 0.026 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: lidOffset
  });

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.014 * S, 0.042 * S, 0.006 * S, 2, 2.3));
  const liftTab = markNamedPart(makeMesh('stencil_lift_tab', liftTabGeo, matDarkMetal));
  liftTab.position.set(0, 0.004 * S, L.sheetD + 0.032 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  const liftPipGeo = makeRoundedBox(0.052 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const liftPip = makeMesh('stencil_lift_pip', liftPipGeo, matAccent, false);
  liftPip.position.set(0, 0.012 * S, L.sheetD + 0.034 * S);
  lidOffset.add(liftPip);
  liftPipGeo.dispose();

  // 4. Optional Side Craft Tool Caddy (hasToolKit Structural Knob)
  if (L.hasToolKit) {
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.018 * S, L.caddyH * 0.45, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('tool_caddy_base', caddyGeo, matBoard));
    caddyMesh.position.set(L.caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyFootGeo = makeRoundedBox(0.048 * S, L.footH + 0.004 * S, 0.048 * S, 0.008 * S, 1, smoothVal);
    for (const sz of [-1, 1]) {
      const cf = makeMesh(`caddy_foot_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matDarkMetal);
      cf.position.set(L.caddyX + L.caddyW * 0.24, L.footH * 0.5 + 0.002 * S, sz * (L.caddyD * 0.5 - 0.042 * S));
      animGroup.add(cf);
    }
    caddyFootGeo.dispose();

    const caddyBedY = L.footH + L.caddyH - L.caddyH * 0.45;

    // Brass & Glass Stencil Ink Pot (Rear of Caddy)
    const potZ = -L.caddyD * 0.28;
    const inkCoreGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.036 * S, 0.012 * S], [0.036 * S, 0.046 * S], [0.026 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const inkCore = makeMesh('ink_pot_liquid', inkCoreGeo, matInk);
    inkCore.position.set(L.caddyX, caddyBedY + 0.005 * S, potZ);
    animGroup.add(inkCore);
    inkCoreGeo.dispose();

    const jarGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.046 * S, 0.010 * S], [0.046 * S, 0.056 * S],
      [0.032 * S, 0.072 * S], [0.032 * S, 0.084 * S], [0, 0.084 * S]
    ], 16);
    const jarMesh = markNamedPart(makeMesh('ink_pot_jar', jarGeo, matGlass, false));
    jarMesh.position.set(L.caddyX, caddyBedY + 0.001 * S, potZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.024 * S], [0.034 * S, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const capMesh = makeMesh('ink_pot_cap', capGeo, matHardware);
    capMesh.position.set(L.caddyX, caddyBedY + 0.080 * S, potZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Chunky Stencil Stippling Brush (Resting Along Front-Center Caddy)
    const brushX = L.caddyX - 0.028 * S;
    const brushZ = L.caddyD * 0.08;
    const brushHandleGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.004 * S], [0.016 * S, 0.045 * S], [0.013 * S, 0.115 * S],
      [0.015 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    brushHandleGeo.rotateX(Math.PI * 0.5);
    const brushHandle = markNamedPart(makeMesh('stencil_brush_handle', brushHandleGeo, matToolWood));
    brushHandle.position.set(brushX, caddyBedY + 0.016 * S, brushZ - 0.04 * S);
    animGroup.add(brushHandle);
    brushHandleGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.0165 * S, 0], [0.0175 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    ferruleGeo.rotateX(Math.PI * 0.5);
    const ferruleMesh = makeMesh('stencil_brush_ferrule', ferruleGeo, matHardware);
    ferruleMesh.position.set(brushX, caddyBedY + 0.016 * S, brushZ + 0.120 * S);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.018 * S, 0.032 * S], [0.015 * S, 0.040 * S], [0, 0.041 * S]
    ], 12);
    bristleGeo.rotateX(Math.PI * 0.5);
    const bristleMesh = makeMesh('stencil_brush_bristles', bristleGeo, matDarkMetal);
    bristleMesh.position.set(brushX, caddyBedY + 0.016 * S, brushZ + 0.154 * S);
    animGroup.add(bristleMesh);
    bristleGeo.dispose();

    // Foam Ink Dauber + Registration Brass Weight Puck
    const dauberX = L.caddyX + 0.038 * S;
    const dauberZ = L.caddyD * 0.05;
    const dauberHandleGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.032 * S], [0.022 * S, 0.052 * S],
      [0.018 * S, 0.068 * S], [0, 0.072 * S]
    ], 12);
    const dauberHandle = markNamedPart(makeMesh('ink_dauber_handle', dauberHandleGeo, matToolWood));
    dauberHandle.position.set(dauberX, caddyBedY + 0.020 * S, dauberZ);
    animGroup.add(dauberHandle);
    dauberHandleGeo.dispose();

    const dauberPadGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.020 * S], [0.018 * S, 0.023 * S], [0, 0.023 * S]
    ], 12);
    const dauberPad = makeMesh('ink_dauber_sponge', dauberPadGeo, matInk);
    dauberPad.position.set(dauberX, caddyBedY + 0.001 * S, dauberZ);
    animGroup.add(dauberPad);
    dauberPadGeo.dispose();

    const weightGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.030 * S, 0.016 * S], [0.025 * S, 0.020 * S],
      [0.012 * S, 0.020 * S], [0.014 * S, 0.032 * S], [0.009 * S, 0.035 * S], [0, 0.035 * S]
    ], 14);
    const weightPuck = markNamedPart(makeMesh('brass_registration_weight', weightGeo, matHardware));
    weightPuck.position.set(dauberX, caddyBedY + 0.001 * S, L.caddyD * 0.30);
    animGroup.add(weightPuck);
    weightGeo.dispose();
  }

  // 5. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bedY + L.matH + L.paperH + 0.004 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.010 * S, L.sheetD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.hasToolKit ? L.caddyX : L.boardW * 0.38, L.footH + L.boardH + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_stencil_board',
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