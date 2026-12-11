// Asset: retro_desk_calendar | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_desk_calendar',
  name: 'Desk Calendar',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'flippable_page', 'date_display', 'customizable_colorway'],
  sceneTags: ['calendar', 'desk', 'office', 'retro', 'stationery', 'prop', 'tabletop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front plinth tray slot for pens, erasers, or small desk pickups',
    top_stack: 'Top spine crest for tiny clip-on charms or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_cream',
      options: ['walnut_cream', 'sage_brass', 'midnight_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    calendarWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    flipAmount: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Studio Calendar',
      values: { colorway: 'walnut_cream', accentColor: '', calendarWidth: 0.28, hasPenTray: true, flipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Easel',
      values: { colorway: 'sage_brass', accentColor: '', calendarWidth: 0.22, hasPenTray: false, flipAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Wide Calendar',
      values: { colorway: 'midnight_studio', accentColor: '', calendarWidth: 0.36, hasPenTray: true, flipAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late-Night Desk Glow',
      values: { colorway: 'midnight_studio', accentColor: '#FF9E2C', calendarWidth: 0.30, hasPenTray: true, flipAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sage Flip-Open Calendar',
      values: { colorway: 'sage_brass', accentColor: '#00E5FF', calendarWidth: 0.32, hasPenTray: false, flipAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_clock',
    'brass_fountain_pen_set',
    'wooden_sticky_note_holder',
    'vintage_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_cream', 'sage_brass', 'midnight_studio'], 'walnut_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const calendarWidth = clamp(options.calendarWidth, 0.22, 0.36, 0.28);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const flipAmount = clamp(options.flipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, calendarWidth, hasPenTray, flipAmount, nightMode, scale: scaleVal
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
    walnut_cream:    { wood: '#8B5A32', board: '#6B4324', paper: '#FBF5E8', metal: '#D4A24C', dark: '#363C45', accent: '#C93B4B', memo: '#F7DF72', glow: '#FF9E2C' },
    sage_brass:      { wood: '#5B7A67', board: '#3F5949', paper: '#F7F5EE', metal: '#D9AE5B', dark: '#2F3A36', accent: '#E06D3B', memo: '#FFE599', glow: '#FFF0A6' },
    midnight_studio: { wood: '#2F3642', board: '#222730', paper: '#F2F4F8', metal: '#B8C4D0', dark: '#1B1F26', accent: '#2F6FD6', memo: '#8FD3F4', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_cream;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const calW = calendarWidth * S;
  const plinthW = calW + 0.036 * S;
  const footH = 0.008 * S;
  const baseH = 0.024 * S;
  const baseD = (hasPenTray ? 0.210 : 0.148) * S;
  const plinthCenterZ = hasPenTray ? 0.018 * S : -0.014 * S;
  const yPlinthTop = footH + baseH;
  const standH = 0.210 * S;
  const spineY = yPlinthTop + standH;
  const spineZ = -0.024 * S;
  const frontBotZ = 0.038 * S;
  const backBotZ = -0.082 * S;
  const easelDropY = standH + 0.004 * S;
  const frontBoardLen = Math.hypot(easelDropY, frontBotZ - spineZ);
  const backBoardLen = Math.hypot(easelDropY, spineZ - backBotZ);
  const frontTilt = Math.atan2(frontBotZ - spineZ, easelDropY);
  const backTilt = Math.atan2(spineZ - backBotZ, easelDropY);
  const boardThick = 0.009 * S;
  const pageW = calW * 0.90;
  const pageH = frontBoardLen * 0.84;
  const pageTopGap = frontBoardLen * 0.075;
  const stackThick = 0.011 * S;
  const sheetThick = 0.0038 * S;
  const rRing = 0.013 * S;
  const rWire = 0.0024 * S;
  const rFoot = 0.014 * S;
  const rPen = 0.0052 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, calW, plinthW, footH, baseH, baseD, plinthCenterZ, yPlinthTop,
    standH, spineY, spineZ, frontBotZ, backBotZ, easelDropY,
    frontBoardLen, backBoardLen, frontTilt, backTilt, boardThick,
    pageW, pageH, pageTopGap, stackThick, sheetThick,
    rRing, rWire, rFoot, rPen, smoothness
  });

  const matWood = makeMat('mat_cal_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBoard = makeMat('mat_cal_board', 'wood_natural', {
    color: pal.board, roughness: 0.76, metalness: 0.02
  });
  const matPaper = makeMat('mat_cal_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matMetal = makeMat('mat_cal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cal_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_cal_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.06
  });
  const matMemo = makeMat('mat_cal_memo', 'primary_surface', {
    color: pal.memo, roughness: 0.84, metalness: 0.0
  });
  const matGlow = makeMat('mat_cal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawCalendarGrid = (ctx2d, w, h, monthLabel, startCol, totalDays, highlightDay, headerColor) => {
    ctx2d.fillStyle = '#FBF5E8';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = headerColor;
    ctx2d.fillRect(0, 0, w, h * 0.24);

    ctx2d.fillStyle = '#FFFDF7';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(monthLabel, 28, h * 0.125, w * 0.62);

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('2026', w - 28, h * 0.125, w * 0.25);

    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const padX = 24;
    const gridW = w - padX * 2;
    const colW = gridW / 7;
    const weekY = h * 0.31;

    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    for (let c = 0; c < 7; c++) {
      ctx2d.fillStyle = c >= 5 ? headerColor : '#5A6270';
      ctx2d.fillText(days[c], padX + colW * (c + 0.5), weekY, colW * 0.85);
    }

    ctx2d.strokeStyle = '#DDD2BC';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(padX, h * 0.355);
    ctx2d.lineTo(w - padX, h * 0.355);
    ctx2d.stroke();

    const rowStart = h * 0.41;
    const rowH = (h * 0.54) / 5;
    ctx2d.font = 'bold 26px sans-serif';
    for (let d = 1; d <= totalDays; d++) {
      const idx = startCol + (d - 1);
      const col = idx % 7;
      const row = Math.floor(idx / 7);
      const cx = padX + colW * (col + 0.5);
      const cy = rowStart + rowH * (row + 0.5);

      if (d === highlightDay) {
        ctx2d.fillStyle = headerColor;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, Math.min(colW, rowH) * 0.40, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
      } else {
        ctx2d.fillStyle = col >= 5 ? '#9E4B4B' : '#2E3440';
      }
      ctx2d.fillText(String(d), cx, cy + 1, colW * 0.78);
    }

    ctx2d.strokeStyle = '#E6DCC8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  };

  const matDecDecal = makeCanvasDecal('mat_cal_dec_decal', (ctx2d, w, h) => {
    drawCalendarGrid(ctx2d, w, h, 'DECEMBER', 1, 31, 7, accentHex);
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  const matJanDecal = makeCanvasDecal('mat_cal_jan_decal', (ctx2d, w, h) => {
    drawCalendarGrid(ctx2d, w, h, 'JANUARY', 4, 31, 1, '#2F6FD6');
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.0 });

  const matBackDecal = makeCanvasDecal('mat_cal_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2E5C6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO DESK', w * 0.5, h * 0.38, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 2026 · STUDIO', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_cream;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cal_wood) matByName.mat_cal_wood.color.set(p.wood);
    if (matByName.mat_cal_board) matByName.mat_cal_board.color.set(p.board);
    if (matByName.mat_cal_paper) matByName.mat_cal_paper.color.set(p.paper);
    if (matByName.mat_cal_metal) matByName.mat_cal_metal.color.set(p.metal);
    if (matByName.mat_cal_dark) matByName.mat_cal_dark.color.set(p.dark);
    if (matByName.mat_cal_accent) matByName.mat_cal_accent.color.set(aHex);
    if (matByName.mat_cal_memo) matByName.mat_cal_memo.color.set(p.memo);
    if (matByName.mat_cal_glow) {
      matByName.mat_cal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cal_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cal_glow, gHex, 1.45);
    }
  });

  // Primary Mass: Beveled Plinth Base + 4 Non-Slip Rubber Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.baseH, L.baseD, 0.007 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('calendar_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, L.plinthCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.92, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`calendar_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.024 * S),
        0,
        L.plinthCenterZ + sz * (L.baseD * 0.5 - 0.022 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Secondary Mass: A-Frame Easel Boards, Brass Side Caps & Inner Stay Bar
  const stackFrame = makeGroup('easel_front_frame');
  stackFrame.position.set(0, L.spineY, L.spineZ);
  stackFrame.rotation.x = -L.frontTilt;
  animGroup.add(stackFrame);

  const frontBoardGeo = makeRoundedBox(L.calW, L.frontBoardLen, L.boardThick, 0.004 * S, 2, L.smoothness);
  const frontBoard = markNamedPart(makeMesh('easel_front_board', frontBoardGeo, matBoard));
  frontBoard.position.set(0, -L.frontBoardLen * 0.5, 0);
  stackFrame.add(frontBoard);
  frontBoardGeo.dispose();

  const backFrame = makeGroup('easel_back_frame');
  backFrame.position.set(0, L.spineY, L.spineZ);
  backFrame.rotation.x = L.backTilt;
  animGroup.add(backFrame);

  const backBoardGeo = makeRoundedBox(L.calW, L.backBoardLen, L.boardThick, 0.004 * S, 2, L.smoothness);
  const backBoard = markNamedPart(makeMesh('easel_back_board', backBoardGeo, matBoard));
  backBoard.position.set(0, -L.backBoardLen * 0.5, 0);
  backFrame.add(backBoard);
  backBoardGeo.dispose();

  const sideCapPts = [
    [L.backBotZ - 0.003 * S, L.yPlinthTop - 0.004 * S],
    [L.frontBotZ + 0.003 * S, L.yPlinthTop - 0.004 * S],
    [L.spineZ, L.spineY + 0.005 * S]
  ];
  const sideCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideCapPts, 0.008 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`easel_cap_${sgn > 0 ? 'l' : 'r'}`, sideCapGeo, matMetal));
    cap.position.set(sgn * (L.calW * 0.5 + 0.001 * S), 0, 0);
    animGroup.add(cap);
  }
  sideCapGeo.dispose();

  makeStrutBetween(
    'easel_inner_stay_l',
    [L.calW * 0.34, L.yPlinthTop + L.standH * 0.32, 0.018 * S],
    [L.calW * 0.34, L.yPlinthTop + L.standH * 0.32, -0.062 * S],
    0.004 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
  );
  makeStrutBetween(
    'easel_inner_stay_r',
    [-L.calW * 0.34, L.yPlinthTop + L.standH * 0.32, 0.018 * S],
    [-L.calW * 0.34, L.yPlinthTop + L.standH * 0.32, -0.062 * S],
    0.004 * S, matMetal, { parent: animGroup, embed: 0.010 * S }
  );

  // Back-3/4 Polish: Recessed Brass Studio Plate + Rivets + Back Decal
  const backBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.calW * 0.44, 0.048 * S, 0.007 * S, 0.0025 * S, 1, 2.6));
  const backBadge = markNamedPart(makeMesh('easel_back_badge', backBadgeGeo, matMetal));
  backBadge.position.set(0, -L.backBoardLen * 0.52, -L.boardThick * 0.5 - 0.003 * S);
  backFrame.add(backBadge);
  backBadgeGeo.dispose();

  mountSurfaceDecal('easel_back_decal', backBadge, matBackDecal, [L.calW * 0.38, 0.038 * S], {
    face: '-z',
    surfaceOffset: 0.0042 * S,
    parent: backFrame
  });

  const rivetGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const rv = makeMesh(`easel_back_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matMetal);
    rv.position.set(sgn * (L.calW * 0.38), -L.backBoardLen * 0.20, -L.boardThick * 0.5 - 0.002 * S);
    backFrame.add(rv);
  }
  rivetGeo.dispose();

  // Top Spine Cap & Twin-Wire Spiral Binding Rings
  const spineBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.calW + 0.010 * S, 0.013 * S, 0.015 * S, 0.0045 * S, 2, 2.5));
  const spineBar = markNamedPart(makeMesh('calendar_spine_bar', spineBarGeo, matMetal));
  spineBar.position.set(0, L.spineY + 0.002 * S, L.spineZ);
  animGroup.add(spineBar);
  spineBarGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rWire, 8, 16);
  const eyeletGeo = new THREE.CylinderGeometry(0.0042 * S, 0.0042 * S, 0.004 * S, 8);
  const ringCount = 6;
  for (let i = 0; i < ringCount; i++) {
    const t = i / (ringCount - 1) - 0.5;
    const rx = t * (L.pageW * 0.80);
    const ring = makeMesh(`spiral_ring_${i + 1}`, ringGeo, matMetal);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.spineY + 0.006 * S, L.spineZ + 0.006 * S);
    animGroup.add(ring);

    const eyelet = makeMesh(`ring_eyelet_${i + 1}`, eyeletGeo, matDark);
    eyelet.rotation.x = Math.PI * 0.5;
    eyelet.position.set(rx, -L.pageTopGap - 0.008 * S, L.boardThick * 0.5 + L.stackThick + 0.002 * S);
    stackFrame.add(eyelet);
  }
  ringGeo.dispose();
  eyeletGeo.dispose();

  // Resting Monthly Page Stack (January revealed beneath flipped December page)
  const stackGeo = makeRoundedBox(L.pageW, L.pageH, L.stackThick, 0.0028 * S, 2, 2.4);
  const pageStackMesh = markNamedPart(makeMesh('calendar_page_stack', stackGeo, matPaper));
  pageStackMesh.position.set(0, -L.pageTopGap - L.pageH * 0.5, L.boardThick * 0.5 + L.stackThick * 0.5 + 0.002 * S);
  stackFrame.add(pageStackMesh);
  stackGeo.dispose();

  mountSurfaceDecal('calendar_jan_face', pageStackMesh, matJanDecal, [L.pageW * 0.92, L.pageH * 0.88], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0042 * S,
    parent: stackFrame
  });

  // Hinged Flip Page Rig (Zeroed lid_pivot at upper spine, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.spineY, L.spineZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-155, 0] },
    defaultOpenRatio: flipAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-flipAmount * 2.50, 0, 0] });

  const pageFrame = makeGroup('flip_page_frame');
  pageFrame.rotation.x = -L.frontTilt;
  lidOffset.add(pageFrame);

  const flipPageZ = L.boardThick * 0.5 + L.stackThick + 0.009 * S + L.sheetThick * 0.5;
  const flipGeo = makeRoundedBox(L.pageW, L.pageH, L.sheetThick, 0.002 * S, 2, 2.4);
  const flipPageMesh = markNamedPart(makeMesh('calendar_flip_page', flipGeo, matPaper));
  flipPageMesh.position.set(0, -L.pageTopGap - L.pageH * 0.5, flipPageZ);
  pageFrame.add(flipPageMesh);
  flipGeo.dispose();

  mountSurfaceDecal('calendar_dec_face', flipPageMesh, matDecDecal, [L.pageW * 0.92, L.pageH * 0.88], {
    face: '+z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0042 * S,
    parent: pageFrame
  });

  // Hero Asymmetry: Tabbed Month Marker & Tactile Brass/Accent Clip
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.0042 * S, 0.0018 * S, 1, 2.5));
  const monthTab = makeMesh('month_index_tab', tabGeo, matAccent);
  monthTab.position.set(L.pageW * 0.5 + 0.005 * S, -L.pageTopGap - L.pageH * 0.24, flipPageZ);
  pageFrame.add(monthTab);
  tabGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  const markerClip = makeMesh('date_marker_clip', clipGeo, matMetal);
  markerClip.position.set(-L.pageW * 0.28, -L.pageTopGap - L.pageH - 0.002 * S, flipPageZ + 0.001 * S);
  pageFrame.add(markerClip);
  clipGeo.dispose();

  // Localized Ambient LED Reading Strip (<= 10% Night Emissive Accent)
  const ledZ = L.frontBotZ + 0.014 * S;
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.calW * 0.62, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const ledHousing = markNamedPart(makeMesh('led_bar_housing', ledHousingGeo, matDark));
  ledHousing.position.set(0, L.yPlinthTop + 0.003 * S, ledZ);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.calW * 0.56, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('led_glow_strip', ledStripGeo, matGlow, false));
  ledStrip.position.set(0, L.yPlinthTop + 0.007 * S, ledZ - 0.001 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Optional Structure Extension: Recessed Pen Tray, Fountain Stylus & Sticky-Note Pad
  if (hasPenTray) {
    const trayZ = L.plinthCenterZ + L.baseD * 0.5 - 0.032 * S;
    const trayW = L.calW * 0.62;
    const trayGeo = makeRecessedPanel(trayW, 0.014 * S, 0.038 * S, 0.007 * S, 0.009 * S, 0.0025 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('calendar_pen_tray', trayGeo, matBoard));
    trayMesh.position.set(-L.calW * 0.16, L.yPlinthTop + 0.005 * S, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const penLen = Math.min(trayW - 0.022 * S, 0.145 * S);
    const penGeo = makeLatheProfile([
      [0, 0], [L.rPen * 0.18, 0.006 * S], [L.rPen * 0.85, 0.022 * S],
      [L.rPen, penLen * 0.72], [L.rPen * 0.92, penLen - 0.005 * S], [0, penLen]
    ], 10);
    const penMesh = markNamedPart(makeMesh('desk_stylus_pen', penGeo, matMetal));
    penMesh.rotation.z = -Math.PI * 0.5;
    penMesh.rotation.y = (rand() - 0.5) * 0.06;
    penMesh.position.set(-L.calW * 0.16 - penLen * 0.5, L.yPlinthTop + 0.008 * S + L.rPen * 0.65, trayZ);
    animGroup.add(penMesh);
    penGeo.dispose();

    const penBandGeo = makeRoundedBox(0.010 * S, L.rPen * 2.15, L.rPen * 2.15, 0.002 * S, 1, 2.4);
    const penBand = makeMesh('desk_stylus_band', penBandGeo, matAccent);
    penBand.position.set(-L.calW * 0.16 + penLen * 0.24, L.yPlinthTop + 0.008 * S + L.rPen * 0.65, trayZ);
    animGroup.add(penBand);
    penBandGeo.dispose();

    const memoX = L.calW * 0.34;
    const memoGeo = makeRoundedBox(0.056 * S, 0.016 * S, 0.052 * S, 0.0025 * S, 1, 2.5);
    const memoMesh = markNamedPart(makeMesh('sticky_note_cube', memoGeo, matMemo));
    memoMesh.position.set(memoX, L.yPlinthTop + 0.007 * S, trayZ - 0.002 * S);
    memoMesh.rotation.y = -0.05;
    animGroup.add(memoMesh);
    memoGeo.dispose();

    const memoTopGeo = makeRoundedBox(0.056 * S, 0.003 * S, 0.052 * S, 0.0012 * S, 1, 2.4);
    const memoTop = makeMesh('sticky_note_top_sheet', memoTopGeo, matMemo);
    memoTop.position.set(memoX + 0.002 * S, L.yPlinthTop + 0.0165 * S, trayZ);
    memoTop.rotation.y = 0.08;
    animGroup.add(memoTop);
    memoTopGeo.dispose();
  }

  // Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.yPlinthTop + 0.012 * S, L.plinthCenterZ + L.baseD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.spineY + 0.018 * S, L.spineZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_calendar_body',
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