// Asset: pedestal_bird_bowl | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi stone pedestal bird bowl with stepped octagonal plinth, fluted baluster, water basin, lily pad, optional perched songbird, and spiraling ivy.

export const meta = {
  id: 'pedestal_bird_bowl',
  name: 'Pedestal Bird Bowl',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'garden_decor', 'water_basin', 'customizable_colorway'],
  sceneTags: ['garden', 'birdbath', 'bird_bowl', 'pedestal', 'stone', 'nature', 'courtyard', 'water'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    bowl_center: 'Center of the water basin for floating lilies, orbs, or water VFX',
    rim_perch: 'Front-left rim perch for small birds or garden trinkets',
    plinth_front: 'Front plinth step for small garden pebbles or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_limestone',
      options: ['weathered_limestone', 'mossy_granite', 'terracotta_villa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    hasPerchedBird: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGardenVines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Garden Limestone Bird Bowl',
      values: {
        colorway: 'weathered_limestone',
        accentColor: '',
        pedestalHeight: 0.78,
        bowlDiameter: 0.64,
        hasPerchedBird: true,
        hasGardenVines: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Granite Basin',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        pedestalHeight: 0.58,
        bowlDiameter: 0.48,
        hasPerchedBird: false,
        hasGardenVines: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Villa Fountain Bowl',
      values: {
        colorway: 'terracotta_villa',
        accentColor: '',
        pedestalHeight: 1.02,
        bowlDiameter: 0.84,
        hasPerchedBird: true,
        hasGardenVines: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Moonlit Firefly Bird Bowl',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#00E5FF',
        pedestalHeight: 0.82,
        bowlDiameter: 0.68,
        hasPerchedBird: true,
        hasGardenVines: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Terracotta Courtyard Bowl',
      values: {
        colorway: 'terracotta_villa',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.66,
        bowlDiameter: 0.78,
        hasPerchedBird: true,
        hasGardenVines: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'stone_garden_lantern',
    'mossy_garden_bench',
    'carved_stone_planter',
    'stepping_stone_path'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['weathered_limestone', 'mossy_granite', 'terracotta_villa'],
    'weathered_limestone'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.58, 1.02, 0.78);
  const bowlDiameter = clamp(options.bowlDiameter, 0.48, 0.84, 0.64);
  const hasPerchedBird = options.hasPerchedBird !== undefined ? Boolean(options.hasPerchedBird) : true;
  const hasGardenVines = options.hasGardenVines !== undefined ? Boolean(options.hasGardenVines) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, bowlDiameter, hasPerchedBird, hasGardenVines, nightMode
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
    weathered_limestone: {
      stone: '#C6C0B4',
      trim: '#9A9386',
      bronze: '#B88D48',
      moss: '#4F8B46',
      water: '#6AC4DC',
      bird: '#4B8ED4',
      wing: '#2F5E96',
      beak: '#E8A53A',
      petal: '#F4A6B8',
      glow: '#FF9E2C'
    },
    mossy_granite: {
      stone: '#7E8690',
      trim: '#5A616B',
      bronze: '#8F9B7E',
      moss: '#3E7A44',
      water: '#5BB5CC',
      bird: '#E06B52',
      wing: '#A64636',
      beak: '#F2B84B',
      petal: '#F2E6C9',
      glow: '#00E5FF'
    },
    terracotta_villa: {
      stone: '#C97B57',
      trim: '#9C5638',
      bronze: '#D4A24C',
      moss: '#5C8D44',
      water: '#66C8D4',
      bird: '#F0C04E',
      wing: '#C48A28',
      beak: '#D9643A',
      petal: '#FFF3DC',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_limestone;
  const accentHex = resolveHex(accentColor, pal.glow);

  const plinthBaseH = 0.085;
  const plinthStepH = 0.068;
  const plinthTopY = plinthBaseH + plinthStepH;
  const rPlinthBase = clamp(bowlDiameter * 0.42, 0.22, 0.34, 0.27);
  const rPlinthStep = rPlinthBase - 0.044;
  const bowlH = clamp(bowlDiameter * 0.26, 0.13, 0.21, 0.165);
  const shaftH = Math.max(0.28, pedestalHeight - plinthTopY - bowlH * 0.42);
  const shaftBaseY = plinthTopY - 0.012;
  const bowlBaseY = shaftBaseY + shaftH - 0.016;
  const rBowlOuter = bowlDiameter * 0.5;
  const rBowlInner = rBowlOuter - 0.044;
  const rBowlMid = (rBowlOuter + rBowlInner) * 0.5;
  const bowlFloorLocalY = bowlH * 0.36;
  const rimTopY = bowlBaseY + bowlH;
  const waterY = bowlBaseY + bowlH * 0.72;
  const rWater = rBowlInner - 0.010;
  const rShaftFoot = Math.min(rPlinthStep * 0.76, 0.155);
  const rShaftWaist = rShaftFoot * 0.56;
  const rShaftBelly = rShaftFoot * 0.78;
  const rShaftNeck = rShaftFoot * 0.60;
  const rShaftCap = Math.min(rBowlOuter * 0.46, rShaftFoot * 1.06);

  const L = strictLayout({
    plinthBaseH,
    plinthStepH,
    plinthTopY,
    rPlinthBase,
    rPlinthStep,
    bowlH,
    shaftH,
    shaftBaseY,
    bowlBaseY,
    rBowlOuter,
    rBowlInner,
    rBowlMid,
    bowlFloorLocalY,
    rimTopY,
    waterY,
    rWater,
    rShaftFoot,
    rShaftWaist,
    rShaftBelly,
    rShaftNeck,
    rShaftCap
  });

  const matStone = makeMat('mat_bowl_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_bowl_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.76,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_bowl_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_bowl_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.82,
    metalness: 0.02,
    aoBottom: 0.55
  });
  const matWater = makeMat('mat_bowl_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.84,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matBirdBody = makeMat('mat_bird_body', 'cloth_accent', {
    color: pal.bird,
    roughness: 0.44,
    metalness: 0.04
  });
  const matBirdWing = makeMat('mat_bird_wing', 'cloth_accent', {
    color: pal.wing,
    roughness: 0.48,
    metalness: 0.04
  });
  const matBirdBeak = makeMat('mat_bird_beak', 'secondary_trim', {
    color: pal.beak,
    roughness: 0.36,
    metalness: 0.08
  });
  const matPetal = makeMat('mat_lotus_petal', 'cloth_accent', {
    color: pal.petal,
    roughness: 0.46,
    metalness: 0.02
  });
  const matEye = makeMat('mat_bird_eye', 'glass_clear', {
    color: '#1E242B',
    roughness: 0.08,
    metalness: 0.20
  });
  const matGlow = makeMat('mat_bowl_glow', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_limestone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bowl_stone) matByName.mat_bowl_stone.color.set(p.stone);
    if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
    if (matByName.mat_bowl_bronze) matByName.mat_bowl_bronze.color.set(p.bronze);
    if (matByName.mat_bowl_moss) matByName.mat_bowl_moss.color.set(p.moss);
    if (matByName.mat_bowl_water) matByName.mat_bowl_water.color.set(p.water);
    if (matByName.mat_bird_body) matByName.mat_bird_body.color.set(p.bird);
    if (matByName.mat_bird_wing) matByName.mat_bird_wing.color.set(p.wing);
    if (matByName.mat_bird_beak) matByName.mat_bird_beak.color.set(p.beak);
    if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.petal);
    if (matByName.mat_bowl_glow) {
      matByName.mat_bowl_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bowl_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bowl_glow, gHex, 1.45);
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

  // Primary: Stepped Octagonal Stone Plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBase),
    L.plinthBaseH,
    0.012,
    { axis: 'y', cornerRadius: 0.018, bevelSegments: 2 }
  ));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStoneTrim));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthStep),
    L.plinthStepH + 0.008,
    0.010,
    { axis: 'y', cornerRadius: 0.015, bevelSegments: 2 }
  ));
  const plinthStep = markNamedPart(makeMesh('plinth_step', plinthStepGeo, matStone));
  plinthStep.position.set(0, L.plinthBaseH + L.plinthStepH * 0.5 - 0.004, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  // Front Plinth Carved Emblem Plaque + Decal
  const plaqueW = Math.min(0.14, L.rPlinthBase * 0.48);
  const plaqueH = L.plinthBaseH * 0.68;
  const plaqueD = 0.022;
  const plinthFrontFlatZ = L.rPlinthBase * Math.cos(Math.PI / 8);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('plinth_emblem_plaque', plaqueGeo, matStone));
  plaqueMesh.position.set(0, L.plinthBaseH * 0.5, plinthFrontFlatZ - 0.004);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_plinth_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.trim,
      primaryColor: pal.stone,
      accentColor: pal.bronze
    });
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.08 });
  mountSurfaceDecal('plinth_front_crest', plaqueMesh, matCrestDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Primary: Watertight Sculpted Baluster Pedestal Shaft
  const evalShaftRadius = (yWorld) => {
    const t = clamp((yWorld - L.shaftBaseY) / L.shaftH, 0, 1, 0.5);
    if (t < 0.14) {
      const u = t / 0.14;
      return L.rShaftFoot * (1.0 - 0.24 * u);
    }
    if (t < 0.46) {
      const u = (t - 0.14) / 0.32;
      return L.rShaftFoot * 0.76 + (L.rShaftBelly - L.rShaftFoot * 0.76) * Math.sin(u * Math.PI * 0.85);
    }
    if (t < 0.82) {
      const u = (t - 0.46) / 0.36;
      return L.rShaftBelly + (L.rShaftWaist - L.rShaftBelly) * Math.sin(u * Math.PI * 0.78);
    }
    const u = (t - 0.82) / 0.18;
    return L.rShaftNeck + (L.rShaftCap - L.rShaftNeck) * (u * u);
  };

  const shaftPts = [[0, 0]];
  const shaftSteps = 14;
  for (let i = 0; i <= shaftSteps; i++) {
    const t = i / shaftSteps;
    const yLocal = t * L.shaftH;
    shaftPts.push([evalShaftRadius(L.shaftBaseY + yLocal), yLocal]);
  }
  shaftPts.push([0, L.shaftH]);

  const shaftGeo = makeLatheProfile(shaftPts, lodSeg(20, 14), null, 38);
  const shaftMesh = markNamedPart(makeMesh('pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBaseY, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Secondary: 6 Sculpted Vertical Fluting Ribs + Bronze Neck Collar
  const fluteCount = 6;
  for (let i = 0; i < fluteCount; i++) {
    const ang = (i / fluteCount) * Math.PI * 2 + Math.PI / 6;
    const ribPts = [];
    const ribRadii = [];
    for (let s = 0; s <= 6; s++) {
      const t = 0.16 + (s / 6) * 0.64;
      const yW = L.shaftBaseY + t * L.shaftH;
      const rHost = evalShaftRadius(yW) + 0.004;
      ribPts.push([Math.cos(ang) * rHost, yW, Math.sin(ang) * rHost]);
      ribRadii.push(0.011 + 0.005 * Math.sin((s / 6) * Math.PI));
    }
    const ribGeo = makeTaperedTube(ribPts, ribRadii, lodSeg(10, 6), 6, { capEnds: true });
    const ribMesh = makeMesh(`pedestal_flute_${i + 1}`, ribGeo, matStoneTrim);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const collarY = L.shaftBaseY + L.shaftH * 0.82;
  const rCollar = evalShaftRadius(collarY) + 0.006;
  const collarGeo = new THREE.TorusGeometry(rCollar, 0.014, 8, lodSeg(24, 16));
  const collarMesh = markNamedPart(makeMesh('pedestal_collar_ring', collarGeo, matBronze));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Primary: Watertight Sculpted Bird Bowl Basin
  const bowlProfile = [
    [0, 0],
    [L.rShaftCap * 0.96, 0],
    [L.rShaftCap * 1.06, L.bowlH * 0.14],
    [L.rBowlOuter * 0.72, L.bowlH * 0.34],
    [L.rBowlOuter * 0.94, L.bowlH * 0.66],
    [L.rBowlOuter * 1.02, L.bowlH * 0.86],
    [L.rBowlOuter, L.bowlH * 0.96],
    [L.rBowlMid, L.bowlH],
    [L.rBowlInner, L.bowlH * 0.94],
    [L.rBowlInner * 0.90, L.bowlH * 0.68],
    [L.rBowlInner * 0.62, L.bowlH * 0.44],
    [L.rBowlInner * 0.25, L.bowlFloorLocalY + 0.004],
    [0, L.bowlFloorLocalY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(28, 18), null, 42);
  const bowlMesh = markNamedPart(makeMesh('bird_bowl_basin', bowlGeo, matStone));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Secondary: 8 Chunky Rim Medallion Bosses under the Bowl Lip
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.028, 0.026, 0.008, 1, 2.4));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const boss = makeMesh(`bowl_rim_boss_${i + 1}`, bossGeo, matBronze);
    const rBoss = L.rBowlOuter * 0.96;
    boss.position.set(Math.cos(a) * rBoss, L.bowlBaseY + L.bowlH * 0.78, Math.sin(a) * rBoss);
    boss.rotation.y = -a + Math.PI / 2;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // Secondary: Glossy Water Meniscus + Submerged Pebbles + Floating Lily & Lotus
  const waterGeo = makeLatheProfile(
    [[0, 0], [L.rWater, 0], [L.rWater, 0.010], [L.rWater * 0.92, 0.012], [0, 0.012]],
    lodSeg(24, 16),
    null,
    40
  );
  const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY - 0.006, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const pebblePositions = [
    [-0.065, 0.045, 0.022],
    [0.082, -0.032, 0.018],
    [0.015, 0.078, 0.016]
  ];
  for (let i = 0; i < pebblePositions.length; i++) {
    const [px, pz, rPeb] = pebblePositions[i];
    const pebGeo = makeSmoothBlob(rPeb, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 21 + i });
    const peb = makeMesh(`basin_pebble_${i + 1}`, pebGeo, matStoneTrim);
    peb.position.set(px, L.bowlBaseY + L.bowlFloorLocalY + rPeb * 0.42, pz);
    peb.rotation.y = i * 1.1;
    animGroup.add(peb);
    pebGeo.dispose();
  }

  const lilyPts = [];
  const rLily = clamp(L.rWater * 0.34, 0.055, 0.095, 0.072);
  for (let i = 0; i < 12; i++) {
    const a = 0.25 + (i / 11) * (Math.PI * 2 - 0.5);
    lilyPts.push([Math.cos(a) * rLily, Math.sin(a) * rLily]);
  }
  lilyPts.push([0, 0]);
  const lilyGeo = makeBeveledExtrude(lilyPts, 0.008, 0.002, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 });
  const lilyX = -L.rWater * 0.28;
  const lilyZ = L.rWater * 0.22;
  const lilyMesh = markNamedPart(makeMesh('floating_lily_pad', lilyGeo, matMoss));
  lilyMesh.position.set(lilyX, L.waterY + 0.007, lilyZ);
  lilyMesh.rotation.y = 0.45;
  animGroup.add(lilyMesh);
  lilyGeo.dispose();

  const lotusGroup = makeGroup('lotus_blossom');
  lotusGroup.position.set(lilyX + 0.006, L.waterY + 0.011, lilyZ - 0.004);
  animGroup.add(lotusGroup);

  const petalGeo = makeSmoothBlob(0.016, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.55, scaleZ: 1.45, seed: 31 });
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const petal = makeMesh(`lotus_petal_${i + 1}`, petalGeo, matPetal);
    petal.position.set(Math.cos(a) * 0.018, 0.008, Math.sin(a) * 0.018);
    petal.rotation.set(-0.35, -a + Math.PI / 2, 0);
    lotusGroup.add(petal);
  }
  petalGeo.dispose();

  const lotusCoreGeo = new THREE.SphereGeometry(0.014, 10, 8);
  const lotusCore = markNamedPart(makeMesh('lotus_glow_core', lotusCoreGeo, matGlow, false));
  lotusCore.position.set(0, 0.016, 0);
  lotusGroup.add(lotusCore);
  lotusCoreGeo.dispose();

  // Structure Knob 1: Asymmetric Perched Vinyl Songbird on Rim
  if (hasPerchedBird) {
    const birdAngle = 0.58;
    const birdGroup = markNamedPart(makeGroup('perched_songbird'));
    birdGroup.position.set(
      Math.cos(birdAngle) * L.rBowlMid,
      L.rimTopY - 0.006,
      Math.sin(birdAngle) * L.rBowlMid
    );
    birdGroup.rotation.y = -birdAngle - Math.PI * 0.55;
    animGroup.add(birdGroup);

    const footGeo = makeRoundedBox(0.014, 0.014, 0.022, 0.004, 1, 2.2);
    for (const [fIdx, fx] of [[1, -0.014], [2, 0.014]]) {
      const foot = makeMesh(`bird_foot_${fIdx}`, footGeo, matBirdBeak);
      foot.position.set(fx, 0.006, 0.002);
      birdGroup.add(foot);
    }
    footGeo.dispose();

    const bodyGeo = makeSmoothBlob(0.044, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 0.88, scaleY: 0.84, scaleZ: 1.24, seed: 41 });
    const birdBody = makeMesh('bird_body', bodyGeo, matBirdBody);
    birdBody.position.set(0, 0.046, -0.004);
    birdBody.rotation.x = -0.22;
    birdGroup.add(birdBody);
    bodyGeo.dispose();

    const headGeo = makeSmoothBlob(0.032, { wSeg: 12, hSeg: 10, amp: 0.03, scaleX: 0.96, scaleY: 0.94, scaleZ: 1.02, seed: 42 });
    const birdHead = makeMesh('bird_head', headGeo, matBirdBody);
    birdHead.position.set(0, 0.088, 0.026);
    birdGroup.add(birdHead);
    headGeo.dispose();

    const beakGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.006, 0.014], [0, 0.026]], 8, null, 30);
    const birdBeak = makeMesh('bird_beak', beakGeo, matBirdBeak);
    birdBeak.rotation.x = Math.PI / 2 + 0.14;
    birdBeak.position.set(0, 0.086, 0.052);
    birdGroup.add(birdBeak);
    beakGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.0065, 8, 6);
    for (const [eTag, ex] of [['l', 0.024], ['r', -0.024]]) {
      const eye = makeMesh(`bird_eye_${eTag}`, eyeGeo, matEye, false);
      eye.position.set(ex, 0.094, 0.042);
      birdGroup.add(eye);
    }
    eyeGeo.dispose();

    const wingGeo = makeSmoothBlob(0.030, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.42, scaleY: 0.68, scaleZ: 1.32, seed: 43 });
    for (const [wTag, wx] of [['l', 0.034], ['r', -0.034]]) {
      const wing = makeMesh(`bird_wing_${wTag}`, wingGeo, matBirdWing);
      wing.position.set(wx, 0.048, -0.012);
      wing.rotation.set(-0.24, wx > 0 ? 0.16 : -0.16, wx > 0 ? -0.18 : 0.18);
      birdGroup.add(wing);
    }
    wingGeo.dispose();

    const tailGeo = makeBeveledExtrude(
      [[-0.014, 0], [0.014, 0], [0.022, 0.058], [0, 0.068], [-0.022, 0.058]],
      0.010,
      0.003,
      { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
    );
    const birdTail = makeMesh('bird_tail', tailGeo, matBirdWing);
    birdTail.position.set(0, 0.044, -0.048);
    birdTail.rotation.set(-1.18, 0, 0);
    birdGroup.add(birdTail);
    tailGeo.dispose();
  }

  // Structure Knob 2: Spiraling Ivy Vine, Moss Cushions, Base Stones & Night Dewdrops
  if (hasGardenVines) {
    const vineY0 = L.shaftBaseY + L.shaftH * 0.06;
    const vineY1 = L.shaftBaseY + L.shaftH * 0.80;
    const vineGeo = wrapRibbonOnSurface(
      (yVal) => evalShaftRadius(yVal),
      vineY0,
      vineY1,
      { turns: 1.35, samples: 34, thickness: 0.016, width: 0.018, embed: 0.005, startDeg: 25, profile: 'round' }
    );
    const vineMesh = markNamedPart(makeMesh('pedestal_ivy_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeSmoothBlob(0.024, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.45, scaleZ: 1.35, seed: 51 });
    for (let i = 0; i < 6; i++) {
      const frac = 0.12 + (i / 5) * 0.78;
      const yL = vineY0 + frac * (vineY1 - vineY0);
      const angRad = (25 * Math.PI) / 180 + frac * 1.35 * Math.PI * 2;
      const rLeaf = evalShaftRadius(yL) + 0.012;
      const leaf = makeMesh(`ivy_leaf_cluster_${i + 1}`, leafGeo, matMoss);
      leaf.position.set(Math.cos(angRad) * rLeaf, yL, Math.sin(angRad) * rLeaf);
      leaf.rotation.set((rand() - 0.5) * 0.35, -angRad + Math.PI / 2, 0.25);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const mossGeo = makeSmoothBlob(0.046, { wSeg: 10, hSeg: 6, amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 0.95, seed: 61 });
    const mossSpecs = [
      [L.rPlinthStep * 0.88, L.plinthBaseH + 0.010, -L.rPlinthStep * 0.38, 0.4],
      [-L.rPlinthStep * 0.74, L.plinthBaseH + 0.010, L.rPlinthStep * 0.56, -0.7]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
      const [mx, my, mz, mRot] = mossSpecs[i];
      const moss = makeMesh(`plinth_moss_tuft_${i + 1}`, mossGeo, matMoss);
      moss.position.set(mx, my, mz);
      moss.rotation.y = mRot;
      animGroup.add(moss);
    }
    mossGeo.dispose();

    const stoneSpecs = [
      [-L.rPlinthBase * 0.92, 0.022, -L.rPlinthBase * 0.62, 0.044],
      [L.rPlinthBase * 0.88, 0.018, L.rPlinthBase * 0.64, 0.036]
    ];
    for (let i = 0; i < stoneSpecs.length; i++) {
      const [sx, sy, sz, rSt] = stoneSpecs[i];
      const stGeo = makeSmoothBlob(rSt, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.92, seed: 71 + i });
      const st = makeMesh(`garden_base_stone_${i + 1}`, stGeo, matStoneTrim);
      st.position.set(sx, sy, sz);
      st.rotation.y = i * 1.4;
      animGroup.add(st);
      stGeo.dispose();
    }

    const dewGeo = new THREE.SphereGeometry(0.011, 8, 6);
    for (let i = 0; i < 2; i++) {
      const frac = 0.35 + i * 0.38;
      const yD = vineY0 + frac * (vineY1 - vineY0);
      const angD = (25 * Math.PI) / 180 + frac * 1.35 * Math.PI * 2 + 0.18;
      const rD = evalShaftRadius(yD) + 0.020;
      const dew = makeMesh(`firefly_dewdrop_${i + 1}`, dewGeo, matGlow, false);
      dew.position.set(Math.cos(angD) * rD, yD, Math.sin(angD) * rD);
      animGroup.add(dew);
    }
    dewGeo.dispose();
  }

  // Strongly-Bound Sockets
  addSocket('bowl_center', animGroup, [0, L.waterY + 0.012, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('rim_perch', animGroup, [-L.rBowlMid * 0.84, L.rimTopY, L.rBowlMid * 0.54], [0, -0.56, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('plinth_front', animGroup, [0, L.plinthBaseH, L.rPlinthBase * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Analytical Colliders
  addAutoCollider([plinthBase, plinthStep, shaftMesh], {
    name: 'col_pedestal_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bowlMesh, {
    name: 'col_bird_bowl',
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