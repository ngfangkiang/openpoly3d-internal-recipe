// Asset: prison_metal_toilet | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional stainless-steel prison toilet & optional integrated sink comby unit
export const meta = {
  id: 'prison_metal_toilet',
  name: 'Prison Metal Toilet',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_fixture', 'interactive_flush', 'customizable_colorway'],
  sceneTags: ['prison', 'cell', 'toilet', 'stainless_steel', 'bathroom', 'fixture', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Ergonomic seating anchor centered on the stainless toilet rim',
    top_stack: 'Top ledge of the rear cabinet or sink deck for soap, cup, or small props',
    interior_socket: 'Inside the bowl cavity for hidden contraband pickups or flush VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'weathered_cell', 'maximum_security']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.62,
      step: 0.02
    },
    hasComboSink: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Cell Comby',
      values: { colorway: 'brushed_steel', accentColor: '', unitWidth: 0.50, hasComboSink: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Unit',
      values: { colorway: 'maximum_security', accentColor: '', unitWidth: 0.42, hasComboSink: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Comby',
      values: { colorway: 'brushed_steel', accentColor: '', unitWidth: 0.62, hasComboSink: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lockdown Night Sensor',
      values: { colorway: 'weathered_cell', accentColor: '#FF9E2C', unitWidth: 0.52, hasComboSink: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Weathered Solo Open',
      values: { colorway: 'weathered_cell', accentColor: '#00E5FF', unitWidth: 0.56, hasComboSink: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'prison_steel_bunk_bed',
    'prison_cell_door_bars',
    'wall_mounted_security_mirror',
    'metal_cafeteria_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'weathered_cell', 'maximum_security'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.42, 0.62, 0.50);
  const hasComboSink = options.hasComboSink !== undefined ? Boolean(options.hasComboSink) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, unitWidth, hasComboSink, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_steel:    { steel: '#B4C0CC', dark: '#6E7A88', chrome: '#DCE6F0', iron: '#3A414A', rubber: '#262A30', paper: '#F2EFE9', water: '#2A5A6B', led: '#00E5FF' },
    weathered_cell:   { steel: '#959DA4', dark: '#5C6166', chrome: '#B8C2CC', iron: '#433D39', rubber: '#282624', paper: '#E8E2D5', water: '#3A5854', led: '#FF9E2C' },
    maximum_security: { steel: '#828E9B', dark: '#464F5A', chrome: '#C5D0DC', iron: '#2B3038', rubber: '#1F2227', paper: '#EFECE6', water: '#244A5E', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const weatherMode = colorway === 'weathered_cell' ? 'subtle' : (roleProfile.weatheringPreset || 'none');

  const cabW = unitWidth * S;
  const cabD = 0.34 * S;
  const plinthH = 0.042 * S;
  const cabH = (hasComboSink ? 0.80 : 0.72) * S;
  const cabCenterZ = -0.17 * S;
  const cabFrontZ = cabCenterZ + cabD * 0.5;
  const cabBackZ = cabCenterZ - cabD * 0.5;
  const seatH = 0.425 * S;
  const bowlCenterZ = cabFrontZ + 0.215 * S;
  const rBowlX = Math.min(cabW * 0.37, 0.195 * S);
  const rBowlZ = 0.235 * S;
  const lidHingeZ = cabFrontZ + 0.028 * S;
  const lidThick = 0.020 * S;
  const panelY = plinthH + cabH * 0.72;
  const topSurfaceY = plinthH + cabH;
  const waterY = 0.255 * S;
  const flushStroke = 0.015 * S;

  const L = strictLayout({
    S, cabW, cabD, plinthH, cabH, cabCenterZ, cabFrontZ, cabBackZ,
    seatH, bowlCenterZ, rBowlX, rBowlZ, lidHingeZ, lidThick,
    panelY, topSurfaceY, waterY, flushStroke
  });

  const matSteel = makeMat('mat_toilet_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: weatherMode
  });
  const matDark = makeMat('mat_toilet_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: weatherMode
  });
  const matChrome = makeMat('mat_toilet_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matIron = makeMat('mat_toilet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.76, metalness: 0.36, hdrMetalness: 0.64,
    weathering: weatherMode
  });
  const matRubber = makeMat('mat_toilet_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_toilet_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matWater = makeMat('mat_toilet_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.86,
    side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_toilet_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_toilet_steel) matByName.mat_toilet_steel.color.set(p.steel);
    if (matByName.mat_toilet_dark) matByName.mat_toilet_dark.color.set(p.dark);
    if (matByName.mat_toilet_chrome) matByName.mat_toilet_chrome.color.set(p.chrome);
    if (matByName.mat_toilet_iron) matByName.mat_toilet_iron.color.set(p.iron);
    if (matByName.mat_toilet_rubber) matByName.mat_toilet_rubber.color.set(p.rubber);
    if (matByName.mat_toilet_water) matByName.mat_toilet_water.color.set(p.water);
    if (matByName.mat_toilet_led) {
      matByName.mat_toilet_led.color.set(gHex);
      setDayEmissive(matByName.mat_toilet_led, gHex, 0.16);
      setNightEmissive(matByName.mat_toilet_led, gHex, 1.45);
    }
  });

  // 1. Floor Anchor Plinth & Gasket
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.plinthH, L.cabD + 0.036 * S, 0.010 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('toilet_floor_plinth', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, L.cabCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const gasketGeo = makeRoundedBox(L.cabW + 0.020 * S, 0.012 * S, L.cabD + 0.014 * S, 0.004 * S, 1, 2.4);
  const gasketMesh = makeMesh('toilet_base_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.plinthH + 0.005 * S, L.cabCenterZ);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rBolt = 0.012 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const b = makeMesh(`toilet_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      b.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.plinthH + 0.005 * S, L.cabCenterZ + sz * (L.cabD * 0.5 - 0.012 * S));
      animGroup.add(b);
    }
  }
  boltGeo.dispose();

  // 2. Main Rear Cabinet Shroud (Hollow Sink Deck or Sloped Security Cap)
  let cabMainMesh;
  if (hasComboSink) {
    const lowerH = L.cabH - 0.15 * S;
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, lowerH, L.cabD, 0.022 * S, 2, 2.45));
    cabMainMesh = markNamedPart(makeMesh('toilet_cabinet_body', lowerGeo, matSteel));
    cabMainMesh.position.set(0, L.plinthH + lowerH * 0.5, L.cabCenterZ);
    animGroup.add(cabMainMesh);
    lowerGeo.dispose();

    const sinkDeckH = 0.16 * S;
    const sinkGeo = makeRecessedPanel(L.cabW + 0.012 * S, sinkDeckH, L.cabD + 0.012 * S, 0.048 * S, 0.115 * S, 0.014 * S, { upAxis: '+y' });
    const sinkDeck = markNamedPart(makeMesh('toilet_sink_basin', sinkGeo, matSteel));
    sinkDeck.position.set(0, L.plinthH + lowerH + sinkDeckH * 0.5 - 0.010 * S, L.cabCenterZ);
    animGroup.add(sinkDeck);
    sinkGeo.dispose();

    const drainGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.008 * S, 12);
    const drainMesh = makeMesh('toilet_sink_drain', drainGeo, matIron);
    drainMesh.position.set(0, L.plinthH + lowerH + 0.036 * S, L.cabCenterZ + 0.010 * S);
    animGroup.add(drainMesh);
    drainGeo.dispose();

    const splashH = 0.135 * S;
    const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, splashH, 0.068 * S, 0.014 * S, 2, 2.5));
    const splashMesh = markNamedPart(makeMesh('toilet_sink_backsplash', splashGeo, matSteel));
    splashMesh.position.set(0, L.topSurfaceY + splashH * 0.5 - 0.010 * S, L.cabBackZ + 0.030 * S);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    const faucetBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.024 * S, 0.038 * S], [0.015 * S, 0.052 * S], [0, 0.052 * S]], 12);
    const faucetBase = markNamedPart(makeMesh('toilet_faucet_spout', faucetBaseGeo, matChrome));
    faucetBase.rotation.x = Math.PI * 0.36;
    faucetBase.position.set(0, L.topSurfaceY + 0.062 * S, L.cabBackZ + 0.056 * S);
    animGroup.add(faucetBase);
    faucetBaseGeo.dispose();

    const faucetBtnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (const [tag, bx] of [['cold', -0.095 * S], ['hot', 0.095 * S]]) {
      const fBtn = makeMesh(`toilet_faucet_btn_${tag}`, faucetBtnGeo, matChrome);
      fBtn.rotation.x = Math.PI * 0.5;
      fBtn.position.set(bx, L.topSurfaceY + 0.058 * S, L.cabBackZ + 0.058 * S);
      animGroup.add(fBtn);
    }
    faucetBtnGeo.dispose();

    const soapTrayGeo = makeRecessedPanel(0.11 * S, 0.018 * S, 0.065 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
    const soapTray = makeMesh('toilet_soap_recess', soapTrayGeo, matDark);
    soapTray.position.set(-L.cabW * 0.30, L.topSurfaceY + 0.004 * S, L.cabCenterZ + 0.095 * S);
    animGroup.add(soapTray);
    soapTrayGeo.dispose();
  } else {
    const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, 2, 2.45));
    cabMainMesh = markNamedPart(makeMesh('toilet_cabinet_body', cabGeo, matSteel));
    cabMainMesh.position.set(0, L.plinthH + L.cabH * 0.5, L.cabCenterZ);
    animGroup.add(cabMainMesh);
    cabGeo.dispose();

    const slopePts = [
      [-L.cabD * 0.5, 0],
      [L.cabD * 0.5, 0],
      [L.cabD * 0.5, 0.024 * S],
      [-L.cabD * 0.5, 0.076 * S]
    ];
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slopePts, L.cabW + 0.010 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const capMesh = markNamedPart(makeMesh('toilet_security_cap', capGeo, matDark));
    capMesh.position.set(0, L.topSurfaceY - 0.008 * S, L.cabCenterZ);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 3. Front Control Escutcheon, Prismatic Flush Button & Institutional Stencil
  const panelW = L.cabW * 0.64;
  const panelH = 0.115 * S;
  const panelGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, 0.022 * S, 0.008 * S, 2, 2.5));
  const panelMesh = markNamedPart(makeMesh('toilet_flush_panel', panelGeo, matDark));
  panelMesh.position.set(0, L.panelY, L.cabFrontZ + 0.005 * S);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const flushBtnPivot = markNamedPart(mountPivotAtLocal('flush_btn_pivot', animGroup, [0, L.panelY, L.cabFrontZ + 0.016 * S], {
    role: 'flush_button',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.flushStroke, 0] },
    defaultOpenRatio: 0
  }));
  const flushBtnOffset = makeOffsetGroup(flushBtnPivot, 'flush_btn_offset', { pos: [0, 0, 0] });

  const rBtn = 0.024 * S;
  const btnBezelGeo = makeLatheProfile([[0, 0], [rBtn * 1.32, 0], [rBtn * 1.24, 0.012 * S], [rBtn * 1.04, 0.012 * S], [0, 0.008 * S]], 14);
  const btnBezel = makeMesh('toilet_flush_bezel', btnBezelGeo, matChrome);
  btnBezel.rotation.x = Math.PI * 0.5;
  btnBezel.position.set(0, L.panelY, L.cabFrontZ + 0.012 * S);
  animGroup.add(btnBezel);
  btnBezelGeo.dispose();

  const btnCapGeo = makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.016 * S], [rBtn * 0.85, 0.022 * S], [0, 0.022 * S]], 14);
  const btnCap = markNamedPart(makeMesh('toilet_flush_button', btnCapGeo, matChrome));
  btnCap.rotation.x = Math.PI * 0.5;
  btnCap.position.set(0, 0, 0);
  flushBtnOffset.add(btnCap);
  btnCapGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(rBtn * 1.15, 0.0038 * S, 8, 18);
  const ledRing = makeMesh('toilet_sensor_led', ledRingGeo, matLed, false);
  ledRing.position.set(0, L.panelY, L.cabFrontZ + 0.022 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const matStencil = makeCanvasDecal('mat_toilet_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT 04-B', w * 0.5, 56, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PUSH TO FLUSH', w * 0.5, 96, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('toilet_unit_stencil', cabMainMesh, matStencil, [L.cabW * 0.54, 0.072 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sculpted Hollow Stainless Steel Toilet Bowl & Pedestal Shroud
  const bowlProfile = [
    [0, 0.0],
    [0.128 * S, 0.0],
    [0.132 * S, 0.026 * S],
    [0.112 * S, 0.045 * S],
    [0.118 * S, 0.185 * S],
    [0.164 * S, 0.275 * S],
    [0.194 * S, 0.365 * S],
    [0.200 * S, 0.412 * S],
    [0.186 * S, 0.425 * S],
    [0.156 * S, 0.425 * S],
    [0.144 * S, 0.408 * S],
    [0.132 * S, 0.345 * S],
    [0.094 * S, 0.268 * S],
    [0.056 * S, 0.210 * S],
    [0, 0.202 * S]
  ];
  const bowlScaleX = L.rBowlX / (0.200 * S);
  const bowlScaleZ = L.rBowlZ / (0.200 * S);
  const bowlGeo = makeLatheProfile(bowlProfile, 22, [bowlScaleX, 1.0, bowlScaleZ]);
  const bowlMesh = markNamedPart(makeMesh('toilet_metal_bowl', bowlGeo, matSteel));
  bowlMesh.position.set(0, 0, L.bowlCenterZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const collarGeo = makeLatheProfile([[0, 0], [0.142 * S, 0], [0.136 * S, 0.022 * S], [0, 0.022 * S]], 18, [bowlScaleX * 0.96, 1.0, bowlScaleZ * 0.92]);
  const collarMesh = makeMesh('toilet_bowl_floor_collar', collarGeo, matRubber);
  collarMesh.position.set(0, 0, L.bowlCenterZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const trapShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBowlX * 1.24, 0.33 * S, 0.16 * S, 0.026 * S, 2, 2.3));
  const trapShroud = makeMesh('toilet_trap_shroud', trapShroudGeo, matSteel);
  trapShroud.position.set(0, 0.185 * S, L.cabFrontZ + 0.065 * S);
  animGroup.add(trapShroud);
  trapShroudGeo.dispose();

  const waterGeo = new THREE.CylinderGeometry(0.088 * S, 0.072 * S, 0.008 * S, 18);
  waterGeo.scale(bowlScaleX, 1.0, bowlScaleZ);
  const waterMesh = markNamedPart(makeMesh('toilet_bowl_water', waterGeo, matWater, false));
  waterMesh.position.set(0, L.waterY, L.bowlCenterZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  // 5. Hinged Seat Ring Assembly (Zeroed Rest Pose + Anti-Clip Sweep Limit)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.seatH + 0.010 * S, L.lidHingeZ], {
    role: 'seat_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeBarGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, L.rBowlX * 0.92, 10);
  hingeBarGeo.rotateZ(Math.PI * 0.5);
  const hingeBar = makeMesh('toilet_hinge_pin', hingeBarGeo, matChrome);
  hingeBar.position.set(0, L.seatH + 0.010 * S, L.lidHingeZ);
  animGroup.add(hingeBar);
  hingeBarGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`toilet_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matDark);
    kn.position.set(sx * L.rBowlX * 0.38, L.seatH + 0.006 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const seatOuter = [];
  const seatInner = [];
  const segRing = 20;
  const seatCenterZLocal = L.bowlCenterZ - L.lidHingeZ;
  for (let i = 0; i < segRing; i++) {
    const a = (i / segRing) * Math.PI * 2;
    seatOuter.push([Math.cos(a) * (L.rBowlX * 0.98), Math.sin(a) * (L.rBowlZ * 0.96)]);
    seatInner.push([Math.cos(a) * (L.rBowlX * 0.64), Math.sin(a) * (L.rBowlZ * 0.64)]);
  }
  const seatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(seatOuter, L.lidThick, 0.005 * S, {
    axis: 'y', bevelSegments: 2, holes: [seatInner]
  }));
  const seatMesh = markNamedPart(makeMesh('toilet_seat_ring', seatGeo, matDark));
  seatMesh.position.set(0, 0.004 * S, seatCenterZLocal);
  lidOffset.add(seatMesh);
  seatGeo.dispose();

  const bumperGeo = makeRoundedBox(0.024 * S, 0.008 * S, 0.042 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const bFront = makeMesh(`toilet_seat_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bFront.position.set(sx * L.rBowlX * 0.78, -0.006 * S, seatCenterZLocal + L.rBowlZ * 0.24);
    lidOffset.add(bFront);
  }
  bumperGeo.dispose();

  // 6. Asymmetric Side Toilet Paper Recess & Paper Roll (+X Face)
  const tpH = 0.155 * S;
  const tpD = 0.155 * S;
  const tpDepth = 0.072 * S;
  const tpY = L.plinthH + L.cabH * 0.44;
  const tpBoxGeo = makeRecessedPanel(tpDepth, tpH, tpD, 0.018 * S, 0.052 * S, 0.006 * S, { upAxis: '+x' });
  const tpBox = markNamedPart(makeMesh('toilet_paper_housing', tpBoxGeo, matDark));
  tpBox.position.set(L.cabW * 0.5 + tpDepth * 0.5 - 0.008 * S, tpY, L.cabCenterZ + 0.02 * S);
  animGroup.add(tpBox);
  tpBoxGeo.dispose();

  const rRoll = 0.046 * S;
  const rollGeo = makeLatheProfile([
    [0, -0.048 * S], [rRoll, -0.048 * S], [rRoll, 0.048 * S], [0, 0.048 * S]
  ], 14);
  rollGeo.rotateX(Math.PI * 0.5);
  const rollMesh = markNamedPart(makeMesh('toilet_paper_roll', rollGeo, matPaper));
  rollMesh.position.set(L.cabW * 0.5 + 0.036 * S, tpY, L.cabCenterZ + 0.02 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  makeStrutBetween('toilet_paper_spindle',
    [L.cabW * 0.5 + 0.036 * S, tpY, L.cabCenterZ - 0.052 * S],
    [L.cabW * 0.5 + 0.036 * S, tpY, L.cabCenterZ + 0.092 * S],
    0.008 * S, matChrome, { parent: animGroup, embed: 0.006 * S }
  );

  // 7. Rear -Z Plumbing Manifold, Service Hatch & Waste Pipe (Back 3/4 Polish)
  const hatchW = L.cabW * 0.72;
  const hatchH = L.cabH * 0.52;
  const hatchGeo = makeRecessedPanel(hatchW, hatchH, 0.028 * S, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const hatchMesh = markNamedPart(makeMesh('toilet_rear_service_hatch', hatchGeo, matDark));
  hatchMesh.position.set(0, L.plinthH + L.cabH * 0.56, L.cabBackZ - 0.008 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const rWaste = 0.056 * S;
  const wasteGeo = makeLatheProfile([
    [0, 0], [rWaste * 1.38, 0], [rWaste * 1.38, 0.018 * S],
    [rWaste, 0.022 * S], [rWaste, 0.088 * S], [0, 0.088 * S]
  ], 14);
  wasteGeo.rotateX(-Math.PI * 0.5);
  const wastePipe = markNamedPart(makeMesh('toilet_rear_waste_pipe', wasteGeo, matIron));
  wastePipe.position.set(0, L.plinthH + 0.115 * S, L.cabBackZ + 0.012 * S);
  animGroup.add(wastePipe);
  wasteGeo.dispose();

  const supplyCurve = [
    [-L.cabW * 0.24, L.plinthH + L.cabH * 0.28, L.cabBackZ + 0.015 * S],
    [-L.cabW * 0.24, L.plinthH + L.cabH * 0.28, L.cabBackZ - 0.048 * S],
    [-L.cabW * 0.24, L.plinthH + L.cabH * 0.58, L.cabBackZ - 0.048 * S],
    [-L.cabW * 0.24, L.plinthH + L.cabH * 0.58, L.cabBackZ + 0.015 * S]
  ];
  const supplyGeo = makeTaperedTube(supplyCurve, 0.014 * S, 16, 10, { capEnds: true });
  const supplyPipe = makeMesh('toilet_rear_supply_pipe', supplyGeo, matChrome);
  animGroup.add(supplyPipe);
  supplyGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 12);
  const valveWheel = makeMesh('toilet_shutoff_valve', valveWheelGeo, matIron);
  valveWheel.rotation.y = Math.PI * 0.5;
  valveWheel.position.set(-L.cabW * 0.24 - 0.018 * S, L.plinthH + L.cabH * 0.44, L.cabBackZ - 0.048 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatH + 0.022 * S, L.bowlCenterZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topSurfaceY + 0.010 * S, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.020 * S, L.bowlCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMainMesh], {
    name: 'col_toilet_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, trapShroud], {
    name: 'col_toilet_bowl',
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