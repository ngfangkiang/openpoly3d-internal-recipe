// Asset: led_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'led_lantern',
  name: 'Portable LED Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'portable_prop', 'customizable_colorway'],
  sceneTags: ['lighting', 'lantern', 'led', 'camping', 'outdoor', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor for hanging hooks or small lightweight attachments',
    interior_socket: 'Center of the LED emitter core for warm/cool light VFX or halo particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'rescue_amber', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    cageBars: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasSolarCap: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Expedition Lantern',
      values: { colorway: 'ranger_olive', accentColor: '', lanternHeight: 0.36, cageBars: 4, hasSolarCap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Camp Lantern',
      values: { colorway: 'midnight_slate', accentColor: '', lanternHeight: 0.26, cageBars: 0, hasSolarCap: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Rescue Beacon',
      values: { colorway: 'rescue_amber', accentColor: '', lanternHeight: 0.44, cageBars: 6, hasSolarCap: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Warm Night Camp Glow',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', lanternHeight: 0.38, cageBars: 4, hasSolarCap: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Studio Lantern',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', lanternHeight: 0.32, cageBars: 0, hasSolarCap: true, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_oil_lantern',
    'portable_solar_charger',
    'camping_gas_stove',
    'insulated_thermos_flask'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'rescue_amber', 'midnight_slate'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.26, 0.44, 0.36);
  const cageBarsRaw = clampInt(options.cageBars, 0, 6, 4);
  const cageBars = cageBarsRaw <= 1 ? 0 : (cageBarsRaw <= 4 ? 4 : 6);
  const hasSolarCap = options.hasSolarCap !== undefined ? Boolean(options.hasSolarCap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, cageBars, hasSolarCap, nightMode, scale: scaleVal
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
    ranger_olive:   { body: '#3B6E4C', rubber: '#2C3138', metal: '#C8B07A', darkMetal: '#373E47', glass: '#E6F4FA', led: '#FFAE42', status: '#4ADE80' },
    rescue_amber:   { body: '#D96B27', rubber: '#282C33', metal: '#B8C4D0', darkMetal: '#333A44', glass: '#EAF6FF', led: '#FFF2CC', status: '#FF5252' },
    midnight_slate: { body: '#3E4C5E', rubber: '#23272E', metal: '#D4A24C', darkMetal: '#2F3640', glass: '#DDF2FF', led: '#FFE0A3', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.014 * S;
  const baseH = totalH * 0.30;
  const capH = totalH * 0.18;
  const globeH = totalH - footH - baseH - capH;
  const rBase = 0.092 * S;
  const rBumper = rBase + 0.008 * S;
  const rGlobe = 0.072 * S;
  const rCap = 0.088 * S;
  const rCore = 0.020 * S;
  const yBaseBot = footH * 0.72;
  const yBaseTop = yBaseBot + baseH;
  const yGlobeBot = yBaseTop - 0.010 * S;
  const yGlobeTop = yBaseTop + globeH + 0.010 * S;
  const yGlobeMid = (yGlobeBot + yGlobeTop) * 0.5;
  const yCapBot = yBaseTop + globeH;
  const yCapTop = yCapBot + capH;
  const handleHingeY = yCapBot + capH * 0.42;
  const bailH = 0.115 * S;
  const consoleW = 0.086 * S;
  const consoleH = baseH * 0.68;
  const consoleD = 0.022 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, capH, globeH,
    rBase, rBumper, rGlobe, rCap, rCore,
    yBaseBot, yBaseTop, yGlobeBot, yGlobeTop, yGlobeMid,
    yCapBot, yCapTop, handleHingeY, bailH,
    consoleW, consoleH, consoleD,
    cageBars, hasSolarCap: hasSolarCap ? 1 : 0
  });

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_lantern_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_lantern_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_lantern_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLedCore = makeMat('mat_lantern_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.06,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_lantern_status_led', 'emissive_core', {
    color: pal.status,
    roughness: 0.14,
    metalness: 0.05,
    emissive: pal.status,
    emissiveIntensity: nightMode ? 1.35 : 0.25,
    dayEmissive: pal.status,
    dayEmissiveIntensity: 0.25,
    nightEmissive: pal.status,
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_rubber) matByName.mat_lantern_rubber.color.set(p.rubber);
    if (matByName.mat_lantern_metal) matByName.mat_lantern_metal.color.set(p.metal);
    if (matByName.mat_lantern_dark_metal) matByName.mat_lantern_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_led_core) {
      matByName.mat_lantern_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_lantern_led_core, lHex, 0.22);
      setNightEmissive(matByName.mat_lantern_led_core, lHex, 1.65);
    }
    if (matByName.mat_lantern_status_led) {
      matByName.mat_lantern_status_led.color.set(p.status);
      setDayEmissive(matByName.mat_lantern_status_led, p.status, 0.25);
      setNightEmissive(matByName.mat_lantern_status_led, p.status, 1.35);
    }
  });

  // 1. Rubber Feet & Shock Bumper
  const footGeo = makeRoundedBox(0.032 * S, L.footH, 0.032 * S, 0.006 * S, 2, 2.3);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`lantern_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.72), L.footH * 0.5, Math.sin(ang) * (L.rBase * 0.72));
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, L.yBaseBot],
    [L.rBumper * 0.90, L.yBaseBot],
    [L.rBumper, L.yBaseBot + 0.008 * S],
    [L.rBumper, L.yBaseBot + L.baseH * 0.24],
    [L.rBase * 0.96, L.yBaseBot + L.baseH * 0.30],
    [0, L.yBaseBot + L.baseH * 0.30]
  ], 28);
  const bumperMesh = markNamedPart(makeMesh('lantern_base_bumper', bumperGeo, matRubber));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // 2. Sculpted Battery Base Housing & Metallic Collar
  const baseGeo = makeLatheProfile([
    [0, L.yBaseBot + 0.004 * S],
    [L.rBase * 0.94, L.yBaseBot + 0.004 * S],
    [L.rBase, L.yBaseBot + L.baseH * 0.26],
    [L.rBase * 0.98, L.yBaseBot + L.baseH * 0.84],
    [L.rBase * 0.88, L.yBaseTop],
    [0, L.yBaseTop]
  ], 28);
  const baseMesh = markNamedPart(makeMesh('lantern_base_housing', baseGeo, matBody));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yBaseTop - 0.008 * S],
    [L.rBase * 0.92, L.yBaseTop - 0.008 * S],
    [L.rBase * 0.93, L.yBaseTop + 0.006 * S],
    [L.rGlobe + 0.007 * S, L.yBaseTop + 0.014 * S],
    [L.rGlobe - 0.004 * S, L.yBaseTop + 0.008 * S],
    [0, L.yBaseTop + 0.008 * S]
  ], 28));
  const baseCollar = markNamedPart(makeMesh('lantern_base_collar', baseCollarGeo, matMetal));
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // 3. Front Control Console (+Z): Recessed Panel, Dimmer Dial, Power Button & Battery Gauge
  const consoleY = L.yBaseBot + L.baseH * 0.56;
  const consoleZ = L.rBase - 0.005 * S;
  const consoleGeo = makeRecessedPanel(L.consoleW, L.consoleH, L.consoleD, 0.008 * S, 0.007 * S, 0.004 * S, { face: '+z' });
  const frontConsole = markNamedPart(makeMesh('lantern_front_console', consoleGeo, matDarkMetal));
  frontConsole.position.set(0, consoleY, consoleZ);
  animGroup.add(frontConsole);
  consoleGeo.dispose();

  const gaugePlateGeo = makeRoundedBox(L.consoleW * 0.76, L.consoleH * 0.34, 0.008 * S, 0.002 * S, 1, 2.6);
  const gaugePlate = makeMesh('lantern_gauge_plate', gaugePlateGeo, matRubber);
  gaugePlate.position.set(0, consoleY + L.consoleH * 0.21, consoleZ + L.consoleD * 0.28);
  animGroup.add(gaugePlate);
  gaugePlateGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_lantern_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4858';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const barColors = ['#4ADE80', '#4ADE80', '#4ADE80', '#FACC15'];
    for (let b = 0; b < 4; b++) {
      ctx2d.fillStyle = barColors[b];
      ctx2d.fillRect(18 + b * 28, 22, 20, 38);
    }
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('800 LM', w - 16, h * 0.52, 108);
  }, {
    width: 256,
    height: 96,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    dayEmissive: '#38BDF8',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#38BDF8',
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('lantern_front_gauge_decal', gaugePlate, matGaugeDecal, [L.consoleW * 0.70, L.consoleH * 0.28], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rKnob = 0.015 * S;
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rKnob, 0],
    [rKnob, 0.009 * S],
    [rKnob * 0.82, 0.013 * S],
    [0, 0.013 * S]
  ], 18));
  const dimmerKnob = markNamedPart(makeMesh('lantern_dimmer_knob', dialGeo, matMetal));
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(-L.consoleW * 0.17, consoleY - L.consoleH * 0.18, consoleZ + L.consoleD * 0.22);
  animGroup.add(dimmerKnob);
  dialGeo.dispose();

  const powerBtnGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.010 * S, 0.004 * S, 2, 2.2);
  const powerBtn = makeMesh('lantern_power_btn', powerBtnGeo, matBody);
  powerBtn.position.set(L.consoleW * 0.19, consoleY - L.consoleH * 0.18, consoleZ + L.consoleD * 0.32);
  animGroup.add(powerBtn);
  powerBtnGeo.dispose();

  const statusLed = makeMesh('lantern_status_led', new THREE.SphereGeometry(0.0045 * S, 8, 6), matStatus, false);
  statusLed.position.set(L.consoleW * 0.19, consoleY - L.consoleH * 0.02, consoleZ + L.consoleD * 0.38);
  animGroup.add(statusLed);

  // 4. Rear Detail (-Z): USB-C Weather Port Bay, Flap & Spec Nameplate
  const rearBayGeo = makeRecessedPanel(0.056 * S, 0.030 * S, 0.016 * S, 0.005 * S, 0.006 * S, 0.003 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('lantern_rear_port_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(0, L.yBaseBot + L.baseH * 0.68, -(L.rBase - 0.005 * S));
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearFlapGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const rearFlap = makeMesh('lantern_rear_port_flap', rearFlapGeo, matRubber);
  rearFlap.position.set(0, L.yBaseBot + L.baseH * 0.68, -(L.rBase + 0.004 * S));
  animGroup.add(rearFlap);
  rearFlapGeo.dispose();

  const rearPlateGeo = makeRoundedBox(0.062 * S, 0.024 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const rearPlate = makeMesh('lantern_rear_plate', rearPlateGeo, matDarkMetal);
  rearPlate.position.set(0, L.yBaseBot + L.baseH * 0.36, -(L.rBase - 0.002 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_lantern_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IPX6 · 5V USB-C · LED', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 80, roughness: 0.38, metalness: 0.30, transparent: false });
  mountSurfaceDecal('lantern_rear_spec_decal', rearPlate, matSpecDecal, [0.056 * S, 0.018 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Internal Reflectors & Energy Core Pivot (COB LED Emitter Column)
  const reflBotGeo = makeLatheProfile([
    [0, L.yBaseTop + 0.002 * S],
    [L.rGlobe * 0.84, L.yBaseTop + 0.002 * S],
    [L.rCore * 1.15, L.yBaseTop + 0.024 * S],
    [0, L.yBaseTop + 0.024 * S]
  ], 24);
  const reflBot = makeMesh('lantern_reflector_bot', reflBotGeo, matMetal);
  animGroup.add(reflBot);
  reflBotGeo.dispose();

  const reflTopGeo = makeLatheProfile([
    [0, L.yCapBot - 0.024 * S],
    [L.rCore * 1.15, L.yCapBot - 0.024 * S],
    [L.rGlobe * 0.84, L.yCapBot - 0.002 * S],
    [0, L.yCapBot - 0.002 * S]
  ], 24);
  const reflTop = makeMesh('lantern_reflector_top', reflTopGeo, matMetal);
  animGroup.add(reflTop);
  reflTopGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.yGlobeMid, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreH = Math.max(0.05 * S, L.globeH - 0.024 * S);
  const heatsinkGeo = makeLatheProfile([
    [0, -coreH * 0.52],
    [L.rCore * 0.82, -coreH * 0.52],
    [L.rCore * 0.74, 0],
    [L.rCore * 0.82, coreH * 0.52],
    [0, coreH * 0.52]
  ], 16);
  const heatsinkMesh = markNamedPart(makeMesh('lantern_heatsink_core', heatsinkGeo, matDarkMetal));
  corePivot.add(heatsinkMesh);
  heatsinkGeo.dispose();

  const cobGeo = makeRoundedBox(0.011 * S, coreH * 0.78, 0.008 * S, 0.0025 * S, 1, 2.4);
  for (let c = 0; c < 4; c++) {
    const ang = c * Math.PI * 0.5 + Math.PI * 0.25;
    const cobBar = makeMesh(`lantern_cob_bar_${c + 1}`, cobGeo, matLedCore, false);
    cobBar.position.set(Math.sin(ang) * (L.rCore * 0.80), 0, Math.cos(ang) * (L.rCore * 0.80));
    cobBar.rotation.y = ang;
    corePivot.add(cobBar);
  }
  cobGeo.dispose();

  // 6. Translucent Polycarbonate Globe
  const globeGeo = makeLatheProfile([
    [0, L.yGlobeBot],
    [L.rGlobe * 0.94, L.yGlobeBot],
    [L.rGlobe * 1.03, L.yGlobeMid],
    [L.rGlobe * 0.94, L.yGlobeTop],
    [0, L.yGlobeTop]
  ], 28);
  const globeMesh = markNamedPart(makeMesh('lantern_globe_glass', globeGeo, matGlass, false));
  animGroup.add(globeMesh);
  globeGeo.dispose();

  // 7. Protective Metal Guard Cage (Structure Knob: 0 / 4 / 6 bars)
  if (L.cageBars > 0) {
    const rCage = L.rGlobe + 0.015 * S;
    const barPts = [
      [0, L.yBaseTop - 0.002 * S, rCage * 0.88],
      [0, L.yBaseTop + L.globeH * 0.22, rCage],
      [0, L.yGlobeMid, rCage * 1.04],
      [0, L.yCapBot - L.globeH * 0.22, rCage],
      [0, L.yCapBot + 0.002 * S, rCage * 0.88]
    ];
    const barGeo = makeTaperedTube(barPts, 0.0042 * S, 14, 8, { profile: 'round' });
    for (let i = 0; i < L.cageBars; i++) {
      const ang = (i / L.cageBars) * Math.PI * 2 + Math.PI / L.cageBars;
      const bar = makeMesh(`lantern_cage_bar_${i + 1}`, barGeo, matMetal);
      bar.rotation.y = ang;
      animGroup.add(bar);
    }
    barGeo.dispose();

    const ringPts = [];
    const ringSegs = 24;
    for (let r = 0; r < ringSegs; r++) {
      const a = (r / ringSegs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * (rCage * 1.04), L.yGlobeMid, Math.sin(a) * (rCage * 1.04)]);
    }
    const cageRingGeo = makeTaperedTube(ringPts, 0.0036 * S, 28, 8, { closed: true, profile: 'round' });
    const cageRing = markNamedPart(makeMesh('lantern_cage_ring', cageRingGeo, matMetal));
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 8. Upper Cap Crown, Collar & Radial Cooling Vents
  const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yCapBot - 0.012 * S],
    [L.rGlobe + 0.006 * S, L.yCapBot - 0.012 * S],
    [L.rCap * 0.98, L.yCapBot - 0.002 * S],
    [L.rCap * 0.98, L.yCapBot + 0.009 * S],
    [0, L.yCapBot + 0.009 * S]
  ], 28));
  const capCollar = markNamedPart(makeMesh('lantern_cap_collar', capCollarGeo, matMetal));
  animGroup.add(capCollar);
  capCollarGeo.dispose();

  const capCrownGeo = makeLatheProfile([
    [0, L.yCapBot + 0.004 * S],
    [L.rCap * 1.02, L.yCapBot + 0.004 * S],
    [L.rCap * 1.04, L.yCapBot + L.capH * 0.24],
    [L.rCap * 0.92, L.yCapBot + L.capH * 0.72],
    [L.rCap * 0.70, L.yCapTop],
    [0, L.yCapTop]
  ], 28);
  const capCrown = markNamedPart(makeMesh('lantern_cap_crown', capCrownGeo, matBody));
  animGroup.add(capCrown);
  capCrownGeo.dispose();

  const ventGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.024 * S, 0.0025 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const ang = v * Math.PI * 0.5 + Math.PI * 0.25;
    const vent = makeMesh(`lantern_vent_rib_${v + 1}`, ventGeo, matDarkMetal);
    vent.position.set(
      Math.sin(ang) * (L.rCap * 0.78),
      L.yCapBot + L.capH * 0.68,
      Math.cos(ang) * (L.rCap * 0.78)
    );
    vent.rotation.y = ang;
    vent.rotation.x = 0.32;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 9. Optional Top Solar Trickle-Charge Cap (Structure Knob)
  if (hasSolarCap) {
    const solarW = L.rCap * 1.02;
    const solarFrameGeo = makeRecessedPanel(solarW, 0.014 * S, solarW, 0.008 * S, 0.005 * S, 0.003 * S, { upAxis: '+y' });
    const solarFrame = markNamedPart(makeMesh('lantern_solar_frame', solarFrameGeo, matRubber));
    solarFrame.position.set(0, L.yCapTop + 0.003 * S, 0);
    animGroup.add(solarFrame);
    solarFrameGeo.dispose();

    const solarPlateGeo = makeRoundedBox(solarW * 0.80, 0.006 * S, solarW * 0.80, 0.0015 * S, 1, 2.6);
    const solarPlate = makeMesh('lantern_solar_plate', solarPlateGeo, matDarkMetal);
    solarPlate.position.set(0, L.yCapTop + 0.006 * S, 0);
    animGroup.add(solarPlate);
    solarPlateGeo.dispose();

    const matSolarDecal = makeCanvasDecal('mat_lantern_solar_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0F2544';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#60A5FA';
      ctx2d.lineWidth = 3;
      for (let g = 1; g < 4; g++) {
        ctx2d.beginPath();
        ctx2d.moveTo((w / 4) * g, 0);
        ctx2d.lineTo((w / 4) * g, h);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(0, (h / 4) * g);
        ctx2d.lineTo(w, (h / 4) * g);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#93C5FD';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 256, height: 256, roughness: 0.14, metalness: 0.25, transparent: false });
    mountSurfaceDecal('lantern_solar_cells_decal', solarPlate, matSolarDecal, [solarW * 0.76, solarW * 0.76], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Side Hinge Lugs & Articulated Carry Bail Handle
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`lantern_hinge_lug_${sideTag}`, lugGeo, matDarkMetal);
    lug.position.set(sgn * (L.rCap * 0.97), L.handleHingeY, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleHingeY, 0], {
    role: 'carry_handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 110] }
  }));

  const bailSpanX = L.rCap * 1.04;
  const bailPts = [
    [-bailSpanX, 0, 0],
    [-bailSpanX * 1.08, L.bailH * 0.56, 0],
    [-bailSpanX * 0.62, L.bailH, 0],
    [0, L.bailH * 1.04, 0],
    [bailSpanX * 0.62, L.bailH, 0],
    [bailSpanX * 1.08, L.bailH * 0.56, 0],
    [bailSpanX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0048 * S, 22, 8, { profile: 'round' });
  const bailWire = markNamedPart(makeMesh('lantern_bail_wire', bailGeo, matMetal));
  handlePivot.add(bailWire);
  bailGeo.dispose();

  const gripPts = [
    [-bailSpanX * 0.44, L.bailH * 1.01, 0],
    [0, L.bailH * 1.04, 0],
    [bailSpanX * 0.44, L.bailH * 1.01, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.0095 * S, 0.0125 * S, 0.0095 * S], 12, 10, { profile: 'round' });
  const bailGrip = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matRubber));
  handlePivot.add(bailGrip);
  gripGeo.dispose();

  // 11. Sockets & Analytical Collider
  const topSocketY = hasSolarCap ? L.yCapTop + 0.012 * S : L.yCapTop;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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