// Asset: alpine_pine_tree | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'alpine_pine_tree',
  name: 'Alpine Pine Tree',
  pack: 'arctic_tundra',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['scenery_foliage', 'customizable_colorway', 'destructible_prop'],
  sceneTags: ['nature', 'foliage', 'pine', 'tree', 'alpine', 'snow', 'conifer'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    canopy_top: 'Top of the conifer pine tree for small birds, decorations or VFX signals',
    trunk_base: 'Base socket for attaching moss, snow drifts or ground clutter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'snowy_alpine',
      options: ['snowy_alpine', 'autumn_frost', 'deep_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trunkHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.8,
      min: 3.5,
      max: 6.5,
      step: 0.2
    },
    canopyTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    foliageSpread: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.6,
      max: 2.8,
      step: 0.1
    },
    hasSnowAccents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Snowy Pine',
      values: { colorway: 'snowy_alpine', accentColor: '', trunkHeight: 4.8, canopyTiers: 4, foliageSpread: 2.2, hasSnowAccents: true, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Sapling',
      values: { colorway: 'deep_forest', accentColor: '', trunkHeight: 3.5, canopyTiers: 3, foliageSpread: 1.6, hasSnowAccents: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Ancient Pine',
      values: { colorway: 'snowy_alpine', accentColor: '', trunkHeight: 6.5, canopyTiers: 5, foliageSpread: 2.8, hasSnowAccents: true, scale: 1.25 }
    },
    night_or_state: {
      label: 'Mystical Frozen Pine',
      values: { colorway: 'snowy_alpine', accentColor: '#00E5FF', trunkHeight: 5.2, canopyTiers: 4, foliageSpread: 2.3, hasSnowAccents: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Autumn Frost Pine',
      values: { colorway: 'autumn_frost', accentColor: '#FF9E2C', trunkHeight: 4.6, canopyTiers: 4, foliageSpread: 2.0, hasSnowAccents: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alpine_boulder_cluster',
    'frozen_stump_hollow',
    'dead_wood_scatter',
    'snowy_fir_sapling'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, makeMat, makeMesh, makeRoundedBox,
    makeBranchingTree, makeSmoothBlob, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['snowy_alpine', 'autumn_frost', 'deep_forest'], 'snowy_alpine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trunkHeight = clamp(options.trunkHeight, 3.5, 6.5, 4.8);
  const canopyTiers = Math.round(clamp(options.canopyTiers, 3, 5, 4));
  const foliageSpread = clamp(options.foliageSpread, 1.6, 2.8, 2.2);
  const hasSnowAccents = options.hasSnowAccents !== undefined ? Boolean(options.hasSnowAccents) : true;
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, trunkHeight, canopyTiers, foliageSpread, hasSnowAccents, scale: scaleVal
  });

  const PALETTES = {
    snowy_alpine: { bark: '#5A4A42', foliage: '#1E3E2B', snow: '#F0F5FA', glow: '#FF9E2C' },
    autumn_frost: { bark: '#6B5448', foliage: '#8A4F2A', snow: '#EAF0F6', glow: '#FFBE42' },
    deep_forest:  { bark: '#483C35', foliage: '#173322', snow: '#FFFFFF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.snowy_alpine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseTrunkH = trunkHeight * S;
  const baseFoliageW = foliageSpread * S;
  const plinthW = 1.6 * S;
  const plinthH = 0.16 * S;
  const L = strictLayout({ S, baseTrunkH, baseFoliageW, plinthW, plinthH });

  // 5-Tier PBR Roughness Ladder
  const matBark = makeMat('mat_alpine_bark', 'wood_natural', {
    color: pal.bark,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matFoliage = makeMat('mat_alpine_foliage', 'primary_surface', {
    color: pal.foliage,
    roughness: 0.85,
    metalness: 0.04
  });
  const matSnow = makeMat('mat_alpine_snow', 'primary_surface', {
    color: pal.snow,
    roughness: 0.78,
    metalness: 0.02
  });
  const matStone = makeMat('mat_alpine_stone', 'stone_mineral', {
    color: '#656D78',
    roughness: 0.88,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_alpine_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.15,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: 0.45,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.snowy_alpine;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_alpine_bark) matByName.mat_alpine_bark.color.set(p.bark);
    if (matByName.mat_alpine_foliage) matByName.mat_alpine_foliage.color.set(p.foliage);
    if (matByName.mat_alpine_snow) matByName.mat_alpine_snow.color.set(p.snow);
    if (matByName.mat_alpine_glow) {
      matByName.mat_alpine_glow.color.set(g);
      setDayEmissive(matByName.mat_alpine_glow, g, 0.15);
      setNightEmissive(matByName.mat_alpine_glow, g, 1.25);
    }
  });

  // 1. Plinth / Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.08 * S, 2, 2.4));
  const plinthMesh = markNamedPart(makeMesh('alpine_pine_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Snow Patch on Plinth
  if (hasSnowAccents) {
    const plinthSnowGeo = makeSmoothBlob(L.plinthW * 0.48, {
      wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.05, seed: 15
    });
    const plinthSnow = makeMesh('alpine_plinth_snow', plinthSnowGeo, matSnow);
    plinthSnow.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(plinthSnow);
    plinthSnowGeo.dispose();
  }

  // 2. Branching Bark Trunk (1.6x flared roots)
  const tree = makeBranchingTree('pine_branching_root', matBark, {
    trunkHeight: L.baseTrunkH,
    baseRadius: 0.18 * S,
    rootFlare: 1.6,
    branchCount: canopyTiers * 2,
    subBranches: 1,
    lean: 1.2,
    seed: 42
  });
  tree.group.position.set(0, L.plinthH - 0.02 * S, 0);
  animGroup.add(tree.group);

  // 3. Cloud-Puff Conifer Canopy Tiers (Chunky Conical/Tiered Silhouette)
  const canopyGroup = makeOffsetGroup(animGroup, 'pine_canopy_offset');
  canopyGroup.position.set(0, L.plinthH - 0.02 * S, 0);

  for (let t = 0; t < canopyTiers; t++) {
    const tierRatio = t / (canopyTiers - 1 || 1); // 0 at base tier, 1 at top tier
    const tierY = L.plinthH + (0.28 + tierRatio * 0.62) * L.baseTrunkH;
    const tierW = L.baseFoliageW * (1.0 - tierRatio * 0.72);
    const tierD = tierW;
    const tierH = (0.5 + (1.0 - tierRatio) * 0.3) * S;

    // Create 3-5 plump overlapping blobs per tier for stylized cloud-puff conifer massing
    const blobCount = 4;
    for (let b = 0; b < blobCount; b++) {
      const angle = (b / blobCount) * Math.PI * 2 + t * 0.45;
      const dist = (0.12 + (1.0 - tierRatio) * 0.08) * S;
      const bx = Math.cos(angle) * dist;
      const bz = Math.sin(angle) * dist;
      const br = (0.35 + (1.0 - tierRatio) * 0.25) * S;

      const foliageBlobGeo = makeSmoothBlob(br, {
        wSeg: 12, hSeg: 8, amp: 0.08 * S, freq: 2.2, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.2, seed: t * 10 + b
      });
      const foliageMesh = makeMesh(`pine_foliage_t${t}_b${b}`, foliageBlobGeo, matFoliage);
      foliageMesh.position.set(bx, tierY, bz);
      canopyGroup.add(foliageMesh);
      foliageBlobGeo.dispose();

      // Snow layers sitting on top of each conifer green puff
      if (hasSnowAccents) {
        const snowBlobGeo = makeSmoothBlob(br * 1.02, {
          wSeg: 10, hSeg: 6, amp: 0.05 * S, freq: 2.0, scaleX: 1.15, scaleY: 0.28, scaleZ: 1.15, seed: t * 10 + b + 5
        });
        const snowMesh = makeMesh(`pine_snow_t${t}_b${b}`, snowBlobGeo, matSnow);
        snowMesh.position.set(bx, tierY + br * 0.32, bz);
        canopyGroup.add(snowMesh);
        snowBlobGeo.dispose();
      }
    }
  }

  // 4. Glow Ornaments / Magical Cones (10% Focal Accents)
  const coneGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.08 * S, {
    wSeg: 8, hSeg: 8, amp: 0.01 * S, scaleX: 0.7, scaleY: 1.3, scaleZ: 0.7, seed: 99
  }));
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const px = Math.cos(angle) * L.baseFoliageW * 0.36;
    const pz = Math.sin(angle) * L.baseFoliageW * 0.36;
    const py = L.plinthH + (0.42 + (i % 2) * 0.12) * L.baseTrunkH;

    const cone = makeMesh(`pine_glow_cone_${i}`, coneGeo, matGlow);
    cone.position.set(px, py, pz);
    cone.rotation.set(0.15, angle, 0.25);
    canopyGroup.add(cone);
  }
  coneGeo.dispose();

  // 5. Sockets & Colliders
  addSocket('canopy_top', canopyGroup, [0, L.baseTrunkH + 0.3 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'character_npc']
  });
  addSocket('trunk_base', animGroup, [0, L.plinthH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pine_trunk',
    type: 'capsule',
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
    rigMetrics: {
      trunkHeight,
      canopyRadius: foliageSpread * 0.5
    }
  });
}