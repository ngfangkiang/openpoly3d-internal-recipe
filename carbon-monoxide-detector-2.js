// Asset: carbon_monoxide_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted CO safety detector with recessed LCD, siren grille, side sensor pod & hinged battery bay.

export const meta = {
  id: 'carbon_monoxide_detector',
  name: 'Carbon Monoxide Detector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'alarm_trigger', 'customizable_colorway'],
  sceneTags: ['safety', 'detector', 'sensor', 'alarm', 'wall', 'trigger', 'industrial', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting anchor flush against vertical wall surfaces',
    interior_socket: 'Inside recessed battery and service bay behind hinged access door',
    top_stack: 'Top crown anchor for alert status VFX or overhead conduit fittings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'industrial_amber', 'tactical_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Clinical Wall CO Detector',
      values: { colorway: 'clinical_white', accentColor: '', bodyWidth: 0.32, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Residential Unit',
      values: { colorway: 'clinical_white', accentColor: '', bodyWidth: 0.26, hasProtectiveCage: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Caged Unit',
      values: { colorway: 'industrial_amber', accentColor: '', bodyWidth: 0.40, hasProtectiveCage: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Alarm Triggered',
      values: { colorway: 'tactical_slate', accentColor: '#FF3B4E', bodyWidth: 0.34, hasProtectiveCage: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Service Bay Open (Amber)',
      values: { colorway: 'industrial_amber', accentColor: '#00E5FF', bodyWidth: 0.36, hasProtectiveCage: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull_station',
    'industrial_smoke_sensor',
    'emergency_strobe_beacon',
    'wall_junction_breaker_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'industrial_amber', 'tactical_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.26, 0.40, 0.32);
  const hasProtectiveCage = Boolean(options.hasProtectiveCage);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasProtectiveCage, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white:   { body: '#EDF2F7', trim: '#3B4452', metal: '#B8C4D0', rubber: '#2D343E', alarm: '#FF3B4E', power: '#2ECC71', fault: '#FF9E2C', lcdBg: '#9CB4A4' },
    industrial_amber: { body: '#E59A28', trim: '#2E343F', metal: '#D4A24C', rubber: '#242932', alarm: '#FF3B4E', power: '#3FB950', fault: '#FFD166', lcdBg: '#A6B89C' },
    tactical_slate:   { body: '#4A5362', trim: '#252B35', metal: '#B8C4D0', rubber: '#1D222A', alarm: '#00E5FF', power: '#2ECC71', fault: '#FF9E2C', lcdBg: '#7FA6B0' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const alarmHex = resolveHex(accentColor, pal.alarm);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.24 * S;
  const bodyD = 0.088 * S;
  const backPlateW = bodyW * 0.90;
  const backPlateH = bodyH * 0.88;
  const backPlateD = 0.016 * S;
  const bodyCenterZ = backPlateD + bodyD * 0.5 - 0.004 * S;
  const frontZ = backPlateD + bodyD - 0.004 * S;

  const lcdW = bodyW * 0.44;
  const lcdH = bodyH * 0.34;
  const lcdD = 0.018 * S;
  const lcdX = bodyW * 0.19;
  const lcdY = bodyH * 0.18;

  const rSiren = bodyH * 0.175;
  const sirenX = -bodyW * 0.25;
  const sirenY = bodyH * 0.16;

  const bayW = bodyW * 0.44;
  const bayH = bodyH * 0.30;
  const bayD = 0.022 * S;
  const bayX = bodyW * 0.19;
  const bayY = -bodyH * 0.23;
  const bayFrontZ = frontZ + 0.008 * S;

  const btnX = -bodyW * 0.24;
  const btnY = -bodyH * 0.22;
  const rBtn = 0.026 * S;

  const rPod = 0.032 * S;
  const podLen = 0.044 * S;
  const rLed = 0.0075 * S;
  const rBat = 0.0095 * S;
  const batLen = bayH * 0.68;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, backPlateW, backPlateH, backPlateD, bodyCenterZ, frontZ,
    lcdW, lcdH, lcdD, lcdX, lcdY,
    rSiren, sirenX, sirenY,
    bayW, bayH, bayD, bayX, bayY, bayFrontZ,
    btnX, btnY, rBtn, rPod, podLen, rLed, rBat, batLen,
    hasProtectiveCage
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matBody = makeMat('mat_co_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_co_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_co_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_co_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_co_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matAlarmLed = makeMat('mat_co_alarm_led', 'emissive_core', {
    color: alarmHex, roughness: 0.14, metalness: 0.10,
    emissive: alarmHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: alarmHex, dayEmissiveIntensity: 0.22,
    nightEmissive: alarmHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_co_power_led', 'emissive_core', {
    color: pal.power, roughness: 0.14, metalness: 0.10,
    emissive: pal.power, emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: pal.power, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.power, nightEmissiveIntensity: 0.95
  });
  const matFaultLed = makeMat('mat_co_fault_led', 'emissive_core', {
    color: pal.fault, roughness: 0.18, metalness: 0.10,
    emissive: pal.fault, emissiveIntensity: nightMode ? 0.55 : 0.08,
    dayEmissive: pal.fault, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.fault, nightEmissiveIntensity: 0.55
  });
  const matBatteryWrap = makeMat('mat_co_battery_wrap', 'cloth_accent', {
    color: '#C87D28', roughness: 0.42, metalness: 0.22
  });

  const matLcdDecal = makeCanvasDecal('mat_co_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = nightMode ? '#2A1418' : pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = nightMode ? '#FF3B4E' : '#31423A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = nightMode ? '#FF5A6E' : '#1E2C25';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('CO LEVEL · PPM', 28, 54, w - 56);
    ctx2d.font = 'bold 116px monospace';
    ctx2d.fillText(nightMode ? '085' : '000', 28, 178, w - 150);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('PPM', w - 115, 174, 90);
    ctx2d.fillStyle = nightMode ? '#FF3B4E' : '#2E6F40';
    ctx2d.fillRect(28, 202, w - 56, 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText(nightMode ? 'ALARM · EVACUATE' : 'STATUS · NORMAL', 42, 226, w - 84);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.04,
    dayEmissive: pal.lcdBg, dayEmissiveIntensity: 0.10,
    nightEmissive: alarmHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matSirenDecal = makeCanvasDecal('mat_co_siren_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#4B5564';
    ctx2d.lineWidth = 8;
    for (const frac of [0.16, 0.28, 0.40]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#3A424E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.18 });

  const matDoorLabel = makeCanvasDecal('mat_co_door_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('2x AA BATTERY BAY', 24, 52, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TEST WEEKLY · CO SENSOR', 24, 94, w - 48);
  }, { width: 384, height: 128, roughness: 0.48, metalness: 0.08 });

  const matRearPlate = makeCanvasDecal('mat_co_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('MODEL CO-2040 · 3V DC', 22, 48, w - 44);
    ctx2d.font = '22px monospace';
    ctx2d.fillText('UL-2034 CERTIFIED UNIT', 22, 84, w - 44);
    ctx2d.fillText('REPLACE SENSOR: 7 YRS', 22, 114, w - 44);
  }, { width: 384, height: 144, roughness: 0.56, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const aHex = rHex(applied.accentColor, p.alarm);
    if (matByName.mat_co_body) matByName.mat_co_body.color.set(p.body);
    if (matByName.mat_co_trim) matByName.mat_co_trim.color.set(p.trim);
    if (matByName.mat_co_metal) matByName.mat_co_metal.color.set(p.metal);
    if (matByName.mat_co_rubber) matByName.mat_co_rubber.color.set(p.rubber);
    if (matByName.mat_co_alarm_led) {
      matByName.mat_co_alarm_led.color.set(aHex);
      setDayEmissive(matByName.mat_co_alarm_led, aHex, 0.22);
      setNightEmissive(matByName.mat_co_alarm_led, aHex, 1.55);
    }
    if (matByName.mat_co_power_led) {
      matByName.mat_co_power_led.color.set(p.power);
      setDayEmissive(matByName.mat_co_power_led, p.power, 0.35);
      setNightEmissive(matByName.mat_co_power_led, p.power, 0.95);
    }
    if (matByName.mat_co_fault_led) {
      matByName.mat_co_fault_led.color.set(p.fault);
      setDayEmissive(matByName.mat_co_fault_led, p.fault, 0.08);
      setNightEmissive(matByName.mat_co_fault_led, p.fault, 0.55);
    }
    if (matByName.mat_co_lcd_decal) {
      setDayEmissive(matByName.mat_co_lcd_decal, p.lcdBg, 0.10);
      setNightEmissive(matByName.mat_co_lcd_decal, aHex, 0.85);
    }
  });

  // 1. Wall-mount backplate + rear wiring boss & rating decal (back_34 detail)
  const backPlateGeo = makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.010 * S, 2, 2.5);
  const backPlate = markNamedPart(makeMesh('co_wall_backplate', backPlateGeo, matTrim));
  backPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const gasketGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.008 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const pad = makeMesh(`co_wall_gasket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, gasketGeo, matRubber);
      pad.position.set(sx * (L.backPlateW * 0.40), sy * (L.backPlateH * 0.38), 0.004 * S);
      animGroup.add(pad);
    }
  }
  gasketGeo.dispose();

  mountSurfaceDecal('co_rear_rating_decal', backPlate, matRearPlate, [L.backPlateW * 0.56, L.backPlateH * 0.30], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Primary sculpted vinyl-chibi housing + front fascia trim ring
  const housingGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.024 * S, 2, smoothVal);
  const housingMesh = markNamedPart(makeMesh('co_main_housing', housingGeo, matBody));
  housingMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, L.bodyH * 0.88, 0.012 * S, 0.016 * S, 2, 2.6));
  const fasciaMesh = markNamedPart(makeMesh('co_front_fascia', fasciaGeo, matBody));
  fasciaMesh.position.set(0, 0, L.frontZ - 0.002 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // 3. Top & side intake louver vents (top_down & side detail)
  const topBayW = L.bodyW * 0.62;
  const topBayD = L.bodyD * 0.48;
  const topBayGeo = makeRecessedPanel(topBayW, 0.016 * S, topBayD, 0.008 * S, 0.011 * S, 0.003 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('co_top_vent_bay', topBayGeo, matTrim));
  topBay.position.set(0, L.bodyH * 0.5 + 0.002 * S, L.bodyCenterZ);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const louverGeo = makeRoundedBox(topBayW * 0.84, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`co_top_louver_${i + 1}`, louverGeo, matRubber);
    const zOff = (i - 1.5) * (topBayD * 0.20);
    fin.position.set(0, L.bodyH * 0.5 + 0.005 * S, L.bodyCenterZ + zOff);
    fin.rotation.x = 0.28;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const sideVentGeo = makeRoundedBox(0.010 * S, 0.006 * S, L.bodyD * 0.50, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const finL = makeMesh(`co_side_louver_l_${i + 1}`, sideVentGeo, matTrim);
    finL.position.set(L.bodyW * 0.5 - 0.002 * S, (i - 1.5) * 0.022 * S, L.bodyCenterZ);
    animGroup.add(finL);
  }
  sideVentGeo.dispose();

  // 4. Asymmetric right-side (-X) electrochemical CO sniffer pod
  const podSegs = lodSeg(18, 12);
  const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPod * 1.05, 0],
    [L.rPod * 1.05, L.podLen * 0.22],
    [L.rPod * 0.88, L.podLen * 0.30],
    [L.rPod * 0.88, L.podLen * 0.84],
    [L.rPod * 0.72, L.podLen],
    [0, L.podLen]
  ], podSegs));
  const podMesh = markNamedPart(makeMesh('co_side_sensor_pod', podGeo, matTrim));
  podMesh.rotation.z = Math.PI * 0.5;
  podMesh.position.set(-L.bodyW * 0.5 + 0.010 * S, L.bodyH * 0.06, L.bodyCenterZ);
  animGroup.add(podMesh);
  podGeo.dispose();

  const podCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPod * 0.80, 0],
    [L.rPod * 0.80, 0.010 * S],
    [L.rPod * 0.64, 0.014 * S],
    [0, 0.014 * S]
  ], podSegs));
  const podCap = makeMesh('co_sensor_pod_cap', podCapGeo, matMetal);
  podCap.rotation.z = Math.PI * 0.5;
  podCap.position.set(-L.bodyW * 0.5 - L.podLen + 0.014 * S, L.bodyH * 0.06, L.bodyCenterZ);
  animGroup.add(podCap);
  podCapGeo.dispose();

  // 5. Recessed LCD readout display + backlit decal + clear glass cover
  const lcdBayGeo = makeRecessedPanel(L.lcdW, L.lcdH, L.lcdD, 0.010 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const lcdBay = markNamedPart(makeMesh('co_lcd_bezel', lcdBayGeo, matTrim));
  lcdBay.position.set(L.lcdX, L.lcdY, L.frontZ + 0.005 * S);
  animGroup.add(lcdBay);
  lcdBayGeo.dispose();

  const lcdPlateGeo = makeRoundedBox(L.lcdW - 0.022 * S, L.lcdH - 0.022 * S, 0.004 * S, 0.001 * S, 1, 2.5);
  const lcdPlate = makeMesh('co_lcd_screen_backing', lcdPlateGeo, matTrim, false);
  lcdPlate.position.set(L.lcdX, L.lcdY, L.frontZ + 0.004 * S);
  animGroup.add(lcdPlate);
  lcdPlateGeo.dispose();

  mountSurfaceDecal('co_lcd_readout_decal', lcdPlate, matLcdDecal, [L.lcdW - 0.024 * S, L.lcdH - 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(L.lcdW - 0.020 * S, L.lcdH - 0.020 * S, 0.003 * S, 0.001 * S, 1, 2.5);
  const lcdGlass = makeMesh('co_lcd_glass_lens', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(L.lcdX, L.lcdY, L.frontZ + 0.012 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // 6. Circular piezo siren grille + circular acoustic decal + 3 status LEDs
  const sirenBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSiren, 0],
    [L.rSiren, 0.010 * S],
    [L.rSiren * 0.88, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(20, 14)));
  const sirenBezel = markNamedPart(makeMesh('co_siren_grille', sirenBezelGeo, matTrim));
  sirenBezel.rotation.x = Math.PI * 0.5;
  sirenBezel.position.set(L.sirenX, L.sirenY, L.frontZ + 0.002 * S);
  animGroup.add(sirenBezel);
  sirenBezelGeo.dispose();

  mountSurfaceDecal('co_siren_mesh_decal', sirenBezel, matSirenDecal, [L.rSiren * 1.62, L.rSiren * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const ledCollarGeo = new THREE.CylinderGeometry(L.rLed * 1.38, L.rLed * 1.50, 0.006 * S, 10);
  const ledDomeGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledDefs = [
    ['power', L.sirenX - 0.026 * S, matPowerLed],
    ['fault', L.sirenX, matFaultLed],
    ['alarm', L.sirenX + 0.026 * S, matAlarmLed]
  ];
  for (const [tag, lx, lMat] of ledDefs) {
    const collar = makeMesh(`co_led_collar_${tag}`, ledCollarGeo, matMetal);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(lx, L.sirenY - L.rSiren - 0.018 * S, L.frontZ + 0.005 * S);
    animGroup.add(collar);

    const dome = markNamedPart(makeMesh(`co_led_${tag}`, ledDomeGeo, lMat, false));
    dome.position.set(lx, L.sirenY - L.rSiren - 0.018 * S, L.frontZ + 0.008 * S);
    animGroup.add(dome);
  }
  ledCollarGeo.dispose();
  ledDomeGeo.dispose();

  // 7. Prismatic tactile Test / Silence push button
  const btnCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBtn * 1.25, 0],
    [L.rBtn * 1.22, 0.010 * S],
    [L.rBtn * 1.04, 0.013 * S],
    [0, 0.013 * S]
  ], lodSeg(16, 12)));
  const btnCollar = makeMesh('co_test_button_collar', btnCollarGeo, matMetal);
  btnCollar.rotation.x = Math.PI * 0.5;
  btnCollar.position.set(L.btnX, L.btnY, L.frontZ + 0.002 * S);
  animGroup.add(btnCollar);
  btnCollarGeo.dispose();

  const testBtnPivot = markNamedPart(mountPivotAtLocal('test_button_pivot', animGroup, [L.btnX, L.btnY, L.frontZ + 0.012 * S], {
    role: 'test_button',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.008 * S, 0] }
  }));
  const btnCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBtn * 0.94, 0],
    [L.rBtn * 0.92, 0.009 * S],
    [L.rBtn * 0.72, 0.013 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 12));
  const btnCap = markNamedPart(makeMesh('co_test_button_cap', btnCapGeo, matRubber));
  btnCap.rotation.x = Math.PI * 0.5;
  testBtnPivot.add(btnCap);
  btnCapGeo.dispose();

  // 8. Recessed lower-left battery/service bay + twin AA batteries + hinged door_l_pivot
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.009 * S, L.bayD * 0.76, 0.003 * S, { face: '+z' });
  const bayMesh = markNamedPart(makeMesh('co_battery_bay', bayGeo, matTrim));
  bayMesh.position.set(L.bayX, L.bayY, L.bayFrontZ - L.bayD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const batGeo = makeLatheProfile([
    [0, -L.batLen * 0.5],
    [L.rBat, -L.batLen * 0.5],
    [L.rBat, L.batLen * 0.44],
    [L.rBat * 0.55, L.batLen * 0.46],
    [L.rBat * 0.55, L.batLen * 0.52],
    [0, L.batLen * 0.52]
  ], 12);
  const contactGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.010 * S, 0.001 * S, 1, 2.5);
  for (const [bIdx, bx] of [[1, -L.bayW * 0.16], [2, L.bayW * 0.16]]) {
    const bat = makeMesh(`co_aa_battery_${bIdx}`, batGeo, matBatteryWrap);
    bat.position.set(L.bayX + bx, L.bayY, L.bayFrontZ - L.bayD * 0.36);
    if (bIdx === 2) bat.rotation.z = Math.PI;
    animGroup.add(bat);

    for (const sy of [-1, 1]) {
      const contact = makeMesh(`co_bat_contact_${bIdx}_${sy > 0 ? 't' : 'b'}`, contactGeo, matMetal);
      contact.position.set(L.bayX + bx, L.bayY + sy * (L.batLen * 0.53), L.bayFrontZ - L.bayD * 0.36);
      animGroup.add(contact);
    }
  }
  batGeo.dispose();
  contactGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayX - L.bayW * 0.5, L.bayY, L.bayFrontZ + 0.002 * S], {
    role: 'battery_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.bayH, 0.009 * S, 0.003 * S, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('co_battery_door', doorGeo, matBody));
  doorMesh.position.set(L.bayW * 0.5, 0, 0.0045 * S);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.bayH * 0.36, 0.012 * S, 0.002 * S, 1, 2.8));
  const latchMesh = makeMesh('co_battery_door_latch', latchGeo, matMetal);
  latchMesh.position.set(L.bayW - 0.008 * S, 0, 0.008 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  mountSurfaceDecal('co_battery_door_decal', doorMesh, matDoorLabel, [L.bayW * 0.72, L.bayH * 0.58], {
    face: '+z',
    offsetUV: [-0.004 * S, 0],
    surfaceOffset: 0.003 * S,
    parent: doorOffset
  });

  // 9. Optional heavy-duty industrial protective guard cage & wall mounting lugs
  if (L.hasProtectiveCage) {
    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.018 * S, -0.018 * S], [0.018 * S, -0.018 * S], [0.018 * S, 0.018 * S], [-0.018 * S, 0.018 * S]],
      0.010 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const lx = sx * (L.bodyW * 0.5 + 0.010 * S);
        const ly = sy * (L.bodyH * 0.36);
        const lug = makeMesh(`co_mount_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, lugGeo, matMetal);
        lug.position.set(lx, ly, 0.006 * S);
        animGroup.add(lug);

        const bolt = makeMesh(`co_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matTrim);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(lx + sx * 0.004 * S, ly, 0.012 * S);
        animGroup.add(bolt);
      }
    }
    lugGeo.dispose();
    boltGeo.dispose();

    const rGuard = 0.0065 * S;
    const guardZ = L.frontZ + 0.028 * S;
    const guardHalfW = L.bodyW * 0.5 + 0.016 * S;
    for (const [gTag, gy] of [['top', L.bodyH * 0.44], ['bot', -L.bodyH * 0.44]]) {
      const railGeo = makeTaperedTube([
        [-guardHalfW, gy, 0.010 * S],
        [-guardHalfW, gy, guardZ],
        [guardHalfW, gy, guardZ],
        [guardHalfW, gy, 0.010 * S]
      ], rGuard, 22, 8);
      const rail = markNamedPart(makeMesh(`co_guard_rail_${gTag}`, railGeo, matMetal));
      animGroup.add(rail);
      railGeo.dispose();
    }

    const sideBarGeo = makeTaperedTube([
      [-guardHalfW, -L.bodyH * 0.44, guardZ],
      [-guardHalfW, L.bodyH * 0.44, guardZ]
    ], rGuard * 0.92, 10, 8);
    const sideBarR = makeMesh('co_guard_post_r', sideBarGeo, matMetal);
    animGroup.add(sideBarR);
    sideBarGeo.dispose();
  }

  // 10. Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY, L.bayFrontZ - L.bayD * 0.35], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bodyH * 0.5 + 0.010 * S, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_co_detector_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_co_battery_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}