// Asset: stone_garden_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional carved granite Tōrō garden lantern with hollow firebox, upturned pagoda eaves, and day/night flame glow.
// Rig: static_diorama + core_pivot energy core | Presets: 5 distinct proportion/structure variants.

export const meta = {
  id: 'stone_garden_lantern',
  name: 'Stone Garden Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['garden', 'lantern', 'toro', 'stone', 'lamp', 'shrine', 'outdoor', 'lighting'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hollow firebox hearth for flame VFX or glowing spirit wisps',
    top_stack: 'Crown of the lotus jewel finial for floating aura or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'temple_basalt', 'warm_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.95,
      step: 0.05
    },
    kasaStyle: {
      type: 'select',
      group: 'structure',
      default: 'hexagonal_pagoda',
      options: ['hexagonal_pagoda', 'square_yukimi', 'round_kasuga']
    },
    hasMossAndCharm: {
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
      label: 'Mossy Pagoda Tōrō',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        lanternHeight: 1.45,
        kasaStyle: 'hexagonal_pagoda',
        hasMossAndCharm: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Yukimi Lantern',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '',
        lanternHeight: 1.05,
        kasaStyle: 'square_yukimi',
        hasMossAndCharm: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Shrine Lantern',
      values: {
        colorway: 'temple_basalt',
        accentColor: '',
        lanternHeight: 1.90,
        kasaStyle: 'hexagonal_pagoda',
        hasMossAndCharm: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Spirit Flame Sanctuary',
      values: {
        colorway: 'temple_basalt',
        accentColor: '#00E5FF',
        lanternHeight: 1.55,
        kasaStyle: 'round_kasuga',
        hasMossAndCharm: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Clean Kasuga Pillar',
      values: {
        colorway: 'warm_sandstone',
        accentColor: '#FF9E2C',
        lanternHeight: 1.70,
        kasaStyle: 'round_kasuga',
        hasMossAndCharm: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'zen_bamboo_water_fountain',
    'curved_garden_footbridge',
    'mossy_stepping_stones',
    'shrine_wooden_torii_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'temple_basalt', 'warm_sandstone'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 1.05, 1.95, 1.45);
  const kasaStyle = pick(options.kasaStyle, ['hexagonal_pagoda', 'square_yukimi', 'round_kasuga'], 'hexagonal_pagoda');
  const hasMossAndCharm = options.hasMossAndCharm !== undefined ? Boolean(options.hasMossAndCharm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, kasaStyle, hasMossAndCharm, nightMode, scale: scaleVal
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
    mossy_granite: {
      stone: '#848B92',
      stoneDark: '#596068',
      moss: '#4F8B46',
      bronze: '#B88944',
      wood: '#7A4F2B',
      paper: '#FFF2D6',
      flame: '#FF9E2C'
    },
    temple_basalt: {
      stone: '#525862',
      stoneDark: '#363B43',
      moss: '#3E7344',
      bronze: '#C99A49',
      wood: '#5A3A22',
      paper: '#EBF6FF',
      flame: '#FF8A2B'
    },
    warm_sandstone: {
      stone: '#B79F7D',
      stoneDark: '#877052',
      moss: '#618C45',
      bronze: '#C28B3E',
      wood: '#8C5830',
      paper: '#FFF6E5',
      flame: '#FFA733'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const isSquare = kasaStyle === 'square_yukimi';
  const isRound = kasaStyle === 'round_kasuga';
  const facetCount = isSquare ? 4 : 6;
  const ribCount = isSquare ? 4 : (isRound ? 8 : 6);
  const angOffset = isSquare ? Math.PI * 0.25 : 0;

  const totalH = lanternHeight * S;
  const plinthH = 0.115 * S;
  const collarH = 0.085 * S;
  const collarTopY = plinthH + collarH;
  const platformH = 0.105 * S;
  const fireboxH = 0.265 * S;
  const lintelH = 0.055 * S;
  const roofH = (isSquare ? 0.21 : 0.25) * S;
  const finialH = 0.17 * S;
  const shaftH = Math.max(0.24 * S, totalH - (collarTopY + platformH + fireboxH + lintelH + roofH + finialH));
  const shaftTopY = collarTopY + shaftH;
  const platformTopY = shaftTopY + platformH;
  const hearthTopY = platformTopY + 0.026 * S;
  const lintelBotY = platformTopY + fireboxH;
  const lintelTopY = lintelBotY + lintelH;
  const roofTopY = lintelTopY + roofH;
  const finialTopY = roofTopY + finialH;

  const rBase = (isSquare ? 0.34 : 0.31) * S;
  const rCollar = 0.215 * S;
  const rShaftBot = 0.118 * S;
  const rShaftTop = 0.102 * S;
  const rPlatform = (isSquare ? 0.275 : 0.255) * S;
  const rFirebox = (isSquare ? 0.175 : 0.168) * S;
  const rRoof = (isSquare ? 0.43 : (isRound ? 0.38 : 0.41)) * S;
  const rFinial = 0.068 * S;

  const L = strictLayout({
    S,
    facetCount,
    ribCount,
    angOffset,
    totalH: finialTopY,
    plinthH,
    collarH,
    collarTopY,
    shaftH,
    shaftTopY,
    platformH,
    platformTopY,
    hearthTopY,
    fireboxH,
    lintelH,
    lintelBotY,
    lintelTopY,
    roofH,
    roofTopY,
    finialH,
    finialTopY,
    rBase,
    rCollar,
    rShaftBot,
    rShaftTop,
    rPlatform,
    rFirebox,
    rRoof,
    rFinial
  });

  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_lantern_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_lantern_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.91,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_lantern_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matShoji = makeMat('mat_lantern_shoji', 'glass_clear', {
    color: pal.paper,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: nightMode ? 0.68 : 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.52 : 0.06,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_stone_dark) matByName.mat_lantern_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_bronze) matByName.mat_lantern_bronze.color.set(p.bronze);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_shoji) {
      matByName.mat_lantern_shoji.color.set(p.paper);
      matByName.mat_lantern_shoji.opacity = applied.nightMode ? 0.68 : 0.44;
      setDayEmissive(matByName.mat_lantern_shoji, fHex, 0.06);
      setNightEmissive(matByName.mat_lantern_shoji, fHex, 0.52);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.28);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.85);
    }
  });

  // 1. Stepped Stone Base (Kiso) + Lotus Collar (Kaeribana)
  const basePts = [];
  for (let i = 0; i < L.facetCount; i++) {
    const a = L.angOffset + (i / L.facetCount) * Math.PI * 2;
    basePts.push([Math.cos(a) * L.rBase, Math.sin(a) * L.rBase]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.plinthH, 0.018 * S, {
    axis: 'y',
    cornerRadius: 0.032 * S,
    cornerSegments: 2,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarSegs = isRound ? lodSeg(18, 12) : L.facetCount;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.12, 0],
    [L.rCollar * 1.15, L.collarH * 0.28],
    [L.rCollar * 0.96, L.collarH * 0.65],
    [L.rShaftBot * 1.14, L.collarH * 0.95],
    [0, L.collarH]
  ], collarSegs, null, isRound ? 45 : 22));
  const collarMesh = markNamedPart(makeMesh('lantern_lotus_collar', collarGeo, matStone));
  collarMesh.position.set(0, L.plinthH - 0.010 * S, 0);
  if (!isRound) collarMesh.rotation.y = L.angOffset;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.044 * S, 0.014 * S, 2, 2.4, 0.85));
  for (let i = 0; i < L.facetCount; i++) {
    const a = L.angOffset + (i / L.facetCount) * Math.PI * 2;
    const petal = makeMesh(`lantern_base_petal_${i + 1}`, petalGeo, matStone);
    petal.position.set(Math.sin(a) * (L.rCollar * 0.95), L.plinthH + L.collarH * 0.36, Math.cos(a) * (L.rCollar * 0.95));
    petal.rotation.set(0.24, a, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // Front Carved Relief Tablet + Decal
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.082 * S, 0.036 * S, 0.008 * S, 2, 2.5));
  const tabletMesh = markNamedPart(makeMesh('lantern_front_tablet', tabletGeo, matStone));
  const tabletZ = (isSquare ? L.rBase * Math.SQRT1_2 : L.rBase * 0.866) - 0.004 * S;
  tabletMesh.position.set(0, L.plinthH * 0.52, tabletZ);
  animGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lantern_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#484E56',
      primaryColor: '#C8CFD6',
      accentColor: '#D4A24C',
      transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.06, transparent: false });
  mountSurfaceDecal('lantern_tablet_crest', tabletMesh, matCrestDecal, [0.115 * S, 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Central Turned Granite Pillar (Sao)
  const shaftSegs = lodSeg(18, 12);
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaftBot * 1.12, 0],
    [L.rShaftBot, L.shaftH * 0.12],
    [L.rShaftBot * 0.93, L.shaftH * 0.44],
    [L.rShaftBot * 1.07, L.shaftH * 0.50],
    [L.rShaftBot * 1.07, L.shaftH * 0.54],
    [L.rShaftTop * 0.96, L.shaftH * 0.60],
    [L.rShaftTop, L.shaftH * 0.90],
    [L.rShaftTop * 1.14, L.shaftH],
    [0, L.shaftH]
  ], shaftSegs, null, 45));
  const shaftMesh = markNamedPart(makeMesh('lantern_pillar_sao', shaftGeo, matStone));
  shaftMesh.position.set(0, L.collarTopY - 0.014 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaftBot * 1.14, 0],
    [L.rShaftBot * 1.18, 0.014 * S],
    [L.rShaftBot * 1.14, 0.028 * S],
    [0, 0.028 * S]
  ], shaftSegs, null, 35));
  const beltMesh = markNamedPart(makeMesh('lantern_pillar_ring', beltGeo, matBronze));
  beltMesh.position.set(0, L.collarTopY + L.shaftH * 0.50 - 0.014 * S, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  // 3. Middle Platform (Chūdai)
  const chudaiGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaftTop * 1.16, 0],
    [L.rPlatform * 0.72, L.platformH * 0.34],
    [L.rPlatform * 0.98, L.platformH * 0.72],
    [L.rPlatform, L.platformH * 0.94],
    [L.rPlatform * 0.94, L.platformH],
    [0, L.platformH]
  ], isRound ? lodSeg(18, 12) : L.facetCount, null, isRound ? 45 : 22));
  const chudaiMesh = markNamedPart(makeMesh('lantern_mid_platform', chudaiGeo, matStoneDark));
  chudaiMesh.position.set(0, L.shaftTopY - 0.014 * S, 0);
  if (!isRound) chudaiMesh.rotation.y = L.angOffset;
  animGroup.add(chudaiMesh);
  chudaiGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  for (let i = 0; i < L.facetCount; i++) {
    const a = L.angOffset + ((i + 0.5) / L.facetCount) * Math.PI * 2;
    const dist = (isSquare ? L.rPlatform * 0.72 : L.rPlatform * 0.85);
    const boss = makeMesh(`lantern_platform_relief_${i + 1}`, bossGeo, matStone);
    boss.position.set(Math.sin(a) * dist, L.shaftTopY + L.platformH * 0.76, Math.cos(a) * dist);
    boss.rotation.y = a;
    animGroup.add(boss);
  }
  bossGeo.dispose();

  // 4. Hollow Firebox (Hibukuro): Hearth + Pillars + Recessed Lattice + Frosted Shoji Panes
  const hearthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFirebox * 1.08, 0],
    [L.rFirebox * 1.06, 0.030 * S],
    [0, 0.034 * S]
  ], isRound ? lodSeg(16, 10) : L.facetCount, null, 25));
  const hearthMesh = markNamedPart(makeMesh('lantern_firebox_hearth', hearthGeo, matStone));
  hearthMesh.position.set(0, L.platformTopY - 0.008 * S, 0);
  if (!isRound) hearthMesh.rotation.y = L.angOffset;
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFirebox * 1.06, 0],
    [L.rFirebox * 1.14, L.lintelH * 0.55],
    [L.rFirebox * 1.10, L.lintelH],
    [0, L.lintelH]
  ], isRound ? lodSeg(16, 10) : L.facetCount, null, 25));
  const lintelMesh = markNamedPart(makeMesh('lantern_firebox_lintel', lintelGeo, matStoneDark));
  lintelMesh.position.set(0, L.lintelBotY - 0.006 * S, 0);
  if (!isRound) lintelMesh.rotation.y = L.angOffset;
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const pillarW = (isSquare ? 0.044 : 0.036) * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(pillarW, L.fireboxH + 0.024 * S, pillarW, 0.008 * S, 2, 2.5));
  const paneSpanW = 2 * L.rFirebox * Math.sin(Math.PI / L.facetCount) - pillarW * 1.18;
  const paneH = L.fireboxH - 0.044 * S;
  const paneGeo = makeRoundedBox(paneSpanW, paneH, 0.008 * S, 0.002 * S, 1, 2.2);
  const vBarGeo = makeRoundedBox(0.011 * S, paneH + 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const hBarGeo = makeRoundedBox(paneSpanW + 0.008 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4);

  for (let i = 0; i < L.facetCount; i++) {
    const aCorner = L.angOffset + (i / L.facetCount) * Math.PI * 2;
    const pillar = makeMesh(`lantern_firebox_pillar_${i + 1}`, pillarGeo, matStone);
    pillar.position.set(
      Math.sin(aCorner) * (L.rFirebox * 0.94),
      L.platformTopY + L.fireboxH * 0.5,
      Math.cos(aCorner) * (L.rFirebox * 0.94)
    );
    pillar.rotation.y = aCorner;
    animGroup.add(pillar);

    const aMid = L.angOffset + ((i + 0.5) / L.facetCount) * Math.PI * 2;
    const apothem = L.rFirebox * 0.94 * Math.cos(Math.PI / L.facetCount);

    const pane = makeMesh(`lantern_shoji_pane_${i + 1}`, paneGeo, matShoji, false);
    pane.position.set(
      Math.sin(aMid) * (apothem - 0.016 * S),
      L.hearthTopY + paneH * 0.5 + 0.006 * S,
      Math.cos(aMid) * (apothem - 0.016 * S)
    );
    pane.rotation.y = aMid;
    animGroup.add(pane);

    const vBar = makeMesh(`lantern_lattice_v_${i + 1}`, vBarGeo, matWood);
    vBar.position.set(
      Math.sin(aMid) * (apothem - 0.002 * S),
      L.hearthTopY + paneH * 0.5 + 0.006 * S,
      Math.cos(aMid) * (apothem - 0.002 * S)
    );
    vBar.rotation.y = aMid;
    animGroup.add(vBar);

    const hBar = makeMesh(`lantern_lattice_h_${i + 1}`, hBarGeo, matWood);
    hBar.position.set(
      Math.sin(aMid) * (apothem + 0.006 * S),
      L.hearthTopY + paneH * 0.52 + 0.006 * S,
      Math.cos(aMid) * (apothem + 0.006 * S)
    );
    hBar.rotation.y = aMid;
    animGroup.add(hBar);
  }
  pillarGeo.dispose(); paneGeo.dispose(); vBarGeo.dispose(); hBarGeo.dispose();

  // Inner Oil Saucer, Wax Candle & Core Pivot Flame
  const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.068 * S, 0.022 * S],
    [0.056 * S, 0.026 * S],
    [0.040 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(14, 10), null, 35));
  const saucerMesh = markNamedPart(makeMesh('lantern_oil_saucer', saucerGeo, matBronze));
  saucerMesh.position.set(0, L.hearthTopY - 0.004 * S, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.068 * S],
    [0.018 * S, 0.074 * S],
    [0, 0.074 * S]
  ], lodSeg(12, 8), null, 45);
  const candleMesh = markNamedPart(makeMesh('lantern_wax_candle', candleGeo, matStone));
  candleMesh.position.set(0, L.hearthTopY + 0.006 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hearthTopY + 0.088 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.5 }
  }));
  const flameGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.024 * S, 0.008 * S],
    [0.028 * S, 0.030 * S],
    [0.014 * S, 0.062 * S],
    [0, 0.086 * S]
  ], lodSeg(12, 8), null, 60);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  // 5. Upturned Pagoda Roof (Kasa) + Hip Ribs + Corner Scrolls (Warabite)
  const roofSegs = isRound ? lodSeg(20, 14) : L.facetCount;
  const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFirebox * 1.02, 0],
    [L.rRoof * 0.96, 0.016 * S],
    [L.rRoof, 0.044 * S],
    [L.rRoof * 0.92, 0.066 * S],
    [L.rRoof * 0.62, L.roofH * 0.44],
    [L.rRoof * 0.34, L.roofH * 0.78],
    [L.rFinial * 1.25, L.roofH],
    [0, L.roofH + 0.006 * S]
  ], roofSegs, null, isRound ? 45 : 22));
  const roofMesh = markNamedPart(makeMesh('lantern_roof_kasa', roofGeo, matStone));
  roofMesh.position.set(0, L.lintelTopY - 0.012 * S, 0);
  if (!isRound) roofMesh.rotation.y = L.angOffset;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const scrollGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(0.024 * S, 0.011 * S, 6, 10)));
  for (let i = 0; i < L.ribCount; i++) {
    const a = (isRound ? 0 : L.angOffset) + (i / L.ribCount) * Math.PI * 2;
    const sA = Math.sin(a);
    const cA = Math.cos(a);
    const ribPts = [
      [sA * (L.rFinial * 1.12), L.roofTopY - 0.010 * S, cA * (L.rFinial * 1.12)],
      [sA * (L.rRoof * 0.42), L.lintelTopY + L.roofH * 0.64, cA * (L.rRoof * 0.42)],
      [sA * (L.rRoof * 0.76), L.lintelTopY + L.roofH * 0.25, cA * (L.rRoof * 0.76)],
      [sA * (L.rRoof * 1.01), L.lintelTopY + 0.048 * S, cA * (L.rRoof * 1.01)]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube(ribPts, [0.015 * S, 0.018 * S, 0.020 * S, 0.017 * S], 10, 6));
    const rib = makeMesh(`lantern_roof_rib_${i + 1}`, ribGeo, matStoneDark);
    animGroup.add(rib);
    ribGeo.dispose();

    const scroll = makeMesh(`lantern_eave_scroll_${i + 1}`, scrollGeo, matStoneDark);
    scroll.position.set(sA * (L.rRoof * 1.01), L.lintelTopY + 0.062 * S, cA * (L.rRoof * 1.01));
    scroll.rotation.set(0, a + Math.PI * 0.5, 0);
    animGroup.add(scroll);
  }
  scrollGeo.dispose();

  // 6. Lotus Jewel Finial (Hōju)
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFinial * 1.32, 0],
    [L.rFinial * 1.38, L.finialH * 0.16],
    [L.rFinial * 0.78, L.finialH * 0.34],
    [L.rFinial * 0.96, L.finialH * 0.52],
    [L.rFinial * 0.88, L.finialH * 0.68],
    [L.rFinial * 0.36, L.finialH * 0.88],
    [0, L.finialH]
  ], lodSeg(16, 10), null, 42));
  const finialMesh = markNamedPart(makeMesh('lantern_finial_hoju', finialGeo, matStoneDark));
  finialMesh.position.set(0, L.roofTopY - 0.018 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const finialRing = makeMesh('lantern_finial_collar', new THREE.TorusGeometry(L.rFinial * 0.84, 0.010 * S, 6, 14), matBronze);
  finialRing.rotation.x = Math.PI * 0.5;
  finialRing.position.set(0, L.roofTopY + L.finialH * 0.32, 0);
  animGroup.add(finialRing);

  // 7. Optional Asymmetric Garden Moss, River Stones & Hanging Eave Charm
  if (hasMossAndCharm) {
    const mossBaseGeo = makeSmoothBlob(0.082 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.05, seed: 11
    });
    const mossBase1 = markNamedPart(makeMesh('lantern_moss_base_1', mossBaseGeo, matMoss));
    mossBase1.position.set(-L.rBase * 0.66, L.plinthH + 0.004 * S, L.rBase * 0.44);
    mossBase1.rotation.set(0.06, 0.45 + (rand() - 0.5) * 0.12, -0.05);
    animGroup.add(mossBase1);

    const mossBase2 = makeMesh('lantern_moss_base_2', mossBaseGeo, matMoss);
    mossBase2.position.set(L.rBase * 0.58, L.plinthH + 0.002 * S, -L.rBase * 0.52);
    mossBase2.scale.set(0.82, 0.85, 0.90);
    mossBase2.rotation.set(-0.04, 1.9 + (rand() - 0.5) * 0.12, 0.06);
    animGroup.add(mossBase2);
    mossBaseGeo.dispose();

    const mossRoofGeo = makeSmoothBlob(0.075 * S, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: 0.36, scaleZ: 0.95, seed: 23
    });
    const mossRoof = makeMesh('lantern_moss_roof', mossRoofGeo, matMoss);
    mossRoof.position.set(-L.rRoof * 0.52, L.lintelTopY + L.roofH * 0.42, -L.rRoof * 0.32);
    mossRoof.rotation.set(-0.28, 0.55, 0.32);
    animGroup.add(mossRoof);
    mossRoofGeo.dispose();

    const pebbleGeo1 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.095 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.2, scaleX: 1.32, scaleY: 0.46, scaleZ: 1.05, seed: 31
    })));
    const stone1 = markNamedPart(makeMesh('lantern_garden_stone_1', pebbleGeo1, matStoneDark));
    stone1.position.set(-L.rBase - 0.09 * S, 0.036 * S, 0.16 * S);
    stone1.rotation.y = 0.42;
    animGroup.add(stone1);
    pebbleGeo1.dispose();

    const pebbleGeo2 = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.18, scaleY: 0.48, scaleZ: 0.95, seed: 47
    })));
    const stone2 = makeMesh('lantern_garden_stone_2', pebbleGeo2, matStone);
    stone2.position.set(-L.rBase - 0.02 * S, 0.028 * S, 0.31 * S);
    stone2.rotation.y = -0.35;
    animGroup.add(stone2);
    pebbleGeo2.dispose();

    // Hanging bronze eave wind-charm on front-right eave corner
    const charmAng = isSquare ? Math.PI * 0.25 : Math.PI / 3;
    const charmX = Math.sin(charmAng) * (L.rRoof * 0.95);
    const charmZ = Math.cos(charmAng) * (L.rRoof * 0.95);
    const eaveAnchorY = L.lintelTopY + 0.032 * S;
    const charmTopY = eaveAnchorY - 0.115 * S;

    makeStrutBetween(
      'lantern_charm_cord',
      [charmX, eaveAnchorY, charmZ],
      [charmX, charmTopY, charmZ],
      0.005 * S,
      matBronze,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const charmBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.022 * S, 0.028 * S],
      [0.014 * S, 0.044 * S],
      [0, 0.048 * S]
    ], lodSeg(12, 8), null, 35));
    const charmBell = markNamedPart(makeMesh('lantern_eave_bell', charmBellGeo, matBronze));
    charmBell.position.set(charmX, charmTopY - 0.036 * S, charmZ);
    animGroup.add(charmBell);
    charmBellGeo.dispose();

    const tagGeo = makeRoundedBox(0.032 * S, 0.068 * S, 0.007 * S, 0.002 * S, 1, 2.4);
    const charmTag = makeMesh('lantern_eave_tag', tagGeo, matWood);
    charmTag.position.set(charmX, charmTopY - 0.072 * S, charmZ);
    charmTag.rotation.y = charmAng;
    animGroup.add(charmTag);
    tagGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('interior_socket', corePivot, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, collarMesh, shaftMesh, chudaiMesh], {
    name: 'col_lantern_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([roofMesh, finialMesh], {
    name: 'col_lantern_roof',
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