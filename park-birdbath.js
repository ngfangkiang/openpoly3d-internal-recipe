// Asset: park_birdbath | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi park stone birdbath on octagonal turf plinth with fluted baluster, concave water basin, floating lily blossom, optional perched songbird & solar garden lantern.

export const meta = {
  id: 'park_birdbath',
  name: 'Park Birdbath',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'park_decor', 'water_basin', 'customizable_colorway'],
  sceneTags: ['park', 'birdbath', 'garden', 'nature', 'stone', 'water', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    rim_perch: 'Top rim of the birdbath basin for perching songbirds or small garden critters',
    basin_center: 'Water surface center inside the basin for floating blossoms, lilies, or ripple VFX',
    plinth_accent: 'Side corner of the turf plinth for placing small park pebbles, lanterns, or planters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_park',
      options: ['limestone_park', 'mossy_granite', 'terracotta_garden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.65,
      max: 1.15,
      step: 0.05
    },
    hasPerchedBird: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGardenLantern: {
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
      label: 'Classic Park Birdbath',
      values: {
        colorway: 'limestone_park',
        accentColor: '',
        pedestalHeight: 0.88,
        hasPerchedBird: true,
        hasGardenLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Garden Basin',
      values: {
        colorway: 'terracotta_garden',
        accentColor: '',
        pedestalHeight: 0.68,
        hasPerchedBird: false,
        hasGardenLantern: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Estate Birdbath',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        pedestalHeight: 1.12,
        hasPerchedBird: true,
        hasGardenLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Park Sanctuary',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.94,
        hasPerchedBird: true,
        hasGardenLantern: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Minimalist Courtyard Fountain',
      values: {
        colorway: 'terracotta_garden',
        accentColor: '#00E5FF',
        pedestalHeight: 1.02,
        hasPerchedBird: false,
        hasGardenLantern: true,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'park_stone_lantern',
    'garden_flower_planter',
    'park_water_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeGroundFoliageClump,
    makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_park', 'mossy_granite', 'terracotta_garden'], 'limestone_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.65, 1.15, 0.88);
  const hasPerchedBird = options.hasPerchedBird !== undefined ? Boolean(options.hasPerchedBird) : true;
  const hasGardenLantern = options.hasGardenLantern !== undefined ? Boolean(options.hasGardenLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pedestalHeight,
    hasPerchedBird,
    hasGardenLantern,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    limestone_park: {
      stone: '#D8D0C2',
      trim: '#EAE3D6',
      curb: '#9EA5AD',
      grass: '#56A846',
      moss: '#3E8A44',
      brass: '#D4A24C',
      iron: '#3A414A',
      water: '#68C7E8',
      waterDeep: '#356E82',
      bird: '#3B82D6',
      belly: '#FFF5E4',
      beak: '#F29C38',
      lotus: '#FF7EA5',
      glow: '#FF9E2C'
    },
    mossy_granite: {
      stone: '#8B939B',
      trim: '#A8B0B8',
      curb: '#69717A',
      grass: '#458F46',
      moss: '#2E6F40',
      brass: '#B89E5A',
      iron: '#323842',
      water: '#5BC2D6',
      waterDeep: '#2A5C6B',
      bird: '#D95F43',
      belly: '#FDEEDB',
      beak: '#F0A43B',
      lotus: '#FFE27A',
      glow: '#FF9E2C'
    },
    terracotta_garden: {
      stone: '#C67B59',
      trim: '#DE9A78',
      curb: '#A38B78',
      grass: '#64AD49',
      moss: '#488E42',
      brass: '#D9A44B',
      iron: '#453B36',
      water: '#72D1E6',
      waterDeep: '#3A7485',
      bird: '#E8A838',
      belly: '#FFF6E8',
      beak: '#D96B2B',
      lotus: '#FF94B2',
      glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_park;
  const accentHex = resolveHex(accentColor, pal.glow);
  const birdHex = accentColor ? accentHex : pal.bird;

  const S = scaleVal;
  const rPlinth = 0.44 * S;
  const curbH = 0.056 * S;
  const turfH = 0.024 * S;
  const turfTopY = curbH + turfH * 0.65;
  const rBase1 = 0.25 * S;
  const hBase1 = 0.072 * S;
  const rBase2 = 0.195 * S;
  const hBase2 = 0.056 * S;
  const colBotY = turfTopY + hBase1 + hBase2 - 0.022 * S;
  const basinH = 0.148 * S;
  const totalH = pedestalHeight * S;
  const colH = Math.max(0.24 * S, totalH - colBotY - basinH * 0.78);
  const basinBotY = colBotY + colH - 0.018 * S;
  const basinRimY = basinBotY + basinH;
  const rBasinOuter = 0.315 * S;
  const rBasinInner = 0.258 * S;
  const rColBelly = 0.114 * S;
  const rColNeck = 0.068 * S;
  const rColCap = 0.142 * S;
  const waterY = basinRimY - 0.030 * S;
  const rWater = rBasinInner - 0.008 * S;
  const rLantern = 0.062 * S;

  const L = strictLayout({
    S,
    rPlinth,
    curbH,
    turfH,
    turfTopY,
    rBase1,
    hBase1,
    rBase2,
    hBase2,
    colBotY,
    colH,
    basinH,
    basinBotY,
    basinRimY,
    rBasinOuter,
    rBasinInner,
    rColBelly,
    rColNeck,
    rColCap,
    waterY,
    rWater,
    rLantern,
    hasPerchedBird,
    hasGardenLantern
  });

  const matStone = makeMat('mat_birdbath_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_birdbath_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone'
  });
  const matCurb = makeMat('mat_plinth_curb', 'stone_mineral', {
    color: pal.curb,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGrass = makeMat('mat_plinth_grass', 'primary_surface', {
    color: pal.grass,
    roughness: 0.86,
    metalness: 0.0,
    aoBottom: 0.56
  });
  const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.0,
    aoBottom: 0.52
  });
  const matBrass = makeMat('mat_park_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_park_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matWaterDeep = makeMat('mat_water_deep', 'secondary_trim', {
    color: pal.waterDeep,
    roughness: 0.42,
    metalness: 0.08
  });
  const matWater = makeMat('mat_water_surface', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matLotus = makeMat('mat_lotus_petal', 'cloth_accent', {
    color: pal.lotus,
    roughness: 0.46,
    metalness: 0.02
  });
  const matBirdBody = makeMat('mat_bird_body', 'organic_skin', {
    color: birdHex,
    roughness: 0.44,
    metalness: 0.04
  });
  const matBirdBelly = makeMat('mat_bird_belly', 'secondary_trim', {
    color: pal.belly,
    roughness: 0.48,
    metalness: 0.02
  });
  const matBirdBeak = makeMat('mat_bird_beak', 'organic_skin', {
    color: pal.beak,
    roughness: 0.36,
    metalness: 0.04
  });
  const matBirdEye = makeMat('mat_bird_eye', 'glass_clear', {
    color: '#1A1F26',
    roughness: 0.09,
    metalness: 0.18
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLotusCore = makeMat('mat_lotus_core', 'emissive_core', {
    color: '#FFE066',
    roughness: 0.24,
    metalness: 0.05,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 0.95 : 0.05,
    dayEmissive: '#FFE066',
    dayEmissiveIntensity: 0.05,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const grassTex = makeFoliageAlphaTexture('grass_tuft', {
    size: 128,
    seed: 17,
    baseColor: pal.moss,
    tipColor: pal.grass
  });
  const matGrassTuft = makeMat('mat_grass_tuft', 'primary_surface', {
    color: '#FFFFFF',
    map: grassTex,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.80,
    metalness: 0.0,
    aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_park;
    const gHex = rHex(applied.accentColor, p.glow);
    const bHex = applied.accentColor ? gHex : p.bird;
    if (matByName.mat_birdbath_stone) matByName.mat_birdbath_stone.color.set(p.stone);
    if (matByName.mat_birdbath_trim) matByName.mat_birdbath_trim.color.set(p.trim);
    if (matByName.mat_plinth_curb) matByName.mat_plinth_curb.color.set(p.curb);
    if (matByName.mat_plinth_grass) matByName.mat_plinth_grass.color.set(p.grass);
    if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
    if (matByName.mat_park_brass) matByName.mat_park_brass.color.set(p.brass);
    if (matByName.mat_park_iron) matByName.mat_park_iron.color.set(p.iron);
    if (matByName.mat_water_deep) matByName.mat_water_deep.color.set(p.waterDeep);
    if (matByName.mat_water_surface) matByName.mat_water_surface.color.set(p.water);
    if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.lotus);
    if (matByName.mat_bird_body) matByName.mat_bird_body.color.set(bHex);
    if (matByName.mat_bird_belly) matByName.mat_bird_belly.color.set(p.belly);
    if (matByName.mat_bird_beak) matByName.mat_bird_beak.color.set(p.beak);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
    if (matByName.mat_lotus_core) {
      setDayEmissive(matByName.mat_lotus_core, '#FFE066', 0.05);
      setNightEmissive(matByName.mat_lotus_core, gHex, 0.95);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Miniature Park Plinth (Octagonal Stone Curb + Raised Grass Turf Pad)
  const curbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rPlinth), L.curbH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.04 * S,
    bevelSegments: 2
  }));
  const curbMesh = markNamedPart(makeMesh('birdbath_plinth_curb', curbGeo, matCurb));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const turfProfile = [
    [0, 0],
    [L.rPlinth * 0.89, 0],
    [L.rPlinth * 0.90, L.turfH * 0.45],
    [L.rPlinth * 0.85, L.turfH * 0.88],
    [L.rPlinth * 0.50, L.turfH],
    [0, L.turfH]
  ];
  const turfGeo = makeLatheProfile(turfProfile, lodSeg(24, 14));
  const turfMesh = markNamedPart(makeMesh('birdbath_turf_pad', turfGeo, matGrass));
  turfMesh.position.set(0, L.curbH - 0.006 * S, 0);
  animGroup.add(turfMesh);
  turfGeo.dispose();

  // 2. Stepped Octagonal Stone Pedestal Base
  const base1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase1), L.hBase1, 0.011 * S, {
    axis: 'y',
    cornerRadius: 0.025 * S,
    bevelSegments: 2
  }));
  const base1Mesh = markNamedPart(makeMesh('birdbath_base_tier1', base1Geo, matStone));
  base1Mesh.position.set(0, L.turfTopY - 0.012 * S + L.hBase1 * 0.5, 0);
  animGroup.add(base1Mesh);
  base1Geo.dispose();

  const base2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rBase2), L.hBase2, 0.010 * S, {
    axis: 'y',
    cornerRadius: 0.020 * S,
    bevelSegments: 2
  }));
  const base2Mesh = markNamedPart(makeMesh('birdbath_base_tier2', base2Geo, matStoneTrim));
  base2Mesh.position.set(0, L.turfTopY - 0.012 * S + L.hBase1 - 0.010 * S + L.hBase2 * 0.5, 0);
  animGroup.add(base2Mesh);
  base2Geo.dispose();

  // Engraved Park Plaque on front face of Tier 1
  const plaqueBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.5));
  const plaqueBack = markNamedPart(makeMesh('birdbath_plaque_frame', plaqueBackGeo, matBrass));
  plaqueBack.position.set(0, L.turfTopY - 0.012 * S + L.hBase1 * 0.52, L.rBase1 * Math.cos(Math.PI / 8) + 0.005 * S);
  animGroup.add(plaqueBack);
  plaqueBackGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_park_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2F22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D487';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK GARDEN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35, transparent: false });
  mountSurfaceDecal('birdbath_plaque_decal', plaqueBack, matPlaqueDecal, [0.125 * S, 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpted Classical Baluster Column + 8 Vertical Flutes + Brass Collar
  const colProfile = [
    [0, 0],
    [L.rColCap * 1.05, 0],
    [L.rColCap * 1.08, L.colH * 0.07],
    [L.rColNeck * 1.25, L.colH * 0.14],
    [L.rColBelly * 0.92, L.colH * 0.26],
    [L.rColBelly, L.colH * 0.40],
    [L.rColBelly * 0.94, L.colH * 0.54],
    [L.rColNeck * 1.08, L.colH * 0.70],
    [L.rColNeck, L.colH * 0.82],
    [L.rColCap * 0.92, L.colH * 0.91],
    [L.rColCap * 1.04, L.colH * 0.97],
    [L.rColCap, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colProfile, lodSeg(24, 14));
  const colMesh = markNamedPart(makeMesh('birdbath_column', colGeo, matStone));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const fluteCount = 8;
  const flutePts = [
    [0, L.colH * 0.16, L.rColNeck * 1.12],
    [0, L.colH * 0.38, L.rColBelly * 0.97],
    [0, L.colH * 0.56, L.rColBelly * 0.88],
    [0, L.colH * 0.72, L.rColNeck * 1.02]
  ];
  const fluteGeo = makeTaperedTube(flutePts, [0.011 * S, 0.017 * S, 0.015 * S, 0.009 * S], 10, 6);
  for (let i = 0; i < fluteCount; i++) {
    const a = (i / fluteCount) * Math.PI * 2;
    const flute = makeMesh(`birdbath_flute_${i + 1}`, fluteGeo, matStoneTrim);
    flute.position.set(0, L.colBotY, 0);
    flute.rotation.y = a;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const collarY = L.colBotY + L.colH * 0.80;
  const collarGeo = new THREE.TorusGeometry(L.rColNeck + 0.006 * S, 0.014 * S, 10, lodSeg(22, 14));
  const collarMesh = markNamedPart(makeMesh('birdbath_neck_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const rDot = makeMesh(`birdbath_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rDot.position.set(Math.sin(a) * (L.rColNeck + 0.018 * S), collarY, Math.cos(a) * (L.rColNeck + 0.018 * S));
    animGroup.add(rDot);
  }
  rivetGeo.dispose();

  // 4. Watertight Concave Scalloped Stone Basin + Gadroon Bosses
  const basinProfile = [
    [0, 0],
    [L.rColCap * 0.96, 0],
    [L.rBasinOuter * 0.62, L.basinH * 0.16],
    [L.rBasinOuter * 0.84, L.basinH * 0.42],
    [L.rBasinOuter * 0.97, L.basinH * 0.72],
    [L.rBasinOuter, L.basinH * 0.88],
    [L.rBasinOuter * 0.96, L.basinH],
    [L.rBasinInner + 0.014 * S, L.basinH],
    [L.rBasinInner, L.basinH * 0.92],
    [L.rBasinInner * 0.93, L.basinH * 0.60],
    [L.rBasinInner * 0.72, L.basinH * 0.42],
    [0, L.basinH * 0.36]
  ];
  const basinGeo = makeLatheProfile(basinProfile, lodSeg(28, 16));
  const basinMesh = markNamedPart(makeMesh('birdbath_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBotY, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const gadroonCount = 12;
  const gadroonGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.85, scaleY: 1.15, scaleZ: 0.70, seed: 3 });
  for (let i = 0; i < gadroonCount; i++) {
    const a = (i / gadroonCount) * Math.PI * 2;
    const rPos = L.rBasinOuter * 0.85;
    const boss = makeMesh(`birdbath_gadroon_${i + 1}`, gadroonGeo, matStoneTrim);
    boss.position.set(Math.sin(a) * rPos, L.basinBotY + L.basinH * 0.56, Math.cos(a) * rPos);
    boss.rotation.set(0.45, a, 0);
    animGroup.add(boss);
  }
  gadroonGeo.dispose();

  // Brass rim clasps (front + back for 360° polish)
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.030 * S, 0.008 * S, 2, 2.4));
  for (const [ci, sz] of [[1, 1], [2, -1]]) {
    const clasp = makeMesh(`birdbath_rim_clasp_${ci}`, claspGeo, matBrass);
    clasp.position.set(0, L.basinRimY - 0.022 * S, sz * (L.rBasinOuter - 0.004 * S));
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // 5. Water Basin Liner + Translucent Water Surface + Lily Pads & Lotus Blossom
  const waterFloorGeo = new THREE.CylinderGeometry(L.rWater * 0.84, L.rWater * 0.72, 0.014 * S, lodSeg(20, 12));
  const waterFloor = makeMesh('birdbath_water_liner', waterFloorGeo, matWaterDeep, false);
  waterFloor.position.set(0, L.basinBotY + L.basinH * 0.42, 0);
  animGroup.add(waterFloor);
  waterFloorGeo.dispose();

  const waterProfile = [
    [0, 0],
    [L.rWater, 0],
    [L.rWater, 0.008 * S],
    [L.rWater * 0.70, 0.012 * S],
    [0, 0.012 * S]
  ];
  const waterGeo = makeLatheProfile(waterProfile, lodSeg(24, 14));
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.008 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const makeLilyPadPts = (rPad) => {
    const pts = [[0, 0]];
    const segs = 14;
    for (let i = 0; i <= segs; i++) {
      const a = 0.28 + (i / segs) * (Math.PI * 2 - 0.56);
      pts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
    }
    return pts;
  };
  const lily1Geo = makeBeveledExtrude(makeLilyPadPts(0.068 * S), 0.009 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
  const lily1 = markNamedPart(makeMesh('birdbath_lily_pad_1', lily1Geo, matMoss));
  lily1.position.set(-0.075 * S, L.waterY + 0.004 * S, 0.045 * S);
  lily1.rotation.y = 0.6;
  animGroup.add(lily1);
  lily1Geo.dispose();

  const lily2Geo = makeBeveledExtrude(makeLilyPadPts(0.048 * S), 0.008 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
  const lily2 = makeMesh('birdbath_lily_pad_2', lily2Geo, matGrass);
  lily2.position.set(0.065 * S, L.waterY + 0.004 * S, -0.072 * S);
  lily2.rotation.y = -2.1;
  animGroup.add(lily2);
  lily2Geo.dispose();

  const petalGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.72, scaleY: 0.55, scaleZ: 1.45, seed: 5 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const petal = makeMesh(`birdbath_lotus_petal_${i + 1}`, petalGeo, matLotus);
    petal.position.set(
      -0.075 * S + Math.sin(a) * 0.019 * S,
      L.waterY + 0.016 * S,
      0.045 * S + Math.cos(a) * 0.019 * S
    );
    petal.rotation.set(-0.32, a, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const lotusCore = makeMesh('birdbath_lotus_core', new THREE.SphereGeometry(0.013 * S, 8, 6), matLotusCore, false);
  lotusCore.position.set(-0.075 * S, L.waterY + 0.020 * S, 0.045 * S);
  animGroup.add(lotusCore);

  // 6. Optional Perched Vinyl Chibi Songbird on Rim (Hero Asymmetry)
  if (L.hasPerchedBird) {
    const birdAngle = -0.52;
    const rRimMid = (L.rBasinOuter + L.rBasinInner) * 0.5;
    const bx = Math.sin(birdAngle) * rRimMid;
    const bz = Math.cos(birdAngle) * rRimMid;
    const birdGroup = markNamedPart(new THREE.Group());
    birdGroup.name = 'birdbath_songbird';
    birdGroup.position.set(bx, L.basinRimY, bz);
    birdGroup.rotation.y = birdAngle + Math.PI * 0.72;
    animGroup.add(birdGroup);

    const bodyGeo = makeSmoothBlob(0.052 * S, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 0.88, scaleY: 0.86, scaleZ: 1.24, seed: 11 });
    const birdBody = makeMesh('songbird_body', bodyGeo, matBirdBody);
    birdBody.position.set(0, 0.056 * S, 0);
    birdBody.rotation.x = -0.18;
    birdGroup.add(birdBody);
    bodyGeo.dispose();

    const bellyGeo = makeSmoothBlob(0.040 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.84, scaleY: 0.82, scaleZ: 1.05, seed: 12 });
    const birdBelly = makeMesh('songbird_belly', bellyGeo, matBirdBelly);
    birdBelly.position.set(0, 0.046 * S, 0.014 * S);
    birdGroup.add(birdBelly);
    bellyGeo.dispose();

    const headGeo = makeSmoothBlob(0.042 * S, { wSeg: 14, hSeg: 10, amp: 0.02, scaleX: 1.0, scaleY: 0.96, scaleZ: 1.02, seed: 13 });
    const birdHead = makeMesh('songbird_head', headGeo, matBirdBody);
    birdHead.position.set(0, 0.098 * S, 0.036 * S);
    birdGroup.add(birdHead);
    headGeo.dispose();

    const beakGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.008 * S, 0.016 * S], [0, 0.028 * S]], 10);
    const birdBeak = makeMesh('songbird_beak', beakGeo, matBirdBeak);
    birdBeak.position.set(0, 0.095 * S, 0.072 * S);
    birdBeak.rotation.x = Math.PI * 0.52;
    birdGroup.add(birdBeak);
    beakGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.0085 * S, 8, 8);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`songbird_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matBirdEye, false);
      eye.position.set(sx * 0.026 * S, 0.104 * S, 0.064 * S);
      birdGroup.add(eye);
    }
    eyeGeo.dispose();

    const wingGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.34, scaleY: 0.62, scaleZ: 1.32, seed: 14 });
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`songbird_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBirdBody);
      wing.position.set(sx * 0.040 * S, 0.062 * S, -0.006 * S);
      wing.rotation.set(-0.20, sx * 0.14, sx * -0.18);
      birdGroup.add(wing);
    }
    wingGeo.dispose();

    const tailGeo = makeRoundedBox(0.034 * S, 0.012 * S, 0.072 * S, 0.005 * S, 2, 2.4, 1.25);
    const birdTail = makeMesh('songbird_tail', tailGeo, matBirdBody);
    birdTail.position.set(0, 0.064 * S, -0.076 * S);
    birdTail.rotation.x = 0.42;
    birdGroup.add(birdTail);
    tailGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `songbird_leg_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.018 * S, 0.026 * S, 0.004 * S],
        [sx * 0.018 * S, -0.010 * S, 0.008 * S],
        0.0055 * S,
        matBirdBeak,
        { parent: birdGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }
  }

  // 7. Optional Asymmetric Solar Garden Stake Lantern on Plinth
  if (L.hasGardenLantern) {
    const lanAngle = 0.86;
    const lanDist = L.rPlinth * 0.70;
    const lx = Math.sin(lanAngle) * lanDist;
    const lz = Math.cos(lanAngle) * lanDist;
    const stakeH = Math.min(L.basinBotY - 0.04 * S, 0.56 * S);
    const hookX = lx - Math.sin(lanAngle) * 0.065 * S;
    const hookZ = lz - Math.cos(lanAngle) * 0.065 * S;

    const stakePts = [
      [lx, L.turfTopY - 0.018 * S, lz],
      [lx, L.turfTopY + stakeH * 0.55, lz],
      [lx, L.turfTopY + stakeH * 0.92, lz],
      [(lx + hookX) * 0.5, L.turfTopY + stakeH + 0.045 * S, (lz + hookZ) * 0.5],
      [hookX, L.turfTopY + stakeH - 0.012 * S, hookZ]
    ];
    const stakeGeo = makeTaperedTube(stakePts, [0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8);
    const stakeMesh = markNamedPart(makeMesh('park_lantern_stake', stakeGeo, matIron));
    animGroup.add(stakeMesh);
    stakeGeo.dispose();

    const lanBaseY = L.turfTopY + stakeH - 0.115 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.08, 0],
      [L.rLantern * 0.96, 0.016 * S],
      [L.rLantern * 0.42, 0.044 * S],
      [0.012 * S, 0.056 * S],
      [0, 0.058 * S]
    ], 8);
    const lanCap = markNamedPart(makeMesh('park_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(hookX, lanBaseY + 0.075 * S, hookZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBotGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.45, 0],
      [L.rLantern * 0.85, 0.016 * S],
      [0, 0.016 * S]
    ], 8);
    const lanBot = makeMesh('park_lantern_bottom', lanBotGeo, matBrass);
    lanBot.position.set(hookX, lanBaseY - 0.008 * S, hookZ);
    animGroup.add(lanBot);
    lanBotGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.58, 0],
      [L.rLantern * 0.66, 0.036 * S],
      [L.rLantern * 0.58, 0.074 * S],
      [0, 0.074 * S]
    ], 12);
    const lanCore = markNamedPart(makeMesh('park_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(hookX, lanBaseY + 0.004 * S, hookZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const rx = Math.sin(a) * L.rLantern * 0.78;
      const rz = Math.cos(a) * L.rLantern * 0.78;
      makeStrutBetween(
        `park_lantern_rib_${i + 1}`,
        [hookX + rx, lanBaseY + 0.004 * S, hookZ + rz],
        [hookX + rx, lanBaseY + 0.080 * S, hookZ + rz],
        0.0048 * S,
        matIron,
        { parent: animGroup, embed: 0.005 * S, radialSeg: 6 }
      );
    }
  }

  // 8. Ground Storytelling: River Pebbles, Vinyl Moss Puffs & Grass Tufts (360° Back-3/4 Polish)
  const pebbleCoords = [
    [-0.27, 0.14, 0.036],
    [-0.22, -0.22, 0.042],
    [0.24, -0.18, 0.038],
    [0.29, 0.08, 0.030],
    [0.08, -0.30, 0.034]
  ];
  for (const [idx, [px, pz, pr]] of pebbleCoords.entries()) {
    const pebGeo = makeSmoothBlob(pr * S, {
      wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.22, scaleY: 0.56, scaleZ: 0.94, seed: 20 + idx
    });
    const peb = makeMesh(`birdbath_pebble_${idx + 1}`, pebGeo, idx % 2 === 0 ? matCurb : matStoneTrim);
    peb.position.set(px * S, L.turfTopY + pr * 0.20 * S, pz * S);
    peb.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
    animGroup.add(peb);
    pebGeo.dispose();
  }

  const mossCoords = [
    [-0.21, -0.11, 0.052],
    [0.19, -0.16, 0.046],
    [-0.14, 0.22, 0.040]
  ];
  for (const [idx, [mx, mz, mr]] of mossCoords.entries()) {
    const mossGeo = makeSmoothBlob(mr * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.10, seed: 30 + idx
    });
    const moss = makeMesh(`birdbath_moss_${idx + 1}`, mossGeo, matMoss);
    moss.position.set(mx * S, L.turfTopY + mr * 0.16 * S, mz * S);
    animGroup.add(moss);
    mossGeo.dispose();
  }

  const tuftCoords = [
    [-0.18, -0.24],
    [0.25, -0.06]
  ];
  for (const [idx, [tx, tz]] of tuftCoords.entries()) {
    const tuft = makeGroundFoliageClump(`birdbath_grass_tuft_${idx + 1}`, matGrassTuft, {
      blades: 5,
      width: 0.085 * S,
      height: 0.095 * S,
      tiltDeg: 18
    });
    tuft.position.set(tx * S, L.turfTopY - 0.008 * S, tz * S);
    tuft.rotation.y = idx * 1.4;
    animGroup.add(tuft);
  }

  // 9. Sockets & Analytical Colliders
  const perchAngle = 0.55;
  const rRimMid = (L.rBasinOuter + L.rBasinInner) * 0.5;
  addSocket('rim_perch', animGroup, [Math.sin(perchAngle) * rRimMid, L.basinRimY, Math.cos(perchAngle) * rRimMid], [0, perchAngle, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('basin_center', animGroup, [0, L.waterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('plinth_accent', animGroup, [-L.rPlinth * 0.56, L.turfTopY, L.rPlinth * 0.34], [0, -0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_birdbath_pedestal',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.basinBotY * 0.5, 0],
    halfExtents: [L.rPlinth * 0.94, L.basinBotY * 0.5, L.rPlinth * 0.94],
    layer: 'architecture'
  });
  addAutoCollider(basinMesh, {
    name: 'col_birdbath_basin',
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