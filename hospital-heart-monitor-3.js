// Asset: hospital_heart_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Clinical bedside ECG vital-signs monitor on 5-star rolling cart with pull-out supply drawer & articulated tilt head.
// Rig: hinge_mechanism (monitor_tilt_pivot + prismatic drawer_tray_pivot) | Sockets: tabletop_center, interior_socket, monitor_slot.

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
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_monitor', 'articulated_tilt', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'monitor', 'ecg', 'vitals', 'cart', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top surface of the rolling cart worktop for clipboards, pulse oximeters, or small medical tools',
    interior_socket: 'Inside the pull-out accessory tray drawer for electrode pads and sensor pouches',
    monitor_slot: 'Top brow rail of the monitor housing for clip-on telemetry modules or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_slate', 'pediatric_mint']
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
      min: 1.15,
      max: 1.58,
      step: 0.05
    },
    hasCableBasket: {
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
      label: 'Clinical ICU Monitor',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.38, hasCableBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Stand',
      values: { colorway: 'pediatric_mint', accentColor: '', standHeight: 1.15, hasCableBasket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Critical Care Rig',
      values: { colorway: 'icu_slate', accentColor: '', standHeight: 1.58, hasCableBasket: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Ward Telemetry',
      values: { colorway: 'icu_slate', accentColor: '#00E5FF', standHeight: 1.42, hasCableBasket: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Triage Unit',
      values: { colorway: 'clinical_white', accentColor: '#FF3B6B', standHeight: 1.30, hasCableBasket: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_patient_bed',
    'medical_crash_cart',
    'clinical_defibrillator_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_slate', 'pediatric_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.15, 1.58, 1.38);
  const hasCableBasket = options.hasCableBasket !== undefined ? Boolean(options.hasCableBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasCableBasket, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { shell: '#EEF3F7', trim: '#2E72C6', dark: '#343C47', steel: '#BCC7D4', cable: '#3B4856', glow: '#2DFF7A' },
    icu_slate:      { shell: '#475261', trim: '#1F9BB8', dark: '#232831', steel: '#A8B5C4', cable: '#2B3440', glow: '#00E5FF' },
    pediatric_mint: { shell: '#E2F2EE', trim: '#3B9E82', dark: '#39464A', steel: '#C2CFD9', cable: '#4A5D66', glow: '#4CE0A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.030 * S;
  const baseRadius = 0.275 * S;
  const hubY = 0.082 * S;
  const rHub = 0.068 * S;
  const rColLower = 0.030 * S;
  const rColUpper = 0.023 * S;
  const worktopY = 0.78 * S;
  const trayW = 0.36 * S;
  const trayD = 0.28 * S;
  const trayH = 0.095 * S;
  const drawerW = 0.29 * S;
  const drawerH = 0.064 * S;
  const drawerD = 0.22 * S;
  const drawerStroke = 0.16 * S;
  const monW = 0.36 * S;
  const monH = 0.275 * S;
  const monD = 0.145 * S;
  const mountY = standHeight * S - monH * 0.56;
  const screenW = monW * 0.72;
  const screenH = monH * 0.68;

  const L = strictLayout({
    S, rWheel, baseRadius, hubY, rHub, rColLower, rColUpper,
    worktopY, trayW, trayD, trayH, drawerW, drawerH, drawerD, drawerStroke,
    monW, monH, monD, mountY, screenW, screenH,
    smooth: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_mon_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_mon_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matDark = makeMat('mat_mon_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_mon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_mon_cable', 'secondary_trim', {
    color: pal.cable, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_mon_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_mon_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBtnWarn = makeMat('mat_mon_btn_warn', 'secondary_trim', { color: '#F2A93B', roughness: 0.42, metalness: 0.04 });
  const matBtnCyan = makeMat('mat_mon_btn_cyan', 'secondary_trim', { color: '#27B8D8', roughness: 0.42, metalness: 0.04 });
  const matBtnRed = makeMat('mat_mon_btn_red', 'secondary_trim', { color: '#D94352', roughness: 0.42, metalness: 0.04 });

  const matScreenDecal = makeCanvasDecal('mat_mon_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#07131C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(40, 120, 150, 0.22)';
    ctx2d.lineWidth = 1;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 38); ctx2d.lineTo(gx, h - 22); ctx2d.stroke();
    }
    for (let gy = 52; gy < h - 22; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#112A3D';
    ctx2d.fillRect(0, 0, w, 36);
    ctx2d.fillStyle = '#CFE8F7';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ICU-04   ADULT   SINUS', 14, 24, w * 0.62);
    ctx2d.fillStyle = '#2DFF7A';
    ctx2d.fillText('BAT 98%', w - 102, 24, 90);

    // ECG P-QRS-T waveform
    ctx2d.strokeStyle = '#2DFF7A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const ecgY = 104;
    ctx2d.moveTo(14, ecgY);
    for (let c = 0; c < 3; c++) {
      const bx = 14 + c * 114;
      ctx2d.lineTo(bx + 20, ecgY);
      ctx2d.lineTo(bx + 28, ecgY - 10);
      ctx2d.lineTo(bx + 36, ecgY);
      ctx2d.lineTo(bx + 44, ecgY + 12);
      ctx2d.lineTo(bx + 54, ecgY - 52);
      ctx2d.lineTo(bx + 64, ecgY + 22);
      ctx2d.lineTo(bx + 72, ecgY);
      ctx2d.lineTo(bx + 86, ecgY - 16);
      ctx2d.lineTo(bx + 100, ecgY);
      ctx2d.lineTo(bx + 114, ecgY);
    }
    ctx2d.stroke();

    // SpO2 plethysmograph waveform
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    const spoY = 212;
    ctx2d.moveTo(14, spoY);
    for (let x = 14; x <= 350; x += 6) {
      const t = ((x - 14) % 90) / 90;
      const dy = Math.sin(t * Math.PI * 2) * 20 + Math.sin(t * Math.PI * 4) * 7;
      ctx2d.lineTo(x, spoY - dy);
    }
    ctx2d.stroke();

    // Respiration / NIBP wave
    ctx2d.strokeStyle = '#FFB830';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    const respY = 304;
    ctx2d.moveTo(14, respY);
    for (let x = 14; x <= 350; x += 8) {
      const dy = Math.sin((x - 14) * 0.045) * 16;
      ctx2d.lineTo(x, respY - dy);
    }
    ctx2d.stroke();

    // Right-hand numeric vital readouts
    ctx2d.strokeStyle = '#1E4057';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(364, 42); ctx2d.lineTo(364, h - 14); ctx2d.stroke();

    ctx2d.fillStyle = '#2DFF7A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HR bpm', 376, 66, 120);
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.fillText('72', 376, 122, 120);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SpO2 %', 376, 174, 120);
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.fillText('99', 376, 228, 120);

    ctx2d.fillStyle = '#FFB830';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NIBP mmHg', 376, 276, 122);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('118/76', 376, 318, 122);

    ctx2d.fillStyle = '#8FAEC4';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('RESP 16   TEMP 36.8C   ALARM ON', 14, h - 10, w - 28);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.25 : 0.52,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.52,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.25
  });

  const matRearLabel = makeCanvasDecal('mat_mon_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD8E0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4652';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#1E2730';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('VITALS PRO-900', 14, 30, w - 28);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('100-240V AC 50/60Hz', 14, 54, w - 28);
    ctx2d.fillText('CLASS II MEDICAL ECG', 14, 76, w - 28);
    ctx2d.fillStyle = '#2B3440';
    for (let bx = 16; bx < w - 20; bx += 7) {
      ctx2d.fillRect(bx, 90, (bx % 14 === 0) ? 4 : 2, 24);
    }
  }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.38 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mon_shell) matByName.mat_mon_shell.color.set(p.shell);
    if (matByName.mat_mon_trim) matByName.mat_mon_trim.color.set(p.trim);
    if (matByName.mat_mon_dark) matByName.mat_mon_dark.color.set(p.dark);
    if (matByName.mat_mon_steel) matByName.mat_mon_steel.color.set(p.steel);
    if (matByName.mat_mon_cable) matByName.mat_mon_cable.color.set(p.cable);
    if (matByName.mat_mon_beacon) {
      matByName.mat_mon_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_mon_beacon, gHex, 0.26);
      setNightEmissive(matByName.mat_mon_beacon, gHex, 1.45);
    }
    if (matByName.mat_mon_ecg_screen) {
      setDayEmissive(matByName.mat_mon_ecg_screen, '#FFFFFF', 0.52);
      setNightEmissive(matByName.mat_mon_ecg_screen, '#FFFFFF', 1.25);
    }
  });

  // 1. Five-Star Rolling Medical Base & Casters (wheels rest cleanly at y = 0)
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.022 * S], [L.rHub * 0.92, L.hubY - 0.022 * S],
    [L.rHub, L.hubY], [L.rHub * 0.86, L.hubY + 0.045 * S],
    [L.rColLower * 1.45, L.hubY + 0.068 * S], [0, L.hubY + 0.068 * S]
  ], 14);
  const hubMesh = markNamedPart(makeMesh('cart_base_hub', hubGeo, matShell));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const wheelW = 0.026 * S;
  const wheelGeo = makeLatheProfile([
    [0, -wheelW * 0.5], [L.rWheel * 0.84, -wheelW * 0.5], [L.rWheel, -wheelW * 0.34],
    [L.rWheel, wheelW * 0.34], [L.rWheel * 0.84, wheelW * 0.5], [0, wheelW * 0.5]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const cx = Math.sin(ang) * L.baseRadius;
    const cz = Math.cos(ang) * L.baseRadius;
    const ix = Math.sin(ang) * (L.rHub * 0.65);
    const iz = Math.cos(ang) * (L.rHub * 0.65);

    makeStrutBetween(`cart_base_leg_${i + 1}`, [ix, L.hubY + 0.012 * S, iz], [cx, L.rWheel * 2.05, cz], [0.022 * S, 0.016 * S], matSteel, {
      parent: animGroup, embed: 0.016 * S, radialSeg: 8
    });

    const fork = makeMesh(`cart_caster_fork_${i + 1}`, forkGeo, matDark);
    fork.position.set(cx, L.rWheel * 1.55, cz);
    fork.rotation.y = ang;
    animGroup.add(fork);

    const wheel = makeMesh(`cart_caster_wheel_${i + 1}`, wheelGeo, matDark);
    wheel.position.set(cx, L.rWheel, cz);
    wheel.rotation.set(0, ang, Math.PI * 0.5);
    animGroup.add(wheel);
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Telescoping Center Column, Height Collar & Rear Cable Channel
  const colSplitY = L.worktopY + 0.16 * S;
  const colLowerGeo = makeLatheProfile([
    [0, L.hubY + 0.04 * S], [L.rColLower, L.hubY + 0.04 * S],
    [L.rColLower, colSplitY], [0, colSplitY]
  ], 12);
  const colLower = markNamedPart(makeMesh('cart_column_lower', colLowerGeo, matShell));
  animGroup.add(colLower);
  colLowerGeo.dispose();

  const colUpperGeo = makeLatheProfile([
    [0, colSplitY - 0.02 * S], [L.rColUpper, colSplitY - 0.02 * S],
    [L.rColUpper, L.mountY + 0.02 * S], [0, L.mountY + 0.02 * S]
  ], 12);
  const colUpper = markNamedPart(makeMesh('cart_column_upper', colUpperGeo, matSteel));
  animGroup.add(colUpper);
  colUpperGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, colSplitY - 0.022 * S], [L.rColLower * 1.28, colSplitY - 0.022 * S],
    [L.rColLower * 1.28, colSplitY + 0.026 * S], [L.rColUpper * 1.15, colSplitY + 0.034 * S],
    [0, colSplitY + 0.034 * S]
  ], 12);
  const collarMesh = makeMesh('cart_height_collar', collarGeo, matDark);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const lockKnob = makeMesh('cart_collar_knob', makeRoundedBox(0.034 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.5), matTrim);
  lockKnob.position.set(0, colSplitY + 0.004 * S, -L.rColLower * 1.38);
  animGroup.add(lockKnob);

  const rearRail = makeMesh('cart_rear_cable_rail', makeRoundedBox(0.036 * S, (colSplitY - L.hubY - 0.16 * S), 0.028 * S, 0.007 * S, 1, 2.6), matDark);
  rearRail.position.set(0, (colSplitY + L.hubY) * 0.5, -L.rColLower - 0.010 * S);
  animGroup.add(rearRail);

  // 3. Mid-Column Ergonomic Worktop Shelf & Pull-Out Accessory Drawer (y = 0.78m)
  const shelfCenterZ = 0.055 * S;
  const shelfBoxY = L.worktopY - L.trayH * 0.5 - 0.014 * S;
  const worktopMesh = markNamedPart(makeMesh('cart_worktop_slab', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, 0.028 * S, L.trayD, 0.010 * S, 2, L.smooth)), matShell));
  worktopMesh.position.set(0, L.worktopY - 0.014 * S, shelfCenterZ);
  animGroup.add(worktopMesh);

  const worktopMat = makeMesh('cart_worktop_pad', makeRoundedBox(L.trayW * 0.84, 0.006 * S, L.trayD * 0.76, 0.003 * S, 1, 2.5), matTrim);
  worktopMat.position.set(0, L.worktopY + 0.003 * S, shelfCenterZ);
  animGroup.add(worktopMat);

  const trayHousingGeo = makeRecessedPanel(L.trayW - 0.024 * S, L.trayH, L.trayD - 0.020 * S, 0.022 * S, L.drawerD + 0.008 * S, 0.008 * S, { upAxis: '+z' });
  const trayHousing = markNamedPart(makeMesh('cart_drawer_housing', trayHousingGeo, matShell));
  trayHousing.position.set(0, shelfBoxY, shelfCenterZ);
  animGroup.add(trayHousing);
  trayHousingGeo.dispose();

  const pushHandleGeo = makeTaperedTube([
    [-L.trayW * 0.42, L.worktopY - 0.010 * S, shelfCenterZ - L.trayD * 0.46],
    [-L.trayW * 0.42, L.worktopY + 0.018 * S, shelfCenterZ - L.trayD * 0.68],
    [L.trayW * 0.42, L.worktopY + 0.018 * S, shelfCenterZ - L.trayD * 0.68],
    [L.trayW * 0.42, L.worktopY - 0.010 * S, shelfCenterZ - L.trayD * 0.46]
  ], 0.011 * S, 16, 8);
  const pushHandle = makeMesh('cart_push_handle', pushHandleGeo, matSteel);
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const drawerFrontZ = shelfCenterZ + (L.trayD - 0.020 * S) * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, shelfBoxY, drawerFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.76, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.004 * S);
  const drawerFace = makeMesh('cart_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.018 * S, 0.006 * S, 2, 2.5)), matTrim);
  drawerFace.position.set(0, 0, 0.006 * S);
  const drawerPull = makeMesh('cart_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0, 0.022 * S);
  const padPackA = makeMesh('drawer_electrode_pack_a', makeRoundedBox(0.088 * S, 0.016 * S, 0.072 * S, 0.004 * S, 1, 2.4), matShell);
  padPackA.position.set(-0.058 * S, -0.014 * S, -L.drawerD * 0.48);
  const padPackB = makeMesh('drawer_electrode_pack_b', makeRoundedBox(0.078 * S, 0.018 * S, 0.068 * S, 0.004 * S, 1, 2.4), matBtnCyan);
  padPackB.position.set(0.056 * S, -0.013 * S, -L.drawerD * 0.52);
  padPackB.rotation.y = 0.14;
  drawerOff.add(drawerBox, drawerFace, drawerPull, padPackA, padPackB);
  drawerBoxGeo.dispose();

  // 4. Optional Side Accessory Basket & Coiled Medical Sensor Leads
  if (hasCableBasket) {
    const bskX = 0.145 * S;
    const bskY = 0.52 * S;
    makeStrutBetween('cart_basket_bracket', [0, bskY + 0.03 * S, 0], [bskX - 0.05 * S, bskY + 0.03 * S, 0], 0.014 * S, matSteel, {
      parent: animGroup, embed: 0.018 * S
    });
    const basketGeo = makeRecessedPanel(0.16 * S, 0.13 * S, 0.15 * S, 0.014 * S, 0.105 * S, 0.007 * S, { upAxis: '+y' });
    const basket = markNamedPart(makeMesh('cart_cable_basket', basketGeo, matShell));
    basket.position.set(bskX, bskY, 0);
    animGroup.add(basket);
    basketGeo.dispose();

    const basketRim = makeMesh('cart_basket_rim', bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.018 * S, 0.158 * S, 0.006 * S, 1, 2.5)), matTrim);
    basketRim.position.set(bskX, bskY + 0.060 * S, 0);
    animGroup.add(basketRim);

    const ecgLeadGeo = makeTaperedTube([
      [L.monW * 0.48, L.mountY + 0.09 * S, 0.02 * S],
      [L.monW * 0.58, L.mountY - 0.04 * S, 0.03 * S],
      [bskX + 0.07 * S, L.worktopY + 0.04 * S, 0.04 * S],
      [bskX + 0.04 * S, bskY + 0.08 * S, 0.02 * S],
      [bskX - 0.01 * S, bskY + 0.02 * S, -0.01 * S]
    ], 0.0075 * S, 20, 6);
    const ecgLead = makeMesh('sensor_ecg_cable', ecgLeadGeo, matCable);
    animGroup.add(ecgLead);
    ecgLeadGeo.dispose();

    const spo2LeadGeo = makeTaperedTube([
      [L.monW * 0.48, L.mountY + 0.04 * S, -0.02 * S],
      [L.monW * 0.56, L.mountY - 0.10 * S, -0.03 * S],
      [bskX + 0.09 * S, L.worktopY - 0.02 * S, -0.02 * S],
      [bskX + 0.02 * S, bskY + 0.07 * S, -0.03 * S]
    ], 0.0068 * S, 18, 6);
    const spo2Lead = makeMesh('sensor_spo2_cable', spo2LeadGeo, matBtnCyan);
    animGroup.add(spo2Lead);
    spo2LeadGeo.dispose();

    const spo2Clip = makeMesh('sensor_spo2_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.056 * S, 0.007 * S, 1, 2.4)), matBtnCyan);
    spo2Clip.position.set(bskX + 0.02 * S, bskY + 0.072 * S, -0.03 * S);
    spo2Clip.rotation.set(0.25, 0.35, -0.2);
    const ecgHub = makeMesh('sensor_ecg_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.020 * S, 0.038 * S, 0.006 * S, 1, 2.5)), matDark);
    ecgHub.position.set(bskX - 0.01 * S, bskY + 0.035 * S, -0.01 * S);
    animGroup.add(spo2Clip, ecgHub);
  }

  // 5. Articulated Tilt Monitor Head (Zeroed Rest Pose on monitor_tilt_pivot)
  const yokeBase = makeMesh('monitor_mount_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.078 * S, 0.012 * S, 2, 2.5)), matSteel);
  yokeBase.position.set(0, L.mountY, 0);
  animGroup.add(yokeBase);

  const monitorPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.mountY + 0.028 * S, 0], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 25] },
    defaultOpenRatio: openAmount
  }));
  const monitorOff = makeOffsetGroup(monitorPivot, 'monitor_tilt_offset', { rot: [-openAmount * 0.22, 0, 0] });

  const monCenterY = L.monH * 0.42;
  const monBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.022 * S, 2, L.smooth, 0.96));
  const monBody = markNamedPart(makeMesh('monitor_main_chassis', monBodyGeo, matShell));
  monBody.position.set(0, monCenterY, 0.012 * S);
  monitorOff.add(monBody);
  monBodyGeo.dispose();

  // Top carry handle arch
  const handleGeo = makeTaperedTube([
    [-L.monW * 0.30, monCenterY + L.monH * 0.46, 0.006 * S],
    [-L.monW * 0.28, monCenterY + L.monH * 0.62, 0.006 * S],
    [L.monW * 0.28, monCenterY + L.monH * 0.62, 0.006 * S],
    [L.monW * 0.30, monCenterY + L.monH * 0.46, 0.006 * S]
  ], 0.013 * S, 16, 8);
  const carryHandle = markNamedPart(makeMesh('monitor_carry_handle', handleGeo, matDark));
  monitorOff.add(carryHandle);
  handleGeo.dispose();

  // Top 360-degree clinical alarm beacon bar
  const beaconBar = markNamedPart(makeMesh('monitor_alarm_beacon', makeRoundedBox(L.monW * 0.34, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.2), matBeacon, false));
  beaconBar.position.set(0, monCenterY + L.monH * 0.495, 0.042 * S);
  monitorOff.add(beaconBar);

  // Front recessed bezel, live ECG telemetry screen & protective glass
  const frontZ = 0.012 * S + L.monD * 0.5;
  const screenX = -L.monW * 0.075;
  const screenY = monCenterY + L.monH * 0.045;
  const bezelGeo = makeRecessedPanel(L.screenW + 0.032 * S, L.screenH + 0.030 * S, 0.022 * S, 0.015 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('monitor_screen_bezel', bezelGeo, matDark));
  bezelMesh.position.set(screenX, screenY, frontZ + 0.003 * S);
  monitorOff.add(bezelMesh);
  bezelGeo.dispose();

  const screenBack = makeMesh('monitor_screen_backing', makeRoundedBox(L.screenW - 0.006 * S, L.screenH - 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5), matDark, false);
  screenBack.position.set(screenX, screenY, frontZ + 0.001 * S);
  monitorOff.add(screenBack);

  mountSurfaceDecal('monitor_ecg_screen', screenBack, matScreenDecal, [L.screenW * 0.94, L.screenH * 0.94], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: monitorOff
  });

  const screenGlass = makeMesh('monitor_screen_glass', makeRoundedBox(L.screenW - 0.004 * S, L.screenH - 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
  screenGlass.position.set(screenX, screenY, frontZ + 0.010 * S);
  monitorOff.add(screenGlass);

  // Right-side tactile rotary encoder dial & color-coded clinical buttons
  const ctrlX = L.monW * 0.365;
  const rDial = 0.021 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.86, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const dialMesh = markNamedPart(makeMesh('monitor_rotary_dial', dialGeo, matSteel));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(ctrlX, monCenterY - L.monH * 0.14, frontZ + 0.002 * S);
  monitorOff.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const btnSpecs = [
    ['btn_silence', monCenterY + L.monH * 0.24, matBtnWarn],
    ['btn_freeze',  monCenterY + L.monH * 0.14, matBtnCyan],
    ['btn_nibp',    monCenterY + L.monH * 0.04, matTrim],
    ['btn_power',   monCenterY - L.monH * 0.32, matBtnRed]
  ];
  for (const [bName, by, bMat] of btnSpecs) {
    const btn = makeMesh(`monitor_${bName}`, btnGeo, bMat);
    btn.position.set(ctrlX, by, frontZ + 0.005 * S);
    monitorOff.add(btn);
  }
  btnGeo.dispose();

  // Lower front status accent trim strip
  const chinTrim = makeMesh('monitor_chin_trim', makeRoundedBox(L.monW * 0.82, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
  chinTrim.position.set(-L.monW * 0.04, monCenterY - L.monH * 0.39, frontZ + 0.004 * S);
  monitorOff.add(chinTrim);

  // Side recessed sensor port bay (+X face)
  const portBayGeo = makeRecessedPanel(0.022 * S, L.monH * 0.56, L.monD * 0.56, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
  const portBay = markNamedPart(makeMesh('monitor_sensor_port_bay', portBayGeo, matDark));
  portBay.position.set(L.monW * 0.495, monCenterY, 0.012 * S);
  monitorOff.add(portBay);
  portBayGeo.dispose();

  const rPort = 0.010 * S;
  const portGeo = makeLatheProfile([[0, 0], [rPort, 0], [rPort, 0.014 * S], [0, 0.014 * S]], 10);
  const portSpecs = [
    ['ecg',  0.036 * S,  0.014 * S, matBeacon],
    ['spo2', 0.008 * S, -0.014 * S, matBtnCyan],
    ['nibp', -0.020 * S, 0.014 * S, matSteel],
    ['temp', -0.046 * S, -0.014 * S, matBtnRed]
  ];
  for (const [pTag, py, pz, pMat] of portSpecs) {
    const port = makeMesh(`monitor_port_${pTag}`, portGeo, pMat);
    port.rotation.z = -Math.PI * 0.5;
    port.position.set(L.monW * 0.492, monCenterY + py, 0.012 * S + pz);
    monitorOff.add(port);
  }
  portGeo.dispose();

  // Rear service housing, VESA plate, cooling louvers & spec decal (-Z face)
  const rearZ = 0.012 * S - L.monD * 0.5;
  const vesaGeo = makeRecessedPanel(L.monW * 0.52, L.monH * 0.58, 0.024 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearVesa = markNamedPart(makeMesh('monitor_rear_vesa', vesaGeo, matDark));
  rearVesa.position.set(0, monCenterY - 0.015 * S, rearZ - 0.004 * S);
  monitorOff.add(rearVesa);
  vesaGeo.dispose();

  mountSurfaceDecal('monitor_rear_spec', rearVesa, matRearLabel, [0.125 * S, 0.062 * S], {
    face: '-z',
    offsetUV: [0, -0.010 * S],
    surfaceOffset: 0.004 * S,
    parent: monitorOff
  });

  const louverGeo = makeRoundedBox(L.monW * 0.62, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`monitor_rear_vent_${v + 1}`, louverGeo, matDark);
    vent.position.set(0, monCenterY + L.monH * 0.24 + v * 0.018 * S, rearZ - 0.003 * S);
    monitorOff.add(vent);
  }
  louverGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.worktopY, shelfCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.006 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', monitorOff, [0, monCenterY + L.monH * 0.50 + 0.016 * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_monitor_cart',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monitorOff, {
    name: 'col_monitor_head',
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