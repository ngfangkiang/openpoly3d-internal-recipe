// Asset: commercial_wok_range | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial Chinese high-BTU wok range with recessed water-cooled deck, cast-iron rings,
// rear flue stacks, swing pot-filler faucet, knee-lever gas valve, and slide-out drip drawer.

export const meta = {
  id: 'commercial_wok_range',
  name: 'Commercial Wok Range',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['kitchen', 'restaurant', 'wok', 'stove', 'commercial', 'cooking', 'stainless', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the primary wok ring deck for placing a wok pan or bamboo steamer',
    interior_socket: 'Inside the slide-out front drip and utensil drawer for kitchen tools or spice bowls',
    slot_1: 'Primary burner ring mount for a round-bottom wok or stockpot',
    slot_2: 'Secondary burner ring mount active on twin-burner commercial ranges',
    top_stack: 'Upper backsplash condiment shelf for oil cruets, soy bottles, or seasoning tins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_stainless',
      options: ['brushed_stainless', 'vintage_copper', 'midnight_chef']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    burnerCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasWokSet: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Twin-Burner Chef Station',
      values: { colorway: 'brushed_stainless', accentColor: '', burnerCount: 2, hasWokSet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single-Burner Noodle Range',
      values: { colorway: 'brushed_stainless', accentColor: '', burnerCount: 1, hasWokSet: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Banquet Copper Line',
      values: { colorway: 'vintage_copper', accentColor: '', burnerCount: 2, hasWokSet: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Dinner Rush High-Flame',
      values: { colorway: 'midnight_chef', accentColor: '#00E5FF', burnerCount: 2, hasWokSet: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Single-Wok Heritage Copper',
      values: { colorway: 'vintage_copper', accentColor: '#FF9E2C', burnerCount: 1, hasWokSet: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'commercial_exhaust_hood',
    'stainless_prep_table',
    'bamboo_dimsum_steamer_stack',
    'restaurant_sauce_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_stainless', 'vintage_copper', 'midnight_chef'], 'brushed_stainless');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const burnerCount = clampInt(options.burnerCount, 1, 2, 2);
  const hasWokSet = options.hasWokSet !== undefined ? Boolean(options.hasWokSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, burnerCount, hasWokSet, openAmount, nightMode, scale: S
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
    brushed_stainless: {
      steel: '#B8C4D0', trim: '#8E9AA8', iron: '#343A42', brass: '#D4A24C',
      valve: '#C93B4B', wood: '#8E5B34', wok: '#3A424D', rubber: '#262A30',
      flame: '#00E5FF', led: '#3FB950'
    },
    vintage_copper: {
      steel: '#C4B7A6', trim: '#B87344', iron: '#383432', brass: '#DFAA52',
      valve: '#A83232', wood: '#6E4426', wok: '#3E3A38', rubber: '#282522',
      flame: '#FF9E2C', led: '#FF9E2C'
    },
    midnight_chef: {
      steel: '#4B5460', trim: '#2E343E', iron: '#22262C', brass: '#D6A44E',
      valve: '#E04848', wood: '#9A673D', wok: '#2E3540', rubber: '#1C2026',
      flame: '#00E5FF', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_stainless;
  const flameHex = resolveHex(accentColor, pal.flame);
  const ledHex = resolveHex(accentColor, pal.led);

  const deckW = (burnerCount === 2 ? 1.48 : 0.84) * S;
  const deckH = 0.80 * S;
  const deckD = 0.86 * S;
  const deckThick = 0.21 * S;
  const deckBotY = deckH - deckThick;
  const basinDepth = 0.052 * S;
  const basinFloorY = deckH - basinDepth;
  const splashH = 0.56 * S;
  const splashD = 0.095 * S;
  const shelfY = deckBotY * 0.36;
  const drawerW = (burnerCount === 2 ? 0.52 : 0.38) * S;
  const drawerH = 0.105 * S;
  const drawerD = 0.44 * S;
  const drawerStroke = 0.28 * S;
  const rWokRing = 0.195 * S;
  const rLeg = 0.028 * S;
  const burnerSpanX = burnerCount === 2 ? deckW * 0.24 : 0;

  const L = strictLayout({
    S, burnerCount, hasWokSet,
    deckW, deckH, deckD, deckThick, deckBotY, basinDepth, basinFloorY,
    splashH, splashD, shelfY,
    drawerW, drawerH, drawerD, drawerStroke,
    rWokRing, rLeg, burnerSpanX,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matSteel = makeMat('mat_wok_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_wok_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86,
    microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_wok_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.76, metalness: 0.34, hdrMetalness: 0.62,
    microKind: 'stone'
  });
  const matBrass = makeMat('mat_wok_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matValve = makeMat('mat_wok_valve', 'cloth_accent', {
    color: pal.valve, roughness: 0.44, metalness: 0.08
  });
  const matWood = makeMat('mat_wok_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWokPan = makeMat('mat_wok_pan', 'metal_hardware', {
    color: pal.wok, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_wok_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFlame = makeMat('mat_wok_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_wok_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_stainless;
    const fHex = rHex(applied.accentColor, p.flame);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_wok_steel) matByName.mat_wok_steel.color.set(p.steel);
    if (matByName.mat_wok_trim) matByName.mat_wok_trim.color.set(p.trim);
    if (matByName.mat_wok_iron) matByName.mat_wok_iron.color.set(p.iron);
    if (matByName.mat_wok_brass) matByName.mat_wok_brass.color.set(p.brass);
    if (matByName.mat_wok_valve) matByName.mat_wok_valve.color.set(p.valve);
    if (matByName.mat_wok_wood) matByName.mat_wok_wood.color.set(p.wood);
    if (matByName.mat_wok_pan) matByName.mat_wok_pan.color.set(p.wok);
    if (matByName.mat_wok_rubber) matByName.mat_wok_rubber.color.set(p.rubber);
    if (matByName.mat_wok_flame) {
      matByName.mat_wok_flame.color.set(fHex);
      setDayEmissive(matByName.mat_wok_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_wok_flame, fHex, 1.85);
    }
    if (matByName.mat_wok_led) {
      matByName.mat_wok_led.color.set(lHex);
      setDayEmissive(matByName.mat_wok_led, lHex, 0.25);
      setNightEmissive(matByName.mat_wok_led, lHex, 1.45);
    }
  });

  // 1. Primary Cooking Deck Body (Hollow Recessed Water-Cooled Basin)
  const deckGeo = makeRecessedPanel(L.deckW, L.deckThick, L.deckD, 0.052 * S, L.basinDepth, 0.014 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('wok_range_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckBotY + L.deckThick * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Front stainless drain trough grate inside the recessed basin
  const drainTroughGeo = makeRoundedBox(L.deckW - 0.14 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.5);
  const drainTrough = makeMesh('wok_drain_trough', drainTroughGeo, matIron);
  drainTrough.position.set(0, L.basinFloorY + 0.006 * S, L.deckD * 0.5 - 0.095 * S);
  animGroup.add(drainTrough);
  drainTroughGeo.dispose();

  const grateSlats = L.burnerCount === 2 ? 9 : 5;
  const slatGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.062 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < grateSlats; i++) {
    const t = grateSlats === 1 ? 0 : (i / (grateSlats - 1) - 0.5);
    const slat = makeMesh(`wok_drain_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(t * (L.deckW - 0.22 * S), L.basinFloorY + 0.012 * S, L.deckD * 0.5 - 0.095 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Front rolled bullnose bumper rail
  const bullnoseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.016 * S, 0.044 * S, 0.046 * S, 0.016 * S, 2, 2.3));
  const bullnose = markNamedPart(makeMesh('wok_front_bullnose', bullnoseGeo, matTrim));
  bullnose.position.set(0, L.deckH - 0.022 * S, L.deckD * 0.5 + 0.018 * S);
  animGroup.add(bullnose);
  bullnoseGeo.dispose();

  // 2. Heavy Tubular Legs, Leveling Feet & Lower Undershelf
  const legGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 1.42, 0],
    [L.rLeg * 1.38, 0.024 * S],
    [L.rLeg * 0.96, 0.042 * S],
    [L.rLeg, L.deckBotY + 0.02 * S],
    [0, L.deckBotY + 0.02 * S]
  ], 12);
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 1.52, 0],
    [L.rLeg * 1.48, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const legCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLeg * 1.38, 0],
    [L.rLeg * 1.38, 0.036 * S],
    [0, 0.036 * S]
  ], 10);

  const legXOff = L.deckW * 0.5 - 0.085 * S;
  const legZOff = L.deckD * 0.5 - 0.085 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * legXOff;
      const lz = sz * legZOff;
      const leg = markNamedPart(makeMesh(`wok_leg_${tag}`, legGeo, matSteel));
      leg.position.set(lx, 0.012 * S, lz);
      const foot = makeMesh(`wok_foot_${tag}`, footPadGeo, matRubber);
      foot.position.set(lx, 0, lz);
      const collar = makeMesh(`wok_leg_collar_${tag}`, legCollarGeo, matBrass);
      collar.position.set(lx, L.deckBotY - 0.032 * S, lz);
      animGroup.add(leg, foot, collar);
    }
    makeStrutBetween(
      `wok_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
      [sx * legXOff, L.shelfY, -legZOff],
      [sx * legXOff, L.shelfY, legZOff],
      0.016 * S, matTrim, { parent: animGroup, embed: 0.018 * S }
    );
  }
  legGeo.dispose(); footPadGeo.dispose(); legCollarGeo.dispose();

  const undershelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14 * S, 0.032 * S, L.deckD - 0.16 * S, 0.008 * S, 2, 2.5));
  const undershelf = markNamedPart(makeMesh('wok_undershelf', undershelfGeo, matSteel));
  undershelf.position.set(0, L.shelfY, 0);
  animGroup.add(undershelf);
  undershelfGeo.dispose();

  // 3. Tall Backsplash, Rear Service Panel & Overhead Condiment Shelf
  const splashZ = -L.deckD * 0.5 + L.splashD * 0.5;
  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.splashH, L.splashD, 0.016 * S, 2, 2.5));
  const splashMesh = markNamedPart(makeMesh('wok_backsplash', splashGeo, matSteel));
  splashMesh.position.set(0, L.deckH + L.splashH * 0.5 - 0.015 * S, splashZ);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // Water-curtain cooling pipe along front face of backsplash
  const coolPipeY = L.deckH + 0.14 * S;
  const coolPipeZ = splashZ + L.splashD * 0.5 + 0.022 * S;
  makeStrutBetween(
    'wok_water_curtain_pipe',
    [-L.deckW * 0.44, coolPipeY, coolPipeZ],
    [L.deckW * 0.44, coolPipeY, coolPipeZ],
    0.013 * S, matBrass, { parent: animGroup, embed: 0.01 * S }
  );
  for (const [ci, cx] of [-L.deckW * 0.38, L.deckW * 0.38].entries()) {
    makeStrutBetween(
      `wok_water_pipe_mount_${ci + 1}`,
      [cx, coolPipeY, splashZ + L.splashD * 0.35],
      [cx, coolPipeY, coolPipeZ],
      0.011 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // Overhead stainless condiment shelf + sculpted brackets + guard rail
  const topShelfY = L.deckH + L.splashH - 0.06 * S;
  const topShelfD = 0.22 * S;
  const topShelfZ = splashZ + L.splashD * 0.5 + topShelfD * 0.5 - 0.01 * S;
  const topShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06 * S, 0.026 * S, topShelfD, 0.008 * S, 2, 2.5));
  const topShelf = markNamedPart(makeMesh('wok_condiment_shelf', topShelfGeo, matSteel));
  topShelf.position.set(0, topShelfY, topShelfZ);
  animGroup.add(topShelf);
  topShelfGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [topShelfD - 0.02 * S, 0], [0, -0.15 * S]],
    0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const br = makeMesh(`wok_shelf_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matTrim);
    br.position.set(sgn * (L.deckW * 0.5 - 0.09 * S), topShelfY - 0.012 * S, splashZ + L.splashD * 0.5 - 0.008 * S);
    animGroup.add(br);
  }
  bracketGeo.dispose();

  const railY = topShelfY + 0.055 * S;
  const railZ = topShelfZ + topShelfD * 0.5 - 0.016 * S;
  makeStrutBetween('wok_shelf_guard_rail', [-L.deckW * 0.44, railY, railZ], [L.deckW * 0.44, railY, railZ], 0.008 * S, matBrass, { parent: animGroup });
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `wok_shelf_rail_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.deckW * 0.43, topShelfY + 0.008 * S, railZ],
      [sgn * L.deckW * 0.43, railY, railZ],
      0.008 * S, matBrass, { parent: animGroup, embed: 0.01 * S }
    );
  }

  // Rear Service Panel & Gas/Water Utility Manifolds (BACK 3/4 polish)
  const rearPanelGeo = makeRecessedPanel(L.deckW * 0.72, L.splashH * 0.52, 0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('wok_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.deckH + L.splashH * 0.48, -L.deckD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const rearGasZ = -L.deckD * 0.5 - 0.036 * S;
  makeStrutBetween('wok_rear_gas_manifold', [-L.deckW * 0.36, L.deckBotY + 0.06 * S, rearGasZ], [L.deckW * 0.36, L.deckBotY + 0.06 * S, rearGasZ], 0.018 * S, matBrass, { parent: animGroup });
  makeStrutBetween('wok_rear_gas_riser', [-L.deckW * 0.28, L.shelfY, rearGasZ], [-L.deckW * 0.28, L.deckBotY + 0.08 * S, rearGasZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('wok_rear_water_riser', [L.deckW * 0.28, L.shelfY, rearGasZ], [L.deckW * 0.28, L.deckH + 0.14 * S, rearGasZ], 0.014 * S, matTrim, { parent: animGroup, embed: 0.015 * S });

  const shutoffWheelGeo = new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14);
  const shutoffWheel = makeMesh('wok_rear_shutoff_valve', shutoffWheelGeo, matValve);
  shutoffWheel.position.set(-L.deckW * 0.28, L.deckBotY - 0.08 * S, rearGasZ - 0.024 * S);
  animGroup.add(shutoffWheel);
  shutoffWheelGeo.dispose();

  // 4. Cast-Iron Wok Chamber Rings, Jet Burners, Flue Chimneys & Flame Crowns
  const burnerXs = L.burnerCount === 2 ? [-L.burnerSpanX, L.burnerSpanX] : [0];
  const burnerZ = 0.03 * S;
  const ringProfile = [
    [L.rWokRing * 0.78, 0],
    [L.rWokRing * 1.12, 0],
    [L.rWokRing * 1.06, 0.062 * S],
    [L.rWokRing * 0.96, 0.082 * S],
    [L.rWokRing * 0.80, 0.082 * S],
    [L.rWokRing * 0.72, 0.045 * S],
    [L.rWokRing * 0.78, 0]
  ];
  const wokRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 24));
  const jetBaseGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.028 * S], [0.042 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.007 * S, 0.022 * S], [0, 0.022 * S]
  ], 8);
  const flameTipGeo = makeFaceted(makeLatheProfile([
    [0, 0], [0.014 * S, 0.014 * S], [0.008 * S, 0.048 * S], [0, 0.072 * S]
  ], 6));
  const flueGeo = makeLatheProfile([
    [0.042 * S, 0], [0.056 * S, 0], [0.056 * S, 0.30 * S], [0.064 * S, 0.33 * S],
    [0.044 * S, 0.33 * S], [0.042 * S, 0.29 * S], [0.042 * S, 0]
  ], 14);

  for (const [bi, bx] of burnerXs.entries()) {
    const idx = bi + 1;
    const ring = markNamedPart(makeMesh(`wok_burner_ring_${idx}`, wokRingGeo, matIron));
    ring.position.set(bx, L.basinFloorY - 0.004 * S, burnerZ);
    animGroup.add(ring);

    const jetBase = makeMesh(`wok_jet_crown_${idx}`, jetBaseGeo, matIron);
    jetBase.position.set(bx, L.basinFloorY - 0.002 * S, burnerZ);
    animGroup.add(jetBase);

    for (let ni = 0; ni < 6; ni++) {
      const ang = (ni / 6) * Math.PI * 2;
      const rN = 0.062 * S;
      const noz = makeMesh(`wok_jet_nozzle_${idx}_${ni + 1}`, nozzleGeo, matBrass);
      noz.position.set(bx + Math.cos(ang) * rN, L.basinFloorY + 0.022 * S, burnerZ + Math.sin(ang) * rN);
      animGroup.add(noz);

      const fl = makeMesh(`wok_jet_flame_${idx}_${ni + 1}`, flameTipGeo, matFlame, false);
      fl.position.set(bx + Math.cos(ang) * rN, L.basinFloorY + 0.036 * S, burnerZ + Math.sin(ang) * rN);
      fl.rotation.set(Math.sin(ang) * 0.24, 0, -Math.cos(ang) * 0.24);
      animGroup.add(fl);
    }

    const flue = markNamedPart(makeMesh(`wok_flue_stack_${idx}`, flueGeo, matTrim));
    flue.position.set(bx, L.basinFloorY + 0.01 * S, splashZ + L.splashD * 0.5 + 0.052 * S);
    animGroup.add(flue);
  }
  wokRingGeo.dispose(); jetBaseGeo.dispose(); nozzleGeo.dispose(); flameTipGeo.dispose(); flueGeo.dispose();

  // 5. Articulated Swing-Arm Pot-Filler Faucet (Hinge Mechanism)
  const faucetPivot = markNamedPart(mountPivotAtLocal('faucet_pivot', animGroup, [0, L.deckH + 0.25 * S, splashZ + L.splashD * 0.5], {
    role: 'faucet_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-65, 65] },
    defaultOpenRatio: openAmount
  }));
  const faucetOff = makeOffsetGroup(faucetPivot, 'faucet_swing_offset', {
    rot: [0, (openAmount - 0.5) * 0.85 * (openAmount > 0 ? 1 : 0), 0]
  });

  const escutcheonGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.030 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const escutcheon = makeMesh('wok_faucet_base', escutcheonGeo, matBrass);
  escutcheon.rotation.x = Math.PI * 0.5;
  faucetOff.add(escutcheon);
  escutcheonGeo.dispose();

  const spoutGeo = makeTaperedTube([
    [0, 0, 0.01 * S],
    [0, 0.02 * S, 0.12 * S],
    [0, 0.06 * S, 0.24 * S],
    [0, 0.03 * S, 0.30 * S],
    [0, -0.045 * S, 0.31 * S]
  ], [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.013 * S], 18, 10);
  const spout = markNamedPart(makeMesh('wok_faucet_spout', spoutGeo, matSteel));
  faucetOff.add(spout);
  spoutGeo.dispose();

  const faucetKnob = makeMesh('wok_faucet_valve_handle', makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matValve);
  faucetKnob.position.set(0, 0.038 * S, 0.042 * S);
  faucetOff.add(faucetKnob);

  // 6. Front Control Panel, Rotary Dials, Articulated Knee-Lever Valve & Nameplate Decal
  const frontZ = L.deckD * 0.5;
  const controlY = L.deckBotY + L.deckThick * 0.44;
  const ctrlBezelGeo = makeRecessedPanel(L.deckW - 0.14 * S, 0.105 * S, 0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlBezel = markNamedPart(makeMesh('wok_control_panel', ctrlBezelGeo, matTrim));
  ctrlBezel.position.set(0, controlY, frontZ + 0.006 * S);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.024 * S], [0, 0.024 * S]], 12);
  const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [bi, bx] of burnerXs.entries()) {
    const idx = bi + 1;
    const dial = makeMesh(`wok_pilot_dial_${idx}`, dialGeo, matValve);
    dial.rotation.x = Math.PI * 0.5;
    dial.position.set(bx - 0.11 * S, controlY, frontZ + 0.016 * S);
    animGroup.add(dial);

    const led = makeMesh(`wok_status_led_${idx}`, ledGeo, matLed, false);
    led.position.set(bx - 0.165 * S, controlY + 0.018 * S, frontZ + 0.018 * S);
    animGroup.add(led);
  }
  dialGeo.dispose(); ledGeo.dispose();

  // Articulated Knee-Lever Gas Valve (signature wok range feature!)
  const leverX = burnerXs[0] + 0.06 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, controlY - 0.012 * S, frontZ + 0.024 * S], {
    role: 'gas_knee_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, openAmount * 0.62, 0] });
  makeStrutBetween('wok_knee_lever_stem', [0, 0, -0.01 * S], [0, 0, 0.075 * S], 0.011 * S, matBrass, { parent: leverOff });
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.020 * S, 0.007 * S, 2, 2.5));
  const paddle = markNamedPart(makeMesh('wok_knee_lever_paddle', paddleGeo, matValve));
  paddle.position.set(0.032 * S, -0.008 * S, 0.078 * S);
  leverOff.add(paddle);
  paddleGeo.dispose();

  // Front Commercial Nameplate & BTU Pressure Gauge Decal
  const badgePlateGeo = makeRoundedBox(0.24 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const badgePlate = makeMesh('wok_brand_plate', badgePlateGeo, matIron);
  badgePlate.position.set(L.burnerCount === 2 ? 0 : 0.19 * S, controlY, frontZ + 0.014 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_wok_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WOK PRO 9000', 30, h * 0.42, w - 160);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HIGH-BTU JET RANGE', 30, h * 0.74, w - 160);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w - 72, h * 0.5, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5A36';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w - 72, h * 0.5);
    ctx2d.lineTo(w - 50, h * 0.34);
    ctx2d.stroke();
  }, { width: 512, height: 160, roughness: 0.28, metalness: 0.22, transparent: false });
  mountSurfaceDecal('wok_brand_decal', badgePlate, matBadgeDecal, [0.22 * S, 0.060 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Slide-Out Front Drip & Utensil Drawer (Prismatic Slide)
  const drawerY = L.deckBotY - L.drawerH * 0.5 - 0.012 * S;
  const drawerZ = frontZ - 0.04 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, drawerY, drawerZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('wok_drip_drawer_box', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5));
  const drawerFront = makeMesh('wok_drip_drawer_front', drawerFrontGeo, matTrim);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const drawerPull = makeMesh('wok_drip_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  // 8. Hero Wok Pan, Ladle & Overhead Condiment Jars (Structure Knob: hasWokSet)
  const primaryBurnerX = burnerXs[0];
  if (L.hasWokSet) {
    const wokBaseY = L.basinFloorY + 0.048 * S;
    const wokGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0.008 * S],
      [0.185 * S, 0.048 * S],
      [0.235 * S, 0.118 * S],
      [0.242 * S, 0.128 * S],
      [0.228 * S, 0.130 * S],
      [0.175 * S, 0.058 * S],
      [0.088 * S, 0.020 * S],
      [0, 0.014 * S]
    ], 24);
    const wokPan = markNamedPart(makeMesh('wok_hero_pan', wokGeo, matWokPan));
    wokPan.position.set(primaryBurnerX, wokBaseY, burnerZ);
    animGroup.add(wokPan);
    wokGeo.dispose();

    // Riveted brass socket & turned wooden handle extending toward +Z
    const handleSocketGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.015 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const handleSocket = makeMesh('wok_handle_ferrule', handleSocketGeo, matBrass);
    handleSocket.position.set(primaryBurnerX, wokBaseY + 0.122 * S, burnerZ + 0.225 * S);
    handleSocket.rotation.x = Math.PI * 0.5 - 0.28;
    animGroup.add(handleSocket);
    handleSocketGeo.dispose();

    const woodHandleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.020 * S, 0.14 * S], [0.018 * S, 0.19 * S], [0, 0.198 * S]
    ], 12);
    const woodHandle = markNamedPart(makeMesh('wok_wood_handle', woodHandleGeo, matWood));
    woodHandle.position.set(primaryBurnerX, wokBaseY + 0.136 * S, burnerZ + 0.272 * S);
    woodHandle.rotation.x = Math.PI * 0.5 - 0.28;
    animGroup.add(woodHandle);
    woodHandleGeo.dispose();

    // Rear helper loop handle
    const helperLoop = makeMesh('wok_helper_loop', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14, Math.PI), matIron);
    helperLoop.position.set(primaryBurnerX, wokBaseY + 0.126 * S, burnerZ - 0.232 * S);
    helperLoop.rotation.x = -Math.PI * 0.5 + 0.22;
    helperLoop.rotation.z = Math.PI;
    animGroup.add(helperLoop);

    // Condiment bottles & seasoning tin on the upper backsplash shelf
    const cruetGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.095 * S], [0.016 * S, 0.135 * S], [0.018 * S, 0.165 * S], [0, 0.165 * S]
    ], 12);
    const tinGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.044 * S, 0.088 * S], [0.046 * S, 0.096 * S], [0, 0.096 * S]
    ], 12);

    const cruet1 = makeMesh('wok_oil_cruet_1', cruetGeo, matBrass);
    cruet1.position.set(-L.deckW * 0.30, topShelfY + 0.012 * S, topShelfZ);
    cruet1.rotation.y = (rand() - 0.5) * 0.25;
    const cruet2 = makeMesh('wok_soy_cruet_2', cruetGeo, matValve);
    cruet2.position.set(-L.deckW * 0.19, topShelfY + 0.012 * S, topShelfZ + 0.012 * S);
    cruet2.rotation.y = (rand() - 0.5) * 0.25;
    const spiceTin = makeMesh('wok_spice_tin', tinGeo, matSteel);
    spiceTin.position.set(L.deckW * 0.26, topShelfY + 0.012 * S, topShelfZ - 0.008 * S);
    animGroup.add(cruet1, cruet2, spiceTin);
    cruetGeo.dispose(); tinGeo.dispose();
  }

  // 9. Standard Hardware Interface Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [primaryBurnerX, L.deckH, burnerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [burnerXs[0], L.basinFloorY + 0.08 * S, burnerZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  if (L.burnerCount === 2) {
    addSocket('slot_2', animGroup, [burnerXs[1], L.basinFloorY + 0.08 * S, burnerZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup', 'vfx_status']
    });
  }
  addSocket('top_stack', animGroup, [0, topShelfY + 0.014 * S, topShelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([deckMesh, undershelf], {
    name: 'col_wok_range_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(splashMesh, {
    name: 'col_wok_range_backsplash',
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