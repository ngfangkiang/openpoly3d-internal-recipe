// Asset: shipping_request_form | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (#9) | Rig: handheld_showcase | Style: vinyl_chibi
// Stylized logistics clipboard shipping request form with multi-copy sheets, spring clip, plinth dock & stamp kit.

export const meta = {
  id: 'shipping_request_form',
  name: 'Shipping Request Form',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'logistics_document', 'customizable_colorway'],
  sceneTags: ['shipping', 'form', 'clipboard', 'logistics', 'ecommerce', 'dispatch', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above clipboard clip for floating shipping status badges or tracking UI callouts',
    top_stack: 'Right side of showcase plinth deck for small parcel tokens or approval stamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'express_kraft',
      options: ['express_kraft', 'cobalt_freight', 'priority_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.05
    },
    sheetCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasStampAndPen: {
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
      label: 'Express Kraft Dispatch',
      values: { colorway: 'express_kraft', accentColor: '', boardWidth: 0.76, sheetCount: 3, hasStampAndPen: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Single-Copy Form',
      values: { colorway: 'cobalt_freight', accentColor: '', boardWidth: 0.62, sheetCount: 1, hasStampAndPen: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Priority Manifest',
      values: { colorway: 'priority_amber', accentColor: '', boardWidth: 0.92, sheetCount: 4, hasStampAndPen: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Terminal Scan',
      values: { colorway: 'cobalt_freight', accentColor: '#00E5FF', boardWidth: 0.78, sheetCount: 3, hasStampAndPen: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Dual-Copy Clipboard',
      values: { colorway: 'priority_amber', accentColor: '#FF9E2C', boardWidth: 0.86, sheetCount: 2, hasStampAndPen: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'parcel_shipping_box',
    'handheld_barcode_scanner',
    'warehouse_pallet_jack',
    'digital_weighing_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['express_kraft', 'cobalt_freight', 'priority_amber'], 'express_kraft');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.62, 0.92, 0.76);
  const sheetCount = clampInt(options.sheetCount, 1, 4, 3);
  const hasStampAndPen = options.hasStampAndPen !== undefined ? Boolean(options.hasStampAndPen) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, sheetCount, hasStampAndPen, nightMode, scale: S
  });

  const PALETTES = {
    express_kraft:  { board: '#9C6B3F', metal: '#B8C4D0', plinth: '#2A303A', accent: '#C93B4B', glow: '#00E5FF', pen: '#2F6FD6', stampWood: '#7A4E2A' },
    cobalt_freight: { board: '#2F5DA8', metal: '#C6D2DF', plinth: '#232832', accent: '#FF9E2C', glow: '#00E5FF', pen: '#3A414A', stampWood: '#6E4726' },
    priority_amber: { board: '#D48A2C', metal: '#3A414A', plinth: '#262B34', accent: '#2F6FD6', glow: '#FF9E2C', pen: '#C93B4B', stampWood: '#8A5A32' }
  };
  const pal = PALETTES[colorway] || PALETTES.express_kraft;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const boardW = boardWidth * S;
  const boardH = boardW * 1.28;
  const boardD = 0.048 * S;
  const plinthW = Math.max(boardW * 1.18, 0.90 * S);
  const plinthH = 0.14 * S;
  const plinthD = 0.60 * S;
  const tiltRad = -0.24;
  const boardBaseY = plinthH + 0.022 * S;
  const boardBaseZ = 0.02 * S;
  const sheetW = boardW * 0.86;
  const sheetH = boardH * 0.80;
  const sheetT = 0.010 * S;
  const sheetStep = 0.009 * S;
  const boardTopWorldY = boardBaseY + boardH * Math.cos(tiltRad);
  const boardTopWorldZ = boardBaseZ + boardH * Math.sin(tiltRad);

  const L = strictLayout({
    S, boardW, boardH, boardD, plinthW, plinthH, plinthD,
    tiltRad, boardBaseY, boardBaseZ, sheetW, sheetH, sheetT, sheetStep,
    boardTopWorldY, boardTopWorldZ, sheetCount, hasStampAndPen
  });

  const matBoard = makeMat('mat_form_board', 'wood_natural', {
    color: pal.board, roughness: 0.70, metalness: 0.03,
    microKind: colorway === 'express_kraft' ? 'wood' : 'leather'
  });
  const matPlinth = makeMat('mat_form_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_form_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_form_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_form_accent', 'primary_surface', {
    color: pal.accent, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.60
  });
  const matPen = makeMat('mat_form_pen', 'primary_surface', {
    color: pal.pen, roughness: 0.32, metalness: 0.10, hdrClearcoat: 0.65
  });
  const matStampWood = makeMat('mat_form_stamp_wood', 'wood_natural', {
    color: pal.stampWood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matPaperWhite = makeMat('mat_form_paper_white', 'cloth_accent', {
    color: '#FFFDF7', roughness: 0.82, metalness: 0.0
  });
  const matPaperYellow = makeMat('mat_form_paper_yellow', 'cloth_accent', {
    color: '#FFF2B2', roughness: 0.82, metalness: 0.0
  });
  const matPaperPink = makeMat('mat_form_paper_pink', 'cloth_accent', {
    color: '#FFD6DC', roughness: 0.82, metalness: 0.0
  });
  const matPaperBlue = makeMat('mat_form_paper_blue', 'cloth_accent', {
    color: '#D6EEFF', roughness: 0.82, metalness: 0.0
  });
  const matGlow = makeMat('mat_form_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_form_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 30, 14, h - 60);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SHIPPING DISPATCH', 62, 76, w - 92);
    ctx2d.fillStyle = '#9FB2C8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('FORM SRF-2026  •  VERIFIED', 62, 118, w - 92);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matFormDecal = makeCanvasDecal('mat_form_sheet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2A3342';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#1E3A68';
    ctx2d.fillRect(24, 24, w - 48, 76);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SHIPPING REQUEST', 42, 66, w - 180);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(w - 152, 38, 116, 48);
    ctx2d.fillStyle = '#1A1E26';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('EXPRESS', w - 140, 69, 92);

    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('REF: SRF-2026-0842', 36, 130, w - 72);

    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 146, (w - 80) * 0.5, 112);
    ctx2d.strokeRect(46 + (w - 80) * 0.5, 146, (w - 80) * 0.5, 112);

    ctx2d.fillStyle = '#1E3A68';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('FROM / SENDER', 46, 172, 180);
    ctx2d.fillText('TO / RECIPIENT', 58 + (w - 80) * 0.5, 172, 180);

    ctx2d.fillStyle = '#64748B';
    for (let r = 0; r < 3; r++) {
      ctx2d.fillRect(46, 188 + r * 22, 150 - r * 18, 10);
      ctx2d.fillRect(58 + (w - 80) * 0.5, 188 + r * 22, 160 - r * 14, 10);
    }

    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.fillRect(34, 276, w - 68, 34);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('QTY   ITEM DESCRIPTION          WT(KG)', 46, 299, w - 92);

    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 2;
    for (let row = 0; row < 4; row++) {
      const ry = 310 + row * 40;
      ctx2d.strokeRect(34, ry, w - 68, 40);
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.fillRect(44, ry + 11, 18, 18);
      ctx2d.fillStyle = '#475569';
      ctx2d.fillRect(78, ry + 14, 195 - (row % 2) * 32, 12);
      ctx2d.fillRect(w - 118, ry + 14, 62, 12);
    }

    ctx2d.save();
    ctx2d.translate(w - 135, 505);
    ctx2d.rotate(-0.18);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(-84, -26, 168, 52);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('APPROVED', -72, 10, 144);
    ctx2d.restore();

    ctx2d.fillStyle = '#1E293B';
    let bx = 40;
    const bars = [6, 3, 8, 4, 3, 7, 5, 3, 9, 4, 6, 3, 8, 5, 4, 7, 3, 6, 5, 8];
    for (let i = 0; i < bars.length; i++) {
      ctx2d.fillRect(bx, 540, bars[i], 54);
      bx += bars[i] + (i % 3 === 0 ? 6 : 4);
    }
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('TRK-8842-OP3D', 40, 612, 220);
  }, { width: 512, height: 640, roughness: 0.78, metalness: 0.0 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.express_kraft;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_form_board) matByName.mat_form_board.color.set(p.board);
    if (matByName.mat_form_metal) matByName.mat_form_metal.color.set(p.metal);
    if (matByName.mat_form_plinth) matByName.mat_form_plinth.color.set(p.plinth);
    if (matByName.mat_form_accent) matByName.mat_form_accent.color.set(p.accent);
    if (matByName.mat_form_pen) matByName.mat_form_pen.color.set(p.pen);
    if (matByName.mat_form_stamp_wood) matByName.mat_form_stamp_wood.color.set(p.stampWood);
    if (matByName.mat_form_glow) {
      matByName.mat_form_glow.color.set(gHex);
      setDayEmissive(matByName.mat_form_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_form_glow, gHex, 1.45);
    }
    if (matByName.mat_form_plaque_decal) {
      setDayEmissive(matByName.mat_form_plaque_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_form_plaque_decal, gHex, 1.25);
    }
  });

  // 1. Showcase Plinth & Dispatch Plaque
  const plinth = markNamedPart(makeMesh(
    'showcase_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness),
    matPlinth
  ));
  plinth.position.set(0, L.plinthH * 0.5 + 0.018 * S, 0);
  animGroup.add(plinth);

  const plinthTrim = makeMesh(
    'showcase_plinth_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.94, 0.022 * S, L.plinthD * 0.92, 0.012 * S, 2, 2.5)),
    matMetal
  );
  plinthTrim.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(plinthTrim);

  const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
      foot.position.set(sx * (L.plinthW * 0.40), 0.014 * S, sz * (L.plinthD * 0.37));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plaqueHousing = markNamedPart(makeMesh(
    'showcase_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.092 * S, 0.036 * S, 0.010 * S, 2, 2.6)),
    matMetal
  ));
  mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
  mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaqueDecal, [0.33 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const dockCradle = markNamedPart(makeMesh(
    'clipboard_dock_cradle',
    makeRecessedPanel(L.boardW * 0.88, 0.068 * S, 0.13 * S, 0.024 * S, 0.042 * S, 0.010 * S, { upAxis: '+y' }),
    matMetal
  ));
  dockCradle.position.set(0, L.plinthH + 0.046 * S, L.boardBaseZ);
  animGroup.add(dockCradle);

  // 2. Tilted Clipboard Assembly (Board, Corner Guards, Rear Recess, Spring Clip, Multi-Copy Sheets)
  const boardGroup = makeGroup('clipboard_tilt_group');
  boardGroup.position.set(0, L.boardBaseY + 0.018 * S, L.boardBaseZ);
  boardGroup.rotation.x = L.tiltRad;
  animGroup.add(boardGroup);

  const boardMesh = markNamedPart(makeMesh(
    'clipboard_board',
    makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.024 * S, 3, roleProfile.smoothness),
    matBoard
  ));
  boardMesh.position.set(0, L.boardH * 0.5, 0);
  boardGroup.add(boardMesh);

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.014 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sy of [0, 1]) {
      const gx = sx * (L.boardW * 0.5 - 0.032 * S);
      const gy = sy === 0 ? 0.032 * S : L.boardH - 0.032 * S;
      const guard = makeMesh(`board_corner_guard_${sx > 0 ? 'l' : 'r'}_${sy === 1 ? 't' : 'b'}`, guardGeo, matPlinth);
      guard.position.set(gx, gy, 0);
      boardGroup.add(guard);
    }
  }
  guardGeo.dispose();

  const rearRecess = makeMesh(
    'board_rear_recess',
    makeRecessedPanel(L.boardW * 0.58, L.boardH * 0.40, 0.024 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
    matPlinth
  );
  rearRecess.position.set(0, L.boardH * 0.46, -L.boardD * 0.5 - 0.006 * S);
  boardGroup.add(rearRecess);

  const rearPlate = makeMesh(
    'board_rear_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.40, L.boardH * 0.16, 0.012 * S, 0.005 * S, 1, 2.6)),
    matMetal
  );
  rearPlate.position.set(0, L.boardH * 0.46, -L.boardD * 0.5 - 0.008 * S);
  boardGroup.add(rearPlate);

  // Rear easel struts bridging board back to plinth rear
  const strutAttachYLocal = L.boardH * 0.48;
  const strutAttachZLocal = -L.boardD * 0.5;
  const attachWorldY = L.boardBaseY + 0.018 * S + strutAttachYLocal * Math.cos(L.tiltRad) - strutAttachZLocal * Math.sin(L.tiltRad);
  const attachWorldZ = L.boardBaseZ + strutAttachYLocal * Math.sin(L.tiltRad) + strutAttachZLocal * Math.cos(L.tiltRad);
  const easelFootY = L.plinthH + 0.024 * S;
  const easelFootZ = -L.plinthD * 0.34;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `easel_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.boardW * 0.26, attachWorldY, attachWorldZ],
      [sx * L.boardW * 0.28, easelFootY, easelFootZ],
      [0.018 * S, 0.020 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
  }
  makeStrutBetween(
    'easel_crossbar',
    [-L.boardW * 0.27, (attachWorldY + easelFootY) * 0.5, (attachWorldZ + easelFootZ) * 0.5],
    [L.boardW * 0.27, (attachWorldY + easelFootY) * 0.5, (attachWorldZ + easelFootZ) * 0.5],
    0.015 * S,
    matPlinth,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );

  // Multi-copy paper sheets (fanned lower carbon copies + hero top shipping request form)
  const copyMats = [matPaperBlue, matPaperPink, matPaperYellow, matPaperWhite];
  let topSheetMesh = null;
  for (let i = 0; i < L.sheetCount; i++) {
    const isTop = i === L.sheetCount - 1;
    const matIdx = isTop ? 3 : Math.min(i + (3 - L.sheetCount), 2);
    const sheetMat = copyMats[Math.max(0, matIdx)];
    const zCenter = L.boardD * 0.5 + 0.004 * S + i * L.sheetStep;
    const fanRotZ = isTop ? 0 : (i - (L.sheetCount - 1)) * 0.026;
    const fanOffX = isTop ? 0 : (L.sheetCount - 1 - i) * 0.014 * S * (i % 2 === 0 ? 1 : -1);
    const fanOffY = isTop ? 0 : -(L.sheetCount - 1 - i) * 0.008 * S;

    const sheetMesh = makeMesh(
      `form_sheet_${i + 1}`,
      makeRoundedBox(L.sheetW, L.sheetH, L.sheetT, 0.004 * S, 1, 2.4),
      sheetMat
    );
    sheetMesh.position.set(fanOffX, L.boardH * 0.45 + fanOffY, zCenter);
    sheetMesh.rotation.z = fanRotZ;
    boardGroup.add(sheetMesh);
    if (isTop) {
      topSheetMesh = markNamedPart(sheetMesh);
    }
  }

  if (topSheetMesh) {
    mountSurfaceDecal('form_sheet_decal', topSheetMesh, matFormDecal, [L.sheetW * 0.92, L.sheetH * 0.92], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: boardGroup
    });
  }

  // Heavy-Duty Spring Clip Mechanism
  const topPaperFrontZ = L.boardD * 0.5 + 0.004 * S + (L.sheetCount - 1) * L.sheetStep + L.sheetT * 0.5;
  const clipY = L.boardH - 0.092 * S;
  const clipW = L.boardW * 0.46;

  const clipBasePlate = markNamedPart(makeMesh(
    'clip_base_plate',
    bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-clipW * 0.5, 0.044 * S], [clipW * 0.5, 0.044 * S], [clipW * 0.44, -0.048 * S], [-clipW * 0.44, -0.048 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
    )),
    matMetal
  ));
  clipBasePlate.position.set(0, clipY, L.boardD * 0.5 + 0.008 * S);
  boardGroup.add(clipBasePlate);

  const hangLoop = makeMesh(
    'board_hang_loop',
    new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 18),
    matMetal
  );
  hangLoop.position.set(0, L.boardH + 0.018 * S, 0);
  boardGroup.add(hangLoop);

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rivet = makeMesh(`clip_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rivet.position.set(sx * (clipW * 0.34), clipY + 0.012 * S, L.boardD * 0.5 + 0.020 * S);
    boardGroup.add(rivet);
  }
  rivetGeo.dispose();

  const rBarrel = 0.016 * S;
  const hingeBarrel = makeMesh(
    'clip_hinge_barrel',
    new THREE.CylinderGeometry(rBarrel, rBarrel, clipW * 0.72, 12),
    matBrass
  );
  hingeBarrel.rotation.z = Math.PI * 0.5;
  hingeBarrel.position.set(0, clipY + 0.014 * S, topPaperFrontZ + 0.016 * S);
  boardGroup.add(hingeBarrel);

  const clipLeverPivot = markNamedPart(mountPivotAtLocal('clip_lever_pivot', boardGroup, [0, clipY + 0.014 * S, topPaperFrontZ + 0.016 * S], {
    role: 'clip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] }
  }));
  const clipLeverOffset = makeOffsetGroup(clipLeverPivot, 'clip_lever_offset', { rot: [0.08, 0, 0] });

  const clipJaw = makeMesh(
    'clip_jaw_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(clipW * 0.84, 0.036 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
    matMetal
  );
  clipJaw.position.set(0, -0.056 * S, 0.004 * S);
  clipLeverOffset.add(clipJaw);

  const clipLeverArm = makeMesh(
    'clip_thumb_lever',
    bakeConvexEdgeHighlight(makeRoundedBox(clipW * 0.36, 0.082 * S, 0.016 * S, 0.006 * S, 2, 2.5)),
    matMetal
  );
  clipLeverArm.position.set(0, 0.032 * S, 0.020 * S);
  clipLeverArm.rotation.x = -0.35;
  clipLeverOffset.add(clipLeverArm);

  const clipGripPad = makeMesh(
    'clip_grip_pad',
    makeRoundedBox(clipW * 0.30, 0.036 * S, 0.014 * S, 0.005 * S, 2, 2.5),
    matAccent
  );
  clipGripPad.position.set(0, 0.054 * S, 0.032 * S);
  clipGripPad.rotation.x = -0.35;
  clipLeverOffset.add(clipGripPad);

  // Status Scanner LED Bar on Plinth Dock
  const scannerHousing = makeMesh(
    'scanner_bar_housing',
    makeRoundedBox(0.24 * S, 0.026 * S, 0.032 * S, 0.008 * S, 2, 2.5),
    matPlinth
  );
  scannerHousing.position.set(L.plinthW * 0.28, L.plinthH + 0.032 * S, L.plinthD * 0.32);
  animGroup.add(scannerHousing);

  const scannerGlow = makeMesh(
    'scanner_bar_glow',
    makeRoundedBox(0.20 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4),
    matGlow,
    false
  );
  scannerGlow.position.set(L.plinthW * 0.28, L.plinthH + 0.038 * S, L.plinthD * 0.332);
  animGroup.add(scannerGlow);

  // Priority Status Beacon Core (Idle-Motion Showcase Anchor)
  const beaconX = -L.plinthW * 0.36;
  const beaconZ = L.plinthD * 0.24;
  const beaconStem = makeMesh(
    'core_beacon_stem',
    makeRoundedBox(0.072 * S, 0.078 * S, 0.072 * S, 0.014 * S, 2, 2.5),
    matMetal
  );
  beaconStem.position.set(beaconX, L.plinthH + 0.048 * S, beaconZ);
  animGroup.add(beaconStem);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [beaconX, L.plinthH + 0.13 * S, beaconZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.8 }
  }));
  const coreGem = makeMesh(
    'core_priority_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0))),
    matGlow,
    false
  );
  corePivot.add(coreGem);

  // 3. Optional Stamp & Pen Dispatch Kit (Structure Knob)
  if (L.hasStampAndPen) {
    const penHolder = makeMesh(
      'pen_clip_holder',
      makeRoundedBox(0.056 * S, 0.064 * S, 0.056 * S, 0.014 * S, 2, 2.5),
      matMetal
    );
    penHolder.position.set(L.boardW * 0.5 + 0.018 * S, L.boardH * 0.62, 0.006 * S);
    boardGroup.add(penHolder);

    const rPen = 0.019 * S;
    const penGeo = makeLatheProfile([
      [0, 0],
      [rPen * 0.28, 0.012 * S],
      [rPen * 0.92, 0.058 * S],
      [rPen, 0.18 * S],
      [rPen * 0.96, 0.34 * S],
      [rPen * 0.72, 0.37 * S],
      [0, 0.375 * S]
    ], 12);
    const penBarrel = markNamedPart(makeMesh('pen_barrel', penGeo, matPen));
    penBarrel.position.set(L.boardW * 0.5 + 0.022 * S, L.boardH * 0.44, 0.008 * S);
    penBarrel.rotation.z = -0.05;
    boardGroup.add(penBarrel);
    penGeo.dispose();

    const penClick = makeMesh(
      'pen_click_cap',
      makeRoundedBox(0.022 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.5),
      matBrass
    );
    penClick.position.set(L.boardW * 0.5 + 0.040 * S, L.boardH * 0.44 + 0.382 * S, 0.008 * S);
    penClick.rotation.z = -0.05;
    boardGroup.add(penClick);

    const penPocketClip = makeMesh(
      'pen_pocket_clip',
      makeRoundedBox(0.010 * S, 0.11 * S, 0.012 * S, 0.003 * S, 1, 2.5),
      matMetal
    );
    penPocketClip.position.set(L.boardW * 0.5 + 0.048 * S, L.boardH * 0.44 + 0.29 * S, 0.008 * S);
    penPocketClip.rotation.z = -0.05;
    boardGroup.add(penPocketClip);

    // Approval Rubber Stamp & Ink Pad on Plinth Deck
    const stampX = L.plinthW * 0.32;
    const stampZ = L.plinthD * 0.14;
    const stampBaseY = L.plinthH + 0.026 * S;

    const stampDie = makeMesh(
      'stamp_rubber_die',
      makeRoundedBox(0.14 * S, 0.018 * S, 0.088 * S, 0.005 * S, 1, 2.4),
      matAccent
    );
    stampDie.position.set(stampX, stampBaseY + 0.009 * S, stampZ);
    stampDie.rotation.y = -0.22;
    animGroup.add(stampDie);

    const stampBlock = markNamedPart(makeMesh(
      'stamp_block',
      makeRoundedBox(0.148 * S, 0.036 * S, 0.096 * S, 0.010 * S, 2, 2.5),
      matStampWood
    ));
    stampBlock.position.set(stampX, stampBaseY + 0.032 * S, stampZ);
    stampBlock.rotation.y = -0.22;
    animGroup.add(stampBlock);

    const rHandle = 0.036 * S;
    const stampHandleGeo = makeLatheProfile([
      [0, 0],
      [rHandle * 0.62, 0.004 * S],
      [rHandle * 0.46, 0.042 * S],
      [rHandle * 0.96, 0.088 * S],
      [rHandle, 0.116 * S],
      [rHandle * 0.72, 0.142 * S],
      [0, 0.150 * S]
    ], 14);
    const stampHandle = makeMesh('stamp_handle', stampHandleGeo, matStampWood);
    stampHandle.position.set(stampX, stampBaseY + 0.046 * S, stampZ);
    animGroup.add(stampHandle);
    stampHandleGeo.dispose();

    const padX = -L.plinthW * 0.22;
    const padZ = L.plinthD * 0.30;
    const inkPadBase = makeMesh(
      'stamp_pad_base',
      makeRecessedPanel(0.16 * S, 0.034 * S, 0.11 * S, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' }),
      matPlinth
    );
    inkPadBase.position.set(padX, stampBaseY + 0.017 * S, padZ);
    inkPadBase.rotation.y = 0.14;
    animGroup.add(inkPadBase);

    const inkPadCushion = makeMesh(
      'stamp_pad_cushion',
      makeRoundedBox(0.124 * S, 0.016 * S, 0.076 * S, 0.005 * S, 1, 2.4),
      matAccent
    );
    inkPadCushion.position.set(padX, stampBaseY + 0.024 * S, padZ);
    inkPadCushion.rotation.y = 0.14;
    animGroup.add(inkPadCushion);
  }

  addSocket('label_anchor', animGroup, [0, L.boardTopWorldY + 0.14 * S, L.boardTopWorldZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [L.plinthW * 0.32, L.plinthH + 0.026 * S, L.plinthD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shipping_form_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}