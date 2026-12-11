// Asset: artisan_pizza_cutter | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary rotary pizza wheel cutter with turned ergonomic handle, twin fork yoke, optional blade guard & oak paddle board.

export const meta = {
  id: 'artisan_pizza_cutter',
  name: 'Artisan Pizza Cutter',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_tool', 'rotary_wheel', 'customizable_colorway'],
  sceneTags: ['pizza_cutter', 'kitchen', 'utensil', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary pickup center anchor for tabletop or inventory mounting',
    grip: 'Ergonomic handle midpoint grip for handheld culinary tool use'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_trattoria',
      options: ['classic_trattoria', 'matte_espresso', 'bistro_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.052,
      max: 0.088,
      step: 0.004
    },
    hasBladeGuard: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasCuttingBoard: {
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
      label: 'Classic Trattoria Cutter',
      values: { colorway: 'classic_trattoria', accentColor: '', wheelRadius: 0.068, hasBladeGuard: false, hasCuttingBoard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Slicer',
      values: { colorway: 'matte_espresso', accentColor: '', wheelRadius: 0.052, hasBladeGuard: false, hasCuttingBoard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chef Paddle Set',
      values: { colorway: 'bistro_crimson', accentColor: '', wheelRadius: 0.088, hasBladeGuard: true, hasCuttingBoard: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Oven Edition',
      values: { colorway: 'matte_espresso', accentColor: '#FF9E2C', wheelRadius: 0.072, hasBladeGuard: true, hasCuttingBoard: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Guarded Bistro Cutter',
      values: { colorway: 'bistro_crimson', accentColor: '#00E5FF', wheelRadius: 0.080, hasBladeGuard: true, hasCuttingBoard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_pizza_peel',
    'margherita_pizza_pan',
    'artisan_rolling_pin',
    'olive_oil_cruet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_trattoria', 'matte_espresso', 'bistro_crimson'], 'classic_trattoria');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelRadiusOpt = clamp(options.wheelRadius, 0.052, 0.088, 0.068);
  const hasBladeGuard = Boolean(options.hasBladeGuard);
  const hasCuttingBoard = options.hasCuttingBoard !== undefined ? Boolean(options.hasCuttingBoard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelRadius: wheelRadiusOpt, hasBladeGuard, hasCuttingBoard, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_trattoria: {
      handle: '#8B5A32', grip: '#5A3A22', steel: '#C2CDD8', brass: '#D4A24C',
      board: '#B07B48', guard: '#C93B4B', gem: '#FF9E2C'
    },
    matte_espresso: {
      handle: '#3B3F48', grip: '#262A32', steel: '#B4C0CC', brass: '#C79B52',
      board: '#8F643D', guard: '#2F6FD6', gem: '#00E5FF'
    },
    bistro_crimson: {
      handle: '#C93B4B', grip: '#4A2B26', steel: '#CCD6E0', brass: '#E2B454',
      board: '#A87444', guard: '#FFF6E5', gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_trattoria;
  const gemHex = resolveHex(accentColor, pal.gem);

  const boardH = hasCuttingBoard ? 0.024 * S : 0;
  const rWheel = wheelRadiusOpt * S;
  const rHub = rWheel * 0.34;
  const wheelHalfT = 0.0045 * S;
  const hubHalfT = 0.0115 * S;
  const forkX = hubHalfT + 0.0085 * S;
  const wheelY = boardH + rWheel;
  const wheelZ = 0.130 * S;
  const collarZ = wheelZ - rWheel - 0.036 * S;
  const collarY = wheelY + 0.018 * S;
  const handleLen = 0.215 * S;
  const rPommel = 0.024 * S;
  const rBelly = 0.029 * S;
  const rBolster = 0.022 * S;
  const pommelZ = collarZ - handleLen;
  const approxPitch = Math.atan2(collarY - (boardH + rPommel), collarZ - pommelZ);
  const pommelY = boardH + rPommel / Math.max(0.85, Math.cos(approxPitch));
  const handleAxisLen = Math.hypot(collarY - pommelY, collarZ - pommelZ);
  const handlePitch = Math.atan2(collarY - pommelY, collarZ - pommelZ);
  const boardW = 0.230 * S;
  const boardD = 0.455 * S;
  const boardCenterZ = (wheelZ + pommelZ) * 0.5 - 0.012 * S;

  const L = strictLayout({
    S, boardH, rWheel, rHub, wheelHalfT, hubHalfT, forkX,
    wheelY, wheelZ, collarZ, collarY, handleLen,
    rPommel, rBelly, rBolster, pommelZ, pommelY,
    handleAxisLen, handlePitch, boardW, boardD, boardCenterZ,
    hasBladeGuard, hasCuttingBoard
  });

  const matHandle = makeMat('mat_cutter_handle', 'primary_surface', {
    color: pal.handle, roughness: 0.44, metalness: 0.04,
    microKind: colorway === 'classic_trattoria' ? 'wood' : 'rubber'
  });
  const matGrip = makeMat('mat_cutter_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.80, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBoard = makeMat('mat_cutter_board', 'wood_natural', {
    color: pal.board, roughness: 0.74, metalness: 0.02
  });
  const matGuard = makeMat('mat_cutter_guard', 'cloth_accent', {
    color: pal.guard, roughness: 0.36, metalness: 0.06
  });
  const matGem = makeMat('mat_cutter_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_trattoria;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cutter_handle) matByName.mat_cutter_handle.color.set(p.handle);
    if (matByName.mat_cutter_grip) matByName.mat_cutter_grip.color.set(p.grip);
    if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
    if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
    if (matByName.mat_cutter_board) matByName.mat_cutter_board.color.set(p.board);
    if (matByName.mat_cutter_guard) matByName.mat_cutter_guard.color.set(p.guard);
    if (matByName.mat_cutter_gem) {
      matByName.mat_cutter_gem.color.set(gHex);
      setDayEmissive(matByName.mat_cutter_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_cutter_gem, gHex, 1.35);
    }
  });

  // --- 1. Rotary Blade Wheel Assembly (Zeroed Pivot at Axle Center) ---
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x' }
  }));

  const wheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hubHalfT],
    [L.rHub * 0.88, -L.hubHalfT],
    [L.rHub, -L.wheelHalfT * 1.15],
    [L.rWheel * 0.62, -L.wheelHalfT * 0.82],
    [L.rWheel * 0.82, -L.wheelHalfT * 0.96],
    [L.rWheel * 0.91, -L.wheelHalfT * 0.45],
    [L.rWheel, 0],
    [L.rWheel * 0.91, L.wheelHalfT * 0.45],
    [L.rWheel * 0.82, L.wheelHalfT * 0.96],
    [L.rWheel * 0.62, L.wheelHalfT * 0.82],
    [L.rHub, L.wheelHalfT * 1.15],
    [L.rHub * 0.88, L.hubHalfT],
    [0, L.hubHalfT]
  ], 28));
  const wheelMesh = markNamedPart(makeMesh('cutter_blade_wheel', wheelGeo, matSteel));
  wheelMesh.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(wheelMesh);
  wheelGeo.dispose();

  const hubCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hubHalfT * 1.06],
    [L.rHub * 0.72, -L.hubHalfT * 1.06],
    [L.rHub * 0.78, -L.hubHalfT * 0.65],
    [L.rHub * 0.78, L.hubHalfT * 0.65],
    [L.rHub * 0.72, L.hubHalfT * 1.06],
    [0, L.hubHalfT * 1.06]
  ], 18));
  const hubCollarMesh = makeMesh('cutter_wheel_hub_ring', hubCollarGeo, matBrass);
  hubCollarMesh.rotation.z = -Math.PI * 0.5;
  wheelPivot.add(hubCollarMesh);
  hubCollarGeo.dispose();

  const wheelRivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const ry = Math.cos(a) * (L.rHub * 0.52);
    const rz = Math.sin(a) * (L.rHub * 0.52);
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`wheel_hub_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, wheelRivetGeo, matSteel);
      rv.position.set(sx * (L.hubHalfT * 1.02), ry, rz);
      wheelPivot.add(rv);
    }
  }
  wheelRivetGeo.dispose();

  // --- 2. Twin Fork Yoke, Axle Pin & Bosses ---
  const axlePin = makeStrutBetween(
    'cutter_axle_pin',
    [-L.forkX - 0.005 * S, L.wheelY, L.wheelZ],
    [L.forkX + 0.005 * S, L.wheelY, L.wheelZ],
    0.0068 * S, matBrass, { embed: 0.002 * S, radialSeg: 12, parent: animGroup }
  );
  markNamedPart(axlePin);

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S], [0.013 * S, -0.006 * S], [0.014 * S, 0.002 * S],
    [0.011 * S, 0.007 * S], [0, 0.008 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.008 * S, L.collarY, L.collarZ - 0.018 * S],
      [sx * (L.forkX * 0.84), L.collarY + 0.004 * S, L.collarZ + 0.020 * S],
      [sx * L.forkX, (L.collarY + L.wheelY) * 0.5 + 0.003 * S, (L.collarZ + L.wheelZ) * 0.52],
      [sx * L.forkX, L.wheelY, L.wheelZ]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts, [0.0105 * S, 0.0095 * S, 0.0088 * S, 0.0096 * S], 14, 8, { profile: 'strap', aspect: 1.55 }
    ));
    animGroup.add(markNamedPart(makeMesh(`cutter_fork_arm_${sideTag}`, armGeo, matSteel)));
    armGeo.dispose();

    const boss = makeMesh(`cutter_axle_boss_${sideTag}`, bossGeo, matBrass);
    boss.position.set(sx * (L.forkX + 0.002 * S), L.wheelY, L.wheelZ);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // --- 3. Sculpted Ergonomic Handle, Thumb Guard & Pommel ---
  const handleGroup = new THREE.Group();
  handleGroup.name = 'cutter_handle_group';
  handleGroup.position.set(0, L.pommelY, L.pommelZ);
  handleGroup.rotation.x = -L.handlePitch;
  animGroup.add(handleGroup);

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rPommel * 0.68, 0.003 * S],
    [L.rPommel, 0.018 * S],
    [L.rBelly * 0.96, L.handleAxisLen * 0.24],
    [L.rBelly, L.handleAxisLen * 0.48],
    [L.rBelly * 0.88, L.handleAxisLen * 0.72],
    [L.rBolster * 0.96, L.handleAxisLen * 0.88],
    [L.rBolster * 0.92, L.handleAxisLen],
    [0, L.handleAxisLen]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('cutter_handle_body', handleGeo, matHandle));
  handleMesh.rotation.x = Math.PI * 0.5;
  handleGroup.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [L.rBelly * 0.95, L.handleAxisLen * 0.26],
    [L.rBelly * 1.045, L.handleAxisLen * 0.30],
    [L.rBelly * 1.055, L.handleAxisLen * 0.50],
    [L.rBelly * 0.96, L.handleAxisLen * 0.68],
    [L.rBelly * 0.89, L.handleAxisLen * 0.72]
  ], 18);
  const gripMesh = makeMesh('cutter_handle_grip_sleeve', gripGeo, matGrip);
  gripMesh.rotation.x = Math.PI * 0.5;
  handleGroup.add(gripMesh);
  gripGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.90, -0.007 * S],
    [L.rBelly * 1.09, -0.006 * S],
    [L.rBelly * 1.09, 0.006 * S],
    [L.rBelly * 0.90, 0.007 * S]
  ], 18));
  for (const [bIdx, bFrac] of [[1, 0.26], [2, 0.71]]) {
    const band = makeMesh(`cutter_handle_band_${bIdx}`, bandGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.z = L.handleAxisLen * bFrac;
    handleGroup.add(band);
  }
  bandGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleAxisLen * 0.84],
    [L.rBolster * 1.10, L.handleAxisLen * 0.86],
    [L.rBolster * 1.16, L.handleAxisLen * 0.94],
    [L.rBolster * 1.02, L.handleAxisLen + 0.018 * S],
    [0, L.handleAxisLen + 0.022 * S]
  ], 18));
  const bolsterMesh = markNamedPart(makeMesh('cutter_bolster_ferrule', bolsterGeo, matBrass));
  bolsterMesh.rotation.x = Math.PI * 0.5;
  handleGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const guardPts = [
    [-0.030 * S, -0.026 * S], [0.030 * S, -0.026 * S],
    [0.038 * S, 0.008 * S], [0.022 * S, 0.044 * S],
    [0, 0.052 * S], [-0.022 * S, 0.044 * S],
    [-0.038 * S, 0.008 * S]
  ];
  const thumbGuardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const thumbGuard = markNamedPart(makeMesh('cutter_thumb_guard', thumbGuardGeo, matSteel));
  thumbGuard.position.set(0, 0.004 * S, L.handleAxisLen + 0.004 * S);
  handleGroup.add(thumbGuard);
  thumbGuardGeo.dispose();

  const emblemGem = markNamedPart(makeMesh(
    'cutter_emblem_gem',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))),
    matGem, false
  ));
  emblemGem.position.set(0, 0.034 * S, L.handleAxisLen + 0.004 * S);
  emblemGem.scale.set(1.0, 1.0, 0.72);
  handleGroup.add(emblemGem);

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [L.rPommel * 0.72, -0.009 * S],
    [L.rPommel * 0.96, 0.004 * S], [L.rPommel * 0.92, 0.016 * S], [0, 0.016 * S]
  ], 16));
  const pommelCap = makeMesh('cutter_pommel_cap', pommelCapGeo, matBrass);
  pommelCap.rotation.x = Math.PI * 0.5;
  handleGroup.add(pommelCap);
  pommelCapGeo.dispose();

  const hangLoopGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 16);
  const hangLoop = makeMesh('cutter_hang_loop', hangLoopGeo, matBrass);
  hangLoop.rotation.y = Math.PI * 0.5;
  hangLoop.position.set(0, 0, -0.018 * S);
  handleGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // --- 4. Optional Clip-On Safety Blade Guard (Structure Knob 1) ---
  if (L.hasBladeGuard) {
    const guardArchPts = [];
    const rArch = L.rWheel + 0.009 * S;
    for (let k = 0; k <= 12; k++) {
      const deg = 12 + (k / 12) * 144;
      const rad = (deg * Math.PI) / 180;
      guardArchPts.push([0, L.wheelY + Math.sin(rad) * rArch, L.wheelZ + Math.cos(rad) * rArch]);
    }
    const guardArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      guardArchPts, 0.0125 * S, 18, 8, { profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0] }
    ));
    animGroup.add(markNamedPart(makeMesh('cutter_blade_guard_arch', guardArchGeo, matGuard)));
    guardArchGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.022 * S, 0.026 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const clip = makeMesh(`blade_guard_clip_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
      clip.position.set(sx * (L.forkX + 0.004 * S), L.wheelY + L.rWheel * 0.52, L.wheelZ - L.rWheel * 0.42);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const pullTab = makeMesh('blade_guard_pull_tab', pullTabGeo, matGuard);
    pullTab.position.set(0, L.wheelY + rArch + 0.008 * S, L.wheelZ + 0.018 * S);
    animGroup.add(pullTab);
    pullTabGeo.dispose();
  }

  // --- 5. Optional Artisan Oak Pizza Paddle Board (Structure Knob 2) ---
  if (L.hasCuttingBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.010 * S, { segments: 2, smoothness: 2.35 });
    const boardMesh = markNamedPart(makeMesh('cutter_oak_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, L.boardCenterZ);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const paddleHandleGeo = makeRoundedBox(0.064 * S, L.boardH * 0.86, 0.095 * S, 0.008 * S, { segments: 2, smoothness: 2.35 });
    const paddleHandle = makeMesh('board_paddle_tail', paddleHandleGeo, matBoard);
    paddleHandle.position.set(0, L.boardH * 0.46, L.boardCenterZ - L.boardD * 0.5 - 0.036 * S);
    animGroup.add(paddleHandle);
    paddleHandleGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14);
    const grommet = makeMesh('board_hang_grommet', grommetGeo, matBrass);
    grommet.rotation.x = Math.PI * 0.5;
    grommet.position.set(0, L.boardH * 0.88, L.boardCenterZ - L.boardD * 0.5 - 0.056 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.072 * S, 0.003 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`board_cradle_rail_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matBrass);
      rail.position.set(sx * (L.wheelHalfT + 0.016 * S), L.boardH + 0.004 * S, L.wheelZ);
      animGroup.add(rail);
    }
    cradleGeo.dispose();

    const matBoardDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#4A2B14';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#4A2B14';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FORNO', w * 0.5, h * 0.38, w - 36);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('ARTISAN CUTTER', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: true });
    mountSurfaceDecal('board_brand_stamp', boardMesh, matBoardDecal, [0.095 * S, 0.048 * S], {
      face: '+y',
      offsetUV: [0.058 * S, -0.145 * S],
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  // --- 6. Standard Sockets & Physics Collider ---
  addSocket('pickup_center', animGroup, [0, L.wheelY, L.boardCenterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, (L.pommelY + L.collarY) * 0.5, (L.pommelZ + L.collarZ) * 0.5], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_pizza_cutter_main',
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