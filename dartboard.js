// Asset: dartboard | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted pub dartboard cabinet with hinged chalkboard doors, regulation bristle target, optional LED halo lamp, and 3D darts.
export const meta = {
  id: 'dartboard',
  name: 'Classic Pub Dartboard',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'openable_cabinet', 'target_game', 'customizable_colorway'],
  sceneTags: ['dartboard', 'pub', 'arcade', 'minigame', 'target', 'wall_prop', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Bullseye center on the bristle dartboard face for dart projectiles or impact VFX',
    top_stack: 'Top center of the wooden crown cornice for trophies or small pub props',
    slot_1: 'Left chalk and spare-dart ledge slot below the cabinet',
    slot_2: 'Right chalk and spare-dart ledge slot below the cabinet'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pub',
      options: ['classic_pub', 'dark_walnut', 'arcade_neon']
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.56,
      max: 0.74,
      step: 0.02
    },
    hasLedRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    dartCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 6,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      label: 'Classic Pub Open',
      values: { colorway: 'classic_pub', cabinetWidth: 0.64, hasLedRing: true, dartCount: 3, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Walnut Cabinet',
      values: { colorway: 'dark_walnut', cabinetWidth: 0.56, hasLedRing: false, dartCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tournament Full Match',
      values: { colorway: 'classic_pub', cabinetWidth: 0.74, hasLedRing: true, dartCount: 6, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcade Neon Night',
      values: { colorway: 'arcade_neon', cabinetWidth: 0.66, hasLedRing: true, dartCount: 4, openAmount: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Open Lounge Board',
      values: { colorway: 'dark_walnut', cabinetWidth: 0.60, hasLedRing: false, dartCount: 2, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'throwing_dart_set',
    'pub_bar_stool',
    'neon_pub_sign',
    'chalk_scoreboard_slate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pub', 'dark_walnut', 'arcade_neon'], 'classic_pub');
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.74, 0.64);
  const hasLedRing = options.hasLedRing !== undefined ? Boolean(options.hasLedRing) : true;
  const dartCount = clampInt(options.dartCount, 0, 6, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cabinetWidth, hasLedRing, dartCount, openAmount, nightMode, scale: scaleVal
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
    classic_pub: {
      wood: '#8A5630',
      trim: '#5E391E',
      brass: '#D4A24C',
      iron: '#3A414A',
      slate: '#26302B',
      flightA: '#C93B4B',
      flightB: '#2F6FD6',
      led: '#FF9E2C'
    },
    dark_walnut: {
      wood: '#543522',
      trim: '#3B2416',
      brass: '#C9973E',
      iron: '#2E343D',
      slate: '#22262C',
      flightA: '#D9483B',
      flightB: '#3B8C5A',
      led: '#FFB84D'
    },
    arcade_neon: {
      wood: '#303846',
      trim: '#1E242E',
      brass: '#B8C4D0',
      iron: '#252B34',
      slate: '#1B2230',
      flightA: '#FF3B6B',
      flightB: '#00E5FF',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pub;

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.68 * S;
  const cabD = 0.112 * S;
  const cabBorder = 0.036 * S;
  const cabRecess = 0.082 * S;
  const cabBackThick = cabD - cabRecess;
  const doorGap = 0.008 * S;
  const doorW = (cabW - doorGap) * 0.5;
  const doorD = 0.026 * S;
  const corniceH = 0.044 * S;
  const ledgeH = 0.036 * S;
  const ledgeD = cabD + 0.052 * S;
  const rBoard = Math.min(0.225 * S, (cabW - cabBorder * 2) * 0.45);
  const rBoardFlat = rBoard * 0.965;
  const boardThick = 0.040 * S;
  const boardY = 0.012 * S;
  const boardBackZ = cabBackThick - 0.004 * S;
  const boardFrontZ = boardBackZ + boardThick;
  const openAng = openAmount * (132 * Math.PI / 180);
  const corniceTopY = cabH * 0.5 + corniceH;
  const ledgeTopY = -cabH * 0.5;

  const L = strictLayout({
    S, cabW, cabH, cabD, cabBorder, cabRecess, cabBackThick,
    doorGap, doorW, doorD, corniceH, ledgeH, ledgeD,
    rBoard, rBoardFlat, boardThick, boardY, boardBackZ, boardFrontZ,
    openAng, corniceTopY, ledgeTopY,
    hasLedRing: hasLedRing ? 1 : 0,
    dartCount
  });

  const sm = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_cabinet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cabinet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.04, microTexture: true, microKind: 'wood'
  });
  const matSisal = makeMat('mat_board_sisal', 'primary_surface', {
    color: '#222429', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_hardware_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSlate = makeMat('mat_chalkboard', 'stone_mineral', {
    color: pal.slate, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matChalk = makeMat('mat_chalk_white', 'stone_mineral', {
    color: '#F2EFE6', roughness: 0.90, metalness: 0.0
  });
  const matFlightA = makeMat('mat_flight_red', 'cloth_accent', {
    color: pal.flightA, roughness: 0.42, metalness: 0.05
  });
  const matFlightB = makeMat('mat_flight_blue', 'cloth_accent', {
    color: pal.flightB, roughness: 0.42, metalness: 0.05
  });
  const matLed = makeMat('mat_dartboard_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pub;
    if (matByName.mat_cabinet_wood) matByName.mat_cabinet_wood.color.set(p.wood);
    if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.trim);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_hardware_iron) matByName.mat_hardware_iron.color.set(p.iron);
    if (matByName.mat_chalkboard) matByName.mat_chalkboard.color.set(p.slate);
    if (matByName.mat_flight_red) matByName.mat_flight_red.color.set(p.flightA);
    if (matByName.mat_flight_blue) matByName.mat_flight_blue.color.set(p.flightB);
    if (matByName.mat_dartboard_led) {
      matByName.mat_dartboard_led.color.set(p.led);
      setDayEmissive(matByName.mat_dartboard_led, p.led, 0.22);
      setNightEmissive(matByName.mat_dartboard_led, p.led, 1.55);
    }
  });

  // 1. Primary Cabinet Body (Hollow +Z recess)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.cabBorder, L.cabRecess, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('dartboard_cabinet', cabGeo, matWood));
  cabMesh.position.set(0, 0, L.cabD * 0.5);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Top Crown Cornice (stepped to avoid coplanar overlap)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.corniceH, L.cabD + 0.036 * S, 0.011 * S, 2, sm, 1.04));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.cabH * 0.5 + L.corniceH * 0.5 - 0.004 * S, (L.cabD + 0.036 * S) * 0.5 - 0.004 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072 * S, 0.013 * S], [0.072 * S, 0.013 * S], [0.062 * S, -0.013 * S], [-0.062 * S, -0.013 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const emblemMesh = makeMesh('crown_brass_plaque', emblemGeo, matBrass);
  emblemMesh.position.set(0, L.cabH * 0.5 + L.corniceH * 0.48, L.cabD + 0.032 * S);
  animGroup.add(emblemMesh);
  emblemGeo.dispose();

  // Bottom Chalk & Dart Ledge
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.ledgeH, L.ledgeD, 0.010 * S, 2, sm));
  const ledgeMesh = markNamedPart(makeMesh('cabinet_ledge', ledgeGeo, matTrim));
  ledgeMesh.position.set(0, -L.cabH * 0.5 - L.ledgeH * 0.5 + 0.004 * S, L.ledgeD * 0.5 - 0.004 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const trayLipGeo = makeRoundedBox(L.cabW - 0.06 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const trayLip = makeMesh('ledge_front_lip', trayLipGeo, matWood);
  trayLip.position.set(0, -L.cabH * 0.5 + 0.008 * S, L.ledgeD - 0.016 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  const rChalk = 0.006 * S;
  const chalkGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.062 * S, 8);
  for (const [ci, cx, cz, rotY] of [[1, -0.14 * S, L.cabD + 0.024 * S, 0.18], [2, -0.06 * S, L.cabD + 0.028 * S, -0.24]]) {
    const chalk = makeMesh(`ledge_chalk_${ci}`, chalkGeo, matChalk);
    chalk.rotation.set(0, rotY, Math.PI * 0.5);
    chalk.position.set(cx, -L.cabH * 0.5 + rChalk + 0.002 * S, cz);
    animGroup.add(chalk);
  }
  chalkGeo.dispose();

  const eraserGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.3);
  const eraserMesh = makeMesh('ledge_eraser', eraserGeo, matWood);
  eraserMesh.position.set(0.12 * S, -L.cabH * 0.5 + 0.012 * S, L.cabD + 0.024 * S);
  eraserMesh.rotation.y = 0.08;
  animGroup.add(eraserMesh);
  eraserGeo.dispose();

  // Back-3/4 Wall Mounting Hardware
  const backBraceGeo = makeRoundedBox(L.cabW * 0.78, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const backBrace = makeMesh('cabinet_back_brace', backBraceGeo, matTrim);
  backBrace.position.set(0, L.cabH * 0.28, 0.004 * S);
  animGroup.add(backBrace);
  backBraceGeo.dispose();

  const hangerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  for (const [si, sx] of [['l', 1], ['r', -1]]) {
    const hanger = makeMesh(`wall_mount_bracket_${si}`, hangerGeo, matIron);
    hanger.position.set(sx * (L.cabW * 0.32), L.cabH * 0.28, 0.002 * S);
    animGroup.add(hanger);
  }
  hangerGeo.dispose();

  // 2. Regulation Bristle Dartboard + 512px Canvas Face Decal + 3D Spider Rings
  const boardProfile = [
    [0, 0],
    [L.rBoard * 0.96, 0],
    [L.rBoard, 0.005 * S],
    [L.rBoard, L.boardThick - 0.006 * S],
    [L.rBoardFlat, L.boardThick],
    [0, L.boardThick]
  ];
  const boardGeo = makeLatheProfile(boardProfile, 36, null, 45);
  const boardMesh = markNamedPart(makeMesh('dartboard_disc', boardGeo, matSisal));
  boardMesh.rotation.x = Math.PI * 0.5;
  boardMesh.position.set(0, L.boardY, L.boardBackZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_dartboard_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    ctx2d.fillStyle = '#181A1F';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    const rDoubleOut = rMax * 0.78;
    const rDoubleIn = rMax * 0.71;
    const rTripleOut = rMax * 0.49;
    const rTripleIn = rMax * 0.42;
    const rOuterBull = rMax * 0.11;
    const rInnerBull = rMax * 0.05;
    const nums = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
    const step = (Math.PI * 2) / 20;

    for (let i = 0; i < 20; i++) {
      const a0 = -Math.PI * 0.5 - step * 0.5 + i * step;
      const a1 = a0 + step;
      const even = i % 2 === 0;
      const singleCol = even ? '#1B1E24' : '#F3E5C6';
      const ringCol = even ? '#C93B4B' : '#2E7D4A';

      ctx2d.fillStyle = singleCol;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = ringCol;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rDoubleOut, a0, a1);
      ctx2d.arc(cx, cy, rDoubleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = ringCol;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rTripleOut, a0, a1);
      ctx2d.arc(cx, cy, rTripleIn, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = '#C8D0D8';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rOuterBull, cy + Math.sin(a0) * rOuterBull);
      ctx2d.lineTo(cx + Math.cos(a0) * rDoubleOut, cy + Math.sin(a0) * rDoubleOut);
      ctx2d.stroke();

      const midA = (a0 + a1) * 0.5;
      const rNum = rMax * 0.885;
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(nums[i]), cx + Math.cos(midA) * rNum, cy + Math.sin(midA) * rNum, 38);
    }

    for (const rRing of [rDoubleOut, rDoubleIn, rTripleOut, rTripleIn]) {
      ctx2d.strokeStyle = '#C8D0D8';
      ctx2d.lineWidth = 2.4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#2E7D4A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuterBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8D0D8';
    ctx2d.lineWidth = 2.4;
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInnerBull, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.84, metalness: 0.04 });

  const boardDecalDiam = L.rBoardFlat * 2 * 0.91;
  mountSurfaceDecal('dartboard_face_decal', boardMesh, matBoardDecal, [boardDecalDiam, boardDecalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3D Metallic Outer Number Ring & Bullseye Spider Wire
  const outerRingGeo = new THREE.TorusGeometry(L.rBoard * 0.96, 0.0065 * S, 8, 36);
  const outerRing = markNamedPart(makeMesh('dartboard_bezel_ring', outerRingGeo, matBrass));
  outerRing.position.set(0, L.boardY, L.boardFrontZ - 0.002 * S);
  animGroup.add(outerRing);
  outerRingGeo.dispose();

  const wireRingGeo = new THREE.TorusGeometry(boardDecalDiam * 0.39, 0.0026 * S, 6, 32);
  const wireRing = makeMesh('dartboard_double_wire', wireRingGeo, matBrass);
  wireRing.position.set(0, L.boardY, L.boardFrontZ + 0.005 * S);
  animGroup.add(wireRing);
  wireRingGeo.dispose();

  // 3. Hinged Left & Right Cabinet Doors (Zeroed Rest Pose + Chalkboard Scoreboards)
  const makeScoreboardMat = (name, title, scores) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.slate;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(242, 239, 230, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F2EFE6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(title, w * 0.5, 76, w - 64);
    ctx2d.beginPath();
    ctx2d.moveTo(32, 102);
    ctx2d.lineTo(w - 32, 102);
    ctx2d.stroke();
    ctx2d.font = 'bold 34px monospace';
    scores.forEach((line, idx) => {
      const yy = 158 + idx * 62;
      ctx2d.fillText(line, w * 0.5, yy, w - 72);
      ctx2d.strokeStyle = 'rgba(242, 239, 230, 0.22)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(42, yy + 20);
      ctx2d.lineTo(w - 42, yy + 20);
      ctx2d.stroke();
    });
  }, { width: 256, height: 512, roughness: 0.86, metalness: 0.02 });

  const matScoreL = makeScoreboardMat('mat_scoreboard_l', 'HOME', ['501', '421', '341', '261', '181']);
  const matScoreR = makeScoreboardMat('mat_scoreboard_r', 'GUEST', ['501', '441', '365', '290', '210']);

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.cabH - 0.008 * S, L.doorD, 0.008 * S, 2, sm));
  const outerPanelGeo = makeRoundedBox(L.doorW - 0.056 * S, L.cabH - 0.096 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const slateGeo = makeRoundedBox(L.doorW - 0.048 * S, L.cabH - 0.084 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.052 * S, 10);
  const knobGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.012 * S], [0.015 * S, 0.020 * S], [0.013 * S, 0.028 * S], [0, 0.030 * S]], 12);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.012 * S, 0.003 * S, 1, 2.8));

  const doorRefs = {};
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const pivotName = `door_${side}_pivot`;
    const pivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.cabW * 0.5, 0, L.cabD], {
      role: `cabinet_door_${side}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 145] } : { y: [-145, 0] },
      defaultOpenRatio: openAmount
    }));

    // Build door at identity first so mountSurfaceDecal aligns cleanly to local -Z, then apply preview open angle
    const offset = makeOffsetGroup(pivot, `door_${side}_open_offset`, { rot: [0, 0, 0] });
    const centerX = -sgn * (L.doorW * 0.5 + L.doorGap * 0.25);

    const doorMesh = markNamedPart(makeMesh(`cabinet_door_${side}`, doorGeo, matWood));
    doorMesh.position.set(centerX, 0, L.doorD * 0.5);
    offset.add(doorMesh);

    const outerPanel = makeMesh(`door_${side}_outer_panel`, outerPanelGeo, matTrim);
    outerPanel.position.set(centerX, 0, L.doorD + 0.004 * S);
    offset.add(outerPanel);

    const slateMesh = makeMesh(`door_${side}_chalkboard`, slateGeo, matSlate);
    slateMesh.position.set(centerX, 0, -0.003 * S);
    offset.add(slateMesh);

    mountSurfaceDecal(`door_${side}_scoreboard_decal`, slateMesh, side === 'l' ? matScoreL : matScoreR,
      [(L.doorW - 0.068 * S), (L.cabH - 0.108 * S)],
      { face: '-z', surfaceOffset: 0.0045 * S, parent: offset }
    );

    const knob = makeMesh(`door_${side}_knob`, knobGeo, matBrass);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(centerX - sgn * (L.doorW * 0.36), 0, L.doorD + 0.006 * S);
    offset.add(knob);

    for (const [hyi, hy] of [[1, L.cabH * 0.34], [2, -L.cabH * 0.34]]) {
      const hinge = makeMesh(`door_${side}_hinge_${hyi}`, hingeBarrelGeo, matBrass);
      hinge.position.set(0, hy, 0.004 * S);
      offset.add(hinge);

      const brk = makeMesh(`door_${side}_corner_${hyi}`, cornerBracketGeo, matBrass);
      brk.position.set(centerX - sgn * (L.doorW * 0.42), hy * 1.24, L.doorD + 0.005 * S);
      offset.add(brk);
    }

    offset.rotation.y = sgn * L.openAng;
    doorRefs[side] = { pivot, offset };
  }
  doorGeo.dispose(); outerPanelGeo.dispose(); slateGeo.dispose();
  hingeBarrelGeo.dispose(); knobGeo.dispose(); cornerBracketGeo.dispose();

  // 4. Optional Overhead Tournament LED Halo Lamp (Structure Knob)
  if (hasLedRing) {
    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.6));
    const lampBase = makeMesh('led_lamp_base', lampBaseGeo, matIron);
    lampBase.position.set(0, L.corniceTopY + 0.008 * S, L.cabD * 0.52);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const armPts = [
      [0, L.corniceTopY + 0.012 * S, L.cabD * 0.52],
      [0, L.corniceTopY + 0.115 * S, L.cabD * 0.58],
      [0, L.corniceTopY + 0.145 * S, L.cabD + 0.115 * S],
      [0, L.corniceTopY + 0.105 * S, L.cabD + 0.185 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.009 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('led_lamp_arm', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.3, 0.86));
    const hoodMesh = markNamedPart(makeMesh('led_lamp_hood', hoodGeo, matIron));
    hoodMesh.position.set(0, L.corniceTopY + 0.095 * S, L.cabD + 0.195 * S);
    hoodMesh.rotation.x = 0.42;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const stripGeo = makeRoundedBox(0.20 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.2);
    const stripMesh = markNamedPart(makeMesh('led_lamp_strip', stripGeo, matLed, false));
    stripMesh.position.set(0, L.corniceTopY + 0.078 * S, L.cabD + 0.188 * S);
    stripMesh.rotation.x = 0.42;
    animGroup.add(stripMesh);
    stripGeo.dispose();

    const braceL = makeStrutBetween('led_lamp_brace_l',
      [-0.032 * S, L.corniceTopY + 0.016 * S, L.cabD * 0.52],
      [-0.085 * S, L.corniceTopY + 0.095 * S, L.cabD + 0.182 * S],
      0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    const braceR = makeStrutBetween('led_lamp_brace_r',
      [0.032 * S, L.corniceTopY + 0.016 * S, L.cabD * 0.52],
      [0.085 * S, L.corniceTopY + 0.095 * S, L.cabD + 0.182 * S],
      0.0045 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    void braceL;
    void braceR;
  }

  // 5. Optional 3D Sculpted Darts Stuck in Target (Structure Knob)
  if (dartCount > 0) {
    const barrelGeo = makeLatheProfile([
      [0, 0],
      [0.0022 * S, 0.022 * S],
      [0.0062 * S, 0.028 * S],
      [0.0068 * S, 0.068 * S],
      [0.0042 * S, 0.074 * S],
      [0.0036 * S, 0.118 * S],
      [0, 0.122 * S]
    ], 10);
    const vaneGeo = makeBeveledExtrude(
      [[0, 0.0], [0.022 * S, 0.012 * S], [0.022 * S, 0.044 * S], [0.006 * S, 0.052 * S], [0, 0.044 * S]],
      0.0024 * S, 0.0006 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );

    const dartSpots = [
      [0.004, 0.002, 0.05, -0.06],
      [-0.012, 0.082, -0.08, 0.04],
      [0.068, 0.048, -0.06, -0.09],
      [-0.078, -0.042, 0.07, 0.08],
      [0.024, 0.088, -0.04, -0.05],
      [0.092, -0.074, 0.09, -0.07]
    ];

    for (let i = 0; i < dartCount; i++) {
      const [dx, dy, rx, ry] = dartSpots[i];
      const dartGrp = makeGroup(`dart_${i + 1}_group`);
      dartGrp.position.set(dx * S, L.boardY + dy * S, L.boardFrontZ - 0.012 * S);
      dartGrp.rotation.set(Math.PI * 0.5 + rx, ry, i * 0.65);

      const barrel = makeMesh(`dart_${i + 1}_barrel`, barrelGeo, i % 2 === 0 ? matBrass : matIron);
      dartGrp.add(barrel);

      const fMat = i % 2 === 0 ? matFlightA : matFlightB;
      for (let v = 0; v < 4; v++) {
        const vane = makeMesh(`dart_${i + 1}_flight_${v + 1}`, vaneGeo, fMat);
        vane.position.set(0, 0.102 * S, 0);
        vane.rotation.y = (v * Math.PI) * 0.5;
        dartGrp.add(vane);
      }
      animGroup.add(dartGrp);
    }
    barrelGeo.dispose();
    vaneGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.boardY, L.boardFrontZ], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.corniceTopY, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.cabW * 0.24, L.ledgeTopY + 0.006 * S, L.cabD + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.cabW * 0.24, L.ledgeTopY + 0.006 * S, L.cabD + 0.022 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(cabMesh, {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorRefs.l.offset, {
    name: 'col_door_l',
    type: 'box',
    parentNode: doorRefs.l.pivot,
    layer: 'prop'
  });
  addAutoCollider(doorRefs.r.offset, {
    name: 'col_door_r',
    type: 'box',
    parentNode: doorRefs.r.pivot,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}