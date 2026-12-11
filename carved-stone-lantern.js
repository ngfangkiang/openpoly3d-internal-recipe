// Asset: carved_stone_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Six-tier carved temple stone lantern (Kasuga-doro) with open firebox, glowing spirit flame, swept eaves & optional lattice/moss.

export const meta = {
  id: 'carved_stone_lantern',
  name: 'Carved Stone Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lantern', 'stone', 'shrine', 'temple', 'garden', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the carved stone firebox for custom flame or spirit-orb VFX',
    top_stack: 'Apex of the lotus-bud finial for perched birds or floating status sigils',
    front_entry: 'Ground-level front apron for placing incense trays, coins, or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'temple_granite',
      options: ['temple_granite', 'mossy_sandstone', 'obsidian_shrine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.0,
      step: 0.15
    },
    hasLatticeShutters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMossAndOffering: {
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
      label: 'Temple Granite Lantern',
      values: {
        colorway: 'temple_granite',
        accentColor: '',
        lanternHeight: 2.4,
        hasLatticeShutters: true,
        hasMossAndOffering: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Garden Path Lantern',
      values: {
        colorway: 'mossy_sandstone',
        accentColor: '',
        lanternHeight: 1.8,
        hasLatticeShutters: false,
        hasMossAndOffering: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Shrine Toro',
      values: {
        colorway: 'temple_granite',
        accentColor: '#FF9E2C',
        lanternHeight: 3.0,
        hasLatticeShutters: true,
        hasMossAndOffering: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Spirit Flame Night Lantern',
      values: {
        colorway: 'obsidian_shrine',
        accentColor: '#00E5FF',
        lanternHeight: 2.55,
        hasLatticeShutters: true,
        hasMossAndOffering: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Weathered Mossy Relic',
      values: {
        colorway: 'mossy_sandstone',
        accentColor: '#FF9E2C',
        lanternHeight: 2.1,
        hasLatticeShutters: false,
        hasMossAndOffering: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'shrine_wooden_torii_gate',
    'mossy_garden_stepping_stones',
    'hanging_bronze_temple_bell',
    'stone_water_basin_tsukubai'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['temple_granite', 'mossy_sandstone', 'obsidian_shrine'], 'temple_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 1.8, 3.0, 2.4);
  const hasLatticeShutters = options.hasLatticeShutters !== undefined ? Boolean(options.hasLatticeShutters) : true;
  const hasMossAndOffering = options.hasMossAndOffering !== undefined ? Boolean(options.hasMossAndOffering) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasLatticeShutters, hasMossAndOffering, nightMode, scale: scaleVal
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
    temple_granite: {
      stone: '#8C929A',
      stoneDark: '#5A616B',
      wood: '#6E4726',
      bronze: '#C9974A',
      moss: '#4F8442',
      glass: '#FFF0D6',
      flame: '#FF9E2C'
    },
    mossy_sandstone: {
      stone: '#B2A184',
      stoneDark: '#7C6D56',
      wood: '#6B4423',
      bronze: '#B88B44',
      moss: '#569445',
      glass: '#FFF4DC',
      flame: '#FFB347'
    },
    obsidian_shrine: {
      stone: '#525965',
      stoneDark: '#363C46',
      wood: '#4A3428',
      bronze: '#D4A24C',
      moss: '#3E7052',
      glass: '#C9F1FF',
      flame: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.temple_granite;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const plinthH1 = 0.14 * S;
  const plinthH2 = 0.13 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const chudaiH = 0.22 * S;
  const fireboxH = Math.max(0.36 * S, totalH * 0.20);
  const roofH = Math.max(0.30 * S, totalH * 0.155);
  const finialH = Math.max(0.24 * S, totalH * 0.115);
  const colH = Math.max(0.42 * S, totalH - (plinthTopY + chudaiH + fireboxH + roofH + finialH));
  const colTopY = plinthTopY + colH;
  const deckY = colTopY + chudaiH;
  const fireboxTopY = deckY + fireboxH;
  const fireboxCenterY = deckY + fireboxH * 0.5;
  const roofTopY = fireboxTopY + roofH;
  const finialTopY = roofTopY + finialH;

  const rPlinth = 0.44 * S;
  const rPlinthUpper = 0.35 * S;
  const rColBot = 0.155 * S;
  const rColMid = 0.132 * S;
  const rColTop = 0.128 * S;
  const rDeck = 0.38 * S;
  const rFirebox = 0.255 * S;
  const rRoofEave = 0.58 * S;
  const rFinial = 0.125 * S;
  const tabletW = 0.17 * S;
  const tabletH = 0.11 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, colH, colTopY,
    chudaiH, deckY, fireboxH, fireboxTopY, fireboxCenterY,
    roofH, roofTopY, finialH, finialTopY,
    rPlinth, rPlinthUpper, rColBot, rColMid, rColTop,
    rDeck, rFirebox, rRoofEave, rFinial, tabletW, tabletH
  });

  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matBronze = makeMat('mat_lantern_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_lantern_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.38 : 0.05,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_core', 'emissive_core', {
    color: flameHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.temple_granite;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.stoneDark);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_bronze) matByName.mat_lantern_bronze.color.set(p.bronze);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_glass) {
      matByName.mat_lantern_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lantern_glass, fHex, 0.05);
      setNightEmissive(matByName.mat_lantern_glass, fHex, 0.38);
    }
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_core, fHex, 0.32);
      setNightEmissive(matByName.mat_lantern_core, fHex, 1.65);
    }
  });

  const bodyGroup = makeGroup('lantern_body_group');
  animGroup.add(bodyGroup);

  const roofGroup = makeGroup('lantern_roof_group');
  animGroup.add(roofGroup);

  // 1. Kiso (Stepped Octagonal Stone Plinth + Corner Scrolls + Front Relief Tablet)
  const plinthLowerGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH1 * 0.72],
    [L.rPlinth * 0.92, L.plinthH1],
    [0, L.plinthH1]
  ], 8, null, 38);
  const plinthLower = markNamedPart(makeMesh('lantern_plinth_lower', plinthLowerGeo, matStone));
  plinthLower.rotation.y = Math.PI / 8;
  bodyGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rPlinthUpper, L.plinthH1 - 0.015 * S],
    [L.rPlinthUpper, L.plinthH1 + L.plinthH2 * 0.65],
    [L.rPlinthUpper * 0.84, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 38);
  const plinthUpper = markNamedPart(makeMesh('lantern_plinth_upper', plinthUpperGeo, matStoneDark));
  plinthUpper.rotation.y = Math.PI / 8;
  bodyGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const cornerScrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.115 * S, 0.115 * S, 0.018 * S, 2, 2.35, 0.86));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2) + Math.PI / 4;
    const scroll = makeMesh(`plinth_corner_scroll_${i + 1}`, cornerScrollGeo, matStoneDark);
    const rAnchor = L.rPlinth * 0.86;
    scroll.position.set(Math.sin(ang) * rAnchor, 0.062 * S, Math.cos(ang) * rAnchor);
    scroll.rotation.y = ang;
    bodyGroup.add(scroll);
  }
  cornerScrollGeo.dispose();

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tabletW, L.tabletH, 0.045 * S, 0.010 * S, 2, 2.3));
  const tabletMesh = markNamedPart(makeMesh('plinth_front_tablet', tabletGeo, matStone));
  tabletMesh.position.set(0, L.plinthH1 + L.plinthH2 * 0.42, L.rPlinthUpper * 0.90);
  bodyGroup.add(tabletMesh);
  tabletGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lantern_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#4A4F57',
      primaryColor: '#C9974A',
      accentColor: '#E8D9B5',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.68, metalness: 0.18 });
  mountSurfaceDecal('lantern_front_crest', tabletMesh, matCrestDecal, [L.tabletH * 0.82, L.tabletH * 0.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  // 2. Sao (Carved Stone Column with Lotus Collar & Waist Ring)
  const colY0 = L.plinthTopY - 0.02 * S;
  const colY1 = L.colTopY + 0.02 * S;
  const colSpan = colY1 - colY0;
  const columnGeo = makeLatheProfile([
    [0, colY0],
    [L.rColBot * 1.38, colY0],
    [L.rColBot * 1.32, colY0 + colSpan * 0.09],
    [L.rColBot * 1.06, colY0 + colSpan * 0.16],
    [L.rColBot, colY0 + colSpan * 0.24],
    [L.rColMid, colY0 + colSpan * 0.44],
    [L.rColMid * 1.24, colY0 + colSpan * 0.49],
    [L.rColMid * 1.24, colY0 + colSpan * 0.54],
    [L.rColMid * 0.98, colY0 + colSpan * 0.60],
    [L.rColTop, colY0 + colSpan * 0.84],
    [L.rColTop * 1.28, colY0 + colSpan * 0.92],
    [L.rColTop * 1.32, colY1],
    [0, colY1]
  ], 14, null, 45);
  const columnMesh = markNamedPart(makeMesh('lantern_column', columnGeo, matStone));
  bodyGroup.add(columnMesh);
  columnGeo.dispose();

  const waistBandGeo = makeLatheProfile([
    [0, colY0 + colSpan * 0.47],
    [L.rColMid * 1.29, colY0 + colSpan * 0.47],
    [L.rColMid * 1.31, colY0 + colSpan * 0.515],
    [L.rColMid * 1.29, colY0 + colSpan * 0.56],
    [0, colY0 + colSpan * 0.56]
  ], 14, null, 35);
  const waistBand = makeMesh('column_bronze_collar', waistBandGeo, matBronze);
  bodyGroup.add(waistBand);
  waistBandGeo.dispose();

  // 3. Chudai (Carved Middle Lotus Platform + Underside Lotus Petals)
  const chudaiY0 = L.colTopY - 0.02 * S;
  const chudaiGeo = makeLatheProfile([
    [0, chudaiY0],
    [L.rColTop * 1.38, chudaiY0],
    [L.rDeck * 0.64, chudaiY0 + L.chudaiH * 0.36],
    [L.rDeck * 0.94, chudaiY0 + L.chudaiH * 0.70],
    [L.rDeck, chudaiY0 + L.chudaiH * 0.84],
    [L.rDeck * 0.96, L.deckY],
    [0, L.deckY]
  ], 6, null, 38);
  const chudaiMesh = markNamedPart(makeMesh('lantern_middle_platform', chudaiGeo, matStone));
  chudaiMesh.rotation.y = Math.PI / 6;
  bodyGroup.add(chudaiMesh);
  chudaiGeo.dispose();

  const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.14 * S, 0.042 * S, 0.014 * S, 2, 2.35, 1.18));
  for (let i = 0; i < 6; i++) {
    const ang = i * (Math.PI / 3);
    const petal = makeMesh(`chudai_lotus_petal_${i + 1}`, petalGeo, matStoneDark);
    const rPetal = L.rDeck * 0.66;
    petal.position.set(Math.sin(ang) * rPetal, chudaiY0 + L.chudaiH * 0.52, Math.cos(ang) * rPetal);
    petal.rotation.order = 'YXZ';
    petal.rotation.y = ang;
    petal.rotation.x = 0.58;
    bodyGroup.add(petal);
  }
  petalGeo.dispose();

  // 4. Hibukuro (Open Hexagonal Stone Firebox + Glowing Flame Core + Glass Sleeve)
  const sillGeo = makeLatheProfile([
    [0, L.deckY - 0.012 * S],
    [L.rFirebox * 1.12, L.deckY - 0.012 * S],
    [L.rFirebox * 1.12, L.deckY + 0.042 * S],
    [L.rFirebox * 1.02, L.deckY + 0.056 * S],
    [0, L.deckY + 0.056 * S]
  ], 6, null, 38);
  const sillMesh = markNamedPart(makeMesh('firebox_sill', sillGeo, matStoneDark));
  sillMesh.rotation.y = Math.PI / 6;
  bodyGroup.add(sillMesh);
  sillGeo.dispose();

  const lintelGeo = makeLatheProfile([
    [0, L.fireboxTopY - 0.052 * S],
    [L.rFirebox * 1.06, L.fireboxTopY - 0.052 * S],
    [L.rFirebox * 1.16, L.fireboxTopY - 0.018 * S],
    [L.rFirebox * 1.16, L.fireboxTopY + 0.025 * S],
    [0, L.fireboxTopY + 0.025 * S]
  ], 6, null, 38);
  const lintelMesh = markNamedPart(makeMesh('firebox_lintel', lintelGeo, matStoneDark));
  lintelMesh.rotation.y = Math.PI / 6;
  bodyGroup.add(lintelMesh);
  lintelGeo.dispose();

  const mullionH = L.fireboxH - 0.04 * S;
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, mullionH, 0.058 * S, 0.012 * S, 2, 2.35));
  for (let i = 0; i < 6; i++) {
    const ang = (i + 0.5) * (Math.PI / 3);
    const mullion = makeMesh(`firebox_mullion_${i + 1}`, mullionGeo, matStone);
    mullion.position.set(Math.sin(ang) * L.rFirebox, L.fireboxCenterY, Math.cos(ang) * L.rFirebox);
    mullion.rotation.y = ang;
    bodyGroup.add(mullion);
  }
  mullionGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, L.deckY + 0.04 * S],
    [0.088 * S, L.deckY + 0.04 * S],
    [0.052 * S, L.deckY + 0.085 * S],
    [0.105 * S, L.deckY + 0.125 * S],
    [0.082 * S, L.deckY + 0.135 * S],
    [0, L.deckY + 0.118 * S]
  ], 12, null, 40);
  const dishMesh = markNamedPart(makeMesh('firebox_oil_dish', dishGeo, matBronze));
  bodyGroup.add(dishMesh);
  dishGeo.dispose();

  const glassSleeveGeo = makeLatheProfile([
    [0, L.deckY + 0.045 * S],
    [L.rFirebox * 0.68, L.deckY + 0.045 * S],
    [L.rFirebox * 0.68, L.fireboxTopY - 0.045 * S],
    [0, L.fireboxTopY - 0.045 * S]
  ], 6, null, 35);
  const glassSleeve = markNamedPart(makeMesh('firebox_glass_sleeve', glassSleeveGeo, matGlass, false));
  glassSleeve.rotation.y = Math.PI / 6;
  bodyGroup.add(glassSleeve);
  glassSleeveGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bodyGroup, [0, L.fireboxCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
  }));

  const flameGeo = makeFaceted(makeLatheProfile([
    [0, -0.068 * S],
    [0.048 * S, -0.052 * S],
    [0.068 * S, -0.010 * S],
    [0.052 * S, 0.045 * S],
    [0.022 * S, 0.092 * S],
    [0, 0.125 * S]
  ], 10, null, 35));
  const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const wickRingGeo = makeLatheProfile([
    [0, -0.088 * S],
    [0.056 * S, -0.088 * S],
    [0.062 * S, -0.064 * S],
    [0.048 * S, -0.054 * S],
    [0, -0.054 * S]
  ], 10, null, 35);
  const wickRing = makeMesh('lantern_wick_collar', wickRingGeo, matBronze);
  corePivot.add(wickRing);
  wickRingGeo.dispose();

  // Optional Structure 1: Carved Window Lattice Grilles + Hanging Bronze Eave Bells
  if (hasLatticeShutters) {
    const vBarGeo = makeRoundedBox(0.018 * S, mullionH * 0.92, 0.018 * S, 0.004 * S, 1, 2.3);
    const hBarGeo = makeRoundedBox(L.rFirebox * 0.88, 0.020 * S, 0.020 * S, 0.004 * S, 1, 2.3);
    for (let i = 0; i < 6; i++) {
      const faceAng = i * (Math.PI / 3);
      const rFace = L.rFirebox * 0.86;
      const fx = Math.sin(faceAng) * rFace;
      const fz = Math.cos(faceAng) * rFace;

      // Upper carved transom bar on all 6 faces (leaves front window open for flame visibility)
      const hBarTop = makeMesh(`lattice_transom_${i + 1}`, hBarGeo, matWood);
      hBarTop.position.set(fx, L.fireboxTopY - 0.105 * S, fz);
      hBarTop.rotation.y = faceAng;
      bodyGroup.add(hBarTop);

      if (i !== 0) {
        const hBarMid = makeMesh(`lattice_midbar_${i + 1}`, hBarGeo, matWood);
        hBarMid.position.set(fx, L.fireboxCenterY - 0.02 * S, fz);
        hBarMid.rotation.y = faceAng;
        bodyGroup.add(hBarMid);

        for (const [bIdx, bOff] of [-0.055 * S, 0.055 * S].entries()) {
          const vBar = makeMesh(`lattice_vbar_${i + 1}_${bIdx + 1}`, vBarGeo, matWood);
          vBar.position.set(
            fx + Math.cos(faceAng) * bOff,
            L.fireboxCenterY,
            fz - Math.sin(faceAng) * bOff
          );
          vBar.rotation.y = faceAng;
          bodyGroup.add(vBar);
        }
      }
    }
    vBarGeo.dispose();
    hBarGeo.dispose();
  }

  // 5. Kasa (Flared Hexagonal Pagoda Roof + 6 Swept Hip Ridges + Warabite Corner Scrolls)
  const soffitGeo = makeLatheProfile([
    [0, L.fireboxTopY - 0.015 * S],
    [L.rFirebox * 1.24, L.fireboxTopY - 0.015 * S],
    [L.rRoofEave * 0.72, L.fireboxTopY + 0.045 * S],
    [0, L.fireboxTopY + 0.045 * S]
  ], 6, null, 38);
  const soffitMesh = makeMesh('roof_soffit_collar', soffitGeo, matStoneDark);
  soffitMesh.rotation.y = Math.PI / 6;
  roofGroup.add(soffitMesh);
  soffitGeo.dispose();

  const roofGeo = makeLatheProfile([
    [0, L.fireboxTopY + 0.015 * S],
    [L.rRoofEave * 0.94, L.fireboxTopY + 0.015 * S],
    [L.rRoofEave, L.fireboxTopY + L.roofH * 0.14],
    [L.rRoofEave * 0.98, L.fireboxTopY + L.roofH * 0.24],
    [L.rRoofEave * 0.72, L.fireboxTopY + L.roofH * 0.44],
    [L.rRoofEave * 0.46, L.fireboxTopY + L.roofH * 0.72],
    [L.rFinial * 1.55, L.roofTopY],
    [0, L.roofTopY]
  ], 6, null, 36);
  const roofMesh = markNamedPart(makeMesh('lantern_roof_canopy', roofGeo, matStone));
  roofMesh.rotation.y = Math.PI / 6;
  roofGroup.add(roofMesh);
  roofGeo.dispose();

  const scrollBossGeo = makeSmoothBlob(0.052 * S, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.2, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.15, seed: 11
  });
  const bellGeo = hasLatticeShutters ? makeLatheProfile([
    [0, -0.055 * S],
    [0.036 * S, -0.055 * S],
    [0.030 * S, -0.012 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.032 * S]
  ], 8, null, 35) : null;

  for (let i = 0; i < 6; i++) {
    const ang = (i + 0.5) * (Math.PI / 3);
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);

    const ridgePts = [
      [sx * L.rFinial * 1.25, L.roofTopY - 0.008 * S, cz * L.rFinial * 1.25],
      [sx * L.rRoofEave * 0.52, L.fireboxTopY + L.roofH * 0.66, cz * L.rRoofEave * 0.52],
      [sx * L.rRoofEave * 0.80, L.fireboxTopY + L.roofH * 0.36, cz * L.rRoofEave * 0.80],
      [sx * L.rRoofEave * 0.99, L.fireboxTopY + L.roofH * 0.24, cz * L.rRoofEave * 0.99],
      [sx * L.rRoofEave * 1.04, L.fireboxTopY + L.roofH * 0.31, cz * L.rRoofEave * 1.04]
    ];
    const ridgeGeo = makeTaperedTube(
      ridgePts,
      [0.034 * S, 0.036 * S, 0.038 * S, 0.042 * S, 0.030 * S],
      8, 6,
      { profile: 'd_trim', normalHint: [0, 1, 0] }
    );
    const ridgeMesh = makeMesh(`roof_hip_ridge_${i + 1}`, ridgeGeo, matStoneDark);
    roofGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const scrollBoss = makeMesh(`roof_eave_scroll_${i + 1}`, scrollBossGeo, matStoneDark);
    scrollBoss.position.set(sx * L.rRoofEave * 1.01, L.fireboxTopY + L.roofH * 0.30, cz * L.rRoofEave * 1.01);
    scrollBoss.rotation.y = ang;
    roofGroup.add(scrollBoss);

    if (hasLatticeShutters && bellGeo) {
      const rBellAnchor = L.rRoofEave * 0.88;
      const topPt = [sx * rBellAnchor, L.fireboxTopY + L.roofH * 0.10, cz * rBellAnchor];
      const botPt = [sx * rBellAnchor, L.fireboxTopY - 0.095 * S, cz * rBellAnchor];
      const bellRod = makeStrutBetween(`eave_bell_chain_${i + 1}`, topPt, botPt, 0.008 * S, matBronze, {
        embedA: 0.024 * S,
        embedB: 0.020 * S,
        radialSeg: 6,
        parent: roofGroup
      });
      void bellRod;

      const bell = makeMesh(`eave_bronze_bell_${i + 1}`, bellGeo, matBronze);
      bell.position.set(botPt[0], botPt[1] - 0.015 * S, botPt[2]);
      roofGroup.add(bell);
    }
  }
  scrollBossGeo.dispose();
  if (bellGeo) bellGeo.dispose();

  // 6. Hoju (Carved Lotus-Bud Finial + Bronze Weather Collar)
  const finY0 = L.roofTopY - 0.022 * S;
  const finSpan = L.finialTopY - finY0;
  const finialGeo = makeLatheProfile([
    [0, finY0],
    [L.rFinial * 1.48, finY0],
    [L.rFinial * 1.56, finY0 + finSpan * 0.16],
    [L.rFinial * 1.15, finY0 + finSpan * 0.28],
    [L.rFinial * 0.72, finY0 + finSpan * 0.34],
    [L.rFinial * 1.06, finY0 + finSpan * 0.52],
    [L.rFinial * 0.92, finY0 + finSpan * 0.72],
    [L.rFinial * 0.44, finY0 + finSpan * 0.88],
    [0, L.finialTopY]
  ], 14, null, 45);
  const finialMesh = markNamedPart(makeMesh('lantern_hoju_finial', finialGeo, matStone));
  roofGroup.add(finialMesh);
  finialGeo.dispose();

  const finialRingGeo = makeLatheProfile([
    [0, finY0 + finSpan * 0.28],
    [L.rFinial * 0.88, finY0 + finSpan * 0.28],
    [L.rFinial * 0.90, finY0 + finSpan * 0.36],
    [0, finY0 + finSpan * 0.36]
  ], 12, null, 35);
  const finialRing = makeMesh('finial_bronze_collar', finialRingGeo, matBronze);
  roofGroup.add(finialRing);
  finialRingGeo.dispose();

  // Optional Structure 2: Asymmetric Sculpted Moss Cushions & Plinth Offering Cairn
  if (hasMossAndOffering) {
    const mossSpecs = [
      { name: 'moss_roof_l', r: 0.11 * S, pos: [-L.rRoofEave * 0.56, L.fireboxTopY + L.roofH * 0.45, L.rRoofEave * 0.22], rot: [0.16, 0.35, 0.48], sx: 1.35, sy: 0.36, sz: 0.95, seed: 21 },
      { name: 'moss_roof_b', r: 0.095 * S, pos: [L.rRoofEave * 0.26, L.fireboxTopY + L.roofH * 0.54, -L.rRoofEave * 0.44], rot: [-0.46, 0.20, -0.22], sx: 1.20, sy: 0.34, sz: 1.05, seed: 27 },
      { name: 'moss_chudai_r', r: 0.085 * S, pos: [L.rDeck * 0.78, L.deckY - 0.008 * S, L.rDeck * 0.28], rot: [0.05, -0.30, -0.08], sx: 1.25, sy: 0.34, sz: 0.88, seed: 33 },
      { name: 'moss_plinth_l', r: 0.095 * S, pos: [-L.rPlinth * 0.76, L.plinthH1 - 0.006 * S, L.rPlinth * 0.26], rot: [0.04, 0.45, 0.06], sx: 1.30, sy: 0.32, sz: 0.92, seed: 39 }
    ];
    for (const m of mossSpecs) {
      const mGeo = makeSmoothBlob(m.r, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: m.sx, scaleY: m.sy, scaleZ: m.sz, seed: m.seed
      });
      const mMesh = makeMesh(m.name, mGeo, matMoss);
      mMesh.position.set(m.pos[0], m.pos[1], m.pos[2]);
      mMesh.rotation.set(m.rot[0] + (rand() - 0.5) * 0.05, m.rot[1], m.rot[2]);
      roofGroup.add(mMesh);
      mGeo.dispose();
    }

    const pebbleBotGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 1.18, scaleY: 0.52, scaleZ: 1.04, seed: 44 });
    const pebbleTopGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.4, scaleX: 1.10, scaleY: 0.56, scaleZ: 0.96, seed: 51 });
    const cx = L.rPlinth * 0.72;
    const cz = L.rPlinth * 0.36;
    const pebbleBot = markNamedPart(makeMesh('offering_cairn_stone_1', pebbleBotGeo, matStone));
    pebbleBot.position.set(cx, L.plinthH1 + 0.018 * S, cz);
    pebbleBot.rotation.y = 0.42;
    bodyGroup.add(pebbleBot);

    const pebbleTop = makeMesh('offering_cairn_stone_2', pebbleTopGeo, matStoneDark);
    pebbleTop.position.set(cx - 0.006 * S, L.plinthH1 + 0.058 * S, cz + 0.004 * S);
    pebbleTop.rotation.set(0.04, -0.65, -0.05);
    bodyGroup.add(pebbleTop);
    pebbleBotGeo.dispose();
    pebbleTopGeo.dispose();
  }

  addSocket('interior_socket', bodyGroup, [0, L.fireboxCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', roofGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('front_entry', bodyGroup, [0, 0, L.rPlinth + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyGroup, {
    name: 'col_lantern_pillar',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(roofGroup, {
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