// Asset: rocker_wah_pedal | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted die-cast guitar wah-wah rocker pedal with articulated treadle, gear pinion, 1/4" jacks & stage LEDs.

export const meta = {
  id: 'rocker_wah_pedal',
  name: 'Rocker Wah Pedal',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_pedal', 'audio_fx', 'customizable_colorway'],
  sceneTags: ['music_stage', 'guitar', 'wah', 'pedal', 'effects', 'audio', 'stage', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of articulated rocker treadle for foot IK or small stage markers',
    slot_1: 'Right-side 1/4-inch instrument input jack port',
    slot_2: 'Left-side 1/4-inch amplifier output jack port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cry',
      options: ['classic_cry', 'chrome_vintage', 'neon_synth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasSideBoostKnobs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockerTilt: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.15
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Stage Wah',
      values: { colorway: 'classic_cry', accentColor: '', pedalLength: 0.36, hasSideBoostKnobs: true, rockerTilt: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Wah',
      values: { colorway: 'chrome_vintage', accentColor: '', pedalLength: 0.30, hasSideBoostKnobs: false, rockerTilt: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Touring Longboard',
      values: { colorway: 'neon_synth', accentColor: '', pedalLength: 0.44, hasSideBoostKnobs: true, rockerTilt: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stage Dark Active',
      values: { colorway: 'neon_synth', accentColor: '#00E5FF', pedalLength: 0.38, hasSideBoostKnobs: true, rockerTilt: 0.75, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vintage Chrome Pure',
      values: { colorway: 'chrome_vintage', accentColor: '#FF9E2C', pedalLength: 0.40, hasSideBoostKnobs: false, rockerTilt: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_tube_combo_amp',
    'pedalboard_flight_case',
    'stage_wedge_monitor',
    'electric_guitar_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cry', 'chrome_vintage', 'neon_synth'], 'classic_cry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalLength = clamp(options.pedalLength, 0.30, 0.44, 0.36);
  const hasSideBoostKnobs = options.hasSideBoostKnobs !== undefined ? Boolean(options.hasSideBoostKnobs) : true;
  const rockerTilt = clamp(options.rockerTilt, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedalLength, hasSideBoostKnobs, rockerTilt, nightMode, scale: scaleVal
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
    classic_cry: {
      body: '#2C313A',
      treadle: '#353C47',
      rubber: '#1E2127',
      chrome: '#C2CDD8',
      brass: '#D4A24C',
      dark: '#23272F',
      glow: '#FF3B6B'
    },
    chrome_vintage: {
      body: '#3C434F',
      treadle: '#B8C4D0',
      rubber: '#23262C',
      chrome: '#DCE4EC',
      brass: '#E2B45A',
      dark: '#2A2F38',
      glow: '#FF9E2C'
    },
    neon_synth: {
      body: '#263042',
      treadle: '#2F6FD6',
      rubber: '#1B1F27',
      chrome: '#C8D6E5',
      brass: '#D9A74A',
      dark: '#1D2330',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseLen = pedalLength * S;
  const baseW = 0.168 * S;
  const baseH = 0.056 * S;
  const footH = 0.014 * S;
  const chassisTopY = footH + baseH;
  const pivotY = chassisTopY + 0.032 * S;
  const pivotZ = -0.018 * S;
  const treadleLen = baseLen * 1.03;
  const treadleW = baseW * 0.82;
  const treadleThick = 0.028 * S;
  const treadleUnderY = 0.016 * S;
  const rFoot = 0.016 * S;
  const rAxle = 0.0085 * S;
  const rJack = 0.012 * S;
  const rPinion = 0.015 * S;
  const rKnob = 0.014 * S;
  const rLed = 0.0075 * S;
  const rSwitch = 0.011 * S;
  const tiltRad = (0.5 - rockerTilt) * (20 * Math.PI / 180);

  const L = strictLayout({
    S, baseLen, baseW, baseH, footH, chassisTopY, pivotY, pivotZ,
    treadleLen, treadleW, treadleThick, treadleUnderY,
    rFoot, rAxle, rJack, rPinion, rKnob, rLed, rSwitch, tiltRad,
    hasSideBoostKnobs
  });

  const matBody = makeMat('mat_pedal_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTreadle = makeMat('mat_pedal_treadle', 'primary_surface', {
    color: pal.treadle, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.70,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pedal_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_pedal_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.68
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_pedal_lens', 'glass_clear', {
    color: '#EEF6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedal_body) matByName.mat_pedal_body.color.set(p.body);
    if (matByName.mat_pedal_treadle) matByName.mat_pedal_treadle.color.set(p.treadle);
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_chrome) matByName.mat_pedal_chrome.color.set(p.chrome);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_dark) matByName.mat_pedal_dark.color.set(p.dark);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(gHex);
      setDayEmissive(matByName.mat_pedal_led, gHex, 0.28);
      setNightEmissive(matByName.mat_pedal_led, gHex, 1.55);
    }
  });

  // 1. Base chassis, rubber feet & bottom cover plate
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65],
    [L.rFoot * 0.78, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const screwGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.006 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.026 * S);
      const fz = sz * (L.baseLen * 0.5 - 0.032 * S);
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const screw = makeMesh(`pedal_base_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matChrome);
      screw.position.set(fx, L.footH + 0.003 * S, fz);
      animGroup.add(screw);
    }
  }
  footGeo.dispose();
  screwGeo.dispose();

  const bottomPlate = markNamedPart(makeMesh(
    'pedal_bottom_plate',
    makeRoundedBox(L.baseW * 0.94, 0.010 * S, L.baseLen * 0.94, 0.004 * S, 1, 2.6),
    matDark
  ));
  bottomPlate.position.set(0, L.footH + 0.005 * S, 0);
  animGroup.add(bottomPlate);

  const baseChassisGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseLen, 0.020 * S, L.baseH * 0.54, 0.009 * S, { upAxis: '+y' }
  );
  const baseChassis = markNamedPart(makeMesh('pedal_base_chassis', baseChassisGeo, matBody));
  baseChassis.position.set(0, L.footH + L.baseH * 0.5 + 0.004 * S, 0);
  animGroup.add(baseChassis);
  baseChassisGeo.dispose();

  // Raised side pivot cheeks supporting the rocker axle
  const cheekPts = [
    [-0.068 * S, -0.014 * S],
    [0.056 * S, -0.014 * S],
    [0.038 * S, 0.042 * S],
    [0.016 * S, 0.054 * S],
    [-0.022 * S, 0.054 * S],
    [-0.046 * S, 0.038 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.016 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const bossGeo = makeLatheProfile([
    [0, 0], [L.rAxle * 1.65, 0], [L.rAxle * 1.55, 0.012 * S], [0, 0.012 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`pedal_pivot_cheek_${tag}`, cheekGeo, matBody));
    cheek.position.set(sgn * (L.baseW * 0.5 - 0.008 * S), L.chassisTopY - 0.004 * S, L.pivotZ);
    animGroup.add(cheek);

    const boss = makeMesh(`pedal_axle_boss_${tag}`, bossGeo, matChrome);
    boss.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sgn * (L.baseW * 0.5 - 0.002 * S), L.pivotY, L.pivotZ);
    animGroup.add(boss);
  }
  cheekGeo.dispose();
  bossGeo.dispose();

  // 2. Front toe-switch assembly, rubber toe stops & stage status LEDs
  const toeSwitchZ = L.baseLen * 0.34;
  const switchBaseGeo = makeLatheProfile([
    [0, 0], [L.rSwitch * 1.45, 0], [L.rSwitch * 1.35, 0.012 * S],
    [L.rSwitch * 1.05, 0.014 * S], [L.rSwitch * 1.05, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const switchBase = markNamedPart(makeMesh('pedal_toe_switch_base', switchBaseGeo, matChrome));
  switchBase.position.set(0, L.chassisTopY - 0.008 * S, toeSwitchZ);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const switchNut = makeMesh('pedal_toe_switch_nut', new THREE.CylinderGeometry(L.rSwitch * 1.25, L.rSwitch * 1.25, 0.007 * S, 6), matBrass);
  switchNut.position.set(0, L.chassisTopY + 0.007 * S, toeSwitchZ);
  animGroup.add(switchNut);

  const plungerGeo = makeLatheProfile([
    [0, 0], [L.rSwitch * 0.72, 0], [L.rSwitch * 0.72, 0.014 * S], [L.rSwitch * 0.58, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const switchPlunger = markNamedPart(makeMesh('pedal_toe_switch_plunger', plungerGeo, matChrome));
  switchPlunger.position.set(0, L.chassisTopY + 0.014 * S, toeSwitchZ);
  animGroup.add(switchPlunger);
  plungerGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.012 * S], [0.007 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.55, 0], [L.rLed * 1.40, 0.008 * S], [0, 0.008 * S]
  ], 10);
  const ledCoreGeo = new THREE.SphereGeometry(L.rLed * 0.82, 10, 8);
  const ledLensGeo = new THREE.SphereGeometry(L.rLed * 1.15, 10, 8);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bumper = makeMesh(`pedal_toe_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(sgn * (L.baseW * 0.28), L.chassisTopY - 0.004 * S, L.baseLen * 0.41);
    animGroup.add(bumper);

    const lx = sgn * (L.baseW * 0.37);
    const lz = L.baseLen * 0.43;
    const bezel = makeMesh(`pedal_led_bezel_${tag}`, bezelGeo, matChrome);
    bezel.position.set(lx, L.chassisTopY - 0.002 * S, lz);
    const core = makeMesh(`pedal_led_core_${tag}`, ledCoreGeo, matLed, false);
    core.position.set(lx, L.chassisTopY + 0.007 * S, lz);
    const lens = makeMesh(`pedal_led_lens_${tag}`, ledLensGeo, matLens, false);
    lens.position.set(lx, L.chassisTopY + 0.007 * S, lz);
    animGroup.add(bezel, core, lens);
  }
  bumperGeo.dispose();
  bezelGeo.dispose();
  ledCoreGeo.dispose();
  ledLensGeo.dispose();

  // 3. Internal brass potentiometer & toothed pinion gear visible in chassis cavity
  const potY = L.chassisTopY - 0.010 * S;
  const potZ = L.pivotZ + 0.064 * S;
  const potBodyGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const potBody = markNamedPart(makeMesh('pedal_pot_housing', potBodyGeo, matDark));
  potBody.rotation.z = -Math.PI * 0.5;
  potBody.position.set(-0.032 * S, potY, potZ);
  animGroup.add(potBody);
  potBodyGeo.dispose();

  const pinionPts = makeCogPoints(12, L.rPinion, L.rPinion * 0.72, 0.48);
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinionPts, 0.012 * S, 0.0018 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const pinionMesh = markNamedPart(makeMesh('pedal_pot_pinion', pinionGeo, matBrass));
  pinionMesh.position.set(0.006 * S, potY, potZ);
  animGroup.add(pinionMesh);
  pinionGeo.dispose();

  // 4. Side 1/4-inch input/output audio jacks & rear 9V DC power jack + spec plate
  const jackPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.034 * S, 0.044 * S, 0.003 * S, 1, 2.5));
  const jackSleeveGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.006 * S],
    [L.rJack * 0.88, 0.006 * S], [L.rJack * 0.88, 0.018 * S],
    [L.rJack * 0.54, 0.018 * S], [L.rJack * 0.54, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const jackNutGeo = new THREE.CylinderGeometry(L.rJack * 1.32, L.rJack * 1.32, 0.006 * S, 6);
  const jackZ = L.baseLen * 0.19;
  const jackY = L.footH + L.baseH * 0.56;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'out_l' : 'in_r';
    const jPlate = makeMesh(`pedal_jack_plate_${tag}`, jackPlateGeo, matDark);
    jPlate.position.set(sgn * (L.baseW * 0.5 + 0.002 * S), jackY, jackZ);
    const jNut = makeMesh(`pedal_jack_nut_${tag}`, jackNutGeo, matBrass);
    jNut.rotation.z = Math.PI * 0.5;
    jNut.position.set(sgn * (L.baseW * 0.5 + 0.008 * S), jackY, jackZ);
    const jSleeve = markNamedPart(makeMesh(`pedal_jack_${tag}`, jackSleeveGeo, matChrome));
    jSleeve.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    jSleeve.position.set(sgn * (L.baseW * 0.5 + 0.006 * S), jackY, jackZ);
    animGroup.add(jPlate, jNut, jSleeve);
  }
  jackPlateGeo.dispose();
  jackSleeveGeo.dispose();
  jackNutGeo.dispose();

  // Front and rear face plates with decals for 4-view polish
  const frontBadgePlate = markNamedPart(makeMesh(
    'pedal_front_nose_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, L.baseH * 0.56, 0.008 * S, 0.003 * S, 1, 2.5)),
    matDark
  ));
  frontBadgePlate.position.set(0, L.footH + L.baseH * 0.52, L.baseLen * 0.5 + 0.003 * S);
  animGroup.add(frontBadgePlate);

  const rearSpecPlate = markNamedPart(makeMesh(
    'pedal_rear_spec_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, L.baseH * 0.62, 0.008 * S, 0.003 * S, 1, 2.5)),
    matDark
  ));
  rearSpecPlate.position.set(0, L.footH + L.baseH * 0.52, -L.baseLen * 0.5 - 0.003 * S);
  animGroup.add(rearSpecPlate);

  const dcJackGeo = makeLatheProfile([
    [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.012 * S], [0.0045 * S, 0.012 * S], [0.0045 * S, 0.007 * S], [0, 0.007 * S]
  ], 10);
  const dcJack = markNamedPart(makeMesh('pedal_dc_power_jack', dcJackGeo, matChrome));
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(-L.baseW * 0.28, L.footH + L.baseH * 0.54, -L.baseLen * 0.5 - 0.004 * S);
  animGroup.add(dcJack);
  dcJackGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_pedal_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('9V DC  ·  WAH-01', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TRUE BYPASS  ·  ANALOG', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pedal_rear_spec_decal', rearSpecPlate, matRearDecal, [L.baseW * 0.54, L.baseH * 0.46], {
    face: '-z',
    offsetUV: [0.014 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Side Q-Filter & Boost Control Pod (Structure Knob)
  if (hasSideBoostKnobs) {
    const podX = -L.baseW * 0.5 - 0.011 * S;
    const podZ = -L.baseLen * 0.22;
    const podHousing = markNamedPart(makeMesh(
      'pedal_boost_pod',
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.106 * S, 0.006 * S, 2, 2.5)),
      matDark
    ));
    podHousing.position.set(podX, L.footH + L.baseH * 0.56, podZ);
    animGroup.add(podHousing);

    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob, 0], [L.rKnob * 0.98, 0.014 * S],
      [L.rKnob * 0.84, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const ringGeo = new THREE.TorusGeometry(L.rKnob * 1.05, 0.0022 * S, 8, 16);
    for (const [kIdx, dz] of [[1, -0.028 * S], [2, 0.022 * S]]) {
      const kRing = makeMesh(`pedal_boost_ring_${kIdx}`, ringGeo, matLed, false);
      kRing.rotation.y = Math.PI * 0.5;
      kRing.position.set(podX - 0.012 * S, L.footH + L.baseH * 0.56, podZ + dz);
      const knob = markNamedPart(makeMesh(`pedal_boost_knob_${kIdx}`, knobGeo, matChrome));
      knob.rotation.z = Math.PI * 0.5;
      knob.position.set(podX - 0.011 * S, L.footH + L.baseH * 0.56, podZ + dz);
      animGroup.add(kRing, knob);
    }
    knobGeo.dispose();
    ringGeo.dispose();

    const guardPts = [
      [podX + 0.004 * S, L.footH + L.baseH * 0.56, podZ - 0.050 * S],
      [podX - 0.032 * S, L.footH + L.baseH * 0.56, podZ - 0.042 * S],
      [podX - 0.032 * S, L.footH + L.baseH * 0.56, podZ + 0.042 * S],
      [podX + 0.004 * S, L.footH + L.baseH * 0.56, podZ + 0.050 * S]
    ];
    const guardBar = markNamedPart(makeMesh(
      'pedal_boost_guard_bar',
      makeTaperedTube(guardPts, 0.0038 * S, 16, 8),
      matChrome
    ));
    animGroup.add(guardBar);
  }

  // 6. Articulated Rocker Treadle Assembly (Zeroed Rest Pose lever_pivot -> treadleOffset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'rocker_pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    defaultOpenRatio: rockerTilt
  }));
  const treadleOffset = makeOffsetGroup(leverPivot, 'treadle_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Horizontal steel axle pin spanning the cheeks
  const axleGeo = makeLatheProfile([
    [0, -L.baseW * 0.53], [L.rAxle, -L.baseW * 0.53],
    [L.rAxle, L.baseW * 0.53], [0, L.baseW * 0.53]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('pedal_rocker_axle', axleGeo, matChrome));
  axleMesh.rotation.z = -Math.PI * 0.5;
  treadleOffset.add(axleMesh);
  axleGeo.dispose();

  // Sculpted side-profile rocker treadle body
  const halfToe = L.treadleLen * 0.52;
  const halfHeel = L.treadleLen * 0.48;
  const treadlePts = [
    [-halfHeel, L.treadleUnderY + 0.004 * S],
    [-0.036 * S, L.treadleUnderY - 0.012 * S],
    [0.036 * S, L.treadleUnderY - 0.012 * S],
    [halfToe, L.treadleUnderY + 0.006 * S],
    [halfToe + 0.006 * S, L.treadleUnderY + L.treadleThick * 0.82],
    [halfToe - 0.018 * S, L.treadleUnderY + L.treadleThick],
    [-halfHeel + 0.018 * S, L.treadleUnderY + L.treadleThick],
    [-halfHeel - 0.006 * S, L.treadleUnderY + L.treadleThick * 0.78]
  ];
  const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(treadlePts, L.treadleW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const treadleMesh = markNamedPart(makeMesh('pedal_treadle_body', treadleGeo, matTreadle));
  treadleOffset.add(treadleMesh);
  treadleGeo.dispose();

  // Curved gear rack descending from underside of treadle to engage potentiometer pinion
  const rackPts = [
    [0.006 * S, L.treadleUnderY + 0.004 * S, 0.050 * S],
    [0.006 * S, L.treadleUnderY - 0.018 * S, 0.056 * S],
    [0.006 * S, L.treadleUnderY - 0.044 * S, 0.052 * S]
  ];
  const rackMesh = markNamedPart(makeMesh(
    'pedal_gear_rack',
    makeTaperedTube(rackPts, 0.0065 * S, 10, 6, { profile: 'rect', aspect: 1.4 }),
    matDark
  ));
  treadleOffset.add(rackMesh);

  // Non-slip rubber top tread pad + sculpted grip ribs + side chrome trim rails
  const treadTopY = L.treadleUnderY + L.treadleThick;
  const padMesh = markNamedPart(makeMesh(
    'pedal_tread_pad',
    makeRoundedBox(L.treadleW * 0.84, 0.008 * S, L.treadleLen * 0.88, 0.003 * S, 1, 2.5),
    matRubber
  ));
  padMesh.position.set(0, treadTopY + 0.004 * S, 0.006 * S);
  treadleOffset.add(padMesh);

  const ribGeo = makeRoundedBox(L.treadleW * 0.74, 0.005 * S, 0.011 * S, 0.002 * S, 1, 2.4);
  const ribSpan = L.treadleLen * 0.62;
  for (let i = 0; i < 6; i++) {
    const u = i / 5;
    const rz = -L.treadleLen * 0.36 + u * ribSpan;
    const rib = makeMesh(`pedal_tread_rib_${i + 1}`, ribGeo, matDark);
    rib.position.set(0, treadTopY + 0.009 * S, rz);
    treadleOffset.add(rib);
  }
  ribGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.010 * S, L.treadleLen * 0.84, 0.003 * S, 1, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rail = makeMesh(`pedal_treadle_trim_${tag}`, trimRailGeo, matChrome);
    rail.position.set(sgn * (L.treadleW * 0.5 + 0.002 * S), treadTopY - 0.009 * S, 0.006 * S);
    treadleOffset.add(rail);

    for (const [rIdx, rz] of [[1, -L.treadleLen * 0.34], [2, L.treadleLen * 0.34]]) {
      const riv = makeMesh(`pedal_treadle_rivet_${tag}_${rIdx}`, rivetGeo, matBrass);
      riv.position.set(sgn * (L.treadleW * 0.5 + 0.007 * S), treadTopY - 0.009 * S, rz);
      treadleOffset.add(riv);
    }
  }
  trimRailGeo.dispose();
  rivetGeo.dispose();

  // Top toe-end emblem plate + 256x128 canvas brand decal
  const toeBadge = markNamedPart(makeMesh(
    'pedal_tread_badge',
    bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW * 0.66, 0.006 * S, 0.048 * S, 0.002 * S, 1, 2.5)),
    matChrome
  ));
  toeBadge.position.set(0, treadTopY + 0.009 * S, L.treadleLen * 0.36);
  treadleOffset.add(toeBadge);

  const matTopDecal = makeCanvasDecal('mat_pedal_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRY ROCKER', w * 0.5, h * 0.52, w - 36);
    ctx2d.fillStyle = '#E2B45A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CLASSIC WAH', w * 0.5, h * 0.80, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('pedal_top_brand_decal', toeBadge, matTopDecal, [L.treadleW * 0.58, 0.038 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: treadleOffset
  });

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', treadleOffset, [0, treadTopY + 0.012 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.024 * S, jackY, jackZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.5 + 0.024 * S, jackY, jackZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(baseChassis, {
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