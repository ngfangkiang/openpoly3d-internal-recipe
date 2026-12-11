// Asset: desk_flip_calendar | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized tactile desktop flip calendar with A-frame easel, brass binding rings, hinged flip card, and optional pen tray.
export const meta = {
  id: 'desk_flip_calendar',
  name: 'Desk Flip Calendar',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'flippable_page', 'date_display', 'customizable_colorway'],
  sceneTags: ['desk', 'calendar', 'flip', 'retro', 'office', 'stationery', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front tray cradle for resting a fountain pen, stylus, or small desk accessory',
    top_stack: 'Top spine ridge above the binding rings for miniature mascots or binder clips',
    interior_socket: 'Rear A-frame pocket behind the easel for tucked notes or sticky pads'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'nordic_birch', 'midnight_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    calendarWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.20,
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
      default: 0.15,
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Desk Calendar',
      values: { colorway: 'walnut_brass', accentColor: '', calendarWidth: 0.26, hasPenTray: true, flipAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Minimal',
      values: { colorway: 'nordic_birch', accentColor: '', calendarWidth: 0.20, hasPenTray: false, flipAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Studio Executive',
      values: { colorway: 'midnight_studio', accentColor: '', calendarWidth: 0.36, hasPenTray: true, flipAmount: 0.55, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Backlit Studio',
      values: { colorway: 'midnight_studio', accentColor: '#00E5FF', calendarWidth: 0.28, hasPenTray: true, flipAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Flip Birch Tall',
      values: { colorway: 'nordic_birch', accentColor: '#E05A47', calendarWidth: 0.32, hasPenTray: false, flipAmount: 0.70, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'retro_flip_clock',
    'brass_fountain_pen_stand',
    'wooden_desk_organizer',
    'mini_bankers_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'nordic_birch', 'midnight_studio'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const calendarWidth = clamp(options.calendarWidth, 0.20, 0.36, 0.26);
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const flipAmount = clamp(options.flipAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, calendarWidth, hasPenTray, flipAmount, nightMode, scale: scaleVal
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
    walnut_brass:    { wood: '#7C4E2B', woodDark: '#59361C', brass: '#D6A44B', paper: '#FBF4E4', accent: '#C9443A', rubber: '#2F333B', glow: '#FFAA3B' },
    nordic_birch:    { wood: '#C9A276', woodDark: '#A37C52', brass: '#C49A52', paper: '#FFFDF8', accent: '#2E6F95', rubber: '#474D56', glow: '#FFD07A' },
    midnight_studio: { wood: '#343B46', woodDark: '#232831', brass: '#BFC9D4', paper: '#F3F6FA', accent: '#D95D39', rubber: '#1C2026', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = calendarWidth * S;
  const baseD = (hasPenTray ? 0.155 : 0.118) * S;
  const baseH = 0.022 * S;
  const footH = 0.007 * S;
  const baseTopY = footH + baseH;
  const easelH = 0.168 * S;
  const easelTilt = 0.26;
  const zSpine = -0.024 * S;
  const ySpine = baseTopY + easelH;
  const zFrontBot = zSpine + Math.sin(easelTilt) * easelH;
  const zRearBot = -baseD * 0.42;
  const cardW = baseW * 0.84;
  const cardH = easelH * 0.84;
  const cardStackD = 0.016 * S;
  const cardFrontD = 0.0045 * S;
  const rRing = 0.0165 * S;
  const rTube = 0.0034 * S;
  const rRivet = 0.0042 * S;
  const rGrommet = 0.0062 * S;
  const rPen = 0.0065 * S;
  const hingeY = ySpine + rRing * 0.65;
  const hingeZ = zSpine;
  const ringPairs = calendarWidth >= 0.30 ? 3 : 2;
  const L = strictLayout({
    S, baseW, baseD, baseH, footH, baseTopY, easelH, easelTilt,
    zSpine, ySpine, zFrontBot, zRearBot,
    cardW, cardH, cardStackD, cardFrontD,
    rRing, rTube, rRivet, rGrommet, rPen,
    hingeY, hingeZ, ringPairs, hasPenTray: hasPenTray ? 1 : 0
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matWood = makeMat('mat_cal_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_cal_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_cal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_cal_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matAccent = makeMat('mat_cal_accent', 'primary_surface', {
    color: accentHex, roughness: 0.38, metalness: 0.08
  });
  const matRubber = makeMat('mat_cal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cal_wood) matByName.mat_cal_wood.color.set(p.wood);
    if (matByName.mat_cal_wood_dark) matByName.mat_cal_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cal_brass) matByName.mat_cal_brass.color.set(p.brass);
    if (matByName.mat_cal_paper) matByName.mat_cal_paper.color.set(p.paper);
    if (matByName.mat_cal_accent) matByName.mat_cal_accent.color.set(aHex);
    if (matByName.mat_cal_rubber) matByName.mat_cal_rubber.color.set(p.rubber);
    if (matByName.mat_cal_glow) {
      matByName.mat_cal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cal_glow, gHex, 0.08);
      setNightEmissive(matByName.mat_cal_glow, gHex, 1.45);
    }
  });

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.005 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const baseMesh = markNamedPart(makeMesh('calendar_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.024 * S, L.footH + 0.003 * S, 0.024 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.020 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.006 * S, 0.005 * S, L.baseD + 0.006 * S, 0.0018 * S, 1, 2.8));
  const bezelMesh = makeMesh('base_brass_bezel', bezelGeo, matBrass);
  bezelMesh.position.set(0, L.footH + L.baseH * 0.34, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.011 * S, 0.005 * S, 0.0015 * S, 1, 2.8));
  const frontPlaque = makeMesh('base_front_plaque', frontPlaqueGeo, matBrass);
  frontPlaque.position.set(0, L.footH + L.baseH * 0.54, L.baseD * 0.5 + 0.0015 * S);
  animGroup.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const boardThick = 0.011 * S;
  const frontBoardLen = L.easelH / Math.cos(L.easelTilt);
  const frontBoardGeo = makeRoundedBox(L.baseW * 0.90, frontBoardLen, boardThick, 0.003 * S, 1, smoothVal);
  const frontBoard = markNamedPart(makeMesh('easel_front_board', frontBoardGeo, matWood));
  frontBoard.position.set(0, L.baseTopY + L.easelH * 0.5 - 0.003 * S, (L.zFrontBot + L.zSpine) * 0.5);
  frontBoard.rotation.x = -L.easelTilt;
  animGroup.add(frontBoard);
  frontBoardGeo.dispose();

  const rearDz = L.zSpine - L.zRearBot;
  const rearTilt = Math.atan2(rearDz, L.easelH);
  const rearBoardLen = Math.hypot(rearDz, L.easelH);
  const rearBoardGeo = makeRoundedBox(L.baseW * 0.86, rearBoardLen, boardThick * 0.92, 0.003 * S, 1, smoothVal);
  const rearBoard = markNamedPart(makeMesh('easel_rear_board', rearBoardGeo, matWoodDark));
  rearBoard.position.set(0, L.baseTopY + L.easelH * 0.5 - 0.003 * S, (L.zRearBot + L.zSpine) * 0.5);
  rearBoard.rotation.x = rearTilt;
  animGroup.add(rearBoard);
  rearBoardGeo.dispose();

  const cheekPts = [
    [L.zRearBot + 0.006 * S, 0],
    [L.zFrontBot - 0.004 * S, 0],
    [L.zSpine + 0.008 * S, L.easelH * 0.42],
    [L.zSpine - 0.008 * S, L.easelH * 0.42]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.008 * S, 0.002 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`easel_cheek_${sideTag}`, cheekGeo, matBrass);
    cheek.position.set(sx * (L.baseW * 0.45 + 0.002 * S), L.baseTopY - 0.003 * S, 0);
    animGroup.add(cheek);

    const rFront = makeMesh(`easel_rivet_f_${sideTag}`, rivetGeo, matBrass);
    rFront.position.set(sx * (L.baseW * 0.45 + 0.007 * S), L.baseTopY + 0.016 * S, L.zFrontBot - 0.014 * S);
    animGroup.add(rFront);

    const rRear = makeMesh(`easel_rivet_b_${sideTag}`, rivetGeo, matBrass);
    rRear.position.set(sx * (L.baseW * 0.45 + 0.007 * S), L.baseTopY + 0.016 * S, L.zRearBot + 0.016 * S);
    animGroup.add(rRear);
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  const stayY = L.baseTopY + L.easelH * 0.28;
  makeStrutBetween('easel_stay_l', [-L.baseW * 0.36, stayY, L.zFrontBot * 0.55], [-L.baseW * 0.36, stayY, L.zRearBot * 0.72], 0.0038 * S, matBrass, { embed: 0.008 * S, parent: animGroup });
  makeStrutBetween('easel_stay_r', [L.baseW * 0.36, stayY, L.zFrontBot * 0.55], [L.baseW * 0.36, stayY, L.zRearBot * 0.72], 0.0038 * S, matBrass, { embed: 0.008 * S, parent: animGroup });

  const matRearBadge = makeCanvasDecal('mat_cal_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B251E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6A44B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3D28A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONO DESK NO.08', w * 0.5, h * 0.40, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillStyle = '#C9B38C';
    ctx2d.fillText('PERPETUAL FLIP SERIES', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('easel_rear_badge', rearBoard, matRearBadge, [L.baseW * 0.52, 0.044 * S], {
    face: '-z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.92, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const spineBar = markNamedPart(makeMesh('easel_spine_bar', spineGeo, matBrass));
  spineBar.position.set(0, L.ySpine, L.zSpine);
  animGroup.add(spineBar);
  spineGeo.dispose();

  const ledGeo = makeRoundedBox(L.cardW * 0.78, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('spine_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.ySpine - 0.006 * S, L.zSpine + 0.011 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rRing, L.rTube, 10, 20);
  const ringXs = L.ringPairs === 3 ? [-L.cardW * 0.34, 0, L.cardW * 0.34] : [-L.cardW * 0.28, L.cardW * 0.28];
  for (let i = 0; i < ringXs.length; i++) {
    const rx = ringXs[i];
    for (const dx of [-0.007 * S, 0.007 * S]) {
      const ring = makeMesh(`binder_ring_${i}_${dx > 0 ? 'a' : 'b'}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(rx + dx, L.hingeY, L.hingeZ + 0.002 * S);
      animGroup.add(ring);
    }
  }
  ringGeo.dispose();

  const stackNormalZ = Math.cos(L.easelTilt);
  const stackNormalY = Math.sin(L.easelTilt);
  const cardCenterDist = L.cardH * 0.52;
  const deckMidY = L.ySpine - Math.cos(L.easelTilt) * cardCenterDist;
  const deckMidZ = L.zSpine + Math.sin(L.easelTilt) * cardCenterDist;

  const stackBackGeo = makeRoundedBox(L.cardW, L.cardH, L.cardStackD, 0.0025 * S, 1, 2.2);
  const stackBack = markNamedPart(makeMesh('card_stack_back', stackBackGeo, matPaper));
  stackBack.position.set(
    0,
    deckMidY + stackNormalY * (boardThick * 0.5 + L.cardStackD * 0.5 + 0.002 * S),
    deckMidZ + stackNormalZ * (boardThick * 0.5 + L.cardStackD * 0.5 + 0.002 * S)
  );
  stackBack.rotation.x = -L.easelTilt;
  animGroup.add(stackBack);
  stackBackGeo.dispose();

  const stackStepGeo = makeRoundedBox(L.cardW * 0.992, L.cardH * 0.992, 0.004 * S, 0.0016 * S, 1, 2.2);
  const stackStep = makeMesh('card_stack_under', stackStepGeo, matPaper);
  stackStep.position.set(
    0,
    deckMidY + stackNormalY * (boardThick * 0.5 + L.cardStackD + 0.004 * S),
    deckMidZ + stackNormalZ * (boardThick * 0.5 + L.cardStackD + 0.004 * S)
  );
  stackStep.rotation.x = -L.easelTilt;
  animGroup.add(stackStep);
  stackStepGeo.dispose();

  const matUnderCard = makeCanvasDecal('mat_card_under_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F0DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E4057';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DECEMBER', w * 0.5, h * 0.13, w - 48);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 190px sans-serif';
    ctx2d.fillText('09', w * 0.5, h * 0.54, w - 48);
    ctx2d.fillStyle = '#6A737D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('WEDNESDAY', w * 0.5, h * 0.84, w - 48);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });
  mountSurfaceDecal('card_under_face', stackStep, matUnderCard, [L.cardW * 0.94, L.cardH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-125, 0] },
    defaultOpenRatio: flipAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-flipAmount * 1.92, 0, 0] });

  const activeOffsetNormal = boardThick * 0.5 + L.cardStackD + 0.0095 * S;
  const localCardDrop = L.cardH * 0.54 + L.rRing * 0.55;
  const activeCardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardFrontD, 0.0018 * S, 1, 2.2);
  const activeCard = markNamedPart(makeMesh('active_flip_card', activeCardGeo, matPaper));
  activeCard.position.set(
    0,
    -Math.cos(L.easelTilt) * localCardDrop + stackNormalY * activeOffsetNormal,
    Math.sin(L.easelTilt) * localCardDrop + stackNormalZ * activeOffsetNormal
  );
  activeCard.rotation.x = -L.easelTilt;
  lidOffset.add(activeCard);
  activeCardGeo.dispose();

  const matFrontCard = makeCanvasDecal('mat_card_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DECEMBER', w * 0.5, h * 0.13, w - 48);
    ctx2d.fillStyle = '#1D2228';
    ctx2d.font = 'bold 205px sans-serif';
    ctx2d.fillText('08', w * 0.5, h * 0.52, w - 48);
    ctx2d.strokeStyle = '#D9CFC1';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(44, h * 0.74);
    ctx2d.lineTo(w - 44, h * 0.74);
    ctx2d.stroke();
    ctx2d.fillStyle = '#525B66';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('TUESDAY  ·  2026', w * 0.5, h * 0.85, w - 56);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });
  mountSurfaceDecal('active_card_front_face', activeCard, matFrontCard, [L.cardW * 0.94, L.cardH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matBackCard = makeCanvasDecal('mat_card_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6CEBF';
    ctx2d.lineWidth = 3;
    for (let r = 1; r <= 6; r++) {
      const ly = h * (0.18 + r * 0.11);
      ctx2d.beginPath();
      ctx2d.moveTo(42, ly);
      ctx2d.lineTo(w - 42, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#7A7265';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY NOTES', 44, h * 0.12, w - 88);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, transparent: false });
  mountSurfaceDecal('active_card_back_face', activeCard, matBackCard, [L.cardW * 0.92, L.cardH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0018 * S, 8, 14);
  for (let i = 0; i < ringXs.length; i++) {
    const gMesh = makeMesh(`card_grommet_${i}`, grommetGeo, matBrass);
    gMesh.position.set(
      ringXs[i],
      activeCard.position.y + Math.cos(L.easelTilt) * (L.cardH * 0.42),
      activeCard.position.z - Math.sin(L.easelTilt) * (L.cardH * 0.42) + stackNormalZ * (L.cardFrontD * 0.55)
    );
    gMesh.rotation.x = -L.easelTilt;
    lidOffset.add(gMesh);
  }
  grommetGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.006 * S, 0.002 * S, 1, 2.4));
  const pageTab = markNamedPart(makeMesh('card_marker_tab', tabGeo, matAccent));
  pageTab.position.set(
    L.cardW * 0.5 + 0.006 * S,
    activeCard.position.y + Math.cos(L.easelTilt) * (L.cardH * 0.16),
    activeCard.position.z - Math.sin(L.easelTilt) * (L.cardH * 0.16)
  );
  pageTab.rotation.x = -L.easelTilt;
  lidOffset.add(pageTab);
  tabGeo.dispose();

  if (hasPenTray) {
    const trayW = L.baseW * 0.72;
    const trayD = 0.032 * S;
    const trayH = 0.014 * S;
    const trayZ = L.baseD * 0.5 - trayD * 0.5 - 0.010 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.005 * S, trayH * 0.62, 0.002 * S, { upAxis: '+y' });
    const penTray = markNamedPart(makeMesh('desk_pen_tray', trayGeo, matWoodDark));
    penTray.position.set(-L.baseW * 0.08, L.baseTopY + trayH * 0.36, trayZ);
    animGroup.add(penTray);
    trayGeo.dispose();

    const penLen = trayW * 0.84;
    const penGeo = makeLatheProfile([
      [0, -penLen * 0.5],
      [L.rPen * 0.18, -penLen * 0.44],
      [L.rPen * 0.85, -penLen * 0.28],
      [L.rPen, 0],
      [L.rPen * 0.96, penLen * 0.42],
      [L.rPen * 0.68, penLen * 0.49],
      [0, penLen * 0.5]
    ], 12);
    const penBody = markNamedPart(makeMesh('desk_fountain_pen', penGeo, matAccent));
    penBody.rotation.z = -Math.PI * 0.5;
    penBody.position.set(-L.baseW * 0.08, L.baseTopY + trayH * 0.62 + L.rPen * 0.6, trayZ);
    animGroup.add(penBody);
    penGeo.dispose();

    const penRingGeo = new THREE.CylinderGeometry(L.rPen * 1.06, L.rPen * 1.06, 0.008 * S, 12);
    const penRing = makeMesh('desk_pen_band', penRingGeo, matBrass);
    penRing.rotation.z = -Math.PI * 0.5;
    penRing.position.set(-L.baseW * 0.08 + penLen * 0.08, penBody.position.y, trayZ);
    animGroup.add(penRing);
    penRingGeo.dispose();

    const clipGeo = makeRoundedBox(penLen * 0.26, 0.0025 * S, 0.0035 * S, 0.0008 * S, 1, 2.2);
    const penClip = makeMesh('desk_pen_clip', clipGeo, matBrass);
    penClip.position.set(-L.baseW * 0.08 + penLen * 0.24, penBody.position.y + L.rPen * 1.05, trayZ);
    animGroup.add(penClip);
    clipGeo.dispose();

    const tokenGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.016 * S, 0.004 * S],
      [0.013 * S, 0.007 * S],
      [0, 0.007 * S]
    ], 16);
    const deskToken = makeMesh('desk_brass_token', tokenGeo, matBrass);
    deskToken.position.set(L.baseW * 0.37, L.baseTopY - 0.001 * S, trayZ);
    animGroup.add(deskToken);
    tokenGeo.dispose();
  }

  addSocket('slot_1', animGroup, [-L.baseW * 0.08, L.baseTopY + 0.012 * S, L.baseD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.rRing, L.hingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.036 * S, L.zRearBot * 0.52], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_calendar_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_flip_card',
    type: 'box',
    parentNode: lidOffset,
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