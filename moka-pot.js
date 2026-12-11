// Asset: moka_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Italian octagonal stovetop espresso moka pot with articulated hinged lid, safety valve, optional camp burner stand, and demitasse cup.

export const meta = {
  id: 'moka_pot',
  name: 'Stovetop Moka Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['camping', 'coffee', 'moka_pot', 'espresso', 'kitchen', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper collector cavity for steam VFX or brewed coffee effects',
    top_stack: 'Top center of lid knob for small charm or steam cap',
    slot_1: 'Pouring spout tip anchor for coffee pour stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'espresso_crimson', 'copper_artisan']
    },
    potWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasStoveStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasServingCup: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Silver Barista Set',
      values: { colorway: 'classic_silver', potWidth: 1.0, hasStoveStand: true, hasServingCup: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo 3-Cup Moka Pot',
      values: { colorway: 'classic_silver', potWidth: 0.82, hasStoveStand: false, hasServingCup: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Brew Station',
      values: { colorway: 'copper_artisan', potWidth: 1.22, hasStoveStand: true, hasServingCup: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Night Brew',
      values: { colorway: 'espresso_crimson', potWidth: 1.05, hasStoveStand: true, hasServingCup: false, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crimson Tabletop Espresso',
      values: { colorway: 'espresso_crimson', potWidth: 0.92, hasStoveStand: false, hasServingCup: true, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camp_hand_coffee_grinder',
    'enamel_camping_mug',
    'portable_gas_camp_stove',
    'wooden_coffee_bean_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'espresso_crimson', 'copper_artisan'], 'classic_silver');
  const potWidth = clamp(options.potWidth, 0.80, 1.25, 1.0);
  const hasStoveStand = options.hasStoveStand !== undefined ? Boolean(options.hasStoveStand) : true;
  const hasServingCup = options.hasServingCup !== undefined ? Boolean(options.hasServingCup) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, potWidth, hasStoveStand, hasServingCup, openAmount, nightMode, scale: scaleVal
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
    classic_silver: {
      body: '#C6D0DA',
      boiler: '#B8C4D0',
      collar: '#9AA6B4',
      handle: '#2B3038',
      brass: '#D4A24C',
      iron: '#3A414A',
      cup: '#F4ECDF',
      cupTrim: '#C93B4B',
      flame: '#00E5FF',
      amber: '#FF9E2C'
    },
    espresso_crimson: {
      body: '#C93B4B',
      boiler: '#B8C4D0',
      collar: '#A4B0BD',
      handle: '#6E4726',
      brass: '#D9A74A',
      iron: '#353B44',
      cup: '#EDE5D8',
      cupTrim: '#D4A24C',
      flame: '#FF9E2C',
      amber: '#FF9E2C'
    },
    copper_artisan: {
      body: '#C8784A',
      boiler: '#B8693E',
      collar: '#8F5030',
      handle: '#52341E',
      brass: '#E2B45A',
      iron: '#323740',
      cup: '#FFF5E6',
      cupTrim: '#3B6E5C',
      flame: '#FF9E2C',
      amber: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const isWoodHandle = colorway !== 'classic_silver';

  const S = scaleVal;
  const W = potWidth;
  const OCT_COS = Math.cos(Math.PI / 8);
  const standH = hasStoveStand ? 0.092 * S : 0.0;
  const potBaseY = standH;
  const boilerH = 0.145 * S;
  const rBase = 0.102 * W * S;
  const rWaist = 0.066 * W * S;
  const waistY = potBaseY + boilerH;
  const collarH = 0.022 * S;
  const collectorBotY = waistY + collarH * 0.45;
  const collectorH = 0.172 * S;
  const rimY = collectorBotY + collectorH;
  const rRim = 0.096 * W * S;
  const collectorFloorY = collectorBotY + 0.026 * S;
  const lidH = 0.042 * S;
  const knobH = 0.040 * S;
  const lidHingeY = rimY + 0.004 * S;
  const lidHingeZ = -(rRim * OCT_COS + 0.009 * S);
  const spoutLen = 0.054 * W * S;
  const handleReachZ = 0.104 * W * S;
  const rStand = rBase * 1.16;
  const rSaucer = 0.070 * S;
  const rCup = 0.044 * S;
  const cupH = 0.066 * S;
  const cupX = -(Math.max(rBase, hasStoveStand ? rStand : rBase) + rSaucer + 0.032 * S);
  const cupZ = 0.048 * S;

  const L = strictLayout({
    S, W, OCT_COS, standH, potBaseY, boilerH, rBase, rWaist, waistY, collarH,
    collectorBotY, collectorH, rimY, rRim, collectorFloorY, lidH, knobH,
    lidHingeY, lidHingeZ, spoutLen, handleReachZ, rStand, rSaucer, rCup, cupH, cupX, cupZ
  });

  const matBody = makeMat('mat_moka_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'espresso_crimson' ? 0.24 : 0.28,
    metalness: colorway === 'espresso_crimson' ? 0.18 : 0.56,
    hdrMetalness: colorway === 'espresso_crimson' ? 0.24 : 0.90,
    hdrClearcoat: colorway === 'espresso_crimson' ? 0.65 : 0.15,
    weathering: roleProfile.weatheringPreset
  });
  const matBoiler = makeMat('mat_moka_boiler', 'metal_hardware', {
    color: pal.boiler,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matCollar = makeMat('mat_moka_collar', 'secondary_trim', {
    color: pal.collar,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matHandle = makeMat('mat_moka_handle', isWoodHandle ? 'wood_natural' : 'secondary_trim', {
    color: pal.handle,
    roughness: isWoodHandle ? 0.72 : 0.56,
    metalness: 0.04,
    microTexture: true,
    microKind: isWoodHandle ? 'wood' : 'rubber'
  });
  const matBrass = makeMat('mat_moka_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_moka_iron', 'stone_mineral', {
    color: pal.iron,
    roughness: 0.84,
    metalness: 0.18,
    hdrMetalness: 0.42
  });
  const matGasket = makeMat('mat_moka_gasket', 'secondary_trim', {
    color: '#23262C',
    roughness: 0.88,
    metalness: 0.02
  });
  const matEspresso = makeMat('mat_moka_espresso', 'glass_clear', {
    color: '#2B150A',
    roughness: 0.10,
    metalness: 0.08
  });
  const matCrema = makeMat('mat_moka_crema', 'organic_skin', {
    color: '#B8743B',
    roughness: 0.46,
    metalness: 0.02
  });
  const matCup = makeMat('mat_moka_cup', 'primary_surface', {
    color: pal.cup,
    roughness: 0.18,
    metalness: 0.04
  });
  const matCupTrim = makeMat('mat_moka_cup_trim', 'cloth_accent', {
    color: pal.cupTrim,
    roughness: 0.26,
    metalness: 0.12
  });
  const matFlame = makeMat('mat_moka_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.55
  });
  const matThermal = makeMat('mat_moka_thermal', 'emissive_core', {
    color: pal.amber,
    roughness: 0.18,
    metalness: 0.10,
    emissive: pal.amber,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: pal.amber,
    dayEmissiveIntensity: 0.08,
    nightEmissive: pal.amber,
    nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    if (matByName.mat_moka_body) matByName.mat_moka_body.color.set(p.body);
    if (matByName.mat_moka_boiler) matByName.mat_moka_boiler.color.set(p.boiler);
    if (matByName.mat_moka_collar) matByName.mat_moka_collar.color.set(p.collar);
    if (matByName.mat_moka_handle) matByName.mat_moka_handle.color.set(p.handle);
    if (matByName.mat_moka_brass) matByName.mat_moka_brass.color.set(p.brass);
    if (matByName.mat_moka_iron) matByName.mat_moka_iron.color.set(p.iron);
    if (matByName.mat_moka_cup) matByName.mat_moka_cup.color.set(p.cup);
    if (matByName.mat_moka_cup_trim) matByName.mat_moka_cup_trim.color.set(p.cupTrim);
    if (matByName.mat_moka_flame) {
      matByName.mat_moka_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_moka_flame, p.flame, 0.12);
      setNightEmissive(matByName.mat_moka_flame, p.flame, 1.55);
    }
    if (matByName.mat_moka_thermal) {
      matByName.mat_moka_thermal.color.set(p.amber);
      setDayEmissive(matByName.mat_moka_thermal, p.amber, 0.08);
      setNightEmissive(matByName.mat_moka_thermal, p.amber, 1.25);
    }
  });

  const boilerPts = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.008 * S],
    [L.rBase * 0.99, 0.022 * S],
    [L.rWaist * 1.06, L.boilerH * 0.88],
    [L.rWaist, L.boilerH],
    [0, L.boilerH]
  ];
  const boilerGeo = bakeConvexEdgeHighlight(makeLatheProfile(boilerPts, 8, null, 28));
  const boilerMesh = markNamedPart(makeMesh('moka_boiler_chamber', boilerGeo, matBoiler));
  boilerMesh.position.set(0, L.potBaseY, 0);
  boilerMesh.rotation.y = Math.PI / 8;
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.03, 0],
    [L.rBase * 1.04, 0.011 * S],
    [L.rBase * 0.99, 0.016 * S],
    [0, 0.016 * S]
  ], 8, null, 28);
  const footRingMesh = makeMesh('moka_base_foot_ring', footRingGeo, matCollar);
  footRingMesh.position.set(0, L.potBaseY, 0);
  footRingMesh.rotation.y = Math.PI / 8;
  animGroup.add(footRingMesh);
  footRingGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rWaist * 1.05, 0],
    [L.rWaist * 1.12, L.collarH * 0.25],
    [L.rWaist * 1.12, L.collarH * 0.75],
    [L.rWaist * 1.05, L.collarH],
    [0, L.collarH]
  ], lodSeg(20, 12), null, 35);
  const collarMesh = markNamedPart(makeMesh('moka_waist_collar', collarGeo, matCollar));
  collarMesh.position.set(0, L.waistY - 0.004 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rWaist * 1.11, 0.0055 * S, 8, lodSeg(20, 12));
  const gasketMesh = makeMesh('moka_gasket_ring', gasketGeo, matGasket);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, L.waistY + L.collarH * 0.35, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const wallT = 0.011 * S;
  const collectorPts = [
    [0, 0],
    [L.rWaist * 1.02, 0],
    [L.rWaist * 1.05, 0.012 * S],
    [L.rRim * 0.98, L.collectorH - 0.012 * S],
    [L.rRim * 1.02, L.collectorH - 0.004 * S],
    [L.rRim * 1.01, L.collectorH],
    [L.rRim - wallT, L.collectorH],
    [L.rRim - wallT * 1.1, L.collectorH - 0.008 * S],
    [L.rWaist - wallT * 0.8, 0.026 * S],
    [0, 0.026 * S]
  ];
  const collectorGeo = bakeConvexEdgeHighlight(makeLatheProfile(collectorPts, 8, null, 28));
  const collectorMesh = markNamedPart(makeMesh('moka_collector_chamber', collectorGeo, matBody));
  collectorMesh.position.set(0, L.collectorBotY, 0);
  collectorMesh.rotation.y = Math.PI / 8;
  animGroup.add(collectorMesh);
  collectorGeo.dispose();

  const colH = L.collectorH - 0.044 * S;
  const brewColGeo = makeLatheProfile([
    [0, 0],
    [0.024 * W * S, 0],
    [0.019 * W * S, colH * 0.65],
    [0.016 * W * S, colH],
    [0, colH]
  ], 8, null, 30);
  const brewColMesh = markNamedPart(makeMesh('moka_brew_column', brewColGeo, matBoiler));
  brewColMesh.position.set(0, L.collectorFloorY - 0.004 * S, 0);
  brewColMesh.rotation.y = Math.PI / 8;
  animGroup.add(brewColMesh);
  brewColGeo.dispose();

  const colCapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * W * S, 0],
    [0.020 * W * S, 0.014 * S],
    [0.010 * W * S, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(14, 8), null, 35);
  const colCapMesh = makeMesh('moka_column_cap', colCapGeo, matBrass);
  colCapMesh.position.set(0, L.collectorFloorY + colH - 0.008 * S, 0);
  animGroup.add(colCapMesh);
  colCapGeo.dispose();

  const poolY = L.collectorFloorY + 0.042 * S;
  const rPool = L.rWaist * 0.92;
  const poolGeo = makeLatheProfile([
    [0, 0],
    [rPool, 0],
    [rPool, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(18, 10));
  const poolMesh = makeMesh('moka_espresso_pool', poolGeo, matEspresso, false);
  poolMesh.position.set(0, poolY, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const spoutShape = [
    [-0.028 * W * S, 0.018 * S],
    [0.028 * W * S, 0.018 * S],
    [0.011 * W * S, -0.046 * S],
    [-0.011 * W * S, -0.046 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutShape, L.spoutLen, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('moka_spout', spoutGeo, matBody));
  spoutMesh.position.set(0, L.rimY - 0.022 * S, L.rRim * L.OCT_COS + L.spoutLen * 0.36);
  spoutMesh.rotation.x = 0.24;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutLipGeo = makeRoundedBox(0.032 * W * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  const spoutLipMesh = makeMesh('moka_spout_lip_trim', spoutLipGeo, matCollar);
  spoutLipMesh.position.set(0, L.rimY - 0.003 * S, L.rRim * L.OCT_COS + L.spoutLen * 0.72);
  animGroup.add(spoutLipMesh);
  spoutLipGeo.dispose();

  const boilerMidR = (L.rBase * 0.56 + L.rWaist * 0.44) * L.OCT_COS;
  const valveY = L.potBaseY + L.boilerH * 0.62;
  const valveNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.017 * S, 0.014 * S],
    [0.012 * S, 0.018 * S],
    [0.012 * S, 0.028 * S],
    [0.005 * S, 0.030 * S],
    [0, 0.030 * S]
  ], 6, null, 24));
  const valveMesh = markNamedPart(makeMesh('moka_safety_valve', valveNutGeo, matBrass));
  valveMesh.position.set(boilerMidR - 0.006 * S, valveY, 0);
  valveMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(valveMesh);
  valveNutGeo.dispose();

  const thermalRingGeo = new THREE.TorusGeometry(0.0145 * S, 0.0032 * S, 8, 12);
  const thermalRing = makeMesh('moka_valve_indicator', thermalRingGeo, matThermal, false);
  thermalRing.rotation.y = Math.PI * 0.5;
  thermalRing.position.set(boilerMidR + 0.012 * S, valveY, 0);
  animGroup.add(thermalRing);
  thermalRingGeo.dispose();

  const upperBossZ = -(L.rRim * L.OCT_COS - 0.004 * S);
  const lowerBossZ = -(L.rWaist * L.OCT_COS + 0.002 * S);
  const upperBossY = L.rimY - 0.028 * S;
  const lowerBossY = L.collectorBotY + 0.032 * S;

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.030 * S, 0.005 * S, 1, 2.4));
  const upperBoss = makeMesh('moka_handle_upper_boss', bossGeo, matCollar);
  upperBoss.position.set(0, upperBossY, upperBossZ - 0.008 * S);
  animGroup.add(upperBoss);

  const lowerBoss = makeMesh('moka_handle_lower_boss', bossGeo, matCollar);
  lowerBoss.position.set(0, lowerBossY, lowerBossZ - 0.006 * S);
  animGroup.add(lowerBoss);
  bossGeo.dispose();

  const handlePts = [
    [0, upperBossY, upperBossZ - 0.008 * S],
    [0, upperBossY - 0.002 * S, upperBossZ - L.handleReachZ * 0.72],
    [0, upperBossY - 0.024 * S, upperBossZ - L.handleReachZ],
    [0, (upperBossY + lowerBossY) * 0.48, upperBossZ - L.handleReachZ * 0.94],
    [0, lowerBossY - 0.010 * S, upperBossZ - L.handleReachZ * 0.62],
    [0, lowerBossY, lowerBossZ - 0.004 * S]
  ];
  const handleRadii = [0.012 * S, 0.0135 * S, 0.0145 * S, 0.013 * S, 0.012 * S, 0.011 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(22, 12), 10, {
    profile: 'rect',
    aspect: 1.45,
    normalHint: [0, 0, -1],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('moka_handle_grip', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rIdx, rx] of [[1, -0.013 * S], [2, 0.013 * S]]) {
    const rv = makeMesh(`moka_handle_rivet_${rIdx}`, rivetGeo, matBrass);
    rv.position.set(rx, upperBossY, upperBossZ - 0.016 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const hingeKnuckle = markNamedPart(makeMesh('moka_hinge_knuckle', hingeKnuckleGeo, matCollar));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0048 * S, 0.044 * S, 8);
  const hingePin = makeMesh('moka_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidDomePts = [
    [0, -0.006 * S],
    [L.rRim * 0.86, -0.006 * S],
    [L.rRim * 0.86, 0],
    [L.rRim * 1.03, 0],
    [L.rRim * 1.01, 0.012 * S],
    [L.rRim * 0.84, 0.022 * S],
    [L.rRim * 0.62, L.lidH * 0.82],
    [L.rRim * 0.34, L.lidH],
    [0, L.lidH]
  ];
  const lidDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidDomePts, 8, null, 28));
  const lidDomeMesh = markNamedPart(makeMesh('moka_lid_dome', lidDomeGeo, matBody));
  lidDomeMesh.position.set(0, 0, lidCenterZ);
  lidDomeMesh.rotation.y = Math.PI / 8;
  lidOffset.add(lidDomeMesh);
  lidDomeGeo.dispose();

  const flapShape = [
    [-0.024 * W * S, 0],
    [0.024 * W * S, 0],
    [0.012 * W * S, L.spoutLen * 0.72],
    [-0.012 * W * S, L.spoutLen * 0.72]
  ];
  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flapShape, 0.008 * S, 0.0025 * S, {
    axis: 'y',
    cornerRadius: 0.003 * S,
    bevelSegments: 1
  }));
  const flapMesh = makeMesh('moka_lid_spout_flap', flapGeo, matBody);
  flapMesh.position.set(0, 0.005 * S, lidCenterZ + L.rRim * L.OCT_COS - 0.004 * S);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const knobCollarGeo = makeLatheProfile([
    [0, 0],
    [0.019 * S, 0],
    [0.016 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 8, null, 30);
  const knobCollar = makeMesh('moka_lid_knob_collar', knobCollarGeo, matBrass);
  knobCollar.position.set(0, L.lidH - 0.003 * S, lidCenterZ);
  knobCollar.rotation.y = Math.PI / 8;
  lidOffset.add(knobCollar);
  knobCollarGeo.dispose();

  const knobPts = [
    [0, 0],
    [0.012 * S, 0],
    [0.011 * S, L.knobH * 0.28],
    [0.024 * S, L.knobH * 0.78],
    [0.021 * S, L.knobH],
    [0, L.knobH]
  ];
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobPts, 8, null, 28));
  const knobMesh = markNamedPart(makeMesh('moka_lid_knob', knobGeo, matHandle));
  knobMesh.position.set(0, L.lidH + 0.004 * S, lidCenterZ);
  knobMesh.rotation.y = Math.PI / 8;
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  const thumbTab = makeMesh('moka_lid_thumb_tab', thumbTabGeo, matHandle);
  thumbTab.position.set(0, 0.014 * S, 0.008 * S);
  thumbTab.rotation.x = 0.28;
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  const matEmblem = makeCanvasDecal('mat_moka_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F6E8CC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MOKA', w * 0.5, h * 0.48, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1933', w * 0.5, h * 0.72, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.24 });

  const emblemDiam = 0.052 * W * S;
  mountSurfaceDecal('moka_front_emblem', collectorMesh, matEmblem, [emblemDiam, emblemDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasStoveStand) {
    const standBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rStand, 0],
      [L.rStand * 0.98, 0.016 * S],
      [L.rStand * 0.84, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(24, 14), null, 35);
    const standBase = markNamedPart(makeMesh('stove_stand_base', standBaseGeo, matIron));
    standBase.position.set(0, 0, 0);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const burnerHeadGeo = makeLatheProfile([
      [0, 0],
      [L.rBase * 0.52, 0],
      [L.rBase * 0.56, 0.032 * S],
      [L.rBase * 0.44, 0.046 * S],
      [0, 0.046 * S]
    ], lodSeg(18, 10), null, 35);
    const burnerHead = makeMesh('stove_burner_head', burnerHeadGeo, matCollar);
    burnerHead.position.set(0, 0.018 * S, 0);
    animGroup.add(burnerHead);
    burnerHeadGeo.dispose();

    const flameRingGeo = new THREE.TorusGeometry(L.rBase * 0.48, 0.0085 * S, 8, lodSeg(20, 12));
    const flameRing = markNamedPart(makeMesh('stove_burner_flame', flameRingGeo, matFlame, false));
    flameRing.rotation.x = Math.PI * 0.5;
    flameRing.position.set(0, 0.064 * S, 0);
    animGroup.add(flameRing);
    flameRingGeo.dispose();

    const trivetRingGeo = new THREE.TorusGeometry(L.rBase * 0.96, 0.008 * S, 8, lodSeg(22, 12));
    const trivetRing = makeMesh('stove_trivet_ring', trivetRingGeo, matIron);
    trivetRing.rotation.x = Math.PI * 0.5;
    trivetRing.position.set(0, L.standH - 0.004 * S, 0);
    animGroup.add(trivetRing);
    trivetRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const pBot = [cx * L.rStand * 0.90, 0.014 * S, cz * L.rStand * 0.90];
      const pTop = [cx * L.rBase * 0.96, L.standH - 0.004 * S, cz * L.rBase * 0.96];
      makeStrutBetween(`stove_trivet_leg_${i + 1}`, pBot, pTop, [0.009 * S, 0.008 * S], matIron, {
        embed: 0.006 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }

    const dialGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.015 * S, 0.016 * S],
      [0.012 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 10, null, 30);
    const dialMesh = makeMesh('stove_fuel_dial', dialGeo, matBrass);
    dialMesh.position.set(0, 0.016 * S, L.rStand * 0.94);
    dialMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(dialMesh);
    dialGeo.dispose();
  }

  if (hasServingCup) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.62, 0],
      [L.rSaucer, 0.014 * S],
      [L.rSaucer * 0.96, 0.017 * S],
      [L.rSaucer * 0.56, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(20, 12), null, 35);
    const saucerMesh = markNamedPart(makeMesh('espresso_saucer', saucerGeo, matCup));
    saucerMesh.position.set(L.cupX, 0, L.cupZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const cupPts = [
      [0, 0],
      [L.rCup * 0.64, 0],
      [L.rCup * 0.72, 0.008 * S],
      [L.rCup, L.cupH * 0.94],
      [L.rCup * 0.98, L.cupH],
      [L.rCup * 0.84, L.cupH],
      [L.rCup * 0.80, L.cupH * 0.92],
      [L.rCup * 0.56, 0.012 * S],
      [0, 0.012 * S]
    ];
    const cupGeo = makeLatheProfile(cupPts, lodSeg(20, 12), null, 35);
    const cupMesh = markNamedPart(makeMesh('espresso_cup', cupGeo, matCup));
    cupMesh.position.set(L.cupX, 0.006 * S, L.cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const cupBandGeo = new THREE.TorusGeometry(L.rCup * 0.97, 0.0032 * S, 8, lodSeg(20, 12));
    const cupBand = makeMesh('espresso_cup_trim', cupBandGeo, matCupTrim);
    cupBand.rotation.x = Math.PI * 0.5;
    cupBand.position.set(L.cupX, 0.006 * S + L.cupH * 0.86, L.cupZ);
    animGroup.add(cupBand);
    cupBandGeo.dispose();

    const cupHandlePts = [
      [L.cupX - L.rCup * 0.88, 0.006 * S + L.cupH * 0.78, L.cupZ],
      [L.cupX - L.rCup * 1.48, 0.006 * S + L.cupH * 0.72, L.cupZ],
      [L.cupX - L.rCup * 1.42, 0.006 * S + L.cupH * 0.34, L.cupZ],
      [L.cupX - L.rCup * 0.76, 0.006 * S + L.cupH * 0.28, L.cupZ]
    ];
    const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0055 * S, 12, 8, { capEnds: true });
    const cupHandle = makeMesh('espresso_cup_handle', cupHandleGeo, matCup);
    animGroup.add(cupHandle);
    cupHandleGeo.dispose();

    const cupLiquidGeo = makeLatheProfile([
      [0, 0],
      [L.rCup * 0.78, 0],
      [L.rCup * 0.78, 0.006 * S],
      [0, 0.006 * S]
    ], lodSeg(16, 10));
    const cupLiquid = makeMesh('espresso_cup_liquid', cupLiquidGeo, matEspresso, false);
    cupLiquid.position.set(L.cupX, 0.006 * S + L.cupH * 0.76, L.cupZ);
    animGroup.add(cupLiquid);
    cupLiquidGeo.dispose();

    const cremaGeo = new THREE.TorusGeometry(L.rCup * 0.54, 0.005 * S, 6, lodSeg(14, 10));
    const cremaRing = makeMesh('espresso_cup_crema', cremaGeo, matCrema, false);
    cremaRing.rotation.x = Math.PI * 0.5;
    cremaRing.scale.set(1, 1, 0.35);
    cremaRing.position.set(L.cupX, 0.006 * S + L.cupH * 0.82, L.cupZ);
    animGroup.add(cremaRing);
    cremaGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.collectorFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.knobH + 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rimY - 0.008 * S, L.rRim * L.OCT_COS + L.spoutLen * 0.85], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_moka_pot_body',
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