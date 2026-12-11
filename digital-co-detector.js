// Asset: digital_co_detector | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'digital_co_detector',
  name: 'Digital CO Detector',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.60,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'status_indicator', 'customizable_colorway'],
  sceneTags: ['co_detector', 'smart_home', 'safety', 'sensor', 'electronics', 'product', 'lcd', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above detector top edge for floating PPM telemetry badges or alert status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'matte_graphite', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.04
    },
    hasTabletopStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    alarmState: {
      type: 'boolean',
      group: 'state',
      default: false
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White CO Detector',
      values: { colorway: 'clinical_white', accentColor: '', bodyDepth: 0.24, hasTabletopStand: true, alarmState: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Wall-Mount Unit',
      values: { colorway: 'matte_graphite', accentColor: '', bodyDepth: 0.18, hasTabletopStand: false, alarmState: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Industrial Sensor',
      values: { colorway: 'industrial_amber', accentColor: '', bodyDepth: 0.34, hasTabletopStand: true, alarmState: false, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night CO Alert Active',
      values: { colorway: 'matte_graphite', accentColor: '#FF3B6B', bodyDepth: 0.26, hasTabletopStand: true, alarmState: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Freestanding Deep Module',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', bodyDepth: 0.28, hasTabletopStand: false, alarmState: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_smoke_alarm',
    'air_quality_monitor',
    'smart_thermostat_dial',
    'emergency_wall_strobe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'matte_graphite', 'industrial_amber'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyDepth = clamp(options.bodyDepth, 0.18, 0.34, 0.24);
  const hasTabletopStand = options.hasTabletopStand !== undefined ? Boolean(options.hasTabletopStand) : true;
  const alarmState = Boolean(options.alarmState);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyDepth, hasTabletopStand, alarmState, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_white:   { body: '#EEF3F7', trim: '#2E343E', metal: '#B8C4D0', dark: '#222730', ledSafe: '#00E5FF', ledAlert: '#FF3B6B' },
    matte_graphite:   { body: '#3B424D', trim: '#1E2229', metal: '#9AA6B4', dark: '#171B22', ledSafe: '#3FB950', ledAlert: '#FF3B6B' },
    industrial_amber: { body: '#E09A2E', trim: '#272C33', metal: '#8C96A4', dark: '#1F242B', ledSafe: '#00E5FF', ledAlert: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const defaultLedHex = alarmState ? pal.ledAlert : pal.ledSafe;
  const ledHex = resolveHex(accentColor, defaultLedHex);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const bodyW = 0.78 * S;
  const bodyH = 0.78 * S;
  const bodyD = bodyDepth * S;
  const plinthW = 0.84 * S;
  const plinthH = 0.12 * S;
  const plinthD = 0.54 * S;
  const baseFootH = 0.032 * S;
  const bodyCenterY = hasTabletopStand ? (plinthH + 0.085 * S + bodyH * 0.5) : (baseFootH + bodyH * 0.5);
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const screenW = bodyW * 0.62;
  const screenH = bodyH * 0.32;
  const screenY = bodyCenterY + bodyH * 0.15;
  const buttonY = bodyCenterY - bodyH * 0.21;
  const ledRowY = bodyCenterY - bodyH * 0.045;
  const rButton = 0.088 * S;
  const rRing = 0.112 * S;
  const rLed = 0.013 * S;
  const rScrew = 0.014 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, plinthW, plinthH, plinthD, baseFootH,
    bodyCenterY, frontZ, backZ, screenW, screenH, screenY, buttonY, ledRowY,
    rButton, rRing, rLed, rScrew
  });

  const matBody = makeMat('mat_co_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matTrim = makeMat('mat_co_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_co_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_co_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.78, metalness: 0.05, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_co_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_co_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : (alarmState ? 0.95 : 0.38),
    dayEmissive: ledHex, dayEmissiveIntensity: alarmState ? 0.95 : 0.38,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedMuted = makeMat('mat_co_led_muted', 'secondary_trim', {
    color: '#3A4654', roughness: 0.20, metalness: 0.18
  });

  const matLcdDecal = makeCanvasDecal('mat_co_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = alarmState ? '#1D1014' : '#0E1922';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = alarmState ? '#FF3B6B' : '#1E3A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = alarmState ? '#FF3B6B' : '#00E5FF';
    ctx2d.fillRect(26, 26, 78, 36);
    ctx2d.fillStyle = '#0D131A';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CO', 65, 52, 68);

    ctx2d.fillStyle = alarmState ? '#FF8A80' : '#7FD8F5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText(alarmState ? 'ALERT: EVACUATE' : 'AIR QUALITY OK', 120, 52, 240);

    ctx2d.strokeStyle = '#7FD8F5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 92, 30, 54, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 86, 35, 38, 16);
    ctx2d.fillRect(w - 38, 37, 6, 12);

    ctx2d.fillStyle = alarmState ? '#FF5277' : '#DDF7FF';
    ctx2d.font = 'bold 112px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(alarmState ? '085' : '000', w * 0.43, h * 0.78, 280);

    ctx2d.fillStyle = alarmState ? '#FF9E2C' : '#6CC8E8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('PPM', w * 0.72, h * 0.62, 110);

    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#8FA6B8';
    ctx2d.fillText('PEAK 000', w * 0.72, h * 0.80, 120);
  }, {
    width: 512,
    height: 256,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    dayEmissive: ledHex,
    dayEmissiveIntensity: alarmState ? 0.65 : 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matRearLabel = makeCanvasDecal('mat_co_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B333E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(24, 24, w - 48, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARBON MONOXIDE ALARM · UL2034', w * 0.5, 54, w - 64);

    ctx2d.fillStyle = '#222A35';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SENSOR: 10-YR ELECTROCHEMICAL', 32, 108, w - 64);
    ctx2d.fillText('POWER: 3V DC LITHIUM SEALED', 32, 140, w - 64);
    ctx2d.fillText('TEST WEEKLY · DO NOT PAINT', 32, 172, w - 64);

    ctx2d.fillStyle = '#181D24';
    for (let i = 0; i < 24; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(34 + i * 18, 194, bw, 36);
    }
  }, { width: 512, height: 256, roughness: 0.55, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const isAlert = Boolean(applied.alarmState);
    const gHex = rHex(applied.accentColor, isAlert ? p.ledAlert : p.ledSafe);
    if (matByName.mat_co_body) matByName.mat_co_body.color.set(p.body);
    if (matByName.mat_co_trim) matByName.mat_co_trim.color.set(p.trim);
    if (matByName.mat_co_metal) matByName.mat_co_metal.color.set(p.metal);
    if (matByName.mat_co_dark) matByName.mat_co_dark.color.set(p.dark);
    if (matByName.mat_co_led) {
      matByName.mat_co_led.color.set(gHex);
      setDayEmissive(matByName.mat_co_led, gHex, isAlert ? 0.95 : 0.38);
      setNightEmissive(matByName.mat_co_led, gHex, 1.55);
    }
    if (matByName.mat_co_lcd_decal) {
      setDayEmissive(matByName.mat_co_lcd_decal, gHex, isAlert ? 0.65 : 0.28);
      setNightEmissive(matByName.mat_co_lcd_decal, gHex, 1.25);
    }
    if (matByName.mat_co_plaque_decal) {
      setDayEmissive(matByName.mat_co_plaque_decal, gHex, 0.26);
      setNightEmissive(matByName.mat_co_plaque_decal, gHex, 1.20);
    }
  });

  // 1. Primary Sculpted Housing & Equator Bumper
  const housingGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.11 * S, 3, 2.6);
  const housingMesh = markNamedPart(makeMesh('co_main_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const bumperGeo = makeRoundedBox(L.bodyW + 0.022 * S, L.bodyH + 0.022 * S, L.bodyD * 0.42, 0.114 * S, 3, 2.6);
  const bumperMesh = markNamedPart(makeMesh('co_perimeter_bumper', bumperGeo, matTrim));
  bumperMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const frontFrameGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.84, 0.040 * S, 0.034 * S, 0.022 * S, 0.008 * S);
  const frontFrame = markNamedPart(makeMesh('co_front_bezel_frame', frontFrameGeo, matMetal));
  frontFrame.position.set(0, L.bodyCenterY, L.frontZ - 0.012 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  // 2. Recessed LCD Screen Bay & Optical Cover Glass
  const lcdRecessGeo = makeRecessedPanel(L.screenW + 0.048 * S, L.screenH + 0.048 * S, 0.044 * S, 0.024 * S, 0.024 * S, 0.006 * S);
  const lcdRecess = markNamedPart(makeMesh('co_lcd_recess', lcdRecessGeo, matDark));
  lcdRecess.position.set(0, L.screenY, L.frontZ - 0.004 * S);
  animGroup.add(lcdRecess);
  lcdRecessGeo.dispose();

  const lcdBackGeo = makeRoundedBox(L.screenW * 0.96, L.screenH * 0.92, 0.014 * S, 0.004 * S, 1, 2.2);
  const lcdBacking = makeMesh('co_lcd_backing', lcdBackGeo, matDark);
  lcdBacking.position.set(0, L.screenY, L.frontZ - 0.002 * S);
  animGroup.add(lcdBacking);
  lcdBackGeo.dispose();

  mountSurfaceDecal('co_lcd_screen', lcdBacking, matLcdDecal, [L.screenW * 0.93, L.screenH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lcdGlassGeo = makeRoundedBox(L.screenW + 0.006 * S, L.screenH + 0.006 * S, 0.010 * S, 0.004 * S, 2, 2.4);
  const lcdGlass = markNamedPart(makeMesh('co_lcd_glass', lcdGlassGeo, matGlass, false));
  lcdGlass.position.set(0, L.screenY, L.frontZ + 0.016 * S);
  animGroup.add(lcdGlass);
  lcdGlassGeo.dispose();

  // 3. 3-LED Status Strip (POWER / FAULT / ALARM)
  const ledBezelGeo = new THREE.CylinderGeometry(L.rLed * 1.45, L.rLed * 1.60, 0.016 * S, 12);
  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledSpecs = [
    { tag: 'power', x: -0.115 * S, active: !alarmState },
    { tag: 'fault', x: 0, active: false },
    { tag: 'alarm', x: 0.115 * S, active: alarmState }
  ];
  for (const ls of ledSpecs) {
    const bezel = makeMesh(`co_led_bezel_${ls.tag}`, ledBezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(ls.x, L.ledRowY, L.frontZ + 0.004 * S);
    animGroup.add(bezel);

    const lens = makeMesh(`co_led_lens_${ls.tag}`, ledLensGeo, ls.active ? matLed : matLedMuted, false);
    lens.scale.set(1, 1, 0.65);
    lens.position.set(ls.x, L.ledRowY, L.frontZ + 0.011 * S);
    animGroup.add(lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  // 4. Tactile TEST/SILENCE Button & Core Status Halo Pivot
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rButton * 1.18, 0],
    [L.rButton * 1.18, 0.016 * S],
    [L.rButton * 1.04, 0.024 * S],
    [L.rButton * 0.92, 0.024 * S],
    [0, 0.016 * S]
  ], 24);
  const buttonCollar = markNamedPart(makeMesh('co_button_collar', collarGeo, matMetal));
  buttonCollar.rotation.x = Math.PI * 0.5;
  buttonCollar.position.set(0, L.buttonY, L.frontZ - 0.002 * S);
  animGroup.add(buttonCollar);
  collarGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0],
    [L.rButton, 0],
    [L.rButton, 0.018 * S],
    [L.rButton * 0.88, 0.032 * S],
    [L.rButton * 0.42, 0.030 * S],
    [0, 0.026 * S]
  ], 24);
  const testButton = markNamedPart(makeMesh('co_test_button', btnGeo, matBody));
  testButton.rotation.x = Math.PI * 0.5;
  testButton.position.set(0, L.buttonY, L.frontZ + 0.006 * S);
  animGroup.add(testButton);
  btnGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.buttonY, L.frontZ + 0.012 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: alarmState ? 28 : 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.011 * S, 10, 28);
  corePivot.add(makeMesh('co_status_ring', ringGeo, matLed, false));
  ringGeo.dispose();

  const tickGeo = makeRoundedBox(0.014 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2;
    const tick = makeMesh(`co_ring_tick_${i + 1}`, tickGeo, matMetal, false);
    tick.position.set(Math.cos(ang) * (L.rRing + 0.014 * S), Math.sin(ang) * (L.rRing + 0.014 * S), 0);
    tick.rotation.z = ang + Math.PI * 0.5;
    corePivot.add(tick);
  }
  tickGeo.dispose();

  // 5. Flanking Acoustic Siren Louvers, Side Air Intakes & Top Convective Vent
  const louverGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const ly = L.buttonY + (1.5 - i) * 0.036 * S;
      const louver = makeMesh(`co_siren_slot_${sx > 0 ? 'l' : 'r'}_${i + 1}`, louverGeo, matDark);
      louver.position.set(sx * (L.bodyW * 0.30), ly, L.frontZ + 0.002 * S);
      animGroup.add(louver);
    }

    const sideVentGeo = makeRecessedPanel(0.038 * S, L.bodyH * 0.44, L.bodyD * 0.38, 0.018 * S, 0.022 * S, 0.005 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const sideVent = markNamedPart(makeMesh(`co_side_intake_${sx > 0 ? 'l' : 'r'}`, sideVentGeo, matDark));
    sideVent.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.bodyCenterY, 0);
    animGroup.add(sideVent);
    sideVentGeo.dispose();
  }
  louverGeo.dispose();

  const topVentGeo = makeRecessedPanel(L.bodyW * 0.50, 0.036 * S, L.bodyD * 0.42, 0.020 * S, 0.020 * S, 0.005 * S, {
    upAxis: '+y'
  });
  const topVent = markNamedPart(makeMesh('co_top_sensor_vent', topVentGeo, matDark));
  topVent.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.002 * S, 0);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const topSlatGeo = makeRoundedBox(L.bodyW * 0.42, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  for (const [si, sz] of [[1, -0.024 * S], [2, 0], [3, 0.024 * S]]) {
    const slat = makeMesh(`co_top_slat_${si}`, topSlatGeo, matMetal);
    slat.position.set(0, L.bodyCenterY + L.bodyH * 0.5 + 0.008 * S, sz);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  // 6. Back-3/4 Polish: Rear Recess, Battery Hatch, Keyhole Mounts & Spec Plate
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.68, 0.042 * S, 0.032 * S, 0.022 * S, 0.007 * S);
  const rearBay = markNamedPart(makeMesh('co_rear_bay', rearBayGeo, matDark));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.bodyCenterY, L.backZ + 0.010 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearSpecBackGeo = makeRoundedBox(L.bodyW * 0.46, L.bodyH * 0.24, 0.018 * S, 0.005 * S, 1, 2.2);
  const rearSpecBacking = makeMesh('co_rear_spec_backing', rearSpecBackGeo, matMetal);
  rearSpecBacking.position.set(0, L.bodyCenterY + L.bodyH * 0.14, L.backZ + 0.002 * S);
  animGroup.add(rearSpecBacking);
  rearSpecBackGeo.dispose();

  mountSurfaceDecal('co_rear_spec_decal', rearSpecBacking, matRearLabel, [L.bodyW * 0.43, L.bodyH * 0.21], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const battDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, L.bodyH * 0.26, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness));
  const battDoor = markNamedPart(makeMesh('co_battery_door', battDoorGeo, matTrim));
  battDoor.position.set(0, L.bodyCenterY - L.bodyH * 0.15, L.backZ - 0.004 * S);
  animGroup.add(battDoor);
  battDoorGeo.dispose();

  const battLatchGeo = makeRoundedBox(0.08 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.2);
  const battLatch = makeMesh('co_battery_latch', battLatchGeo, matMetal);
  battLatch.position.set(0, L.bodyCenterY - L.bodyH * 0.03, L.backZ - 0.014 * S);
  animGroup.add(battLatch);
  battLatchGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.016 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`co_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * (L.bodyW * 0.36), L.bodyCenterY + sy * (L.bodyH * 0.36), L.backZ - 0.002 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // 7. Structure Knob: Tabletop Showcase Plinth & Cradle vs. Compact Wall-Mount Base Feet
  if (hasTabletopStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.6);
    const plinth = markNamedPart(makeMesh('co_showcase_plinth', plinthGeo, matTrim));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const pFootGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pFoot = makeMesh(`co_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pFootGeo, matMetal);
        pFoot.position.set(sx * (L.plinthW * 0.40), 0.012 * S, sz * (L.plinthD * 0.38));
        animGroup.add(pFoot);
      }

      const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.16 * S, 0.16 * S, 0.014 * S, 2, roleProfile.smoothness));
      const arm = markNamedPart(makeMesh(`co_cradle_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matMetal));
      arm.position.set(sx * (L.bodyW * 0.28), L.plinthH + 0.055 * S, 0);
      animGroup.add(arm);
      armGeo.dispose();

      makeStrutBetween(
        `co_rear_stay_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.bodyW * 0.28), L.plinthH - 0.01 * S, -L.plinthD * 0.34],
        [sx * (L.bodyW * 0.28), L.bodyCenterY - L.bodyH * 0.12, L.backZ + 0.015 * S],
        [0.020 * S, 0.018 * S],
        matMetal,
        { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
      );
    }
    pFootGeo.dispose();

    const plaqueHousingGeo = makeRoundedBox(0.36 * S, 0.088 * S, 0.040 * S, 0.010 * S, 2, 2.6);
    const plaqueHousing = markNamedPart(makeMesh('co_plinth_plaque_bezel', plaqueHousingGeo, matMetal));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_co_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121820';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = ledHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CO DETECTOR PRO', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = ledHex;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('DIGITAL PPM SENSOR', w * 0.5, h * 0.80, w - 56);
    }, {
      width: 512,
      height: 160,
      roughness: 0.30,
      metalness: 0.12,
      dayEmissive: ledHex,
      dayEmissiveIntensity: 0.26,
      nightEmissive: ledHex,
      nightEmissiveIntensity: 1.20,
      nightUseAccent: true
    });
    mountSurfaceDecal('co_plinth_plaque_face', plaqueHousing, matPlaqueDecal, [0.31 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const baseFootGeo = makeRoundedBox(0.18 * S, L.baseFootH + 0.016 * S, L.bodyD * 0.62, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      const bFoot = makeMesh(`co_base_foot_${sx > 0 ? 'l' : 'r'}`, baseFootGeo, matTrim);
      bFoot.position.set(sx * (L.bodyW * 0.24), (L.baseFootH + 0.016 * S) * 0.5, 0);
      animGroup.add(bFoot);
    }
    baseFootGeo.dispose();

    const clipBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.54, 0.065 * S, 0.032 * S, 0.008 * S, 2, roleProfile.smoothness));
    const clipBar = markNamedPart(makeMesh('co_wall_mount_bar', clipBarGeo, matMetal));
    clipBar.position.set(0, L.bodyCenterY + L.bodyH * 0.30, L.backZ - 0.010 * S);
    animGroup.add(clipBar);
    clipBarGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.bodyCenterY + L.bodyH * 0.5 + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_co_detector_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}