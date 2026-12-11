// Asset: flint_stone | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center (bottom-only)
// Faceted conchoidal flint nodule in chalky cortex with knapped shards and optional forged fire-striker kit.

export const meta = {
  id: 'flint_stone',
  name: 'Flint Stone',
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
  affordances: ['placeable_floor', 'crafting_material', 'collectible_pickup', 'customizable_colorway'],
  sceneTags: ['flint', 'stone', 'mineral', 'crafting', 'resource', 'survival', 'firestarter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for collecting or inspecting the flint stone',
    strike_fx: 'Front-right cleavage edge where sparks erupt when struck by steel',
    top_stack: 'Upper flint crest for status markers or small prop placement'
  },
  parameters: {
    mineralVariant: {
      type: 'select',
      group: 'style',
      default: 'charcoal_chert',
      options: ['charcoal_chert', 'amber_flint', 'obsidian_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    noduleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.58,
      step: 0.04
    },
    shardCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasStrikerKit: {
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
      label: 'Charcoal Flint & Striker',
      values: { mineralVariant: 'charcoal_chert', accentColor: '', noduleHeight: 0.42, shardCount: 4, hasStrikerKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Flint Nodule',
      values: { mineralVariant: 'charcoal_chert', accentColor: '', noduleHeight: 0.30, shardCount: 2, hasStrikerKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Amber Flint Cluster',
      values: { mineralVariant: 'amber_flint', accentColor: '', noduleHeight: 0.58, shardCount: 6, hasStrikerKit: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Sparking Obsidian Flint',
      values: { mineralVariant: 'obsidian_slate', accentColor: '#FF9E2C', noduleHeight: 0.46, shardCount: 5, hasStrikerKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Knapped Honey Flint',
      values: { mineralVariant: 'amber_flint', accentColor: '#00E5FF', noduleHeight: 0.50, shardCount: 3, hasStrikerKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'iron_ore_vein',
    'camp_firewood_bundle',
    'forged_fire_striker',
    'quartz_crystal_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const mineralVariant = pick(options.mineralVariant, ['charcoal_chert', 'amber_flint', 'obsidian_slate'], 'charcoal_chert');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const noduleHeight = clamp(options.noduleHeight, 0.30, 0.58, 0.42);
  const shardCount = clampInt(options.shardCount, 2, 6, 4);
  const hasStrikerKit = options.hasStrikerKit !== undefined ? Boolean(options.hasStrikerKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    mineralVariant, accentColor, noduleHeight, shardCount, hasStrikerKit, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway: mineralVariant
  });

  const PALETTES = {
    charcoal_chert: { core: '#3B424D', edge: '#5A6472', cortex: '#C7BFA9', vein: '#DFE6EE', steel: '#4A5360', leather: '#6B4426', moss: '#6B7D46', spark: '#FF9E2C' },
    amber_flint:    { core: '#5E4634', edge: '#8C6B4B', cortex: '#D6C8AC', vein: '#F0E4CC', steel: '#535B66', leather: '#5A3620', moss: '#75824A', spark: '#FFB833' },
    obsidian_slate: { core: '#262B35', edge: '#465063', cortex: '#9EA5AE', vein: '#C8D8E8', steel: '#636D7A', leather: '#4C3324', moss: '#4F6652', spark: '#FF6B2C' }
  };
  const pal = PALETTES[mineralVariant] || PALETTES.charcoal_chert;
  const sparkHex = resolveHex(accentColor, pal.spark);

  const L = strictLayout({
    S,
    noduleH: noduleHeight * S,
    noduleRx: 0.19 * S,
    noduleRz: 0.165 * S,
    rBase: 0.255 * S,
    baseH: 0.085 * S,
    rStriker: 0.095 * S,
    tinderR: 0.072 * S,
    shardCount,
    hasStrikerKit
  });

  const matFlintCore = makeMat('mat_flint_core', 'stone_mineral', {
    color: pal.core, roughness: 0.34, metalness: 0.08, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matFlintEdge = makeMat('mat_flint_edge', 'secondary_trim', {
    color: pal.edge, roughness: 0.42, metalness: 0.05, microKind: 'stone'
  });
  const matCortex = makeMat('mat_chalk_cortex', 'primary_surface', {
    color: pal.cortex, roughness: 0.90, metalness: 0.0, microKind: 'stone', aoMode: 'warm'
  });
  const matVein = makeMat('mat_quartz_vein', 'stone_mineral', {
    color: pal.vein, roughness: 0.20, metalness: 0.12
  });
  const matSteel = makeMat('mat_striker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_rivet', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_cord', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matMoss = makeMat('mat_moss_tinder', 'cloth_accent', {
    color: pal.moss, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSpark = makeMat('mat_spark_ember', 'emissive_core', {
    color: sparkHex, roughness: 0.14, metalness: 0.08,
    emissive: sparkHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: sparkHex, dayEmissiveIntensity: 0.22,
    nightEmissive: sparkHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.mineralVariant] || PALETTES.charcoal_chert;
    const sHex = rHex(applied.accentColor, p.spark);
    if (matByName.mat_flint_core) matByName.mat_flint_core.color.set(p.core);
    if (matByName.mat_flint_edge) matByName.mat_flint_edge.color.set(p.edge);
    if (matByName.mat_chalk_cortex) matByName.mat_chalk_cortex.color.set(p.cortex);
    if (matByName.mat_quartz_vein) matByName.mat_quartz_vein.color.set(p.vein);
    if (matByName.mat_striker_steel) matByName.mat_striker_steel.color.set(p.steel);
    if (matByName.mat_leather_cord) matByName.mat_leather_cord.color.set(p.leather);
    if (matByName.mat_moss_tinder) matByName.mat_moss_tinder.color.set(p.moss);
    if (matByName.mat_spark_ember) {
      matByName.mat_spark_ember.color.set(sHex);
      setDayEmissive(matByName.mat_spark_ember, sHex, 0.22);
      setNightEmissive(matByName.mat_spark_ember, sHex, 1.65);
    }
  });

  // 1. Chalky limestone cortex bed (grounded flat at y = 0)
  const cortexBaseRaw = makeSmoothBlob(L.rBase, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.6, scaleX: 1.12, scaleY: 0.26, scaleZ: 0.96, seed: 11
  });
  const cortexBaseGeo = bakeConvexEdgeHighlight(makeFaceted(cortexBaseRaw), 0.14, 0.42);
  const cortexBase = markNamedPart(makeMesh('flint_cortex_base', cortexBaseGeo, matCortex));
  cortexBase.position.set(0, L.baseH * 0.44, 0);
  animGroup.add(cortexBase);
  cortexBaseGeo.dispose();

  const collarBackGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.noduleRx * 0.72, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.1, scaleX: 1.18, scaleY: 0.78, scaleZ: 0.65, seed: 23
  })), 0.14, 0.44);
  const collarBack = makeMesh('flint_cortex_collar_back', collarBackGeo, matCortex);
  collarBack.position.set(-0.04 * S, L.noduleH * 0.28, -L.noduleRz * 0.62);
  collarBack.rotation.set(-0.18, 0.22, 0.10);
  animGroup.add(collarBack);
  collarBackGeo.dispose();

  const collarSideGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.noduleRx * 0.56, {
    wSeg: 9, hSeg: 6, amp: 0.13, freq: 2.9, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.05, seed: 37
  })), 0.14, 0.44);
  const collarSide = makeMesh('flint_cortex_collar_side', collarSideGeo, matCortex);
  collarSide.position.set(-L.noduleRx * 0.64, L.noduleH * 0.26, 0.02 * S);
  collarSide.rotation.set(0.08, -0.15, 0.24);
  animGroup.add(collarSide);
  collarSideGeo.dispose();

  // 2. Primary hero knapped flint nodule (faceted conchoidal silica core)
  const heroCoreRaw = makeSmoothBlob(L.noduleRx, {
    wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8,
    scaleX: 1.04, scaleY: (L.noduleH * 0.54) / L.noduleRx, scaleZ: L.noduleRz / L.noduleRx, seed: 5
  });
  const heroCoreGeo = bakeConvexEdgeHighlight(makeFaceted(heroCoreRaw), 0.24, 0.36);
  const heroNodule = markNamedPart(makeMesh('flint_hero_nodule', heroCoreGeo, matFlintCore));
  heroNodule.position.set(0.01 * S, L.noduleH * 0.50, 0);
  heroNodule.rotation.set(0.05, 0.18, -0.07);
  animGroup.add(heroNodule);
  heroCoreGeo.dispose();

  // Front-right fresh cleavage facet slab
  const frontSlabPts = [
    [-0.085 * S, -0.11 * S], [0.075 * S, -0.125 * S], [0.105 * S, 0.01 * S],
    [0.045 * S, 0.135 * S], [-0.065 * S, 0.105 * S], [-0.10 * S, -0.01 * S]
  ];
  const frontSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(frontSlabPts, 0.075 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  })), 0.26, 0.34);
  const frontSlab = markNamedPart(makeMesh('flint_cleavage_slab_front', frontSlabGeo, matFlintEdge));
  frontSlab.position.set(0.068 * S, L.noduleH * 0.48, L.noduleRz * 0.56);
  frontSlab.rotation.set(-0.14, 0.42, -0.08);
  animGroup.add(frontSlab);
  frontSlabGeo.dispose();

  // Back-left stepped chert ridge (back_34 silhouette polish)
  const backSlabPts = [
    [-0.09 * S, -0.10 * S], [0.08 * S, -0.09 * S], [0.095 * S, 0.04 * S],
    [0.01 * S, 0.14 * S], [-0.085 * S, 0.07 * S]
  ];
  const backSlabGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(backSlabPts, 0.08 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  })), 0.24, 0.36);
  const backSlab = makeMesh('flint_cleavage_slab_back', backSlabGeo, matFlintCore);
  backSlab.position.set(-0.055 * S, L.noduleH * 0.56, -L.noduleRz * 0.48);
  backSlab.rotation.set(0.18, -0.36, 0.12);
  animGroup.add(backSlab);
  backSlabGeo.dispose();

  // Top knapped crown ridge (top_down silhouette polish)
  const crownGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.noduleRx * 0.56, {
    wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.4, scaleX: 1.15, scaleY: 0.68, scaleZ: 0.72, seed: 41
  })), 0.28, 0.34);
  const crownMesh = markNamedPart(makeMesh('flint_crown_ridge', crownGeo, matFlintEdge));
  crownMesh.position.set(0.015 * S, L.noduleH * 0.84, -0.01 * S);
  crownMesh.rotation.set(0.10, -0.28, -0.14);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Embedded quartz mineral veins
  const vein1Pts = [
    [-0.12 * S, L.noduleH * 0.34, 0.09 * S],
    [-0.02 * S, L.noduleH * 0.46, 0.135 * S],
    [0.09 * S, L.noduleH * 0.56, 0.115 * S],
    [0.14 * S, L.noduleH * 0.64, 0.02 * S]
  ];
  const vein1Geo = makeTaperedTube(vein1Pts, [0.006 * S, 0.011 * S, 0.009 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
  animGroup.add(makeMesh('flint_quartz_vein_1', vein1Geo, matVein));
  vein1Geo.dispose();

  const vein2Pts = [
    [-0.13 * S, L.noduleH * 0.52, -0.06 * S],
    [-0.04 * S, L.noduleH * 0.68, -0.11 * S],
    [0.07 * S, L.noduleH * 0.74, -0.07 * S]
  ];
  const vein2Geo = makeTaperedTube(vein2Pts, [0.005 * S, 0.010 * S, 0.006 * S], 8, 6, { profile: 'd_trim' });
  animGroup.add(makeMesh('flint_quartz_vein_2', vein2Geo, matVein));
  vein2Geo.dispose();

  // 3. Knapped flint flake shards around the base (structure knob: shardCount)
  const shardAngles = [0.35, 1.32, 2.38, 3.45, 4.42, 5.45];
  for (let i = 0; i < L.shardCount; i++) {
    const ang = shardAngles[i % shardAngles.length];
    const sH = (0.095 + (i % 3) * 0.026) * S;
    const sW = (0.042 + (i % 2) * 0.014) * S;
    const shardPts = [
      [-sW * 0.72, 0], [sW * 0.78, 0], [sW * 0.92, sH * 0.42],
      [sW * 0.12, sH], [-sW * 0.85, sH * 0.54]
    ];
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(shardPts, 0.024 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
    })), 0.26, 0.34);
    const shardMat = i % 2 === 0 ? matFlintCore : matFlintEdge;
    const shard = makeMesh(`flint_shard_${i + 1}`, shardGeo, shardMat);
    const rPlace = L.rBase * (0.76 + (i % 2) * 0.14);
    const tiltOut = 0.22 + (rand() - 0.5) * 0.14;
    shard.position.set(
      Math.cos(ang) * rPlace,
      Math.max(0.016 * S, L.baseH * 0.32),
      Math.sin(ang) * rPlace
    );
    shard.rotation.set(Math.sin(ang) * tiltOut, -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.3, -Math.cos(ang) * tiltOut);
    animGroup.add(shard);
    shardGeo.dispose();
  }

  // Grounding chalk pebbles around perimeter
  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
    wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 53
  })), 0.14, 0.44);
  for (const [pi, px, pz, ps] of [
    [1, -0.21, 0.15, 1.05],
    [2, 0.22, -0.14, 0.88],
    [3, -0.15, -0.21, 0.92]
  ]) {
    const peb = makeMesh(`flint_pebble_${pi}`, pebbleGeo, matCortex);
    peb.position.set(px * S, 0.018 * S * ps, pz * S);
    peb.rotation.set((rand() - 0.5) * 0.12, pi * 1.1, (rand() - 0.5) * 0.12);
    peb.scale.setScalar(ps);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 4. Localized strike-edge spark & ember flecks (<= 5% accent surface area)
  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  for (const [si, sx, sy, sz, sc] of [
    [1, 0.118, 0.52, 0.132, 1.15],
    [2, 0.134, 0.45, 0.118, 0.85],
    [3, 0.095, 0.58, 0.125, 0.78],
    [4, 0.105, 0.40, 0.138, 0.95]
  ]) {
    const sp = makeMesh(`flint_spark_fleck_${si}`, sparkGeo, matSpark, false);
    sp.position.set(sx * S, L.noduleH * sy, sz * S);
    sp.rotation.set(0.4 * si, 0.9 * si, 0.3 * si);
    sp.scale.setScalar(sc);
    animGroup.add(sp);
  }
  sparkGeo.dispose();

  // 5. Optional forged C-shaped steel fire-striker, leather lanyard & tinder kit (structure knob)
  if (L.hasStrikerKit) {
    const strikerCenterX = L.rBase * 0.72 + L.rStriker * 0.55;
    const strikerCenterZ = L.rBase * 0.52;
    const strikerY = 0.018 * S;

    const strikerPts = [
      [strikerCenterX - 0.052 * S, strikerY, strikerCenterZ + 0.048 * S],
      [strikerCenterX - 0.068 * S, strikerY, strikerCenterZ + 0.022 * S],
      [strikerCenterX - 0.055 * S, strikerY, strikerCenterZ - 0.036 * S],
      [strikerCenterX + 0.005 * S, strikerY, strikerCenterZ - 0.062 * S],
      [strikerCenterX + 0.062 * S, strikerY, strikerCenterZ - 0.034 * S],
      [strikerCenterX + 0.072 * S, strikerY, strikerCenterZ + 0.025 * S],
      [strikerCenterX + 0.048 * S, strikerY, strikerCenterZ + 0.052 * S]
    ];
    const strikerGeo = makeTaperedTube(strikerPts, [
      0.010 * S, 0.013 * S, 0.017 * S, 0.019 * S, 0.017 * S, 0.013 * S, 0.010 * S
    ], 18, 8, { profile: 'rect', aspect: 0.58, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('flint_steel_striker', strikerGeo, matSteel)));
    strikerGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12);
    const ringMesh = makeMesh('flint_striker_ring', ringGeo, matBrass);
    ringMesh.position.set(strikerCenterX + 0.052 * S, strikerY + 0.004 * S, strikerCenterZ + 0.058 * S);
    ringMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const lanyardPts = [
      [strikerCenterX + 0.052 * S, strikerY + 0.004 * S, strikerCenterZ + 0.068 * S],
      [strikerCenterX + 0.012 * S, 0.012 * S, strikerCenterZ + 0.112 * S],
      [strikerCenterX - 0.055 * S, 0.012 * S, strikerCenterZ + 0.105 * S],
      [strikerCenterX - 0.088 * S, 0.016 * S, strikerCenterZ + 0.072 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.006 * S, 12, 6, { profile: 'strap', normalHint: [0, 1, 0] });
    animGroup.add(makeMesh('flint_leather_lanyard', lanyardGeo, matLeather));
    lanyardGeo.dispose();

    // Coiled dry-moss tinder bundle resting beside striker
    const tinderX = -L.rBase * 0.36;
    const tinderZ = L.rBase * 0.88 + L.tinderR * 0.32;
    const tinderGeo = makeSmoothBlob(L.tinderR, {
      wSeg: 10, hSeg: 7, amp: 0.11, freq: 3.6, scaleX: 1.28, scaleY: 0.52, scaleZ: 0.92, seed: 71
    });
    const tinderMesh = markNamedPart(makeMesh('flint_tinder_nest', tinderGeo, matMoss));
    tinderMesh.position.set(tinderX, L.tinderR * 0.44, tinderZ);
    animGroup.add(tinderMesh);
    tinderGeo.dispose();

    for (const [bi, bx] of [[1, -0.026 * S], [2, 0.026 * S]]) {
      const bandPts = [];
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        bandPts.push([
          tinderX + bx,
          L.tinderR * 0.44 + Math.sin(a) * L.tinderR * 0.52,
          tinderZ + Math.cos(a) * L.tinderR * 0.90
        ]);
      }
      const bandGeo = makeTaperedTube(bandPts, 0.0065 * S, 14, 6, { closed: true, profile: 'strap' });
      animGroup.add(makeMesh(`flint_tinder_strap_${bi}`, bandGeo, matLeather));
      bandGeo.dispose();
    }

    // Beveled leather-and-brass field resource tag with 256px canvas decal
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.068 * S, 0.005 * S, 1, 2.6));
    const tagMesh = markNamedPart(makeMesh('flint_camp_tag', tagGeo, matLeather));
    tagMesh.position.set(tinderX, L.tinderR * 0.88, tinderZ);
    tagMesh.rotation.y = 0.24;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_flint_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#4A2F1B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.moveTo(42, 34);
      ctx2d.lineTo(54, 60);
      ctx2d.lineTo(42, 86);
      ctx2d.lineTo(30, 60);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FLINT', 72, h * 0.52, w - 88);
    }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });
    mountSurfaceDecal('flint_tag_label', tagMesh, matTagDecal, [0.10 * S, 0.054 * S], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: tagMesh
    });
  }

  addSocket('pickup_center', animGroup, [0, L.noduleH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('strike_fx', animGroup, [L.noduleRx * 0.82, L.noduleH * 0.48, L.noduleRz * 0.68], [0, Math.PI * 0.25, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.noduleH * 0.94, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_flint_nodule',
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