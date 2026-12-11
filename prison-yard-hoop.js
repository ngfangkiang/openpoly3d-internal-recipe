// Asset: prison_yard_hoop | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Blueprint: Industrial prison yard cantilevered basketball hoop with concrete plinth, gooseneck post, stenciled steel backboard, breakaway rim + woven chain net, optional cage floodlight & pole pad/basketball.

export const meta = {
  id: 'prison_yard_hoop',
  name: 'Prison Yard Basketball Hoop',
  pack: 'prison_escape',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'yard_recreation', 'breakaway_rim', 'night_floodlight', 'customizable_colorway'],
  sceneTags: ['prison', 'yard', 'basketball', 'hoop', 'industrial', 'chain_net', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    rim_target: 'Center of the basketball rim opening for shot scoring or impact VFX',
    top_stack: 'Top center of the steel backboard frame for mounting cameras, pigeons, or banners',
    slot_1: 'Front-left corner of the concrete plinth for placing water bottles, radios, or chalk bags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_yard',
      options: ['rusted_yard', 'cellblock_slate', 'hazard_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 3.8,
      step: 0.2
    },
    hasFloodlight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallAndPad: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Yard Classic',
      values: { colorway: 'rusted_yard', accentColor: '', postHeight: 3.2, hasFloodlight: true, hasBallAndPad: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Low-Security Hoop',
      values: { colorway: 'cellblock_slate', accentColor: '', postHeight: 2.6, hasFloodlight: false, hasBallAndPad: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Max-Security Court',
      values: { colorway: 'hazard_orange', accentColor: '', postHeight: 3.8, hasFloodlight: true, hasBallAndPad: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Yard Floodlit',
      values: { colorway: 'cellblock_slate', accentColor: '#FF9E2C', postHeight: 3.2, hasFloodlight: true, hasBallAndPad: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Day Yard Practice Hoop',
      values: { colorway: 'hazard_orange', accentColor: '#00E5FF', postHeight: 3.0, hasFloodlight: false, hasBallAndPad: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_yard_bench',
    'prison_barbed_fence',
    'prison_weight_rack',
    'prison_watchtower_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_yard', 'cellblock_slate', 'hazard_orange'], 'rusted_yard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.6, 3.8, 3.2);
  const hasFloodlight = options.hasFloodlight !== undefined ? Boolean(options.hasFloodlight) : true;
  const hasBallAndPad = options.hasBallAndPad !== undefined ? Boolean(options.hasBallAndPad) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasFloodlight, hasBallAndPad, nightMode, scale: scaleVal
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
    rusted_yard:     { concrete: '#7D8288', steel: '#4D555E', frame: '#363C44', board: '#C9CDD1', rim: '#D95426', chain: '#B0BAC4', pad: '#3B4A5A', ball: '#C95A28', lamp: '#FF9E2C' },
    cellblock_slate: { concrete: '#6F757D', steel: '#3D4652', frame: '#2B313A', board: '#B8C0C8', rim: '#C93B2B', chain: '#9AA6B2', pad: '#2D3844', ball: '#B85226', lamp: '#FFE2A8' },
    hazard_orange:   { concrete: '#84888E', steel: '#596068', frame: '#2E333B', board: '#D6D9DC', rim: '#E86A1C', chain: '#BAC4CE', pad: '#C96A1E', ball: '#D46224', lamp: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_yard;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const plinthW = 0.96 * S;
  const plinthD = 0.96 * S;
  const plinthH = 0.14 * S;
  const collarW = 0.56 * S;
  const collarH = 0.15 * S;
  const collarTopY = plinthH + collarH;
  const postZ = -0.22 * S;
  const rPost = 0.084 * S;
  const boardZ = 0.44 * S;
  const boardW = 1.54 * S;
  const boardH = 1.02 * S;
  const boardD = 0.068 * S;
  const boardBorder = 0.072 * S;
  const boardRecess = 0.022 * S;
  const rimY = postHeight * S - 0.34 * S;
  const boardCenterY = rimY + 0.24 * S;
  const rRim = 0.23 * S;
  const rRimTube = 0.015 * S;
  const rimBracketZ = 0.095 * S;
  const netDropH = 0.42 * S;
  const rBall = 0.122 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, collarW, collarH, collarTopY,
    postZ, rPost, boardZ, boardW, boardH, boardD, boardBorder, boardRecess,
    rimY, boardCenterY, rRim, rRimTube, rimBracketZ, netDropH, rBall
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_hoop_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_hoop_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hoop_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBoard = makeMat('mat_hoop_board', 'primary_surface', {
    color: pal.board, roughness: 0.52, metalness: 0.32, hdrMetalness: 0.55, weathering: 'subtle'
  });
  const matRim = makeMat('mat_hoop_rim', 'metal_hardware', {
    color: pal.rim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matChain = makeMat('mat_hoop_chain', 'metal_hardware', {
    color: pal.chain, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matBall = makeMat('mat_hoop_ball', 'organic_skin', {
    color: pal.ball, roughness: 0.80, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_hoop_lens', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLamp = makeMat('mat_hoop_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_yard;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_hoop_concrete) matByName.mat_hoop_concrete.color.set(p.concrete);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_frame) matByName.mat_hoop_frame.color.set(p.frame);
    if (matByName.mat_hoop_board) matByName.mat_hoop_board.color.set(p.board);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_chain) matByName.mat_hoop_chain.color.set(p.chain);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(p.pad);
    if (matByName.mat_hoop_ball) matByName.mat_hoop_ball.color.set(p.ball);
    if (matByName.mat_hoop_lamp) {
      matByName.mat_hoop_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_hoop_lamp, lHex, 0.16);
      setNightEmissive(matByName.mat_hoop_lamp, lHex, 1.65);
    }
  });

  // 1. Concrete Plinth, Upper Collar & Heavy Bolted Steel Flange
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, { segments: 2, smoothness: smooth, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('hoop_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.postZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeRoundedBox(L.collarW, L.collarH + 0.015 * S, L.collarW, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.90 });
  const collarMesh = markNamedPart(makeMesh('hoop_concrete_collar', collarGeo, matConcrete));
  collarMesh.position.set(0, L.plinthH + (L.collarH - 0.015 * S) * 0.5, L.postZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangeH = 0.036 * S;
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, flangeH, 0.38 * S, 0.008 * S, 1, 2.8));
  const flangeMesh = markNamedPart(makeMesh('hoop_base_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, L.collarTopY + flangeH * 0.5 - 0.008 * S, L.postZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.026 * S, 6);
  const washerGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.008 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * 0.135 * S;
      const bz = L.postZ + sz * 0.135 * S;
      const washer = makeMesh(`hoop_flange_washer_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, washerGeo, matSteel);
      washer.position.set(bx, L.collarTopY + flangeH - 0.004 * S, bz);
      const bolt = makeMesh(`hoop_flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChain);
      bolt.position.set(bx, L.collarTopY + flangeH + 0.008 * S, bz);
      animGroup.add(washer, bolt);
    }
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.115 * S, 0], [0, 0.21 * S]],
    0.020 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  for (let gi = 0; gi < 4; gi++) {
    const ang = gi * Math.PI * 0.5;
    const gusset = makeMesh(`hoop_base_gusset_${gi + 1}`, gussetGeo, matFrame);
    gusset.position.set(
      Math.cos(ang) * (L.rPost - 0.014 * S),
      L.collarTopY + flangeH - 0.010 * S,
      L.postZ - Math.sin(ang) * (L.rPost - 0.014 * S)
    );
    gusset.rotation.y = ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Heavy Gooseneck Cantilever Steel Post & Structural Braces
  const neckBendY = L.boardCenterY - 0.26 * S;
  const armEndZ = L.boardZ - L.boardD * 0.5 + 0.012 * S;
  const postPts = [
    [0, L.collarTopY - 0.02 * S, L.postZ],
    [0, L.collarTopY + 0.55 * S, L.postZ],
    [0, neckBendY - 0.35 * S, L.postZ],
    [0, neckBendY, L.postZ],
    [0, L.boardCenterY - 0.07 * S, L.postZ + 0.14 * S],
    [0, L.boardCenterY, L.postZ + 0.34 * S],
    [0, L.boardCenterY, armEndZ]
  ];
  const postRadii = [L.rPost * 1.04, L.rPost, L.rPost, L.rPost, L.rPost * 0.95, L.rPost * 0.90, L.rPost * 0.88];
  const postGeo = makeTaperedTube(postPts, postRadii, 28, 12, { capEnds: true });
  const postMesh = markNamedPart(makeMesh('hoop_gooseneck_post', postGeo, matSteel));
  animGroup.add(postMesh);
  postGeo.dispose();

  const clampRingGeo = new THREE.TorusGeometry(L.rPost * 1.08, 0.018 * S, 8, 16);
  for (const [ci, cy] of [[1, L.collarTopY + 0.32 * S], [2, neckBendY - 0.24 * S]]) {
    const ring = makeMesh(`hoop_post_collar_${ci}`, clampRingGeo, matFrame);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, cy, L.postZ);
    animGroup.add(ring);
  }
  clampRingGeo.dispose();

  makeStrutBetween('hoop_knee_brace',
    [0, neckBendY - 0.44 * S, L.postZ + 0.02 * S],
    [0, L.boardCenterY - 0.02 * S, armEndZ - 0.16 * S],
    0.032 * S, matFrame, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Industrial Steel Backboard, Rear H-Frame Channels & Stencil Decals
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.boardBorder, L.boardRecess, 0.014 * S, { face: '+z' });
  const boardMesh = markNamedPart(makeMesh('hoop_backboard', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.34 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('hoop_rear_mount_plate', rearPlateGeo, matFrame));
  rearPlate.position.set(0, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.014 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.86, 0.056 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const [bi, dy] of [[1, L.boardH * 0.32], [2, -L.boardH * 0.32]]) {
    const hBar = makeMesh(`hoop_rear_hbar_${bi}`, hBarGeo, matFrame);
    hBar.position.set(0, L.boardCenterY + dy, L.boardZ - L.boardD * 0.5 - 0.012 * S);
    animGroup.add(hBar);
  }
  hBarGeo.dispose();

  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.boardH * 0.72, 0.038 * S, 0.006 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const vBar = makeMesh(`hoop_rear_vbar_${tag}`, vBarGeo, matFrame);
    vBar.position.set(sgn * L.boardW * 0.34, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.016 * S);
    animGroup.add(vBar);

    makeStrutBetween(`hoop_v_brace_${tag}`,
      [0, neckBendY + 0.02 * S, L.postZ + 0.04 * S],
      [sgn * L.boardW * 0.34, L.boardCenterY + L.boardH * 0.24, L.boardZ - L.boardD * 0.5 - 0.012 * S],
      0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 7, parent: animGroup }
    );
  }
  vBarGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_hoop_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4D7DB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(92, 68, 48, 0.14)';
    ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
    ctx2d.fillRect(w * 0.04, h * 0.06, w * 0.12, h * 0.08);
    ctx2d.strokeStyle = '#C94420';
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const sqW = w * 0.36;
    const sqH = h * 0.40;
    const sqX = (w - sqW) * 0.5;
    const sqY = h * 0.45;
    ctx2d.strokeStyle = '#C94420';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
    ctx2d.fillStyle = '#363C44';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('YARD 04', 40, 74, w * 0.38);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BLOCK B', w - 40, 74, w * 0.38);
  }, { width: 512, height: 384, roughness: 0.56, metalness: 0.18, transparent: false });

  mountSurfaceDecal('hoop_board_stencil', boardMesh, matBoardDecal,
    [L.boardW - L.boardBorder * 2.15, L.boardH - L.boardBorder * 2.15], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.boardRecess,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    }
  );

  const matRearDecal = makeCanvasDecal('mat_hoop_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E0B228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 18, h);
      ctx2d.lineTo(sx - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(18, 28, w - 36, h - 56);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DOC-04', w * 0.5, h * 0.62, w - 52);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12, transparent: false });

  mountSurfaceDecal('hoop_rear_plate_stencil', rearPlate, matRearDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Breakaway Spring Rim & Woven Metal Chain Net
  const rimPivot = markNamedPart(mountPivotAtLocal('rim_pivot', animGroup, [0, L.rimY, L.boardZ + L.boardD * 0.5], {
    role: 'breakaway_rim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] }
  }));

  const rimMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  const rimMount = markNamedPart(makeMesh('hoop_rim_mount_plate', rimMountGeo, matRim));
  rimMount.position.set(0, -0.02 * S, 0.004 * S);
  rimPivot.add(rimMount);
  rimMountGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, L.rimBracketZ, 0.008 * S, 1, 2.8));
  const springBox = makeMesh('hoop_rim_spring_housing', springBoxGeo, matRim);
  springBox.position.set(0, -0.022 * S, L.rimBracketZ * 0.5);
  rimPivot.add(springBox);
  springBoxGeo.dispose();

  const rimCenterZ = L.rimBracketZ + L.rRim;
  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 28);
  const rimMesh = markNamedPart(makeMesh('hoop_rim_ring', rimGeo, matRim));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, 0, rimCenterZ);
  rimPivot.add(rimMesh);
  rimGeo.dispose();

  const rimSideBraceGeo = makeStrutBetween('hoop_rim_brace_l',
    [0.055 * S, -0.045 * S, 0.02 * S],
    [L.rRim * 0.72, -0.004 * S, rimCenterZ - L.rRim * 0.65],
    0.011 * S, matRim, { embed: 0.01 * S, radialSeg: 6, parent: rimPivot }
  );
  void rimSideBraceGeo;
  makeStrutBetween('hoop_rim_brace_r',
    [-0.055 * S, -0.045 * S, 0.02 * S],
    [-L.rRim * 0.72, -0.004 * S, rimCenterZ - L.rRim * 0.65],
    0.011 * S, matRim, { embed: 0.01 * S, radialSeg: 6, parent: rimPivot }
  );

  // Woven 10-strand cross-helical steel chain net
  const netStrands = 10;
  const hookGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 5, 8);
  for (let i = 0; i < netStrands; i++) {
    const a0 = (i / netStrands) * Math.PI * 2;
    const hook = makeMesh(`hoop_net_hook_${i + 1}`, hookGeo, matChain);
    hook.position.set(Math.cos(a0) * L.rRim, -L.rRimTube * 1.15, rimCenterZ + Math.sin(a0) * L.rRim);
    hook.rotation.y = -a0;
    rimPivot.add(hook);

    for (const dir of [-1, 1]) {
      const pts = [];
      const steps = 6;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const twist = dir * t * (Math.PI * 2 / netStrands) * 1.5;
        const ang = a0 + twist;
        const rad = L.rRim * (0.94 * (1 - t) + 0.56 * t + 0.06 * Math.pow(t, 3));
        const yPos = -L.rRimTube * 0.9 - t * L.netDropH;
        pts.push([Math.cos(ang) * rad, yPos, rimCenterZ + Math.sin(ang) * rad]);
      }
      const strandGeo = makeTaperedTube(pts, 0.0058 * S, 10, 5, { capEnds: true });
      const strand = makeMesh(`hoop_chain_${dir > 0 ? 'cw' : 'ccw'}_${i + 1}`, strandGeo, matChain);
      rimPivot.add(strand);
      strandGeo.dispose();
    }
  }
  hookGeo.dispose();

  const netMidRingGeo = new THREE.TorusGeometry(L.rRim * 0.75, 0.0055 * S, 6, 20);
  const netMidRing = makeMesh('hoop_chain_mid_ring', netMidRingGeo, matChain);
  netMidRing.rotation.x = Math.PI * 0.5;
  netMidRing.position.set(0, -L.netDropH * 0.52, rimCenterZ);
  rimPivot.add(netMidRing);
  netMidRingGeo.dispose();

  // 5. Structure Knob A: Overhead Prison Yard Cage Floodlight + Asymmetric Side Conduit
  if (hasFloodlight) {
    const lampBaseY = L.boardCenterY + L.boardH * 0.5 + 0.06 * S;
    const lampPivotY = lampBaseY + 0.30 * S;
    const lampZ = L.boardZ - 0.14 * S;

    const riserPts = [
      [0, L.boardCenterY + 0.02 * S, L.postZ + 0.24 * S],
      [0, lampBaseY + 0.14 * S, L.postZ + 0.24 * S],
      [0, lampPivotY, lampZ - 0.06 * S]
    ];
    const riserGeo = makeTaperedTube(riserPts, 0.028 * S, 14, 8, { capEnds: true });
    const riserMesh = markNamedPart(makeMesh('hoop_floodlight_arm', riserGeo, matFrame));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const lampHousingGeo = makeRecessedPanel(0.42 * S, 0.24 * S, 0.16 * S, 0.036 * S, 0.055 * S, 0.012 * S, { face: '+z' });
    const lampHousing = markNamedPart(makeMesh('hoop_floodlight_housing', lampHousingGeo, matFrame));
    lampHousing.position.set(0, lampPivotY, lampZ);
    lampHousing.rotation.x = 0.52;
    animGroup.add(lampHousing);
    lampHousingGeo.dispose();

    const lampCoreGeo = makeRoundedBox(0.32 * S, 0.15 * S, 0.026 * S, 0.006 * S, 1, 2.4);
    const lampCore = markNamedPart(makeMesh('hoop_floodlight_core', lampCoreGeo, matLamp, false));
    lampCore.position.set(0, 0, 0.032 * S);
    lampHousing.add(lampCore);
    lampCoreGeo.dispose();

    const lampLensGeo = makeRoundedBox(0.34 * S, 0.165 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const lampLens = makeMesh('hoop_floodlight_lens', lampLensGeo, matGlass, false);
    lampLens.position.set(0, 0, 0.072 * S);
    lampHousing.add(lampLens);
    lampLensGeo.dispose();

    const cageBarGeo = makeRoundedBox(0.38 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (const [ci, cy] of [[1, -0.05 * S], [2, 0], [3, 0.05 * S]]) {
      const bar = makeMesh(`hoop_floodlight_cage_${ci}`, cageBarGeo, matChain);
      bar.position.set(0, cy, 0.088 * S);
      lampHousing.add(bar);
    }
    cageBarGeo.dispose();

    const finGeo = makeRoundedBox(0.34 * S, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.4);
    for (let fi = 0; fi < 4; fi++) {
      const fin = makeMesh(`hoop_floodlight_fin_${fi + 1}`, finGeo, matSteel);
      fin.position.set(0, (-0.06 + fi * 0.04) * S, -0.086 * S);
      lampHousing.add(fin);
    }
    finGeo.dispose();

    // Asymmetric left-side (+X) electrical conduit & junction box
    const jBoxY = L.collarTopY + 1.18 * S;
    const jBoxX = L.rPost + 0.055 * S;
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.12 * S, 0.010 * S, 1, 2.8));
    const jBox = markNamedPart(makeMesh('hoop_junction_box', jBoxGeo, matFrame));
    jBox.position.set(jBoxX, jBoxY, L.postZ);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const statusLed = makeMesh('hoop_junction_led', ledGeo, matLamp, false);
    statusLed.position.set(jBoxX + 0.052 * S, jBoxY + 0.045 * S, L.postZ + 0.025 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const conduitPts = [
      [jBoxX, L.collarTopY + 0.04 * S, L.postZ],
      [jBoxX, jBoxY, L.postZ],
      [jBoxX, neckBendY - 0.05 * S, L.postZ],
      [0.05 * S, lampBaseY + 0.14 * S, L.postZ + 0.22 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 16, 6, { capEnds: true });
    const conduit = makeMesh('hoop_power_conduit', conduitGeo, matChain);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // 6. Structure Knob B: Wrapped Safety Pole Pad & Scuffed Yard Basketball
  if (hasBallAndPad) {
    const padH = Math.min(1.18 * S, (neckBendY - L.collarTopY - 0.45 * S));
    const padCenterY = L.collarTopY + 0.36 * S + padH * 0.5;
    const padGeo = makeRoundedBox(L.rPost * 2.55, padH, L.rPost * 2.55, 0.036 * S, { segments: 2, smoothness: 2.3 });
    const padMesh = markNamedPart(makeMesh('hoop_pole_pad', padGeo, matPad));
    padMesh.position.set(0, padCenterY, L.postZ + 0.006 * S);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapGeo = makeRoundedBox(L.rPost * 2.68, 0.036 * S, L.rPost * 2.68, 0.012 * S, 1, 2.5);
    for (const [si, dy] of [[1, -padH * 0.36], [2, 0], [3, padH * 0.36]]) {
      const strap = makeMesh(`hoop_pad_strap_${si}`, strapGeo, matRubber);
      strap.position.set(0, padCenterY + dy, L.postZ + 0.006 * S);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    const ballX = -0.29 * S;
    const ballZ = L.postZ + 0.28 * S;
    const ballY = L.plinthH + L.rBall - 0.008 * S;
    const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
    const ballMesh = markNamedPart(makeMesh('hoop_yard_basketball', ballGeo, matBall));
    ballMesh.position.set(ballX, ballY, ballZ);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const seamGeo = new THREE.TorusGeometry(L.rBall * 1.005, 0.0045 * S, 6, 24);
    for (const [si, rot] of [[1, [0, 0, 0]], [2, [Math.PI * 0.5, 0, 0]], [3, [0, Math.PI * 0.5, 0.35]]]) {
      const seam = makeMesh(`hoop_ball_seam_${si}`, seamGeo, matRubber);
      seam.rotation.set(rot[0], rot[1], rot[2]);
      ballMesh.add(seam);
    }
    seamGeo.dispose();
  }

  // 7. Sockets & Tight Analytical Colliders (allows walking under cantilevered rim)
  addSocket('rim_target', rimPivot, [0, 0.02 * S, rimCenterZ], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.boardCenterY + L.boardH * 0.5, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.28 * S, L.plinthH, L.postZ + 0.28 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_hoop_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.collarTopY * 0.5, L.postZ],
    halfExtents: [L.plinthW * 0.5, L.collarTopY * 0.5, L.plinthD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_post',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.collarTopY + L.boardCenterY) * 0.5, L.postZ],
    halfExtents: [L.rPost * 1.4, (L.boardCenterY - L.collarTopY) * 0.5, L.rPost * 1.4],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ + 0.14 * S],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5, 0.24 * S],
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