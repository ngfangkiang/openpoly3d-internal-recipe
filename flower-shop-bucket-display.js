// Asset: flower_shop_bucket_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Tiered wooden florist display rack with galvanized flower buckets, lush bouquets, rear kraft-wrap roller, brass watering can, and optional striped awning with fairy lights.

export const meta = {
  id: 'flower_shop_bucket_display',
  name: 'Flower Shop Bucket Display',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['retail_display', 'surface_placement', 'customizable_colorway', 'night_illumination'],
  sceneTags: ['retail', 'flower_shop', 'florist', 'display', 'buckets', 'plants', 'market', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the middle display tier for feature bouquets or signage props',
    slot_1: 'Front-left bucket display slot for swappable floral arrangements or small props',
    slot_2: 'Front-center bucket display slot for swappable floral arrangements or small props',
    slot_3: 'Front-right bucket display slot for swappable floral arrangements or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_florist',
      options: ['paris_florist', 'rustic_cedar', 'botanical_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.04,
      max: 1.68,
      step: 0.16
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasAwningAndSign: {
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
      label: 'Parisian Florist Stand',
      values: { colorway: 'paris_florist', accentColor: '', widthSpan: 1.36, tierCount: 3, hasAwningAndSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 2-Tier Market Rack',
      values: { colorway: 'rustic_cedar', accentColor: '', widthSpan: 1.04, tierCount: 2, hasAwningAndSign: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Botanical Showcase',
      values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 1.68, tierCount: 3, hasAwningAndSign: true, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Evening Fairy-Lit Florist',
      values: { colorway: 'paris_florist', accentColor: '#FF9E2C', widthSpan: 1.36, tierCount: 3, hasAwningAndSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Low Awning Stall',
      values: { colorway: 'rustic_cedar', accentColor: '#FF5A7E', widthSpan: 1.52, tierCount: 2, hasAwningAndSign: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'florist_wrapping_counter',
    'sidewalk_chalkboard_aframe',
    'potted_olive_tree_planter',
    'brass_florist_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_florist', 'rustic_cedar', 'botanical_sage'], 'paris_florist');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.04, 1.68, 1.36);
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasAwningAndSign = options.hasAwningAndSign !== undefined ? Boolean(options.hasAwningAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, tierCount, hasAwningAndSign, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    paris_florist: {
      wood: '#C89E72', woodDark: '#8F643E', bucket: '#B4C0CC', brass: '#D4A24C',
      iron: '#343C46', awningA: '#FFF5E4', awningB: '#C94B59', kraft: '#C9A276',
      bloomA: '#E85D75', bloomB: '#F4C44E', bloomC: '#9B7EDE', bloomD: '#FFF4E0',
      leafA: '#46964B', leafB: '#2E6F40', glow: '#FFAE42', signBg: '#273036'
    },
    rustic_cedar: {
      wood: '#9A6238', woodDark: '#6A4022', bucket: '#9AA6B2', brass: '#CC9444',
      iron: '#2E3138', awningA: '#F7ECD8', awningB: '#3B7A57', kraft: '#C49A6C',
      bloomA: '#E66A4E', bloomB: '#F2B83B', bloomC: '#7D8CE0', bloomD: '#FCEFD8',
      leafA: '#4E9A48', leafB: '#2F6B3A', glow: '#FF9E2C', signBg: '#2B2623'
    },
    botanical_sage: {
      wood: '#7D9682', woodDark: '#526B58', bucket: '#D8DFDF', brass: '#D8AE58',
      iron: '#323B38', awningA: '#FBF7EE', awningB: '#3E6E58', kraft: '#D2AE82',
      bloomA: '#F07596', bloomB: '#F7D060', bloomC: '#7A9CE8', bloomD: '#FFF8EC',
      leafA: '#429B56', leafB: '#2B6842', glow: '#FFD166', signBg: '#22302B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_florist;
  const heroBloomHex = resolveHex(accentColor, pal.bloomA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const standW = widthSpan * S;
  const standD = 0.86 * S;
  const footH = 0.036 * S;
  const postThick = 0.052 * S;
  const trayD = 0.275 * S;
  const trayH = 0.056 * S;
  const tier1Y = 0.24 * S;
  const tier2Y = 0.56 * S;
  const tier3Y = 0.88 * S;
  const tier1Z = 0.27 * S;
  const tier2Z = 0.01 * S;
  const tier3Z = -0.25 * S;
  const rearPostH = (hasAwningAndSign ? 1.82 : (tierCount === 3 ? 1.06 : 0.74)) * S;
  const rBucketBot = 0.068 * S;
  const rBucketTop = 0.102 * S;
  const bucketH = 0.225 * S;
  const awningTopY = 1.80 * S;
  const awningFrontY = 1.50 * S;
  const awningFrontZ = 0.44 * S;
  const awningRearZ = -0.36 * S;

  const L = strictLayout({
    S, standW, standD, footH, postThick, trayD, trayH,
    tier1Y, tier2Y, tier3Y, tier1Z, tier2Z, tier3Z,
    rearPostH, rBucketBot, rBucketTop, bucketH,
    awningTopY, awningFrontY, awningFrontZ, awningRearZ,
    tierCount, hasAwningAndSign
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const matWood = makeMat('mat_florist_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matWoodDark = makeMat('mat_florist_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
  const matBucket = makeMat('mat_florist_bucket', 'metal_hardware', { color: pal.bucket, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_florist_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_florist_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
  const matAwningA = makeMat('mat_florist_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matAwningB = makeMat('mat_florist_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matKraft = makeMat('mat_florist_kraft', 'secondary_trim', { color: pal.kraft, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matLeafA = makeMat('mat_florist_leaf_a', 'primary_surface', { color: pal.leafA, roughness: 0.68, metalness: 0.0 });
  const matLeafB = makeMat('mat_florist_leaf_b', 'primary_surface', { color: pal.leafB, roughness: 0.72, metalness: 0.0 });
  const matBloomA = makeMat('mat_florist_bloom_a', 'secondary_trim', { color: heroBloomHex, roughness: 0.60, metalness: 0.0 });
  const matBloomB = makeMat('mat_florist_bloom_b', 'secondary_trim', { color: pal.bloomB, roughness: 0.62, metalness: 0.0 });
  const matBloomC = makeMat('mat_florist_bloom_c', 'secondary_trim', { color: pal.bloomC, roughness: 0.62, metalness: 0.0 });
  const matBloomD = makeMat('mat_florist_bloom_d', 'secondary_trim', { color: pal.bloomD, roughness: 0.64, metalness: 0.0 });
  const matSoil = makeMat('mat_florist_soil', 'stone_mineral', { color: '#3E2E24', roughness: 0.90, metalness: 0.0 });
  const matGlow = makeMat('mat_florist_bulb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_florist;
    const hb = rHex(applied.accentColor, p.bloomA);
    const gl = rHex(applied.accentColor, p.glow);
    if (matByName.mat_florist_wood) matByName.mat_florist_wood.color.set(p.wood);
    if (matByName.mat_florist_wood_dark) matByName.mat_florist_wood_dark.color.set(p.woodDark);
    if (matByName.mat_florist_bucket) matByName.mat_florist_bucket.color.set(p.bucket);
    if (matByName.mat_florist_brass) matByName.mat_florist_brass.color.set(p.brass);
    if (matByName.mat_florist_iron) matByName.mat_florist_iron.color.set(p.iron);
    if (matByName.mat_florist_awning_a) matByName.mat_florist_awning_a.color.set(p.awningA);
    if (matByName.mat_florist_awning_b) matByName.mat_florist_awning_b.color.set(p.awningB);
    if (matByName.mat_florist_kraft) matByName.mat_florist_kraft.color.set(p.kraft);
    if (matByName.mat_florist_leaf_a) matByName.mat_florist_leaf_a.color.set(p.leafA);
    if (matByName.mat_florist_leaf_b) matByName.mat_florist_leaf_b.color.set(p.leafB);
    if (matByName.mat_florist_bloom_a) matByName.mat_florist_bloom_a.color.set(hb);
    if (matByName.mat_florist_bloom_b) matByName.mat_florist_bloom_b.color.set(p.bloomB);
    if (matByName.mat_florist_bloom_c) matByName.mat_florist_bloom_c.color.set(p.bloomC);
    if (matByName.mat_florist_bloom_d) matByName.mat_florist_bloom_d.color.set(p.bloomD);
    if (matByName.mat_florist_bulb_glow) {
      matByName.mat_florist_bulb_glow.color.set(gl);
      setDayEmissive(matByName.mat_florist_bulb_glow, gl, 0.22);
      setNightEmissive(matByName.mat_florist_bulb_glow, gl, 1.55);
    }
  });

  // 1. Primary Structural Side Frames, Floor Skids, Feet & Rear X-Bracing
  const sideX = L.standW * 0.5 - L.postThick * 0.5;
  const footGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.025 * S, L.footH], [0, L.footH]], 10);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, 0.054 * S, L.standD, 0.010 * S, 2, smoothVal));
  const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, L.rearPostH, L.postThick, 0.010 * S, 2, smoothVal));
  const frontPostH = L.tier1Y + L.trayH * 0.5;
  const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, frontPostH, L.postThick, 0.010 * S, 2, smoothVal));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, 0.062 * S, 0.008 * S, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * sideX;

    const skid = markNamedPart(makeMesh(`stand_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(xPos, L.footH + 0.027 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const ft = makeMesh(`stand_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      ft.position.set(xPos, 0, sz * (L.standD * 0.5 - 0.06 * S));
      animGroup.add(ft);
    }

    const rPost = markNamedPart(makeMesh(`stand_rear_post_${tag}`, rearPostGeo, matWood));
    rPost.position.set(xPos, L.footH + L.rearPostH * 0.5, -L.standD * 0.5 + 0.06 * S);
    animGroup.add(rPost);

    const fPost = makeMesh(`stand_front_post_${tag}`, frontPostGeo, matWood);
    fPost.position.set(xPos, L.footH + frontPostH * 0.5, L.standD * 0.5 - 0.06 * S);
    animGroup.add(fPost);

    const topTierY = L.tierCount === 3 ? L.tier3Y : L.tier2Y;
    const topTierZ = L.tierCount === 3 ? L.tier3Z : L.tier2Z;
    makeStrutBetween(
      `stand_slant_rail_${tag}`,
      [xPos, L.tier1Y + 0.01 * S, L.standD * 0.5 - 0.06 * S],
      [xPos, topTierY + 0.02 * S, -L.standD * 0.5 + 0.06 * S],
      0.024 * S, matWoodDark, { parent: animGroup, embed: 0.022 * S }
    );
    makeStrutBetween(
      `stand_mid_post_${tag}`,
      [xPos, L.footH + 0.03 * S, L.tier2Z],
      [xPos, L.tier2Y, L.tier2Z],
      0.020 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
    );
    if (L.tierCount === 3) {
      makeStrutBetween(
        `stand_upper_knee_${tag}`,
        [xPos, L.tier2Y - 0.02 * S, L.tier2Z - 0.05 * S],
        [xPos, topTierY, topTierZ],
        0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S }
      );
    }

    const cornerCap = makeMesh(`stand_bracket_${tag}`, bracketGeo, matIron);
    cornerCap.position.set(xPos, L.footH + 0.032 * S, L.standD * 0.5 - 0.06 * S);
    animGroup.add(cornerCap);
  }
  footGeo.dispose(); skidGeo.dispose(); rearPostGeo.dispose(); frontPostGeo.dispose(); bracketGeo.dispose();

  // Rear structural X-bracing, utility shelf & kraft paper wrap dispenser (-Z back detail)
  const rearZ = -L.standD * 0.5 + 0.06 * S;
  const braceTopY = (L.tierCount === 3 ? L.tier3Y : L.tier2Y) - 0.02 * S;
  makeStrutBetween('stand_rear_xbrace_a', [-sideX, L.footH + 0.08 * S, rearZ], [sideX, braceTopY, rearZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
  makeStrutBetween('stand_rear_xbrace_b', [sideX, L.footH + 0.08 * S, rearZ], [-sideX, braceTopY, rearZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });

  const rearShelfW = L.standW - L.postThick * 2.1;
  const rearShelf = markNamedPart(makeMesh('stand_rear_utility_shelf', makeRoundedBox(rearShelfW, 0.028 * S, 0.18 * S, 0.006 * S, 1, 2.6), matWoodDark));
  rearShelf.position.set(0, L.footH + 0.14 * S, rearZ + 0.08 * S);
  animGroup.add(rearShelf);

  const rollLen = rearShelfW * 0.62;
  const rollY = L.footH + 0.34 * S;
  const rollZ = rearZ - 0.048 * S;
  const rollGeo = makeLatheProfile([[0, -rollLen * 0.5], [0.036 * S, -rollLen * 0.5], [0.036 * S, rollLen * 0.5], [0, rollLen * 0.5]], 12);
  const paperRoll = markNamedPart(makeMesh('rear_kraft_paper_roll', rollGeo, matKraft));
  paperRoll.rotation.z = -Math.PI * 0.5;
  paperRoll.position.set(0, rollY, rollZ);
  animGroup.add(paperRoll);
  rollGeo.dispose();

  makeStrutBetween('rear_roll_axle', [-rollLen * 0.56, rollY, rollZ], [rollLen * 0.56, rollY, rollZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
  for (const sgn of [-1, 1]) {
    makeStrutBetween(`rear_roll_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * rollLen * 0.55, rollY, rearZ], [sgn * rollLen * 0.55, rollY, rollZ], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });
  }

  // 2. Stepped Recessed Tier Trays, Galvanized Buckets & Sculpted Bouquets
  const tiers = [
    { idx: 1, y: L.tier1Y, z: L.tier1Z, bloomMats: [matBloomA, matBloomB, matBloomD] },
    { idx: 2, y: L.tier2Y, z: L.tier2Z, bloomMats: [matBloomC, matBloomA, matBloomB] }
  ];
  if (L.tierCount === 3) {
    tiers.push({ idx: 3, y: L.tier3Y, z: L.tier3Z, bloomMats: [matBloomB, matBloomD, matBloomC] });
  }

  const trayW = L.standW - L.postThick * 1.4;
  const trayGeo = makeRecessedPanel(trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.55, 0.008 * S, { upAxis: '+y' });
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.016 * S, 0.044 * S, 0.018 * S, 0.006 * S, 1, 2.6));

  // Shared Bucket & Floral Geometries
  const bucketGeo = makeLatheProfile([
    [0, 0],
    [L.rBucketBot, 0],
    [L.rBucketBot * 1.03, 0.018 * S],
    [L.rBucketTop * 0.90, L.bucketH * 0.58],
    [L.rBucketTop * 0.94, L.bucketH * 0.62],
    [L.rBucketTop * 0.92, L.bucketH * 0.66],
    [L.rBucketTop, L.bucketH * 0.94],
    [L.rBucketTop * 1.07, L.bucketH * 0.97],
    [L.rBucketTop * 1.04, L.bucketH],
    [L.rBucketTop * 0.93, L.bucketH],
    [L.rBucketTop * 0.88, L.bucketH * 0.78],
    [0, L.bucketH * 0.78]
  ], 12);
  const soilGeo = makeLatheProfile([
    [0, 0], [L.rBucketTop * 0.86, 0], [L.rBucketTop * 0.82, 0.018 * S], [0, 0.024 * S]
  ], 10);
  const hoopGeo = new THREE.TorusGeometry(L.rBucketTop * 0.84, 0.0055 * S, 6, 14);
  const handleGeo = new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 6, 10, Math.PI);

  const leafGeo = makeBeveledExtrude(
    [[0, 0], [0.028 * S, 0.032 * S], [0.022 * S, 0.088 * S], [0, 0.125 * S], [-0.022 * S, 0.088 * S], [-0.028 * S, 0.032 * S]],
    0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const rosetteGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.2, scaleX: 1.05, scaleY: 0.74, scaleZ: 1.05, seed: 11 });
  const tulipGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.004 * S], [0.032 * S, 0.024 * S], [0.036 * S, 0.056 * S], [0.024 * S, 0.072 * S], [0, 0.058 * S]
  ], 10);
  const centerBudGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  const colOffsets = [-trayW * 0.31, 0, trayW * 0.31];
  const slotPositions = [];

  for (const tier of tiers) {
    const tray = markNamedPart(makeMesh(`stand_tier_tray_${tier.idx}`, trayGeo, matWood));
    tray.position.set(0, tier.y, tier.z);
    animGroup.add(tray);

    const lip = makeMesh(`stand_tier_lip_${tier.idx}`, frontLipGeo, matWoodDark);
    lip.position.set(0, tier.y + 0.004 * S, tier.z + L.trayD * 0.5 + 0.006 * S);
    animGroup.add(lip);

    const trayFloorY = tier.y + L.trayH * 0.5 - L.trayH * 0.55;

    for (let c = 0; c < 3; c++) {
      const bx = colOffsets[c];
      const bz = tier.z;
      const bKey = `t${tier.idx}_c${c + 1}`;
      if (tier.idx === 1) slotPositions.push([bx, trayFloorY + L.bucketH, bz]);

      const bGroup = makeGroup(`flower_bucket_group_${bKey}`);
      bGroup.position.set(bx, trayFloorY - 0.004 * S, bz);
      bGroup.rotation.y = (rand() - 0.5) * 0.22;
      animGroup.add(bGroup);

      const bMesh = markNamedPart(makeMesh(`flower_bucket_${bKey}`, bucketGeo, matBucket));
      bGroup.add(bMesh);

      const soil = makeMesh(`bucket_foam_${bKey}`, soilGeo, matSoil);
      soil.position.set(0, L.bucketH * 0.76, 0);
      bGroup.add(soil);

      const hoop = makeMesh(`bucket_hoop_${bKey}`, hoopGeo, matBrass);
      hoop.rotation.x = Math.PI * 0.5;
      hoop.position.set(0, L.bucketH * 0.38, 0);
      bGroup.add(hoop);

      for (const sx of [-1, 1]) {
        const ear = makeMesh(`bucket_handle_${bKey}_${sx > 0 ? 'l' : 'r'}`, handleGeo, matIron);
        ear.position.set(sx * (L.rBucketTop * 0.98), L.bucketH * 0.86, 0);
        ear.rotation.z = -sx * Math.PI * 0.5;
        ear.rotation.y = Math.PI * 0.5;
        bGroup.add(ear);
      }

      // Lush Leaf Collar (4 angled fronds)
      const leafMat = (tier.idx + c) % 2 === 0 ? matLeafA : matLeafB;
      for (let lf = 0; lf < 4; lf++) {
        const ang = (lf / 4) * Math.PI * 2 + 0.35 * c;
        const leaf = makeMesh(`bouquet_leaf_${bKey}_${lf + 1}`, leafGeo, leafMat);
        leaf.position.set(Math.cos(ang) * 0.042 * S, L.bucketH * 0.80, Math.sin(ang) * 0.042 * S);
        leaf.rotation.set(0.48, -ang + Math.PI * 0.5, 0);
        bGroup.add(leaf);
      }

      // 4 Sculpted Blooms + Stems per Bucket
      const bMat = tier.bloomMats[c % tier.bloomMats.length];
      const useTulip = (tier.idx + c) % 2 === 1;
      const bloomOffsets = [
        [0, L.bucketH + 0.135 * S, 0, 1.08],
        [-0.048 * S, L.bucketH + 0.095 * S, 0.038 * S, 0.92],
        [0.050 * S, L.bucketH + 0.100 * S, 0.032 * S, 0.90],
        [0.004 * S, L.bucketH + 0.092 * S, -0.052 * S, 0.94]
      ];
      for (let fl = 0; fl < bloomOffsets.length; fl++) {
        const [fx, fy, fz, fScale] = bloomOffsets[fl];
        makeStrutBetween(
          `bouquet_stem_${bKey}_${fl + 1}`,
          [fx * 0.35, L.bucketH * 0.72, fz * 0.35],
          [fx, fy - 0.015 * S, fz],
          0.0055 * S, matLeafB, { parent: bGroup, embed: 0.012 * S, radialSeg: 6 }
        );
        const head = makeMesh(`bouquet_bloom_${bKey}_${fl + 1}`, useTulip ? tulipGeo : rosetteGeo, bMat);
        head.position.set(fx, fy - (useTulip ? 0.025 * S : 0), fz);
        head.scale.setScalar(fScale);
        head.rotation.set(fz * 2.2, fl * 1.1, -fx * 2.2);
        bGroup.add(head);

        if (!useTulip) {
          const bud = makeMesh(`bouquet_center_${bKey}_${fl + 1}`, centerBudGeo, bMat === matBloomB ? matSoil : matBloomB);
          bud.position.set(fx, fy + 0.022 * S * fScale, fz);
          bGroup.add(bud);
        }
      }
    }
  }
  trayGeo.dispose(); frontLipGeo.dispose(); bucketGeo.dispose(); soilGeo.dispose();
  hoopGeo.dispose(); handleGeo.dispose(); leafGeo.dispose(); rosetteGeo.dispose();
  tulipGeo.dispose(); centerBudGeo.dispose();

  // Front Price Tag Plaque on Tier 1 Lip (clear of buckets)
  const priceTagFrame = markNamedPart(makeMesh(
    'front_price_tag_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.6)),
    matWoodDark
  ));
  priceTagFrame.position.set(-L.standW * 0.24, L.tier1Y - 0.048 * S, L.tier1Z + L.trayD * 0.5 + 0.016 * S);
  animGroup.add(priceTagFrame);

  const matPriceDecal = makeCanvasDecal('mat_florist_price_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF5E4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH STEMS', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#F4C44E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('3 FOR $12', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 104, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('front_price_tag_decal', priceTagFrame, matPriceDecal, [0.215 * S, 0.078 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Asymmetric Story Prop: Brass Florist Watering Can on Right Side Shelf Extension
  const canShelfX = sideX + 0.095 * S;
  const canShelfY = L.tier1Y + 0.012 * S;
  const canShelfZ = 0.06 * S;
  const canShelf = markNamedPart(makeMesh('side_can_shelf', makeRoundedBox(0.18 * S, 0.026 * S, 0.22 * S, 0.006 * S, 1, 2.6), matWoodDark));
  canShelf.position.set(canShelfX, canShelfY, canShelfZ);
  animGroup.add(canShelf);
  makeStrutBetween('side_can_brace', [sideX, canShelfY - 0.10 * S, canShelfZ], [canShelfX + 0.05 * S, canShelfY - 0.01 * S, canShelfZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.012 * S });

  const canGroup = makeGroup('florist_watering_can');
  canGroup.position.set(canShelfX + 0.01 * S, canShelfY + 0.010 * S, canShelfZ);
  canGroup.rotation.y = -0.35;
  animGroup.add(canGroup);

  const rCanBot = 0.062 * S;
  const rCanTop = 0.048 * S;
  const canH = 0.145 * S;
  const canBodyGeo = makeLatheProfile([
    [0, 0], [rCanBot, 0], [rCanBot * 1.02, 0.02 * S], [rCanTop, canH * 0.88],
    [rCanTop * 1.06, canH], [rCanTop * 0.72, canH], [0, canH * 0.92]
  ], 12);
  const canBody = markNamedPart(makeMesh('watering_can_body', canBodyGeo, matBrass));
  canGroup.add(canBody);
  canBodyGeo.dispose();

  const canHandleGeo = makeTaperedTube([
    [0, canH * 0.78, -rCanTop * 0.85],
    [0, canH * 1.15, -rCanBot * 1.45],
    [0, canH * 0.45, -rCanBot * 1.55],
    [0, canH * 0.22, -rCanBot * 0.88]
  ], 0.0075 * S, 12, 8);
  canGroup.add(makeMesh('watering_can_handle', canHandleGeo, matBrass));
  canHandleGeo.dispose();

  makeStrutBetween('watering_can_spout', [0, 0.032 * S, rCanBot * 0.75], [0, canH * 1.02, rCanBot * 2.15], [0.014 * S, 0.008 * S], matBrass, { parent: canGroup, embed: 0.010 * S });
  const roseGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.024 * S, 0.024 * S], [0, 0.026 * S]], 10);
  const roseHead = makeMesh('watering_can_rose', roseGeo, matBrass);
  roseHead.position.set(0, canH * 1.02, rCanBot * 2.15);
  roseHead.rotation.x = 0.88;
  canGroup.add(roseHead);
  roseGeo.dispose();

  // 4. Optional Striped Scalloped Awning, Chalkboard Header & Fairy Lights
  if (L.hasAwningAndSign) {
    const headerW = L.standW + 0.06 * S;
    const headerBeam = markNamedPart(makeMesh('awning_header_beam', bakeConvexEdgeHighlight(makeRoundedBox(headerW, 0.056 * S, 0.062 * S, 0.010 * S, 2, smoothVal)), matWoodDark));
    headerBeam.position.set(0, L.awningTopY, rearZ);
    animGroup.add(headerBeam);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * sideX;
      makeStrutBetween(`awning_rafter_${tag}`, [rx, L.awningTopY, rearZ], [rx, L.awningFrontY, L.awningFrontZ], 0.018 * S, matWoodDark, { parent: animGroup, embed: 0.018 * S });
      makeStrutBetween(`awning_knee_brace_${tag}`, [rx, L.awningTopY - 0.34 * S, rearZ], [rx, L.awningFrontY + 0.10 * S, L.awningFrontZ - 0.22 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // Striped Awning Panels (7 alternating crisp cloth ribs)
    const stripeCount = 7;
    const awningTotalW = L.standW + 0.14 * S;
    const stripeW = awningTotalW / stripeCount;
    const dzAwning = L.awningFrontZ - L.awningRearZ;
    const dyAwning = L.awningTopY - L.awningFrontY;
    const awningSlopeLen = Math.hypot(dzAwning, dyAwning) + 0.06 * S;
    const awningPitch = Math.atan2(dyAwning, dzAwning);
    const awningMidY = (L.awningTopY + L.awningFrontY) * 0.5 + 0.025 * S;
    const awningMidZ = (L.awningFrontZ + L.awningRearZ) * 0.5;

    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.028 * S, awningSlopeLen, 0.007 * S, 1, 2.5);
    const valanceGeo = makeBeveledExtrude(
      [[-stripeW * 0.48, 0.06 * S], [stripeW * 0.48, 0.06 * S], [stripeW * 0.46, -0.02 * S], [stripeW * 0.24, -0.055 * S], [0, -0.066 * S], [-stripeW * 0.24, -0.055 * S], [-stripeW * 0.46, -0.02 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    );

    for (let i = 0; i < stripeCount; i++) {
      const sx = -awningTotalW * 0.5 + stripeW * (i + 0.5);
      const sMat = i % 2 === 0 ? matAwningB : matAwningA;
      const rib = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, sMat);
      rib.position.set(sx, awningMidY, awningMidZ);
      rib.rotation.x = awningPitch;
      animGroup.add(rib);

      const val = makeMesh(`awning_valance_${i + 1}`, valanceGeo, sMat);
      val.position.set(sx, L.awningFrontY - 0.036 * S, L.awningFrontZ + 0.014 * S);
      animGroup.add(val);
    }
    stripeGeo.dispose(); valanceGeo.dispose();

    // Header Chalkboard Signboard (mounted above awning ridge)
    const signW = Math.min(L.standW * 0.80, 1.12 * S);
    const signH = 0.25 * S;
    const signBoard = markNamedPart(makeMesh(
      'florist_header_sign',
      bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.032 * S, 0.010 * S, 2, smoothVal)),
      matWoodDark
    ));
    signBoard.position.set(0, L.awningTopY + signH * 0.5 + 0.018 * S, rearZ + 0.024 * S);
    animGroup.add(signBoard);

    const matHeaderDecal = makeCanvasDecal('mat_florist_header_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF5E4';
      ctx2d.font = 'bold 46px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH FLOWERS', w * 0.5, h * 0.42, w - 48);
      ctx2d.fillStyle = '#F4C44E';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('SEASONAL BOUQUETS & STEMS', w * 0.5, h * 0.76, w - 48);
    }, { width: 512, height: 144, roughness: 0.52, metalness: 0.02 });
    mountSurfaceDecal('florist_header_sign_decal', signBoard, matHeaderDecal, [signW - 0.035 * S, signH - 0.035 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Draped Fairy-Light Garland under Front Awning Edge
    const bulbCount = 7;
    const cordPts = [];
    const garlandSpan = awningTotalW * 0.88;
    const garlandZ = L.awningFrontZ - 0.025 * S;
    const garlandBaseY = L.awningFrontY - 0.038 * S;
    for (let i = 0; i < bulbCount; i++) {
      const u = i / (bulbCount - 1);
      const gx = -garlandSpan * 0.5 + garlandSpan * u;
      const sag = Math.sin(u * Math.PI) * 0.055 * S;
      cordPts.push([gx, garlandBaseY - sag, garlandZ]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 16, 6);
    animGroup.add(makeMesh('awning_fairy_cord', cordGeo, matIron));
    cordGeo.dispose();

    const rBulb = 0.017 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    const socketCapGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0, 0.014 * S]], 8);
    for (let i = 0; i < bulbCount; i++) {
      const [bx, by, bz] = cordPts[i];
      const cap = makeMesh(`fairy_cap_${i + 1}`, socketCapGeo, matIron);
      cap.position.set(bx, by - 0.014 * S, bz);
      const bulb = makeMesh(`fairy_bulb_${i + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, by - 0.026 * S, bz);
      animGroup.add(cap, bulb);
    }
    bulbGeo.dispose(); socketCapGeo.dispose();
  }

  // 5. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.tier2Y + L.trayH * 0.5, L.tier2Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < slotPositions.length; i++) {
    addSocket(`slot_${i + 1}`, animGroup, slotPositions[i], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addAutoCollider(animGroup, {
    name: 'col_flower_display_stand',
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