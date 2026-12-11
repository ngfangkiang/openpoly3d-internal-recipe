// Asset: alien_ghost_cap | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Description: A bioluminescent alien mushroom, nicknamed the "Ghost Cap".
// It features a soft, glowing, layered cap with emitting spores and smaller companion shroomlets at its base.

export const meta = {
  id: 'alien_ghost_cap',
  name: 'Ghost Cap Mushroom',
  pack: 'alien_exoplanet',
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
  affordances: ['placeable_floor', 'bioluminescent_source', 'harvestable_organics'],
  sceneTags: ['alien', 'exoplanet', 'mushroom', 'flora', 'glowing', 'nature'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    spore_release_vfx: 'Top center of the main cap for releasing glowing spore particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_ghost',
      options: ['neon_ghost', 'crimson_veil', 'toxic_spore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mushroomHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    capSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    hasCompanionShroomlets: {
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ghost Cap Normal',
      values: { colorway: 'neon_ghost', accentColor: '', mushroomHeight: 0.85, capSpread: 0.75, hasCompanionShroomlets: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Diminutive Pale Shroom',
      values: { colorway: 'neon_ghost', accentColor: '', mushroomHeight: 0.65, capSpread: 0.55, hasCompanionShroomlets: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bioluminescent Canopy',
      values: { colorway: 'toxic_spore', accentColor: '', mushroomHeight: 1.15, capSpread: 0.95, hasCompanionShroomlets: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Spore Overload',
      values: { colorway: 'neon_ghost', accentColor: '#00E5FF', mushroomHeight: 0.90, capSpread: 0.80, hasCompanionShroomlets: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Veil Giant',
      values: { colorway: 'crimson_veil', accentColor: '#FF3B6B', mushroomHeight: 1.05, capSpread: 0.85, hasCompanionShroomlets: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'alien_glowing_fern',
    'alien_crystal_cluster',
    'exoplanet_soil_plinth',
    'bioluminescent_spores_vfx'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_ghost', 'crimson_veil', 'toxic_spore'], 'neon_ghost');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mushroomHeight = clamp(options.mushroomHeight, 0.65, 1.15, 0.85);
  const capSpread = clamp(options.capSpread, 0.55, 0.95, 0.75);
  const hasCompanionShroomlets = options.hasCompanionShroomlets !== undefined ? Boolean(options.hasCompanionShroomlets) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, mushroomHeight, capSpread, hasCompanionShroomlets, nightMode, scale: scaleVal
  });

  const PALETTES = {
    neon_ghost:   { stem: '#E1F5FE', cap: '#1565C0', gill: '#4FC3F7', emissive: '#00E5FF', soil: '#263238' },
    crimson_veil: { stem: '#FCE4EC', cap: '#C2185B', gill: '#F48FB1', emissive: '#FF2A6D', soil: '#211018' },
    toxic_spore:  { stem: '#F1F8E9', cap: '#33691E', gill: '#9CCC65', emissive: '#AEEA00', soil: '#1B2E10' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_ghost;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const plinthW = 0.80 * S;
  const plinthH = 0.08 * S;
  const plinthD = 0.80 * S;
  const mStemH = mushroomHeight * 0.55 * S;
  const mCapR = capSpread * 0.50 * S;
  const mCapH = mushroomHeight * 0.40 * S;
  const L = strictLayout({ S, plinthW, plinthH, plinthD, mStemH, mCapR, mCapH });

  const matSoil = makeMat('mat_shroom_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.04 });
  const matStem = makeMat('mat_shroom_stem', 'organic_skin', { color: pal.stem, roughness: 0.45, metalness: 0.06 });
  const matCap = makeMat('mat_shroom_cap', 'organic_skin', { color: pal.cap, roughness: 0.35, metalness: 0.08 });
  const matGills = makeMat('mat_shroom_gills', 'emissive_core', {
    color: pal.gill, roughness: 0.40, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_ghost;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_shroom_soil) matByName.mat_shroom_soil.color.set(p.soil);
    if (matByName.mat_shroom_stem) matByName.mat_shroom_stem.color.set(p.stem);
    if (matByName.mat_shroom_cap) matByName.mat_shroom_cap.color.set(p.cap);
    if (matByName.mat_shroom_gills) {
      matByName.mat_shroom_gills.color.set(p.gill);
      setDayEmissive(matByName.mat_shroom_gills, gHex, 0.25);
      setNightEmissive(matByName.mat_shroom_gills, gHex, 1.65);
    }
  });

  const soilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 1, 3.2));
  const soilMesh = markNamedPart(makeMesh('shroom_soil_plinth', soilGeo, matSoil));
  soilMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const stemPoints = [
    [0.0, 0.0],
    [0.12 * S, 0.0],
    [0.10 * S, L.mStemH * 0.25],
    [0.065 * S, L.mStemH * 0.65],
    [0.05 * S, L.mStemH],
    [0.0, L.mStemH]
  ];
  const stemGeo = makeLatheProfile(stemPoints, 16);
  const mainStem = markNamedPart(makeMesh('shroom_main_stem', stemGeo, matStem));
  mainStem.position.set(0, L.plinthH * 0.9, 0);
  animGroup.add(mainStem);
  stemGeo.dispose();

  const capPivot = markNamedPart(makeOffsetGroup(animGroup, 'main_cap_pivot', {
    pos: [0, L.plinthH * 0.9 + L.mStemH - 0.02 * S, 0]
  }));

  const capPoints = [
    [0.0, L.mCapH],
    [L.mCapR * 0.35, L.mCapH * 0.92],
    [L.mCapR * 0.72, L.mCapH * 0.68],
    [L.mCapR, L.mCapH * 0.15],
    [L.mCapR * 0.92, 0.0],
    [0.0, 0.0]
  ];
  const capGeo = makeLatheProfile(capPoints, 24);
  const capMesh = markNamedPart(makeMesh('shroom_main_cap', capGeo, matCap));
  capMesh.position.set(0, 0, 0);
  capPivot.add(capMesh);
  capGeo.dispose();

  const gillsPoints = [
    [0.0, 0.0],
    [L.mCapR * 0.88, 0.0],
    [L.mCapR * 0.68, L.mCapH * 0.40],
    [0.0, L.mCapH * 0.42],
    [0.0, 0.0]
  ];
  const gillsGeo = makeLatheProfile(gillsPoints, 16);
  const gillsMesh = markNamedPart(makeMesh('shroom_main_gills', gillsGeo, matGills));
  gillsMesh.position.set(0, -0.015 * S, 0);
  capPivot.add(gillsMesh);
  gillsGeo.dispose();

  const sporeGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const spore = makeMesh(`shroom_spore_bead_${i}`, sporeGeo, matGills, false);
    const angle = (i / 6) * Math.PI * 2;
    const rDist = L.mCapR * 0.80;
    spore.position.set(Math.cos(angle) * rDist, -0.02 * S, Math.sin(angle) * rDist);
    capPivot.add(spore);
  }
  sporeGeo.dispose();

  if (hasCompanionShroomlets) {
    const shroomletStemPoints = [
      [0.0, 0.0],
      [0.04 * S, 0.0],
      [0.025 * S, 0.14 * S],
      [0.0, 0.14 * S]
    ];
    const sStemGeo = makeLatheProfile(shroomletStemPoints, 8);

    const shroomletCapPoints = [
      [0.0, 0.08 * S],
      [0.09 * S, 0.05 * S],
      [0.10 * S, 0.0],
      [0.0, 0.0]
    ];
    const sCapGeo = makeLatheProfile(shroomletCapPoints, 12);

    const offsets = [
      { id: 1, pos: [-0.18, 0.12], rot: [0.15, 0.0, 0.25], scale: 0.85 },
      { id: 2, pos: [0.16, -0.14], rot: [-0.20, 0.0, -0.15], scale: 0.65 }
    ];

    offsets.forEach(cfg => {
      const shroomletGroup = makeOffsetGroup(animGroup, `shroomlet_group_${cfg.id}`, {
        pos: [cfg.pos[0] * S, L.plinthH * 0.9, cfg.pos[1] * S],
        rot: cfg.rot
      });
      shroomletGroup.scale.setScalar(cfg.scale);

      const stem = makeMesh(`shroomlet_stem_${cfg.id}`, sStemGeo, matStem);
      shroomletGroup.add(stem);

      const cap = makeMesh(`shroomlet_cap_${cfg.id}`, sCapGeo, matCap);
      cap.position.set(0, 0.13 * S, 0);
      shroomletGroup.add(cap);
    });

    sStemGeo.dispose();
    sCapGeo.dispose();
  }

  addSocket('spore_release_vfx', capPivot, [0, L.mCapH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_shroom_base',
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