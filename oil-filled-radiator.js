// Asset: oil_filled_radiator | Pack: interior | OpenPoly3D V1.0 Recipe
// Portable electric oil-filled radiator with sculpted thermal fins, recessed thermostat console, cord wrap, swivel casters, and optional drying rack.
export const meta = {
  id: 'oil_filled_radiator',
  name: 'Oil Filled Radiator',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'appliance_heater', 'interactive_thermostat', 'customizable_colorway'],
  sceneTags: ['radiator', 'heater', 'appliance', 'interior', 'home', 'winter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the radiator fin array for heat shimmer VFX or light folded items',
    slot_1: 'Upper warming rail slot for towels or small drying props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_enamel',
      options: ['cream_enamel', 'matte_charcoal', 'retro_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 7,
      max: 11,
      step: 2
    },
    hasDryingRack: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    heatLevel: {
      type: 'number',
      group: 'state',
      default: 0.6,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 9-Fin Cream Radiator',
      values: { colorway: 'cream_enamel', accentColor: '', finCount: 9, hasDryingRack: false, heatLevel: 0.6, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 7-Fin Studio Heater',
      values: { colorway: 'retro_sage', accentColor: '', finCount: 7, hasDryingRack: false, heatLevel: 0.4, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: '11-Fin Pro with Drying Rack',
      values: { colorway: 'matte_charcoal', accentColor: '', finCount: 11, hasDryingRack: true, heatLevel: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Winter Night Warmth',
      values: { colorway: 'cream_enamel', accentColor: '#FF6B2B', finCount: 9, hasDryingRack: true, heatLevel: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Sage 11-Fin Heater',
      values: { colorway: 'retro_sage', accentColor: '#FF9E2C', finCount: 11, hasDryingRack: false, heatLevel: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'standing_oscillating_fan',
    'smart_air_purifier',
    'cozy_floor_lamp',
    'ceramic_humidifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_enamel', 'matte_charcoal', 'retro_sage'], 'cream_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawFinCount = clampInt(options.finCount, 7, 11, 9);
  const finCount = rawFinCount % 2 === 0 ? rawFinCount + 1 : rawFinCount;
  const hasDryingRack = options.hasDryingRack !== undefined ? Boolean(options.hasDryingRack) : false;
  const heatLevel = clamp(options.heatLevel, 0.0, 1.0, 0.6);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, finCount, hasDryingRack, heatLevel, nightMode, scale: S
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
    cream_enamel:   { body: '#F2ECE1', trim: '#3B4048', chrome: '#C6CFD9', rubber: '#282C33', switchCol: '#D94B38', glow: '#FF7A2F' },
    matte_charcoal: { body: '#363B44', trim: '#22262D', chrome: '#B8C4D0', rubber: '#1C1F25', switchCol: '#E85D3F', glow: '#FF6B2B' },
    retro_sage:     { body: '#8FA89B', trim: '#3A423E', chrome: '#D4A24C', rubber: '#2B2F2D', switchCol: '#E08E36', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_enamel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheel = 0.024 * S;
  const wheelW = 0.016 * S;
  const casterForkH = 0.042 * S;
  const barThick = 0.014 * S;
  const barY = rWheel + casterForkH + barThick * 0.5;
  const barW = 0.255 * S;
  const barD = 0.044 * S;
  const finW = 0.148 * S;
  const finH = 0.495 * S;
  const finThick = 0.022 * S;
  const finPitch = 0.046 * S;
  const finBotY = 0.086 * S;
  const finCenterY = finBotY + finH * 0.5;
  const finTopY = finBotY + finH;
  const panelW = 0.156 * S;
  const panelH = 0.512 * S;
  const panelD = 0.098 * S;
  const panelBotY = 0.082 * S;
  const panelCenterY = panelBotY + panelH * 0.5;
  const panelTopY = panelBotY + panelH;
  const gapPanelFin = 0.024 * S;
  const stackSpan = (finCount - 1) * finPitch;
  const totalLen = panelD + gapPanelFin + stackSpan + finThick * 0.5;
  const panelFrontZ = totalLen * 0.5;
  const panelCenterZ = panelFrontZ - panelD * 0.5;
  const panelBackZ = panelFrontZ - panelD;
  const zFin0 = panelBackZ - gapPanelFin;
  const zFinLast = zFin0 - stackSpan;
  const finMidZ = (zFin0 + zFinLast) * 0.5;
  const rManifold = 0.018 * S;
  const manifoldTopY = finTopY - 0.068 * S;
  const manifoldBotY = finBotY + 0.068 * S;
  const zBarFront = zFin0 - finPitch * 0.5;
  const zBarRear = zFinLast + finPitch * 0.5;
  const rDial = 0.024 * S;
  const rCord = 0.0055 * S;
  const rackTopY = finTopY + 0.135 * S;

  const L = strictLayout({
    S, finCount, hasDryingRack, heatLevel,
    rWheel, wheelW, casterForkH, barThick, barY, barW, barD,
    finW, finH, finThick, finPitch, finBotY, finCenterY, finTopY,
    panelW, panelH, panelD, panelBotY, panelCenterY, panelTopY,
    gapPanelFin, stackSpan, totalLen, panelFrontZ, panelCenterZ, panelBackZ,
    zFin0, zFinLast, finMidZ, rManifold, manifoldTopY, manifoldBotY,
    zBarFront, zBarRear, rDial, rCord, rackTopY
  });

  const smoothVal = Math.min(2.6, Math.max(2.25, roleProfile.smoothness || 2.4));

  const matEnamel = makeMat('mat_radiator_enamel', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
    clearcoat: 0.28, clearcoatRoughness: 0.26, weathering: 'none'
  });
  const matTrim = makeMat('mat_radiator_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.04, weathering: 'none'
  });
  const matChrome = makeMat('mat_radiator_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_radiator_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSwitch = makeMat('mat_radiator_switch', 'cloth_accent', {
    color: pal.switchCol, roughness: 0.42, metalness: 0.05
  });
  const pilotDayI = heatLevel > 0.05 ? 0.45 : 0.04;
  const pilotNightI = heatLevel > 0.05 ? 1.55 : 0.15;
  const matPilotGlow = makeMat('mat_radiator_pilot', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? pilotNightI : pilotDayI,
    dayEmissive: glowHex, dayEmissiveIntensity: pilotDayI,
    nightEmissive: glowHex, nightEmissiveIntensity: pilotNightI,
    nightUseAccent: true
  });
  const ventDayI = heatLevel > 0.05 ? 0.06 : 0.0;
  const ventNightI = heatLevel > 0.05 ? 0.85 : 0.04;
  const matVentGlow = makeMat('mat_radiator_vent_glow', 'emissive_core', {
    color: glowHex, roughness: 0.25, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? ventNightI : ventDayI,
    dayEmissive: glowHex, dayEmissiveIntensity: ventDayI,
    nightEmissive: glowHex, nightEmissiveIntensity: ventNightI,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_enamel;
    const gHex = rHex(applied.accentColor, p.glow);
    const hl = clamp(applied.heatLevel, 0.0, 1.0, 0.6);
    if (matByName.mat_radiator_enamel) matByName.mat_radiator_enamel.color.set(p.body);
    if (matByName.mat_radiator_trim) matByName.mat_radiator_trim.color.set(p.trim);
    if (matByName.mat_radiator_chrome) matByName.mat_radiator_chrome.color.set(p.chrome);
    if (matByName.mat_radiator_rubber) matByName.mat_radiator_rubber.color.set(p.rubber);
    if (matByName.mat_radiator_switch) matByName.mat_radiator_switch.color.set(p.switchCol);
    if (matByName.mat_radiator_pilot) {
      matByName.mat_radiator_pilot.color.set(gHex);
      setDayEmissive(matByName.mat_radiator_pilot, gHex, hl > 0.05 ? 0.45 : 0.04);
      setNightEmissive(matByName.mat_radiator_pilot, gHex, hl > 0.05 ? 1.55 : 0.15);
    }
    if (matByName.mat_radiator_vent_glow) {
      matByName.mat_radiator_vent_glow.color.set(gHex);
      setDayEmissive(matByName.mat_radiator_vent_glow, gHex, hl > 0.05 ? 0.06 : 0.0);
      setNightEmissive(matByName.mat_radiator_vent_glow, gHex, hl > 0.05 ? 0.85 : 0.04);
    }
  });

  // 1. Sculpted Oil-Filled Radiator Fin Array + Upper & Lower Thermal Manifolds
  const finMainGeo = makeRoundedBox(L.finW, L.finH, L.finThick, 0.011 * S, 2, smoothVal);
  const finFluteGeo = makeRoundedBox(0.016 * S, L.finH * 0.72, L.finThick + 0.009 * S, 0.005 * S, 1, 2.5);
  const finCollarGeo = makeLatheProfile([
    [0, -L.finPitch * 0.5],
    [L.rManifold * 1.18, -L.finPitch * 0.5],
    [L.rManifold * 1.18, L.finPitch * 0.5],
    [0, L.finPitch * 0.5]
  ], 10);

  for (let i = 0; i < L.finCount; i++) {
    const fz = L.zFin0 - i * L.finPitch;
    const finMesh = makeMesh(`radiator_fin_${i + 1}`, finMainGeo, matEnamel);
    finMesh.position.set(0, L.finCenterY, fz);
    if (i === 0 || i === L.finCount - 1) markNamedPart(finMesh);
    animGroup.add(finMesh);

    for (const [fxIdx, fx] of [-0.036 * S, 0.036 * S].entries()) {
      const flute = makeMesh(`radiator_fin_${i + 1}_flute_${fxIdx + 1}`, finFluteGeo, matEnamel);
      flute.position.set(fx, L.finCenterY, fz);
      animGroup.add(flute);
    }
  }
  finMainGeo.dispose();
  finFluteGeo.dispose();
  finCollarGeo.dispose();

  const manifoldLen = (L.panelBackZ + 0.018 * S) - (L.zFinLast - 0.004 * S);
  const manifoldGeo = makeLatheProfile([
    [0, 0],
    [L.rManifold, 0],
    [L.rManifold, manifoldLen],
    [0, manifoldLen]
  ], 12);
  for (const [mTag, my] of [['upper', L.manifoldTopY], ['lower', L.manifoldBotY]]) {
    const pipe = markNamedPart(makeMesh(`manifold_pipe_${mTag}`, manifoldGeo, matEnamel));
    pipe.rotation.x = Math.PI * 0.5;
    pipe.position.set(0, my, L.zFinLast - 0.004 * S);
    animGroup.add(pipe);
  }
  manifoldGeo.dispose();

  // 2. Front Control Console, Recessed Bay, Thermostat Dial, Rocker Switches & Cord Wrap
  const consoleBodyGeo = makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.016 * S, 2, smoothVal);
  const consoleBody = markNamedPart(makeMesh('control_console_body', consoleBodyGeo, matEnamel));
  consoleBody.position.set(0, L.panelCenterY, L.panelCenterZ);
  animGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  const recessW = L.panelW * 0.78;
  const recessH = 0.21 * S;
  const recessD = 0.022 * S;
  const recessDepth = 0.014 * S;
  const recessY = L.panelCenterY + 0.075 * S;
  const recessGeo = makeRecessedPanel(recessW, recessH, recessD, 0.014 * S, recessDepth, 0.005 * S, { upAxis: '+z' });
  const controlBay = markNamedPart(makeMesh('control_panel_bay', recessGeo, matTrim));
  controlBay.position.set(0, recessY, L.panelFrontZ + 0.003 * S);
  animGroup.add(controlBay);
  recessGeo.dispose();

  const bayFaceZ = L.panelFrontZ + 0.003 * S + recessD * 0.5 - recessDepth;

  // Thermostat Rotary Dial Pivot (Zeroed Rest Pose; heatLevel sunk into offset group)
  const dialY = recessY - 0.032 * S;
  const dialRingGeo = makeLatheProfile([
    [0, 0], [L.rDial * 1.24, 0], [L.rDial * 1.24, 0.006 * S], [0, 0.006 * S]
  ], 16);
  const dialBezel = makeMesh('thermostat_dial_bezel', dialRingGeo, matChrome);
  dialBezel.rotation.x = Math.PI * 0.5;
  dialBezel.position.set(0, dialY, bayFaceZ + 0.001 * S);
  animGroup.add(dialBezel);
  dialRingGeo.dispose();

  const dialAngleRad = (0.5 - L.heatLevel) * 2.2;
  const dialPivot = markNamedPart(mountPivotAtLocal('thermostat_dial_pivot', animGroup, [0, dialY, bayFaceZ + 0.006 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: L.heatLevel
  }));
  const dialOff = makeOffsetGroup(dialPivot, 'thermostat_dial_offset', { rot: [0, 0, dialAngleRad] });
  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 0.96, 0.016 * S],
    [L.rDial * 0.86, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const dialKnob = makeMesh('thermostat_dial_knob', dialKnobGeo, matEnamel);
  dialKnob.rotation.x = Math.PI * 0.5;
  dialOff.add(dialKnob);
  dialKnobGeo.dispose();

  const dialRidge = makeMesh('thermostat_dial_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.007 * S, L.rDial * 1.45, 0.011 * S, 0.0025 * S, 1, 2.5)), matTrim);
  dialRidge.position.set(0, 0, 0.020 * S);
  const dialDot = makeMesh('thermostat_dial_dot', new THREE.SphereGeometry(0.0038 * S, 8, 6), matSwitch);
  dialDot.position.set(0, L.rDial * 0.55, 0.026 * S);
  dialOff.add(dialRidge, dialDot);

  // Two Illuminated Power Rocker Switches + Pilot Indicator Lens
  const switchRowY = recessY + 0.048 * S;
  const switchBezelGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const switchPaddleGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const [sIdx, sx, active] of [[1, -0.030 * S, L.heatLevel >= 0.2], [2, 0.002 * S, L.heatLevel >= 0.6]]) {
    const bezel = makeMesh(`power_switch_bezel_${sIdx}`, switchBezelGeo, matRubber);
    bezel.position.set(sx, switchRowY, bayFaceZ + 0.004 * S);
    const paddle = markNamedPart(makeMesh(`power_switch_${sIdx}`, switchPaddleGeo, matSwitch));
    paddle.position.set(sx, switchRowY, bayFaceZ + 0.009 * S);
    paddle.rotation.x = active ? -0.22 : 0.22;
    animGroup.add(bezel, paddle);
  }
  switchBezelGeo.dispose();
  switchPaddleGeo.dispose();

  const pilotRingGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.007 * S], [0, 0.007 * S]], 12);
  const pilotRing = makeMesh('pilot_lamp_bezel', pilotRingGeo, matChrome);
  pilotRing.rotation.x = Math.PI * 0.5;
  pilotRing.position.set(0.034 * S, switchRowY, bayFaceZ + 0.001 * S);
  const pilotLens = markNamedPart(makeMesh('pilot_lamp_lens', new THREE.SphereGeometry(0.0068 * S, 10, 8), matPilotGlow, false));
  pilotLens.scale.set(1, 1, 0.65);
  pilotLens.position.set(0.034 * S, switchRowY, bayFaceZ + 0.008 * S);
  animGroup.add(pilotRing, pilotLens);
  pilotRingGeo.dispose();

  // Lower Front Cord-Wrap Spool, Coiled Cable & Molded Plug
  const cordCenterY = L.panelBotY + 0.115 * S;
  const cordHousingGeo = makeRecessedPanel(L.panelW * 0.76, 0.145 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const cordHousing = markNamedPart(makeMesh('cord_wrap_recess', cordHousingGeo, matTrim));
  cordHousing.position.set(0, cordCenterY, L.panelFrontZ + 0.002 * S);
  animGroup.add(cordHousing);
  cordHousingGeo.dispose();

  const spoolGeo = makeRoundedBox(0.072 * S, 0.095 * S, 0.022 * S, 0.010 * S, 1, 2.4);
  const spool = makeMesh('cord_wrap_spool', spoolGeo, matEnamel);
  spool.position.set(0, cordCenterY, L.panelFrontZ + 0.010 * S);
  const spoolFlange = makeMesh('cord_wrap_flange', makeRoundedBox(0.088 * S, 0.110 * S, 0.008 * S, 0.004 * S, 1, 2.5), matTrim);
  spoolFlange.position.set(0, cordCenterY, L.panelFrontZ + 0.022 * S);
  animGroup.add(spool, spoolFlange);
  spoolGeo.dispose();

  const cordPts = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    cordPts.push([
      Math.cos(a) * 0.044 * S,
      cordCenterY + Math.sin(a) * 0.056 * S,
      L.panelFrontZ + 0.011 * S
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, 24, 8, { closed: true });
  const cordCoil = markNamedPart(makeMesh('power_cord_coil', cordGeo, matRubber));
  animGroup.add(cordCoil);
  cordGeo.dispose();

  const plugBody = makeMesh('power_plug_body', makeRoundedBox(0.024 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5), matRubber);
  plugBody.position.set(0.036 * S, cordCenterY - 0.036 * S, L.panelFrontZ + 0.016 * S);
  animGroup.add(plugBody);

  // Subtle Thermal Convection Louvers + Warm Night Glow Bar
  const ventY = L.panelBotY + 0.028 * S;
  const ventBacking = makeMesh('front_vent_glow', makeRoundedBox(L.panelW * 0.60, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.6), matVentGlow, false);
  ventBacking.position.set(0, ventY, L.panelFrontZ - 0.002 * S);
  animGroup.add(ventBacking);
  const louverGeo = makeRoundedBox(L.panelW * 0.64, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const [vIdx, vy] of [ventY - 0.008 * S, ventY, ventY + 0.008 * S].entries()) {
    const slat = makeMesh(`front_vent_louver_${vIdx + 1}`, louverGeo, matTrim);
    slat.position.set(0, vy, L.panelFrontZ + 0.004 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Front Sculpted Carry Handle Arch (Top of Console)
  const handlePts = [
    [-0.046 * S, L.panelTopY - 0.012 * S, L.panelCenterZ + 0.012 * S],
    [-0.042 * S, L.panelTopY + 0.036 * S, L.panelCenterZ + 0.012 * S],
    [0, L.panelTopY + 0.044 * S, L.panelCenterZ + 0.012 * S],
    [0.042 * S, L.panelTopY + 0.036 * S, L.panelCenterZ + 0.012 * S],
    [0.046 * S, L.panelTopY - 0.012 * S, L.panelCenterZ + 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 16, 10, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('front_carry_handle', handleGeo, matTrim));
  animGroup.add(carryHandle);
  handleGeo.dispose();

  // Brand & Spec Decals (Front Upper Plate + Rear Safety Rating Plaque)
  const matFrontBadge = makeCanvasDecal('mat_radiator_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C6CFD9';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2ECE1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THERMO-PRO', w * 0.5, h * 0.38, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('2000W OIL RADIATOR', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('radiator_front_badge', consoleBody, matFrontBadge, [0.105 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [0, 0.215 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear View Detail (-Z): Rear Handle Grip, Strain-Relief Grommet & Rating Plaque
  const rearPlateGeo = makeRoundedBox(L.finW * 0.76, 0.12 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const rearPlate = markNamedPart(makeMesh('rear_spec_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.finCenterY - 0.04 * S, L.zFinLast - L.finThick * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearLabel = makeCanvasDecal('mat_radiator_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E3440';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1F242D';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DO NOT COVER', w * 0.5, h * 0.34, w - 24);
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('230V~ 50Hz · 2000W', w * 0.5, h * 0.64, w - 24);
    ctx2d.fillText('IP20 · THERMAL CUTOFF', w * 0.5, h * 0.84, w - 24);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05 });
  mountSurfaceDecal('radiator_rear_rating_label', rearPlate, matRearLabel, [0.092 * S, 0.046 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHandlePts = [
    [-0.036 * S, L.finTopY - 0.035 * S, L.zFinLast],
    [-0.036 * S, L.finTopY - 0.035 * S, L.zFinLast - 0.032 * S],
    [0.036 * S, L.finTopY - 0.035 * S, L.zFinLast - 0.032 * S],
    [0.036 * S, L.finTopY - 0.035 * S, L.zFinLast]
  ];
  const rearHandleGeo = makeTaperedTube(rearHandlePts, 0.0085 * S, 14, 8, { capEnds: true });
  const rearHandle = markNamedPart(makeMesh('rear_carry_bar', rearHandleGeo, matChrome));
  animGroup.add(rearHandle);
  rearHandleGeo.dispose();

  const grommetGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const rearGrommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  rearGrommet.rotation.x = -Math.PI * 0.5;
  rearGrommet.position.set(0, L.finBotY + 0.045 * S, L.zFinLast - L.finThick * 0.5);
  animGroup.add(rearGrommet);
  grommetGeo.dispose();

  // 4. Dual Stamped Crossbars, Manifold U-Clamps & 4 Swivel Caster Wheels (Planted at y = 0)
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barThick, L.barD, 0.006 * S, 2, 2.5));
  const saddleGeo = makeRoundedBox(0.056 * S, L.manifoldBotY - L.barY + 0.012 * S, 0.026 * S, 0.005 * S, 1, 2.5);
  const forkGeo = makeRoundedBox(0.026 * S, L.casterForkH, 0.030 * S, 0.006 * S, 1, 2.4);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.35],
    [L.rWheel, L.wheelW * 0.35],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.42, -L.wheelW * 0.56],
    [L.rWheel * 0.42, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 10);
  const nutGeo = new THREE.SphereGeometry(0.0065 * S, 6, 6);

  for (const [bTag, bz] of [['front', L.zBarFront], ['rear', L.zBarRear]]) {
    const bar = markNamedPart(makeMesh(`caster_crossbar_${bTag}`, barGeo, matEnamel));
    bar.position.set(0, L.barY, bz);
    animGroup.add(bar);

    const saddle = makeMesh(`manifold_saddle_${bTag}`, saddleGeo, matChrome);
    saddle.position.set(0, (L.barY + L.manifoldBotY) * 0.5, bz);
    animGroup.add(saddle);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const wx = sx * (L.barW * 0.5 - 0.024 * S);

      const nut = makeMesh(`crossbar_nut_${bTag}_${sTag}`, nutGeo, matChrome);
      nut.position.set(sx * 0.028 * S, L.barY + L.barThick * 0.5 + 0.002 * S, bz);
      animGroup.add(nut);

      const fork = makeMesh(`caster_fork_${bTag}_${sTag}`, forkGeo, matChrome);
      fork.position.set(wx, L.rWheel + L.casterForkH * 0.5, bz);
      animGroup.add(fork);

      const wheel = markNamedPart(makeMesh(`caster_wheel_${bTag}_${sTag}`, wheelGeo, matRubber));
      wheel.rotation.z = -Math.PI * 0.5;
      wheel.position.set(wx, L.rWheel, bz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${bTag}_${sTag}`, hubGeo, matChrome);
      hub.rotation.z = -Math.PI * 0.5;
      hub.position.set(wx, L.rWheel, bz);
      animGroup.add(hub);
    }
  }
  barGeo.dispose();
  saddleGeo.dispose();
  forkGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();
  nutGeo.dispose();

  // 5. Optional Top Towel Drying Rack (Structure Knob)
  if (L.hasDryingRack) {
    const rackZFront = L.zFin0 - L.finPitch * 0.5;
    const rackZRear = L.zFinLast + L.finPitch * 0.5;
    const rackHalfW = L.finW * 0.62;
    for (const [rTag, rz] of [['front', rackZFront], ['rear', rackZRear]]) {
      const archPts = [
        [-L.finW * 0.42, L.finTopY - 0.015 * S, rz],
        [-rackHalfW, L.finTopY + 0.065 * S, rz],
        [-rackHalfW, L.rackTopY, rz],
        [rackHalfW, L.rackTopY, rz],
        [rackHalfW, L.finTopY + 0.065 * S, rz],
        [L.finW * 0.42, L.finTopY - 0.015 * S, rz]
      ];
      const archGeo = makeTaperedTube(archPts, 0.0065 * S, 18, 8, { capEnds: true });
      const arch = markNamedPart(makeMesh(`drying_rack_bracket_${rTag}`, archGeo, matChrome));
      animGroup.add(arch);
      archGeo.dispose();
    }
    for (const [bIdx, bx] of [-rackHalfW * 0.85, 0, rackHalfW * 0.85].entries()) {
      makeStrutBetween(
        `drying_rack_rail_${bIdx + 1}`,
        [bx, L.rackTopY, rackZRear - 0.012 * S],
        [bx, L.rackTopY, rackZFront + 0.012 * S],
        0.0055 * S,
        matChrome,
        { parent: animGroup, embed: 0.006 * S }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, L.hasDryingRack ? L.rackTopY : L.finTopY, L.finMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hasDryingRack ? L.rackTopY : L.finTopY + 0.01 * S, L.zFin0 - L.finPitch], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_radiator_body',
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