// Asset: clay_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted artisan clay block on a wedging board with straps, kiln seal, optional sliced slab & pottery tools.
export const meta = {
  id: 'clay_block',
  name: 'Artisan Clay Block',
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
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['crafting', 'clay', 'pottery', 'resource', 'artisan', 'workshop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the clay block for stacking tools, bowls, or small crafting items',
    slot_1: 'Right-hand board staging spot for pottery ribs, sponges, or resource pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_red',
      options: ['terracotta_red', 'river_blue_clay', 'porcelain_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.82,
      step: 0.02
    },
    hasSlicedSlab: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPotteryTools: {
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
      label: 'Terracotta Workshop Block',
      values: { colorway: 'terracotta_red', accentColor: '', blockWidth: 0.62, hasSlicedSlab: true, hasPotteryTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Raw River Clay',
      values: { colorway: 'river_blue_clay', accentColor: '', blockWidth: 0.48, hasSlicedSlab: false, hasPotteryTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Porcelain Studio Block',
      values: { colorway: 'porcelain_cream', accentColor: '', blockWidth: 0.82, hasSlicedSlab: true, hasPotteryTools: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Kiln-Lit River Clay',
      values: { colorway: 'river_blue_clay', accentColor: '#FF9E2C', blockWidth: 0.64, hasSlicedSlab: true, hasPotteryTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Uncut Porcelain Block',
      values: { colorway: 'porcelain_cream', accentColor: '#00E5FF', blockWidth: 0.74, hasSlicedSlab: false, hasPotteryTools: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pottery_kiln_oven',
    'wooden_wedging_table',
    'raw_terracotta_bricks',
    'ceramic_glaze_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_red', 'river_blue_clay', 'porcelain_cream'], 'terracotta_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.48, 0.82, 0.62);
  const hasSlicedSlab = options.hasSlicedSlab !== undefined ? Boolean(options.hasSlicedSlab) : true;
  const hasPotteryTools = options.hasPotteryTools !== undefined ? Boolean(options.hasPotteryTools) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, hasSlicedSlab, hasPotteryTools, nightMode, scale: scaleVal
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
    terracotta_red:  { clay: '#B85D3B', clayCut: '#9B482B', wood: '#9C6B3F', cloth: '#E8DEC8', strap: '#5A3A22', brass: '#D4A24C', steel: '#B8C4D0', rune: '#FF9E2C' },
    river_blue_clay: { clay: '#6E7D8A', clayCut: '#566470', wood: '#7D5634', cloth: '#D9D5C9', strap: '#473426', brass: '#C99B4E', steel: '#A8B6C4', rune: '#00E5FF' },
    porcelain_cream: { clay: '#E5DCCB', clayCut: '#D1C4AE', wood: '#8B5E38', cloth: '#B56357', strap: '#634229', brass: '#DEB054', steel: '#C2CDD8', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_red;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const blockW = blockWidth * S;
  const blockH = 0.34 * S;
  const blockD = 0.44 * S;
  const runnerH = 0.032 * S;
  const boardH = 0.038 * S;
  const boardW = blockW + 0.30 * S;
  const boardD = blockD + 0.24 * S;
  const boardTopY = runnerH + boardH - 0.004 * S;
  const blockX = -0.03 * S;
  const blockZ = -0.015 * S;
  const blockBaseY = boardTopY - 0.006 * S;
  const crownH = 0.042 * S;
  const crownTopY = blockBaseY + blockH + crownH - 0.010 * S;
  const slabH = 0.056 * S;

  const L = strictLayout({
    S, blockW, blockH, blockD, runnerH, boardH, boardW, boardD,
    boardTopY, blockX, blockZ, blockBaseY, crownH, crownTopY, slabH,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matClay = makeMat('mat_clay_body', 'primary_surface', {
    color: pal.clay, roughness: 0.86, metalness: 0.01,
    microTexture: true, microKind: 'stone', normalScale: 0.35, weathering: 'subtle'
  });
  const matClayCut = makeMat('mat_clay_cut', 'secondary_trim', {
    color: pal.clayCut, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.22
  });
  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_cloth_damp', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.strap, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_wire', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_water_glaze', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matRune = makeMat('mat_kiln_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_red;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
    if (matByName.mat_clay_cut) matByName.mat_clay_cut.color.set(p.clayCut);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_cloth_damp) matByName.mat_cloth_damp.color.set(p.cloth);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.strap);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_wire) matByName.mat_steel_wire.color.set(p.steel);
    if (matByName.mat_kiln_rune) {
      matByName.mat_kiln_rune.color.set(gHex);
      setDayEmissive(matByName.mat_kiln_rune, gHex, 0.14);
      setNightEmissive(matByName.mat_kiln_rune, gHex, 1.25);
    }
  });

  // Wooden wedging board + under-runners + corner brackets
  const runnerGeo = makeRoundedBox(0.085 * S, L.runnerH, L.boardD - 0.08 * S, 0.008 * S, 2, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const runner = markNamedPart(makeMesh(`clay_board_runner_${side}`, runnerGeo, matWood));
    runner.position.set(sx * (L.boardW * 0.5 - 0.10 * S), L.runnerH * 0.5, 0);
    animGroup.add(runner);
  }
  runnerGeo.dispose();

  const deckGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.4);
  const deckMesh = markNamedPart(makeMesh('clay_board_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.runnerH + L.boardH * 0.5 - 0.004 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardH + 0.008 * S, 0.064 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const br = makeMesh(`board_bracket_${tag}`, bracketGeo, matBrass);
      br.position.set(sx * (L.boardW * 0.5 - 0.024 * S), L.runnerH + L.boardH * 0.5 - 0.004 * S, sz * (L.boardD * 0.5 - 0.024 * S));
      animGroup.add(br);

      const rv = makeMesh(`board_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.boardW * 0.5 - 0.024 * S), L.boardTopY + 0.005 * S, sz * (L.boardD * 0.5 - 0.024 * S));
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Back-3/4 maker's brass nameplate on rear edge of board
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.024 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('board_back_plate', backPlateGeo, matBrass));
  backPlate.position.set(0, L.runnerH + L.boardH * 0.5 - 0.004 * S, -L.boardD * 0.5 - 0.004 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const brv = makeMesh(`board_back_rivet_${side}`, rivetGeo, matSteel);
    brv.position.set(sx * 0.068 * S, L.runnerH + L.boardH * 0.5 - 0.004 * S, -L.boardD * 0.5 - 0.009 * S);
    animGroup.add(brv);
  }
  rivetGeo.dispose();

  // Front batch label decal on wedging board
  const matBatchDecal = makeCanvasDecal('mat_board_batch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAW CLAY · #04', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('board_batch_decal', deckMesh, matBatchDecal, [0.22 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Hero sculpted clay block + stepped wedged crown + base clay lumps
  const clayGeo = makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.036 * S, {
    segments: 3, smoothness: L.smoothness, taper: 0.94, taperAnchor: 'bottom'
  });
  const clayMesh = markNamedPart(makeMesh('clay_block_main', clayGeo, matClay));
  clayMesh.position.set(L.blockX, L.blockBaseY + L.blockH * 0.5, L.blockZ);
  animGroup.add(clayMesh);
  clayGeo.dispose();

  const crownGeo = makeRoundedBox(L.blockW * 0.88, L.crownH, L.blockD * 0.88, 0.018 * S, {
    segments: 2, smoothness: 2.3, taper: 0.96, taperAnchor: 'bottom'
  });
  const crownMesh = markNamedPart(makeMesh('clay_block_crown', crownGeo, matClayCut));
  crownMesh.position.set(L.blockX, L.blockBaseY + L.blockH + L.crownH * 0.5 - 0.010 * S, L.blockZ);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const baseLumpGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.92, seed: 11
  });
  for (const [side, sx, sz] of [['l', -1, 1], ['r', 1, -1]]) {
    const lump = makeMesh(`clay_base_lump_${side}`, baseLumpGeo, matClay);
    lump.position.set(
      L.blockX + sx * (L.blockW * 0.46),
      L.boardTopY + 0.022 * S,
      L.blockZ + sz * (L.blockD * 0.44)
    );
    lump.rotation.set(0, (rand() - 0.5) * 0.8, 0);
    animGroup.add(lump);
  }
  baseLumpGeo.dispose();

  // Perimeter carrying strap + brass buckle around clay block
  const strapW = L.blockW * 0.5 + 0.009 * S;
  const strapD = L.blockD * 0.5 + 0.009 * S;
  const strapY = L.blockBaseY + L.blockH * 0.46;
  const strapPts = [
    [L.blockX - strapW, strapY, L.blockZ + strapD],
    [L.blockX + strapW, strapY, L.blockZ + strapD],
    [L.blockX + strapW, strapY, L.blockZ - strapD],
    [L.blockX - strapW, strapY, L.blockZ - strapD]
  ];
  const strapLoopGeo = makeTaperedTube(strapPts, 0.013 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
  });
  const strapLoop = markNamedPart(makeMesh('clay_strap_loop', strapLoopGeo, matStrap));
  animGroup.add(strapLoop);
  strapLoopGeo.dispose();

  const strapTopPts = [
    [L.blockX - strapW, L.blockBaseY + 0.02 * S, L.blockZ],
    [L.blockX - strapW * 0.97, L.blockBaseY + L.blockH * 0.98, L.blockZ],
    [L.blockX + strapW * 0.97, L.blockBaseY + L.blockH * 0.98, L.blockZ],
    [L.blockX + strapW, L.blockBaseY + 0.02 * S, L.blockZ]
  ];
  const strapOverGeo = makeTaperedTube(strapTopPts, 0.011 * S, 20, 6, {
    closed: false, profile: 'strap', aspect: 2.0, normalHint: [0, 0, 1]
  });
  const strapOver = makeMesh('clay_strap_over', strapOverGeo, matStrap);
  animGroup.add(strapOver);
  strapOverGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.048 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const buckle = markNamedPart(makeMesh('clay_strap_buckle', buckleGeo, matBrass));
  buckle.position.set(L.blockX - 0.08 * S, strapY, L.blockZ + strapD + 0.007 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  const claspPinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const claspPin = makeMesh('clay_strap_clasp', claspPinGeo, matSteel);
  claspPin.position.set(L.blockX - 0.08 * S, strapY, L.blockZ + strapD + 0.012 * S);
  animGroup.add(claspPin);
  claspPinGeo.dispose();

  // Kiln-stamp medallion & emissive rune core (<=10% accent)
  const rSeal = 0.044 * S;
  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rSeal, 0], [rSeal * 0.96, 0.014 * S], [rSeal * 0.72, 0.018 * S], [0, 0.016 * S]
  ], 16));
  const sealBezel = markNamedPart(makeMesh('clay_seal_bezel', sealGeo, matBrass));
  sealBezel.rotation.x = Math.PI * 0.5;
  sealBezel.position.set(L.blockX + 0.11 * S, strapY + 0.012 * S, L.blockZ + L.blockD * 0.5 - 0.004 * S);
  animGroup.add(sealBezel);
  sealGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const runeCore = markNamedPart(makeMesh('clay_seal_core', runeGeo, matRune, false));
  runeCore.scale.set(1.0, 1.0, 0.55);
  runeCore.position.set(L.blockX + 0.11 * S, strapY + 0.012 * S, L.blockZ + L.blockD * 0.5 + 0.014 * S);
  animGroup.add(runeCore);
  runeGeo.dispose();

  // Optional wire-cut top slab + hand-rolled clay coils & water glaze droplets
  if (hasSlicedSlab) {
    const slabGeo = makeRoundedBox(L.blockW * 0.78, L.slabH, L.blockD * 0.76, 0.016 * S, {
      segments: 2, smoothness: 2.25, taper: 0.97, taperAnchor: 'bottom'
    });
    const slabMesh = markNamedPart(makeMesh('clay_sliced_slab', slabGeo, matClay));
    slabMesh.position.set(L.blockX + 0.022 * S, L.crownTopY + L.slabH * 0.5 - 0.008 * S, L.blockZ + 0.016 * S);
    slabMesh.rotation.set(0, 0.11, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const rCoil = 0.026 * S;
    const coilBaseX = L.blockX + L.blockW * 0.5 + rCoil + 0.032 * S;
    const coilGeo = makeTaperedTube([
      [0, rCoil - 0.004 * S, -0.095 * S],
      [0.008 * S, rCoil - 0.003 * S, 0],
      [-0.006 * S, rCoil - 0.004 * S, 0.095 * S]
    ], [rCoil * 0.85, rCoil, rCoil * 0.82], 12, 8, { capEnds: true });

    const coil1 = markNamedPart(makeMesh('clay_coil_1', coilGeo, matClay));
    coil1.position.set(coilBaseX, L.boardTopY, L.blockZ - 0.04 * S);
    coil1.rotation.y = 0.06;
    animGroup.add(coil1);

    const coil2 = makeMesh('clay_coil_2', coilGeo, matClayCut);
    coil2.position.set(coilBaseX + rCoil * 2.15, L.boardTopY, L.blockZ - 0.015 * S);
    coil2.rotation.y = -0.09;
    animGroup.add(coil2);
    coilGeo.dispose();

    const pinchGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.0, seed: 23
    });
    const pinchBall = markNamedPart(makeMesh('clay_pinch_ball', pinchGeo, matClay));
    pinchBall.position.set(coilBaseX + 0.024 * S, L.boardTopY + 0.024 * S, L.blockZ + 0.135 * S);
    animGroup.add(pinchBall);
    pinchGeo.dispose();

    const rDrop = 0.013 * S;
    const dropGeo = makeSmoothBlob(rDrop, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.05, seed: 5 });
    for (const [idx, dx, dz] of [[1, -0.08, 0.04], [2, 0.05, -0.05], [3, 0.09, 0.06]]) {
      const drop = makeMesh(`clay_water_drop_${idx}`, dropGeo, matWater, false);
      drop.position.set(L.blockX + dx * S, L.crownTopY + L.slabH - 0.008 * S, L.blockZ + dz * S);
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // Optional pottery tools: damp linen drape, two-handle wire cutter & wooden shaping rib
  if (hasPotteryTools) {
    const clothGeo = makeRoundedBox(0.18 * S, 0.022 * S, 0.22 * S, 0.009 * S, 2, 2.2);
    const dampCloth = markNamedPart(makeMesh('clay_damp_cloth', clothGeo, matCloth));
    dampCloth.position.set(
      L.blockX - L.blockW * 0.36,
      L.crownTopY + (hasSlicedSlab ? L.slabH - 0.004 * S : 0.004 * S),
      L.blockZ - L.blockD * 0.28
    );
    dampCloth.rotation.set(0.02, -0.18, -0.03);
    animGroup.add(dampCloth);
    clothGeo.dispose();

    const rHandle = 0.017 * S;
    const handleLen = 0.095 * S;
    const handleGeo = makeLatheProfile([
      [0, -handleLen * 0.5],
      [rHandle * 0.72, -handleLen * 0.46],
      [rHandle, -handleLen * 0.20],
      [rHandle * 0.88, 0],
      [rHandle, handleLen * 0.20],
      [rHandle * 0.72, handleLen * 0.46],
      [0, handleLen * 0.5]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, -0.010 * S], [rHandle * 0.56, -0.010 * S], [rHandle * 0.56, 0.010 * S], [0, 0.010 * S]
    ], 10);

    const wireZ = L.blockZ + L.blockD * 0.5 + 0.062 * S;
    const wireY = L.boardTopY + rHandle - 0.004 * S;
    const handleSpanX = L.blockW * 0.42;

    for (const [side, sx] of [['l', -1], ['r', 1]]) {
      const hx = L.blockX + sx * handleSpanX;
      const hMesh = markNamedPart(makeMesh(`wire_handle_${side}`, handleGeo, matWood));
      hMesh.rotation.z = Math.PI * 0.5;
      hMesh.rotation.y = sx * 0.14;
      hMesh.position.set(hx, wireY, wireZ);
      animGroup.add(hMesh);

      const fMesh = makeMesh(`wire_ferrule_${side}`, ferruleGeo, matBrass);
      fMesh.rotation.z = Math.PI * 0.5;
      fMesh.position.set(hx - sx * (handleLen * 0.44), wireY, wireZ);
      animGroup.add(fMesh);
    }
    handleGeo.dispose();
    ferruleGeo.dispose();

    const wirePtA = [L.blockX - handleSpanX + handleLen * 0.42, wireY, wireZ];
    const wirePtB = [L.blockX + handleSpanX - handleLen * 0.42, wireY, wireZ];
    markNamedPart(makeStrutBetween('cutter_wire', wirePtA, wirePtB, 0.0032 * S, matSteel, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    }));

    // Kidney-shaped wooden potter's rib resting against right-rear face of block
    const ribPts = [
      [-0.068 * S, -0.032 * S],
      [0.058 * S, -0.036 * S],
      [0.072 * S, 0.006 * S],
      [0.042 * S, 0.038 * S],
      [-0.048 * S, 0.032 * S],
      [-0.074 * S, 0.002 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.012 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const ribTool = markNamedPart(makeMesh('pottery_rib_tool', ribGeo, matWood));
    ribTool.position.set(L.blockX + L.blockW * 0.5 + 0.018 * S, L.boardTopY + 0.044 * S, L.blockZ - 0.12 * S);
    ribTool.rotation.set(0, Math.PI * 0.5, -0.24);
    animGroup.add(ribTool);
    ribGeo.dispose();
  }

  // Sockets & physics collider
  const topStackY = hasSlicedSlab ? L.crownTopY + L.slabH - 0.008 * S : L.crownTopY;
  addSocket('top_stack', animGroup, [L.blockX, topStackY, L.blockZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.blockX + L.blockW * 0.5 + 0.085 * S, L.boardTopY, L.blockZ + 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_clay_block',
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