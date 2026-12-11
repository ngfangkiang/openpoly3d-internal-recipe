// Asset: stone_flower_planter | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi courtyard stone flower planter with hollow carved basin, botanical relief decals,
// layered cloud-puff foliage, sculpted blossoms, asymmetric garden lantern, and optional trellis arch.

export const meta = {
  id: 'stone_flower_planter',
  name: 'Stone Flower Planter',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'foliage_container', 'customizable_colorway', 'night_firefly_glow'],
  sceneTags: ['planter', 'stone', 'flower', 'garden', 'courtyard', 'nature', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center above soil and blooms for small garden ornaments or status VFX',
    front_entry: 'Front courtyard edge for companion garden scatter props',
    vfx_emitter: 'Upper blossom canopy anchor for pollen, butterflies, or firefly particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_bloom',
      options: ['limestone_bloom', 'mossy_granite', 'terracotta_courtyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    planterWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.04
    },
    bloomTier: {
      type: 'select',
      group: 'structure',
      default: 'lush_bouquet',
      options: ['trimmed_shrubs', 'lush_bouquet', 'arch_trellis']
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
      label: 'Limestone Courtyard Planter',
      values: { colorway: 'limestone_bloom', accentColor: '', planterWidth: 0.96, bloomTier: 'lush_bouquet', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Herb Trough',
      values: { colorway: 'mossy_granite', accentColor: '', planterWidth: 0.72, bloomTier: 'trimmed_shrubs', nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Trellis Planter',
      values: { colorway: 'terracotta_courtyard', accentColor: '', planterWidth: 1.24, bloomTier: 'arch_trellis', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Firefly Planter',
      values: { colorway: 'mossy_granite', accentColor: '#FF9E2C', planterWidth: 1.04, bloomTier: 'lush_bouquet', nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Trellis Terrace',
      values: { colorway: 'limestone_bloom', accentColor: '#FF3B6B', planterWidth: 1.12, bloomTier: 'arch_trellis', nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'courtyard_stone_bench',
    'garden_watering_can',
    'mossy_stepping_stones',
    'wrought_iron_garden_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_bloom', 'mossy_granite', 'terracotta_courtyard'], 'limestone_bloom');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const planterWidth = clamp(options.planterWidth, 0.72, 1.28, 0.96);
  const bloomTier = pick(options.bloomTier, ['trimmed_shrubs', 'lush_bouquet', 'arch_trellis'], 'lush_bouquet');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({ colorway, accentColor, planterWidth, bloomTier, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    limestone_bloom: {
      stone: '#C9C2B4', trim: '#AEA696', soil: '#563D2B',
      foliage: '#56A846', foliageDark: '#2E6F40',
      petalA: '#FF6F88', petalB: '#FFD166',
      iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
    },
    mossy_granite: {
      stone: '#7E8690', trim: '#626A74', soil: '#4A3628',
      foliage: '#4EA352', foliageDark: '#285F3C',
      petalA: '#7FA8FF', petalB: '#FFF2B2',
      iron: '#333942', brass: '#C79B4B', glow: '#00E5FF'
    },
    terracotta_courtyard: {
      stone: '#C47B5B', trim: '#A45E42', soil: '#523828',
      foliage: '#5FA943', foliageDark: '#356E38',
      petalA: '#FFF4DE', petalB: '#F28B3B',
      iron: '#3E3836', brass: '#DFAA4E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_bloom;
  const accentHex = resolveHex(accentColor, pal.petalA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basinW = planterWidth * S;
  const basinD = Math.max(0.56 * S, planterWidth * 0.64 * S);
  const basinH = 0.44 * S;
  const plinthH = 0.085 * S;
  const plinthW = basinW + 0.12 * S;
  const plinthD = basinD + 0.12 * S;
  const wallThick = 0.072 * S;
  const recessDepth = basinH * 0.66;
  const basinBaseY = plinthH - 0.012 * S;
  const rimH = 0.068 * S;
  const rimOverhang = 0.045 * S;
  const rimY = basinBaseY + basinH + rimH * 0.5 - 0.014 * S;
  const rimTopY = rimY + rimH * 0.5;
  const innerW = basinW - wallThick * 2;
  const innerD = basinD - wallThick * 2;
  const soilY = basinBaseY + basinH - 0.045 * S;
  const trellisH = 0.92 * S;
  const smoothVal = roleProfile.smoothness || 2.42;

  const L = strictLayout({
    S, basinW, basinD, basinH, plinthH, plinthW, plinthD,
    wallThick, recessDepth, basinBaseY, rimH, rimOverhang,
    rimY, rimTopY, innerW, innerD, soilY, trellisH, smoothVal
  });

  const matStone = makeMat('mat_planter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_planter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.45
  });
  const matFoliage = makeMat('mat_planter_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.72, metalness: 0.02
  });
  const matFoliageDark = makeMat('mat_planter_foliage_dark', 'primary_surface', {
    color: pal.foliageDark, roughness: 0.76, metalness: 0.02
  });
  const matPetalA = makeMat('mat_planter_petal_a', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.04
  });
  const matPetalB = makeMat('mat_planter_petal_b', 'cloth_accent', {
    color: pal.petalB, roughness: 0.42, metalness: 0.04
  });
  const matIron = makeMat('mat_planter_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_planter_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_planter_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_bloom;
    const pHex = rHex(applied.accentColor, p.petalA);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_stone) matByName.mat_planter_stone.color.set(p.stone);
    if (matByName.mat_planter_trim) matByName.mat_planter_trim.color.set(p.trim);
    if (matByName.mat_planter_soil) matByName.mat_planter_soil.color.set(p.soil);
    if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
    if (matByName.mat_planter_foliage_dark) matByName.mat_planter_foliage_dark.color.set(p.foliageDark);
    if (matByName.mat_planter_petal_a) matByName.mat_planter_petal_a.color.set(pHex);
    if (matByName.mat_planter_petal_b) matByName.mat_planter_petal_b.color.set(p.petalB);
    if (matByName.mat_planter_iron) matByName.mat_planter_iron.color.set(p.iron);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_glow) {
      matByName.mat_planter_glow.color.set(gHex);
      setDayEmissive(matByName.mat_planter_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_planter_glow, gHex, 1.45);
    }
  });

  // 1. Stepped stone plinth + carved corner feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('planter_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH + 0.018 * S, 0.14 * S, 0.020 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`planter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matStone);
      foot.position.set(
        sx * (L.plinthW * 0.5 - 0.052 * S),
        (L.plinthH + 0.018 * S) * 0.5,
        sz * (L.plinthD * 0.5 - 0.052 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow upward-opening stone basin + molded coping rim + corner capstones
  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.recessDepth, 0.022 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('planter_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBaseY + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimSpanX = L.basinW + L.rimOverhang * 2 - 0.11 * S;
  const rimSpanZ = L.basinD + L.rimOverhang * 2 - 0.11 * S;
  const rimBarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimSpanX, L.rimH, L.wallThick + L.rimOverhang * 1.15, 0.018 * S, 2, 2.45));
  const rimBarLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + L.rimOverhang * 1.15, L.rimH, rimSpanZ, 0.018 * S, 2, 2.45));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`planter_rim_${sz > 0 ? 'front' : 'back'}`, rimBarFBGeo, matTrim);
    rimFB.position.set(0, L.rimY, sz * (L.basinD * 0.5 - L.wallThick * 0.35 + L.rimOverhang * 0.42));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`planter_rim_${sx > 0 ? 'left' : 'right'}`, rimBarLRGeo, matTrim);
    rimLR.position.set(sx * (L.basinW * 0.5 - L.wallThick * 0.35 + L.rimOverhang * 0.42), L.rimY, 0);
    animGroup.add(rimLR);
  }
  rimBarFBGeo.dispose();
  rimBarLRGeo.dispose();

  const capSize = L.wallThick + L.rimOverhang * 1.38;
  const capH = L.rimH + 0.018 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capSize, capH, capSize, 0.020 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`planter_capstone_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matStone);
      cap.position.set(
        sx * (L.basinW * 0.5 - L.wallThick * 0.30 + L.rimOverhang * 0.46),
        L.rimY + 0.009 * S,
        sz * (L.basinD * 0.5 - L.wallThick * 0.30 + L.rimOverhang * 0.46)
      );
      animGroup.add(cap);
    }
  }
  capGeo.dispose();

  // 3. Carved front/back relief plaques + botanical decals + side brass rings
  const plaqueW = L.basinW * 0.58;
  const plaqueH = L.basinH * 0.54;
  const plaqueD = 0.036 * S;
  const plaqueFrontGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const plaqueFront = markNamedPart(makeMesh('planter_plaque_front', plaqueFrontGeo, matTrim));
  plaqueFront.position.set(0, L.basinBaseY + L.basinH * 0.48, L.basinD * 0.5 + plaqueD * 0.38);
  animGroup.add(plaqueFront);
  plaqueFrontGeo.dispose();

  const plaqueBackGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.032 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
  const plaqueBack = makeMesh('planter_plaque_back', plaqueBackGeo, matTrim);
  plaqueBack.position.set(0, L.basinBaseY + L.basinH * 0.48, -(L.basinD * 0.5 + plaqueD * 0.38));
  animGroup.add(plaqueBack);
  plaqueBackGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_planter_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.trim,
      primaryColor: '#EFE7D4',
      accentColor: pal.foliage
    });
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.08 });

  mountSurfaceDecal('planter_front_crest', plaqueFront, matCrestDecal, [plaqueW * 0.74, plaqueH * 0.68], {
    face: '+z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('planter_back_crest', plaqueBack, matCrestDecal, [plaqueW * 0.74, plaqueH * 0.68], {
    face: '-z', insideRecess: true, recessDepth: 0.016 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.016 * S], [0.034 * S, 0.028 * S], [0, 0.032 * S]
  ], 12);
  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ros = makeMesh(`planter_side_rosette_${tag}`, rosetteGeo, matTrim);
    ros.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ros.position.set(sx * (L.basinW * 0.5 - 0.004 * S), L.basinBaseY + L.basinH * 0.54, 0);
    animGroup.add(ros);

    const ring = makeMesh(`planter_side_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.basinW * 0.5 + 0.026 * S), L.basinBaseY + L.basinH * 0.45, 0);
    animGroup.add(ring);
  }
  rosetteGeo.dispose();
  ringGeo.dispose();

  // 4. Sculpted soil bed, garden pebbles & moss cushions
  const soilGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.48, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8,
    scaleX: (L.innerW * 0.52) / (Math.min(L.innerW, L.innerD) * 0.48),
    scaleY: 0.36,
    scaleZ: (L.innerD * 0.52) / (Math.min(L.innerW, L.innerD) * 0.48),
    seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_bed', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.034 * S, 0)));
  for (const [pi, px, pz, sc] of [
    [1, -L.innerW * 0.28, L.innerD * 0.26, 1.05],
    [2, L.innerW * 0.22, -L.innerD * 0.24, 0.85],
    [3, -L.innerW * 0.06, L.innerD * 0.30, 0.78]
  ]) {
    const peb = makeMesh(`soil_pebble_${pi}`, pebbleGeo, matStone);
    peb.scale.set(sc * 1.2, sc * 0.65, sc);
    peb.position.set(px, L.soilY + 0.045 * S, pz);
    peb.rotation.set(0.2 * pi, 0.8 * pi, 0.15 * pi);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 19 });
  const mossClumps = [
    [1, -L.plinthW * 0.38, L.plinthH + 0.012 * S, L.plinthD * 0.42],
    [2, L.plinthW * 0.35, L.plinthH + 0.012 * S, -L.plinthD * 0.40],
    [3, -L.basinW * 0.44, L.rimTopY + 0.008 * S, L.basinD * 0.38]
  ];
  for (const [mi, mx, my, mz] of mossClumps) {
    const moss = makeMesh(`planter_moss_${mi}`, mossGeo, matFoliageDark);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mi * 1.1;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 5. Layered vinyl cloud-puff shrubs
  const bushDefs = bloomTier === 'trimmed_shrubs'
    ? [
      [1, 0, 0, 0.20, 1.25, 0.92, 1.05, matFoliage],
      [2, -0.26, 0.04, 0.16, 1.05, 0.86, 1.0, matFoliageDark],
      [3, 0.26, -0.03, 0.16, 1.05, 0.86, 1.0, matFoliageDark]
    ]
    : [
      [1, 0, -0.02, 0.18, 1.32, 0.86, 1.08, matFoliageDark],
      [2, -0.24, 0.06, 0.15, 1.15, 0.82, 1.05, matFoliage],
      [3, 0.24, 0.05, 0.15, 1.12, 0.84, 1.02, matFoliage],
      [4, -0.14, -0.10, 0.14, 1.08, 0.90, 0.98, matFoliage],
      [5, 0.15, -0.11, 0.14, 1.10, 0.88, 1.02, matFoliageDark],
      [6, 0.02, 0.11, 0.13, 1.20, 0.76, 0.92, matFoliage]
    ];

  for (const [bi, rx, rz, rad, sx, sy, sz, matB] of bushDefs) {
    const bGeo = makeSmoothBlob(rad * S, {
      wSeg: 12, hSeg: 9, amp: 0.11, freq: 3.1, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + bi * 7
    });
    const bush = makeMesh(`foliage_shrub_${bi}`, bGeo, matB);
    bush.position.set(rx * L.innerW * 1.15, L.soilY + rad * S * sy * 0.72 + 0.02 * S, rz * L.innerD * 1.15);
    bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(bush);
    bGeo.dispose();
  }

  // 6. Trailing front-left ivy vine (hero asymmetry)
  const vineStartX = -L.innerW * 0.34;
  const vinePts = [
    [vineStartX, L.soilY + 0.06 * S, L.innerD * 0.36],
    [vineStartX - 0.04 * S, L.rimTopY + 0.035 * S, L.basinD * 0.5 + 0.015 * S],
    [vineStartX - 0.06 * S, L.rimTopY - 0.09 * S, L.basinD * 0.5 + 0.048 * S],
    [vineStartX - 0.03 * S, L.rimTopY - 0.21 * S, L.basinD * 0.5 + 0.036 * S]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.013 * S, 0.011 * S, 0.009 * S, 0.005 * S], 12, 6);
  animGroup.add(makeMesh('planter_trailing_vine', vineGeo, matFoliageDark));
  vineGeo.dispose();

  const leafGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.36, scaleZ: 1.35, seed: 41 });
  for (const [li, pt] of vinePts.slice(1).entries()) {
    const lf = makeMesh(`trailing_vine_leaf_${li + 1}`, leafGeo, li % 2 === 0 ? matFoliage : matFoliageDark);
    lf.position.set(pt[0] + (li === 1 ? -0.024 * S : 0.022 * S), pt[1], pt[2] + 0.012 * S);
    lf.rotation.set(0.65, (li - 1) * 0.5, 0.25);
    animGroup.add(lf);
  }
  leafGeo.dispose();

  // 7. Asymmetric miniature brass garden stake lantern (right-rear soil corner)
  const lantX = L.innerW * 0.34;
  const lantZ = -L.innerD * 0.22;
  const lantBaseY = L.soilY + 0.02 * S;
  const lantHookTopY = L.rimTopY + 0.44 * S;
  const lantDropX = lantX + 0.085 * S;
  const stakePts = [
    [lantX, lantBaseY - 0.04 * S, lantZ],
    [lantX, lantHookTopY - 0.08 * S, lantZ],
    [lantX + 0.032 * S, lantHookTopY, lantZ],
    [lantDropX, lantHookTopY - 0.015 * S, lantZ],
    [lantDropX, lantHookTopY - 0.065 * S, lantZ]
  ];
  const stakeGeo = makeTaperedTube(stakePts, 0.011 * S, 16, 8);
  animGroup.add(markNamedPart(makeMesh('garden_lantern_stake', stakeGeo, matIron)));
  stakeGeo.dispose();

  const lantCenterY = lantHookTopY - 0.135 * S;
  const lantCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.048 * S, 0.022 * S], [0.020 * S, 0.045 * S], [0, 0.056 * S]
  ], 12);
  const lantCap = makeMesh('garden_lantern_cap', lantCapGeo, matBrass);
  lantCap.position.set(lantDropX, lantCenterY + 0.042 * S, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantBaseGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, 0.018 * S], [0, 0.020 * S]
  ], 12);
  const lantBase = makeMesh('garden_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantDropX, lantCenterY - 0.062 * S, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  const lantGlassGeo = new THREE.CylinderGeometry(0.038 * S, 0.034 * S, 0.086 * S, 10);
  const lantGlass = makeMesh('garden_lantern_glass', lantGlassGeo, matGlass, false);
  lantGlass.position.set(lantDropX, lantCenterY, lantZ);
  animGroup.add(lantGlass);
  lantGlassGeo.dispose();

  const lantCoreGeo = new THREE.OctahedronGeometry(0.020 * S, 0);
  const lantCore = markNamedPart(makeMesh('garden_lantern_core', bakeConvexEdgeHighlight(makeFaceted(lantCoreGeo)), matGlow, false));
  lantCore.position.set(lantDropX, lantCenterY, lantZ);
  animGroup.add(lantCore);
  lantCoreGeo.dispose();

  // 8. Structure branch: trimmed_shrubs (corner stone orbs) vs lush_bouquet / arch_trellis (sculpted 3D blossoms)
  if (bloomTier === 'trimmed_shrubs') {
    const orbGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.032 * S, 0.018 * S], [0.048 * S, 0.046 * S],
      [0.042 * S, 0.074 * S], [0.018 * S, 0.092 * S], [0, 0.098 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const orb = makeMesh(`planter_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, orbGeo, matTrim);
        orb.position.set(
          sx * (L.basinW * 0.5 - L.wallThick * 0.30 + L.rimOverhang * 0.46),
          L.rimTopY + 0.008 * S,
          sz * (L.basinD * 0.5 - L.wallThick * 0.30 + L.rimOverhang * 0.46)
        );
        animGroup.add(orb);
      }
    }
    orbGeo.dispose();
  } else {
    const petalGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.92, scaleY: 0.42, scaleZ: 1.38, seed: 53 });
    const stamenGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const dewGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

    const flowerDefs = [
      [1, 0.0, 0.0, 0.30, 1.12, matPetalA, true],
      [2, -0.25, 0.14, 0.25, 1.0, matPetalB, false],
      [3, 0.24, 0.16, 0.24, 0.96, matPetalA, true],
      [4, -0.18, -0.16, 0.27, 0.98, matPetalA, false],
      [5, 0.14, -0.18, 0.26, 0.95, matPetalB, false],
      [6, -0.34, -0.02, 0.21, 0.88, matPetalB, true],
      [7, 0.06, 0.22, 0.21, 0.90, matPetalB, false],
      [8, 0.31, -0.05, 0.22, 0.92, matPetalA, false]
    ];

    for (const [fi, rx, rz, hOff, fScale, pMat, hasDew] of flowerDefs) {
      const fx = rx * L.innerW;
      const fz = rz * L.innerD;
      const topY = L.soilY + hOff * S;
      const stemGeo = makeTaperedTube(
        [[fx * 0.82, L.soilY, fz * 0.82], [fx * 0.94, L.soilY + hOff * 0.52 * S, fz * 0.94], [fx, topY, fz]],
        [0.011 * S, 0.009 * S, 0.007 * S], 8, 6
      );
      animGroup.add(makeMesh(`flower_stem_${fi}`, stemGeo, matFoliageDark));
      stemGeo.dispose();

      const headGroup = new THREE.Group();
      headGroup.name = `flower_blossom_${fi}`;
      headGroup.position.set(fx, topY, fz);
      headGroup.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);

      const centerMesh = makeMesh(`flower_stamen_${fi}`, stamenGeo, matBrass);
      centerMesh.scale.setScalar(fScale);
      headGroup.add(centerMesh);

      for (let pi = 0; pi < 5; pi++) {
        const ang = (pi / 5) * Math.PI * 2;
        const pet = makeMesh(`flower_${fi}_petal_${pi + 1}`, petalGeo, pMat);
        pet.scale.setScalar(fScale);
        pet.position.set(Math.sin(ang) * 0.042 * S * fScale, 0.006 * S * fScale, Math.cos(ang) * 0.042 * S * fScale);
        pet.rotation.set(-0.28, ang, 0);
        headGroup.add(pet);
      }

      if (hasDew) {
        const dew = makeMesh(`flower_firefly_dew_${fi}`, dewGeo, matGlow, false);
        dew.position.set(0.012 * S, 0.026 * S * fScale, 0.010 * S);
        headGroup.add(dew);
      }

      animGroup.add(headGroup);
    }
    petalGeo.dispose();
    stamenGeo.dispose();
    dewGeo.dispose();
  }

  // 9. Optional sculpted wrought-iron trellis arch + climbing roses
  let trellisGroup = null;
  if (bloomTier === 'arch_trellis') {
    trellisGroup = new THREE.Group();
    trellisGroup.name = 'planter_trellis_group';
    const archHalfW = L.basinW * 0.5 - L.wallThick * 0.30 + L.rimOverhang * 0.46;
    const archBaseY = L.rimTopY - 0.024 * S;
    const archZOff = 0.075 * S;

    for (const [ti, tz] of [[1, -archZOff], [2, archZOff]]) {
      const archPts = [];
      for (let k = 0; k <= 12; k++) {
        const u = k / 12;
        const theta = Math.PI * (1 - u);
        const ax = Math.cos(theta) * archHalfW;
        const ay = archBaseY + Math.sin(theta) * L.trellisH;
        archPts.push([ax, ay, tz]);
      }
      const archGeo = makeTaperedTube(archPts, 0.016 * S, 24, 8);
      trellisGroup.add(markNamedPart(makeMesh(`trellis_arch_rail_${ti}`, archGeo, matIron)));
      archGeo.dispose();
    }

    for (const [ri, u] of [[1, 0.18], [2, 0.36], [3, 0.50], [4, 0.64], [5, 0.82]]) {
      const theta = Math.PI * (1 - u);
      const rx = Math.cos(theta) * archHalfW;
      const ry = archBaseY + Math.sin(theta) * L.trellisH;
      makeStrutBetween(`trellis_rung_${ri}`, [rx, ry, -archZOff], [rx, ry, archZOff], 0.011 * S, matIron, {
        parent: trellisGroup, embed: 0.012 * S
      });
    }

    const finialGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.022 * S, 0.025 * S], [0.036 * S, 0.068 * S],
      [0.014 * S, 0.115 * S], [0, 0.155 * S]
    ], 10);
    const apexFinial = markNamedPart(makeMesh('trellis_apex_finial', finialGeo, matBrass));
    apexFinial.position.set(0, archBaseY + L.trellisH - 0.012 * S, 0);
    trellisGroup.add(apexFinial);
    finialGeo.dispose();

    const climbLeafGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.15, seed: 77 });
    const climbBloomGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1, seed: 83 });
    for (const [ci, u, zBias] of [[1, 0.22, 0.02], [2, 0.38, -0.02], [3, 0.68, 0.02]]) {
      const theta = Math.PI * (1 - u);
      const cx = Math.cos(theta) * (archHalfW - 0.01 * S);
      const cy = archBaseY + Math.sin(theta) * L.trellisH;
      const cLeaf = makeMesh(`trellis_vine_puff_${ci}`, climbLeafGeo, ci % 2 === 0 ? matFoliage : matFoliageDark);
      cLeaf.position.set(cx, cy, zBias * S);
      trellisGroup.add(cLeaf);

      const cBloom = makeMesh(`trellis_vine_bloom_${ci}`, climbBloomGeo, ci === 2 ? matPetalB : matPetalA);
      cBloom.position.set(cx, cy + 0.032 * S, (zBias + 0.036) * S);
      trellisGroup.add(cBloom);
    }
    climbLeafGeo.dispose();
    climbBloomGeo.dispose();

    animGroup.add(trellisGroup);
  }

  // 10. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.rimTopY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('vfx_emitter', animGroup, [0, L.rimTopY + 0.32 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinthMesh, basinMesh], {
    name: 'col_planter_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (trellisGroup) {
    addAutoCollider(trellisGroup, {
      name: 'col_planter_trellis',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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