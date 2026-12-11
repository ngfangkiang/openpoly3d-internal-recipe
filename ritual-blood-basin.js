// Asset: ritual_blood_basin | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal stone pedestal, hollow carved bowl, glossy crimson pool, forged-iron spikes/chains, and ritual candles.
// Rig: static_diorama with zeroed core_pivot, day/night emissive roundtrip, and floor-grounded collider.

export const meta = {
  id: 'ritual_blood_basin',
  name: 'Ritual Blood Basin',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'ritual_altar', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ritual', 'altar', 'basin', 'gothic', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the crimson ritual pool for floating relics, offerings, or status VFX',
    top_stack: 'Above the basin rim for ritual aura VFX or ceremonial focal props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'weathered_crypt', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.64,
      step: 0.02
    },
    hasIronSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCandles: {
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
      label: 'Obsidian Crimson Basin',
      values: { colorway: 'obsidian_crimson', accentColor: '', basinRadius: 0.48, hasIronSpikes: true, hasCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Crypt Font',
      values: { colorway: 'weathered_crypt', accentColor: '', basinRadius: 0.36, hasIronSpikes: false, hasCandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Altar Basin',
      values: { colorway: 'gilded_sanctum', accentColor: '', basinRadius: 0.62, hasIronSpikes: true, hasCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Ritual',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', basinRadius: 0.50, hasIronSpikes: true, hasCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Spiked Arcane Font',
      values: { colorway: 'weathered_crypt', accentColor: '#00E5FF', basinRadius: 0.56, hasIronSpikes: true, hasCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ritual_candelabra_stand',
    'carved_altar_goblet',
    'iron_dungeon_brazier',
    'arcane_rune_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'weathered_crypt', 'gilded_sanctum'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 0.36, 0.64, 0.48);
  const hasIronSpikes = options.hasIronSpikes !== undefined ? Boolean(options.hasIronSpikes) : true;
  const hasCandles = options.hasCandles !== undefined ? Boolean(options.hasCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, hasIronSpikes, hasCandles, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#484D58',
      stoneDark: '#30343E',
      iron: '#2E333C',
      brass: '#C99645',
      liquid: '#8F0F1E',
      wax: '#EFE3CE',
      flame: '#FF9E2C',
      rune: '#FF3B6B'
    },
    weathered_crypt: {
      stone: '#6B737E',
      stoneDark: '#4D545E',
      iron: '#3A414A',
      brass: '#A88954',
      liquid: '#7A1224',
      wax: '#E5DBC8',
      flame: '#FFAE42',
      rune: '#00E5FF'
    },
    gilded_sanctum: {
      stone: '#5B565F',
      stoneDark: '#3E3944',
      iron: '#38343E',
      brass: '#D9A74A',
      liquid: '#A81122',
      wax: '#F5EAD6',
      flame: '#FF9E2C',
      rune: '#FF6B4A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rBowlOuter = basinRadius * S;
  const rBowlInner = rBowlOuter * 0.79;
  const rPlinthBot = Math.max(rBowlOuter * 1.10, 0.48 * S);
  const rPlinthTop = rPlinthBot * 0.84;
  const plinthBotH = 0.095 * S;
  const plinthTopH = 0.075 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const pedH = 0.52 * S;
  const rPedBot = rPlinthTop * 0.56;
  const rPedWaist = rBowlOuter * 0.34;
  const rPedTop = rBowlOuter * 0.52;
  const bowlBotY = plinthTopY + pedH - 0.02 * S;
  const bowlH = 0.28 * S;
  const bowlTopY = bowlBotY + bowlH;
  const bowlFloorY = bowlBotY + 0.075 * S;
  const liquidY = bowlTopY - 0.052 * S;
  const rLiquid = rBowlInner * 0.96;
  const coreY = liquidY + 0.068 * S;

  const L = strictLayout({
    S,
    rBowlOuter,
    rBowlInner,
    rPlinthBot,
    rPlinthTop,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    pedH,
    rPedBot,
    rPedWaist,
    rPedTop,
    bowlBotY,
    bowlH,
    bowlTopY,
    bowlFloorY,
    liquidY,
    rLiquid,
    coreY
  });

  const matStone = makeMat('mat_basin_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_basin_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_basin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_basin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiquid = makeMat('mat_basin_liquid', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.10,
    metalness: 0.12,
    surfaceFinish: 'glossy',
    emissive: pal.liquid,
    emissiveIntensity: nightMode ? 0.55 : 0.12,
    dayEmissive: pal.liquid,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.liquid,
    nightEmissiveIntensity: 0.55
  });
  const matWax = makeMat('mat_basin_wax', 'organic_skin', {
    color: pal.wax,
    roughness: 0.48,
    metalness: 0.02
  });
  const matFlame = makeMat('mat_basin_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.45,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });
  const matRune = makeMat('mat_basin_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_basin_stone) matByName.mat_basin_stone.color.set(p.stone);
    if (matByName.mat_basin_stone_dark) matByName.mat_basin_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_basin_iron) matByName.mat_basin_iron.color.set(p.iron);
    if (matByName.mat_basin_brass) matByName.mat_basin_brass.color.set(p.brass);
    if (matByName.mat_basin_wax) matByName.mat_basin_wax.color.set(p.wax);
    if (matByName.mat_basin_liquid) {
      matByName.mat_basin_liquid.color.set(p.liquid);
      setDayEmissive(matByName.mat_basin_liquid, p.liquid, 0.12);
      setNightEmissive(matByName.mat_basin_liquid, p.liquid, 0.55);
    }
    if (matByName.mat_basin_flame) {
      matByName.mat_basin_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_basin_flame, p.flame, 0.45);
      setNightEmissive(matByName.mat_basin_flame, p.flame, 1.55);
    }
    if (matByName.mat_basin_rune) {
      matByName.mat_basin_rune.color.set(rCol);
      setDayEmissive(matByName.mat_basin_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_basin_rune, rCol, 1.40);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.014 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthBot = markNamedPart(makeMesh('basin_plinth_base', plinthBotGeo, matStoneDark));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH + 0.012 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthTop = markNamedPart(makeMesh('basin_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 2. Fluted Tapered Pedestal Column
  const pedProfile = [
    [0, 0],
    [L.rPedBot, 0],
    [L.rPedBot * 0.96, L.pedH * 0.14],
    [L.rPedWaist * 1.12, L.pedH * 0.30],
    [L.rPedWaist, L.pedH * 0.52],
    [L.rPedWaist * 1.08, L.pedH * 0.72],
    [L.rPedTop * 0.88, L.pedH * 0.88],
    [L.rPedTop, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 12, null, 34));
  const pedMesh = markNamedPart(makeMesh('basin_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.plinthTopY - 0.014 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Mid-pedestal forged iron collar band
  const pedCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rPedWaist + 0.024 * S, -0.026 * S],
    [L.rPedWaist + 0.032 * S, 0],
    [L.rPedWaist + 0.024 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 12, null, 28));
  const pedCollar = markNamedPart(makeMesh('basin_pedestal_collar', pedCollarGeo, matIron));
  pedCollar.position.set(0, L.plinthTopY + L.pedH * 0.50, 0);
  animGroup.add(pedCollar);
  pedCollarGeo.dispose();

  // 3. Four Sculpted Gothic Stone Buttresses
  const buttressPts = [
    [L.rPedWaist * 0.55, L.plinthTopY - 0.015 * S],
    [L.rPlinthTop * 0.82, L.plinthTopY - 0.015 * S],
    [L.rPlinthTop * 0.78, L.plinthTopY + L.pedH * 0.18],
    [L.rPedWaist + 0.085 * S, L.plinthTopY + L.pedH * 0.52],
    [L.rBowlOuter * 0.84, L.bowlBotY + 0.045 * S],
    [L.rBowlOuter * 0.74, L.bowlBotY + 0.095 * S],
    [L.rPedTop * 0.55, L.bowlBotY + 0.085 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buttressPts, 0.072 * S, 0.011 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const buttress = makeMesh(`basin_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.rotation.y = ang;
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  // 4. Watertight Hollow Carved Stone Basin Bowl
  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rPedTop * 0.94, L.bowlBotY],
    [L.rBowlOuter * 0.76, L.bowlBotY + L.bowlH * 0.22],
    [L.rBowlOuter * 0.96, L.bowlBotY + L.bowlH * 0.58],
    [L.rBowlOuter * 1.03, L.bowlBotY + L.bowlH * 0.86],
    [L.rBowlOuter, L.bowlTopY],
    [L.rBowlInner + 0.014 * S, L.bowlTopY],
    [L.rBowlInner, L.bowlTopY - 0.022 * S],
    [L.rBowlInner * 0.92, L.bowlFloorY + 0.055 * S],
    [L.rBowlInner * 0.58, L.bowlFloorY + 0.014 * S],
    [0, L.bowlFloorY]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 16, null, 34));
  const bowlMesh = markNamedPart(makeMesh('basin_bowl', bowlGeo, matStone));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 5. Opaque Glossy Crimson Liquid Pool with Ripple Meniscus
  const liquidProfile = [
    [0, L.bowlFloorY + 0.008 * S],
    [L.rLiquid * 0.94, L.bowlFloorY + 0.014 * S],
    [L.rLiquid, L.liquidY + 0.004 * S],
    [L.rLiquid * 0.82, L.liquidY - 0.002 * S],
    [L.rLiquid * 0.58, L.liquidY + 0.004 * S],
    [L.rLiquid * 0.34, L.liquidY - 0.002 * S],
    [L.rLiquid * 0.16, L.liquidY + 0.005 * S],
    [0, L.liquidY + 0.002 * S]
  ];
  const liquidGeo = makeLatheProfile(liquidProfile, 18, null, 45);
  const liquidMesh = markNamedPart(makeMesh('basin_blood_pool', liquidGeo, matLiquid));
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  // Submerged central stone dais & arcane sigil decal
  const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bowlFloorY],
    [L.rBowlInner * 0.30, L.bowlFloorY],
    [L.rBowlInner * 0.24, L.liquidY + 0.014 * S],
    [0, L.liquidY + 0.014 * S]
  ], 12, null, 30));
  const daisMesh = markNamedPart(makeMesh('basin_center_dais', daisGeo, matStoneDark));
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const matSigilDecal = makeCanvasDecal('mat_basin_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOut = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a1 = (i / 6) * Math.PI * 2;
      const a2 = ((i + 2) / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a1) * rOut * 0.72, cy + Math.sin(a1) * rOut * 0.72);
      ctx2d.lineTo(cx + Math.cos(a2) * rOut * 0.72, cy + Math.sin(a2) * rOut * 0.72);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.20,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('basin_center_sigil', daisMesh, matSigilDecal, [L.rBowlInner * 0.40, L.rBowlInner * 0.40], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Central Ritual Focal Crystal on Zeroed core_pivot
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
  }));
  const coreStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.062 * S],
    [0.032 * S, -0.062 * S],
    [0.018 * S, -0.016 * S],
    [0, -0.016 * S]
  ], 8, null, 28));
  const coreStem = makeMesh('basin_core_cradle', coreStemGeo, matIron);
  corePivot.add(coreStem);
  coreStemGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const crystalMesh = markNamedPart(makeMesh('basin_ritual_crystal', crystalGeo, matRune, false));
  crystalMesh.position.set(0, 0.038 * S, 0);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // 7. Forged Iron Rim Collar, Clamps & Domed Brass Rivets
  const rimCollarGeo = new THREE.TorusGeometry(L.rBowlOuter + 0.008 * S, 0.022 * S, 8, 24);
  const rimCollar = markNamedPart(makeMesh('basin_iron_rim', rimCollarGeo, matIron));
  rimCollar.rotation.x = Math.PI / 2;
  rimCollar.position.set(0, L.bowlTopY - 0.038 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.105 * S, 0.056 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const anchorRingGeo = new THREE.TorusGeometry(0.028 * S, 0.009 * S, 6, 12);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const clampMesh = makeMesh(`basin_rim_clamp_${i + 1}`, clampGeo, matIron);
    clampMesh.position.set(ca * (L.rBowlOuter + 0.006 * S), L.bowlTopY - 0.042 * S, sa * (L.rBowlOuter + 0.006 * S));
    clampMesh.rotation.y = -ang + Math.PI / 2;
    animGroup.add(clampMesh);

    const rivetTop = makeMesh(`basin_clamp_rivet_top_${i + 1}`, rivetGeo, matBrass);
    rivetTop.position.set(ca * (L.rBowlOuter + 0.034 * S), L.bowlTopY - 0.018 * S, sa * (L.rBowlOuter + 0.034 * S));
    animGroup.add(rivetTop);

    const rivetBot = makeMesh(`basin_clamp_rivet_bot_${i + 1}`, rivetGeo, matBrass);
    rivetBot.position.set(ca * (L.rBowlOuter + 0.032 * S), L.bowlTopY - 0.068 * S, sa * (L.rBowlOuter + 0.032 * S));
    animGroup.add(rivetBot);

    const anchorRing = makeMesh(`basin_plinth_ring_${i + 1}`, anchorRingGeo, matBrass);
    anchorRing.position.set(ca * (L.rPlinthTop * 0.86), L.plinthTopY + 0.010 * S, sa * (L.rPlinthTop * 0.86));
    anchorRing.rotation.y = -ang;
    animGroup.add(anchorRing);
  }
  clampGeo.dispose();
  rivetGeo.dispose();
  anchorRingGeo.dispose();

  // 8. Front & Back Carved Rune Stone Tablets (Front & Back-3/4 Polish)
  const matPlaqueDecal = makeCanvasDecal('mat_basin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99645';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.50);
    ctx2d.lineTo(w * 0.36, h * 0.25);
    ctx2d.lineTo(w * 0.50, h * 0.75);
    ctx2d.lineTo(w * 0.64, h * 0.25);
    ctx2d.lineTo(w * 0.78, h * 0.50);
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.50, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 128,
    roughness: 0.36,
    metalness: 0.18,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.85 : 0.15,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, 0.042 * S, 0.010 * S, 2, 2.4));
  for (const [sideTag, sz, faceDir] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const tablet = markNamedPart(makeMesh(`basin_rune_tablet_${sideTag}`, tabletGeo, matStoneDark));
    tablet.position.set(0, L.plinthTopY + 0.055 * S, sz * (L.rPlinthTop * 0.80));
    animGroup.add(tablet);

    mountSurfaceDecal(`basin_rune_inlay_${sideTag}`, tablet, matPlaqueDecal, [0.19 * S, 0.092 * S], {
      face: faceDir,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  tabletGeo.dispose();

  // 9. Structure Knob A: Curved Forged-Iron Rim Spikes & Catenary Chains
  if (hasIronSpikes) {
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      const spikePts = [
        [ca * (L.rBowlOuter - 0.010 * S), L.bowlTopY - 0.032 * S, sa * (L.rBowlOuter - 0.010 * S)],
        [ca * (L.rBowlOuter + 0.068 * S), L.bowlTopY + 0.018 * S, sa * (L.rBowlOuter + 0.068 * S)],
        [ca * (L.rBowlOuter + 0.092 * S), L.bowlTopY + 0.105 * S, sa * (L.rBowlOuter + 0.092 * S)],
        [ca * (L.rBowlOuter + 0.038 * S), L.bowlTopY + 0.195 * S, sa * (L.rBowlOuter + 0.038 * S)]
      ];
      const spikeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        spikePts, [0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S], 10, 8, { capEnds: true }
      ));
      const spikeMesh = makeMesh(`basin_iron_spike_${i + 1}`, spikeGeo, matIron);
      animGroup.add(spikeMesh);
      spikeGeo.dispose();

      // Hanging catenary chain from rim clamp to plinth anchor ring
      const pTopX = ca * (L.rBowlOuter + 0.018 * S);
      const pTopY = L.bowlTopY - 0.072 * S;
      const pTopZ = sa * (L.rBowlOuter + 0.018 * S);
      const pBotX = ca * (L.rPlinthTop * 0.86);
      const pBotY = L.plinthTopY + 0.016 * S;
      const pBotZ = sa * (L.rPlinthTop * 0.86);
      const chainPts = [
        [pTopX, pTopY, pTopZ],
        [(pTopX * 0.68 + pBotX * 0.32) * 0.92, pTopY * 0.66 + pBotY * 0.34, (pTopZ * 0.68 + pBotZ * 0.32) * 0.92],
        [(pTopX * 0.34 + pBotX * 0.66) * 0.90, pTopY * 0.32 + pBotY * 0.68, (pTopZ * 0.34 + pBotZ * 0.66) * 0.90],
        [pBotX, pBotY, pBotZ]
      ];
      const chainGeo = makeTaperedTube(chainPts, 0.011 * S, 10, 6, { capEnds: true });
      const chainMesh = makeMesh(`basin_chain_${i + 1}`, chainGeo, matIron);
      animGroup.add(chainMesh);
      chainGeo.dispose();
    }
  }

  // 10. Structure Knob B: Asymmetric Ritual Beeswax Candles & Glowing Flames
  if (hasCandles) {
    const candleSpecs = [
      { id: 1, x: L.rPlinthTop * 0.64, y: L.plinthTopY - 0.008 * S, z: L.rPlinthTop * 0.42, h: 0.17 * S, r: 0.032 * S },
      { id: 2, x: L.rPlinthTop * 0.72, y: L.plinthTopY - 0.008 * S, z: L.rPlinthTop * 0.22, h: 0.11 * S, r: 0.026 * S },
      { id: 3, x: -L.rPlinthTop * 0.68, y: L.plinthTopY - 0.008 * S, z: -L.rPlinthTop * 0.34, h: 0.15 * S, r: 0.030 * S },
      { id: 4, x: -L.rPlinthTop * 0.48, y: L.plinthTopY - 0.008 * S, z: L.rPlinthTop * 0.56, h: 0.12 * S, r: 0.027 * S }
    ];

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0.014 * S],
      [0.011 * S, 0.034 * S],
      [0.004 * S, 0.052 * S],
      [0, 0.062 * S]
    ], 8, null, 45);

    for (const c of candleSpecs) {
      const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [c.r * 1.38, 0],
        [c.r * 1.52, 0.016 * S],
        [c.r * 1.18, 0.020 * S],
        [0, 0.012 * S]
      ], 10, null, 28));
      const saucer = makeMesh(`basin_candle_saucer_${c.id}`, saucerGeo, matBrass);
      saucer.position.set(c.x, c.y, c.z);
      animGroup.add(saucer);
      saucerGeo.dispose();

      const waxGeo = makeLatheProfile([
        [0, 0.008 * S],
        [c.r, 0.008 * S],
        [c.r * 0.96, c.h * 0.55],
        [c.r * 1.04, c.h * 0.88],
        [c.r * 0.92, c.h],
        [c.r * 0.48, c.h - 0.012 * S],
        [0, c.h - 0.014 * S]
      ], 10, null, 36);
      const candle = makeMesh(`basin_candle_${c.id}`, waxGeo, matWax);
      candle.position.set(c.x, c.y + 0.004 * S, c.z);
      candle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
      animGroup.add(candle);
      waxGeo.dispose();

      const flame = makeMesh(`basin_candle_flame_${c.id}`, flameGeo, matFlame, false);
      flame.position.set(c.x, c.y + c.h + 0.004 * S, c.z);
      animGroup.add(flame);
    }
    flameGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.liquidY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bowlTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ritual_basin_body',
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