// Asset: umbrella_dragon_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid

export const meta = {
  id: 'umbrella_dragon_tree',
  name: 'Umbrella Dragon Tree',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nature_foliage', 'customizable_colorway', 'night_glow'],
  sceneTags: ['nature', 'tree', 'foliage', 'dragon_tree', 'desert', 'tropical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    canopy_top: 'Top crown of the main umbrella canopy for nesting birds, status vfx, or small props',
    understory_base: 'Base of the tree roots for small creatures or ground scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'blood_island',
      options: ['blood_island', 'verdant_oasis', 'autumn_savanna']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trunkHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.5,
      min: 3.5,
      max: 6.0,
      step: 0.25
    },
    canopySpread: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 3.0,
      max: 5.0,
      step: 0.25
    },
    hasUnderstoryClump: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Dragon Blood Tree',
      values: { colorway: 'blood_island', accentColor: '', trunkHeight: 4.5, canopySpread: 3.8, hasUnderstoryClump: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Young Sapling',
      values: { colorway: 'verdant_oasis', accentColor: '', trunkHeight: 3.5, canopySpread: 3.0, hasUnderstoryClump: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Ancient Giant Dragon Tree',
      values: { colorway: 'blood_island', accentColor: '', trunkHeight: 6.0, canopySpread: 5.0, hasUnderstoryClump: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Spores',
      values: { colorway: 'blood_island', accentColor: '#00E5FF', trunkHeight: 4.5, canopySpread: 4.0, hasUnderstoryClump: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gnarled Desert Specimen',
      values: { colorway: 'autumn_savanna', accentColor: '#FF9E2C', trunkHeight: 4.0, canopySpread: 4.5, hasUnderstoryClump: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ground_boulder_cluster',
    'stylized_desert_cactus',
    'nature_shrub_clump',
    'modular_dirt_path_tile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeFaceted,
    makeBranchingTree, makeGroundFoliageClump, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['blood_island', 'verdant_oasis', 'autumn_savanna'], 'blood_island');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trunkHeight = clamp(options.trunkHeight, 3.5, 6.0, 4.5);
  const canopySpread = clamp(options.canopySpread, 3.0, 5.0, 3.8);
  const hasUnderstoryClump = options.hasUnderstoryClump !== undefined ? Boolean(options.hasUnderstoryClump) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, trunkHeight, canopySpread, hasUnderstoryClump, nightMode, scale: scaleVal
  });

  const PALETTES = {
    blood_island:  { bark: '#5E4130', canopy: '#C93B4B', ground: '#4A3D34', glow: '#FF3B6B' },
    verdant_oasis: { bark: '#6B4C35', canopy: '#2E6F40', ground: '#3F4433', glow: '#00E5FF' },
    autumn_savanna: { bark: '#523A2B', canopy: '#D4A24C', ground: '#54463A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.blood_island;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 2.4 * S;
  const plinthH = 0.16 * S;
  const plinthD = 2.4 * S;
  const trunkBaseH = trunkHeight * S;
  const baseRad = 0.42 * S;
  const canopyW = canopySpread * S;
  
  const L = strictLayout({
    S, plinthW, plinthH, plinthD, trunkBaseH, baseRad, canopyW
  });

  const matPlinth = makeMat('mat_tree_plinth', 'stone_mineral', { color: '#6A707A', roughness: 0.90, metalness: 0.04 });
  const matSoil = makeMat('mat_tree_soil', 'primary_surface', { color: pal.ground, roughness: 0.92, metalness: 0.02 });
  const matBark = makeMat('mat_tree_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
  const matCanopy = makeMat('mat_tree_canopy', 'primary_surface', { color: pal.canopy, roughness: 0.76, metalness: 0.04 });
  const matGlow = makeMat('mat_tree_spores', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.blood_island;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tree_soil) matByName.mat_tree_soil.color.set(p.ground);
    if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
    if (matByName.mat_tree_canopy) matByName.mat_tree_canopy.color.set(p.canopy);
    if (matByName.mat_tree_spores) {
      matByName.mat_tree_spores.color.set(gHex);
      setDayEmissive(matByName.mat_tree_spores, gHex, 0.15);
      setNightEmissive(matByName.mat_tree_spores, gHex, 1.50);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('tree_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const soilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, 0.08 * S, L.plinthD - 0.14 * S, 0.08 * S, 1, 2.3));
  const soilMesh = makeMesh('tree_soil_bed', soilGeo, matSoil);
  soilMesh.position.set(0, L.plinthH + 0.02 * S, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const tree = makeBranchingTree('tree_structure', matBark, {
    trunkHeight: L.trunkBaseH,
    baseRadius: L.baseRad,
    rootFlare: 1.6,
    branchCount: 6,
    subBranches: 2,
    lean: 0.05,
    seed: 42
  });
  tree.group.position.set(0, L.plinthH + 0.04 * S, 0);
  animGroup.add(tree.group);

  const umbrellaH = 0.54 * S;
  const capRadius = L.canopyW * 0.44;
  const canopyGeo = makeSmoothBlob(capRadius, {
    wSeg: 12, hSeg: 10, amp: 0.10 * S, freq: 3.5, scaleX: 1.0, scaleY: 0.38, scaleZ: 1.0, seed: 15
  });

  tree.branchTips.forEach((tip, idx) => {
    const canopySegment = makeMesh(`canopy_lobe_${idx}`, canopyGeo, matCanopy);
    canopySegment.position.set(tip.pos[0], tip.pos[1] + 0.12 * S, tip.pos[2]);
    canopySegment.rotation.set(0.08 * Math.sin(idx), 0.5 * idx, 0.08 * Math.cos(idx));
    tree.group.add(canopySegment);

    const sporeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.06 * S)));
    for (const [si, sx, sy, sz] of [[1, -0.15, 0.05, 0.1], [2, 0.15, -0.05, -0.1]]) {
      const spore = makeMesh(`biolum_spore_${idx}_${si}`, sporeGeo, matGlow, false);
      spore.position.set(tip.pos[0] + sx * capRadius, tip.pos[1] + sy * umbrellaH, tip.pos[2] + sz * capRadius);
      tree.group.add(spore);
    }
    sporeGeo.dispose();
  });
  canopyGeo.dispose();

  if (hasUnderstoryClump) {
    const understory1 = makeGroundFoliageClump('roots_shrub_a', matCanopy, { blades: 14, width: 0.45 * S, height: 0.58 * S, tiltDeg: 12 });
    understory1.position.set(0.42 * S, L.plinthH + 0.06 * S, -0.32 * S);
    animGroup.add(understory1);

    const understory2 = makeGroundFoliageClump('roots_shrub_b', matCanopy, { blades: 10, width: 0.36 * S, height: 0.48 * S, tiltDeg: 15 });
    understory2.position.set(-0.48 * S, L.plinthH + 0.06 * S, 0.36 * S);
    animGroup.add(understory2);
  }

  addSocket('canopy_top', tree.group, [tree.canopyCenter[0], tree.canopyCenter[1] + 0.32 * S, tree.canopyCenter[2]], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('understory_base', animGroup, [0.55 * S, L.plinthH + 0.05 * S, 0.55 * S], [0, 0, 0], {
    accepts: ['prop_small', 'character_npc']
  });

  addAutoCollider(animGroup, {
    name: 'col_tree_trunk',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'foliage'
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