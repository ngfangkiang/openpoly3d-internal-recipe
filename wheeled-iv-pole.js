// Asset: wheeled_iv_pole | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (prismatic telescoping mast)
// Clinical Lab Pro 5-caster rolling IV infusion stand with smart pump, utility tray & hanging saline bags.

export const meta = {
  id: 'wheeled_iv_pole',
  name: 'Wheeled IV Pole',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_equipment', 'telescoping_pole', 'mobile_casters', 'infusion_pump', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_pole', 'infusion', 'equipment', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the mid-pole clinical utility tray for vials, swabs, or handheld scanners',
    slot_1: 'Primary left upper IV hanger hook tip for hanging saline pouches or monitors',
    slot_2: 'Secondary right upper IV hanger hook tip for hanging medication bags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'pediatric_sky', 'icu_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 4,
      step: 1
    },
    hasInfusionPump: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    poleExtension: {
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
      label: 'Clinical Teal Infusion Stand',
      values: { colorway: 'clinical_teal', accentColor: '', bagCount: 2, hasInfusionPump: true, poleExtension: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ward Drip Pole',
      values: { colorway: 'pediatric_sky', accentColor: '', bagCount: 1, hasInfusionPump: false, poleExtension: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'ICU Quad-Line Extended Stand',
      values: { colorway: 'icu_slate', accentColor: '', bagCount: 4, hasInfusionPump: true, poleExtension: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Stand',
      values: { colorway: 'icu_slate', accentColor: '#00E5FF', bagCount: 3, hasInfusionPump: true, poleExtension: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pediatric Dual-Bag Stand',
      values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', bagCount: 2, hasInfusionPump: false, poleExtension: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'medical_crash_cart',
    'vital_signs_monitor',
    'clinic_exam_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'pediatric_sky', 'icu_slate'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagCount = clampInt(options.bagCount, 1, 4, 2);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const poleExtension = clamp(options.poleExtension, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagCount, hasInfusionPump, poleExtension, nightMode, scale: scaleVal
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
    clinical_teal: { shell: '#EEF4F7', trim: '#1E8E8A', steel: '#C2CDD6', dark: '#39434F', rubber: '#2E343D', fluid: '#8AD9F5', fluidAlt: '#F6D365', glow: '#00E5FF' },
    pediatric_sky: { shell: '#F7F9FC', trim: '#3A86FF', steel: '#C8D2DC', dark: '#465264', rubber: '#364152', fluid: '#7AD7F0', fluidAlt: '#FF9E6D', glow: '#38D9A9' },
    icu_slate:     { shell: '#DCE3EA', trim: '#3D5A80', steel: '#B6C2CE', dark: '#272E38', rubber: '#22272F', fluid: '#6CCFF6', fluidAlt: '#F4A261', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.030 * S;
  const wheelW = 0.022 * S;
  const casterStemTopY = rWheel * 2.0 + 0.032 * S;
  const baseRadius = 0.285 * S;
  const hubBotY = casterStemTopY + 0.010 * S;
  const hubTopY = hubBotY + 0.072 * S;
  const lowerPoleTopY = 1.24 * S;
  const rPoleOuter = 0.017 * S;
  const rPoleInner = 0.0115 * S;
  const poleStroke = 0.28 * S;
  const upperPoleLen = 0.62 * S;
  const hookSpan = 0.145 * S;
  const pumpY = 1.08 * S;
  const pumpW = 0.215 * S;
  const pumpH = 0.145 * S;
  const pumpD = 0.115 * S;
  const trayY = 0.80 * S;
  const trayW = 0.22 * S;
  const trayH = 0.042 * S;
  const trayD = 0.15 * S;
  const handleY = 0.96 * S;

  const L = strictLayout({
    S, rWheel, wheelW, casterStemTopY, baseRadius, hubBotY, hubTopY,
    lowerPoleTopY, rPoleOuter, rPoleInner, poleStroke, upperPoleLen, hookSpan,
    pumpY, pumpW, pumpH, pumpD, trayY, trayW, trayH, trayD, handleY,
    bagCount, hasInfusionPump
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_iv_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04 });
  const matTrim = makeMat('mat_iv_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_iv_dark', 'metal_hardware', { color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matKnurl = makeMat('mat_iv_knurl', 'secondary_trim', { color: pal.dark, roughness: 0.64, metalness: 0.12, microKind: 'knurled_grip' });
  const matBagFilm = makeMat('mat_iv_bag_film', 'glass_clear', {
    color: '#EAF7FF', roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_iv_fluid', 'primary_surface', { color: pal.fluid, roughness: 0.12, metalness: 0.04 });
  const matFluidAlt = makeMat('mat_iv_fluid_alt', 'cloth_accent', { color: pal.fluidAlt, roughness: 0.14, metalness: 0.04 });
  const matTube = makeMat('mat_iv_tube', 'secondary_trim', { color: '#DCEEF6', roughness: 0.36, metalness: 0.02 });
  const matBtnOk = makeMat('mat_iv_btn_ok', 'cloth_accent', { color: '#2FB36D', roughness: 0.42, metalness: 0.04 });
  const matBtnStop = makeMat('mat_iv_btn_stop', 'cloth_accent', { color: '#D94350', roughness: 0.42, metalness: 0.04 });
  const matLed = makeMat('mat_iv_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreen = makeCanvasDecal('mat_iv_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E8E8A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#143345';
    ctx2d.fillRect(16, 16, w - 32, 46);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('INFUSION ACTIVE  •  CH-1', 26, 48, w - 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('125.0', 28, 146, 260);
    ctx2d.fillStyle = '#A8DADC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('mL/h', 292, 142, 120);
    ctx2d.fillStyle = '#38D9A9';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('VTBI 500 mL   |   VOL 184 mL', 28, 198, w - 56);
    ctx2d.fillStyle = '#1B3B4B';
    ctx2d.fillRect(28, 214, w - 56, 18);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(28, 214, Math.floor((w - 56) * 0.64), 18);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx2d.fillRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#1E8E8A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#1E8E8A';
    ctx2d.fillRect(22, 22, w - 44, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('0.9% NaCl', 36, 54, w - 72);
    ctx2d.fillStyle = '#1B2A38';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('500 mL', 36, 108, w - 72);
    ctx2d.strokeStyle = '#4B6275';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const ly = 134 + i * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(36, ly);
      ctx2d.lineTo(i % 2 === 0 ? 116 : 86, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4B6275';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('STERILE IV', 124, 206, w - 150);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.02, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_trim) matByName.mat_iv_trim.color.set(p.trim);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.steel);
    if (matByName.mat_iv_dark) matByName.mat_iv_dark.color.set(p.dark);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid) matByName.mat_iv_fluid.color.set(p.fluid);
    if (matByName.mat_iv_fluid_alt) matByName.mat_iv_fluid_alt.color.set(p.fluidAlt);
    if (matByName.mat_iv_led) {
      matByName.mat_iv_led.color.set(gHex);
      setDayEmissive(matByName.mat_iv_led, gHex, 0.28);
      setNightEmissive(matByName.mat_iv_led, gHex, 1.45);
    }
    if (matByName.mat_iv_screen) {
      setDayEmissive(matByName.mat_iv_screen, gHex, 0.22);
      setNightEmissive(matByName.mat_iv_screen, gHex, 1.05);
    }
  });

  // 1. Five-Star Weighted Caster Base
  const baseGroup = makeGroup('iv_base_group');
  animGroup.add(baseGroup);

  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [0.056 * S, L.hubBotY],
    [0.064 * S, L.hubBotY + 0.018 * S],
    [0.058 * S, L.hubTopY - 0.014 * S],
    [0.036 * S, L.hubTopY],
    [0, L.hubTopY]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('iv_base_hub', hubGeo, matShell));
  baseGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.008 * S],
    [0.038 * S, L.hubTopY - 0.008 * S],
    [0.034 * S, L.hubTopY + 0.038 * S],
    [0.024 * S, L.hubTopY + 0.052 * S],
    [0, L.hubTopY + 0.052 * S]
  ], 14);
  const hubCollar = makeMesh('iv_hub_collar', hubCollarGeo, matTrim);
  baseGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.028 * S],
    [0.020 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const stemGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.034 * S, 8);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.72, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.72, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 16);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.42, L.rWheel * 0.42, L.wheelW + 0.004 * S, 10);
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.012 * S, L.rWheel * 1.15, L.rWheel * 1.95, 0.006 * S, 2, 2.5));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.004 * S, 0.009 * S, 0.024 * S, 0.003 * S, 1, 2.6));

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const tipX = ca * L.baseRadius;
    const tipZ = sa * L.baseRadius;

    makeStrutBetween(
      `iv_base_leg_${i + 1}`,
      [ca * 0.044 * S, L.hubBotY + 0.036 * S, sa * 0.044 * S],
      [tipX, L.casterStemTopY + 0.012 * S, tipZ],
      [0.020 * S, 0.015 * S],
      matShell,
      { parent: baseGroup, embed: 0.018 * S, radialSeg: 10 }
    );

    const boss = makeMesh(`iv_caster_boss_${i + 1}`, bossGeo, matTrim);
    boss.position.set(tipX, L.casterStemTopY - 0.006 * S, tipZ);
    baseGroup.add(boss);

    const casterUnit = makeGroup(`iv_caster_${i + 1}`);
    casterUnit.position.set(tipX, 0, tipZ);
    casterUnit.rotation.y = -ang + Math.PI * 0.5;
    baseGroup.add(casterUnit);

    const stem = makeMesh(`iv_caster_stem_${i + 1}`, stemGeo, matSteel);
    stem.position.set(0, L.casterStemTopY - 0.014 * S, 0);
    casterUnit.add(stem);

    const hood = makeMesh(`iv_caster_hood_${i + 1}`, hoodGeo, matDark);
    hood.position.set(0, L.rWheel * 1.48, -0.008 * S);
    casterUnit.add(hood);

    const wheel = markNamedPart(makeMesh(`iv_caster_wheel_${i + 1}`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(0, L.rWheel, -0.012 * S);
    casterUnit.add(wheel);

    const wHub = makeMesh(`iv_caster_hub_${i + 1}`, wheelHubGeo, matShell);
    wHub.rotation.z = Math.PI * 0.5;
    wHub.position.set(0, L.rWheel, -0.012 * S);
    casterUnit.add(wHub);

    if (i % 2 === 0) {
      const brake = makeMesh(`iv_caster_brake_${i + 1}`, brakeGeo, matTrim);
      brake.position.set(0, L.rWheel * 1.62, -L.rWheel * 1.12);
      brake.rotation.x = 0.25;
      casterUnit.add(brake);
    }
  }
  bossGeo.dispose(); stemGeo.dispose(); wheelGeo.dispose(); wheelHubGeo.dispose(); hoodGeo.dispose(); brakeGeo.dispose();

  // 2. Lower Outer Stainless Mast, Push Handle & Height Lock Collar
  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubBotY + 0.02 * S],
    [L.rPoleOuter, L.hubBotY + 0.02 * S],
    [L.rPoleOuter, L.lowerPoleTopY],
    [0, L.lowerPoleTopY]
  ], 16);
  const lowerPole = markNamedPart(makeMesh('iv_lower_mast', lowerPoleGeo, matSteel));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.lowerPoleTopY - 0.048 * S],
    [L.rPoleOuter + 0.009 * S, L.lowerPoleTopY - 0.048 * S],
    [L.rPoleOuter + 0.012 * S, L.lowerPoleTopY - 0.024 * S],
    [L.rPoleOuter + 0.012 * S, L.lowerPoleTopY + 0.014 * S],
    [L.rPoleInner + 0.007 * S, L.lowerPoleTopY + 0.028 * S],
    [0, L.lowerPoleTopY + 0.028 * S]
  ], 16);
  const lockCollar = markNamedPart(makeMesh('iv_height_lock_collar', lockCollarGeo, matKnurl));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const lockKnobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.016 * S, 0.022 * S],
    [0.014 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  const lockKnob = makeMesh('iv_height_lock_knob', lockKnobGeo, matTrim);
  lockKnob.rotation.z = -Math.PI * 0.5;
  lockKnob.position.set(L.rPoleOuter + 0.004 * S, L.lowerPoleTopY - 0.006 * S, 0);
  animGroup.add(lockKnob);
  lockKnobGeo.dispose();

  // Ergonomic push handle on -Z / side so staff can roll the stand comfortably
  const handleCollarGeo = makeLatheProfile([
    [0, L.handleY - 0.022 * S],
    [L.rPoleOuter + 0.008 * S, L.handleY - 0.022 * S],
    [L.rPoleOuter + 0.008 * S, L.handleY + 0.022 * S],
    [0, L.handleY + 0.022 * S]
  ], 14);
  const handleCollar = makeMesh('iv_handle_collar', handleCollarGeo, matDark);
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [0, L.handleY, 0],
    [0, L.handleY, -0.075 * S],
    [0.055 * S, L.handleY, -0.108 * S],
    [0.105 * S, L.handleY, -0.078 * S]
  ], 0.0125 * S, 14, 10, { capEnds: true });
  const handleBar = markNamedPart(makeMesh('iv_push_handle_l', handleBarGeo, matRubber));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const handleBarRGeo = makeTaperedTube([
    [0, L.handleY, 0],
    [0, L.handleY, -0.075 * S],
    [-0.055 * S, L.handleY, -0.108 * S],
    [-0.105 * S, L.handleY, -0.078 * S]
  ], 0.0125 * S, 14, 10, { capEnds: true });
  const handleBarR = makeMesh('iv_push_handle_r', handleBarRGeo, matRubber);
  animGroup.add(handleBarR);
  handleBarRGeo.dispose();

  // 3. Mid-Pole Clinical Utility Tray (Hollow +Y cavity with small medical supplies)
  const trayGroup = makeGroup('iv_utility_tray_group');
  trayGroup.position.set(0, L.trayY, 0);
  animGroup.add(trayGroup);

  const trayClamp = makeMesh('iv_tray_clamp', makeRoundedBox(0.052 * S, 0.044 * S, 0.068 * S, 0.008 * S, 1, 2.6), matDark);
  trayClamp.position.set(0, 0, -0.018 * S);
  trayGroup.add(trayClamp);

  const trayZ = -0.036 * S - L.trayD * 0.5;
  const trayMesh = markNamedPart(makeMesh(
    'iv_utility_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' }),
    matShell
  ));
  trayMesh.position.set(0, 0, trayZ);
  trayGroup.add(trayMesh);

  const trayFloorY = -L.trayH * 0.18;
  const wipeBox = makeMesh('iv_tray_wipe_box', makeRoundedBox(0.072 * S, 0.026 * S, 0.054 * S, 0.005 * S, 1, 2.6), matTrim);
  wipeBox.position.set(-0.042 * S, trayFloorY + 0.013 * S, trayZ + 0.004 * S);
  wipeBox.rotation.y = 0.08;
  trayGroup.add(wipeBox);

  const vialGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.034 * S],
    [0.009 * S, 0.042 * S],
    [0.011 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 10);
  const vial = makeMesh('iv_tray_vial', vialGeo, matFluid);
  vial.position.set(0.048 * S, trayFloorY, trayZ - 0.010 * S);
  trayGroup.add(vial);
  vialGeo.dispose();

  // 4. Optional Smart Electronic Infusion Pump
  if (hasInfusionPump) {
    const pumpGroup = makeGroup('iv_infusion_pump_group');
    pumpGroup.position.set(0, L.pumpY, 0);
    animGroup.add(pumpGroup);

    const clampBack = makeMesh('iv_pump_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.056 * S, 0.008 * S, 2, 2.5)), matDark);
    clampBack.position.set(0, 0, -0.010 * S);
    pumpGroup.add(clampBack);

    const clampScrewGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.014 * S, 0.018 * S], [0, 0.022 * S]], 10);
    const clampScrew = makeMesh('iv_pump_clamp_knob', clampScrewGeo, matTrim);
    clampScrew.rotation.x = -Math.PI * 0.5;
    clampScrew.position.set(0, 0, -0.034 * S);
    pumpGroup.add(clampScrew);
    clampScrewGeo.dispose();

    const pumpZ = L.rPoleOuter + L.pumpD * 0.5 + 0.010 * S;
    const pumpBody = markNamedPart(makeMesh(
      'iv_pump_housing',
      makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.018 * S, 2, smoothVal),
      matShell
    ));
    pumpBody.position.set(0, 0, pumpZ);
    pumpGroup.add(pumpBody);

    const frontZ = pumpZ + L.pumpD * 0.5;
    const bezel = makeMesh(
      'iv_pump_bezel',
      makeRecessedPanel(L.pumpW * 0.84, L.pumpH * 0.48, 0.016 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
      matDark
    );
    bezel.position.set(0, L.pumpH * 0.16, frontZ + 0.004 * S);
    pumpGroup.add(bezel);

    const screenPlate = makeMesh(
      'iv_pump_screen_plate',
      makeRoundedBox(L.pumpW * 0.72, L.pumpH * 0.34, 0.006 * S, 0.002 * S, 1, 2.8),
      matDark
    );
    screenPlate.position.set(0, L.pumpH * 0.16, frontZ + 0.005 * S);
    pumpGroup.add(screenPlate);

    mountSurfaceDecal('iv_pump_screen_decal', screenPlate, matScreen, [L.pumpW * 0.70, L.pumpH * 0.32], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: pumpGroup
    });

    const ledBar = markNamedPart(makeMesh(
      'iv_pump_status_led',
      makeRoundedBox(L.pumpW * 0.32, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.5),
      matLed,
      false
    ));
    ledBar.position.set(0, L.pumpH * 0.5 + 0.004 * S, pumpZ + L.pumpD * 0.24);
    pumpGroup.add(ledBar);

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const btnConfigs = [
      ['start', -0.054 * S, matBtnOk],
      ['stop', -0.018 * S, matBtnStop],
      ['bolus', 0.018 * S, matTrim],
      ['menu', 0.054 * S, matDark]
    ];
    for (const [bTag, bx, bMat] of btnConfigs) {
      const btn = makeMesh(`iv_pump_btn_${bTag}`, btnGeo, bMat);
      btn.position.set(bx, -L.pumpH * 0.24, frontZ + 0.004 * S);
      pumpGroup.add(btn);
    }
    btnGeo.dispose();

    // Rear service louver & coiled power cord for rich back-3/4 detail
    const rearLouver = makeMesh(
      'iv_pump_rear_louver',
      makeRecessedPanel(L.pumpW * 0.56, L.pumpH * 0.42, 0.014 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }),
      matDark
    );
    rearLouver.position.set(0.036 * S, -0.008 * S, pumpZ - L.pumpD * 0.5 - 0.002 * S);
    pumpGroup.add(rearLouver);

    const cordGeo = makeTaperedTube([
      [-0.068 * S, -L.pumpH * 0.28, pumpZ - L.pumpD * 0.46],
      [-0.095 * S, -L.pumpH * 0.56, pumpZ - L.pumpD * 0.58],
      [-0.048 * S, -L.pumpH * 0.84, -0.022 * S],
      [-0.014 * S, -L.pumpH * 1.08, -0.016 * S]
    ], 0.0055 * S, 12, 8, { capEnds: true });
    const cordMesh = makeMesh('iv_pump_power_cord', cordGeo, matRubber);
    pumpGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 5. Telescoping Upper Mast (`pole_slide_pivot` prismatic slide on +Y)
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.lowerPoleTopY, 0], {
    role: 'pole_telescoping_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.poleStroke] },
    defaultOpenRatio: poleExtension
  }));
  const poleSlideOff = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', {
    pos: [0, poleExtension * L.poleStroke, 0]
  });

  const innerPoleBotY = -(L.poleStroke + 0.14 * S);
  const innerPoleGeo = makeLatheProfile([
    [0, innerPoleBotY],
    [L.rPoleInner, innerPoleBotY],
    [L.rPoleInner, L.upperPoleLen],
    [0, L.upperPoleLen]
  ], 14);
  const innerPole = markNamedPart(makeMesh('iv_upper_mast', innerPoleGeo, matSteel));
  poleSlideOff.add(innerPole);
  innerPoleGeo.dispose();

  // Top 4-Hook Ram's-Horn Crown
  const crownGeo = makeLatheProfile([
    [0, L.upperPoleLen - 0.024 * S],
    [0.022 * S, L.upperPoleLen - 0.024 * S],
    [0.026 * S, L.upperPoleLen + 0.004 * S],
    [0.020 * S, L.upperPoleLen + 0.028 * S],
    [0.012 * S, L.upperPoleLen + 0.042 * S],
    [0, L.upperPoleLen + 0.046 * S]
  ], 14);
  const crownMesh = markNamedPart(makeMesh('iv_hanger_crown', crownGeo, matTrim));
  poleSlideOff.add(crownMesh);
  crownGeo.dispose();

  const hookAngles = [0, Math.PI, Math.PI * 0.5, -Math.PI * 0.5];
  const tipCapGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const hookAnchors = [];

  for (let h = 0; h < 4; h++) {
    const a = hookAngles[h];
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const y0 = L.upperPoleLen + 0.008 * S;
    const pts = [
      [ca * 0.010 * S, y0, sa * 0.010 * S],
      [ca * (L.hookSpan * 0.52), y0 + 0.022 * S, sa * (L.hookSpan * 0.52)],
      [ca * (L.hookSpan * 0.92), y0 - 0.012 * S, sa * (L.hookSpan * 0.92)],
      [ca * L.hookSpan, y0 - 0.042 * S, sa * L.hookSpan],
      [ca * (L.hookSpan * 0.88), y0 - 0.056 * S, sa * (L.hookSpan * 0.88)],
      [ca * (L.hookSpan * 0.78), y0 - 0.044 * S, sa * (L.hookSpan * 0.78)]
    ];
    const hookGeo = makeTaperedTube(pts, 0.0046 * S, 16, 8, { capEnds: true });
    const hookMesh = makeMesh(`iv_hook_${h + 1}`, hookGeo, matSteel);
    poleSlideOff.add(hookMesh);
    hookGeo.dispose();

    const tipPt = pts[pts.length - 1];
    const cap = makeMesh(`iv_hook_tip_${h + 1}`, tipCapGeo, matTrim);
    cap.position.set(tipPt[0], tipPt[1], tipPt[2]);
    poleSlideOff.add(cap);

    // Saddle dip of the hook where bag eyelet rests
    hookAnchors.push([ca * (L.hookSpan * 0.88), y0 - 0.056 * S, sa * (L.hookSpan * 0.88), a]);
  }
  tipCapGeo.dispose();

  // 6. Hanging IV Saline / Medication Bags & Drip Chambers
  const bagW = 0.096 * S;
  const bagH = 0.165 * S;
  const bagD = 0.040 * S;
  const eyeletGeo = new THREE.TorusGeometry(0.010 * S, 0.0032 * S, 6, 12);
  const bagFilmGeo = makeRoundedBox(bagW, bagH, bagD, 0.014 * S, 2, 2.2, 0.94);
  const bagFluidGeo = makeRoundedBox(bagW * 0.84, bagH * 0.68, bagD * 0.74, 0.010 * S, 2, 2.2, 0.95);
  const portGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.0075 * S, -0.024 * S],
    [0.0095 * S, 0],
    [0, 0]
  ], 10);
  const chamberGeo = makeLatheProfile([
    [0, -0.058 * S],
    [0.006 * S, -0.058 * S],
    [0.0105 * S, -0.044 * S],
    [0.0105 * S, -0.006 * S],
    [0.007 * S, 0],
    [0, 0]
  ], 12);
  const clampRollerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.6));

  for (let b = 0; b < bagCount; b++) {
    const [hx, hy, hz, hAng] = hookAnchors[b];
    const bagGroup = makeGroup(`iv_bag_assembly_${b + 1}`);
    bagGroup.position.set(hx, hy, hz);
    bagGroup.rotation.y = -hAng + (b % 2 === 0 ? 0.12 : -0.12);
    poleSlideOff.add(bagGroup);

    const eyelet = makeMesh(`iv_bag_eyelet_${b + 1}`, eyeletGeo, matTube);
    eyelet.position.set(0, -0.006 * S, 0);
    bagGroup.add(eyelet);

    const bagTopY = -0.014 * S;
    const bagCenterY = bagTopY - bagH * 0.5;
    const fluidMat = b % 2 === 0 ? matFluid : matFluidAlt;

    const fluid = makeMesh(`iv_bag_fluid_${b + 1}`, bagFluidGeo, fluidMat);
    fluid.position.set(0, bagCenterY - bagH * 0.11, 0);
    bagGroup.add(fluid);

    const film = markNamedPart(makeMesh(`iv_bag_pouch_${b + 1}`, bagFilmGeo, matBagFilm, false));
    film.position.set(0, bagCenterY, 0);
    bagGroup.add(film);

    mountSurfaceDecal(`iv_bag_label_${b + 1}`, film, matBagLabel, [bagW * 0.72, bagH * 0.56], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: bagGroup
    });

    const portY = bagTopY - bagH;
    const port = makeMesh(`iv_bag_port_${b + 1}`, portGeo, matTrim);
    port.position.set(0, portY + 0.006 * S, 0);
    bagGroup.add(port);

    const chamber = makeMesh(`iv_drip_chamber_${b + 1}`, chamberGeo, matBagFilm, false);
    chamber.position.set(0, portY - 0.018 * S, 0);
    bagGroup.add(chamber);

    const tubeStartY = portY - 0.072 * S;
    const tubeGeo = makeTaperedTube([
      [0, tubeStartY, 0],
      [-0.012 * S, tubeStartY - 0.10 * S, 0.014 * S],
      [-0.032 * S, tubeStartY - 0.22 * S, 0.008 * S],
      [-0.056 * S, tubeStartY - 0.32 * S, -0.010 * S],
      [-0.095 * S, tubeStartY - 0.36 * S, 0.006 * S]
    ], 0.0034 * S, 16, 6, { capEnds: true });
    const tube = makeMesh(`iv_tubing_${b + 1}`, tubeGeo, matTube);
    bagGroup.add(tube);
    tubeGeo.dispose();

    const roller = makeMesh(`iv_roller_clamp_${b + 1}`, clampRollerGeo, matTrim);
    roller.position.set(-0.022 * S, tubeStartY - 0.16 * S, 0.012 * S);
    roller.rotation.z = -0.18;
    bagGroup.add(roller);
  }
  eyeletGeo.dispose(); bagFilmGeo.dispose(); bagFluidGeo.dispose(); portGeo.dispose(); chamberGeo.dispose(); clampRollerGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.trayY + L.trayH * 0.1, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', poleSlideOff, [hookAnchors[0][0], hookAnchors[0][1], hookAnchors[0][2]], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', poleSlideOff, [hookAnchors[1][0], hookAnchors[1][1], hookAnchors[1][2]], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_iv_pole_main',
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