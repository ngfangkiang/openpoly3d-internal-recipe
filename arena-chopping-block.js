// Asset: arena_chopping_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy arena timber chopping block with iron binding hoops,
// optional octagonal stone plinth, embedded executioner axe, and side ember brazier.

export const meta = {
  id: 'arena_chopping_block',
  name: 'Arena Chopping Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'arena_landmark', 'customizable_colorway'],
  sceneTags: ['arena', 'dungeon', 'medieval', 'chopping_block', 'axe', 'timber', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of timber chopping face for weapons, shields, or loot props',
    slot_1: 'Front-left chopping face edge for small tools, whetstones, or cleavers',
    slot_2: 'Front-right base edge for arena chains, buckets, or ground scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_iron',
      options: ['oak_iron', 'charred_basalt', 'gilded_colosseum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.82,
      min: 0.66,
      max: 0.98,
      step: 0.04
    },
    hasEmbeddedAxe: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStonePlinth: {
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
      label: 'Arena Oak Block',
      values: { colorway: 'oak_iron', accentColor: '', blockHeight: 0.82, hasEmbeddedAxe: true, hasStonePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Timber Stump',
      values: { colorway: 'oak_iron', accentColor: '', blockHeight: 0.66, hasEmbeddedAxe: false, hasStonePlinth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Colosseum Block',
      values: { colorway: 'gilded_colosseum', accentColor: '', blockHeight: 0.98, hasEmbeddedAxe: true, hasStonePlinth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Emberlit Crypt Block',
      values: { colorway: 'charred_basalt', accentColor: '#FF9E2C', blockHeight: 0.86, hasEmbeddedAxe: true, hasStonePlinth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Plinth Stump No Axe',
      values: { colorway: 'charred_basalt', accentColor: '#00E5FF', blockHeight: 0.74, hasEmbeddedAxe: false, hasStonePlinth: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'iron_chain_post',
    'gladiator_brazier_stand',
    'wooden_arena_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_iron', 'charred_basalt', 'gilded_colosseum'], 'oak_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockHeight = clamp(options.blockHeight, 0.66, 0.98, 0.82);
  const hasEmbeddedAxe = options.hasEmbeddedAxe !== undefined ? Boolean(options.hasEmbeddedAxe) : true;
  const hasStonePlinth = options.hasStonePlinth !== undefined ? Boolean(options.hasStonePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockHeight, hasEmbeddedAxe, hasStonePlinth, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    oak_iron:         { bark: '#6E4726', heart: '#A8794B', stone: '#7A828E', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', ember: '#FF9E2C' },
    charred_basalt:   { bark: '#44352B', heart: '#755B46', stone: '#525964', iron: '#2C313A', steel: '#9BA8B8', brass: '#B6894A', leather: '#3F281C', ember: '#FF6B2B' },
    gilded_colosseum: { bark: '#7D4E2A', heart: '#B88754', stone: '#C4B59B', iron: '#433C38', steel: '#C8D2DC', brass: '#E4B54A', leather: '#6C3626', ember: '#FFAA33' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const plinthBotH = hasStonePlinth ? 0.068 * S : 0;
  const plinthTopH = hasStonePlinth ? 0.056 * S : 0;
  const plinthTotalH = plinthBotH + plinthTopH;
  const rPlinthOuter = 0.64 * S;
  const rPlinthInner = 0.52 * S;
  const stumpBaseY = hasStonePlinth ? plinthTotalH - 0.010 * S : 0;
  const stumpH = blockHeight * S;
  const stumpTopY = stumpBaseY + stumpH;
  const rBase = 0.40 * S;
  const rMid = 0.335 * S;
  const rTop = 0.355 * S;
  const rCap = rTop - 0.022 * S;
  const capThick = 0.024 * S;
  const blockSurfaceY = stumpTopY + 0.010 * S;
  const hoopLowY = stumpBaseY + stumpH * 0.28;
  const hoopHighY = stumpBaseY + stumpH * 0.78;
  const rHoopLow = 0.352 * S;
  const rHoopHigh = 0.354 * S;

  const L = strictLayout({
    S, plinthBotH, plinthTopH, plinthTotalH, rPlinthOuter, rPlinthInner,
    stumpBaseY, stumpH, stumpTopY, rBase, rMid, rTop, rCap, capThick,
    blockSurfaceY, hoopLowY, hoopHighY, rHoopLow, rHoopHigh
  });

  const matBark = makeMat('mat_block_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matHeart = makeMat('mat_block_heartwood', 'wood_natural', {
    color: pal.heart, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_iron_forged', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_blade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_rivets', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_ember_core', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_block_bark) matByName.mat_block_bark.color.set(p.bark);
    if (matByName.mat_block_heartwood) matByName.mat_block_heartwood.color.set(p.heart);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_iron_forged) matByName.mat_iron_forged.color.set(p.iron);
    if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.steel);
    if (matByName.mat_brass_rivets) matByName.mat_brass_rivets.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_ember_core) {
      matByName.mat_ember_core.color.set(eHex);
      setDayEmissive(matByName.mat_ember_core, eHex, 0.18);
      setNightEmissive(matByName.mat_ember_core, eHex, 1.45);
    }
  });

  // 1. Optional Octagonal Stepped Stone Plinth + Corner Curbs + Ground Scatter
  const plinthNodes = [];
  if (hasStonePlinth) {
    const octOuter = [];
    const octInner = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      octOuter.push([Math.cos(a) * L.rPlinthOuter, Math.sin(a) * L.rPlinthOuter]);
      octInner.push([Math.cos(a) * L.rPlinthInner, Math.sin(a) * L.rPlinthInner]);
    }
    const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octOuter, L.plinthBotH - 0.016 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2
    }));
    const plinthBot = markNamedPart(makeMesh('plinth_base_slab', plinthBotGeo, matStone));
    plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
    animGroup.add(plinthBot);
    plinthNodes.push(plinthBot);
    plinthBotGeo.dispose();

    const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octInner, L.plinthTopH - 0.014 * S, 0.007 * S, {
      axis: 'y', cornerRadius: 0.026 * S, bevelSegments: 2
    }));
    const plinthTop = markNamedPart(makeMesh('plinth_upper_dais', plinthTopGeo, matStone));
    plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
    animGroup.add(plinthTop);
    plinthNodes.push(plinthTop);
    plinthTopGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.064 * S, 0.09 * S, 0.014 * S, 2, 2.4, 0.90));
    const bollardGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.020 * S], [0.024 * S, 0.068 * S],
      [0.032 * S, 0.082 * S], [0.020 * S, 0.098 * S], [0, 0.104 * S]
    ], 10);
    const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang) * (L.rPlinthOuter - 0.095 * S);
      const cz = Math.sin(ang) * (L.rPlinthOuter - 0.095 * S);
      const curb = makeMesh(`plinth_curb_${i + 1}`, curbGeo, matStone);
      curb.position.set(cx, L.plinthBotH + 0.024 * S, cz);
      curb.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(curb);

      const bx = Math.cos(ang) * (L.rPlinthInner - 0.062 * S);
      const bz = Math.sin(ang) * (L.rPlinthInner - 0.062 * S);
      const bollard = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matIron);
      bollard.position.set(bx, L.plinthTotalH - 0.008 * S, bz);
      animGroup.add(bollard);

      const bRing = makeMesh(`plinth_shackle_ring_${i + 1}`, ringGeo, matIron);
      bRing.position.set(bx + Math.cos(ang) * 0.026 * S, L.plinthTotalH + 0.048 * S, bz + Math.sin(ang) * 0.026 * S);
      bRing.rotation.set(0.35, -ang, 0);
      animGroup.add(bRing);
    }
    curbGeo.dispose(); bollardGeo.dispose(); ringGeo.dispose();

    // Split firewood half-log resting on front-left plinth step (clear of stump radius)
    const logLen = 0.24 * S;
    const rSplitLog = 0.052 * S;
    const splitLogGeo = makeBeveledExtrude([
      [-rSplitLog, 0], [rSplitLog, 0], [rSplitLog * 0.88, rSplitLog * 0.55],
      [rSplitLog * 0.42, rSplitLog * 0.92], [-rSplitLog * 0.42, rSplitLog * 0.92], [-rSplitLog * 0.88, rSplitLog * 0.55]
    ], logLen, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const splitLog = markNamedPart(makeMesh('plinth_split_log', splitLogGeo, matHeart));
    splitLog.position.set(-0.34 * S, L.plinthTotalH - 0.002 * S, 0.31 * S);
    splitLog.rotation.y = 0.62;
    animGroup.add(splitLog);
    splitLogGeo.dispose();

    const chipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.068 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.2)));
    for (const [ci, cx, cz, ry] of [[1, -0.22, 0.41, 0.4], [2, 0.25, 0.39, -0.8], [3, 0.14, 0.44, 1.1]]) {
      const chip = makeMesh(`wood_splinter_${ci}`, chipGeo, matHeart);
      chip.position.set(cx * S, L.plinthTotalH + 0.006 * S, cz * S);
      chip.rotation.set(0, ry, (rand() - 0.5) * 0.08);
      animGroup.add(chip);
    }
    chipGeo.dispose();

    // Short iron chain bridging front-right bollard to stump base
    makeStrutBetween('plinth_anchor_chain', [0.32 * S, L.plinthTotalH + 0.045 * S, 0.32 * S], [0.24 * S, L.hoopLowY, 0.24 * S], 0.013 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // 2. Primary Mass: Sculpted Heavy Timber Stump + Flared Root Buttresses + End-Grain Cap
  const trunkGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.97, L.stumpH * 0.08],
    [L.rMid * 1.04, L.stumpH * 0.24],
    [L.rMid, L.stumpH * 0.52],
    [L.rTop * 0.98, L.stumpH * 0.80],
    [L.rTop, L.stumpH * 0.95],
    [L.rTop * 0.95, L.stumpH],
    [0, L.stumpH]
  ], 16, null, 28);
  const trunkMesh = markNamedPart(makeMesh('block_timber_trunk', trunkGeo, matBark));
  trunkMesh.position.set(0, L.stumpBaseY, 0);
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  const rootGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 0.85, scaleY: 1.05, scaleZ: 1.35, seed: 11
  });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.28;
    const root = makeMesh(`block_root_buttress_${i + 1}`, rootGeo, matBark);
    root.position.set(Math.cos(a) * (L.rBase * 0.82), L.stumpBaseY + 0.085 * S, Math.sin(a) * (L.rBase * 0.82));
    root.rotation.set(0.18, -a + Math.PI * 0.5, (rand() - 0.5) * 0.06);
    animGroup.add(root);
  }
  rootGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap, 0],
    [L.rCap, L.capThick * 0.72],
    [L.rCap - 0.012 * S, L.capThick],
    [0, L.capThick]
  ], 16, null, 30);
  const capMesh = markNamedPart(makeMesh('block_endgrain_cap', capGeo, matHeart));
  capMesh.position.set(0, L.stumpTopY - L.capThick + 0.010 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Top end-grain tree rings + axe chop scars circular decal
  const matRingsDecal = makeCanvasDecal('mat_block_rings_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.fillStyle = '#B88958';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    for (let i = 1; i <= 8; i++) {
      ctx2d.strokeStyle = i % 2 === 0 ? 'rgba(92, 54, 26, 0.52)' : 'rgba(130, 82, 42, 0.36)';
      ctx2d.lineWidth = i === 8 ? 5 : 2.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + (i % 3 - 1) * 3, cy + ((i + 1) % 3 - 1) * 2, rMax * (i / 8.5), 0, Math.PI * 2);
      ctx2d.stroke();
    }
    // Radial seasoning cracks
    ctx2d.strokeStyle = 'rgba(52, 28, 14, 0.72)';
    ctx2d.lineWidth = 4;
    for (const [ang, lenRatio] of [[0.4, 0.85], [2.2, 0.72], [4.1, 0.80]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * 18, cy + Math.sin(ang) * 18);
      ctx2d.lineTo(cx + Math.cos(ang) * rMax * lenRatio, cy + Math.sin(ang) * rMax * lenRatio);
      ctx2d.stroke();
    }
    // Deep axe-chop gouge lines across center
    ctx2d.strokeStyle = 'rgba(40, 20, 10, 0.82)';
    ctx2d.lineWidth = 6;
    for (const [x1, y1, x2, y2] of [[0.32, 0.44, 0.66, 0.40], [0.36, 0.58, 0.68, 0.62], [0.42, 0.34, 0.58, 0.64]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * x1, h * y1);
      ctx2d.lineTo(w * x2, h * y2);
      ctx2d.stroke();
    }
  }, { width: 512, height: 512, roughness: 0.74, metalness: 0.02, clipCircle: true });

  const decalDiam = L.rCap * 1.80;
  mountSurfaceDecal('block_top_rings_decal', capMesh, matRingsDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Secondary Mass: Forged Iron Binding Hoops, Vertical Straps, Chunky Brass Rivets & Side Rings
  const hoopH = 0.072 * S;
  const hoopThick = 0.024 * S;
  for (const [hIdx, hy, rH] of [[1, L.hoopLowY, L.rHoopLow], [2, L.hoopHighY, L.rHoopHigh]]) {
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rH - 0.012 * S, -hoopH * 0.5],
      [rH + hoopThick, -hoopH * 0.44],
      [rH + hoopThick, hoopH * 0.44],
      [rH - 0.012 * S, hoopH * 0.5],
      [rH - 0.012 * S, -hoopH * 0.5]
    ], 16, null, 24));
    const hoop = markNamedPart(makeMesh(`iron_binding_hoop_${hIdx}`, hoopGeo, matIron));
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  const strapH = (L.hoopHighY - L.hoopLowY) + hoopH * 1.15;
  const strapMidY = (L.hoopLowY + L.hoopHighY) * 0.5;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, strapH, 0.022 * S, 0.006 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rStrap = L.rMid + 0.036 * S;
    const strap = makeMesh(`iron_vertical_strap_${i + 1}`, strapGeo, matIron);
    strap.position.set(Math.cos(a) * rStrap, strapMidY, Math.sin(a) * rStrap);
    strap.rotation.y = -a + Math.PI * 0.5;
    animGroup.add(strap);

    for (const [rIdx, ry] of [[1, L.hoopLowY], [2, L.hoopHighY]]) {
      const rivet = makeMesh(`brass_hoop_rivet_${i + 1}_${rIdx}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(a) * (rStrap + 0.012 * S), ry, Math.sin(a) * (rStrap + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  strapGeo.dispose(); rivetGeo.dispose();

  // Front-left & front-right iron drag-handle plates + rings (left = +X, right = -X)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const dragRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const plate = makeMesh(`side_handle_plate_${side}`, plateGeo, matIron);
    plate.position.set(sx * (L.rMid + 0.022 * S), strapMidY, 0);
    plate.rotation.y = sx * Math.PI * 0.5;
    animGroup.add(plate);

    const dRing = makeMesh(`side_handle_ring_${side}`, dragRingGeo, matIron);
    dRing.position.set(sx * (L.rMid + 0.054 * S), strapMidY - 0.032 * S, 0);
    dRing.rotation.set(0, Math.PI * 0.5, sx * 0.22);
    animGroup.add(dRing);
  }
  plateGeo.dispose(); dragRingGeo.dispose();

  // Front Arena Crest Shield Plaque + Decal (+Z)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.075 * S], [0.085 * S, 0.075 * S], [0.078 * S, -0.028 * S],
    [0, -0.095 * S], [-0.078 * S, -0.028 * S]
  ], 0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestPlaque = markNamedPart(makeMesh('arena_front_crest_plaque', crestGeo, matIron));
  crestPlaque.position.set(0, strapMidY, L.rMid + 0.020 * S);
  animGroup.add(crestPlaque);
  crestGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    // Crossed arena blades icon
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.26);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.moveTo(w * 0.72, h * 0.26);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.88, w * 0.76);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.32 });

  mountSurfaceDecal('arena_crest_emblem_decal', crestPlaque, matCrestDecal, [0.11 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Iron Tool Hook + Hanging Iron Splitting Wedge + Leather Strap (-Z)
  const rearHookPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.6));
  const rearHookPlate = markNamedPart(makeMesh('rear_tool_hook_plate', rearHookPlateGeo, matIron));
  rearHookPlate.position.set(-0.04 * S, strapMidY + 0.02 * S, -(L.rMid + 0.022 * S));
  animGroup.add(rearHookPlate);
  rearHookPlateGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.075 * S], [0.036 * S, 0.075 * S], [0.012 * S, -0.075 * S], [-0.012 * S, -0.075 * S]
  ], 0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const wedgeMesh = markNamedPart(makeMesh('rear_splitting_wedge', wedgeGeo, matSteel));
  wedgeMesh.position.set(-0.04 * S, strapMidY - 0.025 * S, -(L.rMid + 0.048 * S));
  wedgeMesh.rotation.z = 0.08;
  animGroup.add(wedgeMesh);
  wedgeGeo.dispose();

  const rearStrapGeo = makeRoundedBox(0.084 * S, 0.026 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const rearStrap = makeMesh('rear_wedge_leather_loop', rearStrapGeo, matLeather);
  rearStrap.position.set(-0.04 * S, strapMidY + 0.015 * S, -(L.rMid + 0.042 * S));
  animGroup.add(rearStrap);
  rearStrapGeo.dispose();

  // 4. Compact Side Iron Ember Brazier (always present on +X/front-left shoulder for nightMode glow)
  const brazierAngle = -0.58;
  const bDirX = Math.cos(brazierAngle);
  const bDirZ = Math.sin(brazierAngle);
  const bCupX = bDirX * (L.rHoopHigh + 0.115 * S);
  const bCupZ = bDirZ * (L.rHoopHigh + 0.115 * S);
  const bCupY = L.hoopHighY - 0.02 * S;

  const bracketGeo = makeTaperedTube([
    [bDirX * (L.rHoopHigh - 0.02 * S), L.hoopHighY - 0.11 * S, bDirZ * (L.rHoopHigh - 0.02 * S)],
    [bDirX * (L.rHoopHigh + 0.07 * S), L.hoopHighY - 0.08 * S, bDirZ * (L.rHoopHigh + 0.07 * S)],
    [bCupX, bCupY + 0.01 * S, bCupZ]
  ], [0.015 * S, 0.013 * S, 0.014 * S], 10, 8, { capEnds: true });
  const bracketMesh = markNamedPart(makeMesh('ember_brazier_bracket', bracketGeo, matIron));
  animGroup.add(bracketMesh);
  bracketGeo.dispose();

  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.056 * S, 0.032 * S], [0.072 * S, 0.088 * S],
    [0.060 * S, 0.094 * S], [0.048 * S, 0.045 * S], [0, 0.038 * S]
  ], 12, null, 28));
  const cupMesh = markNamedPart(makeMesh('ember_brazier_cup', cupGeo, matIron));
  cupMesh.position.set(bCupX, bCupY, bCupZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const cupRim = makeMesh('ember_brazier_rim', new THREE.TorusGeometry(0.068 * S, 0.008 * S, 6, 14), matBrass);
  cupRim.rotation.x = Math.PI * 0.5;
  cupRim.position.set(bCupX, bCupY + 0.088 * S, bCupZ);
  animGroup.add(cupRim);

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0)));
  for (const [ei, ex, ey, ez] of [[1, 0, 0.068, 0], [2, 0.022, 0.060, 0.016], [3, -0.020, 0.058, -0.014]]) {
    const coal = makeMesh(`brazier_ember_coal_${ei}`, coalGeo, matEmber, false);
    coal.position.set(bCupX + ex * S, bCupY + ey * S, bCupZ + ez * S);
    coal.rotation.set(ei * 0.5, ei * 0.9, ei * 0.3);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 5. Optional Hero Focal Accent: Embedded Stylized Arena Executioner Axe
  const axeNodes = [];
  if (hasEmbeddedAxe) {
    const axeGroup = makeGroup('embedded_arena_axe');
    axeGroup.position.set(0.045 * S, L.blockSurfaceY - 0.034 * S, -0.025 * S);
    axeGroup.rotation.set(0.18, 0.42, -0.34);
    animGroup.add(axeGroup);

    // Sculpted bearded executioner axe head (lower edge embedded in stump)
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.085 * S, 0.125 * S],
      [0.055 * S, 0.135 * S],
      [0.145 * S, 0.165 * S],
      [0.165 * S, 0.055 * S],
      [0.125 * S, -0.055 * S],
      [0.035 * S, -0.025 * S],
      [-0.085 * S, 0.025 * S]
    ], 0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const bladeMesh = markNamedPart(makeMesh('axe_bearded_head', bladeGeo, matSteel));
    bladeMesh.position.set(0, 0.055 * S, 0);
    axeGroup.add(bladeMesh);
    axeNodes.push(bladeMesh);
    bladeGeo.dispose();

    const eyeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.118 * S, 0.054 * S, 0.012 * S, 2, 2.5));
    const eyeCollar = makeMesh('axe_eye_collar', eyeCollarGeo, matIron);
    eyeCollar.position.set(-0.042 * S, 0.122 * S, 0);
    axeGroup.add(eyeCollar);
    eyeCollarGeo.dispose();

    const pollCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    const pollCap = makeMesh('axe_rear_poll', pollCapGeo, matBrass);
    pollCap.position.set(-0.088 * S, 0.126 * S, 0);
    axeGroup.add(pollCap);
    pollCapGeo.dispose();

    // Gently curved wooden haft extending upward from the embedded head
    const haftGeo = makeTaperedTube([
      [-0.042 * S, 0.055 * S, 0],
      [-0.048 * S, 0.24 * S, 0],
      [-0.032 * S, 0.44 * S, 0],
      [-0.015 * S, 0.62 * S, 0],
      [-0.026 * S, 0.74 * S, 0]
    ], [0.022 * S, 0.021 * S, 0.019 * S, 0.021 * S, 0.025 * S], 14, 10, {
      profile: 'round', capEnds: true
    });
    const haftMesh = markNamedPart(makeMesh('axe_wooden_haft', haftGeo, matBark));
    axeGroup.add(haftMesh);
    axeNodes.push(haftMesh);
    haftGeo.dispose();

    // Leather grip bands along upper haft
    const gripBandGeo = makeLatheProfile([
      [0, 0], [0.025 * S, 0], [0.027 * S, 0.022 * S], [0.025 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);
    for (let g = 0; g < 3; g++) {
      const band = makeMesh(`axe_leather_grip_${g + 1}`, gripBandGeo, matLeather);
      band.position.set((-0.026 + g * 0.005) * S, (0.48 + g * 0.052) * S, 0);
      band.rotation.z = -0.08;
      axeGroup.add(band);
    }
    gripBandGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.034 * S, 0.024 * S], [0.022 * S, 0.048 * S], [0, 0.054 * S]
    ], 10));
    const pommel = makeMesh('axe_brass_pommel', pommelGeo, matBrass);
    pommel.position.set(-0.026 * S, 0.728 * S, 0);
    axeGroup.add(pommel);
    pommelGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.blockSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'weapon_melee']
  });
  addSocket('slot_1', animGroup, [-L.rCap * 0.55, L.blockSurfaceY, L.rCap * 0.35], [0, 0.35, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.rBase * 0.95, hasStonePlinth ? L.plinthTotalH : 0, L.rBase * 0.75], [0, -0.4, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(trunkMesh, {
    name: 'col_chopping_block',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (hasStonePlinth && plinthNodes.length) {
    addAutoCollider(plinthNodes, {
      name: 'col_stone_plinth',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (hasEmbeddedAxe && axeNodes.length) {
    addAutoCollider(axeNodes, {
      name: 'col_embedded_axe',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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