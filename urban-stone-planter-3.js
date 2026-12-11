// Asset: urban_stone_planter | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Architectural stone street planter with hollow soil basin, layered vinyl-chibi shrubs, optional ornamental sapling, civic brass plaque, and night uplights.

export const meta = {
  id: 'urban_stone_planter',
  name: 'Urban Stone Planter',
  pack: 'ground_scatter',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'urban_greenery', 'night_uplights', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'planter', 'stone', 'foliage', 'plaza', 'street_furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front-right coping rim surface for placing small urban props, cups, or lanterns',
    slot_1: 'Left coping rim ledge for perched birds or small decorative props',
    slot_2: 'Right coping rim ledge for perched birds or small decorative props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'granite_plaza',
      options: ['granite_plaza', 'sandstone_boulevard', 'basalt_modern']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planterWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 0.96,
      max: 1.80,
      step: 0.12
    },
    foliageDensity: {
      type: 'select',
      group: 'structure',
      default: 'lush',
      options: ['minimal', 'lush', 'bloom_tree']
    },
    hasRimLightsAndPlaque: {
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
      label: 'Granite Plaza Planter',
      values: { colorway: 'granite_plaza', accentColor: '', planterWidth: 1.36, foliageDensity: 'lush', hasRimLightsAndPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Box',
      values: { colorway: 'basalt_modern', accentColor: '', planterWidth: 0.96, foliageDensity: 'minimal', hasRimLightsAndPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulevard Planter',
      values: { colorway: 'sandstone_boulevard', accentColor: '', planterWidth: 1.80, foliageDensity: 'bloom_tree', hasRimLightsAndPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Illuminated Night Planter',
      values: { colorway: 'basalt_modern', accentColor: '#FF9E2C', planterWidth: 1.48, foliageDensity: 'bloom_tree', hasRimLightsAndPlaque: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Trough',
      values: { colorway: 'sandstone_boulevard', accentColor: '#FF5E7E', planterWidth: 1.68, foliageDensity: 'minimal', hasRimLightsAndPlaque: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'cast_iron_street_bollard',
    'plaza_drinking_fountain',
    'sidewalk_trash_receptacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeBranchingTree, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['granite_plaza', 'sandstone_boulevard', 'basalt_modern'], 'granite_plaza');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planterWidth = clamp(options.planterWidth, 0.96, 1.80, 1.36);
  const foliageDensity = pick(options.foliageDensity, ['minimal', 'lush', 'bloom_tree'], 'lush');
  const hasRimLightsAndPlaque = options.hasRimLightsAndPlaque !== undefined ? Boolean(options.hasRimLightsAndPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, planterWidth, foliageDensity, hasRimLightsAndPlaque, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    granite_plaza: {
      stone: '#8B929B', trim: '#A9B0B8', soil: '#4B3626', bark: '#6E4B32',
      foliage: '#3F8E47', foliageLt: '#68B852', bloom: '#F25C78',
      brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C'
    },
    sandstone_boulevard: {
      stone: '#C9B393', trim: '#DDD0B8', soil: '#523A28', bark: '#735035',
      foliage: '#468B46', foliageLt: '#77BA59', bloom: '#FF8A5B',
      brass: '#C99642', iron: '#433C36', glow: '#FFAE38'
    },
    basalt_modern: {
      stone: '#505660', trim: '#6B727E', soil: '#3F2D20', bark: '#5C402B',
      foliage: '#2F7D4E', foliageLt: '#52A866', bloom: '#F5C443',
      brass: '#CFA052', iron: '#2B3038', glow: '#FFB142'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.granite_plaza;
  const bloomHex = resolveHex(accentColor, pal.bloom);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basinW = planterWidth * S;
  const basinD = 0.78 * S;
  const basinH = 0.44 * S;
  const plinthH = 0.085 * S;
  const plinthW = basinW + 0.14 * S;
  const plinthD = basinD + 0.14 * S;
  const wallThick = 0.092 * S;
  const rimH = 0.072 * S;
  const rimOverhang = 0.044 * S;
  const basinBotY = plinthH - 0.012 * S;
  const basinTopY = basinBotY + basinH;
  const rimTopY = basinTopY + rimH - 0.014 * S;
  const innerW = basinW - wallThick * 2;
  const innerD = basinD - wallThick * 2;
  const soilY = basinTopY - 0.068 * S;
  const frontPanelW = Math.max(0.32 * S, basinW - 0.28 * S);
  const sidePanelW = Math.max(0.26 * S, basinD - 0.26 * S);
  const panelH = basinH * 0.56;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const L = strictLayout({
    S, basinW, basinD, basinH, plinthH, plinthW, plinthD, wallThick,
    rimH, rimOverhang, basinBotY, basinTopY, rimTopY, innerW, innerD,
    soilY, frontPanelW, sidePanelW, panelH, smooth
  });

  const matStone = makeMat('mat_planter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_planter_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone'
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.01, microKind: 'stone', aoBottom: 0.46
  });
  const matBark = makeMat('mat_planter_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark'
  });
  const matFoliage = makeMat('mat_planter_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.66, metalness: 0.02, aoBottom: 0.54
  });
  const matFoliageLt = makeMat('mat_planter_foliage_lt', 'primary_surface', {
    color: pal.foliageLt, roughness: 0.62, metalness: 0.02, aoBottom: 0.58
  });
  const matBloom = makeMat('mat_planter_bloom', 'cloth_accent', {
    color: bloomHex, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_planter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_planter_uplight_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.granite_plaza;
    const bHex = rHex(applied.accentColor, p.bloom);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
    if (matByName.mat_planter_trim) matByName.mat_planter_trim.color.set(p.trim);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_bark) matByName.mat_planter_bark.color.set(p.bark);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_foliage_lt) matByName.mat_planter_foliage_lt.color.set(p.foliageLt);
    if (matByName.mat_planter_bloom) matByName.mat_planter_bloom.color.set(bHex);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_iron) matByName.mat_planter_iron.color.set(p.iron);
    if (matByName.mat_planter_uplight_glow) {
      matByName.mat_planter_uplight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_planter_uplight_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_planter_uplight_glow, gHex, 1.55);
    }
  });

  const basinGroup = new THREE.Group();
  basinGroup.name = 'planter_stonework_group';
  animGroup.add(basinGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('planter_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  basinGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.basinH * 0.62, 0.020 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('planter_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBotY + L.basinH * 0.5, 0);
  basinGroup.add(basinMesh);
  basinGeo.dispose();

  const rimOuterW = L.basinW + L.rimOverhang * 2;
  const rimOuterD = L.basinD + L.rimOverhang * 2;
  const rimThick = L.wallThick + L.rimOverhang * 0.92;
  const rimY = L.basinTopY + L.rimH * 0.5 - 0.014 * S;

  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimOuterW, L.rimH, rimThick, 0.018 * S, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const rimFB = markNamedPart(makeMesh(`planter_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matTrim));
    rimFB.position.set(0, rimY, sz * (rimOuterD * 0.5 - rimThick * 0.5));
    basinGroup.add(rimFB);
  }
  rimFBGeo.dispose();

  const rimSideLen = rimOuterD - rimThick * 2 + 0.004 * S;
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, L.rimH - 0.008 * S, rimSideLen, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const rimLR = markNamedPart(makeMesh(`planter_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matTrim));
    rimLR.position.set(sx * (rimOuterW * 0.5 - rimThick * 0.5), rimY - 0.002 * S, 0);
    basinGroup.add(rimLR);
  }
  rimLRGeo.dispose();

  const pilasterW = 0.095 * S;
  const pilasterH = L.basinH - 0.018 * S;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, pilasterH, pilasterW, 0.016 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`planter_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pil.position.set(
        sx * (L.basinW * 0.5 - pilasterW * 0.34),
        L.basinBotY + pilasterH * 0.5 + 0.008 * S,
        sz * (L.basinD * 0.5 - pilasterW * 0.34)
      );
      basinGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const panelY = L.basinBotY + L.basinH * 0.52;
  const panelFBGeo = makeRecessedPanel(L.frontPanelW, L.panelH, 0.048 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const panelFront = markNamedPart(makeMesh('planter_relief_front', panelFBGeo, matTrim));
  panelFront.position.set(0, panelY, L.basinD * 0.5 + 0.014 * S);
  basinGroup.add(panelFront);
  panelFBGeo.dispose();

  const panelBackGeo = makeRecessedPanel(L.frontPanelW, L.panelH, 0.048 * S, 0.032 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
  const panelBack = markNamedPart(makeMesh('planter_relief_back', panelBackGeo, matTrim));
  panelBack.position.set(0, panelY, -(L.basinD * 0.5 + 0.014 * S));
  basinGroup.add(panelBack);
  panelBackGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideGeo = makeRecessedPanel(0.048 * S, L.panelH, L.sidePanelW, 0.030 * S, 0.020 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`planter_relief_${sx > 0 ? 'left' : 'right'}`, sideGeo, matTrim);
    sidePanel.position.set(sx * (L.basinW * 0.5 + 0.014 * S), panelY, 0);
    basinGroup.add(sidePanel);
    sideGeo.dispose();
  }

  const scupperPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const scupperSpoutGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.034 * S, 0.004 * S, 1, 2.8);
  for (const sz of [-1, 1]) {
    const scPlate = makeMesh(`planter_drain_plate_${sz > 0 ? 'f' : 'b'}`, scupperPlateGeo, matIron);
    scPlate.position.set(0, L.basinBotY + 0.048 * S, sz * (L.basinD * 0.5 + 0.008 * S));
    const scSpout = makeMesh(`planter_drain_spout_${sz > 0 ? 'f' : 'b'}`, scupperSpoutGeo, matIron);
    scSpout.position.set(0, L.basinBotY + 0.046 * S, sz * (L.basinD * 0.5 + 0.022 * S));
    basinGroup.add(scPlate, scSpout);
  }
  scupperPlateGeo.dispose();
  scupperSpoutGeo.dispose();

  const soilGeo = makeSmoothBlob(0.50 * S, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.2,
    scaleX: (L.innerW * 0.98) / (1.0 * S),
    scaleY: 0.16,
    scaleZ: (L.innerD * 0.96) / (1.0 * S),
    seed: 13
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  basinGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleSpecs = [
    [-0.36, 0.24, 0.044], [0.34, 0.22, 0.048], [-0.28, -0.26, 0.042],
    [0.26, -0.24, 0.046], [0.06, 0.28, 0.038]
  ];
  for (const [idx, [pxRatio, pzRatio, rPebbleBase]] of pebbleSpecs.entries()) {
    const rPebble = rPebbleBase * S;
    const pGeo = makeSmoothBlob(rPebble, {
      wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.5, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.05, seed: 30 + idx
    });
    const pebble = makeMesh(`planter_pebble_${idx + 1}`, pGeo, idx % 2 === 0 ? matTrim : matStone);
    pebble.position.set(pxRatio * L.innerW, L.soilY + 0.052 * S, pzRatio * L.innerD);
    pebble.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
    basinGroup.add(pebble);
    pGeo.dispose();
  }

  const foliageGroup = new THREE.Group();
  foliageGroup.name = 'planter_foliage_group';
  animGroup.add(foliageGroup);

  const shrubBaseSpecs = foliageDensity === 'minimal'
    ? [
        [-0.24, 0.02, 0.20, 1.15, 0.78, 0.95, 0],
        [0.04, -0.04, 0.22, 1.20, 0.85, 0.98, 1],
        [0.28, 0.04, 0.19, 1.10, 0.76, 0.92, 0]
      ]
    : [
        [-0.30, 0.06, 0.21, 1.18, 0.86, 0.96, 0],
        [-0.08, -0.06, 0.25, 1.24, 0.98, 1.02, 1],
        [0.16, 0.05, 0.24, 1.22, 0.94, 1.00, 0],
        [0.34, -0.04, 0.19, 1.12, 0.82, 0.92, 1],
        [0.02, 0.12, 0.17, 1.15, 0.78, 0.88, 1]
      ];

  for (const [si, [xRatio, zRatio, rShrubBase, sx, sy, sz, shadeIdx]] of shrubBaseSpecs.entries()) {
    const rShrub = rShrubBase * S * clamp(planterWidth / 1.36, 0.85, 1.22, 1.0);
    const sGeo = makeSmoothBlob(rShrub, {
      wSeg: 12, hSeg: 9, amp: 0.11, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 50 + si * 7
    });
    const shrub = markNamedPart(makeMesh(`planter_shrub_${si + 1}`, sGeo, shadeIdx === 0 ? matFoliage : matFoliageLt));
    shrub.position.set(xRatio * L.innerW, L.soilY + rShrub * sy * 0.62 + 0.02 * S, zRatio * L.innerD);
    shrub.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    foliageGroup.add(shrub);
    sGeo.dispose();
  }

  if (foliageDensity === 'lush' || foliageDensity === 'bloom_tree') {
    const bladeGroups = [
      [-0.36 * L.innerW, -0.14 * L.innerD, 0.4],
      [0.36 * L.innerW, 0.16 * L.innerD, -2.4]
    ];
    for (const [gi, [gx, gz, baseYaw]] of bladeGroups.entries()) {
      for (let b = 0; b < 4; b++) {
        const ang = baseYaw + b * 0.85 + (rand() - 0.5) * 0.25;
        const reach = (0.14 + (b % 2) * 0.04) * S;
        const bladeH = (0.24 + (b % 3) * 0.04) * S;
        const pts = [
          [gx, L.soilY + 0.01 * S, gz],
          [gx + Math.cos(ang) * reach * 0.48, L.soilY + bladeH * 0.65, gz + Math.sin(ang) * reach * 0.48],
          [gx + Math.cos(ang) * reach, L.soilY + bladeH, gz + Math.sin(ang) * reach]
        ];
        const bGeo = makeTaperedTube(pts, [0.018 * S, 0.014 * S, 0.004 * S], 8, 6, {
          profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
        });
        const blade = makeMesh(`planter_reed_${gi + 1}_${b + 1}`, bGeo, b % 2 === 0 ? matFoliageLt : matFoliage);
        foliageGroup.add(blade);
        bGeo.dispose();
      }
    }

    const bloomGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.042 * S, 0)));
    const bloomOffsets = [
      [-0.28, 0.25, 0.14], [-0.14, 0.31, -0.02], [0.06, 0.29, 0.16],
      [0.20, 0.30, 0.02], [0.32, 0.24, -0.08], [-0.02, 0.23, 0.22]
    ];
    for (const [bi, [bxRatio, byOff, bzRatio]] of bloomOffsets.entries()) {
      const bloom = makeMesh(`planter_bloom_${bi + 1}`, bloomGeo, matBloom);
      bloom.position.set(bxRatio * L.innerW, L.soilY + byOff * S, bzRatio * L.innerD);
      bloom.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.4);
      foliageGroup.add(bloom);
    }
    bloomGeo.dispose();
  }

  if (foliageDensity === 'bloom_tree') {
    const treeX = -L.innerW * 0.18;
    const treeZ = -L.innerD * 0.04;
    const tree = makeBranchingTree('planter_sapling', matBark, {
      trunkHeight: 0.56 * S,
      baseRadius: 0.056 * S,
      rootFlare: 1.55,
      branchCount: 3,
      subBranches: 1,
      lean: 0.15,
      seed: 19
    });
    tree.group.position.set(treeX, L.soilY + 0.01 * S, treeZ);
    markNamedPart(tree.group);
    foliageGroup.add(tree.group);

    const canopyNodes = [
      { pos: tree.canopyCenter, r: 0.23 * S, mat: matFoliage },
      ...tree.branchTips.slice(0, 3).map((tip, idx) => ({
        pos: tip.pos,
        r: (0.17 + (idx % 2) * 0.03) * S,
        mat: idx % 2 === 0 ? matFoliageLt : matFoliage
      }))
    ];
    for (const [ci, node] of canopyNodes.entries()) {
      const cGeo = makeSmoothBlob(node.r, {
        wSeg: 12, hSeg: 9, amp: 0.12, freq: 3.0, scaleX: 1.24, scaleY: 0.80, scaleZ: 1.14, seed: 90 + ci * 11
      });
      const puff = markNamedPart(makeMesh(`planter_tree_canopy_${ci + 1}`, cGeo, node.mat));
      puff.position.set(treeX + node.pos[0], L.soilY + 0.02 * S + node.pos[1], treeZ + node.pos[2]);
      puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
      foliageGroup.add(puff);
      cGeo.dispose();
    }

    const crownBloomGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(0.038 * S, 0)));
    for (const [ti, tip] of tree.branchTips.slice(0, 3).entries()) {
      const cb = makeMesh(`planter_tree_blossom_${ti + 1}`, crownBloomGeo, matBloom);
      cb.position.set(
        treeX + tip.pos[0] + (ti - 1) * 0.06 * S,
        L.soilY + tip.pos[1] + 0.11 * S,
        treeZ + tip.pos[2] + 0.07 * S
      );
      cb.rotation.set(0.5 * ti, 1.1 * ti, 0.3 * ti);
      foliageGroup.add(cb);
    }
    crownBloomGeo.dispose();
  }

  if (hasRimLightsAndPlaque) {
    const plaqueW = Math.min(0.38 * S, L.frontPanelW * 0.56);
    const plaqueH = Math.min(0.16 * S, L.panelH * 0.64);
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 2, 2.6));
    const plaqueFrame = markNamedPart(makeMesh('planter_civic_plaque_frame', plaqueFrameGeo, matBrass));
    plaqueFrame.position.set(0, panelY, L.basinD * 0.5 + 0.034 * S);
    basinGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const rv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
        rv.position.set(sx * (plaqueW * 0.42), panelY + sy * (plaqueH * 0.38), L.basinD * 0.5 + 0.045 * S);
        basinGroup.add(rv);
      }
    }
    rivetGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_planter_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2D1E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E2B459';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#E2B459';
      ctx2d.beginPath();
      ctx2d.ellipse(86, h * 0.5, 34, 18, -0.55, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3B2D1E';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(62, h * 0.5 + 14);
      ctx2d.lineTo(110, h * 0.5 - 14);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CIVIC PLAZA', 140, h * 0.38, w - 172);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '600 28px sans-serif';
      ctx2d.fillText('BOTANICAL ZONE', 142, h * 0.68, w - 174);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.28 });

    mountSurfaceDecal('planter_civic_plaque_face', plaqueFrame, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.80], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: basinGroup
    });

    const uplightHousingGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.038 * S, 0.022 * S],
      [0.030 * S, 0.068 * S],
      [0.034 * S, 0.088 * S],
      [0, 0.088 * S]
    ], 12);
    const uplightLensGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.026 * S, 0.012 * S],
      [0, 0.016 * S]
    ], 12);
    const uplightSpecs = [
      ['l', -L.innerW * 0.36, L.innerD * 0.34, -0.22, 0.14],
      ['r', L.innerW * 0.36, -L.innerD * 0.32, 0.20, -0.14]
    ];
    for (const [tag, ux, uz, tiltX, tiltZ] of uplightSpecs) {
      const lampGrp = new THREE.Group();
      lampGrp.name = `planter_uplight_${tag}`;
      lampGrp.position.set(ux, L.soilY + 0.026 * S, uz);
      lampGrp.rotation.set(tiltX, 0, tiltZ);
      const body = markNamedPart(makeMesh(`planter_uplight_body_${tag}`, uplightHousingGeo, matIron));
      const lens = makeMesh(`planter_uplight_lens_${tag}`, uplightLensGeo, matGlow, false);
      lens.position.set(0, 0.082 * S, 0);
      lampGrp.add(body, lens);
      basinGroup.add(lampGrp);
    }
    uplightHousingGeo.dispose();
    uplightLensGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.082 * S, 0.012 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bmp = makeMesh(`planter_plinth_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matBrass);
        bmp.position.set(
          sx * (L.plinthW * 0.5 - 0.028 * S),
          0.036 * S,
          sz * (L.plinthD * 0.5 - 0.028 * S)
        );
        basinGroup.add(bmp);
      }
    }
    bumperGeo.dispose();
  }

  const rimSocketY = L.rimTopY + 0.002 * S;
  const rimFrontZ = rimOuterD * 0.5 - rimThick * 0.5;
  addSocket('top_stack', animGroup, [L.basinW * 0.26, rimSocketY, rimFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(rimOuterW * 0.5 - rimThick * 0.5), rimSocketY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [rimOuterW * 0.5 - rimThick * 0.5, rimSocketY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(basinGroup, {
    name: 'col_planter_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(foliageGroup, {
    name: 'col_planter_foliage',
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