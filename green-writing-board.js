// Asset: green_writing_board | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Mobile reversible classroom green chalkboard with hardwood frame, sliding chalk drawer,
// twin brass gallery lamps, tactile chalk/eraser/ruler kit, and rear cork pinboard.

export const meta = {
  id: 'green_writing_board',
  name: 'Green Writing Board',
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
  affordances: ['placeable_floor', 'interactive_board', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['school', 'classroom', 'chalkboard', 'greenboard', 'writing_board', 'education', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the front chalk ledge for resting erasers, chalk boxes, or pointers',
    interior_socket: 'Inside the under-frame supply drawer for spare chalk or classroom tools',
    top_stack: 'Top center of the writing board frame for badges, timers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'campus_birch', 'modern_slate']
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
      min: 1.15,
      max: 1.85,
      step: 0.10
    },
    hasChalkKit: {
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
      step: 0.2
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
      label: 'Classic Oak Chalkboard',
      values: { colorway: 'classic_oak', accentColor: '', boardWidth: 1.45, hasChalkKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Board',
      values: { colorway: 'campus_birch', accentColor: '', boardWidth: 1.15, hasChalkKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Lecture Hall Wide Board',
      values: { colorway: 'modern_slate', accentColor: '', boardWidth: 1.85, hasChalkKit: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Study Board',
      values: { colorway: 'classic_oak', accentColor: '#FF9E2C', boardWidth: 1.55, hasChalkKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Studio Birch Board',
      values: { colorway: 'campus_birch', accentColor: '#00E5FF', boardWidth: 1.65, hasChalkKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_classroom_desk',
    'teacher_oak_lectern',
    'school_book_shelf',
    'vintage_classroom_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'campus_birch', 'modern_slate'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 1.85, 1.45);
  const hasChalkKit = options.hasChalkKit !== undefined ? Boolean(options.hasChalkKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasChalkKit, openAmount, nightMode, scale: S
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
    classic_oak:  { slate: '#234D3B', wood: '#9C6B3F', cork: '#B88A58', metal: '#3A414A', brass: '#D4A24C', felt: '#C93B4B', glow: '#FF9E2C' },
    campus_birch: { slate: '#2B5B45', wood: '#D2B082', cork: '#C69B68', metal: '#525964', brass: '#B8C4D0', felt: '#2F6FD6', glow: '#FFF0A8' },
    modern_slate: { slate: '#1D3F33', wood: '#58483D', cork: '#A37B52', metal: '#282E36', brass: '#C99B4E', felt: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const boardH = 0.96 * S;
  const frameW = 0.062 * S;
  const frameD = 0.068 * S;
  const rWheel = 0.032 * S;
  const footBotY = 0.072 * S;
  const footH = 0.056 * S;
  const footD = 0.56 * S;
  const footTopY = footBotY + footH;
  const pivotY = 1.24 * S;
  const postX = boardW * 0.5 + 0.052 * S;
  const postW = 0.052 * S;
  const postD = 0.064 * S;
  const postTopY = pivotY + 0.085 * S;
  const crossbarY = 0.42 * S;
  const drawerW = Math.min(0.56 * S, boardW * 0.44);
  const drawerH = 0.095 * S;
  const drawerD = 0.28 * S;
  const drawerStroke = 0.19 * S;
  const ledgeW = boardW - 0.16 * S;
  const ledgeH = 0.036 * S;
  const ledgeD = 0.088 * S;
  const smoothness = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, boardW, boardH, frameW, frameD, rWheel, footBotY, footH, footD, footTopY,
    pivotY, postX, postW, postD, postTopY, crossbarY,
    drawerW, drawerH, drawerD, drawerStroke, ledgeW, ledgeH, ledgeD, smoothness
  });

  const matSlate = makeMat('mat_board_slate', 'primary_surface', {
    color: pal.slate, roughness: 0.86, metalness: 0.02, microKind: 'stone'
  });
  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matCork = makeMat('mat_board_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.02, microKind: 'cork'
  });
  const matMetal = makeMat('mat_board_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_board_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F5F2E8', roughness: 0.90, metalness: 0.0
  });
  const matChalkYellow = makeMat('mat_chalk_yellow', 'secondary_trim', {
    color: '#F6D568', roughness: 0.90, metalness: 0.0
  });
  const matChalkBlue = makeMat('mat_chalk_blue', 'secondary_trim', {
    color: '#88C8F2', roughness: 0.90, metalness: 0.0
  });
  const matNoteCream = makeMat('mat_note_cream', 'cloth_accent', {
    color: '#FFF6D6', roughness: 0.84, metalness: 0.0
  });
  const matLampGlow = makeMat('mat_board_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matWritingDecal = makeCanvasDecal('mat_board_writing_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.045)';
    ctx2d.fillRect(26, 22, w - 52, h - 44);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.035)';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.56, h * 0.54, 145, 58, -0.12, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(245, 244, 236, 0.82)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 48);
    ctx2d.lineTo(w - 28, 48);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(250, 248, 240, 0.92)';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('GEOMETRY & PHYSICS 101', 34, 36, 290);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillStyle = 'rgba(246, 213, 104, 0.88)';
    ctx2d.fillText('UNIT 04', w - 115, 35, 85);

    ctx2d.strokeStyle = 'rgba(248, 248, 240, 0.88)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(56, 186);
    ctx2d.lineTo(176, 186);
    ctx2d.lineTo(56, 94);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeRect(56, 168, 18, 18);

    ctx2d.fillStyle = 'rgba(248, 248, 240, 0.90)';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('a', 36, 145, 24);
    ctx2d.fillText('b', 112, 208, 24);
    ctx2d.fillText('c', 124, 132, 24);
    ctx2d.fillStyle = 'rgba(136, 200, 242, 0.92)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('a² + b² = c²', 44, 232, 160);

    ctx2d.strokeStyle = 'rgba(248, 248, 240, 0.72)';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.moveTo(235, 198);
    ctx2d.lineTo(372, 198);
    ctx2d.moveTo(255, 212);
    ctx2d.lineTo(255, 76);
    ctx2d.stroke();

    ctx2d.strokeStyle = 'rgba(246, 213, 104, 0.90)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(258, 188);
    ctx2d.quadraticCurveTo(304, 68, 362, 118);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(248, 248, 240, 0.88)';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('y = f(x)', 296, 86, 84);

    ctx2d.fillStyle = 'rgba(248, 248, 240, 0.86)';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NOTES:', 394, 88, 92);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('• Lab Friday', 394, 116, 98);
    ctx2d.fillText('• Quiz Ch.4', 394, 142, 98);
    ctx2d.fillText('• Team Demo', 394, 168, 98);

    ctx2d.strokeStyle = 'rgba(255, 166, 158, 0.82)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(388, 188, 98, 42);
    ctx2d.fillStyle = 'rgba(255, 166, 158, 0.90)';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('E = mc²', 402, 214, 76);
  }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, transparent: true });

  const matNameplateDecal = makeCanvasDecal('mat_board_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382B1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6E6C2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROOM 204', w * 0.5, h * 0.62, w - 24);
  }, { width: 160, height: 48, roughness: 0.30, metalness: 0.40 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_slate) matByName.mat_board_slate.color.set(p.slate);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_metal) matByName.mat_board_metal.color.set(p.metal);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_felt) matByName.mat_board_felt.color.set(p.felt);
    if (matByName.mat_board_lamp_glow) {
      matByName.mat_board_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_lamp_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_board_lamp_glow, gHex, 1.45);
    }
  });

  // ---- Mobile Stand Base, Casters & Upright Frame ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH, L.footD, 0.012 * S, 2, L.smoothness));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postTopY - L.footTopY + 0.018 * S, L.postD, 0.010 * S, 2, L.smoothness));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.85, -0.014 * S], [L.rWheel, -0.009 * S],
    [L.rWheel, 0.009 * S], [L.rWheel * 0.85, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S],
    [0.032 * S, 0.020 * S], [0.034 * S, 0.038 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`stand_foot_${side}`, footGeo, matMetal));
    foot.position.set(px, L.footBotY + L.footH * 0.5, 0);
    animGroup.add(foot);

    const post = markNamedPart(makeMesh(`stand_post_${side}`, postGeo, matMetal));
    post.position.set(px, L.footTopY + (L.postTopY - L.footTopY) * 0.5 - 0.009 * S, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const ftag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.footD * 0.5 - 0.068 * S);

      const fork = makeMesh(`caster_fork_${side}_${ftag}`, forkGeo, matBrass);
      fork.position.set(px, L.footBotY - 0.012 * S, cz);
      animGroup.add(fork);

      const wheel = makeMesh(`caster_wheel_${side}_${ftag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px, L.rWheel, cz);
      animGroup.add(wheel);

      makeStrutBetween(
        `stand_brace_${side}_${ftag}`,
        [px, L.footTopY, sz * (L.footD * 0.34)],
        [px, L.footTopY + 0.25 * S, 0],
        0.014 * S,
        matMetal,
        { parent: animGroup, embed: 0.015 * S }
      );
    }

    const lockKnob = markNamedPart(makeMesh(`board_lock_knob_${side}`, knobGeo, matBrass));
    lockKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    lockKnob.position.set(px + sx * (L.postW * 0.5 - 0.004 * S), L.pivotY, 0);
    animGroup.add(lockKnob);

    makeStrutBetween(
      `board_trunnion_${side}`,
      [px, L.pivotY, 0],
      [sx * (L.boardW * 0.5 - 0.012 * S), L.pivotY, 0],
      0.015 * S,
      matBrass,
      { parent: animGroup, embed: 0.012 * S }
    );
  }
  footGeo.dispose(); postGeo.dispose(); forkGeo.dispose(); wheelGeo.dispose(); knobGeo.dispose();

  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.5, 0.054 * S, 0.062 * S, 0.010 * S, 2, L.smoothness));
  const crossbar = markNamedPart(makeMesh('stand_crossbar', crossbarGeo, matMetal));
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // ---- Under-Crossbar Supply Drawer Housing & Prismatic Sliding Drawer ----
  const drawerHousingH = L.drawerH + 0.044 * S;
  const drawerCenterY = L.crossbarY + 0.026 * S + drawerHousingH * 0.5;
  const housingGeo = makeRecessedPanel(L.drawerW + 0.048 * S, drawerHousingH, L.drawerD + 0.036 * S, 0.022 * S, L.drawerD + 0.012 * S, 0.008 * S, { upAxis: '+z' });
  const drawerHousing = markNamedPart(makeMesh('supply_drawer_housing', housingGeo, matWood));
  drawerHousing.position.set(0, drawerCenterY, 0);
  animGroup.add(drawerHousing);
  housingGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chalk_pivot', animGroup, [0, drawerCenterY, (L.drawerD + 0.036 * S) * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_chalk_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.006 * S, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('supply_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.022 * S, 0.006 * S, 2, L.smoothness));
  const drawerFront = makeMesh('supply_drawer_front', drawerFrontGeo, matWood);
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const drawerPull = makeMesh('supply_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerPullGeo.dispose();
  drawerOffset.add(drawerBox, drawerFront, drawerPull);

  // ---- Articulated Reversible Writing Board Panel ----
  const boardTiltPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'board_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const boardOffset = makeOffsetGroup(boardTiltPivot, 'board_tilt_offset', { rot: [-openAmount * 0.22, 0, 0] });

  const slateCoreGeo = makeRoundedBox(L.boardW - L.frameW * 1.4, L.boardH - L.frameW * 1.4, 0.032 * S, 0.005 * S, 1, 2.8);
  const slateCore = markNamedPart(makeMesh('board_slate_core', slateCoreGeo, matSlate));
  slateCore.position.set(0, 0, 0);
  boardOffset.add(slateCore);
  slateCoreGeo.dispose();

  const corkBackGeo = makeRoundedBox(L.boardW - L.frameW * 1.75, L.boardH - L.frameW * 1.75, 0.012 * S, 0.004 * S, 1, 2.8);
  const corkBack = markNamedPart(makeMesh('board_back_cork', corkBackGeo, matCork));
  corkBack.position.set(0, 0, -0.018 * S);
  boardOffset.add(corkBack);
  corkBackGeo.dispose();

  mountSurfaceDecal('board_front_writing', slateCore, matWritingDecal, [L.boardW - L.frameW * 2.3, L.boardH - L.frameW * 2.3], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  const horizRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameW, L.frameD, 0.011 * S, 2, L.smoothness));
  const vertRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.boardH - L.frameW * 2, L.frameD - 0.004 * S, 0.010 * S, 2, L.smoothness));

  const topRail = markNamedPart(makeMesh('board_frame_top', horizRailGeo, matWood));
  topRail.position.set(0, L.boardH * 0.5 - L.frameW * 0.5, 0);
  const botRail = markNamedPart(makeMesh('board_frame_bot', horizRailGeo, matWood));
  botRail.position.set(0, -L.boardH * 0.5 + L.frameW * 0.5, 0);
  const leftRail = markNamedPart(makeMesh('board_frame_l', vertRailGeo, matWood));
  leftRail.position.set(L.boardW * 0.5 - L.frameW * 0.5, 0, 0);
  const rightRail = markNamedPart(makeMesh('board_frame_r', vertRailGeo, matWood));
  rightRail.position.set(-L.boardW * 0.5 + L.frameW * 0.5, 0, 0);
  boardOffset.add(topRail, botRail, leftRail, rightRail);
  horizRailGeo.dispose(); vertRailGeo.dispose();

  mountSurfaceDecal('board_rear_nameplate', botRail, matNameplateDecal, [0.16 * S, 0.044 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.084 * S, L.frameD + 0.012 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const ctag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bx = sx * (L.boardW * 0.5 - 0.036 * S);
      const by = sy * (L.boardH * 0.5 - 0.036 * S);
      const br = makeMesh(`board_corner_${ctag}`, bracketGeo, matBrass);
      br.position.set(bx, by, 0);
      boardOffset.add(br);

      for (const sz of [-1, 1]) {
        const rv = makeMesh(`board_rivet_${ctag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
        rv.position.set(bx - sx * 0.012 * S, by - sy * 0.012 * S, sz * (L.frameD * 0.5 + 0.008 * S));
        boardOffset.add(rv);
      }
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // ---- Front Recessed Chalk Ledge & Support Brackets ----
  const ledgeY = -L.boardH * 0.5 + 0.022 * S;
  const ledgeZ = L.frameD * 0.5 + L.ledgeD * 0.5 - 0.006 * S;
  const ledgeGeo = makeRecessedPanel(L.ledgeW, L.ledgeH, L.ledgeD, 0.012 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' });
  const chalkLedge = markNamedPart(makeMesh('board_chalk_ledge', ledgeGeo, matWood));
  chalkLedge.position.set(0, ledgeY, ledgeZ);
  boardOffset.add(chalkLedge);
  ledgeGeo.dispose();

  for (const sx of [-1, 1]) {
    const bx = sx * (L.ledgeW * 0.34);
    makeStrutBetween(
      `ledge_bracket_${sx > 0 ? 'l' : 'r'}`,
      [bx, ledgeY - 0.028 * S, L.frameD * 0.5 - 0.008 * S],
      [bx, ledgeY - 0.006 * S, ledgeZ + L.ledgeD * 0.28],
      0.010 * S,
      matBrass,
      { parent: boardOffset, embed: 0.008 * S }
    );
  }

  // ---- Overhead Twin Brass Gallery Lamps (Day/Night Accents) ----
  const shadeGeo = makeLatheProfile([
    [0.014 * S, 0.056 * S], [0.052 * S, 0], [0.044 * S, 0], [0.010 * S, 0.050 * S]
  ], 12);
  const bulbGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.046 * S, 0.006 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.boardW * 0.24);
    const ly = L.boardH * 0.5;

    const lBase = makeMesh(`gallery_lamp_base_${side}`, lampBaseGeo, matBrass);
    lBase.position.set(lx, ly + 0.006 * S, 0);
    boardOffset.add(lBase);

    const armPts = [
      [lx, ly + 0.010 * S, 0],
      [lx, ly + 0.115 * S, 0.028 * S],
      [lx, ly + 0.138 * S, 0.125 * S],
      [lx, ly + 0.102 * S, 0.195 * S]
    ];
    const armGeo = makeTaperedTube(armPts, 0.009 * S, 10, 8);
    const armMesh = markNamedPart(makeMesh(`gallery_lamp_arm_${side}`, armGeo, matBrass));
    boardOffset.add(armMesh);
    armGeo.dispose();

    const shade = markNamedPart(makeMesh(`gallery_lamp_shade_${side}`, shadeGeo, matMetal));
    shade.position.set(lx, ly + 0.068 * S, 0.184 * S);
    shade.rotation.x = 0.52;
    boardOffset.add(shade);

    const bulb = makeMesh(`gallery_lamp_bulb_${side}`, bulbGeo, matLampGlow, false);
    bulb.position.set(lx, ly + 0.082 * S, 0.175 * S);
    boardOffset.add(bulb);
  }
  shadeGeo.dispose(); bulbGeo.dispose(); lampBaseGeo.dispose();

  // ---- Optional Chalk Kit, Eraser, Wooden Set Square & Rear Pinned Notes ----
  if (hasChalkKit) {
    const troughFloorY = ledgeY - L.ledgeH * 0.5 + 0.014 * S;

    const eraserWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.024 * S, 0.048 * S, 0.006 * S, 2, 2.4));
    const eraserFeltGeo = makeRoundedBox(0.132 * S, 0.016 * S, 0.046 * S, 0.004 * S, 1, 2.4);
    const eraserX = -L.ledgeW * 0.28;
    const eraserFelt = markNamedPart(makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt));
    eraserFelt.position.set(eraserX, troughFloorY + 0.008 * S, ledgeZ);
    eraserFelt.rotation.y = 0.06;
    const eraserWood = makeMesh('chalk_eraser_wood', eraserWoodGeo, matWood);
    eraserWood.position.set(eraserX, troughFloorY + 0.026 * S, ledgeZ);
    eraserWood.rotation.y = 0.06;
    boardOffset.add(eraserFelt, eraserWood);
    eraserWoodGeo.dispose(); eraserFeltGeo.dispose();

    const rChalk = 0.0075 * S;
    const chalkGeo = makeLatheProfile([
      [0, -0.042 * S], [rChalk, -0.042 * S], [rChalk, 0.042 * S], [0, 0.042 * S]
    ], 8);
    const chalkSpecs = [
      [1, -0.08 * S, 0.004 * S, 0.05, matChalkWhite],
      [2, 0.04 * S, -0.006 * S, -0.08, matChalkYellow],
      [3, 0.16 * S, 0.005 * S, 0.04, matChalkBlue],
      [4, 0.26 * S, -0.004 * S, -0.06, matChalkWhite]
    ];
    for (const [ci, cx, czOff, yaw, cMat] of chalkSpecs) {
      const stick = makeMesh(`chalk_stick_${ci}`, chalkGeo, cMat);
      stick.rotation.set(0, yaw, Math.PI * 0.5);
      stick.position.set(cx, troughFloorY + rChalk, ledgeZ + czOff);
      boardOffset.add(stick);
    }

    for (const [di, dx, dz, dMat] of [[1, -0.06 * S, -0.10 * S, matChalkWhite], [2, 0.02 * S, -0.13 * S, matChalkYellow], [3, 0.09 * S, -0.09 * S, matChalkBlue]]) {
      const spare = makeMesh(`drawer_spare_chalk_${di}`, chalkGeo, dMat);
      spare.rotation.set(0, 0.15 * di, Math.PI * 0.5);
      spare.position.set(dx, -L.drawerH * 0.24, dz);
      drawerOffset.add(spare);
    }
    chalkGeo.dispose();

    const rulerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.22 * S, 0], [0, 0.22 * S]],
      0.010 * S,
      0.0025 * S,
      {
        axis: 'z',
        cornerRadius: 0.006 * S,
        bevelSegments: 1,
        holes: [[[0.036 * S, 0.036 * S], [0.135 * S, 0.036 * S], [0.036 * S, 0.135 * S]]]
      }
    ));
    const ruler = markNamedPart(makeMesh('board_set_square', rulerGeo, matBrass));
    ruler.position.set(L.ledgeW * 0.28, troughFloorY + 0.002 * S, ledgeZ - 0.018 * S);
    ruler.rotation.x = -0.16;
    boardOffset.add(ruler);
    rulerGeo.dispose();

    const noteGeo = makeRoundedBox(0.145 * S, 0.175 * S, 0.005 * S, 0.002 * S, 1, 2.8);
    const pinGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    const noteSpecs = [
      [1, -L.boardW * 0.24, 0.14 * S, 0.08, matNoteCream],
      [2, 0.02 * S, 0.09 * S, -0.06, matChalkYellow],
      [3, L.boardW * 0.22, -0.08 * S, 0.05, matNoteCream]
    ];
    for (const [ni, nx, ny, rz, nMat] of noteSpecs) {
      const note = makeMesh(`rear_pinned_note_${ni}`, noteGeo, nMat);
      note.position.set(nx, ny, -0.027 * S);
      note.rotation.z = rz;
      const pin = makeMesh(`rear_note_pin_${ni}`, pinGeo, matFelt);
      pin.position.set(nx, ny + 0.066 * S, -0.031 * S);
      boardOffset.add(note, pin);
    }
    noteGeo.dispose(); pinGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('tabletop_center', boardOffset, [0, ledgeY + 0.004 * S, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', boardOffset, [0, L.boardH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_writing_board_main',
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