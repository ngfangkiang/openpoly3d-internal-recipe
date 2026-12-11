// Asset: potted_jade_succulent | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid

export const meta = {
  id: 'potted_jade_succulent',
  name: 'Potted Jade Succulent',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'customizable_colorway', 'growth_stage'],
  sceneTags: ['nature', 'foliage', 'succulent', 'jade', 'houseplant', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    blossom_mount: 'Socket at the central core of the plant for seasonal flower attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_mint',
      options: ['terracotta_mint', 'glazed_obsidian', 'artisan_clay_sunset']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    growthStage: {
      type: 'select',
      group: 'structure',
      default: 'mature',
      options: ['young_compact', 'mature', 'grand_overgrown']
    },
    potStyle: {
      type: 'select',
      group: 'style',
      default: 'ridged_cyl',
      options: ['ridged_cyl', 'smooth_faceted', 'bell_flare']
    },
    soilRockCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 0,
      max: 10,
      step: 1
    },
    hasSeasonalFlower: {
      type: 'boolean',
      group: 'structure',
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
      label: 'Classic Terracotta Jade',
      values: { colorway: 'terracotta_mint', accentColor: '', growthStage: 'mature', potStyle: 'ridged_cyl', soilRockCount: 5, hasSeasonalFlower: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tiny Desk Succulent',
      values: { colorway: 'glazed_obsidian', accentColor: '', growthStage: 'young_compact', potStyle: 'smooth_faceted', soilRockCount: 0, hasSeasonalFlower: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Overgrown Jade Display',
      values: { colorway: 'artisan_clay_sunset', accentColor: '', growthStage: 'grand_overgrown', potStyle: 'bell_flare', soilRockCount: 8, hasSeasonalFlower: true, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Glaze Plant',
      values: { colorway: 'glazed_obsidian', accentColor: '#00E5FF', growthStage: 'mature', potStyle: 'ridged_cyl', soilRockCount: 4, hasSeasonalFlower: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Cozy Sunset Succulent',
      values: { colorway: 'artisan_clay_sunset', accentColor: '#FF9E2C', growthStage: 'mature', potStyle: 'bell_flare', soilRockCount: 6, hasSeasonalFlower: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cozy_wooden_side_table',
    'sculpted_watering_can',
    'hanging_ivy_pot',
    'stone_garden_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeLatheProfile, applyWarmVinylAO, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_mint', 'glazed_obsidian', 'artisan_clay_sunset'], 'terracotta_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const growthStage = pick(options.growthStage, ['young_compact', 'mature', 'grand_overgrown'], 'mature');
  const potStyle = pick(options.potStyle, ['ridged_cyl', 'smooth_faceted', 'bell_flare'], 'ridged_cyl');
  const soilRockCount = clamp(options.soilRockCount, 0, 10, 5);
  const hasSeasonalFlower = options.hasSeasonalFlower !== undefined ? Boolean(options.hasSeasonalFlower) : false;
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, growthStage, potStyle, soilRockCount, hasSeasonalFlower, scale: scaleVal
  });

  const PALETTES = {
    terracotta_mint: {
      pot: '#D87A56',
      dirt: '#4A3525',
      jade_base: '#3A7D44',
      jade_tip: '#FF6B6B',
      flower: '#FAD390',
      trim: '#F3A683'
    },
    glazed_obsidian: {
      pot: '#2C3A47',
      dirt: '#2D1B10',
      jade_base: '#1E6F5C',
      jade_tip: '#00E5FF',
      flower: '#D1D8E0',
      trim: '#3B3B98'
    },
    artisan_clay_sunset: {
      pot: '#A55EEA',
      dirt: '#5E3C1E',
      jade_base: '#459247',
      jade_tip: '#FF9E2C',
      flower: '#FC5C65',
      trim: '#EDCFFF'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.terracotta_mint;
  const activeAccent = resolveHex(accentColor, pal.jade_tip);

  const S = scaleVal;
  const potH = 0.35 * S;
  const potTopR = 0.28 * S;
  const potBotR = 0.21 * S;
  const L = strictLayout({ S, potH, potTopR, potBotR });

  const matPot = makeMat('mat_succulent_pot', 'primary_surface', {
    color: pal.pot,
    roughness: colorway === 'glazed_obsidian' ? 0.16 : 0.68,
    metalness: colorway === 'glazed_obsidian' ? 0.08 : 0.02
  });

  const matDirt = makeMat('mat_succulent_dirt', 'stone_mineral', {
    color: pal.dirt,
    roughness: 0.92,
    metalness: 0.0,
    microKind: 'cork',
    normalScale: 0.8
  });

  const matJade = makeMat('mat_succulent_leaf', 'organic_skin', {
    color: pal.jade_base,
    roughness: 0.42,
    metalness: 0.05,
    aoBottom: 0.45
  });

  const matJadeTip = makeMat('mat_succulent_leaf_tips', 'organic_skin', {
    color: activeAccent,
    roughness: 0.38,
    metalness: 0.04,
    emissive: activeAccent,
    emissiveIntensity: colorway === 'glazed_obsidian' ? 0.45 : 0.08,
    dayEmissive: activeAccent,
    dayEmissiveIntensity: 0.05,
    nightEmissive: activeAccent,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matFlower = makeMat('mat_succulent_flower', 'cloth_accent', {
    color: pal.flower,
    roughness: 0.82,
    metalness: 0.0
  });

  const matRock = makeMat('mat_succulent_stone', 'stone_mineral', {
    color: '#828A95',
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'stone'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_mint;
    const aHex = rHex(applied.accentColor, p.jade_tip);

    if (matByName.mat_succulent_pot) {
      matByName.mat_succulent_pot.color.set(p.pot);
      matByName.mat_succulent_pot.roughness = applied.colorway === 'glazed_obsidian' ? 0.16 : 0.68;
      matByName.mat_succulent_pot.metalness = applied.colorway === 'glazed_obsidian' ? 0.08 : 0.02;
    }
    if (matByName.mat_succulent_dirt) matByName.mat_succulent_dirt.color.set(p.dirt);
    if (matByName.mat_succulent_leaf) matByName.mat_succulent_leaf.color.set(p.jade_base);
    if (matByName.mat_succulent_leaf_tips) {
      matByName.mat_succulent_leaf_tips.color.set(aHex);
      setDayEmissive(matByName.mat_succulent_leaf_tips, aHex, 0.05);
      setNightEmissive(matByName.mat_succulent_leaf_tips, aHex, 0.95);
    }
    if (matByName.mat_succulent_flower) matByName.mat_succulent_flower.color.set(p.flower);
  });

  const potBaseGroup = makeOffsetGroup(animGroup, 'pot_base_group');
  let potGeo;

  if (potStyle === 'bell_flare') {
    const lathePoints = [
      [0, 0],
      [L.potBotR * 0.92, 0],
      [L.potBotR, L.potH * 0.15],
      [L.potTopR * 0.85, L.potH * 0.65],
      [L.potTopR, L.potH * 0.92],
      [L.potTopR * 1.05, L.potH],
      [L.potTopR * 0.92, L.potH],
      [L.potTopR * 0.88, L.potH * 0.92],
      [L.potBotR * 0.75, L.potH * 0.15],
      [0, L.potH * 0.15]
    ];
    potGeo = applyWarmVinylAO(makeLatheProfile(lathePoints, 18, null, 15), 0.32, 0.95, true, 'y');
  } else if (potStyle === 'smooth_faceted') {
    const profilePoints = [];
    const segments = 8;
    for (let i = 0; i <= segments; i++) {
      const u = i / segments;
      const r = L.potBotR + (L.potTopR - L.potBotR) * u;
      const y = L.potH * u;
      profilePoints.push([r, y]);
    }
    const finalPoints = [[0, 0], ...profilePoints, [L.potTopR * 0.9, L.potH], [L.potBotR * 0.8, L.potH * 0.15], [0, L.potH * 0.15]];
    potGeo = applyWarmVinylAO(makeFaceted(makeLatheProfile(finalPoints, 8, null, 0)), 0.28, 0.92, true, 'y');
  } else {
    const lathePoints = [
      [0, 0],
      [L.potBotR, 0],
      [L.potBotR + (L.potTopR - L.potBotR) * 0.15, L.potH * 0.15],
      [L.potTopR * 0.96, L.potH * 0.82],
      [L.potTopR * 1.05, L.potH * 0.86],
      [L.potTopR * 1.05, L.potH],
      [L.potTopR * 0.92, L.potH],
      [L.potTopR * 0.90, L.potH * 0.86],
      [L.potBotR * 0.88, L.potH * 0.15],
      [0, L.potH * 0.15]
    ];
    potGeo = applyWarmVinylAO(makeLatheProfile(lathePoints, 16, null, 18), 0.35, 0.96, true, 'y');
  }

  const potMesh = markNamedPart(makeMesh('pot_main', bakeConvexEdgeHighlight(potGeo), matPot));
  potBaseGroup.add(potMesh);
  potGeo.dispose();

  if (potStyle === 'ridged_cyl') {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.potTopR * 2.12, 0.04 * S, L.potTopR * 2.12, 0.015 * S, 1, 3.2));
    const midBand = makeMesh('pot_mid_band', bandGeo, matPot);
    midBand.position.set(0, L.potH * 0.5, 0);
    potBaseGroup.add(midBand);
    bandGeo.dispose();
  }

  const dirtGeo = applyWarmVinylAO(makeSmoothBlob(L.potTopR * 0.94, {
    wSeg: 12, hSeg: 8, amp: 0.015 * S, freq: 4.0, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 12
  }), 0.45, 0.9, true, 'y');
  const dirtMesh = markNamedPart(makeMesh('pot_dirt', dirtGeo, matDirt));
  dirtMesh.position.set(0, L.potH - 0.016 * S, 0);
  potBaseGroup.add(dirtMesh);
  dirtGeo.dispose();

  const plantBaseY = L.potH - 0.012 * S;
  const succulentOffset = makeOffsetGroup(animGroup, 'succulent_leaves_offset', { pos: [0, plantBaseY, 0] });

  let ringCount = 3;
  let leavesPerRing = [7, 5, 3];
  let ringRadius = [0.18 * S, 0.10 * S, 0.03 * S];
  let ringHeight = [0.03 * S, 0.09 * S, 0.14 * S];
  let ringPitch = [0.15, 0.45, 0.85];
  let scaleMultiplier = 1.0;

  if (growthStage === 'young_compact') {
    ringCount = 2;
    leavesPerRing = [6, 4];
    ringRadius = [0.12 * S, 0.05 * S];
    ringHeight = [0.02 * S, 0.07 * S];
    ringPitch = [0.22, 0.65];
    scaleMultiplier = 0.72;
  } else if (growthStage === 'grand_overgrown') {
    ringCount = 4;
    leavesPerRing = [9, 7, 5, 3];
    ringRadius = [0.26 * S, 0.17 * S, 0.09 * S, 0.02 * S];
    ringHeight = [-0.01 * S, 0.06 * S, 0.13 * S, 0.20 * S];
    ringPitch = [-0.08, 0.32, 0.72, 1.15];
    scaleMultiplier = 1.25;
  }

  const basePoints = [
    [0.0, 0.0],
    [0.026 * S * scaleMultiplier, 0.0],
    [0.046 * S * scaleMultiplier, 0.05 * S * scaleMultiplier],
    [0.052 * S * scaleMultiplier, 0.12 * S * scaleMultiplier],
    [0.032 * S * scaleMultiplier, 0.18 * S * scaleMultiplier],
    [0.0, 0.20 * S * scaleMultiplier]
  ];

  const leafGeoBase = applyWarmVinylAO(makeLatheProfile(basePoints, 10, null, 12), 0.42, 0.96, true, 'y');
  const leafGeo = bakeConvexEdgeHighlight(leafGeoBase);

  const tipGeoBase = makeSmoothBlob(0.028 * S * scaleMultiplier, {
    wSeg: 8, hSeg: 6, amp: 0.003 * S, freq: 2.0, scaleX: 1.1, scaleY: 0.6, scaleZ: 1.4, seed: 15
  });
  const leafTipGeo = bakeConvexEdgeHighlight(tipGeoBase);

  let leafIndex = 0;
  for (let r = 0; r < ringCount; r++) {
    const numLeaves = leavesPerRing[r];
    const radius = ringRadius[r];
    const yHeight = ringHeight[r];
    const pitch = ringPitch[r];
    const ringAngleOffset = (r * Math.PI) / numLeaves;

    for (let i = 0; i < numLeaves; i++) {
      const angle = (i * 2 * Math.PI) / numLeaves + ringAngleOffset;
      const leafOffset = makeOffsetGroup(succulentOffset, `leaf_offset_${r}_${i}`);

      const rotY = angle;
      const rotX = Math.PI / 2 - pitch;
      const rotZ = 0;

      const posX = Math.sin(angle) * radius;
      const posZ = Math.cos(angle) * radius;
      const posY = yHeight;

      leafOffset.position.set(posX, posY, posZ);
      leafOffset.rotation.set(rotX, rotY, rotZ);

      const leafMesh = makeMesh(`jade_leaf_${leafIndex}`, leafGeo, matJade);
      leafOffset.add(leafMesh);

      const tipMesh = makeMesh(`jade_leaf_tip_${leafIndex}`, leafTipGeo, matJadeTip);
      tipMesh.position.set(0, 0.178 * S * scaleMultiplier, 0);
      leafOffset.add(tipMesh);

      leafIndex++;
    }
  }

  leafGeoBase.dispose();
  tipGeoBase.dispose();

  if (soilRockCount > 0) {
    const rockBaseGeo = makeSmoothBlob(0.042 * S, {
      wSeg: 6, hSeg: 5, amp: 0.012 * S, freq: 3.0, scaleX: 1.4, scaleY: 0.4, scaleZ: 0.9, seed: 8
    });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockBaseGeo));

    for (let rIdx = 0; rIdx < soilRockCount; rIdx++) {
      const rockMesh = makeMesh(`soil_rock_${rIdx}`, rockGeo, matRock);
      const theta = (rIdx * 2.4) + 0.55;
      const rDist = L.potTopR * (0.42 + 0.38 * (rIdx % 3) / 3);
      const rX = Math.sin(theta) * rDist;
      const rZ = Math.cos(theta) * rDist;
      const rY = L.potH - 0.008 * S + (0.005 * S * (rIdx % 2));

      rockMesh.position.set(rX, rY, rZ);
      rockMesh.rotation.set(0.2 * rIdx, 1.1 * rIdx, 0.4 * rIdx);
      potBaseGroup.add(rockMesh);
    }
    rockBaseGeo.dispose();
  }

  const flowerTopY = plantBaseY + (ringHeight[ringCount - 1] || 0.14 * S) + (0.16 * S * scaleMultiplier);
  const flowerMount = addSocket('blossom_mount', animGroup, [0, flowerTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  if (hasSeasonalFlower) {
    const flowerGroup = makeOffsetGroup(flowerMount, 'flower_mesh_group');

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.008 * S, 0.004 * S, 1, 2.5));
    const centerGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 6, amp: 0, scaleY: 0.5 }));

    const numPetals = 6;
    for (let pIdx = 0; pIdx < numPetals; pIdx++) {
      const pOffset = makeOffsetGroup(flowerGroup, `petal_offset_${pIdx}`);
      const pAngle = (pIdx * 2 * Math.PI) / numPetals;
      pOffset.rotation.z = pAngle;
      pOffset.rotation.x = 0.2;

      const petalMesh = makeMesh(`flower_petal_${pIdx}`, petalGeo, matFlower);
      petalMesh.position.set(0, 0.024 * S, 0);
      pOffset.add(petalMesh);
    }

    const centerMesh = makeMesh('flower_center', centerGeo, matJadeTip);
    centerMesh.position.set(0, 0, 0.006 * S);
    flowerGroup.add(centerMesh);

    petalGeo.dispose();
    centerGeo.dispose();
  }

  addAutoCollider(animGroup, {
    name: 'col_potted_succulent',
    type: 'box',
    parentNode: animGroup,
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