// Asset: iv_pole | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Lab Pro IV Pole with 5-star casters, telescoping mast, smart infusion pump & drip bags.

export const meta = {
  id: 'iv_pole',
  name: 'Hospital IV Pole',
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
  affordances: ['medical_equipment', 'telescoping_stand', 'infusion_pump', 'rolling_base'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_pole', 'infusion', 'drip', 'equipment', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Clamped utility tray surface for syringes, swabs, or handheld medical props',
    slot_1: 'Primary left upper hook cradle for hanging IV saline or plasma bags',
    slot_2: 'Secondary right upper hook cradle for hanging additional IV bags',
    top_stack: 'Top crown finial mount for telemetry beacon or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_teal', 'icu_slate']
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
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Ward IV Pole',
      values: { colorway: 'clinical_white', accentColor: '', bagCount: 2, hasInfusionPump: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Basic Compact Drip Stand',
      values: { colorway: 'clinical_white', accentColor: '', bagCount: 1, hasInfusionPump: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Full ICU Quad-Bag Rig',
      values: { colorway: 'surgical_teal', accentColor: '', bagCount: 4, hasInfusionPump: true, openAmount: 1.0, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry Pole',
      values: { colorway: 'icu_slate', accentColor: '#00E5FF', bagCount: 2, hasInfusionPump: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Surgical Triple-Bag Stand',
      values: { colorway: 'surgical_teal', accentColor: '#FF9E2C', bagCount: 3, hasInfusionPump: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'medical_crash_cart',
    'vital_signs_monitor',
    'clinic_rolling_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'icu_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagCount = clampInt(options.bagCount, 1, 4, 2);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagCount, hasInfusionPump, openAmount, nightMode, scale: S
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
    clinical_white: {
      shell: '#EEF3F7',
      trim: '#2F6FD6',
      steel: '#C4CFD9',
      darkMetal: '#3E4652',
      rubber: '#2C313A',
      fluidA: '#78D6F5',
      fluidB: '#F6C453',
      glow: '#00E5FF'
    },
    surgical_teal: {
      shell: '#E4F1F0',
      trim: '#1E8A8A',
      steel: '#B8C6D0',
      darkMetal: '#34414B',
      rubber: '#283036',
      fluidA: '#6FD4EC',
      fluidB: '#F2A65A',
      glow: '#2CE6C8'
    },
    icu_slate: {
      shell: '#D6DEE6',
      trim: '#4B5B70',
      steel: '#AEB9C6',
      darkMetal: '#2A303B',
      rubber: '#22262E',
      fluidA: '#6AC4F0',
      fluidB: '#E89B4C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const hookCount = bagCount >= 3 ? 4 : 2;

  const L = strictLayout({
    S,
    rBase: 0.275 * S,
    rWheel: 0.028 * S,
    hubBotY: 0.072 * S,
    hubTopY: 0.168 * S,
    rOuterPole: 0.0185 * S,
    rInnerPole: 0.0125 * S,
    outerMastTopY: 1.22 * S,
    slideStroke: 0.36 * S,
    innerMastRise: 0.56 * S,
    rHook: 0.118 * S,
    hookCradleY: 0.495 * S,
    trayY: 0.765 * S,
    trayX: 0.135 * S,
    trayZ: 0.045 * S,
    trayW: 0.19 * S,
    trayH: 0.028 * S,
    trayD: 0.145 * S,
    trayTopY: 0.779 * S,
    handleY: 0.89 * S,
    pumpY: 1.055 * S,
    pumpW: 0.215 * S,
    pumpH: 0.162 * S,
    pumpD: 0.122 * S,
    pumpZ: 0.082 * S,
    bagW: 0.102 * S,
    bagH: 0.175 * S,
    bagD: 0.042 * S,
    hookCount,
    bagCount,
    hasInfusionPump: hasInfusionPump ? 1 : 0
  });

  const matShell = makeMat('mat_iv_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_iv_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.06
  });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_iv_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_iv_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matFluidA = makeMat('mat_iv_fluid_a', 'secondary_trim', {
    color: pal.fluidA, roughness: 0.16, metalness: 0.05
  });
  const matFluidB = makeMat('mat_iv_fluid_b', 'secondary_trim', {
    color: pal.fluidB, roughness: 0.16, metalness: 0.05
  });
  const matGlow = makeMat('mat_iv_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnStart = makeMat('mat_iv_btn_start', 'secondary_trim', {
    color: '#2EA868', roughness: 0.44, metalness: 0.04
  });
  const matBtnStop = makeMat('mat_iv_btn_stop', 'secondary_trim', {
    color: '#D64550', roughness: 0.44, metalness: 0.04
  });

  const matPumpScreen = makeCanvasDecal('mat_iv_pump_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#12263A';
    ctx2d.fillRect(10, 10, w - 20, 46);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('INFUSION ACTIVE', 22, 42, 280);
    ctx2d.fillStyle = '#7CE8A8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('CH-1  98%', w - 22, 41, 140);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 78px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('125', 24, 146, 175);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('mL/h', 208, 142, 95);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(318, 125);
    ctx2d.lineTo(352, 125);
    ctx2d.lineTo(368, 92);
    ctx2d.lineTo(386, 150);
    ctx2d.lineTo(404, 108);
    ctx2d.lineTo(422, 125);
    ctx2d.lineTo(488, 125);
    ctx2d.stroke();

    ctx2d.fillStyle = '#1A3147';
    ctx2d.fillRect(22, 178, w - 44, 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 178, (w - 44) * 0.68, 24);

    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('0.9% NaCl SALINE', 24, 234, 240);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('VTBI 340 mL', w - 24, 234, 190);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.18, metalness: 0.08,
    emissive: '#38B6D8', emissiveIntensity: nightMode ? 0.95 : 0.32,
    dayEmissive: '#38B6D8', dayEmissiveIntensity: 0.32,
    nightEmissive: '#38B6D8', nightEmissiveIntensity: 0.95
  });

  const matBagLabel = makeCanvasDecal('mat_iv_bag_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.88)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('0.9% NaCl', w * 0.5, 49, w - 48);
    ctx2d.fillStyle = '#1D2B3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('500 mL', w * 0.5, 108, w - 48);
    ctx2d.strokeStyle = '#4B5B70';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const yy = 136 + i * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(32, yy);
      ctx2d.lineTo(i % 2 === 0 ? 92 : 70, yy);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#4B5B70';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('STERILE IV', w - 28, 224, 120);
  }, {
    width: 256, height: 256,
    roughness: 0.45, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_trim) matByName.mat_iv_trim.color.set(p.trim);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.steel);
    if (matByName.mat_iv_dark_metal) matByName.mat_iv_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid_a) matByName.mat_iv_fluid_a.color.set(p.fluidA);
    if (matByName.mat_iv_fluid_b) matByName.mat_iv_fluid_b.color.set(p.fluidB);
    if (matByName.mat_iv_glow) {
      matByName.mat_iv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_iv_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_iv_glow, gHex, 1.45);
    }
    if (matByName.mat_iv_pump_screen) {
      setDayEmissive(matByName.mat_iv_pump_screen, '#38B6D8', 0.32);
      setNightEmissive(matByName.mat_iv_pump_screen, '#38B6D8', 0.95);
    }
  });

  // 1. 5-Star Rolling Base & Casters
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [0.058 * S, L.hubBotY],
    [0.064 * S, L.hubBotY + 0.018 * S],
    [0.056 * S, L.hubBotY + 0.048 * S],
    [0.036 * S, L.hubTopY - 0.018 * S],
    [0.030 * S, L.hubTopY],
    [0, L.hubTopY]
  ], 14);
  const baseHub = markNamedPart(makeMesh('iv_base_hub', hubGeo, matShell));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.010 * S],
    [0.033 * S, L.hubTopY - 0.010 * S],
    [0.030 * S, L.hubTopY + 0.018 * S],
    [0.022 * S, L.hubTopY + 0.026 * S],
    [0, L.hubTopY + 0.026 * S]
  ], 12);
  const hubCollar = makeMesh('iv_base_hub_collar', hubCollarGeo, matDarkMetal);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0.066 * S],
    [0.022 * S, 0.066 * S],
    [0.025 * S, 0.088 * S],
    [0.020 * S, 0.106 * S],
    [0, 0.106 * S]
  ], 10);
  const wheelGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rWheel * 0.85, -0.008 * S],
    [L.rWheel, -0.004 * S],
    [L.rWheel, 0.004 * S],
    [L.rWheel * 0.85, 0.008 * S],
    [0, 0.008 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, smoothVal));
  const stemGeo = new THREE.CylinderGeometry(0.008 * S, 0.009 * S, 0.036 * S, 8);

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const cx = Math.cos(ang) * L.rBase;
    const cz = Math.sin(ang) * L.rBase;
    const ix = Math.cos(ang) * 0.042 * S;
    const iz = Math.sin(ang) * 0.042 * S;

    makeStrutBetween(
      `iv_base_leg_${i + 1}`,
      [ix, 0.112 * S, iz],
      [cx, 0.088 * S, cz],
      [0.019 * S, 0.015 * S],
      matSteel,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );

    const boss = makeMesh(`iv_caster_boss_${i + 1}`, bossGeo, matTrim);
    boss.position.set(cx, 0, cz);
    animGroup.add(boss);

    const stem = makeMesh(`iv_caster_stem_${i + 1}`, stemGeo, matDarkMetal);
    stem.position.set(cx, 0.062 * S, cz);
    animGroup.add(stem);

    const fork = makeMesh(`iv_caster_fork_${i + 1}`, forkGeo, matDarkMetal);
    fork.position.set(cx, 0.044 * S, cz);
    fork.rotation.y = -ang;
    animGroup.add(fork);

    const tx = -Math.sin(ang);
    const tz = Math.cos(ang);
    for (const side of [-1, 1]) {
      const wMesh = makeMesh(`iv_caster_wheel_${i + 1}_${side > 0 ? 'l' : 'r'}`, wheelGeo, matRubber);
      wMesh.position.set(cx + tx * side * 0.013 * S, L.rWheel, cz + tz * side * 0.013 * S);
      wMesh.rotation.y = -ang;
      animGroup.add(wMesh);
    }
  }
  bossGeo.dispose(); wheelGeo.dispose(); forkGeo.dispose(); stemGeo.dispose();

  // 2. Lower Outer Mast, Push Handle, Utility Tray & Locking Collar
  const outerMastGeo = makeLatheProfile([
    [0, 0.135 * S],
    [L.rOuterPole, 0.135 * S],
    [L.rOuterPole, L.outerMastTopY],
    [0, L.outerMastTopY]
  ], 14);
  const outerMast = markNamedPart(makeMesh('iv_mast_lower', outerMastGeo, matSteel));
  animGroup.add(outerMast);
  outerMastGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.outerMastTopY - 0.032 * S],
    [0.025 * S, L.outerMastTopY - 0.032 * S],
    [0.029 * S, L.outerMastTopY - 0.018 * S],
    [0.029 * S, L.outerMastTopY + 0.018 * S],
    [0.022 * S, L.outerMastTopY + 0.028 * S],
    [0, L.outerMastTopY + 0.028 * S]
  ], 12);
  const lockCollar = markNamedPart(makeMesh('iv_height_lock_collar', lockCollarGeo, matDarkMetal));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const thumbKnobGeo = makeLatheProfile([
    [0, 0],
    [0.008 * S, 0],
    [0.008 * S, 0.026 * S],
    [0.018 * S, 0.032 * S],
    [0.018 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 10);
  thumbKnobGeo.rotateZ(-Math.PI * 0.5);
  const lockKnob = makeMesh('iv_height_lock_knob', thumbKnobGeo, matTrim);
  lockKnob.position.set(0.018 * S, L.outerMastTopY, 0);
  animGroup.add(lockKnob);
  thumbKnobGeo.dispose();

  // Rear ergonomic push handle & cable cleat (Back 3/4 detail)
  const gripCollarGeo = makeLatheProfile([
    [0, L.handleY - 0.055 * S],
    [0.026 * S, L.handleY - 0.055 * S],
    [0.028 * S, L.handleY],
    [0.026 * S, L.handleY + 0.055 * S],
    [0, L.handleY + 0.055 * S]
  ], 12);
  const gripCollar = markNamedPart(makeMesh('iv_push_handle_collar', gripCollarGeo, matTrim));
  animGroup.add(gripCollar);
  gripCollarGeo.dispose();

  const handleLoopGeo = makeTaperedTube([
    [0, L.handleY + 0.032 * S, -0.015 * S],
    [0, L.handleY + 0.042 * S, -0.095 * S],
    [0, L.handleY, -0.118 * S],
    [0, L.handleY - 0.042 * S, -0.095 * S],
    [0, L.handleY - 0.032 * S, -0.015 * S]
  ], 0.011 * S, 12, 8);
  const pushHandle = markNamedPart(makeMesh('iv_push_handle_loop', handleLoopGeo, matRubber));
  animGroup.add(pushHandle);
  handleLoopGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.032 * S, 0.006 * S, 1, smoothVal));
  const cordCleat = makeMesh('iv_rear_cord_cleat', cleatGeo, matDarkMetal);
  cordCleat.position.set(0, 0.58 * S, -0.024 * S);
  animGroup.add(cordCleat);
  cleatGeo.dispose();

  // Clamped Utility Tray (ergonomic tabletop_center at ~0.78 m)
  const trayClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.038 * S, 0.048 * S, 0.008 * S, 1, smoothVal));
  const trayClamp = makeMesh('iv_tray_clamp', trayClampGeo, matDarkMetal);
  trayClamp.position.set(0, L.trayY, 0);
  animGroup.add(trayClamp);
  trayClampGeo.dispose();

  makeStrutBetween(
    'iv_tray_arm',
    [0.012 * S, L.trayY, 0],
    [L.trayX, L.trayY, L.trayZ],
    0.011 * S,
    matDarkMetal,
    { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
  );

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '+y' });
  const utilityTray = markNamedPart(makeMesh('iv_utility_tray', trayGeo, matShell));
  utilityTray.position.set(L.trayX, L.trayY, L.trayZ);
  animGroup.add(utilityTray);
  trayGeo.dispose();

  const swabBoxGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.048 * S, 0.005 * S, 1, smoothVal);
  const swabBox = makeMesh('iv_tray_swab_pack', swabBoxGeo, matTrim);
  swabBox.position.set(L.trayX - 0.032 * S, L.trayY + 0.008 * S, L.trayZ - 0.018 * S);
  swabBox.rotation.y = 0.14;
  animGroup.add(swabBox);
  swabBoxGeo.dispose();

  // 3. Smart Infusion Pump Module (Structure Knob)
  if (hasInfusionPump) {
    const pumpBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.018 * S, 2, smoothVal));
    const pumpBody = markNamedPart(makeMesh('iv_infusion_pump', pumpBodyGeo, matShell));
    pumpBody.position.set(0, L.pumpY, L.pumpZ);
    animGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    const bezelGeo = makeRecessedPanel(L.pumpW * 0.84, L.pumpH * 0.56, 0.016 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
    const pumpBezel = makeMesh('iv_pump_bezel', bezelGeo, matDarkMetal);
    pumpBezel.position.set(0, L.pumpY + L.pumpH * 0.13, L.pumpZ + L.pumpD * 0.5 + 0.002 * S);
    animGroup.add(pumpBezel);
    bezelGeo.dispose();

    mountSurfaceDecal('iv_pump_screen_decal', pumpBezel, matPumpScreen, [L.pumpW * 0.72, L.pumpH * 0.43], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = makeRoundedBox(L.pumpW * 0.75, L.pumpH * 0.45, 0.004 * S, 0.002 * S, 1, 2.6);
    const screenLens = makeMesh('iv_pump_screen_glass', lensGeo, matGlass, false);
    screenLens.position.set(0, L.pumpY + L.pumpH * 0.13, L.pumpZ + L.pumpD * 0.5 + 0.013 * S);
    animGroup.add(screenLens);
    lensGeo.dispose();

    const ledBarGeo = makeRoundedBox(L.pumpW * 0.46, 0.011 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const statusLed = markNamedPart(makeMesh('iv_pump_status_led', ledBarGeo, matGlow, false));
    statusLed.position.set(0, L.pumpY + L.pumpH * 0.46, L.pumpZ + L.pumpD * 0.5 + 0.001 * S);
    animGroup.add(statusLed);
    ledBarGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.012 * S, 0.005 * S, 1, 2.5));
    const btnOffsets = [
      ['start', -0.062 * S, matBtnStart],
      ['stop', -0.021 * S, matBtnStop],
      ['bolus', 0.021 * S, matTrim],
      ['menu', 0.062 * S, matDarkMetal]
    ];
    for (const [bTag, bx, bMat] of btnOffsets) {
      const btn = makeMesh(`iv_pump_btn_${bTag}`, btnGeo, bMat);
      btn.position.set(bx, L.pumpY - L.pumpH * 0.30, L.pumpZ + L.pumpD * 0.5 + 0.002 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    // Rear Pole Clamp & Coiled Power Cord (Back 3/4 polish)
    const rearClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, 0.056 * S, 0.010 * S, 1, smoothVal));
    const rearClamp = makeMesh('iv_pump_rear_clamp', rearClampGeo, matDarkMetal);
    rearClamp.position.set(0, L.pumpY, 0.008 * S);
    animGroup.add(rearClamp);
    rearClampGeo.dispose();

    const rearKnobGeo = makeLatheProfile([
      [0, 0],
      [0.009 * S, 0],
      [0.009 * S, 0.022 * S],
      [0.020 * S, 0.028 * S],
      [0.020 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 10);
    rearKnobGeo.rotateX(-Math.PI * 0.5);
    const rearKnob = makeMesh('iv_pump_clamp_knob', rearKnobGeo, matTrim);
    rearKnob.position.set(0, L.pumpY, -0.016 * S);
    animGroup.add(rearKnob);
    rearKnobGeo.dispose();

    const cordGeo = makeTaperedTube([
      [0.045 * S, L.pumpY - 0.058 * S, 0.025 * S],
      [0.055 * S, L.pumpY - 0.14 * S, -0.032 * S],
      [0.012 * S, 0.72 * S, -0.038 * S],
      [0, 0.58 * S, -0.034 * S]
    ], 0.0055 * S, 12, 6);
    const powerCord = makeMesh('iv_pump_power_cord', cordGeo, matRubber);
    animGroup.add(powerCord);
    cordGeo.dispose();
  }

  // 4. Telescoping Upper Mast (`pole_slide_pivot` — Prismatic Slide along +Y)
  const poleSlidePivot = markNamedPart(mountPivotAtLocal('pole_slide_pivot', animGroup, [0, L.outerMastTopY, 0], {
    role: 'pole_telescoping',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.slideStroke] },
    defaultOpenRatio: openAmount
  }));
  const poleOffset = makeOffsetGroup(poleSlidePivot, 'pole_slide_offset', {
    pos: [0, openAmount * L.slideStroke, 0]
  });

  const innerMastGeo = makeLatheProfile([
    [0, -0.34 * S],
    [L.rInnerPole, -0.34 * S],
    [L.rInnerPole, L.innerMastRise],
    [0, L.innerMastRise]
  ], 12);
  const innerMast = markNamedPart(makeMesh('iv_mast_upper', innerMastGeo, matSteel));
  poleOffset.add(innerMast);
  innerMastGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.innerMastRise - 0.025 * S],
    [0.022 * S, L.innerMastRise - 0.025 * S],
    [0.026 * S, L.innerMastRise],
    [0.022 * S, L.innerMastRise + 0.022 * S],
    [0.012 * S, L.innerMastRise + 0.034 * S],
    [0, L.innerMastRise + 0.038 * S]
  ], 12);
  const crownHub = markNamedPart(makeMesh('iv_crown_hub', crownGeo, matTrim));
  poleOffset.add(crownHub);
  crownGeo.dispose();

  const guideRingGeo = makeLatheProfile([
    [0, 0.045 * S],
    [0.022 * S, 0.045 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 10);
  const tubingGuide = makeMesh('iv_tubing_guide_collar', guideRingGeo, matDarkMetal);
  poleOffset.add(tubingGuide);
  guideRingGeo.dispose();

  // 5. Ram's-Horn Hooks, IV Drip Bags, Drip Chambers & Tubing
  const hookAngles = hookCount === 4
    ? [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5]
    : [0, Math.PI];

  const tipBallGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const bagSealGeo = makeRoundedBox(L.bagW * 0.86, 0.018 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const bagPouchGeo = makeRoundedBox(L.bagW, L.bagH, L.bagD, 0.018 * S, 2, 2.25);
  const fluidCoreGeo = makeRoundedBox(L.bagW * 0.82, L.bagH * 0.64, L.bagD * 0.72, 0.013 * S, 2, 2.25);
  const chamberGeo = makeLatheProfile([
    [0, -0.065 * S],
    [0.006 * S, -0.065 * S],
    [0.012 * S, -0.052 * S],
    [0.012 * S, 0],
    [0.007 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const rollerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5));

  for (let hIdx = 0; hIdx < hookAngles.length; hIdx++) {
    const ang = hookAngles[hIdx];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const hookPts = [
      [ca * 0.014 * S, L.innerMastRise - 0.004 * S, sa * 0.014 * S],
      [ca * 0.068 * S, L.innerMastRise + 0.016 * S, sa * 0.068 * S],
      [ca * (L.rHook + 0.012 * S), L.hookCradleY + 0.014 * S, sa * (L.rHook + 0.012 * S)],
      [ca * (L.rHook + 0.032 * S), L.hookCradleY + 0.034 * S, sa * (L.rHook + 0.032 * S)]
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.0055 * S, 12, 6);
    const hookMesh = markNamedPart(makeMesh(`iv_hook_${hIdx + 1}`, hookGeo, matSteel));
    poleOffset.add(hookMesh);
    hookGeo.dispose();

    const tipBall = makeMesh(`iv_hook_tip_${hIdx + 1}`, tipBallGeo, matTrim);
    tipBall.position.set(hookPts[3][0], hookPts[3][1], hookPts[3][2]);
    poleOffset.add(tipBall);

    if (hIdx < bagCount) {
      const bx = ca * L.rHook;
      const bz = sa * L.rHook;
      const bagCenterY = L.hookCradleY - 0.115 * S;

      const bagGroup = K.makeGroup(`iv_bag_group_${hIdx + 1}`);
      bagGroup.position.set(bx, bagCenterY, bz);
      bagGroup.rotation.y = -ang + Math.PI * 0.5;
      poleOffset.add(bagGroup);

      const seal = makeMesh(`iv_bag_seal_${hIdx + 1}`, bagSealGeo, matShell);
      seal.position.set(0, L.bagH * 0.5 + 0.008 * S, 0);
      bagGroup.add(seal);

      makeStrutBetween(
        `iv_bag_hanger_${hIdx + 1}`,
        [0, L.bagH * 0.5 + 0.010 * S, 0],
        [0, 0.115 * S, 0],
        0.004 * S,
        matShell,
        { parent: bagGroup, embed: 0.006 * S, radialSeg: 6 }
      );

      const fluidMat = hIdx % 2 === 0 ? matFluidA : matFluidB;
      const fluidCore = makeMesh(`iv_bag_fluid_${hIdx + 1}`, fluidCoreGeo, fluidMat);
      fluidCore.position.set(0, -L.bagH * 0.11, 0);
      bagGroup.add(fluidCore);

      const pouch = markNamedPart(makeMesh(`iv_bag_pouch_${hIdx + 1}`, bagPouchGeo, matGlass, false));
      bagGroup.add(pouch);

      mountSurfaceDecal(`iv_bag_label_${hIdx + 1}`, fluidCore, matBagLabel, [L.bagW * 0.72, L.bagH * 0.52], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: bagGroup
      });

      const chamber = makeMesh(`iv_drip_chamber_${hIdx + 1}`, chamberGeo, matGlass, false);
      chamber.position.set(0, -L.bagH * 0.5 - 0.006 * S, 0);
      bagGroup.add(chamber);

      const chamberBottomY = bagCenterY - L.bagH * 0.5 - 0.068 * S;
      const tubeGeo = makeTaperedTube([
        [bx, chamberBottomY, bz],
        [bx * 0.78, chamberBottomY - 0.085 * S, bz * 0.78],
        [ca * 0.036 * S, 0.125 * S, sa * 0.036 * S],
        [ca * 0.018 * S, 0.056 * S, sa * 0.018 * S]
      ], 0.0032 * S, 12, 6);
      const tubeMesh = makeMesh(`iv_drip_tube_${hIdx + 1}`, tubeGeo, matRubber);
      poleOffset.add(tubeMesh);
      tubeGeo.dispose();

      const roller = makeMesh(`iv_roller_clamp_${hIdx + 1}`, rollerGeo, matTrim);
      roller.position.set(bx * 0.78, chamberBottomY - 0.085 * S, bz * 0.78);
      poleOffset.add(roller);
    }
  }
  tipBallGeo.dispose(); bagSealGeo.dispose(); bagPouchGeo.dispose();
  fluidCoreGeo.dispose(); chamberGeo.dispose(); rollerGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [L.trayX, L.trayTopY, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', poleOffset, [L.rHook, L.hookCradleY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', poleOffset, [-L.rHook, L.hookCradleY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', poleOffset, [0, L.innerMastRise + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([baseHub, outerMast], {
    name: 'col_iv_stand_main',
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