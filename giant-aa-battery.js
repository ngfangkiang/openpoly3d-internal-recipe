// Asset: giant_aa_battery | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'giant_aa_battery',
  name: 'Giant Double-A Battery',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'power_source', 'charge_indicator', 'customizable_colorway'],
  sceneTags: ['battery', 'aa', 'power_cell', 'retro_tech', 'prop', 'giant', 'energy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the positive terminal button for stacking small props or energy VFX',
    slot_1: 'Front mid-collar power tap mount for cables, gauges, or status signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_classic',
      options: ['copper_classic', 'alkaline_cobalt', 'industrial_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    batteryHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasPowerCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChargeMeter: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper-Top Power Cell',
      values: { colorway: 'copper_classic', accentColor: '', batteryHeight: 1.48, hasPowerCradle: true, hasChargeMeter: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Naked AA Cell',
      values: { colorway: 'alkaline_cobalt', accentColor: '', batteryHeight: 1.15, hasPowerCradle: false, hasChargeMeter: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy-Duty Mega Cell',
      values: { colorway: 'industrial_volt', accentColor: '', batteryHeight: 1.85, hasPowerCradle: true, hasChargeMeter: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Overcharged Night Cell',
      values: { colorway: 'alkaline_cobalt', accentColor: '#00E5FF', batteryHeight: 1.55, hasPowerCradle: true, hasChargeMeter: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Sleek Display Cell',
      values: { colorway: 'copper_classic', accentColor: '#FF9E2C', batteryHeight: 1.70, hasPowerCradle: false, hasChargeMeter: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_battery_charger_dock',
    'oversized_toggle_breaker_box',
    'vintage_analog_voltmeter',
    'coiled_alligator_jumper_cable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_classic', 'alkaline_cobalt', 'industrial_volt'], 'copper_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const batteryHeight = clamp(options.batteryHeight, 1.15, 1.85, 1.48);
  const hasPowerCradle = options.hasPowerCradle !== undefined ? Boolean(options.hasPowerCradle) : true;
  const hasChargeMeter = options.hasChargeMeter !== undefined ? Boolean(options.hasChargeMeter) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, batteryHeight, hasPowerCradle, hasChargeMeter, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    copper_classic:  { jacket: '#262B34', crown: '#C97B42', steel: '#C2CCD6', iron: '#3C434E', rubber: '#333840', insul: '#EFE7D8', led: '#3FE070', stripe: '#E8A85A' },
    alkaline_cobalt: { jacket: '#234F9C', crown: '#D4A84B', steel: '#C6D0DA', iron: '#353D49', rubber: '#2C323B', insul: '#F0F4F8', led: '#00E5FF', stripe: '#66C2FF' },
    industrial_volt: { jacket: '#D6A126', crown: '#2E343D', steel: '#BCC6D0', iron: '#3A404A', rubber: '#2A2D33', insul: '#ECEAE2', led: '#FF9E2C', stripe: '#22262C' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = batteryHeight * S;
  const rBody = 0.275 * S;
  const rNub = rBody * 0.34;
  const rInsul = rBody * 0.86;
  const yNegTop = 0.042 * S;
  const yBotCrimpBot = 0.024 * S;
  const yBotCrimpTop = 0.094 * S;
  const yLowerBot = 0.080 * S;
  const yLowerTop = totalH * 0.655;
  const lowerH = yLowerTop - yLowerBot;
  const ySeamMid = yLowerTop;
  const yUpperBot = yLowerTop;
  const yUpperTop = totalH * 0.895;
  const yTopCrimpBot = totalH * 0.878;
  const yTopCrimpTop = totalH * 0.928;
  const yInsulTop = totalH * 0.942;
  const yPosNubBot = yInsulTop - 0.012 * S;
  const yPosNubTop = totalH;
  const meterY = yLowerBot + lowerH * 0.25;
  const meterW = 0.175 * S;
  const meterH = Math.min(0.22 * S, lowerH * 0.34);
  const meterD = 0.068 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, totalH, rBody, rNub, rInsul,
    yNegTop, yBotCrimpBot, yBotCrimpTop,
    yLowerBot, yLowerTop, lowerH, ySeamMid,
    yUpperBot, yUpperTop, yTopCrimpBot, yTopCrimpTop,
    yInsulTop, yPosNubBot, yPosNubTop,
    meterY, meterW, meterH, meterD, smoothVal
  });

  const matJacket = makeMat('mat_battery_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matCrown = makeMat('mat_battery_crown', 'metal_hardware', {
    color: pal.crown, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matSteel = makeMat('mat_battery_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matIron = makeMat('mat_battery_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matRubber = makeMat('mat_battery_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matInsul = makeMat('mat_battery_insulator', 'secondary_trim', {
    color: pal.insul, roughness: 0.74, metalness: 0.02
  });
  const matGlass = makeMat('mat_battery_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_battery_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_classic;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_battery_jacket) matByName.mat_battery_jacket.color.set(p.jacket);
    if (matByName.mat_battery_crown) matByName.mat_battery_crown.color.set(p.crown);
    if (matByName.mat_battery_steel) matByName.mat_battery_steel.color.set(p.steel);
    if (matByName.mat_battery_iron) matByName.mat_battery_iron.color.set(p.iron);
    if (matByName.mat_battery_rubber) matByName.mat_battery_rubber.color.set(p.rubber);
    if (matByName.mat_battery_insulator) matByName.mat_battery_insulator.color.set(p.insul);
    if (matByName.mat_battery_led) {
      matByName.mat_battery_led.color.set(eHex);
      setDayEmissive(matByName.mat_battery_led, eHex, 0.24);
      setNightEmissive(matByName.mat_battery_led, eHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  const negPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.72, 0],
    [L.rBody * 0.84, 0.008 * S],
    [L.rBody * 0.88, L.yNegTop],
    [0, L.yNegTop]
  ], radialSeg);
  const negPlate = markNamedPart(makeMesh('battery_neg_plate', negPlateGeo, matSteel));
  animGroup.add(negPlate);
  negPlateGeo.dispose();

  const botCrimpGeo = makeLatheProfile([
    [0, L.yBotCrimpBot],
    [L.rBody * 0.88, L.yBotCrimpBot],
    [L.rBody + 0.009 * S, L.yBotCrimpBot + 0.018 * S],
    [L.rBody + 0.010 * S, L.yBotCrimpTop - 0.014 * S],
    [L.rBody - 0.004 * S, L.yBotCrimpTop],
    [0, L.yBotCrimpTop]
  ], radialSeg);
  const botCrimp = markNamedPart(makeMesh('battery_bot_crimp', botCrimpGeo, matSteel));
  animGroup.add(botCrimp);
  botCrimpGeo.dispose();

  const botInsulGeo = makeLatheProfile([
    [0, L.yBotCrimpTop - 0.010 * S],
    [L.rBody + 0.006 * S, L.yBotCrimpTop - 0.006 * S],
    [L.rBody + 0.006 * S, L.yBotCrimpTop + 0.010 * S],
    [0, L.yBotCrimpTop + 0.010 * S]
  ], radialSeg);
  const botInsul = makeMesh('battery_bot_insulator', botInsulGeo, matRubber);
  animGroup.add(botInsul);
  botInsulGeo.dispose();

  const lowerGeo = makeLatheProfile([
    [0, L.yLowerBot],
    [L.rBody * 0.96, L.yLowerBot],
    [L.rBody, L.yLowerBot + 0.022 * S],
    [L.rBody * 1.005, L.yLowerBot + L.lowerH * 0.50],
    [L.rBody, L.yLowerTop - 0.018 * S],
    [L.rBody * 0.96, L.yLowerTop],
    [0, L.yLowerTop]
  ], radialSeg);
  const lowerJacket = markNamedPart(makeMesh('battery_jacket_lower', lowerGeo, matJacket));
  animGroup.add(lowerJacket);
  lowerGeo.dispose();

  const seamGeo = makeLatheProfile([
    [0, L.ySeamMid - 0.020 * S],
    [L.rBody + 0.010 * S, L.ySeamMid - 0.014 * S],
    [L.rBody + 0.013 * S, L.ySeamMid],
    [L.rBody + 0.010 * S, L.ySeamMid + 0.014 * S],
    [0, L.ySeamMid + 0.020 * S]
  ], radialSeg);
  const midSeam = markNamedPart(makeMesh('battery_mid_seam_ring', seamGeo, matSteel));
  animGroup.add(midSeam);
  seamGeo.dispose();

  const upperGeo = makeLatheProfile([
    [0, L.yUpperBot],
    [L.rBody * 0.96, L.yUpperBot],
    [L.rBody, L.yUpperBot + 0.018 * S],
    [L.rBody * 1.003, (L.yUpperBot + L.yUpperTop) * 0.5],
    [L.rBody, L.yUpperTop - 0.016 * S],
    [L.rBody * 0.94, L.yUpperTop],
    [0, L.yUpperTop]
  ], radialSeg);
  const upperCrown = markNamedPart(makeMesh('battery_jacket_upper', upperGeo, matCrown));
  animGroup.add(upperCrown);
  upperGeo.dispose();

  const topCrimpGeo = makeLatheProfile([
    [0, L.yTopCrimpBot],
    [L.rBody * 0.98, L.yTopCrimpBot],
    [L.rBody + 0.010 * S, L.yTopCrimpBot + 0.016 * S],
    [L.rBody + 0.008 * S, L.yTopCrimpTop - 0.010 * S],
    [L.rBody * 0.88, L.yTopCrimpTop],
    [0, L.yTopCrimpTop]
  ], radialSeg);
  const topCrimp = markNamedPart(makeMesh('battery_top_crimp', topCrimpGeo, matSteel));
  animGroup.add(topCrimp);
  topCrimpGeo.dispose();

  const topInsulGeo = makeLatheProfile([
    [0, L.yTopCrimpTop - 0.014 * S],
    [L.rInsul, L.yTopCrimpTop - 0.010 * S],
    [L.rInsul, L.yInsulTop - 0.006 * S],
    [L.rInsul * 0.94, L.yInsulTop],
    [0, L.yInsulTop]
  ], radialSeg);
  const topInsul = markNamedPart(makeMesh('battery_top_insulator', topInsulGeo, matInsul));
  animGroup.add(topInsul);
  topInsulGeo.dispose();

  const nubGeo = makeLatheProfile([
    [0, L.yPosNubBot],
    [L.rNub * 1.18, L.yPosNubBot],
    [L.rNub * 1.14, L.yInsulTop + 0.012 * S],
    [L.rNub, L.yInsulTop + 0.018 * S],
    [L.rNub * 0.98, L.yPosNubTop - 0.014 * S],
    [L.rNub * 0.86, L.yPosNubTop],
    [0, L.yPosNubTop]
  ], radialSeg);
  const posNub = markNamedPart(makeMesh('battery_pos_nub', nubGeo, matSteel));
  animGroup.add(posNub);
  nubGeo.dispose();

  const plusBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rNub * 0.92, 0.014 * S, 0.022 * S, 0.004 * S, 1, L.smoothVal));
  const plusH = makeMesh('battery_plus_h', plusBarGeo, matCrown);
  plusH.position.set(0, L.yPosNubTop + 0.001 * S, 0);
  animGroup.add(plusH);
  const plusV = makeMesh('battery_plus_v', plusBarGeo, matCrown);
  plusV.position.set(0, L.yPosNubTop + 0.001 * S, 0);
  plusV.rotation.y = Math.PI * 0.5;
  animGroup.add(plusV);
  plusBarGeo.dispose();

  const ventGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const ang = vi * (Math.PI * 0.5) + Math.PI * 0.25;
    const rVent = L.rInsul * 0.68;
    const vent = makeMesh(`battery_vent_${vi + 1}`, ventGeo, matIron);
    vent.position.set(Math.sin(ang) * rVent, L.yInsulTop - 0.001 * S, Math.cos(ang) * rVent);
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let ri = 0; ri < 4; ri++) {
    const ang = ri * (Math.PI * 0.5) + Math.PI * 0.25;
    const rRiv = L.rBody + 0.011 * S;
    const riv = makeMesh(`battery_seam_rivet_${ri + 1}`, rivetGeo, matIron);
    riv.position.set(Math.sin(ang) * rRiv, L.ySeamMid, Math.cos(ang) * rRiv);
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  const posBadgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, 0.046 * S], [0.014 * S, 0.046 * S], [0.014 * S, 0.014 * S],
    [0.046 * S, 0.014 * S], [0.046 * S, -0.014 * S], [0.014 * S, -0.014 * S],
    [0.014 * S, -0.046 * S], [-0.014 * S, -0.046 * S], [-0.014 * S, -0.014 * S],
    [-0.046 * S, -0.014 * S], [-0.046 * S, 0.014 * S], [-0.014 * S, 0.014 * S]
  ], 0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const posBadge = markNamedPart(makeMesh('battery_pos_badge', posBadgeGeo, matSteel));
  posBadge.position.set(0, (L.yUpperBot + L.yUpperTop) * 0.5, L.rBody - 0.002 * S);
  animGroup.add(posBadge);
  posBadgeGeo.dispose();

  const negBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, L.smoothVal));
  const negBadge = makeMesh('battery_neg_badge', negBadgeGeo, matSteel);
  negBadge.position.set(0, L.yLowerBot + 0.042 * S, L.rBody - 0.002 * S);
  animGroup.add(negBadge);
  negBadgeGeo.dispose();

  const rearSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lowerH * 0.94, 0.022 * S, 0.006 * S, 1, L.smoothVal));
  const rearSeam = makeMesh('battery_rear_seam', rearSeamGeo, matIron);
  rearSeam.position.set(0, (L.yLowerBot + L.yLowerTop) * 0.5, -(L.rBody - 0.002 * S));
  animGroup.add(rearSeam);
  rearSeamGeo.dispose();

  const specPlateGeo = makeRecessedPanel(0.18 * S, 0.22 * S, 0.036 * S, 0.014 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const specPlate = markNamedPart(makeMesh('battery_spec_plate', specPlateGeo, matIron));
  specPlate.position.set(0, L.yLowerBot + L.lowerH * 0.55, -(L.rBody - 0.008 * S));
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const rearLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, 0.048 * S, 0.008 * S, 1, L.smoothVal));
  const rearLug = makeMesh('battery_rear_lug', rearLugGeo, matCrown);
  rearLug.position.set(0, L.yBotCrimpTop + 0.008 * S, -(L.rBody - 0.004 * S));
  animGroup.add(rearLug);
  rearLugGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_battery_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.jacket;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, 14, w - 28, 14);
    ctx2d.fillRect(14, h - 28, w - 28, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AA', w * 0.5, h * 0.40, w - 48);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('1.5V ULTRA', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  const labelH = Math.min(0.28 * S, L.lowerH * (hasChargeMeter ? 0.34 : 0.44));
  const labelOffsetY = hasChargeMeter ? L.lowerH * 0.20 : 0.02 * S;
  mountSurfaceDecal('battery_front_label', lowerJacket, matFrontDecal, [L.rBody * 1.12, labelH], {
    face: '+z',
    offsetUV: [0, labelOffsetY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_battery_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LR6 · 1.5V DC', w * 0.5, 58, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HEAVY DUTY CELL', w * 0.5, 98, w - 36);
    ctx2d.fillStyle = '#E6ECF2';
    for (let bi = 0; bi < 14; bi++) {
      const bw = (bi % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(36 + bi * 13, 134, bw, 76);
    }
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.14 });

  mountSurfaceDecal('battery_spec_decal', specPlate, matSpecDecal, [0.135 * S, 0.175 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.010 * S,
    parent: animGroup
  });

  if (hasChargeMeter) {
    const meterHousingGeo = makeRecessedPanel(L.meterW, L.meterH, L.meterD, 0.020 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' });
    const meterHousing = markNamedPart(makeMesh('battery_meter_housing', meterHousingGeo, matIron));
    meterHousing.position.set(0, L.meterY, L.rBody - 0.014 * S);
    animGroup.add(meterHousing);
    meterHousingGeo.dispose();

    const ledGeo = makeRoundedBox(L.meterW * 0.58, L.meterH * 0.13, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let li = 0; li < 4; li++) {
      const frac = (li - 1.5) / 1.5;
      const ledBar = makeMesh(`battery_led_${li + 1}`, ledGeo, matLed, false);
      ledBar.position.set(0, L.meterY + frac * (L.meterH * 0.25), L.rBody + 0.002 * S);
      animGroup.add(ledBar);
    }
    ledGeo.dispose();

    const glassGeo = makeRoundedBox(L.meterW * 0.78, L.meterH * 0.80, 0.008 * S, 0.002 * S, 1, 2.0);
    const meterGlass = markNamedPart(makeMesh('battery_meter_glass', glassGeo, matGlass, false));
    meterGlass.position.set(0, L.meterY, L.rBody + 0.016 * S);
    animGroup.add(meterGlass);
    glassGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.4));
    const testBtn = makeMesh('battery_test_button', btnGeo, matCrown);
    testBtn.position.set(0, L.meterY - L.meterH * 0.5 - 0.008 * S, L.rBody + 0.006 * S);
    animGroup.add(testBtn);
    btnGeo.dispose();
  }

  if (hasPowerCradle) {
    const bumperGeo = makeLatheProfile([
      [0, 0.048 * S],
      [L.rBody + 0.032 * S, 0.048 * S],
      [L.rBody + 0.038 * S, 0.068 * S],
      [L.rBody + 0.038 * S, 0.145 * S],
      [L.rBody + 0.026 * S, 0.165 * S],
      [0, 0.165 * S]
    ], radialSeg);
    const bumperRing = markNamedPart(makeMesh('battery_bumper_ring', bumperGeo, matRubber));
    animGroup.add(bumperRing);
    bumperGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.095 * S, 0.115 * S, 0.014 * S, 1, L.smoothVal));
    for (let fi = 0; fi < 4; fi++) {
      const ang = fi * (Math.PI * 0.5) + Math.PI * 0.25;
      const rFoot = L.rBody + 0.034 * S;
      const foot = makeMesh(`battery_foot_${fi + 1}`, footGeo, matRubber);
      foot.position.set(Math.sin(ang) * rFoot, 0.0475 * S, Math.cos(ang) * rFoot);
      foot.rotation.y = ang;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const yHBot = L.yLowerBot + L.lowerH * 0.34;
    const yHTop = L.yLowerBot + L.lowerH * 0.68;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, L.smoothVal));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const brkTop = makeMesh(`battery_handle_brk_${sideTag}_top`, bracketGeo, matIron);
      brkTop.position.set(sx * (L.rBody - 0.006 * S), yHTop, 0);
      animGroup.add(brkTop);

      const brkBot = makeMesh(`battery_handle_brk_${sideTag}_bot`, bracketGeo, matIron);
      brkBot.position.set(sx * (L.rBody - 0.006 * S), yHBot, 0);
      animGroup.add(brkBot);

      const handleGeo = makeTaperedTube([
        [sx * (L.rBody + 0.008 * S), yHBot, 0],
        [sx * (L.rBody + 0.076 * S), yHBot + (yHTop - yHBot) * 0.16, 0],
        [sx * (L.rBody + 0.084 * S), (yHBot + yHTop) * 0.5, 0],
        [sx * (L.rBody + 0.076 * S), yHTop - (yHTop - yHBot) * 0.16, 0],
        [sx * (L.rBody + 0.008 * S), yHTop, 0]
      ], 0.017 * S, 12, 8, { profile: 'round', capEnds: true });
      const handleMesh = markNamedPart(makeMesh(`battery_handle_${sideTag}`, handleGeo, matRubber));
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
    bracketGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.ySeamMid, L.rBody + 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_battery_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}