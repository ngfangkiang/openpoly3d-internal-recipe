// Asset: hospital_drip_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro ergonomic hospital IV drip stand with 5-star casters, telescoping mast, volumetric infusion pump & IV fluid bags
// Rig: hinge_mechanism (prismatic_slide telescoping upper pole + rotary Y hook crown)

export const meta = {
  id: 'hospital_drip_stand',
  name: 'Hospital IV Drip Stand',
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
  affordances: ['placeable_floor', 'medical_equipment', 'telescoping_pole', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'drip_stand', 'iv_pole', 'infusion', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    hook_l: 'Left upper shepherd-crook IV hook for hanging primary saline or fluid bags',
    hook_r: 'Right upper shepherd-crook IV hook for hanging secondary IV bags or bottles',
    tray_slot: 'Mid-pole utility tray for syringes, sterile vials, or small medical props'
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
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.10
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
    extendAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Ward IV Stand',
      values: { colorway: 'clinical_white', accentColor: '', poleHeight: 1.85, bagCount: 2, hasInfusionPump: true, extendAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Clinic Pole',
      values: { colorway: 'pediatric_mint', accentColor: '', poleHeight: 1.55, bagCount: 1, hasInfusionPump: false, extendAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full ICU Quad-Drip Rig',
      values: { colorway: 'icu_titanium', accentColor: '', poleHeight: 2.15, bagCount: 4, hasInfusionPump: true, extendAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Telemetry',
      values: { colorway: 'icu_titanium', accentColor: '#00E5FF', poleHeight: 1.95, bagCount: 2, hasInfusionPump: true, extendAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pediatric Triple-Bag Stand',
      values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', poleHeight: 1.75, bagCount: 3, hasInfusionPump: false, extendAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'vital_signs_monitor_cart',
    'clinic_medicine_cabinet',
    'medical_utility_trolley'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_titanium'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 1.55, 2.15, 1.85);
  const bagCount = clampInt(options.bagCount, 1, 4, 2);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, poleHeight, bagCount, hasInfusionPump, extendAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF4F8', accent: '#2D8FD5', steel: '#C2CDD8', dark: '#39424E', rubber: '#2B3038', saline: '#7ED6F5', plasma: '#F5B84B', glow: '#00E5FF' },
    pediatric_mint: { shell: '#E6F5F0', accent: '#36B38B', steel: '#C6D1DB', dark: '#3E4B54', rubber: '#2F363D', saline: '#88E0F8', plasma: '#FF9E5E', glow: '#3FB950' },
    icu_titanium:   { shell: '#CFD7E0', accent: '#E05263', steel: '#B4C0CC', dark: '#2E3540', rubber: '#232830', saline: '#6BC8F0', plasma: '#F29F3D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    poleH: poleHeight,
    baseRadius: 0.30,
    rCasterWheel: 0.028,
    casterTrackW: 0.024,
    hubY: 0.095,
    rBaseHub: 0.068,
    rMastLower: 0.020,
    rMastUpper: 0.013,
    lowerPoleTopY: poleHeight * 0.56,
    upperPoleLen: poleHeight * 0.44,
    poleStroke: 0.24,
    handleY: Math.min(poleHeight * 0.49, 0.96),
    pumpY: Math.min(poleHeight * 0.62, 1.16),
    pumpW: 0.23,
    pumpH: 0.155,
    pumpD: 0.125,
    pumpZ: 0.088,
    trayY: Math.min(poleHeight * 0.43, 0.80),
    hookSpan: 0.155,
    hookRise: 0.115,
    smooth: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_iv_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04 });
  const matAccent = makeMat('mat_iv_accent', 'secondary_trim', { color: pal.accent, roughness: 0.42, metalness: 0.06 });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_iv_dark_metal', 'metal_hardware', { color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matGlass = makeMat('mat_iv_bag_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matSaline = makeMat('mat_iv_fluid_saline', 'emissive_core', {
    color: pal.saline, roughness: 0.14, metalness: 0.06,
    emissive: pal.saline, emissiveIntensity: nightMode ? 0.28 : 0.05,
    dayEmissive: pal.saline, dayEmissiveIntensity: 0.05,
    nightEmissive: pal.saline, nightEmissiveIntensity: 0.28
  });
  const matPlasma = makeMat('mat_iv_fluid_plasma', 'emissive_core', {
    color: pal.plasma, roughness: 0.14, metalness: 0.06,
    emissive: pal.plasma, emissiveIntensity: nightMode ? 0.30 : 0.06,
    dayEmissive: pal.plasma, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.plasma, nightEmissiveIntensity: 0.30
  });
  const matTube = makeMat('mat_iv_tube', 'glass_clear', {
    color: '#CBE8F6', roughness: 0.22, metalness: 0.04,
    transparent: true, opacity: 0.68, side: THREE.FrontSide, depthWrite: false
  });
  const matEmissive = makeMat('mat_iv_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnGreen = makeMat('mat_iv_btn_green', 'secondary_trim', { color: '#38B86A', roughness: 0.44, metalness: 0.04 });
  const matBtnAmber = makeMat('mat_iv_btn_amber', 'secondary_trim', { color: '#F0A432', roughness: 0.44, metalness: 0.04 });
  const matBtnRed = makeMat('mat_iv_btn_red', 'secondary_trim', { color: '#DC4656', roughness: 0.44, metalness: 0.04 });
  const matGauze = makeMat('mat_iv_gauze', 'cloth_accent', { color: '#F6F4EE', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });

  const matPumpScreen = makeCanvasDecal('mat_iv_pump_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#15344A';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#38E8FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('INFUSION ACTIVE · CH-1', 26, 45, w - 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('125', 28, 142, 180);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('mL/h', 214, 140, 120);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('VTBI 500 mL', 330, 110, 160);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('PRESSURE OK', 330, 144, 160);
    ctx2d.fillStyle = '#1C3649';
    ctx2d.fillRect(26, 178, w - 52, 26);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(26, 178, (w - 52) * 0.68, 26);
    ctx2d.strokeStyle = '#38E8FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(248, 252, 255, 0.90)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2D8FD5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#1A4B73';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('0.9% NaCl', 26, 56, w - 52);
    ctx2d.fillStyle = '#D93848';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('500 mL STERILE', 26, 88, w - 52);
    ctx2d.strokeStyle = '#3A5870';
    ctx2d.lineWidth = 4;
    for (let k = 0; k < 5; k++) {
      const yy = 114 + k * 26;
      ctx2d.beginPath();
      ctx2d.moveTo(28, yy);
      ctx2d.lineTo(k % 2 === 0 ? 96 : 70, yy);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A4256';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText(`${500 - k * 100}`, 106, yy + 6, w - 126);
    }
  }, { width: 256, height: 256, roughness: 0.46, metalness: 0.02, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_accent) matByName.mat_iv_accent.color.set(p.accent);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.steel);
    if (matByName.mat_iv_dark_metal) matByName.mat_iv_dark_metal.color.set(p.dark);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid_saline) {
      matByName.mat_iv_fluid_saline.color.set(p.saline);
      setDayEmissive(matByName.mat_iv_fluid_saline, p.saline, 0.05);
      setNightEmissive(matByName.mat_iv_fluid_saline, p.saline, 0.28);
    }
    if (matByName.mat_iv_fluid_plasma) {
      matByName.mat_iv_fluid_plasma.color.set(p.plasma);
      setDayEmissive(matByName.mat_iv_fluid_plasma, p.plasma, 0.06);
      setNightEmissive(matByName.mat_iv_fluid_plasma, p.plasma, 0.30);
    }
    if (matByName.mat_iv_status_led) {
      matByName.mat_iv_status_led.color.set(g);
      setDayEmissive(matByName.mat_iv_status_led, g, 0.25);
      setNightEmissive(matByName.mat_iv_status_led, g, 1.45);
    }
    if (matByName.mat_iv_pump_screen) {
      setDayEmissive(matByName.mat_iv_pump_screen, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_iv_pump_screen, '#FFFFFF', 1.15);
    }
  });

  // ---- 1. Five-Star Weighted Wheeled Base ----
  const baseCollNodes = [];
  const hubGeo = makeLatheProfile([
    [0, 0.048], [L.rBaseHub * 0.85, 0.048], [L.rBaseHub, 0.072],
    [L.rBaseHub * 0.96, 0.122], [L.rBaseHub * 0.62, 0.148], [0, 0.148]
  ], 18);
  const baseHub = markNamedPart(makeMesh('base_center_hub', hubGeo, matShell));
  animGroup.add(baseHub);
  baseCollNodes.push(baseHub);
  hubGeo.dispose();

  const scuffGeo = makeLatheProfile([
    [0, 0.068], [L.rBaseHub + 0.008, 0.068], [L.rBaseHub + 0.010, 0.092], [0, 0.092]
  ], 18);
  const baseScuff = makeMesh('base_scuff_ring', scuffGeo, matAccent);
  animGroup.add(baseScuff);
  scuffGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0.136], [0.038, 0.136], [0.036, 0.172], [0.026, 0.186], [0, 0.186]
  ], 14);
  const baseCollar = makeMesh('base_mast_collar', collarGeo, matSteel);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.casterTrackW * 0.5], [L.rCasterWheel * 0.82, -L.casterTrackW * 0.5],
    [L.rCasterWheel, -L.casterTrackW * 0.32], [L.rCasterWheel, L.casterTrackW * 0.32],
    [L.rCasterWheel * 0.82, L.casterTrackW * 0.5], [0, L.casterTrackW * 0.5]
  ], 14);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.046, 0.044, 0.007, 1, 2.5));
  const stemGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.042], [0, 0.042]], 10);

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const cx = Math.cos(ang);
    const sz = Math.sin(ang);
    const tipX = cx * L.baseRadius;
    const tipZ = sz * L.baseRadius;

    const legGeo = makeTaperedTube([
      [cx * 0.038, L.hubY + 0.014, sz * 0.038],
      [cx * (L.baseRadius * 0.48), L.hubY + 0.008, sz * (L.baseRadius * 0.48)],
      [cx * (L.baseRadius * 0.86), 0.088, sz * (L.baseRadius * 0.86)],
      [tipX, 0.078, tipZ]
    ], [0.025, 0.022, 0.019, 0.017], 10, 10, { profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true });
    const legMesh = makeMesh(`base_leg_${i + 1}`, legGeo, matShell);
    animGroup.add(legMesh);
    baseCollNodes.push(legMesh);
    legGeo.dispose();

    const stem = makeMesh(`caster_stem_${i + 1}`, stemGeo, matSteel);
    stem.position.set(tipX, 0.048, tipZ);
    animGroup.add(stem);

    const fork = makeMesh(`caster_fork_${i + 1}`, forkGeo, matDark);
    fork.position.set(tipX, 0.044, tipZ);
    fork.rotation.y = -ang;
    animGroup.add(fork);

    const wheel = makeMesh(`caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(tipX, L.rCasterWheel, tipZ);
    wheel.rotation.set(0, -ang, Math.PI * 0.5);
    animGroup.add(wheel);
    baseCollNodes.push(wheel);
  }
  wheelGeo.dispose();
  forkGeo.dispose();
  stemGeo.dispose();

  // ---- 2. Lower Mast, Ergonomic Push Handle & Twist Clutch ----
  const mastCollNodes = [];
  const lowerMastGeo = makeLatheProfile([
    [0, 0.12], [L.rMastLower, 0.12], [L.rMastLower, L.lowerPoleTopY], [0, L.lowerPoleTopY]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('mast_lower_pole', lowerMastGeo, matSteel));
  animGroup.add(lowerMast);
  mastCollNodes.push(lowerMast);
  lowerMastGeo.dispose();

  const clutchBodyGeo = makeLatheProfile([
    [0, L.lowerPoleTopY - 0.036], [0.028, L.lowerPoleTopY - 0.036],
    [0.032, L.lowerPoleTopY - 0.010], [0.030, L.lowerPoleTopY + 0.032],
    [0.021, L.lowerPoleTopY + 0.042], [0, L.lowerPoleTopY + 0.042]
  ], 14);
  const clutchBody = markNamedPart(makeMesh('mast_height_clutch', clutchBodyGeo, matAccent));
  animGroup.add(clutchBody);
  clutchBodyGeo.dispose();

  const clutchKnob = makeMesh('mast_clutch_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.028, 0.028, 0.008, 1, 2.4)), matDark);
  clutchKnob.position.set(0.038, L.lowerPoleTopY + 0.004, 0);
  animGroup.add(clutchKnob);

  // Ergonomic Rear-Mounted Push Handle
  const handleClamp = markNamedPart(makeMesh('push_handle_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.068, 0.062, 0.012, 2, 2.5)), matDark));
  handleClamp.position.set(0, L.handleY, -0.012);
  animGroup.add(handleClamp);

  const handleLoopGeo = makeTaperedTube([
    [0, L.handleY + 0.018, -0.022],
    [-0.105, L.handleY + 0.028, -0.095],
    [-0.125, L.handleY, -0.145],
    [0, L.handleY - 0.006, -0.165],
    [0.125, L.handleY, -0.145],
    [0.105, L.handleY + 0.028, -0.095],
    [0, L.handleY + 0.018, -0.022]
  ], 0.013, 18, 10, { capEnds: true });
  const handleLoop = makeMesh('push_handle_bar', handleLoopGeo, matSteel);
  animGroup.add(handleLoop);
  handleLoopGeo.dispose();

  const handleGripGeo = makeTaperedTube([
    [-0.088, L.handleY - 0.003, -0.156],
    [0, L.handleY - 0.006, -0.165],
    [0.088, L.handleY - 0.003, -0.156]
  ], 0.017, 10, 10, { capEnds: true });
  const handleGrip = makeMesh('push_handle_grip', handleGripGeo, matRubber);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // ---- 3. Pole-Mounted Volumetric Infusion Pump & Utility Tray ----
  if (hasInfusionPump) {
    const pumpBody = markNamedPart(makeMesh('infusion_pump_body', bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.018, 2, L.smooth)), matShell));
    pumpBody.position.set(0, L.pumpY, L.pumpZ);
    animGroup.add(pumpBody);
    mastCollNodes.push(pumpBody);

    const pumpTopBar = makeMesh('infusion_pump_status_bar', makeRoundedBox(L.pumpW * 0.56, 0.014, 0.022, 0.005, 1, 2.4), matEmissive, false);
    pumpTopBar.position.set(0, L.pumpY + L.pumpH * 0.5 + 0.004, L.pumpZ + L.pumpD * 0.24);
    animGroup.add(pumpTopBar);

    const bezelGeo = makeRecessedPanel(0.142, 0.104, 0.028, 0.011, 0.010, 0.004);
    const pumpBezel = makeMesh('infusion_pump_bezel', bezelGeo, matDark);
    pumpBezel.position.set(-0.028, L.pumpY + 0.004, L.pumpZ + L.pumpD * 0.5 + 0.006);
    animGroup.add(pumpBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('infusion_pump_screen', pumpBezel, matPumpScreen, [0.114, 0.076], {
      face: '+z', insideRecess: true, recessDepth: 0.010, surfaceOffset: 0.003, parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.020, 0.014, 0.005, 1, 2.4));
    const btnSpecs = [
      ['start', 0.036, matBtnGreen],
      ['pause', 0.010, matBtnAmber],
      ['stop', -0.016, matBtnRed],
      ['bolus', -0.042, matAccent]
    ];
    for (const [bName, by, bMat] of btnSpecs) {
      const btn = makeMesh(`pump_btn_${bName}`, btnGeo, bMat);
      btn.position.set(0.076, L.pumpY + by, L.pumpZ + L.pumpD * 0.5 + 0.005);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const tubeGuide = makeMesh('pump_tube_guide', bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.pumpH * 0.78, 0.032, 0.006, 1, 2.4)), matAccent);
    tubeGuide.position.set(L.pumpW * 0.5 + 0.006, L.pumpY, L.pumpZ + 0.012);
    animGroup.add(tubeGuide);

    // Rear Pole Clamp, Thumbscrews, Cooling Louvers & Coiled Power Cord (Back-3/4 Polish)
    const rearClamp = makeMesh('pump_rear_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.095, 0.082, 0.010, 1, 2.5)), matDark);
    rearClamp.position.set(0, L.pumpY, 0.010);
    animGroup.add(rearClamp);

    const screwGeo = makeLatheProfile([[0, -0.012], [0.014, -0.012], [0.016, 0.008], [0, 0.008]], 10);
    for (const [sIdx, sy] of [[1, 0.028], [2, -0.028]]) {
      const screw = makeMesh(`pump_clamp_screw_${sIdx}`, screwGeo, matSteel);
      screw.rotation.x = -Math.PI * 0.5;
      screw.position.set(0, L.pumpY + sy, -0.034);
      animGroup.add(screw);
    }
    screwGeo.dispose();

    const louverGeo = makeRecessedPanel(0.088, 0.068, 0.018, 0.009, 0.008, 0.003);
    const rearLouver = makeMesh('pump_rear_vent', louverGeo, matDark);
    rearLouver.rotation.y = Math.PI;
    rearLouver.position.set(-0.056, L.pumpY, L.pumpZ - L.pumpD * 0.5 - 0.002);
    animGroup.add(rearLouver);
    louverGeo.dispose();

    const cordGeo = makeTaperedTube([
      [0.058, L.pumpY - 0.045, L.pumpZ - L.pumpD * 0.5],
      [0.066, L.pumpY - 0.135, 0.008],
      [0.025, L.pumpY - 0.195, -0.032],
      [-0.015, L.pumpY - 0.125, -0.026],
      [0.038, L.pumpY - 0.065, 0.014]
    ], 0.006, 16, 8, { capEnds: true });
    const powerCord = makeMesh('pump_power_cord', cordGeo, matRubber);
    animGroup.add(powerCord);
    cordGeo.dispose();

    // Pole-Mounted Utility Tray (Asymmetric Hero Accent)
    const trayClamp = makeMesh('tray_pole_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.048, 0.052, 0.010, 1, 2.4)), matDark);
    trayClamp.position.set(0, L.trayY, 0);
    animGroup.add(trayClamp);

    makeStrutBetween('tray_support_arm', [0, L.trayY, 0], [-0.095, L.trayY, 0.055], 0.011, matSteel, { parent: animGroup, embed: 0.015 });

    const trayGeo = makeRecessedPanel(0.20, 0.034, 0.15, 0.014, 0.020, 0.005, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('utility_tray', trayGeo, matShell));
    trayMesh.position.set(-0.115, L.trayY, 0.068);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const vialGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.048], [0.011, 0.058], [0.013, 0.066], [0, 0.066]], 12);
    const trayVial = makeMesh('tray_sterile_vial', vialGeo, matSaline);
    trayVial.position.set(-0.155, L.trayY - 0.003, 0.052);
    animGroup.add(trayVial);
    vialGeo.dispose();

    const gauzeGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.024, 0.036], [0, 0.036]], 12);
    const trayGauze = makeMesh('tray_gauze_roll', gauzeGeo, matGauze);
    trayGauze.position.set(-0.082, L.trayY - 0.003, 0.088);
    animGroup.add(trayGauze);
    gauzeGeo.dispose();
  }

  // ---- 4. Telescoping Upper Mast (`prismatic_slide`) & Rotary Hook Crown ----
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.lowerPoleTopY, 0], {
    role: 'pole_telescoping',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.poleStroke] },
    defaultOpenRatio: extendAmount
  }));
  const poleSlideOff = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', { pos: [0, extendAmount * L.poleStroke, 0] });

  const upperMastGeo = makeLatheProfile([
    [0, -0.30], [L.rMastUpper, -0.30], [L.rMastUpper, L.upperPoleLen], [0, L.upperPoleLen]
  ], 14);
  const upperMast = markNamedPart(makeMesh('mast_upper_pole', upperMastGeo, matSteel));
  poleSlideOff.add(upperMast);
  upperMastGeo.dispose();

  const hookCrownPivot = markNamedPart(mountPivotAtLocal('hook_crown_pivot', poleSlideOff, [0, L.upperPoleLen, 0], {
    role: 'hook_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const crownHubGeo = makeLatheProfile([
    [0, -0.028], [0.024, -0.028], [0.028, 0.012], [0.022, 0.036], [0, 0.042]
  ], 14);
  const crownHub = markNamedPart(makeMesh('hook_crown_hub', crownHubGeo, matAccent));
  hookCrownPivot.add(crownHub);
  crownHubGeo.dispose();

  const hookTipGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const hookAnchors = [];
  const hookAngles = [0, Math.PI, Math.PI * 0.5, -Math.PI * 0.5];

  for (let i = 0; i < 4; i++) {
    const a = hookAngles[i];
    const ux = Math.cos(a);
    const uz = Math.sin(a);
    const pts = [
      [ux * 0.012, 0.010, uz * 0.012],
      [ux * (L.hookSpan * 0.42), 0.058, uz * (L.hookSpan * 0.42)],
      [ux * (L.hookSpan * 0.88), L.hookRise, uz * (L.hookSpan * 0.88)],
      [ux * (L.hookSpan * 1.06), L.hookRise - 0.034, uz * (L.hookSpan * 1.06)],
      [ux * (L.hookSpan * 0.96), L.hookRise - 0.068, uz * (L.hookSpan * 0.96)],
      [ux * (L.hookSpan * 0.84), L.hookRise - 0.050, uz * (L.hookSpan * 0.84)]
    ];
    const hookGeo = makeTaperedTube(pts, [0.007, 0.0065, 0.006, 0.0055, 0.0055, 0.0055], 14, 8, { capEnds: true });
    const hookMesh = makeMesh(`iv_hook_${i + 1}`, hookGeo, matSteel);
    hookCrownPivot.add(hookMesh);
    hookGeo.dispose();

    const tipPt = pts[pts.length - 1];
    const tipCap = makeMesh(`iv_hook_tip_${i + 1}`, hookTipGeo, matAccent);
    tipCap.position.set(tipPt[0], tipPt[1], tipPt[2]);
    hookCrownPivot.add(tipCap);

    hookAnchors.push({
      ang: a,
      hangPos: [ux * (L.hookSpan * 0.95), L.hookRise - 0.066, uz * (L.hookSpan * 0.95)]
    });
  }
  hookTipGeo.dispose();

  // ---- 5. Hanging IV Fluid Bags, Drip Chambers & Flexible Tubing ----
  const bagOuterGeo = makeRoundedBox(0.115, 0.195, 0.048, 0.018, 2, 2.2);
  const bagFluidGeo = makeRoundedBox(0.098, 0.145, 0.034, 0.014, 2, 2.2);
  const sealTabGeo = makeRoundedBox(0.112, 0.022, 0.008, 0.003, 1, 2.6);
  const eyeletGeo = new THREE.TorusGeometry(0.014, 0.004, 6, 12);
  const dripOuterGeo = makeLatheProfile([
    [0, -0.088], [0.008, -0.088], [0.014, -0.072], [0.015, -0.012], [0.009, 0], [0, 0]
  ], 12);
  const dripFluidGeo = makeLatheProfile([
    [0, -0.082], [0.007, -0.082], [0.011, -0.068], [0.011, -0.042], [0, -0.042]
  ], 10);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.038, 0.022, 0.005, 1, 2.5));

  for (let b = 0; b < bagCount; b++) {
    const anchor = hookAnchors[b];
    const bagGrp = makeGroup(`iv_bag_assembly_${b + 1}`);
    bagGrp.position.set(anchor.hangPos[0], anchor.hangPos[1], anchor.hangPos[2]);
    bagGrp.rotation.y = -anchor.ang + Math.PI * 0.5;
    hookCrownPivot.add(bagGrp);

    const eyelet = makeMesh(`iv_bag_eyelet_${b + 1}`, eyeletGeo, matShell);
    eyelet.position.set(0, -0.006, 0);
    bagGrp.add(eyelet);

    const topSeal = makeMesh(`iv_bag_seal_top_${b + 1}`, sealTabGeo, matShell);
    topSeal.position.set(0, -0.028, 0);
    bagGrp.add(topSeal);

    const bagOuter = markNamedPart(makeMesh(`iv_bag_pouch_${b + 1}`, bagOuterGeo, matGlass, false));
    bagOuter.position.set(0, -0.128, 0);
    bagGrp.add(bagOuter);

    const fluidMat = b % 2 === 0 ? matSaline : matPlasma;
    const bagFluid = makeMesh(`iv_bag_fluid_${b + 1}`, bagFluidGeo, fluidMat, false);
    bagFluid.position.set(0, -0.144, 0);
    bagGrp.add(bagFluid);

    mountSurfaceDecal(`iv_bag_label_${b + 1}`, bagOuter, matBagLabel, [0.078, 0.112], {
      face: '+z', surfaceOffset: 0.0035, parent: bagGrp
    });

    const botSeal = makeMesh(`iv_bag_seal_bot_${b + 1}`, sealTabGeo, matShell);
    botSeal.position.set(0, -0.228, 0);
    bagGrp.add(botSeal);

    const dripOuter = makeMesh(`iv_drip_chamber_${b + 1}`, dripOuterGeo, matGlass, false);
    dripOuter.position.set(0, -0.236, 0);
    bagGrp.add(dripOuter);

    const dripFluid = makeMesh(`iv_drip_meniscus_${b + 1}`, dripFluidGeo, fluidMat, false);
    dripFluid.position.set(0, -0.236, 0);
    bagGrp.add(dripFluid);

    const rollerClamp = makeMesh(`iv_roller_clamp_${b + 1}`, clampGeo, matAccent);
    rollerClamp.position.set(0, -0.375, 0.012);
    bagGrp.add(rollerClamp);

    const tubeGeo = makeTaperedTube([
      [0, -0.318, 0],
      [0, -0.385, 0.012],
      [0, -0.495, -0.018],
      [0, -0.585, -0.088],
      [0, -0.665, -0.132]
    ], 0.0045, 14, 6, { capEnds: true });
    const ivTube = makeMesh(`iv_tubing_${b + 1}`, tubeGeo, matTube, false);
    bagGrp.add(ivTube);
    tubeGeo.dispose();
  }
  bagOuterGeo.dispose();
  bagFluidGeo.dispose();
  sealTabGeo.dispose();
  eyeletGeo.dispose();
  dripOuterGeo.dispose();
  dripFluidGeo.dispose();
  clampGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('hook_l', hookCrownPivot, hookAnchors[0].hangPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('hook_r', hookCrownPivot, hookAnchors[1].hangPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
  addSocket('tray_slot', animGroup, [-0.115, L.trayY + 0.018, 0.068], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

  addAutoCollider(baseCollNodes, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(mastCollNodes, { name: 'col_stand_mast', type: 'capsule', parentNode: animGroup, layer: 'prop' });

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