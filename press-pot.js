// Asset: press_pot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Artisan French Press Coffee Pot with sliding plunger mechanism, thumb-pour lever, glass carafe, and optional serving tray.

export const meta = {
  id: 'press_pot',
  name: 'Artisan French Press Pot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_plunger', 'brewing_prop', 'customizable_colorway'],
  sceneTags: ['coffee', 'press_pot', 'french_press', 'cafe', 'camping', 'kitchen', 'brew', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass carafe brew chamber for rising steam or aroma VFX',
    top_stack: 'Top of plunger knob for lightweight topper or status icon',
    slot_1: 'Adjacent serving tray coaster spot for mug, sugar bowl, or pastry pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_walnut',
      options: ['copper_walnut', 'matte_noir', 'nordic_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasServingTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressDepth: {
      type: 'number',
      group: 'state',
      default: 0.20,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Copper & Walnut Press',
      values: { colorway: 'copper_walnut', accentColor: '', potHeight: 0.34, hasServingTray: true, pressDepth: 0.20, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Travel Press',
      values: { colorway: 'matte_noir', accentColor: '', potHeight: 0.28, hasServingTray: false, pressDepth: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cafe Brew Set',
      values: { colorway: 'copper_walnut', accentColor: '#FFB84D', potHeight: 0.42, hasServingTray: true, pressDepth: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Warmer Brew',
      values: { colorway: 'matte_noir', accentColor: '#FF9E2C', potHeight: 0.36, hasServingTray: true, pressDepth: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Nordic Cream Solo Pot',
      values: { colorway: 'nordic_cream', accentColor: '#D4A24C', potHeight: 0.32, hasServingTray: false, pressDepth: 0.50, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'pour_over_kettle',
    'hand_coffee_grinder',
    'camp_enamel_mug',
    'wooden_coffee_canister'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_walnut', 'matte_noir', 'nordic_cream'], 'copper_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potHeight = clamp(options.potHeight, 0.28, 0.42, 0.34);
  const hasServingTray = options.hasServingTray !== undefined ? Boolean(options.hasServingTray) : true;
  const pressDepth = clamp(options.pressDepth, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, potHeight, hasServingTray, pressDepth, nightMode, scale: scaleVal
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
    copper_walnut: {
      frame: '#C97A4B',
      steel: '#C4CDD6',
      wood: '#6E4726',
      rubber: '#343942',
      coffee: '#2C1810',
      crema: '#C88A52',
      ceramic: '#F2E8D8',
      glow: '#FF9E2C',
      badgeBg: '#3D2618'
    },
    matte_noir: {
      frame: '#363D47',
      steel: '#A8B3BE',
      wood: '#583D2A',
      rubber: '#242830',
      coffee: '#22130D',
      crema: '#B97E46',
      ceramic: '#49525E',
      glow: '#FF9E2C',
      badgeBg: '#252A32'
    },
    nordic_cream: {
      frame: '#E6DCCB',
      steel: '#D4A24C',
      wood: '#B98D5E',
      rubber: '#5A5550',
      coffee: '#3A2114',
      crema: '#D49E66',
      ceramic: '#FFF6E8',
      glow: '#FFB84D',
      badgeBg: '#4F3A28'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const trayH = hasServingTray ? 0.022 * S : 0;
  const potBaseY = hasServingTray ? trayH - 0.002 * S : 0;
  const totalPotH = potHeight * S;
  const rBase = 0.096 * S;
  const rCarafe = 0.082 * S;
  const rCollar = 0.092 * S;
  const rLid = 0.090 * S;
  const rKnob = 0.028 * S;
  const rRod = 0.0065 * S;
  const rFilter = rCarafe - 0.009 * S;
  const footH = 0.014 * S;
  const baseCupH = 0.046 * S;
  const carafeBotY = potBaseY + footH + 0.012 * S;
  const carafeTopY = potBaseY + totalPotH * 0.76;
  const carafeH = carafeTopY - carafeBotY;
  const collarH = 0.032 * S;
  const collarMidY = carafeTopY - collarH * 0.35;
  const lidBaseY = carafeTopY + 0.004 * S;
  const lidDomeH = 0.038 * S;
  const lidTopY = lidBaseY + lidDomeH;
  const plungerStroke = Math.max(0.06 * S, carafeH * 0.58);
  const plungerRaisedRodH = plungerStroke + 0.034 * S;
  const handleOutX = -(rCollar + 0.068 * S);
  const rCup = 0.044 * S;
  const rSaucer = 0.064 * S;
  const cupX = rBase + rSaucer + 0.028 * S;
  const cupZ = 0.024 * S;
  const trayW = hasServingTray ? (rBase + cupX + rSaucer + 0.056 * S) : 0;
  const trayD = hasServingTray ? (rBase * 2 + 0.084 * S) : 0;
  const trayCenterX = hasServingTray ? (cupX - rBase + rSaucer) * 0.5 : 0;

  const L = strictLayout({
    S, trayH, potBaseY, totalPotH, rBase, rCarafe, rCollar, rLid, rKnob, rRod, rFilter,
    footH, baseCupH, carafeBotY, carafeTopY, carafeH, collarH, collarMidY,
    lidBaseY, lidDomeH, lidTopY, plungerStroke, plungerRaisedRodH, handleOutX,
    rCup, rSaucer, cupX, cupZ, trayW, trayD, trayCenterX
  });

  const matFrame = makeMat('mat_pot_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: colorway === 'nordic_cream' ? 0.14 : 0.56,
    hdrMetalness: colorway === 'nordic_cream' ? 0.18 : 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_pot_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_pot_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_pot_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pot_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer', renderOrder: 6
  });
  const matCoffee = makeMat('mat_pot_coffee', 'organic_skin', {
    color: pal.coffee, roughness: 0.14, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matCrema = makeMat('mat_pot_crema', 'cloth_accent', {
    color: pal.crema, roughness: 0.60, metalness: 0.02
  });
  const matCeramic = makeMat('mat_pot_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_frame) {
      matByName.mat_pot_frame.color.set(p.frame);
      const isEnamel = applied.colorway === 'nordic_cream';
      setBasePbr(matByName.mat_pot_frame, {
        roughness: isEnamel ? 0.34 : 0.28,
        metalness: isEnamel ? 0.14 : 0.56,
        hdrMetalness: isEnamel ? 0.18 : 0.90
      });
    }
    if (matByName.mat_pot_steel) matByName.mat_pot_steel.color.set(p.steel);
    if (matByName.mat_pot_wood) matByName.mat_pot_wood.color.set(p.wood);
    if (matByName.mat_pot_rubber) matByName.mat_pot_rubber.color.set(p.rubber);
    if (matByName.mat_pot_coffee) matByName.mat_pot_coffee.color.set(p.coffee);
    if (matByName.mat_pot_crema) matByName.mat_pot_crema.color.set(p.crema);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.ceramic);
    if (matByName.mat_pot_glow) {
      matByName.mat_pot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pot_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_pot_glow, gHex, 1.45);
    }
  });

  // 1. Optional Artisan Serving Tray + Espresso Cup + Coffee Scoop
  let trayMesh = null;
  if (hasServingTray) {
    const hw = L.trayW * 0.5;
    const hd = L.trayD * 0.5;
    const trayPts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
    const trayGeo = makeBeveledExtrude(trayPts, L.trayH, 0.005 * S, {
      axis: 'y', cornerRadius: 0.042 * S, cornerSegments: 5, bevelSegments: 2
    });
    trayMesh = markNamedPart(makeMesh('serving_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayCenterX, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.032 * S, 0.006 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    for (const [rIdx, sz] of [[1, -1], [2, 1]]) {
      const rail = makeMesh(`tray_brass_trim_${rIdx}`, trayRimGeo, matSteel);
      rail.position.set(L.trayCenterX, L.trayH + 0.001 * S, sz * (hd - 0.014 * S));
      animGroup.add(rail);
    }
    trayRimGeo.dispose();

    const saucerGeo = makeLatheProfile([
      [0, 0], [L.rSaucer * 0.62, 0], [L.rSaucer * 0.94, 0.007 * S],
      [L.rSaucer, 0.012 * S], [L.rSaucer * 0.90, 0.014 * S],
      [L.rSaucer * 0.56, 0.006 * S], [0, 0.006 * S]
    ], 24);
    const saucer = markNamedPart(makeMesh('espresso_saucer', saucerGeo, matCeramic));
    saucer.position.set(L.cupX, L.trayH - 0.001 * S, L.cupZ);
    animGroup.add(saucer);
    saucerGeo.dispose();

    const cupH = 0.068 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.64, 0], [L.rCup * 0.88, cupH * 0.25],
      [L.rCup, cupH * 0.86], [L.rCup * 0.96, cupH], [L.rCup * 0.84, cupH],
      [L.rCup * 0.78, cupH * 0.28], [0, cupH * 0.22]
    ], 24);
    const cup = markNamedPart(makeMesh('espresso_cup', cupGeo, matCeramic));
    cup.position.set(L.cupX, L.trayH + 0.004 * S, L.cupZ);
    animGroup.add(cup);
    cupGeo.dispose();

    const cupCoffeeGeo = makeLatheProfile([
      [0, 0], [L.rCup * 0.80, 0], [L.rCup * 0.82, 0.006 * S], [0, 0.006 * S]
    ], 18);
    const cupCoffee = makeMesh('espresso_cup_crema', cupCoffeeGeo, matCrema);
    cupCoffee.position.set(L.cupX, L.trayH + 0.004 * S + cupH * 0.78, L.cupZ);
    animGroup.add(cupCoffee);
    cupCoffeeGeo.dispose();

    const cupHandlePts = [
      [L.rCup * 0.86, cupH * 0.76, 0],
      [L.rCup + 0.020 * S, cupH * 0.72, 0],
      [L.rCup + 0.022 * S, cupH * 0.44, 0],
      [L.rCup * 0.82, cupH * 0.30, 0]
    ];
    const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0065 * S, 12, 8);
    const cupHandle = makeMesh('espresso_cup_handle', cupHandleGeo, matCeramic);
    cupHandle.position.set(L.cupX, L.trayH + 0.004 * S, L.cupZ);
    animGroup.add(cupHandle);
    cupHandleGeo.dispose();

    const scoopBowlGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.002 * S], [0.021 * S, 0.012 * S],
      [0.022 * S, 0.020 * S], [0.018 * S, 0.020 * S], [0.013 * S, 0.007 * S], [0, 0.005 * S]
    ], 18);
    const scoopX = L.cupX - 0.014 * S;
    const scoopZ = -0.072 * S;
    const scoopYaw = 0.24 + (rand() - 0.5) * 0.08;
    const scoopBowl = markNamedPart(makeMesh('coffee_scoop_bowl', scoopBowlGeo, matSteel));
    scoopBowl.position.set(scoopX, L.trayH - 0.001 * S, scoopZ);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopStemGeo = makeTaperedTube([
      [0.018 * S, 0.016 * S, 0],
      [0.056 * S, 0.022 * S, 0],
      [0.092 * S, 0.018 * S, 0]
    ], [0.0045 * S, 0.0055 * S, 0.007 * S], 10, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
    const scoopStem = makeMesh('coffee_scoop_handle', scoopStemGeo, matSteel);
    scoopStem.position.set(scoopX, L.trayH - 0.001 * S, scoopZ);
    scoopStem.rotation.y = scoopYaw;
    animGroup.add(scoopStem);
    scoopStemGeo.dispose();
  }

  // 2. Press Pot Base Foot & Metal Cradle Cup
  const footGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.92, 0], [L.rBase * 0.98, L.footH * 0.45],
    [L.rBase * 0.94, L.footH], [0, L.footH]
  ], 28);
  const footMesh = markNamedPart(makeMesh('pot_rubber_foot', footGeo, matRubber));
  footMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const baseCupGeo = makeLatheProfile([
    [0, 0], [L.rBase * 0.95, 0], [L.rBase, L.baseCupH * 0.22],
    [L.rBase * 0.98, L.baseCupH * 0.85], [L.rCollar, L.baseCupH],
    [L.rCarafe + 0.003 * S, L.baseCupH], [L.rCarafe + 0.002 * S, L.baseCupH * 0.22],
    [0, L.baseCupH * 0.22]
  ], 32);
  const baseCup = markNamedPart(makeMesh('pot_base_cup', baseCupGeo, matFrame));
  baseCup.position.set(0, L.potBaseY + L.footH - 0.002 * S, 0);
  animGroup.add(baseCup);
  baseCupGeo.dispose();

  const warmRingGeo = new THREE.TorusGeometry(L.rBase * 0.985, 0.0042 * S, 8, 28);
  const warmRing = markNamedPart(makeMesh('pot_warmer_glow_ring', warmRingGeo, matGlow, false));
  warmRing.rotation.x = Math.PI * 0.5;
  warmRing.position.set(0, L.potBaseY + L.footH + 0.008 * S, 0);
  animGroup.add(warmRing);
  warmRingGeo.dispose();

  // 3. Borosilicate Glass Carafe + Pouring Spout + Brewed Coffee Interior
  const carafeGeo = makeLatheProfile([
    [0, 0], [L.rCarafe * 0.86, 0], [L.rCarafe, 0.014 * S],
    [L.rCarafe, L.carafeH * 0.92], [L.rCarafe + 0.005 * S, L.carafeH],
    [0, L.carafeH]
  ], 32);
  const carafeMesh = markNamedPart(makeMesh('pot_glass_carafe', carafeGeo, matGlass, false));
  carafeMesh.position.set(0, L.carafeBotY, 0);
  animGroup.add(carafeMesh);
  carafeGeo.dispose();

  const coffeeBottomY = L.carafeBotY + 0.012 * S;
  const coffeeLiquidH = L.carafeH * 0.68;
  const groundsH = 0.024 * S;
  const groundsGeo = makeLatheProfile([
    [0, 0], [L.rCarafe - 0.010 * S, 0], [L.rCarafe - 0.010 * S, groundsH], [0, groundsH]
  ], 24);
  const groundsMesh = makeMesh('pot_coffee_grounds', groundsGeo, matRubber);
  groundsMesh.position.set(0, coffeeBottomY, 0);
  animGroup.add(groundsMesh);
  groundsGeo.dispose();

  const coffeeGeo = makeLatheProfile([
    [0, 0], [L.rCarafe - 0.008 * S, 0], [L.rCarafe - 0.008 * S, coffeeLiquidH - groundsH],
    [0, coffeeLiquidH - groundsH]
  ], 26);
  const coffeeMesh = markNamedPart(makeMesh('pot_brewed_coffee', coffeeGeo, matCoffee));
  coffeeMesh.position.set(0, coffeeBottomY + groundsH - 0.002 * S, 0);
  animGroup.add(coffeeMesh);
  coffeeGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [0, 0], [L.rCarafe - 0.009 * S, 0], [L.rCarafe - 0.011 * S, 0.008 * S], [0, 0.009 * S]
  ], 24);
  const cremaMesh = makeMesh('pot_coffee_crema', cremaGeo, matCrema);
  cremaMesh.position.set(0, coffeeBottomY + coffeeLiquidH - 0.004 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  const spoutGeo = makeBeveledExtrude([
    [-0.014 * S, -0.014 * S],
    [0.032 * S, 0.006 * S],
    [0.028 * S, 0.016 * S],
    [-0.014 * S, 0.014 * S]
  ], 0.030 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 });
  const spoutMesh = markNamedPart(makeMesh('pot_pour_spout', spoutGeo, matFrame));
  spoutMesh.position.set(L.rCollar - 0.004 * S, L.collarMidY + 0.004 * S, 0);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // 4. Metal Frame Cage: Upper Collar, Equatorial Band, 4 Vertical Ribs, Rivets, & Maker's Badge
  const makeRingGeo = (rIn, rOut, h) => makeLatheProfile([
    [rIn, 0], [rOut, 0], [rOut + 0.002 * S, h * 0.5], [rOut, h], [rIn, h], [rIn, 0]
  ], 32);

  const upperCollarGeo = makeRingGeo(L.rCarafe + 0.001 * S, L.rCollar, L.collarH);
  const upperCollar = markNamedPart(makeMesh('pot_upper_collar', upperCollarGeo, matFrame));
  upperCollar.position.set(0, L.collarMidY - L.collarH * 0.5, 0);
  animGroup.add(upperCollar);
  upperCollarGeo.dispose();

  const midBandY = L.potBaseY + L.footH + L.baseCupH + (L.collarMidY - L.potBaseY - L.footH - L.baseCupH) * 0.46;
  const midBandH = 0.022 * S;
  const midBandGeo = makeRingGeo(L.rCarafe + 0.002 * S, L.rCollar - 0.002 * S, midBandH);
  const midBand = markNamedPart(makeMesh('pot_mid_band', midBandGeo, matFrame));
  midBand.position.set(0, midBandY - midBandH * 0.5, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const ribH = (L.collarMidY - L.collarH * 0.25) - (L.potBaseY + L.footH + L.baseCupH * 0.72);
  const ribCenterY = (L.potBaseY + L.footH + L.baseCupH * 0.72) + ribH * 0.5;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, ribH, 0.011 * S, 0.003 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];

  for (let i = 0; i < ribAngles.length; i++) {
    const ang = ribAngles[i];
    const rx = Math.cos(ang) * (L.rCollar - 0.004 * S);
    const rz = Math.sin(ang) * (L.rCollar - 0.004 * S);
    const rib = makeMesh(`pot_cage_rib_${i + 1}`, ribGeo, matFrame);
    rib.position.set(rx, ribCenterY, rz);
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);

    for (const [rPosTag, ry] of [['top', L.collarMidY], ['bot', L.potBaseY + L.footH + L.baseCupH * 0.78]]) {
      const rv = makeMesh(`pot_rib_rivet_${i + 1}_${rPosTag}`, rivetGeo, matSteel);
      rv.position.set(Math.cos(ang) * (L.rCollar + 0.001 * S), ry, Math.sin(ang) * (L.rCollar + 0.001 * S));
      animGroup.add(rv);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // Front +Z Maker's Badge Plaque + Enamel Decal
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('pot_front_badge', badgeGeo, matSteel));
  badgeMesh.position.set(0, midBandY, L.rCollar + 0.001 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pot_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS 92°C', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.20 });

  mountSurfaceDecal('pot_front_badge_decal', badgeMesh, matBadgeDecal, [0.056 * S, 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 5. Ergonomic Sculpted Wood D-Handle (-X side) + Metal Brackets
  const topBrkY = L.collarMidY;
  const botBrkY = L.potBaseY + L.footH + L.baseCupH * 0.68;
  const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.6));

  const topBrk = markNamedPart(makeMesh('pot_handle_bracket_top', brkGeo, matFrame));
  topBrk.position.set(-(L.rCollar + 0.010 * S), topBrkY, 0);
  animGroup.add(topBrk);

  const botBrk = markNamedPart(makeMesh('pot_handle_bracket_bot', brkGeo, matFrame));
  botBrk.position.set(-(L.rCollar + 0.010 * S), botBrkY, 0);
  animGroup.add(botBrk);
  brkGeo.dispose();

  const handlePts = [
    [-(L.rCollar + 0.018 * S), topBrkY, 0],
    [L.handleOutX + 0.006 * S, topBrkY - 0.004 * S, 0],
    [L.handleOutX - 0.006 * S, (topBrkY + botBrkY) * 0.54, 0],
    [L.handleOutX + 0.004 * S, botBrkY + 0.010 * S, 0],
    [-(L.rCollar + 0.018 * S), botBrkY, 0]
  ];
  const handleRadii = [0.011 * S, 0.013 * S, 0.0155 * S, 0.013 * S, 0.011 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 22, 12, {
    profile: 'rect', aspect: 1.3, squareness: 0.65, normalHint: [0, 0, 1]
  });
  const handleMesh = markNamedPart(makeMesh('pot_wood_handle', handleGeo, matWood));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 6. Hinged Thumb-Pour Lever (lever_pivot — satisfies hinge_mechanism contract)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.rCollar + 0.018 * S), topBrkY + 0.014 * S, 0], {
    role: 'spout_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-28, 0] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.030 * S, 8);
  const hingePin = makeMesh('lever_hinge_pin', hingePinGeo, matSteel);
  hingePin.rotation.x = Math.PI * 0.5;
  leverOffset.add(hingePin);
  hingePinGeo.dispose();

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.002 * S],
    [0.010 * S, 0.012 * S],
    [0.012 * S, 0.002 * S],
    [-0.034 * S, -0.008 * S]
  ], 0.020 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const leverPaddle = markNamedPart(makeMesh('pot_thumb_lever', leverPaddleGeo, matSteel));
  leverPaddle.position.set(0, 0.004 * S, 0);
  leverOffset.add(leverPaddle);
  leverPaddleGeo.dispose();

  // 7. Domed Lid Cap + Central Brass Ferrule
  const lidGeo = makeLatheProfile([
    [0, 0], [L.rLid, 0], [L.rLid + 0.002 * S, 0.008 * S],
    [L.rLid * 0.84, L.lidDomeH * 0.58], [L.rLid * 0.48, L.lidDomeH * 0.92],
    [L.rLid * 0.24, L.lidDomeH], [0, L.lidDomeH]
  ], 32);
  const lidMesh = markNamedPart(makeMesh('pot_domed_lid', lidGeo, matFrame));
  lidMesh.position.set(0, L.lidBaseY, 0);
  animGroup.add(lidMesh);
  lidGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.018 * S, 0.012 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
  ], 18);
  const ferrule = makeMesh('pot_lid_ferrule', ferruleGeo, matSteel);
  ferrule.position.set(0, L.lidTopY - 0.004 * S, 0);
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  // 8. Articulated Sliding Plunger Assembly (plunger_pivot — prismatic_slide)
  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [0, L.lidTopY, 0], {
    role: 'plunger_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.plungerStroke, 0] },
    defaultOpenRatio: pressDepth
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressDepth * L.plungerStroke, 0]
  });

  const rodTopLocalY = L.plungerRaisedRodH;
  const filterLocalY = (coffeeBottomY + groundsH + L.plungerStroke + 0.010 * S) - L.lidTopY;
  const rodLen = rodTopLocalY - filterLocalY;

  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, rodLen], [0, rodLen]
  ], 14);
  const rodMesh = markNamedPart(makeMesh('plunger_steel_rod', rodGeo, matSteel));
  rodMesh.position.set(0, filterLocalY, 0);
  plungerOffset.add(rodMesh);
  rodGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.56, 0], [L.rKnob * 0.96, 0.010 * S],
    [L.rKnob, 0.020 * S], [L.rKnob * 0.88, 0.030 * S],
    [L.rKnob * 0.42, 0.036 * S], [0, 0.037 * S]
  ], 24);
  const knobMesh = markNamedPart(makeMesh('plunger_wood_knob', knobGeo, matWood));
  knobMesh.position.set(0, rodTopLocalY - 0.004 * S, 0);
  plungerOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.44, 0], [L.rKnob * 0.36, 0.006 * S], [0, 0.007 * S]
  ], 18);
  const knobCap = makeMesh('plunger_knob_finial', knobCapGeo, matSteel);
  knobCap.position.set(0, rodTopLocalY + 0.031 * S, 0);
  plungerOffset.add(knobCap);
  knobCapGeo.dispose();

  const filterDiscGeo = makeLatheProfile([
    [0, 0], [L.rFilter, 0], [L.rFilter, 0.009 * S],
    [L.rFilter * 0.32, 0.014 * S], [L.rRod * 1.9, 0.018 * S], [0, 0.018 * S]
  ], 26);
  const filterDisc = markNamedPart(makeMesh('plunger_filter_plate', filterDiscGeo, matSteel));
  filterDisc.position.set(0, filterLocalY, 0);
  plungerOffset.add(filterDisc);
  filterDiscGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rFilter - 0.002 * S, 0.0038 * S, 8, 24);
  const coilMesh = makeMesh('plunger_filter_coil', coilGeo, matSteel);
  coilMesh.rotation.x = Math.PI * 0.5;
  coilMesh.position.set(0, filterLocalY + 0.005 * S, 0);
  plungerOffset.add(coilMesh);
  coilGeo.dispose();

  for (let s = 0; s < 4; s++) {
    const a = s * Math.PI * 0.5;
    makeStrutBetween(
      `plunger_filter_spoke_${s + 1}`,
      [0, filterLocalY + 0.013 * S, 0],
      [Math.cos(a) * (L.rFilter * 0.88), filterLocalY + 0.006 * S, Math.sin(a) * (L.rFilter * 0.88)],
      0.0026 * S,
      matSteel,
      { embed: 0.003 * S, radialSeg: 6, parent: plungerOffset }
    );
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.carafeBotY + L.carafeH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', plungerOffset, [0, rodTopLocalY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cupX, L.trayH + 0.004 * S, L.cupZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([footMesh, baseCup, carafeMesh, upperCollar, lidMesh, handleMesh], {
    name: 'col_press_pot_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (trayMesh) {
    addAutoCollider(trayMesh, {
      name: 'col_serving_tray',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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