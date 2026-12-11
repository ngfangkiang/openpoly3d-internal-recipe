// Asset: wedged_stoneware_clay | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted ram's-head wedged stoneware clay loaf on a canvas-lined oak wedging board with studio pottery tools.
export const meta = {
  id: 'wedged_stoneware_clay',
  name: 'Wedged Stoneware Clay',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'studio_prop', 'customizable_colorway'],
  sceneTags: ['pottery', 'ceramics', 'clay', 'stoneware', 'crafting', 'artisan', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the wedged clay loaf for stamps or small studio props',
    front_entry: 'Front working edge of the wedging board facing the potter',
    slot_1: 'Right-hand work zone on the wedging board for cut slabs or pottery tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'buff_stoneware',
      options: ['buff_stoneware', 'speckled_terracotta', 'dark_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    loafSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasSlicedSlab: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStudioTools: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Buff Stoneware Studio Set',
      values: { colorway: 'buff_stoneware', accentColor: '', loafSize: 1.0, hasSlicedSlab: true, hasStudioTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Basalt Loaf',
      values: { colorway: 'dark_basalt', accentColor: '', loafSize: 0.8, hasSlicedSlab: false, hasStudioTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Terracotta Batch',
      values: { colorway: 'speckled_terracotta', accentColor: '', loafSize: 1.25, hasSlicedSlab: true, hasStudioTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Kiln Studio',
      values: { colorway: 'dark_basalt', accentColor: '#FF9E2C', loafSize: 1.05, hasSlicedSlab: true, hasStudioTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Whole Terracotta & Tools',
      values: { colorway: 'speckled_terracotta', accentColor: '#38B2AC', loafSize: 1.15, hasSlicedSlab: false, hasStudioTools: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'potters_kick_wheel',
    'bisque_ceramic_vase',
    'glaze_mixing_bucket',
    'kiln_brick_oven'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['buff_stoneware', 'speckled_terracotta', 'dark_basalt'], 'buff_stoneware');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const loafSize = clamp(options.loafSize, 0.8, 1.25, 1.0);
  const hasSlicedSlab = options.hasSlicedSlab !== undefined ? Boolean(options.hasSlicedSlab) : true;
  const hasStudioTools = options.hasStudioTools !== undefined ? Boolean(options.hasStudioTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, loafSize, hasSlicedSlab, hasStudioTools, nightMode, scale: scaleVal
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
    buff_stoneware:      { clay: '#B89A7A', clayFold: '#A68768', slip: '#9E8162', wood: '#9C6B3F', darkWood: '#6E4726', canvas: '#E8DEC8', bowl: '#3D5A6C', sponge: '#D9B675', brass: '#D4A24C', steel: '#B8C4D0', glow: '#FF9E2C' },
    speckled_terracotta: { clay: '#A85D44', clayFold: '#944D36', slip: '#8C4832', wood: '#7D4F2A', darkWood: '#56341C', canvas: '#EAE0CC', bowl: '#356E68', sponge: '#D6B172', brass: '#D48A4C', steel: '#B4BFC9', glow: '#FF8C42' },
    dark_basalt:         { clay: '#4E4C52', clayFold: '#3E3C42', slip: '#36343A', wood: '#B38E63', darkWood: '#7A5B39', canvas: '#DFD6C5', bowl: '#C9B79C', sponge: '#CCA96C', brass: '#C8A355', steel: '#C2CDD8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.buff_stoneware;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = 0.84 * S;
  const boardD = 0.64 * S;
  const footH = 0.022 * S;
  const boardH = 0.044 * S;
  const boardTopY = footH + boardH;
  const matH = 0.010 * S;
  const matW = boardW - 0.060 * S;
  const matD = boardD - 0.060 * S;
  const matTopY = boardTopY + matH - 0.002 * S;
  const loafX = -0.05 * S;
  const loafZ = 0.01 * S;
  const rLoaf = 0.145 * S * loafSize;
  const slabX = Math.min(boardW * 0.5 - 0.115 * S, Math.max(0.205 * S, loafX + rLoaf * 1.32));
  const slabZ = 0.04 * S;
  const bowlX = -0.30 * S;
  const bowlZ = -0.20 * S;
  const rBowl = 0.064 * S;
  const lampX = 0.30 * S;
  const lampZ = -0.20 * S;
  const rLamp = 0.046 * S;
  const L = strictLayout({
    S, boardW, boardD, footH, boardH, boardTopY, matH, matW, matD, matTopY,
    loafX, loafZ, rLoaf, slabX, slabZ, bowlX, bowlZ, rBowl, lampX, lampZ, rLamp
  });

  const matClay = makeMat('mat_stoneware_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.64, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.45,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matClayFold = makeMat('mat_stoneware_fold', 'stone_mineral', {
    color: pal.clayFold, roughness: 0.60, metalness: 0.03,
    microTexture: true, microKind: 'stone', normalScale: 0.35,
    aoMode: 'warm'
  });
  const matSlip = makeMat('mat_wet_slip', 'primary_surface', {
    color: pal.slip, roughness: 0.14, metalness: 0.08,
    surfaceFinish: 'glossy'
  });
  const matWood = makeMat('mat_wedging_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.5,
    aoMode: 'warm'
  });
  const matDarkWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.4
  });
  const matCanvas = makeMat('mat_wedging_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.89, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.55,
    aoMode: 'warm'
  });
  const matBowl = makeMat('mat_glaze_bowl', 'secondary_trim', {
    color: pal.bowl, roughness: 0.24, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matSponge = makeMat('mat_sea_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.91, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.75
  });
  const matBrass = makeMat('mat_studio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matKilnGlow = makeMat('mat_kiln_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.buff_stoneware;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stoneware_clay) matByName.mat_stoneware_clay.color.set(p.clay);
    if (matByName.mat_stoneware_fold) matByName.mat_stoneware_fold.color.set(p.clayFold);
    if (matByName.mat_wet_slip) matByName.mat_wet_slip.color.set(p.slip);
    if (matByName.mat_wedging_wood) matByName.mat_wedging_wood.color.set(p.wood);
    if (matByName.mat_tool_wood) matByName.mat_tool_wood.color.set(p.darkWood);
    if (matByName.mat_wedging_canvas) matByName.mat_wedging_canvas.color.set(p.canvas);
    if (matByName.mat_glaze_bowl) matByName.mat_glaze_bowl.color.set(p.bowl);
    if (matByName.mat_sea_sponge) matByName.mat_sea_sponge.color.set(p.sponge);
    if (matByName.mat_studio_brass) matByName.mat_studio_brass.color.set(p.brass);
    if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
    if (matByName.mat_kiln_glow) {
      matByName.mat_kiln_glow.color.set(gHex);
      setDayEmissive(matByName.mat_kiln_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_kiln_glow, gHex, 1.45);
    }
  });

  // 1. Primary Plinth: Oak Wedging Board, Corner Feet & Taut Linen Canvas Mat
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, {
    segments: 2, smoothness: 2.35, taper: 0.985
  }));
  const boardMesh = markNamedPart(makeMesh('wedging_board', boardGeo, matWood));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.006 * S, 0.088 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`board_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDarkWood);
      foot.position.set(sx * (L.boardW * 0.5 - 0.068 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.boardD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.004 * S, 1, 2.5);
  const canvasMesh = markNamedPart(makeMesh('canvas_mat', matGeo, matCanvas));
  canvasMesh.position.set(0, L.boardTopY + L.matH * 0.5 - 0.002 * S, 0);
  animGroup.add(canvasMesh);
  matGeo.dispose();

  const tackGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const tackOffsets = [-0.21, -0.07, 0.07, 0.21];
  for (const [si, sx] of [-1, 1].entries()) {
    for (const [ti, tz] of tackOffsets.entries()) {
      const tack = makeMesh(`canvas_tack_${si * 4 + ti + 1}`, tackGeo, matBrass);
      tack.scale.set(1.0, 0.55, 1.0);
      tack.position.set(sx * (L.matW * 0.5 - 0.014 * S), L.matTopY + 0.002 * S, tz * S);
      animGroup.add(tack);
    }
  }
  tackGeo.dispose();

  const matStampDecal = makeCanvasDecal('mat_studio_stamp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B3019';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E7CE';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONE 10 STONEWARE', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('board_stamp_decal', boardMesh, matStampDecal, [0.24 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hero Centerpiece: Sculpted Ram's-Head Wedged Stoneware Clay Loaf + Spiral Folds
  const rL = L.rLoaf;
  const loafGeo = makeImplicitBlob([
    { pos: [0, 0.04 * rL, 0], rx: 1.04 * rL, ry: 0.72 * rL, rz: 0.90 * rL },
    { pos: [-0.56 * rL, 0.02 * rL, 0.30 * rL], rx: 0.56 * rL, ry: 0.52 * rL, rz: 0.52 * rL },
    { pos: [0.54 * rL, 0.04 * rL, 0.28 * rL], rx: 0.54 * rL, ry: 0.50 * rL, rz: 0.50 * rL },
    { pos: [0.02 * rL, 0.34 * rL, -0.20 * rL], rx: 0.74 * rL, ry: 0.56 * rL, rz: 0.66 * rL },
    { pos: [0, -0.06 * rL, 0.48 * rL], rx: 0.50 * rL, ry: 0.40 * rL, rz: 0.42 * rL }
  ], { resolution: 22, blend: 0.28, noiseAmp: 0.028, noiseFreq: 3.6, creaseAO: 0.35, seed: 19 });
  loafGeo.computeBoundingBox();
  const loafMinY = loafGeo.boundingBox ? loafGeo.boundingBox.min.y : -0.72 * rL;
  const loafMaxY = loafGeo.boundingBox ? loafGeo.boundingBox.max.y : 0.86 * rL;
  const loafBasePosY = L.matTopY - loafMinY - 0.012 * S;
  const loafTopY = loafBasePosY + loafMaxY;

  const clayLoafMesh = markNamedPart(makeMesh('clay_loaf_core', loafGeo, matClay));
  clayLoafMesh.position.set(L.loafX, loafBasePosY, L.loafZ);
  clayLoafMesh.rotation.y = -0.14;
  animGroup.add(clayLoafMesh);
  loafGeo.dispose();

  const foldPaths = [
    [
      [-0.78 * rL, -0.12 * rL, 0.34 * rL],
      [-0.46 * rL, 0.30 * rL, 0.56 * rL],
      [0.02 * rL, 0.52 * rL, 0.38 * rL],
      [0.50 * rL, 0.26 * rL, 0.50 * rL],
      [0.74 * rL, -0.10 * rL, 0.28 * rL]
    ],
    [
      [-0.68 * rL, 0.14 * rL, -0.16 * rL],
      [-0.28 * rL, 0.66 * rL, 0.08 * rL],
      [0.24 * rL, 0.68 * rL, 0.04 * rL],
      [0.64 * rL, 0.22 * rL, -0.18 * rL]
    ],
    [
      [-0.58 * rL, 0.06 * rL, -0.52 * rL],
      [-0.12 * rL, 0.58 * rL, -0.46 * rL],
      [0.36 * rL, 0.44 * rL, -0.50 * rL],
      [0.62 * rL, 0.02 * rL, -0.42 * rL]
    ]
  ];
  for (const [fi, pts] of foldPaths.entries()) {
    const foldGeo = makeTaperedTube(pts, [0.11 * rL, 0.18 * rL, 0.17 * rL, 0.12 * rL], 16, 8, {
      profile: 'd_trim', aspect: 0.72, capEnds: true
    });
    const foldMesh = makeMesh(`clay_spiral_fold_${fi + 1}`, foldGeo, matClayFold);
    foldMesh.position.set(L.loafX, loafBasePosY, L.loafZ);
    foldMesh.rotation.y = -0.14;
    animGroup.add(foldMesh);
    foldGeo.dispose();
  }

  const crestGeo = makeSmoothBlob(0.32 * rL, {
    wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.45, scaleY: 0.62, scaleZ: 0.85, seed: 31
  });
  const crestMesh = markNamedPart(makeMesh('clay_thumb_crest', crestGeo, matClay));
  crestMesh.position.set(L.loafX + 0.01 * S, loafBasePosY + 0.56 * rL, L.loafZ - 0.12 * rL);
  crestMesh.rotation.set(0.18, -0.14, 0.06);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  // 3. Always-Present Studio Kiln Candle / Glaze-Cone Puck (Back-Right Corner + Night Emissive Accent)
  const lampCupGeo = makeLatheProfile([
    [0, 0],
    [L.rLamp * 0.86, 0],
    [L.rLamp, 0.012 * S],
    [L.rLamp * 0.96, 0.048 * S],
    [L.rLamp * 0.78, 0.048 * S],
    [L.rLamp * 0.74, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const lampCup = markNamedPart(makeMesh('kiln_lamp_base', lampCupGeo, matBowl));
  lampCup.position.set(L.lampX, L.matTopY - 0.004 * S, L.lampZ);
  animGroup.add(lampCup);
  lampCupGeo.dispose();

  const lampCollarGeo = new THREE.TorusGeometry(L.rLamp * 0.88, 0.0055 * S, 8, 18);
  const lampCollar = makeMesh('kiln_lamp_collar', lampCollarGeo, matBrass);
  lampCollar.rotation.x = Math.PI / 2;
  lampCollar.position.set(L.lampX, L.matTopY + 0.044 * S, L.lampZ);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rLamp * 0.68, 0],
    [L.rLamp * 0.64, 0.020 * S],
    [L.rLamp * 0.24, 0.026 * S],
    [L.rLamp * 0.14, 0.048 * S],
    [0, 0.056 * S]
  ], 14);
  const lampCore = markNamedPart(makeMesh('kiln_lamp_core', lampCoreGeo, matKilnGlow, false));
  lampCore.position.set(L.lampX, L.matTopY + 0.018 * S, L.lampZ);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  // 4. Optional Structure: Wire-Cut Sliced Clay Slab & Trimmings
  if (hasSlicedSlab) {
    const slabW = 0.088 * S;
    const slabH = 0.105 * S;
    const slabThick = 0.036 * S;
    const slabPts = [
      [-slabW * 0.5, 0],
      [slabW * 0.5, 0],
      [slabW * 0.44, slabH * 0.62],
      [slabW * 0.16, slabH],
      [-slabW * 0.22, slabH * 0.96],
      [-slabW * 0.48, slabH * 0.56]
    ];
    const slabGeo = makeBeveledExtrude(slabPts, slabThick, 0.006 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const slabMesh = markNamedPart(makeMesh('clay_sliced_slab', slabGeo, matClay));
    slabMesh.position.set(L.slabX, L.matTopY - 0.006 * S, L.slabZ);
    slabMesh.rotation.set(0.08, -0.46 + (rand() - 0.5) * 0.08, -0.05);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const pinchGeo = makeSmoothBlob(0.026 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 47
    });
    const pinchMesh = makeMesh('clay_pinch_lump', pinchGeo, matClayFold);
    pinchMesh.position.set(L.slabX + 0.068 * S, L.matTopY + 0.011 * S, L.slabZ + 0.058 * S);
    pinchMesh.rotation.y = 0.65;
    animGroup.add(pinchMesh);
    pinchGeo.dispose();

    for (const [ri, ox, oz, ang] of [[1, 0.055, -0.052, 0.42], [2, -0.032, 0.072, -0.35]]) {
      const curlGeo = makeTaperedTube([
        [-0.022 * S, 0.006 * S, 0],
        [0, 0.012 * S, 0.008 * S],
        [0.024 * S, 0.005 * S, -0.006 * S]
      ], [0.005 * S, 0.009 * S, 0.004 * S], 10, 6, { capEnds: true });
      const curlMesh = makeMesh(`clay_slice_rib_${ri}`, curlGeo, matClayFold);
      curlMesh.position.set(L.slabX + ox * S, L.matTopY - 0.002 * S, L.slabZ + oz * S);
      curlMesh.rotation.y = ang;
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }
  }

  // 5. Optional Structure: Studio Pottery Tools (Wire Cutter, Slip Bowl, Sponge, Rib & Needle Tool)
  if (hasStudioTools) {
    const toggleGeo = makeLatheProfile([
      [0, -0.038 * S],
      [0.010 * S, -0.036 * S],
      [0.014 * S, -0.018 * S],
      [0.012 * S, 0],
      [0.014 * S, 0.018 * S],
      [0.010 * S, 0.036 * S],
      [0, 0.038 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, -0.006 * S],
      [0.0135 * S, -0.006 * S],
      [0.0135 * S, 0.006 * S],
      [0, 0.006 * S]
    ], 12);

    const toggleLeftPos = [-0.18 * S, L.matTopY + 0.010 * S, 0.222 * S];
    const toggleRightPos = [0.15 * S, L.matTopY + 0.010 * S, 0.228 * S];

    const toggleL = markNamedPart(makeMesh('wire_toggle_l', toggleGeo, matDarkWood));
    toggleL.position.set(toggleLeftPos[0], toggleLeftPos[1], toggleLeftPos[2]);
    toggleL.rotation.set(Math.PI / 2, 0.18, 0.34);
    animGroup.add(toggleL);

    const ferruleL = makeMesh('wire_ferrule_l', ferruleGeo, matBrass);
    ferruleL.position.set(toggleLeftPos[0], toggleLeftPos[1], toggleLeftPos[2]);
    ferruleL.rotation.copy(toggleL.rotation);
    animGroup.add(ferruleL);

    const toggleR = markNamedPart(makeMesh('wire_toggle_r', toggleGeo, matDarkWood));
    toggleR.position.set(toggleRightPos[0], toggleRightPos[1], toggleRightPos[2]);
    toggleR.rotation.set(Math.PI / 2, -0.14, -0.42);
    animGroup.add(toggleR);

    const ferruleR = makeMesh('wire_ferrule_r', ferruleGeo, matBrass);
    ferruleR.position.set(toggleRightPos[0], toggleRightPos[1], toggleRightPos[2]);
    ferruleR.rotation.copy(toggleR.rotation);
    animGroup.add(ferruleR);

    toggleGeo.dispose();
    ferruleGeo.dispose();

    const wireGeo = makeTaperedTube([
      [toggleLeftPos[0], toggleLeftPos[1], toggleLeftPos[2]],
      [-0.08 * S, L.matTopY + 0.005 * S, 0.256 * S],
      [0.03 * S, L.matTopY + 0.005 * S, 0.248 * S],
      [toggleRightPos[0], toggleRightPos[1], toggleRightPos[2]]
    ], 0.0028 * S, 18, 6, { capEnds: true });
    const wireMesh = markNamedPart(makeMesh('cutting_wire', wireGeo, matSteel));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.72, 0],
      [L.rBowl * 0.96, 0.022 * S],
      [L.rBowl, 0.056 * S],
      [L.rBowl * 0.88, 0.058 * S],
      [L.rBowl * 0.82, 0.020 * S],
      [0, 0.014 * S]
    ], 20);
    const slipBowl = markNamedPart(makeMesh('slip_bowl', bowlGeo, matBowl));
    slipBowl.position.set(L.bowlX, L.matTopY - 0.004 * S, L.bowlZ);
    animGroup.add(slipBowl);
    bowlGeo.dispose();

    const slipGeo = makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.80, 0],
      [L.rBowl * 0.82, 0.022 * S],
      [0, 0.024 * S]
    ], 16);
    const slipLiquid = makeMesh('slip_liquid', slipGeo, matSlip);
    slipLiquid.position.set(L.bowlX, L.matTopY + 0.016 * S, L.bowlZ);
    animGroup.add(slipLiquid);
    slipGeo.dispose();

    const spongeGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 4.2, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.92, seed: 63
    });
    const spongeMesh = markNamedPart(makeMesh('sea_sponge', spongeGeo, matSponge));
    spongeMesh.position.set(-0.31 * S, L.matTopY + 0.020 * S, -0.072 * S);
    spongeMesh.rotation.set(0.06, 0.42, -0.04);
    animGroup.add(spongeMesh);
    spongeGeo.dispose();

    const ribPts = [
      [-0.055 * S, -0.018 * S],
      [0.010 * S, -0.028 * S],
      [0.056 * S, -0.012 * S],
      [0.048 * S, 0.024 * S],
      [-0.008 * S, 0.030 * S],
      [-0.052 * S, 0.016 * S]
    ];
    const ribHole = [
      [-0.012 * S, -0.008 * S],
      [0.012 * S, -0.008 * S],
      [0.012 * S, 0.008 * S],
      [-0.012 * S, 0.008 * S]
    ];
    const ribGeo = makeBeveledExtrude(ribPts, 0.009 * S, 0.002 * S, {
      axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1, holes: [ribHole]
    });
    const ribMesh = markNamedPart(makeMesh('potters_rib', ribGeo, matDarkWood));
    ribMesh.position.set(0.11 * S, L.matTopY + 0.003 * S, -0.22 * S);
    ribMesh.rotation.y = 0.24;
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const needleHandleGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.0055 * S, -0.040 * S],
      [0.0065 * S, 0.038 * S],
      [0.0035 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 10);
    const needleHandle = makeMesh('needle_handle', needleHandleGeo, matBrass);
    needleHandle.position.set(0.285 * S, L.matTopY + 0.005 * S, 0.175 * S);
    needleHandle.rotation.set(Math.PI / 2, 0, 0.28);
    animGroup.add(needleHandle);
    needleHandleGeo.dispose();

    const needlePinGeo = makeLatheProfile([
      [0, 0],
      [0.0022 * S, 0],
      [0.0014 * S, 0.036 * S],
      [0, 0.046 * S]
    ], 8);
    const needlePin = makeMesh('needle_pin', needlePinGeo, matSteel);
    needlePin.position.set(0.285 * S - Math.sin(0.28) * 0.040 * S, L.matTopY + 0.005 * S, 0.175 * S + Math.cos(0.28) * 0.040 * S);
    needlePin.rotation.set(Math.PI / 2, 0, 0.28);
    animGroup.add(needlePin);
    needlePinGeo.dispose();
  }

  // 6. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [L.loafX, loafTopY, L.loafZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.matTopY, L.boardD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.slabX, L.matTopY, L.slabZ], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wedged_clay_station',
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