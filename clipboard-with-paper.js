// Asset: clipboard_with_paper | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Upright easel-backed detective/office clipboard with stacked paper sheets, checklist decal, hinged spring clip & side pen.

export const meta = {
  id: 'clipboard_with_paper',
  name: 'Clipboard with Paper',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'inspectable_document', 'customizable_colorway'],
  sceneTags: ['clipboard', 'paper', 'document', 'checklist', 'detective', 'office', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup anchor at clipboard center for handheld equipping or inspection',
    pen_slot: 'Side spring-loop holder for clipping a ballpoint pen or small stylus tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_masonite',
      options: ['warm_masonite', 'executive_walnut', 'clinical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.34,
      max: 0.48,
      step: 0.02
    },
    paperCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasPenAndLoop: {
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
      label: 'Classic Masonite Clipboard',
      values: { colorway: 'warm_masonite', accentColor: '', boardHeight: 0.40, paperCount: 3, hasPenAndLoop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Field Slate',
      values: { colorway: 'clinical_slate', accentColor: '', boardHeight: 0.34, paperCount: 1, hasPenAndLoop: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Case Dossier',
      values: { colorway: 'executive_walnut', accentColor: '', boardHeight: 0.48, paperCount: 4, hasPenAndLoop: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'UV Night Evidence Board',
      values: { colorway: 'clinical_slate', accentColor: '#00E5FF', boardHeight: 0.42, paperCount: 3, hasPenAndLoop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Walnut Bare Checklist',
      values: { colorway: 'executive_walnut', accentColor: '#FF9E2C', boardHeight: 0.44, paperCount: 2, hasPenAndLoop: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'detective_magnifying_glass',
    'brass_fountain_pen',
    'evidence_case_folder',
    'desk_bankers_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_masonite', 'executive_walnut', 'clinical_slate'], 'warm_masonite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardHeight = clamp(options.boardHeight, 0.34, 0.48, 0.40);
  const paperCount = clampInt(options.paperCount, 1, 4, 3);
  const hasPenAndLoop = options.hasPenAndLoop !== undefined ? Boolean(options.hasPenAndLoop) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardHeight, paperCount, hasPenAndLoop, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    warm_masonite:    { board: '#9C6B3F', clip: '#B8C4D0', darkMetal: '#3A414A', pen: '#2F6FD6', sticky: '#FFE066', glow: '#FF9E2C', paper: '#FFF6E5' },
    executive_walnut: { board: '#6E4726', clip: '#D4A24C', darkMetal: '#32363E', pen: '#C93B4B', sticky: '#FF9F68', glow: '#FF9E2C', paper: '#FFF4DE' },
    clinical_slate:   { board: '#525964', clip: '#C2CDD8', darkMetal: '#2B3038', pen: '#3B8C5A', sticky: '#8CE9FF', glow: '#00E5FF', paper: '#F7FAFC' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_masonite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardH = boardHeight * S;
  const boardW = boardH * 0.72;
  const boardD = 0.018 * S;
  const paperW = boardW * 0.84;
  const paperH = boardH * 0.78;
  const sheetThick = 0.0032 * S;
  const sheetStep = 0.0044 * S;
  const tiltRad = 0.20;
  const rBumper = 0.009 * S;
  const frameBaseY = boardD * 0.5 * Math.sin(tiltRad) + rBumper;
  const clipW = boardW * 0.44;
  const clipH = 0.056 * S;
  const clipY = boardH - 0.046 * S;
  const stackTopZ = boardD * 0.5 + 0.002 * S + paperCount * sheetStep;
  const rHinge = 0.0085 * S;
  const rRivet = 0.0075 * S;
  const rPen = 0.0095 * S;
  const penLen = boardH * 0.52;

  const L = strictLayout({
    S, boardH, boardW, boardD, paperW, paperH, sheetThick, sheetStep,
    tiltRad, rBumper, frameBaseY, clipW, clipH, clipY, stackTopZ,
    rHinge, rRivet, rPen, penLen, paperCount
  });

  const matBoard = makeMat('mat_clip_board', 'wood_natural', {
    color: pal.board, roughness: 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matPaper = makeMat('mat_clip_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSticky = makeMat('mat_clip_sticky', 'cloth_accent', {
    color: pal.sticky, roughness: 0.84, metalness: 0.0
  });
  const matClip = makeMat('mat_clip_metal', 'metal_hardware', {
    color: pal.clip, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_clip_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_clip_rubber', 'secondary_trim', {
    color: '#2E333B', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPen = makeMat('mat_clip_pen', 'secondary_trim', {
    color: pal.pen, roughness: 0.40, metalness: 0.06
  });
  const matGlow = makeMat('mat_clip_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_masonite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_clip_board) matByName.mat_clip_board.color.set(p.board);
    if (matByName.mat_clip_paper) matByName.mat_clip_paper.color.set(p.paper);
    if (matByName.mat_clip_sticky) matByName.mat_clip_sticky.color.set(p.sticky);
    if (matByName.mat_clip_metal) matByName.mat_clip_metal.color.set(p.clip);
    if (matByName.mat_clip_dark_metal) matByName.mat_clip_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_clip_pen) matByName.mat_clip_pen.color.set(p.pen);
    if (matByName.mat_clip_glow) {
      matByName.mat_clip_glow.color.set(g);
      setDayEmissive(matByName.mat_clip_glow, g, 0.18);
      setNightEmissive(matByName.mat_clip_glow, g, 1.35);
    }
  });

  const boardFrame = makeGroup('clipboard_tilt_frame');
  boardFrame.position.set(0, L.frameBaseY, 0);
  boardFrame.rotation.x = -L.tiltRad;
  animGroup.add(boardFrame);

  // Primary board body
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.014 * S, 2, 2.35);
  const boardMesh = markNamedPart(makeMesh('clipboard_board', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardH * 0.5, 0);
  boardFrame.add(boardMesh);
  boardGeo.dispose();

  // Bottom rubberized bumper strip
  const bumperGeo = makeRoundedBox(L.boardW * 0.82, L.rBumper * 1.4, L.boardD + 0.006 * S, 0.005 * S, 2, 2.4);
  const bumperMesh = makeMesh('clipboard_bottom_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, 0.002 * S, 0);
  boardFrame.add(bumperMesh);
  bumperGeo.dispose();

  // 4 metallic corner guards
  const cornerPts = [
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.011 * S],
    [0.011 * S, 0.011 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.boardD + 0.006 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (const [sx, sy, tag, rz] of [
    [-1, -1, 'bl', 0],
    [1, -1, 'br', Math.PI * 0.5],
    [1, 1, 'tr', Math.PI],
    [-1, 1, 'tl', -Math.PI * 0.5]
  ]) {
    const guard = makeMesh(`clipboard_corner_${tag}`, cornerGeo, matClip);
    guard.position.set(
      sx * (L.boardW * 0.5 - 0.002 * S),
      sy > 0 ? L.boardH + 0.002 * S : -0.002 * S,
      0
    );
    guard.rotation.z = rz;
    boardFrame.add(guard);
  }
  cornerGeo.dispose();

  // Stacked paper sheets
  const sheetGeo = makeRoundedBox(L.paperW, L.paperH, L.sheetThick, 0.0012 * S, 1, 2.8);
  let topSheetMesh = null;
  const paperCenterY = L.boardH * 0.455;
  for (let i = 0; i < L.paperCount; i++) {
    const isTop = i === L.paperCount - 1;
    const sheet = makeMesh(`paper_sheet_${i + 1}`, sheetGeo, matPaper);
    const zSheet = L.boardD * 0.5 + 0.002 * S + i * L.sheetStep + L.sheetThick * 0.5;
    const microRot = isTop ? 0 : (rand() - 0.5) * 0.055;
    const microX = isTop ? 0 : (rand() - 0.5) * 0.008 * S;
    sheet.position.set(microX, paperCenterY, zSheet);
    sheet.rotation.z = microRot;
    boardFrame.add(sheet);
    if (isTop) {
      topSheetMesh = markNamedPart(sheet);
    }
  }
  sheetGeo.dispose();

  // Checklist / Case-File 512x512 Canvas Decal on top paper sheet
  const matChecklistDecal = makeCanvasDecal('mat_paper_checklist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);

    // Header band
    ctx2d.fillStyle = '#2B3A4E';
    ctx2d.fillRect(28, 28, w - 56, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CASE CHECKLIST', 46, 59, w - 120);

    // Accent badge on header right
    ctx2d.fillStyle = '#D94848';
    ctx2d.fillRect(w - 116, 40, 72, 38);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('#042', w - 80, 59, 64);

    // Ruled checklist rows
    const rowY = [132, 192, 252, 312, 372];
    const items = ['Inspect lock', 'Log witness', 'Check keycard', 'Verify seal', 'Archive file'];
    const checked = [true, true, true, false, false];
    ctx2d.textAlign = 'left';
    for (let i = 0; i < rowY.length; i++) {
      const ry = rowY[i];
      ctx2d.strokeStyle = '#4A5568';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(42, ry - 16, 32, 32);

      if (checked[i]) {
        ctx2d.strokeStyle = '#2E8B57';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(47, ry + 1);
        ctx2d.lineTo(56, ry + 10);
        ctx2d.lineTo(72, ry - 11);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#2D3748';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(items[i], 92, ry + 1, w - 140);

      ctx2d.strokeStyle = '#CBD5E0';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(42, ry + 28);
      ctx2d.lineTo(w - 42, ry + 28);
      ctx2d.stroke();
    }

    // Bottom signature block & red approval stamp
    ctx2d.strokeStyle = '#718096';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(42, 456);
    ctx2d.lineTo(260, 456);
    ctx2d.stroke();
    ctx2d.fillStyle = '#718096';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('SIGN / DATE', 44, 478, 180);

    ctx2d.save();
    ctx2d.translate(w - 112, 444);
    ctx2d.rotate(-0.14);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(-68, -24, 136, 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VERIFIED', 0, 2, 122);
    ctx2d.restore();
  }, {
    width: 512, height: 512, roughness: 0.86, metalness: 0.0,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });

  if (topSheetMesh) {
    mountSurfaceDecal('paper_checklist_decal', topSheetMesh, matChecklistDecal, [L.paperW * 0.90, L.paperH * 0.82], {
      face: '+z',
      offsetUV: [0, -0.014 * S],
      surfaceOffset: 0.0042 * S,
      parent: boardFrame
    });
  }

  // Sticky note tab peeking from lower-right edge when paperCount >= 2
  if (L.paperCount >= 2) {
    const stickyGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.0024 * S, 0.001 * S, 1, 2.8);
    const stickyMesh = markNamedPart(makeMesh('paper_sticky_note', stickyGeo, matSticky));
    stickyMesh.position.set(
      L.paperW * 0.44,
      paperCenterY - L.paperH * 0.34,
      L.stackTopZ + 0.006 * S
    );
    stickyMesh.rotation.set(0.06, -0.04, -0.09);
    boardFrame.add(stickyMesh);
    stickyGeo.dispose();
  }

  // Spring-loaded metal clip base plate + rivets + hanging ring
  const basePlatePts = [
    [-L.clipW * 0.5, -L.clipH * 0.42],
    [L.clipW * 0.5, -L.clipH * 0.42],
    [L.clipW * 0.44, L.clipH * 0.46],
    [L.clipW * 0.16, L.clipH * 0.58],
    [-L.clipW * 0.16, L.clipH * 0.58],
    [-L.clipW * 0.44, L.clipH * 0.46]
  ];
  const basePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePlatePts, 0.008 * S, 0.0022 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const clipBasePlate = markNamedPart(makeMesh('clip_base_plate', basePlateGeo, matClip));
  clipBasePlate.position.set(0, L.clipY, L.stackTopZ + 0.005 * S);
  boardFrame.add(clipBasePlate);
  basePlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 10, 8);
  for (const [sx, tag] of [[-1, 'l'], [1, 'r']]) {
    const frontRivet = makeMesh(`clip_rivet_${tag}`, rivetGeo, matDarkMetal);
    frontRivet.scale.set(1.0, 1.0, 0.55);
    frontRivet.position.set(sx * L.clipW * 0.33, L.clipY - L.clipH * 0.12, L.stackTopZ + 0.010 * S);
    boardFrame.add(frontRivet);

    const rearRivet = makeMesh(`rear_rivet_${tag}`, rivetGeo, matDarkMetal);
    rearRivet.scale.set(1.15, 1.15, 0.45);
    rearRivet.position.set(sx * L.clipW * 0.33, L.clipY - L.clipH * 0.12, -L.boardD * 0.5 - 0.002 * S);
    boardFrame.add(rearRivet);
  }
  rivetGeo.dispose();

  // Top retractable hanging loop
  const hangRingGeo = new THREE.TorusGeometry(0.018 * S, 0.0042 * S, 8, 16);
  const hangRing = markNamedPart(makeMesh('clip_hang_ring', hangRingGeo, matClip));
  hangRing.position.set(0, L.boardH + 0.008 * S, 0);
  boardFrame.add(hangRing);
  hangRingGeo.dispose();

  // Hinge barrel & coil spring
  const hingeY = L.clipY + 0.004 * S;
  const hingeZ = L.stackTopZ + 0.017 * S;
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.clipW * 0.38], [L.rHinge, -L.clipW * 0.38],
    [L.rHinge * 1.12, -L.clipW * 0.24], [L.rHinge * 1.12, L.clipW * 0.24],
    [L.rHinge, L.clipW * 0.38], [0, L.clipW * 0.38]
  ], 14));
  const barrelMesh = makeMesh('clip_hinge_barrel', barrelGeo, matDarkMetal);
  barrelMesh.rotation.z = Math.PI * 0.5;
  barrelMesh.position.set(0, hingeY, hingeZ);
  boardFrame.add(barrelMesh);
  barrelGeo.dispose();

  // Articulated spring-clip jaw pivot (Zeroed Rest Pose)
  const clipPivot = markNamedPart(mountPivotAtLocal('clip_pivot', boardFrame, [0, hingeY, hingeZ], {
    role: 'clip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 0] }
  }));

  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.88, 0.036 * S, 0.007 * S, 0.0025 * S, 2, 2.5));
  const jawMesh = markNamedPart(makeMesh('clip_jaw_plate', jawGeo, matClip));
  jawMesh.position.set(0, -0.018 * S, 0.003 * S);
  jawMesh.rotation.x = 0.16;
  clipPivot.add(jawMesh);
  jawGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clipW * 0.44, 0.026 * S, 0.007 * S, 0.0025 * S, 2, 2.5));
  const thumbTab = makeMesh('clip_thumb_lever', thumbTabGeo, matClip);
  thumbTab.position.set(0, 0.015 * S, 0.005 * S);
  thumbTab.rotation.x = -0.34;
  clipPivot.add(thumbTab);
  thumbTabGeo.dispose();

  const jawGripGeo = makeRoundedBox(L.clipW * 0.90, 0.010 * S, 0.009 * S, 0.003 * S, 1, 2.6);
  const jawGrip = makeMesh('clip_jaw_rubber_bar', jawGripGeo, matRubber);
  jawGrip.position.set(0, -0.035 * S, -0.003 * S);
  clipPivot.add(jawGrip);
  jawGripGeo.dispose();

  // Status accent pip on clip jaw (glows softly in nightMode)
  const pipGeo = makeRoundedBox(L.clipW * 0.24, 0.006 * S, 0.005 * S, 0.002 * S, 1, 2.6);
  const pipMesh = makeMesh('clip_status_pip', pipGeo, matGlow, false);
  pipMesh.position.set(0, -0.015 * S, 0.008 * S);
  clipPivot.add(pipMesh);
  pipGeo.dispose();

  // Side pen loop + sculpted ballpoint pen
  if (hasPenAndLoop) {
    const penX = L.boardW * 0.5 + L.rPen * 1.45;
    const penY = L.boardH * 0.56;
    const penZ = 0.006 * S;

    const loopBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.8));
    const loopBase = makeMesh('pen_loop_bracket', loopBaseGeo, matClip);
    loopBase.position.set(L.boardW * 0.5 + 0.002 * S, penY, penZ);
    boardFrame.add(loopBase);
    loopBaseGeo.dispose();

    const loopRingGeo = new THREE.TorusGeometry(L.rPen * 1.18, 0.0034 * S, 8, 16);
    const loopRing = makeMesh('pen_loop_collar', loopRingGeo, matClip);
    loopRing.rotation.x = Math.PI * 0.5;
    loopRing.position.set(penX, penY, penZ);
    boardFrame.add(loopRing);
    loopRingGeo.dispose();

    const penGroup = makeGroup('clipboard_pen_assembly');
    penGroup.position.set(penX, penY, penZ);
    boardFrame.add(penGroup);

    const barrelGeo = makeLatheProfile([
      [0, -L.penLen * 0.36], [L.rPen * 0.78, -L.penLen * 0.36],
      [L.rPen, -L.penLen * 0.16], [L.rPen, L.penLen * 0.42],
      [L.rPen * 0.84, L.penLen * 0.46], [0, L.penLen * 0.46]
    ], 14);
    penGroup.add(markNamedPart(makeMesh('pen_barrel', barrelGeo, matPen)));
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -L.penLen * 0.34], [L.rPen * 1.06, -L.penLen * 0.34],
      [L.rPen * 1.06, -L.penLen * 0.10], [0, -L.penLen * 0.10]
    ], 14);
    penGroup.add(makeMesh('pen_rubber_grip', gripGeo, matRubber));
    gripGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, -L.penLen * 0.50], [L.rPen * 0.18, -L.penLen * 0.48],
      [L.rPen * 0.78, -L.penLen * 0.35], [0, -L.penLen * 0.35]
    ], 12);
    penGroup.add(makeMesh('pen_metal_tip', tipGeo, matClip));
    tipGeo.dispose();

    const clickerGeo = makeLatheProfile([
      [0, L.penLen * 0.45], [L.rPen * 0.62, L.penLen * 0.45],
      [L.rPen * 0.58, L.penLen * 0.54], [0, L.penLen * 0.55]
    ], 12);
    penGroup.add(makeMesh('pen_clicker_cap', clickerGeo, matClip));
    clickerGeo.dispose();

    const penGlowRingGeo = makeLatheProfile([
      [0, L.penLen * 0.36], [L.rPen * 1.06, L.penLen * 0.36],
      [L.rPen * 1.06, L.penLen * 0.41], [0, L.penLen * 0.41]
    ], 12);
    penGroup.add(makeMesh('pen_accent_ring', penGlowRingGeo, matGlow, false));
    penGlowRingGeo.dispose();

    const pocketClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.005 * S, L.penLen * 0.28, 0.005 * S, 0.0015 * S, 1, 2.8));
    const pocketClip = makeMesh('pen_pocket_clip', pocketClipGeo, matClip);
    pocketClip.position.set(L.rPen + 0.003 * S, L.penLen * 0.24, 0);
    penGroup.add(pocketClip);
    pocketClipGeo.dispose();
  }

  // Back-3/4 Polish: Recessed property plate + decal + A-frame easel kickstand touching y = 0
  const backPlateGeo = makeRecessedPanel(L.boardW * 0.54, 0.054 * S, 0.008 * S, 0.008 * S, 0.004 * S, 0.002 * S, { upAxis: '-z' });
  const backPlate = markNamedPart(makeMesh('clipboard_rear_plate', backPlateGeo, matDarkMetal));
  backPlate.position.set(0, L.boardH * 0.68, -L.boardD * 0.5 - 0.002 * S);
  boardFrame.add(backPlate);
  backPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_property_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DEPT-042 // SPEC', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('clipboard_rear_tag', backPlate, matRearDecal, [L.boardW * 0.42, 0.032 * S], {
    face: '-z',
    surfaceOffset: 0.0042 * S,
    parent: boardFrame
  });

  // Rear A-frame easel kickstand computed in animGroup space so feet rest flush at y = 0
  const kickTopLocalY = L.boardH * 0.44;
  const kickTopLocalZ = -L.boardD * 0.5;
  const kickTopWorldY = L.frameBaseY + kickTopLocalY * Math.cos(L.tiltRad) + kickTopLocalZ * Math.sin(L.tiltRad);
  const kickTopWorldZ = -kickTopLocalY * Math.sin(L.tiltRad) + kickTopLocalZ * Math.cos(L.tiltRad);
  const kickFootZ = -L.boardH * 0.34;
  const kickHalfW = L.boardW * 0.28;
  const rKick = 0.0055 * S;
  const kickFootY = rKick * 1.4;

  const hingeLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const kickFootGeo = makeRoundedBox(0.026 * S, kickFootY * 2, 0.028 * S, 0.005 * S, 2, 2.5);
  for (const [sx, tag] of [[-1, 'l'], [1, 'r']]) {
    const lug = makeMesh(`kickstand_hinge_${tag}`, hingeLugGeo, matDarkMetal);
    lug.position.set(sx * kickHalfW, kickTopLocalY, -L.boardD * 0.5 - 0.004 * S);
    boardFrame.add(lug);

    makeStrutBetween(
      `kickstand_leg_${tag}`,
      [sx * kickHalfW, kickTopWorldY, kickTopWorldZ + 0.004 * S],
      [sx * (kickHalfW * 1.08), kickFootY, kickFootZ],
      rKick,
      matClip,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );

    const foot = makeMesh(`kickstand_foot_${tag}`, kickFootGeo, matRubber);
    foot.position.set(sx * (kickHalfW * 1.08), kickFootY, kickFootZ);
    animGroup.add(foot);
  }
  hingeLugGeo.dispose();
  kickFootGeo.dispose();

  makeStrutBetween(
    'kickstand_crossbar',
    [-kickHalfW * 1.04, kickFootY + 0.048 * S, kickFootZ + 0.036 * S],
    [kickHalfW * 1.04, kickFootY + 0.048 * S, kickFootZ + 0.036 * S],
    rKick * 0.85,
    matClip,
    { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
  );

  // Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.boardH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('pen_slot', boardFrame, [L.boardW * 0.5 + L.rPen * 1.45, L.boardH * 0.56, 0.006 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_clipboard_main',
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