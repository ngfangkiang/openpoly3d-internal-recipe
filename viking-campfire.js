// Asset: viking_campfire | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Norse Hearth Diorama: Stone Ring, Volumetric Flame Core, Cooking Tripod & Runestone Bench

export const meta = {
  id: 'viking_campfire',
  name: 'Viking Nordic Campfire',
  pack: 'viking_nordic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'crafting_cooking_station', 'night_glow'],
  sceneTags: ['viking', 'nordic', 'campfire', 'hearth', 'cauldron', 'runestone', 'fire', 'vinyl_chibi'],
  region: ['nordic', 'scandinavia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach anchor for characters warming by the Viking hearth',
    fire_core: 'Flame core anchor for dynamic fire lighting, smoke, or ember VFX',
    cauldron_slot: 'Suspended cooking hook point beneath the tripod apex',
    bench_seat: 'Hewn split-log bench seat facing the campfire'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fjord_hearth',
      options: ['fjord_hearth', 'frost_tundra', 'valhalla_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasCookingTripod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunestoneBench: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fjord Hearth Campfire',
      values: { colorway: 'fjord_hearth', accentColor: '', ringRadius: 0.62, hasCookingTripod: true, hasRunestoneBench: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Fire Ring',
      values: { colorway: 'fjord_hearth', accentColor: '', ringRadius: 0.48, hasCookingTripod: false, hasRunestoneBench: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Valhalla Feast Fire',
      values: { colorway: 'valhalla_forge', accentColor: '', ringRadius: 0.80, hasCookingTripod: true, hasRunestoneBench: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Frost Tundra Night Hearth',
      values: { colorway: 'frost_tundra', accentColor: '#FF9E2C', ringRadius: 0.66, hasCookingTripod: true, hasRunestoneBench: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Runestone Gathering Circle',
      values: { colorway: 'frost_tundra', accentColor: '#00E5FF', ringRadius: 0.72, hasCookingTripod: false, hasRunestoneBench: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'viking_longhouse',
    'nordic_runestone_shrine',
    'viking_mead_barrel',
    'nordic_pine_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fjord_hearth', 'frost_tundra', 'valhalla_forge'], 'fjord_hearth');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.48, 0.80, 0.62);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const hasRunestoneBench = options.hasRunestoneBench !== undefined ? Boolean(options.hasRunestoneBench) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, hasCookingTripod, hasRunestoneBench, nightMode, scale: S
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
    fjord_hearth: {
      earth: '#567844', stone: '#76808C', ash: '#34383F', wood: '#8A5A36', timber: '#6B4426',
      leather: '#5E3A24', iron: '#3A414A', brass: '#D4A24C', stew: '#C86D2D',
      shieldA: '#C93B4B', shieldB: '#FFF6E5', fireOuter: '#FF7A1A', fireCore: '#FFD84D', rune: '#00E5FF'
    },
    frost_tundra: {
      earth: '#DCE7F0', stone: '#6D7A8A', ash: '#2E343D', wood: '#7D583E', timber: '#5B3E2B',
      leather: '#6A5344', iron: '#36404D', brass: '#CFA052', stew: '#B85C28',
      shieldA: '#2F6FD6', shieldB: '#EEF5FB', fireOuter: '#FF8C24', fireCore: '#FFE066', rune: '#38E8FF'
    },
    valhalla_forge: {
      earth: '#6C5E4E', stone: '#5F6670', ash: '#2A2B30', wood: '#784528', timber: '#59321C',
      leather: '#4E2E1E', iron: '#31363E', brass: '#E6B24A', stew: '#D47B2A',
      shieldA: '#B83238', shieldB: '#E6B84C', fireOuter: '#FF6A14', fireCore: '#FFE259', rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fjord_hearth;
  const fireOuterHex = resolveHex(accentColor, pal.fireOuter);
  const runeHex = resolveHex(accentColor, pal.rune);

  const rRing = ringRadius * S;
  const plinthH = 0.14 * S;
  const rPlinth = hasRunestoneBench ? rRing + 0.74 * S : rRing + 0.40 * S;
  const rStone = 0.125 * S;
  const rLog = 0.052 * S;
  const tripodTopY = plinthH + 1.38 * S;
  const rTripodBase = rRing + 0.22 * S;
  const cauldronY = plinthH + 0.56 * S;
  const cauldronH = 0.34 * S;
  const rCauldron = 0.22 * S;
  const benchAngle = 0.58;
  const rBenchOrbit = rRing + 0.42 * S;
  const benchX = Math.sin(benchAngle) * rBenchOrbit;
  const benchZ = Math.cos(benchAngle) * rBenchOrbit;
  const benchYaw = benchAngle + Math.PI;
  const runeX = -rPlinth * 0.54;
  const runeZ = -rPlinth * 0.42;
  const stackX = rPlinth * 0.44;
  const stackZ = -rPlinth * 0.46;
  const rShield = 0.24 * S;

  const L = strictLayout({
    S, rRing, plinthH, rPlinth, rStone, rLog,
    tripodTopY, rTripodBase, cauldronY, cauldronH, rCauldron,
    benchX, benchZ, benchYaw, runeX, runeZ, stackX, stackZ, rShield
  });

  const matEarth = makeMat('mat_hearth_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.02
  });
  const matWood = makeMat('mat_hearth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'bark'
  });
  const matTimber = makeMat('mat_hearth_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.70, metalness: 0.03, microKind: 'wood'
  });
  const matLeather = makeMat('mat_hearth_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_hearth_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_hearth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStew = makeMat('mat_hearth_stew', 'organic_skin', {
    color: pal.stew, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matFlameOuter = makeMat('mat_flame_outer', 'emissive_core', {
    color: fireOuterHex, roughness: 0.22, metalness: 0.0,
    emissive: fireOuterHex, emissiveIntensity: nightMode ? 1.55 : 0.75,
    dayEmissive: fireOuterHex, dayEmissiveIntensity: 0.75,
    nightEmissive: fireOuterHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: pal.fireCore, roughness: 0.16, metalness: 0.0,
    emissive: pal.fireCore, emissiveIntensity: nightMode ? 1.75 : 0.95,
    dayEmissive: pal.fireCore, dayEmissiveIntensity: 0.95,
    nightEmissive: pal.fireCore, nightEmissiveIntensity: 1.75
  });
  const matRuneGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.18, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlameOuter, { pulseHz: 2.2, pulseAmpRange: [0.86, 1.16] });
  registerMaterialEffect(matFlameCore, { pulseHz: 3.1, pulseAmpRange: [0.90, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fjord_hearth;
    const fHex = rHex(applied.accentColor, p.fireOuter);
    const rGlow = rHex(applied.accentColor, p.rune);
    if (matByName.mat_hearth_earth) matByName.mat_hearth_earth.color.set(p.earth);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_hearth_ash) matByName.mat_hearth_ash.color.set(p.ash);
    if (matByName.mat_hearth_wood) matByName.mat_hearth_wood.color.set(p.wood);
    if (matByName.mat_hearth_timber) matByName.mat_hearth_timber.color.set(p.timber);
    if (matByName.mat_hearth_leather) matByName.mat_hearth_leather.color.set(p.leather);
    if (matByName.mat_hearth_iron) matByName.mat_hearth_iron.color.set(p.iron);
    if (matByName.mat_hearth_brass) matByName.mat_hearth_brass.color.set(p.brass);
    if (matByName.mat_hearth_stew) matByName.mat_hearth_stew.color.set(p.stew);
    if (matByName.mat_flame_outer) {
      matByName.mat_flame_outer.color.set(fHex);
      setDayEmissive(matByName.mat_flame_outer, fHex, 0.75);
      setNightEmissive(matByName.mat_flame_outer, fHex, 1.55);
    }
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(p.fireCore);
      setDayEmissive(matByName.mat_flame_core, p.fireCore, 0.95);
      setNightEmissive(matByName.mat_flame_core, p.fireCore, 1.75);
    }
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(rGlow);
      setDayEmissive(matByName.mat_rune_glow, rGlow, 0.18);
      setNightEmissive(matByName.mat_rune_glow, rGlow, 1.45);
    }
  });

  // 1. Rounded Miniature Diorama Hearth Plinth & Charred Ash Bed
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.36],
    [L.rPlinth * 0.97, L.plinthH * 0.84],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('hearth_plinth', plinthGeo, matEarth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rRing * 0.84, {
    wSeg: 14, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.0, scaleY: 0.18, scaleZ: 1.0, seed: 11
  });
  const ashMesh = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
  ashMesh.position.set(0, L.plinthH + 0.015 * S, 0);
  animGroup.add(ashMesh);
  ashGeo.dispose();

  // 2. Chiseled Nordic Hearth Stone Ring
  const stoneCount = 10;
  for (let i = 0; i < stoneCount; i++) {
    const ang = (i / stoneCount) * Math.PI * 2 + (rand() - 0.5) * 0.12;
    const sScaleX = 0.95 + rand() * 0.28;
    const sScaleY = 0.68 + rand() * 0.26;
    const sScaleZ = 0.84 + rand() * 0.24;
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStone, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: sScaleX, scaleY: sScaleY, scaleZ: sScaleZ, seed: 21 + i * 7
    })));
    const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
    const rad = L.rRing + (rand() - 0.5) * 0.03 * S;
    stone.position.set(Math.cos(ang) * rad, L.plinthH + L.rStone * sScaleY * 0.42, Math.sin(ang) * rad);
    stone.rotation.set((rand() - 0.5) * 0.12, -ang + (rand() - 0.5) * 0.35, (rand() - 0.5) * 0.12);
    animGroup.add(stone);
    sGeo.dispose();
  }

  // 3. Crossed Split Pine Firewood Logs & Glowing Ember Coals
  const logCount = 5;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.28;
    const logLen = L.rRing * 1.12;
    const logGeo = makeTaperedTube([
      [Math.cos(ang) * logLen * 0.62, L.plinthH + 0.03 * S, Math.sin(ang) * logLen * 0.62],
      [Math.cos(ang) * logLen * 0.16, L.plinthH + 0.13 * S, Math.sin(ang) * logLen * 0.16],
      [-Math.cos(ang) * logLen * 0.24, L.plinthH + 0.24 * S + (i % 2) * 0.035 * S, -Math.sin(ang) * logLen * 0.24]
    ], [L.rLog * 1.05, L.rLog * 0.95, L.rLog * 0.78], 8, 8, { capEnds: true });
    const logMesh = makeMesh(`firewood_log_${i + 1}`, logGeo, matWood);
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.52;
    const rad = L.rRing * (0.24 + (i % 2) * 0.16);
    const ember = makeMesh(`hearth_ember_${i + 1}`, emberGeo, i % 2 === 0 ? matFlameCore : matFlameOuter, false);
    ember.position.set(Math.cos(ang) * rad, L.plinthH + 0.06 * S, Math.sin(ang) * rad);
    ember.rotation.set(i * 0.7, i * 1.1, i * 0.4);
    animGroup.add(ember);
  }
  emberGeo.dispose();

  // 4. Stylized Volumetric Flame Core (Registered Energy Core Pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthH + 0.12 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 1.8 }
  }));

  const innerFlameGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0.04 * S],
    [0.115 * S, 0.12 * S],
    [0.072 * S, 0.24 * S],
    [0.025 * S, 0.34 * S],
    [0, 0.39 * S]
  ], 12);
  const innerFlame = markNamedPart(makeMesh('campfire_flame_core', innerFlameGeo, matFlameCore, false));
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a0 = (i / 3) * Math.PI * 2;
    const a1 = a0 + 0.65;
    const flameH = (0.48 + (i % 2) * 0.09) * S;
    const tongueGeo = makeTaperedTube([
      [Math.cos(a0) * 0.09 * S, 0.01 * S, Math.sin(a0) * 0.09 * S],
      [Math.cos(a0 + 0.25) * 0.13 * S, flameH * 0.38, Math.sin(a0 + 0.25) * 0.13 * S],
      [Math.cos(a1) * 0.06 * S, flameH * 0.76, Math.sin(a1) * 0.06 * S],
      [Math.cos(a1 + 0.2) * 0.015 * S, flameH, Math.sin(a1 + 0.2) * 0.015 * S]
    ], [0.062 * S, 0.088 * S, 0.048 * S, 0.008 * S], 10, 8, { capEnds: true });
    const tongue = makeMesh(`campfire_flame_tongue_${i + 1}`, tongueGeo, matFlameOuter, false);
    corePivot.add(tongue);
    tongueGeo.dispose();
  }

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  for (const [si, sx, sy, sz] of [
    [1, 0.09, 0.56, 0.06],
    [2, -0.08, 0.68, -0.05],
    [3, 0.04, 0.80, -0.07],
    [4, -0.05, 0.48, 0.10]
  ]) {
    const spark = makeMesh(`campfire_spark_${si}`, sparkGeo, si % 2 === 0 ? matFlameCore : matFlameOuter, false);
    spark.position.set(sx * S, sy * S, sz * S);
    spark.rotation.set(si * 0.5, si * 0.9, si * 0.3);
    spark.userData.allowFloat = true;
    corePivot.add(spark);
  }
  sparkGeo.dispose();

  // 5. Optional Viking Cooking Tripod & Hanging Cast-Iron Cauldron
  if (hasCookingTripod) {
    const tripodAngles = [0.42, 2.58, 4.71];
    for (let i = 0; i < tripodAngles.length; i++) {
      const a = tripodAngles[i];
      const bx = Math.cos(a) * L.rTripodBase;
      const bz = Math.sin(a) * L.rTripodBase;
      const tx = -Math.cos(a) * 0.08 * S;
      const tz = -Math.sin(a) * 0.08 * S;
      makeStrutBetween(
        `tripod_pole_${i + 1}`,
        [bx, L.plinthH - 0.03 * S, bz],
        [tx, L.tripodTopY + 0.16 * S, tz],
        [0.036 * S, 0.026 * S],
        matTimber,
        { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
      );
    }

    const lashGeo = makeLatheProfile([
      [0, -0.045 * S],
      [0.068 * S, -0.045 * S],
      [0.082 * S, 0],
      [0.068 * S, 0.045 * S],
      [0, 0.045 * S]
    ], 14);
    const lashCollar = markNamedPart(makeMesh('tripod_apex_lashing', lashGeo, matLeather));
    lashCollar.position.set(0, L.tripodTopY, 0);
    animGroup.add(lashCollar);
    lashGeo.dispose();

    const bailTopY = L.cauldronY + L.cauldronH + 0.12 * S;
    makeStrutBetween('tripod_chain_rod', [0, L.tripodTopY - 0.02 * S, 0], [0, bailTopY, 0], 0.011 * S, matIron, {
      parent: animGroup, embed: 0.015 * S, radialSeg: 8
    });
    const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
    for (let li = 0; li < 3; li++) {
      const frac = 0.22 + li * 0.28;
      const link = makeMesh(`tripod_chain_link_${li + 1}`, linkGeo, matIron);
      link.position.set(0, bailTopY + (L.tripodTopY - 0.04 * S - bailTopY) * frac, 0);
      link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    linkGeo.dispose();

    const potGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.58, 0.01 * S],
      [L.rCauldron * 0.96, L.cauldronH * 0.34],
      [L.rCauldron, L.cauldronH * 0.58],
      [L.rCauldron * 0.86, L.cauldronH * 0.86],
      [L.rCauldron * 0.95, L.cauldronH * 0.94],
      [L.rCauldron * 0.95, L.cauldronH],
      [L.rCauldron * 0.78, L.cauldronH],
      [L.rCauldron * 0.76, L.cauldronH * 0.84],
      [0, L.cauldronH * 0.84]
    ], 20);
    const cauldronMesh = markNamedPart(makeMesh('viking_iron_cauldron', potGeo, matIron));
    cauldronMesh.position.set(0, L.cauldronY, 0);
    animGroup.add(cauldronMesh);
    potGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rCauldron * 0.77, 0],
      [L.rCauldron * 0.77, 0.03 * S],
      [0, 0.036 * S]
    ], 16);
    const stewMesh = makeMesh('cauldron_stew_surface', stewGeo, matStew);
    stewMesh.position.set(0, L.cauldronY + L.cauldronH * 0.84, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    const chunkGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.2, scaleY: 0.7, scaleZ: 0.9, seed: 41 });
    for (const [ci, cx, cz] of [[1, -0.055, 0.03], [2, 0.06, -0.035], [3, 0.01, 0.06]]) {
      const chunk = makeMesh(`cauldron_stew_chunk_${ci}`, chunkGeo, matWood);
      chunk.position.set(cx * S, L.cauldronY + L.cauldronH * 0.89, cz * S);
      animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 12);
    for (const sgn of [-1, 1]) {
      const lug = makeMesh(`cauldron_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sgn * (L.rCauldron * 0.94), L.cauldronY + L.cauldronH * 0.90, 0);
      animGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const a = Math.PI * (1 - t);
      bailPts.push([
        Math.cos(a) * L.rCauldron * 0.94,
        L.cauldronY + L.cauldronH * 0.90 + Math.sin(a) * 0.155 * S,
        0
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 12, 8, { capEnds: true });
    const bailMesh = makeMesh('cauldron_bail_handle', bailGeo, matIron);
    animGroup.add(bailMesh);
    bailGeo.dispose();

    makeStrutBetween(
      'cauldron_wooden_ladle',
      [0.03 * S, L.cauldronY + L.cauldronH * 0.80, -0.02 * S],
      [0.24 * S, L.cauldronY + L.cauldronH + 0.16 * S, 0.12 * S],
      [0.012 * S, 0.016 * S],
      matWood,
      { parent: animGroup, embed: 0.01 * S, radialSeg: 8 }
    );

    addSocket('cauldron_slot', animGroup, [0, L.tripodTopY - 0.14 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  // 6. Optional Carved Nordic Runestone, Split-Log Bench & Leaning Viking Shield (Hero Asymmetry & Back-3/4 Polish)
  if (hasRunestoneBench) {
    // 6A. Carved Nordic Runestone
    const runeGroup = makeGroup('viking_runestone_group');
    runeGroup.position.set(L.runeX, L.plinthH - 0.03 * S, L.runeZ);
    runeGroup.rotation.y = 0.48;
    animGroup.add(runeGroup);

    const runeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.28 * S, 0.025 * S, 2, 2.4));
    const runeCollar = makeMesh('runestone_plinth_collar', runeCollarGeo, matStone);
    runeCollar.position.set(0, 0.055 * S, 0);
    runeGroup.add(runeCollar);
    runeCollarGeo.dispose();

    const runeSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.19 * S, 0],
      [0.19 * S, 0],
      [0.16 * S, 0.62 * S],
      [0.04 * S, 0.82 * S],
      [-0.08 * S, 0.79 * S],
      [-0.17 * S, 0.56 * S]
    ], 0.16 * S, 0.024 * S, { axis: 'z', cornerRadius: 0.035 * S, bevelSegments: 2 }));
    const runeSlab = markNamedPart(makeMesh('viking_runestone', runeSlabGeo, matStone));
    runeSlab.position.set(0, 0.04 * S, 0);
    runeGroup.add(runeSlab);
    runeSlabGeo.dispose();

    const matRuneDecal = makeCanvasDecal('mat_runestone_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = runeHex;
      ctx2d.lineWidth = 14;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      // Outer Norse knotwork border
      ctx2d.strokeRect(48, 36, w - 96, h - 72);
      // Central Elder-Futhark inspired geometric rune staves
      const cx = w * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, 88);
      ctx2d.lineTo(cx, h - 88);
      ctx2d.moveTo(cx, 128);
      ctx2d.lineTo(cx + 84, 210);
      ctx2d.lineTo(cx, 290);
      ctx2d.moveTo(cx, 176);
      ctx2d.lineTo(cx - 84, 256);
      ctx2d.lineTo(cx, 336);
      ctx2d.moveTo(cx - 58, 122);
      ctx2d.lineTo(cx + 58, 122);
      ctx2d.moveTo(cx - 64, 382);
      ctx2d.lineTo(cx + 64, 382);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, 232, 34, 0, Math.PI * 2);
      ctx2d.stroke();
    }, {
      width: 512, height: 512, roughness: 0.36, metalness: 0.12,
      dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
      nightEmissive: runeHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('runestone_glyph_decal', runeSlab, matRuneDecal, [0.26 * S, 0.48 * S], {
      face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: runeGroup
    });

    const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const runeGem = makeMesh('runestone_crown_gem', runeGemGeo, matRuneGlow, false);
    runeGem.position.set(0.01 * S, 0.72 * S, 0.088 * S);
    runeGroup.add(runeGem);
    runeGemGeo.dispose();

    // 6B. Hewn Split-Log Viking Bench with Fur Throw
    const benchGroup = makeGroup('viking_log_bench_group');
    benchGroup.position.set(L.benchX, L.plinthH - 0.02 * S, L.benchZ);
    benchGroup.rotation.y = L.benchYaw;
    animGroup.add(benchGroup);

    const benchPlankGeo = makeRoundedBox(0.76 * S, 0.11 * S, 0.26 * S, 0.036 * S, 2, 2.35);
    const benchPlank = markNamedPart(makeMesh('viking_bench_plank', benchPlankGeo, matTimber));
    benchPlank.position.set(0, 0.27 * S, 0);
    benchGroup.add(benchPlank);
    benchPlankGeo.dispose();

    const benchLegGeo = makeRoundedBox(0.14 * S, 0.24 * S, 0.20 * S, 0.032 * S, 2, 2.4, 0.90);
    for (const sgn of [-1, 1]) {
      const leg = makeMesh(`viking_bench_foot_${sgn > 0 ? 'l' : 'r'}`, benchLegGeo, matWood);
      leg.position.set(sgn * 0.24 * S, 0.12 * S, 0);
      benchGroup.add(leg);
    }
    benchLegGeo.dispose();

    const peltGeo = makeRoundedBox(0.26 * S, 0.042 * S, 0.30 * S, 0.018 * S, 2, 2.2);
    const pelt = makeMesh('viking_bench_fur_throw', peltGeo, matLeather);
    pelt.position.set(0.16 * S, 0.325 * S, 0.01 * S);
    pelt.rotation.y = 0.14;
    benchGroup.add(pelt);
    peltGeo.dispose();

    // 6C. Spare Firewood Stack & Leaning Painted Viking Round Shield (Back-3/4 Focal Detail)
    const stackGroup = makeGroup('viking_wood_stack_group');
    stackGroup.position.set(L.stackX, L.plinthH - 0.015 * S, L.stackZ);
    stackGroup.rotation.y = -0.62;
    animGroup.add(stackGroup);

    const rSpare = 0.048 * S;
    const spareLen = 0.44 * S;
    const spareGeo = makeRoundedBox(spareLen, rSpare * 2, rSpare * 2, rSpare * 0.82, 2, 2.2);
    for (const [li, ly, lz] of [
      [1, rSpare, -rSpare * 1.05],
      [2, rSpare, rSpare * 1.05],
      [3, rSpare * 2.75, 0]
    ]) {
      const sLog = makeMesh(`spare_firewood_${li}`, spareGeo, matWood);
      sLog.position.set(0, ly, lz);
      sLog.rotation.y = (li - 2) * 0.05;
      stackGroup.add(sLog);
    }
    spareGeo.dispose();

    const shieldGroup = makeGroup('viking_round_shield_group');
    shieldGroup.position.set(0, L.rShield * 0.92, 0.17 * S);
    shieldGroup.rotation.x = -0.24;
    stackGroup.add(shieldGroup);

    const shieldPts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      shieldPts.push([Math.cos(a) * L.rShield, Math.sin(a) * L.rShield]);
    }
    const shieldBoardGeo = makeBeveledExtrude(shieldPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    const shieldBoard = markNamedPart(makeMesh('viking_shield_board', shieldBoardGeo, matTimber));
    shieldGroup.add(shieldBoard);
    shieldBoardGeo.dispose();

    const matShieldDecal = makeCanvasDecal('mat_viking_shield_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.48;
      for (let q = 0; q < 8; q++) {
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, rad, (q * Math.PI) / 4, ((q + 1) * Math.PI) / 4);
        ctx2d.closePath();
        ctx2d.fillStyle = q % 2 === 0 ? pal.shieldA : pal.shieldB;
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 18;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 512, height: 512, roughness: 0.54, metalness: 0.08, clipCircle: true });
    mountSurfaceDecal('viking_shield_paint', shieldBoard, matShieldDecal, [L.rShield * 1.82, L.rShield * 1.82], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shieldGroup
    });

    const rimMesh = makeMesh('viking_shield_rim', new THREE.TorusGeometry(L.rShield, 0.022 * S, 8, 20), matIron);
    shieldGroup.add(rimMesh);

    const bossGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.062 * S, 0.025 * S],
      [0.042 * S, 0.052 * S],
      [0, 0.064 * S]
    ], 14);
    const bossMesh = makeMesh('viking_shield_boss', bossGeo, matBrass);
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, 0, 0.016 * S);
    shieldGroup.add(bossMesh);
    bossGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let ri = 0; ri < 6; ri++) {
      const ra = (ri / 6) * Math.PI * 2;
      const rivet = makeMesh(`viking_shield_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(ra) * L.rShield * 0.86, Math.sin(ra) * L.rShield * 0.86, 0.022 * S);
      shieldGroup.add(rivet);
    }
    rivetGeo.dispose();

    addSocket('bench_seat', animGroup, [L.benchX, L.plinthH + 0.34 * S, L.benchZ], [0, L.benchYaw, 0], {
      accepts: ['character_rider', 'prop_small']
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.90], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('fire_core', corePivot, [0, 0.18 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_hearth_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(animGroup, {
    name: 'col_hearth_diorama',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}