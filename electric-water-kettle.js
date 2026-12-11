// Asset: electric_water_kettle | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'electric_water_kettle',
  name: 'Electric Water Kettle',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['kitchen', 'kettle', 'appliance', 'retro', 'electric', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow kettle carafe for tea infusers or boiling steam VFX',
    top_stack: 'Top center of lid finial for stacking small accessories',
    custom_spout_tip: 'Pouring spout mouth for steam wisps or pouring liquid VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'mint_pastel', 'matte_obsidian', 'copper_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kettleHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.28,
      step: 0.01
    },
    hasTempGauge: {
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
      label: 'Cream Retro Kettle',
      values: { colorway: 'cream_retro', accentColor: '', kettleHeight: 0.22, hasTempGauge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Kettle',
      values: { colorway: 'mint_pastel', accentColor: '', kettleHeight: 0.18, hasTempGauge: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Atelier Copper Carafe',
      values: { colorway: 'copper_atelier', accentColor: '', kettleHeight: 0.28, hasTempGauge: true, openAmount: 0.65, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Boiling Midnight Kettle',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', kettleHeight: 0.24, hasTempGauge: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Tall Carafe',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', kettleHeight: 0.27, hasTempGauge: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_pop_up_toaster',
    'countertop_espresso_maker',
    'ceramic_pour_over_mug',
    'digital_kitchen_timer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'mint_pastel', 'matte_obsidian', 'copper_atelier'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kettleHeight = clamp(options.kettleHeight, 0.18, 0.28, 0.22);
  const hasTempGauge = options.hasTempGauge !== undefined ? Boolean(options.hasTempGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, kettleHeight, hasTempGauge, openAmount, nightMode, scale: scaleVal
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
    cream_retro:    { body: '#F4ECDC', chrome: '#C6D0DA', grip: '#3A3532', dock: '#2D3138', water: '#5AC8FA', led: '#FF9E2C' },
    mint_pastel:    { body: '#9ED8C8', chrome: '#CFD8E0', grip: '#3B4248', dock: '#30363D', water: '#64D2FF', led: '#FF9E2C' },
    matte_obsidian: { body: '#2C313A', chrome: '#B8C4D0', grip: '#1D2127', dock: '#1A1E24', water: '#4CC9F0', led: '#00E5FF' },
    copper_atelier: { body: '#B86B43', chrome: '#D9A760', grip: '#3A2A22', dock: '#2A2522', water: '#5AC8FA', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.010 * S;
  const baseH = 0.034 * S;
  const baseTopY = footH + baseH;
  const kettleBotY = baseTopY - 0.005 * S;
  const bodyH = kettleHeight * S;
  const lidHingeY = kettleBotY + bodyH;
  const rBodyBot = 0.102 * S;
  const rBodyBelly = 0.110 * S;
  const rBodyTop = 0.084 * S;
  const rBaseDock = rBodyBot + 0.014 * S;
  const rLid = rBodyTop - 0.002 * S;
  const lidHingeZ = -(rBodyTop - 0.006 * S);
  const lidDomeH = 0.036 * S;
  const knobH = 0.024 * S;
  const rKnob = 0.022 * S;
  const rGauge = 0.030 * S;
  const spoutBaseY = lidHingeY - 0.044 * S;
  const spoutTipY = lidHingeY + 0.008 * S;
  const spoutTipZ = rBodyTop + 0.056 * S;
  const handleTopY = lidHingeY - 0.026 * S;
  const handleBotY = kettleBotY + 0.054 * S;
  const leverY = kettleBotY + 0.026 * S;
  const leverZ = -(rBodyBot + 0.004 * S);
  const innerFloorY = kettleBotY + 0.024 * S;
  const waterLevelY = kettleBotY + bodyH * 0.62;

  const L = strictLayout({
    S, footH, baseH, baseTopY, kettleBotY, bodyH, lidHingeY,
    rBodyBot, rBodyBelly, rBodyTop, rBaseDock, rLid, lidHingeZ,
    lidDomeH, knobH, rKnob, rGauge, spoutBaseY, spoutTipY, spoutTipZ,
    handleTopY, handleBotY, leverY, leverZ, innerFloorY, waterLevelY,
    hasTempGauge
  });

  const matBody = makeMat('mat_kettle_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.56 : 0.34,
    metalness: colorway === 'copper_atelier' ? 0.44 : 0.10,
    hdrMetalness: colorway === 'copper_atelier' ? 0.78 : 0.22,
    clearcoat: colorway === 'matte_obsidian' ? 0.08 : 0.32,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_kettle_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matInnerSteel = makeMat('mat_kettle_inner', 'metal_hardware', {
    color: '#A8B3BE',
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_kettle_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matDock = makeMat('mat_kettle_dock', 'secondary_trim', {
    color: pal.dock,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_kettle_glass', 'glass_clear', {
    color: '#DDF4FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matWater = makeMat('mat_kettle_water', 'emissive_core', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.08,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.06,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_kettle_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kettle_body) {
      matByName.mat_kettle_body.color.set(p.body);
      setBasePbr(matByName.mat_kettle_body, {
        roughness: applied.colorway === 'matte_obsidian' ? 0.56 : 0.34,
        metalness: applied.colorway === 'copper_atelier' ? 0.44 : 0.10,
        hdrMetalness: applied.colorway === 'copper_atelier' ? 0.78 : 0.22
      });
    }
    if (matByName.mat_kettle_chrome) matByName.mat_kettle_chrome.color.set(p.chrome);
    if (matByName.mat_kettle_grip) matByName.mat_kettle_grip.color.set(p.grip);
    if (matByName.mat_kettle_dock) matByName.mat_kettle_dock.color.set(p.dock);
    if (matByName.mat_kettle_water) {
      matByName.mat_kettle_water.color.set(p.water);
      setDayEmissive(matByName.mat_kettle_water, p.water, 0.06);
      setNightEmissive(matByName.mat_kettle_water, gHex, 0.55);
    }
    if (matByName.mat_kettle_led) {
      matByName.mat_kettle_led.color.set(gHex);
      setDayEmissive(matByName.mat_kettle_led, gHex, 0.16);
      setNightEmissive(matByName.mat_kettle_led, gHex, 1.45);
    }
  });

  // 1. 360-Degree Power Base Dock & Rubber Feet
  const dockGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBaseDock * 0.94, L.footH],
    [L.rBaseDock, L.footH + 0.006 * S],
    [L.rBaseDock, L.footH + L.baseH * 0.62],
    [L.rBaseDock - 0.007 * S, L.baseTopY],
    [L.rBodyBot + 0.002 * S, L.baseTopY],
    [L.rBodyBot - 0.004 * S, L.baseTopY - 0.008 * S],
    [0, L.baseTopY - 0.008 * S]
  ], 32);
  const dockMesh = markNamedPart(makeMesh('kettle_power_dock', dockGeo, matDock));
  animGroup.add(dockMesh);
  dockGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.017 * S, L.footH * 0.65],
    [0.014 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`dock_foot_${i + 1}`, footGeo, matGrip);
    foot.position.set(Math.cos(ang) * (L.rBaseDock * 0.74), 0, Math.sin(ang) * (L.rBaseDock * 0.74));
    animGroup.add(foot);
  }
  footGeo.dispose();

  const dockRingGeo = new THREE.TorusGeometry(L.rBaseDock + 0.002 * S, 0.0042 * S, 8, 36);
  const dockRing = makeMesh('dock_chrome_ring', dockRingGeo, matChrome);
  dockRing.rotation.x = Math.PI / 2;
  dockRing.position.set(0, L.footH + L.baseH * 0.58, 0);
  animGroup.add(dockRing);
  dockRingGeo.dispose();

  const dockLedGeo = new THREE.TorusGeometry(L.rBaseDock - 0.001 * S, 0.0028 * S, 8, 36);
  const dockLed = markNamedPart(makeMesh('dock_led_ring', dockLedGeo, matLed, false));
  dockLed.rotation.x = Math.PI / 2;
  dockLed.position.set(0, L.footH + L.baseH * 0.28, 0);
  animGroup.add(dockLed);
  dockLedGeo.dispose();

  // Rear Power Cord Grommet & Coiled Cord Tail
  const grommetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const grommet = makeMesh('dock_cord_grommet', grommetGeo, matGrip);
  grommet.position.set(0, L.footH + L.baseH * 0.36, -(L.rBaseDock + 0.004 * S));
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.footH + L.baseH * 0.34, -(L.rBaseDock + 0.006 * S)],
    [0.014 * S, 0.012 * S, -(L.rBaseDock + 0.036 * S)],
    [0.052 * S, 0.009 * S, -(L.rBaseDock + 0.044 * S)],
    [0.088 * S, 0.009 * S, -(L.rBaseDock + 0.018 * S)]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 16, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('dock_power_cord', cordGeo, matGrip));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.5));
  const plugMesh = makeMesh('dock_cord_plug', plugGeo, matGrip);
  plugMesh.position.set(0.092 * S, 0.009 * S, -(L.rBaseDock + 0.012 * S));
  plugMesh.rotation.y = 0.65;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // 2. Main Hollow Enameled Kettle Body (Watertight Double-Walled Lathe)
  const bodyGeo = makeLatheProfile([
    [0, L.kettleBotY],
    [L.rBodyBot * 0.92, L.kettleBotY],
    [L.rBodyBot, L.kettleBotY + 0.012 * S],
    [L.rBodyBelly, L.kettleBotY + L.bodyH * 0.28],
    [L.rBodyBelly * 0.96, L.kettleBotY + L.bodyH * 0.56],
    [L.rBodyTop + 0.008 * S, L.kettleBotY + L.bodyH * 0.86],
    [L.rBodyTop, L.lidHingeY - 0.006 * S],
    [L.rBodyTop + 0.003 * S, L.lidHingeY],
    [L.rBodyTop - 0.007 * S, L.lidHingeY],
    [L.rBodyTop - 0.010 * S, L.lidHingeY - 0.012 * S],
    [L.rBodyBelly - 0.016 * S, L.kettleBotY + L.bodyH * 0.30],
    [L.rBodyBot - 0.014 * S, L.innerFloorY],
    [0, L.innerFloorY]
  ], 36);
  const bodyMesh = markNamedPart(makeMesh('kettle_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Stepped Chrome Bottom Skirt & Upper Rim Collar
  const botSkirtGeo = makeLatheProfile([
    [0, L.kettleBotY],
    [L.rBodyBot + 0.005 * S, L.kettleBotY + 0.004 * S],
    [L.rBodyBot + 0.007 * S, L.kettleBotY + 0.022 * S],
    [L.rBodyBot + 0.002 * S, L.kettleBotY + 0.028 * S],
    [L.rBodyBot - 0.006 * S, L.kettleBotY + 0.026 * S],
    [L.rBodyBot - 0.006 * S, L.kettleBotY + 0.004 * S],
    [0, L.kettleBotY]
  ], 32);
  const botSkirt = markNamedPart(makeMesh('kettle_bottom_skirt', botSkirtGeo, matChrome));
  animGroup.add(botSkirt);
  botSkirtGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [L.rBodyTop - 0.006 * S, L.lidHingeY - 0.018 * S],
    [L.rBodyTop + 0.006 * S, L.lidHingeY - 0.018 * S],
    [L.rBodyTop + 0.007 * S, L.lidHingeY - 0.002 * S],
    [L.rBodyTop - 0.005 * S, L.lidHingeY + 0.002 * S],
    [L.rBodyTop - 0.007 * S, L.lidHingeY - 0.006 * S]
  ], 32);
  const topCollar = markNamedPart(makeMesh('kettle_top_collar', topCollarGeo, matChrome));
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  // Interior Heating Plate & Water Surface (Visible when lid opens)
  const plateGeo = new THREE.CylinderGeometry(L.rBodyBot * 0.72, L.rBodyBot * 0.74, 0.008 * S, 24);
  const innerPlate = makeMesh('kettle_inner_plate', plateGeo, matInnerSteel, false);
  innerPlate.position.set(0, L.innerFloorY + 0.004 * S, 0);
  animGroup.add(innerPlate);
  plateGeo.dispose();

  const innerWaterGeo = new THREE.CylinderGeometry(L.rBodyBelly * 0.80, L.rBodyBot * 0.84, 0.010 * S, 24);
  const innerWater = makeMesh('kettle_inner_water', innerWaterGeo, matWater, false);
  innerWater.position.set(0, L.waterLevelY, 0);
  animGroup.add(innerWater);
  innerWaterGeo.dispose();

  // 3. Sculpted Front Pouring Spout (+Z)
  const spoutProfile = [
    [0.0, 0.82],
    [0.62, 0.65],
    [0.86, 0.15],
    [0.72, -0.58],
    [0.34, -0.94],
    [0.0, -1.0],
    [-0.34, -0.94],
    [-0.72, -0.58],
    [-0.86, 0.15],
    [-0.62, 0.65]
  ];
  const spoutPath = [
    [0, L.spoutBaseY - 0.010 * S, L.rBodyTop * 0.68],
    [0, L.spoutBaseY + 0.008 * S, L.rBodyTop + 0.010 * S],
    [0, L.spoutTipY - 0.012 * S, L.spoutTipZ - 0.018 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeLoftSurface(spoutPath, [
    { t: 0.0, profile: spoutProfile, scaleX: 0.030 * S, scaleY: 0.036 * S },
    { t: 0.35, profile: spoutProfile, scaleX: 0.024 * S, scaleY: 0.030 * S },
    { t: 0.75, profile: spoutProfile, scaleX: 0.017 * S, scaleY: 0.022 * S },
    { t: 1.0, profile: spoutProfile, scaleX: 0.012 * S, scaleY: 0.015 * S }
  ], { tubularSeg: 14, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
  const spoutMesh = markNamedPart(makeMesh('kettle_spout', spoutGeo, matChrome));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutThroatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  const spoutThroat = makeMesh('kettle_spout_filter', spoutThroatGeo, matGrip, false);
  spoutThroat.position.set(0, L.spoutTipY - 0.003 * S, L.spoutTipZ - 0.006 * S);
  spoutThroat.rotation.x = -0.35;
  animGroup.add(spoutThroat);
  spoutThroatGeo.dispose();

  // 4. Sculpted Ergonomic Rear Handle (-Z)
  const hMountTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.040 * S, 0.007 * S, 1, 2.6));
  const hMountTop = makeMesh('kettle_handle_top_mount', hMountTopGeo, matChrome);
  hMountTop.position.set(0, L.handleTopY, -(L.rBodyTop + 0.008 * S));
  animGroup.add(hMountTop);
  hMountTopGeo.dispose();

  const hMountBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.044 * S, 0.007 * S, 1, 2.6));
  const hMountBot = makeMesh('kettle_handle_bot_mount', hMountBotGeo, matChrome);
  hMountBot.position.set(0, L.handleBotY, -(L.rBodyBelly + 0.006 * S));
  animGroup.add(hMountBot);
  hMountBotGeo.dispose();

  const handlePts = [
    [0, L.handleTopY, -(L.rBodyTop + 0.014 * S)],
    [0, L.handleTopY + 0.004 * S, -(L.rBodyBelly + 0.052 * S)],
    [0, (L.handleTopY + L.handleBotY) * 0.56, -(L.rBodyBelly + 0.068 * S)],
    [0, L.handleBotY + 0.018 * S, -(L.rBodyBelly + 0.056 * S)],
    [0, L.handleBotY, -(L.rBodyBelly + 0.014 * S)]
  ];
  const handleRadii = [0.012 * S, 0.015 * S, 0.016 * S, 0.014 * S, 0.012 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 20, 12, {
    profile: 'strap', aspect: 0.72, normalHint: [0, 0, -1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('kettle_handle_arm', handleGeo, matGrip));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const spinePts = [
    [0, L.handleTopY + 0.003 * S, -(L.rBodyBelly + 0.050 * S)],
    [0, (L.handleTopY + L.handleBotY) * 0.56, -(L.rBodyBelly + 0.075 * S)],
    [0, L.handleBotY + 0.016 * S, -(L.rBodyBelly + 0.056 * S)]
  ];
  const spineGeo = makeTaperedTube(spinePts, [0.004 * S, 0.006 * S, 0.004 * S], 14, 8, {
    profile: 'd_trim', aspect: 0.65, normalHint: [0, 0, -1], capEnds: true
  });
  const spineMesh = makeMesh('kettle_handle_chrome_inlay', spineGeo, matChrome);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 5. Interactive Power Boil Switch Lever (lever_pivot on Rear Lower Body)
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const switchBezel = makeMesh('kettle_switch_bezel', switchBezelGeo, matChrome);
  switchBezel.position.set(0, L.leverY, L.leverZ + 0.004 * S);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ - 0.004 * S], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', {
    rot: [nightMode ? 0.24 : -0.18, 0, 0]
  });

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.011 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  const leverMesh = markNamedPart(makeMesh('kettle_power_lever', leverGeo, matGrip));
  leverMesh.position.set(0, 0, -0.012 * S);
  leverOffset.add(leverMesh);
  leverGeo.dispose();

  const leverLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.2));
  const leverLed = markNamedPart(makeMesh('kettle_power_led', leverLedGeo, matLed, false));
  leverLed.position.set(0, 0.004 * S, -0.018 * S);
  leverOffset.add(leverLed);
  leverLedGeo.dispose();

  // 6. Recessed Water-Level Sight Window (+X Side)
  const winH = L.bodyH * 0.54;
  const winW = 0.036 * S;
  const winD = 0.024 * S;
  const winCenterY = L.kettleBotY + L.bodyH * 0.50;
  const winCenterX = L.rBodyBelly - 0.008 * S;

  const winFrameGeo = makeRecessedPanel(winD, winH, winW, 0.006 * S, 0.012 * S, 0.004 * S, { upAxis: '+x' });
  const winFrame = markNamedPart(makeMesh('kettle_window_frame', winFrameGeo, matChrome));
  winFrame.position.set(winCenterX, winCenterY, 0);
  animGroup.add(winFrame);
  winFrameGeo.dispose();

  const winWaterH = winH * 0.58;
  const winWaterGeo = makeRoundedBox(0.008 * S, winWaterH, winW - 0.014 * S, 0.002 * S, 1, 2.2);
  const winWater = makeMesh('kettle_window_water', winWaterGeo, matWater, false);
  winWater.position.set(winCenterX + 0.002 * S, winCenterY - (winH - winWaterH) * 0.5 + 0.006 * S, 0);
  animGroup.add(winWater);
  winWaterGeo.dispose();

  const winGlassGeo = makeRoundedBox(0.004 * S, winH - 0.012 * S, winW - 0.012 * S, 0.0015 * S, 1, 2.0);
  const winGlass = markNamedPart(makeMesh('kettle_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(winCenterX + winD * 0.5 - 0.003 * S, winCenterY, 0);
  animGroup.add(winGlass);
  winGlassGeo.dispose();

  const matWaterScaleDecal = makeCanvasDecal('mat_water_gauge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.fillStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    const marks = [
      { y: h * 0.16, label: 'MAX' },
      { y: h * 0.40, label: '1.5L' },
      { y: h * 0.64, label: '1.0L' },
      { y: h * 0.86, label: '0.5L' }
    ];
    for (const m of marks) {
      ctx2d.beginPath();
      ctx2d.moveTo(10, m.y);
      ctx2d.lineTo(44, m.y);
      ctx2d.stroke();
      ctx2d.fillText(m.label, 52, m.y + 9, w - 60);
    }
  }, { width: 128, height: 256, roughness: 0.25, metalness: 0.15 });
  mountSurfaceDecal('kettle_water_gauge_decal', winGlass, matWaterScaleDecal, [winW * 0.72, winH * 0.82], {
    face: '+x',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 7. Optional Analog Temperature Gauge (+Z Front Cheek) & Cord Collar (Structure Knob)
  if (L.hasTempGauge) {
    const gaugeY = L.kettleBotY + L.bodyH * 0.46;
    const gaugeZ = L.rBodyBelly - 0.002 * S;

    const gaugeBezelGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rGauge * 0.94, -0.012 * S],
      [L.rGauge, 0.004 * S],
      [L.rGauge * 0.96, 0.014 * S],
      [L.rGauge * 0.84, 0.014 * S],
      [L.rGauge * 0.82, 0.008 * S],
      [0, 0.008 * S]
    ], 24);
    const gaugeBezel = markNamedPart(makeMesh('kettle_gauge_housing', gaugeBezelGeo, matChrome));
    gaugeBezel.rotation.x = Math.PI / 2;
    gaugeBezel.position.set(0, gaugeY, gaugeZ);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const gaugeFaceGeo = new THREE.CylinderGeometry(L.rGauge * 0.82, L.rGauge * 0.82, 0.006 * S, 24);
    const gaugeFace = makeMesh('kettle_gauge_face', gaugeFaceGeo, matBody, false);
    gaugeFace.rotation.x = Math.PI / 2;
    gaugeFace.position.set(0, gaugeY, gaugeZ + 0.008 * S);
    animGroup.add(gaugeFace);
    gaugeFaceGeo.dispose();

    const matTempDialDecal = makeCanvasDecal('mat_temp_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#FAF6EE';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B303A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();

      // Boiling red arc
      ctx2d.strokeStyle = '#D9383A';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, -0.45, 0.42);
      ctx2d.stroke();

      // Tick marks
      ctx2d.strokeStyle = '#2B303A';
      ctx2d.lineWidth = 5;
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
        ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#2B303A';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('100°C', cx, cy + rad * 0.54, w * 0.55);

      // Indicator needle
      const needleAng = nightMode ? 0.25 : -1.15;
      ctx2d.strokeStyle = '#D9383A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.68, cy + Math.sin(needleAng) * rad * 0.68);
      ctx2d.stroke();

      ctx2d.fillStyle = '#2B303A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10 });
    const dialDiam = L.rGauge * 1.48;
    mountSurfaceDecal('kettle_temp_dial_decal', gaugeFace, matTempDialDecal, [dialDiam, dialDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge * 0.82, L.rGauge * 0.82, 0.003 * S, 24);
    const gaugeGlass = makeMesh('kettle_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.rotation.x = Math.PI / 2;
    gaugeGlass.position.set(0, gaugeY, gaugeZ + 0.014 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    const cordCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4));
    const cordCollar = makeMesh('dock_cord_collar', cordCollarGeo, matChrome);
    cordCollar.position.set(0, L.footH + L.baseH * 0.72, -(L.rBaseDock - 0.002 * S));
    animGroup.add(cordCollar);
    cordCollarGeo.dispose();
  }

  // 8. Rear-Left (-X) Brand Emblem Plate (Back-3/4 Polish)
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.068 * S, 0.004 * S, 1, 2.5));
  const badgePlate = makeMesh('kettle_brand_plate', badgePlateGeo, matChrome);
  badgePlate.position.set(-(L.rBodyBelly - 0.002 * S), L.kettleBotY + L.bodyH * 0.48, 0);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_brand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FAF6EE';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOILPRO', w * 0.5, h * 0.50, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('1.7L · 2200W', w * 0.5, h * 0.78, w - 32);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.30 });
  mountSurfaceDecal('kettle_brand_decal', badgePlate, matBrandDecal, [0.056 * S, 0.026 * S], {
    face: '-x',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 9. Hinged Flip-Top Lid (lid_pivot at Upper-Rear Rim)
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 14);
  const hingeBarrel = makeMesh('lid_hinge_knuckle', hingeBarrelGeo, matChrome);
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, L.lidHingeY, L.lidHingeZ - 0.004 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.45, 0, 0]
  });

  const lidCenterZ = -L.lidHingeZ;

  const lidDomeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rLid * 0.88, -0.004 * S],
    [L.rLid * 0.96, 0.002 * S],
    [L.rLid, 0.008 * S],
    [L.rLid * 0.82, L.lidDomeH * 0.62],
    [L.rLid * 0.46, L.lidDomeH * 0.94],
    [0, L.lidDomeH]
  ], 32);
  const lidDome = markNamedPart(makeMesh('kettle_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLid + 0.001 * S, 0.0045 * S, 8, 32);
  const lidRim = makeMesh('kettle_lid_rim', lidRimGeo, matChrome);
  lidRim.rotation.x = Math.PI / 2;
  lidRim.position.set(0, 0.005 * S, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, L.lidDomeH - 0.004 * S],
    [L.rKnob * 0.56, L.lidDomeH - 0.004 * S],
    [L.rKnob * 0.48, L.lidDomeH + L.knobH * 0.36],
    [L.rKnob, L.lidDomeH + L.knobH * 0.68],
    [L.rKnob * 0.92, L.lidDomeH + L.knobH],
    [0, L.lidDomeH + L.knobH + 0.003 * S]
  ], 20);
  const lidKnob = markNamedPart(makeMesh('kettle_lid_knob', knobGeo, matChrome));
  lidKnob.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidKnob);
  knobGeo.dispose();

  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.64, L.rKnob * 0.68, 0.004 * S, 18);
  const knobCap = makeMesh('kettle_lid_knob_cap', knobCapGeo, matGrip);
  knobCap.position.set(0, L.lidDomeH + L.knobH + 0.003 * S, lidCenterZ);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.4));
  const releaseBtn = makeMesh('kettle_lid_release_btn', releaseBtnGeo, matChrome);
  releaseBtn.position.set(0, 0.012 * S, 0.014 * S);
  lidOffset.add(releaseBtn);
  releaseBtnGeo.dispose();

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.kettleBotY + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH + 0.005 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_spout_tip', animGroup, [0, L.spoutTipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_kettle_body',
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