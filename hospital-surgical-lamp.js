// Asset: hospital_surgical_lamp | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Mobile articulated operating-room LED surgical lamp with 5-star caster base,
// telemetry control console, spring-balanced boom, 7-pod optical dome, and optional satellite pod.

export const meta = {
  id: 'hospital_surgical_lamp',
  name: 'Hospital Surgical Lamp',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_arm', 'medical_lighting', 'customizable_colorway'],
  sceneTags: ['hospital', 'medical', 'surgical', 'lamp', 'clinic', 'operating_room', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Column accessory rail mount for clip-on surgical trays or telemetry monitors',
    custom_sterile_handle: 'Center underside sterile grip on main dome for surgeon positioning',
    custom_light_target: 'Focal illumination zone beneath the main surgical optical dome'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'titanium_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.58,
      min: 1.35,
      max: 1.85,
      step: 0.05
    },
    hasSecondaryPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armTilt: {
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
      label: 'Clinical Dual-Pod OR Lamp',
      values: { colorway: 'clinical_white', accentColor: '', columnHeight: 1.58, hasSecondaryPod: true, armTilt: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Exam Lamp',
      values: { colorway: 'surgical_mint', accentColor: '', columnHeight: 1.35, hasSecondaryPod: false, armTilt: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'High-Reach Titanium Suite',
      values: { colorway: 'titanium_pro', accentColor: '', columnHeight: 1.85, hasSecondaryPod: true, armTilt: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Active Surgery Mode',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', columnHeight: 1.62, hasSecondaryPod: true, armTilt: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Single-Head Mint',
      values: { colorway: 'surgical_mint', accentColor: '#3FB950', columnHeight: 1.70, hasSecondaryPod: false, armTilt: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_operating_table',
    'medical_vitals_monitor_cart',
    'stainless_surgical_tray_stand',
    'clinical_iv_drip_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'titanium_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 1.35, 1.85, 1.58);
  const hasSecondaryPod = options.hasSecondaryPod !== undefined ? Boolean(options.hasSecondaryPod) : true;
  const armTilt = clamp(options.armTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, hasSecondaryPod, armTilt, nightMode, scale: S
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
      trim: '#2F88C8',
      rubber: '#343B44',
      steel: '#C2CDD8',
      darkMetal: '#444E5A',
      glass: '#CBEBFF',
      led: '#F2FAFF',
      status: '#00E5FF'
    },
    surgical_mint: {
      shell: '#E4F2EE',
      trim: '#2E9B7D',
      rubber: '#353F40',
      steel: '#BECAD2',
      darkMetal: '#415054',
      glass: '#C4F0E8',
      led: '#F4FFF9',
      status: '#3FB950'
    },
    titanium_pro: {
      shell: '#B7C1CC',
      trim: '#2F6FD6',
      rubber: '#2B3038',
      steel: '#CFD8E2',
      darkMetal: '#363E48',
      glass: '#B8E0F8',
      led: '#EAF6FF',
      status: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const statusHex = resolveHex(accentColor, pal.status);
  const ledHex = resolveHex(accentColor, pal.led);

  const L = strictLayout({
    S,
    rCaster: 0.036 * S,
    rBase: 0.34 * S,
    rHub: 0.115 * S,
    legY: 0.098 * S,
    hubTopY: 0.185 * S,
    rColOuter: 0.044 * S,
    rColInner: 0.031 * S,
    colTopY: columnHeight * S,
    colSplitY: columnHeight * 0.60 * S,
    consoleY: columnHeight * 0.56 * S,
    handleY: 0.96 * S,
    armReachZ: 0.54 * S,
    armRiseY: 0.28 * S,
    rDome: 0.255 * S,
    domeH: 0.095 * S,
    rPod: 0.044 * S,
    rAuxDome: 0.145 * S,
    auxReachX: 0.38 * S,
    auxReachZ: 0.30 * S,
    auxRiseY: 0.16 * S,
    smooth: roleProfile.smoothness || 2.5
  });

  const matShell = makeMat('mat_lamp_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.38,
    metalness: 0.06,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.50,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_lamp_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matLedCore = makeMat('mat_lamp_led_core', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.75 : 0.42,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_lamp_status_led', 'emissive_core', {
    color: statusHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: statusHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: statusHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: statusHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const sHex = rHex(applied.accentColor, p.status);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lamp_shell) matByName.mat_lamp_shell.color.set(p.shell);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_dark_metal) matByName.mat_lamp_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_led_core) {
      matByName.mat_lamp_led_core.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_led_core, lHex, 0.42);
      setNightEmissive(matByName.mat_lamp_led_core, lHex, 1.75);
    }
    if (matByName.mat_lamp_status_led) {
      matByName.mat_lamp_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_lamp_status_led, sHex, 0.32);
      setNightEmissive(matByName.mat_lamp_status_led, sHex, 1.45);
    }
  });

  // ---- 1. 5-Star Heavy Mobile Caster Base ----
  const hubGeo = makeLatheProfile([
    [0, 0.056 * S],
    [L.rHub * 0.92, 0.056 * S],
    [L.rHub, 0.088 * S],
    [L.rHub * 0.96, 0.132 * S],
    [L.rHub * 0.62, 0.168 * S],
    [L.rColOuter * 1.18, L.hubTopY],
    [0, L.hubTopY]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('lamp_base_hub', hubGeo, matShell));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubBumperGeo = makeLatheProfile([
    [0, 0.072 * S],
    [L.rHub * 1.04, 0.078 * S],
    [L.rHub * 1.04, 0.104 * S],
    [0, 0.108 * S]
  ], 18);
  const hubBumper = makeMesh('lamp_base_bumper', hubBumperGeo, matTrim);
  animGroup.add(hubBumper);
  hubBumperGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rCaster * 0.84, -0.020 * S],
    [L.rCaster, -0.013 * S],
    [L.rCaster, 0.013 * S],
    [L.rCaster * 0.84, 0.020 * S],
    [0, 0.020 * S]
  ], 14);
  const wheelCapGeo = makeLatheProfile([
    [0, -0.023 * S],
    [L.rCaster * 0.48, -0.023 * S],
    [L.rCaster * 0.48, 0.023 * S],
    [0, 0.023 * S]
  ], 10);
  const legCapGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.030 * S, -0.024 * S],
    [0.032 * S, 0.016 * S],
    [0.024 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.050 * S, 0.008 * S, 1, 2.6));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tipX = dx * L.rBase;
    const tipZ = dz * L.rBase;

    const legBeam = makeStrutBetween(
      `lamp_star_leg_${i + 1}`,
      [dx * L.rHub * 0.72, L.legY + 0.016 * S, dz * L.rHub * 0.72],
      [tipX, L.legY, tipZ],
      [0.026 * S, 0.020 * S],
      matShell,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    );
    legBeam.userData.partRole = 'base_leg';

    const legCap = makeMesh(`lamp_leg_cap_${i + 1}`, legCapGeo, matDarkMetal);
    legCap.position.set(tipX, L.legY, tipZ);
    animGroup.add(legCap);

    const casterGrp = makeGroup(`lamp_caster_${i + 1}`);
    casterGrp.position.set(tipX, 0, tipZ);
    casterGrp.rotation.y = ang;

    const fork = makeMesh(`lamp_caster_fork_${i + 1}`, forkGeo, matDarkMetal);
    fork.position.set(0, L.rCaster + 0.030 * S, 0);
    const wheel = makeMesh(`lamp_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI / 2;
    wheel.position.set(0, L.rCaster, 0);
    const cap = makeMesh(`lamp_caster_cap_${i + 1}`, wheelCapGeo, matSteel);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(0, L.rCaster, 0);
    const brake = makeMesh(`lamp_caster_brake_${i + 1}`, brakeGeo, matTrim);
    brake.position.set(0, L.rCaster + 0.028 * S, 0.032 * S);

    casterGrp.add(fork, wheel, cap, brake);
    animGroup.add(casterGrp);
  }
  wheelGeo.dispose(); wheelCapGeo.dispose(); legCapGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();

  // ---- 2. Telescoping Stainless Column & Integrated Console / Battery Module ----
  const lowerColGeo = makeLatheProfile([
    [0, L.hubTopY - 0.025 * S],
    [L.rColOuter, L.hubTopY - 0.025 * S],
    [L.rColOuter, L.colSplitY],
    [L.rColOuter * 0.90, L.colSplitY + 0.014 * S],
    [0, L.colSplitY + 0.014 * S]
  ], 16);
  const lowerCol = markNamedPart(makeMesh('lamp_column_lower', lowerColGeo, matShell));
  animGroup.add(lowerCol);
  lowerColGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.colSplitY - 0.018 * S],
    [L.rColOuter * 1.18, L.colSplitY - 0.014 * S],
    [L.rColOuter * 1.18, L.colSplitY + 0.026 * S],
    [L.rColInner * 1.24, L.colSplitY + 0.036 * S],
    [0, L.colSplitY + 0.036 * S]
  ], 16);
  const colCollar = makeMesh('lamp_column_collar', collarGeo, matDarkMetal);
  animGroup.add(colCollar);
  collarGeo.dispose();

  const upperColGeo = makeLatheProfile([
    [0, L.colSplitY - 0.02 * S],
    [L.rColInner, L.colSplitY - 0.02 * S],
    [L.rColInner, L.colTopY + 0.015 * S],
    [0, L.colTopY + 0.015 * S]
  ], 16);
  const upperCol = markNamedPart(makeMesh('lamp_column_upper', upperColGeo, matSteel));
  animGroup.add(upperCol);
  upperColGeo.dispose();

  // Ergonomic wrap-around push handle on column
  const pushHandleGeo = makeTaperedTube([
    [0, L.handleY, -L.rColOuter * 0.7],
    [0.14 * S, L.handleY + 0.01 * S, -0.10 * S],
    [0.14 * S, L.handleY + 0.01 * S, -0.19 * S],
    [0, L.handleY + 0.01 * S, -0.22 * S],
    [-0.14 * S, L.handleY + 0.01 * S, -0.19 * S],
    [-0.14 * S, L.handleY + 0.01 * S, -0.10 * S],
    [0, L.handleY, -L.rColOuter * 0.7]
  ], 0.014 * S, 24, 10);
  const pushHandle = markNamedPart(makeMesh('lamp_push_handle', pushHandleGeo, matSteel));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const handleClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.055 * S, 0.11 * S, 0.012 * S, 2, 2.5));
  const handleClamp = makeMesh('lamp_handle_clamp', handleClampGeo, matDarkMetal);
  handleClamp.position.set(0, L.handleY, -0.01 * S);
  animGroup.add(handleClamp);
  handleClampGeo.dispose();

  // Front Digital Control Console
  const consoleW = 0.21 * S;
  const consoleH = 0.15 * S;
  const consoleD = 0.075 * S;
  const consoleHost = markNamedPart(makeMesh(
    'lamp_control_console',
    makeRecessedPanel(consoleW, consoleH, consoleD, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matShell
  ));
  consoleHost.position.set(0, L.consoleY, L.rColOuter + consoleD * 0.42);
  animGroup.add(consoleHost);

  const screenPlate = makeMesh(
    'lamp_console_screen_plate',
    makeRoundedBox(consoleW - 0.044 * S, consoleH * 0.50, 0.012 * S, 0.003 * S, 1, 2.4),
    matDarkMetal
  );
  screenPlate.position.set(0, L.consoleY + consoleH * 0.15, L.rColOuter + consoleD * 0.74);
  animGroup.add(screenPlate);

  const matConsoleDecal = makeCanvasDecal('mat_lamp_console_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D4D73';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('160K LUX', 26, 62, w - 180);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('4300K · SURG', 26, 108, w - 180);
    for (let b = 0; b < 7; b++) {
      ctx2d.fillStyle = b < 5 ? '#00E5FF' : '#233B4D';
      ctx2d.fillRect(26 + b * 44, 146, 34, 42);
    }
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 122, 34, 88, 38);
    ctx2d.fillStyle = '#0B1724';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BAT 98%', w - 114, 61, 74);
  }, {
    width: 512,
    height: 224,
    roughness: 0.18,
    metalness: 0.10,
    transparent: false,
    dayEmissive: '#1D4D73',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('lamp_console_ui_decal', screenPlate, matConsoleDecal, [consoleW - 0.052 * S, consoleH * 0.45], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  for (const [bi, bx] of [[-0.052, -1], [0, 0], [0.052, 1]].entries()) {
    const btn = makeMesh(`lamp_console_btn_${bi + 1}`, btnGeo, bi === 1 ? matTrim : matSteel);
    btn.position.set(bx[0] * S, L.consoleY - consoleH * 0.25, L.rColOuter + consoleD * 0.84);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('lamp_console_status_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matStatusLed, false);
  statusLed.position.set(consoleW * 0.34, L.consoleY + consoleH * 0.36, L.rColOuter + consoleD * 0.88);
  animGroup.add(statusLed);

  // Rear Power & Backup Battery Module (Back-3/4 Detail)
  const batW = 0.20 * S;
  const batH = 0.28 * S;
  const batD = 0.13 * S;
  const batY = 0.44 * S;
  const batBox = markNamedPart(makeMesh(
    'lamp_battery_module',
    makeRecessedPanel(batW, batH, batD, 0.020 * S, 0.018 * S, 0.010 * S, { upAxis: '-z' }),
    matShell
  ));
  batBox.position.set(0, batY, -(L.rColOuter + batD * 0.38));
  animGroup.add(batBox);

  const louverGeo = makeRoundedBox(batW * 0.62, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let lv = 0; lv < 4; lv++) {
    const slat = makeMesh(`lamp_rear_louver_${lv + 1}`, louverGeo, matDarkMetal);
    slat.position.set(0, batY + 0.055 * S - lv * 0.028 * S, -(L.rColOuter + batD * 0.80));
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.055 * S, batY - 0.09 * S, -(L.rColOuter + batD * 0.78)],
    [0.085 * S, batY - 0.14 * S, -(L.rColOuter + batD * 0.92)],
    [0, batY - 0.17 * S, -(L.rColOuter + batD * 0.96)],
    [-0.085 * S, batY - 0.14 * S, -(L.rColOuter + batD * 0.92)],
    [-0.055 * S, batY - 0.09 * S, -(L.rColOuter + batD * 0.78)]
  ], 0.009 * S, 18, 8);
  const cordMesh = makeMesh('lamp_power_cord_loop', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_lamp_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#36414E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E2936';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MED-OR 160 LED', 20, 44, w - 40);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('24V DC · IP54 · CLASS I', 20, 82, w - 40);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.15, transparent: false });
  mountSurfaceDecal('lamp_rear_spec_plate', batBox, matRearPlateDecal, [0.13 * S, 0.055 * S], {
    face: '-z',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 3. Articulated Multi-Link Boom Arm & Hero 7-Pod Surgical Dome ----
  const armYawPivot = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', animGroup, [0, L.colTopY, 0], {
    role: 'boom_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-160, 160] }
  }));

  const swivelCapGeo = makeLatheProfile([
    [0, -0.015 * S],
    [L.rColInner * 1.48, -0.015 * S],
    [L.rColInner * 1.48, 0.048 * S],
    [L.rColInner * 1.25, 0.075 * S],
    [0, 0.075 * S]
  ], 16);
  const swivelCap = makeMesh('lamp_swivel_cap', swivelCapGeo, matShell);
  armYawPivot.add(swivelCap);
  swivelCapGeo.dispose();

  const shoulderBracket = makeMesh(
    'lamp_shoulder_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.125 * S, 0.014 * S, 2, 2.5)),
    matDarkMetal
  );
  shoulderBracket.position.set(0, 0.046 * S, 0.036 * S);
  armYawPivot.add(shoulderBracket);

  const armPitchPivot = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', armYawPivot, [0, 0.052 * S, 0.072 * S], {
    role: 'spring_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 45] },
    defaultOpenRatio: armTilt
  }));
  const armPitchOffset = makeOffsetGroup(armPitchPivot, 'arm_pitch_offset', { rot: [armTilt * 0.42, 0, 0] });

  const mainBoomStrut = makeStrutBetween(
    'lamp_main_boom_tube',
    [0, 0, 0],
    [0, L.armRiseY, L.armReachZ],
    [0.028 * S, 0.023 * S],
    matShell,
    { parent: armPitchOffset, embed: 0.020 * S, radialSeg: 12 }
  );
  markNamedPart(mainBoomStrut);

  makeStrutBetween(
    'lamp_spring_damper_cyl',
    [0, -0.036 * S, 0.045 * S],
    [0, L.armRiseY - 0.044 * S, L.armReachZ * 0.78],
    [0.016 * S, 0.011 * S],
    matDarkMetal,
    { parent: armPitchOffset, embed: 0.014 * S, radialSeg: 10 }
  );

  const armStripe = makeStrutBetween(
    'lamp_boom_accent_stripe',
    [0, 0.026 * S, 0.05 * S],
    [0, L.armRiseY + 0.022 * S, L.armReachZ - 0.05 * S],
    0.008 * S,
    matTrim,
    { parent: armPitchOffset, embed: 0.006 * S, radialSeg: 8 }
  );
  armStripe.userData.partRole = 'accent';

  const elbowHousingGeo = makeLatheProfile([
    [0, -0.040 * S],
    [0.036 * S, -0.040 * S],
    [0.040 * S, -0.028 * S],
    [0.040 * S, 0.028 * S],
    [0.036 * S, 0.040 * S],
    [0, 0.040 * S]
  ], 14);
  const elbowHousing = makeMesh('lamp_elbow_knuckle', elbowHousingGeo, matDarkMetal);
  elbowHousing.rotation.z = Math.PI / 2;
  elbowHousing.position.set(0, L.armRiseY, L.armReachZ);
  armPitchOffset.add(elbowHousing);
  elbowHousingGeo.dispose();

  // Articulated Main Surgical Lamp Head Gimbal
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', armPitchOffset, [0, L.armRiseY, L.armReachZ], {
    role: 'lamp_head_gimbal',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-55, 55], z: [-45, 45] },
    defaultOpenRatio: armTilt
  }));
  const headOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.32 - armTilt * 0.34, 0, 0] });

  const domeCenterY = -0.155 * S;
  const domeCenterZ = 0.255 * S;

  // Curved C-Yoke Suspension Arm
  const yokeGeo = makeTaperedTube([
    [0, 0, 0],
    [0, 0.025 * S, 0.095 * S],
    [0, 0.020 * S, 0.22 * S],
    [0, domeCenterY + L.domeH + 0.028 * S, domeCenterZ],
    [0, domeCenterY + L.domeH * 0.55, domeCenterZ]
  ], [0.020 * S, 0.018 * S, 0.018 * S, 0.020 * S, 0.022 * S], 20, 10);
  const yokeMesh = markNamedPart(makeMesh('lamp_head_yoke', yokeGeo, matSteel));
  headOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Main Sculpted Optical Dome
  const domeGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rDome * 0.88, -0.018 * S],
    [L.rDome, 0.008 * S],
    [L.rDome * 0.96, 0.044 * S],
    [L.rDome * 0.72, 0.078 * S],
    [L.rDome * 0.36, L.domeH],
    [0, L.domeH]
  ], 24);
  const domeMesh = markNamedPart(makeMesh('lamp_main_dome', domeGeo, matShell));
  domeMesh.position.set(0, domeCenterY, domeCenterZ);
  headOffset.add(domeMesh);
  domeGeo.dispose();

  // Top-Down Heat-Sink Fin Ribs (6 radial ribs on +Y dome surface)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, L.rDome * 0.42, 0.004 * S, 1, 2.5));
  for (let fi = 0; fi < 6; fi++) {
    const fAng = (fi * Math.PI * 2) / 6 + Math.PI / 6;
    const fin = makeMesh(`lamp_dome_fin_${fi + 1}`, finGeo, matTrim);
    fin.position.set(
      Math.sin(fAng) * L.rDome * 0.54,
      domeCenterY + L.domeH * 0.72,
      domeCenterZ + Math.cos(fAng) * L.rDome * 0.54
    );
    fin.rotation.y = fAng;
    fin.rotation.x = 0.24;
    headOffset.add(fin);
  }
  finGeo.dispose();

  // Top Center Badge Decal (Circular, fits cleanly on flat crown cap)
  const matTopBadge = makeCanvasDecal('mat_lamp_top_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3448';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OR-160', w * 0.5, h * 0.56, w * 0.76);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.20, clipCircle: true });
  mountSurfaceDecal('lamp_dome_top_badge', domeMesh, matTopBadge, [L.rDome * 0.58, L.rDome * 0.58], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: headOffset
  });

  // Perimeter Ergonomic Grab Rail around Dome Rim
  const railPts = [];
  for (let ri = 0; ri < 18; ri++) {
    const rAng = (ri * Math.PI * 2) / 18;
    railPts.push([
      Math.sin(rAng) * (L.rDome + 0.026 * S),
      domeCenterY + 0.018 * S,
      domeCenterZ + Math.cos(rAng) * (L.rDome + 0.026 * S)
    ]);
  }
  const grabRailGeo = makeTaperedTube(railPts, 0.011 * S, 24, 8, { closed: true });
  const grabRail = markNamedPart(makeMesh('lamp_dome_grab_rail', grabRailGeo, matTrim));
  headOffset.add(grabRail);
  grabRailGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const sAng = (si * Math.PI * 2) / 4 + Math.PI / 4;
    makeStrutBetween(
      `lamp_rail_standoff_${si + 1}`,
      [Math.sin(sAng) * (L.rDome - 0.012 * S), domeCenterY + 0.018 * S, domeCenterZ + Math.cos(sAng) * (L.rDome - 0.012 * S)],
      [Math.sin(sAng) * (L.rDome + 0.024 * S), domeCenterY + 0.018 * S, domeCenterZ + Math.cos(sAng) * (L.rDome + 0.024 * S)],
      0.008 * S,
      matSteel,
      { parent: headOffset, embed: 0.006 * S, radialSeg: 8 }
    );
  }

  // Underside Optical Bezel & 7-Pod LED Reflector Array
  const bezelGeo = makeLatheProfile([
    [0, -0.025 * S],
    [L.rDome * 0.86, -0.025 * S],
    [L.rDome * 0.89, -0.012 * S],
    [0, -0.012 * S]
  ], 22);
  const bezelMesh = makeMesh('lamp_optical_bezel', bezelGeo, matDarkMetal);
  bezelMesh.position.set(0, domeCenterY, domeCenterZ);
  headOffset.add(bezelMesh);
  bezelGeo.dispose();

  const podCupGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPod, -0.012 * S],
    [L.rPod * 1.06, 0.004 * S],
    [0, 0.004 * S]
  ], 12);
  const podLedGeo = makeLatheProfile([
    [0, -0.016 * S],
    [L.rPod * 0.78, -0.016 * S],
    [L.rPod * 0.82, -0.006 * S],
    [0, -0.006 * S]
  ], 12);
  const podOffsets = [[0, 0]];
  for (let pi = 0; pi < 6; pi++) {
    const pAng = (pi * Math.PI * 2) / 6;
    podOffsets.push([Math.sin(pAng) * L.rDome * 0.52, Math.cos(pAng) * L.rDome * 0.52]);
  }
  for (let pi = 0; pi < podOffsets.length; pi++) {
    const [px, pz] = podOffsets[pi];
    const cup = makeMesh(`lamp_led_cup_${pi + 1}`, podCupGeo, matSteel);
    cup.position.set(px, domeCenterY - 0.018 * S, domeCenterZ + pz);
    const led = makeMesh(`lamp_led_pod_${pi + 1}`, podLedGeo, matLedCore, false);
    led.position.set(px, domeCenterY - 0.018 * S, domeCenterZ + pz);
    headOffset.add(cup, led);
  }
  podCupGeo.dispose(); podLedGeo.dispose();

  // Protective Clear Optical Glass Lens
  const glassGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rDome * 0.80, -0.036 * S],
    [L.rDome * 0.83, -0.026 * S],
    [0, -0.026 * S]
  ], 22);
  const glassMesh = makeMesh('lamp_optical_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, domeCenterY, domeCenterZ);
  headOffset.add(glassMesh);
  glassGeo.dispose();

  // Central Sterile Positioning Handle
  const sterileHandleGeo = makeLatheProfile([
    [0, -0.145 * S],
    [0.015 * S, -0.140 * S],
    [0.020 * S, -0.110 * S],
    [0.016 * S, -0.068 * S],
    [0.022 * S, -0.042 * S],
    [0.028 * S, -0.016 * S],
    [0, -0.016 * S]
  ], 12);
  const sterileHandle = markNamedPart(makeMesh('lamp_sterile_handle', sterileHandleGeo, matTrim));
  sterileHandle.position.set(0, domeCenterY - 0.012 * S, domeCenterZ);
  headOffset.add(sterileHandle);
  sterileHandleGeo.dispose();

  // ---- 4. Optional Secondary Satellite Light Pod (Structure Knob) ----
  if (hasSecondaryPod) {
    const auxPivot = markNamedPart(mountPivotAtLocal('aux_arm_pivot', armYawPivot, [0.044 * S, 0.018 * S, 0.010 * S], {
      role: 'auxiliary_arm_swivel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-85, 85] },
      defaultOpenRatio: armTilt
    }));
    const auxOff = makeOffsetGroup(auxPivot, 'aux_arm_offset', { rot: [0, -0.18 + armTilt * 0.35, 0] });

    const auxBoomGeo = makeTaperedTube([
      [0, 0, 0],
      [L.auxReachX * 0.45, L.auxRiseY * 0.72, L.auxReachZ * 0.42],
      [L.auxReachX, L.auxRiseY, L.auxReachZ],
      [L.auxReachX, L.auxRiseY - 0.055 * S, L.auxReachZ]
    ], [0.016 * S, 0.014 * S, 0.013 * S, 0.015 * S], 18, 8);
    const auxBoom = markNamedPart(makeMesh('lamp_aux_boom', auxBoomGeo, matSteel));
    auxOff.add(auxBoom);
    auxBoomGeo.dispose();

    const auxDomeY = L.auxRiseY - 0.095 * S;
    const auxDomeGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rAuxDome * 0.88, -0.014 * S],
      [L.rAuxDome, 0.008 * S],
      [L.rAuxDome * 0.72, 0.052 * S],
      [L.rAuxDome * 0.32, 0.064 * S],
      [0, 0.064 * S]
    ], 18);
    const auxDome = markNamedPart(makeMesh('lamp_aux_dome', auxDomeGeo, matShell));
    auxDome.position.set(L.auxReachX, auxDomeY, L.auxReachZ);
    auxDome.rotation.set(0.24, 0, -0.22);
    auxOff.add(auxDome);
    auxDomeGeo.dispose();

    const auxTrimRingGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rAuxDome * 0.92, -0.018 * S],
      [L.rAuxDome * 0.96, -0.004 * S],
      [0, -0.004 * S]
    ], 18);
    const auxTrimRing = makeMesh('lamp_aux_bezel', auxTrimRingGeo, matTrim);
    auxTrimRing.position.copy(auxDome.position);
    auxTrimRing.rotation.copy(auxDome.rotation);
    auxOff.add(auxTrimRing);
    auxTrimRingGeo.dispose();

    const auxLedGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rAuxDome * 0.68, -0.022 * S],
      [L.rAuxDome * 0.72, -0.010 * S],
      [0, -0.010 * S]
    ], 16);
    const auxLed = makeMesh('lamp_aux_led_cluster', auxLedGeo, matLedCore, false);
    auxLed.position.copy(auxDome.position);
    auxLed.rotation.copy(auxDome.rotation);
    auxOff.add(auxLed);
    auxLedGeo.dispose();

    const auxHandleGeo = makeLatheProfile([
      [0, -0.088 * S],
      [0.012 * S, -0.084 * S],
      [0.015 * S, -0.042 * S],
      [0.020 * S, -0.014 * S],
      [0, -0.014 * S]
    ], 10);
    const auxHandle = makeMesh('lamp_aux_sterile_handle', auxHandleGeo, matTrim);
    auxHandle.position.copy(auxDome.position);
    auxHandle.rotation.copy(auxDome.rotation);
    auxOff.add(auxHandle);
    auxHandleGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('slot_1', animGroup, [0, L.consoleY - 0.16 * S, L.rColOuter + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('custom_sterile_handle', headOffset, [0, domeCenterY - 0.155 * S, domeCenterZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('custom_light_target', headOffset, [0, domeCenterY - 0.55 * S, domeCenterZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_lamp_base_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.colTopY * 0.5, 0],
    radius: L.rBase * 0.85,
    height: L.colTopY,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_lamp_main_head',
    type: 'box',
    parentNode: headOffset,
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