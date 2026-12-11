// Asset: fin_oil_radiator | Pack: interior | OpenPoly3D V1.0 Recipe
// Portable electric oil-filled fin radiator with ribbed thermal fins, recessed thermostat bay, swivel casters, rear cord wrap, and optional towel warming bar.
// Rig: static_diorama (zeroed thermostat_dial_pivot + optional towel_bar_pivot) | PBR: powder-coated enamel, satin ABS, rubber, brushed metal, localized LED glow.

export const meta = {
  id: 'fin_oil_radiator',
  name: 'Fin Oil Radiator',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'portable_heater', 'thermostat_control', 'customizable_colorway'],
  sceneTags: ['radiator', 'heater', 'appliance', 'interior', 'home', 'winter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of radiator or towel bar for placing a folded cloth or small prop',
    slot_1: 'Upper convection zone for optional warm heat-shimmer status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_white',
      options: ['pearl_white', 'matte_charcoal', 'retro_cream']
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
      min: 5,
      max: 11,
      step: 2
    },
    hasTowelBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    heatLevel: {
      type: 'number',
      group: 'state',
      default: 0.5,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Pearl 9-Fin Radiator',
      values: { colorway: 'pearl_white', accentColor: '', finCount: 9, hasTowelBar: true, heatLevel: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 5-Fin Unit',
      values: { colorway: 'pearl_white', accentColor: '', finCount: 5, hasTowelBar: false, heatLevel: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 11-Fin Charcoal',
      values: { colorway: 'matte_charcoal', accentColor: '', finCount: 11, hasTowelBar: true, heatLevel: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night High-Heat Glow',
      values: { colorway: 'matte_charcoal', accentColor: '#FF9E2C', finCount: 9, hasTowelBar: false, heatLevel: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Cream 7-Fin',
      values: { colorway: 'retro_cream', accentColor: '#00E5FF', finCount: 7, hasTowelBar: true, heatLevel: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'nordic_floor_lamp',
    'cozy_armchair',
    'woven_throw_basket',
    'wooden_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_white', 'matte_charcoal', 'retro_cream'], 'pearl_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCount = clampInt(options.finCount, 5, 11, 9);
  const hasTowelBar = options.hasTowelBar !== undefined ? Boolean(options.hasTowelBar) : true;
  const heatLevel = clamp(options.heatLevel, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, finCount, hasTowelBar, heatLevel, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pearl_white:    { enamel: '#EEF2F6', trim: '#4A525D', metal: '#C4CED8', darkMetal: '#353C46', rubber: '#272B31', glow: '#FF7A24' },
    matte_charcoal: { enamel: '#343A44', trim: '#22262E', metal: '#B8C4D0', darkMetal: '#1F232A', rubber: '#181B20', glow: '#FF9E2C' },
    retro_cream:    { enamel: '#F2E7D3', trim: '#6B533E', metal: '#D4A24C', darkMetal: '#483B30', rubber: '#2D2723', glow: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCaster = 0.024 * S;
  const casterWheelW = 0.016 * S;
  const crossbarY = rCaster * 2 + 0.022 * S;
  const finBotY = crossbarY + 0.024 * S;
  const finH = 0.52 * S;
  const finTopY = finBotY + finH;
  const finD = 0.146 * S;
  const finThick = 0.020 * S;
  const finPitch = 0.048 * S;
  const ctrlW = 0.118 * S;
  const ctrlD = 0.156 * S;
  const finSpan = (finCount - 1) * finPitch + finThick;
  const totalW = finSpan + ctrlW + 0.012 * S;
  const ctrlX = totalW * 0.5 - ctrlW * 0.5;
  const finStartX = -totalW * 0.5 + finThick * 0.5;
  const finEndX = finStartX + (finCount - 1) * finPitch;
  const rManifold = 0.020 * S;
  const rDial = 0.024 * S;
  const rRail = 0.0085 * S;
  const rCord = 0.0055 * S;
  const rLed = 0.0065 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rCaster, casterWheelW, crossbarY, finBotY, finH, finTopY, finD, finThick,
    finPitch, ctrlW, ctrlD, finSpan, totalW, ctrlX, finStartX, finEndX,
    rManifold, rDial, rRail, rCord, rLed, smoothVal,
    finCount, hasTowelBar, heatLevel
  });

  const dayLedPower = L.heatLevel > 0 ? 0.35 + L.heatLevel * 0.35 : 0.05;
  const nightLedPower = L.heatLevel > 0 ? 1.25 + L.heatLevel * 0.55 : 0.30;

  const matEnamel = makeMat('mat_rad_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.14, hdrMetalness: 0.28,
    hdrClearcoat: 0.36, hdrClearcoatRoughness: 0.28, microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04
  });
  const matRubber = makeMat('mat_rad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCord = makeMat('mat_rad_cord', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_rad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_rad_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matGlow = makeMat('mat_rad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? nightLedPower : dayLedPower,
    dayEmissive: glowHex, dayEmissiveIntensity: dayLedPower,
    nightEmissive: glowHex, nightEmissiveIntensity: nightLedPower,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_white;
    const gHex = rHex(applied.accentColor, p.glow);
    const hl = clamp(applied.heatLevel, 0.0, 1.0, 0.5);
    const dInt = hl > 0 ? 0.35 + hl * 0.35 : 0.05;
    const nInt = hl > 0 ? 1.25 + hl * 0.55 : 0.30;
    if (matByName.mat_rad_enamel) matByName.mat_rad_enamel.color.set(p.enamel);
    if (matByName.mat_rad_trim) matByName.mat_rad_trim.color.set(p.trim);
    if (matByName.mat_rad_metal) matByName.mat_rad_metal.color.set(p.metal);
    if (matByName.mat_rad_dark_metal) matByName.mat_rad_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_rad_rubber) matByName.mat_rad_rubber.color.set(p.rubber);
    if (matByName.mat_rad_cord) matByName.mat_rad_cord.color.set(p.rubber);
    if (matByName.mat_rad_glow) {
      matByName.mat_rad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rad_glow, gHex, dInt);
      setNightEmissive(matByName.mat_rad_glow, gHex, nInt);
    }
  });

  // 1. Oil-filled steel fin array + pressed oil-channel flutes + manifold pipes
  const finBodyGeo = makeRoundedBox(L.finThick, L.finH, L.finD, 0.008 * S, 1, L.smoothVal);
  const finFluteGeo = makeRoundedBox(L.finThick + 0.011 * S, L.finH * 0.78, 0.026 * S, 0.006 * S, 1, 2.2);
  const finMidY = L.finBotY + L.finH * 0.5;

  for (let i = 0; i < L.finCount; i++) {
    const fx = L.finStartX + i * L.finPitch;
    const finMesh = makeMesh(`radiator_fin_${i + 1}`, finBodyGeo, matEnamel);
    finMesh.position.set(fx, finMidY, 0);
    if (i === 0 || i === L.finCount - 1) markNamedPart(finMesh);
    animGroup.add(finMesh);

    for (const [fi, fz] of [[-0.036 * S], [0.036 * S]].map((v, idx) => [idx + 1, v[0]])) {
      const flute = makeMesh(`radiator_fin_${i + 1}_flute_${fi}`, finFluteGeo, matEnamel);
      flute.position.set(fx, finMidY, fz);
      animGroup.add(flute);
    }
  }
  finBodyGeo.dispose();
  finFluteGeo.dispose();

  const pipeLen = (L.ctrlX - L.finStartX) + 0.012 * S;
  const pipeGeo = makeLatheProfile([[0, 0], [L.rManifold, 0], [L.rManifold, pipeLen], [0, pipeLen]], 12);
  for (const [tag, py] of [['lower', L.finBotY + 0.072 * S], ['upper', L.finTopY - 0.072 * S]]) {
    const pipe = markNamedPart(makeMesh(`manifold_pipe_${tag}`, pipeGeo, matEnamel));
    pipe.rotation.z = -Math.PI * 0.5;
    pipe.position.set(L.finStartX - 0.006 * S, py, 0);
    animGroup.add(pipe);
  }
  pipeGeo.dispose();

  // 2. Control column housing (+X end), top carry handle pocket, +Z recessed control bay, +X side vents
  const ctrlBodyGeo = makeRoundedBox(L.ctrlW, L.finH + 0.006 * S, L.ctrlD, 0.014 * S, 2, L.smoothVal);
  const ctrlBody = markNamedPart(makeMesh('control_column_body', ctrlBodyGeo, matEnamel));
  ctrlBody.position.set(L.ctrlX, finMidY + 0.003 * S, 0);
  animGroup.add(ctrlBody);
  ctrlBodyGeo.dispose();

  const handlePocketGeo = makeRecessedPanel(L.ctrlW * 0.72, 0.030 * S, L.ctrlD * 0.62, 0.012 * S, 0.020 * S, 0.005 * S, { upAxis: '+y' });
  const handlePocket = markNamedPart(makeMesh('carry_handle_pocket', handlePocketGeo, matTrim));
  handlePocket.position.set(L.ctrlX, L.finTopY + 0.005 * S, 0);
  animGroup.add(handlePocket);
  handlePocketGeo.dispose();

  const handleGripGeo = makeRoundedBox(0.018 * S, 0.014 * S, L.ctrlD * 0.44, 0.005 * S, 1, 2.3);
  const handleGrip = makeMesh('carry_handle_grip', handleGripGeo, matMetal);
  handleGrip.position.set(L.ctrlX, L.finTopY + 0.014 * S, 0);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  const bayW = L.ctrlW * 0.80;
  const bayH = 0.275 * S;
  const bayD = 0.026 * S;
  const bayRecess = 0.014 * S;
  const bayY = finMidY + 0.045 * S;
  const bayZ = L.ctrlD * 0.5 + 0.009 * S;
  const bayFloorZ = bayZ + bayD * 0.5 - bayRecess;
  const ctrlBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.010 * S, bayRecess, 0.004 * S, { face: '+z' });
  const ctrlBay = markNamedPart(makeMesh('control_panel_bay', ctrlBayGeo, matTrim));
  ctrlBay.position.set(L.ctrlX, bayY, bayZ);
  animGroup.add(ctrlBay);
  ctrlBayGeo.dispose();

  // Thermostat circular scale plate + decal + zeroed thermostat_dial_pivot
  const dialCenterY = bayY + 0.056 * S;
  const dialPlateGeo = makeLatheProfile([[0, 0], [L.rDial * 1.48, 0], [L.rDial * 1.44, 0.006 * S], [0, 0.006 * S]], 16);
  const dialPlate = makeMesh('thermostat_scale_plate', dialPlateGeo, matDarkMetal);
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(L.ctrlX, dialCenterY, bayFloorZ + 0.001 * S);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_thermostat_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#262C34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#6AD1FF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, Math.PI * 0.75, Math.PI * 1.35);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF7A24';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, Math.PI * 1.35, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF2F6';
    ctx2d.lineWidth = 4;
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (r - 16), cy + Math.sin(a) * (r - 16));
      ctx2d.lineTo(cx + Math.cos(a) * (r - 4), cy + Math.sin(a) * (r - 4));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIN', cx - 34, cy + 72, 56);
    ctx2d.fillText('MAX', cx + 34, cy + 72, 56);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.1 });

  mountSurfaceDecal('thermostat_scale_decal', dialPlate, matDialDecal, [L.rDial * 2.65, L.rDial * 2.65], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('thermostat_dial_pivot', animGroup, [L.ctrlX, dialCenterY, bayFloorZ + 0.007 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] },
    defaultOpenRatio: L.heatLevel
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'thermostat_dial_offset', { rot: [0, 0, -(L.heatLevel - 0.5) * 2.3] });

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.015 * S], [L.rDial * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const knobMesh = makeMesh('thermostat_knob', knobGeo, matTrim);
  knobMesh.rotation.x = Math.PI * 0.5;
  const knobPointer = makeMesh('thermostat_knob_pointer', bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rDial * 1.35, 0.010 * S, 0.003 * S, 1, 2.4)), matMetal);
  knobPointer.position.set(0, 0.004 * S, 0.022 * S);
  const knobBezel = makeMesh('thermostat_knob_bezel', new THREE.TorusGeometry(L.rDial * 0.96, 0.003 * S, 8, 16), matMetal);
  knobBezel.position.set(0, 0, 0.004 * S);
  dialOffset.add(knobMesh, knobPointer, knobBezel);
  knobGeo.dispose();

  // Dual power rocker switches + status LED inside recessed bay
  const swY = bayY - 0.052 * S;
  const swFrameGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const swRockerGeo = makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const swStripGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.004 * S, 0.0015 * S, 1, 2.4);

  for (const [si, sx, active] of [[1, -0.020 * S, L.heatLevel > 0], [2, 0.020 * S, L.heatLevel >= 0.75]]) {
    const swFrame = makeMesh(`power_switch_frame_${si}`, swFrameGeo, matDarkMetal);
    swFrame.position.set(L.ctrlX + sx, swY, bayFloorZ + 0.004 * S);
    const swRocker = markNamedPart(makeMesh(`power_switch_rocker_${si}`, swRockerGeo, active ? matGlow : matTrim, !active));
    swRocker.position.set(L.ctrlX + sx, swY, bayFloorZ + 0.008 * S);
    swRocker.rotation.x = active ? -0.18 : 0.18;
    const swStrip = makeMesh(`power_switch_mark_${si}`, swStripGeo, matMetal, false);
    swStrip.position.set(L.ctrlX + sx, swY + (active ? 0.006 * S : -0.006 * S), bayFloorZ + 0.015 * S);
    animGroup.add(swFrame, swRocker, swStrip);
  }
  swFrameGeo.dispose();
  swRockerGeo.dispose();
  swStripGeo.dispose();

  const ledY = bayY - 0.098 * S;
  const ledBezel = makeMesh('power_led_bezel', new THREE.TorusGeometry(L.rLed * 1.15, 0.0025 * S, 8, 12), matMetal);
  ledBezel.position.set(L.ctrlX, ledY, bayFloorZ + 0.004 * S);
  const ledJewel = markNamedPart(makeMesh('power_led_jewel', new THREE.SphereGeometry(L.rLed, 10, 8), matGlow, false));
  ledJewel.position.set(L.ctrlX, ledY, bayFloorZ + 0.006 * S);
  animGroup.add(ledBezel, ledJewel);

  // Front brand badge decal below control bay (+Z) & side ventilation louvers (+X)
  const matBrandDecal = makeCanvasDecal('mat_rad_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF2F6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THERMO-FIN', w * 0.5, h * 0.64, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('brand_badge_front', ctrlBody, matBrandDecal, [L.ctrlW * 0.72, 0.026 * S], {
    face: '+z', offsetUV: [0, -0.155 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const louverGeo = makeRoundedBox(0.008 * S, 0.008 * S, L.ctrlD * 0.56, 0.0025 * S, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`side_vent_louver_${li + 1}`, louverGeo, matDarkMetal);
    louver.position.set(L.ctrlX + L.ctrlW * 0.5 + 0.001 * S, L.finBotY + 0.095 * S + li * 0.022 * S, 0);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Rear (-Z) cord-wrap cleat, coiled power cord, molded 3-pin plug & safety nameplate
  const rearZ = -L.ctrlD * 0.5;
  const hookPostGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  const hookTabGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const hookTopY = finMidY + 0.085 * S;
  const hookBotY = finMidY - 0.085 * S;

  for (const [tag, hy, tabShift] of [['upper', hookTopY, 0.008 * S], ['lower', hookBotY, -0.008 * S]]) {
    const post = makeMesh(`cord_hook_post_${tag}`, hookPostGeo, matTrim);
    post.position.set(L.ctrlX, hy, rearZ - 0.010 * S);
    const tab = makeMesh(`cord_hook_tab_${tag}`, hookTabGeo, matTrim);
    tab.position.set(L.ctrlX, hy + tabShift, rearZ - 0.022 * S);
    animGroup.add(post, tab);
  }
  hookPostGeo.dispose();
  hookTabGeo.dispose();

  const cordPts = [];
  for (let ci = 0; ci < 16; ci++) {
    const a = (ci / 16) * Math.PI * 2;
    cordPts.push([
      L.ctrlX + Math.cos(a) * 0.024 * S,
      finMidY + Math.sin(a) * 0.098 * S,
      rearZ - 0.012 * S - Math.cos(a * 2) * 0.002 * S
    ]);
  }
  const cordLoopGeo = makeTaperedTube(cordPts, L.rCord, 24, 8, { closed: true, profile: 'round' });
  const cordLoop = markNamedPart(makeMesh('power_cord_coil', cordLoopGeo, matCord));
  animGroup.add(cordLoop);
  cordLoopGeo.dispose();

  const plugBody = makeMesh('power_plug_body', makeRoundedBox(0.028 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.4), matTrim);
  plugBody.position.set(L.ctrlX - 0.022 * S, hookBotY - 0.012 * S, rearZ - 0.020 * S);
  animGroup.add(plugBody);
  const prongGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.4);
  for (const [pi, px] of [[1, -0.007 * S], [2, 0.007 * S]]) {
    const prong = makeMesh(`power_plug_prong_${pi}`, prongGeo, matMetal);
    prong.position.set(L.ctrlX - 0.022 * S + px, hookBotY - 0.034 * S, rearZ - 0.020 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_rad_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECEF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343A44';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DO NOT COVER', w * 0.5, 42, w - 28);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('220-240V ~ 2000W', w * 0.5, 76, w - 28);
    ctx2d.fillText('IP24 THERMAL SAFE', w * 0.5, 104, w - 28);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

  mountSurfaceDecal('rear_spec_plate', ctrlBody, matSpecDecal, [L.ctrlW * 0.72, 0.044 * S], {
    face: '-z', offsetUV: [0, 0.165 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Twin arched steel caster crossbars + U-bolt clamps + 4 swivel caster wheels
  const casterSpanZ = 0.106 * S;
  const barXList = [
    ['l', L.finStartX + L.finPitch * 0.5],
    ['r', L.finEndX - L.finPitch * 0.5]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.014 * S, casterSpanZ * 2 + 0.040 * S, 0.005 * S, 1, 2.4));
  const stemGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.024 * S], [0, 0.024 * S]], 8);
  const forkGeo = makeRoundedBox(0.022 * S, 0.028 * S, 0.028 * S, 0.005 * S, 1, 2.4);
  const wheelGeo = makeLatheProfile([
    [0, -L.casterWheelW * 0.5],
    [L.rCaster * 0.86, -L.casterWheelW * 0.5],
    [L.rCaster, -L.casterWheelW * 0.34],
    [L.rCaster, L.casterWheelW * 0.34],
    [L.rCaster * 0.86, L.casterWheelW * 0.5],
    [0, L.casterWheelW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([[0, -L.casterWheelW * 0.58], [L.rCaster * 0.44, -L.casterWheelW * 0.58], [L.rCaster * 0.44, L.casterWheelW * 0.58], [0, L.casterWheelW * 0.58]], 10);

  for (const [bxTag, bx] of barXList) {
    const bar = markNamedPart(makeMesh(`caster_crossbar_${bxTag}`, barGeo, matDarkMetal));
    bar.position.set(bx, L.crossbarY, 0);
    animGroup.add(bar);

    for (const [czTag, czSign] of [['f', 1], ['b', -1]]) {
      makeStrutBetween(`crossbar_clamp_${bxTag}_${czTag}`, [bx, L.crossbarY, czSign * 0.018 * S], [bx, L.finBotY + 0.072 * S, 0], 0.008 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });

      const cz = czSign * casterSpanZ;
      const stem = makeMesh(`caster_stem_${bxTag}_${czTag}`, stemGeo, matMetal);
      stem.position.set(bx, L.rCaster + 0.012 * S, cz);
      const fork = makeMesh(`caster_fork_${bxTag}_${czTag}`, forkGeo, matDarkMetal);
      fork.position.set(bx, L.rCaster + 0.006 * S, cz);
      const wheel = markNamedPart(makeMesh(`caster_wheel_${bxTag}_${czTag}`, wheelGeo, matRubber));
      wheel.rotation.z = -Math.PI * 0.5;
      wheel.position.set(bx, L.rCaster, cz);
      const hub = makeMesh(`caster_hub_${bxTag}_${czTag}`, hubGeo, matMetal);
      hub.rotation.z = -Math.PI * 0.5;
      hub.position.set(bx, L.rCaster, cz);
      animGroup.add(stem, fork, wheel, hub);
    }
  }
  barGeo.dispose();
  stemGeo.dispose();
  forkGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();

  // 5. Optional top clip-on chrome towel warming bar (towel_bar_pivot)
  if (L.hasTowelBar) {
    const railX1 = L.finStartX + L.finPitch;
    const railX2 = L.finEndX - L.finPitch;
    const railSpan = Math.max(0.12 * S, railX2 - railX1);
    const railMidX = (railX1 + railX2) * 0.5;
    const clampGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, 2.4);

    for (const [rtTag, rx] of [['l', railX1], ['r', railX2]]) {
      const clampMesh = makeMesh(`towel_bar_clamp_${rtTag}`, clampGeo, matTrim);
      clampMesh.position.set(rx, L.finTopY - 0.004 * S, 0);
      animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    const towelPivot = markNamedPart(mountPivotAtLocal('towel_bar_pivot', animGroup, [railMidX, L.finTopY + 0.004 * S, 0], {
      role: 'towel_bar_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-90, 0] },
      defaultOpenRatio: 0
    }));
    const halfSpan = railSpan * 0.5;
    const railPts = [
      [-halfSpan, -0.006 * S, 0],
      [-halfSpan, 0.048 * S, 0],
      [-halfSpan + 0.020 * S, 0.062 * S, 0],
      [halfSpan - 0.020 * S, 0.062 * S, 0],
      [halfSpan, 0.048 * S, 0],
      [halfSpan, -0.006 * S, 0]
    ];
    const railGeo = makeTaperedTube(railPts, L.rRail, 22, 10, { profile: 'round' });
    const railMesh = markNamedPart(makeMesh('towel_warming_bar', railGeo, matMetal));
    towelPivot.add(railMesh);
    railGeo.dispose();
  }

  // 6. Sockets & Analytical Physics Colliders
  addSocket('top_stack', animGroup, [0, L.hasTowelBar ? L.finTopY + 0.072 * S : L.finTopY + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.ctrlW * 0.5, L.finTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_radiator_main',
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