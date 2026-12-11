// Asset: tree_hung_hammock | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized vinyl_chibi camp hammock
// Features: Twin branching trees, catenary lofted hammock on zeroed sway pivot, optional A-frame rain tarp & brass camp lantern

export const meta = {
  id: 'tree_hung_hammock',
  name: 'Tree-Hung Hammock',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_rest', 'swaying_hammock', 'camp_lighting', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'hammock', 'tree', 'forest', 'cozy', 'camp', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Center cradle of the swaying hammock bed for resting characters or small camp props',
    slot_1: 'Top of the bedside camp log stump (or camp ground spot) for mugs, lanterns, or books',
    top_stack: 'Overhead ridgeline anchor above the hammock for hanging charms or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_canvas',
      options: ['pine_canvas', 'sunset_boho', 'tropical_palm']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    treeSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.90,
      min: 2.40,
      max: 3.40,
      step: 0.10
    },
    hasRainTarp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampLantern: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pine Forest Camp',
      values: { colorway: 'pine_canvas', accentColor: '', treeSpan: 2.90, hasRainTarp: true, hasCampLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Open Sling',
      values: { colorway: 'pine_canvas', accentColor: '', treeSpan: 2.40, hasRainTarp: false, hasCampLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Boho Retreat',
      values: { colorway: 'sunset_boho', accentColor: '', treeSpan: 3.40, hasRainTarp: true, hasCampLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lanternlit Camp Night',
      values: { colorway: 'sunset_boho', accentColor: '#FF9E2C', treeSpan: 2.95, hasRainTarp: true, hasCampLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Breezy Island Hammock',
      values: { colorway: 'tropical_palm', accentColor: '#00E5FF', treeSpan: 3.10, hasRainTarp: false, hasCampLantern: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_canvas_tent',
    'stone_ring_campfire',
    'brass_camp_lantern',
    'wooden_camp_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeBranchingTree, makeFoliageCanopyCards, makeFoliageAlphaTexture, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_canvas', 'sunset_boho', 'tropical_palm'], 'pine_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const treeSpan = clamp(options.treeSpan, 2.40, 3.40, 2.90);
  const hasRainTarp = options.hasRainTarp !== undefined ? Boolean(options.hasRainTarp) : true;
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, treeSpan, hasRainTarp, hasCampLantern, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pine_canvas: {
      bark: '#6E4A2E', barkDark: '#523520', foliageBase: '#2E6F40', foliageTip: '#56A846',
      cloth: '#E6D5B8', clothStripe: '#C93B4B', tarp: '#3B6E52', wood: '#9C6B3F',
      rope: '#D2B48C', leather: '#5A3A22', brass: '#D4A24C', blanket: '#2F6FD6',
      stone: '#7A828E', glow: '#FF9E2C'
    },
    sunset_boho: {
      bark: '#754C30', barkDark: '#573620', foliageBase: '#3A7438', foliageTip: '#8AB84B',
      cloth: '#F2DFC4', clothStripe: '#D96B38', tarp: '#B85A3A', wood: '#8A5630',
      rope: '#DFC49A', leather: '#633B22', brass: '#E0AE4E', blanket: '#C93B4B',
      stone: '#84868E', glow: '#FF9E2C'
    },
    tropical_palm: {
      bark: '#846042', barkDark: '#63462E', foliageBase: '#2D8A4E', foliageTip: '#68C45E',
      cloth: '#FFF6E5', clothStripe: '#2A9D8F', tarp: '#E9C46A', wood: '#A87948',
      rope: '#E2C285', leather: '#6B4426', brass: '#D4A24C', blanket: '#E76F51',
      stone: '#8B9096', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_canvas;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = treeSpan * 0.5 * S;
  const rTrunk = 0.165 * S;
  const rTrunkAtAnchor = 0.125 * S;
  const anchorY = 1.42 * S;
  const anchorX = halfSpan - rTrunkAtAnchor - 0.02 * S;
  const barX = Math.max(0.68 * S, anchorX - 0.44 * S);
  const barRelY = -0.34 * S;
  const barHalfD = 0.44 * S;
  const bedSag = 0.46 * S;
  const tarpRidgeY = 2.08 * S;
  const tarpPitchH = 0.34 * S;
  const tarpBaseY = tarpRidgeY - tarpPitchH;
  const tarpW = Math.max(1.80 * S, treeSpan * S - 0.56 * S);
  const tarpD = 1.66 * S;
  const tarpSag = 0.055 * S;
  const rStump = 0.17 * S;
  const stumpH = 0.38 * S;
  const stumpX = halfSpan * 0.46;
  const stumpZ = 0.72 * S;

  const L = strictLayout({
    S, halfSpan, rTrunk, rTrunkAtAnchor,
    trunkHL: 2.48 * S, trunkHR: 2.30 * S,
    anchorY, anchorX, barX, barRelY, barHalfD, bedSag,
    rBar: 0.026 * S, rRope: 0.011 * S,
    tarpRidgeY, tarpPitchH, tarpBaseY, tarpW, tarpD, tarpSag,
    rStump, stumpH, stumpX, stumpZ,
    hasRainTarp, hasCampLantern
  });

  const foliageTex = makeFoliageAlphaTexture('oak_cluster', {
    size: 128, seed: 19, baseColor: pal.foliageBase, tipColor: pal.foliageTip
  });
  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128, seed: 37, baseColor: pal.foliageBase, tipColor: pal.foliageTip
  });

  const matBark = makeMat('mat_hammock_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.88, metalness: 0.0, microKind: 'bark'
  });
  const matFoliageCard = makeMat('mat_hammock_foliage_card', 'primary_surface', {
    color: '#FFFFFF', map: foliageTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.86, metalness: 0.0
  });
  const matFoliageCore = makeMat('mat_hammock_foliage_core', 'primary_surface', {
    color: pal.foliageBase, roughness: 0.88, metalness: 0.0
  });
  const matGrass = makeMat('mat_hammock_grass', 'primary_surface', {
    color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
    roughness: 0.88, metalness: 0.0
  });
  const matCloth = makeMat('mat_hammock_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_hammock_stripe', 'cloth_accent', {
    color: pal.clothStripe, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBlanket = makeMat('mat_hammock_blanket', 'cloth_accent', {
    color: pal.blanket, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTarp = makeMat('mat_hammock_tarp', 'secondary_trim', {
    color: pal.tarp, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
  });
  const matWood = makeMat('mat_hammock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matWoodCut = makeMat('mat_hammock_wood_cut', 'wood_natural', {
    color: '#D8B98E', roughness: 0.72, metalness: 0.02
  });
  const matRope = makeMat('mat_hammock_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_hammock_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
  });
  const matStone = makeMat('mat_hammock_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matBrass = makeMat('mat_hammock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_hammock_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_hammock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_canvas;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hammock_bark) matByName.mat_hammock_bark.color.set(p.bark);
    if (matByName.mat_hammock_foliage_core) matByName.mat_hammock_foliage_core.color.set(p.foliageBase);
    if (matByName.mat_hammock_cloth) matByName.mat_hammock_cloth.color.set(p.cloth);
    if (matByName.mat_hammock_stripe) matByName.mat_hammock_stripe.color.set(p.clothStripe);
    if (matByName.mat_hammock_blanket) matByName.mat_hammock_blanket.color.set(p.blanket);
    if (matByName.mat_hammock_tarp) matByName.mat_hammock_tarp.color.set(p.tarp);
    if (matByName.mat_hammock_wood) matByName.mat_hammock_wood.color.set(p.wood);
    if (matByName.mat_hammock_rope) matByName.mat_hammock_rope.color.set(p.rope);
    if (matByName.mat_hammock_leather) matByName.mat_hammock_leather.color.set(p.leather);
    if (matByName.mat_hammock_brass) matByName.mat_hammock_brass.color.set(p.brass);
    if (matByName.mat_hammock_stone) matByName.mat_hammock_stone.color.set(p.stone);
    if (matByName.mat_hammock_glow) {
      matByName.mat_hammock_glow.color.set(g);
      setDayEmissive(matByName.mat_hammock_glow, g, 0.28);
      setNightEmissive(matByName.mat_hammock_glow, g, 1.85);
    }
  });

  // 1. Twin Stylized Forest Trees & Root Grounding
  const treeConfigs = [
    { tag: 'l', x: -L.halfSpan, h: L.trunkHL, r: L.rTrunk, lean: -0.09, seed: 11 },
    { tag: 'r', x: L.halfSpan, h: L.trunkHR, r: L.rTrunk * 0.94, lean: 0.11, seed: 29 }
  ];
  const stoneGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.05, seed: 41 });
  const canopyCoreGeo = makeSmoothBlob(0.36 * S, { wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12, seed: 53 });

  for (const tc of treeConfigs) {
    const tree = makeBranchingTree(`hammock_tree_${tc.tag}`, matBark, {
      trunkHeight: tc.h, baseRadius: tc.r, rootFlare: 1.48,
      branchCount: 4, subBranches: 2, lean: tc.lean, seed: tc.seed
    });
    tree.group.position.set(tc.x, 0, 0);
    markNamedPart(tree.group);
    animGroup.add(tree.group);

    const canopyCards = makeFoliageCanopyCards(`hammock_canopy_${tc.tag}`, tree.branchTips, matFoliageCard, {
      cardsPerTip: 4, cardScale: 0.54 * S, skyNormalMix: 0.72,
      canopyCenter: tree.canopyCenter, seed: tc.seed + 7, shadow: true, receiveShadow: false
    });
    tree.group.add(canopyCards);

    const coreCluster = makeMesh(`hammock_canopy_core_${tc.tag}`, canopyCoreGeo, matFoliageCore);
    coreCluster.position.set(tree.canopyCenter[0], tree.canopyCenter[1], tree.canopyCenter[2]);
    tree.group.add(coreCluster);

    // Tree-hugger webbing strap + brass carabiner at anchorY
    const rStrap = L.rTrunkAtAnchor + 0.014 * S;
    const strapPts = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      strapPts.push([tc.x + Math.cos(a) * rStrap, L.anchorY, Math.sin(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 18, 6, {
      profile: 'strap', aspect: 1.85, closed: true, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh(`tree_hugger_strap_${tc.tag}`, strapGeo, matLeather));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const inwardSgn = tc.tag === 'l' ? 1 : -1;
    const carabiner = makeMesh(`tree_carabiner_${tc.tag}`, new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12), matBrass);
    carabiner.position.set(tc.x + inwardSgn * (rStrap + 0.018 * S), L.anchorY, 0);
    carabiner.rotation.x = Math.PI * 0.5;
    animGroup.add(carabiner);

    // Root-base moss clumps & smooth stones
    for (let gi = 0; gi < 3; gi++) {
      const ang = gi * 2.1 + (tc.tag === 'l' ? 0.35 : 1.15);
      const dist = tc.r * 1.48;
      const clump = makeGroundFoliageClump(`root_tuft_${tc.tag}_${gi}`, matGrass, {
        blades: 5, width: 0.16 * S, height: 0.18 * S, tiltDeg: 22, shadow: false
      });
      clump.position.set(tc.x + Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
      clump.rotation.y = ang;
      animGroup.add(clump);
    }
    const stone = makeMesh(`root_stone_${tc.tag}`, stoneGeo, matStone);
    stone.position.set(tc.x + inwardSgn * tc.r * 1.62, 0.038 * S, (tc.tag === 'l' ? 0.22 : -0.24) * S);
    stone.rotation.set(0, rand() * 3.14, 0);
    animGroup.add(stone);
  }
  stoneGeo.dispose();
  canopyCoreGeo.dispose();

  // 2. Articulated Swaying Hammock Cradle (Zeroed Rest Pose Pivot along carabiner axis)
  const hammockPivot = markNamedPart(mountPivotAtLocal('hammock_sway_pivot', animGroup, [0, L.anchorY, 0], {
    role: 'hammock_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.38 }
  }));

  // Wooden turned spreader bars + brass end ferrules + V-bridle suspension ropes
  const barLen = L.barHalfD * 2.0;
  const barGeo = makeLatheProfile([
    [0, -L.barHalfD], [L.rBar * 0.82, -L.barHalfD], [L.rBar * 1.08, -L.barHalfD * 0.72],
    [L.rBar, 0], [L.rBar * 1.08, L.barHalfD * 0.72], [L.rBar * 0.82, L.barHalfD], [0, L.barHalfD]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rBar * 1.12, -0.022 * S], [L.rBar * 1.12, 0.022 * S], [0, 0.022 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const bx = sgn * L.barX;
    const ax = sgn * L.anchorX;

    const bar = markNamedPart(makeMesh(`hammock_spreader_${tag}`, barGeo, matWood));
    bar.rotation.x = Math.PI * 0.5;
    bar.position.set(bx, L.barRelY, 0);
    hammockPivot.add(bar);

    for (const sz of [-1, 1]) {
      const fer = makeMesh(`hammock_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
      fer.rotation.x = Math.PI * 0.5;
      fer.position.set(bx, L.barRelY, sz * (L.barHalfD - 0.018 * S));
      hammockPivot.add(fer);
    }

    // 3-strand bridle ropes from carabiner ring to spreader bar
    for (const [ri, zFrac] of [[-0.82], [0], [0.82]].map((v, idx) => [idx + 1, v[0]])) {
      const pMidX = ax + (bx - ax) * 0.52;
      const pMidY = L.barRelY * 0.46 - 0.03 * S;
      const pMidZ = zFrac * L.barHalfD * 0.52;
      const ropeGeo = makeTaperedTube([
        [ax, 0, 0],
        [pMidX, pMidY, pMidZ],
        [bx, L.barRelY, zFrac * L.barHalfD]
      ], L.rRope, 10, 6);
      const ropeMesh = makeMesh(`hammock_rope_${tag}_${ri}`, ropeGeo, matRope);
      hammockPivot.add(ropeMesh);
      ropeGeo.dispose();
    }
  }
  barGeo.dispose();
  ferruleGeo.dispose();

  // Sculpted Catenary Lofted Hammock Cloth Bed (watertight U-trough profile)
  const buildCradleProfile = (halfW, cupDepth, thick) => {
    const pts = [];
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const f = (i / steps) * 2 - 1;
      const yTop = -cupDepth * (1 - f * f);
      pts.push([f * halfW, yTop]);
    }
    for (let i = steps; i >= 0; i--) {
      const f = (i / steps) * 2 - 1;
      const yBot = -cupDepth * (1 - f * f) - thick;
      pts.push([f * halfW, yBot]);
    }
    return pts;
  };

  const bedPath = [];
  const bedStations = [];
  const segCount = 10;
  for (let i = 0; i <= segCount; i++) {
    const u = i / segCount;
    const s = u * 2 - 1;
    const sagFactor = 1 - s * s;
    const x = s * L.barX;
    const y = L.barRelY - L.bedSag * sagFactor;
    bedPath.push([x, y, 0]);
    const halfW = L.barHalfD * (0.92 + 0.16 * sagFactor);
    const cupD = (0.025 + 0.145 * sagFactor) * S;
    bedStations.push({ t: u, profile: buildCradleProfile(halfW, cupD, 0.026 * S) });
  }
  const bedGeo = makeLoftSurface(bedPath, bedStations, {
    tubularSeg: 18, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const bedMesh = markNamedPart(makeMesh('hammock_bed_cloth', bedGeo, matCloth));
  hammockPivot.add(bedMesh);
  bedGeo.dispose();

  // Decorative woven stripe bands along front (+Z) and back (-Z) hammock rims + fringe tassels
  const tasselGeo = makeLatheProfile([
    [0, -0.095 * S], [0.015 * S, -0.075 * S], [0.010 * S, -0.015 * S], [0.014 * S, 0], [0, 0.008 * S]
  ], 7);
  for (const sz of [-1, 1]) {
    const rimPts = [];
    for (let i = 0; i <= segCount; i++) {
      const u = i / segCount;
      const s = u * 2 - 1;
      const sagFactor = 1 - s * s;
      const halfW = L.barHalfD * (0.92 + 0.16 * sagFactor);
      rimPts.push([s * L.barX, L.barRelY - L.bedSag * sagFactor - 0.008 * S, sz * (halfW - 0.006 * S)]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.016 * S, 16, 6, { profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0] });
    const rimMesh = makeMesh(`hammock_rim_trim_${sz > 0 ? 'f' : 'b'}`, rimGeo, matStripe);
    hammockPivot.add(rimMesh);
    rimGeo.dispose();

    for (let ti = 1; ti <= 5; ti++) {
      const u = ti / 6;
      const s = u * 2 - 1;
      const sagFactor = 1 - s * s;
      const halfW = L.barHalfD * (0.92 + 0.16 * sagFactor);
      const tMesh = makeMesh(`hammock_tassel_${sz > 0 ? 'f' : 'b'}_${ti}`, tasselGeo, matRope);
      tMesh.position.set(s * L.barX, L.barRelY - L.bedSag * sagFactor - 0.012 * S, sz * (halfW + 0.004 * S));
      hammockPivot.add(tMesh);
    }
  }
  tasselGeo.dispose();

  // Plump Camp Pillow (left side, following catenary slope) & Folded Throw Blanket (right-center asymmetry)
  const pillowS = -0.58;
  const pillowSag = 1 - pillowS * pillowS;
  const pillowY = L.barRelY - L.bedSag * pillowSag - (0.025 + 0.145 * pillowSag) * S + 0.062 * S;
  const pillowGeo = makeRoundedBox(0.38 * S, 0.13 * S, 0.50 * S, 0.055 * S, 3, 2.15);
  const pillowMesh = markNamedPart(makeMesh('hammock_camp_pillow', pillowGeo, matStripe));
  pillowMesh.position.set(pillowS * L.barX, pillowY, 0);
  pillowMesh.rotation.set(0.03, 0.06, -0.34);
  hammockPivot.add(pillowMesh);
  pillowGeo.dispose();

  const blanketS = 0.34;
  const blanketSag = 1 - blanketS * blanketS;
  const blanketY = L.barRelY - L.bedSag * blanketSag - (0.025 + 0.145 * blanketSag) * S + 0.045 * S;
  const blanketGeo = makeRoundedBox(0.46 * S, 0.088 * S, 0.62 * S, 0.036 * S, 2, 2.25);
  const blanketMesh = markNamedPart(makeMesh('hammock_throw_blanket', blanketGeo, matBlanket));
  blanketMesh.position.set(blanketS * L.barX, blanketY, 0.04 * S);
  blanketMesh.rotation.set(0.05, -0.14, 0.22);
  hammockPivot.add(blanketMesh);
  blanketGeo.dispose();

  // Woven Camp Crest Decal on Pillow
  const matPillowPatch = makeCanvasDecal('mat_pillow_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4A2E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.72, h * 0.62);
    ctx2d.lineTo(w * 0.28, h * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#6E4A2E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', w * 0.5, h * 0.86, w - 28);
  }, { width: 128, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('pillow_camp_patch', pillowMesh, matPillowPatch, [0.13 * S, 0.13 * S], {
    face: '+y', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: hammockPivot
  });

  // 3. Optional Overhead A-Frame Rain Tarp + Ridgeline + Guy-Lines + Stakes
  if (L.hasRainTarp) {
    const ridgeGeo = makeTaperedTube([
      [-L.halfSpan + 0.04 * S, L.tarpRidgeY - 0.01 * S, 0],
      [0, L.tarpRidgeY, 0],
      [L.halfSpan - 0.04 * S, L.tarpRidgeY - 0.01 * S, 0]
    ], 0.010 * S, 10, 6);
    const ridgeMesh = markNamedPart(makeMesh('tarp_ridgeline', ridgeGeo, matRope));
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const tarpGeo = makeFlaredRoof(L.tarpW, L.tarpPitchH, L.tarpD, 0.022 * S, L.tarpSag, { ridgeAxis: 'x' });
    const tarpMesh = markNamedPart(makeMesh('hammock_rain_tarp', tarpGeo, matTarp));
    tarpMesh.position.set(0, L.tarpBaseY, 0);
    animGroup.add(tarpMesh);
    tarpGeo.dispose();

    const grommetGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 10);
    const stakeGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.04 * S], [0.018 * S, 0.16 * S], [0.026 * S, 0.18 * S], [0, 0.19 * S]
    ], 8);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.tarpW * 0.48);
        const cz = sz * (L.tarpD * 0.48);
        const cy = L.tarpBaseY + evalFlaredRoofY(cx, cz, L.tarpW, L.tarpPitchH, L.tarpD, L.tarpSag, { ridgeAxis: 'x' });

        const grom = makeMesh(`tarp_grommet_${cTag}`, grommetGeo, matBrass);
        grom.position.set(cx, cy, cz);
        grom.rotation.x = Math.PI * 0.5;
        animGroup.add(grom);

        const stakeX = cx + sx * 0.22 * S;
        const stakeZ = cz + sz * 0.42 * S;
        const stake = makeMesh(`tarp_stake_${cTag}`, stakeGeo, matWood);
        stake.position.set(stakeX, 0, stakeZ);
        stake.rotation.set(sz * -0.22, 0, sx * 0.16);
        animGroup.add(stake);

        makeStrutBetween(`tarp_guyline_${cTag}`, [cx, cy, cz], [stakeX, 0.12 * S, stakeZ], 0.006 * S, matRope, {
          parent: animGroup, embed: 0.012 * S, radialSeg: 5
        });
      }
    }
    grommetGeo.dispose();
    stakeGeo.dispose();
  }

  // 4. Optional Hanging Brass Camp Lantern & Bedside Log Stump with Enamel Mug
  if (L.hasCampLantern) {
    const hookY = L.anchorY + 0.36 * S;
    const pegStart = [-L.halfSpan + L.rTrunkAtAnchor * 0.4, hookY - 0.03 * S, 0.04 * S];
    const pegEnd = [-L.halfSpan + L.rTrunkAtAnchor + 0.24 * S, hookY + 0.03 * S, 0.16 * S];
    const pegGeo = makeTaperedTube([pegStart, pegEnd], [0.024 * S, 0.014 * S], 6, 7);
    const pegMesh = makeMesh('lantern_branch_peg', pegGeo, matBark);
    animGroup.add(pegMesh);
    pegGeo.dispose();

    const lx = pegEnd[0] - 0.02 * S;
    const lz = pegEnd[2];
    const lanTopY = pegEnd[1] - 0.08 * S;
    makeStrutBetween('lantern_hang_cord', [lx, pegEnd[1], lz], [lx, lanTopY, lz], 0.006 * S, matBrass, {
      parent: animGroup, embed: 0.01 * S, radialSeg: 6
    });

    const lanHoodGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.056 * S, 0.038 * S], [0.024 * S, 0.056 * S], [0, 0.062 * S]
    ], 12);
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.064 * S, 0], [0.070 * S, 0.032 * S], [0.054 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const lanGlassGeo = makeLatheProfile([
      [0.042 * S, 0], [0.054 * S, 0.055 * S], [0.044 * S, 0.115 * S]
    ], 12);

    const lanHood = markNamedPart(makeMesh('camp_lantern_hood', lanHoodGeo, matBrass));
    lanHood.position.set(lx, lanTopY - 0.058 * S, lz);
    const lanGlass = makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lx, lanTopY - 0.172 * S, lz);
    const lanBase = makeMesh('camp_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lx, lanTopY - 0.220 * S, lz);
    const lanBulb = makeMesh('camp_lantern_bulb', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
    lanBulb.position.set(lx, lanTopY - 0.122 * S, lz);
    animGroup.add(lanHood, lanGlass, lanBase, lanBulb);
    lanHoodGeo.dispose(); lanBaseGeo.dispose(); lanGlassGeo.dispose();

    // Bedside Log Stump + Enamel Mug + Field Journal
    const stumpGeo = makeLatheProfile([
      [0, 0], [L.rStump * 1.12, 0], [L.rStump, L.stumpH * 0.25], [L.rStump * 0.96, L.stumpH], [0, L.stumpH]
    ], 12);
    const stumpMesh = markNamedPart(makeMesh('camp_side_stump', stumpGeo, matBark));
    stumpMesh.position.set(L.stumpX, 0, L.stumpZ);
    const stumpCapGeo = makeLatheProfile([
      [0, 0], [L.rStump * 0.88, 0], [L.rStump * 0.86, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const stumpCap = makeMesh('camp_stump_top', stumpCapGeo, matWoodCut);
    stumpCap.position.set(L.stumpX, L.stumpH - 0.004 * S, L.stumpZ);
    animGroup.add(stumpMesh, stumpCap);
    stumpGeo.dispose(); stumpCapGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.045 * S, 0.095 * S], [0.036 * S, 0.095 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const mugMesh = makeMesh('camp_enamel_mug', mugGeo, matStripe);
    mugMesh.position.set(L.stumpX - 0.045 * S, L.stumpH + 0.006 * S, L.stumpZ + 0.03 * S);
    const mugHandle = makeMesh('camp_mug_handle', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 10), matBrass);
    mugHandle.position.set(L.stumpX - 0.088 * S, L.stumpH + 0.056 * S, L.stumpZ + 0.03 * S);
    animGroup.add(mugMesh, mugHandle);
    mugGeo.dispose();

    const journalMesh = makeMesh('camp_field_journal', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.18 * S, 0.006 * S, 1, 2.5)), matLeather);
    journalMesh.position.set(L.stumpX + 0.042 * S, L.stumpH + 0.019 * S, L.stumpZ - 0.02 * S);
    journalMesh.rotation.y = -0.35;
    animGroup.add(journalMesh);
  }

  // 5. Sockets & Analytical Colliders
  const seatRelY = L.barRelY - L.bedSag - 0.12 * S;
  addSocket('seat_point', hammockPivot, [0, seatRelY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup,
    L.hasCampLantern ? [L.stumpX, L.stumpH + 0.01 * S, L.stumpZ] : [L.stumpX, 0.02 * S, L.stumpZ],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );
  addSocket('top_stack', animGroup, [0, L.hasRainTarp ? L.tarpRidgeY + 0.04 * S : L.anchorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addCollider({
    name: 'col_tree_l', type: 'capsule', parentNode: animGroup,
    center: [-L.halfSpan, L.trunkHL * 0.5, 0], radius: L.rTrunk * 1.15, height: L.trunkHL, axis: 'y', layer: 'foliage'
  });
  addCollider({
    name: 'col_tree_r', type: 'capsule', parentNode: animGroup,
    center: [L.halfSpan, L.trunkHR * 0.5, 0], radius: L.rTrunk * 1.1, height: L.trunkHR, axis: 'y', layer: 'foliage'
  });
  addAutoCollider(hammockPivot, {
    name: 'col_hammock_bed', type: 'box', parentNode: hammockPivot, layer: 'prop'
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