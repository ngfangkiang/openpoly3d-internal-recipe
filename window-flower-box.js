// Asset: window_flower_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized cottage window flower box with wrought-iron scroll brackets, sculpted blooms, trailing ivy, and night fairy lantern.

export const meta = {
  id: 'window_flower_box',
  name: 'Window Flower Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'decorative_foliage', 'ambient_light', 'customizable_colorway'],
  sceneTags: ['window', 'flower_box', 'planter', 'cozy', 'garden', 'flowers', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Back wall mounting anchor flush with exterior wall or window sill',
    top_stack: 'Open soil bed anchor for small garden figurines or ambient butterfly VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_cedar',
      options: ['cottage_cedar', 'terracotta_villa', 'painted_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.68,
      max: 1.24,
      step: 0.04
    },
    hasTrailingVines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFairyLantern: {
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
      label: 'Cottage Cedar Bloom',
      values: { colorway: 'cottage_cedar', accentColor: '', boxWidth: 0.94, hasTrailingVines: true, hasFairyLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Herb Box',
      values: { colorway: 'painted_sage', accentColor: '', boxWidth: 0.68, hasTrailingVines: false, hasFairyLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Villa Planter',
      values: { colorway: 'terracotta_villa', accentColor: '', boxWidth: 1.24, hasTrailingVines: true, hasFairyLantern: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Twilight Fairy Planter',
      values: { colorway: 'cottage_cedar', accentColor: '#FF9E2C', boxWidth: 0.96, hasTrailingVines: true, hasFairyLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Terracotta Trough',
      values: { colorway: 'terracotta_villa', accentColor: '#FF3B6B', boxWidth: 1.12, hasTrailingVines: true, hasFairyLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cottage_watering_can',
    'wooden_window_shutters',
    'hanging_flower_basket',
    'potted_terracotta_herbs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_cedar', 'terracotta_villa', 'painted_sage'], 'cottage_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.68, 1.24, 0.94);
  const hasTrailingVines = options.hasTrailingVines !== undefined ? Boolean(options.hasTrailingVines) : true;
  const hasFairyLantern = options.hasFairyLantern !== undefined ? Boolean(options.hasFairyLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTrailingVines, hasFairyLantern, nightMode, scale: scaleVal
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
    cottage_cedar: {
      box: '#9C6B3F', trim: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
      leaf: '#3B8C5A', vine: '#56A846', bloom: '#E64B5C', bloomAlt: '#FFD166',
      glow: '#FF9E2C', plaqueBg: '#4E331D', plaqueText: '#FFF6E5'
    },
    terracotta_villa: {
      box: '#C26745', trim: '#96472C', iron: '#343A42', brass: '#DFB054',
      leaf: '#2E6F40', vine: '#4F9E4A', bloom: '#F26B8A', bloomAlt: '#FFF2B2',
      glow: '#FFB347', plaqueBg: '#6B3420', plaqueText: '#FFF6E5'
    },
    painted_sage: {
      box: '#7EA38B', trim: '#FFF6E5', iron: '#444D58', brass: '#D4A24C',
      leaf: '#388554', vine: '#5CB052', bloom: '#9B6EE8', bloomAlt: '#FF8A80',
      glow: '#FFE066', plaqueBg: '#425E4C', plaqueText: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_cedar;
  const bloomHex = resolveHex(accentColor, pal.bloom);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.24 * S;
  const boxD = 0.26 * S;
  const wallT = 0.028 * S;
  const plateThick = 0.014 * S;
  const backGap = 0.010 * S;
  const boxCenterZ = plateThick + backGap + boxD * 0.5;
  const boxBotY = 0.14 * S;
  const boxCenterY = boxBotY + boxH * 0.5;
  const boxTopY = boxBotY + boxH;
  const rimH = 0.028 * S;
  const rimTopY = boxTopY + rimH * 0.5;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const soilTopY = boxTopY - 0.012 * S;
  const bracketX = boxW * 0.34;
  const frontZ = boxCenterZ + boxD * 0.5;
  const backZ = boxCenterZ - boxD * 0.5;

  const L = strictLayout({
    S, boxW, boxH, boxD, wallT, plateThick, backGap,
    boxCenterZ, boxBotY, boxCenterY, boxTopY, rimH, rimTopY,
    innerW, innerD, soilTopY, bracketX, frontZ, backZ,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.box, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: colorway === 'terracotta_villa' ? 'stone' : 'wood',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSoil = makeMat('mat_potting_soil', 'stone_mineral', {
    color: '#4B3626', roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_foliage_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.52, metalness: 0.02
  });
  const matVine = makeMat('mat_foliage_vine', 'organic_skin', {
    color: pal.vine, roughness: 0.48, metalness: 0.02
  });
  const matPetalA = makeMat('mat_petal_primary', 'cloth_accent', {
    color: bloomHex, roughness: 0.44, metalness: 0.02
  });
  const matPetalB = makeMat('mat_petal_secondary', 'cloth_accent', {
    color: pal.bloomAlt, roughness: 0.46, metalness: 0.02
  });
  const matPollen = makeMat('mat_flower_pollen', 'secondary_trim', {
    color: '#F5B82E', roughness: 0.50, metalness: 0.02
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_cedar;
    const bHex = rHex(applied.accentColor, p.bloom);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.box);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_foliage_leaf) matByName.mat_foliage_leaf.color.set(p.leaf);
    if (matByName.mat_foliage_vine) matByName.mat_foliage_vine.color.set(p.vine);
    if (matByName.mat_petal_primary) matByName.mat_petal_primary.color.set(bHex);
    if (matByName.mat_petal_secondary) matByName.mat_petal_secondary.color.set(p.bloomAlt);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const troughGroup = makeGroup('planter_trough_group');
  animGroup.add(troughGroup);

  const troughGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.68, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('planter_trough_body', troughGeo, matWood));
  troughMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  troughGroup.add(troughMesh);
  troughGeo.dispose();

  const rimOverhang = 0.016 * S;
  const rimRailD = L.wallT + rimOverhang;
  const rimFrontBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + rimOverhang * 2, L.rimH, rimRailD, 0.008 * S, 2, L.smoothness));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimRailD, L.rimH - 0.004 * S, L.boxD - L.wallT * 1.4, 0.008 * S, 2, L.smoothness));

  const rimFront = markNamedPart(makeMesh('planter_rim_front', rimFrontBackGeo, matTrim));
  rimFront.position.set(0, L.boxTopY, L.frontZ - L.wallT * 0.5 + rimOverhang * 0.5);
  troughGroup.add(rimFront);

  const rimBack = makeMesh('planter_rim_back', rimFrontBackGeo, matTrim);
  rimBack.position.set(0, L.boxTopY, L.backZ + L.wallT * 0.5 - rimOverhang * 0.5);
  troughGroup.add(rimBack);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rimSide = makeMesh(`planter_rim_${sideTag}`, rimSideGeo, matTrim);
    rimSide.position.set(sx * (L.boxW * 0.5 - L.wallT * 0.5 + rimOverhang * 0.5), L.boxTopY - 0.002 * S, L.boxCenterZ);
    troughGroup.add(rimSide);
  }
  rimFrontBackGeo.dispose();
  rimSideGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.018 * S, 0.024 * S, L.boxD + 0.018 * S, 0.008 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('planter_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.boxBotY + 0.008 * S, L.boxCenterZ);
  troughGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rearCleatGeo = makeRoundedBox(L.boxW * 0.84, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const rearCleat = makeMesh('planter_rear_cleat', rearCleatGeo, matTrim);
  rearCleat.position.set(0, L.boxCenterY + 0.04 * S, L.backZ - 0.004 * S);
  troughGroup.add(rearCleat);
  rearCleatGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.28 * S, L.plateThick, 0.005 * S, 1, 2.6));
  const cradleHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, L.boxD + L.backGap + 0.032 * S, 0.005 * S, 1, 2.6));
  const frontStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.boxH * 0.88, 0.014 * S, 0.004 * S, 1, 2.6));
  const topTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.024 * S, L.backGap + 0.026 * S, 0.004 * S, 1, 2.6));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [bTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * L.bracketX;
    const plate = markNamedPart(makeMesh(`wall_bracket_plate_${bTag}`, backPlateGeo, matIron));
    plate.position.set(bx, L.boxBotY + 0.04 * S, L.plateThick * 0.5);
    troughGroup.add(plate);

    const cradle = makeMesh(`wall_bracket_cradle_${bTag}`, cradleHorizGeo, matIron);
    cradle.position.set(bx, L.boxBotY - 0.006 * S, L.plateThick + (L.boxD + L.backGap + 0.016 * S) * 0.5);
    troughGroup.add(cradle);

    const topTab = makeMesh(`wall_bracket_tab_${bTag}`, topTabGeo, matIron);
    topTab.position.set(bx, L.boxCenterY + 0.04 * S, L.plateThick + L.backGap * 0.5);
    troughGroup.add(topTab);

    const strap = makeMesh(`planter_front_strap_${bTag}`, frontStrapGeo, matIron);
    strap.position.set(bx, L.boxCenterY - 0.006 * S, L.frontZ + 0.006 * S);
    troughGroup.add(strap);

    const scrollPts = [
      [bx, L.boxBotY - 0.115 * S, L.plateThick * 0.6],
      [bx, L.boxBotY - 0.105 * S, L.plateThick + 0.075 * S],
      [bx, L.boxBotY - 0.045 * S, L.plateThick + 0.155 * S],
      [bx, L.boxBotY - 0.006 * S, L.frontZ - 0.020 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.012 * S, 0.010 * S, 0.010 * S, 0.011 * S], lodSeg(14, 10), lodSeg(8, 6), {
      profile: 'rect', aspect: 1.15
    });
    const scrollMesh = markNamedPart(makeMesh(`wall_bracket_scroll_${bTag}`, scrollGeo, matIron));
    troughGroup.add(scrollMesh);
    scrollGeo.dispose();

    const innerBrace = makeStrutBetween(
      `wall_bracket_brace_${bTag}`,
      [bx, L.boxBotY - 0.075 * S, L.plateThick * 0.6],
      [bx, L.boxBotY - 0.008 * S, L.boxCenterZ - 0.02 * S],
      0.007 * S,
      matIron,
      { embed: 0.008 * S, radialSeg: 8, parent: troughGroup }
    );
    innerBrace.castShadow = true;

    for (const [rIdx, ry] of [[1, L.boxBotY + 0.135 * S], [2, L.boxBotY - 0.072 * S]]) {
      const wallBolt = makeMesh(`bracket_bolt_${bTag}_${rIdx}`, rivetGeo, matBrass);
      wallBolt.position.set(bx, ry, L.plateThick + 0.003 * S);
      troughGroup.add(wallBolt);
    }

    for (const [rIdx, ry] of [[1, L.boxCenterY + 0.068 * S], [2, L.boxCenterY - 0.068 * S]]) {
      const strapStud = makeMesh(`strap_stud_${bTag}_${rIdx}`, rivetGeo, matBrass);
      strapStud.position.set(bx, ry, L.frontZ + 0.012 * S);
      troughGroup.add(strapStud);
    }
  }
  backPlateGeo.dispose();
  cradleHorizGeo.dispose();
  frontStrapGeo.dispose();
  topTabGeo.dispose();
  rivetGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_botanical_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.plaqueText;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.plaqueText;
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLORA', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('planter_front_plaque', troughMesh, matPlaqueDecal, [0.22 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: troughGroup
  });

  const soilGeo = makeSmoothBlob(0.14 * S, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
    amp: 0.07, freq: 2.8,
    scaleX: (L.innerW * 0.48) / (0.14 * S),
    scaleY: 0.34,
    scaleZ: (L.innerD * 0.46) / (0.14 * S),
    seed: 19
  });
  const soilMesh = markNamedPart(makeMesh('potting_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilTopY - 0.014 * S, L.boxCenterZ);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const floraGroup = makeGroup('flora_canopy_group');
  animGroup.add(floraGroup);

  const leafShape = [
    [0, 0],
    [0.022 * S, 0.018 * S],
    [0.026 * S, 0.048 * S],
    [0.012 * S, 0.074 * S],
    [0, 0.086 * S],
    [-0.012 * S, 0.074 * S],
    [-0.026 * S, 0.048 * S],
    [-0.022 * S, 0.018 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafShape, 0.007 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  });

  const petalGeo = makeCurvedPatch(0.036 * S, 0.048 * S, 0.007 * S, 1.8, 1.2, { segX: 4, segY: 4, oval: 0.85 });
  const rPollen = 0.018 * S;
  const pollenGeo = makeSmoothBlob(rPollen, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 3.0, scaleY: 0.72, seed: 3 });

  const bloomCount = boxWidth >= 1.12 ? 7 : (boxWidth <= 0.76 ? 5 : 6);
  const usableHalfW = L.innerW * 0.40;
  for (let i = 0; i < bloomCount; i++) {
    const t = bloomCount === 1 ? 0.5 : i / (bloomCount - 1);
    const fx = -usableHalfW + t * (usableHalfW * 2) + (rand() - 0.5) * 0.025 * S;
    const fz = L.boxCenterZ + ((i % 2 === 0 ? 1 : -1) * 0.032 + (rand() - 0.5) * 0.022) * S;
    const stemH = (0.115 + (1 - Math.abs(t - 0.5) * 1.4) * 0.065 + rand() * 0.035) * S;
    const leanX = (t - 0.5) * 0.045 * S + (rand() - 0.5) * 0.018 * S;
    const leanZ = (i % 2 === 0 ? 0.024 : -0.016) * S;

    const stemPts = [
      [fx, L.soilTopY - 0.024 * S, fz],
      [fx + leanX * 0.45, L.soilTopY + stemH * 0.52, fz + leanZ * 0.45],
      [fx + leanX, L.soilTopY + stemH, fz + leanZ]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0085 * S, 0.007 * S, 0.006 * S], lodSeg(8, 6), lodSeg(6, 5));
    const stemMesh = makeMesh(`flower_stem_${i + 1}`, stemGeo, matLeaf);
    floraGroup.add(stemMesh);
    stemGeo.dispose();

    const headGroup = makeGroup(`flower_bloom_${i + 1}`);
    headGroup.position.set(fx + leanX, L.soilTopY + stemH, fz + leanZ);
    headGroup.rotation.set(0.28 + (rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
    floraGroup.add(headGroup);

    const petalMat = i % 3 === 1 ? matPetalB : matPetalA;
    const petalScale = 0.88 + rand() * 0.28;
    for (let p = 0; p < 5; p++) {
      const ang = (p / 5) * Math.PI * 2;
      const pHolder = makeGroup(`petal_h_${i + 1}_${p + 1}`);
      pHolder.rotation.y = ang;
      const petal = makeMesh(`flower_petal_${i + 1}_${p + 1}`, petalGeo, petalMat);
      petal.scale.setScalar(petalScale);
      petal.position.set(0, 0.008 * S, 0.026 * S * petalScale);
      petal.rotation.x = 1.05;
      pHolder.add(petal);
      headGroup.add(pHolder);
    }

    const core = markNamedPart(makeMesh(`flower_center_${i + 1}`, pollenGeo, matPollen));
    core.position.set(0, 0.010 * S, 0);
    headGroup.add(core);

    for (let lf = 0; lf < 2; lf++) {
      const lfAng = (lf * Math.PI) + (i * 0.9) + (rand() - 0.5) * 0.4;
      const leaf = makeMesh(`rosette_leaf_${i + 1}_${lf + 1}`, leafGeo, lf === 0 ? matLeaf : matVine);
      leaf.position.set(fx + Math.cos(lfAng) * 0.022 * S, L.soilTopY - 0.004 * S, fz + Math.sin(lfAng) * 0.022 * S);
      leaf.rotation.set(0.72 + rand() * 0.25, lfAng, (rand() - 0.5) * 0.25);
      floraGroup.add(leaf);
    }
  }
  petalGeo.dispose();
  pollenGeo.dispose();

  const sprigCount = boxWidth >= 1.10 ? 5 : 4;
  const budGeo = makeSmoothBlob(0.012 * S, { wSeg: 6, hSeg: 6, amp: 0.08, freq: 3.0, scaleY: 1.45, seed: 11 });
  for (let sIdx = 0; sIdx < sprigCount; sIdx++) {
    const st = (sIdx + 0.5) / sprigCount;
    const sx = -usableHalfW * 0.92 + st * usableHalfW * 1.84;
    const sz = L.boxCenterZ - 0.036 * S + (rand() - 0.5) * 0.020 * S;
    const sh = (0.145 + rand() * 0.055) * S;
    const sPts = [
      [sx, L.soilTopY - 0.020 * S, sz],
      [sx + (rand() - 0.5) * 0.025 * S, L.soilTopY + sh * 0.55, sz - 0.012 * S],
      [sx + (rand() - 0.5) * 0.040 * S, L.soilTopY + sh, sz - 0.022 * S]
    ];
    const sGeo = makeTaperedTube(sPts, [0.006 * S, 0.005 * S, 0.0035 * S], 6, 5);
    const sMesh = makeMesh(`herb_sprig_stem_${sIdx + 1}`, sGeo, matLeaf);
    floraGroup.add(sMesh);
    sGeo.dispose();

    const tipPt = sPts[2];
    const bud = makeMesh(`herb_sprig_bud_${sIdx + 1}`, budGeo, sIdx % 2 === 0 ? matPetalB : matPetalA);
    bud.position.set(tipPt[0], tipPt[1], tipPt[2]);
    floraGroup.add(bud);
  }
  budGeo.dispose();

  if (hasTrailingVines) {
    const vineXs = [-L.innerW * 0.34, L.innerW * 0.22, L.innerW * 0.38];
    const vineDrops = [0.22 * S, 0.16 * S, 0.25 * S];
    for (let v = 0; v < vineXs.length; v++) {
      const vx = vineXs[v];
      const drop = vineDrops[v];
      const vineZ = L.frontZ + 0.024 * S;
      const vPts = [
        [vx, L.soilTopY - 0.015 * S, L.boxCenterZ + L.innerD * 0.22],
        [vx + (v === 1 ? 0.012 : -0.010) * S, L.rimTopY + 0.018 * S, L.frontZ + 0.008 * S],
        [vx + (v % 2 === 0 ? 0.018 : -0.016) * S, L.boxTopY - drop * 0.45, vineZ],
        [vx + (v % 2 === 0 ? -0.012 : 0.015) * S, L.boxTopY - drop, vineZ + 0.008 * S]
      ];
      const vGeo = makeTaperedTube(vPts, [0.007 * S, 0.006 * S, 0.005 * S, 0.0035 * S], lodSeg(12, 8), lodSeg(6, 5));
      const vMesh = markNamedPart(makeMesh(`trailing_vine_${v + 1}`, vGeo, matVine));
      floraGroup.add(vMesh);
      vGeo.dispose();

      for (let vl = 0; vl < 4; vl++) {
        const u = 0.28 + vl * 0.22;
        const p0 = vPts[1];
        const p1 = vPts[2];
        const p2 = vPts[3];
        const lx = u < 0.5
          ? p0[0] + (p1[0] - p0[0]) * (u * 2)
          : p1[0] + (p2[0] - p1[0]) * ((u - 0.5) * 2);
        const ly = u < 0.5
          ? p0[1] + (p1[1] - p0[1]) * (u * 2)
          : p1[1] + (p2[1] - p1[1]) * ((u - 0.5) * 2);
        const lz = vineZ + 0.006 * S;
        const sideSign = vl % 2 === 0 ? 1 : -1;
        const vLeaf = makeMesh(`vine_leaf_${v + 1}_${vl + 1}`, leafGeo, vl % 2 === 0 ? matVine : matLeaf);
        vLeaf.scale.setScalar(0.68 - vl * 0.06);
        vLeaf.position.set(lx + sideSign * 0.012 * S, ly, lz);
        vLeaf.rotation.set(2.35, sideSign * 0.45, sideSign * 0.38);
        floraGroup.add(vLeaf);
      }
    }
  }
  leafGeo.dispose();

  if (hasFairyLantern) {
    const lanternGroup = makeGroup('fairy_lantern_group');
    animGroup.add(lanternGroup);

    const stakeX = -L.innerW * 0.38;
    const stakeZ = L.boxCenterZ - 0.012 * S;
    const hookTopY = L.soilTopY + 0.255 * S;
    const lanternHangX = stakeX - 0.048 * S;
    const lanternHangY = hookTopY - 0.036 * S;

    const hookPts = [
      [stakeX, L.soilTopY - 0.030 * S, stakeZ],
      [stakeX, L.soilTopY + 0.165 * S, stakeZ],
      [stakeX - 0.008 * S, hookTopY, stakeZ],
      [stakeX - 0.038 * S, hookTopY + 0.008 * S, stakeZ],
      [lanternHangX, lanternHangY + 0.012 * S, stakeZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.0075 * S, 0.0065 * S, 0.0055 * S, 0.005 * S, 0.0045 * S], lodSeg(14, 10), lodSeg(6, 5));
    const hookMesh = markNamedPart(makeMesh('fairy_lantern_stake', hookGeo, matBrass));
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.042 * S],
      [0.014 * S, 0.038 * S],
      [0.038 * S, 0.014 * S],
      [0.044 * S, 0.006 * S],
      [0.038 * S, 0],
      [0, 0]
    ], lodSeg(10, 8));
    const lanternCap = markNamedPart(makeMesh('fairy_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lanternHangX, lanternHangY - 0.032 * S, stakeZ);
    lanternGroup.add(lanternCap);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, 0.014 * S],
      [0.034 * S, 0.014 * S],
      [0.038 * S, 0.006 * S],
      [0.022 * S, -0.008 * S],
      [0, -0.014 * S]
    ], lodSeg(10, 8));
    const lanternBase = makeMesh('fairy_lantern_base', baseGeo, matBrass);
    lanternBase.position.set(lanternHangX, lanternHangY - 0.106 * S, stakeZ);
    lanternGroup.add(lanternBase);
    baseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0.062 * S],
      [0.029 * S, 0.062 * S],
      [0.033 * S, 0.032 * S],
      [0.027 * S, 0],
      [0, 0]
    ], lodSeg(10, 8));
    const lanternGlass = markNamedPart(makeMesh('fairy_lantern_glass', glassGeo, matLanternGlass, false));
    lanternGlass.position.set(lanternHangX, lanternHangY - 0.094 * S, stakeZ);
    lanternGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const lanternCore = markNamedPart(makeMesh('fairy_lantern_core', coreGeo, matLanternCore, false));
    lanternCore.position.set(lanternHangX, lanternHangY - 0.064 * S, stakeZ);
    lanternGroup.add(lanternCore);
    coreGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.boxCenterY, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [L.innerW * 0.14, L.soilTopY + 0.015 * S, L.boxCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(troughGroup, {
    name: 'col_planter_trough',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(floraGroup, {
    name: 'col_flora_canopy',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}