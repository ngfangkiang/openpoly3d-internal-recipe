// Asset: guitar_wah_pedal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Analog guitar wah-wah pedal with die-cast tapered chassis, hinged rocking treadle,
// rack-and-pinion pot mechanism, 1/4" audio jacks, toe footswitch, and optional side sweep controls.

export const meta = {
  id: 'guitar_wah_pedal',
  name: 'Guitar Wah Pedal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'hinged_pedal', 'customizable_colorway'],
  sceneTags: ['music', 'guitar', 'wah', 'pedal', 'analog', 'retro_tech', 'stage', 'audio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of rocking rubber treadle pad for foot IK contact or small prop placement',
    input_port_l: 'Left (+X) 1/4-inch instrument input jack port',
    output_port_r: 'Right (-X) 1/4-inch amplifier output jack port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_black',
      options: ['classic_black', 'chrome_vox', 'boutique_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.52,
      step: 0.02
    },
    hasSideControls: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    treadleTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Black Cry Wah',
      values: { colorway: 'classic_black', accentColor: '', pedalLength: 0.42, hasSideControls: true, treadleTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Wah',
      values: { colorway: 'classic_black', accentColor: '', pedalLength: 0.34, hasSideControls: false, treadleTilt: 0.85, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Chrome Stage Wah',
      values: { colorway: 'chrome_vox', accentColor: '', pedalLength: 0.52, hasSideControls: true, treadleTilt: 0.10, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Boutique Stage Active',
      values: { colorway: 'boutique_amber', accentColor: '#FF3B6B', pedalLength: 0.44, hasSideControls: true, treadleTilt: 0.40, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Purist Chrome',
      values: { colorway: 'chrome_vox', accentColor: '#00E5FF', pedalLength: 0.48, hasSideControls: false, treadleTilt: 0.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_tube_amp',
    'pedalboard_power_brick',
    'overdrive_stompbox',
    'coiled_guitar_cable'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeCogPoints, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_black', 'chrome_vox', 'boutique_amber'], 'classic_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalLength = clamp(options.pedalLength, 0.34, 0.52, 0.42);
  const hasSideControls = options.hasSideControls !== undefined ? Boolean(options.hasSideControls) : true;
  const treadleTilt = clamp(options.treadleTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedalLength, hasSideControls, treadleTilt, nightMode, scale: scaleVal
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
    classic_black:  { chassis: '#2D323B', treadle: '#373D47', chrome: '#C2CDD8', brass: '#D4A24C', rubber: '#22262C', led: '#FF3B6B', badgeBg: '#1C2026', badgeText: '#F5EFE0' },
    chrome_vox:     { chassis: '#2B3038', treadle: '#BCC7D4', chrome: '#DCE4EC', brass: '#C99A45', rubber: '#262A30', led: '#00E5FF', badgeBg: '#1D222B', badgeText: '#DCE4EC' },
    boutique_amber: { chassis: '#6E3B26', treadle: '#8C4D2D', chrome: '#D0D8E0', brass: '#E2B252', rubber: '#282320', led: '#FF9E2C', badgeBg: '#3A1E12', badgeText: '#FFF4DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_black;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseD = pedalLength * S;
  const baseW = pedalLength * 0.46 * S;
  const footH = 0.020 * S;
  const baseH = 0.068 * S;
  const deckY = footH + baseH;
  const wellH = 0.020 * S;
  const hingeY = deckY + 0.056 * S;
  const hingeZ = -baseD * 0.24;
  const treadleLen = baseD * 0.96;
  const treadleW = baseW * 0.86;
  const treadleThick = 0.026 * S;
  const heelOverhang = baseD * 0.18;
  const treadleCenterZ = (treadleLen * 0.5) - heelOverhang;
  const previewRotX = -((1.0 - treadleTilt) * 0.34 - 0.05);

  const L = strictLayout({
    S, baseD, baseW, footH, baseH, deckY, wellH,
    hingeY, hingeZ, treadleLen, treadleW, treadleThick,
    heelOverhang, treadleCenterZ, previewRotX,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_pedal_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.76,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTreadle = makeMat('mat_pedal_treadle', 'primary_surface', {
    color: pal.treadle,
    roughness: colorway === 'chrome_vox' ? 0.24 : 0.42,
    metalness: colorway === 'chrome_vox' ? 0.56 : 0.46,
    hdrMetalness: colorway === 'chrome_vox' ? 0.90 : 0.80,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pedal_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_black;
    const activeLed = rHex(applied.accentColor, p.led);
    if (matByName.mat_pedal_chassis) matByName.mat_pedal_chassis.color.set(p.chassis);
    if (matByName.mat_pedal_treadle) {
      matByName.mat_pedal_treadle.color.set(p.treadle);
      setBasePbr(matByName.mat_pedal_treadle, applied.colorway === 'chrome_vox'
        ? { roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 }
        : { roughness: 0.42, metalness: 0.46, hdrMetalness: 0.80 }
      );
    }
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_chrome) matByName.mat_pedal_chrome.color.set(p.chrome);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(activeLed);
      setDayEmissive(matByName.mat_pedal_led, activeLed, 0.22);
      setNightEmissive(matByName.mat_pedal_led, activeLed, 1.65);
    }
  });

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW, L.baseH, L.baseD, 0.015 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.91 }
  ));
  const chassisMesh = markNamedPart(makeMesh('pedal_chassis_base', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const wellGeo = makeRecessedPanel(
    L.baseW * 0.78, L.wellH, L.baseD * 0.82,
    0.016 * S, L.wellH * 0.78, 0.005 * S,
    { upAxis: '+y' }
  );
  const wellMesh = markNamedPart(makeMesh('pedal_deck_well', wellGeo, matChassis));
  wellMesh.position.set(0, L.deckY + L.wellH * 0.32, 0.01 * S);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot, 0],
    [rFoot * 0.96, L.footH * 0.65],
    [rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.baseW * 0.5 - 0.032 * S),
        0,
        sz * (L.baseD * 0.5 - 0.038 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0],
    [0.028 * S, 0],
    [0.022 * S, 0.056 * S],
    [0.012 * S, 0.068 * S],
    [-0.012 * S, 0.068 * S],
    [-0.022 * S, 0.056 * S]
  ], 0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const tower = markNamedPart(makeMesh(`hinge_tower_${sx > 0 ? 'l' : 'r'}`, earGeo, matChassis));
    tower.position.set(sx * (L.baseW * 0.34), L.deckY - 0.008 * S, L.hingeZ);
    animGroup.add(tower);
  }
  earGeo.dispose();

  const rAxle = 0.010 * S;
  const axleLen = L.baseW * 0.84;
  const axleGeo = makeLatheProfile([
    [0, -axleLen * 0.5],
    [rAxle * 1.35, -axleLen * 0.5],
    [rAxle * 1.35, -axleLen * 0.44],
    [rAxle, -axleLen * 0.44],
    [rAxle, axleLen * 0.44],
    [rAxle * 1.35, axleLen * 0.44],
    [rAxle * 1.35, axleLen * 0.5],
    [0, axleLen * 0.5]
  ], lodSeg(14, 10));
  const axleMesh = markNamedPart(makeMesh('pedal_hinge_axle', axleGeo, matChrome));
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const switchZ = L.baseD * 0.32;
  const rSwitchCollar = 0.018 * S;
  const switchCollarGeo = makeLatheProfile([
    [0, 0],
    [rSwitchCollar, 0],
    [rSwitchCollar, 0.012 * S],
    [rSwitchCollar * 0.72, 0.016 * S],
    [rSwitchCollar * 0.72, 0.026 * S],
    [0, 0.026 * S]
  ], 6);
  const switchCollar = markNamedPart(makeMesh('toe_switch_nut', switchCollarGeo, matChrome));
  switchCollar.position.set(0, L.deckY - 0.004 * S, switchZ);
  animGroup.add(switchCollar);
  switchCollarGeo.dispose();

  const rPlunger = 0.011 * S;
  const plungerGeo = makeLatheProfile([
    [0, 0],
    [rPlunger, 0],
    [rPlunger, 0.022 * S],
    [rPlunger * 0.84, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10));
  const plunger = markNamedPart(makeMesh('toe_switch_plunger', plungerGeo, matChrome));
  plunger.position.set(0, L.deckY + 0.014 * S, switchZ);
  animGroup.add(plunger);
  plungerGeo.dispose();

  const rBumper = 0.013 * S;
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [rBumper, 0],
    [rBumper * 0.92, 0.022 * S],
    [rBumper * 0.65, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`toe_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.baseW * 0.28), L.deckY - 0.004 * S, L.baseD * 0.36);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const potCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.020 * S, 0.013 * S, 0.46),
    0.012 * S, 0.002 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const potCog = markNamedPart(makeMesh('wah_pot_pinion_cog', potCogGeo, matBrass));
  potCog.position.set(L.baseW * 0.14, L.deckY + 0.018 * S, L.baseD * 0.04);
  animGroup.add(potCog);
  potCogGeo.dispose();

  const potCanGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.026 * S],
    [0.016 * S, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(14, 10));
  const potCan = makeMesh('wah_pot_housing', potCanGeo, matChrome);
  potCan.rotation.z = Math.PI * 0.5;
  potCan.position.set(L.baseW * 0.08, L.deckY + 0.018 * S, L.baseD * 0.04);
  animGroup.add(potCan);
  potCanGeo.dispose();

  const rJack = 0.016 * S;
  const jackGeo = makeLatheProfile([
    [0, 0],
    [rJack * 1.18, 0],
    [rJack * 1.18, 0.008 * S],
    [rJack * 0.92, 0.008 * S],
    [rJack * 0.92, 0.020 * S],
    [rJack * 0.68, 0.020 * S],
    [rJack * 0.68, 0.028 * S],
    [0, 0.028 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    const jack = markNamedPart(makeMesh(`audio_jack_${sx > 0 ? 'in_l' : 'out_r'}`, jackGeo, matChrome));
    jack.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    jack.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.52, -0.02 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const dcJackGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.016 * S],
    [0.009 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(12, 8));
  const dcJack = makeMesh('dc_power_jack', dcJackGeo, matRubber);
  dcJack.rotation.x = Math.PI * 0.5;
  dcJack.position.set(-L.baseW * 0.22, L.footH + L.baseH * 0.52, L.baseD * 0.5 - 0.008 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.010 * S],
    [0.010 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(12, 8));
  const ledBezel = makeMesh('status_led_bezel', ledBezelGeo, matChrome);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.baseW * 0.22, L.footH + L.baseH * 0.56, L.baseD * 0.5 - 0.006 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const ledJewel = markNamedPart(makeMesh('status_led_jewel', ledJewelGeo, matLed, false));
  ledJewel.position.set(L.baseW * 0.22, L.footH + L.baseH * 0.56, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(ledJewel);
  ledJewelGeo.dispose();

  const heelLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, L.baseH * 0.46, 0.014 * S, 0.004 * S, 1, 2.8));
  const heelLatch = markNamedPart(makeMesh('battery_door_plate', heelLatchGeo, matRubber));
  heelLatch.position.set(0, L.footH + L.baseH * 0.48, -L.baseD * 0.5 - 0.002 * S);
  animGroup.add(heelLatch);
  heelLatchGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_pedal_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeText;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WAH-95 ANALOG', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('9V DC · TRUE BYPASS', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('pedal_rear_spec_badge', heelLatch, matSpecDecal, [L.baseW * 0.38, L.baseH * 0.34], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSideControls) {
    const rKnob = 0.015 * S;
    const knobGeo = makeLatheProfile([
      [0, 0],
      [rKnob, 0],
      [rKnob, 0.020 * S],
      [rKnob * 0.86, 0.025 * S],
      [0, 0.025 * S]
    ], lodSeg(14, 10));
    const tickGeo = makeRoundedBox(0.004 * S, 0.014 * S, 0.004 * S, 0.001 * S, 1, 2.4);

    for (const [kIdx, kz] of [[1, L.baseD * 0.14], [2, L.baseD * 0.28]]) {
      const knob = markNamedPart(makeMesh(`side_control_knob_${kIdx}`, knobGeo, matBrass));
      knob.rotation.z = -Math.PI * 0.5;
      knob.position.set(L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.54, kz);
      animGroup.add(knob);

      const tick = makeMesh(`side_control_tick_${kIdx}`, tickGeo, matChrome);
      tick.position.set(L.baseW * 0.5 + 0.019 * S, L.footH + L.baseH * 0.54 + 0.004 * S, kz);
      animGroup.add(tick);
    }
    knobGeo.dispose();
    tickGeo.dispose();

    const guardGeo = makeTaperedTube([
      [L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.54, L.baseD * 0.07],
      [L.baseW * 0.5 + 0.030 * S, L.footH + L.baseH * 0.54, L.baseD * 0.09],
      [L.baseW * 0.5 + 0.030 * S, L.footH + L.baseH * 0.54, L.baseD * 0.33],
      [L.baseW * 0.5 - 0.006 * S, L.footH + L.baseH * 0.54, L.baseD * 0.35]
    ], 0.0055 * S, 16, 8);
    const guardMesh = markNamedPart(makeMesh('side_knob_guard_bar', guardGeo, matChrome));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.015 * S, 0.022 * S],
      [0.012 * S, 0.026 * S],
      [0, 0.026 * S]
    ], lodSeg(12, 8));
    const plugBody = markNamedPart(makeMesh('input_patch_plug', plugGeo, matChrome));
    plugBody.rotation.z = -Math.PI * 0.5;
    plugBody.position.set(L.baseW * 0.5 + 0.016 * S, L.footH + L.baseH * 0.52, -0.02 * S);
    animGroup.add(plugBody);
    plugGeo.dispose();

    const cableStubGeo = makeTaperedTube([
      [L.baseW * 0.5 + 0.032 * S, L.footH + L.baseH * 0.52, -0.02 * S],
      [L.baseW * 0.5 + 0.044 * S, L.footH + L.baseH * 0.44, -0.08 * S],
      [L.baseW * 0.5 + 0.036 * S, L.footH + 0.014 * S, -0.16 * S]
    ], [0.0085 * S, 0.0075 * S, 0.007 * S], 12, 8);
    const cableStub = makeMesh('input_patch_cable_stub', cableStubGeo, matRubber);
    animGroup.add(cableStub);
    cableStubGeo.dispose();
  }

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'treadle_rocker',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 6] },
    defaultOpenRatio: treadleTilt
  }));
  const treadleOffset = makeOffsetGroup(leverPivot, 'treadle_tilt_offset', { rot: [L.previewRotX, 0, 0] });

  const twHalf = L.treadleW * 0.5;
  const tFront = L.treadleLen - L.heelOverhang;
  const tRear = -L.heelOverhang;
  const treadlePts = [
    [-twHalf * 0.86, tRear],
    [twHalf * 0.86, tRear],
    [twHalf * 0.94, tRear * 0.25],
    [twHalf * 0.88, tFront * 0.22],
    [twHalf, tFront * 0.72],
    [twHalf * 0.84, tFront],
    [-twHalf * 0.84, tFront],
    [-twHalf, tFront * 0.72],
    [-twHalf * 0.88, tFront * 0.22],
    [-twHalf * 0.94, tRear * 0.25]
  ];
  const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    treadlePts, L.treadleThick, 0.006 * S,
    { axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 2 }
  ));
  const treadleMesh = markNamedPart(makeMesh('pedal_treadle_rocker', treadleGeo, matTreadle));
  treadleMesh.rotation.x = Math.PI * 0.5;
  treadleMesh.position.set(0, L.treadleThick * 0.5 + 0.004 * S, 0);
  treadleOffset.add(treadleMesh);
  treadleGeo.dispose();

  const treadleCradleGeo = makeRoundedBox(0.018 * S, 0.028 * S, 0.036 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const cradle = makeMesh(`treadle_hinge_lug_${sx > 0 ? 'l' : 'r'}`, treadleCradleGeo, matTreadle);
    cradle.position.set(sx * (L.baseW * 0.22), 0.002 * S, 0);
    treadleOffset.add(cradle);
  }
  treadleCradleGeo.dispose();

  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.056 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const rackBar = markNamedPart(makeMesh('treadle_gear_rack', rackBarGeo, matBrass));
  rackBar.position.set(L.baseW * 0.14, -0.024 * S, L.baseD * 0.28);
  treadleOffset.add(rackBar);
  rackBarGeo.dispose();

  const padW = L.treadleW * 0.78;
  const padD = L.treadleLen * 0.82;
  const padH = 0.010 * S;
  const padGeo = makeRoundedBox(padW, padH, padD, 0.006 * S, { segments: 2, smoothness: 2.3 });
  const padMesh = markNamedPart(makeMesh('treadle_grip_pad', padGeo, matRubber));
  padMesh.position.set(0, L.treadleThick + padH * 0.5 + 0.002 * S, L.treadleCenterZ);
  treadleOffset.add(padMesh);
  padGeo.dispose();

  const ribGeo = makeRoundedBox(padW * 0.86, 0.0055 * S, 0.011 * S, 0.0025 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const ribZ = L.treadleCenterZ + padD * 0.04 + (i * padD * 0.075);
    const rib = makeMesh(`treadle_grip_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.treadleThick + padH + 0.0035 * S, ribZ);
    treadleOffset.add(rib);
  }
  ribGeo.dispose();

  const matHeelDecal = makeCanvasDecal('mat_treadle_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.chrome;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.badgeText;
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRY WAH', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CLASSIC SWEEP', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('treadle_heel_badge', padMesh, matHeelDecal, [padW * 0.78, padD * 0.24], {
    face: '+y',
    offsetUV: [0, padD * 0.26],
    surfaceOffset: 0.0045 * S,
    parent: treadleOffset
  });

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, 0.012 * S, L.treadleLen * 0.74, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const trim = makeMesh(`treadle_side_trim_${sx > 0 ? 'l' : 'r'}`, trimStripGeo, matChrome);
    trim.position.set(sx * (twHalf * 0.94), L.treadleThick * 0.52 + 0.004 * S, L.treadleCenterZ);
    treadleOffset.add(trim);
  }
  trimStripGeo.dispose();

  const sideGlowGeo = makeRoundedBox(0.006 * S, 0.006 * S, L.treadleLen * 0.28, 0.002 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const glowBar = makeMesh(`treadle_sweep_led_${sx > 0 ? 'l' : 'r'}`, sideGlowGeo, matLed, false);
    glowBar.position.set(sx * (twHalf * 0.96), L.treadleThick * 0.52 + 0.004 * S, L.treadleCenterZ + L.treadleLen * 0.16);
    treadleOffset.add(glowBar);
  }
  sideGlowGeo.dispose();

  addSocket('top_stack', treadleOffset, [0, L.treadleThick + padH + 0.006 * S, L.treadleCenterZ], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('input_port_l', animGroup, [L.baseW * 0.5 + 0.022 * S, L.footH + L.baseH * 0.52, -0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('output_port_r', animGroup, [-(L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.52, -0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_pedal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(treadleMesh, {
    name: 'col_pedal_treadle',
    type: 'box',
    parentNode: treadleOffset,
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