// Asset: portable_handwash_station | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted HDPE portable foot-pump handwash station with hollow recessed sink basin, gooseneck faucet,
// soap & hinged towel dispenser tower, sight-glass level gauge, and optional wheels + waste bin kit.

export const meta = {
  id: 'portable_handwash_station',
  name: 'Portable Handwash Station',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_pump', 'openable_dispenser', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'handwash', 'sink', 'hygiene', 'station', 'portable', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed sink basin for soap bars, sponge, or water splash VFX',
    top_stack: 'Top of hinged paper towel dispenser lid for resting sanitizer bottles or small props',
    slot_1: 'Side utility hook on tower for hanging a hand towel or camp lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'site_blue',
      options: ['site_blue', 'camp_olive', 'clinic_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.54,
      max: 0.80,
      step: 0.02
    },
    hasAccessoryKit: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Site Blue Standard',
      values: { colorway: 'site_blue', accentColor: '', stationWidth: 0.64, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Sink',
      values: { colorway: 'camp_olive', accentColor: '', stationWidth: 0.54, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Event Station',
      values: { colorway: 'clinic_teal', accentColor: '', stationWidth: 0.80, hasAccessoryKit: true, openAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Hygiene Bay',
      values: { colorway: 'site_blue', accentColor: '#00E5FF', stationWidth: 0.68, hasAccessoryKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Slimline',
      values: { colorway: 'camp_olive', accentColor: '#FF9E2C', stationWidth: 0.74, hasAccessoryKit: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_water_jerrycan',
    'portable_camp_toilet',
    'folding_camp_table',
    'solar_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['site_blue', 'camp_olive', 'clinic_teal'], 'site_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationWidth = clamp(options.stationWidth, 0.54, 0.80, 0.64);
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationWidth, hasAccessoryKit, openAmount, nightMode, scale: scaleVal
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
    site_blue:   { body: '#2E6DA4', deck: '#DCE4EC', trim: '#39424E', accent: '#F2B83B', soap: '#42C2A8', led: '#00E5FF' },
    camp_olive:  { body: '#4D6B4A', deck: '#E4DEC8', trim: '#3D3B36', accent: '#E88A38', soap: '#62B870', led: '#FF9E2C' },
    clinic_teal: { body: '#2A8C8E', deck: '#EEF5F8', trim: '#38464E', accent: '#36B8C8', soap: '#5AA8F2', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.site_blue;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.032 * S;
  const tankW = stationWidth * S;
  const tankD = 0.46 * S;
  const lowerTankH = 0.61 * S;
  const basinH = 0.16 * S;
  const deckW = tankW + 0.028 * S;
  const deckD = tankD + 0.028 * S;
  const deckTopY = footH + lowerTankH + basinH - 0.008 * S;
  const towerW = tankW * 0.88;
  const towerD = 0.125 * S;
  const towerH = 0.56 * S;
  const towerRearZ = -tankD * 0.5 - 0.004 * S;
  const towerCenterZ = towerRearZ + towerD * 0.5;
  const towerFrontZ = towerRearZ + towerD;
  const towerTopY = deckTopY + towerH;
  const dispW = towerW * 0.72;
  const dispH = 0.24 * S;
  const dispD = 0.135 * S;
  const dispTopY = towerTopY - 0.012 * S;
  const lidH = 0.032 * S;
  const lidHingeY = dispTopY;
  const lidHingeZ = towerRearZ;
  const pedalBayW = Math.min(tankW * 0.52, 0.34 * S);
  const pedalBayH = 0.155 * S;
  const pedalBayD = 0.115 * S;
  const rWheel = 0.086 * S;
  const binW = 0.21 * S;
  const binH = 0.34 * S;
  const binD = 0.24 * S;

  const L = strictLayout({
    S, footH, tankW, tankD, lowerTankH, basinH, deckW, deckD, deckTopY,
    towerW, towerD, towerH, towerRearZ, towerCenterZ, towerFrontZ, towerTopY,
    dispW, dispH, dispD, dispTopY, lidH, lidHingeY, lidHingeZ,
    pedalBayW, pedalBayH, pedalBayD, rWheel, binW, binH, binD
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

  const matBody = makeMat('mat_station_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.03,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDeck = makeMat('mat_station_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.36, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_station_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.08
  });
  const matRubber = makeMat('mat_station_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matAccent = makeMat('mat_station_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_station_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_station_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPaper = makeMat('mat_station_paper', 'cloth_accent', {
    color: '#F5F2EA', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', side: THREE.DoubleSide
  });
  const matSoapLiquid = makeMat('mat_station_soap', 'secondary_trim', {
    color: pal.soap, roughness: 0.18, metalness: 0.06
  });
  const matWater = makeMat('mat_station_water', 'secondary_trim', {
    color: '#3CA4DC', roughness: 0.14, metalness: 0.08
  });
  const matGlass = makeMat('mat_station_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_station_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.site_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_station_body) matByName.mat_station_body.color.set(p.body);
    if (matByName.mat_station_deck) matByName.mat_station_deck.color.set(p.deck);
    if (matByName.mat_station_trim) matByName.mat_station_trim.color.set(p.trim);
    if (matByName.mat_station_accent) matByName.mat_station_accent.color.set(aHex);
    if (matByName.mat_station_soap) matByName.mat_station_soap.color.set(p.soap);
    if (matByName.mat_station_led) {
      matByName.mat_station_led.color.set(lHex);
      setDayEmissive(matByName.mat_station_led, lHex, 0.14);
      setNightEmissive(matByName.mat_station_led, lHex, 1.45);
    }
  });

  // 1. Primary Lower Molded HDPE Tank & 4 Leveling Feet
  const footGeo = makeRoundedBox(0.082 * S, L.footH + 0.012 * S, 0.082 * S, 0.014 * S, 2, smoothVal);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`station_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.tankW * 0.5 - 0.068 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.tankD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const tankGeo = makeRoundedBox(L.tankW, L.lowerTankH, L.tankD, 0.036 * S, 2, smoothVal, 0.96);
  const tankMesh = markNamedPart(makeMesh('station_tank_body', tankGeo, matBody));
  tankMesh.position.set(0, L.footH + L.lowerTankH * 0.5, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Side recessed carry-handle pockets (+X / -X)
  const pocketGeo = makeRecessedPanel(0.028 * S, 0.095 * S, 0.18 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' });
  const pocketL = makeMesh('station_grip_pocket_l', pocketGeo, matTrim);
  pocketL.position.set(L.tankW * 0.5 + 0.006 * S, L.footH + L.lowerTankH * 0.62, 0.02 * S);
  animGroup.add(pocketL);
  pocketGeo.dispose();

  const pocketGeoR = makeRecessedPanel(0.028 * S, 0.095 * S, 0.18 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' });
  const pocketR = makeMesh('station_grip_pocket_r', pocketGeoR, matTrim);
  pocketR.position.set(-L.tankW * 0.5 - 0.006 * S, L.footH + L.lowerTankH * 0.62, 0.02 * S);
  animGroup.add(pocketR);
  pocketGeoR.dispose();

  // Rear vertical stiffening ribs + Fresh-Water Fill Cap + Gray-Water Drain Spigot
  const ribGeo = makeRoundedBox(0.034 * S, L.lowerTankH * 0.72, 0.022 * S, 0.008 * S, 1, 2.4);
  for (const [rIdx, rx] of [-0.15, 0, 0.15].entries()) {
    const rib = makeMesh(`station_rear_rib_${rIdx + 1}`, ribGeo, matBody);
    rib.position.set(rx * S, L.footH + L.lowerTankH * 0.52, -L.tankD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rCap = 0.034 * S;
  const fillCapGeo = makeLatheProfile([
    [0, 0], [rCap * 0.78, 0], [rCap * 0.78, 0.016 * S],
    [rCap, 0.018 * S], [rCap, 0.040 * S], [rCap * 0.85, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const fillCap = markNamedPart(makeMesh('station_water_fill_cap', fillCapGeo, matAccent));
  fillCap.rotation.x = -Math.PI * 0.5;
  fillCap.position.set(L.tankW * 0.28, L.footH + L.lowerTankH * 0.80, -L.tankD * 0.5 - 0.006 * S);
  animGroup.add(fillCap);
  fillCapGeo.dispose();

  const rValve = 0.018 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve * 1.35, 0], [rValve * 1.35, 0.014 * S],
    [rValve * 0.75, 0.016 * S], [rValve * 0.75, 0.052 * S], [rValve * 0.92, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const drainValve = markNamedPart(makeMesh('station_drain_valve', valveGeo, matBrass));
  drainValve.rotation.x = -Math.PI * 0.5;
  drainValve.position.set(-L.tankW * 0.26, L.footH + 0.12 * S, -L.tankD * 0.5 - 0.006 * S);
  animGroup.add(drainValve);
  valveGeo.dispose();

  const valveHandleGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const valveHandle = makeMesh('station_drain_valve_lever', valveHandleGeo, matAccent);
  valveHandle.position.set(-L.tankW * 0.26 + 0.016 * S, L.footH + 0.142 * S, -L.tankD * 0.5 - 0.036 * S);
  animGroup.add(valveHandle);
  valveHandleGeo.dispose();

  // Rear-left recessed water-level sight glass
  const gaugeFrameGeo = makeRecessedPanel(0.072 * S, 0.28 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const gaugeFrame = makeMesh('station_level_gauge_frame', gaugeFrameGeo, matTrim);
  gaugeFrame.position.set(L.tankW * 0.28, L.footH + L.lowerTankH * 0.42, -L.tankD * 0.5 - 0.008 * S);
  animGroup.add(gaugeFrame);
  gaugeFrameGeo.dispose();

  const gaugeWaterGeo = makeRoundedBox(0.034 * S, 0.17 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const gaugeWater = makeMesh('station_level_gauge_water', gaugeWaterGeo, matWater, false);
  gaugeWater.position.set(L.tankW * 0.28, L.footH + L.lowerTankH * 0.35, -L.tankD * 0.5 - 0.014 * S);
  animGroup.add(gaugeWater);
  gaugeWaterGeo.dispose();

  const gaugeGlassGeo = makeRoundedBox(0.040 * S, 0.24 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const gaugeGlass = makeMesh('station_level_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.position.set(L.tankW * 0.28, L.footH + L.lowerTankH * 0.42, -L.tankD * 0.5 - 0.020 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // 2. Sculpted Recessed Hollow Sink Basin Deck (stepped collar prevents coplanar Z-fighting)
  const basinGeo = makeRecessedPanel(L.deckW, L.basinH, L.deckD, 0.072 * S, L.basinH * 0.70, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('station_sink_basin', basinGeo, matDeck));
  basinMesh.position.set(0, L.deckTopY - L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const basinFloorY = L.deckTopY - L.basinH * 0.70;
  const rDrain = 0.036 * S;
  const drainGeo = makeLatheProfile([
    [0, 0], [rDrain, 0], [rDrain, 0.008 * S], [rDrain * 0.72, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const drainMesh = markNamedPart(makeMesh('station_sink_drain', drainGeo, matSteel, false));
  drainMesh.position.set(0, basinFloorY + 0.002 * S, 0.025 * S);
  animGroup.add(drainMesh);
  drainGeo.dispose();

  const waterPoolGeo = makeLatheProfile([
    [0, 0], [rDrain * 2.1, 0], [rDrain * 2.1, 0.005 * S], [0, 0.005 * S]
  ], 18);
  const waterPool = makeMesh('station_basin_water_film', waterPoolGeo, matWater, false);
  waterPool.position.set(0, basinFloorY + 0.001 * S, 0.025 * S);
  animGroup.add(waterPool);
  waterPoolGeo.dispose();

  // 3. Lower Front Foot-Pump Shroud & Hinged Foot Pedal (`lever_pivot`)
  const pedalBayGeo = makeRecessedPanel(L.pedalBayW, L.pedalBayH, L.pedalBayD, 0.024 * S, L.pedalBayD * 0.74, 0.010 * S, { upAxis: '+z' });
  const pedalBay = markNamedPart(makeMesh('station_pedal_bay', pedalBayGeo, matTrim));
  pedalBay.position.set(0, L.footH + L.pedalBayH * 0.5, L.tankD * 0.5 + L.pedalBayD * 0.5 - 0.016 * S);
  animGroup.add(pedalBay);
  pedalBayGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.footH + 0.056 * S, L.tankD * 0.5 + 0.016 * S], {
    role: 'foot_pump_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pump_offset', { rot: [openAmount * 0.24, 0, 0] });

  const pedalLen = 0.135 * S;
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedalBayW * 0.54, 0.024 * S, pedalLen, 0.008 * S, 1, 2.5));
  const pedalMesh = markNamedPart(makeMesh('station_foot_pedal', pedalGeo, matAccent));
  pedalMesh.position.set(0, 0, pedalLen * 0.5);
  leverOffset.add(pedalMesh);
  pedalGeo.dispose();

  const treadGeo = makeRoundedBox(L.pedalBayW * 0.42, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (const [tIdx, tz] of [0.045, 0.075, 0.105].entries()) {
    const tread = makeMesh(`station_pedal_tread_${tIdx + 1}`, treadGeo, matRubber, false);
    tread.position.set(0, 0.014 * S, tz * S);
    leverOffset.add(tread);
  }
  treadGeo.dispose();

  const rBellows = 0.032 * S;
  const bellowsGeo = makeLatheProfile([
    [0, 0], [rBellows, 0], [rBellows * 0.72, 0.012 * S], [rBellows, 0.024 * S],
    [rBellows * 0.72, 0.036 * S], [rBellows * 0.90, 0.046 * S], [0, 0.046 * S]
  ], 14);
  const bellowsMesh = makeMesh('station_pump_bellows', bellowsGeo, matRubber);
  bellowsMesh.position.set(0, L.footH + 0.016 * S, L.tankD * 0.5 + 0.068 * S);
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  // 4. Rear Backboard Riser Tower, Gooseneck Faucet, Soap Dispenser & Decal Signage
  const towerGeo = makeRoundedBox(L.towerW, L.towerH + 0.024 * S, L.towerD, 0.026 * S, 2, smoothVal, 0.95);
  const towerMesh = markNamedPart(makeMesh('station_backboard_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.deckTopY + L.towerH * 0.5 - 0.012 * S, L.towerCenterZ);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  // Gooseneck Faucet mounted on rear sink deck rim
  const rEscutcheon = 0.028 * S;
  const faucetBaseGeo = makeLatheProfile([
    [0, 0], [rEscutcheon, 0], [rEscutcheon * 0.92, 0.014 * S],
    [rEscutcheon * 0.55, 0.022 * S], [rEscutcheon * 0.55, 0.042 * S], [0, 0.042 * S]
  ], 16);
  const faucetBase = markNamedPart(makeMesh('station_faucet_base', faucetBaseGeo, matSteel));
  faucetBase.position.set(0, L.deckTopY - 0.004 * S, L.towerFrontZ + 0.028 * S);
  animGroup.add(faucetBase);
  faucetBaseGeo.dispose();

  const rFaucet = 0.0115 * S;
  const faucetPts = [
    [0, L.deckTopY + 0.020 * S, L.towerFrontZ + 0.028 * S],
    [0, L.deckTopY + 0.145 * S, L.towerFrontZ + 0.028 * S],
    [0, L.deckTopY + 0.215 * S, L.towerFrontZ + 0.075 * S],
    [0, L.deckTopY + 0.205 * S, L.towerFrontZ + 0.145 * S],
    [0, L.deckTopY + 0.145 * S, L.towerFrontZ + 0.165 * S]
  ];
  const faucetTubeGeo = makeTaperedTube(faucetPts, rFaucet, 20, 12, { capEnds: true });
  const faucetSpout = markNamedPart(makeMesh('station_faucet_spout', faucetTubeGeo, matSteel));
  animGroup.add(faucetSpout);
  faucetTubeGeo.dispose();

  const aeratorGeo = makeLatheProfile([
    [0, 0], [rFaucet * 1.25, 0], [rFaucet * 1.25, 0.018 * S], [rFaucet * 1.05, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const aerator = makeMesh('station_faucet_aerator', aeratorGeo, matBrass, false);
  aerator.position.set(0, L.deckTopY + 0.128 * S, L.towerFrontZ + 0.165 * S);
  animGroup.add(aerator);
  aeratorGeo.dispose();

  // Asymmetric Liquid Soap Dispenser mounted on left side (+X) of backboard
  const soapX = L.towerW * 0.30;
  const soapY = L.deckTopY + 0.175 * S;
  const soapZ = L.towerFrontZ + 0.036 * S;
  const soapBracketGeo = makeRoundedBox(0.088 * S, 0.155 * S, 0.024 * S, 0.008 * S, 1, 2.4);
  const soapBracket = makeMesh('station_soap_bracket', soapBracketGeo, matTrim);
  soapBracket.position.set(soapX, soapY, L.towerFrontZ + 0.004 * S);
  animGroup.add(soapBracket);
  soapBracketGeo.dispose();

  const soapBodyGeo = makeRoundedBox(0.074 * S, 0.128 * S, 0.068 * S, 0.016 * S, 2, 2.4);
  const soapBody = markNamedPart(makeMesh('station_soap_dispenser', soapBodyGeo, matGlass, false));
  soapBody.position.set(soapX, soapY + 0.008 * S, soapZ);
  animGroup.add(soapBody);
  soapBodyGeo.dispose();

  const soapFluidGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.052 * S, 0.012 * S, 1, 2.2);
  const soapFluid = makeMesh('station_soap_liquid', soapFluidGeo, matSoapLiquid, false);
  soapFluid.position.set(soapX, soapY - 0.004 * S, soapZ);
  animGroup.add(soapFluid);
  soapFluidGeo.dispose();

  const soapCapGeo = makeRoundedBox(0.078 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.4);
  const soapCap = makeMesh('station_soap_cap', soapCapGeo, matTrim);
  soapCap.position.set(soapX, soapY + 0.074 * S, soapZ);
  animGroup.add(soapCap);
  soapCapGeo.dispose();

  const soapBtnGeo = makeRoundedBox(0.044 * S, 0.034 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const soapBtn = makeMesh('station_soap_button', soapBtnGeo, matAccent);
  soapBtn.position.set(soapX, soapY - 0.052 * S, soapZ + 0.030 * S);
  animGroup.add(soapBtn);
  soapBtnGeo.dispose();

  // Side Utility Hook on +X side of tower
  const hookPts = [
    [L.towerW * 0.5 - 0.008 * S, L.deckTopY + 0.24 * S, L.towerCenterZ],
    [L.towerW * 0.5 + 0.042 * S, L.deckTopY + 0.24 * S, L.towerCenterZ],
    [L.towerW * 0.5 + 0.048 * S, L.deckTopY + 0.275 * S, L.towerCenterZ]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.007 * S, 10, 8, { capEnds: true });
  const hookMesh = makeMesh('station_side_hook', hookGeo, matSteel);
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Front Hygiene Infographic Signage Decal on backboard
  const matSignDecal = makeCanvasDecal('mat_station_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F8FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E6DA4';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E6DA4';
    ctx2d.fillRect(14, 14, w - 28, 54);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('WASH HANDS', w * 0.5, 50, w - 40);
    ctx2d.fillStyle = '#3CA4DC';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 86);
    ctx2d.bezierCurveTo(w * 0.5 + 32, 130, w * 0.5 + 26, 162, w * 0.5, 162);
    ctx2d.bezierCurveTo(w * 0.5 - 26, 162, w * 0.5 - 32, 130, w * 0.5, 86);
    ctx2d.fill();
    ctx2d.fillStyle = '#39424E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STEP ON PEDAL', w * 0.5, 206, w - 40);
  }, { width: 256, height: 240, roughness: 0.34, metalness: 0.05 });
  mountSurfaceDecal('station_hygiene_sign', towerMesh, matSignDecal, [0.165 * S, 0.155 * S], {
    face: '+z',
    offsetUV: [-L.towerW * 0.22, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Upper Paper Towel Dispenser Cabinet + Hinged Service Lid (`lid_pivot`) + Localized LED Strip
  const dispGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.022 * S, L.dispH * 0.62, 0.012 * S, { upAxis: '+y' });
  const dispMesh = markNamedPart(makeMesh('station_towel_dispenser', dispGeo, matDeck));
  dispMesh.position.set(0, L.dispTopY - L.dispH * 0.5, L.towerFrontZ + L.dispD * 0.5 - 0.026 * S);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  // Internal paper towel stack visible when lid is opened
  const towelStackGeo = makeRoundedBox(L.dispW - 0.068 * S, L.dispH * 0.44, L.dispD - 0.058 * S, 0.008 * S, 1, 2.2);
  const towelStack = makeMesh('station_towel_stack', towelStackGeo, matPaper, false);
  towelStack.position.set(0, L.dispTopY - L.dispH * 0.50, L.towerFrontZ + L.dispD * 0.5 - 0.026 * S);
  animGroup.add(towelStack);
  towelStackGeo.dispose();

  // Folded paper towel sheet peeking out bottom slot
  const towelSheetGeo = makeSubdividedSheet(L.dispW * 0.52, 0.088 * S, 0.004 * S, {
    segX: 6, segY: 6, curveZ: 0.016 * S, pleatAmp: 0.003 * S, pleatCount: 2, centered: false
  });
  const towelSheet = makeMesh('station_towel_sheet', towelSheetGeo, matPaper, false);
  towelSheet.position.set(0, L.dispTopY - L.dispH + 0.008 * S, L.towerFrontZ + L.dispD * 0.52 - 0.026 * S);
  animGroup.add(towelSheet);
  towelSheetGeo.dispose();

  // Localized hygiene LED strip tucked beneath dispenser overhang (<= 10% accent rule)
  const ledHousingGeo = makeRoundedBox(L.dispW * 0.66, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  const ledHousing = makeMesh('station_led_housing', ledHousingGeo, matTrim);
  ledHousing.position.set(0, L.dispTopY - L.dispH - 0.006 * S, L.towerFrontZ + 0.016 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.dispW * 0.58, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('station_hygiene_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.dispTopY - L.dispH - 0.011 * S, L.towerFrontZ + 0.016 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Hinged top service lid (`lid_pivot` at upper-rear rim Z <= 0, opens upward around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidTotalD = (L.towerFrontZ + L.dispD - 0.026 * S) - L.lidHingeZ + 0.008 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.014 * S, L.lidH, lidTotalD, 0.012 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('station_dispenser_lid', lidGeo, matAccent));
  lidMesh.position.set(0, L.lidH * 0.5, lidTotalD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const latch = makeMesh('station_lid_latch', latchGeo, matSteel);
  latch.position.set(0, L.lidH * 0.35, lidTotalD + 0.004 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 6. Optional Accessory Kit: Rear Tilt-and-Roll Wheels, Rear Push Handle & Side Waste Bin
  if (hasAccessoryKit) {
    const tireW = 0.046 * S;
    const wheelZ = -L.tankD * 0.5 - 0.046 * S;
    const wheelHalfX = L.tankW * 0.5 + tireW * 0.5 + 0.016 * S;
    const tireGeo = makeLatheProfile([
      [0, -tireW * 0.5], [L.rWheel * 0.72, -tireW * 0.5], [L.rWheel, -tireW * 0.34],
      [L.rWheel, tireW * 0.34], [L.rWheel * 0.72, tireW * 0.5], [0, tireW * 0.5]
    ], 18);
    const hubGeo = makeLatheProfile([
      [0, -tireW * 0.56], [L.rWheel * 0.44, -tireW * 0.56], [L.rWheel * 0.44, tireW * 0.56], [0, tireW * 0.56]
    ], 14);

    for (const sx of [-1, 1]) {
      const tire = markNamedPart(makeMesh(`station_wheel_${sx > 0 ? 'l' : 'r'}`, tireGeo, matRubber));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(sx * wheelHalfX, L.rWheel, wheelZ);
      animGroup.add(tire);

      const hub = makeMesh(`station_wheel_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(sx * wheelHalfX, L.rWheel, wheelZ);
      animGroup.add(hub);

      makeStrutBetween(`station_wheel_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.tankW * 0.5 - 0.04 * S), L.rWheel + 0.02 * S, -L.tankD * 0.5 + 0.02 * S],
        [sx * (wheelHalfX - 0.02 * S), L.rWheel, wheelZ],
        0.015 * S, matTrim, { parent: animGroup }
      );
    }
    tireGeo.dispose();
    hubGeo.dispose();

    makeStrutBetween('station_rear_axle',
      [-wheelHalfX, L.rWheel, wheelZ],
      [wheelHalfX, L.rWheel, wheelZ],
      0.011 * S, matSteel, { parent: animGroup }
    );

    // Rear angled chrome push/pull handle
    const hHalfW = L.towerW * 0.34;
    const hY0 = L.deckTopY + L.towerH * 0.62;
    const hY1 = L.deckTopY + L.towerH * 0.74;
    const hZ0 = L.towerRearZ + 0.016 * S;
    const hZ1 = L.towerRearZ - 0.088 * S;
    const handlePts = [
      [-hHalfW, hY0, hZ0], [-hHalfW, hY1, hZ1],
      [hHalfW, hY1, hZ1], [hHalfW, hY0, hZ0]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 18, 10, { capEnds: true });
    const rearHandle = markNamedPart(makeMesh('station_rear_handle', handleGeo, matSteel));
    animGroup.add(rearHandle);
    handleGeo.dispose();

    // Side-mounted hollow waste bin (-X side)
    const binX = -(L.tankW * 0.5 + L.binW * 0.5 + 0.022 * S);
    const binY = L.footH + 0.14 * S + L.binH * 0.5;
    const binZ = 0.03 * S;
    const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.018 * S, L.binH * 0.78, 0.010 * S, { upAxis: '+y' });
    const binMesh = markNamedPart(makeMesh('station_waste_bin', binGeo, matTrim));
    binMesh.position.set(binX, binY, binZ);
    animGroup.add(binMesh);
    binGeo.dispose();

    const binRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.binW * 0.52, -L.binD * 0.52], [L.binW * 0.52, -L.binD * 0.52], [L.binW * 0.52, L.binD * 0.52], [-L.binW * 0.52, L.binD * 0.52]],
      0.018 * S, 0.004 * S,
      {
        axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1,
        holes: [[[-L.binW * 0.36, -L.binD * 0.36], [L.binW * 0.36, -L.binD * 0.36], [L.binW * 0.36, L.binD * 0.36], [-L.binW * 0.36, L.binD * 0.36]]]
      }
    ));
    const binRim = makeMesh('station_waste_bin_rim', binRimGeo, matAccent);
    binRim.position.set(binX, binY + L.binH * 0.5 + 0.004 * S, binZ);
    animGroup.add(binRim);
    binRimGeo.dispose();

    for (const [bIdx, by] of [binY - L.binH * 0.25, binY + L.binH * 0.25].entries()) {
      makeStrutBetween(`station_bin_bracket_${bIdx + 1}`,
        [-L.tankW * 0.5 + 0.015 * S, by, binZ],
        [binX + L.binW * 0.5 - 0.010 * S, by, binZ],
        0.012 * S, matSteel, { parent: animGroup }
      );
    }

    addAutoCollider(binMesh, {
      name: 'col_waste_bin',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, basinFloorY + 0.015 * S, 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, lidTotalD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.towerW * 0.5 + 0.046 * S, L.deckTopY + 0.255 * S, L.towerCenterZ], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider([tankMesh, basinMesh, pedalBay], {
    name: 'col_station_tank',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([towerMesh, dispMesh], {
    name: 'col_station_tower',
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