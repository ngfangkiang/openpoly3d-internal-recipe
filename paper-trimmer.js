// Asset: paper_trimmer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'paper_trimmer',
  name: 'Guillotine Paper Trimmer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'articulated_lever', 'sliding_guide', 'customizable_colorway'],
  sceneTags: ['office', 'studio', 'craft', 'stationery', 'retro', 'trimmer', 'cutter', 'desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cutting bed paper alignment zone beside the lower shear rail',
    top_stack: 'Exposed left cutting deck for stacking stationery or small desk props',
    slot_1: 'Ergonomic blade lever handle grip point for hand or status attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_oak',
      options: ['studio_oak', 'vintage_sage', 'pro_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    trimmerKit: {
      type: 'select',
      group: 'structure',
      default: 'full_guard_paper',
      options: ['full_guard_paper', 'guard_only', 'bare_bed']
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Oak Trimmer',
      values: { colorway: 'studio_oak', accentColor: '', boardWidth: 0.42, trimmerKit: 'full_guard_paper', openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Workshop',
      values: { colorway: 'vintage_sage', accentColor: '', boardWidth: 0.34, trimmerKit: 'bare_bed', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Pro Printshop',
      values: { colorway: 'pro_graphite', accentColor: '', boardWidth: 0.56, trimmerKit: 'full_guard_paper', openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Laser-Guide Night Bench',
      values: { colorway: 'pro_graphite', accentColor: '#00E5FF', boardWidth: 0.44, trimmerKit: 'guard_only', openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Sage Open Guard',
      values: { colorway: 'vintage_sage', accentColor: '#FF6B35', boardWidth: 0.50, trimmerKit: 'guard_only', openAmount: 0.90, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_desk_stapler',
    'analog_typewriter',
    'mechanical_pencil_sharpener',
    'rotary_dial_phone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_oak', 'vintage_sage', 'pro_graphite'], 'studio_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.34, 0.56, 0.42);
  const trimmerKit = pick(options.trimmerKit, ['full_guard_paper', 'guard_only', 'bare_bed'], 'full_guard_paper');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, trimmerKit, openAmount, nightMode, scale: scaleVal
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
    studio_oak:   { board: '#B27A48', iron: '#383F4A', steel: '#C8D2DC', brass: '#D4A24C', grip: '#C93B4B', led: '#FF9E2C', gridBg: '#C48D5A', gridInk: '#3A2616' },
    vintage_sage: { board: '#4E6E62', iron: '#2F3836', steel: '#C2CDD6', brass: '#D8A955', grip: '#D96B27', led: '#FF9E2C', gridBg: '#5B7D70', gridInk: '#EDF3EE' },
    pro_graphite: { board: '#39404A', iron: '#242930', steel: '#CFD8E2', brass: '#B8C2CC', grip: '#2F7CF6', led: '#00E5FF', gridBg: '#414954', gridInk: '#E3ECF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_oak;
  const gripHex = resolveHex(accentColor, pal.grip);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = 0.46 * S;
  const boardH = 0.036 * S;
  const footH = 0.014 * S;
  const boardCenterY = footH + boardH * 0.5;
  const boardTopY = footH + boardH;
  const shearX = boardW * 0.5;
  const bladePlaneX = shearX + 0.010 * S;
  const hingeZ = -boardD * 0.5 + 0.028 * S;
  const hingeY = boardTopY + 0.020 * S;
  const bladeLen = boardD + 0.048 * S;
  const railH = 0.020 * S;
  const railD = 0.032 * S;
  const railZ = -boardD * 0.5 + railD * 0.5 + 0.008 * S;
  const guideSlideRange = boardW * 0.46;
  const hasSafetyGuard = trimmerKit === 'full_guard_paper' || trimmerKit === 'guard_only';
  const hasPaperStack = trimmerKit === 'full_guard_paper';
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, boardCenterY, boardTopY,
    shearX, bladePlaneX, hingeZ, hingeY, bladeLen,
    railH, railD, railZ, guideSlideRange, hasSafetyGuard, hasPaperStack, smoothK
  });

  const matBoard = makeMat('mat_trimmer_board', 'wood_natural', {
    color: pal.board,
    roughness: colorway === 'studio_oak' ? 0.72 : 0.62,
    metalness: colorway === 'studio_oak' ? 0.02 : 0.08,
    microKind: colorway === 'studio_oak' ? 'wood' : 'panel_lines'
  });
  const matRubber = makeMat('mat_trimmer_rubber', 'secondary_trim', {
    color: '#252A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_trimmer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matIron = makeMat('mat_trimmer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_trimmer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_trimmer_grip', 'primary_surface', {
    color: gripHex, roughness: 0.44, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matPaper = makeMat('mat_trimmer_paper', 'cloth_accent', {
    color: '#F5EFE3', roughness: 0.84, metalness: 0.0
  });
  const matGuard = makeMat('mat_trimmer_guard', 'glass_clear', {
    color: '#BCE6FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_trimmer_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_oak;
    const gHex = rHex(applied.accentColor, p.grip);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_trimmer_board) matByName.mat_trimmer_board.color.set(p.board);
    if (matByName.mat_trimmer_iron) matByName.mat_trimmer_iron.color.set(p.iron);
    if (matByName.mat_trimmer_steel) matByName.mat_trimmer_steel.color.set(p.steel);
    if (matByName.mat_trimmer_brass) matByName.mat_trimmer_brass.color.set(p.brass);
    if (matByName.mat_trimmer_grip) matByName.mat_trimmer_grip.color.set(gHex);
    if (matByName.mat_trimmer_led) {
      matByName.mat_trimmer_led.color.set(lHex);
      setDayEmissive(matByName.mat_trimmer_led, lHex, 0.16);
      setNightEmissive(matByName.mat_trimmer_led, lHex, 1.45);
    }
  });

  // 1. Primary Base Deck & Rubber Feet
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, 2, L.smoothK);
  const boardMesh = markNamedPart(makeMesh('trimmer_board', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const rFootBot = 0.022 * S;
  const rFootTop = 0.017 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot, 0.005 * S],
    [rFootTop, L.footH], [rFootTop, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`trimmer_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.5 - 0.044 * S), 0, sz * (L.boardD * 0.5 - 0.044 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Precision Grid Decal on Exposed Left-Center Cutting Bed (Zero Occlusion)
  const matGridDecal = makeCanvasDecal('mat_trimmer_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.gridBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.gridInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.globalAlpha = 0.65;
    ctx2d.lineWidth = 2;
    const cols = 8;
    const rows = 10;
    for (let i = 1; i < cols; i++) {
      const gx = 10 + ((w - 20) * i) / cols;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 10);
      ctx2d.lineTo(gx, h - 10);
      ctx2d.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const gy = 10 + ((h - 20) * j) / rows;
      ctx2d.beginPath();
      ctx2d.moveTo(10, gy);
      ctx2d.lineTo(w - 10, gy);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([8, 6]);
    ctx2d.beginPath();
    ctx2d.moveTo(w - 14, 14);
    ctx2d.lineTo(28, h * 0.62);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.globalAlpha = 0.92;
    ctx2d.fillStyle = pal.gridInk;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('A4 / B5', 22, 48, w - 44);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CM / INCH', 22, h - 24, w - 44);
  }, { width: 256, height: 320, roughness: 0.62, metalness: 0.04 });

  const gridW = L.hasPaperStack ? L.boardW * 0.42 : L.boardW * 0.78;
  const gridOffsetX = L.hasPaperStack ? -L.boardW * 0.23 : -L.boardW * 0.04;
  mountSurfaceDecal('trimmer_grid_decal', boardMesh, matGridDecal, [gridW, L.boardD * 0.74], {
    face: '+y',
    offsetUV: [gridOffsetX, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Secondary Structural Hardware (Lower Shear Rail, Side/Front/Rear Trim)
  const lowerBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.015 * S, L.boardD - 0.016 * S, 0.003 * S, 1, 2.8));
  const lowerBlade = markNamedPart(makeMesh('trimmer_lower_blade', lowerBladeGeo, matSteel));
  lowerBlade.position.set(L.shearX - 0.002 * S, L.boardTopY - 0.003 * S, 0);
  animGroup.add(lowerBlade);
  lowerBladeGeo.dispose();

  const rScrew = 0.0045 * S;
  const screwGeo = new THREE.CylinderGeometry(rScrew, rScrew, 0.005 * S, 8);
  for (let i = 0; i < 4; i++) {
    const sz = -L.boardD * 0.36 + (L.boardD * 0.72 * i) / 3;
    const sc = makeMesh(`shear_screw_${i + 1}`, screwGeo, matBrass);
    sc.position.set(L.shearX - 0.004 * S, L.boardTopY + 0.004 * S, sz);
    animGroup.add(sc);
  }
  screwGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.56, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const frontLip = makeMesh('trimmer_front_lip', frontLipGeo, matRubber);
  frontLip.position.set(-0.02 * S, L.boardCenterY - 0.003 * S, L.boardD * 0.5 + 0.005 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const leftTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.boardH * 0.62, L.boardD * 0.84, 0.003 * S, 1, 2.6));
  const leftTrim = makeMesh('trimmer_left_trim', leftTrimGeo, matIron);
  leftTrim.position.set(-L.boardW * 0.5 - 0.002 * S, L.boardCenterY, 0);
  animGroup.add(leftTrim);
  leftTrimGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.36, L.boardH * 0.56, 0.010 * S, 0.0025 * S, 1, 2.8));
  const rearPlate = makeMesh('trimmer_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(-L.boardW * 0.14, L.boardCenterY, -L.boardD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBumperGeo = makeRoundedBox(L.boardW * 0.24, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const rearBumper = makeMesh('trimmer_rear_bumper', rearBumperGeo, matRubber);
  rearBumper.position.set(L.boardW * 0.20, L.boardCenterY - 0.004 * S, -L.boardD * 0.5 - 0.004 * S);
  animGroup.add(rearBumper);
  rearBumperGeo.dispose();

  // 3. Top Alignment Ruler Bar + Sliding Paper Guide (prismatic_slide)
  const rulerW = L.boardW - 0.036 * S;
  const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(rulerW, L.railH, L.railD, 0.004 * S, 1, 2.6));
  const rulerBar = markNamedPart(makeMesh('trimmer_ruler_bar', rulerGeo, matSteel));
  rulerBar.position.set(-0.012 * S, L.boardTopY + L.railH * 0.5 - 0.004 * S, L.railZ);
  animGroup.add(rulerBar);
  rulerGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_trimmer_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232A32';
    for (let i = 0; i <= 24; i++) {
      const tx = 16 + ((w - 32) * i) / 24;
      const major = i % 4 === 0;
      ctx2d.fillRect(tx - 1, h - (major ? 44 : 24), major ? 3 : 2, major ? 44 : 24);
    }
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('0   5   10   15   20   25   30 CM', 20, 34, w - 40);
  }, { width: 512, height: 96, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('trimmer_ruler_decal', rulerBar, matRulerDecal, [rulerW * 0.88, L.railD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rulerBoltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.007 * S, 6);
  for (const [tag, bx] of [['l', -L.boardW * 0.5 + 0.022 * S], ['r', L.shearX - 0.044 * S]]) {
    const rb = makeMesh(`ruler_bolt_${tag}`, rulerBoltGeo, matBrass);
    rb.position.set(bx, L.boardTopY + L.railH - 0.002 * S, L.railZ);
    animGroup.add(rb);
  }
  rulerBoltGeo.dispose();

  const guidePivot = markNamedPart(mountPivotAtLocal('guide_slide_pivot', animGroup, [L.boardW * 0.04, L.boardTopY + L.railH * 0.5, L.railZ], {
    role: 'paper_guide_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.guideSlideRange, 0.04 * S] },
    defaultOpenRatio: 0
  }));
  const guideOffset = makeOffsetGroup(guidePivot, 'guide_slide_offset', { pos: [0, 0, 0] });

  const guideSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.railH + 0.010 * S, L.railD + 0.012 * S, 0.004 * S, 1, 2.5));
  const guideSaddle = makeMesh('guide_saddle', guideSaddleGeo, matIron);
  guideSaddle.position.set(0, 0.002 * S, 0);
  guideOffset.add(guideSaddle);
  guideSaddleGeo.dispose();

  const rKnob = 0.012 * S;
  const thumbGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.010 * S],
    [rKnob, 0.012 * S], [rKnob, 0.024 * S], [rKnob * 0.78, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const thumbKnob = makeMesh('guide_thumbscrew', thumbGeo, matBrass);
  thumbKnob.position.set(0, L.railH * 0.5 + 0.004 * S, 0);
  guideOffset.add(thumbKnob);
  thumbGeo.dispose();

  const guideFenceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.014 * S, L.boardD * 0.58, 0.0025 * S, 1, 2.6));
  const guideFence = makeMesh('guide_fence', guideFenceGeo, matIron);
  guideFence.position.set(0, -L.railH * 0.5 + 0.008 * S, L.boardD * 0.29 + L.railD * 0.42);
  guideOffset.add(guideFence);
  guideFenceGeo.dispose();

  // 4. Cut-Line LED Alignment Module (Localized <= 10% Night Accent)
  const ledPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  const ledPod = makeMesh('led_housing', ledPodGeo, matIron);
  ledPod.position.set(L.shearX - 0.032 * S, L.boardTopY + L.railH + 0.005 * S, L.railZ);
  animGroup.add(ledPod);
  ledPodGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  const ledLens = makeMesh('led_emitter', ledLensGeo, matLed, false);
  ledLens.position.set(L.shearX - 0.032 * S, L.boardTopY + L.railH + 0.006 * S, L.railZ + 0.016 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const cutMarkerGeo = makeRoundedBox(0.006 * S, 0.005 * S, 0.024 * S, 0.0015 * S, 1, 2.4);
  const cutMarker = makeMesh('led_front_marker', cutMarkerGeo, matLed, false);
  cutMarker.position.set(L.shearX - 0.006 * S, L.boardTopY + 0.006 * S, L.boardD * 0.5 - 0.020 * S);
  animGroup.add(cutMarker);
  cutMarkerGeo.dispose();

  // 5. Optional Structure Kit: Acrylic Safety Finger Guard & Paper Stack
  if (L.hasSafetyGuard) {
    const guardPts = [
      [-0.028 * S, 0], [0.004 * S, 0], [0.004 * S, 0.044 * S],
      [-0.002 * S, 0.044 * S], [-0.002 * S, 0.007 * S], [-0.028 * S, 0.007 * S]
    ];
    const guardGeo = makeBeveledExtrude(guardPts, L.boardD * 0.78, 0.0015 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    });
    const guardMesh = markNamedPart(makeMesh('safety_guard_shield', guardGeo, matGuard, false));
    guardMesh.position.set(L.shearX - 0.016 * S, L.boardTopY + 0.010 * S, 0.018 * S);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.003 * S, 1, 2.6));
    for (const [tag, bz] of [['f', L.boardD * 0.37], ['r', -L.boardD * 0.33]]) {
      const br = makeMesh(`guard_bracket_${tag}`, bracketGeo, matIron);
      br.position.set(L.shearX - 0.036 * S, L.boardTopY + 0.006 * S, bz);
      animGroup.add(br);
    }
    bracketGeo.dispose();
  }

  if (L.hasPaperStack) {
    const stackW = L.boardW * 0.36;
    const stackH = 0.010 * S;
    const stackD = L.boardD * 0.64;
    const stackGeo = makeRoundedBox(stackW, stackH, stackD, 0.0015 * S, 1, 3.0);
    const stackMesh = markNamedPart(makeMesh('paper_stack', stackGeo, matPaper));
    stackMesh.position.set(L.boardW * 0.25, L.boardTopY + stackH * 0.5 - 0.001 * S, 0.026 * S);
    animGroup.add(stackMesh);
    stackGeo.dispose();

    const offcutGeo = makeRoundedBox(0.026 * S, 0.004 * S, stackD * 0.92, 0.001 * S, 1, 2.8);
    const offcutMesh = makeMesh('paper_offcut', offcutGeo, matPaper);
    offcutMesh.position.set(L.shearX + 0.044 * S, 0.002 * S, 0.030 * S);
    offcutMesh.rotation.y = 0.06;
    animGroup.add(offcutMesh);
    offcutGeo.dispose();
  }

  // 6. Rear Hinge Clevis, Front Lock Latch & Articulated Guillotine Blade Arm (lever_pivot)
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  const clevisMesh = markNamedPart(makeMesh('hinge_clevis_base', clevisGeo, matIron));
  clevisMesh.position.set(L.shearX - 0.006 * S, L.boardTopY + 0.012 * S, L.hingeZ);
  animGroup.add(clevisMesh);
  clevisGeo.dispose();

  const rSpring = 0.015 * S;
  const springGeo = makeLatheProfile([
    [0, -0.014 * S], [rSpring, -0.014 * S], [rSpring, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const springDrum = makeMesh('hinge_spring_drum', springGeo, matSteel);
  springDrum.rotation.z = -Math.PI * 0.5;
  springDrum.position.set(L.bladePlaneX + 0.006 * S, L.hingeY, L.hingeZ);
  animGroup.add(springDrum);
  springGeo.dispose();

  const rPivotBolt = 0.010 * S;
  const pivotBoltGeo = makeLatheProfile([
    [0, -0.018 * S], [rPivotBolt, -0.018 * S], [rPivotBolt, 0.022 * S],
    [rPivotBolt * 0.72, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const pivotBolt = makeMesh('hinge_pivot_bolt', pivotBoltGeo, matBrass);
  pivotBolt.rotation.z = -Math.PI * 0.5;
  pivotBolt.position.set(L.bladePlaneX + 0.008 * S, L.hingeY, L.hingeZ);
  animGroup.add(pivotBolt);
  pivotBoltGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.014 * S, 0.003 * S, 1, 2.5));
  const latchMesh = makeMesh('blade_lock_latch', latchGeo, matBrass);
  latchMesh.position.set(L.shearX + 0.006 * S, L.boardCenterY + 0.008 * S, L.boardD * 0.5 - 0.016 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bladePlaneX, L.hingeY, L.hingeZ], {
    role: 'blade_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  // Sculpted Curved Guillotine Steel Blade (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u -> +Z)
  const bladeEndU = L.bladeLen * 0.88;
  const bladePts = [
    [-0.020 * S, -0.012 * S],
    [bladeEndU * 0.28, -0.022 * S],
    [bladeEndU * 0.68, -0.018 * S],
    [bladeEndU, -0.006 * S],
    [bladeEndU + 0.012 * S, 0.016 * S],
    [bladeEndU * 0.50, 0.022 * S],
    [-0.020 * S, 0.018 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.005 * S, 0.0012 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('guillotine_blade', bladeGeo, matSteel));
  leverOffset.add(bladeMesh);
  bladeGeo.dispose();

  const spineLen = bladeEndU + 0.024 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, spineLen, 0.003 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('blade_spine_bar', spineGeo, matIron));
  spineMesh.position.set(0.002 * S, 0.020 * S, spineLen * 0.5 - 0.016 * S);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  const bBoltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.016 * S, 8);
  for (let i = 0; i < 3; i++) {
    const bz = bladeEndU * (0.24 + i * 0.28);
    const bb = makeMesh(`blade_bolt_${i + 1}`, bBoltGeo, matBrass);
    bb.rotation.z = Math.PI * 0.5;
    bb.position.set(0.002 * S, 0.018 * S, bz);
    leverOffset.add(bb);
  }
  bBoltGeo.dispose();

  // Gooseneck Handle Tang + Ergonomic Contoured Handle Grip
  const neckPts = [
    [0.002 * S, 0.016 * S, bladeEndU - 0.006 * S],
    [0.002 * S, 0.024 * S, bladeEndU + 0.024 * S],
    [0.002 * S, 0.032 * S, bladeEndU + 0.052 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.008 * S, 0.0075 * S, 0.009 * S], 10, 10, { capEnds: true });
  const neckMesh = makeMesh('handle_neck', neckGeo, matSteel);
  leverOffset.add(neckMesh);
  neckGeo.dispose();

  const gripLen = 0.115 * S;
  const gripStartZ = bladeEndU + 0.048 * S;
  const gripGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.017 * S, 0.014 * S],
    [0.021 * S, 0.044 * S], [0.019 * S, 0.082 * S],
    [0.016 * S, gripLen - 0.012 * S], [0.011 * S, gripLen], [0, gripLen]
  ], 16);
  const gripMesh = markNamedPart(makeMesh('handle_grip', gripGeo, matGrip));
  gripMesh.rotation.x = Math.PI * 0.5;
  gripMesh.position.set(0.002 * S, 0.032 * S, gripStartZ);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const ferrule = makeMesh('handle_ferrule', ferruleGeo, matBrass);
  ferrule.rotation.x = Math.PI * 0.5;
  ferrule.position.set(0.002 * S, 0.032 * S, gripStartZ - 0.006 * S);
  leverOffset.add(ferrule);
  ferruleGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.011 * S, 0.010 * S], [0.006 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const endCap = makeMesh('handle_endcap', endCapGeo, matBrass);
  endCap.rotation.x = Math.PI * 0.5;
  endCap.position.set(0.002 * S, 0.032 * S, gripStartZ + gripLen - 0.004 * S);
  leverOffset.add(endCap);
  endCapGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.boardW * 0.20, L.boardTopY + 0.004 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [-L.boardW * 0.20, L.boardTopY + 0.004 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverOffset, [0.002 * S, 0.032 * S, gripStartZ + gripLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([boardMesh, rulerBar, clevisMesh], {
    name: 'col_trimmer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bladeMesh, spineMesh, gripMesh], {
    name: 'col_trimmer_blade',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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