// Asset: hospital_defibrillator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical biphasic defibrillator & crash-cart workstation with articulated drawer & protective shield

export const meta = {
  id: 'hospital_defibrillator',
  name: 'Hospital Defibrillator',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'medical_equipment', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'defibrillator', 'aed', 'medical', 'crash_cart', 'emergency'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front worktop tray surface on the crash cart deck for medical instruments or clipboards',
    interior_socket: 'Inside the top emergency supply drawer cavity for vials, electrodes, or gel bottles',
    top_stack: 'Top surface of the protective control shield for lightweight clinical accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_red',
      options: ['clinical_red', 'icu_teal', 'trauma_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.60,
      max: 0.88,
      step: 0.04
    },
    hasOxygenTank: {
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
      label: 'Code Blue Crash Cart',
      values: { colorway: 'clinical_red', accentColor: '', cartWidth: 0.72, hasOxygenTank: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic AED Cart',
      values: { colorway: 'icu_teal', accentColor: '', cartWidth: 0.60, hasOxygenTank: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Trauma Bay Wide Cart',
      values: { colorway: 'trauma_yellow', accentColor: '', cartWidth: 0.88, hasOxygenTank: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night ER Active Monitor',
      values: { colorway: 'clinical_red', accentColor: '#FF4D2E', cartWidth: 0.76, hasOxygenTank: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'ICU Clean Cart (No O2)',
      values: { colorway: 'icu_teal', accentColor: '#00E5FF', cartWidth: 0.80, hasOxygenTank: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'hospital_patient_bed',
    'hospital_vital_monitor',
    'hospital_medicine_cabinet'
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

  const colorway = pick(options.colorway, ['clinical_red', 'icu_teal', 'trauma_yellow'], 'clinical_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.60, 0.88, 0.72);
  const hasOxygenTank = options.hasOxygenTank !== undefined ? Boolean(options.hasOxygenTank) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasOxygenTank, openAmount, nightMode, scale: scaleVal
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
    clinical_red:  { shell: '#F1F5F9', accent: '#D6383E', dark: '#2E3540', steel: '#C0CBD6', o2: '#2B8A5B', glow: '#FF5722', ecg: '#22C55E' },
    icu_teal:      { shell: '#EEF4F7', accent: '#1F8A9C', dark: '#2A333E', steel: '#C2CDD8', o2: '#2C7A7B', glow: '#00E5FF', ecg: '#38BDF8' },
    trauma_yellow: { shell: '#F5F4EE', accent: '#E2A422', dark: '#30343B', steel: '#BAC5D0', o2: '#3B8C5A', glow: '#FF9E2C', ecg: '#4ADE80' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.54 * S;
  const casterH = 0.105 * S;
  const bumperH = 0.048 * S;
  const deckY = 0.80 * S;
  const topThick = 0.046 * S;
  const bodyH = deckY - casterH - bumperH - topThick + 0.012 * S;
  const bodyCenterY = casterH + bumperH + bodyH * 0.5 - 0.006 * S;
  const drawerW = cartW - 0.10 * S;
  const drawerH = 0.135 * S;
  const drawerD = cartD - 0.08 * S;
  const drawerY = deckY - topThick - drawerH * 0.5 - 0.025 * S;
  const drawerStroke = 0.28 * S;
  const defibW = Math.min(cartW * 0.68, 0.46 * S);
  const defibH = 0.30 * S;
  const defibD = 0.28 * S;
  const defibZ = -0.05 * S;
  const rWheel = 0.046 * S;
  const rTank = 0.068 * S;
  const rDial = 0.036 * S;
  const rGauge = 0.024 * S;
  const rCable = 0.0085 * S;
  const shieldHingeY = deckY + defibH * 0.44;
  const shieldHingeZ = defibZ + defibD * 0.50;

  const L = strictLayout({
    S, cartW, cartD, casterH, bumperH, deckY, topThick, bodyH, bodyCenterY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    defibW, defibH, defibD, defibZ,
    rWheel, rTank, rDial, rGauge, rCable,
    shieldHingeY, shieldHingeZ, hasOxygenTank
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_defib_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_defib_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.46, metalness: 0.05
  });
  const matDark = makeMat('mat_defib_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_defib_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaddle = makeMat('mat_defib_paddle', 'metal_hardware', {
    color: '#D5DEE6', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matO2 = makeMat('mat_defib_o2', 'secondary_trim', {
    color: pal.o2, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.55
  });
  const matGlass = makeMat('mat_defib_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_defib_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEcgDecal = makeCanvasDecal('mat_defib_ecg_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx2d.lineWidth = 1;
    for (let gx = 24; gx < w; gx += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 12); ctx2d.lineTo(gx, h - 12); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 28) {
      ctx2d.beginPath(); ctx2d.moveTo(12, gy); ctx2d.lineTo(w - 12, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#132436';
    ctx2d.fillRect(12, 12, w - 24, 38);
    ctx2d.fillStyle = '#E2F1FA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('BIPHASIC AED · 200 J READY', 22, 38, w - 150);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillText('SYNC ON', w - 118, 38, 100);

    ctx2d.strokeStyle = '#22C55E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const midY = 124;
    ctx2d.moveTo(18, midY);
    for (let c = 0; c < 3; c++) {
      const bx = 24 + c * 112;
      ctx2d.lineTo(bx + 18, midY);
      ctx2d.lineTo(bx + 26, midY - 12);
      ctx2d.lineTo(bx + 34, midY);
      ctx2d.lineTo(bx + 42, midY + 10);
      ctx2d.lineTo(bx + 50, midY - 58);
      ctx2d.lineTo(bx + 58, midY + 22);
      ctx2d.lineTo(bx + 66, midY);
      ctx2d.lineTo(bx + 82, midY - 16);
      ctx2d.lineTo(bx + 96, midY);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#38BDF8';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    const pleY = 212;
    ctx2d.moveTo(18, pleY);
    for (let x = 18; x < 350; x += 6) {
      const y = pleY - Math.pow(Math.max(0, Math.sin((x - 18) * 0.085)), 2) * 32;
      ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#22C55E';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('78', 382, 134, 112);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('HR BPM', 384, 156, 112);

    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('99%', 382, 224, 112);
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('SpO2 PLETH', 382, 246, 112);

    ctx2d.fillStyle = '#FF5722';
    ctx2d.fillRect(18, h - 46, 148, 30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SHOCK ADVISED', 26, h - 25, 132);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('LEAD II   1mV   25mm/s', 184, h - 25, 300);
  }, {
    width: 512, height: 320, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: pal.ecg, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: pal.ecg, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.ecg, nightEmissiveIntensity: 1.25
  });

  const matDialDecal = makeCanvasDecal('mat_defib_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
    ctx2d.fillStyle = '#1E2530';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();
    const labels = ['OFF', 'MON', '50J', '100', '150', '200'];
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < labels.length; i++) {
      const ang = (-140 + i * 56) * Math.PI / 180;
      const lx = cx + Math.cos(ang) * (r * 0.72);
      const ly = cy + Math.sin(ang) * (r * 0.72);
      ctx2d.fillStyle = i >= 4 ? '#FF5722' : '#E2E8F0';
      ctx2d.fillText(labels[i], lx, ly, 44);
    }
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.12, clipCircle: true });

  const matBadgeDecal = makeCanvasDecal('mat_defib_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6383E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#D6383E';
    ctx2d.fillRect(24, 20, 14, 56);
    ctx2d.fillRect(10, 41, 42, 14);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DEFIBRILLATOR', 66, 44, w - 78);
    ctx2d.fillStyle = '#D6383E';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('EMERGENCY CODE BLUE', 66, 72, w - 78);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.06, transparent: false });

  const matGaugeDecal = makeCanvasDecal('mat_defib_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#EF4444';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.8, Math.PI * 1.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#22C55E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.15, Math.PI * 2.1); ctx2d.stroke();
    ctx2d.strokeStyle = '#0F172A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.58, cy - r * 0.38); ctx2d.stroke();
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 PSI', cx, cy + r * 0.48, 56);
  }, { width: 128, height: 128, roughness: 0.24, metalness: 0.10, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_defib_shell) matByName.mat_defib_shell.color.set(p.shell);
    if (matByName.mat_defib_accent) matByName.mat_defib_accent.color.set(p.accent);
    if (matByName.mat_defib_dark) matByName.mat_defib_dark.color.set(p.dark);
    if (matByName.mat_defib_steel) matByName.mat_defib_steel.color.set(p.steel);
    if (matByName.mat_defib_o2) matByName.mat_defib_o2.color.set(p.o2);
    if (matByName.mat_defib_glow) {
      matByName.mat_defib_glow.color.set(gHex);
      setDayEmissive(matByName.mat_defib_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_defib_glow, gHex, 1.45);
    }
    if (matByName.mat_defib_ecg_decal) {
      setDayEmissive(matByName.mat_defib_ecg_decal, p.ecg, 0.35);
      setNightEmissive(matByName.mat_defib_ecg_decal, p.ecg, 1.25);
    }
  });

  // 1. Mobile Crash-Cart Casters & Protective Rubber Bumper
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.82, -0.018 * S], [L.rWheel, -0.012 * S],
    [L.rWheel, 0.012 * S], [L.rWheel * 0.82, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  const brakeGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cartW * 0.5 - 0.075 * S);
      const cz = sz * (L.cartD * 0.5 - 0.075 * S);
      const wheel = makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matDark);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      const yoke = makeMesh(`cart_caster_yoke_${tag}`, yokeGeo, matSteel);
      yoke.position.set(cx, L.rWheel + 0.036 * S, cz);
      animGroup.add(wheel, yoke);
      if (sz > 0) {
        const brake = makeMesh(`cart_caster_brake_${tag}`, brakeGeo, matAccent);
        brake.position.set(cx, L.rWheel + 0.022 * S, cz + 0.032 * S);
        brake.rotation.x = 0.28;
        animGroup.add(brake);
      }
    }
  }
  wheelGeo.dispose(); yokeGeo.dispose(); brakeGeo.dispose();

  const bumper = markNamedPart(makeMesh('cart_bumper_base', makeRoundedBox(L.cartW + 0.044 * S, L.bumperH, L.cartD + 0.044 * S, 0.022 * S, 2, 2.3), matDark));
  bumper.position.set(0, L.casterH + L.bumperH * 0.5, 0);
  animGroup.add(bumper);

  // 2. Cart Cabinet Chassis, Lower Drawers & Recessed Rear Service Bay
  const cabinetBody = markNamedPart(makeMesh('cart_cabinet_body', makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.020 * S, 2, smoothVal), matShell));
  cabinetBody.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabinetBody);

  const lowDrawerH = 0.145 * S;
  const botDrawerH = 0.185 * S;
  const midY = L.drawerY - L.drawerH * 0.5 - lowDrawerH * 0.5 - 0.016 * S;
  const botY = midY - lowDrawerH * 0.5 - botDrawerH * 0.5 - 0.016 * S;

  const midDrawerFace = makeMesh('cart_drawer_mid_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, lowDrawerH, 0.022 * S, 0.008 * S, 2, 2.5)), matAccent);
  midDrawerFace.position.set(0, midY, L.cartD * 0.5 + 0.008 * S);
  const midPull = makeMesh('cart_drawer_mid_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.46, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matSteel);
  midPull.position.set(0, midY + 0.022 * S, L.cartD * 0.5 + 0.024 * S);

  const botDrawerFace = makeMesh('cart_drawer_bot_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, botDrawerH, 0.022 * S, 0.008 * S, 2, 2.5)), matShell);
  botDrawerFace.position.set(0, botY, L.cartD * 0.5 + 0.008 * S);
  const botPull = makeMesh('cart_drawer_bot_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.46, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matSteel);
  botPull.position.set(0, botY + 0.048 * S, L.cartD * 0.5 + 0.024 * S);
  animGroup.add(midDrawerFace, midPull, botDrawerFace, botPull);

  mountSurfaceDecal('cart_front_badge', botDrawerFace, matBadgeDecal, [Math.min(0.28 * S, L.drawerW * 0.56), 0.092 * S], {
    face: '+z',
    offsetUV: [0, -0.026 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear (-Z) service panel, cooling louvers & power cord wrap
  const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', makeRecessedPanel(L.cartW - 0.10 * S, L.bodyH - 0.10 * S, 0.032 * S, 0.026 * S, 0.016 * S, 0.006 * S), matShell));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.bodyCenterY, -L.cartD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.cartW * 0.46, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const louv = makeMesh(`cart_rear_louver_${i + 1}`, louverGeo, matDark);
    louv.position.set(0, L.bodyCenterY + 0.14 * S - i * 0.032 * S, -L.cartD * 0.5 - 0.014 * S);
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.048 * S, 0.006 * S, 1, 2.5));
  for (const [ci, cy] of [[1, L.bodyCenterY - 0.08 * S], [2, L.bodyCenterY - 0.20 * S]]) {
    const cleat = makeMesh(`cart_cord_cleat_${ci}`, cleatGeo, matSteel);
    cleat.position.set(L.cartW * 0.22, cy, -L.cartD * 0.5 - 0.024 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const cordPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([
      L.cartW * 0.22 + Math.cos(a) * 0.034 * S,
      L.bodyCenterY - 0.14 * S + Math.sin(a) * 0.072 * S,
      -L.cartD * 0.5 - 0.032 * S
    ]);
  }
  const powerCord = makeMesh('cart_rear_power_cord', makeTaperedTube(cordPts, L.rCable * 0.85, 20, 7, { closed: true }), matDark);
  animGroup.add(powerCord);

  // 3. Articulated Top Supply Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.drawerY, L.cartD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerTray = markNamedPart(makeMesh('cart_drawer_top_tray', makeRecessedPanel(L.drawerW - 0.024 * S, L.drawerH - 0.016 * S, L.drawerD, 0.018 * S, (L.drawerH - 0.016 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matShell));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5);
  const topDrawerFace = makeMesh('cart_drawer_top_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, 2.5)), matAccent);
  topDrawerFace.position.set(0, 0, 0.010 * S);
  const topDrawerPull = makeMesh('cart_drawer_top_pull', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.46, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matSteel);
  topDrawerPull.position.set(0, 0.016 * S, 0.028 * S);
  drawerOff.add(drawerTray, topDrawerFace, topDrawerPull);

  // Interior emergency gel bottles & electrode pad pouch
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.068 * S], [0.012 * S, 0.082 * S], [0.012 * S, 0.098 * S], [0, 0.098 * S]
  ], 10);
  for (const [bi, bx] of [[1, -L.drawerW * 0.24], [2, -L.drawerW * 0.12]]) {
    const bottle = makeMesh(`drawer_gel_bottle_${bi}`, bottleGeo, matO2);
    bottle.position.set(bx, -L.drawerH * 0.34, -L.drawerD * 0.36);
    drawerOff.add(bottle);
  }
  bottleGeo.dispose();

  const padKit = makeMesh('drawer_electrode_kit', makeRoundedBox(0.14 * S, 0.048 * S, 0.12 * S, 0.008 * S, 1, 2.5), matSteel);
  padKit.position.set(L.drawerW * 0.16, -L.drawerH * 0.16, -L.drawerD * 0.38);
  drawerOff.add(padKit);

  // 4. Ergonomic Raised-Lip Worktop Deck & Side Push Handle
  const topDeck = markNamedPart(makeMesh('cart_worktop_deck', makeRecessedPanel(L.cartW + 0.028 * S, L.topThick, L.cartD + 0.028 * S, 0.024 * S, 0.018 * S, 0.010 * S, { upAxis: '+y' }), matShell));
  topDeck.position.set(0, L.deckY - L.topThick * 0.5, 0);
  animGroup.add(topDeck);

  const handleX = L.cartW * 0.5 + 0.058 * S;
  const handleY = L.deckY - 0.018 * S;
  const pushPts = [
    [L.cartW * 0.5 - 0.012 * S, handleY, -L.cartD * 0.32],
    [handleX, handleY, -L.cartD * 0.32],
    [handleX, handleY, L.cartD * 0.32],
    [L.cartW * 0.5 - 0.012 * S, handleY, L.cartD * 0.32]
  ];
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', makeTaperedTube(pushPts, 0.014 * S, 18, 8, { capEnds: true }), matSteel));
  animGroup.add(pushHandle);

  // 5. Hero Hospital Defibrillator Console (mounted on top deck)
  const consoleBase = markNamedPart(makeMesh('defib_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.defibW, L.defibH, L.defibD, 0.024 * S, 2, 2.4, 0.90)), matShell));
  consoleBase.position.set(0, L.deckY + L.defibH * 0.5 - 0.014 * S, L.defibZ);
  animGroup.add(consoleBase);

  // Protective top carry handle arch behind screen
  const carryPts = [
    [-L.defibW * 0.28, L.deckY + L.defibH - 0.032 * S, L.defibZ - 0.02 * S],
    [-L.defibW * 0.25, L.deckY + L.defibH + 0.062 * S, L.defibZ - 0.02 * S],
    [L.defibW * 0.25, L.deckY + L.defibH + 0.062 * S, L.defibZ - 0.02 * S],
    [L.defibW * 0.28, L.deckY + L.defibH - 0.032 * S, L.defibZ - 0.02 * S]
  ];
  const carryHandle = markNamedPart(makeMesh('defib_carry_handle', makeTaperedTube(carryPts, 0.015 * S, 16, 8, { capEnds: true }), matAccent));
  animGroup.add(carryHandle);

  // Top-right emergency readiness status beacon (localized <= 10% emissive)
  const beaconBase = makeMesh('defib_beacon_collar', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.019 * S, 0.016 * S], [0, 0.016 * S]], 10), matDark);
  beaconBase.position.set(L.defibW * 0.34, L.deckY + L.defibH - 0.018 * S, L.defibZ + 0.01 * S);
  const beaconDome = makeMesh('defib_beacon_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
  beaconDome.position.set(L.defibW * 0.34, L.deckY + L.defibH + 0.002 * S, L.defibZ + 0.01 * S);
  animGroup.add(beaconBase, beaconDome);

  // Front recessed ECG monitor bezel + 512px live waveform screen
  const screenW = L.defibW * 0.56;
  const screenH = L.defibH * 0.54;
  const screenX = -L.defibW * 0.14;
  const screenY = L.deckY + L.defibH * 0.56;
  const screenZ = L.defibZ + L.defibD * 0.48;
  const screenBezel = markNamedPart(makeMesh('defib_screen_bezel', makeRecessedPanel(screenW + 0.028 * S, screenH + 0.028 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S), matDark));
  screenBezel.position.set(screenX, screenY, screenZ);
  screenBezel.rotation.x = -0.14;
  animGroup.add(screenBezel);

  mountSurfaceDecal('defib_ecg_screen', screenBezel, matEcgDecal, [screenW - 0.004 * S, screenH - 0.004 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Right-side clinical control panel (Rotary Joules Dial + Glowing SHOCK button + Softkeys)
  const ctrlX = L.defibW * 0.30;
  const dialPlate = makeMesh('defib_dial_plate', makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial, 0.014 * S], [0, 0.014 * S]], 14), matDark);
  dialPlate.rotation.x = Math.PI * 0.5 - 0.14;
  dialPlate.position.set(ctrlX, L.deckY + L.defibH * 0.66, screenZ + 0.002 * S);
  animGroup.add(dialPlate);

  mountSurfaceDecal('defib_dial_face', dialPlate, matDialDecal, [L.rDial * 1.80, L.rDial * 1.80], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: dialPlate
  });

  const dialKnob = makeMesh('defib_dial_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matSteel);
  dialKnob.position.set(ctrlX, L.deckY + L.defibH * 0.66, screenZ + 0.022 * S);
  dialKnob.rotation.set(-0.14, 0, -0.52);
  animGroup.add(dialKnob);

  const shockCollar = makeMesh('defib_shock_collar', makeRoundedBox(0.068 * S, 0.048 * S, 0.018 * S, 0.010 * S, 1, 2.6), matDark);
  shockCollar.position.set(ctrlX, L.deckY + L.defibH * 0.38, screenZ + 0.014 * S);
  shockCollar.rotation.x = -0.14;
  const shockBtn = markNamedPart(makeMesh('defib_shock_button', makeRoundedBox(0.052 * S, 0.034 * S, 0.022 * S, 0.008 * S, 1, 2.4), matGlow, false));
  shockBtn.position.set(ctrlX, L.deckY + L.defibH * 0.38, screenZ + 0.022 * S);
  shockBtn.rotation.x = -0.14;
  animGroup.add(shockCollar, shockBtn);

  const softKeyGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let ki = 0; ki < 3; ki++) {
    const keyMesh = makeMesh(`defib_softkey_${ki + 1}`, softKeyGeo, ki === 0 ? matAccent : matSteel);
    keyMesh.position.set(screenX - screenW * 0.32 + ki * (screenW * 0.32), L.deckY + L.defibH * 0.16, screenZ + 0.024 * S);
    keyMesh.rotation.x = -0.14;
    animGroup.add(keyMesh);
  }
  softKeyGeo.dispose();

  // Rear thermal printer slot on defibrillator console
  const printerBay = makeMesh('defib_rear_printer_bay', makeRecessedPanel(L.defibW * 0.56, 0.08 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S), matDark);
  printerBay.rotation.y = Math.PI;
  printerBay.position.set(0, L.deckY + L.defibH * 0.52, L.defibZ - L.defibD * 0.48);
  animGroup.add(printerBay);

  // 6. Articulated Protective Control Shield (lid_pivot at upper rim, opens -X with full clearance)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [ctrlX, L.shieldHingeY, L.shieldHingeZ + 0.018 * S], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const shieldW = 0.092 * S;
  const shieldH = 0.072 * S;
  const shieldFrame = markNamedPart(makeMesh('defib_shock_shield_frame', makeRecessedPanel(shieldW, shieldH, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S), matAccent));
  shieldFrame.position.set(0, -shieldH * 0.45, 0.012 * S);
  const shieldPane = makeMesh('defib_shock_shield_glass', makeRoundedBox(shieldW - 0.016 * S, shieldH - 0.016 * S, 0.006 * S, 0.003 * S, 1, 2.5), matGlass, false);
  shieldPane.position.set(0, -shieldH * 0.45, 0.016 * S);
  const shieldTab = makeMesh('defib_shock_shield_tab', makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5), matSteel);
  shieldTab.position.set(0, -shieldH * 0.90, 0.024 * S);
  lidOffset.add(shieldFrame, shieldPane, shieldTab);

  // 7. Twin Docked Shock Paddles (Sternum +X, Apex -X) & Coiled Leads
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.defibW * 0.5 + 0.034 * S);
    const py = L.deckY + L.defibH * 0.42;

    const cradle = makeMesh(`defib_paddle_cradle_${tag}`, makeRoundedBox(0.064 * S, 0.14 * S, 0.15 * S, 0.012 * S, 1, 2.5), matDark);
    cradle.position.set(sgn * (L.defibW * 0.5 + 0.012 * S), py - 0.02 * S, L.defibZ + 0.01 * S);

    const plate = markNamedPart(makeMesh(`defib_paddle_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.115 * S, 0.105 * S, 0.008 * S, 2, 2.4)), matPaddle));
    plate.position.set(px, py + 0.01 * S, L.defibZ + 0.01 * S);

    const gripPts = [
      [px + sgn * 0.006 * S, py - 0.032 * S, L.defibZ + 0.01 * S],
      [px + sgn * 0.048 * S, py - 0.026 * S, L.defibZ + 0.01 * S],
      [px + sgn * 0.048 * S, py + 0.048 * S, L.defibZ + 0.01 * S],
      [px + sgn * 0.006 * S, py + 0.052 * S, L.defibZ + 0.01 * S]
    ];
    const grip = makeMesh(`defib_paddle_grip_${tag}`, makeTaperedTube(gripPts, 0.014 * S, 14, 8, { capEnds: true }), matAccent);
    const thumbBtn = makeMesh(`defib_paddle_trigger_${tag}`, new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    thumbBtn.position.set(px + sgn * 0.052 * S, py + 0.044 * S, L.defibZ + 0.01 * S);
    animGroup.add(cradle, plate, grip, thumbBtn);

    const leadPts = [];
    for (let li = 0; li <= 14; li++) {
      const t = li / 14;
      const lx = (px + sgn * 0.012 * S) * (1 - t) + (sgn * L.defibW * 0.22) * t + sgn * Math.sin(t * Math.PI) * 0.04 * S;
      const ly = (py - 0.045 * S) * (1 - t) + (L.deckY + 0.035 * S) * t - Math.sin(t * Math.PI) * 0.035 * S + Math.sin(t * Math.PI * 6) * 0.008 * S;
      const lz = (L.defibZ + 0.045 * S) * (1 - t) + (L.defibZ + L.defibD * 0.48) * t + Math.cos(t * Math.PI * 6) * 0.008 * S;
      leadPts.push([lx, ly, lz]);
    }
    const lead = makeMesh(`defib_paddle_lead_${tag}`, makeTaperedTube(leadPts, L.rCable, 20, 7, { capEnds: true }), matDark);
    animGroup.add(lead);
  }

  // 8. Optional Side-Mounted Medical Oxygen Cylinder (structure knob)
  if (L.hasOxygenTank) {
    const tx = -L.cartW * 0.5 - L.rTank - 0.022 * S;
    const tz = -L.cartD * 0.14;
    const tankBaseY = L.casterH + L.bumperH + 0.02 * S;
    const tankH = 0.54 * S;

    const cup = makeMesh('o2_support_cup', makeLatheProfile([
      [0, 0], [L.rTank + 0.012 * S, 0], [L.rTank + 0.012 * S, 0.06 * S], [L.rTank + 0.004 * S, 0.06 * S], [0, 0.016 * S]
    ], 14), matSteel);
    cup.position.set(tx, tankBaseY - 0.012 * S, tz);
    animGroup.add(cup);

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.92, 0.012 * S], [L.rTank, 0.04 * S],
      [L.rTank, tankH * 0.78], [L.rTank * 0.72, tankH * 0.90],
      [L.rTank * 0.30, tankH * 0.96], [L.rTank * 0.30, tankH], [0, tankH]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('o2_cylinder_tank', tankGeo, matO2));
    tankMesh.position.set(tx, tankBaseY, tz);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const regBody = makeMesh('o2_regulator_valve', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.064 * S, 0.044 * S, 0.008 * S, 1, 2.5)), matSteel);
    regBody.position.set(tx, tankBaseY + tankH + 0.028 * S, tz);
    const gaugeBody = makeMesh('o2_pressure_gauge', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.018 * S], [0, 0.018 * S]], 12), matSteel);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(tx, tankBaseY + tankH + 0.032 * S, tz + 0.022 * S);
    animGroup.add(regBody, gaugeBody);

    mountSurfaceDecal('o2_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.78, L.rGauge * 1.78], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: gaugeBody
    });

    for (const [ci, cy] of [[1, tankBaseY + tankH * 0.25], [2, tankBaseY + tankH * 0.65]]) {
      const band = makeMesh(`o2_clamp_ring_${ci}`, new THREE.TorusGeometry(L.rTank + 0.006 * S, 0.008 * S, 8, 16), matSteel);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(tx, cy, tz);
      animGroup.add(band);
      makeStrutBetween(`o2_clamp_bridge_${ci}`, [tx + L.rTank, cy, tz], [-L.cartW * 0.5 + 0.015 * S, cy, tz], 0.010 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
    }
    makeStrutBetween('o2_cup_bridge', [tx + L.rTank, tankBaseY + 0.018 * S, tz], [-L.cartW * 0.5 + 0.015 * S, tankBaseY + 0.018 * S, tz], 0.012 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckY, L.cartD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, -0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_defib_cart_main',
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