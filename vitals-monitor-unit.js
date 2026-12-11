// Asset: vitals_monitor_unit | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Persona: clinical_lab_pro
// Features: 5-star caster stand, ergonomic tray + sliding supply drawer, tilting 512px ECG monitor

export const meta = {
  id: 'vitals_monitor_unit',
  name: 'Vitals Monitor Unit',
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
  affordances: ['workstation_medical', 'openable_drawer', 'tilting_display', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'vitals', 'monitor', 'cart', 'ecg', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Ergonomic integrated utility tray surface for clipboards, pulse oximeters, or syringes',
    interior_socket: 'Inside sliding clinical supply drawer for spare probes, gel bottles, or cuffs',
    top_stack: 'Top of monitor housing handle bridge for status beacons or compact telemetry modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_mint', 'trauma_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.20,
      max: 1.55,
      step: 0.05
    },
    hasAccessoryBasket: {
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
      label: 'Clinical White Ward Monitor',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.38, hasAccessoryBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Rollstand',
      values: { colorway: 'icu_mint', accentColor: '', standHeight: 1.20, hasAccessoryBasket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall ICU Telemetry Station',
      values: { colorway: 'trauma_slate', accentColor: '', standHeight: 1.55, hasAccessoryBasket: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift ICU Alert',
      values: { colorway: 'trauma_slate', accentColor: '#00E5FF', standHeight: 1.40, hasAccessoryBasket: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Outpatient Unit',
      values: { colorway: 'icu_mint', accentColor: '#FF9E2C', standHeight: 1.30, hasAccessoryBasket: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_rolling_iv_stand',
    'clinical_crash_cart',
    'adjustable_hospital_bed',
    'medical_defibrillator_unit'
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

  const colorway = pick(options.colorway, ['clinical_white', 'icu_mint', 'trauma_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.20, 1.55, 1.38);
  const hasAccessoryBasket = options.hasAccessoryBasket !== undefined ? Boolean(options.hasAccessoryBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasAccessoryBasket, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { shell: '#EEF3F7', trim: '#2F6FD6', dark: '#363E4A', steel: '#B8C4D0', rubber: '#262B33', cuff: '#2B5B84', glow: '#00E5FF' },
    icu_mint:       { shell: '#E2F0EC', trim: '#2E8B78', dark: '#334047', steel: '#BCC8D2', rubber: '#272E35', cuff: '#3B6E68', glow: '#39FF88' },
    trauma_slate:   { shell: '#CFD6DF', trim: '#C93B4B', dark: '#2A303A', steel: '#A8B5C2', rubber: '#22262D', cuff: '#5C3840', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const rWheel = 0.036 * S;
  const rBaseArm = 0.285 * S;
  const hubY = 0.098 * S;
  const trayTopY = 0.78 * S;
  const trayW = 0.42 * S;
  const trayD = 0.34 * S;
  const trayThick = 0.032 * S;
  const drawerBayH = 0.125 * S;
  const drawerW = 0.33 * S;
  const drawerH = 0.095 * S;
  const drawerD = 0.25 * S;
  const drawerStroke = 0.19 * S;
  const monitorW = 0.44 * S;
  const monitorH = 0.31 * S;
  const monitorD = 0.155 * S;
  const monitorY = (standHeight - 0.19) * S;
  const columnTopY = monitorY - 0.015 * S;
  const basketY = 0.54 * S;

  const L = strictLayout({
    S, smooth, rWheel, rBaseArm, hubY, trayTopY, trayW, trayD, trayThick,
    drawerBayH, drawerW, drawerH, drawerD, drawerStroke,
    monitorW, monitorH, monitorD, monitorY, columnTopY, basketY
  });

  const matShell = makeMat('mat_vitals_shell', 'primary_surface', { color: pal.shell, roughness: 0.40, metalness: 0.04 });
  const matTrim = makeMat('mat_vitals_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
  const matDark = makeMat('mat_vitals_dark', 'metal_hardware', { color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86 });
  const matSteel = makeMat('mat_vitals_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matRubber = makeMat('mat_vitals_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matCuff = makeMat('mat_vitals_cuff', 'cloth_accent', { color: pal.cuff, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
  const matGlass = makeMat('mat_vitals_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false
  });
  const matBeacon = makeMat('mat_vitals_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_vitals_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A131C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#152738';
    ctx2d.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 36); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let gy = 36; gy < h - 24; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#132436';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#8AD8FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('BED 04  |  ADULT ICU  |  SINUS RHYTHM', 14, 23, w - 120);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.fillText('ONLINE', w - 92, 23, 80);

    const drawWave = (yBase, color, amp, fn) => {
      ctx2d.strokeStyle = color;
      ctx2d.lineWidth = 3.2;
      ctx2d.beginPath();
      for (let x = 16; x <= 338; x += 2) {
        const y = yBase + fn((x - 16) / 322) * amp;
        if (x === 16) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
    };

    drawWave(92, '#39FF88', 32, (t) => {
      const p = (t * 4.0) % 1.0;
      if (p > 0.35 && p < 0.42) return -0.18;
      if (p >= 0.45 && p < 0.48) return 0.25;
      if (p >= 0.48 && p < 0.52) return -1.0;
      if (p >= 0.52 && p < 0.56) return 0.35;
      if (p >= 0.64 && p < 0.76) return -0.26 * Math.sin(((p - 0.64) / 0.12) * Math.PI);
      return 0;
    });

    drawWave(176, '#00E5FF', 22, (t) => {
      const p = (t * 4.0) % 1.0;
      return -Math.sin(p * Math.PI) * (p < 0.45 ? 1.0 : 0.45);
    });

    drawWave(248, '#FFD166', 18, (t) => Math.sin(t * Math.PI * 5.0));

    ctx2d.strokeStyle = '#1E3850';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(352, 42); ctx2d.lineTo(352, h - 30); ctx2d.stroke();

    ctx2d.fillStyle = '#39FF88';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('HR (BPM)', 366, 62, 130);
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('72', 366, 108, 130);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('SpO2 (%)', 366, 144, 130);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('98', 366, 186, 130);

    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('NIBP (mmHg)', 366, 220, 130);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('118/76', 366, 254, 130);

    ctx2d.fillStyle = '#0F1D2B';
    ctx2d.fillRect(0, h - 26, w, 26);
    ctx2d.fillStyle = '#9BB8D0';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('ECG II   |   PLETH   |   RESP 16   |   TEMP 36.8 C', 14, h - 9, w - 28);
  }, {
    width: 512, height: 320, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.42,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.42,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vitals_shell) matByName.mat_vitals_shell.color.set(p.shell);
    if (matByName.mat_vitals_trim) matByName.mat_vitals_trim.color.set(p.trim);
    if (matByName.mat_vitals_dark) matByName.mat_vitals_dark.color.set(p.dark);
    if (matByName.mat_vitals_steel) matByName.mat_vitals_steel.color.set(p.steel);
    if (matByName.mat_vitals_cuff) matByName.mat_vitals_cuff.color.set(p.cuff);
    if (matByName.mat_vitals_beacon) {
      matByName.mat_vitals_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_vitals_beacon, gHex, 0.32);
      setNightEmissive(matByName.mat_vitals_beacon, gHex, 1.45);
    }
    if (matByName.mat_vitals_screen_decal) {
      setDayEmissive(matByName.mat_vitals_screen_decal, '#FFFFFF', 0.42);
      setNightEmissive(matByName.mat_vitals_screen_decal, '#FFFFFF', 1.10);
    }
  });

  // 1. 5-Star Rolling Caster Base
  const hubGeo = makeLatheProfile([
    [0, 0.058 * S], [0.068 * S, 0.062 * S], [0.074 * S, 0.088 * S],
    [0.064 * S, 0.132 * S], [0.044 * S, 0.146 * S], [0, 0.146 * S]
  ], 14);
  const baseHub = markNamedPart(makeMesh('vitals_base_hub', hubGeo, matDark));
  animGroup.add(baseHub);
  hubGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.84, -0.016 * S], [L.rWheel, -0.011 * S],
    [L.rWheel, 0.011 * S], [L.rWheel * 0.84, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const wheelCapGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.45, -0.018 * S], [L.rWheel * 0.45, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const casterHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.064 * S, 0.010 * S, 2, 2.5));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI / 5;
    const dx = Math.sin(ang);
    const dz = Math.cos(ang);
    const tipX = dx * L.rBaseArm;
    const tipZ = dz * L.rBaseArm;

    makeStrutBetween(
      `vitals_base_leg_${i + 1}`,
      [dx * 0.045 * S, L.hubY + 0.012 * S, dz * 0.045 * S],
      [tipX, L.rWheel * 2 + 0.014 * S, tipZ],
      [0.026 * S, 0.020 * S],
      matShell,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );

    const hood = makeMesh(`vitals_caster_hood_${i + 1}`, casterHoodGeo, matDark);
    hood.position.set(tipX, L.rWheel * 2 + 0.008 * S, tipZ);
    hood.rotation.y = ang;
    animGroup.add(hood);

    makeStrutBetween(
      `vitals_caster_stem_${i + 1}`,
      [tipX, L.rWheel, tipZ],
      [tipX, L.rWheel * 2 + 0.014 * S, tipZ],
      0.011 * S,
      matSteel,
      { parent: animGroup, embed: 0.006 * S, radialSeg: 8 }
    );

    const wheel = makeMesh(`vitals_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(tipX, L.rWheel, tipZ);
    wheel.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(wheel);

    const cap = makeMesh(`vitals_caster_cap_${i + 1}`, wheelCapGeo, matSteel);
    cap.position.set(tipX, L.rWheel, tipZ);
    cap.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(cap);
  }
  wheelGeo.dispose(); wheelCapGeo.dispose(); casterHoodGeo.dispose();

  // 2. Telescoping Stainless Column & Rear Cable Channel
  const colLowerTop = L.trayTopY + 0.04 * S;
  const colOuterGeo = makeLatheProfile([
    [0, L.hubY], [0.036 * S, L.hubY], [0.034 * S, colLowerTop], [0, colLowerTop]
  ], 14);
  const colOuter = markNamedPart(makeMesh('vitals_column_outer', colOuterGeo, matShell));
  animGroup.add(colOuter);
  colOuterGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, colLowerTop - 0.015 * S], [0.042 * S, colLowerTop - 0.015 * S],
    [0.044 * S, colLowerTop + 0.018 * S], [0.036 * S, colLowerTop + 0.036 * S], [0, colLowerTop + 0.036 * S]
  ], 14);
  const colCollar = makeMesh('vitals_column_collar', collarGeo, matDark);
  animGroup.add(colCollar);
  collarGeo.dispose();

  const colInnerGeo = makeLatheProfile([
    [0, colLowerTop], [0.025 * S, colLowerTop], [0.025 * S, L.columnTopY], [0, L.columnTopY]
  ], 14);
  const colInner = markNamedPart(makeMesh('vitals_column_inner', colInnerGeo, matSteel));
  animGroup.add(colInner);
  colInnerGeo.dispose();

  const rearSpine = makeMesh('vitals_rear_cable_channel', makeRoundedBox(0.034 * S, (L.columnTopY - L.hubY) * 0.76, 0.026 * S, 0.008 * S, 1, 2.6), matDark);
  rearSpine.position.set(0, L.hubY + (L.columnTopY - L.hubY) * 0.44, -0.036 * S);
  animGroup.add(rearSpine);

  const powerCordGeo = makeTaperedTube([
    [0.018 * S, L.columnTopY - 0.08 * S, -0.048 * S],
    [0.032 * S, L.trayTopY + 0.05 * S, -0.062 * S],
    [0.016 * S, L.basketY, -0.058 * S],
    [-0.012 * S, 0.24 * S, -0.054 * S]
  ], 0.0075 * S, 14, 8);
  const powerCord = makeMesh('vitals_rear_power_cord', powerCordGeo, matRubber);
  animGroup.add(powerCord);
  powerCordGeo.dispose();

  // 3. Ergonomic Worksurface Tray, Push Handle & Sliding Supply Drawer
  const trayCenterZ = 0.055 * S;
  const trayMesh = markNamedPart(makeMesh('vitals_worksurface_tray', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayThick, L.trayD, 0.012 * S, 2, L.smooth)), matShell));
  trayMesh.position.set(0, L.trayTopY - L.trayThick * 0.5, trayCenterZ);
  animGroup.add(trayMesh);

  const trayRim = makeMesh('vitals_tray_pad', makeRoundedBox(L.trayW - 0.05 * S, 0.007 * S, L.trayD - 0.06 * S, 0.004 * S, 1, 2.6), matTrim);
  trayRim.position.set(0, L.trayTopY + 0.003 * S, trayCenterZ - 0.005 * S);
  animGroup.add(trayRim);

  const pushHandleGeo = makeTaperedTube([
    [-L.trayW * 0.36, L.trayTopY - 0.014 * S, trayCenterZ + L.trayD * 0.45],
    [-L.trayW * 0.34, L.trayTopY - 0.010 * S, trayCenterZ + L.trayD * 0.5 + 0.062 * S],
    [L.trayW * 0.34, L.trayTopY - 0.010 * S, trayCenterZ + L.trayD * 0.5 + 0.062 * S],
    [L.trayW * 0.36, L.trayTopY - 0.014 * S, trayCenterZ + L.trayD * 0.45]
  ], 0.011 * S, 16, 8);
  const pushHandle = markNamedPart(makeMesh('vitals_push_handle', pushHandleGeo, matSteel));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const bayY = L.trayTopY - L.trayThick - L.drawerBayH * 0.5 + 0.006 * S;
  const bayW = L.drawerW + 0.044 * S;
  const bayD = L.drawerD + 0.036 * S;
  const drawerBay = markNamedPart(makeMesh('vitals_drawer_housing', makeRecessedPanel(bayW, L.drawerBayH, bayD, 0.020 * S, bayD * 0.84, 0.008 * S, { upAxis: '+z' }), matShell));
  drawerBay.position.set(0, bayY, trayCenterZ);
  animGroup.add(drawerBay);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, bayY, trayCenterZ + bayD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('vitals_supply_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('vitals_supply_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.008 * S, 2, L.smooth)), matTrim);
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('vitals_supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0, 0.025 * S);
  const probePouch = makeMesh('vitals_drawer_probe_pack', makeRoundedBox(0.12 * S, 0.032 * S, 0.095 * S, 0.008 * S, 1, 2.4), matCuff);
  probePouch.position.set(-0.055 * S, -0.018 * S, -L.drawerD * 0.48);
  probePouch.rotation.y = 0.14;
  drawerOff.add(drawerBox, drawerFace, drawerPull, probePouch);

  // 4. Optional Utility Basket, BP Cuff & Coiled Sensor Lead (Structure Knob)
  if (hasAccessoryBasket) {
    const basketZ = -0.115 * S;
    const basketMesh = markNamedPart(makeMesh('vitals_utility_basket', makeRecessedPanel(0.26 * S, 0.145 * S, 0.17 * S, 0.014 * S, 0.125 * S, 0.006 * S, { upAxis: '+y' }), matSteel));
    basketMesh.position.set(0, L.basketY, basketZ);
    animGroup.add(basketMesh);

    makeStrutBetween('vitals_basket_mount_l', [-0.032 * S, L.basketY + 0.025 * S, -0.015 * S], [-0.08 * S, L.basketY + 0.025 * S, basketZ + 0.07 * S], 0.011 * S, matDark, { parent: animGroup });
    makeStrutBetween('vitals_basket_mount_r', [0.032 * S, L.basketY + 0.025 * S, -0.015 * S], [0.08 * S, L.basketY + 0.025 * S, basketZ + 0.07 * S], 0.011 * S, matDark, { parent: animGroup });

    const bpCuff = markNamedPart(makeMesh('vitals_bp_cuff_roll', makeRoundedBox(0.135 * S, 0.072 * S, 0.085 * S, 0.026 * S, 2, 2.2), matCuff));
    bpCuff.position.set(-0.035 * S, L.basketY + 0.012 * S, basketZ);
    bpCuff.rotation.set(0.08, 0.22, -0.06);
    animGroup.add(bpCuff);

    const probeHolster = makeMesh('vitals_probe_holster', makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.026 * S, 0.095 * S], [0.020 * S, 0.095 * S], [0.017 * S, 0.014 * S], [0, 0.014 * S]
    ], 10), matDark);
    probeHolster.position.set(0.145 * S, L.basketY - 0.035 * S, basketZ + 0.02 * S);
    animGroup.add(probeHolster);

    const leadTubeGeo = makeTaperedTube([
      [0.145 * S, L.basketY + 0.055 * S, basketZ + 0.02 * S],
      [0.185 * S, L.trayTopY - 0.06 * S, 0.02 * S],
      [0.175 * S, L.monitorY - 0.14 * S, 0.06 * S],
      [0.125 * S, L.monitorY - 0.11 * S, 0.05 * S]
    ], 0.0065 * S, 16, 8);
    const sensorLead = makeMesh('vitals_sensor_lead_cable', leadTubeGeo, matTrim);
    animGroup.add(sensorLead);
    leadTubeGeo.dispose();
  }

  // 5. Articulated Tilting Vitals Monitor Head (Hinge Mechanism)
  const vesaYoke = markNamedPart(makeMesh('vitals_vesa_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.085 * S, 0.082 * S, 0.012 * S, 2, 2.5)), matDark));
  vesaYoke.position.set(0, L.columnTopY, 0);
  animGroup.add(vesaYoke);

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monitorY, 0.022 * S], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 20] },
    defaultOpenRatio: openAmount
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.08 - openAmount * 0.22, 0, 0] });

  const bodyZ = 0.058 * S;
  const monBody = markNamedPart(makeMesh('vitals_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(L.monitorW, L.monitorH, L.monitorD, 0.024 * S, 2, L.smooth)), matShell));
  monBody.position.set(0, 0, bodyZ);
  monitorOff.add(monBody);

  const screenW = L.monitorW * 0.72;
  const screenH = L.monitorH * 0.76;
  const bezelFrame = markNamedPart(makeMesh('vitals_screen_bezel', makeRecessedPanel(screenW + 0.028 * S, screenH + 0.028 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matDark));
  bezelFrame.position.set(-L.monitorW * 0.095, 0.006 * S, bodyZ + L.monitorD * 0.5 + 0.004 * S);
  monitorOff.add(bezelFrame);

  const screenBack = makeMesh('vitals_screen_backing', makeRoundedBox(screenW, screenH, 0.006 * S, 0.002 * S, 1, 2.6), matDark, false);
  screenBack.position.set(-L.monitorW * 0.095, 0.006 * S, bodyZ + L.monitorD * 0.5 + 0.006 * S);
  monitorOff.add(screenBack);

  mountSurfaceDecal('vitals_telemetry_display', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: monitorOff
  });

  const screenGlass = makeMesh('vitals_screen_glass', makeRoundedBox(screenW * 0.99, screenH * 0.99, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
  screenGlass.position.set(-L.monitorW * 0.095, 0.006 * S, bodyZ + L.monitorD * 0.5 + 0.016 * S);
  monitorOff.add(screenGlass);

  // Right-side tactile clinical controls (rotary encoder + buttons)
  const ctrlX = L.monitorW * 0.375;
  const ctrlZ = bodyZ + L.monitorD * 0.5 + 0.004 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const rotaryDial = markNamedPart(makeMesh('vitals_rotary_encoder', dialGeo, matTrim));
  rotaryDial.rotation.x = Math.PI * 0.5;
  rotaryDial.position.set(ctrlX, -0.055 * S, ctrlZ);
  monitorOff.add(rotaryDial);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.6));
  for (let b = 0; b < 4; b++) {
    const btnMat = b === 0 ? matBeacon : (b === 1 ? matTrim : matDark);
    const btn = makeMesh(`vitals_control_btn_${b + 1}`, btnGeo, btnMat, false);
    btn.position.set(ctrlX, 0.095 * S - b * 0.034 * S, ctrlZ + 0.004 * S);
    monitorOff.add(btn);
  }
  btnGeo.dispose();

  // Bottom sensor port bay (ECG / SpO2 / NIBP / TEMP)
  const jackGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.016 * S], [0, 0.016 * S]], 8);
  for (let j = 0; j < 4; j++) {
    const jack = makeMesh(`vitals_sensor_jack_${j + 1}`, jackGeo, j % 2 === 0 ? matTrim : matSteel);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(-0.13 * S + j * 0.048 * S, -L.monitorH * 0.42, bodyZ + L.monitorD * 0.5 - 0.002 * S);
    monitorOff.add(jack);
  }
  jackGeo.dispose();

  // Top carrying handle & 360-degree alarm status beacon
  const handleArchGeo = makeTaperedTube([
    [-L.monitorW * 0.28, L.monitorH * 0.47, bodyZ],
    [-L.monitorW * 0.25, L.monitorH * 0.5 + 0.056 * S, bodyZ],
    [L.monitorW * 0.25, L.monitorH * 0.5 + 0.056 * S, bodyZ],
    [L.monitorW * 0.28, L.monitorH * 0.47, bodyZ]
  ], 0.013 * S, 14, 8);
  const carryHandle = markNamedPart(makeMesh('vitals_carry_handle', handleArchGeo, matSteel));
  monitorOff.add(carryHandle);
  handleArchGeo.dispose();

  const alarmBeacon = markNamedPart(makeMesh('vitals_alarm_beacon', makeRoundedBox(0.115 * S, 0.022 * S, 0.036 * S, 0.009 * S, 2, 2.4), matBeacon, false));
  alarmBeacon.position.set(0, L.monitorH * 0.5 + 0.008 * S, bodyZ + 0.022 * S);
  monitorOff.add(alarmBeacon);

  // Rear housing detail (-Z): battery bay, louvered cooling vents & cord-wrap cleats
  const rearBattery = makeMesh('vitals_rear_battery_door', bakeConvexEdgeHighlight(makeRoundedBox(L.monitorW * 0.52, L.monitorH * 0.46, 0.020 * S, 0.008 * S, 1, 2.6)), matDark);
  rearBattery.position.set(-L.monitorW * 0.14, -0.02 * S, bodyZ - L.monitorD * 0.5 - 0.006 * S);
  monitorOff.add(rearBattery);

  const louverGeo = makeRoundedBox(L.monitorW * 0.28, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let v = 0; v < 5; v++) {
    const slat = makeMesh(`vitals_rear_vent_${v + 1}`, louverGeo, matDark);
    slat.position.set(L.monitorW * 0.24, 0.075 * S - v * 0.026 * S, bodyZ - L.monitorD * 0.5 - 0.004 * S);
    monitorOff.add(slat);
  }
  louverGeo.dispose();

  const cleatGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.032 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`vitals_rear_cord_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matRubber);
    cleat.position.set(sx * (L.monitorW * 0.34), -0.075 * S, bodyZ - L.monitorD * 0.5 - 0.012 * S);
    monitorOff.add(cleat);
  }
  cleatGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.trayTopY + 0.007 * S, trayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0.04 * S, -0.02 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', monitorOff, [0, L.monitorH * 0.5 + 0.068 * S, bodyZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_vitals_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monitorOff, {
    name: 'col_vitals_monitor',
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