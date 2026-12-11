// Asset: medical_crash_cart | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Persona: clinical_lab_pro
export const meta = {
  id: 'medical_crash_cart',
  name: 'Medical Crash Cart',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['medical', 'hospital', 'clinic', 'cart', 'crash_cart', 'workstation', 'healthcare'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top molded work tray surface for defibrillators, medical kits, or charts',
    interior_socket: 'Inside top sliding medication drawer cavity for vials and emergency supplies',
    monitor_slot: 'Rear-left deck mount for telemetry monitors or diagnostic equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emergency_red',
      options: ['emergency_red', 'clinical_white', 'surgical_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.68,
      max: 0.92,
      step: 0.04
    },
    hasVitalMonitor: {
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
      label: 'Emergency Crash Cart',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.78, hasVitalMonitor: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Trolley',
      values: { colorway: 'clinical_white', accentColor: '', cartWidth: 0.68, hasVitalMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'ICU Telemetry Cart',
      values: { colorway: 'surgical_teal', accentColor: '', cartWidth: 0.92, hasVitalMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift ER Cart',
      values: { colorway: 'emergency_red', accentColor: '#00E5FF', cartWidth: 0.80, hasVitalMonitor: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Utility Cart',
      values: { colorway: 'clinical_white', accentColor: '#3FB950', cartWidth: 0.84, hasVitalMonitor: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_bed_electric',
    'clinic_iv_stand',
    'medical_supply_cabinet',
    'hospital_examination_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emergency_red', 'clinical_white', 'surgical_teal'], 'emergency_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.68, 0.92, 0.78);
  const hasVitalMonitor = options.hasVitalMonitor !== undefined ? Boolean(options.hasVitalMonitor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, cartWidth, hasVitalMonitor, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    emergency_red: { body: '#C93B4B', trim: '#EEF3F7', accent: '#2F6FD6', tank: '#2E8B57', led: '#00E5FF', sharps: '#D94336' },
    clinical_white: { body: '#E8EFF5', trim: '#CFD9E3', accent: '#2F6FD6', tank: '#3B8C5A', led: '#3FB950', sharps: '#E67E22' },
    surgical_teal: { body: '#2C7F8A', trim: '#EBF4F6', accent: '#E0A43B', tank: '#3A7D5C', led: '#00E5FF', sharps: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.emergency_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const rCaster = 0.055 * S;
  const bumperBotY = 0.125 * S;
  const bumperH = 0.055 * S;
  const cabBotY = 0.175 * S;
  const cabH = 0.61 * S;
  const cartW = cartWidth * S;
  const cartD = 0.52 * S;
  const trayH = 0.045 * S;
  const deckY = cabBotY + cabH + 0.018 * S;
  const drawerW = cartW - 0.095 * S;
  const drawerD = cartD - 0.08 * S;
  const topDrawerH = 0.115 * S;
  const drawerStroke = 0.26 * S;
  const rTank = 0.056 * S;
  const rPole = 0.012 * S;
  const rVial = 0.018 * S;

  const L = strictLayout({
    S, rCaster, bumperBotY, bumperH, cabBotY, cabH, cartW, cartD, trayH, deckY,
    drawerW, drawerD, topDrawerH, drawerStroke, rTank, rPole, rVial,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.04
  });
  const matRubber = makeMat('mat_cart_bumper', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: '#C4CFD9', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_cart_dark_metal', 'metal_hardware', {
    color: '#3B424D', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matAccent = makeMat('mat_cart_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.06
  });
  const matTank = makeMat('mat_cart_tank', 'secondary_trim', {
    color: pal.tank, roughness: 0.36, metalness: 0.18
  });
  const matSharps = makeMat('mat_cart_sharps', 'cloth_accent', {
    color: pal.sharps, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#BCE6F8', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.42,
    side: THREE.FrontSide, depthWrite: false
  });
  const matFluid = makeMat('mat_cart_fluid', 'secondary_trim', {
    color: '#7DD3F0', roughness: 0.16, metalness: 0.05
  });
  const matLed = makeMat('mat_cart_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cart_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5F8FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, 48, 48, 18);
    ctx2d.fillRect(43, 33, 18, 48);
    ctx2d.fillStyle = '#242A33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CODE CART', 92, 54, w - 108);
    ctx2d.fillStyle = '#5B6573';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('EMERGENCY UNIT 04', 92, 82, w - 108);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.04 });

  const matEcgScreen = makeCanvasDecal('mat_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B151D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#173242';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#28F088';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(16, 118);
    ctx2d.lineTo(90, 118); ctx2d.lineTo(108, 92); ctx2d.lineTo(124, 134);
    ctx2d.lineTo(142, 42); ctx2d.lineTo(158, 152); ctx2d.lineTo(176, 118);
    ctx2d.lineTo(255, 118); ctx2d.lineTo(272, 95); ctx2d.lineTo(286, 134);
    ctx2d.lineTo(304, 46); ctx2d.lineTo(320, 148); ctx2d.lineTo(338, 118);
    ctx2d.lineTo(378, 118);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00D8FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let x = 16; x <= 376; x += 8) {
      const y = 224 + Math.sin(x * 0.055) * 26;
      if (x === 16) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#28F088';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('72', 402, 86, 98);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('HR BPM', 402, 110, 98);
    ctx2d.fillStyle = '#00D8FF';
    ctx2d.font = 'bold 38px monospace';
    ctx2d.fillText('99%', 400, 198, 100);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('SpO2', 402, 222, 98);
    ctx2d.fillStyle = '#FFB84D';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('120/80', 392, 282, 108);
  }, {
    width: 512, height: 320, roughness: 0.14, metalness: 0.05, transparent: false,
    emissive: '#22C880', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#22C880', dayEmissiveIntensity: 0.32,
    nightEmissive: '#22C880', nightEmissiveIntensity: 1.15
  });

  const matGaugeDecal = makeCanvasDecal('mat_o2_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2E8B57';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.9); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.9, Math.PI * 2.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35); ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 8, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('O2', cx - 12, cy + 32, 36);
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.05, clipCircle: true });

  const matRearPlate = makeCanvasDecal('mat_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#272D36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB0C0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MED-CART V4.2', 20, 44, w - 40);
    ctx2d.fillStyle = '#9FB0C0';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('240V~ 50Hz INSPECTED', 20, 74, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(20, 88, 72, 16);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emergency_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_accent) matByName.mat_cart_accent.color.set(p.accent);
    if (matByName.mat_cart_tank) matByName.mat_cart_tank.color.set(p.tank);
    if (matByName.mat_cart_sharps) matByName.mat_cart_sharps.color.set(p.sharps);
    if (matByName.mat_cart_led) {
      matByName.mat_cart_led.color.set(gHex);
      setDayEmissive(matByName.mat_cart_led, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_led, gHex, 1.45);
    }
    if (matByName.mat_ecg_screen) {
      setDayEmissive(matByName.mat_ecg_screen, '#22C880', 0.32);
      setNightEmissive(matByName.mat_ecg_screen, '#22C880', 1.15);
    }
  });

  // 1. Lower Bumper Plinth & 4 Heavy-Duty Swivel Casters
  const bumperGeo = makeRoundedBox(L.cartW + 0.075 * S, L.bumperH, L.cartD + 0.075 * S, 0.024 * S, 2, 2.3);
  const bumperMesh = markNamedPart(makeMesh('cart_bumper_plinth', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.bumperBotY + L.bumperH * 0.5, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.020 * S], [L.rCaster * 0.85, -0.020 * S], [L.rCaster, -0.012 * S],
    [L.rCaster, 0.012 * S], [L.rCaster * 0.85, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCaster * 0.46, -0.022 * S], [L.rCaster * 0.46, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  const brakeGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cartW * 0.5 - 0.055 * S);
      const cz = sz * (L.cartD * 0.5 - 0.055 * S);

      const tire = markNamedPart(makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matRubber));
      tire.rotation.z = -Math.PI * 0.5;
      tire.position.set(cx, L.rCaster, cz);
      const hub = makeMesh(`cart_caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = -Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`cart_caster_fork_${tag}`, forkGeo, matDarkMetal);
      fork.position.set(cx, L.rCaster + 0.046 * S, cz);
      animGroup.add(tire, hub, fork);

      if (sz > 0) {
        const brake = makeMesh(`cart_caster_brake_${tag}`, brakeGeo, matSharps);
        brake.position.set(cx, L.rCaster + 0.042 * S, cz + 0.034 * S);
        brake.rotation.x = 0.25;
        animGroup.add(brake);
      }
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();

  // 2. Main Cabinet Body (True Front Recessed Bay) + Top Molded Tray
  const cabGeo = makeRecessedPanel(L.cartW, L.cabH, L.cartD, 0.036 * S, 0.075 * S, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cart_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.cabH - 0.02 * S, 0.032 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`cart_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matTrim);
      col.position.set(sx * (L.cartW * 0.5 - 0.008 * S), L.cabBotY + L.cabH * 0.5, sz * (L.cartD * 0.5 - 0.008 * S));
      animGroup.add(col);
    }
  }
  cornerTrimGeo.dispose();

  const trayGeo = makeRecessedPanel(L.cartW + 0.028 * S, L.trayH, L.cartD + 0.028 * S, 0.032 * S, 0.022 * S, 0.012 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cart_top_work_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.cabBotY + L.cabH + L.trayH * 0.5 - 0.006 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Stainless Perimeter Guard Rails on Top Tray
  const railY = L.deckY + 0.056 * S;
  const railHalfX = L.cartW * 0.5 - 0.012 * S;
  const railBackZ = -L.cartD * 0.5 + 0.012 * S;
  const railFrontZ = L.cartD * 0.5 - 0.045 * S;
  makeStrutBetween('cart_rail_back', [-railHalfX, railY, railBackZ], [railHalfX, railY, railBackZ], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`cart_rail_side_${tag}`, [sx * railHalfX, railY, railBackZ], [sx * railHalfX, railY, railFrontZ], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`cart_rail_post_b_${tag}`, [sx * railHalfX, L.deckY, railBackZ], [sx * railHalfX, railY, railBackZ], 0.009 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween(`cart_rail_post_f_${tag}`, [sx * railHalfX, L.deckY, railFrontZ], [sx * railHalfX, railY, railFrontZ], 0.009 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
  }

  // 3. Articulated Top Medication Drawer (prismatic_slide) + 3 Lower Drawers
  const topDrawerY = L.cabBotY + L.cabH - 0.095 * S;
  const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, topDrawerY, L.cartD * 0.5 - 0.02 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const topBoxGeo = makeRecessedPanel(L.drawerW, L.topDrawerH, L.drawerD, 0.016 * S, L.topDrawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const topBox = markNamedPart(makeMesh('drawer_top_box', topBoxGeo, matTrim));
  topBox.position.set(0, 0, -L.drawerD * 0.5);
  const topFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.topDrawerH + 0.006 * S, 0.024 * S, 0.007 * S, 2, 2.5));
  const topFront = markNamedPart(makeMesh('drawer_top_front', topFrontGeo, matTrim));
  topFront.position.set(0, 0, 0.014 * S);
  const topPull = makeMesh('drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.44, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matSteel);
  topPull.position.set(0, 0.018 * S, 0.032 * S);
  const topLed = makeMesh('drawer_lock_led', makeRoundedBox(0.044 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6), matLed, false);
  topLed.position.set(L.drawerW * 0.36, 0.018 * S, 0.028 * S);
  drawerTopOff.add(topBox, topFront, topPull, topLed);
  topBoxGeo.dispose(); topFrontGeo.dispose();

  // Interior Medication Vials & Dividers inside Top Drawer
  const vialGeo = makeLatheProfile([
    [0, 0], [L.rVial, 0], [L.rVial, 0.048 * S], [L.rVial * 0.55, 0.058 * S],
    [L.rVial * 0.65, 0.072 * S], [0, 0.072 * S]
  ], 10);
  const dividerGeo = makeRoundedBox(0.010 * S, L.topDrawerH * 0.62, L.drawerD * 0.84, 0.003 * S, 1, 2.6);
  const divider = makeMesh('drawer_top_divider', dividerGeo, matBody);
  divider.position.set(0, -0.012 * S, -L.drawerD * 0.5);
  drawerTopOff.add(divider);
  for (const [idx, vx, vz, vMat] of [
    [1, -0.14, -0.10, matAccent],
    [2, -0.07, -0.11, matSharps],
    [3, 0.08, -0.10, matTank]
  ]) {
    const vial = makeMesh(`drawer_med_vial_${idx}`, vialGeo, vMat);
    vial.position.set(vx * S, -L.topDrawerH * 0.34, vz * S);
    drawerTopOff.add(vial);
  }
  vialGeo.dispose(); dividerGeo.dispose();

  mountSurfaceDecal('drawer_top_badge', topFront, matBadgeDecal, [0.16 * S, 0.068 * S], {
    face: '+z', offsetUV: [-L.drawerW * 0.24, -0.010 * S], surfaceOffset: 0.0045 * S, parent: drawerTopOff
  });

  // Lower 3 Color-Coded Drawers
  const lowerSpecs = [
    { idx: 2, y: topDrawerY - 0.132 * S, h: 0.120 * S, stripMat: matAccent },
    { idx: 3, y: topDrawerY - 0.268 * S, h: 0.128 * S, stripMat: matSharps },
    { idx: 4, y: topDrawerY - 0.422 * S, h: 0.154 * S, stripMat: matTank }
  ];
  for (const ds of lowerSpecs) {
    const dFront = markNamedPart(makeMesh(
      `cart_drawer_front_${ds.idx}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, ds.h, 0.026 * S, 0.007 * S, 2, 2.5)),
      matTrim
    ));
    dFront.position.set(0, ds.y, L.cartD * 0.5 - 0.006 * S);
    const dStrip = makeMesh(`cart_drawer_strip_${ds.idx}`, makeRoundedBox(L.drawerW * 0.92, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6), ds.stripMat);
    dStrip.position.set(0, ds.y - ds.h * 0.28, L.cartD * 0.5 + 0.009 * S);
    const dPull = makeMesh(`cart_drawer_pull_${ds.idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.44, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matSteel);
    dPull.position.set(0, ds.y + ds.h * 0.18, L.cartD * 0.5 + 0.014 * S);
    animGroup.add(dFront, dStrip, dPull);
  }

  // 4. Side Attachments: Push Handle + Sharps Bin (-X) & Oxygen Tank (+X)
  const handleX = -L.cartW * 0.5 - 0.095 * S;
  const handleY = L.deckY + 0.025 * S;
  makeStrutBetween('cart_push_arm_f', [-L.cartW * 0.5 + 0.01 * S, L.cabBotY + L.cabH - 0.05 * S, L.cartD * 0.30], [handleX, handleY, L.cartD * 0.30], 0.013 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
  makeStrutBetween('cart_push_arm_b', [-L.cartW * 0.5 + 0.01 * S, L.cabBotY + L.cabH - 0.05 * S, -L.cartD * 0.30], [handleX, handleY, -L.cartD * 0.30], 0.013 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
  const gripMesh = markNamedPart(makeMesh('cart_push_handle', makeRoundedBox(0.032 * S, 0.032 * S, L.cartD * 0.68, 0.014 * S, 2, 2.4), matRubber));
  gripMesh.position.set(handleX, handleY, 0);
  animGroup.add(gripMesh);

  // Sharps Disposal Bin on -X Side
  const sharpsGeo = makeRoundedBox(0.11 * S, 0.22 * S, 0.15 * S, 0.016 * S, 2, 2.4, 0.90);
  const sharpsBin = markNamedPart(makeMesh('cart_sharps_bin', sharpsGeo, matSharps));
  sharpsBin.position.set(-L.cartW * 0.5 - 0.062 * S, L.cabBotY + L.cabH * 0.44, 0);
  const sharpsLid = makeMesh('cart_sharps_lid', makeRoundedBox(0.12 * S, 0.036 * S, 0.16 * S, 0.010 * S, 2, 2.5), matTrim);
  sharpsLid.position.set(-L.cartW * 0.5 - 0.062 * S, L.cabBotY + L.cabH * 0.44 + 0.122 * S, 0);
  const sharpsBracket = makeMesh('cart_sharps_bracket', makeRoundedBox(0.032 * S, 0.08 * S, 0.12 * S, 0.006 * S, 1, 2.6), matDarkMetal);
  sharpsBracket.position.set(-L.cartW * 0.5 - 0.008 * S, L.cabBotY + L.cabH * 0.46, 0);
  animGroup.add(sharpsBin, sharpsLid, sharpsBracket);
  sharpsGeo.dispose();

  // Oxygen Tank + Regulator Gauge on +X Side
  const tankX = L.cartW * 0.5 + L.rTank + 0.018 * S;
  const tankZ = -0.04 * S;
  const tankBotY = L.bumperBotY + L.bumperH + 0.015 * S;
  const tankGeo = makeLatheProfile([
    [0, 0], [L.rTank, 0], [L.rTank, 0.36 * S], [L.rTank * 0.72, 0.43 * S],
    [0.018 * S, 0.46 * S], [0.018 * S, 0.51 * S], [0, 0.51 * S]
  ], 14);
  const tankMesh = markNamedPart(makeMesh('cart_oxygen_tank', tankGeo, matTank));
  tankMesh.position.set(tankX, tankBotY, tankZ);
  const regBody = makeMesh('cart_o2_regulator', makeRoundedBox(0.056 * S, 0.046 * S, 0.048 * S, 0.008 * S, 1, 2.6), matSteel);
  regBody.position.set(tankX, tankBotY + 0.515 * S, tankZ);
  const gaugeDialGeo = makeLatheProfile([
    [0, -0.010 * S], [0.028 * S, -0.010 * S], [0.028 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const gaugeDial = makeMesh('cart_o2_gauge_dial', gaugeDialGeo, matDarkMetal);
  gaugeDial.rotation.x = Math.PI * 0.5;
  gaugeDial.position.set(tankX, tankBotY + 0.518 * S, tankZ + 0.028 * S);
  animGroup.add(tankMesh, regBody, gaugeDial);
  tankGeo.dispose(); gaugeDialGeo.dispose();

  mountSurfaceDecal('cart_o2_gauge_face', gaugeDial, matGaugeDecal, [0.048 * S, 0.048 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  for (const [bIdx, by] of [[1, tankBotY + 0.10 * S], [2, tankBotY + 0.30 * S]]) {
    const strap = makeMesh(`cart_tank_bracket_${bIdx}`, makeRoundedBox(L.rTank * 2.1 + 0.03 * S, 0.028 * S, 0.042 * S, 0.006 * S, 1, 2.6), matDarkMetal);
    strap.position.set(L.cartW * 0.5 + L.rTank * 0.9, by, tankZ);
    animGroup.add(strap);
  }

  // 5. Rear Service Panel, Louvered Vents & Power Hook (Back-3/4 Polish)
  const rearPanel = markNamedPart(makeMesh(
    'cart_rear_service_panel',
    makeRecessedPanel(L.cartW * 0.72, L.cabH * 0.68, 0.026 * S, 0.024 * S, 0.012 * S, 0.006 * S),
    matTrim
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.52, -L.cartD * 0.5 - 0.010 * S);
  animGroup.add(rearPanel);

  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`cart_rear_vent_${i + 1}`, makeRoundedBox(L.cartW * 0.44, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6), matDarkMetal);
    slat.position.set(0, L.cabBotY + 0.16 * S + i * 0.032 * S, -L.cartD * 0.5 - 0.018 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  const cordHook = makeMesh('cart_rear_cord_hook', makeRoundedBox(0.095 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6), matRubber);
  cordHook.position.set(-L.cartW * 0.24, L.cabBotY + L.cabH * 0.72, -L.cartD * 0.5 - 0.024 * S);
  animGroup.add(cordHook);

  mountSurfaceDecal('cart_rear_spec_plate', rearPanel, matRearPlate, [0.18 * S, 0.088 * S], {
    face: '-z', offsetUV: [0.10 * S, 0.10 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Optional Structure: Vital Signs ECG Monitor + IV Pole + Saline Bag
  if (hasVitalMonitor) {
    const monX = L.cartW * 0.18;
    const monZ = -L.cartD * 0.16;
    const monY = L.deckY + 0.22 * S;

    const monBase = makeMesh('cart_monitor_base', makeRoundedBox(0.14 * S, 0.022 * S, 0.12 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    monBase.position.set(monX, L.deckY + 0.010 * S, monZ);
    animGroup.add(monBase);
    makeStrutBetween('cart_monitor_stand', [monX, L.deckY + 0.015 * S, monZ], [monX, monY - 0.04 * S, monZ - 0.02 * S], 0.016 * S, matDarkMetal, { parent: animGroup, embed: 0.015 * S });

    const monHousing = markNamedPart(makeMesh('cart_vital_monitor', makeRecessedPanel(0.28 * S, 0.20 * S, 0.085 * S, 0.020 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' }), matTrim));
    monHousing.position.set(monX, monY, monZ + 0.015 * S);
    monHousing.rotation.x = -0.14;
    animGroup.add(monHousing);

    mountSurfaceDecal('cart_ecg_display', monHousing, matEcgScreen, [0.228 * S, 0.142 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.011 * S, surfaceOffset: 0.003 * S, parent: animGroup
    });

    const monLedBar = makeMesh('cart_monitor_status_led', makeRoundedBox(0.068 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6), matLed, false);
    monLedBar.position.set(monX, monY + 0.104 * S, monZ + 0.022 * S);
    animGroup.add(monLedBar);

    for (const [kIdx, kx] of [[1, -0.07], [2, 0], [3, 0.07]]) {
      const knob = makeMesh(`cart_monitor_knob_${kIdx}`, makeRoundedBox(0.022 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6), matDarkMetal);
      knob.position.set(monX + kx * S, monY - 0.086 * S, monZ + 0.058 * S);
      animGroup.add(knob);
    }

    // Telescoping IV Pole & Hanging Saline Bag on Rear-Right Corner
    const poleX = -L.cartW * 0.36;
    const poleZ = -L.cartD * 0.34;
    const poleTopY = L.deckY + 0.72 * S;
    const poleGeo = makeLatheProfile([
      [0, 0], [L.rPole * 1.45, 0], [L.rPole * 1.45, 0.28 * S],
      [L.rPole, 0.28 * S], [L.rPole, 0.72 * S], [0, 0.72 * S]
    ], 10);
    const poleMesh = markNamedPart(makeMesh('cart_iv_pole', poleGeo, matSteel));
    poleMesh.position.set(poleX, L.deckY - 0.01 * S, poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const hookGeo = makeTaperedTube([
      [poleX - 0.095 * S, poleTopY - 0.025 * S, poleZ],
      [poleX - 0.075 * S, poleTopY + 0.015 * S, poleZ],
      [poleX, poleTopY + 0.010 * S, poleZ],
      [poleX + 0.075 * S, poleTopY + 0.015 * S, poleZ],
      [poleX + 0.095 * S, poleTopY - 0.025 * S, poleZ]
    ], 0.007 * S, 14, 8);
    const hookMesh = makeMesh('cart_iv_hooks', hookGeo, matSteel);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const bagX = poleX + 0.082 * S;
    const bagY = poleTopY - 0.135 * S;
    makeStrutBetween('cart_iv_bag_loop', [bagX, poleTopY - 0.005 * S, poleZ], [bagX, bagY + 0.065 * S, poleZ], 0.004 * S, matTrim, { parent: animGroup });
    const bagOuter = markNamedPart(makeMesh('cart_iv_saline_bag', makeRoundedBox(0.082 * S, 0.135 * S, 0.036 * S, 0.014 * S, 2, 2.2), matGlass, false));
    bagOuter.position.set(bagX, bagY, poleZ);
    const bagFluid = makeMesh('cart_iv_saline_fluid', makeRoundedBox(0.066 * S, 0.092 * S, 0.024 * S, 0.010 * S, 2, 2.2), matFluid);
    bagFluid.position.set(bagX, bagY - 0.014 * S, poleZ);
    animGroup.add(bagOuter, bagFluid);

    // Compact Defibrillator Kit resting on Front-Right Deck
    const defib = markNamedPart(makeMesh('cart_defib_unit', makeRoundedBox(0.18 * S, 0.095 * S, 0.14 * S, 0.014 * S, 2, 2.4), matBody));
    defib.position.set(-L.cartW * 0.22, L.deckY + 0.046 * S, L.cartD * 0.12);
    const defibHandle = makeMesh('cart_defib_handle', makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6), matDarkMetal);
    defibHandle.position.set(-L.cartW * 0.22, L.deckY + 0.102 * S, L.cartD * 0.12);
    animGroup.add(defib, defibHandle);
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', animGroup, [L.cartW * 0.18, L.deckY, -L.cartD * 0.16], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_medical_cart',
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