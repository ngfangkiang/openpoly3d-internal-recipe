// Asset: hospital_iv_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro Mobile IV Infusion Stand (5-Star Caster Base, Telescoping Pole, Smart Pump & Fluid Bags)
// Rig: hinge_mechanism (pole_slide_pivot prismatic_slide + door_r_pivot outward pump bay hinge)

export const meta = {
  id: 'hospital_iv_stand',
  name: 'Hospital IV Stand',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'medical_equipment', 'openable_panel', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_stand', 'infusion_pump', 'healthcare', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front-left ram-horn IV hook valley for hanging fluid bags or pouches',
    slot_2: 'Front-right ram-horn IV hook valley for hanging fluid bags or pouches',
    slot_3: 'Rear-left ram-horn IV hook valley for hanging fluid bags or pouches',
    slot_4: 'Rear-right ram-horn IV hook valley for hanging fluid bags or pouches',
    tabletop_center: 'Rear clinical utility basket floor for wipes, vials, or small medical supplies',
    top_stack: 'Top crown finial anchor for status beacons or lightweight clinical signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_teal', 'pediatric_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.55,
      max: 2.20,
      step: 0.05
    },
    bagCount: {
      type: 'integer',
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Ward IV Stand',
      values: { colorway: 'clinical_white', accentColor: '', poleHeight: 1.90, bagCount: 2, hasInfusionPump: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pediatric Drip Pole',
      values: { colorway: 'pediatric_pastel', accentColor: '', poleHeight: 1.55, bagCount: 1, hasInfusionPump: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'ICU Quad-Bag Infusion Rig',
      values: { colorway: 'icu_teal', accentColor: '', poleHeight: 2.20, bagCount: 4, hasInfusionPump: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift ICU Monitor',
      values: { colorway: 'icu_teal', accentColor: '#00E5FF', poleHeight: 1.95, bagCount: 3, hasInfusionPump: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Gravity Dual-Drip Stand',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', poleHeight: 1.75, bagCount: 2, hasInfusionPump: false, openAmount: 0.0, nightMode: false }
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
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_teal', 'pediatric_pastel'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.55, 2.20, 1.90);
  const bagCount = clampInt(options.bagCount, 1, 4, 2);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, poleHeight, bagCount, hasInfusionPump, openAmount, nightMode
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
    clinical_white:   { shell: '#EEF3F7', trim: '#2E7CC8', steel: '#C2CDD8', rubber: '#333A44', fluid: '#66C7F4', fluidAlt: '#F2B84B', glow: '#29D398' },
    icu_teal:         { shell: '#E2EFF0', trim: '#1F8A8C', steel: '#B8C6D2', rubber: '#2B323B', fluid: '#4CC9F0', fluidAlt: '#F79D65', glow: '#00E5FF' },
    pediatric_pastel: { shell: '#FFF7EE', trim: '#5B9BD5', steel: '#C6D0DA', rubber: '#47505C', fluid: '#7AD7F0', fluidAlt: '#FFB570', glow: '#5CE1E6' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const lowerPoleTopY = clamp(poleHeight * 0.62, 0.96, 1.24, 1.18);
  const upperPoleLen = poleHeight - lowerPoleTopY;
  const L = strictLayout({
    poleHeight,
    lowerPoleTopY,
    upperPoleLen,
    rBase: 0.275,
    rWheel: 0.028,
    hubBotY: 0.068,
    hubTopY: 0.162,
    rLowerPole: 0.019,
    rUpperPole: 0.013,
    handleY: 0.94,
    basketY: 0.72,
    pumpY: clamp(lowerPoleTopY - 0.14, 0.84, 1.08, 1.04),
    pumpW: 0.245,
    pumpH: 0.205,
    pumpD: 0.145,
    pumpCenterZ: 0.098,
    rHookSpan: 0.128,
    hookDropY: 0.036,
    slideStroke: 0.32,
    bagCount,
    hasInfusionPump
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_iv_shell', 'primary_surface', { color: pal.shell, roughness: 0.40, metalness: 0.04, surfaceFinish: 'satin' });
  const matTrim = makeMat('mat_iv_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.06 });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
  const matDarkMetal = makeMat('mat_iv_dark_metal', 'metal_hardware', { color: '#4B5563', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.85 });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matGlass = makeMat('mat_iv_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFluid = makeMat('mat_iv_fluid', 'cloth_accent', { color: pal.fluid, roughness: 0.16, metalness: 0.04 });
  const matFluidAlt = makeMat('mat_iv_fluid_alt', 'cloth_accent', { color: pal.fluidAlt, roughness: 0.18, metalness: 0.04 });
  const matTube = makeMat('mat_iv_tube', 'secondary_trim', { color: '#DCEEF7', roughness: 0.28, metalness: 0.02 });
  const matGlow = makeMat('mat_iv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matBtnGreen = makeMat('mat_iv_btn_green', 'secondary_trim', { color: '#2EB872', roughness: 0.44, metalness: 0.04 });
  const matBtnRed = makeMat('mat_iv_btn_red', 'secondary_trim', { color: '#E04F5F', roughness: 0.44, metalness: 0.04 });

  const matPumpScreen = makeCanvasDecal('mat_iv_pump_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A5F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#143344';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#4CE8B5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('INFUSING · CH 01', 26, 45, w - 130);
    ctx2d.fillStyle = '#6AE3FF';
    ctx2d.fillRect(w - 76, 24, 46, 22);
    ctx2d.fillStyle = '#0D1B24';
    ctx2d.fillRect(w - 72, 28, 34, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('125', 28, 138, 190);
    ctx2d.fillStyle = '#89C4D8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('mL/h', 216, 134, 100);
    ctx2d.fillStyle = '#9BD8E8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('VTBI: 500 mL   VOL: 182 mL', 28, 184, w - 56);
    ctx2d.strokeStyle = '#29D398';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(24, 224);
    ctx2d.lineTo(130, 224);
    ctx2d.lineTo(148, 200);
    ctx2d.lineTo(164, 238);
    ctx2d.lineTo(182, 214);
    ctx2d.lineTo(204, 224);
    ctx2d.lineTo(w - 24, 224);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#4CE8B5', emissiveIntensity: nightMode ? 0.92 : 0.34,
    dayEmissive: '#4CE8B5', dayEmissiveIntensity: 0.34,
    nightEmissive: '#4CE8B5', nightEmissiveIntensity: 0.92
  });

  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.90)';
    ctx2d.fillRect(14, 12, w - 28, h - 24);
    ctx2d.strokeStyle = '#2E7CC8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 16, w - 36, h - 32);
    ctx2d.fillStyle = '#2E7CC8';
    ctx2d.fillRect(28, 28, w - 56, 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('0.9% NaCl', 44, 54, w - 88);
    ctx2d.fillStyle = '#1E3A52';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('500 mL', 44, 102, w - 88);
    ctx2d.fillStyle = '#4A657A';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('STERILE · IV USE', 44, 130, w - 88);
    ctx2d.strokeStyle = '#2E7CC8';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const ly = 154 + i * 20;
      ctx2d.beginPath();
      ctx2d.moveTo(42, ly);
      ctx2d.lineTo(i % 2 === 0 ? 112 : 84, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E04F5F';
    ctx2d.fillRect(w - 74, 162, 14, 42);
    ctx2d.fillRect(w - 88, 176, 42, 14);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_trim) matByName.mat_iv_trim.color.set(p.trim);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.steel);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid) matByName.mat_iv_fluid.color.set(p.fluid);
    if (matByName.mat_iv_fluid_alt) matByName.mat_iv_fluid_alt.color.set(p.fluidAlt);
    if (matByName.mat_iv_glow) {
      matByName.mat_iv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_iv_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_iv_glow, gHex, 1.35);
    }
    if (matByName.mat_iv_pump_screen) {
      setDayEmissive(matByName.mat_iv_pump_screen, '#4CE8B5', 0.34);
      setNightEmissive(matByName.mat_iv_pump_screen, '#4CE8B5', 0.92);
    }
  });

  // --- 1. 5-Star Weighted Caster Base ---
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [0.082, L.hubBotY],
    [0.086, L.hubBotY + 0.020],
    [0.068, L.hubBotY + 0.056],
    [0.044, L.hubTopY],
    [0, L.hubTopY]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('iv_base_hub', hubGeo, matShell));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.010],
    [0.046, L.hubTopY - 0.010],
    [0.046, L.hubTopY + 0.018],
    [0.032, L.hubTopY + 0.032],
    [0, L.hubTopY + 0.032]
  ], 16);
  animGroup.add(makeMesh('iv_hub_collar', hubCollarGeo, matSteel));
  hubCollarGeo.dispose();

  const wheelTireGeo = makeLatheProfile([
    [0, -0.018], [0.024, -0.018], [L.rWheel, -0.014], [L.rWheel, -0.004],
    [0.021, -0.004], [0.021, 0.004], [L.rWheel, 0.004], [L.rWheel, 0.014],
    [0.024, 0.018], [0, 0.018]
  ], 14);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.020], [0.014, -0.020], [0.014, 0.020], [0, 0.020]
  ], 10);
  const casterHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, 0.040, 0.062, 0.012, 2, smooth));
  const casterStemGeo = makeLatheProfile([[0, 0], [0.010, 0], [0.010, 0.042], [0, 0.042]], 10);
  const casterBrakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.010, 0.024, 0.004, 1, 2.8));
  const legCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.034, 0.048, 0.012, 2, smooth));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tipX = dx * L.rBase;
    const tipZ = dz * L.rBase;

    const legGeo = makeTaperedTube(
      [
        [dx * 0.052, L.hubBotY + 0.040, dz * 0.052],
        [dx * 0.145, L.hubBotY + 0.036, dz * 0.145],
        [tipX, L.hubBotY + 0.024, tipZ]
      ],
      [0.022, 0.019, 0.016],
      10,
      10,
      { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.85 }
    );
    const legMesh = makeMesh(`iv_base_leg_${i + 1}`, legGeo, matShell);
    animGroup.add(legMesh);
    legGeo.dispose();

    const legCap = makeMesh(`iv_leg_cap_${i + 1}`, legCapGeo, matRubber);
    legCap.position.set(tipX, L.hubBotY + 0.022, tipZ);
    legCap.rotation.y = ang;
    animGroup.add(legCap);

    const stem = makeMesh(`iv_caster_stem_${i + 1}`, casterStemGeo, matSteel);
    stem.position.set(tipX, L.rWheel + 0.024, tipZ);
    animGroup.add(stem);

    const hood = makeMesh(`iv_caster_hood_${i + 1}`, casterHoodGeo, matDarkMetal);
    hood.position.set(tipX + dx * 0.008, L.rWheel + 0.018, tipZ + dz * 0.008);
    hood.rotation.y = ang;
    animGroup.add(hood);

    const brake = makeMesh(`iv_caster_brake_${i + 1}`, casterBrakeGeo, matTrim);
    brake.position.set(tipX + dx * 0.034, L.rWheel + 0.012, tipZ + dz * 0.034);
    brake.rotation.set(0.28, ang, 0);
    animGroup.add(brake);

    const wheel = markNamedPart(makeMesh(`iv_caster_wheel_${i + 1}`, wheelTireGeo, matRubber));
    wheel.position.set(tipX + dx * 0.010, L.rWheel, tipZ + dz * 0.010);
    wheel.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(wheel);

    const wHub = makeMesh(`iv_caster_hub_${i + 1}`, wheelHubGeo, matSteel);
    wHub.position.set(tipX + dx * 0.010, L.rWheel, tipZ + dz * 0.010);
    wHub.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(wHub);
  }
  wheelTireGeo.dispose();
  wheelHubGeo.dispose();
  casterHoodGeo.dispose();
  casterStemGeo.dispose();
  casterBrakeGeo.dispose();
  legCapGeo.dispose();

  // --- 2. Lower Outer Pole, Lock Collar, Rear Push Handle & Rear Utility Basket ---
  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubBotY + 0.030],
    [L.rLowerPole, L.hubBotY + 0.030],
    [L.rLowerPole, L.lowerPoleTopY],
    [0, L.lowerPoleTopY]
  ], 14);
  const lowerPoleMesh = markNamedPart(makeMesh('iv_lower_pole', lowerPoleGeo, matSteel));
  animGroup.add(lowerPoleMesh);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.lowerPoleTopY - 0.048],
    [0.029, L.lowerPoleTopY - 0.048],
    [0.032, L.lowerPoleTopY - 0.036],
    [0.032, L.lowerPoleTopY + 0.016],
    [0.025, L.lowerPoleTopY + 0.028],
    [0, L.lowerPoleTopY + 0.028]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('iv_height_lock_collar', lockCollarGeo, matTrim));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const lockKnob = makeMesh('iv_height_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.028, 0.022, 0.008, 2, smooth)), matRubber);
  lockKnob.position.set(0.038, L.lowerPoleTopY - 0.014, 0);
  animGroup.add(lockKnob);

  // Rear ergonomic push handle (-Z side for nurse maneuverability & BACK 3/4 detail)
  const handleClamp = makeMesh('iv_handle_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.046, 0.058, 0.012, 2, smooth)), matDarkMetal);
  handleClamp.position.set(0, L.handleY, -0.006);
  animGroup.add(handleClamp);

  const handleBarGeo = makeTaperedTube([
    [0, L.handleY, -0.018],
    [0.072, L.handleY + 0.006, -0.055],
    [0.088, L.handleY + 0.010, -0.115],
    [0, L.handleY + 0.012, -0.140],
    [-0.088, L.handleY + 0.010, -0.115],
    [-0.072, L.handleY + 0.006, -0.055],
    [0, L.handleY, -0.018]
  ], 0.012, 20, 10);
  const handleBar = markNamedPart(makeMesh('iv_push_handle', handleBarGeo, matRubber));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  // Rear clinical utility basket (-Z)
  const basketClamp = makeMesh('iv_basket_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.044, 0.052, 0.010, 2, smooth)), matDarkMetal);
  basketClamp.position.set(0, L.basketY, -0.010);
  animGroup.add(basketClamp);

  const basketGeo = makeRecessedPanel(0.185, 0.095, 0.125, 0.016, 0.076, 0.010, { upAxis: '+y' });
  const basketMesh = markNamedPart(makeMesh('iv_utility_basket', basketGeo, matShell));
  basketMesh.position.set(0, L.basketY, -0.088);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const basketRim = makeMesh('iv_basket_trim', bakeConvexEdgeHighlight(makeRoundedBox(0.193, 0.016, 0.133, 0.006, 2, smooth)), matTrim);
  basketRim.position.set(0, L.basketY + 0.044, -0.088);
  animGroup.add(basketRim);

  const wipeBox = makeMesh('iv_basket_wipe_box', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.052, 0.068, 0.008, 1, 2.8)), matTrim);
  wipeBox.position.set(0.036, L.basketY - 0.004, -0.088);
  wipeBox.rotation.y = 0.18;
  animGroup.add(wipeBox);

  const spareCoil = makeMesh('iv_basket_spare_coil', new THREE.TorusGeometry(0.030, 0.006, 8, 14), matTube);
  spareCoil.rotation.x = Math.PI * 0.46;
  spareCoil.position.set(-0.040, L.basketY - 0.018, -0.088);
  animGroup.add(spareCoil);

  // --- 3. Smart Volumetric Infusion Pump (Structure Toggle) ---
  if (L.hasInfusionPump) {
    const pumpBody = markNamedPart(makeMesh('iv_pump_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.022, 2, smooth)), matShell));
    pumpBody.position.set(0, L.pumpY, L.pumpCenterZ);
    animGroup.add(pumpBody);

    // Side protective bumpers
    for (const sgn of [-1, 1]) {
      const bumper = makeMesh(`iv_pump_bumper_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.pumpH * 0.78, L.pumpD * 0.82, 0.008, 2, smooth)), matRubber);
      bumper.position.set(sgn * (L.pumpW * 0.5 + 0.004), L.pumpY, L.pumpCenterZ);
      animGroup.add(bumper);
    }

    // Rear pole clamp + heavy thumbscrew + rear cord wrap (-Z detail)
    const pumpClamp = makeMesh('iv_pump_pole_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.082, 0.078, 0.012, 2, smooth)), matDarkMetal);
    pumpClamp.position.set(0, L.pumpY, 0.012);
    animGroup.add(pumpClamp);

    const screwShaft = makeMesh('iv_pump_clamp_screw', makeLatheProfile([[0, 0], [0.008, 0], [0.008, 0.044], [0, 0.044]], 10), matSteel);
    screwShaft.rotation.x = -Math.PI * 0.5;
    screwShaft.position.set(0, L.pumpY, -0.020);
    animGroup.add(screwShaft);

    const screwHandle = makeMesh('iv_pump_clamp_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.022, 0.018, 0.006, 2, smooth)), matTrim);
    screwHandle.position.set(0, L.pumpY, -0.064);
    animGroup.add(screwHandle);

    const cordLoopGeo = makeTaperedTube([
      [0.055, L.pumpY - 0.065, L.pumpCenterZ - L.pumpD * 0.5 - 0.004],
      [0.082, L.pumpY - 0.105, L.pumpCenterZ - L.pumpD * 0.5 - 0.028],
      [0.058, L.pumpY - 0.145, L.pumpCenterZ - L.pumpD * 0.5 - 0.012],
      [0.032, L.pumpY - 0.105, L.pumpCenterZ - L.pumpD * 0.5 - 0.026],
      [0.055, L.pumpY - 0.065, L.pumpCenterZ - L.pumpD * 0.5 - 0.004]
    ], 0.005, 16, 8);
    animGroup.add(makeMesh('iv_pump_power_cord', cordLoopGeo, matRubber));
    cordLoopGeo.dispose();

    // Top carry handle arch + localized status LED beacon bar
    const pumpCarryGeo = makeTaperedTube([
      [-0.062, L.pumpY + L.pumpH * 0.5 - 0.006, L.pumpCenterZ],
      [-0.054, L.pumpY + L.pumpH * 0.5 + 0.032, L.pumpCenterZ],
      [0.054, L.pumpY + L.pumpH * 0.5 + 0.032, L.pumpCenterZ],
      [0.062, L.pumpY + L.pumpH * 0.5 - 0.006, L.pumpCenterZ]
    ], 0.009, 12, 8);
    animGroup.add(makeMesh('iv_pump_carry_handle', pumpCarryGeo, matDarkMetal));
    pumpCarryGeo.dispose();

    const ledBar = markNamedPart(makeMesh('iv_pump_status_led', bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.014, 0.018, 0.005, 2, smooth)), matGlow, false));
    ledBar.position.set(0.038, L.pumpY + L.pumpH * 0.5 - 0.004, L.pumpCenterZ + L.pumpD * 0.5 - 0.026);
    animGroup.add(ledBar);

    // Front-left recessed telemetry screen bezel + 512px display decal + tactile keypad
    const frontZ = L.pumpCenterZ + L.pumpD * 0.5;
    const screenBezelGeo = makeRecessedPanel(0.118, 0.074, 0.018, 0.010, 0.010, 0.004, { upAxis: '+z' });
    const screenBezel = markNamedPart(makeMesh('iv_pump_screen_bezel', screenBezelGeo, matDarkMetal));
    screenBezel.position.set(0.044, L.pumpY + 0.036, frontZ + 0.004);
    animGroup.add(screenBezel);
    screenBezelGeo.dispose();

    mountSurfaceDecal('iv_pump_screen_face', screenBezel, matPumpScreen, [0.096, 0.052], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.007,
      surfaceOffset: 0.002,
      parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.016, 0.010, 0.003, 1, 2.8));
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 3; col++) {
        const bMat = (row === 1 && col === 0) ? matBtnGreen : (row === 1 && col === 2) ? matBtnRed : matTrim;
        const btn = makeMesh(`iv_pump_btn_${row}_${col}`, btnGeo, bMat);
        btn.position.set(0.014 + col * 0.030, L.pumpY - 0.026 - row * 0.026, frontZ + 0.006);
        animGroup.add(btn);
      }
    }
    btnGeo.dispose();

    // Front-right recessed peristaltic tubing bay + hinged outward door_r_pivot
    const bayW = 0.086;
    const bayH = 0.148;
    const bayX = -0.062;
    const bayGeo = makeRecessedPanel(bayW, bayH, 0.028, 0.010, 0.022, 0.005, { upAxis: '+z' });
    const bayMesh = markNamedPart(makeMesh('iv_pump_peristaltic_bay', bayGeo, matDarkMetal));
    bayMesh.position.set(bayX, L.pumpY - 0.004, frontZ - 0.004);
    animGroup.add(bayMesh);
    bayGeo.dispose();

    const rollerGeo = makeLatheProfile([[0, -0.024], [0.008, -0.024], [0.008, 0.024], [0, 0.024]], 10);
    for (let r = 0; r < 3; r++) {
      const roller = makeMesh(`iv_pump_roller_${r + 1}`, rollerGeo, matSteel);
      roller.rotation.z = Math.PI * 0.5;
      roller.position.set(bayX, L.pumpY - 0.036 + r * 0.032, frontZ - 0.006);
      animGroup.add(roller);
    }
    rollerGeo.dispose();

    // Hinged cassette door on outer -X edge swinging outward (+Z) via -Y rotation
    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [bayX - bayW * 0.5, L.pumpY - 0.004, frontZ + 0.010], {
      role: 'pump_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorRPivot, 'door_pump_offset', { rot: [0, -openAmount * 1.45, 0] });

    const doorPanel = markNamedPart(makeMesh('iv_pump_door_panel', bakeConvexEdgeHighlight(makeRoundedBox(bayW + 0.006, bayH + 0.004, 0.016, 0.006, 2, smooth)), matShell));
    doorPanel.position.set(bayW * 0.5, 0, 0.006);
    const doorWindow = makeMesh('iv_pump_door_window', makeRoundedBox(0.034, 0.072, 0.018, 0.004, 1, 2.6), matGlass, false);
    doorWindow.position.set(bayW * 0.5, 0.012, 0.008);
    const doorLatch = makeMesh('iv_pump_door_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.056, 0.018, 0.005, 1, 2.6)), matTrim);
    doorLatch.position.set(bayW - 0.010, -0.010, 0.016);
    doorOffset.add(doorPanel, doorWindow, doorLatch);
  }

  // --- 4. Telescoping Upper Pole (prismatic_slide) & 4 Ram's-Horn IV Hooks ---
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.lowerPoleTopY, 0], {
    role: 'pole_telescope',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.slideStroke] },
    defaultOpenRatio: L.hasInfusionPump ? 0 : openAmount
  }));
  const poleSlideOffset = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', {
    pos: [0, L.hasInfusionPump ? 0 : openAmount * 0.16, 0]
  });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.18],
    [L.rUpperPole, -0.18],
    [L.rUpperPole, L.upperPoleLen],
    [0, L.upperPoleLen]
  ], 14);
  const upperPoleMesh = markNamedPart(makeMesh('iv_upper_pole', upperPoleGeo, matSteel));
  poleSlideOffset.add(upperPoleMesh);
  upperPoleGeo.dispose();

  const crownHubGeo = makeLatheProfile([
    [0, L.upperPoleLen - 0.032],
    [0.024, L.upperPoleLen - 0.032],
    [0.028, L.upperPoleLen - 0.012],
    [0.026, L.upperPoleLen + 0.014],
    [0.014, L.upperPoleLen + 0.026],
    [0, L.upperPoleLen + 0.028]
  ], 14);
  const crownHub = markNamedPart(makeMesh('iv_crown_hub', crownHubGeo, matTrim));
  poleSlideOffset.add(crownHub);
  crownHubGeo.dispose();

  const hookTipGeo = new THREE.SphereGeometry(0.010, 8, 6);
  const hookAngles = [Math.PI * 0.25, -Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75];
  const hookValleys = [];

  for (let h = 0; h < 4; h++) {
    const hAng = hookAngles[h];
    const hx = Math.sin(hAng);
    const hz = Math.cos(hAng);
    const yBase = L.upperPoleLen - 0.008;
    const valleyPos = [hx * L.rHookSpan, yBase - L.hookDropY, hz * L.rHookSpan];
    hookValleys.push({ pos: valleyPos, ang: hAng, dx: hx, dz: hz });

    const hookGeo = makeTaperedTube([
      [hx * 0.014, yBase, hz * 0.014],
      [hx * 0.056, yBase + 0.022, hz * 0.056],
      [hx * 0.098, yBase - 0.016, hz * 0.098],
      valleyPos,
      [hx * (L.rHookSpan + 0.028), yBase - 0.016, hz * (L.rHookSpan + 0.028)],
      [hx * (L.rHookSpan + 0.034), yBase + 0.014, hz * (L.rHookSpan + 0.034)]
    ], 0.006, 16, 8);
    const hookMesh = makeMesh(`iv_ram_hook_${h + 1}`, hookGeo, matSteel);
    poleSlideOffset.add(hookMesh);
    hookGeo.dispose();

    const tipBall = makeMesh(`iv_hook_tip_${h + 1}`, hookTipGeo, matTrim);
    tipBall.position.set(hx * (L.rHookSpan + 0.034), yBase + 0.016, hz * (L.rHookSpan + 0.034));
    poleSlideOffset.add(tipBall);

    addSocket(`slot_${h + 1}`, poleSlideOffset, valleyPos, [0, hAng, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }
  hookTipGeo.dispose();

  // --- 5. Hanging IV Fluid Bags, Drip Chambers & Infusion Tubing (Structure Toggle) ---
  const bagTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.028, 0.012, 0.004, 1, 2.6));
  const bagShellGeo = makeRoundedBox(0.112, 0.192, 0.044, 0.020, 2, 2.2);
  const bagFluidGeo = makeRoundedBox(0.094, 0.138, 0.030, 0.014, 2, 2.2);
  const portGeo = makeLatheProfile([[0, -0.022], [0.009, -0.022], [0.014, 0], [0, 0]], 10);
  const dripChamberGeo = makeLatheProfile([[0, -0.068], [0.012, -0.064], [0.014, -0.008], [0.009, 0], [0, 0]], 10);
  const dripMeniscusGeo = makeLatheProfile([[0, -0.062], [0.010, -0.060], [0.011, -0.036], [0, -0.036]], 10);
  const clampRollerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.034, 0.018, 0.005, 1, 2.6));

  for (let b = 0; b < L.bagCount; b++) {
    const hv = hookValleys[b];
    const [vx, vy, vz] = hv.pos;
    const bagCenterY = vy - 0.116;
    const fluidMat = b % 2 === 0 ? matFluid : matFluidAlt;

    const tab = makeMesh(`iv_bag_tab_${b + 1}`, bagTabGeo, matGlass, false);
    tab.position.set(vx, vy - 0.012, vz);
    tab.rotation.y = hv.ang;
    poleSlideOffset.add(tab);

    const fluidCore = markNamedPart(makeMesh(`iv_bag_fluid_${b + 1}`, bagFluidGeo, fluidMat));
    fluidCore.position.set(vx, bagCenterY - 0.016, vz);
    fluidCore.rotation.y = hv.ang;
    poleSlideOffset.add(fluidCore);

    const bagShell = markNamedPart(makeMesh(`iv_bag_shell_${b + 1}`, bagShellGeo, matGlass, false));
    bagShell.position.set(vx, bagCenterY, vz);
    bagShell.rotation.y = hv.ang;
    poleSlideOffset.add(bagShell);

    mountSurfaceDecal(`iv_bag_label_${b + 1}`, bagShell, matBagLabel, [0.088, 0.124], {
      face: '+z',
      surfaceOffset: 0.003,
      parent: poleSlideOffset
    });

    const port = makeMesh(`iv_bag_port_${b + 1}`, portGeo, matTube);
    port.position.set(vx, bagCenterY - 0.094, vz);
    poleSlideOffset.add(port);

    const chamberY = bagCenterY - 0.114;
    const chamber = makeMesh(`iv_drip_chamber_${b + 1}`, dripChamberGeo, matGlass, false);
    chamber.position.set(vx, chamberY, vz);
    poleSlideOffset.add(chamber);

    const meniscus = makeMesh(`iv_drip_meniscus_${b + 1}`, dripMeniscusGeo, fluidMat);
    meniscus.position.set(vx, chamberY, vz);
    poleSlideOffset.add(meniscus);

    const tubeStartY = chamberY - 0.066;
    const targetX = L.hasInfusionPump ? -0.062 : hv.dx * 0.032;
    const targetY = L.hasInfusionPump ? (L.pumpY - L.lowerPoleTopY + 0.072) : -0.08;
    const targetZ = L.hasInfusionPump ? (L.pumpCenterZ + L.pumpD * 0.5 - 0.010) : hv.dz * 0.032;
    const midX = (vx + targetX) * 0.5 + hv.dx * 0.025;
    const midY = (tubeStartY + targetY) * 0.5;
    const midZ = (vz + targetZ) * 0.5 + hv.dz * 0.025;

    const ivTubeGeo = makeTaperedTube([
      [vx, tubeStartY, vz],
      [vx * 0.94, tubeStartY - 0.11, vz * 0.94],
      [midX, midY, midZ],
      [targetX, targetY, targetZ]
    ], 0.004, 16, 6);
    poleSlideOffset.add(makeMesh(`iv_infusion_tube_${b + 1}`, ivTubeGeo, matTube));
    ivTubeGeo.dispose();

    const rollerClamp = makeMesh(`iv_tube_clamp_${b + 1}`, clampRollerGeo, matTrim);
    rollerClamp.position.set(midX, midY, midZ);
    rollerClamp.rotation.y = hv.ang;
    poleSlideOffset.add(rollerClamp);
  }
  bagTabGeo.dispose();
  bagShellGeo.dispose();
  bagFluidGeo.dispose();
  portGeo.dispose();
  dripChamberGeo.dispose();
  dripMeniscusGeo.dispose();
  clampRollerGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.basketY - 0.030, -0.088], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', poleSlideOffset, [0, L.upperPoleLen + 0.028, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(hubMesh, {
    name: 'col_iv_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.19,
    layer: 'prop'
  });
  addAutoCollider([lowerPoleMesh, upperPoleMesh, crownHub], {
    name: 'col_iv_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    pad: 0.08,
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