// Asset: hospital_heart_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Vital-Signs ECG Monitor Cart · Clinical Lab Pro · Hinge + Prismatic Slide Rig

export const meta = {
  id: 'hospital_heart_monitor',
  name: 'Hospital Heart Monitor',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'tilting_display', 'medical_telemetry'],
  sceneTags: ['hospital', 'clinic', 'medical', 'monitor', 'ecg', 'heart', 'workstation', 'cart'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Clinical work tray center for charts, stethoscope, or small instruments',
    interior_socket: 'Inside sliding supply drawer for spare electrodes or medical pickups',
    top_stack: 'Top crown of monitor housing for status VFX or auxiliary sensor module'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_cobalt', 'pediatric_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monitorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.50,
      step: 0.02
    },
    hasAccessoryKit: {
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
      label: 'Clinical ECG Cart',
      values: { colorway: 'clinical_white', accentColor: '', monitorWidth: 0.42, hasAccessoryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Stand',
      values: { colorway: 'pediatric_mint', accentColor: '', monitorWidth: 0.36, hasAccessoryKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide ICU Telemetry Cart',
      values: { colorway: 'icu_cobalt', accentColor: '', monitorWidth: 0.50, hasAccessoryKit: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Active Monitor',
      values: { colorway: 'icu_cobalt', accentColor: '#00E5FF', monitorWidth: 0.44, hasAccessoryKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Bedside Unit',
      values: { colorway: 'clinical_white', accentColor: '#FF3B6B', monitorWidth: 0.48, hasAccessoryKit: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'clinical_examination_bed',
    'medical_crash_cart',
    'hospital_bedside_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_cobalt', 'pediatric_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monitorWidth = clamp(options.monitorWidth, 0.36, 0.50, 0.42);
  const hasAccessoryKit = options.hasAccessoryKit !== undefined ? Boolean(options.hasAccessoryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, monitorWidth, hasAccessoryKit, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#EEF3F7', trim: '#2B7A9E', steel: '#C2CDD6', dark: '#363E47', rubber: '#262B32', beacon: '#2BFF88', cableA: '#2F6FD6', cableB: '#E04F5F' },
    icu_cobalt:     { shell: '#DCE5EE', trim: '#1F4E8C', steel: '#B6C2CE', dark: '#29313B', rubber: '#20252C', beacon: '#00E5FF', cableA: '#00B4D8', cableB: '#FF9E2C' },
    pediatric_mint: { shell: '#EDF6F3', trim: '#38A386', steel: '#C5D1D8', dark: '#39464A', rubber: '#2A3236', beacon: '#3CE68A', cableA: '#3B9EBF', cableB: '#F26B8A' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rCaster = 0.042 * S;
  const baseY = 0.115 * S;
  const mastZ = -0.095 * S;
  const trayY = 0.78 * S;
  const trayThick = 0.042 * S;
  const trayW = 0.50 * S;
  const trayD = 0.42 * S;
  const drawerW = 0.38 * S;
  const drawerH = 0.098 * S;
  const drawerD = 0.34 * S;
  const drawerStroke = 0.24 * S;
  const drawerCenterY = trayY - trayThick * 0.5 - drawerH * 0.5 - 0.012 * S;
  const monPivotY = 1.24 * S;
  const monW = monitorWidth * S;
  const monH = 0.31 * S;
  const monD = 0.145 * S;
  const bezelW = monW - 0.032 * S;
  const bezelH = monH - 0.072 * S;
  const screenW = bezelW - 0.036 * S;
  const screenH = bezelH - 0.036 * S;

  const L = strictLayout({
    S, rCaster, casterWheelW: 0.026 * S, baseY, baseHalfW: 0.27 * S, baseHalfD: 0.27 * S,
    mastZ, mastW: 0.068 * S, mastD: 0.062 * S,
    trayY, trayThick, trayW, trayD, trayZ: 0.03 * S,
    drawerW, drawerH, drawerD, drawerStroke, drawerCenterY,
    monPivotY, monW, monH, monD, bezelW, bezelH, screenW, screenH,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matShell = makeMat('mat_monitor_shell', 'primary_surface', { color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'none' });
  const matTrim = makeMat('mat_monitor_trim', 'secondary_trim', { color: pal.trim, roughness: 0.46, metalness: 0.06 });
  const matSteel = makeMat('mat_monitor_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
  const matDark = makeMat('mat_monitor_dark', 'metal_hardware', { color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80 });
  const matRubber = makeMat('mat_monitor_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matCableA = makeMat('mat_cable_a', 'cloth_accent', { color: pal.cableA, roughness: 0.62, metalness: 0.02 });
  const matCableB = makeMat('mat_cable_b', 'cloth_accent', { color: pal.cableB, roughness: 0.62, metalness: 0.02 });
  const matGlass = makeMat('mat_screen_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.22,
    depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_alarm_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_power_led', 'emissive_core', {
    color: '#2BFF88', roughness: 0.12, metalness: 0.05,
    emissive: '#2BFF88', emissiveIntensity: nightMode ? 1.40 : 0.55,
    dayEmissive: '#2BFF88', dayEmissiveIntensity: 0.55,
    nightEmissive: '#2BFF88', nightEmissiveIntensity: 1.40
  });

  const matScreenDecal = makeCanvasDecal('mat_ecg_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#07141C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 180, 216, 0.14)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w * 0.68; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 38); ctx2d.lineTo(x, h - 18); ctx2d.stroke();
    }
    for (let y = 38; y < h - 18; y += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(14, y); ctx2d.lineTo(w * 0.68, y); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#0E2838';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('ICU-04  ADULT  SINUS', 16, 22, w * 0.58);
    ctx2d.fillStyle = '#2BFF88';
    ctx2d.fillText('HR OK', w - 92, 22, 80);

    // Lead II ECG waveform (green)
    ctx2d.strokeStyle = '#2BFF88';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    const ecgY = 92;
    for (let x = 16; x < w * 0.66; x += 2) {
      const p = ((x - 16) % 108) / 108;
      let dy = 0;
      if (p > 0.14 && p < 0.22) dy = -7 * Math.sin(((p - 0.14) / 0.08) * Math.PI);
      else if (p >= 0.28 && p < 0.31) dy = 9;
      else if (p >= 0.31 && p < 0.35) dy = -42 * Math.sin(((p - 0.31) / 0.04) * Math.PI);
      else if (p >= 0.35 && p < 0.38) dy = 14;
      else if (p >= 0.48 && p < 0.62) dy = -12 * Math.sin(((p - 0.48) / 0.14) * Math.PI);
      if (x === 16) ctx2d.moveTo(x, ecgY + dy);
      else ctx2d.lineTo(x, ecgY + dy);
    }
    ctx2d.stroke();

    // SpO2 Plethysmograph (cyan)
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    const spoY = 176;
    for (let x = 16; x < w * 0.66; x += 2) {
      const p = ((x - 16) % 90) / 90;
      const dy = -22 * Math.pow(Math.sin(p * Math.PI), 2) - (p > 0.48 && p < 0.72 ? 6 * Math.sin(((p - 0.48) / 0.24) * Math.PI) : 0);
      if (x === 16) ctx2d.moveTo(x, spoY + dy);
      else ctx2d.lineTo(x, spoY + dy);
    }
    ctx2d.stroke();

    // Respiration wave (amber)
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    const respY = 252;
    for (let x = 16; x < w * 0.66; x += 2) {
      const dy = Math.sin((x - 16) * 0.045) * 14;
      if (x === 16) ctx2d.moveTo(x, respY + dy);
      else ctx2d.lineTo(x, respY + dy);
    }
    ctx2d.stroke();

    // Right numeric telemetry column
    const rx = Math.round(w * 0.69);
    const rw = w - rx - 12;
    ctx2d.strokeStyle = '#193B4E';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(rx - 8, 38); ctx2d.lineTo(rx - 8, h - 12); ctx2d.stroke();

    ctx2d.fillStyle = '#2BFF88';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('ECG  BPM', rx, 58, rw);
    ctx2d.font = 'bold 50px monospace';
    ctx2d.fillText('72', rx, 108, rw);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('SpO2  %', rx, 146, rw);
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText('98', rx, 190, rw);

    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('NIBP mmHg', rx, 226, rw);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('118/76', rx, 258, rw);

    ctx2d.fillStyle = '#B8E0F5';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('RESP 16', rx, 294, rw);
  }, {
    width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.45,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#26303A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EB4C4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F2F8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('VITALPRO-9000', 16, 32, w - 32);
    ctx2d.fillStyle = '#90C4DE';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('100-240V AC 50/60Hz', 16, 54, w - 32);
    ctx2d.fillText('CLASS II MEDICAL', 16, 74, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_monitor_shell) matByName.mat_monitor_shell.color.set(p.shell);
    if (matByName.mat_monitor_trim) matByName.mat_monitor_trim.color.set(p.trim);
    if (matByName.mat_monitor_steel) matByName.mat_monitor_steel.color.set(p.steel);
    if (matByName.mat_monitor_dark) matByName.mat_monitor_dark.color.set(p.dark);
    if (matByName.mat_cable_a) matByName.mat_cable_a.color.set(p.cableA);
    if (matByName.mat_cable_b) matByName.mat_cable_b.color.set(p.cableB);
    if (matByName.mat_alarm_beacon) {
      matByName.mat_alarm_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_alarm_beacon, bHex, 0.35);
      setNightEmissive(matByName.mat_alarm_beacon, bHex, 1.55);
    }
    if (matByName.mat_power_led) {
      setDayEmissive(matByName.mat_power_led, '#2BFF88', 0.55);
      setNightEmissive(matByName.mat_power_led, '#2BFF88', 1.40);
    }
    if (matByName.mat_ecg_screen_decal) {
      setDayEmissive(matByName.mat_ecg_screen_decal, '#FFFFFF', 0.45);
      setNightEmissive(matByName.mat_ecg_screen_decal, '#FFFFFF', 0.95);
    }
  });

  // 1. Rolling Base Hub, Outrigger Legs & 4 Swivel Casters
  const baseHub = markNamedPart(makeMesh('cart_base_hub', makeRoundedBox(0.18 * S, 0.072 * S, 0.20 * S, 0.018 * S, 2, L.smoothness), matShell));
  baseHub.position.set(0, L.baseY + 0.01 * S, L.mastZ * 0.4);
  const baseCap = makeMesh('cart_base_collar', makeRoundedBox(0.115 * S, 0.036 * S, 0.115 * S, 0.012 * S, 2, 2.5), matTrim);
  baseCap.position.set(0, L.baseY + 0.056 * S, L.mastZ);
  animGroup.add(baseHub, baseCap);

  const casterWheelGeo = makeLatheProfile([
    [0, -L.casterWheelW * 0.5], [L.rCaster * 0.85, -L.casterWheelW * 0.5], [L.rCaster, -L.casterWheelW * 0.32],
    [L.rCaster, L.casterWheelW * 0.32], [L.rCaster * 0.85, L.casterWheelW * 0.5], [0, L.casterWheelW * 0.5]
  ], 14);
  const casterHubGeo = makeLatheProfile([
    [0, -L.casterWheelW * 0.56], [L.rCaster * 0.42, -L.casterWheelW * 0.56],
    [L.rCaster * 0.42, L.casterWheelW * 0.56], [0, L.casterWheelW * 0.56]
  ], 10);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * L.baseHalfW;
      const cz = sz * L.baseHalfD;
      makeStrutBetween(
        `cart_base_leg_${tag}`,
        [sx * 0.05 * S, L.baseY + 0.008 * S, L.mastZ * 0.4 + sz * 0.04 * S],
        [cx, L.baseY, cz],
        [0.026 * S, 0.022 * S],
        matShell,
        { parent: animGroup, embed: 0.02 * S }
      );
      const wheel = markNamedPart(makeMesh(`cart_caster_wheel_${tag}`, casterWheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const hub = makeMesh(`cart_caster_hub_${tag}`, casterHubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`cart_caster_fork_${tag}`, casterForkGeo, matDark);
      fork.position.set(cx, L.rCaster + 0.044 * S, cz);
      animGroup.add(wheel, hub, fork);

      if (sz > 0) {
        const brake = makeMesh(`cart_caster_brake_${tag}`, brakeGeo, matTrim);
        brake.position.set(cx, L.rCaster + 0.036 * S, cz + 0.028 * S);
        brake.rotation.x = 0.25;
        animGroup.add(brake);
      }
    }
  }
  casterWheelGeo.dispose(); casterHubGeo.dispose(); casterForkGeo.dispose(); brakeGeo.dispose();

  // 2. Vertical Stainless Mast, Rear Cable Spine & Power Cord
  const mastH = L.monPivotY - L.baseY;
  const mastMesh = markNamedPart(makeMesh('cart_main_mast', makeRoundedBox(L.mastW, mastH, L.mastD, 0.014 * S, 2, 2.5), matSteel));
  mastMesh.position.set(0, L.baseY + mastH * 0.5, L.mastZ);
  const rearChannel = markNamedPart(makeMesh('cart_rear_cable_channel', makeRoundedBox(0.034 * S, mastH * 0.86, 0.024 * S, 0.007 * S, 1, 2.6), matDark));
  rearChannel.position.set(0, L.baseY + mastH * 0.48, L.mastZ - L.mastD * 0.5 - 0.006 * S);
  animGroup.add(mastMesh, rearChannel);

  const cordPts = [
    [0, L.monPivotY - 0.08 * S, L.mastZ - L.mastD * 0.5 - 0.016 * S],
    [0.035 * S, L.trayY + 0.14 * S, L.mastZ - L.mastD * 0.5 - 0.036 * S],
    [-0.03 * S, L.trayY - 0.12 * S, L.mastZ - L.mastD * 0.5 - 0.032 * S],
    [0.028 * S, 0.36 * S, L.mastZ - L.mastD * 0.5 - 0.038 * S],
    [0, L.baseY + 0.04 * S, L.mastZ - L.mastD * 0.5 - 0.01 * S]
  ];
  const powerCord = makeMesh('cart_rear_power_cord', makeTaperedTube(cordPts, 0.008 * S, 20, 8), matRubber);
  animGroup.add(powerCord);

  // 3. Ergonomic Work Tray, Push Handle & Open-Front Drawer Bay
  const trayMesh = markNamedPart(makeMesh(
    'cart_work_tray',
    makeRecessedPanel(L.trayW, L.trayThick, L.trayD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+y' }),
    matShell
  ));
  trayMesh.position.set(0, L.trayY, L.trayZ);
  const trayTrimBand = makeMesh('cart_tray_trim', makeRoundedBox(L.trayW + 0.01 * S, 0.014 * S, L.trayD + 0.01 * S, 0.006 * S, 1, 2.6), matTrim);
  trayTrimBand.position.set(0, L.trayY - L.trayThick * 0.32, L.trayZ);
  animGroup.add(trayMesh, trayTrimBand);

  // Front ergonomic push handle bar
  const handleY = L.trayY + 0.018 * S;
  const handleZ = L.trayZ + L.trayD * 0.5 + 0.065 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.trayW * 0.36), L.trayY - 0.008 * S, L.trayZ + L.trayD * 0.44],
      [sx * (L.trayW * 0.36), handleY, handleZ],
      0.012 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
    );
  }
  const pushBar = markNamedPart(makeMesh('cart_push_handle', makeRoundedBox(L.trayW * 0.78, 0.026 * S, 0.028 * S, 0.011 * S, 2, 2.5), matRubber));
  pushBar.position.set(0, handleY, handleZ);
  animGroup.add(pushBar);

  // Open-front drawer housing frame (sides + rear + floor so drawer slides cleanly)
  const bayW = L.drawerW + 0.036 * S;
  const bayH = L.drawerH + 0.024 * S;
  const bayZ = L.trayZ + 0.01 * S;
  for (const sx of [-1, 1]) {
    const sideWall = makeMesh(`drawer_bay_side_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, bayH, L.drawerD + 0.02 * S, 0.005 * S, 1, 2.6), matShell);
    sideWall.position.set(sx * (bayW * 0.5 - 0.009 * S), L.drawerCenterY, bayZ);
    animGroup.add(sideWall);
  }
  const bayBack = makeMesh('drawer_bay_back', makeRoundedBox(bayW, bayH, 0.018 * S, 0.005 * S, 1, 2.6), matShell);
  bayBack.position.set(0, L.drawerCenterY, bayZ - (L.drawerD + 0.02 * S) * 0.5 + 0.009 * S);
  const bayFloor = makeMesh('drawer_bay_floor', makeRoundedBox(bayW, 0.016 * S, L.drawerD + 0.02 * S, 0.005 * S, 1, 2.6), matDark);
  bayFloor.position.set(0, L.drawerCenterY - bayH * 0.5 + 0.008 * S, bayZ);
  animGroup.add(bayBack, bayFloor);

  // Prismatic Sliding Supply Drawer
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerCenterY, bayZ + L.drawerD * 0.5], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'supply_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.80, 0.005 * S, { upAxis: '+y' }),
    matShell
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.008 * S, 0.020 * S, 0.007 * S, 2, 2.5)), matTrim);
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0, 0.022 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Interior Medical Supplies inside Drawer
  const swabBox = makeMesh('drawer_swab_box', makeRoundedBox(0.11 * S, 0.042 * S, 0.14 * S, 0.006 * S, 1, 2.6), matTrim);
  swabBox.position.set(-0.085 * S, -0.008 * S, -L.drawerD * 0.48);
  swabBox.rotation.y = 0.06;
  const gelBottleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.056 * S], [0.014 * S, 0.068 * S], [0.014 * S, 0.078 * S], [0, 0.078 * S]
  ], 10);
  const gelBottle = makeMesh('drawer_gel_bottle', gelBottleGeo, matCableA);
  gelBottle.position.set(0.08 * S, -0.032 * S, -L.drawerD * 0.42);
  const padRollGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  const padRoll = makeMesh('drawer_electrode_roll', padRollGeo, matShell);
  padRoll.position.set(0.06 * S, -0.032 * S, -L.drawerD * 0.72);
  drawerOff.add(swabBox, gelBottle, padRoll);
  gelBottleGeo.dispose(); padRollGeo.dispose();

  // 4. Optional Mid-Mast Wire Storage Basket & Side IV/Lead Hanger Pole (Structure Knob)
  if (hasAccessoryKit) {
    const basketY = 0.45 * S;
    const basketW = 0.28 * S;
    const basketH = 0.16 * S;
    const basketD = 0.18 * S;
    const basketZ = L.mastZ + L.mastD * 0.5 + basketD * 0.5 + 0.018 * S;
    const basketShell = markNamedPart(makeMesh(
      'cart_storage_basket',
      makeRecessedPanel(basketW, basketH, basketD, 0.016 * S, basketH * 0.84, 0.006 * S, { upAxis: '+y' }),
      matSteel
    ));
    basketShell.position.set(0, basketY, basketZ);
    const basketClamp = makeMesh('cart_basket_clamp', makeRoundedBox(0.095 * S, 0.048 * S, 0.09 * S, 0.008 * S, 1, 2.6), matDark);
    basketClamp.position.set(0, basketY + 0.03 * S, L.mastZ + 0.015 * S);
    const bpCuff = makeMesh('basket_bp_cuff', makeRoundedBox(0.14 * S, 0.075 * S, 0.095 * S, 0.022 * S, 2, 2.3), matCableA);
    bpCuff.position.set(-0.04 * S, basketY + 0.012 * S, basketZ);
    bpCuff.rotation.set(0.08, 0.22, -0.10);
    const cuffBulbGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.018 * S], [0.026 * S, 0.048 * S], [0.012 * S, 0.078 * S], [0, 0.082 * S]
    ], 10);
    const cuffBulb = makeMesh('basket_bp_bulb', cuffBulbGeo, matRubber);
    cuffBulb.position.set(0.065 * S, basketY - 0.02 * S, basketZ + 0.01 * S);
    cuffBulb.rotation.z = -0.35;
    animGroup.add(basketShell, basketClamp, bpCuff, cuffBulb);
    cuffBulbGeo.dispose();

    // Side Stainless Sensor / IV Hanger Pole (-X side)
    const poleX = -L.monW * 0.5 - 0.085 * S;
    makeStrutBetween('iv_pole_bracket', [0, L.trayY + 0.12 * S, L.mastZ], [poleX, L.trayY + 0.12 * S, L.mastZ], 0.014 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('iv_pole_shaft', [poleX, L.trayY + 0.10 * S, L.mastZ], [poleX, L.monPivotY + 0.34 * S, L.mastZ], 0.011 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    for (const sgn of [-1, 1]) {
      const hookPts = [
        [poleX, L.monPivotY + 0.33 * S, L.mastZ],
        [poleX + sgn * 0.055 * S, L.monPivotY + 0.34 * S, L.mastZ],
        [poleX + sgn * 0.072 * S, L.monPivotY + 0.30 * S, L.mastZ],
        [poleX + sgn * 0.060 * S, L.monPivotY + 0.315 * S, L.mastZ]
      ];
      const hook = makeMesh(`iv_pole_hook_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.005 * S, 10, 6), matSteel);
      animGroup.add(hook);
    }
  }

  // 5. Tilting Hero Vital-Signs ECG Monitor Head (Hinge Pivot)
  const mastYoke = markNamedPart(makeMesh('monitor_mount_yoke', makeRoundedBox(0.11 * S, 0.085 * S, 0.095 * S, 0.012 * S, 2, 2.5), matDark));
  mastYoke.position.set(0, L.monPivotY, L.mastZ + 0.025 * S);
  animGroup.add(mastYoke);

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_pivot', animGroup, [0, L.monPivotY, L.mastZ + 0.062 * S], {
    role: 'display_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-22, 22] }, defaultOpenRatio: openAmount
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-0.08 - openAmount * 0.12, 0, 0] });

  const monZ = 0.088 * S;
  const monY = 0.042 * S;
  const monChassis = markNamedPart(makeMesh(
    'monitor_chassis',
    makeRoundedBox(L.monW, L.monH, L.monD, 0.024 * S, 2, L.smoothness, 0.96),
    matShell
  ));
  monChassis.position.set(0, monY, monZ);

  const monTrimCollar = makeMesh('monitor_perimeter_trim', makeRoundedBox(L.monW + 0.008 * S, L.monH + 0.008 * S, 0.032 * S, 0.022 * S, 2, 2.4), matTrim);
  monTrimCollar.position.set(0, monY, monZ + L.monD * 0.34);

  // Recessed Front Bezel + High-Res ECG Screen + Protective Glossy Glass
  const bezelZ = monZ + L.monD * 0.5 + 0.007 * S;
  const bezelMesh = markNamedPart(makeMesh(
    'monitor_front_bezel',
    makeRecessedPanel(L.bezelW, L.bezelH, 0.024 * S, 0.015 * S, 0.013 * S, 0.006 * S, { upAxis: '+z' }),
    matDark
  ));
  bezelMesh.position.set(0, monY + 0.016 * S, bezelZ);

  const screenGlass = makeMesh('monitor_screen_glass', makeRoundedBox(L.screenW + 0.006 * S, L.screenH + 0.006 * S, 0.004 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(0, monY + 0.016 * S, bezelZ + 0.008 * S);

  monitorOff.add(monChassis, monTrimCollar, bezelMesh, screenGlass);

  mountSurfaceDecal('ecg_screen_decal', bezelMesh, matScreenDecal, [L.screenW, L.screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.013 * S,
    surfaceOffset: 0.003 * S,
    parent: monitorOff
  });

  // Lower Front Control Strip: 5 Tactile Keys, Rotary Trim Knob & Power LED
  const ctrlY = monY - L.monH * 0.5 + 0.026 * S;
  const ctrlZ = monZ + L.monD * 0.5 + 0.006 * S;
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 5; i++) {
    const bx = -L.monW * 0.28 + i * 0.036 * S;
    const btn = makeMesh(`monitor_key_${i + 1}`, btnGeo, i === 0 ? matCableB : matSteel);
    btn.position.set(bx, ctrlY, ctrlZ);
    monitorOff.add(btn);
  }
  btnGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.014 * S], [0.013 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const rotaryKnob = markNamedPart(makeMesh('monitor_rotary_knob', knobGeo, matTrim));
  rotaryKnob.rotation.x = Math.PI * 0.5;
  rotaryKnob.position.set(L.monW * 0.34, ctrlY, ctrlZ - 0.002 * S);
  const powerLed = makeMesh('monitor_power_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matPowerLed, false);
  powerLed.position.set(-L.monW * 0.38, ctrlY, ctrlZ + 0.002 * S);
  monitorOff.add(rotaryKnob, powerLed);
  knobGeo.dispose();

  // Top Visual Alarm Beacon Bar (Localized Emissive Accent)
  const beaconBase = makeMesh('monitor_beacon_base', makeRoundedBox(0.13 * S, 0.014 * S, 0.038 * S, 0.006 * S, 1, 2.6), matDark);
  beaconBase.position.set(0, monY + L.monH * 0.5 + 0.004 * S, monZ + 0.015 * S);
  const beaconCap = markNamedPart(makeMesh('monitor_alarm_beacon', makeRoundedBox(0.11 * S, 0.022 * S, 0.028 * S, 0.009 * S, 2, 2.2), matBeacon, false));
  beaconCap.position.set(0, monY + L.monH * 0.5 + 0.018 * S, monZ + 0.015 * S);
  monitorOff.add(beaconBase, beaconCap);

  // Top Rear Molded Carry Handle Arch
  const carryY = monY + L.monH * 0.5 + 0.044 * S;
  const carryZ = monZ - 0.038 * S;
  const carryPts = [
    [-0.105 * S, monY + L.monH * 0.5 - 0.01 * S, carryZ],
    [-0.095 * S, carryY, carryZ],
    [0.095 * S, carryY, carryZ],
    [0.105 * S, monY + L.monH * 0.5 - 0.01 * S, carryZ]
  ];
  const carryHandle = makeMesh('monitor_carry_handle', makeTaperedTube(carryPts, 0.011 * S, 16, 8), matSteel);
  monitorOff.add(carryHandle);

  // Back 3/4 Detail: Recessed Cooling Louver Panel, VESA Bracket & Spec Plate
  const vesaPlate = makeMesh('monitor_vesa_plate', makeRoundedBox(0.11 * S, 0.11 * S, 0.028 * S, 0.008 * S, 1, 2.6), matDark);
  vesaPlate.position.set(0, monY - 0.02 * S, monZ - L.monD * 0.5 - 0.008 * S);
  const rearVent = markNamedPart(makeMesh(
    'monitor_rear_vent',
    makeRecessedPanel(L.monW * 0.62, 0.085 * S, 0.020 * S, 0.012 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }),
    matDark
  ));
  rearVent.position.set(0, monY + 0.075 * S, monZ - L.monD * 0.5 - 0.004 * S);
  monitorOff.add(vesaPlate, rearVent);

  mountSurfaceDecal('monitor_rear_spec_decal', monChassis, matRearPlate, [0.11 * S, 0.042 * S], {
    face: '-z',
    offsetUV: [L.monW * 0.24, -0.078 * S],
    surfaceOffset: 0.0045 * S,
    parent: monitorOff
  });

  // Side Telemetry Sensor Ports (+X) & Draped Lead Cables
  const portPanel = makeMesh('monitor_sensor_port_bay', makeRoundedBox(0.018 * S, 0.15 * S, 0.068 * S, 0.006 * S, 1, 2.6), matDark);
  portPanel.position.set(L.monW * 0.5 + 0.004 * S, monY - 0.01 * S, monZ + 0.005 * S);
  monitorOff.add(portPanel);

  const portGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 10);
  const portSpecs = [
    ['ecg', 0.042 * S, matPowerLed],
    ['spo2', 0.0, matCableA],
    ['nibp', -0.042 * S, matCableB]
  ];
  for (const [pTag, pyOff, pMat] of portSpecs) {
    const port = makeMesh(`monitor_port_${pTag}`, portGeo, pMat);
    port.rotation.z = Math.PI * 0.5;
    port.position.set(L.monW * 0.5 + 0.014 * S, monY - 0.01 * S + pyOff, monZ + 0.005 * S);
    monitorOff.add(port);
  }
  portGeo.dispose();

  // Draped ECG & SpO2 lead cables looping to a side cord hook on the chassis
  const cableHook = makeMesh('monitor_side_cable_hook', makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.6), matSteel);
  cableHook.position.set(L.monW * 0.5 + 0.014 * S, monY - 0.11 * S, monZ - 0.022 * S);
  monitorOff.add(cableHook);

  const leadPtsA = [
    [L.monW * 0.5 + 0.016 * S, monY - 0.01 * S, monZ + 0.005 * S],
    [L.monW * 0.5 + 0.058 * S, monY - 0.09 * S, monZ + 0.012 * S],
    [L.monW * 0.5 + 0.042 * S, monY - 0.16 * S, monZ - 0.010 * S],
    [L.monW * 0.5 + 0.020 * S, monY - 0.11 * S, monZ - 0.022 * S]
  ];
  const leadPtsB = [
    [L.monW * 0.5 + 0.016 * S, monY - 0.052 * S, monZ + 0.005 * S],
    [L.monW * 0.5 + 0.066 * S, monY - 0.13 * S, monZ + 0.002 * S],
    [L.monW * 0.5 + 0.048 * S, monY - 0.19 * S, monZ - 0.018 * S],
    [L.monW * 0.5 + 0.024 * S, monY - 0.11 * S, monZ - 0.022 * S]
  ];
  const cableA = makeMesh('monitor_spo2_lead_cable', makeTaperedTube(leadPtsA, 0.006 * S, 16, 6), matCableA);
  const cableB = makeMesh('monitor_nibp_lead_cable', makeTaperedTube(leadPtsB, 0.0065 * S, 16, 6), matCableB);
  monitorOff.add(cableA, cableB);

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.trayY + L.trayThick * 0.5, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', monitorOff, [0, monY + L.monH * 0.5 + 0.032 * S, monZ + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_cart_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(monitorOff, { name: 'col_monitor_head', type: 'box', parentNode: monitorOff, layer: 'prop' });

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