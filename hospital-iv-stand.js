// Asset: hospital_iv_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro — 5-caster wheeled IV stand with telescoping pole, digital infusion pump & dual IV bags

export const meta = {
  id: 'hospital_iv_stand',
  name: 'Hospital IV Infusion Stand',
  pack: 'hospital_clinic',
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
  affordances: ['placeable_floor', 'medical_equipment', 'telescoping_pole', 'openable_pump', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_stand', 'infusion_pump', 'equipment', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    slot_1: 'Primary left IV hook for hanging saline or medication pouches',
    slot_2: 'Secondary right IV hook for auxiliary infusion bags',
    tabletop_center: 'Mid-pole utility tray center for vials, syringes, or medical clips'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'pediatric_mint', 'icu_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.65,
      max: 2.10,
      step: 0.05
    },
    hasInfusionPump: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical ICU IV Stand',
      values: { colorway: 'clinical_white', accentColor: '', poleHeight: 1.88, hasInfusionPump: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ward Pole',
      values: { colorway: 'pediatric_mint', accentColor: '', poleHeight: 1.65, hasInfusionPump: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Extended Surgical Rig',
      values: { colorway: 'icu_titanium', accentColor: '', poleHeight: 2.10, hasInfusionPump: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Ward Monitor',
      values: { colorway: 'icu_titanium', accentColor: '#00E5FF', poleHeight: 1.95, hasInfusionPump: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pediatric Gravity Stand',
      values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', poleHeight: 1.78, hasInfusionPump: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'medical_crash_cart',
    'vital_signs_monitor',
    'clinic_examination_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_titanium'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.65, 2.10, 1.88);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, poleHeight, hasInfusionPump, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F7', trim: '#2A9D8F', chrome: '#C4CFD9', dark: '#3A434F', rubber: '#2B313A', fluidA: '#78D4F2', fluidB: '#F4C97A', glow: '#2EE6A6' },
    pediatric_mint: { shell: '#DDF0EA', trim: '#E06D7A', chrome: '#C8D3DC', dark: '#46525E', rubber: '#333A42', fluidA: '#7FD8F5', fluidB: '#FFB37B', glow: '#FF9E2C' },
    icu_titanium:   { shell: '#566270', trim: '#3B82C4', chrome: '#B8C4D0', dark: '#272D36', rubber: '#22262D', fluidA: '#64CBEF', fluidB: '#E9C46A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = poleHeight * S;
  const rWheel = 0.030 * S;
  const rBase = 0.285 * S;
  const hubBotY = 0.072 * S;
  const hubTopY = 0.195 * S;
  const rLowerPole = 0.020 * S;
  const rUpperPole = 0.013 * S;
  const collarY = totalH * 0.64;
  const poleStroke = 0.26 * S;
  const hookHubRelY = totalH - collarY;
  const hookSpan = 0.145 * S;
  const pumpY = totalH * 0.56;
  const pumpW = 0.235 * S;
  const pumpH = 0.175 * S;
  const pumpD = 0.135 * S;
  const pumpZ = rLowerPole + pumpD * 0.5 + 0.032 * S;
  const trayY = totalH * 0.43;
  const trayX = -0.145 * S;
  const trayZ = 0.025 * S;
  const trayW = 0.185 * S;
  const trayD = 0.145 * S;
  const trayH = 0.044 * S;
  const handleY = totalH * 0.50;
  const L = strictLayout({
    S, totalH, rWheel, rBase, hubBotY, hubTopY, rLowerPole, rUpperPole,
    collarY, poleStroke, hookHubRelY, hookSpan,
    pumpY, pumpW, pumpH, pumpD, pumpZ,
    trayY, trayX, trayZ, trayW, trayD, trayH, handleY, hasInfusionPump
  });

  const matShell = makeMat('mat_iv_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.35, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_iv_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06, clearcoat: 0.12
  });
  const matChrome = makeMat('mat_iv_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_iv_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_iv_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matFluidA = makeMat('mat_iv_fluid_a', 'primary_surface', {
    color: pal.fluidA, roughness: 0.14, metalness: 0.04
  });
  const matFluidB = makeMat('mat_iv_fluid_b', 'cloth_accent', {
    color: pal.fluidB, roughness: 0.16, metalness: 0.04
  });
  const matGlow = makeMat('mat_iv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_trim) matByName.mat_iv_trim.color.set(p.trim);
    if (matByName.mat_iv_chrome) matByName.mat_iv_chrome.color.set(p.chrome);
    if (matByName.mat_iv_dark) matByName.mat_iv_dark.color.set(p.dark);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid_a) matByName.mat_iv_fluid_a.color.set(p.fluidA);
    if (matByName.mat_iv_fluid_b) matByName.mat_iv_fluid_b.color.set(p.fluidB);
    if (matByName.mat_iv_glow) {
      matByName.mat_iv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_iv_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_iv_glow, gHex, 1.45);
    }
    if (matByName.mat_iv_pump_screen) {
      setDayEmissive(matByName.mat_iv_pump_screen, '#7EE8FA', 0.22);
      setNightEmissive(matByName.mat_iv_pump_screen, gHex, 0.95);
    }
  });

  // 1. 5-Star Wheeled Base & Casters (floor contact y = 0)
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY], [0.068 * S, L.hubBotY], [0.074 * S, L.hubBotY + 0.025 * S],
    [0.064 * S, L.hubBotY + 0.072 * S], [0.044 * S, L.hubTopY - 0.018 * S],
    [0.036 * S, L.hubTopY], [0, L.hubTopY]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('iv_base_hub', hubGeo, matShell));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.008 * S], [0.039 * S, L.hubTopY - 0.008 * S],
    [0.034 * S, L.hubTopY + 0.032 * S], [0.026 * S, L.hubTopY + 0.038 * S],
    [0, L.hubTopY + 0.038 * S]
  ], 14);
  const hubCollar = makeMesh('iv_base_collar', hubCollarGeo, matDark);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.013 * S], [L.rWheel * 0.85, -0.013 * S], [L.rWheel, -0.009 * S],
    [L.rWheel, 0.009 * S], [L.rWheel * 0.85, 0.013 * S], [0, 0.013 * S]
  ], 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.46, -0.015 * S], [L.rWheel * 0.46, 0.015 * S], [0, 0.015 * S]
  ], 10);
  wheelHubGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.042 * S, 0.008 * S, 2, 2.5));
  const stemGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.042 * S], [0, 0.042 * S]], 10);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.056 * S, 0.009 * S, 2, 2.4));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const tipX = ca * L.rBase, tipZ = sa * L.rBase;
    const legCurve = [
      [ca * 0.042 * S, L.hubBotY + 0.058 * S, sa * 0.042 * S],
      [ca * (L.rBase * 0.46), L.hubBotY + 0.046 * S, sa * (L.rBase * 0.46)],
      [ca * (L.rBase * 0.82), L.hubBotY + 0.022 * S, sa * (L.rBase * 0.82)],
      [tipX, L.hubBotY + 0.014 * S, tipZ]
    ];
    const legGeo = makeTaperedTube(legCurve, [0.028 * S, 0.024 * S, 0.021 * S, 0.020 * S], 10, 10, {
      profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0]
    });
    const legMesh = markNamedPart(makeMesh(`iv_base_leg_${i + 1}`, legGeo, matShell));
    animGroup.add(legMesh);
    legGeo.dispose();

    const bumper = makeMesh(`iv_leg_bumper_${i + 1}`, bumperGeo, matTrim);
    bumper.position.set(tipX, L.hubBotY + 0.026 * S, tipZ);
    bumper.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(bumper);

    const stem = makeMesh(`iv_caster_stem_${i + 1}`, stemGeo, matChrome);
    stem.position.set(tipX, L.rWheel + 0.020 * S, tipZ);
    animGroup.add(stem);

    const fork = makeMesh(`iv_caster_fork_${i + 1}`, forkGeo, matDark);
    fork.position.set(tipX, L.rWheel + 0.014 * S, tipZ);
    fork.rotation.y = -ang;
    animGroup.add(fork);

    const wheel = makeMesh(`iv_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(tipX, L.rWheel, tipZ);
    wheel.rotation.y = -ang;
    const wHub = makeMesh(`iv_caster_hub_${i + 1}`, wheelHubGeo, matChrome);
    wHub.position.set(tipX, L.rWheel, tipZ);
    wHub.rotation.y = -ang;
    animGroup.add(wheel, wHub);
  }
  wheelGeo.dispose(); wheelHubGeo.dispose(); forkGeo.dispose(); stemGeo.dispose(); bumperGeo.dispose();

  // 2. Lower Main Pole, Push Handle, Utility Tray & Rear Cord Cleats
  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubBotY + 0.04 * S], [L.rLowerPole, L.hubBotY + 0.04 * S],
    [L.rLowerPole, L.collarY + 0.015 * S], [0, L.collarY + 0.015 * S]
  ], 16);
  const lowerPole = markNamedPart(makeMesh('iv_lower_pole', lowerPoleGeo, matChrome));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  // Friction lock collar & star handwheel at collarY
  const lockCollarGeo = makeLatheProfile([
    [0, L.collarY - 0.032 * S], [0.028 * S, L.collarY - 0.032 * S],
    [0.030 * S, L.collarY - 0.018 * S], [0.030 * S, L.collarY + 0.022 * S],
    [0.024 * S, L.collarY + 0.034 * S], [0, L.collarY + 0.034 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('iv_lock_collar', lockCollarGeo, matDark));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  makeStrutBetween('iv_knob_stem', [0.024 * S, L.collarY, 0], [0.068 * S, L.collarY, 0], 0.008 * S, matChrome, { parent: animGroup, embed: 0.008 * S });
  const knobPts = [];
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI * 2) / 12;
    const rad = (k % 2 === 0 ? 0.028 : 0.019) * S;
    knobPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobPts, 0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const lockKnob = makeMesh('iv_lock_knob', knobGeo, matTrim);
  lockKnob.position.set(0.072 * S, L.collarY, 0);
  animGroup.add(lockKnob);
  knobGeo.dispose();

  // Ergonomic side-front push handle with rubber grip
  const handleClamp = makeMesh('iv_handle_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.062 * S, 0.056 * S, 0.010 * S, 2, 2.5)), matDark);
  handleClamp.position.set(0, L.handleY, 0);
  animGroup.add(handleClamp);
  const handleArc = [
    [0.018 * S, L.handleY + 0.018 * S, 0],
    [0.105 * S, L.handleY + 0.018 * S, 0.015 * S],
    [0.135 * S, L.handleY - 0.028 * S, 0.022 * S],
    [0.128 * S, L.handleY - 0.115 * S, 0.020 * S],
    [0.088 * S, L.handleY - 0.155 * S, 0.012 * S],
    [0.016 * S, L.handleY - 0.155 * S, 0]
  ];
  const handleBarGeo = makeTaperedTube(handleArc, 0.011 * S, 16, 10, { profile: 'round' });
  const handleBar = markNamedPart(makeMesh('iv_push_handle', handleBarGeo, matChrome));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripArc = [
    [0.132 * S, L.handleY - 0.018 * S, 0.021 * S],
    [0.134 * S, L.handleY - 0.065 * S, 0.022 * S],
    [0.128 * S, L.handleY - 0.112 * S, 0.020 * S]
  ];
  const gripGeo = makeTaperedTube(gripArc, 0.0165 * S, 10, 10, { profile: 'round' });
  const handleGrip = makeMesh('iv_handle_grip', gripGeo, matRubber);
  animGroup.add(handleGrip);
  gripGeo.dispose();

  // Mid-pole recessed utility tray (-X side) + vial & swab box
  const trayClamp = makeMesh('iv_tray_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.048 * S, 0.054 * S, 0.009 * S, 2, 2.5)), matDark);
  trayClamp.position.set(0, L.trayY - 0.010 * S, 0);
  animGroup.add(trayClamp);
  makeStrutBetween('iv_tray_arm', [-0.015 * S, L.trayY - 0.012 * S, 0], [L.trayX + 0.025 * S, L.trayY - 0.012 * S, L.trayZ], 0.012 * S, matChrome, { parent: animGroup, embed: 0.012 * S });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('iv_utility_tray', trayGeo, matShell));
  trayMesh.position.set(L.trayX, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const vialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.036 * S], [0.009 * S, 0.042 * S],
    [0.012 * S, 0.048 * S], [0.012 * S, 0.054 * S], [0, 0.054 * S]
  ], 10);
  const vial = makeMesh('iv_tray_vial', vialGeo, matFluidA);
  vial.position.set(L.trayX - 0.038 * S, L.trayY - L.trayH * 0.16, L.trayZ - 0.018 * S);
  const vialCap = makeMesh('iv_tray_vial_cap', makeRoundedBox(0.024 * S, 0.010 * S, 0.024 * S, 0.004 * S, 1, 2.6), matTrim);
  vialCap.position.set(L.trayX - 0.038 * S, L.trayY - L.trayH * 0.16 + 0.055 * S, L.trayZ - 0.018 * S);
  const swabBox = makeMesh('iv_tray_swab_box', makeRoundedBox(0.068 * S, 0.024 * S, 0.048 * S, 0.005 * S, 1, 2.5), matTrim);
  swabBox.position.set(L.trayX + 0.026 * S, L.trayY - L.trayH * 0.16 + 0.012 * S, L.trayZ + 0.016 * S);
  swabBox.rotation.y = 0.08;
  animGroup.add(vial, vialCap, swabBox);
  vialGeo.dispose();

  // Rear cable management cleats & coiled power cord (-Z back_34 detail)
  for (const [ci, cy, dirY] of [[1, totalH * 0.34, 1], [2, totalH * 0.25, -1]]) {
    const cleatPts = [
      [0, cy, -L.rLowerPole + 0.006 * S],
      [0, cy, -L.rLowerPole - 0.036 * S],
      [0, cy + dirY * 0.028 * S, -L.rLowerPole - 0.046 * S]
    ];
    const cleatGeo = makeTaperedTube(cleatPts, 0.007 * S, 8, 8, { profile: 'round' });
    const cleat = makeMesh(`iv_rear_cleat_${ci}`, cleatGeo, matDark);
    animGroup.add(cleat);
    cleatGeo.dispose();
  }
  const cordPts = [];
  const cordMidY = totalH * 0.295;
  const cordLoopH = totalH * 0.052;
  for (let p = 0; p < 16; p++) {
    const a = (p / 16) * Math.PI * 2;
    cordPts.push([Math.sin(a) * 0.028 * S, cordMidY + Math.cos(a) * cordLoopH, -L.rLowerPole - 0.034 * S + Math.sin(a * 2) * 0.005 * S]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 20, 8, { closed: true, profile: 'round' });
  const rearCord = markNamedPart(makeMesh('iv_rear_power_cord', cordGeo, matRubber));
  animGroup.add(rearCord);
  cordGeo.dispose();

  // 3. Telescoping Upper Pole (Prismatic Slide) + 4-Hook Crown + Dual IV Bags
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.collarY, 0], {
    role: 'pole_telescoping_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.poleStroke] },
    defaultOpenRatio: openAmount
  }));
  const poleSlideOff = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', { pos: [0, openAmount * L.poleStroke, 0] });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.18 * S], [L.rUpperPole, -0.18 * S],
    [L.rUpperPole, L.hookHubRelY], [0, L.hookHubRelY]
  ], 14);
  const upperPole = markNamedPart(makeMesh('iv_upper_pole', upperPoleGeo, matChrome));
  poleSlideOff.add(upperPole);
  upperPoleGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.hookHubRelY - 0.032 * S], [0.026 * S, L.hookHubRelY - 0.032 * S],
    [0.030 * S, L.hookHubRelY - 0.012 * S], [0.026 * S, L.hookHubRelY + 0.016 * S],
    [0.014 * S, L.hookHubRelY + 0.028 * S], [0, L.hookHubRelY + 0.030 * S]
  ], 14);
  const crownHub = markNamedPart(makeMesh('iv_hook_crown', crownGeo, matShell));
  poleSlideOff.add(crownHub);
  crownGeo.dispose();

  const finialRing = makeMesh('iv_crown_accent_ring', new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 16), matTrim);
  finialRing.rotation.x = Math.PI * 0.5;
  finialRing.position.set(0, L.hookHubRelY + 0.008 * S, 0);
  poleSlideOff.add(finialRing);

  const tipBallGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let h = 0; h < 4; h++) {
    const a = (h * Math.PI) / 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const hookPts = [
      [ca * 0.018 * S, L.hookHubRelY - 0.006 * S, sa * 0.018 * S],
      [ca * (L.hookSpan * 0.58), L.hookHubRelY + 0.016 * S, sa * (L.hookSpan * 0.58)],
      [ca * L.hookSpan, L.hookHubRelY - 0.008 * S, sa * L.hookSpan],
      [ca * (L.hookSpan + 0.016 * S), L.hookHubRelY - 0.028 * S, sa * (L.hookSpan + 0.016 * S)],
      [ca * (L.hookSpan + 0.032 * S), L.hookHubRelY - 0.004 * S, sa * (L.hookSpan + 0.032 * S)]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0052 * S, 14, 8, { profile: 'round' });
    const hookMesh = makeMesh(`iv_hook_${h + 1}`, hookGeo, matChrome);
    poleSlideOff.add(hookMesh);
    hookGeo.dispose();

    const tipBall = makeMesh(`iv_hook_tip_${h + 1}`, tipBallGeo, matTrim);
    tipBall.position.set(ca * (L.hookSpan + 0.032 * S), L.hookHubRelY - 0.004 * S, sa * (L.hookSpan + 0.032 * S));
    poleSlideOff.add(tipBall);
  }
  tipBallGeo.dispose();

  // IV Saline Label Decal (512px)
  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FBFE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E7A8C';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0.9% NaCl', w * 0.5, h * 0.16, w - 24);
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('500 mL', w * 0.5, h * 0.42, w - 24);
    ctx2d.fillStyle = '#4B5B6B';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('STERILE IV SOLUTION', w * 0.5, h * 0.54, w - 28);
    ctx2d.strokeStyle = '#2A9D8F';
    ctx2d.lineWidth = 4;
    for (let t = 0; t < 5; t++) {
      const ty = h * (0.64 + t * 0.07);
      const len = t % 2 === 0 ? 44 : 26;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 22 - len, ty);
      ctx2d.lineTo(w - 22, ty);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B313A';
    for (let b = 0; b < 14; b++) {
      const bw = b % 3 === 0 ? 6 : 3;
      ctx2d.fillRect(24 + b * 9, h * 0.72, bw, h * 0.18);
    }
  }, { width: 256, height: 384, roughness: 0.48, metalness: 0.02 });

  // Dual Hanging IV Bags (asymmetric sizes: left 500mL saline, right 250mL vitamin/electrolyte)
  const bagConfigs = [
    { tag: 'l', x: L.hookSpan, bagW: 0.118 * S, bagH: 0.195 * S, bagD: 0.056 * S, fluidMat: matFluidA, fillRatio: 0.72 },
    { tag: 'r', x: -L.hookSpan, bagW: 0.096 * S, bagH: 0.155 * S, bagD: 0.048 * S, fluidMat: matFluidB, fillRatio: 0.60 }
  ];
  for (const cfg of bagConfigs) {
    const hangY = L.hookHubRelY - 0.026 * S;
    const bagCenterY = hangY - 0.028 * S - cfg.bagH * 0.5;
    const eyelet = makeMesh(`iv_bag_eyelet_${cfg.tag}`, new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 6, 12), matShell);
    eyelet.position.set(cfg.x, hangY - 0.004 * S, 0);
    poleSlideOff.add(eyelet);

    const topSeal = makeMesh(`iv_bag_seal_${cfg.tag}`, makeRoundedBox(cfg.bagW * 0.88, 0.018 * S, 0.010 * S, 0.004 * S, 1, 2.6), matShell);
    topSeal.position.set(cfg.x, bagCenterY + cfg.bagH * 0.5 + 0.006 * S, 0);
    poleSlideOff.add(topSeal);

    const bagPouch = markNamedPart(makeMesh(`iv_bag_pouch_${cfg.tag}`, makeRoundedBox(cfg.bagW, cfg.bagH, cfg.bagD, 0.018 * S, 2, 2.2), matGlass, false));
    bagPouch.position.set(cfg.x, bagCenterY, 0);
    poleSlideOff.add(bagPouch);

    const fluidH = cfg.bagH * cfg.fillRatio;
    const fluidMesh = makeMesh(`iv_bag_fluid_${cfg.tag}`, makeRoundedBox(cfg.bagW - 0.018 * S, fluidH, cfg.bagD - 0.018 * S, 0.012 * S, 2, 2.2), cfg.fluidMat);
    fluidMesh.position.set(cfg.x, bagCenterY - (cfg.bagH - fluidH) * 0.5 + 0.009 * S, 0);
    poleSlideOff.add(fluidMesh);

    mountSurfaceDecal(`iv_bag_label_${cfg.tag}`, bagPouch, matBagLabel, [cfg.bagW * 0.68, cfg.bagH * 0.62], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: poleSlideOff
    });

    const portY = bagCenterY - cfg.bagH * 0.5 - 0.018 * S;
    const portGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const portMain = makeMesh(`iv_bag_port_${cfg.tag}`, portGeo, matShell);
    portMain.position.set(cfg.x - 0.012 * S, portY, 0);
    const portAux = makeMesh(`iv_bag_port_aux_${cfg.tag}`, portGeo, matTrim);
    portAux.position.set(cfg.x + 0.016 * S, portY + 0.004 * S, 0);
    poleSlideOff.add(portMain, portAux);
    portGeo.dispose();

    const dripY = portY - 0.056 * S;
    const dripGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0.006 * S], [0.011 * S, 0.044 * S], [0.007 * S, 0.054 * S], [0, 0.056 * S]
    ], 10);
    const dripChamber = makeMesh(`iv_drip_chamber_${cfg.tag}`, dripGeo, matGlass, false);
    dripChamber.position.set(cfg.x - 0.012 * S, dripY, 0);
    const dripFluid = makeMesh(`iv_drip_fluid_${cfg.tag}`, makeLatheProfile([[0, 0.006 * S], [0.0075 * S, 0.010 * S], [0.0075 * S, 0.024 * S], [0, 0.024 * S]], 8), cfg.fluidMat);
    dripFluid.position.set(cfg.x - 0.012 * S, dripY, 0);
    poleSlideOff.add(dripChamber, dripFluid);
    dripGeo.dispose();

    // Flexible tubing routing into pump or pole tubing clip
    const targetX = cfg.tag === 'l' ? (L.hasInfusionPump ? 0.045 * S : 0.022 * S) : (L.hasInfusionPump ? -0.025 * S : -0.022 * S);
    const targetZ = L.hasInfusionPump ? L.pumpZ - 0.015 * S : 0.016 * S;
    const targetY = L.hasInfusionPump ? (L.pumpY - L.collarY - openAmount * L.poleStroke + L.pumpH * 0.42) : 0.06 * S;
    const tubePts = [
      [cfg.x - 0.012 * S, dripY + 0.006 * S, 0],
      [cfg.x - 0.012 * S, dripY - 0.085 * S, 0.014 * S],
      [(cfg.x + targetX) * 0.5, (dripY - 0.085 * S + targetY) * 0.5, targetZ * 0.72],
      [targetX, targetY, targetZ]
    ];
    const tubeGeo = makeTaperedTube(tubePts, 0.0042 * S, 16, 8, { profile: 'round' });
    const tubeMesh = makeMesh(`iv_tubing_${cfg.tag}`, tubeGeo, matShell);
    poleSlideOff.add(tubeMesh);
    tubeGeo.dispose();

    const rollerClamp = makeMesh(`iv_roller_clamp_${cfg.tag}`, makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    rollerClamp.position.set(cfg.x - 0.012 * S, dripY - 0.075 * S, 0.014 * S);
    poleSlideOff.add(rollerClamp);
  }

  // 4. Smart Digital Infusion Pump Module (Structure Knob + Hinged Peristaltic Door)
  if (L.hasInfusionPump) {
    // Rear heavy-duty pole clamp with dual thumbscrews (-Z detail)
    const clampBlock = makeMesh('iv_pump_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.092 * S, 0.078 * S, 0.010 * S, 2, 2.5)), matDark);
    clampBlock.position.set(0, L.pumpY, 0.012 * S);
    animGroup.add(clampBlock);
    for (const [ti, ty] of [[1, 0.024 * S], [2, -0.024 * S]]) {
      const screw = makeMesh(`iv_pump_clamp_screw_${ti}`, makeRoundedBox(0.032 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.5), matTrim);
      screw.position.set(0, L.pumpY + ty, -0.036 * S);
      animGroup.add(screw);
    }

    // Main pump upper body (houses LCD & keypad) + lower recessed peristaltic bay
    const upperBodyH = L.pumpH * 0.56;
    const lowerBayH = L.pumpH * 0.44;
    const upperBody = markNamedPart(makeMesh('iv_pump_upper_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, upperBodyH, L.pumpD, 0.014 * S, 2, 2.5)), matShell));
    upperBody.position.set(0, L.pumpY + lowerBayH * 0.5, L.pumpZ);
    animGroup.add(upperBody);

    const lowerBay = markNamedPart(makeMesh('iv_pump_peristaltic_bay', makeRecessedPanel(L.pumpW, lowerBayH, L.pumpD, 0.016 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' }), matShell));
    lowerBay.position.set(0, L.pumpY - upperBodyH * 0.5 + 0.004 * S, L.pumpZ);
    animGroup.add(lowerBay);

    // Interior peristaltic finger rollers inside the recessed bay (revealed when door opens)
    const rollerGeo = makeLatheProfile([[0, -0.009 * S], [0.007 * S, -0.009 * S], [0.007 * S, 0.009 * S], [0, 0.009 * S]], 8);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (let r = 0; r < 4; r++) {
      const rx = (-0.054 + r * 0.036) * S;
      const roller = makeMesh(`iv_pump_roller_${r + 1}`, rollerGeo, matChrome);
      roller.position.set(rx, L.pumpY - upperBodyH * 0.5 + 0.004 * S, L.pumpZ + L.pumpD * 0.5 - 0.024 * S);
      animGroup.add(roller);
    }
    rollerGeo.dispose();

    // Top 360-degree status beacon dome
    const beaconBase = makeMesh('iv_pump_beacon_base', makeRoundedBox(0.072 * S, 0.014 * S, 0.036 * S, 0.005 * S, 1, 2.5), matDark);
    beaconBase.position.set(0, L.pumpY + L.pumpH * 0.5 + 0.006 * S, L.pumpZ + 0.010 * S);
    const beaconDome = markNamedPart(makeMesh('iv_pump_status_beacon', makeRoundedBox(0.058 * S, 0.020 * S, 0.026 * S, 0.009 * S, 2, 2.2), matGlow, false));
    beaconDome.position.set(0, L.pumpY + L.pumpH * 0.5 + 0.018 * S, L.pumpZ + 0.010 * S);
    animGroup.add(beaconBase, beaconDome);

    // 512px Clinical Telemetry LCD Display Decal
    const matPumpScreen = makeCanvasDecal('mat_iv_pump_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1E2B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#163447';
      ctx2d.fillRect(10, 10, w - 20, 44);
      ctx2d.fillStyle = '#2EE6A6';
      ctx2d.fillRect(18, 18, 132, 28);
      ctx2d.fillStyle = '#091A22';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('INFUSING', 84, 39, 124);
      ctx2d.fillStyle = '#9ED8F0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText('CH-1  BAT 98%', w - 22, 39, 180);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 68px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('125.0', 22, 134, 240);
      ctx2d.fillStyle = '#8EC8DC';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('mL/h', 274, 130, 86);
      ctx2d.fillStyle = '#D8EEF7';
      ctx2d.font = '22px monospace';
      ctx2d.fillText('VTBI: 500 mL   VOL: 142 mL', 22, 182, w - 44);
      ctx2d.strokeStyle = '#2EE6A6';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(22, 224);
      ctx2d.lineTo(110, 224);
      ctx2d.lineTo(134, 198);
      ctx2d.lineTo(156, 238);
      ctx2d.lineTo(176, 224);
      ctx2d.lineTo(w - 22, 224);
      ctx2d.stroke();
    }, {
      width: 384, height: 256, transparent: false, roughness: 0.14, metalness: 0.08,
      emissive: nightMode ? glowHex : '#7EE8FA',
      emissiveIntensity: nightMode ? 0.95 : 0.22,
      dayEmissive: '#7EE8FA', dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
      nightUseAccent: true
    });

    const screenBezel = makeMesh('iv_pump_screen_bezel', makeRoundedBox(L.pumpW * 0.56, upperBodyH * 0.78, 0.014 * S, 0.005 * S, 1, 2.5), matDark);
    screenBezel.position.set(L.pumpW * 0.16, L.pumpY + lowerBayH * 0.5, L.pumpZ + L.pumpD * 0.5 + 0.004 * S);
    animGroup.add(screenBezel);

    mountSurfaceDecal('iv_pump_lcd_face', screenBezel, matPumpScreen, [L.pumpW * 0.50, upperBodyH * 0.68], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Tactile silicone keypad array on the right (-X) side of the upper front face
    const keyGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const kx = -L.pumpW * 0.20 - col * 0.028 * S;
        const ky = L.pumpY + lowerBayH * 0.5 + (row === 0 ? 0.018 : -0.014) * S;
        const kMat = (row === 1 && col === 0) ? matGlow : (row === 1 && col === 2 ? matTrim : matDark);
        const keyMesh = makeMesh(`iv_pump_key_${row}_${col}`, keyGeo, kMat);
        keyMesh.position.set(kx, ky, L.pumpZ + L.pumpD * 0.5 + 0.004 * S);
        animGroup.add(keyMesh);
      }
    }
    keyGeo.dispose();

    // Rear cooling louvers on -Z face of pump housing
    const louverGeo = makeRoundedBox(L.pumpW * 0.34, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
      const louver = makeMesh(`iv_pump_rear_louver_${lv + 1}`, louverGeo, matDark);
      louver.position.set(-L.pumpW * 0.24, L.pumpY + (0.036 - lv * 0.022) * S, L.pumpZ - L.pumpD * 0.5 - 0.003 * S);
      animGroup.add(louver);
    }
    louverGeo.dispose();

    // Hinged Peristaltic Pump Door (opens outward around +Y from +X edge)
    const pumpDoorPivot = markNamedPart(mountPivotAtLocal('pump_door_pivot', animGroup, [L.pumpW * 0.5 - 0.012 * S, L.pumpY - upperBodyH * 0.5 + 0.004 * S, L.pumpZ + L.pumpD * 0.5 + 0.006 * S], {
      role: 'pump_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 105] },
      defaultOpenRatio: openAmount
    }));
    const pumpDoorOff = makeOffsetGroup(pumpDoorPivot, 'pump_door_offset', { rot: [0, openAmount * 1.35, 0] });

    const doorW = L.pumpW - 0.024 * S;
    const doorH = lowerBayH - 0.012 * S;
    const doorPanel = markNamedPart(makeMesh('iv_pump_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, 0.016 * S, 0.006 * S, 2, 2.5)), matShell));
    doorPanel.position.set(-doorW * 0.5, 0, 0.008 * S);
    const doorStripe = makeMesh('iv_pump_door_stripe', makeRoundedBox(doorW * 0.72, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5), matTrim);
    doorStripe.position.set(-doorW * 0.46, 0, 0.016 * S);
    const doorLatch = makeMesh('iv_pump_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, doorH * 0.68, 0.018 * S, 0.005 * S, 1, 2.5)), matDark);
    doorLatch.position.set(-doorW + 0.018 * S, 0, 0.016 * S);
    pumpDoorOff.add(doorPanel, doorStripe, doorLatch);
  }

  // 5. Sockets & Analytical Colliders
  addSocket('slot_1', poleSlideOff, [L.hookSpan, L.hookHubRelY - 0.026 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', poleSlideOff, [-L.hookSpan, L.hookHubRelY - 0.026 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('tabletop_center', animGroup, [L.trayX, L.trayY + 0.008 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_iv_stand_body',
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