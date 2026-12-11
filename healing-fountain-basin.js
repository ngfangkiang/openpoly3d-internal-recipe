// Asset: healing_fountain_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'healing_fountain_basin',
  name: 'Healing Fountain Basin',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'healing_station', 'emissive_landmark', 'customizable_colorway'],
  sceneTags: ['dungeon', 'fountain', 'healing', 'basin', 'shrine', 'fantasy', 'water', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the healing water pool for status aura VFX or floating relics',
    top_stack: 'Apex above the healing crystal for overhead blessing VFX',
    front_entry: 'Front floor interaction spot facing the carved healing crest'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sanctuary_marble',
      options: ['sanctuary_marble', 'mossy_ruin', 'obsidian_arcane']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.88,
      step: 0.04
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    spoutCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 2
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
      label: 'Sanctuary Healing Fountain',
      values: { colorway: 'sanctuary_marble', accentColor: '', basinRadius: 0.68, hasUpperTier: true, spoutCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Mossy Shrine Basin',
      values: { colorway: 'mossy_ruin', accentColor: '', basinRadius: 0.52, hasUpperTier: false, spoutCount: 2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Fountain',
      values: { colorway: 'sanctuary_marble', accentColor: '#3FB950', basinRadius: 0.88, hasUpperTier: true, spoutCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Arcane Font',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', basinRadius: 0.72, hasUpperTier: true, spoutCount: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Spout Ruin Basin',
      values: { colorway: 'mossy_ruin', accentColor: '#FF9E2C', basinRadius: 0.64, hasUpperTier: true, spoutCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_mana_crystal_pillar',
    'stone_sanctuary_brazier',
    'mossy_healing_shrine_tablet',
    'alchemist_health_potion_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sanctuary_marble', 'mossy_ruin', 'obsidian_arcane'], 'sanctuary_marble');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.52, 0.88, 0.68);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const spoutCount = clampInt(options.spoutCount, 2, 4, 4) >= 4 ? 4 : 2;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasUpperTier, spoutCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sanctuary_marble: {
      stone: '#C6CBD4',
      trimStone: '#959EAD',
      brass: '#D4A24C',
      iron: '#48505C',
      moss: '#4E9A51',
      water: '#4AD8E8',
      core: '#00E5FF'
    },
    mossy_ruin: {
      stone: '#7C858C',
      trimStone: '#5B646B',
      brass: '#B68A48',
      iron: '#3A414A',
      moss: '#3E8A45',
      water: '#3CC9A8',
      core: '#4AF2A1'
    },
    obsidian_arcane: {
      stone: '#3D4252',
      trimStone: '#5B6278',
      brass: '#C99646',
      iron: '#262A34',
      moss: '#386C6A',
      water: '#528BFF',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sanctuary_marble;
  const coreHex = resolveHex(accentColor, pal.core);
  const waterHex = resolveHex(accentColor, pal.water);

  const S = scaleVal;
  const rBasin = basinRadius * S;
  const rPlinth = rBasin * 1.16;
  const rPlinthTop = rBasin * 0.92;
  const plinthH = 0.14 * S;
  const stepH = 0.08 * S;
  const plinthTopY = plinthH + stepH;
  const rPedestal = rBasin * 0.36;
  const pedestalH = 0.44 * S;
  const basinBotY = plinthTopY + pedestalH - 0.04 * S;
  const basinH = 0.32 * S;
  const basinRimY = basinBotY + basinH;
  const waterY = basinRimY - 0.065 * S;
  const rInnerBasin = rBasin * 0.80;
  const spireBaseY = basinBotY + 0.08 * S;
  const spireH = (hasUpperTier ? 0.62 : 0.34) * S;
  const spireTopY = spireBaseY + spireH;
  const rUpper = rBasin * 0.42;
  const upperRimY = spireTopY + 0.11 * S;
  const upperWaterY = upperRimY - 0.028 * S;
  const coreY = (hasUpperTier ? upperRimY + 0.24 * S : spireTopY + 0.22 * S);
  const crystalH = 0.28 * S;
  const rCrystal = 0.085 * S;

  const L = strictLayout({
    S, rBasin, rPlinth, rPlinthTop, plinthH, stepH, plinthTopY,
    rPedestal, pedestalH, basinBotY, basinH, basinRimY, waterY, rInnerBasin,
    spireBaseY, spireH, spireTopY, rUpper, upperRimY, upperWaterY,
    coreY, crystalH, rCrystal, hasUpperTier, spoutCount
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_fountain_stone_trim', 'secondary_trim', {
    color: pal.trimStone,
    roughness: 0.80,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_fountain_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matMoss = makeMat('mat_fountain_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.0
  });
  const matWater = makeMat('mat_healing_water', 'glass_clear', {
    color: waterHex,
    roughness: 0.10,
    metalness: 0.14,
    emissive: waterHex,
    emissiveIntensity: nightMode ? 0.38 : 0.10,
    dayEmissive: waterHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: waterHex,
    nightEmissiveIntensity: 0.38
  });
  const matCrystal = makeMat('mat_healing_crystal', 'emissive_core', {
    color: coreHex,
    roughness: 0.10,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matWater, { scrollUV: [0.0, -0.05] });
  registerMaterialEffect(matCrystal, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sanctuary_marble;
    const cHex = rHex(applied.accentColor, p.core);
    const wHex = rHex(applied.accentColor, p.water);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_stone_trim) matByName.mat_fountain_stone_trim.color.set(p.trimStone);
    if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
    if (matByName.mat_fountain_iron) matByName.mat_fountain_iron.color.set(p.iron);
    if (matByName.mat_fountain_moss) matByName.mat_fountain_moss.color.set(p.moss);
    if (matByName.mat_healing_water) {
      matByName.mat_healing_water.color.set(wHex);
      setDayEmissive(matByName.mat_healing_water, wHex, 0.10);
      setNightEmissive(matByName.mat_healing_water, wHex, 0.38);
    }
    if (matByName.mat_healing_crystal) {
      matByName.mat_healing_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_healing_crystal, cHex, 0.28);
      setNightEmissive(matByName.mat_healing_crystal, cHex, 1.45);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Watertight Lathe + Faceted Edge Highlight)
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.78],
    [L.rPlinth * 0.94, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthLowerMesh = markNamedPart(makeMesh('fountain_plinth_lower', plinthLowerGeo, matStone));
  plinthLowerMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthLowerMesh);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rPlinthTop, L.plinthH - 0.012 * S],
    [L.rPlinthTop, L.plinthTopY - 0.018 * S],
    [L.rPlinthTop * 0.94, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinthUpperMesh = markNamedPart(makeMesh('fountain_plinth_upper', plinthUpperGeo, matTrimStone));
  plinthUpperMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthUpperMesh);
  plinthUpperGeo.dispose();

  // 4 Corner Stone Bollards with Brass Cap Studs
  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.14 * S, 0.018 * S, 2, 2.5, 0.88));
  const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.095 * S, 0.010 * S, 2, 2.4));
  const studGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  const rBollardPos = L.rPlinth * 0.84;
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * (Math.PI * 0.5);
    const bx = Math.cos(ang) * rBollardPos;
    const bz = Math.sin(ang) * rBollardPos;

    const bollard = makeMesh(`plinth_bollard_${i + 1}`, bollardGeo, matTrimStone);
    bollard.position.set(bx, L.plinthH + 0.095 * S, bz);
    bollard.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(bollard);

    const cap = makeMesh(`plinth_bollard_cap_${i + 1}`, bollardCapGeo, matBrass);
    cap.position.set(bx, L.plinthH + 0.222 * S, bz);
    cap.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(cap);

    const stud = makeMesh(`plinth_bollard_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(bx, L.plinthH + 0.245 * S, bz);
    animGroup.add(stud);
  }
  bollardGeo.dispose();
  bollardCapGeo.dispose();
  studGeo.dispose();

  // 2. Sculpted Central Pedestal Column + 4 Arched Buttress Ribs
  const pedestalGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rPedestal * 1.24, L.plinthTopY - 0.02 * S],
    [L.rPedestal * 1.18, L.plinthTopY + 0.05 * S],
    [L.rPedestal * 0.90, L.plinthTopY + 0.12 * S],
    [L.rPedestal * 0.82, L.plinthTopY + L.pedestalH * 0.52],
    [L.rPedestal * 0.96, L.plinthTopY + L.pedestalH * 0.82],
    [L.rPedestal * 1.32, L.basinBotY + 0.04 * S],
    [0, L.basinBotY + 0.04 * S]
  ], 16);
  const pedestalMesh = markNamedPart(makeMesh('fountain_pedestal', pedestalGeo, matStone));
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const pedCollarGeo = makeLatheProfile([
    [0, L.plinthTopY + L.pedestalH * 0.44],
    [L.rPedestal * 0.96, L.plinthTopY + L.pedestalH * 0.44],
    [L.rPedestal * 1.04, L.plinthTopY + L.pedestalH * 0.50],
    [L.rPedestal * 0.96, L.plinthTopY + L.pedestalH * 0.56],
    [0, L.plinthTopY + L.pedestalH * 0.56]
  ], 16);
  const pedCollar = makeMesh('fountain_pedestal_collar', pedCollarGeo, matBrass);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const ribPts = [
      [Math.cos(ang) * (L.rPedestal * 1.38), L.plinthTopY - 0.015 * S, Math.sin(ang) * (L.rPedestal * 1.38)],
      [Math.cos(ang) * (L.rPedestal * 1.28), L.plinthTopY + L.pedestalH * 0.46, Math.sin(ang) * (L.rPedestal * 1.28)],
      [Math.cos(ang) * (L.rBasin * 0.66), L.basinBotY + 0.07 * S, Math.sin(ang) * (L.rBasin * 0.66)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.052 * S, 0.042 * S, 0.046 * S], 10, 6, { profile: 'rect', aspect: 1.3 });
    const rib = makeMesh(`pedestal_buttress_${i + 1}`, ribGeo, matTrimStone);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // 3. Watertight Hollow Main Healing Basin Bowl
  const basinGeo = makeLatheProfile([
    [0, L.basinBotY],
    [L.rBasin * 0.46, L.basinBotY],
    [L.rBasin * 0.78, L.basinBotY + L.basinH * 0.24],
    [L.rBasin * 0.96, L.basinBotY + L.basinH * 0.62],
    [L.rBasin * 1.03, L.basinRimY - 0.045 * S],
    [L.rBasin * 1.02, L.basinRimY],
    [L.rInnerBasin + 0.03 * S, L.basinRimY],
    [L.rInnerBasin, L.basinRimY - 0.025 * S],
    [L.rInnerBasin * 0.92, L.basinBotY + 0.10 * S],
    [L.rInnerBasin * 0.56, L.basinBotY + 0.065 * S],
    [0, L.basinBotY + 0.065 * S]
  ], 24);
  const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Chunky Brass Rim Trim Ring + 8 Rim Clasps
  const rimBandGeo = new THREE.TorusGeometry(L.rBasin * 1.015, 0.022 * S, 8, 24);
  const rimBand = markNamedPart(makeMesh('fountain_rim_band', rimBandGeo, matBrass));
  rimBand.rotation.x = Math.PI * 0.5;
  rimBand.position.set(0, L.basinRimY - 0.038 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.095 * S, 0.055 * S, 0.010 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = i * (Math.PI * 0.25);
    const cx = Math.cos(ang) * (L.rBasin * 1.005);
    const cz = Math.sin(ang) * (L.rBasin * 1.005);
    const clasp = makeMesh(`basin_rim_clasp_${i + 1}`, claspGeo, matBrass);
    clasp.position.set(cx, L.basinRimY - 0.034 * S, cz);
    clasp.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(clasp);

    const rivet = makeMesh(`basin_rim_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(Math.cos(ang) * (L.rBasin * 1.036), L.basinRimY - 0.036 * S, Math.sin(ang) * (L.rBasin * 1.036));
    animGroup.add(rivet);
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  // Front (+Z) & Back (-Z) Carved Crest Medallion Tablets + 256px Circular Rune Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.12 * S, 0.11 * S],
    [0.12 * S, 0.11 * S],
    [0.10 * S, -0.09 * S],
    [0, -0.14 * S],
    [-0.10 * S, -0.09 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));

  const frontPlaque = markNamedPart(makeMesh('fountain_front_plaque', plaqueGeo, matTrimStone));
  frontPlaque.position.set(0, L.basinBotY + L.basinH * 0.52, L.rBasin * 0.985);
  animGroup.add(frontPlaque);

  const backPlaque = makeMesh('fountain_back_plaque', plaqueGeo, matTrimStone);
  backPlaque.position.set(0, L.basinBotY + L.basinH * 0.52, -L.rBasin * 0.985);
  backPlaque.rotation.y = Math.PI;
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_healing_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3442';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w * 0.43, h * 0.24, w * 0.14, h * 0.52);
    ctx2d.fillRect(w * 0.24, h * 0.43, w * 0.52, h * 0.14);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  mountSurfaceDecal('fountain_front_rune_decal', frontPlaque, matRuneDecal, [0.15 * S, 0.15 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('fountain_back_rune_decal', backPlaque, matRuneDecal, [0.15 * S, 0.15 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sculpted Healing Water Pool with Concentric Ripples
  const waterGeo = makeLatheProfile([
    [0, L.waterY - 0.03 * S],
    [L.rInnerBasin * 0.985, L.waterY - 0.03 * S],
    [L.rInnerBasin * 0.985, L.waterY],
    [L.rInnerBasin * 0.78, L.waterY + 0.006 * S],
    [L.rInnerBasin * 0.56, L.waterY - 0.004 * S],
    [L.rInnerBasin * 0.36, L.waterY + 0.008 * S],
    [0, L.waterY + 0.003 * S]
  ], 24);
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 5. Central Spire Column + Optional Upper Overflow Tier & Water Arcs
  const spireColGeo = makeLatheProfile([
    [0, L.spireBaseY - 0.02 * S],
    [L.rPedestal * 0.82, L.spireBaseY - 0.02 * S],
    [L.rPedestal * 0.64, L.waterY + 0.04 * S],
    [L.rPedestal * 0.44, L.spireBaseY + L.spireH * 0.52],
    [L.rPedestal * 0.52, L.spireTopY - 0.06 * S],
    [L.rPedestal * 0.72, L.spireTopY],
    [0, L.spireTopY]
  ], 16);
  const spireColMesh = markNamedPart(makeMesh('fountain_spire_column', spireColGeo, matStone));
  animGroup.add(spireColMesh);
  spireColGeo.dispose();

  const spireRingGeo = new THREE.TorusGeometry(L.rPedestal * 0.50, 0.022 * S, 8, 16);
  const spireRing = makeMesh('fountain_spire_ring', spireRingGeo, matBrass);
  spireRing.rotation.x = Math.PI * 0.5;
  spireRing.position.set(0, L.spireBaseY + L.spireH * 0.52, 0);
  animGroup.add(spireRing);
  spireRingGeo.dispose();

  if (L.hasUpperTier) {
    const upperBowlGeo = makeLatheProfile([
      [0, L.spireTopY - 0.02 * S],
      [L.rUpper * 0.48, L.spireTopY - 0.02 * S],
      [L.rUpper * 0.92, L.spireTopY + 0.05 * S],
      [L.rUpper * 1.04, L.upperRimY - 0.015 * S],
      [L.rUpper * 0.98, L.upperRimY],
      [L.rUpper * 0.80, L.upperRimY],
      [L.rUpper * 0.74, L.spireTopY + 0.025 * S],
      [0, L.spireTopY + 0.025 * S]
    ], 20);
    const upperBowl = markNamedPart(makeMesh('fountain_upper_basin', upperBowlGeo, matStone));
    animGroup.add(upperBowl);
    upperBowlGeo.dispose();

    const upperWaterGeo = makeLatheProfile([
      [0, L.upperWaterY - 0.015 * S],
      [L.rUpper * 0.78, L.upperWaterY - 0.015 * S],
      [L.rUpper * 0.78, L.upperWaterY],
      [L.rUpper * 0.40, L.upperWaterY + 0.005 * S],
      [0, L.upperWaterY + 0.002 * S]
    ], 18);
    const upperWater = makeMesh('fountain_upper_water', upperWaterGeo, matWater, false);
    animGroup.add(upperWater);
    upperWaterGeo.dispose();

    const upperBrassRim = makeMesh('fountain_upper_rim_band', new THREE.TorusGeometry(L.rUpper * 1.01, 0.016 * S, 8, 20), matBrass);
    upperBrassRim.rotation.x = Math.PI * 0.5;
    upperBrassRim.position.set(0, L.upperRimY - 0.018 * S, 0);
    animGroup.add(upperBrassRim);
  }

  // Radial Brass Water Spouts + Flowing Parabolic Water Arcs
  const spoutY = L.hasUpperTier ? L.upperRimY - 0.032 * S : L.spireTopY - 0.06 * S;
  const rSpoutStart = L.hasUpperTier ? L.rUpper * 0.86 : L.rPedestal * 0.42;
  const rSpoutEnd = L.hasUpperTier ? L.rUpper * 1.24 : L.rPedestal * 0.92;
  const rWaterSplash = L.rInnerBasin * 0.66;

  for (let i = 0; i < L.spoutCount; i++) {
    const ang = (L.spoutCount === 2 ? i * Math.PI : i * (Math.PI * 0.5)) + (L.spoutCount === 2 ? 0 : Math.PI * 0.25);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);

    const spoutPts = [
      [cosA * rSpoutStart, spoutY, sinA * rSpoutStart],
      [cosA * ((rSpoutStart + rSpoutEnd) * 0.5), spoutY + 0.015 * S, sinA * ((rSpoutStart + rSpoutEnd) * 0.5)],
      [cosA * rSpoutEnd, spoutY - 0.018 * S, sinA * rSpoutEnd]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.034 * S, 0.026 * S, 0.022 * S], 8, 8);
    const spoutMesh = makeMesh(`fountain_spout_${i + 1}`, spoutGeo, matBrass);
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const arcPts = [
      [cosA * (rSpoutEnd - 0.01 * S), spoutY - 0.022 * S, sinA * (rSpoutEnd - 0.01 * S)],
      [cosA * (rSpoutEnd + (rWaterSplash - rSpoutEnd) * 0.42), spoutY - 0.09 * S, sinA * (rSpoutEnd + (rWaterSplash - rSpoutEnd) * 0.42)],
      [cosA * (rSpoutEnd + (rWaterSplash - rSpoutEnd) * 0.82), (spoutY + L.waterY) * 0.48, sinA * (rSpoutEnd + (rWaterSplash - rSpoutEnd) * 0.82)],
      [cosA * rWaterSplash, L.waterY - 0.025 * S, sinA * rWaterSplash]
    ];
    const arcGeo = makeTaperedTube(arcPts, [0.015 * S, 0.018 * S, 0.021 * S, 0.026 * S], 12, 8);
    const arcMesh = makeMesh(`fountain_water_arc_${i + 1}`, arcGeo, matWater, false);
    animGroup.add(arcMesh);
    arcGeo.dispose();

    const splashGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 6, 12);
    const splashMesh = makeMesh(`fountain_water_splash_${i + 1}`, splashGeo, matWater, false);
    splashMesh.rotation.x = Math.PI * 0.5;
    splashMesh.position.set(cosA * rWaterSplash, L.waterY + 0.004 * S, sinA * rWaterSplash);
    animGroup.add(splashMesh);
    splashGeo.dispose();
  }

  // 6. Central Lotus Cradle & Levitating Healing Crystal (`core_pivot`)
  const cradleY = L.hasUpperTier ? L.upperWaterY - 0.01 * S : L.spireTopY - 0.01 * S;
  const cradleGeo = makeLatheProfile([
    [0, cradleY],
    [0.10 * S, cradleY],
    [0.13 * S, cradleY + 0.045 * S],
    [0.09 * S, cradleY + 0.075 * S],
    [0.06 * S, cradleY + 0.045 * S],
    [0, cradleY + 0.045 * S]
  ], 12);
  const cradleMesh = markNamedPart(makeMesh('fountain_crystal_cradle', cradleGeo, matBrass));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.7 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.5],
    [L.rCrystal * 0.85, -L.crystalH * 0.14],
    [L.rCrystal, 0.02 * S],
    [L.rCrystal * 0.72, L.crystalH * 0.24],
    [0, L.crystalH * 0.5]
  ], 6)));
  const crystalMesh = markNamedPart(makeMesh('healing_crystal_core', crystalGeo, matCrystal, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloGeo = new THREE.TorusGeometry(L.rCrystal * 1.55, 0.012 * S, 8, 18);
  const haloMesh = markNamedPart(makeMesh('healing_crystal_halo', haloGeo, matBrass, false));
  haloMesh.rotation.set(Math.PI * 0.36, 0, Math.PI * 0.18);
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  haloGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const sang = i * ((Math.PI * 2) / 3);
    const shard = makeMesh(`healing_crystal_shard_${i + 1}`, shardGeo, matCrystal, false);
    shard.position.set(Math.cos(sang) * (L.rCrystal * 2.05), (i - 1) * 0.035 * S, Math.sin(sang) * (L.rCrystal * 2.05));
    shard.rotation.set(0.4 * i, sang, 0.3);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 7. Hero Asymmetry Diorama Details: Brass Offering Cup on Rim + Moss & Herb Tufts at Plinth
  const cupAng = Math.PI * 0.16;
  const cupX = Math.cos(cupAng) * (L.rBasin * 0.90);
  const cupZ = Math.sin(cupAng) * (L.rBasin * 0.90);
  const cupGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.026 * S, 0.022 * S],
    [0.048 * S, 0.068 * S],
    [0.054 * S, 0.088 * S],
    [0.044 * S, 0.088 * S],
    [0.038 * S, 0.042 * S],
    [0, 0.042 * S]
  ], 12);
  const offeringCup = markNamedPart(makeMesh('fountain_offering_chalice', cupGeo, matBrass));
  offeringCup.position.set(cupX, L.basinRimY - 0.008 * S, cupZ);
  offeringCup.rotation.y = -cupAng;
  animGroup.add(offeringCup);
  cupGeo.dispose();

  const mossPatches = [
    { ang: Math.PI * 0.78, rad: L.rPlinth * 0.86, y: L.plinthH - 0.008 * S, sc: 1.0 },
    { ang: -Math.PI * 0.62, rad: L.rPlinth * 0.82, y: L.plinthH - 0.008 * S, sc: 0.85 },
    { ang: -Math.PI * 0.18, rad: L.rPlinthTop * 0.78, y: L.plinthTopY - 0.008 * S, sc: 0.75 }
  ];
  for (const [mIdx, mp] of mossPatches.entries()) {
    const tuft = makeGroundFoliageClump(`plinth_herb_tuft_${mIdx + 1}`, matMoss, {
      blades: 6,
      width: 0.045 * S * mp.sc,
      height: 0.13 * S * mp.sc,
      tiltDeg: 26,
      shadow: true
    });
    tuft.position.set(Math.cos(mp.ang) * mp.rad, mp.y, Math.sin(mp.ang) * mp.rad);
    tuft.rotation.y = mp.ang + (rand() - 0.5) * 0.4;
    animGroup.add(tuft);

    const pebbleGeo = makeSmoothBlob(0.038 * S * mp.sc, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11 + mIdx
    });
    const pebble = makeMesh(`plinth_pebble_${mIdx + 1}`, pebbleGeo, matTrimStone);
    pebble.position.set(Math.cos(mp.ang + 0.14) * (mp.rad * 0.96), mp.y + 0.014 * S, Math.sin(mp.ang + 0.14) * (mp.rad * 0.96));
    animGroup.add(pebble);
    pebbleGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', corePivot, [0, L.crystalH * 0.58, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.35 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthLowerMesh, basinMesh], {
    name: 'col_fountain_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spireColMesh], {
    name: 'col_fountain_spire',
    type: 'capsule',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}