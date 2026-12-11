// Asset: office_water_cooler | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi breakroom water cooler with hinged lower cabinet, twin tap levers, 5-gallon jug, and side cup dispenser.

export const meta = {
  id: 'office_water_cooler',
  name: 'Office Water Cooler',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['office', 'water_cooler', 'dispenser', 'breakroom', 'appliance', 'office_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Recessed drip-tray grate slot for placing a drinking cup or mug under the spouts',
    interior_socket: 'Inside lower storage cabinet cavity for spare cups or breakroom supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_white',
      options: ['alpine_white', 'studio_graphite', 'mint_breakroom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.84,
      max: 1.06,
      step: 0.02
    },
    hasCupDispenser: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Office Cooler',
      values: { colorway: 'alpine_white', accentColor: '', cabinetHeight: 0.94, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Breakroom Unit',
      values: { colorway: 'studio_graphite', accentColor: '', cabinetHeight: 0.84, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Tall Executive Dispenser',
      values: { colorway: 'mint_breakroom', accentColor: '', cabinetHeight: 1.06, hasCupDispenser: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'After-Hours Breakroom',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', cabinetHeight: 0.96, hasCupDispenser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Mint Cooler',
      values: { colorway: 'mint_breakroom', accentColor: '#3B8C5A', cabinetHeight: 0.90, hasCupDispenser: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'breakroom_espresso_machine',
    'office_mini_fridge',
    'stackable_pantry_stool',
    'recycling_bin_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_white', 'studio_graphite', 'mint_breakroom'], 'alpine_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 0.84, 1.06, 0.94);
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasCupDispenser, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    alpine_white:    { body: '#EFF3F7', trim: '#3D4652', steel: '#C2CDD8', jug: '#7AD0F5', water: '#3FB4E6', glow: '#00E5FF' },
    studio_graphite: { body: '#464E5B', trim: '#252A33', steel: '#B8C4D0', jug: '#6EC8F2', water: '#34A6DC', glow: '#00E5FF' },
    mint_breakroom:  { body: '#CBE6DB', trim: '#3B524B', steel: '#C9D4DE', jug: '#7FD6F7', water: '#42BBE8', glow: '#4DE8B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.36 * S;
  const bodyD = 0.38 * S;
  const bodyH = cabinetHeight * S;
  const footH = 0.028 * S;
  const cabH = bodyH * 0.48;
  const cabMidY = footH + cabH * 0.5;
  const cabTopY = footH + cabH;
  const upperH = bodyH - cabH;
  const alcoveH = upperH * 0.62;
  const headerH = upperH - alcoveH;
  const alcoveMidY = cabTopY + alcoveH * 0.5;
  const headerMidY = cabTopY + alcoveH + headerH * 0.5;
  const topDeckY = footH + bodyH;
  const alcoveDepth = 0.135 * S;
  const dripH = 0.032 * S;
  const dripTopY = cabTopY + 0.026 * S + dripH;
  const doorW = bodyW - 0.018 * S;
  const doorH = cabH - 0.018 * S;
  const doorThick = 0.022 * S;
  const jugH = 0.43 * S;
  const rJug = 0.132 * S;
  const rCollar = 0.072 * S;
  const rFoot = 0.024 * S;
  const rCupTube = 0.044 * S;
  const cupTubeH = 0.34 * S;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, cabH, cabMidY, cabTopY, upperH,
    alcoveH, headerH, alcoveMidY, headerMidY, topDeckY, alcoveDepth,
    dripH, dripTopY, doorW, doorH, doorThick, jugH, rJug, rCollar,
    rFoot, rCupTube, cupTubeH
  });

  const smoothBody = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_cooler_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_cooler_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.05, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooler_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCoil = makeMat('mat_cooler_coil', 'metal_hardware', {
    color: '#2B3038', roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78
  });
  const matTapCold = makeMat('mat_tap_cold', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.36, metalness: 0.04
  });
  const matTapHot = makeMat('mat_tap_hot', 'secondary_trim', {
    color: '#D63B4B', roughness: 0.36, metalness: 0.04
  });
  const matCupPaper = makeMat('mat_cup_paper', 'cloth_accent', {
    color: '#F7F3EA', roughness: 0.80, metalness: 0.01
  });
  const matJugGlass = makeMat('mat_jug_glass', 'glass_clear', {
    color: pal.jug, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
    renderOrder: 4, transparentLayer: 'outer'
  });
  const matCupTubeGlass = makeMat('mat_cup_tube_glass', 'glass_clear', {
    color: '#D9EDF7', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false,
    renderOrder: 4, transparentLayer: 'outer'
  });
  const matWater = makeMat('mat_jug_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.08, surfaceFinish: 'glossy'
  });
  const matColdLed = makeMat('mat_led_cold', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHotLed = makeMat('mat_led_hot', 'emissive_core', {
    color: '#FF7043', roughness: 0.14, metalness: 0.05,
    emissive: '#FF7043', emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: '#FF7043', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FF7043', nightEmissiveIntensity: 1.45
  });
  const matPowerLed = makeMat('mat_led_power', 'emissive_core', {
    color: '#43D17A', roughness: 0.14, metalness: 0.05,
    emissive: '#43D17A', emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: '#43D17A', dayEmissiveIntensity: 0.24,
    nightEmissive: '#43D17A', nightEmissiveIntensity: 1.30
  });
  const matAlcoveLed = makeMat('mat_alcove_led', 'emissive_core', {
    color: '#E6F9FF', roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: '#D8F4FF', dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_trim) matByName.mat_cooler_trim.color.set(p.trim);
    if (matByName.mat_cooler_steel) matByName.mat_cooler_steel.color.set(p.steel);
    if (matByName.mat_jug_glass) matByName.mat_jug_glass.color.set(p.jug);
    if (matByName.mat_jug_water) matByName.mat_jug_water.color.set(p.water);
    if (matByName.mat_led_cold) {
      matByName.mat_led_cold.color.set(gHex);
      setDayEmissive(matByName.mat_led_cold, gHex, 0.32);
      setNightEmissive(matByName.mat_led_cold, gHex, 1.55);
    }
    if (matByName.mat_alcove_led) {
      setDayEmissive(matByName.mat_alcove_led, '#D8F4FF', 0.12);
      setNightEmissive(matByName.mat_alcove_led, gHex, 1.35);
    }
  });

  // 1. Leveling feet & plinth skirt
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.68, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower storage cabinet (recessed +Z cavity for openable door)
  const cabGeo = makeRecessedPanel(L.bodyW, L.cabH, L.bodyD, 0.026 * S, L.bodyD * 0.74, 0.012 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cooler_cabinet_lower', cabGeo, matBody));
  cabMesh.position.set(0, L.cabMidY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const shelfGeo = makeRoundedBox(L.bodyW - 0.064 * S, 0.014 * S, L.bodyD * 0.66, 0.004 * S, 1, 2.5);
  const innerShelf = markNamedPart(makeMesh('cooler_cabinet_shelf', shelfGeo, matSteel));
  innerShelf.position.set(0, L.cabMidY - 0.015 * S, 0.02 * S);
  animGroup.add(innerShelf);
  shelfGeo.dispose();

  const spareCupGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.032 * S, 0.095 * S], [0.034 * S, 0.102 * S],
    [0.028 * S, 0.102 * S], [0, 0.092 * S]
  ], 10);
  for (const [ci, cx, cz] of [[1, -0.065, 0.04], [2, 0.055, 0.02]]) {
    const stack = makeMesh(`cabinet_spare_cups_${ci}`, spareCupGeo, matCupPaper);
    stack.position.set(cx * S, L.cabMidY - 0.008 * S, cz * S);
    animGroup.add(stack);
  }
  spareCupGeo.dispose();

  // 3. Hinged front cabinet door (hinge on -X viewer-left, swings outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_cabinet_pivot', animGroup, [
    -L.doorW * 0.5, L.cabMidY, L.bodyD * 0.5 + 0.008 * S
  ], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_cabinet_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010 * S, 2, smoothBody));
  const doorPanel = markNamedPart(makeMesh('cooler_cabinet_door', doorPanelGeo, matBody));
  doorPanel.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.13 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const doorHandle = markNamedPart(makeMesh('cooler_door_handle', handleBarGeo, matSteel));
  doorHandle.position.set(L.doorW - 0.034 * S, 0.045 * S, L.doorThick + 0.018 * S);
  doorOff.add(doorHandle);
  handleBarGeo.dispose();

  for (const hy of [-0.048 * S, 0.048 * S]) {
    makeStrutBetween(
      `door_handle_post_${hy > 0 ? 'top' : 'bot'}`,
      [L.doorW - 0.034 * S, 0.045 * S + hy, L.doorThick - 0.006 * S],
      [L.doorW - 0.034 * S, 0.045 * S + hy, L.doorThick + 0.018 * S],
      0.006 * S, matSteel, { parent: doorOff, embed: 0.004 * S }
    );
  }

  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.018 * S], [0.009 * S, -0.018 * S], [0.009 * S, 0.018 * S], [0, 0.018 * S]
  ], 8);
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(0, hy, 0);
    doorPivot.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Waist trim band separating cabinet and dispensing bay
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.012 * S, 0.016 * S, L.bodyD + 0.012 * S, 0.006 * S, 1, 2.6));
  const waistTrim = markNamedPart(makeMesh('cooler_waist_trim', waistGeo, matTrim));
  waistTrim.position.set(0, L.cabTopY, 0);
  animGroup.add(waistTrim);
  waistGeo.dispose();

  // 4. Upper dispensing alcove & drip tray
  const alcoveGeo = makeRecessedPanel(L.bodyW - 0.006 * S, L.alcoveH, L.bodyD - 0.006 * S, 0.028 * S, L.alcoveDepth, 0.012 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('cooler_alcove_bay', alcoveGeo, matBody));
  alcoveMesh.position.set(0, L.alcoveMidY, 0);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.bodyW - 0.068 * S, L.alcoveH - 0.062 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const backPlate = makeMesh('cooler_alcove_backplate', backPlateGeo, matTrim);
  backPlate.position.set(0, L.alcoveMidY, (L.bodyD - 0.006 * S) * 0.5 - L.alcoveDepth + 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const alcoveLightGeo = makeRoundedBox(L.bodyW - 0.12 * S, 0.009 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const alcoveLight = makeMesh('cooler_alcove_led_bar', alcoveLightGeo, matAlcoveLed, false);
  alcoveLight.position.set(0, L.cabTopY + L.alcoveH - 0.030 * S, (L.bodyD - 0.006 * S) * 0.5 - L.alcoveDepth + 0.024 * S);
  animGroup.add(alcoveLight);
  alcoveLightGeo.dispose();

  const dripTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.062 * S, L.dripH, L.alcoveDepth + 0.026 * S, 0.008 * S, 2, 2.5));
  const dripTray = markNamedPart(makeMesh('cooler_drip_tray', dripTrayGeo, matTrim));
  dripTray.position.set(0, L.cabTopY + 0.026 * S + L.dripH * 0.5, L.bodyD * 0.5 - L.alcoveDepth * 0.5 + 0.010 * S);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.088 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4));
  for (let gi = 0; gi < 5; gi++) {
    const gz = L.bodyD * 0.5 - L.alcoveDepth + 0.024 * S + gi * 0.025 * S;
    const bar = makeMesh(`drip_grate_bar_${gi + 1}`, grateGeo, matSteel);
    bar.position.set(0, L.dripTopY + 0.0035 * S, gz);
    animGroup.add(bar);
  }
  grateGeo.dispose();

  // 5. Twin interactive water taps (Cold -X, Hot +X)
  const tapY = L.cabTopY + L.alcoveH - 0.024 * S;
  const tapZ = L.bodyD * 0.5 - L.alcoveDepth * 0.36;
  const nozzleGeo = makeLatheProfile([
    [0, -0.036 * S], [0.009 * S, -0.036 * S], [0.011 * S, -0.012 * S],
    [0.017 * S, 0], [0.017 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.4));

  for (const tapCfg of [
    { id: 'cold', x: -0.066 * S, mat: matTapCold, hasSafety: false },
    { id: 'hot',  x:  0.066 * S, mat: matTapHot,  hasSafety: true }
  ]) {
    const nozzle = markNamedPart(makeMesh(`tap_nozzle_${tapCfg.id}`, nozzleGeo, matSteel));
    nozzle.position.set(tapCfg.x, tapY, tapZ);
    animGroup.add(nozzle);

    const tapPivot = markNamedPart(mountPivotAtLocal(`tap_${tapCfg.id}_pivot`, animGroup, [
      tapCfg.x, tapY - 0.006 * S, tapZ - 0.018 * S
    ], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 0] }
    }));

    const paddle = makeMesh(`tap_paddle_${tapCfg.id}`, paddleGeo, tapCfg.mat);
    paddle.position.set(0, -0.036 * S, -0.006 * S);
    tapPivot.add(paddle);

    if (tapCfg.hasSafety) {
      const safetyGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.016 * S, 0.003 * S, 1, 2.4);
      const safety = makeMesh('tap_hot_safety_lock', safetyGeo, matBody);
      safety.position.set(0, -0.008 * S, 0.008 * S);
      tapPivot.add(safety);
      safetyGeo.dispose();
    }
  }
  nozzleGeo.dispose();
  paddleGeo.dispose();

  // 6. Upper header, status bezel, LEDs & brand decal
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.headerH, L.bodyD, 0.018 * S, 2, smoothBody));
  const headerMesh = markNamedPart(makeMesh('cooler_header', headerGeo, matBody));
  headerMesh.position.set(0, L.headerMidY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.068 * S, L.headerH * 0.56, 0.014 * S, 0.006 * S, 1, 2.5));
  const bezelMesh = markNamedPart(makeMesh('cooler_control_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.headerMidY, L.bodyD * 0.5 + 0.003 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [lname, lx, lmat] of [
    ['power', -0.038 * S, matPowerLed],
    ['cold',   0.000 * S, matColdLed],
    ['hot',    0.038 * S, matHotLed]
  ]) {
    const led = makeMesh(`cooler_led_${lname}`, ledGeo, lmat, false);
    led.position.set(lx, L.headerMidY + 0.016 * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_cooler_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6EC8F2';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AQUAPURE PRO', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#7FD6F7';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('COLD 4C  |  HOT 92C', w * 0.5, h * 0.74, w - 28);
  }, { width: 256, height: 96, roughness: 0.24, metalness: 0.15, transparent: false });
  mountSurfaceDecal('cooler_front_badge', bezelMesh, matBrandDecal, [L.bodyW * 0.58, L.headerH * 0.26], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Top bottle collar & 5-gallon water jug + inner water column
  const collarGeo = makeLatheProfile([
    [0, -0.008 * S], [L.rCollar * 1.18, -0.008 * S], [L.rCollar * 1.12, 0.022 * S],
    [L.rCollar * 0.92, 0.036 * S], [L.rCollar * 0.68, 0.036 * S], [L.rCollar * 0.62, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('cooler_jug_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.topDeckY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const sealGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.60, 0], [L.rCollar * 0.62, 0.024 * S],
    [L.rCollar * 0.54, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const sealMesh = makeMesh('cooler_jug_neck_seal', sealGeo, matTapCold);
  sealMesh.position.set(0, L.topDeckY + 0.014 * S, 0);
  animGroup.add(sealMesh);
  sealGeo.dispose();

  const jugY0 = L.topDeckY + 0.016 * S;
  const jugGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.50, 0],
    [L.rCollar * 0.54, 0.038 * S],
    [L.rJug * 0.86, 0.088 * S],
    [L.rJug * 1.00, 0.132 * S],
    [L.rJug * 0.93, 0.155 * S],
    [L.rJug * 1.00, 0.178 * S],
    [L.rJug * 1.00, 0.245 * S],
    [L.rJug * 0.93, 0.268 * S],
    [L.rJug * 1.00, 0.292 * S],
    [L.rJug * 0.99, 0.375 * S],
    [L.rJug * 0.88, 0.415 * S],
    [L.rJug * 0.52, L.jugH],
    [0, L.jugH - 0.010 * S]
  ], 22);
  const jugMesh = markNamedPart(makeMesh('cooler_water_jug', jugGeo, matJugGlass));
  jugMesh.position.set(0, jugY0, 0);
  animGroup.add(jugMesh);
  jugGeo.dispose();

  const waterH = L.jugH * 0.72;
  const waterGeo = makeLatheProfile([
    [0, 0.028 * S],
    [L.rCollar * 0.44, 0.028 * S],
    [L.rJug * 0.78, 0.086 * S],
    [L.rJug * 0.89, 0.132 * S],
    [L.rJug * 0.85, 0.155 * S],
    [L.rJug * 0.89, 0.180 * S],
    [L.rJug * 0.89, 0.245 * S],
    [L.rJug * 0.85, 0.268 * S],
    [L.rJug * 0.88, waterH - 0.008 * S],
    [L.rJug * 0.60, waterH],
    [0, waterH - 0.005 * S]
  ], 18);
  const waterMesh = markNamedPart(makeMesh('cooler_jug_water', waterGeo, matWater));
  waterMesh.position.set(0, jugY0, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [bi, bx, by, bz, bs] of [
    [1, -0.032, 0.18, 0.025, 1.0],
    [2,  0.028, 0.24, -0.020, 0.75]
  ]) {
    const bub = makeMesh(`jug_bubble_${bi}`, bubbleGeo, matAlcoveLed, false);
    bub.position.set(bx * S, jugY0 + by * S, bz * S);
    bub.scale.setScalar(bs);
    animGroup.add(bub);
  }
  bubbleGeo.dispose();

  // 8. Optional side-mounted paper cup dispenser (+X side)
  if (hasCupDispenser) {
    const dispX = L.bodyW * 0.5 + L.rCupTube + 0.024 * S;
    const dispY = L.alcoveMidY + 0.035 * S;
    const dispZ = 0.02 * S;

    for (const [bi, byOff] of [[1, L.cupTubeH * 0.28], [2, -L.cupTubeH * 0.28]]) {
      makeStrutBetween(
        `cup_disp_bracket_${bi}`,
        [L.bodyW * 0.5 - 0.014 * S, dispY + byOff, dispZ],
        [dispX - L.rCupTube * 0.72, dispY + byOff, dispZ],
        0.011 * S, matSteel, { parent: animGroup, embed: 0.006 * S }
      );
      const ringGeo = makeLatheProfile([
        [0, -0.010 * S], [L.rCupTube + 0.007 * S, -0.010 * S],
        [L.rCupTube + 0.007 * S, 0.010 * S], [0, 0.010 * S]
      ], 14);
      const ring = makeMesh(`cup_disp_collar_${bi}`, ringGeo, matSteel);
      ring.position.set(dispX, dispY + byOff, dispZ);
      animGroup.add(ring);
      ringGeo.dispose();
    }

    const tubeGeo = makeLatheProfile([
      [0, -L.cupTubeH * 0.5], [L.rCupTube, -L.cupTubeH * 0.5],
      [L.rCupTube, L.cupTubeH * 0.5], [0, L.cupTubeH * 0.5]
    ], 16);
    const tubeMesh = markNamedPart(makeMesh('cup_dispenser_tube', tubeGeo, matCupTubeGlass));
    tubeMesh.position.set(dispX, dispY, dispZ);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const cupStackGeo = makeLatheProfile([
      [0, -L.cupTubeH * 0.48], [L.rCupTube * 0.76, -L.cupTubeH * 0.48],
      [L.rCupTube * 0.84, L.cupTubeH * 0.34], [0, L.cupTubeH * 0.34]
    ], 14);
    const cupStack = makeMesh('cup_dispenser_stack', cupStackGeo, matCupPaper);
    cupStack.position.set(dispX, dispY, dispZ);
    animGroup.add(cupStack);
    cupStackGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rCupTube + 0.006 * S, 0], [L.rCupTube + 0.005 * S, 0.018 * S],
      [L.rCupTube * 0.72, 0.032 * S], [0, 0.034 * S]
    ], 14);
    const topCap = markNamedPart(makeMesh('cup_dispenser_cap', capGeo, matTrim));
    topCap.position.set(dispX, dispY + L.cupTubeH * 0.5 - 0.004 * S, dispZ);
    animGroup.add(topCap);
    capGeo.dispose();

    const dispBotGeo = makeLatheProfile([
      [0, -0.024 * S], [L.rCupTube * 0.84, -0.024 * S],
      [L.rCupTube + 0.006 * S, 0.008 * S], [0, 0.008 * S]
    ], 14);
    const dispBot = makeMesh('cup_dispenser_nozzle', dispBotGeo, matTrim);
    dispBot.position.set(dispX, dispY - L.cupTubeH * 0.5, dispZ);
    animGroup.add(dispBot);
    dispBotGeo.dispose();
  }

  // 9. Side vent louvers (-X face) & Back 3/4 condenser coils, switches, rating plate (-Z face)
  const louverGeo = makeRoundedBox(0.010 * S, 0.009 * S, 0.14 * S, 0.002 * S, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`cooler_side_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(-L.bodyW * 0.5 - 0.002 * S, L.cabMidY - 0.06 * S + li * 0.024 * S, -0.02 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const coilZ = -L.bodyD * 0.5 - 0.024 * S;
  const coilBotY = L.footH + 0.10 * S;
  const coilTopY = L.cabTopY + L.alcoveH - 0.05 * S;
  const coilHalfW = L.bodyW * 0.34;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`condenser_rail_${tag}`, [sx * coilHalfW, coilBotY, coilZ], [sx * coilHalfW, coilTopY, coilZ], 0.008 * S, matCoil, { parent: animGroup });
    for (const sy of [coilBotY + 0.05 * S, coilTopY - 0.05 * S]) {
      makeStrutBetween(
        `condenser_standoff_${tag}_${sy > L.cabTopY ? 'top' : 'bot'}`,
        [sx * coilHalfW, sy, -L.bodyD * 0.5 + 0.012 * S],
        [sx * coilHalfW, sy, coilZ],
        0.006 * S, matCoil, { parent: animGroup, embed: 0.004 * S }
      );
    }
  }
  for (let fi = 0; fi < 7; fi++) {
    const fy = coilBotY + 0.03 * S + fi * ((coilTopY - coilBotY - 0.06 * S) / 6);
    makeStrutBetween(`condenser_fin_${fi + 1}`, [-coilHalfW - 0.010 * S, fy, coilZ - 0.006 * S], [coilHalfW + 0.010 * S, fy, coilZ - 0.006 * S], 0.005 * S, matCoil, { parent: animGroup });
  }

  const switchBoxGeo = makeRoundedBox(0.095 * S, 0.058 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const switchBox = markNamedPart(makeMesh('cooler_rear_switch_box', switchBoxGeo, matTrim));
  switchBox.position.set(0.08 * S, L.headerMidY, -L.bodyD * 0.5 - 0.005 * S);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const rockerGeo = makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const hotRocker = makeMesh('rear_switch_hot', rockerGeo, matTapHot);
  hotRocker.position.set(0.062 * S, L.headerMidY, -L.bodyD * 0.5 - 0.014 * S);
  const coldRocker = makeMesh('rear_switch_cold', rockerGeo, matPowerLed, false);
  coldRocker.position.set(0.098 * S, L.headerMidY, -L.bodyD * 0.5 - 0.014 * S);
  animGroup.add(hotRocker, coldRocker);
  rockerGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-0.08 * S, L.footH + 0.06 * S, -L.bodyD * 0.5 + 0.010 * S],
    [-0.08 * S, L.footH + 0.05 * S, -L.bodyD * 0.5 - 0.035 * S],
    [-0.12 * S, L.footH + 0.02 * S, -L.bodyD * 0.5 - 0.050 * S],
    [-0.15 * S, L.footH + 0.01 * S, -L.bodyD * 0.5 - 0.018 * S]
  ], 0.0065 * S, 12, 8);
  const powerCord = makeMesh('cooler_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_cooler_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DEE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A303A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL AQ-500', w * 0.5, h * 0.34, w - 24);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz  550W', w * 0.5, h * 0.68, w - 24);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.30, transparent: false });
  mountSurfaceDecal('cooler_rear_rating_plate', headerMesh, matRearPlate, [0.13 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [-0.075 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Sockets & Analytical Colliders
  addSocket('cup_slot', animGroup, [0, L.dripTopY + 0.007 * S, L.bodyD * 0.5 - L.alcoveDepth * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.cabMidY - 0.008 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_cooler_body',
    type: 'box',
    parentNode: animGroup,
    center: [hasCupDispenser ? 0.03 * S : 0, (L.footH + L.bodyH) * 0.5, 0],
    halfExtents: [L.bodyW * 0.5 + (hasCupDispenser ? L.rCupTube + 0.015 * S : 0), (L.footH + L.bodyH) * 0.5, L.bodyD * 0.5 + 0.02 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cooler_jug',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, jugY0 + L.jugH * 0.5, 0],
    radius: L.rJug,
    height: L.jugH,
    axis: 'y',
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