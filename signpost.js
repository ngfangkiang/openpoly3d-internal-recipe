// Asset: signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized trail signpost with stepped stone plinth, tapered timber post,
// directional arrow boards with canvas typography, and optional wrought-iron hanging lantern.

export const meta = {
  id: 'signpost',
  name: 'Directional Trail Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'light_source', 'customizable_colorway'],
  sceneTags: ['signpost', 'signage', 'trail', 'village', 'lantern', 'wayfinder', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown for perched birds, snow caps, or quest markers',
    slot_1: 'Cantilever bracket hook for hanging lanterns, bells, or trail banners',
    front_entry: 'Ground-level interaction point directly in front of the signpost'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'village_oak',
      options: ['village_oak', 'alpine_pine', 'iron_wayfinder']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.40,
      step: 0.10
    },
    signCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasHangingLantern: {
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
      label: 'Village Trail Signpost',
      values: { colorway: 'village_oak', accentColor: '', postHeight: 2.65, signCount: 3, hasHangingLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Marker',
      values: { colorway: 'alpine_pine', accentColor: '', postHeight: 2.20, signCount: 1, hasHangingLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crossroads Wayfinder',
      values: { colorway: 'iron_wayfinder', accentColor: '', postHeight: 3.30, signCount: 4, hasHangingLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Post',
      values: { colorway: 'village_oak', accentColor: '#FF9E2C', postHeight: 2.75, signCount: 3, hasHangingLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Iron Dual-Blade Post',
      values: { colorway: 'iron_wayfinder', accentColor: '#00E5FF', postHeight: 2.95, signCount: 2, hasHangingLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_notice_board',
    'cobblestone_milestone',
    'wrought_iron_street_lamp',
    'trailside_camp_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['village_oak', 'alpine_pine', 'iron_wayfinder'], 'village_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.40, 2.65);
  const signCount = clampInt(options.signCount, 1, 4, 3);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasHangingLantern, nightMode, scale: scaleVal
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
    village_oak:    { wood: '#9C6B3F', board: '#855731', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', foliage: '#4E8C44', glow: '#FF9E2C', ink: '#FFF6E5' },
    alpine_pine:    { wood: '#875F3B', board: '#A97C50', stone: '#8B9098', iron: '#444B54', brass: '#C99A4E', foliage: '#2E6F40', glow: '#FFD166', ink: '#342416' },
    iron_wayfinder: { wood: '#5A4A3F', board: '#474F5B', stone: '#68707C', iron: '#2F3540', brass: '#E0B254', foliage: '#3B7A57', glow: '#00E5FF', ink: '#EEF5FB' }
  };
  const pal = PALETTES[colorway] || PALETTES.village_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.24 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.23 * S;
  const postEmbed = 0.04 * S;
  const postH = postHeight * S;
  const postBaseY = plinthH - postEmbed;
  const postTopY = postBaseY + postH;
  const rPostBot = 0.095 * S;
  const rPostMid = 0.082 * S;
  const rPostTop = 0.072 * S;
  const capH = 0.16 * S;

  const lanternArmY = postTopY - 0.16 * S;
  const lanternX = rPostTop + 0.42 * S;
  const lanternHookY = lanternArmY - 0.025 * S;
  const chainLen = 0.14 * S;
  const lanternBodyH = 0.32 * S;
  const rLantern = 0.115 * S;
  const lanternBotY = lanternHookY - chainLen - lanternBodyH;

  const boardH = 0.175 * S;
  const boardThick = 0.032 * S;
  const signStepY = 0.255 * S;
  const signTopY = postTopY - 0.38 * S;
  const signBelowLanternY = lanternBotY - 0.14 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthH, rPlinthBot, rPlinthTop, postEmbed, postH, postBaseY, postTopY,
    rPostBot, rPostMid, rPostTop, capH,
    lanternArmY, lanternX, lanternHookY, chainLen, lanternBodyH, rLantern, lanternBotY,
    boardH, boardThick, signStepY, signTopY, signBelowLanternY, smoothness
  });

  const matStone = makeMat('mat_signpost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
  });
  const matWood = makeMat('mat_signpost_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
  });
  const matBoard = makeMat('mat_signpost_board', 'wood_natural', {
    color: pal.board, roughness: 0.72, metalness: 0.03, aoMode: 'warm'
  });
  const matIron = makeMat('mat_signpost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_signpost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoliage = makeMat('mat_signpost_foliage', 'cloth_accent', {
    color: pal.foliage, roughness: 0.82, metalness: 0.0, microTexture: false
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_wayfinder_rune', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.village_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_signpost_stone) matByName.mat_signpost_stone.color.set(p.stone);
    if (matByName.mat_signpost_wood) matByName.mat_signpost_wood.color.set(p.wood);
    if (matByName.mat_signpost_board) matByName.mat_signpost_board.color.set(p.board);
    if (matByName.mat_signpost_iron) matByName.mat_signpost_iron.color.set(p.iron);
    if (matByName.mat_signpost_brass) matByName.mat_signpost_brass.color.set(p.brass);
    if (matByName.mat_signpost_foliage) matByName.mat_signpost_foliage.color.set(p.foliage);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
    if (matByName.mat_wayfinder_rune) {
      matByName.mat_wayfinder_rune.color.set(gHex);
      setDayEmissive(matByName.mat_wayfinder_rune, gHex, 0.16);
      setNightEmissive(matByName.mat_wayfinder_rune, gHex, 1.45);
    }
  });

  // 1. Grounded stepped stone plinth + accent cobblestones & grass tufts
  const plinthGroup = makeGroup('signpost_plinth_group');
  animGroup.add(plinthGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.98, L.plinthH * 0.48],
    [L.rPlinthBot * 0.84, L.plinthH * 0.56],
    [L.rPlinthTop, L.plinthH * 0.94],
    [L.rPlinthTop * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('signpost_stone_plinth', plinthGeo, matStone));
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneSpecs = [
    [-0.27 * S, 0.068 * S, 0.17 * S, 0.095 * S, 1.15, 0.68, 0.92, 11],
    [0.25 * S, 0.056 * S, -0.19 * S, 0.082 * S, 1.05, 0.65, 1.10, 23],
    [-0.14 * S, 0.052 * S, -0.26 * S, 0.076 * S, 1.20, 0.62, 0.88, 37]
  ];
  for (const [idx, spec] of stoneSpecs.entries()) {
    const [sx, sy, sz, rRock, scX, scY, scZ, rSeed] = spec;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: rSeed
    })));
    const rock = makeMesh(`plinth_cobble_${idx + 1}`, rockGeo, matStone);
    rock.position.set(sx, sy, sz);
    rock.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
    plinthGroup.add(rock);
    rockGeo.dispose();
  }

  for (const [tIdx, tx, tz, tyRot] of [[1, 0.24 * S, 0.21 * S, 0.4], [2, -0.26 * S, -0.12 * S, 2.1]]) {
    const tuft = makeGroundFoliageClump(`plinth_grass_${tIdx}`, matFoliage, {
      blades: 5, width: 0.11 * S, height: 0.13 * S, tiltDeg: 26, shadow: false
    });
    tuft.position.set(tx, 0.004 * S, tz);
    tuft.rotation.y = tyRot;
    plinthGroup.add(tuft);
  }

  // Forged iron base anchor collar + 4 brass bolts
  const collarH = 0.14 * S;
  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostBot + 0.036 * S, 0],
    [L.rPostBot + 0.032 * S, collarH * 0.35],
    [L.rPostBot + 0.020 * S, collarH * 0.92],
    [L.rPostBot + 0.014 * S, collarH],
    [0, collarH]
  ], 10));
  const baseCollar = markNamedPart(makeMesh('post_base_collar', baseCollarGeo, matIron));
  baseCollar.position.set(0, L.plinthH - 0.012 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) / 2 + Math.PI / 4;
    const bolt = makeMesh(`base_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.cos(ang) * (L.rPostBot + 0.026 * S),
      L.plinthH + collarH * 0.44,
      Math.sin(ang) * (L.rPostBot + 0.026 * S)
    );
    animGroup.add(bolt);
  }

  // 2. Main tapered timber post, mid-height iron band + wayfinder rune, and crowned finial cap
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot, 0],
    [L.rPostBot * 0.96, L.postH * 0.16],
    [L.rPostMid, L.postH * 0.56],
    [L.rPostTop, L.postH * 0.96],
    [L.rPostTop * 0.94, L.postH],
    [0, L.postH]
  ], lodSeg(14, 10));
  const postMesh = markNamedPart(makeMesh('signpost_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const midBandY = L.plinthH + L.postH * 0.34;
  const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rPostMid + 0.014 * S, -0.028 * S],
    [L.rPostMid + 0.018 * S, 0],
    [L.rPostMid + 0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12));
  const midBand = markNamedPart(makeMesh('post_mid_iron_band', midBandGeo, matIron));
  midBand.position.set(0, midBandY, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  // Localized wayfinder rune crystal set into mid-height collar (glows in nightMode even without lantern)
  const runeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const runeBezel = makeMesh('post_rune_bezel', runeBezelGeo, matBrass);
  runeBezel.position.set(0, midBandY, L.rPostMid + 0.015 * S);
  animGroup.add(runeBezel);
  runeBezelGeo.dispose();

  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const runeGem = markNamedPart(makeMesh('post_wayfinder_rune', runeGemGeo, matRune, false));
  runeGem.position.set(0, midBandY, L.rPostMid + 0.028 * S);
  animGroup.add(runeGem);
  runeGemGeo.dispose();

  // Top finial cap (sculpted overhanging cap + brass acorn finial for crisp top-down silhouette)
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPostTop + 0.048 * S, 0],
    [L.rPostTop + 0.052 * S, 0.028 * S],
    [L.rPostTop + 0.024 * S, 0.068 * S],
    [L.rPostTop * 0.55, 0.095 * S],
    [0, 0.105 * S]
  ], 10));
  const postCap = markNamedPart(makeMesh('post_crown_cap', capGeo, matIron));
  postCap.position.set(0, L.postTopY - 0.014 * S, 0);
  animGroup.add(postCap);
  capGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.036 * S, 0.026 * S],
    [0.032 * S, 0.054 * S],
    [0.014 * S, 0.074 * S],
    [0, 0.082 * S]
  ], 10));
  const postFinial = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
  postFinial.position.set(0, L.postTopY + 0.082 * S, 0);
  animGroup.add(postFinial);
  finialGeo.dispose();

  // 3. Directional arrow signboards (signCount 1..4) with front & back decals and iron wrap collars
  const SIGN_LABELS = [
    { front: 'VILLAGE SQUARE', sub: '1.2 KM', back: 'NORTH TRAIL', yaw: Math.PI - 0.24, len: 0.72 },
    { front: 'HARBOR MARKET',  sub: '2.5 KM', back: 'EAST ROAD',   yaw: 0.28,           len: 0.76 },
    { front: 'PINE LOOKOUT',   sub: '3.8 KM', back: 'RIDGE PASS',  yaw: Math.PI + 0.34, len: 0.68 },
    { front: 'OLD MILL',       sub: '0.8 KM', back: 'CREEK PATH',  yaw: -0.36,          len: 0.70 }
  ];

  const signStrapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * S],
    [L.rPostMid + 0.015 * S, -0.024 * S],
    [L.rPostMid + 0.018 * S, 0],
    [L.rPostMid + 0.015 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12));

  const signYList = [
    L.signTopY,
    hasHangingLantern ? Math.min(L.signTopY - L.signStepY, L.signBelowLanternY) : L.signTopY - L.signStepY,
    (hasHangingLantern ? Math.min(L.signTopY - L.signStepY, L.signBelowLanternY) : L.signTopY - L.signStepY) - L.signStepY,
    (hasHangingLantern ? Math.min(L.signTopY - L.signStepY, L.signBelowLanternY) : L.signTopY - L.signStepY) - L.signStepY * 2
  ];

  for (let si = 0; si < signCount; si++) {
    const cfg = SIGN_LABELS[si];
    const sy = signYList[si];
    const boardLen = cfg.len * S;
    const tailBack = 0.13 * S;
    const tipLen = 0.14 * S;
    const halfH = L.boardH * 0.5;
    const shaftEnd = boardLen - tipLen;

    const signGroup = makeGroup(`sign_assembly_${si + 1}`);
    signGroup.position.set(0, sy, 0);
    signGroup.rotation.y = cfg.yaw;
    animGroup.add(signGroup);

    const strap = makeMesh(`sign_collar_${si + 1}`, signStrapGeo, matIron);
    signGroup.add(strap);

    const plankGeo = makeBeveledExtrude([
      [-tailBack, -halfH],
      [shaftEnd, -halfH],
      [boardLen, 0],
      [shaftEnd, halfH],
      [-tailBack, halfH]
    ], L.boardThick, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2,
      bevelHighlight: 0.12
    });
    const plankMesh = markNamedPart(makeMesh(`sign_board_${si + 1}`, plankGeo, matBoard));
    const boardZ = L.rPostMid + L.boardThick * 0.5 + 0.004 * S;
    plankMesh.position.set(0, 0, boardZ);
    plankMesh.rotation.z = (rand() - 0.5) * 0.045;
    signGroup.add(plankMesh);
    plankGeo.dispose();

    // Mounting iron bracket & brass rivets pinning plank to post
    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.boardH + 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8));
    const mountPlate = makeMesh(`sign_bracket_${si + 1}`, mountPlateGeo, matIron);
    mountPlate.position.set(0, 0, boardZ + L.boardThick * 0.5 + 0.004 * S);
    signGroup.add(mountPlate);
    mountPlateGeo.dispose();

    for (const ry of [-halfH * 0.52, halfH * 0.52]) {
      const boltF = makeMesh(`sign_bolt_${si + 1}_${ry > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      boltF.position.set(0, ry, boardZ + L.boardThick * 0.5 + 0.013 * S);
      signGroup.add(boltF);
    }

    // Front canvas decal (destination text + arrow chevron)
    const matFrontDecal = makeCanvasDecal(`mat_sign_front_${si + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(cfg.front, w * 0.5, h * 0.38, w - 34);
      ctx2d.fillStyle = pal.brass;
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText(`${cfg.sub}  ->`, w * 0.5, h * 0.72, w - 34);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });

    mountSurfaceDecal(`sign_decal_front_${si + 1}`, plankMesh, matFrontDecal, [0.36 * S, L.boardH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });

    // Back canvas decal (secondary trail marker so back_34 view reads richly)
    const matBackDecal = makeCanvasDecal(`mat_sign_back_${si + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(cfg.back, w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 128, roughness: 0.58, metalness: 0.04 });

    mountSurfaceDecal(`sign_decal_back_${si + 1}`, plankMesh, matBackDecal, [0.34 * S, L.boardH * 0.62], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });
  }
  signStrapGeo.dispose();

  // 4. Optional wrought-iron cantilever arm + swaying hanging lantern
  if (hasHangingLantern) {
    const armLen = L.lanternX + 0.06 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.036 * S, 0.036 * S, 0.007 * S, 1, L.smoothness));
    const armMesh = markNamedPart(makeMesh('lantern_cantilever_arm', armGeo, matIron));
    armMesh.position.set(armLen * 0.5 - 0.02 * S, L.lanternArmY, 0);
    animGroup.add(armMesh);
    armGeo.dispose();

    // Decorative scroll brace bridging post to cantilever arm underside
    const scrollGeo = makeTaperedTube([
      [L.rPostTop * 0.65, L.lanternArmY - 0.34 * S, 0],
      [L.rPostTop + 0.14 * S, L.lanternArmY - 0.24 * S, 0],
      [L.rPostTop + 0.26 * S, L.lanternArmY - 0.10 * S, 0],
      [L.lanternX - 0.08 * S, L.lanternArmY - 0.008 * S, 0]
    ], [0.016 * S, 0.015 * S, 0.014 * S, 0.015 * S], 14, 8, { profile: 'round' });
    const scrollBrace = markNamedPart(makeMesh('lantern_scroll_brace', scrollGeo, matIron));
    animGroup.add(scrollBrace);
    scrollGeo.dispose();

    const hookRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
    const hookRing = makeMesh('lantern_arm_hook', hookRingGeo, matBrass);
    hookRing.position.set(L.lanternX, L.lanternHookY, 0);
    animGroup.add(hookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, 0], {
      role: 'hanging_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
    }));

    // Chain rod + lower bail ring bridging hook to lantern crown
    makeStrutBetween('lantern_chain_rod', [0, 0, 0], [0, -L.chainLen, 0], 0.008 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: lanternPivot
    });

    const bailRing = makeMesh('lantern_bail_ring', hookRingGeo, matBrass);
    bailRing.rotation.y = Math.PI / 2;
    bailRing.position.set(0, -L.chainLen, 0);
    lanternPivot.add(bailRing);
    hookRingGeo.dispose();

    const roofTopY = -L.chainLen - 0.012 * S;
    const roofH = 0.085 * S;
    const glassH = 0.165 * S;
    const baseTrayH = 0.058 * S;

    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.04, roofH * 0.24],
      [L.rLantern * 0.56, roofH * 0.72],
      [0.024 * S, roofH],
      [0, roofH]
    ], 8));
    const lanternRoof = markNamedPart(makeMesh('lantern_roof_cap', lanternRoofGeo, matIron));
    lanternRoof.position.set(0, roofTopY - roofH, 0);
    lanternPivot.add(lanternRoof);
    lanternRoofGeo.dispose();

    const glassTopY = roofTopY - roofH + 0.008 * S;
    const glassBotY = glassTopY - glassH;

    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.84, glassH * 0.52],
      [L.rLantern * 0.76, glassH],
      [0, glassH]
    ], 12);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_chamber', glassGeo, matGlass, false));
    glassMesh.position.set(0, glassBotY, 0);
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 0.88, scaleY: 1.55, scaleZ: 0.88, seed: 5
    });
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, glassBotY + glassH * 0.48, 0);
    lanternPivot.add(coreMesh);
    coreGeo.dispose();

    const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [L.rLantern * 0.64, baseTrayH * 0.36],
      [L.rLantern * 0.98, baseTrayH * 0.82],
      [L.rLantern * 0.92, baseTrayH],
      [0, baseTrayH]
    ], 8));
    const lanternTray = markNamedPart(makeMesh('lantern_base_tray', trayGeo, matIron));
    lanternTray.position.set(0, glassBotY - baseTrayH + 0.010 * S, 0);
    lanternPivot.add(lanternTray);
    trayGeo.dispose();

    // 4 protective cage struts bridging lantern roof to base tray
    for (let ci = 0; ci < 4; ci++) {
      const cAng = (ci * Math.PI) / 2 + Math.PI / 4;
      const rTopC = L.rLantern * 0.94;
      const rBotC = L.rLantern * 0.86;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [Math.cos(cAng) * rTopC, glassTopY + 0.008 * S, Math.sin(cAng) * rTopC],
        [Math.cos(cAng) * rBotC, glassBotY - 0.008 * S, Math.sin(cAng) * rBotC],
        0.0075 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
      );
    }
  }

  boltGeo.dispose();

  // 5. Sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.postTopY + L.capH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternHookY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_signpost_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postMesh, {
    name: 'col_signpost_post',
    type: 'capsule',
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