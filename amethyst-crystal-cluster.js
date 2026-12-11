// Asset: amethyst_crystal_cluster | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Shading: hybrid
// Description: A cluster of luminous violet amethyst crystal shards growing from a dark, rugged geode stone base.

export const meta = {
  id: 'amethyst_crystal_cluster',
  name: 'Amethyst Crystal Cluster',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pickupable_loot', 'glowing_vfx_source', 'customizable_colorway'],
  sceneTags: ['crystal', 'gem', 'loot', 'magical', 'geode', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center attachment socket for player pickups and interactive floating indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_amethyst',
      options: ['arcane_amethyst', 'corrupted_void', 'sacred_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crystalDensity: {
      type: 'number',
      group: 'structure',
      default: 5.0,
      min: 3.0,
      max: 7.0,
      step: 1.0
    },
    hasBaseGeode: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    glowIntensity: {
      type: 'number',
      group: 'state',
      default: 1.0,
      min: 0.0,
      max: 2.0,
      step: 0.1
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
      label: 'Arcane Amethyst Cluster',
      values: { colorway: 'arcane_amethyst', accentColor: '', crystalDensity: 5.0, hasBaseGeode: true, glowIntensity: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Amethyst Shard',
      values: { colorway: 'arcane_amethyst', accentColor: '', crystalDensity: 3.0, hasBaseGeode: false, glowIntensity: 0.5, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Geode Cluster',
      values: { colorway: 'sacred_emerald', accentColor: '', crystalDensity: 7.0, hasBaseGeode: true, glowIntensity: 1.8, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Void Shards',
      values: { colorway: 'corrupted_void', accentColor: '#FF3B6B', crystalDensity: 6.0, hasBaseGeode: true, glowIntensity: 2.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dense Emerald Cluster',
      values: { colorway: 'sacred_emerald', accentColor: '#00E5FF', crystalDensity: 6.0, hasBaseGeode: true, glowIntensity: 1.2, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'crystal_mining_pick',
    'arcane_relic_pedestal',
    'glowing_mana_crystal',
    'stone_display_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_amethyst', 'corrupted_void', 'sacred_emerald'], 'arcane_amethyst');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crystalDensity = clamp(options.crystalDensity, 3.0, 7.0, 5.0);
  const hasBaseGeode = options.hasBaseGeode !== undefined ? Boolean(options.hasBaseGeode) : true;
  const glowIntensity = clamp(options.glowIntensity, 0.0, 2.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crystalDensity, hasBaseGeode, glowIntensity, nightMode, scale: scaleVal
  });

  // Master Colorways
  const PALETTES = {
    arcane_amethyst: { stone: '#423D47', trim: '#615A6B', core: '#8F53D3', crystal: '#C188FF', glow: '#D1A3FF' },
    corrupted_void:  { stone: '#2B262F', trim: '#3B3542', core: '#D22D5A', crystal: '#FF3B6B', glow: '#FF6E91' },
    sacred_emerald:  { stone: '#344037', trim: '#435447', core: '#1BA86C', crystal: '#36E59B', glow: '#6CFFC2' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_amethyst;
  const mainCrystalHex = resolveHex(accentColor, pal.crystal);
  const emissiveHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseRadius = 0.22 * S;
  const baseHeight = 0.12 * S;
  const totalMaxHeight = 0.48 * S;
  const L = strictLayout({ S, baseRadius, baseHeight, totalMaxHeight });

  // PBR Roughness & Metalness spreads conforming to standards
  const matStone = makeMat('mat_geode_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });

  const matStoneTrim = makeMat('mat_geode_trim', 'stone_mineral', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.05
  });

  const matCrystalBase = makeMat('mat_crystal_core', 'emissive_core', {
    color: pal.core,
    roughness: 0.15,
    metalness: 0.12,
    emissive: emissiveHex,
    emissiveIntensity: glowIntensity * (nightMode ? 1.5 : 0.4),
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: glowIntensity * 0.4,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: glowIntensity * 1.5,
    nightUseAccent: true
  });

  const matCrystalMain = makeMat('mat_crystal_shards', 'emissive_core', {
    color: mainCrystalHex,
    roughness: 0.08,
    metalness: 0.22,
    hdrMetalness: 0.48,
    clearcoat: 0.85,
    clearcoatRoughness: 0.10,
    emissive: emissiveHex,
    emissiveIntensity: glowIntensity * (nightMode ? 1.8 : 0.5),
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: glowIntensity * 0.5,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: glowIntensity * 1.8,
    nightUseAccent: true
  });

  // Style updater supporting real-time runtime adjustments
  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_amethyst;
    const cHex = rHex(applied.accentColor, p.crystal);
    const gHex = rHex(applied.accentColor, p.glow);
    const intense = Number(applied.glowIntensity ?? 1.0);

    if (matByName.mat_geode_stone) matByName.mat_geode_stone.color.set(p.stone);
    if (matByName.mat_geode_trim) matByName.mat_geode_trim.color.set(p.trim);

    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(p.core);
      setDayEmissive(matByName.mat_crystal_core, gHex, intense * 0.4);
      setNightEmissive(matByName.mat_crystal_core, gHex, intense * 1.5);
    }

    if (matByName.mat_crystal_shards) {
      matByName.mat_crystal_shards.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_shards, gHex, intense * 0.5);
      setNightEmissive(matByName.mat_crystal_shards, gHex, intense * 1.8);
    }
  });

  // Base geode crust assembly
  if (hasBaseGeode) {
    const stoneGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.baseRadius, {
      wSeg: 12, hSeg: 8, amp: 0.03 * S, freq: 2.5, scaleX: 1.25, scaleY: 0.45, scaleZ: 1.15, seed: 12
    }));
    const stoneMesh = markNamedPart(makeMesh('geode_base_stone', stoneGeo, matStone));
    stoneMesh.position.set(0, L.baseHeight * 0.42, 0);
    animGroup.add(stoneMesh);
    stoneGeo.dispose();

    // Inner rim details representing crystalline matrix crust boundary
    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRadius * 1.95, 0.024 * S, L.baseRadius * 1.75, 0.012 * S, 1, 2.3));
    const rimMesh = makeMesh('geode_crust_rim', rimGeo, matStoneTrim);
    rimMesh.position.set(0, L.baseHeight * 0.82, 0);
    animGroup.add(rimMesh);
    rimGeo.dispose();
  }

  // Generative procedural parameters for the crystal shards
  const density = Math.floor(crystalDensity);
  const shardOctGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * S, 0)));
  const shardPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0, 0.045 * S, 0.28 * S, 6, 1)));

  // Master layout positions, rotations and scale multipliers for organic feel
  const shardLayout = [
    { pos: [0.0, 0.16, 0.0], rot: [0.0, 0.0, 0.0], scale: [1.0, 1.6, 1.0], main: true },
    { pos: [-0.07, 0.14, 0.06], rot: [0.35, 0.12, -0.28], scale: [0.85, 1.35, 0.85], main: true },
    { pos: [0.08, 0.15, -0.05], rot: [-0.25, -0.35, 0.32], scale: [0.90, 1.28, 0.90], main: true },
    { pos: [0.06, 0.12, 0.08], rot: [0.28, -0.45, -0.22], scale: [0.80, 1.15, 0.80], main: false },
    { pos: [-0.08, 0.11, -0.07], rot: [-0.32, 0.40, 0.18], scale: [0.75, 1.05, 0.75], main: false },
    { pos: [0.12, 0.08, 0.04], rot: [0.15, -0.75, -0.48], scale: [0.65, 0.85, 0.65], main: false },
    { pos: [-0.13, 0.07, -0.02], rot: [-0.12, 0.85, 0.52], scale: [0.60, 0.78, 0.60], main: false }
  ];

  // Slice cluster density according to parameter
  const activeShards = shardLayout.slice(0, Math.min(density, shardLayout.length));

  activeShards.forEach((cfg, idx) => {
    const shardPivot = makeOffsetGroup(animGroup, `shard_pivot_${idx}`);
    const geo = cfg.main ? shardOctGeo : shardPrismGeo;
    const mat = cfg.main ? matCrystalMain : matCrystalBase;

    const shardMesh = makeMesh(`crystal_shard_${idx}`, geo, mat, true);
    // Apply layout transformations with S scaling
    shardMesh.position.set(cfg.pos[0] * S, cfg.pos[1] * S, cfg.pos[2] * S);
    shardMesh.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
    shardMesh.scale.set(cfg.scale[0], cfg.scale[1], cfg.scale[2]);

    shardPivot.add(shardMesh);
  });

  // Dispose unneeded geometries
  shardOctGeo.dispose();
  shardPrismGeo.dispose();

  // Functional Sockets & Auto Colliders Setup
  addSocket('pickup_center', animGroup, [0, L.baseHeight * 1.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_amethyst_body',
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