// Asset: slate_chalkboard | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Standing double-sided classroom slate chalkboard with tilting board pivot, recessed chalk tray, and optional overhead lamp.

export const meta = {
  id: 'slate_chalkboard',
  name: 'Slate Chalkboard',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tilting_board', 'classroom_fixture', 'customizable_colorway'],
  sceneTags: ['school', 'classroom', 'chalkboard', 'slate', 'education', 'furniture', 'campus'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tray_slot_1: 'Left chalk tray slot for chalk sticks, dusters, or small props',
    tray_slot_2: 'Right chalk tray slot for erasers, pointers, or small props',
    top_stack: 'Top center of upper frame rail for clip-on lights or awards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_green',
      options: ['classic_green', 'obsidian_slate', 'academy_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.10,
      max: 1.70,
      step: 0.10
    },
    hasOverheadLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Classroom Slate',
      values: { colorway: 'classic_green', accentColor: '', boardWidth: 1.40, hasOverheadLamp: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Easel',
      values: { colorway: 'obsidian_slate', accentColor: '', boardWidth: 1.10, hasOverheadLamp: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Lecture Board',
      values: { colorway: 'academy_navy', accentColor: '', boardWidth: 1.70, hasOverheadLamp: true, tiltAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Study Hall',
      values: { colorway: 'classic_green', accentColor: '#FF9E2C', boardWidth: 1.45, hasOverheadLamp: true, tiltAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Obsidian Slate',
      values: { colorway: 'obsidian_slate', accentColor: '#00E5FF', boardWidth: 1.50, hasOverheadLamp: false, tiltAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_student_desk',
    'classroom_teacher_lectern',
    'vintage_globe_stand',
    'campus_bookcase_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_green', 'obsidian_slate', 'academy_navy'], 'classic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.10, 1.70, 1.40);
  const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasOverheadLamp, tiltAmount, nightMode, scale: scaleVal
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
    classic_green:  { wood: '#9C6B3F', woodDark: '#6E4726', slate: '#264336', brass: '#D4A24C', iron: '#3A414A', felt: '#C93B4B', glow: '#FF9E2C' },
    obsidian_slate: { wood: '#7D5434', woodDark: '#4F341E', slate: '#2A2F36', brass: '#C8A45D', iron: '#2B3038', felt: '#2F6FD6', glow: '#FFF0B8' },
    academy_navy:   { wood: '#B4824E', woodDark: '#7C542D', slate: '#23344A', brass: '#DFB054', iron: '#343D4B', felt: '#3B8C5A', glow: '#FFAE42' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.94 * S;
  const boardD = 0.048 * S;
  const frameW = 0.056 * S;
  const innerW = boardW - frameW * 2;
  const innerH = boardH - frameW * 2;
  const slateD = boardD * 0.54;

  const rWheel = 0.030 * S;
  const casterH = 0.072 * S;
  const skidW = 0.072 * S;
  const skidH = 0.062 * S;
  const skidD = 0.60 * S;
  const postW = 0.056 * S;
  const postD = 0.064 * S;
  const postX = boardW * 0.5 + 0.060 * S;
  const pivotY = 1.24 * S;
  const postBaseY = casterH + skidH * 0.5;
  const postTopY = pivotY + boardH * 0.5 + 0.11 * S;
  const postH = postTopY - postBaseY;
  const headerY = postTopY - 0.032 * S;
  const stretcherY = casterH + skidH + 0.15 * S;
  const trayY = 0.66 * S;
  const trayW = boardW * 0.92;
  const trayH = 0.044 * S;
  const trayD = 0.105 * S;
  const trayZ = postD * 0.5 + trayD * 0.42;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameW, innerW, innerH, slateD,
    rWheel, casterH, skidW, skidH, skidD, postW, postD, postX,
    pivotY, postBaseY, postTopY, postH, headerY, stretcherY,
    trayY, trayW, trayH, trayD, trayZ, smooth
  });

  const matWood = makeMat('mat_chalkboard_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_chalkboard_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matSlate = makeMat('mat_chalkboard_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_chalkboard_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chalkboard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_chalkboard_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matChalkWhite = makeMat('mat_chalkboard_chalk_white', 'stone_mineral', {
    color: '#F4F1E8', roughness: 0.90, metalness: 0.0
  });
  const matChalkYellow = makeMat('mat_chalkboard_chalk_yellow', 'stone_mineral', {
    color: '#F6DC7A', roughness: 0.90, metalness: 0.0
  });
  const matChalkBlue = makeMat('mat_chalkboard_chalk_blue', 'stone_mineral', {
    color: '#93CCF2', roughness: 0.90, metalness: 0.0
  });
  const matFelt = makeMat('mat_chalkboard_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLampGlow = makeMat('mat_chalkboard_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chalkboard_wood) matByName.mat_chalkboard_wood.color.set(p.wood);
    if (matByName.mat_chalkboard_wood_dark) matByName.mat_chalkboard_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chalkboard_slate) matByName.mat_chalkboard_slate.color.set(p.slate);
    if (matByName.mat_chalkboard_brass) matByName.mat_chalkboard_brass.color.set(p.brass);
    if (matByName.mat_chalkboard_iron) matByName.mat_chalkboard_iron.color.set(p.iron);
    if (matByName.mat_chalkboard_felt) matByName.mat_chalkboard_felt.color.set(p.felt);
    if (matByName.mat_chalkboard_lamp_glow) {
      matByName.mat_chalkboard_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_chalkboard_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_chalkboard_lamp_glow, gHex, 1.45);
    }
  });

  // ---- Stand Base: Skids, Casters, Uprights, Gussets, Header & Stretcher ----
  const standGroup = [];
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.014 * S, 2, L.smooth));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.012 * S, 2, L.smooth));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.018 * S], [0.020 * S, 0.032 * S],
    [0.028 * S, 0.054 * S], [0.014 * S, 0.072 * S], [0, 0.076 * S]
  ], 12);
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const casterStemGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.022 * S, 0.034 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.034 * S, 0.026 * S],
    [0.038 * S, 0.036 * S], [0.034 * S, 0.046 * S], [0.018 * S, 0.050 * S], [0, 0.050 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(px, L.casterH + L.skidH * 0.5, 0);
    animGroup.add(skid);
    standGroup.push(skid);

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);
    standGroup.push(post);

    const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.postTopY - 0.004 * S, 0);
    animGroup.add(finial);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.skidD * 0.5 - 0.075 * S);

      const wheel = makeMesh(`caster_wheel_${tag}_${zTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px, L.rWheel, cz);
      animGroup.add(wheel);

      const fork = makeMesh(`caster_fork_${tag}_${zTag}`, casterForkGeo, matIron);
      fork.position.set(px, L.rWheel + 0.020 * S, cz);
      animGroup.add(fork);

      const stem = makeMesh(`caster_stem_${tag}_${zTag}`, casterStemGeo, matBrass);
      stem.position.set(px, L.rWheel + 0.028 * S, cz);
      animGroup.add(stem);

      makeStrutBetween(
        `stand_gusset_${tag}_${zTag}`,
        [px, L.casterH + L.skidH * 0.85, sz * (L.skidD * 0.5 - 0.085 * S)],
        [px, L.stretcherY + 0.14 * S, sz * (L.postD * 0.35)],
        0.017 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
      );
    }

    // Brass tension knob on outer post face + trunnion axle pin bridging post to board
    const knob = markNamedPart(makeMesh(`pivot_knob_${tag}`, knobGeo, matBrass));
    knob.rotation.z = -sgn * Math.PI * 0.5;
    knob.position.set(px + sgn * (L.postW * 0.5 - 0.006 * S), L.pivotY, 0);
    animGroup.add(knob);

    makeStrutBetween(
      `pivot_axle_pin_${tag}`,
      [px, L.pivotY, 0],
      [sgn * (L.boardW * 0.5 - 0.018 * S), L.pivotY, 0],
      0.014 * S, matIron, { parent: animGroup, embed: 0.016 * S }
    );
  }
  skidGeo.dispose(); postGeo.dispose(); finialGeo.dispose();
  wheelGeo.dispose(); casterStemGeo.dispose(); casterForkGeo.dispose(); knobGeo.dispose();

  // Upper header beam and lower cross-stretcher
  const spanInner = L.postX * 2 - L.postW * 0.65;
  const headerBeam = markNamedPart(makeMesh(
    'stand_header_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInner, 0.048 * S, 0.052 * S, 0.010 * S, 2, L.smooth)),
    matWoodDark
  ));
  headerBeam.position.set(0, L.headerY, 0);
  animGroup.add(headerBeam);
  standGroup.push(headerBeam);

  const stretcherBeam = markNamedPart(makeMesh(
    'stand_lower_stretcher',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInner, 0.052 * S, 0.046 * S, 0.010 * S, 2, L.smooth)),
    matWoodDark
  ));
  stretcherBeam.position.set(0, L.stretcherY, 0);
  animGroup.add(stretcherBeam);
  standGroup.push(stretcherBeam);

  const bracePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const bp = makeMesh(`stretcher_bracket_${sgn > 0 ? 'l' : 'r'}`, bracePlateGeo, matBrass);
    bp.position.set(sgn * (L.postX - L.postW * 0.5 - 0.022 * S), L.stretcherY, 0.024 * S);
    animGroup.add(bp);
  }
  bracePlateGeo.dispose();

  // ---- Stationary Chalk Tray (Mounted Clear Below Tilting Board Sweep) ----
  const trayBeam = makeMesh(
    'chalk_tray_support_rail',
    bakeConvexEdgeHighlight(makeRoundedBox(spanInner, 0.038 * S, 0.040 * S, 0.008 * S, 1, 2.5)),
    matWood
  );
  trayBeam.position.set(0, L.trayY - 0.008 * S, 0);
  animGroup.add(trayBeam);

  const trayMesh = markNamedPart(makeMesh(
    'chalk_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.68, 0.006 * S, { upAxis: '+y' }),
    matWood
  ));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  standGroup.push(trayMesh);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `tray_corbel_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.trayW * 0.36), L.trayY - 0.070 * S, 0.010 * S],
      [sgn * (L.trayW * 0.36), L.trayY - 0.012 * S, L.trayZ + L.trayD * 0.20],
      0.013 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // Chalk sticks, wooden/felt chalkboard eraser, and wooden pointer in tray
  const trayFloorY = L.trayY + L.trayH * 0.5 - L.trayH * 0.68;
  const rChalk = 0.0065 * S;
  const chalkGeo = makeLatheProfile([
    [0, -0.040 * S], [rChalk, -0.040 * S], [rChalk, 0.040 * S], [0, 0.040 * S]
  ], 8);
  const chalkSpecs = [
    ['chalk_white_1', -0.26 * S, 0.012 * S, 0.06, matChalkWhite],
    ['chalk_white_2', -0.17 * S, -0.008 * S, -0.11, matChalkWhite],
    ['chalk_yellow_1', -0.08 * S, 0.006 * S, 0.14, matChalkYellow],
    ['chalk_blue_1', 0.02 * S, -0.010 * S, -0.05, matChalkBlue]
  ];
  for (const [cName, cx, cz, rotY, cMat] of chalkSpecs) {
    const ch = makeMesh(cName, chalkGeo, cMat);
    ch.rotation.set(0, rotY + (rand() - 0.5) * 0.08, Math.PI * 0.5);
    ch.position.set(cx, trayFloorY + rChalk, L.trayZ + cz);
    animGroup.add(ch);
  }
  chalkGeo.dispose();

  const eraserX = 0.24 * S;
  const eraserFelt = markNamedPart(makeMesh(
    'chalk_eraser_felt',
    makeRoundedBox(0.135 * S, 0.020 * S, 0.052 * S, 0.004 * S, 1, 2.5),
    matFelt
  ));
  eraserFelt.position.set(eraserX, trayFloorY + 0.010 * S, L.trayZ);
  eraserFelt.rotation.y = -0.05;
  const eraserHandle = makeMesh(
    'chalk_eraser_wood',
    bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.022 * S, 0.054 * S, 0.007 * S, 2, 2.4)),
    matWoodDark
  );
  eraserHandle.position.set(eraserX, trayFloorY + 0.028 * S, L.trayZ);
  eraserHandle.rotation.y = -0.05;
  animGroup.add(eraserFelt, eraserHandle);

  // ---- Articulated Tilting Double-Sided Slate Board (`board_pivot`) ----
  const boardPivot = markNamedPart(mountPivotAtLocal('board_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'board_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: tiltAmount
  }));
  const boardOffset = makeOffsetGroup(boardPivot, 'board_tilt_offset', { rot: [-tiltAmount * 0.62, 0, 0] });

  // Central double-sided recessed slate core
  const slateCore = markNamedPart(makeMesh(
    'chalkboard_slate_core',
    makeRoundedBox(L.innerW + 0.018 * S, L.innerH + 0.018 * S, L.slateD, 0.004 * S, 1, 2.8),
    matSlate
  ));
  boardOffset.add(slateCore);

  // 4 perimeter chamfered timber frame rails
  const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameW, L.boardD, 0.010 * S, 2, L.smooth));
  const vertRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.innerH + 0.008 * S, L.boardD - 0.004 * S, 0.009 * S, 2, L.smooth));
  for (const sy of [-1, 1]) {
    const hRail = makeMesh(`board_frame_${sy > 0 ? 'top' : 'bot'}`, horizRailGeo, matWood);
    hRail.position.set(0, sy * (L.boardH * 0.5 - L.frameW * 0.5), 0);
    boardOffset.add(hRail);
  }
  for (const sx of [-1, 1]) {
    const vRail = makeMesh(`board_frame_${sx > 0 ? 'l' : 'r'}`, vertRailGeo, matWood);
    vRail.position.set(sx * (L.boardW * 0.5 - L.frameW * 0.5), 0, 0);
    boardOffset.add(vRail);
  }
  horizRailGeo.dispose(); vertRailGeo.dispose();

  // Brass corner reinforcement brackets & rivets on all 4 corners (front & back)
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.boardD + 0.010 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.boardW * 0.5 - 0.032 * S);
      const cy = sy * (L.boardH * 0.5 - 0.032 * S);
      const corner = makeMesh(`board_corner_${cTag}`, cornerGeo, matBrass);
      corner.position.set(cx, cy, 0);
      boardOffset.add(corner);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`board_rivet_${cTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        riv.position.set(cx - sx * 0.012 * S, cy - sy * 0.012 * S, sz * (L.boardD * 0.5 + 0.006 * S));
        boardOffset.add(riv);
      }
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  // Front (+Z) Chalk Lesson Canvas Decal
  const matFrontChalkDecal = makeCanvasDecal('mat_chalk_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    // Subtle chalk-dust smudge band
    const dust = ctx2d.createRadialGradient(w * 0.45, h * 0.52, 16, w * 0.45, h * 0.52, w * 0.44);
    dust.addColorStop(0, 'rgba(255,255,255,0.09)');
    dust.addColorStop(1, 'rgba(255,255,255,0.0)');
    ctx2d.fillStyle = dust;
    ctx2d.fillRect(0, 0, w, h);

    // Header & underline
    ctx2d.fillStyle = 'rgba(248, 245, 232, 0.92)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('GEOMETRY & PHYSICS 101', 28, 42, w - 56);
    ctx2d.strokeStyle = 'rgba(246, 220, 122, 0.85)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 52);
    ctx2d.lineTo(w - 36, 52);
    ctx2d.stroke();

    // Left column: equations
    ctx2d.fillStyle = 'rgba(246, 244, 236, 0.90)';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('a^2 + b^2 = c^2', 32, 98, 220);
    ctx2d.fillStyle = 'rgba(147, 204, 242, 0.92)';
    ctx2d.fillText('E = m c^2', 32, 138, 220);
    ctx2d.fillStyle = 'rgba(246, 220, 122, 0.92)';
    ctx2d.fillText('F = m * a', 32, 178, 220);
    ctx2d.fillStyle = 'rgba(246, 244, 236, 0.80)';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('Homework: Ch. 4 #1-12', 32, 224, 240);

    // Right column: right-triangle diagram & sine wave
    ctx2d.strokeStyle = 'rgba(248, 245, 232, 0.90)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(310, 160);
    ctx2d.lineTo(440, 160);
    ctx2d.lineTo(310, 82);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeRect(310, 144, 16, 16);

    ctx2d.fillStyle = 'rgba(246, 220, 122, 0.92)';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('a', 292, 126, 20);
    ctx2d.fillText('b', 370, 180, 20);
    ctx2d.fillText('c', 385, 114, 20);

    ctx2d.strokeStyle = 'rgba(147, 204, 242, 0.85)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    for (let i = 0; i <= 40; i++) {
      const gx = 300 + i * 4.2;
      const gy = 216 + Math.sin(i * 0.35) * 16;
      if (i === 0) ctx2d.moveTo(gx, gy);
      else ctx2d.lineTo(gx, gy);
    }
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.90, metalness: 0.0, transparent: true });

  mountSurfaceDecal('chalkboard_front_writing', slateCore, matFrontChalkDecal, [L.innerW * 0.92, L.innerH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // Back (-Z) Chalk Graph Grid & Schedule Decal (Polished Back-3/4 View)
  const matBackChalkDecal = makeCanvasDecal('mat_chalk_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.16)';
    ctx2d.lineWidth = 1.5;
    for (let gx = 40; gx < w - 20; gx += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 60); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 60; gy < h - 20; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(40, gy); ctx2d.lineTo(w - 30, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = 'rgba(248, 245, 232, 0.88)';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('WEEKLY LAB SCHEDULE', 36, 42, w - 72);
    ctx2d.strokeStyle = 'rgba(246, 220, 122, 0.85)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(64, h - 42);
    ctx2d.lineTo(180, 148);
    ctx2d.lineTo(290, 168);
    ctx2d.lineTo(430, 88);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.90, metalness: 0.0, transparent: true });

  mountSurfaceDecal('chalkboard_back_writing', slateCore, matBackChalkDecal, [L.innerW * 0.92, L.innerH * 0.88], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // ---- Optional Overhead Chalkboard Gallery Lamp (`hasOverheadLamp`) ----
  if (hasOverheadLamp) {
    const lampW = Math.min(L.boardW * 0.56, 0.84 * S);
    const armX = lampW * 0.38;
    const hoodY = L.headerY + 0.095 * S;
    const hoodZ = 0.25 * S;

    const mountFlangeGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * armX;
      const flange = makeMesh(`lamp_flange_${tag}`, mountFlangeGeo, matBrass);
      flange.position.set(ax, L.headerY + 0.022 * S, 0);
      animGroup.add(flange);

      const armGeo = makeTaperedTube([
        [ax, L.headerY + 0.024 * S, 0],
        [ax, L.headerY + 0.135 * S, 0.03 * S],
        [ax, L.headerY + 0.145 * S, 0.16 * S],
        [ax, hoodY + 0.018 * S, hoodZ]
      ], 0.009 * S, 12, 8);
      const armMesh = makeMesh(`lamp_arm_${tag}`, armGeo, matBrass);
      animGroup.add(armMesh);
      armGeo.dispose();
    }
    mountFlangeGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.052 * S, 0.088 * S, 0.016 * S, 2, 2.5));
    const lampHood = markNamedPart(makeMesh('overhead_lamp_hood', hoodGeo, matIron));
    lampHood.position.set(0, hoodY, hoodZ);
    lampHood.rotation.x = 0.36;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, -lampW * 0.42], [0.013 * S, -lampW * 0.42], [0.013 * S, lampW * 0.42], [0, lampW * 0.42]
    ], 10);
    const lampBulb = markNamedPart(makeMesh('overhead_lamp_bulb', bulbGeo, matLampGlow, false));
    lampBulb.rotation.z = Math.PI * 0.5;
    lampBulb.position.set(0, hoodY - 0.022 * S, hoodZ - 0.010 * S);
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('tray_slot_1', animGroup, [-L.trayW * 0.30, trayFloorY + 0.004 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tray_slot_2', animGroup, [L.trayW * 0.32, trayFloorY + 0.004 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + 0.026 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_chalkboard_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardOffset, {
    name: 'col_chalkboard_board',
    type: 'box',
    parentNode: boardOffset,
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