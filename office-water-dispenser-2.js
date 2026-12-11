// Asset: office_water_dispenser | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Standalone procedural office water cooler with 5-gallon jug, recessed alcove, dual tap levers, and openable lower cabinet.

export const meta = {
  id: 'office_water_dispenser',
  name: 'Office Water Dispenser',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'water_dispenser', 'customizable_colorway'],
  sceneTags: ['office', 'water_dispenser', 'cooler', 'breakroom', 'appliance', 'office_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray grate under the cold water spout for placing cups or bottles',
    interior_socket: 'Inside lower storage cabinet shelf for spare cups or supplies',
    top_stack: 'Crown of the 5-gallon water jug for status signifiers or decorative toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_white',
      options: ['studio_white', 'brushed_steel', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    waterLevel: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.25,
      max: 0.95,
      step: 0.05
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio White Cooler',
      values: { colorway: 'studio_white', accentColor: '', waterLevel: 0.78, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Cooler',
      values: { colorway: 'midnight_slate', accentColor: '', waterLevel: 0.30, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Steel Open',
      values: { colorway: 'brushed_steel', accentColor: '', waterLevel: 0.92, hasCupDispenser: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Glow',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', waterLevel: 0.65, hasCupDispenser: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Steel Unit',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', waterLevel: 0.50, hasCupDispenser: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'office_espresso_machine',
    'breakroom_pantry_cabinet',
    'office_recycling_bin',
    'office_round_bistro_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_white', 'brushed_steel', 'midnight_slate'], 'studio_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const waterLevel = clamp(options.waterLevel, 0.25, 0.95, 0.78);
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, waterLevel, hasCupDispenser, openAmount, nightMode, scale: S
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
    studio_white:   { body: '#EDF2F7', trim: '#2E3440', chrome: '#C4CFD9', water: '#2FB8E8', jug: '#8FD3F4', glow: '#00E5FF', hot: '#FF5A36' },
    brushed_steel:  { body: '#B8C4D0', trim: '#262B34', chrome: '#DCE4EC', water: '#29A8DF', jug: '#85CEF2', glow: '#00E5FF', hot: '#FF643B' },
    midnight_slate: { body: '#373F4D', trim: '#1F242C', chrome: '#AEB8C4', water: '#26B2E6', jug: '#7BC8F0', glow: '#00E5FF', hot: '#FF5436' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_white;
  const coldGlowHex = resolveHex(accentColor, pal.glow);

  const cabW = 0.36 * S;
  const cabD = 0.37 * S;
  const footH = 0.030 * S;
  const plinthH = 0.044 * S;
  const plinthTopY = footH + plinthH;
  const lowerH = 0.44 * S;
  const midDeckY = plinthTopY + lowerH;
  const alcoveH = 0.27 * S;
  const upperBandBotY = midDeckY + alcoveH;
  const upperH = 0.155 * S;
  const cabTopY = upperBandBotY + upperH;
  const collarH = 0.048 * S;
  const rJug = 0.138 * S;
  const jugH = 0.41 * S;
  const jugBaseY = cabTopY + 0.024 * S;
  const jugTopY = jugBaseY + jugH;
  const dripH = 0.036 * S;
  const dripTopY = midDeckY + 0.012 * S + dripH;
  const tapY = upperBandBotY - 0.036 * S;
  const tapX = 0.068 * S;
  const rTube = 0.042 * S;
  const tubeH = 0.38 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, plinthTopY, lowerH, midDeckY,
    alcoveH, upperBandBotY, upperH, cabTopY, collarH,
    rJug, jugH, jugBaseY, jugTopY, dripH, dripTopY, tapY, tapX, rTube, tubeH
  });

  const isSteel = colorway === 'brushed_steel';
  const smoothBody = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_body_shell', 'primary_surface', {
    color: pal.body,
    roughness: isSteel ? 0.30 : 0.44,
    metalness: isSteel ? 0.50 : 0.06,
    hdrMetalness: isSteel ? 0.86 : 0.12,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_trim_dark', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_metal_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matJugGlass = makeMat('mat_jug_glass', 'glass_clear', {
    color: pal.jug,
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.40,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6
  });
  const matWaterCore = makeMat('mat_water_core', 'secondary_trim', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.08,
    clearcoat: 0.55
  });
  const matTapHot = makeMat('mat_tap_hot', 'cloth_accent', {
    color: '#D93B48',
    roughness: 0.38,
    metalness: 0.04
  });
  const matTapCold = makeMat('mat_tap_cold', 'cloth_accent', {
    color: '#2F6FD6',
    roughness: 0.38,
    metalness: 0.04
  });
  const matPaperCup = makeMat('mat_paper_cup', 'wood_natural', {
    color: '#F5EFE4',
    roughness: 0.86,
    metalness: 0.0
  });
  const matLedCold = makeMat('mat_led_cold', 'emissive_core', {
    color: coldGlowHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: coldGlowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coldGlowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coldGlowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedHot = makeMat('mat_led_hot', 'emissive_core', {
    color: pal.hot,
    roughness: 0.14,
    metalness: 0.06,
    emissive: pal.hot,
    emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: pal.hot,
    dayEmissiveIntensity: 0.24,
    nightEmissive: pal.hot,
    nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_white;
    const cGlow = rHex(applied.accentColor, p.glow);
    const steel = applied.colorway === 'brushed_steel';
    if (matByName.mat_body_shell) {
      matByName.mat_body_shell.color.set(p.body);
      setBasePbr(matByName.mat_body_shell, {
        roughness: steel ? 0.30 : 0.44,
        metalness: steel ? 0.50 : 0.06,
        hdrMetalness: steel ? 0.86 : 0.12
      });
    }
    if (matByName.mat_trim_dark) matByName.mat_trim_dark.color.set(p.trim);
    if (matByName.mat_metal_chrome) matByName.mat_metal_chrome.color.set(p.chrome);
    if (matByName.mat_jug_glass) matByName.mat_jug_glass.color.set(p.jug);
    if (matByName.mat_water_core) matByName.mat_water_core.color.set(p.water);
    if (matByName.mat_led_cold) {
      matByName.mat_led_cold.color.set(cGlow);
      setDayEmissive(matByName.mat_led_cold, cGlow, 0.28);
      setNightEmissive(matByName.mat_led_cold, cGlow, 1.45);
    }
    if (matByName.mat_led_hot) {
      matByName.mat_led_hot.color.set(p.hot);
      setDayEmissive(matByName.mat_led_hot, p.hot, 0.24);
      setNightEmissive(matByName.mat_led_hot, p.hot, 1.30);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.010 * S],
    [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`dispenser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.052 * S), 0, sz * (L.cabD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.plinthH, L.cabD + 0.016 * S, 0.012 * S, 2, smoothBody));
  const plinthMesh = markNamedPart(makeMesh('dispenser_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower Storage Cabinet (True Recessed Cavity + Interior Shelf + Hinged Door)
  const lowerCabGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.030 * S, L.cabD * 0.72, 0.012 * S, { upAxis: '+z' });
  const lowerCabMesh = markNamedPart(makeMesh('lower_cabinet_body', lowerCabGeo, matBody));
  lowerCabMesh.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0);
  animGroup.add(lowerCabMesh);
  lowerCabGeo.dispose();

  const shelfGeo = makeRoundedBox(L.cabW - 0.072 * S, 0.016 * S, L.cabD * 0.62, 0.004 * S, 1, 2.6);
  const shelfMesh = markNamedPart(makeMesh('cabinet_interior_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.plinthTopY + L.lowerH * 0.48, 0.012 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const spareCupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.034 * S, 0.085 * S], [0.036 * S, 0.135 * S], [0, 0.135 * S]
  ], lodSeg(12, 8));
  const spareCups = makeMesh('cabinet_spare_cups', spareCupGeo, matPaperCup);
  spareCups.position.set(-0.055 * S, L.plinthTopY + L.lowerH * 0.48 + 0.008 * S, 0.02 * S);
  animGroup.add(spareCups);
  spareCupGeo.dispose();

  const doorHingeX = L.cabW * 0.5 - 0.016 * S;
  const doorHingeY = L.plinthTopY + L.lowerH * 0.5;
  const doorHingeZ = L.cabD * 0.5 + 0.003 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorHingeY, doorHingeZ], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.48, 0] });

  const doorW = L.cabW - 0.032 * S;
  const doorH = L.lowerH - 0.026 * S;
  const doorThick = 0.022 * S;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.009 * S, 2, smoothBody));
  const doorPanel = markNamedPart(makeMesh('cabinet_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(-doorW * 0.5, 0, doorThick * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const handleBar = markNamedPart(makeMesh('cabinet_door_handle', handleBarGeo, matChrome));
  handleBar.position.set(-doorW + 0.034 * S, 0.04 * S, doorThick + 0.016 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const hy of [-0.048 * S, 0.048 * S]) {
    makeStrutBetween(
      `door_handle_standoff_${hy > 0 ? 'top' : 'bot'}`,
      [-doorW + 0.034 * S, 0.04 * S + hy, doorThick - 0.004 * S],
      [-doorW + 0.034 * S, 0.04 * S + hy, doorThick + 0.014 * S],
      0.006 * S, matChrome, { parent: doorOffset, embed: 0.004 * S }
    );
  }

  const knuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.032 * S, 8);
  for (const ky of [-doorH * 0.34, doorH * 0.34]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${ky > 0 ? 'top' : 'bot'}`, knuckleGeo, matChrome);
    knuckle.position.set(0, ky, 0.002 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Waist Chrome Trim Band (eliminates coplanar seam between lower cabinet and alcove)
  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, 0.018 * S, L.cabD + 0.012 * S, 0.006 * S, 1, 2.6));
  const waistBand = makeMesh('dispenser_waist_trim', waistBandGeo, matChrome);
  waistBand.position.set(0, L.midDeckY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  // 3. Recessed Dispensing Alcove, Drip Tray, and Dual Tap Levers
  const alcoveGeo = makeRecessedPanel(L.cabW, L.alcoveH, L.cabD, 0.038 * S, L.cabD * 0.44, 0.012 * S, { upAxis: '+z' });
  const alcoveMesh = markNamedPart(makeMesh('dispensing_alcove_body', alcoveGeo, matBody));
  alcoveMesh.position.set(0, L.midDeckY + L.alcoveH * 0.5, 0);
  animGroup.add(alcoveMesh);
  alcoveGeo.dispose();

  const alcoveBackLinerGeo = makeRoundedBox(L.cabW - 0.084 * S, L.alcoveH - 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const alcoveBackLiner = makeMesh('alcove_back_liner', alcoveBackLinerGeo, matTrim);
  alcoveBackLiner.position.set(0, L.midDeckY + L.alcoveH * 0.5, L.cabD * 0.5 - L.cabD * 0.44 + 0.010 * S);
  animGroup.add(alcoveBackLiner);
  alcoveBackLinerGeo.dispose();

  const alcoveLightGeo = makeRoundedBox(0.14 * S, 0.009 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const alcoveLight = markNamedPart(makeMesh('alcove_task_light', alcoveLightGeo, matLedCold, false));
  alcoveLight.position.set(0, L.upperBandBotY - 0.022 * S, L.cabD * 0.5 - 0.068 * S);
  animGroup.add(alcoveLight);
  alcoveLightGeo.dispose();

  const dripW = L.cabW - 0.088 * S;
  const dripD = 0.145 * S;
  const dripZ = L.cabD * 0.5 - 0.038 * S;
  const dripTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(dripW, L.dripH, dripD, 0.010 * S, 2, smoothBody));
  const dripTray = markNamedPart(makeMesh('drip_tray_basin', dripTrayGeo, matTrim));
  dripTray.position.set(0, L.midDeckY + 0.012 * S + L.dripH * 0.5, dripZ);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const gratePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(dripW - 0.018 * S, 0.008 * S, dripD - 0.018 * S, 0.003 * S, 1, 2.6));
  const gratePlate = markNamedPart(makeMesh('drip_tray_grate', gratePlateGeo, matChrome));
  gratePlate.position.set(0, L.dripTopY + 0.004 * S, dripZ);
  animGroup.add(gratePlate);
  gratePlateGeo.dispose();

  const grateRibGeo = makeRoundedBox(dripW - 0.036 * S, 0.005 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  for (let ri = 0; ri < 5; ri++) {
    const rz = dripZ + (ri - 2) * 0.021 * S;
    const rib = makeMesh(`drip_grate_rib_${ri + 1}`, grateRibGeo, matTrim);
    rib.position.set(0, L.dripTopY + 0.009 * S, rz);
    animGroup.add(rib);
  }
  grateRibGeo.dispose();

  // Dual Hot (+X) & Cold (-X) Spouts and Articulated Lever Pivots
  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.010 * S, 0.018 * S],
    [0.016 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(12, 8));
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.008 * S], [0.018 * S, 0.008 * S], [0.014 * S, -0.044 * S], [-0.014 * S, -0.044 * S]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const taps = [
    { id: 'hot', x: L.tapX, mat: matTapHot, isHot: true },
    { id: 'cold', x: -L.tapX, mat: matTapCold, isHot: false }
  ];
  for (const t of taps) {
    const nozzle = markNamedPart(makeMesh(`tap_nozzle_${t.id}`, nozzleGeo, matChrome));
    nozzle.position.set(t.x, L.tapY - 0.022 * S, L.cabD * 0.5 - 0.044 * S);
    animGroup.add(nozzle);

    const leverPivot = markNamedPart(mountPivotAtLocal(`lever_${t.id}_pivot`, animGroup, [t.x, L.tapY + 0.006 * S, L.cabD * 0.5 - 0.022 * S], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-28, 0] },
      defaultOpenRatio: 0
    }));
    const leverOff = makeOffsetGroup(leverPivot, `lever_${t.id}_offset`, { rot: [0, 0, 0] });
    const paddle = makeMesh(`tap_paddle_${t.id}`, paddleGeo, t.mat);
    paddle.position.set(0, -0.014 * S, 0.006 * S);
    leverOff.add(paddle);

    if (t.isHot) {
      const safetyBtn = makeMesh('tap_hot_safety_lock', new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.009 * S, 8), matChrome);
      safetyBtn.rotation.x = Math.PI * 0.5;
      safetyBtn.position.set(0, -0.006 * S, 0.013 * S);
      leverOff.add(safetyBtn);
    }
  }
  nozzleGeo.dispose();
  paddleGeo.dispose();

  // 4. Upper Control Fascia, OLED Telemetry Plaque & Top Water-Guard Collar
  const upperHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.008 * S, L.upperH, L.cabD + 0.008 * S, 0.020 * S, 2, smoothBody));
  const upperHousing = markNamedPart(makeMesh('upper_control_housing', upperHousingGeo, matBody));
  upperHousing.position.set(0, L.upperBandBotY + L.upperH * 0.5, 0);
  animGroup.add(upperHousing);
  upperHousingGeo.dispose();

  const panelW = L.cabW * 0.68;
  const panelH = L.upperH * 0.56;
  const panelFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, 0.016 * S, 0.006 * S, 1, 2.6));
  const panelFrame = markNamedPart(makeMesh('control_panel_bezel', panelFrameGeo, matTrim));
  mountOnBounds(panelFrame, upperHousing, '+z', 0.004 * S, [0, 0, 0], animGroup);
  panelFrameGeo.dispose();

  const matUiPanel = makeCanvasDecal('mat_dispenser_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FF6440';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('92°C', w * 0.27, h * 0.48, w * 0.36);

    ctx2d.fillStyle = '#38D4FF';
    ctx2d.fillText('4°C', w * 0.73, h * 0.48, w * 0.36);

    ctx2d.fillStyle = '#9FB2C8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HOT', w * 0.27, h * 0.78, w * 0.34);
    ctx2d.fillText('COLD', w * 0.73, h * 0.78, w * 0.34);

    ctx2d.strokeStyle = '#2A384A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.5, h - 28);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.18,
    metalness: 0.05,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('control_panel_screen', panelFrame, matUiPanel, [panelW * 0.88, panelH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const ledHot = makeMesh('status_led_hot', ledGeo, matLedHot, false);
  ledHot.position.set(panelW * 0.5 + 0.022 * S, L.upperBandBotY + L.upperH * 0.5, L.cabD * 0.5 + 0.007 * S);
  const ledCold = makeMesh('status_led_cold', ledGeo, matLedCold, false);
  ledCold.position.set(-(panelW * 0.5 + 0.022 * S), L.upperBandBotY + L.upperH * 0.5, L.cabD * 0.5 + 0.007 * S);
  animGroup.add(ledHot, ledCold);
  ledGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.118 * S, 0], [0.118 * S, 0.016 * S],
    [0.104 * S, L.collarH], [0.088 * S, L.collarH], [0.084 * S, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(20, 14));
  const collarMesh = markNamedPart(makeMesh('water_guard_collar', collarGeo, matBody));
  collarMesh.position.set(0, L.cabTopY - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarTrimRing = makeMesh('collar_chrome_ring', new THREE.TorusGeometry(0.116 * S, 0.007 * S, 8, lodSeg(24, 14)), matChrome);
  collarTrimRing.rotation.x = Math.PI * 0.5;
  collarTrimRing.position.set(0, L.cabTopY + 0.004 * S, 0);
  animGroup.add(collarTrimRing);

  // 5. 5-Gallon Polycarbonate Water Jug + Dynamic Water Volume + Bubbles
  const jugGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.032 * S],
    [0.064 * S, 0.052 * S], [L.rJug * 0.94, 0.098 * S],
    [L.rJug, 0.135 * S], [L.rJug * 0.95, 0.165 * S], [L.rJug, 0.195 * S],
    [L.rJug * 0.95, 0.235 * S], [L.rJug, 0.265 * S], [L.rJug * 0.96, 0.345 * S],
    [L.rJug * 0.78, 0.392 * S], [L.rJug * 0.36, L.jugH], [0, L.jugH - 0.012 * S]
  ], lodSeg(24, 16));
  const jugMesh = markNamedPart(makeMesh('water_jug_shell', jugGeo, matJugGlass, false));
  jugMesh.position.set(0, L.jugBaseY, 0);
  animGroup.add(jugMesh);
  jugGeo.dispose();

  const waterFillTop = 0.065 * S + (L.jugH - 0.095 * S) * waterLevel;
  const rWater = L.rJug - 0.011 * S;
  const waterPts = [
    [0, 0.006 * S], [0.030 * S, 0.006 * S], [0.056 * S, 0.050 * S],
    [rWater * 0.92, Math.min(0.096 * S, waterFillTop)]
  ];
  if (waterFillTop > 0.10 * S) {
    waterPts.push([rWater * 0.94, waterFillTop - 0.008 * S]);
  }
  waterPts.push([rWater * 0.90, waterFillTop], [0, waterFillTop]);
  const waterGeo = makeLatheProfile(waterPts, lodSeg(20, 14));
  const waterMesh = markNamedPart(makeMesh('water_jug_liquid', waterGeo, matWaterCore));
  waterMesh.position.set(0, L.jugBaseY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const jugSealRing = makeMesh('jug_neck_seal', new THREE.TorusGeometry(0.044 * S, 0.008 * S, 8, 16), matTapCold);
  jugSealRing.rotation.x = Math.PI * 0.5;
  jugSealRing.position.set(0, L.jugBaseY + 0.030 * S, 0);
  animGroup.add(jugSealRing);

  const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const bubbleCoords = [
    [-0.035 * S, 0.12 * S, 0.042 * S, 1.0],
    [0.028 * S, 0.17 * S, 0.025 * S, 0.78],
    [-0.012 * S, 0.22 * S, -0.028 * S, 0.65]
  ];
  for (let bi = 0; bi < bubbleCoords.length; bi++) {
    const [bx, by, bz, bs] = bubbleCoords[bi];
    if (by < waterFillTop - 0.018 * S) {
      const b = makeMesh(`water_bubble_${bi + 1}`, bubbleGeo, matJugGlass, false);
      b.position.set(bx, L.jugBaseY + by, bz);
      b.scale.set(bs, bs, bs);
      animGroup.add(b);
    }
  }
  bubbleGeo.dispose();

  // 6. Back 3/4 Polish: Rear Condenser Coils, Service Louvers, Carry Handle, Power Cord & Spec Plate
  const rearPanelW = L.cabW * 0.76;
  const rearPanelH = L.lowerH * 0.74;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.020 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.plinthTopY + L.lowerH * 0.5, -(L.cabD * 0.5 + 0.004 * S));
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const ventSlatGeo = makeRoundedBox(rearPanelW - 0.052 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (let vi = 0; vi < 5; vi++) {
    const vy = L.plinthTopY + L.lowerH * 0.30 + vi * 0.042 * S;
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, ventSlatGeo, matBody);
    slat.position.set(0, vy, -(L.cabD * 0.5 + 0.006 * S));
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  ventSlatGeo.dispose();

  const coilZ = -(L.cabD * 0.5 + 0.024 * S);
  const coilPts = [
    [-0.10 * S, L.midDeckY + 0.03 * S, coilZ],
    [0.10 * S, L.midDeckY + 0.03 * S, coilZ],
    [0.10 * S, L.midDeckY + 0.11 * S, coilZ],
    [-0.10 * S, L.midDeckY + 0.11 * S, coilZ],
    [-0.10 * S, L.midDeckY + 0.19 * S, coilZ],
    [0.10 * S, L.midDeckY + 0.19 * S, coilZ],
    [0.10 * S, L.midDeckY + 0.26 * S, coilZ],
    [-0.10 * S, L.midDeckY + 0.26 * S, coilZ]
  ];
  const coilGeo = makeTaperedTube(coilPts, 0.007 * S, lodSeg(48, 28), 8);
  const coilMesh = markNamedPart(makeMesh('rear_condenser_coil', coilGeo, matTrim));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  for (const sx of [-0.08 * S, 0.08 * S]) {
    makeStrutBetween(`rear_coil_mount_top_${sx > 0 ? 'l' : 'r'}`, [sx, L.midDeckY + 0.25 * S, -L.cabD * 0.5 + 0.010 * S], [sx, L.midDeckY + 0.25 * S, coilZ], 0.006 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween(`rear_coil_mount_bot_${sx > 0 ? 'l' : 'r'}`, [sx, L.midDeckY + 0.04 * S, -L.cabD * 0.5 + 0.010 * S], [sx, L.midDeckY + 0.04 * S, coilZ], 0.006 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
  }

  const rearHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const rearHandle = makeMesh('rear_carry_handle', rearHandleGeo, matTrim);
  rearHandle.position.set(0, L.upperBandBotY + L.upperH * 0.68, -(L.cabD * 0.5 + 0.008 * S));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const cordGrommet = makeMesh('rear_power_grommet', new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 10), matTrim);
  cordGrommet.rotation.x = Math.PI * 0.5;
  cordGrommet.position.set(0.09 * S, L.plinthTopY + 0.055 * S, -(L.cabD * 0.5 + 0.006 * S));
  animGroup.add(cordGrommet);

  const cordGeo = makeTaperedTube([
    [0.09 * S, L.plinthTopY + 0.055 * S, -(L.cabD * 0.5 + 0.004 * S)],
    [0.09 * S, L.plinthTopY + 0.032 * S, -(L.cabD * 0.5 + 0.034 * S)],
    [0.05 * S, L.footH + 0.012 * S, -(L.cabD * 0.5 + 0.036 * S)],
    [0.01 * S, L.footH + 0.010 * S, -(L.cabD * 0.5 + 0.020 * S)]
  ], 0.0055 * S, 16, 6);
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('AQUA-PRO 500', 22, 52, w - 44);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('220-240V ~ 50Hz', 22, 88, w - 44);
    ctx2d.fillText('HOT 500W / COLD 90W', 22, 118, w - 44);
  }, { width: 256, height: 144, transparent: false, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('rear_spec_label', upperHousing, matSpecDecal, [0.13 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Optional Side-Mounted Cup Dispenser & Drip Tray Cup (Hero Asymmetry Structure Knob)
  if (hasCupDispenser) {
    const tubeX = -(L.cabW * 0.5 + L.rTube + 0.018 * S);
    const tubeBotY = L.midDeckY + 0.05 * S;
    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.92, 0], [L.rTube, 0.015 * S],
      [L.rTube, L.tubeH - 0.012 * S], [L.rTube * 0.95, L.tubeH], [0, L.tubeH]
    ], lodSeg(18, 12));
    const cupTube = markNamedPart(makeMesh('cup_dispenser_tube', tubeGeo, matJugGlass, false));
    cupTube.position.set(tubeX, tubeBotY, 0.01 * S);
    animGroup.add(cupTube);
    tubeGeo.dispose();

    const cupStackGeo = makeLatheProfile([
      [0, 0.025 * S], [L.rTube * 0.68, 0.025 * S], [L.rTube * 0.80, L.tubeH * 0.72], [0, L.tubeH * 0.72]
    ], lodSeg(14, 10));
    const cupStack = makeMesh('cup_dispenser_stack', cupStackGeo, matPaperCup);
    cupStack.position.set(tubeX, tubeBotY, 0.01 * S);
    animGroup.add(cupStack);
    cupStackGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rTube + 0.006 * S, 0], [L.rTube + 0.006 * S, 0.016 * S],
      [L.rTube * 0.82, 0.028 * S], [0, 0.028 * S]
    ], lodSeg(16, 10));
    const capTop = makeMesh('cup_dispenser_cap', capGeo, matChrome);
    capTop.position.set(tubeX, tubeBotY + L.tubeH - 0.004 * S, 0.01 * S);
    animGroup.add(capTop);
    capGeo.dispose();

    const botCollarGeo = makeLatheProfile([
      [0, 0], [L.rTube * 0.84, 0], [L.rTube + 0.005 * S, 0.024 * S],
      [L.rTube + 0.005 * S, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(16, 10));
    const botCollar = makeMesh('cup_dispenser_nozzle', botCollarGeo, matTrim);
    botCollar.position.set(tubeX, tubeBotY - 0.014 * S, 0.01 * S);
    animGroup.add(botCollar);
    botCollarGeo.dispose();

    for (const by of [tubeBotY + 0.08 * S, tubeBotY + L.tubeH - 0.08 * S]) {
      makeStrutBetween(
        `cup_dispenser_bracket_${by > tubeBotY + 0.2 * S ? 'top' : 'bot'}`,
        [-L.cabW * 0.5 + 0.015 * S, by, 0.01 * S],
        [tubeX + L.rTube * 0.65, by, 0.01 * S],
        0.011 * S, matChrome, { parent: animGroup, embed: 0.008 * S }
      );
    }

    const activeCupGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.032 * S, 0.082 * S], [0.035 * S, 0.086 * S],
      [0.030 * S, 0.086 * S], [0.022 * S, 0.008 * S], [0, 0.008 * S]
    ], lodSeg(14, 10));
    const activeCup = markNamedPart(makeMesh('drip_tray_paper_cup', activeCupGeo, matPaperCup));
    activeCup.position.set(-L.tapX, L.dripTopY + 0.010 * S, L.cabD * 0.5 - 0.042 * S);
    animGroup.add(activeCup);
    activeCupGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('cup_slot', animGroup, [-L.tapX, L.dripTopY + 0.010 * S, L.cabD * 0.5 - 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + L.lowerH * 0.48 + 0.012 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.jugTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, lowerCabMesh, alcoveMesh, upperHousing], {
    name: 'col_dispenser_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(jugMesh, {
    name: 'col_dispenser_jug',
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