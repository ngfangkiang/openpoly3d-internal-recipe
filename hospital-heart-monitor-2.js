// Asset: hospital_heart_monitor | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Mobile ICU patient vital-signs & ECG heart monitor workstation with sliding supply drawer and tilting display.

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
  affordances: ['placeable_floor', 'medical_monitor', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'heart_monitor', 'ecg', 'medical', 'cart', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Medical cart work shelf for patient charts, clipboard, or handheld diagnostic tools',
    interior_socket: 'Inside sliding supply drawer for ECG electrodes, gel tubes, or spare sensor pads',
    top_stack: 'Top of monitor housing for auxiliary telemetry module or status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'icu_cobalt', 'emergency_red']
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
      min: 1.22,
      max: 1.56,
      step: 0.04
    },
    hasSensorBasket: {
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
      label: 'Clinical ICU Monitor',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.38, hasSensorBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Stand',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.22, hasSensorBasket: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cobalt Ward Unit',
      values: { colorway: 'icu_cobalt', accentColor: '', standHeight: 1.56, hasSensorBasket: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift ICU Glow',
      values: { colorway: 'icu_cobalt', accentColor: '#00E5FF', standHeight: 1.42, hasSensorBasket: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Trauma ER Monitor',
      values: { colorway: 'emergency_red', accentColor: '#FF3B6B', standHeight: 1.34, hasSensorBasket: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'medical_crash_cart',
    'hospital_patient_bed',
    'clinic_examination_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'icu_cobalt', 'emergency_red'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.22, 1.56, 1.38);
  const hasSensorBasket = options.hasSensorBasket !== undefined ? Boolean(options.hasSensorBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSensorBasket, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { shell: '#EEF3F7', trim: '#2E7CC8', dark: '#2A313B', steel: '#C0CBD6', cuff: '#2B5B84', glow: '#00E5FF' },
    icu_cobalt:     { shell: '#DCE7F2', trim: '#1F5FA8', dark: '#232A34', steel: '#B4C1CE', cuff: '#254E78', glow: '#2EE66B' },
    emergency_red:  { shell: '#F2EFEA', trim: '#C93B4B', dark: '#2D3038', steel: '#BAC5D0', cuff: '#9E313E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    baseR: 0.29 * S,
    rWheel: 0.038 * S,
    hubY: 0.106 * S,
    poleZ: -0.05 * S,
    rPoleLow: 0.032 * S,
    rPoleUp: 0.024 * S,
    shelfY: 0.78 * S,
    shelfW: 0.48 * S,
    shelfD: 0.40 * S,
    shelfZ: 0.03 * S,
    shelfThick: 0.038 * S,
    drawerW: 0.37 * S,
    drawerH: 0.105 * S,
    drawerD: 0.30 * S,
    drawerStroke: 0.22 * S,
    drawerY: (0.78 - 0.038 - 0.105 * 0.5 - 0.016) * S,
    monPivotY: (standHeight - 0.19) * S,
    monW: 0.46 * S,
    monH: 0.34 * S,
    monD: 0.15 * S,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_mon_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.30
  });
  const matTrim = makeMat('mat_mon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_mon_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_mon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCuff = makeMat('mat_mon_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_mon_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.20, depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_mon_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedGreen = makeMat('mat_mon_led_green', 'emissive_core', {
    color: '#2EE66B', roughness: 0.16, metalness: 0.08,
    emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.35,
    nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_mon_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#07131D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(46, 230, 107, 0.14)';
    ctx2d.lineWidth = 1;
    for (let x = 24; x < w; x += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 24; y < h; y += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#0F2537';
    ctx2d.fillRect(0, 0, w, 40);
    ctx2d.fillStyle = '#A8D8FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ICU BED 04  |  ADULT  |  ECG II', 16, 26, w - 140);
    ctx2d.fillStyle = '#2EE66B';
    ctx2d.fillText('NORMAL', w - 108, 26, 94);

    // ECG QRS Waveform (Green)
    ctx2d.strokeStyle = '#2EE66B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const ecgY = 112;
    ctx2d.moveTo(14, ecgY);
    for (let cycle = 0; cycle < 3; cycle++) {
      const bx = 14 + cycle * 112;
      ctx2d.lineTo(bx + 22, ecgY);
      ctx2d.lineTo(bx + 30, ecgY - 12);
      ctx2d.lineTo(bx + 38, ecgY);
      ctx2d.lineTo(bx + 46, ecgY + 12);
      ctx2d.lineTo(bx + 54, ecgY - 52);
      ctx2d.lineTo(bx + 62, ecgY + 22);
      ctx2d.lineTo(bx + 70, ecgY);
      ctx2d.lineTo(bx + 84, ecgY - 14);
      ctx2d.lineTo(bx + 98, ecgY);
      ctx2d.lineTo(bx + 112, ecgY);
    }
    ctx2d.stroke();

    // SpO2 Pleth Waveform (Cyan)
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    const spoY = 216;
    for (let x = 14; x <= 346; x += 4) {
      const t = ((x - 14) / 76) * Math.PI * 2;
      const y = spoY - Math.pow(Math.max(0, Math.sin(t)), 1.6) * 32 - Math.max(0, Math.sin(t * 2 - 1.2)) * 8;
      if (x === 14) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    // Respiration Waveform (Amber)
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    const respY = 314;
    for (let x = 14; x <= 346; x += 6) {
      const y = respY + Math.sin((x - 14) * 0.045) * 18;
      if (x === 14) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    // Divider & Right-Side Numeric Vitals
    ctx2d.strokeStyle = '#1E3C54';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath(); ctx2d.moveTo(362, 46); ctx2d.lineTo(362, h - 14); ctx2d.stroke();

    ctx2d.fillStyle = '#2EE66B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HR  BPM', 376, 70, 120);
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('78', 376, 128, 120);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SpO2  %', 376, 178, 120);
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.fillText('99', 376, 228, 120);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('NIBP mmHg', 376, 282, 122);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('120/80', 376, 326, 122);
  }, {
    width: 512,
    height: 384,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 1.20 : 0.50,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.50,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 1.20
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mon_shell) matByName.mat_mon_shell.color.set(p.shell);
    if (matByName.mat_mon_trim) matByName.mat_mon_trim.color.set(p.trim);
    if (matByName.mat_mon_rubber) matByName.mat_mon_rubber.color.set(p.dark);
    if (matByName.mat_mon_steel) matByName.mat_mon_steel.color.set(p.steel);
    if (matByName.mat_mon_cuff) matByName.mat_mon_cuff.color.set(p.cuff);
    if (matByName.mat_mon_beacon) {
      matByName.mat_mon_beacon.color.set(g);
      setDayEmissive(matByName.mat_mon_beacon, g, 0.24);
      setNightEmissive(matByName.mat_mon_beacon, g, 1.45);
    }
    if (matByName.mat_mon_led_green) {
      setDayEmissive(matByName.mat_mon_led_green, '#2EE66B', 0.35);
      setNightEmissive(matByName.mat_mon_led_green, '#2EE66B', 1.25);
    }
    if (matByName.mat_mon_ecg_screen) {
      setDayEmissive(matByName.mat_mon_ecg_screen, '#FFFFFF', 0.50);
      setNightEmissive(matByName.mat_mon_ecg_screen, '#FFFFFF', 1.20);
    }
  });

  // 1. 5-Star Rolling Medical Base & Casters (y = 0 contact)
  const hubGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.025 * S], [0.056 * S, 0.070 * S], [0.044 * S, 0.088 * S], [0, 0.088 * S]
  ], 14);
  const baseHub = markNamedPart(makeMesh('cart_base_hub', hubGeo, matShell));
  baseHub.position.set(0, L.hubY - 0.028 * S, L.poleZ);
  animGroup.add(baseHub);
  hubGeo.dispose();

  const wheelGeo = new THREE.CylinderGeometry(L.rWheel, L.rWheel, 0.030 * S, 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rWheel * 0.45, L.rWheel * 0.45, 0.034 * S, 10);
  wheelHubGeo.rotateZ(Math.PI * 0.5);
  const stemGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.045 * S, 8);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const tipCapGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.046 * S, 0.012 * S, 1, 2.5);

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const cx = Math.cos(ang) * L.baseR;
    const cz = L.poleZ + Math.sin(ang) * L.baseR;
    makeStrutBetween(
      `cart_base_leg_${i + 1}`,
      [0, L.hubY + 0.014 * S, L.poleZ],
      [cx, L.hubY - 0.014 * S, cz],
      [0.022 * S, 0.018 * S],
      matShell,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    );
    const tipCap = makeMesh(`cart_leg_cap_${i + 1}`, tipCapGeo, matRubber);
    tipCap.position.set(cx, L.hubY - 0.014 * S, cz);
    tipCap.rotation.y = -ang;
    animGroup.add(tipCap);

    const stem = makeMesh(`cart_caster_stem_${i + 1}`, stemGeo, matSteel);
    stem.position.set(cx, L.hubY - 0.036 * S, cz);
    const fork = makeMesh(`cart_caster_fork_${i + 1}`, forkGeo, matSteel);
    fork.position.set(cx, L.rWheel + 0.022 * S, cz);
    fork.rotation.y = -ang;
    const wheel = makeMesh(`cart_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(cx, L.rWheel, cz);
    wheel.rotation.y = -ang;
    const wheelHub = makeMesh(`cart_caster_hub_${i + 1}`, wheelHubGeo, matTrim);
    wheelHub.position.set(cx, L.rWheel, cz);
    wheelHub.rotation.y = -ang;
    animGroup.add(stem, fork, wheel, wheelHub);
  }
  wheelGeo.dispose(); wheelHubGeo.dispose(); stemGeo.dispose(); forkGeo.dispose(); tipCapGeo.dispose();

  // 2. Central Telescoping Stainless Column & Rear Cable Spine
  const lowPoleH = L.shelfY - L.hubY;
  const lowPoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleLow, 0], [L.rPoleLow, lowPoleH], [0, lowPoleH]
  ], 14);
  const lowPole = markNamedPart(makeMesh('cart_lower_column', lowPoleGeo, matSteel));
  lowPole.position.set(0, L.hubY, L.poleZ);
  animGroup.add(lowPole);
  lowPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPoleLow + 0.014 * S, 0], [L.rPoleLow + 0.014 * S, 0.048 * S], [L.rPoleUp + 0.010 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const collar = makeMesh('cart_column_collar', collarGeo, matTrim);
  collar.position.set(0, L.shelfY - 0.008 * S, L.poleZ);
  animGroup.add(collar);
  collarGeo.dispose();

  const upPoleH = L.monPivotY - L.shelfY + 0.02 * S;
  const upPoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleUp, 0], [L.rPoleUp, upPoleH], [0, upPoleH]
  ], 14);
  const upPole = markNamedPart(makeMesh('cart_upper_column', upPoleGeo, matSteel));
  upPole.position.set(0, L.shelfY - 0.01 * S, L.poleZ);
  animGroup.add(upPole);
  upPoleGeo.dispose();

  const spineH = L.monPivotY - L.hubY - 0.10 * S;
  const cableSpine = makeMesh('cart_rear_cable_spine', makeRoundedBox(0.036 * S, spineH, 0.026 * S, 0.008 * S, 1, 2.5), matRubber);
  cableSpine.position.set(0, L.hubY + 0.05 * S + spineH * 0.5, L.poleZ - L.rPoleLow - 0.006 * S);
  animGroup.add(cableSpine);

  const clipGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5);
  for (const [ci, cy] of [0.34, 0.62, 0.96].entries()) {
    const clip = makeMesh(`cart_cable_clip_${ci + 1}`, clipGeo, matTrim);
    clip.position.set(0, cy * S, L.poleZ - L.rPoleLow - 0.006 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Ergonomic Medical Work Shelf, Anti-Slip Mat & Push Handle
  const shelfMesh = markNamedPart(makeMesh(
    'cart_work_shelf',
    makeRoundedBox(L.shelfW, L.shelfThick, L.shelfD, 0.014 * S, 2, L.smoothness),
    matShell
  ));
  shelfMesh.position.set(0, L.shelfY - L.shelfThick * 0.5, L.shelfZ);
  animGroup.add(shelfMesh);

  const shelfMat = makeMesh(
    'cart_shelf_pad',
    makeRoundedBox(L.shelfW - 0.056 * S, 0.008 * S, L.shelfD - 0.056 * S, 0.004 * S, 1, 2.6),
    matRubber
  );
  shelfMat.position.set(0, L.shelfY + 0.004 * S, L.shelfZ);
  animGroup.add(shelfMat);

  const pushBarGeo = makeTaperedTube([
    [-L.shelfW * 0.40, L.shelfY - 0.008 * S, L.shelfZ + L.shelfD * 0.48],
    [-L.shelfW * 0.38, L.shelfY + 0.012 * S, L.shelfZ + L.shelfD * 0.50 + 0.072 * S],
    [0, L.shelfY + 0.014 * S, L.shelfZ + L.shelfD * 0.50 + 0.080 * S],
    [L.shelfW * 0.38, L.shelfY + 0.012 * S, L.shelfZ + L.shelfD * 0.50 + 0.072 * S],
    [L.shelfW * 0.40, L.shelfY - 0.008 * S, L.shelfZ + L.shelfD * 0.48]
  ], 0.013 * S, 22, 10);
  const pushBar = markNamedPart(makeMesh('cart_push_handle', pushBarGeo, matSteel));
  animGroup.add(pushBar);
  pushBarGeo.dispose();

  const gripGeo = makeRoundedBox(0.18 * S, 0.032 * S, 0.032 * S, 0.012 * S, 1, 2.4);
  const pushGrip = makeMesh('cart_push_grip', gripGeo, matTrim);
  pushGrip.position.set(0, L.shelfY + 0.014 * S, L.shelfZ + L.shelfD * 0.50 + 0.078 * S);
  animGroup.add(pushGrip);
  gripGeo.dispose();

  // 4. Under-Shelf Drawer Housing & Sliding Medical Supply Drawer (prismatic_slide)
  const bayGeo = makeRecessedPanel(
    L.drawerW + 0.044 * S,
    L.drawerH + 0.032 * S,
    L.drawerD + 0.032 * S,
    0.018 * S,
    L.drawerD + 0.012 * S,
    0.006 * S,
    { upAxis: '+z' }
  );
  const drawerBay = markNamedPart(makeMesh('cart_drawer_bay', bayGeo, matShell));
  drawerBay.position.set(0, L.drawerY, L.shelfZ);
  animGroup.add(drawerBay);
  bayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_supply_pivot',
    animGroup,
    [0, L.drawerY, L.shelfZ + L.drawerD * 0.5 + 0.016 * S],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh(
    'cart_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.008 * S, 2, 2.5)),
    matShell
  );
  drawerFront.position.set(0, 0, 0.006 * S);
  const drawerStripe = makeMesh('cart_drawer_stripe', makeRoundedBox(L.drawerW * 0.86, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.6), matTrim);
  drawerStripe.position.set(0, L.drawerH * 0.30, 0.017 * S);
  const drawerPull = makeMesh('cart_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, -0.006 * S, 0.024 * S);
  drawerOff.add(drawerFront, drawerStripe, drawerPull);

  // Interior Supply Packs inside Drawer
  const padPackGeo = makeRoundedBox(0.095 * S, 0.028 * S, 0.12 * S, 0.006 * S, 1, 2.5);
  const padPack1 = makeMesh('drawer_electrode_pack_1', padPackGeo, matTrim);
  padPack1.position.set(-0.075 * S, -L.drawerH * 0.24, -L.drawerD * 0.45);
  const padPack2 = makeMesh('drawer_electrode_pack_2', padPackGeo, matCuff);
  padPack2.position.set(0.065 * S, -L.drawerH * 0.24, -L.drawerD * 0.52);
  padPack2.rotation.y = 0.18;
  drawerOff.add(padPack1, padPack2);
  padPackGeo.dispose();

  // 5. Articulated Heart Monitor Head (monitor_tilt_pivot)
  const mountYoke = makeMesh('monitor_mount_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, 2.5)), matSteel);
  mountYoke.position.set(0, L.monPivotY - 0.020 * S, L.poleZ);
  animGroup.add(mountYoke);

  const monPivot = markNamedPart(mountPivotAtLocal('monitor_tilt_pivot', animGroup, [0, L.monPivotY, L.poleZ], {
    role: 'monitor_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 25] },
    defaultOpenRatio: openAmount
  }));
  const monOff = makeOffsetGroup(monPivot, 'monitor_tilt_offset', { rot: [-0.07 - openAmount * 0.14, 0, 0] });

  const monCenterY = 0.085 * S;
  const monCenterZ = 0.055 * S;
  const monFrontZ = monCenterZ + L.monD * 0.5;
  const monBackZ = monCenterZ - L.monD * 0.5;

  const monChassis = markNamedPart(makeMesh(
    'monitor_chassis',
    makeRoundedBox(L.monW, L.monH, L.monD, 0.026 * S, 2, L.smoothness),
    matShell
  ));
  monChassis.position.set(0, monCenterY, monCenterZ);
  monOff.add(monChassis);

  // Accent Rubber Corner Bumpers on Monitor
  const bumperGeo = makeRoundedBox(0.044 * S, 0.044 * S, L.monD + 0.012 * S, 0.014 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`monitor_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.monW * 0.5 - 0.018 * S), monCenterY + sy * (L.monH * 0.5 - 0.018 * S), monCenterZ);
      monOff.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Recessed Front Display Bay + 512x384 ECG Decal + Front Glass
  const bayW = L.monW * 0.72;
  const bayH = L.monH * 0.76;
  const bayX = 0.042 * S;
  const bayD = 0.028 * S;
  const bayRecess = 0.015 * S;
  const bayZ = monFrontZ + 0.010 * S;

  const screenBayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.016 * S, bayRecess, 0.005 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('monitor_screen_bezel', screenBayGeo, matRubber));
  screenBay.position.set(bayX, monCenterY, bayZ);
  monOff.add(screenBay);
  screenBayGeo.dispose();

  const scrW = bayW - 0.036 * S;
  const scrH = bayH - 0.036 * S;
  const screenPlate = makeMesh(
    'monitor_screen_plate',
    makeRoundedBox(scrW, scrH, 0.008 * S, 0.002 * S, 1, 2.6),
    matRubber
  );
  screenPlate.position.set(bayX, monCenterY, bayZ + bayD * 0.5 - bayRecess + 0.005 * S);
  monOff.add(screenPlate);

  mountSurfaceDecal('monitor_ecg_display', screenPlate, matScreenDecal, [scrW - 0.006 * S, scrH - 0.006 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: monOff
  });

  const screenGlass = makeMesh(
    'monitor_screen_glass',
    makeRoundedBox(scrW, scrH, 0.003 * S, 0.001 * S, 1, 2.8),
    matGlass,
    false
  );
  screenGlass.position.set(bayX, monCenterY, bayZ + bayD * 0.5 - 0.003 * S);
  monOff.add(screenGlass);

  // Right-Side Control Strip (Viewer-Right = -X)
  const ctrlX = -L.monW * 0.375;
  const ctrlPanel = makeMesh('monitor_control_strip', makeRoundedBox(0.072 * S, bayH, 0.014 * S, 0.006 * S, 1, 2.6), matRubber);
  ctrlPanel.position.set(ctrlX, monCenterY, monFrontZ + 0.004 * S);
  monOff.add(ctrlPanel);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const navDial = markNamedPart(makeMesh('monitor_nav_dial', dialGeo, matSteel));
  navDial.rotation.x = Math.PI * 0.5;
  navDial.position.set(ctrlX, monCenterY - 0.068 * S, monFrontZ + 0.010 * S);
  monOff.add(navDial);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [bi, by] of [0.075, 0.044, 0.013, -0.018].entries()) {
    const btn = makeMesh(`monitor_softkey_${bi + 1}`, btnGeo, bi === 0 ? matTrim : matShell);
    btn.position.set(ctrlX, monCenterY + by * S, monFrontZ + 0.012 * S);
    monOff.add(btn);
  }
  btnGeo.dispose();

  const pwrLed = makeMesh('monitor_power_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matLedGreen, false);
  pwrLed.position.set(ctrlX + 0.014 * S, monCenterY + 0.106 * S, monFrontZ + 0.012 * S);
  const almLed = makeMesh('monitor_alarm_led', new THREE.SphereGeometry(0.008 * S, 8, 6), matBeacon, false);
  almLed.position.set(ctrlX - 0.014 * S, monCenterY + 0.106 * S, monFrontZ + 0.012 * S);
  monOff.add(pwrLed, almLed);

  // Top Carry Handle & Asymmetric Alarm Beacon Dome
  const handleGeo = makeTaperedTube([
    [-L.monW * 0.24, monCenterY + L.monH * 0.5 - 0.01 * S, monCenterZ],
    [-L.monW * 0.20, monCenterY + L.monH * 0.5 + 0.056 * S, monCenterZ],
    [L.monW * 0.20, monCenterY + L.monH * 0.5 + 0.056 * S, monCenterZ],
    [L.monW * 0.24, monCenterY + L.monH * 0.5 - 0.01 * S, monCenterZ]
  ], 0.014 * S, 20, 10);
  const topHandle = markNamedPart(makeMesh('monitor_carry_handle', handleGeo, matSteel));
  monOff.add(topHandle);
  handleGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.016 * S], [0.024 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.014 * S, 0.034 * S], [0, 0.038 * S]
  ], 12);
  const beaconBase = makeMesh('monitor_beacon_collar', beaconBaseGeo, matSteel);
  beaconBase.position.set(L.monW * 0.34, monCenterY + L.monH * 0.5 - 0.004 * S, monCenterZ + 0.01 * S);
  const beaconDome = markNamedPart(makeMesh('monitor_alarm_beacon', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(L.monW * 0.34, monCenterY + L.monH * 0.5 + 0.014 * S, monCenterZ + 0.01 * S);
  monOff.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose(); beaconDomeGeo.dispose();

  // Left Side (+X) Sensor Connector Module
  const portBayGeo = makeRecessedPanel(0.020 * S, 0.16 * S, 0.085 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+x' });
  const portBay = makeMesh('monitor_sensor_port_bay', portBayGeo, matRubber);
  portBay.position.set(L.monW * 0.5 + 0.004 * S, monCenterY - 0.02 * S, monCenterZ);
  monOff.add(portBay);
  portBayGeo.dispose();

  const portGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 10);
  portGeo.rotateZ(Math.PI * 0.5);
  for (const [pi, py] of [0.042, 0.0, -0.042].entries()) {
    const port = makeMesh(`monitor_sensor_port_${pi + 1}`, portGeo, pi === 0 ? matLedGreen : (pi === 1 ? matTrim : matSteel));
    port.position.set(L.monW * 0.5 + 0.012 * S, monCenterY - 0.02 * S + py * S, monCenterZ);
    monOff.add(port);
  }
  portGeo.dispose();

  // Rear Service Panel, VESA Bracket & Cooling Louvers (BACK 3/4 Polish)
  const rearBayGeo = makeRecessedPanel(L.monW * 0.72, L.monH * 0.66, 0.020 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('monitor_rear_service_bay', rearBayGeo, matRubber));
  rearBay.position.set(0, monCenterY, monBackZ - 0.004 * S);
  monOff.add(rearBay);
  rearBayGeo.dispose();

  const vesaPlate = makeMesh('monitor_vesa_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matSteel);
  vesaPlate.position.set(0, monCenterY - 0.04 * S, monBackZ - 0.010 * S);
  monOff.add(vesaPlate);

  makeStrutBetween('monitor_tilt_arm', [0, 0, 0], [0, monCenterY - 0.04 * S, monBackZ - 0.012 * S], 0.020 * S, matSteel, { parent: monOff, embed: 0.016 * S });

  const louverGeo = makeRoundedBox(0.24 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`monitor_rear_louver_${li + 1}`, louverGeo, matShell);
    louver.position.set(0, monCenterY + (0.045 + li * 0.020) * S, monBackZ - 0.010 * S);
    monOff.add(louver);
  }
  louverGeo.dispose();

  // 6. Optional Sensor Basket, Coiled ECG Lead Cable & Blood Pressure Cuff
  if (hasSensorBasket) {
    const bskY = L.shelfY - 0.30 * S;
    const bskZ = L.poleZ + 0.135 * S;
    const bskClamp = makeMesh('basket_pole_clamp', makeRoundedBox(0.088 * S, 0.048 * S, 0.088 * S, 0.010 * S, 1, 2.5), matSteel);
    bskClamp.position.set(0, bskY + 0.02 * S, L.poleZ);
    animGroup.add(bskClamp);

    makeStrutBetween('basket_mount_bridge', [0, bskY + 0.02 * S, L.poleZ], [0, bskY + 0.02 * S, bskZ - 0.07 * S], 0.015 * S, matSteel, { parent: animGroup, embed: 0.016 * S });

    const basketGeo = makeRecessedPanel(0.26 * S, 0.14 * S, 0.16 * S, 0.016 * S, 0.115 * S, 0.006 * S, { upAxis: '+y' });
    const basketMesh = markNamedPart(makeMesh('cart_sensor_basket', basketGeo, matShell));
    basketMesh.position.set(0, bskY, bskZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const basketRim = makeMesh('cart_basket_trim', makeRoundedBox(0.268 * S, 0.018 * S, 0.168 * S, 0.006 * S, 1, 2.5), matTrim);
    basketRim.position.set(0, bskY + 0.068 * S, bskZ);
    animGroup.add(basketRim);

    const bpCuff = makeMesh('basket_bp_cuff', makeRoundedBox(0.11 * S, 0.065 * S, 0.095 * S, 0.020 * S, 2, 2.3), matCuff);
    bpCuff.position.set(-0.045 * S, bskY + 0.015 * S, bskZ);
    bpCuff.rotation.y = 0.22;
    const spoClip = makeMesh('basket_spo2_clip', makeRoundedBox(0.038 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.4), matTrim);
    spoClip.position.set(0.062 * S, bskY + 0.012 * S, bskZ + 0.012 * S);
    spoClip.rotation.set(0.15, -0.35, 0.10);
    animGroup.add(bpCuff, spoClip);

    const ecgCableGeo = makeTaperedTube([
      [L.monW * 0.5 + 0.014 * S, L.monPivotY + 0.065 * S, L.poleZ + 0.055 * S],
      [L.monW * 0.5 + 0.065 * S, L.monPivotY - 0.06 * S, L.poleZ + 0.065 * S],
      [0.24 * S, L.shelfY + 0.04 * S, L.shelfZ + 0.06 * S],
      [0.21 * S, L.shelfY - 0.14 * S, bskZ + 0.04 * S],
      [0.068 * S, bskY + 0.032 * S, bskZ + 0.015 * S]
    ], 0.007 * S, 24, 8);
    const ecgCable = markNamedPart(makeMesh('monitor_ecg_lead_cable', ecgCableGeo, matRubber));
    animGroup.add(ecgCable);
    ecgCableGeo.dispose();

    // Side Cable Hook on -X side of column
    const sideHookGeo = makeTaperedTube([
      [-L.rPoleUp, L.shelfY + 0.16 * S, L.poleZ],
      [-0.088 * S, L.shelfY + 0.16 * S, L.poleZ],
      [-0.098 * S, L.shelfY + 0.20 * S, L.poleZ]
    ], 0.008 * S, 12, 8);
    const sideHook = makeMesh('cart_cable_hook', sideHookGeo, matSteel);
    animGroup.add(sideHook);
    sideHookGeo.dispose();
  }

  // 7. Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY + 0.008 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', monOff, [0, monCenterY + L.monH * 0.5 + 0.056 * S, monCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_heart_monitor_cart',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(monOff, {
    name: 'col_heart_monitor_head',
    type: 'box',
    parentNode: monOff,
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