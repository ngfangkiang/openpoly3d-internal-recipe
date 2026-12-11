// Asset: stone_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional carved stone garden lantern (Toro) with flared hexagonal pagoda roof,
// open bronze-latticed firebox, day/night flame core, and optional shrine moss & talismans.

export const meta = {
  id: 'stone_lantern',
  name: 'Stone Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lantern', 'lamp', 'stone', 'garden', 'shrine', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flame_core: 'Interior firebox center for flame or spirit wisp VFX',
    top_stack: 'Top finial perch for small birds, talismans, or status VFX',
    offering_ledge: 'Front pedestal ledge for incense, coins, or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'weathered_basalt', 'jade_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.6,
      max: 3.0,
      step: 0.1
    },
    roofSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasShrineAccents: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Granite Toro',
      values: { colorway: 'mossy_granite', accentColor: '', lanternHeight: 2.3, roofSpan: 1.0, hasShrineAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Basalt',
      values: { colorway: 'weathered_basalt', accentColor: '', lanternHeight: 1.6, roofSpan: 0.85, hasShrineAccents: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jade Shrine Lantern',
      values: { colorway: 'jade_temple', accentColor: '', lanternHeight: 2.9, roofSpan: 1.25, hasShrineAccents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Shrine Flame',
      values: { colorway: 'weathered_basalt', accentColor: '#FF9E2C', lanternHeight: 2.4, roofSpan: 1.05, hasShrineAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide-Eave Jade Lantern',
      values: { colorway: 'jade_temple', accentColor: '#00E5FF', lanternHeight: 2.0, roofSpan: 1.2, hasShrineAccents: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_garden_lantern',
    'shrine_water_basin',
    'stone_stepping_path',
    'hanging_paper_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'weathered_basalt', 'jade_temple'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 1.6, 3.0, 2.3);
  const roofSpan = clamp(options.roofSpan, 0.8, 1.25, 1.0);
  const hasShrineAccents = options.hasShrineAccents !== undefined ? Boolean(options.hasShrineAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, roofSpan, hasShrineAccents, nightMode, scale: scaleVal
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
    mossy_granite:    { stone: '#8B9096', stoneDark: '#626870', bronze: '#9E7B46', moss: '#4E7C3E', wood: '#9C6B3F', paper: '#F5EFE0', flame: '#FF9E2C', glass: '#FFE8C2' },
    weathered_basalt: { stone: '#5A6068', stoneDark: '#3E434B', bronze: '#B5894A', moss: '#3F6936', wood: '#7A502E', paper: '#EFE7D4', flame: '#FF8C24', glass: '#FFD9A8' },
    jade_temple:      { stone: '#7C9389', stoneDark: '#4F665D', bronze: '#D4A24C', moss: '#3E7A55', wood: '#8B5A32', paper: '#F7F3E6', flame: '#00E5FF', glass: '#C7F6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const basePlinthH = totalH * 0.085;
  const baseStepH = totalH * 0.065;
  const baseTopY = basePlinthH + baseStepH;
  const pillarH = totalH * 0.34;
  const pillarTopY = baseTopY + pillarH;
  const chudaiH = totalH * 0.10;
  const chudaiTopY = pillarTopY + chudaiH;
  const fireboxH = totalH * 0.175;
  const fireboxTopY = chudaiTopY + fireboxH;
  const fireCenterY = chudaiTopY + fireboxH * 0.48;
  const roofH = totalH * 0.145;
  const roofBaseY = fireboxTopY - 0.018 * S;
  const roofTopY = roofBaseY + roofH;
  const finialH = totalH * 0.095;
  const finialBaseY = roofTopY - 0.014 * S;
  const finialTopY = finialBaseY + finialH;

  const rPlinth = 0.36 * S;
  const rBaseStep = 0.265 * S;
  const rPillarBot = 0.145 * S;
  const rPillarMid = 0.122 * S;
  const rPillarTop = 0.135 * S;
  const rChudaiBot = 0.155 * S;
  const rChudaiTop = 0.285 * S;
  const rFirebox = 0.212 * S;
  const rGlass = 0.142 * S;
  const rRoofEave = 0.44 * S * roofSpan;
  const rRoofApex = 0.105 * S;
  const rFinial = 0.086 * S;

  const ledgeW = 0.21 * S;
  const ledgeH = basePlinthH * 0.84;
  const ledgeD = 0.13 * S;
  const ledgeZ = rPlinth * 0.866 + ledgeD * 0.38;

  const L = strictLayout({
    S, totalH, basePlinthH, baseStepH, baseTopY,
    pillarH, pillarTopY, chudaiH, chudaiTopY,
    fireboxH, fireboxTopY, fireCenterY,
    roofH, roofBaseY, roofTopY, finialH, finialBaseY, finialTopY,
    rPlinth, rBaseStep, rPillarBot, rPillarMid, rPillarTop,
    rChudaiBot, rChudaiTop, rFirebox, rGlass, rRoofEave, rRoofApex, rFinial,
    ledgeW, ledgeH, ledgeD, ledgeZ, hasShrineAccents
  });

  const matStone = makeMat('mat_lantern_stone', 'primary_surface', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'warm'
  });
  const matStoneDark = makeMat('mat_lantern_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle',
    aoMode: 'warm'
  });
  const matBronze = makeMat('mat_lantern_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_lantern_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark',
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matPaper = makeMat('mat_lantern_paper', 'secondary_trim', {
    color: pal.paper,
    roughness: 0.78,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_shoji', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.48 : 0.05,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_stone_dark) matByName.mat_lantern_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_lantern_bronze) matByName.mat_lantern_bronze.color.set(p.bronze);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_paper) matByName.mat_lantern_paper.color.set(p.paper);
    if (matByName.mat_lantern_shoji) {
      matByName.mat_lantern_shoji.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_shoji, fHex, 0.05);
      setNightEmissive(matByName.mat_lantern_shoji, fHex, 0.48);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.25);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  const makeHexPts = (r) => {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const a = (i + 0.5) * (Math.PI / 3);
      pts.push([Math.sin(a) * r, Math.cos(a) * r]);
    }
    return pts;
  };

  // 1. Kiso (Stepped hexagonal foundation plinth + front offering ledge)
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rPlinth), L.basePlinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('kiso_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.basePlinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rBaseStep), L.baseStepH + 0.012 * S, 0.014 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const stepMesh = markNamedPart(makeMesh('kiso_step', stepGeo, matStone));
  stepMesh.position.set(0, L.basePlinthH + L.baseStepH * 0.5, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.014 * S, 2, 2.4));
  const ledgeMesh = markNamedPart(makeMesh('offering_ledge_stone', ledgeGeo, matStone));
  ledgeMesh.position.set(0, L.ledgeH * 0.5, L.ledgeZ);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lantern_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#4A5058',
      primaryColor: '#D4A24C',
      accentColor: '#F5EFE0',
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.32, clipCircle: true });
  const decalDia = Math.min(L.baseStepH * 0.86, L.rBaseStep * 0.42);
  mountSurfaceDecal('lantern_front_crest', stepMesh, matCrestDecal, [decalDia, decalDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sao (Entasis carved stone pillar + base/top collars)
  const pH = L.pillarH + 0.03 * S;
  const pillarGeo = makeLatheProfile([
    [0, 0],
    [L.rPillarBot * 1.18, 0],
    [L.rPillarBot * 1.16, pH * 0.08],
    [L.rPillarBot, pH * 0.13],
    [L.rPillarMid * 1.04, pH * 0.46],
    [L.rPillarMid * 1.16, pH * 0.50],
    [L.rPillarMid * 1.16, pH * 0.55],
    [L.rPillarMid * 1.02, pH * 0.59],
    [L.rPillarTop, pH * 0.89],
    [L.rPillarTop * 1.14, pH * 0.94],
    [L.rPillarTop * 1.14, pH],
    [0, pH]
  ], 18);
  const pillarMesh = markNamedPart(makeMesh('sao_pillar', pillarGeo, matStone));
  pillarMesh.position.set(0, L.baseTopY - 0.015 * S, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // 3. Chudai (Flared lotus platform + carved petals + hex hearth deck)
  const chH = L.chudaiH + 0.02 * S;
  const chudaiGeo = makeLatheProfile([
    [0, 0],
    [L.rChudaiBot, 0],
    [L.rChudaiBot * 1.12, chH * 0.20],
    [L.rChudaiTop * 0.86, chH * 0.62],
    [L.rChudaiTop * 0.98, chH * 0.84],
    [L.rChudaiTop * 0.92, chH],
    [0, chH]
  ], 12);
  const chudaiMesh = markNamedPart(makeMesh('chudai_lotus_base', chudaiGeo, matStoneDark));
  chudaiMesh.position.set(0, L.pillarTopY - 0.012 * S, 0);
  animGroup.add(chudaiMesh);
  chudaiGeo.dispose();

  const deckH = 0.036 * S;
  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rChudaiTop), deckH, 0.010 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const deckMesh = markNamedPart(makeMesh('chudai_hearth_deck', deckGeo, matStone));
  deckMesh.position.set(0, L.chudaiTopY - deckH * 0.35, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.chudaiH * 0.62, 0.032 * S, 0.010 * S, 1, 2.3, 0.78));
  for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * (Math.PI / 3);
    const petal = makeMesh(`chudai_petal_${i + 1}`, petalGeo, matStone);
    const rPet = L.rChudaiBot + (L.rChudaiTop - L.rChudaiBot) * 0.52;
    petal.position.set(Math.sin(a) * rPet, L.pillarTopY + L.chudaiH * 0.42, Math.cos(a) * rPet);
    petal.rotation.y = a;
    petal.rotation.x = 0.38;
    animGroup.add(petal);
  }
  petalGeo.dispose();

  // 4. Hibukuro (6 carved corner mullions, bronze lattice rails, shoji glass, oil bowl & flame core)
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.fireboxH + 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const capRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(L.rFirebox + 0.022 * S), 0.032 * S, 0.008 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const fireboxCap = markNamedPart(makeMesh('hibukuro_top_frame', capRingGeo, matStoneDark));
  fireboxCap.position.set(0, L.fireboxTopY - 0.014 * S, 0);
  animGroup.add(fireboxCap);
  capRingGeo.dispose();

  const mullionPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * (Math.PI / 3);
    const mx = Math.sin(a) * L.rFirebox;
    const mz = Math.cos(a) * L.rFirebox;
    mullionPts.push([mx, mz]);
    const mul = makeMesh(`hibukuro_mullion_${i + 1}`, mullionGeo, matStone);
    mul.position.set(mx, L.chudaiTopY + L.fireboxH * 0.5, mz);
    mul.rotation.y = a;
    animGroup.add(mul);
  }
  mullionGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const pA = mullionPts[i];
    const pB = mullionPts[(i + 1) % 6];
    const yLo = L.chudaiTopY + L.fireboxH * 0.24;
    const yHi = L.chudaiTopY + L.fireboxH * 0.76;
    makeStrutBetween(`hibukuro_rail_lo_${i + 1}`, [pA[0], yLo, pA[1]], [pB[0], yLo, pB[1]], 0.009 * S, matBronze, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`hibukuro_rail_hi_${i + 1}`, [pA[0], yHi, pA[1]], [pB[0], yHi, pB[1]], 0.009 * S, matBronze, { embed: 0.012 * S, radialSeg: 6, parent: animGroup });
    if (i !== 5) {
      const midX = (pA[0] + pB[0]) * 0.5;
      const midZ = (pA[1] + pB[1]) * 0.5;
      makeStrutBetween(`hibukuro_bar_v_${i + 1}`, [midX, L.chudaiTopY + 0.01 * S, midZ], [midX, L.fireboxTopY - 0.01 * S, midZ], 0.008 * S, matBronze, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    }
  }

  const shojiGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass, 0],
    [L.rGlass * 1.03, L.fireboxH * 0.5],
    [L.rGlass, L.fireboxH - 0.02 * S],
    [0, L.fireboxH - 0.02 * S]
  ], 12);
  const shojiMesh = markNamedPart(makeMesh('hibukuro_shoji_glass', shojiGeo, matGlass, false));
  shojiMesh.position.set(0, L.chudaiTopY + 0.01 * S, 0);
  animGroup.add(shojiMesh);
  shojiGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0],
    [0.088 * S, 0.028 * S],
    [0.078 * S, 0.042 * S],
    [0.042 * S, 0.026 * S],
    [0, 0.024 * S]
  ], 14);
  const dishMesh = markNamedPart(makeMesh('hibukuro_oil_dish', dishGeo, matBronze));
  dishMesh.position.set(0, L.chudaiTopY + 0.012 * S, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, L.fireCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.012 * S, bobHz: 1.25 }
  }));
  const flameGeo = makeLatheProfile([
    [0, -0.045 * S],
    [0.036 * S, -0.032 * S],
    [0.048 * S, -0.005 * S],
    [0.034 * S, 0.038 * S],
    [0.014 * S, 0.078 * S],
    [0, 0.102 * S]
  ], 12);
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  beaconCore.add(flameMesh);
  flameGeo.dispose();

  // 5. Kasa (Flared 6-sided pagoda roof + scrolled hip ridges + eave bronze rings)
  const kasaGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rFirebox * 0.92, 0],
    [L.rRoofEave * 0.94, 0.018 * S],
    [L.rRoofEave, L.roofH * 0.24],
    [L.rRoofEave * 0.72, L.roofH * 0.44],
    [L.rRoofEave * 0.40, L.roofH * 0.74],
    [L.rRoofApex, L.roofH],
    [0, L.roofH]
  ], 6)));
  const kasaMesh = markNamedPart(makeMesh('kasa_pagoda_roof', kasaGeo, matStone));
  kasaMesh.position.set(0, L.roofBaseY, 0);
  kasaMesh.rotation.y = Math.PI / 6;
  animGroup.add(kasaMesh);
  kasaGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rRoofApex * 1.22, 0],
    [L.rRoofApex * 1.16, 0.026 * S],
    [L.rRoofApex * 0.92, 0.038 * S],
    [0, 0.038 * S]
  ], 12);
  const roofCollar = markNamedPart(makeMesh('kasa_crown_collar', collarGeo, matStoneDark));
  roofCollar.position.set(0, L.roofTopY - 0.012 * S, 0);
  animGroup.add(roofCollar);
  collarGeo.dispose();

  const bellGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  for (let i = 0; i < 6; i++) {
    const a = (i + 0.5) * (Math.PI / 3);
    const sx = Math.sin(a);
    const sz = Math.cos(a);
    const ridgePts = [
      [sx * L.rRoofApex * 0.92, L.roofTopY - 0.008 * S, sz * L.rRoofApex * 0.92],
      [sx * L.rRoofEave * 0.44, L.roofBaseY + L.roofH * 0.72, sz * L.rRoofEave * 0.44],
      [sx * L.rRoofEave * 0.76, L.roofBaseY + L.roofH * 0.43, sz * L.rRoofEave * 0.76],
      [sx * (L.rRoofEave + 0.015 * S), L.roofBaseY + L.roofH * 0.25, sz * (L.rRoofEave + 0.015 * S)],
      [sx * (L.rRoofEave + 0.032 * S), L.roofBaseY + L.roofH * 0.34, sz * (L.rRoofEave + 0.032 * S)]
    ];
    const ridgeGeo = makeTaperedTube(ridgePts, [0.018 * S, 0.020 * S, 0.022 * S, 0.024 * S, 0.016 * S], 12, 6, { capEnds: true });
    const ridge = makeMesh(`kasa_hip_ridge_${i + 1}`, ridgeGeo, matStoneDark);
    animGroup.add(ridge);
    ridgeGeo.dispose();

    const bell = makeMesh(`kasa_eave_ring_${i + 1}`, bellGeo, matBronze);
    bell.position.set(sx * (L.rRoofEave * 0.94), L.roofBaseY + 0.006 * S, sz * (L.rRoofEave * 0.94));
    bell.rotation.y = a + Math.PI * 0.5;
    animGroup.add(bell);
  }
  bellGeo.dispose();

  // 6. Hoju (Sacred lotus-bud finial + bronze neck ring)
  const hojuGeo = makeLatheProfile([
    [0, 0],
    [L.rFinial * 0.95, 0],
    [L.rFinial * 0.72, L.finialH * 0.16],
    [L.rFinial * 1.02, L.finialH * 0.42],
    [L.rFinial * 0.82, L.finialH * 0.68],
    [L.rFinial * 0.34, L.finialH * 0.88],
    [0, L.finialH]
  ], 16);
  const hojuMesh = markNamedPart(makeMesh('hoju_finial', hojuGeo, matStone));
  hojuMesh.position.set(0, L.finialBaseY, 0);
  animGroup.add(hojuMesh);
  hojuGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(L.rFinial * 0.76, 0.010 * S, 8, 16);
  const finialRing = makeMesh('hoju_bronze_collar', finialRingGeo, matBronze);
  finialRing.rotation.x = Math.PI * 0.5;
  finialRing.position.set(0, L.finialBaseY + L.finialH * 0.18, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  // 7. Optional Shrine Accents (Asymmetric moss cushions, shimenawa rope + shide paper + wooden charm + river pebbles)
  if (hasShrineAccents) {
    const ropePts = [];
    const ropeY = L.baseTopY + L.pillarH * 0.52;
    const rRope = L.rPillarMid * 1.18 + 0.014 * S;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ropePts.push([Math.sin(a) * rRope, ropeY + Math.sin(a * 4) * 0.005 * S, Math.cos(a) * rRope]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.015 * S, 24, 6, { closed: true });
    const ropeMesh = markNamedPart(makeMesh('shimenawa_rope', ropeGeo, matWood));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const shideGeo = makeBeveledExtrude([
      [-0.016 * S, 0], [0.016 * S, 0],
      [0.022 * S, -0.042 * S], [-0.004 * S, -0.048 * S],
      [0.018 * S, -0.095 * S], [-0.022 * S, -0.102 * S],
      [-0.018 * S, -0.056 * S], [-0.024 * S, -0.036 * S]
    ], 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    for (const [si, ang] of [[1, 0.22], [2, -0.34], [3, Math.PI * 0.85]]) {
      const shide = makeMesh(`shide_talisman_${si}`, shideGeo, matPaper);
      shide.position.set(Math.sin(ang) * (rRope + 0.010 * S), ropeY - 0.006 * S, Math.cos(ang) * (rRope + 0.010 * S));
      shide.rotation.y = ang;
      shide.rotation.x = 0.08 + (rand() - 0.5) * 0.05;
      animGroup.add(shide);
    }
    shideGeo.dispose();

    const emaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.048 * S, 0.025 * S], [0, 0.055 * S], [0.048 * S, 0.025 * S],
      [0.048 * S, -0.042 * S], [-0.048 * S, -0.042 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const emaMesh = markNamedPart(makeMesh('wooden_shrine_ema', emaGeo, matWood));
    const emaAng = -0.68;
    emaMesh.position.set(Math.sin(emaAng) * (rRope + 0.016 * S), ropeY - 0.048 * S, Math.cos(emaAng) * (rRope + 0.016 * S));
    emaMesh.rotation.y = emaAng;
    emaMesh.rotation.z = 0.07;
    animGroup.add(emaMesh);
    emaGeo.dispose();

    const mossRoofGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.4, scaleX: 1.35, scaleY: 0.36, scaleZ: 0.92, seed: 19
    });
    const mossRoof = markNamedPart(makeMesh('moss_patch_roof', mossRoofGeo, matMoss));
    mossRoof.position.set(L.rRoofEave * 0.50, L.roofBaseY + L.roofH * 0.56, L.rRoofEave * 0.24);
    mossRoof.rotation.set(0.28, 0.42, -0.44);
    animGroup.add(mossRoof);
    mossRoofGeo.dispose();

    const mossBaseGeo = makeSmoothBlob(0.085 * S, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.2, scaleX: 1.25, scaleY: 0.40, scaleZ: 0.95, seed: 31
    });
    const mossBase = makeMesh('moss_patch_base', mossBaseGeo, matMoss);
    mossBase.position.set(-L.rPlinth * 0.62, L.basePlinthH + 0.008 * S, L.rPlinth * 0.34);
    mossBase.rotation.set(0.05, -0.5, 0.08);
    animGroup.add(mossBase);
    mossBaseGeo.dispose();

    const mossDeckGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.15, scaleY: 0.38, scaleZ: 0.85, seed: 47
    });
    const mossDeck = makeMesh('moss_patch_chudai', mossDeckGeo, matMoss);
    mossDeck.position.set(-L.rChudaiTop * 0.58, L.chudaiTopY + 0.008 * S, -L.rChudaiTop * 0.36);
    mossDeck.rotation.y = 0.6;
    animGroup.add(mossDeck);
    mossDeckGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.055 * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 1.28, scaleY: 0.62, scaleZ: 0.96, seed: 53
    });
    const pebble1 = makeMesh('garden_pebble_l', pebbleGeo, matStoneDark);
    pebble1.position.set(L.rPlinth * 0.84, 0.034 * S, L.rPlinth * 0.32);
    pebble1.rotation.y = 0.45;
    animGroup.add(pebble1);

    const pebble2 = makeMesh('garden_pebble_r', pebbleGeo, matStone);
    pebble2.scale.set(0.78, 0.78, 0.78);
    pebble2.position.set(-L.rPlinth * 0.80, 0.026 * S, -L.rPlinth * 0.36);
    pebble2.rotation.y = -0.82;
    animGroup.add(pebble2);
    pebbleGeo.dispose();
  }

  addSocket('flame_core', animGroup, [0, L.fireCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('offering_ledge', animGroup, [0, L.ledgeH, L.ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, stepMesh, pillarMesh, chudaiMesh, deckMesh], {
    name: 'col_lantern_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([kasaMesh, hojuMesh], {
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}