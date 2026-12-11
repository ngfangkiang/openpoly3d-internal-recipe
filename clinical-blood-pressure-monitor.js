// Asset: clinical_blood_pressure_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Rolling clinical digital blood pressure monitor station with telescoping stand, recessed cuff tray, sliding supply drawer, sculpted arm cuff, coiled air hose, and tilting LCD telemetry head.

export const meta = {
  id: 'clinical_blood_pressure_monitor',
  name: 'Clinical Blood Pressure Monitor',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_equipment', 'openable_drawer', 'tiltable_display', 'surface_placement'],
  sceneTags: ['hospital', 'clinic', 'medical', 'blood_pressure', 'sphygmomanometer', 'monitor', 'vital_signs'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Recessed upper cuff and instrument tray at ergonomic working height',
    interior_socket: 'Inside sliding clinical supply drawer for alcohol swabs, batteries, or small tools',
    top_stack: 'Top surface of monitor housing or printer pod for status beacons or small clip-on props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'hospital_teal', 'slate_icu']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.05,
      max: 1.40,
      step: 0.05
    },
    hasPrinterModule: {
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
      label: 'Clinical Ward Station',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.22, hasPrinterModule: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Triage Unit',
      values: { colorway: 'hospital_teal', accentColor: '', standHeight: 1.05, hasPrinterModule: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall ICU Telemetry Rig',
      values: { colorway: 'slate_icu', accentColor: '', standHeight: 1.40, hasPrinterModule: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift ICU Monitor',
      values: { colorway: 'slate_icu', accentColor: '#00E5FF', standHeight: 1.25, hasPrinterModule: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Outpatient Clinic Stand',
      values: { colorway: 'hospital_teal', accentColor: '#3FB950', standHeight: 1.15, hasPrinterModule: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'clinical_examination_bed',
    'medical_crash_cart',
    'digital_thermometer_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'hospital_teal', 'slate_icu'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.05, 1.40, 1.22);
  const hasPrinterModule = options.hasPrinterModule !== undefined ? Boolean(options.hasPrinterModule) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasPrinterModule, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F7', trim: '#CBD6E2', steel: '#C2CDD8', dark: '#39424E', cuff: '#2B5B84', rubber: '#2C3138', led: '#00E5FF', btnStart: '#2EA043' },
    hospital_teal:  { shell: '#E2F2F0', trim: '#6CB8B0', steel: '#BCC8D2', dark: '#2E3B42', cuff: '#235B63', rubber: '#262E32', led: '#3FB950', btnStart: '#2F81F7' },
    slate_icu:      { shell: '#46505E', trim: '#2E3642', steel: '#B4C0CC', dark: '#222730', cuff: '#26384E', rubber: '#1F2329', led: '#00E5FF', btnStart: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const rWheel = 0.028 * S;
  const hubY = rWheel * 2 + 0.036 * S;
  const trayY = 0.74 * S;
  const trayH = 0.056 * S;
  const trayW = 0.30 * S;
  const trayD = 0.22 * S;
  const trayZ = 0.065 * S;
  const drawerW = 0.24 * S;
  const drawerH = 0.068 * S;
  const drawerD = 0.175 * S;
  const drawerStroke = 0.14 * S;
  const headH = 0.23 * S;
  const headW = 0.275 * S;
  const headD = 0.135 * S;
  const headPivotY = standHeight * S - headH * 0.55;
  const printerH = 0.062 * S;

  const L = strictLayout({
    S,
    rWheel,
    baseRadius: 0.24 * S,
    hubY,
    rPoleLow: 0.022 * S,
    rPoleUp: 0.015 * S,
    trayY,
    trayH,
    trayW,
    trayD,
    trayZ,
    drawerW,
    drawerH,
    drawerD,
    drawerStroke,
    drawerY: trayY - trayH * 0.5 - drawerH * 0.5 - 0.008 * S,
    headW,
    headH,
    headD,
    headPivotY,
    headCenterY: headH * 0.44,
    printerH,
    cuffX: -trayW * 0.5 - 0.062 * S,
    cuffY: trayY + 0.005 * S,
    cuffZ: trayZ + 0.01 * S,
    rCuffIn: 0.038 * S,
    rCuffOut: 0.050 * S,
    cuffLen: 0.125 * S
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matShell = makeMat('mat_bp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_bp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_bp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_bp_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_bp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCuff = makeMat('mat_bp_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBtnStart = makeMat('mat_bp_btn_start', 'secondary_trim', {
    color: pal.btnStart, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_bp_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matPaper = makeMat('mat_bp_paper', 'secondary_trim', {
    color: '#F7F9FB', roughness: 0.88, metalness: 0.0
  });
  const matLed = makeMat('mat_bp_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_bp_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1926';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#12293D';
    ctx2d.fillRect(14, 14, w - 28, 56);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('VITAL-PRO NIBP', 28, 51, 270);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 132, 24, 102, 34);
    ctx2d.fillStyle = '#071510';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('READY', w - 116, 48, 86);

    ctx2d.strokeStyle = '#1E4360';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(14, 84, w - 28, 300);

    ctx2d.fillStyle = '#89B8D8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('SYS  mmHg', 32, 122, 160);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 96px monospace';
    ctx2d.fillText('118', 28, 212, 210);

    ctx2d.fillStyle = '#89B8D8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DIA  mmHg', 32, 260, 160);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.fillText('76', 28, 348, 175);

    ctx2d.fillStyle = '#153047';
    ctx2d.fillRect(280, 104, 200, 126);
    ctx2d.fillStyle = '#FF6B81';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PUL /min', 298, 138, 160);
    ctx2d.fillStyle = '#FFB3C1';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('68', 302, 210, 150);

    const barColors = ['#2EA043', '#56D364', '#D29922', '#F0883E', '#F85149'];
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(284 + i * 38, 254, 30, 16 + i * 8);
    }
    ctx2d.fillStyle = '#89B8D8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('WHO NORMAL', 284, 346, 190);

    ctx2d.fillStyle = '#12293D';
    ctx2d.fillRect(14, 398, w - 28, 96);
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(26, 452);
    ctx2d.lineTo(110, 452);
    ctx2d.lineTo(132, 416);
    ctx2d.lineTo(154, 476);
    ctx2d.lineTo(176, 444);
    ctx2d.lineTo(290, 444);
    ctx2d.lineTo(312, 412);
    ctx2d.lineTo(334, 474);
    ctx2d.lineTo(356, 448);
    ctx2d.lineTo(484, 448);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#6CE5FF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#6CE5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#6CE5FF', nightEmissiveIntensity: 0.95
  });

  const matCuffDecal = makeCanvasDecal('mat_bp_cuff_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B3E5C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('ARTERY  22-32cm', 24, 58, w - 48);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.fillRect(24, 78, w - 48, 12);
  }, { width: 256, height: 112, roughness: 0.78, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bp_shell) matByName.mat_bp_shell.color.set(p.shell);
    if (matByName.mat_bp_trim) matByName.mat_bp_trim.color.set(p.trim);
    if (matByName.mat_bp_steel) matByName.mat_bp_steel.color.set(p.steel);
    if (matByName.mat_bp_dark) matByName.mat_bp_dark.color.set(p.dark);
    if (matByName.mat_bp_cuff) matByName.mat_bp_cuff.color.set(p.cuff);
    if (matByName.mat_bp_rubber) matByName.mat_bp_rubber.color.set(p.rubber);
    if (matByName.mat_bp_btn_start) matByName.mat_bp_btn_start.color.set(p.btnStart);
    if (matByName.mat_bp_led) {
      matByName.mat_bp_led.color.set(lHex);
      setDayEmissive(matByName.mat_bp_led, lHex, 0.28);
      setNightEmissive(matByName.mat_bp_led, lHex, 1.45);
    }
    if (matByName.mat_bp_lcd_decal) {
      setDayEmissive(matByName.mat_bp_lcd_decal, '#6CE5FF', 0.35);
      setNightEmissive(matByName.mat_bp_lcd_decal, '#6CE5FF', 0.95);
    }
  });

  // 1. Five-Spoke Rolling Clinical Star Base
  const hubGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.018 * S], [0.054 * S, 0.056 * S], [0.036 * S, 0.072 * S], [0, 0.072 * S]
  ], 14);
  const baseHub = markNamedPart(makeMesh('bp_base_hub', hubGeo, matDark));
  baseHub.position.set(0, L.hubY - 0.032 * S, 0);
  animGroup.add(baseHub);
  hubGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.013 * S], [L.rWheel * 0.86, -0.013 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.86, 0.013 * S], [0, 0.013 * S]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.6));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
    const cx = Math.sin(ang) * L.baseRadius;
    const cz = Math.cos(ang) * L.baseRadius;
    const tipY = L.rWheel * 2 + 0.018 * S;

    makeStrutBetween(
      `bp_base_spoke_${i + 1}`,
      [0, L.hubY, 0],
      [cx, tipY, cz],
      [0.022 * S, 0.015 * S],
      matSteel,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );

    const fork = makeMesh(`bp_caster_fork_${i + 1}`, forkGeo, matDark);
    fork.position.set(cx, L.rWheel + 0.022 * S, cz);
    fork.rotation.y = ang;
    animGroup.add(fork);

    const wheel = makeMesh(`bp_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(cx, L.rWheel, cz);
    wheel.rotation.y = ang;
    animGroup.add(wheel);
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Central Telescoping Stainless Column & Air-Port Manifold
  const poleLowH = L.trayY - L.hubY + 0.06 * S;
  const poleLowGeo = makeLatheProfile([
    [0, 0], [L.rPoleLow, 0], [L.rPoleLow, poleLowH], [0, poleLowH]
  ], 14);
  const poleLow = markNamedPart(makeMesh('bp_column_lower', poleLowGeo, matSteel));
  poleLow.position.set(0, L.hubY - 0.01 * S, 0);
  animGroup.add(poleLow);
  poleLowGeo.dispose();

  const collarY = L.trayY + 0.038 * S;
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPoleLow + 0.011 * S, 0], [L.rPoleLow + 0.013 * S, 0.014 * S],
    [L.rPoleLow + 0.013 * S, 0.044 * S], [L.rPoleUp + 0.008 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  const collarMesh = markNamedPart(makeMesh('bp_height_collar', collarGeo, matDark));
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.018 * S], [0.017 * S, 0.022 * S], [0.017 * S, 0.034 * S], [0, 0.036 * S]
  ], 10);
  knobGeo.rotateZ(-Math.PI * 0.5);
  const collarKnob = makeMesh('bp_height_lock_knob', knobGeo, matRubber);
  collarKnob.position.set(L.rPoleLow + 0.008 * S, collarY + 0.028 * S, 0);
  animGroup.add(collarKnob);
  knobGeo.dispose();

  const poleUpH = L.headPivotY - collarY + 0.02 * S;
  const poleUpGeo = makeLatheProfile([
    [0, 0], [L.rPoleUp, 0], [L.rPoleUp, poleUpH], [0, poleUpH]
  ], 14);
  const poleUp = markNamedPart(makeMesh('bp_column_upper', poleUpGeo, matSteel));
  poleUp.position.set(0, collarY + 0.01 * S, 0);
  animGroup.add(poleUp);
  poleUpGeo.dispose();

  const manifoldY = L.headPivotY - 0.048 * S;
  const manifoldMesh = markNamedPart(makeMesh('bp_air_manifold', makeRoundedBox(0.064 * S, 0.052 * S, 0.058 * S, 0.010 * S, 2, smoothVal), matDark));
  manifoldMesh.position.set(0, manifoldY, 0);
  animGroup.add(manifoldMesh);

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0.008 * S, 0.024 * S], [0.008 * S, 0.034 * S], [0, 0.034 * S]
  ], 10);
  nozzleGeo.rotateZ(Math.PI * 0.5);
  const airNozzle = makeMesh('bp_air_port_nozzle', nozzleGeo, matSteel);
  airNozzle.position.set(-0.028 * S, manifoldY, 0.006 * S);
  animGroup.add(airNozzle);
  nozzleGeo.dispose();

  // 3. Ergonomic Recessed Instrument Tray & Sliding Supply Drawer
  const trayClamp = makeMesh('bp_tray_clamp', makeRoundedBox(0.072 * S, 0.054 * S, 0.072 * S, 0.012 * S, 2, 2.5), matDark);
  trayClamp.position.set(0, L.trayY - 0.006 * S, 0);
  animGroup.add(trayClamp);

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.68, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('bp_instrument_tray', trayGeo, matShell));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const drawerHousing = makeMesh('bp_drawer_housing', makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.016 * S, L.drawerD + 0.018 * S, 0.010 * S, 2, smoothVal), matTrim);
  drawerHousing.position.set(0, L.drawerY, L.trayZ - 0.006 * S);
  animGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.trayZ + L.drawerD * 0.5 - 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.008 * S, L.drawerH - 0.006 * S, L.drawerD - 0.008 * S, 0.012 * S, (L.drawerH - 0.006 * S) * 0.74, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('bp_supply_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh('bp_supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH + 0.004 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matShell);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('bp_supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0, 0.022 * S);
  drawerOff.add(drawerFront, drawerPull);

  const swabPackGeo = makeRoundedBox(0.048 * S, 0.018 * S, 0.056 * S, 0.004 * S, 1, 2.6);
  const swabPackA = makeMesh('bp_drawer_swab_a', swabPackGeo, matTrim);
  swabPackA.position.set(-0.048 * S, -0.008 * S, -L.drawerD * 0.48);
  const swabPackB = makeMesh('bp_drawer_swab_b', swabPackGeo, matCuff);
  swabPackB.position.set(0.036 * S, -0.008 * S, -L.drawerD * 0.44);
  swabPackB.rotation.y = 0.24;
  drawerOff.add(swabPackA, swabPackB);
  swabPackGeo.dispose();

  // 4. Sculpted Blood Pressure Arm Cuff, Side Cradle & Coiled Air Hose
  makeStrutBetween(
    'bp_cuff_cradle_arm',
    [-L.trayW * 0.5 + 0.012 * S, L.trayY - 0.006 * S, L.trayZ],
    [L.cuffX + 0.018 * S, L.cuffY + 0.016 * S, L.cuffZ],
    0.008 * S,
    matSteel,
    { parent: animGroup, embed: 0.012 * S }
  );

  const cradleHook = makeMesh('bp_cuff_cradle_hook', makeRoundedBox(0.024 * S, 0.048 * S, 0.044 * S, 0.006 * S, 1, 2.6), matDark);
  cradleHook.position.set(L.cuffX + L.rCuffOut * 0.72, L.cuffY + 0.016 * S, L.cuffZ);
  animGroup.add(cradleHook);

  const cuffGeo = makeLatheProfile([
    [L.rCuffIn, -L.cuffLen * 0.5],
    [L.rCuffOut, -L.cuffLen * 0.5],
    [L.rCuffOut, L.cuffLen * 0.5],
    [L.rCuffIn, L.cuffLen * 0.5],
    [L.rCuffIn, -L.cuffLen * 0.5]
  ], 18);
  const cuffMesh = markNamedPart(makeMesh('bp_arm_cuff', cuffGeo, matCuff));
  cuffMesh.position.set(L.cuffX, L.cuffY, L.cuffZ);
  cuffMesh.rotation.z = 0.14;
  animGroup.add(cuffMesh);
  cuffGeo.dispose();

  const strapGeo = makeLatheProfile([
    [L.rCuffOut - 0.002 * S, -0.022 * S],
    [L.rCuffOut + 0.006 * S, -0.022 * S],
    [L.rCuffOut + 0.006 * S, 0.022 * S],
    [L.rCuffOut - 0.002 * S, 0.022 * S],
    [L.rCuffOut - 0.002 * S, -0.022 * S]
  ], 16);
  const cuffStrap = makeMesh('bp_cuff_velcro_strap', strapGeo, matDark);
  cuffStrap.position.set(L.cuffX, L.cuffY, L.cuffZ);
  cuffStrap.rotation.z = 0.14;
  animGroup.add(cuffStrap);
  strapGeo.dispose();

  const dRing = makeMesh('bp_cuff_dring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 14), matSteel);
  dRing.position.set(L.cuffX - L.rCuffOut - 0.004 * S, L.cuffY + 0.008 * S, L.cuffZ + 0.018 * S);
  dRing.rotation.y = Math.PI * 0.35;
  animGroup.add(dRing);

  mountSurfaceDecal('bp_cuff_label', cuffMesh, matCuffDecal, [0.062 * S, 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const cuffNipplePos = [L.cuffX + 0.006 * S, L.cuffY + L.cuffLen * 0.44, L.cuffZ - 0.012 * S];
  const cuffNipple = makeMesh('bp_cuff_inlet_nipple', makeRoundedBox(0.016 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4), matRubber);
  cuffNipple.position.set(cuffNipplePos[0], cuffNipplePos[1], cuffNipplePos[2]);
  animGroup.add(cuffNipple);

  const hosePts = [];
  const pStart = [-0.054 * S, manifoldY, 0.006 * S];
  const pEnd = [cuffNipplePos[0], cuffNipplePos[1] + 0.004 * S, cuffNipplePos[2]];
  const hoseSteps = 28;
  for (let i = 0; i <= hoseSteps; i++) {
    const t = i / hoseSteps;
    const bx = pStart[0] + (pEnd[0] - pStart[0]) * t - Math.sin(t * Math.PI) * 0.055 * S;
    const by = pStart[1] + (pEnd[1] - pStart[1]) * t - Math.sin(t * Math.PI) * 0.045 * S;
    const bz = pStart[2] + (pEnd[2] - pStart[2]) * t + Math.sin(t * Math.PI) * 0.025 * S;
    const env = Math.sin(t * Math.PI);
    const coilAng = t * Math.PI * 2 * 6.5;
    const rCoil = 0.012 * S * env;
    hosePts.push([bx + Math.cos(coilAng) * rCoil, by, bz + Math.sin(coilAng) * rCoil]);
  }
  const hoseGeo = makeTaperedTube(hosePts, 0.0055 * S, { tubularSeg: 36, radialSeg: 8 });
  const hoseMesh = markNamedPart(makeMesh('bp_coiled_air_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 5. Tilting Hero Digital Blood Pressure Monitor Head
  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 18] },
    defaultOpenRatio: openAmount
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.20 - openAmount * 0.16, 0, 0] });

  const tiltYoke = makeMesh('bp_tilt_yoke', makeRoundedBox(0.072 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.5), matDark);
  tiltYoke.position.set(0, 0.006 * S, 0);
  monitorOff.add(tiltYoke);

  const headHousing = markNamedPart(makeMesh('bp_monitor_housing', makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, smoothVal), matShell));
  headHousing.position.set(0, L.headCenterY, 0);
  monitorOff.add(headHousing);

  const bezelW = L.headW * 0.84;
  const bezelH = L.headH * 0.60;
  const bezelY = L.headCenterY + L.headH * 0.11;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.020 * S, 0.013 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('bp_front_bezel', bezelGeo, matDark));
  frontBezel.position.set(0, bezelY, L.headD * 0.5 + 0.004 * S);
  monitorOff.add(frontBezel);
  bezelGeo.dispose();

  const screenW = bezelW - 0.032 * S;
  const screenH = bezelH - 0.032 * S;
  const lcdBack = makeMesh('bp_lcd_panel', makeRoundedBox(screenW, screenH, 0.006 * S, 0.002 * S, 1, 2.4), matDark, false);
  lcdBack.position.set(0, bezelY, L.headD * 0.5 + 0.004 * S);
  monitorOff.add(lcdBack);

  mountSurfaceDecal('bp_lcd_screen_decal', lcdBack, matLcdDecal, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0042 * S,
    parent: monitorOff
  });

  const screenGlass = makeMesh('bp_screen_glass', makeRoundedBox(screenW * 1.01, screenH * 1.01, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, bezelY, L.headD * 0.5 + 0.014 * S);
  monitorOff.add(screenGlass);

  // Tactile Front Control Deck
  const btnRowY = L.headCenterY - L.headH * 0.32;
  const btnZ = L.headD * 0.5 + 0.008 * S;
  const startRing = makeMesh('bp_start_led_ring', makeRoundedBox(0.068 * S, 0.036 * S, 0.010 * S, 0.008 * S, 1, 2.5), matLed, false);
  startRing.position.set(0.062 * S, btnRowY, btnZ - 0.003 * S);
  const startBtn = markNamedPart(makeMesh('bp_start_button', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.016 * S, 0.006 * S, 1, 2.5)), matBtnStart));
  startBtn.position.set(0.062 * S, btnRowY, btnZ + 0.003 * S);
  monitorOff.add(startRing, startBtn);

  const fnBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5));
  for (let b = 0; b < 3; b++) {
    const fnBtn = makeMesh(`bp_fn_button_${b + 1}`, fnBtnGeo, matTrim);
    fnBtn.position.set(-0.088 * S + b * 0.042 * S, btnRowY, btnZ + 0.002 * S);
    monitorOff.add(fnBtn);
  }
  fnBtnGeo.dispose();

  const statusLed = makeMesh('bp_status_led_bar', makeRoundedBox(0.095 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.4), matLed, false);
  statusLed.position.set(0, L.headCenterY + L.headH * 0.45, L.headD * 0.5 + 0.002 * S);
  monitorOff.add(statusLed);

  // Rear Service Panel, Cooling Louvers & Carry Handle (Back 3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.headW * 0.68, L.headH * 0.52, 0.016 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('bp_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.headCenterY - 0.012 * S, -L.headD * 0.5 - 0.002 * S);
  monitorOff.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.headW * 0.42, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`bp_rear_louver_${lv + 1}`, louverGeo, matDark);
    louver.position.set(0, L.headCenterY + 0.018 * S - lv * 0.016 * S, -L.headD * 0.5 - 0.006 * S);
    monitorOff.add(louver);
  }
  louverGeo.dispose();

  const handlePts = [
    [-0.072 * S, L.headCenterY + L.headH * 0.34, -L.headD * 0.5 + 0.012 * S],
    [-0.068 * S, L.headCenterY + L.headH * 0.44, -L.headD * 0.5 - 0.036 * S],
    [0, L.headCenterY + L.headH * 0.46, -L.headD * 0.5 - 0.044 * S],
    [0.068 * S, L.headCenterY + L.headH * 0.44, -L.headD * 0.5 - 0.036 * S],
    [0.072 * S, L.headCenterY + L.headH * 0.34, -L.headD * 0.5 + 0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.009 * S, { tubularSeg: 16, radialSeg: 8 });
  const carryHandle = markNamedPart(makeMesh('bp_rear_carry_handle', handleGeo, matRubber));
  monitorOff.add(carryHandle);
  handleGeo.dispose();

  // 6. Optional Structure Module: Top Thermal Printer & Side SpO2 Probe Dock
  if (hasPrinterModule) {
    const printerY = L.headCenterY + L.headH * 0.5 + L.printerH * 0.5 - 0.010 * S;
    const printerPod = markNamedPart(makeMesh('bp_thermal_printer_pod', makeRoundedBox(L.headW * 0.62, L.printerH, L.headD * 0.72, 0.014 * S, 2, smoothVal), matTrim));
    printerPod.position.set(0, printerY, -0.006 * S);
    monitorOff.add(printerPod);

    const slotBezel = makeMesh('bp_printer_slot_bezel', makeRoundedBox(L.headW * 0.36, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4), matDark);
    slotBezel.position.set(0, printerY + L.printerH * 0.48, 0.012 * S);
    monitorOff.add(slotBezel);

    const paperPts = [
      [0, printerY + L.printerH * 0.44, 0.012 * S],
      [0, printerY + L.printerH * 0.88, 0.018 * S],
      [0, printerY + L.printerH * 1.18, 0.038 * S],
      [0, printerY + L.printerH * 1.24, 0.064 * S]
    ];
    const paperGeo = makeTaperedTube(paperPts, 0.032 * S, {
      tubularSeg: 12, radialSeg: 4, profile: 'ribbon', aspect: 0.08, normalHint: [0, 0, 1]
    });
    const receiptMesh = markNamedPart(makeMesh('bp_printer_receipt_strip', paperGeo, matPaper));
    monitorOff.add(receiptMesh);
    paperGeo.dispose();

    const spo2X = L.trayW * 0.5 + 0.022 * S;
    const spo2Dock = makeMesh('bp_spo2_probe_dock', makeRoundedBox(0.038 * S, 0.048 * S, 0.042 * S, 0.008 * S, 1, 2.5), matDark);
    spo2Dock.position.set(spo2X, L.trayY + 0.008 * S, L.trayZ);
    const spo2Clip = markNamedPart(makeMesh('bp_spo2_finger_clip', makeRoundedBox(0.026 * S, 0.056 * S, 0.032 * S, 0.008 * S, 2, 2.4), matShell));
    spo2Clip.position.set(spo2X + 0.004 * S, L.trayY + 0.042 * S, L.trayZ);
    const spo2Led = makeMesh('bp_spo2_status_dot', new THREE.SphereGeometry(0.006 * S, 8, 6), matLed, false);
    spo2Led.position.set(spo2X + 0.016 * S, L.trayY + 0.046 * S, L.trayZ + 0.010 * S);
    animGroup.add(spo2Dock, spo2Clip, spo2Led);

    const spo2CordGeo = makeTaperedTube([
      [0.026 * S, manifoldY, 0.004 * S],
      [spo2X + 0.024 * S, (manifoldY + L.trayY) * 0.52, L.trayZ - 0.02 * S],
      [spo2X + 0.004 * S, L.trayY + 0.026 * S, L.trayZ - 0.006 * S]
    ], 0.004 * S, { tubularSeg: 18, radialSeg: 6 });
    const spo2Cord = makeMesh('bp_spo2_sensor_cord', spo2CordGeo, matRubber);
    animGroup.add(spo2Cord);
    spo2CordGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.trayY + L.trayH * 0.5, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.005 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', monitorOff, [0, L.headCenterY + L.headH * 0.5 + (hasPrinterModule ? L.printerH - 0.010 * S : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_bp_monitor_main',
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