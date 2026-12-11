// Asset: bioluminescent_cave_moss | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid

export const meta = {
  id: 'bioluminescent_cave_moss',
  name: 'Bioluminescent Cave Moss',
  pack: 'cave_mining',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_wall', 'glowing_signifier', 'destructible_debris', 'customizable_colorway'],
  sceneTags: ['cave', 'nature', 'moss', 'bioluminescent', 'mushroom', 'crystal', 'prop', 'scatter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    spore_emit: 'Mouth of the central glowing crystal-moss junction for spores'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_cyan',
      options: ['neon_cyan', 'shimmer_magenta', 'toxic_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    growthSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.50,
      max: 1.10,
      step: 0.05
    },
    hasSporeShrooms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shroomCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Deep Neon Moss Bed',
      values: { colorway: 'neon_cyan', accentColor: '', growthSpread: 0.76, hasSporeShrooms: true, shroomCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tiny Lichen Cluster',
      values: { colorway: 'toxic_amber', accentColor: '', growthSpread: 0.50, hasSporeShrooms: false, shroomCount: 2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bioluminescent Colony',
      values: { colorway: 'shimmer_magenta', accentColor: '', growthSpread: 1.10, hasSporeShrooms: true, shroomCount: 6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Spore Overgrowth',
      values: { colorway: 'neon_cyan', accentColor: '#00FF99', growthSpread: 0.85, hasSporeShrooms: true, shroomCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sprouting Rock Cluster',
      values: { colorway: 'toxic_amber', accentColor: '#FF6C00', growthSpread: 0.70, hasSporeShrooms: true, shroomCount: 3, nightMode: true, scale: 1.10 }
    }
  },
  relatedAssets: [
    'glowing_stalagmite',
    'cave_mining_cart',
    'crystallized_ore_vein',
    'ancient_stone_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    makeImplicitBlob, makeTaperedTube, bakeConvexEdgeHighlight, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_cyan', 'shimmer_magenta', 'toxic_amber'], 'neon_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const growthSpread = clamp(options.growthSpread, 0.50, 1.10, 0.76);
  const hasSporeShrooms = options.hasSporeShrooms !== undefined ? Boolean(options.hasSporeShrooms) : true;
  const shroomCount = clampInt(options.shroomCount, 2, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, growthSpread, hasSporeShrooms, shroomCount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    neon_cyan:       { baseStone: '#434A54', mossBase: '#1D3B3A', glow: '#00E5FF', secondaryGlow: '#00FF99' },
    shimmer_magenta: { baseStone: '#3B3642', mossBase: '#3F1F37', glow: '#FF3B6B', secondaryGlow: '#D946EF' },
    toxic_amber:     { baseStone: '#3E3A35', mossBase: '#3A2E1F', glow: '#FF9E2C', secondaryGlow: '#FFD700' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spreadW = growthSpread * S;
  const spreadD = growthSpread * 0.9 * S;
  const peakH = 0.32 * S;
  const plinthH = 0.04 * S;
  const L = strictLayout({ S, spreadW, spreadD, peakH, plinthH });

  const matStone = makeMat('mat_cave_stone', 'stone_mineral', {
    color: pal.baseStone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
  });
  const matMossBase = makeMat('mat_moss_base', 'organic_skin', {
    color: pal.mossBase, roughness: 0.90, metalness: 0.02, microKind: 'bark'
  });
  const matGlow = makeMat('mat_cave_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matCapGlow = makeMat('mat_shroom_cap', 'emissive_core', {
    color: pal.secondaryGlow, roughness: 0.22, metalness: 0.08,
    emissive: pal.secondaryGlow, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.secondaryGlow, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.secondaryGlow, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cave_stone) matByName.mat_cave_stone.color.set(p.baseStone);
    if (matByName.mat_moss_base) matByName.mat_moss_base.color.set(p.mossBase);
    if (matByName.mat_cave_glow) {
      matByName.mat_cave_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cave_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_cave_glow, gHex, 1.60);
    }
    if (matByName.mat_shroom_cap) {
      matByName.mat_shroom_cap.color.set(p.secondaryGlow);
      setDayEmissive(matByName.mat_shroom_cap, p.secondaryGlow, 0.25);
      setNightEmissive(matByName.mat_shroom_cap, p.secondaryGlow, 1.45);
    }
  });

  const baseDioramaGeo = makeRoundedBox(L.spreadW * 1.1, L.plinthH, L.spreadD * 1.1, 0.024 * S, 1, 2.5);
  const basePlinth = markNamedPart(makeMesh('moss_plinth', baseDioramaGeo, matStone));
  basePlinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(basePlinth);
  baseDioramaGeo.dispose();

  const caveRockGeo = makeImplicitBlob([
    { op: 'add', type: 'muscle_bundle', pos: [0, 0, 0], r: [0.18 * S, 0.12 * S, 0.16 * S] },
    { op: 'add', type: 'muscle_bundle', pos: [0.14 * S, -0.04 * S, 0.08 * S], r: [0.12 * S, 0.08 * S, 0.11 * S] },
    { op: 'add', type: 'muscle_bundle', pos: [-0.15 * S, -0.02 * S, -0.06 * S], r: [0.15 * S, 0.10 * S, 0.13 * S] },
    { op: 'sub', type: 'muscle_bundle', pos: [0, 0.16 * S, 0], r: [0.08 * S, 0.06 * S, 0.08 * S] }
  ], { resolution: 14, blend: 0.12, noiseAmp: 0.015, noiseFreq: 3.5, seed: 187 });

  const rockGroup = makeOffsetGroup(animGroup, 'rock_group');
  const rockMesh = markNamedPart(makeMesh('cave_foundation_rock', bakeConvexEdgeHighlight(makeFaceted(caveRockGeo)), matStone));
  rockMesh.position.set(0, L.plinthH, 0);
  rockGroup.add(rockMesh);
  caveRockGeo.dispose();

  const mossGeo1 = makeSmoothBlob(0.13 * S, { wSeg: 12, hSeg: 8, amp: 0.024 * S, freq: 4.2, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.1, seed: 42 });
  const mossMound1 = markNamedPart(makeMesh('moss_mound_main', mossGeo1, matMossBase));
  mossMound1.position.set(0.04 * S, L.plinthH + 0.075 * S, 0.02 * S);
  animGroup.add(mossMound1);
  mossGeo1.dispose();

  const mossGeo2 = makeSmoothBlob(0.08 * S, { wSeg: 10, hSeg: 6, amp: 0.018 * S, freq: 3.5, scaleX: 1.25, scaleY: 0.50, scaleZ: 1.15, seed: 103 });
  const mossMound2 = markNamedPart(makeMesh('moss_mound_sub_l', mossGeo2, matMossBase));
  mossMound2.position.set(-0.16 * S, L.plinthH + 0.045 * S, -0.05 * S);
  mossMound2.rotation.set(0.1, 0.4, -0.05);
  animGroup.add(mossMound2);

  const mossMound3 = makeMesh('moss_mound_sub_r', mossGeo2, matMossBase);
  mossMound3.position.set(0.18 * S, L.plinthH + 0.035 * S, 0.06 * S);
  mossMound3.rotation.set(-0.08, -0.32, 0.12);
  animGroup.add(mossMound3);
  mossGeo2.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.028 * S, 0.16 * S, 6)));
  const crystalPlacements = [
    { pos: [0.03, 0.08, -0.04], rot: [0.12, 0.4, 0.1] },
    { pos: [-0.08, 0.07, 0.05], rot: [0.25, -0.3, -0.15] },
    { pos: [0.10, 0.05, 0.08], rot: [-0.18, 0.8, 0.32] }
  ];

  crystalPlacements.forEach((cp, idx) => {
    const cry = makeMesh(`cave_crystal_${idx + 1}`, crystalGeo, matGlow, false);
    cry.position.set(cp.pos[0] * S, L.plinthH + 0.08 * S + cp.pos[1] * S, cp.pos[2] * S);
    cry.rotation.set(cp.rot[0], cp.rot[1], cp.rot[2]);
    animGroup.add(cry);
  });
  crystalGeo.dispose();

  if (hasSporeShrooms) {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.5, 0.88));
    const shroomPlacements = [
      { pos: [-0.12, 0.02, 0.09], rot: [0.15, 0.3, 0.08], stemLen: 0.08 },
      { pos: [0.14, 0.01, -0.07], rot: [-0.1, -0.4, 0.12], stemLen: 0.06 },
      { pos: [0.01, 0.04, 0.13], rot: [0.22, 1.1, -0.05], stemLen: 0.09 },
      { pos: [-0.05, 0.03, -0.12], rot: [-0.18, -1.2, -0.1], stemLen: 0.075 },
      { pos: [0.11, 0.01, 0.14], rot: [0.08, 0.5, 0.22], stemLen: 0.07 },
      { pos: [-0.21, 0.01, -0.02], rot: [0.25, -0.8, -0.14], stemLen: 0.085 }
    ];

    const activePlacements = shroomPlacements.slice(0, shroomCount);

    activePlacements.forEach((sh, idx) => {
      const shroomGroup = makeOffsetGroup(animGroup, `shroom_group_${idx + 1}`);
      shroomGroup.position.set(sh.pos[0] * S, L.plinthH + sh.pos[1] * S, sh.pos[2] * S);
      shroomGroup.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);

      const stemPoints = [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, sh.stemLen * 0.4 * S, 0.012 * S),
        new THREE.Vector3(0, sh.stemLen * S, 0.024 * S)
      ];
      const stemGeo = makeTaperedTube(stemPoints, [0.011 * S, 0.008 * S, 0.006 * S], 6, 6, { profile: 'round' });
      const stem = makeMesh(`shroom_stem_${idx + 1}`, stemGeo, matMossBase);
      shroomGroup.add(stem);

      const cap = makeMesh(`shroom_cap_${idx + 1}`, capGeo, matCapGlow);
      cap.position.set(0, sh.stemLen * S, 0.024 * S);
      shroomGroup.add(cap);
    });
    capGeo.dispose();
  }

  addSocket('spore_emit', animGroup, [0, L.plinthH + L.peakH * 0.65, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_moss_body',
    type: 'capsule',
    axis: 'y',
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