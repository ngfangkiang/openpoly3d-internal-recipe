// Asset: clay_lump | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted artisan potter's clay lump with optional oak wedging board, wire cutter, rib tool, and slip cup.
export const meta = {
  id: 'clay_lump',
  name: 'Clay Lump',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['clay', 'lump', 'crafting', 'resource', 'pottery', 'artisan', 'raw_material', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center mass of the clay lump for carrying or crafting station pickup',
    top_stack: 'Top crown of the clay lump for stacking small tools or markers'
  },
  parameters: {
    clayType: {
      type: 'select',
      group: 'style',
      default: 'terracotta',
      options: ['terracotta', 'river_gray', 'kaolin_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasWedgingBoard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPotterTools: {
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
      label: 'Terracotta Potter Clay',
      values: { clayType: 'terracotta', accentColor: '', lumpHeight: 0.36, hasWedgingBoard: true, hasPotterTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw River Clay Mound',
      values: { clayType: 'river_gray', accentColor: '', lumpHeight: 0.26, hasWedgingBoard: false, hasPotterTools: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Wedged Clay Block',
      values: { clayType: 'terracotta', accentColor: '', lumpHeight: 0.48, hasWedgingBoard: true, hasPotterTools: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Runic Mineral River Clay',
      values: { clayType: 'river_gray', accentColor: '#00E5FF', lumpHeight: 0.38, hasWedgingBoard: true, hasPotterTools: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Kaolin Porcelain Studio Set',
      values: { clayType: 'kaolin_white', accentColor: '#FF9E2C', lumpHeight: 0.40, hasWedgingBoard: false, hasPotterTools: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pottery_kiln_oven',
    'glazed_ceramic_amphora',
    'raw_iron_ore_chunk',
    'artisan_potter_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const clayType = pick(options.clayType, ['terracotta', 'river_gray', 'kaolin_white'], 'terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lumpHeight = clamp(options.lumpHeight, 0.26, 0.48, 0.36);
  const hasWedgingBoard = options.hasWedgingBoard !== undefined ? Boolean(options.hasWedgingBoard) : true;
  const hasPotterTools = options.hasPotterTools !== undefined ? Boolean(options.hasPotterTools) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    clayType, accentColor, lumpHeight, hasWedgingBoard, hasPotterTools, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway: clayType
  });

  const PALETTES = {
    terracotta:   { clay: '#B85D3B', wet: '#8E3F24', wood: '#9C6B3F', brass: '#D4A24C', pebble: '#6B727D', mineral: '#FF9E2C', cup: '#C9B398' },
    river_gray:   { clay: '#7B828A', wet: '#545B63', wood: '#7D5430', brass: '#C89B48', pebble: '#4D535C', mineral: '#00E5FF', cup: '#9FA8B2' },
    kaolin_white: { clay: '#DDD6CA', wet: '#B8AEA0', wood: '#A8764A', brass: '#D9AE59', pebble: '#8A847A', mineral: '#FF9E2C', cup: '#6E7F91' }
  };
  const pal = PALETTES[clayType] || PALETTES.terracotta;
  const mineralHex = resolveHex(accentColor, pal.mineral);

  const cleatH = 0.024 * S;
  const boardH = 0.032 * S;
  const boardW = 0.76 * S;
  const boardD = 0.64 * S;
  const clayBaseY = hasWedgingBoard ? (cleatH + boardH) : 0;
  const clayH = lumpHeight * S;
  const rClay = 0.175 * S;
  const rCup = 0.056 * S;
  const cupH = 0.095 * S;
  const rToggle = 0.015 * S;
  const toggleLen = 0.088 * S;

  const L = strictLayout({
    S, cleatH, boardH, boardW, boardD, clayBaseY, clayH, rClay, rCup, cupH, rToggle, toggleLen
  });

  const matClay = makeMat('mat_clay_body', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.80,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matClayWet = makeMat('mat_clay_wet', 'organic_skin', {
    color: pal.wet,
    roughness: 0.22,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_wood_board', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPebble = makeMat('mat_pebble_stone', 'stone_mineral', {
    color: pal.pebble,
    roughness: 0.88,
    metalness: 0.02
  });
  const matCup = makeMat('mat_ceramic_cup', 'primary_surface', {
    color: pal.cup,
    roughness: 0.36,
    metalness: 0.04
  });
  const matMineral = makeMat('mat_mineral_vein', 'emissive_core', {
    color: mineralHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: mineralHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: mineralHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: mineralHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.clayType] || PALETTES.terracotta;
    const mHex = rHex(applied.accentColor, p.mineral);
    if (matByName.mat_clay_body) matByName.mat_clay_body.color.set(p.clay);
    if (matByName.mat_clay_wet) matByName.mat_clay_wet.color.set(p.wet);
    if (matByName.mat_wood_board) matByName.mat_wood_board.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.pebble);
    if (matByName.mat_ceramic_cup) matByName.mat_ceramic_cup.color.set(p.cup);
    if (matByName.mat_mineral_vein) {
      matByName.mat_mineral_vein.color.set(mHex);
      setDayEmissive(matByName.mat_mineral_vein, mHex, 0.16);
      setNightEmissive(matByName.mat_mineral_vein, mHex, 1.35);
    }
  });

  // 1. Optional Oak Wedging Board Base
  if (hasWedgingBoard) {
    const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35);
    const boardMesh = markNamedPart(makeMesh('wedging_board_top', boardGeo, matWood));
    boardMesh.position.set(0, L.cleatH + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const cleatGeo = makeRoundedBox(0.068 * S, L.cleatH + 0.008 * S, L.boardD - 0.08 * S, 0.008 * S, 1, 2.4);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const cleat = makeMesh(`wedging_cleat_${sideTag}`, cleatGeo, matWood);
      cleat.position.set(sx * (L.boardW * 0.5 - 0.11 * S), L.cleatH * 0.5 + 0.004 * S, 0);
      animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, L.boardH + 0.012 * S, 0.084 * S, 0.008 * S, 1, 2.8));
    for (const [cxTag, sx] of [['l', 1], ['r', -1]]) {
      const clip = makeMesh(`wedging_clip_${cxTag}`, clipGeo, matBrass);
      clip.position.set(sx * (L.boardW * 0.5 - 0.034 * S), L.cleatH + L.boardH * 0.5, L.boardD * 0.5 - 0.034 * S);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const matStampDecal = makeCanvasDecal('mat_potter_guild_stamp', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#52341A';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#52341A';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CLAY', w * 0.5, h * 0.5, w * 0.55);
    }, { size: 128, clipCircle: true, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('wedging_board_stamp', boardMesh, matStampDecal, [0.11 * S, 0.11 * S], {
      face: '+y',
      shape: 'circle',
      offsetUV: [0.24 * S, -0.20 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 2. Wet Clay Slip Puddle Under Main Lump
  const puddleGeo = makeLatheProfile([
    [0, 0],
    [L.rClay * 1.18, 0],
    [L.rClay * 1.12, 0.008 * S],
    [L.rClay * 0.65, 0.011 * S],
    [0, 0.011 * S]
  ], 18, [1.06, 1.0, 0.94]);
  const puddleMesh = markNamedPart(makeMesh('clay_slip_puddle', puddleGeo, matClayWet));
  puddleMesh.position.set(0.01 * S, L.clayBaseY, 0.008 * S);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  // 3. Primary Sculpted Wedged Clay Lump (Implicit Metaball with Thumb Indentations)
  const mainLumpGeo = makeImplicitBlob([
    { op: 'add', pos: [0, L.clayH * 0.36, 0], r: [L.rClay * 0.96, L.clayH * 0.44, L.rClay * 0.88] },
    { op: 'add', pos: [L.rClay * 0.34, L.clayH * 0.48, L.rClay * 0.18], r: [L.rClay * 0.62, L.clayH * 0.38, L.rClay * 0.58] },
    { op: 'add', pos: [-L.rClay * 0.32, L.clayH * 0.42, -L.rClay * 0.20], r: [L.rClay * 0.66, L.clayH * 0.40, L.rClay * 0.62] },
    { op: 'add', pos: [-L.rClay * 0.06, L.clayH * 0.68, L.rClay * 0.06], r: [L.rClay * 0.58, L.clayH * 0.34, L.rClay * 0.52] },
    { op: 'add', pos: [L.rClay * 0.14, L.clayH * 0.30, -L.rClay * 0.36], r: [L.rClay * 0.54, L.clayH * 0.32, L.rClay * 0.52] },
    { op: 'sub', pos: [L.rClay * 0.52, L.clayH * 0.64, L.rClay * 0.50], r: 0.072 * S },
    { op: 'sub', pos: [-L.rClay * 0.46, L.clayH * 0.54, L.rClay * 0.52], r: 0.064 * S }
  ], { resolution: 22, blend: 0.055 * S, noiseAmp: 0.012 * S, noiseFreq: 4.2, creaseAO: 0.14, seed: 19 });
  mainLumpGeo.computeBoundingBox();
  const mainMinY = mainLumpGeo.boundingBox ? mainLumpGeo.boundingBox.min.y : 0;
  mainLumpGeo.translate(0, -mainMinY - 0.004 * S, 0);
  const mainLump = markNamedPart(makeMesh('clay_lump_main', mainLumpGeo, matClay));
  mainLump.position.set(0, L.clayBaseY, 0);
  animGroup.add(mainLump);
  mainLumpGeo.dispose();

  // 4. Secondary Sculpted Clay Folds & Back-3/4 Buttress Massing
  const foldSpecs = [
    ['clay_lump_crown', 0.078 * S, [1.22, 0.72, 1.05], [-0.018 * S, L.clayBaseY + L.clayH * 0.78, 0.012 * S], [0.12, 0.35, -0.14], 11],
    ['clay_lump_cheek_l', 0.076 * S, [1.08, 0.78, 0.94], [L.rClay * 0.62, L.clayBaseY + L.clayH * 0.28, 0.048 * S], [0.08, -0.25, -0.22], 23],
    ['clay_lump_cheek_r', 0.072 * S, [1.04, 0.80, 0.96], [-L.rClay * 0.60, L.clayBaseY + L.clayH * 0.30, 0.036 * S], [-0.06, 0.42, 0.18], 37],
    ['clay_lump_back_buttress', 0.086 * S, [1.18, 0.82, 0.92], [0.024 * S, L.clayBaseY + L.clayH * 0.34, -L.rClay * 0.56], [-0.14, 0.18, 0.08], 49]
  ];
  for (const [name, rad, [sx, sy, sz], [px, py, pz], [rx, ry, rz], seedVal] of foldSpecs) {
    const foldGeo = makeSmoothBlob(rad, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal });
    const foldMesh = makeMesh(name, foldGeo, matClay);
    foldMesh.position.set(px, py, pz);
    foldMesh.rotation.set(rx, ry, rz);
    animGroup.add(foldMesh);
    foldGeo.dispose();
  }

  // 5. Detached Clay Nuggets Around Base (Ground/Board Contact Safe)
  const nuggetSpecs = [
    ['clay_nugget_1', 0.036 * S, [1.22, 0.68, 0.96], [L.rClay * 1.04, L.rClay * 0.68], 61],
    ['clay_nugget_2', 0.030 * S, [1.10, 0.72, 1.15], [-L.rClay * 0.96, L.rClay * 0.74], 73],
    ['clay_nugget_3', 0.026 * S, [1.18, 0.64, 0.92], [L.rClay * 0.84, -L.rClay * 0.92], 85],
    ['clay_nugget_4', 0.034 * S, [1.16, 0.70, 1.04], [-L.rClay * 0.52, -L.rClay * 1.08], 97]
  ];
  for (const [name, rNugget, [sx, sy, sz], [nx, nz], seedVal] of nuggetSpecs) {
    const nugGeo = makeSmoothBlob(rNugget, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal });
    const nugMesh = makeMesh(name, nugGeo, matClay);
    nugMesh.position.set(nx, L.clayBaseY + rNugget * sy * 0.68, nz);
    nugMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    animGroup.add(nugMesh);
    nugGeo.dispose();
  }

  // 6. Freshly Shaved Wet Clay Ribbon Curls
  const ribbon1Geo = makeTaperedTube([
    [L.rClay * 0.52, L.clayBaseY + 0.012 * S, L.rClay * 0.72],
    [L.rClay * 0.74, L.clayBaseY + 0.024 * S, L.rClay * 0.90],
    [L.rClay * 0.92, L.clayBaseY + 0.048 * S, L.rClay * 0.82],
    [L.rClay * 0.80, L.clayBaseY + 0.064 * S, L.rClay * 0.68]
  ], [0.014 * S, 0.013 * S, 0.011 * S, 0.008 * S], 12, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
  animGroup.add(markNamedPart(makeMesh('clay_ribbon_curl_1', ribbon1Geo, matClayWet)));
  ribbon1Geo.dispose();

  const ribbon2Geo = makeTaperedTube([
    [-L.rClay * 0.56, L.clayBaseY + 0.012 * S, -L.rClay * 0.66],
    [-L.rClay * 0.78, L.clayBaseY + 0.022 * S, -L.rClay * 0.84],
    [-L.rClay * 0.90, L.clayBaseY + 0.042 * S, -L.rClay * 0.70],
    [-L.rClay * 0.76, L.clayBaseY + 0.056 * S, -L.rClay * 0.58]
  ], [0.013 * S, 0.012 * S, 0.010 * S, 0.007 * S], 12, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
  animGroup.add(makeMesh('clay_ribbon_curl_2', ribbon2Geo, matClayWet));
  ribbon2Geo.dispose();

  // 7. Embedded River Pebbles & Localized Luminescent Mineral Flecks
  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.020 * S, 0)));
  for (const [pName, px, py, pz, ps] of [
    ['clay_pebble_1', L.rClay * 0.70, L.clayBaseY + L.clayH * 0.34, L.rClay * 0.54, 1.0],
    ['clay_pebble_2', -L.rClay * 0.62, L.clayBaseY + L.clayH * 0.44, -L.rClay * 0.58, 0.90],
    ['clay_pebble_3', -L.rClay * 0.24, L.clayBaseY + L.clayH * 0.76, L.rClay * 0.42, 0.78]
  ]) {
    const peb = makeMesh(pName, pebbleGeo, matPebble);
    peb.position.set(px, py, pz);
    peb.scale.set(ps * 1.15, ps * 0.78, ps * 0.95);
    peb.rotation.set(rand() * 2, rand() * 2, rand() * 2);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const mineralGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  for (const [mName, mx, my, mz, ms] of [
    ['clay_mineral_crystal_1', L.rClay * 0.44, L.clayBaseY + L.clayH * 0.62, L.rClay * 0.64, 1.0],
    ['clay_mineral_crystal_2', -L.rClay * 0.52, L.clayBaseY + L.clayH * 0.56, -L.rClay * 0.48, 0.85]
  ]) {
    const crystal = makeMesh(mName, mineralGeo, matMineral, false);
    crystal.position.set(mx, my, mz);
    crystal.scale.set(ms * 0.85, ms * 1.25, ms * 0.85);
    crystal.rotation.set(0.35, 0.65, -0.25);
    animGroup.add(crystal);
  }
  mineralGeo.dispose();

  // 8. Optional Potter's Tools (Wire Cutter, Wooden Sculpting Rib, Ceramic Slip Cup)
  if (hasPotterTools) {
    const toggleGeo = makeLatheProfile([
      [0, -L.toggleLen * 0.5],
      [L.rToggle * 0.82, -L.toggleLen * 0.5],
      [L.rToggle, -L.toggleLen * 0.34],
      [L.rToggle * 0.88, 0],
      [L.rToggle, L.toggleLen * 0.34],
      [L.rToggle * 0.82, L.toggleLen * 0.5],
      [0, L.toggleLen * 0.5]
    ], 12);

    const toggleX = L.rClay + 0.115 * S;
    const toggleZ = 0.085 * S;
    const toggleY = L.clayBaseY + L.rToggle * 0.92;
    for (const [tTag, sx] of [['l', 1], ['r', -1]]) {
      const toggle = markNamedPart(makeMesh(`wire_toggle_${tTag}`, toggleGeo, matWood));
      toggle.position.set(sx * toggleX, toggleY, toggleZ);
      toggle.rotation.set(0, sx * 0.28, Math.PI * 0.5);
      animGroup.add(toggle);
    }
    toggleGeo.dispose();

    const wireGeo = makeTaperedTube([
      [toggleX, toggleY, toggleZ],
      [L.rClay * 0.92, L.clayBaseY + L.clayH * 0.52, L.rClay * 0.78],
      [0, L.clayBaseY + L.clayH * 0.92, L.rClay * 0.62],
      [-L.rClay * 0.92, L.clayBaseY + L.clayH * 0.52, L.rClay * 0.78],
      [-toggleX, toggleY, toggleZ]
    ], 0.0032 * S, 18, 6);
    animGroup.add(markNamedPart(makeMesh('wire_cutter_arc', wireGeo, matBrass)));
    wireGeo.dispose();

    const ribGeo = makeBeveledExtrude([
      [-0.062 * S, -0.022 * S],
      [0.056 * S, -0.028 * S],
      [0.068 * S, 0.014 * S],
      [0.024 * S, 0.036 * S],
      [-0.032 * S, 0.028 * S],
      [-0.068 * S, 0.006 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 });
    const ribMesh = markNamedPart(makeMesh('potter_rib_tool', ribGeo, matWood));
    ribMesh.position.set(L.rClay * 0.92, L.clayBaseY + 0.034 * S, -0.045 * S);
    ribMesh.rotation.set(-0.32, 0.85, 0.14);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const cupX = -(L.rClay + L.rCup + 0.055 * S);
    const cupZ = -0.115 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.76, 0],
      [L.rCup, L.cupH * 0.42],
      [L.rCup * 0.92, L.cupH],
      [L.rCup * 0.76, L.cupH],
      [L.rCup * 0.72, L.cupH * 0.22],
      [0, L.cupH * 0.20]
    ], 16);
    const cupMesh = markNamedPart(makeMesh('slip_cup_body', cupGeo, matCup));
    cupMesh.position.set(cupX, L.clayBaseY, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupWaterGeo = makeLatheProfile([
      [0, L.cupH * 0.68],
      [L.rCup * 0.78, L.cupH * 0.68],
      [L.rCup * 0.78, L.cupH * 0.74],
      [0, L.cupH * 0.74]
    ], 14);
    const cupWater = makeMesh('slip_cup_water', cupWaterGeo, matClayWet, false);
    cupWater.position.set(cupX, L.clayBaseY, cupZ);
    animGroup.add(cupWater);
    cupWaterGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.clayBaseY + L.clayH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('top_stack', animGroup, [0, L.clayBaseY + L.clayH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
  addAutoCollider(animGroup, { name: 'col_clay_lump_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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