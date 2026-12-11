// Asset: hospital_blood_pressure_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Mobile hospital NIBP vital-signs blood pressure monitor on 5-caster rolling stand
// Rig: hinge_mechanism (sliding cuff drawer + tilting monitor head) | Clinical Lab Pro vinyl_chibi

export const meta = {
  id: 'hospital_blood_pressure_monitor',
  name: 'Hospital Blood Pressure Monitor',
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
  affordances: ['workstation_medical', 'openable_drawer', 'tilting_display', 'surface_placement'],
  sceneTags: ['hospital', 'clinic', 'medical', 'monitor', 'blood_pressure', 'vital_signs', 'cart', 'clinical_lab'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top of ergonomic clinical instrument tray for charts, oximeters, or sanitizer',
    interior_socket: 'Inside sliding cuff accessory drawer for spare cuffs or alcohol swabs',
    top_stack: 'Top carry-handle crown of monitor head for status indicators or wireless modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'emergency_coral', 'pediatric_sky']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.08,
      max: 1.48,
      step: 0.05
    },
    hasStorageBasket: {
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
      label: 'Clinical Teal Monitor',
      values: { colorway: 'clinical_teal', accentColor: '', standHeight: 1.28, hasStorageBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bedside Stand',
      values: { colorway: 'pediatric_sky', accentColor: '', standHeight: 1.08, hasStorageBasket: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'ER Triage Tall Rig',
      values: { colorway: 'emergency_coral', accentColor: '', standHeight: 1.48, hasStorageBasket: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Ward Active',
      values: { colorway: 'clinical_teal', accentColor: '#00E5FF', standHeight: 1.32, hasStorageBasket: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Clinic Unit',
      values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', standHeight: 1.22, hasStorageBasket: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_patient_bed',
    'hospital_crash_cart',
    'hospital_ultrasound_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'emergency_coral', 'pediatric_sky'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.08, 1.48, 1.28);
  const hasStorageBasket = options.hasStorageBasket !== undefined ? Boolean(options.hasStorageBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasStorageBasket, openAmount, nightMode, scale: S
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
    clinical_teal:   { shell: '#EEF3F7', trim: '#2A9D8F', slate: '#26303C', cuff: '#2B5B84', metal: '#C4CFD9', led: '#00E5A0', rubber: '#2B3038' },
    emergency_coral: { shell: '#F4F2F0', trim: '#D94B4B', slate: '#292D36', cuff: '#3E4C5E', metal: '#BFC9D4', led: '#FF5A5F', rubber: '#262A32' },
    pediatric_sky:   { shell: '#F2F7FB', trim: '#3A86FF', slate: '#2D3A4B', cuff: '#3E7CB1', metal: '#CBD6E2', led: '#00D4FF', rubber: '#303844' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const ledHex = resolveHex(accentColor, pal.led);

  const headH = 0.25 * S;
  const headW = 0.30 * S;
  const headD = 0.165 * S;
  const totalH = standHeight * S;
  const headPivotY = totalH - headH * 0.92;
  const trayTopY = clamp(0.76 * S, 0.68 * S, Math.min(0.84 * S, headPivotY - 0.18 * S), 0.76 * S);

  const L = strictLayout({
    S,
    totalH,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45),
    rBaseSpan: 0.26 * S,
    rHub: 0.062 * S,
    rCaster: 0.032 * S,
    hubY: 0.092 * S,
    rMastLow: 0.025 * S,
    rMastHigh: 0.018 * S,
    collarY: Math.min(trayTopY - 0.16 * S, 0.56 * S),
    trayTopY,
    trayW: 0.32 * S,
    trayD: 0.25 * S,
    trayBodyH: 0.105 * S,
    drawerW: 0.24 * S,
    drawerH: 0.068 * S,
    drawerD: 0.19 * S,
    drawerStroke: 0.14 * S,
    headPivotY,
    headW,
    headH,
    headD,
    screenW: 0.215 * S,
    screenH: 0.132 * S,
    rCuff: 0.044 * S,
    rHose: 0.0055 * S,
    rDial: 0.016 * S,
    hasStorageBasket: hasStorageBasket ? 1 : 0
  });

  const matShell = makeMat('mat_bp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matTrim = makeMat('mat_bp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matSlate = makeMat('mat_bp_slate', 'secondary_trim', {
    color: pal.slate, roughness: 0.48, metalness: 0.10, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_bp_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_bp_dark_metal', 'metal_hardware', {
    color: '#46505C', roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_bp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCuff = makeMat('mat_bp_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bp_glass', 'glass_clear', {
    color: '#BCE8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matLed = makeMat('mat_bp_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_bp_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#142638';
    ctx2d.fillRect(0, 0, w, 48);
    ctx2d.fillStyle = '#7CE8D8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('NIBP MONITOR  ADULT', 18, 32, 310);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.fillText('BAT 98%', w - 135, 32, 120);

    ctx2d.strokeStyle = '#1F3A52';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, 58, w - 28, h - 72);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.60, 58);
    ctx2d.lineTo(w * 0.60, h - 98);
    ctx2d.moveTo(14, h - 98);
    ctx2d.lineTo(w - 14, h - 98);
    ctx2d.stroke();

    ctx2d.fillStyle = '#8FB2C9';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SYS / DIA  mmHg', 28, 88, 240);
    ctx2d.fillStyle = '#38F2A6';
    ctx2d.font = 'bold 76px monospace';
    ctx2d.fillText('118/76', 26, 174, 265);
    ctx2d.fillStyle = '#60C5F1';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MAP 90', 30, 212, 140);

    ctx2d.fillStyle = '#FDBA74';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PR  bpm', w * 0.63, 88, 150);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('72', w * 0.64, 168, 145);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SpO2 99%', w * 0.63, 212, 160);

    ctx2d.strokeStyle = '#00E5A0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const baseY = h - 48;
    for (let x = 24; x <= w - 24; x += 4) {
      const phase = ((x - 24) % 96) / 96;
      let dy = 0;
      if (phase > 0.18 && phase < 0.28) dy = -10 * Math.sin(((phase - 0.18) / 0.10) * Math.PI);
      else if (phase >= 0.34 && phase < 0.42) dy = -34 * Math.sin(((phase - 0.34) / 0.08) * Math.PI);
      else if (phase >= 0.42 && phase < 0.48) dy = 12 * Math.sin(((phase - 0.42) / 0.06) * Math.PI);
      else if (phase >= 0.56 && phase < 0.72) dy = -12 * Math.sin(((phase - 0.56) / 0.16) * Math.PI);
      if (x === 24) ctx2d.moveTo(x, baseY + dy);
      else ctx2d.lineTo(x, baseY + dy);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 320,
    transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
  });

  const matRearPlate = makeCanvasDecal('mat_bp_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLINIC-NIBP 4000', 18, 38, w - 36);
    ctx2d.font = '16px monospace';
    ctx2d.fillText('100-240V~ 50/60Hz IPX1', 18, 68, w - 36);
    ctx2d.fillText('CLASS II  TYPE BF', 18, 96, w - 36);
  }, { width: 256, height: 120, roughness: 0.38, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bp_shell) matByName.mat_bp_shell.color.set(p.shell);
    if (matByName.mat_bp_trim) matByName.mat_bp_trim.color.set(p.trim);
    if (matByName.mat_bp_slate) matByName.mat_bp_slate.color.set(p.slate);
    if (matByName.mat_bp_cuff) matByName.mat_bp_cuff.color.set(p.cuff);
    if (matByName.mat_bp_metal) matByName.mat_bp_metal.color.set(p.metal);
    if (matByName.mat_bp_rubber) matByName.mat_bp_rubber.color.set(p.rubber);
    if (matByName.mat_bp_led) {
      matByName.mat_bp_led.color.set(lHex);
      setDayEmissive(matByName.mat_bp_led, lHex, 0.32);
      setNightEmissive(matByName.mat_bp_led, lHex, 1.45);
    }
    if (matByName.mat_bp_screen_decal) {
      setDayEmissive(matByName.mat_bp_screen_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_bp_screen_decal, '#FFFFFF', 1.25);
    }
  });

  // 1. 5-Star Rolling Hospital Base & Twin Casters (y = 0 floor contact)
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.036 * S],
    [L.rHub * 0.85, L.hubY - 0.036 * S],
    [L.rHub, L.hubY - 0.015 * S],
    [L.rHub * 0.96, L.hubY + 0.028 * S],
    [L.rMastLow * 1.35, L.hubY + 0.056 * S],
    [0, L.hubY + 0.056 * S]
  ], 14);
  const baseHub = markNamedPart(makeMesh('stand_base_hub', hubGeo, matMetal));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCaster * 0.85, -0.014 * S],
    [L.rCaster, -0.008 * S],
    [L.rCaster, 0.008 * S],
    [L.rCaster * 0.85, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const brakeGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4);

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.2;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const tipX = cx * L.rBaseSpan;
    const tipZ = cz * L.rBaseSpan;

    makeStrutBetween(
      `stand_base_leg_${i + 1}`,
      [cx * (L.rHub * 0.72), L.hubY + 0.008 * S, cz * (L.rHub * 0.72)],
      [tipX, L.rCaster * 2.0 + 0.014 * S, tipZ],
      [0.022 * S, 0.016 * S],
      matMetal,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
    );

    const fork = makeMesh(`caster_fork_${i + 1}`, forkGeo, matDarkMetal);
    fork.position.set(tipX, L.rCaster + 0.024 * S, tipZ);
    fork.rotation.y = -ang;
    animGroup.add(fork);

    const wheel = makeMesh(`caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(tipX, L.rCaster, tipZ);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.rotation.y = -ang;
    animGroup.add(wheel);

    if (i < 2) {
      const brake = makeMesh(`caster_brake_${i + 1}`, brakeGeo, matTrim);
      brake.position.set(tipX + cx * 0.024 * S, L.rCaster + 0.034 * S, tipZ + cz * 0.024 * S);
      brake.rotation.y = -ang;
      animGroup.add(brake);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();
  brakeGeo.dispose();

  // 2. Telescopic Mast, Height Lock Collar & Upper Column
  const lowMastGeo = makeLatheProfile([
    [0, L.hubY + 0.02 * S],
    [L.rMastLow, L.hubY + 0.02 * S],
    [L.rMastLow, L.collarY + 0.02 * S],
    [0, L.collarY + 0.02 * S]
  ], 14);
  const lowMast = markNamedPart(makeMesh('stand_mast_lower', lowMastGeo, matShell));
  animGroup.add(lowMast);
  lowMastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.collarY - 0.025 * S],
    [L.rMastLow * 1.42, L.collarY - 0.025 * S],
    [L.rMastLow * 1.48, L.collarY],
    [L.rMastLow * 1.38, L.collarY + 0.034 * S],
    [L.rMastHigh * 1.25, L.collarY + 0.044 * S],
    [0, L.collarY + 0.044 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('stand_height_collar', collarGeo, matSlate));
  animGroup.add(lockCollar);
  collarGeo.dispose();

  const upMastGeo = makeLatheProfile([
    [0, L.collarY + 0.015 * S],
    [L.rMastHigh, L.collarY + 0.015 * S],
    [L.rMastHigh, L.headPivotY + 0.012 * S],
    [0, L.headPivotY + 0.012 * S]
  ], 14);
  const upMast = markNamedPart(makeMesh('stand_mast_upper', upMastGeo, matMetal));
  animGroup.add(upMast);
  upMastGeo.dispose();

  // 3. Ergonomic Clinical Tray Housing, Push Handle & Sliding Cuff Drawer
  const trayCenterY = L.trayTopY - L.trayBodyH * 0.5;
  const trayHousingGeo = makeRecessedPanel(L.trayW, L.trayBodyH, L.trayD, 0.024 * S, L.trayD * 0.80, 0.010 * S, { face: '+z' });
  const trayHousing = markNamedPart(makeMesh('clinical_tray_housing', trayHousingGeo, matShell));
  trayHousing.position.set(0, trayCenterY, 0.03 * S);
  animGroup.add(trayHousing);
  trayHousingGeo.dispose();

  const trayRimGeo = makeRecessedPanel(L.trayW + 0.016 * S, 0.022 * S, L.trayD + 0.016 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' });
  const trayRim = markNamedPart(makeMesh('clinical_tray_rim', trayRimGeo, matTrim));
  trayRim.position.set(0, L.trayTopY + 0.006 * S, 0.03 * S);
  animGroup.add(trayRim);
  trayRimGeo.dispose();

  const handlePts = [
    [-L.trayW * 0.44, trayCenterY + 0.02 * S, -L.trayD * 0.42 + 0.03 * S],
    [-L.trayW * 0.46, trayCenterY + 0.03 * S, -L.trayD * 0.50 - 0.045 * S],
    [0, trayCenterY + 0.032 * S, -L.trayD * 0.50 - 0.068 * S],
    [L.trayW * 0.46, trayCenterY + 0.03 * S, -L.trayD * 0.50 - 0.045 * S],
    [L.trayW * 0.44, trayCenterY + 0.02 * S, -L.trayD * 0.42 + 0.03 * S]
  ];
  const pushHandleGeo = makeTaperedTube(handlePts, 0.012 * S, 18, 10, { capEnds: true });
  const pushHandle = markNamedPart(makeMesh('stand_push_handle', pushHandleGeo, matDarkMetal));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cuff_pivot', animGroup, [0, trayCenterY - 0.004 * S, 0.03 * S + L.trayD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cuff_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.012 * S, 0.018 * S, 0.006 * S, 2, L.smooth));
  const drawerFront = makeMesh('cuff_drawer_front', drawerFrontGeo, matShell);
  drawerFront.position.set(0, 0, 0.006 * S);
  drawerFrontGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const drawerPull = makeMesh('cuff_drawer_pull', drawerPullGeo, matTrim);
  drawerPull.position.set(0, 0.004 * S, 0.022 * S);
  drawerPullGeo.dispose();

  const swabBox = makeMesh('drawer_swab_pack', makeRoundedBox(0.085 * S, 0.026 * S, 0.068 * S, 0.005 * S, 1, 2.4), matTrim);
  swabBox.position.set(-0.045 * S, -0.014 * S, -L.drawerD * 0.45);
  swabBox.rotation.y = 0.08;
  const sensorPad = makeMesh('drawer_spo2_clip', makeRoundedBox(0.056 * S, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.4), matSlate);
  sensorPad.position.set(0.052 * S, -0.016 * S, -L.drawerD * 0.52);
  sensorPad.rotation.y = -0.14;
  drawerOff.add(drawerBox, drawerFront, drawerPull, swabBox, sensorPad);

  // 4. Optional Lower Wire Storage Basket & Spare Pediatric Cuff (structure knob)
  if (hasStorageBasket) {
    const basketY = L.collarY + 0.055 * S;
    const basketZ = -0.095 * S;
    const basketW = 0.24 * S;
    const basketH = 0.14 * S;
    const basketD = 0.15 * S;

    const basketMount = makeMesh('basket_mast_clamp', makeRoundedBox(0.064 * S, 0.052 * S, 0.062 * S, 0.010 * S, 1, 2.5), matDarkMetal);
    basketMount.position.set(0, basketY, -0.012 * S);
    animGroup.add(basketMount);

    const basketBase = markNamedPart(makeMesh('wire_basket_base', makeRoundedBox(basketW, 0.012 * S, basketD, 0.005 * S, 1, 2.4), matMetal));
    basketBase.position.set(0, basketY - basketH * 0.5, basketZ);
    animGroup.add(basketBase);

    for (const [hIdx, hy] of [[1, basketY], [2, basketY + basketH * 0.48]]) {
      const hw = basketW * (hIdx === 2 ? 0.52 : 0.50);
      const hd = basketD * (hIdx === 2 ? 0.52 : 0.50);
      const hoopPts = [
        [-hw, hy, basketZ - hd],
        [hw, hy, basketZ - hd],
        [hw, hy, basketZ + hd],
        [-hw, hy, basketZ + hd]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, 0.0055 * S, 24, 8, { closed: true });
      animGroup.add(makeMesh(`wire_basket_hoop_${hIdx}`, hoopGeo, matMetal));
      hoopGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `wire_basket_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * basketW * 0.48, basketY - basketH * 0.5, basketZ + sz * basketD * 0.48],
          [sx * basketW * 0.52, basketY + basketH * 0.48, basketZ + sz * basketD * 0.52],
          0.005 * S,
          matMetal,
          { parent: animGroup, embed: 0.004 * S }
        );
      }
    }

    const spareCuffGeo = makeLatheProfile([
      [0, -0.042 * S],
      [0.038 * S, -0.042 * S],
      [0.042 * S, 0],
      [0.038 * S, 0.042 * S],
      [0, 0.042 * S]
    ], 12);
    const spareCuff = makeMesh('basket_spare_cuff', spareCuffGeo, matCuff);
    spareCuff.position.set(-0.042 * S, basketY - 0.015 * S, basketZ);
    spareCuff.rotation.set(0.18, 0.25, 0.12);
    animGroup.add(spareCuff);
    spareCuffGeo.dispose();
  }

  // 5. Side-Mounted Sculpted Blood Pressure Arm Cuff & Coiled Pneumatic Air Hose
  const cuffX = L.trayW * 0.5 + L.rCuff * 0.88;
  const cuffY = trayCenterY + 0.01 * S;
  const cuffZ = 0.04 * S;

  const holsterArm = makeMesh('cuff_holster_bracket', makeRoundedBox(0.048 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.4), matDarkMetal);
  holsterArm.position.set(L.trayW * 0.5 + 0.014 * S, cuffY + 0.02 * S, cuffZ);
  animGroup.add(holsterArm);

  const cuffBodyGeo = makeLatheProfile([
    [0, -0.065 * S],
    [L.rCuff * 0.94, -0.065 * S],
    [L.rCuff, -0.02 * S],
    [L.rCuff, 0.02 * S],
    [L.rCuff * 0.94, 0.065 * S],
    [0, 0.065 * S]
  ], 14);
  const cuffBody = markNamedPart(makeMesh('bp_arm_cuff', cuffBodyGeo, matCuff));
  cuffBody.position.set(cuffX, cuffY, cuffZ);
  cuffBody.rotation.z = -0.06;
  animGroup.add(cuffBody);
  cuffBodyGeo.dispose();

  const cuffStrapGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rCuff * 1.06, -0.024 * S],
    [L.rCuff * 1.06, 0.024 * S],
    [0, 0.024 * S]
  ], 14);
  const cuffStrap = makeMesh('bp_cuff_velcro_band', cuffStrapGeo, matSlate);
  cuffStrap.position.set(cuffX, cuffY + 0.006 * S, cuffZ);
  cuffStrap.rotation.z = -0.06;
  animGroup.add(cuffStrap);
  cuffStrapGeo.dispose();

  // Coiled pneumatic air hose from arm cuff up to monitor side port
  const hosePts = [];
  const hoseSteps = 22;
  const p0 = [cuffX, cuffY + 0.058 * S, cuffZ];
  const p1 = [L.headW * 0.5 + 0.018 * S, L.headPivotY + L.headH * 0.42, 0.02 * S];
  for (let i = 0; i <= hoseSteps; i++) {
    const t = i / hoseSteps;
    const env = Math.sin(t * Math.PI);
    const coilAng = t * Math.PI * 10;
    const x = p0[0] + (p1[0] - p0[0]) * t + Math.cos(coilAng) * 0.014 * S * env + 0.022 * S * env;
    const y = p0[1] + (p1[1] - p0[1]) * t - 0.04 * S * env;
    const z = p0[2] + (p1[2] - p0[2]) * t + Math.sin(coilAng) * 0.014 * S * env;
    hosePts.push([x, y, z]);
  }
  const hoseGeo = makeTaperedTube(hosePts, L.rHose, 36, 8, { capEnds: true });
  const airHose = markNamedPart(makeMesh('bp_pneumatic_hose', hoseGeo, matRubber));
  animGroup.add(airHose);
  hoseGeo.dispose();

  // 6. Tilting Hospital Blood Pressure Monitor Head (monitor_head_pivot)
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.072 * S, 0.012 * S, 2, 2.5));
  const tiltYoke = markNamedPart(makeMesh('monitor_tilt_yoke', yokeGeo, matDarkMetal));
  tiltYoke.position.set(0, L.headPivotY - 0.010 * S, 0);
  animGroup.add(tiltYoke);
  yokeGeo.dispose();

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_head_pivot', animGroup, [0, L.headPivotY, 0], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 20] },
    defaultOpenRatio: openAmount
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.08 - openAmount * 0.22, 0, 0] });

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.024 * S, 2, L.smooth, 0.94));
  const chassisMesh = markNamedPart(makeMesh('monitor_main_chassis', chassisGeo, matShell));
  chassisMesh.position.set(0, L.headH * 0.5 + 0.012 * S, 0);
  monitorOff.add(chassisMesh);
  chassisGeo.dispose();

  const topHandlePts = [
    [-L.headW * 0.30, L.headH + 0.004 * S, -0.01 * S],
    [-L.headW * 0.26, L.headH + 0.048 * S, -0.01 * S],
    [L.headW * 0.26, L.headH + 0.048 * S, -0.01 * S],
    [L.headW * 0.30, L.headH + 0.004 * S, -0.01 * S]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, 0.012 * S, 16, 10, { capEnds: true });
  const topHandle = markNamedPart(makeMesh('monitor_carry_handle', topHandleGeo, matTrim));
  monitorOff.add(topHandle);
  topHandleGeo.dispose();

  // Localized top alarm/status LED beacon (<= 10% accent rule)
  const ledBarGeo = makeRoundedBox(0.085 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('monitor_status_led', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.headH + 0.016 * S, L.headD * 0.30);
  monitorOff.add(ledBar);
  ledBarGeo.dispose();

  // Front Recessed Display Bezel, Vital-Signs Screen Decal & Protective Glass
  const bezelY = L.headH * 0.58 + 0.012 * S;
  const bezelZ = L.headD * 0.5 - 0.004 * S;
  const bezelGeo = makeRecessedPanel(L.screenW + 0.036 * S, L.screenH + 0.032 * S, 0.024 * S, 0.016 * S, 0.014 * S, 0.006 * S, { face: '+z' });
  const frontBezel = markNamedPart(makeMesh('monitor_screen_bezel', bezelGeo, matSlate));
  frontBezel.position.set(0, bezelY, bezelZ);
  monitorOff.add(frontBezel);
  bezelGeo.dispose();

  const screenPlate = makeMesh('monitor_screen_backplate', makeRoundedBox(L.screenW, L.screenH, 0.006 * S, 0.002 * S, 1, 2.4), matSlate, false);
  screenPlate.position.set(0, bezelY, bezelZ + 0.001 * S);
  monitorOff.add(screenPlate);

  mountSurfaceDecal('monitor_vital_screen', screenPlate, matScreenDecal, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: monitorOff
  });

  const screenGlass = makeMesh('monitor_screen_glass', makeRoundedBox(L.screenW + 0.004 * S, L.screenH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.4), matGlass, false);
  screenGlass.position.set(0, bezelY, bezelZ + 0.010 * S);
  monitorOff.add(screenGlass);

  // Front Control Bar: Start/Stop NIBP Button, Secondary Softkeys & Rotary Jog Dial
  const ctrlY = L.headH * 0.16 + 0.012 * S;
  const ctrlZ = L.headD * 0.5 + 0.006 * S;
  const startBtn = markNamedPart(makeMesh('monitor_btn_nibp_start', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.5)), matTrim));
  startBtn.position.set(-0.082 * S, ctrlY, ctrlZ);
  monitorOff.add(startBtn);

  const softBtnGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  for (const [bIdx, bx] of [[1, -0.032 * S], [2, 0.0], [3, 0.032 * S]]) {
    const btn = makeMesh(`monitor_softkey_${bIdx}`, softBtnGeo, matSlate);
    btn.position.set(bx, ctrlY, ctrlZ);
    monitorOff.add(btn);
  }
  softBtnGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.012 * S],
    [L.rDial * 0.84, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const jogDial = markNamedPart(makeMesh('monitor_jog_dial', dialGeo, matMetal));
  jogDial.rotation.x = Math.PI * 0.5;
  jogDial.position.set(0.088 * S, ctrlY, ctrlZ - 0.002 * S);
  monitorOff.add(jogDial);
  dialGeo.dispose();

  // Side Pneumatic Quick-Connect Port (+X) & Thermal Printer Slot (-X)
  const portGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.016 * S],
    [0.009 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const nibpPort = markNamedPart(makeMesh('monitor_nibp_port', portGeo, matMetal));
  nibpPort.rotation.z = -Math.PI * 0.5;
  nibpPort.position.set(L.headW * 0.5 - 0.004 * S, L.headH * 0.42, 0.02 * S);
  const spo2Port = makeMesh('monitor_spo2_port', portGeo, matTrim);
  spo2Port.rotation.z = -Math.PI * 0.5;
  spo2Port.position.set(L.headW * 0.5 - 0.004 * S, L.headH * 0.24, 0.02 * S);
  monitorOff.add(nibpPort, spo2Port);
  portGeo.dispose();

  const printerBay = makeMesh('monitor_printer_bay', makeRecessedPanel(0.018 * S, 0.082 * S, 0.068 * S, 0.010 * S, 0.010 * S, 0.004 * S, { face: '-x' }), matSlate);
  printerBay.position.set(-L.headW * 0.5 + 0.002 * S, L.headH * 0.46, 0.0);
  monitorOff.add(printerBay);

  // Back Face (-Z) Detail: Recessed Service Panel, Louvered Vents, AC Inlet & Spec Plate
  const rearPanelGeo = makeRecessedPanel(L.headW * 0.72, L.headH * 0.72, 0.018 * S, 0.014 * S, 0.010 * S, 0.005 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('monitor_rear_service_panel', rearPanelGeo, matSlate));
  rearPanel.position.set(0, L.headH * 0.5 + 0.012 * S, -L.headD * 0.5 + 0.002 * S);
  monitorOff.add(rearPanel);
  rearPanelGeo.dispose();

  const ventGeo = makeRoundedBox(L.headW * 0.44, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const slat = makeMesh(`monitor_rear_vent_${v + 1}`, ventGeo, matDarkMetal);
    slat.position.set(0, L.headH * 0.68 - v * 0.016 * S, -L.headD * 0.5 - 0.003 * S);
    monitorOff.add(slat);
  }
  ventGeo.dispose();

  const acInlet = makeMesh('monitor_ac_inlet', makeRoundedBox(0.036 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4), matRubber);
  acInlet.position.set(-0.068 * S, L.headH * 0.24 + 0.012 * S, -L.headD * 0.5 - 0.004 * S);
  monitorOff.add(acInlet);

  mountSurfaceDecal('monitor_rear_spec_plate', rearPanel, matRearPlate, [0.11 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0.025 * S, -0.044 * S],
    surfaceOffset: 0.0045 * S,
    parent: monitorOff
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.trayTopY + 0.008 * S, 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', monitorOff, [0, L.headH + 0.056 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bp_stand_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monitorOff, {
    name: 'col_bp_monitor_head',
    type: 'box',
    parentNode: monitorOff,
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