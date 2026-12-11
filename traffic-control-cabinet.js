// Asset: traffic_control_cabinet | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Roadside NEMA-style traffic signal control cabinet with hollow electronics bay, articulated hinged door, and telemetry beacon.
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'traffic_control_cabinet',
  name: 'Traffic Control Cabinet',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'traffic', 'cabinet', 'utility', 'industrial', 'signal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed electronics bay for signal controller modules or diagnostic tools',
    top_stack: 'Top roof cap for mounting auxiliary antennas, beacons, or small street props',
    side_conduit_port: 'Lower side conduit coupling for underground power or traffic loop cabling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_silver',
      options: ['municipal_silver', 'hazard_olive', 'civic_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.75,
      step: 0.05
    },
    hasTopBeacon: {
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
      label: 'Municipal NEMA Cabinet',
      values: { colorway: 'municipal_silver', accentColor: '', cabinetHeight: 1.38, hasTopBeacon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pedestrian Box',
      values: { colorway: 'hazard_olive', accentColor: '', cabinetHeight: 1.05, hasTopBeacon: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Open Intersection Hub',
      values: { colorway: 'civic_navy', accentColor: '', cabinetHeight: 1.70, hasTopBeacon: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Maintenance Mode',
      values: { colorway: 'municipal_silver', accentColor: '#00E5FF', cabinetHeight: 1.45, hasTopBeacon: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Signal Box',
      values: { colorway: 'civic_navy', accentColor: '#FF9E2C', cabinetHeight: 1.20, hasTopBeacon: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_traffic_light_pole',
    'pedestrian_crosswalk_button',
    'roadside_utility_bollard',
    'street_junction_manhole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_silver', 'hazard_olive', 'civic_navy'], 'municipal_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.05, 1.75, 1.38);
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, hasTopBeacon, openAmount, nightMode, scale: scaleVal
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
    municipal_silver: { body: '#B8C4D0', trim: '#464F5B', concrete: '#838A94', hardware: '#D0D8E2', brass: '#D4A24C', accent: '#FF9E2C' },
    hazard_olive:     { body: '#6D7B68', trim: '#39403A', concrete: '#7D827E', hardware: '#B6BFA8', brass: '#D6A448', accent: '#FFB830' },
    civic_navy:       { body: '#415D7E', trim: '#2A3544', concrete: '#7C848E', hardware: '#C4D0DE', brass: '#D8A84E', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_silver;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const cabW = 0.78 * S;
  const cabH = cabinetHeight * S;
  const cabD = 0.56 * S;
  const plinthW = cabW + 0.14 * S;
  const plinthD = cabD + 0.14 * S;
  const wallThick = 0.056 * S;
  const recessDepth = cabD * 0.74;
  const cabBaseY = plinthH - 0.010 * S;
  const cabCenterY = cabBaseY + cabH * 0.5;
  const cabTopY = cabBaseY + cabH;
  const roofH = 0.068 * S;
  const roofW = cabW + 0.064 * S;
  const roofD = cabD + 0.076 * S;
  const roofTopY = cabTopY + roofH - 0.012 * S;
  const doorW = cabW - 0.044 * S;
  const doorH = cabH - 0.056 * S;
  const doorD = 0.036 * S;
  const hingeX = -cabW * 0.5 + 0.022 * S;
  const hingeZ = cabD * 0.5 + 0.004 * S;
  const rBeacon = 0.052 * S;
  const rMeter = 0.062 * S;
  const rConduit = 0.022 * S;
  const rLed = 0.013 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, plinthH, cabW, cabH, cabD, plinthW, plinthD, wallThick, recessDepth,
    cabBaseY, cabCenterY, cabTopY, roofH, roofW, roofD, roofTopY,
    doorW, doorH, doorD, hingeX, hingeZ, rBeacon, rMeter, rConduit, rLed, smooth
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.48,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matConcrete = makeMat('mat_cab_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.35,
    weathering: 'subtle'
  });
  const matHardware = makeMat('mat_cab_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#A9DFF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_cab_beacon_core', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedRed = makeMat('mat_cab_led_red', 'emissive_core', {
    color: '#FF3B4B', roughness: 0.14, metalness: 0.08,
    emissive: '#FF3B4B', emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: '#FF3B4B', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FF3B4B', nightEmissiveIntensity: 1.45
  });
  const matLedGreen = makeMat('mat_cab_led_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.32,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.45
  });
  const matBreakerRed = makeMat('mat_cab_breaker_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.46, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_silver;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_concrete) matByName.mat_cab_concrete.color.set(p.concrete);
    if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.hardware);
    if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
    if (matByName.mat_cab_beacon_core) {
      matByName.mat_cab_beacon_core.color.set(aHex);
      setDayEmissive(matByName.mat_cab_beacon_core, aHex, 0.24);
      setNightEmissive(matByName.mat_cab_beacon_core, aHex, 1.55);
    }
    if (matByName.mat_cab_led_red) {
      setDayEmissive(matByName.mat_cab_led_red, '#FF3B4B', 0.30);
      setNightEmissive(matByName.mat_cab_led_red, '#FF3B4B', 1.45);
    }
    if (matByName.mat_cab_led_green) {
      setDayEmissive(matByName.mat_cab_led_green, '#3FB950', 0.32);
      setNightEmissive(matByName.mat_cab_led_green, '#3FB950', 1.45);
    }
  });

  // 1. Concrete Foundation Plinth + Anchor Bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom'
  });
  const plinthMesh = markNamedPart(makeMesh('plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.015 * S, 0.017 * S, 0.032 * S, 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.032 * S), L.plinthH + 0.008 * S, sz * (L.cabD * 0.5 + 0.032 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Hollow Main Cabinet Enclosure (Recessed Electronics Bay facing +Z)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Base skirt collar trim
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, 0.044 * S, L.cabD + 0.026 * S, 0.010 * S, 2, L.smooth));
  const skirtMesh = makeMesh('cabinet_base_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 3. Overhanging Weatherproof Roof Cap + Top Exhaust Shroud
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.016 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  }));
  const roofMesh = markNamedPart(makeMesh('cabinet_roof', roofGeo, matBody));
  roofMesh.position.set(0, L.cabTopY + L.roofH * 0.5 - 0.012 * S, 0.006 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ventCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.22 * S, 0.010 * S, 2, L.smooth));
  const ventCap = markNamedPart(makeMesh('roof_vent_shroud', ventCapGeo, matTrim));
  ventCap.position.set(0.06 * S, L.roofTopY + 0.012 * S, 0.02 * S);
  animGroup.add(ventCap);
  ventCapGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`roof_lift_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matHardware);
    lug.position.set(sx * (L.cabW * 0.5 - 0.04 * S), L.roofTopY + 0.014 * S, -L.cabD * 0.34);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 4. Interior Electronics Rack (Controller + OLED Screen + Circuit Breakers + Cable Harness)
  const innerW = L.cabW - L.wallThick * 2 - 0.03 * S;
  const innerBackZ = L.cabD * 0.5 - L.recessDepth + 0.016 * S;

  const backplaneGeo = makeRoundedBox(innerW, L.cabH - 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  const backplane = makeMesh('interior_backplane', backplaneGeo, matTrim);
  backplane.position.set(0, L.cabCenterY, innerBackZ);
  animGroup.add(backplane);
  backplaneGeo.dispose();

  const shelfGeo = makeRoundedBox(innerW - 0.012 * S, 0.020 * S, 0.28 * S, 0.006 * S, 1, 2.5);
  const shelfYFracs = [0.24, 0.50, 0.74];
  for (const [idx, frac] of shelfYFracs.entries()) {
    const shelf = makeMesh(`rack_shelf_${idx + 1}`, shelfGeo, matHardware);
    shelf.position.set(0, L.cabBaseY + L.cabH * frac, innerBackZ + 0.14 * S);
    animGroup.add(shelf);
  }
  shelfGeo.dispose();

  // Top Shelf: NEMA Signal Controller Unit + OLED Phase Screen + 3 Traffic LEDs
  const ctrlH = 0.20 * S;
  const ctrlY = L.cabBaseY + L.cabH * 0.74 + 0.010 * S + ctrlH * 0.5;
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.84, ctrlH, 0.24 * S, 0.010 * S, 1, 2.4));
  const ctrlMesh = markNamedPart(makeMesh('controller_unit', ctrlGeo, matTrim));
  ctrlMesh.position.set(-0.02 * S, ctrlY, innerBackZ + 0.14 * S);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_controller_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PHASE TIMING SYNC', 24, 46, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 68, 170, 26);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 108, 110, 26);
    ctx2d.fillStyle = '#FF3B4B';
    ctx2d.fillRect(24, 148, 210, 26);
    ctx2d.fillStyle = '#E6F4FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('N-S: 42s  E-W: 28s', 24, 214, w - 48);
  }, {
    width: 320, height: 240, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('controller_oled_display', ctrlMesh, matScreenDecal, [innerW * 0.48, ctrlH * 0.66], {
    face: '+z',
    offsetUV: [-innerW * 0.12, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);
  const ledSpecs = [
    ['led_phase_red', matLedRed, 0.048 * S],
    ['led_phase_amber', matBeaconCore, 0.0],
    ['led_phase_green', matLedGreen, -0.048 * S]
  ];
  for (const [lName, lMat, dy] of ledSpecs) {
    const led = makeMesh(lName, ledGeo, lMat, false);
    led.position.set(innerW * 0.24, ctrlY + dy, innerBackZ + 0.262 * S);
    animGroup.add(led);
  }

  // Middle Shelf: Circuit Breaker Bank + Master Red Breaker + Copper Bus Bar
  const brkY = L.cabBaseY + L.cabH * 0.50 + 0.095 * S;
  const brkBoxGeo = makeRoundedBox(innerW * 0.78, 0.17 * S, 0.18 * S, 0.008 * S, 1, 2.4);
  const brkBox = markNamedPart(makeMesh('breaker_bank', brkBoxGeo, matTrim));
  brkBox.position.set(-0.02 * S, brkY, innerBackZ + 0.12 * S);
  animGroup.add(brkBox);
  brkBoxGeo.dispose();

  const swGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const sw = makeMesh(`breaker_switch_${i + 1}`, swGeo, i === 0 ? matBreakerRed : matHardware);
    sw.position.set(-innerW * 0.28 + i * 0.052 * S, brkY + 0.01 * S, innerBackZ + 0.214 * S);
    animGroup.add(sw);
  }
  swGeo.dispose();

  const busBarGeo = makeRoundedBox(innerW * 0.72, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const busBar = makeMesh('copper_bus_bar', busBarGeo, matBrass);
  busBar.position.set(-0.02 * S, brkY - 0.055 * S, innerBackZ + 0.212 * S);
  animGroup.add(busBar);
  busBarGeo.dispose();

  // Bottom Shelf: Power Supply Module + Curved Wire Harness
  const psuY = L.cabBaseY + L.cabH * 0.24 + 0.088 * S;
  const psuGeo = makeRoundedBox(innerW * 0.64, 0.155 * S, 0.22 * S, 0.010 * S, 1, 2.4);
  const psuMesh = markNamedPart(makeMesh('psu_module', psuGeo, matHardware));
  psuMesh.position.set(-0.05 * S, psuY, innerBackZ + 0.13 * S);
  animGroup.add(psuMesh);
  psuGeo.dispose();

  const harnessGeo = makeTaperedTube([
    [innerW * 0.38, L.cabBaseY + L.cabH * 0.80, innerBackZ + 0.12 * S],
    [innerW * 0.42, L.cabBaseY + L.cabH * 0.54, innerBackZ + 0.16 * S],
    [innerW * 0.38, L.cabBaseY + L.cabH * 0.26, innerBackZ + 0.14 * S],
    [innerW * 0.26, L.cabBaseY + L.cabH * 0.12, innerBackZ + 0.10 * S]
  ], 0.016 * S, 14, 8, { profile: 'round' });
  const harnessMesh = makeMesh('cable_harness_main', harnessGeo, matTrim);
  animGroup.add(harnessMesh);
  harnessGeo.dispose();

  // 5. Left Side (+X): Recessed Cooling Louver Box
  const sideVentW = 0.052 * S;
  const sideVentH = L.cabH * 0.34;
  const sideVentD = L.cabD * 0.56;
  const sideVentGeo = makeRecessedPanel(sideVentW, sideVentH, sideVentD, 0.026 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' });
  const sideVent = markNamedPart(makeMesh('side_vent_housing', sideVentGeo, matTrim));
  sideVent.position.set(L.cabW * 0.5 + sideVentW * 0.32, L.cabBaseY + L.cabH * 0.62, 0);
  animGroup.add(sideVent);
  sideVentGeo.dispose();

  // 6. Right Side (-X): Power Meter Box + Circular Meter Dial + Underground Conduit Pipe
  const meterBoxW = 0.095 * S;
  const meterBoxH = 0.26 * S;
  const meterBoxD = 0.22 * S;
  const meterBoxY = L.cabBaseY + L.cabH * 0.56;
  const meterBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(meterBoxW, meterBoxH, meterBoxD, 0.012 * S, 2, L.smooth));
  const meterBox = markNamedPart(makeMesh('side_meter_box', meterBoxGeo, matBody));
  meterBox.position.set(-L.cabW * 0.5 - meterBoxW * 0.42, meterBoxY, -0.02 * S);
  animGroup.add(meterBox);
  meterBoxGeo.dispose();

  const meterBezelGeo = makeLatheProfile([
    [0, 0], [L.rMeter * 1.12, 0], [L.rMeter * 1.12, 0.026 * S], [L.rMeter * 0.94, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const meterBezel = makeMesh('side_meter_bezel', meterBezelGeo, matTrim);
  meterBezel.rotation.z = Math.PI * 0.5;
  meterBezel.position.set(-L.cabW * 0.5 - meterBoxW * 0.88, meterBoxY + 0.015 * S, -0.02 * S);
  animGroup.add(meterBezel);
  meterBezelGeo.dispose();

  const matMeterDecal = makeCanvasDecal('mat_meter_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B333E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(w * 0.24, h * 0.34, w * 0.52, h * 0.16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('0482 kWh', w * 0.26, h * 0.46, w * 0.48);
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.68);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('side_meter_dial_decal', meterBezel, matMeterDecal, [L.rMeter * 1.65, L.rMeter * 1.65], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const meterGlassGeo = new THREE.SphereGeometry(L.rMeter * 0.96, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
  const meterGlass = makeMesh('side_meter_glass', meterGlassGeo, matGlass, false);
  meterGlass.rotation.z = Math.PI * 0.5;
  meterGlass.position.set(-L.cabW * 0.5 - meterBoxW * 0.88 - 0.026 * S, meterBoxY + 0.015 * S, -0.02 * S);
  animGroup.add(meterGlass);
  meterGlassGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-L.cabW * 0.5 - meterBoxW * 0.42, meterBoxY - meterBoxH * 0.44, -0.02 * S],
    [-L.cabW * 0.5 - meterBoxW * 0.42, L.plinthH + 0.14 * S, -0.02 * S],
    [-L.cabW * 0.5 - 0.032 * S, L.plinthH + 0.04 * S, -0.02 * S],
    [-L.cabW * 0.5 - 0.032 * S, L.plinthH - 0.02 * S, -0.02 * S]
  ], L.rConduit, 14, 10, { profile: 'round' });
  const conduitMesh = markNamedPart(makeMesh('side_conduit_pipe', conduitGeo, matHardware));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 7. Rear Face (-Z): Stiffening Ribs + Service Hatch + Grounding Rod + Asset Tag Decal
  const rearRibGeo = makeRoundedBox(L.cabW * 0.84, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  for (const [ri, ry] of [0.22, 0.50, 0.78].entries()) {
    const rib = makeMesh(`rear_stiffener_${ri + 1}`, rearRibGeo, matTrim);
    rib.position.set(0, L.cabBaseY + L.cabH * ry, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.58, L.cabH * 0.24, 0.024 * S, 0.008 * S, 1, 2.4));
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matBody));
  rearHatch.position.set(0, L.cabBaseY + L.cabH * 0.36, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const groundRodGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.22 * S, 8);
  const groundRod = makeMesh('rear_ground_rod', groundRodGeo, matBrass);
  groundRod.position.set(L.cabW * 0.34, L.plinthH + 0.08 * S, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(groundRod);
  groundRodGeo.dispose();

  const matRearTag = makeCanvasDecal('mat_rear_asset_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D0D8E2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DOT-TRAFFIC', 18, 42, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('UNIT #TC-408', 18, 76, w - 36);
  }, { width: 220, height: 96, roughness: 0.35, metalness: 0.20 });
  mountSurfaceDecal('rear_asset_tag_decal', cabMesh, matRearTag, [0.24 * S, 0.105 * S], {
    face: '-z',
    offsetUV: [0, L.cabH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Articulated Front Access Door (Zeroed Rest Pose: door_l_pivot -> door_open_offset)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.cabCenterY, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.012 * S, 2, L.smooth));
  const doorMesh = markNamedPart(makeMesh('cabinet_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorD * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Barrel Hinge Knuckles along local X = 0
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, 10);
  for (const [hi, hy] of [-0.34, 0.0, 0.34].entries()) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi + 1}`, knuckleGeo, matHardware);
    knuckle.position.set(0, L.doorH * hy, L.doorD * 0.42);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Recessed Lower Intake Louver on Door
  const doorVentW = L.doorW * 0.68;
  const doorVentH = L.doorH * 0.18;
  const doorVentY = -L.doorH * 0.32;
  const doorVentGeo = makeRecessedPanel(doorVentW, doorVentH, 0.024 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const doorVent = markNamedPart(makeMesh('door_lower_vent', doorVentGeo, matTrim));
  doorVent.position.set(L.doorW * 0.5, doorVentY, L.doorD + 0.006 * S);
  doorOffset.add(doorVent);
  doorVentGeo.dispose();

  const slatGeo = makeRoundedBox(doorVentW - 0.056 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  for (let si = 0; si < 4; si++) {
    const slat = makeMesh(`door_vent_slat_${si + 1}`, slatGeo, matHardware);
    const sy = doorVentY - doorVentH * 0.27 + si * (doorVentH * 0.18);
    slat.position.set(L.doorW * 0.5, sy, L.doorD + 0.012 * S);
    slat.rotation.x = 0.35;
    doorOffset.add(slat);
  }
  slatGeo.dispose();

  // Auxiliary Police/Tech Mini-Panel + 3-Point Swing Handle + Door Status LED
  const auxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.020 * S, 0.008 * S, 1, 2.4));
  const auxMesh = markNamedPart(makeMesh('door_aux_panel', auxGeo, matTrim));
  auxMesh.position.set(L.doorW * 0.72, L.doorH * 0.26, L.doorD + 0.006 * S);
  doorOffset.add(auxMesh);
  auxGeo.dispose();

  const handleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.16 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const handleBase = markNamedPart(makeMesh('door_handle_plate', handleBaseGeo, matTrim));
  handleBase.position.set(L.doorW - 0.072 * S, -0.02 * S, L.doorD + 0.008 * S);
  doorOffset.add(handleBase);
  handleBaseGeo.dispose();

  const handleGripGeo = makeTaperedTube([
    [L.doorW - 0.072 * S, 0.032 * S, L.doorD + 0.016 * S],
    [L.doorW - 0.072 * S, 0.022 * S, L.doorD + 0.052 * S],
    [L.doorW - 0.072 * S, -0.068 * S, L.doorD + 0.052 * S],
    [L.doorW - 0.072 * S, -0.078 * S, L.doorD + 0.016 * S]
  ], 0.011 * S, 12, 8, { profile: 'round' });
  const handleGrip = markNamedPart(makeMesh('door_swing_handle', handleGripGeo, matHardware));
  doorOffset.add(handleGrip);
  handleGripGeo.dispose();

  const doorLedBezelGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.016 * S, 12);
  const doorLedBezel = makeMesh('door_status_bezel', doorLedBezelGeo, matTrim);
  doorLedBezel.rotation.x = Math.PI * 0.5;
  doorLedBezel.position.set(L.doorW * 0.22, L.doorH * 0.34, L.doorD + 0.006 * S);
  doorOffset.add(doorLedBezel);
  doorLedBezelGeo.dispose();

  const doorLed = makeMesh('door_status_led', ledGeo, matLedGreen, false);
  doorLed.position.set(L.doorW * 0.22, L.doorH * 0.34, L.doorD + 0.015 * S);
  doorOffset.add(doorLed);
  ledGeo.dispose();

  // Front High-Voltage & Signal Control Warning Decal
  const matHazardDecal = makeCanvasDecal('mat_cab_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('CAUTION', 72, 39, w - 96);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', 34, 96, w - 68);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('TRAFFIC CTRL #04', 28, 134, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, 152, w - 48, 18);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('door_hazard_sign', doorMesh, matHazardDecal, [0.24 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [-0.05 * S, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 9. Optional Roof Telemetry Strobe Beacon & V2X Whip Antenna (Structure Knob)
  if (hasTopBeacon) {
    const beaconX = -0.18 * S;
    const beaconZ = 0.04 * S;
    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.24, 0], [L.rBeacon * 1.18, 0.036 * S],
      [L.rBeacon * 1.02, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const beaconCollar = markNamedPart(makeMesh('top_beacon_collar', collarGeo, matTrim));
    beaconCollar.position.set(beaconX, L.roofTopY - 0.006 * S, beaconZ);
    animGroup.add(beaconCollar);
    collarGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.62, 0.072 * S, 12);
    const beaconCore = markNamedPart(makeMesh('top_beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(beaconX, L.roofTopY + 0.066 * S, beaconZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [L.rBeacon * 0.96, 0],
      [L.rBeacon * 0.98, 0.068 * S],
      [L.rBeacon * 0.84, 0.104 * S],
      [L.rBeacon * 0.48, 0.122 * S],
      [0, 0.128 * S]
    ], 16);
    const beaconDome = markNamedPart(makeMesh('top_beacon_lens', domeGeo, matGlass, false));
    beaconDome.position.set(beaconX, L.roofTopY + 0.034 * S, beaconZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const antBaseGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.042 * S, 10);
    const antBase = makeMesh('top_antenna_base', antBaseGeo, matHardware);
    antBase.position.set(0.22 * S, L.roofTopY + 0.015 * S, -0.11 * S);
    animGroup.add(antBase);
    antBaseGeo.dispose();

    const antMastGeo = new THREE.CylinderGeometry(0.007 * S, 0.012 * S, 0.34 * S, 8);
    const antMast = markNamedPart(makeMesh('top_antenna_mast', antMastGeo, matTrim));
    antMast.position.set(0.22 * S, L.roofTopY + 0.195 * S, -0.11 * S);
    animGroup.add(antMast);
    antMastGeo.dispose();

    const antTipGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const antTip = makeMesh('top_antenna_tip', antTipGeo, matBeaconCore, false);
    antTip.position.set(0.22 * S, L.roofTopY + 0.365 * S, -0.11 * S);
    animGroup.add(antTip);
    antTipGeo.dispose();
  }

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cabBaseY + L.cabH * 0.50, innerBackZ + 0.18 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + (hasTopBeacon ? 0.048 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_conduit_port', animGroup, [-L.cabW * 0.5 - 0.032 * S, L.plinthH + 0.04 * S, -0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_cabinet_body',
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