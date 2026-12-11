// Asset: absolution_stone_water_basin | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Sculpted octagonal stone purification basin with stepped plinth, rear arch spout stele,
// antique brass nozzle, pouring water arc, asymmetric votive lantern, and wooden ladle.

export const meta = {
  id: 'absolution_stone_water_basin',
  name: 'Absolution Stone Water Basin',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'courtyard_landmark', 'water_source', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['basin', 'water', 'stone', 'fountain', 'courtyard', 'sanctuary', 'medieval', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepping stone approach facing +Z for characters or interaction prompts',
    tile_center: 'Center of the water surface inside the stone basin for floating petals or water VFX',
    top_stack: 'Top crown of the basin rim or stele for placing small offerings or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_sanctuary',
      options: ['limestone_sanctuary', 'mossy_granite', 'sandstone_cloister']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.05
    },
    hasSpoutStele: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternAndLadle: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Limestone Sanctuary Basin',
      values: { colorway: 'limestone_sanctuary', accentColor: '', basinRadius: 0.62, hasSpoutStele: true, hasLanternAndLadle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cloister Font',
      values: { colorway: 'mossy_granite', accentColor: '', basinRadius: 0.48, hasSpoutStele: false, hasLanternAndLadle: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sandstone Courtyard Basin',
      values: { colorway: 'sandstone_cloister', accentColor: '', basinRadius: 0.78, hasSpoutStele: true, hasLanternAndLadle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Votive Night Sanctuary',
      values: { colorway: 'limestone_sanctuary', accentColor: '#FF9E2C', basinRadius: 0.67, hasSpoutStele: true, hasLanternAndLadle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Garden Basin with Lantern',
      values: { colorway: 'mossy_granite', accentColor: '#00E5FF', basinRadius: 0.72, hasSpoutStele: false, hasLanternAndLadle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cloister_stone_lantern',
    'courtyard_stone_bench',
    'carved_archway_gate',
    'mossy_cobble_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_sanctuary', 'mossy_granite', 'sandstone_cloister'], 'limestone_sanctuary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.48, 0.78, 0.62);
  const hasSpoutStele = options.hasSpoutStele !== undefined ? Boolean(options.hasSpoutStele) : true;
  const hasLanternAndLadle = options.hasLanternAndLadle !== undefined ? Boolean(options.hasLanternAndLadle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasSpoutStele, hasLanternAndLadle, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    limestone_sanctuary: {
      stone: '#C6C0B4', trimStone: '#8E8A80', brass: '#CFA049', iron: '#3A414A',
      wood: '#8A5B36', water: '#3AA7B8', waterDeep: '#247B8C', moss: '#4E8C46', glow: '#FF9E2C'
    },
    mossy_granite: {
      stone: '#7E8690', trimStone: '#58606B', brass: '#B89146', iron: '#313740',
      wood: '#6E4726', water: '#3299A8', waterDeep: '#1E6D7A', moss: '#3E7A3C', glow: '#00E5FF'
    },
    sandstone_cloister: {
      stone: '#D6B78D', trimStone: '#A6865C', brass: '#D9A74A', iron: '#473D35',
      wood: '#7C4D2B', water: '#3FB3B5', waterDeep: '#24828A', moss: '#658F44', glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_sanctuary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBasin = basinRadius * S;
  const rPlinthBot = rBasin + 0.36 * S;
  const rPlinthTop = rBasin + 0.19 * S;
  const plinthBotH = 0.14 * S;
  const plinthTopH = 0.11 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const pedestalH = 0.50 * S;
  const bowlBotY = plinthTopY + pedestalH;
  const bowlH = 0.38 * S;
  const bowlTopY = bowlBotY + bowlH;
  const waterY = bowlTopY - 0.068 * S;
  const rWater = rBasin - 0.095 * S;
  const steleW = rBasin * 1.12;
  const steleH = 0.92 * S;
  const steleD = 0.18 * S;
  const steleZ = -(rBasin + 0.05 * S);
  const spoutY = bowlTopY + 0.25 * S;

  const L = strictLayout({
    S, rBasin, rPlinthBot, rPlinthTop, plinthBotH, plinthTopH, plinthTopY,
    pedestalH, bowlBotY, bowlH, bowlTopY, waterY, rWater,
    steleW, steleH, steleD, steleZ, spoutY,
    rPedBase: rBasin * 0.44,
    rPedWaist: rBasin * 0.27,
    rPedTop: rBasin * 0.42,
    rLantern: 0.088 * S,
    octApothem: rPlinthBot * Math.cos(Math.PI / 8)
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_basin_trim_stone', 'stone_mineral', {
    color: pal.trimStone, roughness: 0.84, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_basin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matMoss = makeMat('mat_basin_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02
  });
  const matWater = makeMat('mat_basin_water', 'glass_clear', {
    color: pal.water, roughness: 0.09, metalness: 0.14,
    clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: pal.waterDeep, emissiveIntensity: nightMode ? 0.28 : 0.06,
    dayEmissive: pal.waterDeep, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.28
  });
  const matWaterFoam = makeMat('mat_basin_foam', 'glass_clear', {
    color: '#DDF6FA', roughness: 0.14, metalness: 0.06,
    emissive: '#AEEAF5', emissiveIntensity: nightMode ? 0.35 : 0.08,
    dayEmissive: '#AEEAF5', dayEmissiveIntensity: 0.08,
    nightEmissive: '#AEEAF5', nightEmissiveIntensity: 0.35
  });
  const matGlow = makeMat('mat_basin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_sanctuary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_trim_stone) matByName.mat_basin_trim_stone.color.set(p.trimStone);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_basin_wood) matByName.mat_basin_wood.color.set(p.wood);
    if (matByName.mat_basin_moss) matByName.mat_basin_moss.color.set(p.moss);
    if (matByName.mat_basin_water) {
      matByName.mat_basin_water.color.set(p.water);
      setDayEmissive(matByName.mat_basin_water, p.waterDeep, 0.06);
      setNightEmissive(matByName.mat_basin_water, p.water, 0.28);
    }
    if (matByName.mat_basin_glow) {
      matByName.mat_basin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_basin_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_basin_glow, gHex, 1.48);
    }
  });

  // 1. Stepped Octagonal Stone Plinth & Front Approach Step
  const plinthBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthBotH * 0.72],
    [L.rPlinthBot - 0.028 * S, L.plinthBotH],
    [0, L.plinthBotH]
  ], 8, null, 38));
  const plinthBot = markNamedPart(makeMesh('basin_plinth_lower', plinthBotGeo, matTrimStone));
  plinthBot.rotation.y = Math.PI / 8;
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthBotH - 0.015 * S],
    [L.rPlinthTop, L.plinthBotH - 0.015 * S],
    [L.rPlinthTop, L.plinthTopY - 0.024 * S],
    [L.rPlinthTop - 0.024 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 38));
  const plinthTop = markNamedPart(makeMesh('basin_plinth_upper', plinthTopGeo, matStone));
  plinthTop.rotation.y = Math.PI / 8;
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBasin * 1.08, 0.088 * S, 0.30 * S, 0.020 * S, 2, 2.4));
  const frontStep = markNamedPart(makeMesh('basin_front_step', frontStepGeo, matStone));
  frontStep.position.set(0, 0.044 * S, L.octApothem + 0.095 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.11 * S, 0.022 * S, 2, 2.45, 0.86));
  const bollardDist = L.rPlinthBot - 0.11 * S;
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bollard = makeMesh(`plinth_corner_bollard_${i + 1}`, bollardGeo, matTrimStone);
    bollard.position.set(Math.cos(ang) * bollardDist, L.plinthBotH + 0.06 * S, Math.sin(ang) * bollardDist);
    bollard.rotation.y = -ang + (rand() - 0.5) * 0.05;
    animGroup.add(bollard);
  }
  bollardGeo.dispose();

  // 2. Sculpted Chalice Pedestal, Fluted Ribs & Antique Brass Collars
  const pedGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPedBase, L.plinthTopY - 0.02 * S],
    [L.rPedBase, L.plinthTopY + 0.055 * S],
    [L.rPedBase * 0.82, L.plinthTopY + 0.11 * S],
    [L.rPedWaist, L.plinthTopY + L.pedestalH * 0.44],
    [L.rPedWaist * 1.18, L.plinthTopY + L.pedestalH * 0.62],
    [L.rPedWaist * 1.02, L.plinthTopY + L.pedestalH * 0.74],
    [L.rPedTop, L.bowlBotY + 0.035 * S],
    [0, L.bowlBotY + 0.035 * S]
  ], 16, null, 42);
  const pedestal = markNamedPart(makeMesh('basin_pedestal', pedGeo, matStone));
  animGroup.add(pedestal);
  pedGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.pedestalH * 0.76, 0.075 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`pedestal_flute_rib_${i + 1}`, ribGeo, matTrimStone);
    const rRib = L.rPedWaist + 0.015 * S;
    rib.position.set(Math.sin(ang) * rRib, L.plinthTopY + L.pedestalH * 0.48, Math.cos(ang) * rRib);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  for (const [ci, cy, cr, ct] of [
    [1, L.plinthTopY + 0.068 * S, L.rPedBase * 0.92, 0.016 * S],
    [2, L.plinthTopY + L.pedestalH * 0.62, L.rPedWaist * 1.18, 0.015 * S]
  ]) {
    const collar = makeMesh(`pedestal_brass_collar_${ci}`, new THREE.TorusGeometry(cr, ct, 8, 22), matBrass);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, cy, 0);
    animGroup.add(collar);
  }

  // 3. Hollow Carved Stone Basin Bowl, Rim Bosses, Brass Inlay & Tranquil Water
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBotY],
    [L.rPedTop * 0.96, L.bowlBotY],
    [L.rBasin * 0.72, L.bowlBotY + L.bowlH * 0.22],
    [L.rBasin * 0.94, L.bowlBotY + L.bowlH * 0.60],
    [L.rBasin, L.bowlBotY + L.bowlH * 0.84],
    [L.rBasin * 0.98, L.bowlTopY],
    [L.rBasin - 0.088 * S, L.bowlTopY],
    [L.rBasin - 0.105 * S, L.bowlTopY - 0.032 * S],
    [L.rBasin * 0.66, L.bowlBotY + 0.14 * S],
    [L.rBasin * 0.42, L.bowlBotY + 0.105 * S],
    [0, L.bowlBotY + 0.10 * S]
  ], 24, null, 45);
  const bowlMesh = markNamedPart(makeMesh('basin_stone_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimBand = markNamedPart(makeMesh('basin_brass_rim_band', new THREE.TorusGeometry(L.rBasin - 0.004 * S, 0.016 * S, 8, 28), matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.bowlBotY + L.bowlH * 0.82, 0);
  animGroup.add(rimBand);

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.052 * S, 0.016 * S, 2, 2.4));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const boss = makeMesh(`basin_rim_boss_${i + 1}`, bossGeo, matTrimStone);
    const rBoss = L.rBasin - 0.012 * S;
    boss.position.set(Math.sin(ang) * rBoss, L.bowlBotY + L.bowlH * 0.72, Math.cos(ang) * rBoss);
    boss.rotation.y = ang;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.025 * S],
    [L.rWater, L.waterY - 0.025 * S],
    [L.rWater, L.waterY],
    [0, L.waterY]
  ], 24, null, 45);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const dropZ = hasSpoutStele ? -L.rBasin * 0.34 : 0;
  for (const [ri, rr] of [[1, 0.085 * S], [2, 0.165 * S], [3, 0.255 * S]]) {
    const ripple = makeMesh(`water_ripple_ring_${ri}`, new THREE.TorusGeometry(rr, 0.006 * S, 6, 20), matWaterFoam, false);
    ripple.rotation.x = Math.PI * 0.5;
    ripple.scale.set(1, 1, 0.45);
    ripple.position.set(0, L.waterY + 0.003 * S, dropZ);
    animGroup.add(ripple);
  }

  // 4. Carved Rear Arch Spout Stele, Brass Spout, Relief Medallions & Pouring Water Arc
  if (hasSpoutStele) {
    const hw = L.steleW * 0.5;
    const shoulderY = L.steleH * 0.68;
    const stelePts = [
      [-hw, 0],
      [hw, 0],
      [hw * 0.96, shoulderY],
      [hw * 0.74, L.steleH * 0.86],
      [hw * 0.38, L.steleH * 0.96],
      [0, L.steleH],
      [-hw * 0.38, L.steleH * 0.96],
      [-hw * 0.74, L.steleH * 0.86],
      [-hw * 0.96, shoulderY]
    ];
    const steleBaseY = L.plinthTopY - 0.02 * S;
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.022 * S, {
      axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('basin_spout_stele', steleGeo, matStone));
    steleMesh.position.set(0, steleBaseY, L.steleZ);
    animGroup.add(steleMesh);
    steleGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW * 0.44, L.steleH * 0.62, 0.16 * S, 0.024 * S, 2, 2.45, 0.84));
    const buttress = markNamedPart(makeMesh('stele_rear_buttress', buttressGeo, matTrimStone));
    buttress.position.set(0, steleBaseY + L.steleH * 0.31, L.steleZ - L.steleD * 0.5 - 0.055 * S);
    animGroup.add(buttress);
    buttressGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.048 * S, 0.045 * S],
      [0.064 * S, 0.105 * S],
      [0.032 * S, 0.165 * S],
      [0, 0.195 * S]
    ], 12, null, 38);
    const finial = makeMesh('stele_crown_finial', finialGeo, matBrass);
    finial.position.set(0, steleBaseY + L.steleH - 0.015 * S, L.steleZ);
    animGroup.add(finial);
    finialGeo.dispose();

    const rosetteGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.095 * S, 0.022 * S],
      [0.062 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 12, null, 35);
    const rosette = makeMesh('spout_brass_rosette', rosetteGeo, matBrass);
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(0, L.spoutY, L.steleZ + L.steleD * 0.5 - 0.008 * S);
    animGroup.add(rosette);
    rosetteGeo.dispose();

    const spoutStartZ = L.steleZ + L.steleD * 0.5 + 0.01 * S;
    const spoutTipZ = dropZ - 0.045 * S;
    const spoutTipY = L.spoutY - 0.045 * S;
    const spoutGeo = makeTaperedTube([
      [0, L.spoutY, spoutStartZ],
      [0, L.spoutY + 0.015 * S, spoutStartZ + (spoutTipZ - spoutStartZ) * 0.45],
      [0, L.spoutY - 0.008 * S, spoutStartZ + (spoutTipZ - spoutStartZ) * 0.82],
      [0, spoutTipY, spoutTipZ]
    ], [0.042 * S, 0.034 * S, 0.028 * S, 0.024 * S], 12, 10, { capEnds: true });
    const spoutMesh = markNamedPart(makeMesh('basin_brass_spout', spoutGeo, matBrass));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const streamGeo = makeTaperedTube([
      [0, spoutTipY + 0.012 * S, spoutTipZ - 0.012 * S],
      [0, spoutTipY - 0.04 * S, dropZ - 0.015 * S],
      [0, L.waterY + (spoutTipY - L.waterY) * 0.42, dropZ],
      [0, L.waterY - 0.018 * S, dropZ]
    ], [0.016 * S, 0.014 * S, 0.012 * S, 0.020 * S], 12, 8, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('water_pour_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const splashGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.25, seed: 11 });
    const splashMesh = makeMesh('water_splash_crown', splashGeo, matWaterFoam, false);
    splashMesh.position.set(0, L.waterY + 0.008 * S, dropZ);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    const medallionMat = makeCanvasDecal('mat_stele_medallion', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.trimStone, primaryColor: pal.brass, accentColor: pal.water
      });
    }, { width: 512, height: 512, roughness: 0.46, metalness: 0.20, clipCircle: true });

    mountSurfaceDecal('stele_front_medallion', steleMesh, medallionMat, [0.24 * S, 0.24 * S], {
      face: '+z', shape: 'circle', offsetUV: [0, 0.24 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('stele_back_medallion', steleMesh, medallionMat, [0.20 * S, 0.20 * S], {
      face: '-z', shape: 'circle', offsetUV: [0, 0.22 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Hero Asymmetry: Left Votive Brass Lantern Post & Right Resting Wooden Ladle
  if (hasLanternAndLadle) {
    const lx = -(L.rBasin + 0.17 * S);
    const lz = 0.20 * S;
    const postTopY = L.bowlTopY + 0.36 * S;
    const hookTipX = lx + 0.18 * S;
    const lanternHangY = postTopY - 0.14 * S;

    const postBase = makeMesh('lantern_post_socket', makeRoundedBox(0.11 * S, 0.065 * S, 0.11 * S, 0.018 * S, 1, 2.5), matIron);
    postBase.position.set(lx, L.plinthBotH + 0.022 * S, lz);
    animGroup.add(postBase);

    makeStrutBetween('lantern_post_shaft', [lx, L.plinthBotH + 0.03 * S, lz], [lx, postTopY, lz], [0.024 * S, 0.018 * S], matIron, {
      parent: animGroup, embed: 0.02 * S
    });
    makeStrutBetween('lantern_hook_arm', [lx, postTopY - 0.015 * S, lz], [hookTipX, postTopY, lz], [0.016 * S, 0.013 * S], matIron, {
      parent: animGroup, embed: 0.018 * S
    });
    makeStrutBetween('lantern_hook_brace', [lx, postTopY - 0.16 * S, lz], [lx + 0.11 * S, postTopY - 0.01 * S, lz], 0.011 * S, matIron, {
      parent: animGroup, embed: 0.015 * S
    });
    makeStrutBetween('lantern_hang_chain', [hookTipX, postTopY, lz], [hookTipX, lanternHangY + 0.065 * S, lz], 0.009 * S, matBrass, {
      parent: animGroup, embed: 0.014 * S
    });

    const lantCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.16, 0],
      [L.rLantern * 0.72, 0.055 * S],
      [0.022 * S, 0.088 * S],
      [0, 0.095 * S]
    ], 8, null, 35);
    const lantCap = markNamedPart(makeMesh('votive_lantern_cap', lantCapGeo, matBrass));
    lantCap.position.set(hookTipX, lanternHangY, lz);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
      [0, -0.145 * S],
      [L.rLantern * 0.78, -0.145 * S],
      [L.rLantern * 0.84, -0.072 * S],
      [L.rLantern * 0.78, 0.006 * S],
      [0, 0.006 * S]
    ], 8, null, 35);
    const lantCore = markNamedPart(makeMesh('votive_lantern_glow', lantCoreGeo, matGlow, false));
    lantCore.position.set(hookTipX, lanternHangY, lz);
    animGroup.add(lantCore);
    lantCoreGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, -0.185 * S],
      [L.rLantern * 0.48, -0.185 * S],
      [L.rLantern * 1.04, -0.145 * S],
      [0, -0.135 * S]
    ], 8, null, 35);
    const lantBase = makeMesh('votive_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(hookTipX, lanternHangY, lz);
    animGroup.add(lantBase);
    lantBaseGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const mang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
      const mx = hookTipX + Math.cos(mang) * L.rLantern * 0.86;
      const mz = lz + Math.sin(mang) * L.rLantern * 0.86;
      makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, lanternHangY - 0.145 * S, mz], [mx, lanternHangY + 0.005 * S, mz], 0.008 * S, matIron, {
        parent: animGroup, embed: 0.010 * S
      });
    }

    // Carved Wooden & Brass Ceremonial Ladle resting on right basin rim
    const ladleCupX = L.rBasin * 0.62;
    const ladleCupZ = 0.08 * S;
    const ladleCupY = L.bowlTopY + 0.008 * S;
    const ladleCupGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.082 * S, 0.048 * S],
      [0.080 * S, 0.095 * S],
      [0.066 * S, 0.095 * S],
      [0.062 * S, 0.022 * S],
      [0, 0.020 * S]
    ], 14, null, 38);
    const ladleCup = markNamedPart(makeMesh('ablution_ladle_cup', ladleCupGeo, matWood));
    ladleCup.position.set(ladleCupX, ladleCupY, ladleCupZ);
    ladleCup.rotation.set(0.06, -0.32, -0.08);
    animGroup.add(ladleCup);
    ladleCupGeo.dispose();

    const ladleBand = makeMesh('ablution_ladle_band', new THREE.TorusGeometry(0.080 * S, 0.007 * S, 6, 16), matBrass);
    ladleBand.rotation.x = Math.PI * 0.5;
    ladleBand.position.set(ladleCupX, ladleCupY + 0.062 * S, ladleCupZ);
    animGroup.add(ladleBand);

    const ladleHandleGeo = makeTaperedTube([
      [ladleCupX + 0.06 * S, ladleCupY + 0.055 * S, ladleCupZ + 0.02 * S],
      [L.rBasin + 0.03 * S, L.bowlTopY + 0.032 * S, ladleCupZ + 0.08 * S],
      [L.rBasin + 0.19 * S, L.bowlTopY + 0.012 * S, ladleCupZ + 0.15 * S]
    ], [0.015 * S, 0.013 * S, 0.011 * S], 10, 8, { capEnds: true });
    const ladleHandle = makeMesh('ablution_ladle_handle', ladleHandleGeo, matWood);
    animGroup.add(ladleHandle);
    ladleHandleGeo.dispose();
  }

  // 6. Grounded Plinth Moss Tufts & River Pebbles (Diorama Storytelling)
  const mossGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.15, seed: 23 });
  for (const [mi, mx, my, mz, ms] of [
    [1, -(L.rPlinthTop - 0.05 * S), L.plinthBotH + 0.015 * S, L.rPlinthTop * 0.56, 1.05],
    [2, L.rPlinthTop * 0.72, L.plinthBotH + 0.015 * S, -L.rPlinthTop * 0.48, 0.92],
    [3, -L.rBasin * 0.58, 0.025 * S, L.octApothem + 0.06 * S, 0.85]
  ]) {
    const moss = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.setScalar(ms);
    moss.rotation.y = rand() * Math.PI;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 37 });
  for (const [pi, px, py, pz, ps] of [
    [1, L.rPlinthTop + 0.05 * S, L.plinthBotH + 0.022 * S, 0.24 * S, 1.10],
    [2, L.rPlinthTop + 0.08 * S, L.plinthBotH + 0.018 * S, 0.12 * S, 0.82],
    [3, L.rBasin * 0.62, 0.026 * S, L.octApothem + 0.05 * S, 0.95]
  ]) {
    const pebble = makeMesh(`river_pebble_${pi}`, pebbleGeo, matTrimStone);
    pebble.position.set(px, py, pz);
    pebble.scale.setScalar(ps);
    pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0.088 * S, L.octApothem + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.waterY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasSpoutStele ? (L.plinthTopY + L.steleH + 0.16 * S) : (L.bowlTopY + 0.01 * S), hasSpoutStele ? L.steleZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_basin_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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