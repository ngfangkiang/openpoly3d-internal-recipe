// Asset: portable_oil_heater | Pack: interior | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi portable oil-filled radiator heater with ribbed fins,
// recessed thermostat control panel, swivel casters, cord wrap, and optional towel rail.

export const meta = {
  id: 'portable_oil_heater',
  name: 'Portable Oil Heater',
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
  affordances: ['placeable_floor', 'heat_source', 'interactive_dial', 'customizable_colorway'],
  sceneTags: ['heater', 'radiator', 'oil_heater', 'appliance', 'interior', 'home', 'cozy', 'winter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of radiator fins for heat-shimmer VFX or drying accessories',
    power_cord_port: 'Rear lower strain-relief outlet for power cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ivory_classic',
      options: ['ivory_classic', 'matte_charcoal', 'sage_nordic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finCount: {
      type: 'number',
      group: 'proportion',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasTowelRail: {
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
      label: 'Classic Ivory 7-Fin',
      values: { colorway: 'ivory_classic', accentColor: '', finCount: 7, hasTowelRail: true, heatLevel: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage 5-Fin',
      values: { colorway: 'sage_nordic', accentColor: '', finCount: 5, hasTowelRail: false, heatLevel: 0.25, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Charcoal 11-Fin',
      values: { colorway: 'matte_charcoal', accentColor: '', finCount: 11, hasTowelRail: true, heatLevel: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Cozy Night Warmth',
      values: { colorway: 'matte_charcoal', accentColor: '#FF6A1A', finCount: 9, hasTowelRail: true, heatLevel: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal 9-Fin No Rail',
      values: { colorway: 'ivory_classic', accentColor: '#FF9E2C', finCount: 9, hasTowelRail: false, heatLevel: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cozy_floor_lamp',
    'knit_throw_armchair',
    'ceramic_humidifier',
    'wooden_side_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ivory_classic', 'matte_charcoal', 'sage_nordic'], 'ivory_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finCount = clampInt(options.finCount, 5, 11, 7);
  const hasTowelRail = options.hasTowelRail !== undefined ? Boolean(options.hasTowelRail) : true;
  const heatLevel = clamp(options.heatLevel, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, finCount, hasTowelRail, heatLevel, nightMode, scale: S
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
    ivory_classic: {
      body: '#EFE9DD',
      trim: '#363C45',
      metal: '#C5CFD8',
      rubber: '#252930',
      switchCap: '#D95338',
      led: '#FF8A2B'
    },
    matte_charcoal: {
      body: '#3B414B',
      trim: '#23272E',
      metal: '#D4A24C',
      rubber: '#1C1F24',
      switchCap: '#E06C2B',
      led: '#FF6A1A'
    },
    sage_nordic: {
      body: '#9EB5A4',
      trim: '#464F4B',
      metal: '#D2D8D5',
      rubber: '#2A2F2D',
      switchCap: '#E07A5F',
      led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ivory_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const finPitch = 0.042 * S;
  const finThick = 0.022 * S;
  const finArraySpan = (finCount - 1) * finPitch;
  const panelD = 0.078 * S;
  const rearCapD = 0.026 * S;
  const totalZ = finArraySpan + finThick + panelD + rearCapD;
  const zPanelCenter = totalZ * 0.5 - panelD * 0.5;
  const zFirstFin = zPanelCenter - panelD * 0.5 - finPitch * 0.45;
  const zLastFin = zFirstFin - finArraySpan;
  const zRearCap = zLastFin - finThick * 0.5 - rearCapD * 0.42;

  const rWheel = 0.021 * S;
  const wheelW = 0.024 * S;
  const outriggerY = rWheel * 2.0 + 0.014 * S;
  const finBotY = outriggerY + 0.024 * S;
  const finH = 0.51 * S;
  const finTopY = finBotY + finH;

  const L = strictLayout({
    S,
    finCount,
    hasTowelRail: hasTowelRail ? 1 : 0,
    finW: 0.156 * S,
    finH,
    finThick,
    finPitch,
    finBotY,
    finTopY,
    finCenterY: finBotY + finH * 0.5,
    panelW: 0.164 * S,
    panelH: finH + 0.012 * S,
    panelD,
    rearCapD,
    totalZ,
    zPanelCenter,
    zPanelFront: zPanelCenter + panelD * 0.5,
    zFirstFin,
    zLastFin,
    zRearCap,
    rWheel,
    wheelW,
    outriggerY,
    outriggerW: 0.255 * S,
    outriggerD: 0.040 * S,
    rPipe: 0.018 * S,
    rDial: 0.024 * S,
    rRail: 0.0085 * S,
    rCord: 0.0055 * S
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.4);
  const matBody = makeMat('mat_heater_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.08,
    clearcoat: 0.22,
    clearcoatRoughness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_heater_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_heater_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_heater_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSwitch = makeMat('mat_heater_switch', 'secondary_trim', {
    color: pal.switchCap,
    roughness: 0.46,
    metalness: 0.04
  });

  const activeLedDay = heatLevel > 0.01 ? 0.45 + heatLevel * 0.45 : 0.08;
  const activeLedNight = heatLevel > 0.01 ? 1.45 + heatLevel * 0.65 : 0.35;
  const matLed = makeMat('mat_heater_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? activeLedNight : activeLedDay,
    dayEmissive: ledHex,
    dayEmissiveIntensity: activeLedDay,
    nightEmissive: ledHex,
    nightEmissiveIntensity: activeLedNight,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ivory_classic;
    const gHex = rHex(applied.accentColor, p.led);
    const hl = clamp(applied.heatLevel, 0.0, 1.0, 0.5);
    const dayInt = hl > 0.01 ? 0.45 + hl * 0.45 : 0.08;
    const nightInt = hl > 0.01 ? 1.45 + hl * 0.65 : 0.35;
    if (matByName.mat_heater_body) matByName.mat_heater_body.color.set(p.body);
    if (matByName.mat_heater_trim) matByName.mat_heater_trim.color.set(p.trim);
    if (matByName.mat_heater_metal) matByName.mat_heater_metal.color.set(p.metal);
    if (matByName.mat_heater_rubber) matByName.mat_heater_rubber.color.set(p.rubber);
    if (matByName.mat_heater_switch) matByName.mat_heater_switch.color.set(p.switchCap);
    if (matByName.mat_heater_led) {
      matByName.mat_heater_led.color.set(gHex);
      setDayEmissive(matByName.mat_heater_led, gHex, dayInt);
      setNightEmissive(matByName.mat_heater_led, gHex, nightInt);
    }
  });

  // ---- 1. Primary Radiator Fin Array & Internal Oil Manifold Pipes ----
  const finMainGeo = makeRoundedBox(L.finW, L.finH, L.finThick, 0.010 * S, 2, smoothVal);
  const finRibGeo = makeRoundedBox(0.026 * S, L.finH * 0.74, L.finThick + 0.008 * S, 0.005 * S, 1, 2.5);

  for (let i = 0; i < L.finCount; i++) {
    const zPos = L.zFirstFin - i * L.finPitch;
    const fin = makeMesh(`radiator_fin_${i + 1}`, finMainGeo, matBody);
    fin.position.set(0, L.finCenterY, zPos);
    if (i === 0 || i === L.finCount - 1) markNamedPart(fin);
    animGroup.add(fin);

    for (const [rIdx, rx] of [[-0.036 * S, 1], [0.036 * S, 2]]) {
      const rib = makeMesh(`radiator_fin_${i + 1}_rib_${rx}`, finRibGeo, matBody);
      rib.position.set(rIdx, L.finCenterY, zPos);
      animGroup.add(rib);
    }
  }
  finMainGeo.dispose();
  finRibGeo.dispose();

  const manifoldLen = (L.zPanelCenter - L.zRearCap) - 0.01 * S;
  const manifoldMidZ = (L.zPanelCenter + L.zRearCap) * 0.5;
  const manifoldGeo = makeLatheProfile([
    [0, -manifoldLen * 0.5],
    [L.rPipe, -manifoldLen * 0.5],
    [L.rPipe, manifoldLen * 0.5],
    [0, manifoldLen * 0.5]
  ], 12);
  for (const [mTag, my] of [['bot', L.finBotY + 0.055 * S], ['top', L.finTopY - 0.055 * S]]) {
    const pipe = markNamedPart(makeMesh(`oil_manifold_${mTag}`, manifoldGeo, matBody));
    pipe.rotation.x = Math.PI * 0.5;
    pipe.position.set(0, my, manifoldMidZ);
    animGroup.add(pipe);
  }
  manifoldGeo.dispose();

  // ---- 2. Front Control Panel Housing (+Z), Recessed Bay, Dial & Switches ----
  const panelGeo = makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.016 * S, 2, smoothVal);
  const panelMesh = markNamedPart(makeMesh('control_panel_housing', panelGeo, matBody));
  panelMesh.position.set(0, L.finCenterY + 0.004 * S, L.zPanelCenter);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const recessW = L.panelW * 0.78;
  const recessH = 0.215 * S;
  const recessD = 0.022 * S;
  const recessY = L.finTopY - 0.145 * S;
  const controlBayGeo = makeRecessedPanel(recessW, recessH, recessD, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const controlBay = markNamedPart(makeMesh('control_panel_bay', controlBayGeo, matTrim));
  controlBay.position.set(0, recessY, L.zPanelFront + 0.002 * S);
  animGroup.add(controlBay);
  controlBayGeo.dispose();

  const matDialScale = makeCanvasDecal('mat_thermostat_scale_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#5CA4D6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 0.78, Math.PI * 1.35);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 1.35, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E84D3D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#DCE3EC';
    ctx2d.lineWidth = 3;
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.43, cy + Math.sin(a) * h * 0.43);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TEMP', cx, h * 0.87, w * 0.52);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.12, clipCircle: true });

  const dialY = recessY + 0.044 * S;
  const dialFaceGeo = makeLatheProfile([
    [0, -0.005 * S],
    [L.rDial * 1.42, -0.005 * S],
    [L.rDial * 1.42, 0.005 * S],
    [0, 0.005 * S]
  ], 16);
  const dialBacking = makeMesh('thermostat_dial_backing', dialFaceGeo, matTrim);
  dialBacking.rotation.x = Math.PI * 0.5;
  dialBacking.position.set(0, dialY, L.zPanelFront + 0.004 * S);
  animGroup.add(dialBacking);
  dialFaceGeo.dispose();

  mountSurfaceDecal('thermostat_scale_face', dialBacking, matDialScale, [L.rDial * 2.55, L.rDial * 2.55], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const dialPivot = markNamedPart(mountPivotAtLocal('thermostat_dial_pivot', animGroup, [0, dialY, L.zPanelFront + 0.012 * S], {
    role: 'thermostat_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-130, 130] }
  }));
  const dialOffset = makeOffsetGroup(dialPivot, 'thermostat_dial_offset', { rot: [0, 0, -(heatLevel - 0.5) * 2.15] });

  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 0.96, 0],
    [L.rDial, 0.004 * S],
    [L.rDial * 0.92, 0.018 * S],
    [L.rDial * 0.78, 0.021 * S],
    [0, 0.021 * S]
  ], 16);
  const dialKnob = makeMesh('thermostat_dial_knob', dialKnobGeo, matMetal);
  dialKnob.rotation.x = Math.PI * 0.5;
  const dialPointer = makeMesh('thermostat_dial_pointer', makeRoundedBox(0.006 * S, L.rDial * 0.86, 0.009 * S, 0.002 * S, 1, 2.4), matSwitch);
  dialPointer.position.set(0, L.rDial * 0.34, 0.018 * S);
  dialOffset.add(dialKnob, dialPointer);
  dialKnobGeo.dispose();

  const switchY = recessY - 0.056 * S;
  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const [sIdx, sx, active] of [[1, -0.024 * S, heatLevel >= 0.25], [2, 0.024 * S, heatLevel >= 0.75]]) {
    const sw = markNamedPart(makeMesh(`power_switch_${sIdx}`, rockerGeo, active ? matSwitch : matTrim));
    sw.position.set(sx, switchY, L.zPanelFront + 0.008 * S);
    sw.rotation.x = active ? -0.18 : 0.16;
    animGroup.add(sw);
  }
  rockerGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.006 * S], [0.008 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matMetal);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, switchY + 0.036 * S, L.zPanelFront + 0.004 * S);
  const ledLens = markNamedPart(makeMesh('power_indicator_led', new THREE.SphereGeometry(0.0072 * S, 10, 8), matLed, false));
  ledLens.position.set(0, switchY + 0.036 * S, L.zPanelFront + 0.010 * S);
  animGroup.add(ledBezel, ledLens);
  ledBezelGeo.dispose();

  // Top carry handle & lower front louvers + cord wrap
  const handleArchGeo = makeTaperedTube([
    [-0.046 * S, L.finTopY - 0.002 * S, L.zPanelCenter],
    [-0.044 * S, L.finTopY + 0.036 * S, L.zPanelCenter],
    [0, L.finTopY + 0.042 * S, L.zPanelCenter],
    [0.044 * S, L.finTopY + 0.036 * S, L.zPanelCenter],
    [0.046 * S, L.finTopY - 0.002 * S, L.zPanelCenter]
  ], 0.010 * S, 14, 8, { profile: 'round' });
  const topHandle = markNamedPart(makeMesh('carry_handle_top', handleArchGeo, matTrim));
  animGroup.add(topHandle);
  handleArchGeo.dispose();

  const louverGeo = makeRoundedBox(L.panelW * 0.68, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  for (let lv = 0; lv < 4; lv++) {
    const slat = makeMesh(`front_vent_louver_${lv + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.finBotY + 0.205 * S + lv * 0.019 * S, L.zPanelFront + 0.002 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cordHookYTop = L.finBotY + 0.145 * S;
  const cordHookYBot = L.finBotY + 0.055 * S;
  for (const [tag, cy, sgnY] of [['top', cordHookYTop, 1], ['bot', cordHookYBot, -1]]) {
    const hookGeo = makeTaperedTube([
      [0, cy, L.zPanelFront - 0.008 * S],
      [0, cy, L.zPanelFront + 0.024 * S],
      [0, cy + sgnY * 0.018 * S, L.zPanelFront + 0.028 * S]
    ], [0.009 * S, 0.008 * S, 0.007 * S], 10, 8, { profile: 'strap', aspect: 1.8 });
    const hook = makeMesh(`cord_wrap_hook_${tag}`, hookGeo, matTrim);
    animGroup.add(hook);
    hookGeo.dispose();
  }
  const cordLoopGeo = makeTaperedTube([
    [-0.016 * S, cordHookYTop + 0.004 * S, L.zPanelFront + 0.014 * S],
    [0.016 * S, cordHookYTop + 0.004 * S, L.zPanelFront + 0.014 * S],
    [0.018 * S, cordHookYBot - 0.004 * S, L.zPanelFront + 0.014 * S],
    [-0.018 * S, cordHookYBot - 0.004 * S, L.zPanelFront + 0.014 * S]
  ], L.rCord, 18, 8, { closed: true });
  const cordCoil = markNamedPart(makeMesh('power_cord_coil', cordLoopGeo, matRubber));
  animGroup.add(cordCoil);
  cordLoopGeo.dispose();

  // ---- 3. Rear Safety Shield, Rating Plate Decal & Strain Relief (-Z Polish) ----
  const rearShieldGeo = makeRoundedBox(L.finW * 0.90, L.finH * 0.94, L.rearCapD, 0.010 * S, 2, smoothVal);
  const rearShield = markNamedPart(makeMesh('rear_end_shield', rearShieldGeo, matBody));
  rearShield.position.set(0, L.finCenterY, L.zRearCap);
  animGroup.add(rearShield);
  rearShieldGeo.dispose();

  const matRatingPlate = makeCanvasDecal('mat_heater_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OIL RADIATOR 2200W', 18, 36, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('230V~ 50Hz  IPX0  DO NOT COVER', 18, 64, w - 36);
    ctx2d.fillStyle = '#D95338';
    ctx2d.fillRect(18, 80, w - 36, 10);
    ctx2d.fillStyle = '#2E343E';
    for (let bx = 20; bx < w - 24; bx += 10) {
      ctx2d.fillRect(bx, 98, bx % 20 === 0 ? 5 : 2, 16);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('rear_rating_plate', rearShield, matRatingPlate, [0.102 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.011 * S, 0.014 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const rearGrommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  rearGrommet.rotation.x = -Math.PI * 0.5;
  rearGrommet.position.set(0, L.finBotY + 0.065 * S, L.zRearCap - L.rearCapD * 0.5 + 0.004 * S);
  animGroup.add(rearGrommet);
  grommetGeo.dispose();

  // ---- 4. Swivel Caster Outrigger Bars & 4 Sculpted Caster Wheels ----
  const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outriggerW, 0.016 * S, L.outriggerD, 0.005 * S, 2, 2.5));
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.28],
    [L.rWheel, L.wheelW * 0.28],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -(L.wheelW * 0.5 + 0.003 * S)],
    [L.rWheel * 0.45, -(L.wheelW * 0.5 + 0.003 * S)],
    [L.rWheel * 0.45, L.wheelW * 0.5 + 0.003 * S],
    [0, L.wheelW * 0.5 + 0.003 * S]
  ], 10);
  const forkGeo = makeRoundedBox(L.wheelW + 0.010 * S, 0.024 * S, 0.024 * S, 0.004 * S, 1, 2.5);

  const zOutFront = L.zFirstFin - L.finPitch * 0.45;
  const zOutRear = L.zLastFin + L.finPitch * 0.45;

  for (const [oTag, oz] of [['front', zOutFront], ['rear', zOutRear]]) {
    const bar = markNamedPart(makeMesh(`caster_outrigger_${oTag}`, outriggerGeo, matTrim));
    bar.position.set(0, L.outriggerY, oz);
    animGroup.add(bar);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cx = sx * (L.outriggerW * 0.5 - 0.022 * S);

      makeStrutBetween(
        `outrigger_clamp_${oTag}_${sideTag}`,
        [sx * 0.028 * S, L.outriggerY + 0.004 * S, oz],
        [sx * 0.018 * S, L.finBotY + 0.048 * S, oz],
        0.008 * S,
        matMetal,
        { parent: animGroup, embed: 0.012 * S }
      );

      const fork = makeMesh(`caster_fork_${oTag}_${sideTag}`, forkGeo, matMetal);
      fork.position.set(cx, L.outriggerY - 0.014 * S, oz);
      animGroup.add(fork);

      const wheel = markNamedPart(makeMesh(`caster_wheel_${oTag}_${sideTag}`, wheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, oz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${oTag}_${sideTag}`, hubGeo, matMetal);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, oz);
      animGroup.add(hub);
    }
  }
  outriggerGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();
  forkGeo.dispose();

  // ---- 5. Optional Structure Knob: Wrap-Around Chrome Towel Warming Rail ----
  if (hasTowelRail) {
    const railY = L.finTopY - 0.085 * S;
    const railX = L.finW * 0.5 + 0.042 * S;
    const zRailFront = L.zFirstFin + 0.006 * S;
    const zRailRear = L.zLastFin - 0.006 * S;

    for (const sgn of [-1, 1]) {
      const sTag = sgn > 0 ? 'l' : 'r';
      const railTubeGeo = makeTaperedTube([
        [sgn * (L.finW * 0.5 - 0.006 * S), railY, zRailFront],
        [sgn * railX, railY, zRailFront],
        [sgn * railX, railY, zRailRear],
        [sgn * (L.finW * 0.5 - 0.006 * S), railY, zRailRear]
      ], L.rRail, 20, 10, { profile: 'round' });
      const railMesh = markNamedPart(makeMesh(`towel_warming_rail_${sTag}`, railTubeGeo, matMetal));
      animGroup.add(railMesh);
      railTubeGeo.dispose();

      for (const [bTag, bz] of [['f', zRailFront], ['b', zRailRear]]) {
        const bracket = makeMesh(
          `towel_rail_clamp_${sTag}_${bTag}`,
          bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.005 * S, 1, 2.5)),
          matTrim
        );
        bracket.position.set(sgn * (L.finW * 0.5 + 0.002 * S), railY, bz);
        animGroup.add(bracket);
      }
    }
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.finTopY + 0.008 * S, (L.zFirstFin + L.zLastFin) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('power_cord_port', animGroup, [0, L.finBotY + 0.065 * S, L.zRearCap - L.rearCapD * 0.5 - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_oil_heater_body',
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