// Asset: wah_wah_rocker_pedal | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted cast-aluminum guitar wah-wah rocker pedal with hinged treadle, rack-and-pinion linkage,
// 1/4" side I/O jacks, toe stomp switch, optional side tone controls & sweep LED meter.

export const meta = {
  id: 'wah_wah_rocker_pedal',
  name: 'Wah-Wah Rocker Pedal',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'hinged_rocker_pedal', 'audio_effects_unit', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'pedal', 'wah', 'audio', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged rocker treadle for foot IK target or status VFX',
    slot_1: 'Left-side 1/4-inch instrument input jack port (+X)',
    slot_2: 'Right-side 1/4-inch amplifier output jack port (-X)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_black',
      options: ['classic_black', 'vintage_chrome', 'custom_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalLength: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.66,
      step: 0.02
    },
    hasToneControls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Stage Wah',
      values: { colorway: 'classic_black', accentColor: '', pedalLength: 0.54, hasToneControls: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Cry-Pedal',
      values: { colorway: 'vintage_chrome', accentColor: '', pedalLength: 0.44, hasToneControls: false, openAmount: 0.5, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pro Custom Wah',
      values: { colorway: 'custom_crimson', accentColor: '', pedalLength: 0.66, hasToneControls: true, openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Stage Glow',
      values: { colorway: 'classic_black', accentColor: '#00E5FF', pedalLength: 0.56, hasToneControls: true, openAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Purist Wah',
      values: { colorway: 'vintage_chrome', accentColor: '#FF9E2C', pedalLength: 0.58, hasToneControls: false, openAmount: 0.1, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'guitar_tube_amplifier',
    'stage_pedalboard_rack',
    'electric_guitar_stand',
    'coiled_instrument_cable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeCogPoints, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_black', 'vintage_chrome', 'custom_crimson'], 'classic_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalLength = clamp(options.pedalLength, 0.44, 0.66, 0.54);
  const hasToneControls = options.hasToneControls !== undefined ? Boolean(options.hasToneControls) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedalLength, hasToneControls, openAmount, nightMode, scale: scaleVal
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
    classic_black:  { body: '#2C313A', treadle: '#383F4B', chrome: '#C6D1DC', darkMetal: '#1F232A', rubber: '#22252B', knob: '#D4A24C', led: '#FF3B6B' },
    vintage_chrome: { body: '#363C46', treadle: '#C8D3DF', chrome: '#DCE4EC', darkMetal: '#262B33', rubber: '#25282E', knob: '#2F6FD6', led: '#FF9E2C' },
    custom_crimson: { body: '#9E2A38', treadle: '#B83344', chrome: '#D4A24C', darkMetal: '#2A2226', rubber: '#23252A', knob: '#FFF6E5', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = 0.255 * S;
  const baseD = pedalLength * S;
  const footH = 0.018 * S;
  const plateH = 0.014 * S;
  const chassisH = 0.048 * S;
  const deckTopY = footH + plateH + chassisH;
  const saddleH = 0.078 * S;
  const axleY = deckTopY + saddleH;
  const axleZ = -0.02 * S;
  const treadleW = baseW * 0.86;
  const treadleD = baseD * 0.94;
  const treadleH = 0.030 * S;
  const maxTiltRad = 11.5 * Math.PI / 180;
  const tiltRad = (openAmount - 0.5) * 2.0 * maxTiltRad;

  const L = strictLayout({
    S, baseW, baseD, footH, plateH, chassisH, deckTopY, saddleH,
    axleY, axleZ, treadleW, treadleD, treadleH, maxTiltRad, tiltRad,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.38),
    rFoot: 0.022 * S,
    rPin: 0.012 * S,
    rJack: 0.017 * S,
    rGear: 0.022 * S,
    rKnob: 0.020 * S,
    rLed: 0.011 * S
  });

  const matBody = makeMat('mat_wah_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matTreadle = makeMat('mat_wah_treadle', 'primary_surface', {
    color: pal.treadle, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal'
  });
  const matChrome = makeMat('mat_wah_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkMetal = makeMat('mat_wah_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_wah_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_wah_knob', 'secondary_trim', {
    color: pal.knob, roughness: 0.54, metalness: 0.12, microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_wah_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_wah_lens', 'glass_clear', {
    color: '#EEF6FF', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_black;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_wah_body) matByName.mat_wah_body.color.set(p.body);
    if (matByName.mat_wah_treadle) matByName.mat_wah_treadle.color.set(p.treadle);
    if (matByName.mat_wah_chrome) matByName.mat_wah_chrome.color.set(p.chrome);
    if (matByName.mat_wah_dark_metal) matByName.mat_wah_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_wah_knob) matByName.mat_wah_knob.color.set(p.knob);
    if (matByName.mat_wah_led) {
      matByName.mat_wah_led.color.set(gHex);
      setDayEmissive(matByName.mat_wah_led, gHex, 0.24);
      setNightEmissive(matByName.mat_wah_led, gHex, 1.55);
    }
  });

  // 1. Rubber feet & steel baseplate
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 12);
  const footWasherGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.52, 0], [L.rFoot * 0.52, 0.005 * S], [0, 0.005 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.036 * S);
      const fz = sz * (L.baseD * 0.5 - 0.048 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`wah_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const washer = makeMesh(`wah_foot_washer_${tag}`, footWasherGeo, matChrome);
      washer.position.set(fx, L.footH - 0.002 * S, fz);
      animGroup.add(foot, washer);
    }
  }
  footGeo.dispose();
  footWasherGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.012 * S, L.plateH, L.baseD - 0.012 * S, 0.006 * S, 2, 2.6));
  const plateMesh = markNamedPart(makeMesh('wah_bottom_plate', plateGeo, matDarkMetal));
  plateMesh.position.set(0, L.footH + L.plateH * 0.5, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  // 2. Main cast-aluminum lower chassis & raised central pivot saddle
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.chassisH, L.baseD, 0.014 * S, 2, L.smoothness, 0.93));
  const chassisMesh = markNamedPart(makeMesh('wah_chassis_body', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.plateH + L.chassisH * 0.5 - 0.002 * S, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const saddlePts = [
    [-0.088 * S, 0],
    [0.082 * S, 0],
    [0.048 * S, L.saddleH + 0.006 * S],
    [-0.048 * S, L.saddleH + 0.006 * S]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.baseW * 0.56, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const saddleMesh = markNamedPart(makeMesh('wah_center_saddle', saddleGeo, matBody));
  saddleMesh.position.set(0, L.deckTopY - 0.008 * S, L.axleZ);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // Twin pivot stanchion ears + horizontal chrome hinge pin
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.saddleH + 0.020 * S, 0.056 * S, 0.007 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`wah_hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matDarkMetal);
    ear.position.set(sx * (L.baseW * 0.28 + 0.008 * S), L.deckTopY + L.saddleH * 0.5, L.axleZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const pinLen = L.treadleW + 0.036 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [L.rPin * 1.25, -pinLen * 0.5],
    [L.rPin * 1.25, -pinLen * 0.5 + 0.012 * S],
    [L.rPin, -pinLen * 0.5 + 0.014 * S],
    [L.rPin, pinLen * 0.5 - 0.014 * S],
    [L.rPin * 1.25, pinLen * 0.5 - 0.012 * S],
    [L.rPin * 1.25, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 12);
  const hingePin = markNamedPart(makeMesh('wah_hinge_pin', pinGeo, matChrome));
  hingePin.rotation.z = -Math.PI * 0.5;
  hingePin.position.set(0, L.axleY, L.axleZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // Internal potentiometer pinion gear visible under the treadle
  const gearPts = makeCogPoints(12, L.rGear, L.rGear * 0.72, 0.45);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const potGear = markNamedPart(makeMesh('wah_pot_gear', gearGeo, matChrome));
  potGear.position.set(0.036 * S, L.deckTopY + 0.030 * S, L.axleZ + 0.072 * S);
  animGroup.add(potGear);
  gearGeo.dispose();

  const potBodyGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.032 * S], [0.010 * S, 0.034 * S], [0.010 * S, 0.052 * S], [0, 0.052 * S]
  ], 10);
  const potBody = makeMesh('wah_pot_housing', potBodyGeo, matDarkMetal);
  potBody.rotation.z = -Math.PI * 0.5;
  potBody.position.set(-0.018 * S, L.deckTopY + 0.030 * S, L.axleZ + 0.072 * S);
  animGroup.add(potBody);
  potBodyGeo.dispose();

  // 3. Front toe bay: momentary stomp switch, rubber bumpers, status LED & nameplate
  const toeZ = L.baseD * 0.34;
  const swCollarGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.010 * S], [0.014 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 6);
  const swCollar = markNamedPart(makeMesh('wah_toe_switch_collar', swCollarGeo, matChrome));
  swCollar.position.set(0, L.deckTopY - 0.004 * S, toeZ);
  animGroup.add(swCollar);
  swCollarGeo.dispose();

  const swPlungerGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const swPlunger = makeMesh('wah_toe_switch_plunger', swPlungerGeo, matChrome);
  swPlunger.position.set(0, L.deckTopY + 0.014 * S, toeZ);
  animGroup.add(swPlunger);
  swPlungerGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.012 * S], [0.010 * S, 0.018 * S], [0, 0.019 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const bmp = makeMesh(`wah_toe_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bmp.position.set(sx * 0.068 * S, L.deckTopY - 0.004 * S, toeZ + 0.018 * S);
    animGroup.add(bmp);
  }
  bumperGeo.dispose();

  const heelBumperGeo = makeRoundedBox(L.baseW * 0.56, 0.016 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  const heelBumper = makeMesh('wah_heel_bumper', heelBumperGeo, matRubber);
  heelBumper.position.set(0, L.deckTopY + 0.005 * S, -L.baseD * 0.36);
  animGroup.add(heelBumper);
  heelBumperGeo.dispose();

  // Front nose status LED (bezel + emissive core + glass dome)
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.35, 0.010 * S], [L.rLed * 1.05, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const ledBezel = markNamedPart(makeMesh('wah_front_led_bezel', ledBezelGeo, matChrome));
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.baseW * 0.28, L.footH + L.plateH + L.chassisH * 0.52, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledCore = makeMesh('wah_front_led_core', new THREE.SphereGeometry(L.rLed * 0.82, 10, 8), matLed, false);
  ledCore.position.set(L.baseW * 0.28, L.footH + L.plateH + L.chassisH * 0.52, L.baseD * 0.5 + 0.008 * S);
  const ledLens = makeMesh('wah_front_led_lens', new THREE.SphereGeometry(L.rLed * 1.08, 10, 8), matLens, false);
  ledLens.position.set(L.baseW * 0.28, L.footH + L.plateH + L.chassisH * 0.52, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(ledCore, ledLens);

  // Front nameplate decal
  const matFrontBadge = makeCanvasDecal('mat_wah_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRY-WAH', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('PRO ROCKER', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });
  mountSurfaceDecal('wah_front_badge', chassisMesh, matFrontBadge, [L.baseW * 0.44, L.chassisH * 0.66], {
    face: '+z',
    offsetUV: [-L.baseW * 0.14, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side 1/4" instrument IN (+X) & amplifier OUT (-X) jacks
  const jackCollarGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.28, 0], [L.rJack * 1.28, 0.010 * S],
    [L.rJack * 0.92, 0.012 * S], [L.rJack * 0.92, 0.022 * S], [0, 0.022 * S]
  ], 6);
  const jackHoleGeo = makeLatheProfile([
    [0, 0], [L.rJack * 0.54, 0], [L.rJack * 0.54, 0.006 * S], [0, 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'in' : 'out';
    const jx = sx * (L.baseW * 0.5 - 0.004 * S);
    const jy = L.footH + L.plateH + L.chassisH * 0.52;
    const jz = L.baseD * 0.14;
    const collar = markNamedPart(makeMesh(`wah_jack_${tag}_collar`, jackCollarGeo, matChrome));
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(jx, jy, jz);
    const hole = makeMesh(`wah_jack_${tag}_bore`, jackHoleGeo, matDarkMetal);
    hole.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hole.position.set(jx + sx * 0.018 * S, jy, jz);
    animGroup.add(collar, hole);
  }
  jackCollarGeo.dispose();
  jackHoleGeo.dispose();

  // 5. Rear (-Z) recessed service bay, 9V DC barrel port & spec decal (back_34 detail)
  const rearBayGeo = makeRecessedPanel(L.baseW * 0.68, L.chassisH * 0.70, 0.024 * S, 0.010 * S, 0.012 * S, 0.004 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('wah_rear_service_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(0, L.footH + L.plateH + L.chassisH * 0.50, -L.baseD * 0.5 + 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const dcPortGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.008 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const dcPort = makeMesh('wah_dc_power_port', dcPortGeo, matChrome);
  dcPort.rotation.x = -Math.PI * 0.5;
  dcPort.position.set(L.baseW * 0.18, L.footH + L.plateH + L.chassisH * 0.50, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(dcPort);
  dcPortGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_wah_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('9V DC  (-)', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TRUE BYPASS', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('wah_rear_spec_plate', chassisMesh, matRearDecal, [L.baseW * 0.38, L.chassisH * 0.50], {
    face: '-z',
    offsetUV: [L.baseW * 0.10, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Optional side tone controls (+X Q/Boost rotary knobs) & sweep LED bar + chrome guard rail (-X)
  if (hasToneControls) {
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.chassisH * 0.84, 0.155 * S, 0.007 * S, 2, 2.5));
    const podMesh = markNamedPart(makeMesh('wah_tone_control_pod', podGeo, matDarkMetal));
    podMesh.position.set(L.baseW * 0.5 + 0.008 * S, L.footH + L.plateH + L.chassisH * 0.50, -0.10 * S);
    animGroup.add(podMesh);
    podGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob, 0], [L.rKnob * 0.94, 0.018 * S], [L.rKnob * 0.78, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const ptrGeo = makeRoundedBox(0.005 * S, 0.005 * S, L.rKnob * 0.65, 0.002 * S, 1, 2.5);
    for (const [kTag, kz, kRot] of [['q', -0.055 * S, 0.55], ['boost', -0.145 * S, -0.40]]) {
      const kx = L.baseW * 0.5 + 0.018 * S;
      const ky = L.footH + L.plateH + L.chassisH * 0.50;
      const knob = markNamedPart(makeMesh(`wah_knob_${kTag}`, knobGeo, matKnob));
      knob.rotation.z = -Math.PI * 0.5;
      knob.position.set(kx, ky, kz);
      const ptr = makeMesh(`wah_knob_${kTag}_ptr`, ptrGeo, matChrome);
      ptr.position.set(kx + 0.021 * S, ky + Math.sin(kRot) * L.rKnob * 0.32, kz + Math.cos(kRot) * L.rKnob * 0.32);
      animGroup.add(knob, ptr);
    }
    knobGeo.dispose();
    ptrGeo.dispose();

    const meterBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.chassisH * 0.76, 0.150 * S, 0.006 * S, 2, 2.5));
    const meterBox = markNamedPart(makeMesh('wah_sweep_meter_housing', meterBoxGeo, matDarkMetal));
    meterBox.position.set(-L.baseW * 0.5 - 0.006 * S, L.footH + L.plateH + L.chassisH * 0.50, -0.10 * S);
    animGroup.add(meterBox);
    meterBoxGeo.dispose();

    const pipGeo = makeRoundedBox(0.008 * S, 0.014 * S, 0.024 * S, 0.003 * S, 1, 2.5);
    for (const [idx, pz] of [[-0.055 * S], [-0.100 * S], [-0.145 * S]].map((v, i) => [i + 1, v[0]])) {
      const pip = makeMesh(`wah_sweep_led_${idx}`, pipGeo, matLed, false);
      pip.position.set(-L.baseW * 0.5 - 0.017 * S, L.footH + L.plateH + L.chassisH * 0.52, pz);
      animGroup.add(pip);
    }
    pipGeo.dispose();

    const railX = -L.baseW * 0.5 - 0.026 * S;
    const railY = L.footH + L.plateH + L.chassisH * 0.50;
    makeStrutBetween('wah_guard_rail_bar', [railX, railY, -0.20 * S], [railX, railY, 0.02 * S], 0.007 * S, matChrome, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('wah_guard_rail_post_f', [-L.baseW * 0.5 + 0.008 * S, railY, 0.015 * S], [railX, railY, 0.015 * S], 0.006 * S, matChrome, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween('wah_guard_rail_post_b', [-L.baseW * 0.5 + 0.008 * S, railY, -0.195 * S], [railX, railY, -0.195 * S], 0.006 * S, matChrome, { parent: animGroup, embed: 0.004 * S });
  }

  // 7. Articulated Hinged Rocker Treadle (Zeroed Rest Pose on lever_pivot -> rocker_tilt_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'rocker_treadle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    defaultOpenRatio: openAmount
  }));
  const rockerOffset = makeOffsetGroup(leverPivot, 'rocker_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const treadleLocalZ = -L.axleZ;
  const treadleDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW, L.treadleH, L.treadleD, 0.011 * S, 2, L.smoothness, 0.94));
  const treadleDeck = markNamedPart(makeMesh('wah_treadle_plate', treadleDeckGeo, matTreadle));
  treadleDeck.position.set(0, L.treadleH * 0.5 - 0.004 * S, treadleLocalZ);
  rockerOffset.add(treadleDeck);
  treadleDeckGeo.dispose();

  // Downward pivot flanges wrapping around the hinge pin
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.044 * S, 0.068 * S, 0.007 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`wah_treadle_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTreadle);
    flange.position.set(sx * (L.treadleW * 0.5 - 0.014 * S), -0.004 * S, 0);
    rockerOffset.add(flange);
  }
  flangeGeo.dispose();

  // Descending rack actuator bar engaging the pinion gear
  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.062 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const rackBar = makeMesh('wah_treadle_rack_arm', rackBarGeo, matChrome);
  rackBar.position.set(0.036 * S, -0.024 * S, 0.056 * S);
  rockerOffset.add(rackBar);
  rackBarGeo.dispose();

  // Contoured matte rubber grip pad + 7 raised traction ribs + chrome oval medallion (top_down hero detail)
  const padH = 0.010 * S;
  const padGeo = makeRoundedBox(L.treadleW * 0.86, padH, L.treadleD * 0.88, 0.006 * S, 2, 2.5);
  const padMesh = markNamedPart(makeMesh('wah_treadle_grip_pad', padGeo, matRubber));
  padMesh.position.set(0, L.treadleH - 0.004 * S + padH * 0.5 - 0.002 * S, treadleLocalZ);
  rockerOffset.add(padMesh);
  padGeo.dispose();

  const ribGeo = makeRoundedBox(L.treadleW * 0.78, 0.007 * S, 0.020 * S, 0.003 * S, 1, 2.5);
  const ribTopY = L.treadleH + padH - 0.003 * S;
  for (let i = 0; i < 7; i++) {
    const u = (i / 6) - 0.5;
    if (Math.abs(u) < 0.08) continue;
    const rib = makeMesh(`wah_treadle_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, ribTopY, treadleLocalZ + u * L.treadleD * 0.74);
    rockerOffset.add(rib);
  }
  ribGeo.dispose();

  const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.008 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]
  ], 14, [1.0, 1.0, 1.45]));
  const emblem = markNamedPart(makeMesh('wah_treadle_emblem', emblemGeo, matChrome));
  emblem.position.set(0, L.treadleH + padH - 0.005 * S, treadleLocalZ);
  rockerOffset.add(emblem);
  emblemGeo.dispose();

  // Sockets & Colliders
  addSocket('top_stack', rockerOffset, [0, L.treadleH + padH + 0.008 * S, treadleLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.022 * S, L.footH + L.plateH + L.chassisH * 0.52, L.baseD * 0.14], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.5 - 0.022 * S, L.footH + L.plateH + L.chassisH * 0.52, L.baseD * 0.14], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_wah_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(treadleDeck, {
    name: 'col_wah_treadle',
    type: 'box',
    parentNode: rockerOffset,
    layer: 'mechanism'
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