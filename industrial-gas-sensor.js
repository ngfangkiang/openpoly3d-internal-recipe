// Asset: industrial_gas_sensor | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Industrial wall/benchtop gas leak detector with recessed LCD bay, catalytic probe, side conduit gland, and hinged weather cover.

export const meta = {
  id: 'industrial_gas_sensor',
  name: 'Industrial Gas Sensor',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cover', 'hazard_detector', 'customizable_colorway'],
  sceneTags: ['sensor', 'gas', 'detector', 'industrial', 'safety', 'tech', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed front calibration bay behind hinged cover for diagnostic key or calibration cartridge',
    top_stack: 'Top center of hinged protective cover for small tags or status markers',
    pipe_port: 'Side brass conduit gland for armored gas sampling line or power cable'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'lab_white', 'slate_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    hasAlarmBeacon: {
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
      label: 'Hazard Yellow Monitor',
      values: { colorway: 'hazard_yellow', accentColor: '', bodyWidth: 0.46, hasAlarmBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Detector',
      values: { colorway: 'lab_white', accentColor: '', bodyWidth: 0.36, hasAlarmBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Plant Gas Unit',
      values: { colorway: 'hazard_yellow', accentColor: '', bodyWidth: 0.60, hasAlarmBeacon: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alarm Active',
      values: { colorway: 'slate_industrial', accentColor: '#FF3B6B', bodyWidth: 0.48, hasAlarmBeacon: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cleanroom Sensor',
      values: { colorway: 'lab_white', accentColor: '#00E5FF', bodyWidth: 0.52, hasAlarmBeacon: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gas_pressure_manifold',
    'industrial_alarm_panel',
    'portable_gas_sniffer',
    'ventilation_exhaust_duct'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'lab_white', 'slate_industrial'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.60, 0.46);
  const hasAlarmBeacon = options.hasAlarmBeacon !== undefined ? Boolean(options.hasAlarmBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasAlarmBeacon, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow:    { body: '#E5A928', dark: '#2E343D', rubber: '#252A31', steel: '#B8C4D0', brass: '#D4A24C', alarm: '#FF5A2C', screen: '#00E5FF' },
    lab_white:        { body: '#E6ECEF', dark: '#39424E', rubber: '#323A44', steel: '#C2CDD8', brass: '#CFA052', alarm: '#FF3B6B', screen: '#00D4FF' },
    slate_industrial: { body: '#525C68', dark: '#262C34', rubber: '#1F242B', steel: '#AEB9C6', brass: '#D4A24C', alarm: '#FF9E2C', screen: '#38F2AF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const alarmHex = resolveHex(accentColor, pal.alarm);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const footH = 0.024 * S;
  const plinthH = 0.048 * S;
  const plinthW = (bodyWidth + 0.09) * S;
  const plinthD = 0.34 * S;
  const probeClearH = 0.19 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.44 * S;
  const bodyD = 0.24 * S;
  const bodyBotY = footH + plinthH + probeClearH;
  const bodyMidY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const lidW = bodyW * 0.74;
  const lidD = bodyD * 0.86;
  const lidH = 0.052 * S;
  const lidHingeY = bodyTopY + 0.008 * S;
  const lidHingeZ = -bodyD * 0.34;
  const rProbe = 0.056 * S;
  const rBeacon = 0.052 * S;
  const rGland = 0.026 * S;
  const rBolt = 0.011 * S;
  const rLed = 0.012 * S;
  const rKnob = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const L = strictLayout({
    S, footH, plinthH, plinthW, plinthD, probeClearH,
    bodyW, bodyH, bodyD, bodyBotY, bodyMidY, bodyTopY,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    rProbe, rBeacon, rGland, rBolt, rLed, rKnob, smooth
  });

  const matBody = makeMat('mat_sensor_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDark = makeMat('mat_sensor_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.66, metalness: 0.14, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_sensor_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_sensor_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sensor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_sensor_glass', 'glass_clear', {
    color: '#9EE0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matAlarm = makeMat('mat_sensor_alarm', 'emissive_core', {
    color: alarmHex, roughness: 0.14, metalness: 0.10,
    emissive: alarmHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: alarmHex, dayEmissiveIntensity: 0.22,
    nightEmissive: alarmHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_sensor_power_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_sensor_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4C5C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7AF3FF';
    ctx2d.font = 'bold 78px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('004', 28, h * 0.42, w * 0.48);
    ctx2d.fillStyle = '#38D996';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PPM  CH4', w * 0.56, h * 0.34, w * 0.38);
    ctx2d.fillStyle = '#9AD5E6';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('LEL 0.8% OK', w * 0.56, h * 0.54, w * 0.38);
    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 3 ? '#38D996' : (i < 7 ? '#1C3F4B' : '#2A2F38');
      ctx2d.fillRect(28 + i * 44, h * 0.74, 34, 24);
    }
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.22,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_sensor_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B024';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - h * 0.5, h);
      ctx2d.lineTo(x - h * 0.5, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#161A20';
    ctx2d.fillRect(46, 12, w - 92, h - 24);
    ctx2d.fillStyle = '#F6F8FA';
    ctx2d.font = 'bold 32px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GAS SENSOR · EX-D', w * 0.5, h * 0.52, w - 112);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_sensor_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EAAB8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL: GS-400 EX', 26, 46, w - 52);
    ctx2d.font = '22px monospace';
    ctx2d.fillStyle = '#9EB0C2';
    ctx2d.fillText('24V DC · IP66 · CH4/CO', 26, 86, w - 52);
    ctx2d.fillText('CAL INTERVAL: 180 DAYS', 26, 118, w - 52);
  }, { width: 384, height: 144, roughness: 0.36, metalness: 0.30 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const aHex = rHex(applied.accentColor, p.alarm);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_sensor_body) matByName.mat_sensor_body.color.set(p.body);
    if (matByName.mat_sensor_dark) matByName.mat_sensor_dark.color.set(p.dark);
    if (matByName.mat_sensor_rubber) matByName.mat_sensor_rubber.color.set(p.rubber);
    if (matByName.mat_sensor_steel) matByName.mat_sensor_steel.color.set(p.steel);
    if (matByName.mat_sensor_brass) matByName.mat_sensor_brass.color.set(p.brass);
    if (matByName.mat_sensor_alarm) {
      matByName.mat_sensor_alarm.color.set(aHex);
      setDayEmissive(matByName.mat_sensor_alarm, aHex, 0.22);
      setNightEmissive(matByName.mat_sensor_alarm, aHex, 1.55);
    }
    if (matByName.mat_sensor_power_led) {
      setDayEmissive(matByName.mat_sensor_power_led, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_sensor_power_led, '#3FB950', 1.25);
    }
    if (matByName.mat_sensor_lcd_decal) {
      setDayEmissive(matByName.mat_sensor_lcd_decal, sHex, 0.22);
      setNightEmissive(matByName.mat_sensor_lcd_decal, sHex, 1.10);
    }
  });

  // 1. Base Plinth, Rubber Feet & Twin Side Cradle Stanchions
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('sensor_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.010 * S, 2, 2.3);
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.012 * S], [L.rBolt * 0.72, 0.016 * S], [0, 0.016 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sensor_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bolt = makeMesh(`sensor_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.footH + L.plinthH - 0.002 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const stanchionPts = [
    [-0.10 * S, 0],
    [0.10 * S, 0],
    [0.065 * S, L.probeClearH + 0.06 * S],
    [-0.065 * S, L.probeClearH + 0.06 * S]
  ];
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.036 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const stanchion = markNamedPart(makeMesh(`sensor_stanchion_${sideTag}`, stanchionGeo, matDark));
    stanchion.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.footH + L.plinthH - 0.010 * S, -0.01 * S);
    animGroup.add(stanchion);
  }
  stanchionGeo.dispose();

  // 2. Main Sensor Housing (Recessed +Z Front Control Bay) & Corner Bumpers
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 0.036 * S, 0.016 * S, { face: '+z' });
  const bodyMesh = markNamedPart(makeMesh('sensor_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyMidY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = makeRoundedBox(0.054 * S, L.bodyH - 0.03 * S, 0.054 * S, 0.014 * S, 2, 2.35);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`sensor_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyMidY, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 3. Front Recessed Control Bay: Backlit LCD + Clear Glass Lens + Buttons + LEDs + Calibration Knob
  const recessBackZ = L.bodyD * 0.5 - 0.036 * S;
  const lcdW = L.bodyW * 0.64;
  const lcdH = L.bodyH * 0.34;
  const lcdY = L.bodyMidY + L.bodyH * 0.16;

  const lcdBezelGeo = makeRoundedBox(lcdW + 0.024 * S, lcdH + 0.022 * S, 0.020 * S, 0.008 * S, 2, 2.5);
  const lcdBezel = markNamedPart(makeMesh('sensor_lcd_bezel', lcdBezelGeo, matDark));
  lcdBezel.position.set(0, lcdY, recessBackZ + 0.008 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('sensor_lcd_screen', lcdBezel, matScreenDecal, [lcdW, lcdH], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(lcdW + 0.006 * S, lcdH + 0.006 * S, 0.006 * S, 0.003 * S, 1, 2.6);
  const lcdGlass = makeMesh('sensor_lcd_glass', lcdGlassGeo, matGlass, false);
  lcdGlass.position.set(0, lcdY, recessBackZ + 0.024 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  const btnGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.022 * S, 0.007 * S, 2, 2.3);
  const btnOffsets = [[-0.088 * S, matDark], [-0.028 * S, matSteel], [0.032 * S, matBrass]];
  for (const [bi, [bx, bMat]] of btnOffsets.entries()) {
    const btn = makeMesh(`sensor_btn_${bi + 1}`, btnGeo, bMat);
    btn.position.set(bx, L.bodyMidY - L.bodyH * 0.13, recessBackZ + 0.012 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const pwrLed = markNamedPart(makeMesh('sensor_power_led', ledGeo, matPowerLed, false));
  pwrLed.position.set(-L.bodyW * 0.24, L.bodyMidY - L.bodyH * 0.26, recessBackZ + 0.014 * S);
  animGroup.add(pwrLed);

  const almLed = markNamedPart(makeMesh('sensor_alarm_led', ledGeo, matAlarm, false));
  almLed.position.set(-L.bodyW * 0.13, L.bodyMidY - L.bodyH * 0.26, recessBackZ + 0.014 * S);
  animGroup.add(almLed);
  ledGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.05, 0], [L.rKnob * 1.05, 0.016 * S], [L.rKnob * 0.88, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const calKnob = markNamedPart(makeMesh('sensor_cal_knob', knobGeo, matBrass));
  calKnob.rotation.x = Math.PI * 0.5;
  calKnob.position.set(L.bodyW * 0.22, L.bodyMidY - L.bodyH * 0.20, recessBackZ + 0.004 * S);
  animGroup.add(calKnob);
  knobGeo.dispose();

  // Front lower hazard plate
  const chinPlateGeo = makeRoundedBox(L.bodyW * 0.78, 0.048 * S, 0.014 * S, 0.005 * S, 1, 2.6);
  const chinPlate = makeMesh('sensor_chin_plate', chinPlateGeo, matDark);
  chinPlate.position.set(0, L.bodyBotY + 0.032 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(chinPlate);
  chinPlateGeo.dispose();

  mountSurfaceDecal('sensor_hazard_label', chinPlate, matHazardDecal, [L.bodyW * 0.74, 0.040 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Primary Bottom Explosion-Proof Catalytic Gas Probe
  const probeGeo = makeLatheProfile([
    [0, 0],
    [L.rProbe * 0.84, 0],
    [L.rProbe * 0.96, 0.014 * S],
    [L.rProbe * 0.96, 0.054 * S],
    [L.rProbe * 0.80, 0.062 * S],
    [L.rProbe * 0.80, 0.118 * S],
    [L.rProbe * 1.08, 0.126 * S],
    [L.rProbe * 1.08, 0.156 * S],
    [L.rProbe * 0.92, 0.172 * S],
    [0, 0.172 * S]
  ], 16);
  const probeMesh = markNamedPart(makeMesh('sensor_catalytic_probe', probeGeo, matSteel));
  probeMesh.position.set(0, L.bodyBotY - 0.156 * S, 0);
  animGroup.add(probeMesh);
  probeGeo.dispose();

  const filterGeo = makeLatheProfile([
    [0, 0], [L.rProbe * 0.86, 0], [L.rProbe * 0.86, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const filterMesh = markNamedPart(makeMesh('sensor_sintered_filter', filterGeo, matBrass));
  filterMesh.position.set(0, L.bodyBotY - 0.092 * S, 0);
  animGroup.add(filterMesh);
  filterGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const px = Math.cos(ang) * L.rProbe * 0.92;
    const pz = Math.sin(ang) * L.rProbe * 0.92;
    makeStrutBetween(
      `sensor_probe_guard_${i + 1}`,
      [px, L.bodyBotY - 0.142 * S, pz],
      [px, L.bodyBotY - 0.022 * S, pz],
      0.006 * S, matSteel, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 5. Left (-X) Brass Conduit Gland & Flexible Sampling Hose
  const glandGeo = makeLatheProfile([
    [0, 0], [L.rGland * 1.22, 0], [L.rGland * 1.22, 0.026 * S],
    [L.rGland * 0.95, 0.032 * S], [L.rGland * 0.95, 0.062 * S],
    [L.rGland * 0.70, 0.072 * S], [0, 0.072 * S]
  ], 12);
  const glandMesh = markNamedPart(makeMesh('sensor_conduit_gland', glandGeo, matBrass));
  glandMesh.rotation.z = Math.PI * 0.5;
  glandMesh.position.set(-L.bodyW * 0.5 + 0.008 * S, L.bodyMidY - 0.06 * S, 0);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const hosePts = [
    [-L.bodyW * 0.5 - 0.054 * S, L.bodyMidY - 0.06 * S, 0],
    [-L.bodyW * 0.5 - 0.095 * S, L.bodyMidY - 0.12 * S, 0.012 * S],
    [-L.bodyW * 0.5 - 0.078 * S, L.bodyBotY - 0.04 * S, 0.010 * S],
    [-L.bodyW * 0.5 + 0.006 * S, L.footH + L.plinthH + 0.05 * S, 0]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.013 * S, 14, 10, { capEnds: true });
  const hoseMesh = markNamedPart(makeMesh('sensor_sampling_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 6. Back-3/4 Polish: Rear Heatsink Fins, Wall-Mount Ears & Spec Nameplate
  const finGeo = makeRoundedBox(0.016 * S, L.bodyH * 0.52, 0.030 * S, 0.004 * S, 1, 2.6);
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`sensor_heatsink_fin_${i + 3}`, finGeo, matDark);
    fin.position.set(i * (L.bodyW * 0.14), L.bodyMidY + 0.06 * S, -L.bodyD * 0.5 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const specPlateGeo = makeRoundedBox(L.bodyW * 0.64, 0.096 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const specPlate = markNamedPart(makeMesh('sensor_rear_spec_plate', specPlateGeo, matSteel));
  specPlate.position.set(0, L.bodyBotY + 0.076 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  mountSurfaceDecal('sensor_rear_spec_decal', specPlate, matRearPlateDecal, [L.bodyW * 0.60, 0.086 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Optional Macro-Asymmetric (+X) Side-Mounted Alarm Beacon & Protective Cage
  if (hasAlarmBeacon) {
    const mastX = L.bodyW * 0.5 + 0.052 * S;
    const mastBaseY = L.bodyTopY - 0.06 * S;
    const mastTopY = L.bodyTopY + 0.05 * S;

    makeStrutBetween(
      'sensor_beacon_arm',
      [L.bodyW * 0.5 - 0.014 * S, mastBaseY, 0],
      [mastX, mastBaseY, 0],
      0.016 * S, matDark, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'sensor_beacon_post',
      [mastX, mastBaseY - 0.008 * S, 0],
      [mastX, mastTopY, 0],
      0.018 * S, matDark, { embed: 0.010 * S, radialSeg: 10, parent: animGroup }
    );

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.18, 0.026 * S], [L.rBeacon * 1.04, 0.032 * S], [0, 0.032 * S]
    ], 16);
    const collar = markNamedPart(makeMesh('sensor_beacon_collar', collarGeo, matDark));
    collar.position.set(mastX, mastTopY - 0.006 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.62, 0.064 * S], [L.rBeacon * 0.42, 0.086 * S], [0, 0.092 * S]
    ], 14);
    const coreMesh = markNamedPart(makeMesh('sensor_beacon_core', coreGeo, matAlarm, false));
    coreMesh.position.set(mastX, mastTopY + 0.020 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.074 * S], [L.rBeacon * 0.84, 0.106 * S], [L.rBeacon * 0.48, 0.122 * S], [0, 0.126 * S]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('sensor_beacon_dome', domeGeo, matGlass, false));
    domeMesh.position.set(mastX, mastTopY + 0.020 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.14, 0.0055 * S, 6, 16);
    const cageRing = makeMesh('sensor_beacon_cage_ring', cageRingGeo, matSteel);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(mastX, mastTopY + 0.092 * S, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI * 2) / 3;
      const cx = mastX + Math.cos(a) * L.rBeacon * 1.12;
      const cz = Math.sin(a) * L.rBeacon * 1.12;
      makeStrutBetween(
        `sensor_beacon_cage_rib_${i + 1}`,
        [cx, mastTopY + 0.016 * S, cz],
        [cx, mastTopY + 0.132 * S, cz],
        0.005 * S, matSteel, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Articulated Hinged Top Protective Weather Cover (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 10);
  for (const [hTag, hx] of [['l', L.lidW * 0.34], ['r', -L.lidW * 0.34]]) {
    const knuckle = makeMesh(`sensor_hinge_${hTag}`, hingeKnuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, 2, L.smooth));
  const coverMesh = markNamedPart(makeMesh('sensor_weather_cover', coverGeo, matBody));
  coverMesh.position.set(0, L.lidH * 0.5 - 0.004 * S, L.lidD * 0.44);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const visorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.94, 0.056 * S, 0.022 * S, 0.007 * S, 2, 2.4));
  const visorLip = makeMesh('sensor_cover_visor', visorLipGeo, matDark);
  visorLip.position.set(0, -0.012 * S, L.lidD * 0.86);
  lidOffset.add(visorLip);
  visorLipGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.5));
  const latch = markNamedPart(makeMesh('sensor_cover_latch', latchGeo, matBrass));
  latch.position.set(0, -0.016 * S, L.lidD * 0.88 + 0.010 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.bodyMidY - 0.04 * S, recessBackZ + 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.lidD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [-L.bodyW * 0.5 - 0.064 * S, L.bodyMidY - 0.06 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });

  addAutoCollider(animGroup, {
    name: 'col_gas_sensor_body',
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