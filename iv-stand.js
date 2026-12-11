// Asset: iv_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Medical IV Drip Stand with 5-star caster base, telescopic pole, infusion pump & saline bags.

export const meta = {
  id: 'iv_stand',
  name: 'Medical IV Drip Stand',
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
  affordances: ['medical_equipment', 'telescopic_pole', 'fluid_infusion', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'iv_stand', 'drip', 'infusion', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left IV hook cradle for hanging primary saline or medication bags',
    slot_2: 'Right IV hook cradle for hanging secondary infusion bags or bottles',
    top_stack: 'Top crown finial mount for call-light beacon or compact telemetry sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_teal', 'pediatric_coral']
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
      min: 0,
      max: 2,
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
      label: 'ICU Dual-Bag Stand',
      values: { colorway: 'clinical_white', accentColor: '', bagCount: 2, hasInfusionPump: true, extendAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Pole',
      values: { colorway: 'clinical_white', accentColor: '', bagCount: 1, hasInfusionPump: false, extendAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Height Surgical Stand',
      values: { colorway: 'surgical_teal', accentColor: '', bagCount: 2, hasInfusionPump: true, extendAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Telemetry',
      values: { colorway: 'surgical_teal', accentColor: '#00E5FF', bagCount: 1, hasInfusionPump: true, extendAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Pediatric Stand',
      values: { colorway: 'pediatric_coral', accentColor: '#FF9E2C', bagCount: 0, hasInfusionPump: false, extendAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_patient_bed',
    'vital_signs_monitor_cart',
    'medical_supply_cabinet',
    'clinic_rolling_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_teal', 'pediatric_coral'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagCount = clampInt(options.bagCount, 0, 2, 2);
  const hasInfusionPump = options.hasInfusionPump !== undefined ? Boolean(options.hasInfusionPump) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagCount, hasInfusionPump, extendAmount, nightMode, scale: scaleVal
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
    clinical_white:  { shell: '#EEF3F7', trim: '#2F6FD6', steel: '#B8C4D0', dark: '#363E48', rubber: '#2B3038', fluidA: '#7FD6F7', fluidB: '#F4C97A', led: '#00E5FF' },
    surgical_teal:   { shell: '#D9ECEB', trim: '#1E8A8A', steel: '#B4C2CC', dark: '#2E3A40', rubber: '#262C33', fluidA: '#6EE2D0', fluidB: '#F2B857', led: '#00E5FF' },
    pediatric_coral: { shell: '#FFF5EC', trim: '#E05A5A', steel: '#C2CCD4', dark: '#3D424D', rubber: '#313640', fluidA: '#85D1FA', fluidB: '#FFAE63', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCaster = 0.028 * S;
  const rBase = 0.295 * S;
  const hubY = 0.088 * S;
  const rLowerPole = 0.020 * S;
  const rUpperPole = 0.013 * S;
  const lockY = 1.12 * S;
  const poleStroke = 0.24 * S;
  const upperPoleH = 0.62 * S;
  const handleY = 0.96 * S;
  const pumpY = 0.86 * S;
  const pumpW = 0.21 * S;
  const pumpH = 0.145 * S;
  const pumpD = 0.105 * S;
  const pumpZ = rLowerPole + pumpD * 0.5 + 0.018 * S;
  const screenW = 0.118 * S;
  const screenH = 0.068 * S;
  const hookSpan = 0.155 * S;

  const L = strictLayout({
    S, rCaster, rBase, hubY, rLowerPole, rUpperPole, lockY, poleStroke, upperPoleH,
    handleY, pumpY, pumpW, pumpH, pumpD, pumpZ, screenW, screenH, hookSpan,
    extendY: extendAmount * poleStroke,
    smooth: roleProfile.smoothness || 2.5
  });

  const matShell = makeMat('mat_iv_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_iv_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matSteel = makeMat('mat_iv_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_iv_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_iv_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBagGlass = makeMat('mat_iv_bag_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matFluidA = makeMat('mat_iv_fluid_a', 'primary_surface', {
    color: pal.fluidA, roughness: 0.16, metalness: 0.04
  });
  const matFluidB = makeMat('mat_iv_fluid_b', 'cloth_accent', {
    color: pal.fluidB, roughness: 0.18, metalness: 0.04
  });
  const matLed = makeMat('mat_iv_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBtnStart = makeMat('mat_iv_btn_start', 'secondary_trim', {
    color: '#34B865', roughness: 0.42, metalness: 0.04
  });
  const matBtnStop = makeMat('mat_iv_btn_stop', 'secondary_trim', {
    color: '#D9434F', roughness: 0.42, metalness: 0.04
  });

  const matScreenDecal = makeCanvasDecal('mat_iv_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4660';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#13354A';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#53E8FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('INFUSING  CH-1', 28, 48, 260);
    ctx2d.fillStyle = '#3FE088';
    ctx2d.fillRect(w - 92, 26, 58, 26);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('125', 28, 148, 180);
    ctx2d.fillStyle = '#8AD9F5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('mL/h', 202, 148, 95);
    ctx2d.fillStyle = '#9CB8C9';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('VTBI 500 mL   0.9% NaCl', 28, 206, w - 56);
    ctx2d.strokeStyle = '#3FE088';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(315, 130);
    ctx2d.lineTo(350, 130);
    ctx2d.lineTo(368, 92);
    ctx2d.lineTo(386, 152);
    ctx2d.lineTo(404, 120);
    ctx2d.lineTo(476, 120);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#38B8D8', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#38B8D8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#58E0FF', nightEmissiveIntensity: 1.15
  });

  const matBagLabelDecal = makeCanvasDecal('mat_iv_bag_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(248, 252, 255, 0.90)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(24, 24, w - 48, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('0.9% NaCl', 38, 55, w - 76);
    ctx2d.fillStyle = '#1B3654';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('500 mL', 38, 114, w - 76);
    ctx2d.strokeStyle = '#3A5878';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      const ly = 142 + i * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(36, ly);
      ctx2d.lineTo(i % 2 === 0 ? 105 : 78, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D9434F';
    ctx2d.fillRect(168, 152, 44, 14);
    ctx2d.fillRect(183, 137, 14, 44);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const glow = rHex(applied.accentColor, p.led);
    if (matByName.mat_iv_shell) matByName.mat_iv_shell.color.set(p.shell);
    if (matByName.mat_iv_trim) matByName.mat_iv_trim.color.set(p.trim);
    if (matByName.mat_iv_steel) matByName.mat_iv_steel.color.set(p.steel);
    if (matByName.mat_iv_dark_metal) matByName.mat_iv_dark_metal.color.set(p.dark);
    if (matByName.mat_iv_rubber) matByName.mat_iv_rubber.color.set(p.rubber);
    if (matByName.mat_iv_fluid_a) matByName.mat_iv_fluid_a.color.set(p.fluidA);
    if (matByName.mat_iv_fluid_b) matByName.mat_iv_fluid_b.color.set(p.fluidB);
    if (matByName.mat_iv_led) {
      matByName.mat_iv_led.color.set(glow);
      setDayEmissive(matByName.mat_iv_led, glow, 0.28);
      setNightEmissive(matByName.mat_iv_led, glow, 1.55);
    }
    if (matByName.mat_iv_screen_decal) {
      setDayEmissive(matByName.mat_iv_screen_decal, '#38B8D8', 0.22);
      setNightEmissive(matByName.mat_iv_screen_decal, '#58E0FF', 1.15);
    }
  });

  // 1. 5-Star Wheeled Base Hub & Casters
  const hubGeo = makeLatheProfile([
    [0, 0.056 * S], [0.068 * S, 0.056 * S], [0.078 * S, 0.072 * S],
    [0.074 * S, 0.106 * S], [0.044 * S, 0.132 * S], [0.032 * S, 0.148 * S], [0, 0.148 * S]
  ], 18);
  const baseHub = markNamedPart(makeMesh('iv_base_hub', hubGeo, matShell));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const bumperGeo = makeLatheProfile([
    [0, 0.072 * S], [0.082 * S, 0.072 * S], [0.085 * S, 0.088 * S], [0.082 * S, 0.102 * S], [0, 0.102 * S]
  ], 18);
  const baseBumper = makeMesh('iv_base_bumper', bumperGeo, matRubber);
  animGroup.add(baseBumper);
  bumperGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rCaster * 0.85, -0.015 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.017 * S], [L.rCaster * 0.45, -0.017 * S], [L.rCaster * 0.45, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.046 * S, 0.040 * S, 0.008 * S, 2, L.smooth));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2.6));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const tipX = ca * L.rBase;
    const tipZ = sa * L.rBase;

    const legGeo = makeTaperedTube([
      [ca * 0.03 * S, L.hubY + 0.008 * S, sa * 0.03 * S],
      [ca * (L.rBase * 0.45), L.hubY + 0.004 * S, sa * (L.rBase * 0.45)],
      [tipX, 0.068 * S, tipZ]
    ], [0.026 * S, 0.022 * S, 0.017 * S], 10, 10, { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0] });
    const legMesh = markNamedPart(makeMesh(`iv_base_leg_${i + 1}`, legGeo, matShell));
    animGroup.add(legMesh);
    legGeo.dispose();

    const fork = makeMesh(`iv_caster_fork_${i + 1}`, forkGeo, matDarkMetal);
    fork.position.set(tipX, 0.052 * S, tipZ);
    fork.rotation.y = -ang;
    animGroup.add(fork);

    const wheel = markNamedPart(makeMesh(`iv_caster_wheel_${i + 1}`, wheelGeo, matRubber));
    wheel.position.set(tipX, L.rCaster, tipZ);
    wheel.rotation.set(0, -ang, Math.PI * 0.5);
    animGroup.add(wheel);

    const wCap = makeMesh(`iv_caster_cap_${i + 1}`, wheelHubGeo, matSteel);
    wCap.position.set(tipX, L.rCaster, tipZ);
    wCap.rotation.set(0, -ang, Math.PI * 0.5);
    animGroup.add(wCap);

    if (i === 0 || i === 1) {
      const brake = makeMesh(`iv_caster_brake_${i + 1}`, brakeGeo, matTrim);
      brake.position.set(tipX + ca * 0.018 * S, 0.056 * S, tipZ + sa * 0.018 * S);
      brake.rotation.y = -ang;
      animGroup.add(brake);
    }
  }
  wheelGeo.dispose();
  wheelHubGeo.dispose();
  forkGeo.dispose();
  brakeGeo.dispose();

  // 2. Lower Pole, Rear Ergonomic Push Handle & Twist-Lock Collar
  const lowerPoleGeo = makeLatheProfile([
    [0, 0.095 * S], [0.030 * S, 0.095 * S], [0.030 * S, 0.165 * S],
    [L.rLowerPole, 0.180 * S], [L.rLowerPole, L.lockY], [0, L.lockY]
  ], 14);
  const lowerPole = markNamedPart(makeMesh('iv_lower_pole', lowerPoleGeo, matSteel));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.lockY - 0.036 * S], [0.028 * S, L.lockY - 0.036 * S], [0.034 * S, L.lockY - 0.014 * S],
    [0.034 * S, L.lockY + 0.018 * S], [0.025 * S, L.lockY + 0.032 * S], [0, L.lockY + 0.032 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('iv_lock_collar', lockCollarGeo, matTrim));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const lockKnob = makeMesh('iv_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matDarkMetal);
  lockKnob.position.set(0.038 * S, L.lockY, 0);
  animGroup.add(lockKnob);

  // Rear push handle (details back_34 view)
  const handleLoopGeo = makeTaperedTube([
    [0, L.handleY + 0.08 * S, -0.006 * S],
    [0, L.handleY + 0.08 * S, -0.105 * S],
    [0, L.handleY, -0.118 * S],
    [0, L.handleY - 0.08 * S, -0.105 * S],
    [0, L.handleY - 0.08 * S, -0.006 * S]
  ], 0.012 * S, 16, 10);
  const pushHandle = markNamedPart(makeMesh('iv_push_handle', handleLoopGeo, matRubber));
  animGroup.add(pushHandle);
  handleLoopGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.056 * S, 0.009 * S, 2, L.smooth));
  for (const [idx, hy] of [L.handleY + 0.08 * S, L.handleY - 0.08 * S].entries()) {
    const hClamp = makeMesh(`iv_handle_clamp_${idx + 1}`, clampGeo, matDarkMetal);
    hClamp.position.set(0, hy, -0.010 * S);
    animGroup.add(hClamp);
  }
  clampGeo.dispose();

  // 3. Telescopic Upper Pole & 4-Prong Ram's-Horn Crown (Prismatic Slide)
  const poleExtendPivot = markNamedPart(mountPivotAtLocal('pole_extend_pivot', animGroup, [0, L.lockY, 0], {
    role: 'telescopic_pole',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.poleStroke] },
    defaultOpenRatio: extendAmount
  }));
  const poleExtendOffset = makeOffsetGroup(poleExtendPivot, 'pole_extend_offset', { pos: [0, L.extendY, 0] });

  const upperPoleGeo = makeLatheProfile([
    [0, -0.28 * S], [L.rUpperPole, -0.28 * S], [L.rUpperPole, L.upperPoleH], [0, L.upperPoleH]
  ], 12);
  const upperPole = markNamedPart(makeMesh('iv_upper_pole', upperPoleGeo, matSteel));
  poleExtendOffset.add(upperPole);
  upperPoleGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.upperPoleH - 0.025 * S], [0.024 * S, L.upperPoleH - 0.025 * S],
    [0.032 * S, L.upperPoleH + 0.005 * S], [0.028 * S, L.upperPoleH + 0.036 * S],
    [0.016 * S, L.upperPoleH + 0.052 * S], [0, L.upperPoleH + 0.056 * S]
  ], 14);
  const crownHub = markNamedPart(makeMesh('iv_crown_hub', crownGeo, matTrim));
  poleExtendOffset.add(crownHub);
  crownGeo.dispose();

  const tipBallGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const hookAngles = [0, Math.PI, Math.PI * 0.5, -Math.PI * 0.5];
  const crownY = L.upperPoleH + 0.012 * S;
  for (let i = 0; i < hookAngles.length; i++) {
    const a = hookAngles[i];
    const dx = Math.cos(a), dz = Math.sin(a);
    const span = i < 2 ? L.hookSpan : L.hookSpan * 0.82;
    const hGeo = makeTaperedTube([
      [0, crownY, 0],
      [dx * span * 0.36, crownY + 0.024 * S, dz * span * 0.36],
      [dx * span * 0.78, crownY + 0.044 * S, dz * span * 0.78],
      [dx * span, crownY + 0.008 * S, dz * span],
      [dx * (span + 0.024 * S), crownY + 0.044 * S, dz * (span + 0.024 * S)]
    ], 0.0065 * S, 14, 8);
    const hookMesh = markNamedPart(makeMesh(`iv_hook_${i + 1}`, hGeo, matSteel));
    poleExtendOffset.add(hookMesh);
    hGeo.dispose();

    const tipBall = makeMesh(`iv_hook_tip_${i + 1}`, tipBallGeo, matTrim);
    tipBall.position.set(dx * (span + 0.024 * S), crownY + 0.044 * S, dz * (span + 0.024 * S));
    poleExtendOffset.add(tipBall);
  }
  tipBallGeo.dispose();

  // 4. Digital Infusion Pump Module (Front + Rear Service Detail)
  if (hasInfusionPump) {
    const pumpBody = markNamedPart(makeMesh(
      'iv_infusion_pump',
      bakeConvexEdgeHighlight(makeRoundedBox(L.pumpW, L.pumpH, L.pumpD, 0.020 * S, 2, L.smooth)),
      matShell
    ));
    pumpBody.position.set(0, L.pumpY, L.pumpZ);
    animGroup.add(pumpBody);

    const pumpStripe = makeMesh(
      'iv_pump_accent_band',
      makeRoundedBox(L.pumpW + 0.006 * S, 0.018 * S, L.pumpD * 0.72, 0.005 * S, 1, 2.6),
      matTrim
    );
    pumpStripe.position.set(0, L.pumpY + L.pumpH * 0.36, L.pumpZ + 0.004 * S);
    animGroup.add(pumpStripe);

    const ledStrip = makeMesh(
      'iv_pump_status_led',
      makeRoundedBox(L.pumpW * 0.34, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4),
      matLed,
      false
    );
    ledStrip.position.set(0, L.pumpY + L.pumpH * 0.5 + 0.006 * S, L.pumpZ + L.pumpD * 0.25);
    animGroup.add(ledStrip);

    const bezel = markNamedPart(makeMesh(
      'iv_pump_screen_bezel',
      makeRecessedPanel(L.screenW + 0.022 * S, L.screenH + 0.022 * S, 0.020 * S, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }),
      matDarkMetal
    ));
    bezel.position.set(-0.026 * S, L.pumpY + 0.006 * S, L.pumpZ + L.pumpD * 0.5 + 0.004 * S);
    animGroup.add(bezel);

    mountSurfaceDecal('iv_pump_screen_decal', bezel, matScreenDecal, [L.screenW, L.screenH], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.009 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.5));
    const btnConfigs = [
      ['start', 0.068 * S, L.pumpY + 0.022 * S, matBtnStart],
      ['stop', 0.068 * S, L.pumpY - 0.004 * S, matBtnStop],
      ['mode', 0.068 * S, L.pumpY - 0.030 * S, matTrim],
      ['bolus', -0.068 * S, L.pumpY - 0.048 * S, matDarkMetal]
    ];
    for (const [bName, bx, by, bMat] of btnConfigs) {
      const btn = makeMesh(`iv_pump_btn_${bName}`, btnGeo, bMat);
      btn.position.set(bx, by, L.pumpZ + L.pumpD * 0.5 + 0.004 * S);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    // Rear pole clamp + rear louver bay + power cord wrap (back_34 detail)
    const pumpClamp = makeMesh(
      'iv_pump_pole_clamp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.062 * S, 0.010 * S, 2, L.smooth)),
      matDarkMetal
    );
    pumpClamp.position.set(0, L.pumpY, 0.012 * S);
    animGroup.add(pumpClamp);

    const clampScrewGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.008 * S, 0.024 * S],
      [0.022 * S, 0.028 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const clampScrew = makeMesh('iv_pump_clamp_screw', clampScrewGeo, matTrim);
    clampScrew.rotation.x = -Math.PI * 0.5;
    clampScrew.position.set(0, L.pumpY, -0.014 * S);
    animGroup.add(clampScrew);
    clampScrewGeo.dispose();

    const rearVent = makeMesh(
      'iv_pump_rear_vent',
      makeRecessedPanel(L.pumpW * 0.56, L.pumpH * 0.42, 0.016 * S, 0.010 * S, 0.009 * S, 0.003 * S, { upAxis: '-z' }),
      matDarkMetal
    );
    rearVent.position.set(0.042 * S, L.pumpY + 0.018 * S, L.pumpZ - L.pumpD * 0.5 - 0.002 * S);
    animGroup.add(rearVent);

    const tubeGuide = makeMesh(
      'iv_pump_tube_guide',
      makeRoundedBox(0.022 * S, L.pumpH * 0.62, 0.026 * S, 0.006 * S, 1, 2.4),
      matDarkMetal
    );
    tubeGuide.position.set(-L.pumpW * 0.5 - 0.006 * S, L.pumpY, L.pumpZ + 0.010 * S);
    animGroup.add(tubeGuide);
  } else {
    // Mid-pole tubing organizer clip when pump is omitted
    const clipRing = makeMesh(
      'iv_pole_tube_clip',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.048 * S, 0.008 * S, 2, L.smooth)),
      matTrim
    );
    clipRing.position.set(0.014 * S, L.pumpY + 0.06 * S, 0);
    animGroup.add(clipRing);
  }

  // 5. Hanging IV Infusion Bags & Connected Drip Lines
  const bagW = 0.112 * S;
  const bagH = 0.205 * S;
  const bagD = 0.046 * S;
  const bagSides = bagCount === 2 ? [1, -1] : (bagCount === 1 ? [1] : []);

  for (let bIdx = 0; bIdx < bagSides.length; bIdx++) {
    const sgn = bagSides[bIdx];
    const tag = sgn > 0 ? 'l' : 'r';
    const bx = sgn * L.hookSpan;
    const dropOffset = bIdx === 1 ? -0.022 * S : 0;
    const hangY = crownY + 0.008 * S;
    const bagCenterY = hangY - 0.026 * S - bagH * 0.5 + dropOffset;

    const tabMesh = makeMesh(
      `iv_bag_tab_${tag}`,
      makeRoundedBox(0.044 * S, 0.036 * S - dropOffset, 0.014 * S, 0.005 * S, 1, 2.4),
      matShell
    );
    tabMesh.position.set(bx, hangY - (0.018 * S - dropOffset * 0.5), 0);
    poleExtendOffset.add(tabMesh);

    const fluidFillH = bIdx === 0 ? bagH * 0.72 : bagH * 0.58;
    const fluidMesh = markNamedPart(makeMesh(
      `iv_bag_fluid_${tag}`,
      makeRoundedBox(bagW - 0.016 * S, fluidFillH, bagD - 0.014 * S, 0.014 * S, 2, 2.2),
      bIdx === 0 ? matFluidA : matFluidB
    ));
    fluidMesh.position.set(bx, bagCenterY - (bagH - fluidFillH) * 0.5 + 0.008 * S, 0);
    poleExtendOffset.add(fluidMesh);

    const bagShell = markNamedPart(makeMesh(
      `iv_bag_pouch_${tag}`,
      makeRoundedBox(bagW, bagH, bagD, 0.018 * S, 2, 2.2),
      matBagGlass
    ));
    bagShell.position.set(bx, bagCenterY, 0);
    poleExtendOffset.add(bagShell);

    mountSurfaceDecal(`iv_bag_label_${tag}`, bagShell, matBagLabelDecal, [bagW * 0.76, bagH * 0.52], {
      face: '+z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0035 * S,
      parent: poleExtendOffset
    });

    const portY = bagCenterY - bagH * 0.5 - 0.014 * S;
    const portGeo = makeLatheProfile([
      [0, -0.014 * S], [0.009 * S, -0.014 * S], [0.012 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const portMesh = makeMesh(`iv_bag_port_${tag}`, portGeo, matTrim);
    portMesh.position.set(bx, portY, 0);
    poleExtendOffset.add(portMesh);
    portGeo.dispose();

    const dripY = portY - 0.042 * S;
    const dripGeo = makeLatheProfile([
      [0, -0.028 * S], [0.006 * S, -0.028 * S], [0.013 * S, -0.014 * S],
      [0.013 * S, 0.022 * S], [0.007 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    const dripMesh = makeMesh(`iv_drip_chamber_${tag}`, dripGeo, matBagGlass);
    dripMesh.position.set(bx, dripY, 0);
    poleExtendOffset.add(dripMesh);
    dripGeo.dispose();

    const rollerClamp = makeMesh(
      `iv_roller_clamp_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.4)),
      matTrim
    );
    rollerClamp.position.set(bx * 0.88, dripY - 0.068 * S, 0.010 * S);
    poleExtendOffset.add(rollerClamp);

    // Flexible IV tubing anchored cleanly in world-aligned animGroup from drip chamber to pump or pole clip
    const dripWorldY = L.lockY + L.extendY + dripY - 0.024 * S;
    const targetPt = hasInfusionPump
      ? [-L.pumpW * 0.5 - 0.006 * S, L.pumpY + 0.028 * S, L.pumpZ + 0.010 * S]
      : [0.016 * S, L.pumpY + 0.06 * S, 0.018 * S];
    const tubeGeo = makeTaperedTube([
      [bx, dripWorldY, 0],
      [bx * 0.85, dripWorldY - 0.14 * S, 0.024 * S],
      [sgn * 0.065 * S, (dripWorldY + targetPt[1]) * 0.5, 0.055 * S],
      targetPt
    ], 0.0042 * S, 18, 6);
    const tubeMesh = makeMesh(`iv_drip_tube_${tag}`, tubeGeo, matShell);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();
  }

  // Secondary lower tubing outlet from pump back to pole clip when pump + bags active
  if (hasInfusionPump && bagCount > 0) {
    const outGeo = makeTaperedTube([
      [-L.pumpW * 0.5 - 0.006 * S, L.pumpY - 0.032 * S, L.pumpZ + 0.010 * S],
      [-L.pumpW * 0.5 - 0.036 * S, L.pumpY - 0.13 * S, L.pumpZ - 0.015 * S],
      [-0.024 * S, L.pumpY - 0.19 * S, -0.012 * S],
      [-0.014 * S, L.pumpY - 0.12 * S, -0.004 * S]
    ], 0.0042 * S, 14, 6);
    const outTube = makeMesh('iv_pump_outlet_tube', outGeo, matShell);
    animGroup.add(outTube);
    outGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('slot_1', poleExtendOffset, [L.hookSpan, crownY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', poleExtendOffset, [-L.hookSpan, crownY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', poleExtendOffset, [0, L.upperPoleH + 0.056 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_iv_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, 0.075 * S, 0],
    halfExtents: [L.rBase + 0.02 * S, 0.075 * S, L.rBase + 0.02 * S],
    layer: 'prop'
  });
  const totalTopY = L.lockY + L.extendY + L.upperPoleH + 0.06 * S;
  addCollider({
    name: 'col_iv_column',
    type: 'box',
    parentNode: animGroup,
    center: [0, (0.15 * S + totalTopY) * 0.5, hasInfusionPump ? 0.02 * S : 0],
    halfExtents: [0.17 * S, (totalTopY - 0.15 * S) * 0.5, 0.14 * S],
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