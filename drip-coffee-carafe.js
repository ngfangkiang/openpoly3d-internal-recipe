// Asset: drip_coffee_carafe | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Primary: borosilicate carafe & coffee | Secondary: warming hot-plate, collar & handle | Tertiary: hinged brew-through lid, rivets & cup-scale decal

export const meta = {
  id: 'drip_coffee_carafe',
  name: 'Drip Coffee Carafe',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'beverage_vessel', 'customizable_colorway'],
  sceneTags: ['coffee', 'carafe', 'kitchen', 'diner', 'cafe', 'appliance', 'glass', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass carafe chamber for steam VFX or liquid fill indicators',
    top_stack: 'Top center of hinged flip-top lid for dripper cone or small accessory',
    custom_pour_spout: 'Front pour spout tip for pouring liquid stream or rising steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'diner_classic',
      options: ['diner_classic', 'espresso_copper', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    carafeHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasWarmingBase: {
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Diner Carafe',
      values: { colorway: 'diner_classic', accentColor: '', carafeHeight: 0.28, hasWarmingBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Decanter',
      values: { colorway: 'mint_retro', accentColor: '', carafeHeight: 0.22, hasWarmingBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Barista Carafe',
      values: { colorway: 'espresso_copper', accentColor: '', carafeHeight: 0.36, hasWarmingBase: true, openAmount: 0.45, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Hot Plate',
      values: { colorway: 'diner_classic', accentColor: '#FF9E2C', carafeHeight: 0.30, hasWarmingBase: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Pour-Over Server',
      values: { colorway: 'espresso_copper', accentColor: '#00E5FF', carafeHeight: 0.26, hasWarmingBase: false, openAmount: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_diner_mug',
    'pour_over_coffee_dripper',
    'retro_electric_kettle',
    'espresso_bean_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['diner_classic', 'espresso_copper', 'mint_retro'], 'diner_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const carafeHeight = clamp(options.carafeHeight, 0.22, 0.36, 0.28);
  const hasWarmingBase = options.hasWarmingBase !== undefined ? Boolean(options.hasWarmingBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, carafeHeight, hasWarmingBase, openAmount, nightMode, scale: scaleVal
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
    diner_classic: {
      polymer: '#2C313A',
      baseEnamel: '#3A414A',
      metal: '#C4CFD9',
      rubber: '#22262C',
      coffee: '#3B1F14',
      crema: '#8C5630',
      glass: '#BCE8F8',
      led: '#FF5733'
    },
    espresso_copper: {
      polymer: '#4A3528',
      baseEnamel: '#5C4233',
      metal: '#D4945A',
      rubber: '#2A211C',
      coffee: '#33190E',
      crema: '#9E6238',
      glass: '#D4EEF7',
      led: '#FF9E2C'
    },
    mint_retro: {
      polymer: '#5BB8A2',
      baseEnamel: '#459A86',
      metal: '#D8E0E8',
      rubber: '#2B3332',
      coffee: '#3E2216',
      crema: '#965E36',
      glass: '#C5ECF9',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.diner_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = hasWarmingBase ? 0.012 * S : 0;
  const basePlateH = hasWarmingBase ? 0.044 * S : 0;
  const carafeBaseY = hasWarmingBase ? (footH + basePlateH + 0.002 * S) : 0;
  const carafeH = carafeHeight * S;
  const rBottom = 0.088 * S;
  const rBelly = 0.114 * S;
  const rNeck = 0.068 * S;
  const rRim = 0.075 * S;
  const rWarmBase = rBelly * 1.18;
  const collarY = carafeBaseY + carafeH * 0.78;
  const bandY = carafeBaseY + carafeH * 0.68;
  const rimY = carafeBaseY + carafeH;
  const lidHingeY = rimY + 0.014 * S;
  const lidHingeZ = -(rRim + 0.012 * S);
  const spoutTipZ = rRim + 0.036 * S;
  const L = strictLayout({
    S, footH, basePlateH, carafeBaseY, carafeH,
    rBottom, rBelly, rNeck, rRim, rWarmBase,
    collarY, bandY, rimY, lidHingeY, lidHingeZ, spoutTipZ,
    hasWarmingBase
  });

  const matPolymer = makeMat('mat_carafe_polymer', 'primary_surface', {
    color: pal.polymer, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBaseEnamel = makeMat('mat_warming_enamel', 'primary_surface', {
    color: pal.baseEnamel, roughness: 0.36, metalness: 0.12, weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_carafe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_carafe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matCoffee = makeMat('mat_brewed_coffee', 'secondary_trim', {
    color: pal.coffee, roughness: 0.14, metalness: 0.08, aoMode: 'warm'
  });
  const matCrema = makeMat('mat_coffee_crema', 'secondary_trim', {
    color: pal.crema, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
  });
  const matGlass = makeMat('mat_carafe_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matHotplateGlow = makeMat('mat_hotplate_glow', 'emissive_core', {
    color: '#5A3222', roughness: 0.28, metalness: 0.22,
    emissive: nightMode ? '#FF6B2B' : '#3A2218',
    emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: '#3A2218', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FF6B2B', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.diner_classic;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_carafe_polymer) matByName.mat_carafe_polymer.color.set(p.polymer);
    if (matByName.mat_warming_enamel) matByName.mat_warming_enamel.color.set(p.baseEnamel);
    if (matByName.mat_carafe_metal) matByName.mat_carafe_metal.color.set(p.metal);
    if (matByName.mat_carafe_rubber) matByName.mat_carafe_rubber.color.set(p.rubber);
    if (matByName.mat_brewed_coffee) matByName.mat_brewed_coffee.color.set(p.coffee);
    if (matByName.mat_coffee_crema) matByName.mat_coffee_crema.color.set(p.crema);
    if (matByName.mat_carafe_glass) matByName.mat_carafe_glass.color.set(p.glass);
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(lHex);
      setDayEmissive(matByName.mat_power_led, lHex, 0.24);
      setNightEmissive(matByName.mat_power_led, lHex, 1.65);
    }
    if (matByName.mat_hotplate_glow) {
      setDayEmissive(matByName.mat_hotplate_glow, '#3A2218', 0.0);
      setNightEmissive(matByName.mat_hotplate_glow, '#FF6B2B', 1.15);
    }
  });

  if (L.hasWarmingBase) {
    const baseHousingGeo = makeLatheProfile([
      [0, 0],
      [L.rWarmBase * 0.96, 0],
      [L.rWarmBase, L.basePlateH * 0.20],
      [L.rWarmBase * 0.98, L.basePlateH * 0.78],
      [L.rWarmBase * 0.90, L.basePlateH],
      [0, L.basePlateH]
    ], 24);
    const baseHousing = markNamedPart(makeMesh('warming_base_housing', baseHousingGeo, matBaseEnamel));
    baseHousing.position.set(0, L.footH, 0);
    animGroup.add(baseHousing);
    baseHousingGeo.dispose();

    const hotplateGeo = makeLatheProfile([
      [0, 0],
      [L.rBottom * 1.10, 0],
      [L.rBottom * 1.10, 0.008 * S],
      [L.rBottom * 1.04, 0.011 * S],
      [0, 0.011 * S]
    ], 24);
    const hotplate = markNamedPart(makeMesh('warming_hotplate_disc', hotplateGeo, matMetal));
    hotplate.position.set(0, L.footH + L.basePlateH - 0.003 * S, 0);
    animGroup.add(hotplate);
    hotplateGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(L.rBottom * 1.11, 0.0042 * S, 8, 24);
    const glowRing = makeMesh('warming_hotplate_ring', glowRingGeo, matHotplateGlow, false);
    glowRing.rotation.x = Math.PI * 0.5;
    glowRing.position.set(0, L.footH + L.basePlateH + 0.002 * S, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();

    const controlPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, L.basePlateH * 0.78, 0.056 * S, 0.010 * S, 2, 2.4));
    const controlPod = markNamedPart(makeMesh('warming_control_pod', controlPodGeo, matPolymer));
    controlPod.position.set(0, L.footH + L.basePlateH * 0.44, L.rWarmBase - 0.008 * S);
    animGroup.add(controlPod);
    controlPodGeo.dispose();

    const switchBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.8));
    const switchBezel = makeMesh('warming_switch_bezel', switchBezelGeo, matMetal);
    switchBezel.position.set(-0.018 * S, L.footH + L.basePlateH * 0.46, L.rWarmBase + 0.018 * S);
    animGroup.add(switchBezel);
    switchBezelGeo.dispose();

    const rockerGeo = makeRoundedBox(0.020 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.6);
    const rocker = makeMesh('warming_power_rocker', rockerGeo, matRubber);
    rocker.position.set(-0.018 * S, L.footH + L.basePlateH * 0.46, L.rWarmBase + 0.024 * S);
    rocker.rotation.x = 0.22;
    animGroup.add(rocker);
    rockerGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const led = markNamedPart(makeMesh('warming_power_led', ledGeo, matLed, false));
    led.position.set(0.022 * S, L.footH + L.basePlateH * 0.46, L.rWarmBase + 0.021 * S);
    animGroup.add(led);
    ledGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.019 * S, L.footH + 0.004 * S],
      [0, L.footH + 0.004 * S]
    ], 10);
    for (let fi = 0; fi < 4; fi++) {
      const ang = Math.PI * 0.25 + fi * Math.PI * 0.5;
      const foot = makeMesh(`warming_foot_${fi + 1}`, footGeo, matRubber);
      foot.position.set(Math.cos(ang) * L.rWarmBase * 0.76, 0, Math.sin(ang) * L.rWarmBase * 0.76);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const grommetGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.009 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 10);
    const grommet = makeMesh('warming_cord_grommet', grommetGeo, matRubber);
    grommet.rotation.x = -Math.PI * 0.5;
    grommet.position.set(0, L.footH + L.basePlateH * 0.34, -(L.rWarmBase - 0.006 * S));
    animGroup.add(grommet);
    grommetGeo.dispose();
  }

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rBottom, 0],
    [L.rBottom * 1.05, L.carafeH * 0.06],
    [L.rBelly * 0.96, L.carafeH * 0.20],
    [L.rBelly, L.carafeH * 0.35],
    [L.rBelly * 0.92, L.carafeH * 0.50],
    [L.rNeck * 1.08, L.carafeH * 0.64],
    [L.rNeck, L.carafeH * 0.76],
    [L.rRim * 0.98, L.carafeH * 0.92],
    [L.rRim, L.carafeH],
    [0, L.carafeH]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('carafe_glass_body', glassGeo, matGlass));
  glassMesh.position.set(0, L.carafeBaseY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const baseRimGeo = makeLatheProfile([
    [L.rBottom * 0.88, 0],
    [L.rBottom + 0.005 * S, 0],
    [L.rBottom + 0.007 * S, 0.009 * S],
    [L.rBottom + 0.004 * S, 0.015 * S],
    [L.rBottom * 0.88, 0.015 * S],
    [L.rBottom * 0.88, 0]
  ], 24);
  const baseRim = makeMesh('carafe_base_rim_ring', baseRimGeo, matMetal);
  baseRim.position.set(0, L.carafeBaseY, 0);
  animGroup.add(baseRim);
  baseRimGeo.dispose();

  const coffeeTopY = L.carafeH * 0.54;
  const coffeeGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBottom - 0.008 * S, 0.008 * S],
    [L.rBelly * 0.96 - 0.008 * S, L.carafeH * 0.20],
    [L.rBelly - 0.008 * S, L.carafeH * 0.35],
    [L.rBelly * 0.91 - 0.008 * S, L.carafeH * 0.49],
    [L.rBelly * 0.84 - 0.008 * S, coffeeTopY],
    [0, coffeeTopY]
  ], 24);
  const coffeeMesh = markNamedPart(makeMesh('carafe_coffee_liquid', coffeeGeo, matCoffee));
  coffeeMesh.position.set(0, L.carafeBaseY, 0);
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const rCrema = L.rBelly * 0.83 - 0.009 * S;
  const cremaGeo = makeLatheProfile([
    [0, 0],
    [rCrema, 0],
    [rCrema * 0.98, 0.006 * S],
    [0, 0.008 * S]
  ], 24);
  const cremaMesh = makeMesh('carafe_coffee_crema', cremaGeo, matCrema);
  cremaMesh.position.set(0, L.carafeBaseY + coffeeTopY + 0.003 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  const collarH = L.rimY - L.collarY;
  const collarGeo = makeLatheProfile([
    [L.rNeck - 0.004 * S, 0],
    [L.rRim + 0.007 * S, 0],
    [L.rRim + 0.010 * S, collarH * 0.80],
    [L.rRim + 0.008 * S, collarH + 0.006 * S],
    [L.rRim - 0.008 * S, collarH + 0.006 * S],
    [L.rNeck - 0.004 * S, 0]
  ], 28);
  const collarMesh = markNamedPart(makeMesh('carafe_upper_collar', collarGeo, matPolymer));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bandH = 0.022 * S;
  const rBandIn = L.rNeck - 0.002 * S;
  const rBandOut = L.rNeck + 0.010 * S;
  const bandGeo = makeLatheProfile([
    [rBandIn, 0],
    [rBandOut, 0],
    [rBandOut + 0.002 * S, bandH * 0.5],
    [rBandOut, bandH],
    [rBandIn, bandH],
    [rBandIn, 0]
  ], 28);
  const bandMesh = markNamedPart(makeMesh('carafe_steel_band', bandGeo, matMetal));
  bandMesh.position.set(0, L.bandY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0],
    [0.026 * S, 0],
    [0.011 * S, 0.042 * S],
    [-0.011 * S, 0.042 * S]
  ], 0.032 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('carafe_pour_spout', spoutGeo, matPolymer));
  spoutMesh.position.set(0, L.rimY - 0.012 * S, L.rRim - 0.006 * S);
  spoutMesh.rotation.x = -0.18;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spineH = (L.rimY - L.bandY) + 0.018 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, spineH, 0.028 * S, 0.006 * S, 2, 2.5));
  const spineMesh = makeMesh('carafe_handle_spine', spineGeo, matPolymer);
  spineMesh.position.set(0, L.bandY + spineH * 0.5 - 0.006 * S, -(L.rRim + 0.008 * S));
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.026 * S, 0.024 * S, 0.003 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const clasp = makeMesh(`carafe_band_clasp_${tag}`, claspGeo, matMetal);
    clasp.position.set(sx * 0.019 * S, L.bandY + bandH * 0.5, -(L.rNeck + 0.012 * S));
    animGroup.add(clasp);

    const rivet = makeMesh(`carafe_band_rivet_${tag}`, rivetGeo, matMetal);
    rivet.position.set(sx * 0.025 * S, L.bandY + bandH * 0.5, -(L.rNeck + 0.015 * S));
    animGroup.add(rivet);
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  const handlePoints = [
    [0, L.rimY - 0.016 * S, -(L.rRim - 0.002 * S)],
    [0, L.rimY - 0.010 * S, -(L.rBelly + 0.052 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.68, -(L.rBelly + 0.074 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.44, -(L.rBelly + 0.070 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.22, -(L.rBelly + 0.048 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.14, -(L.rBottom + 0.006 * S)]
  ];
  const handleGeo = makeTaperedTube(handlePoints, [0.013 * S, 0.014 * S, 0.015 * S, 0.015 * S, 0.013 * S, 0.012 * S], {
    tubularSeg: 20, radialSeg: 10, profile: 'rect', aspect: 0.72, squareness: 0.45,
    normalHint: [0, 0, -1], widthHint: [1, 0, 0]
  });
  const handleMesh = markNamedPart(makeMesh('carafe_handle_loop', handleGeo, matPolymer));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPoints = [
    [0, L.carafeBaseY + L.carafeH * 0.68, -(L.rBelly + 0.075 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.46, -(L.rBelly + 0.071 * S)],
    [0, L.carafeBaseY + L.carafeH * 0.27, -(L.rBelly + 0.056 * S)]
  ];
  const gripGeo = makeTaperedTube(gripPoints, [0.0165 * S, 0.0175 * S, 0.016 * S], {
    tubularSeg: 12, radialSeg: 10, profile: 'rect', aspect: 0.76, squareness: 0.45,
    normalHint: [0, 0, -1], widthHint: [1, 0, 0]
  });
  const gripMesh = makeMesh('carafe_handle_grip_pad', gripGeo, matRubber);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.5));
  const thumbTab = makeMesh('carafe_thumb_tab', thumbTabGeo, matPolymer);
  thumbTab.position.set(0, L.rimY - 0.004 * S, -(L.rRim + 0.032 * S));
  thumbTab.rotation.x = 0.25;
  animGroup.add(thumbTab);
  thumbTabGeo.dispose();

  const matScaleDecal = makeCanvasDecal('mat_cup_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 248, 232, 0.92)';
    ctx2d.fillStyle = 'rgba(255, 248, 232, 0.92)';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.14);
    ctx2d.lineTo(w * 0.34, h * 0.86);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    const marks = [
      { label: '12', y: 0.20 },
      { label: '10', y: 0.35 },
      { label: '8', y: 0.50 },
      { label: '6', y: 0.65 },
      { label: '4', y: 0.80 }
    ];
    for (const m of marks) {
      const py = h * m.y;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.22, py);
      ctx2d.lineTo(w * 0.48, py);
      ctx2d.stroke();
      ctx2d.fillText(m.label, w * 0.54, py, w * 0.36);
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CUPS', w * 0.50, h * 0.92, w * 0.72);
  }, { width: 256, height: 256, roughness: 0.35, metalness: 0.05 });

  mountSurfaceDecal('carafe_cup_scale_decal', glassMesh, matScaleDecal, [0.072 * S, L.carafeH * 0.44], {
    face: '+x',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.009 * S, -0.024 * S],
    [0.009 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const hingeKnuckle = makeMesh('carafe_lid_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidCenterZ = -L.lidHingeZ;
  const lidCapGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rRim * 0.88, -0.004 * S],
    [L.rRim + 0.008 * S, 0.002 * S],
    [L.rRim + 0.009 * S, 0.014 * S],
    [L.rRim * 0.84, 0.024 * S],
    [L.rRim * 0.48, 0.022 * S],
    [L.rRim * 0.24, 0.010 * S],
    [0, 0.008 * S]
  ], 28);
  const lidCap = markNamedPart(makeMesh('carafe_lid_cap', lidCapGeo, matPolymer));
  lidCap.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const dripRingGeo = makeLatheProfile([
    [L.rRim * 0.16, 0],
    [L.rRim * 0.40, 0],
    [L.rRim * 0.44, 0.008 * S],
    [L.rRim * 0.22, 0.006 * S],
    [L.rRim * 0.16, 0]
  ], 20);
  const dripRing = makeMesh('carafe_lid_drip_funnel', dripRingGeo, matMetal);
  dripRing.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(dripRing);
  dripRingGeo.dispose();

  const spoutFlapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.011 * S, 0.038 * S, 0.004 * S, 1, 2.4));
  const spoutFlap = makeMesh('carafe_lid_spout_flap', spoutFlapGeo, matPolymer);
  spoutFlap.position.set(0, 0.006 * S, lidCenterZ + L.rRim + 0.012 * S);
  spoutFlap.rotation.x = 0.12;
  lidOffset.add(spoutFlap);
  spoutFlapGeo.dispose();

  const thumbLiftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.6));
  const thumbLift = makeMesh('carafe_lid_thumb_lift', thumbLiftGeo, matMetal);
  thumbLift.position.set(0, 0.008 * S, -0.014 * S);
  thumbLift.rotation.x = -0.22;
  lidOffset.add(thumbLift);
  thumbLiftGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.carafeBaseY + L.carafeH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.018 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_pour_spout', animGroup, [0, L.rimY - 0.004 * S, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_carafe_body',
    type: 'capsule',
    axis: 'y',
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