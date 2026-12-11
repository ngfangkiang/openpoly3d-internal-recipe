// Asset: hospital_defibrillator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Mobile hospital crash-cart defibrillator with recessed ECG monitor, cradled paddles, sliding supply drawer, and hinged pad bay.
// Rig: hinge_mechanism (drawer_top_pivot prismatic_slide + lid_pivot rear-hinged compartment) | PBR: clinical_lab_pro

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
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_equipment', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'defibrillator', 'medical', 'cart', 'emergency', 'monitor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Cart top tray surface beside the defibrillator for medical supplies or gel bottle',
    interior_socket: 'Inside top sliding emergency supply drawer for vials and sterile kits',
    top_stack: 'Top lid deck of the defibrillator rear pad bay for clip-on status beacon or sensor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emergency_red',
      options: ['emergency_red', 'clinical_teal', 'trauma_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasIvPoleAndTank: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Emergency Red Crash Cart',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.68, hasIvPoleAndTank: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Unit',
      values: { colorway: 'clinical_teal', accentColor: '', cartWidth: 0.56, hasIvPoleAndTank: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide ICU Defib Rig',
      values: { colorway: 'emergency_red', accentColor: '', cartWidth: 0.84, hasIvPoleAndTank: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Active Monitor',
      values: { colorway: 'clinical_teal', accentColor: '#00E5FF', cartWidth: 0.72, hasIvPoleAndTank: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Trauma Amber Standby',
      values: { colorway: 'trauma_amber', accentColor: '#FF9E2C', cartWidth: 0.64, hasIvPoleAndTank: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_bed_adjustable',
    'clinic_iv_drip_stand',
    'medical_supply_cabinet',
    'patient_vital_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emergency_red', 'clinical_teal', 'trauma_amber'], 'emergency_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.56, 0.84, 0.68);
  const hasIvPoleAndTank = options.hasIvPoleAndTank !== undefined ? Boolean(options.hasIvPoleAndTank) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasIvPoleAndTank, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    emergency_red: { shell: '#EEF3F7', accent: '#D63845', drawerSub: '#E2E9F0', rubber: '#2B3038', steel: '#C2CDD8', darkMetal: '#3B424D', tank: '#2E8B57', glow: '#FF3B4E', ecg: '#22F59A' },
    clinical_teal: { shell: '#F0F6F7', accent: '#1F8A8C', drawerSub: '#DFECEE', rubber: '#2B3338', steel: '#C4D0DA', darkMetal: '#38454D', tank: '#2C7A6B', glow: '#00E5FF', ecg: '#00E5FF' },
    trauma_amber:  { shell: '#F4F2EC', accent: '#DF861D', drawerSub: '#EAE5DA', rubber: '#2F2E2B', steel: '#C4CCD4', darkMetal: '#42403C', tank: '#3B8C5A', glow: '#FF9E2C', ecg: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.emergency_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.044 * S;
  const plinthBotY = 0.092 * S;
  const plinthH = 0.052 * S;
  const plinthTopY = plinthBotY + plinthH;
  const deckY = 0.78 * S;
  const topThick = 0.042 * S;
  const cabW = cartWidth * S;
  const cabD = 0.48 * S;
  const cabBotY = plinthTopY - 0.010 * S;
  const cabTopY = deckY - topThick + 0.008 * S;
  const cabH = cabTopY - cabBotY;
  const drawerW = cabW - 0.088 * S;
  const drawerH = 0.125 * S;
  const drawerD = cabD - 0.11 * S;
  const drawerStroke = 0.24 * S;
  const drawerY = cabTopY - 0.036 * S - drawerH * 0.5;
  const defibW = Math.min(cabW * 0.66, 0.44 * S);
  const defibH = 0.26 * S;
  const defibD = 0.26 * S;
  const defibX = -cabW * 0.06;
  const defibZ = -0.025 * S;
  const defibBaseY = deckY + 0.014 * S;
  const lidW = defibW * 0.78;
  const lidD = defibD * 0.36;
  const lidThick = 0.022 * S;
  const lidHingeY = defibBaseY + defibH;
  const lidHingeZ = defibZ - defibD * 0.5 + 0.018 * S;
  const rTank = 0.056 * S;
  const rPole = 0.012 * S;
  const rDial = 0.030 * S;

  const L = strictLayout({
    S, rWheel, plinthBotY, plinthH, plinthTopY, deckY, topThick,
    cabW, cabD, cabBotY, cabTopY, cabH,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    defibW, defibH, defibD, defibX, defibZ, defibBaseY,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    rTank, rPole, rDial,
    smooth: roleProfile.smoothness || 2.35
  });

  const matShell = makeMat('mat_defib_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'none'
  });
  const matAccent = makeMat('mat_defib_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.06, weathering: 'none'
  });
  const matDrawerSub = makeMat('mat_defib_drawer_sub', 'primary_surface', {
    color: pal.drawerSub, roughness: 0.46, metalness: 0.04
  });
  const matRubber = makeMat('mat_defib_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_defib_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_defib_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTank = makeMat('mat_defib_tank', 'cloth_accent', {
    color: pal.tank, roughness: 0.36, metalness: 0.24
  });
  const matGlass = makeMat('mat_defib_glass', 'glass_clear', {
    color: '#A8E1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matSaline = makeMat('mat_defib_saline', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.14, metalness: 0.06
  });
  const matEmissive = makeMat('mat_defib_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });
  const matEcgLed = makeMat('mat_defib_ecg_led', 'emissive_core', {
    color: pal.ecg, roughness: 0.16, metalness: 0.08,
    emissive: pal.ecg, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: pal.ecg, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ecg, nightEmissiveIntensity: 1.40
  });

  const matScreenDecal = makeCanvasDecal('mat_defib_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.14)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#142638';
    ctx2d.fillRect(0, 0, w, 54);
    ctx2d.fillStyle = '#22F59A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('AED BIPHASIC 200J', 18, 36, w - 180);
    ctx2d.fillStyle = '#FF5C6C';
    ctx2d.fillText('READY', w - 122, 36, 108);

    ctx2d.strokeStyle = '#22F59A';
    ctx2d.lineWidth = 6;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    const midY = h * 0.54;
    const pts = [
      [16, midY], [84, midY], [104, midY - 14], [122, midY], [142, midY + 18],
      [162, midY - 86], [180, midY + 34], [198, midY], [224, midY - 22], [250, midY],
      [310, midY], [330, midY - 14], [348, midY], [368, midY + 18],
      [388, midY - 86], [406, midY + 34], [424, midY], [452, midY - 20], [496, midY]
    ];
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx2d.moveTo(pts[i][0], pts[i][1]);
      else ctx2d.lineTo(pts[i][0], pts[i][1]);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#0F2233';
    ctx2d.fillRect(14, h - 68, w - 28, 54);
    ctx2d.fillStyle = '#22F59A';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HR 78', 28, h - 30, 120);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('SpO2 98%', 178, h - 30, 160);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillText('SYNC ON', 362, h - 30, 130);
  }, {
    width: 512, height: 320, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.26,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.26,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matDialDecal = makeCanvasDecal('mat_defib_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#1E252E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#D63845';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.82, -Math.PI * 0.75, Math.PI * 0.25); ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF3F7';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI * 0.75 + (i / 7) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.58);
    ctx2d.lineTo(cx + 10, cy);
    ctx2d.lineTo(cx - 10, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.20 });

  const matBadgeDecal = makeCanvasDecal('mat_defib_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D63845';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D63845';
    ctx2d.fillRect(28, 36, 48, 16);
    ctx2d.fillRect(44, 20, 16, 48);
    ctx2d.fillStyle = '#1E252E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EMERGENCY AED', 96, 44, w - 114);
    ctx2d.fillStyle = '#D63845';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CODE BLUE CART', 96, 72, w - 114);
  }, { width: 320, height: 96, roughness: 0.34, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_defib_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('HIGH VOLTAGE 360J', 22, 42, w - 44);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('AC 240V · BIOMED CHECK', 22, 74, w - 44);
  }, { width: 288, height: 96, roughness: 0.42, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emergency_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_defib_shell) matByName.mat_defib_shell.color.set(p.shell);
    if (matByName.mat_defib_accent) matByName.mat_defib_accent.color.set(p.accent);
    if (matByName.mat_defib_drawer_sub) matByName.mat_defib_drawer_sub.color.set(p.drawerSub);
    if (matByName.mat_defib_rubber) matByName.mat_defib_rubber.color.set(p.rubber);
    if (matByName.mat_defib_tank) matByName.mat_defib_tank.color.set(p.tank);
    if (matByName.mat_defib_emissive) {
      matByName.mat_defib_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_defib_emissive, gHex, 0.32);
      setNightEmissive(matByName.mat_defib_emissive, gHex, 1.60);
    }
    if (matByName.mat_defib_ecg_led) {
      matByName.mat_defib_ecg_led.color.set(p.ecg);
      setDayEmissive(matByName.mat_defib_ecg_led, p.ecg, 0.28);
      setNightEmissive(matByName.mat_defib_ecg_led, p.ecg, 1.40);
    }
    if (matByName.mat_defib_screen_decal) {
      setDayEmissive(matByName.mat_defib_screen_decal, '#FFFFFF', 0.26);
      setNightEmissive(matByName.mat_defib_screen_decal, '#FFFFFF', 1.05);
    }
  });

  // ---- 1. Base Plinth, Bumpers & 4 Swivel Medical Casters ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.052 * S, L.plinthH, L.cabD + 0.052 * S, 0.018 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('cart_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.85, -0.015 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.015 * S], [0, 0.015 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.017 * S], [L.rWheel * 0.44, -0.017 * S], [L.rWheel * 0.44, 0.017 * S], [0, 0.017 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.062 * S, 0.046 * S, 0.008 * S, 1, 2.5));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.plinthH + 0.010 * S, 0.072 * S, 0.022 * S, 2, 2.2));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const wx = sx * (L.cabW * 0.5 - 0.045 * S);
      const wz = sz * (L.cabD * 0.5 - 0.045 * S);

      const wheel = makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(wx, L.rWheel, wz);
      const hub = makeMesh(`cart_caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(wx, L.rWheel, wz);
      const fork = makeMesh(`cart_caster_fork_${tag}`, forkGeo, matDarkMetal);
      fork.position.set(wx, L.plinthBotY - 0.018 * S, wz);
      const bumper = makeMesh(`cart_corner_bumper_${tag}`, bumperGeo, matAccent);
      bumper.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.plinthBotY + L.plinthH * 0.5, sz * (L.cabD * 0.5 + 0.006 * S));
      animGroup.add(wheel, hub, fork, bumper);
    }
  }
  wheelGeo.dispose(); hubGeo.dispose(); forkGeo.dispose(); bumperGeo.dispose();

  // ---- 2. Main Crash-Cart Cabinet, Hollow Front Cavity & Lower Drawers ----
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.036 * S, 0.34 * S, 0.016 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cart_cabinet_body', cabGeo, matShell));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Front accent fascia band along bottom two fixed emergency drawers
  const midDrawerH = 0.155 * S;
  const botDrawerH = 0.215 * S;
  const midDrawerY = L.drawerY - L.drawerH * 0.5 - 0.016 * S - midDrawerH * 0.5;
  const botDrawerY = midDrawerY - midDrawerH * 0.5 - 0.016 * S - botDrawerH * 0.5;

  const midFace = markNamedPart(makeMesh('cart_drawer_mid_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, midDrawerH, 0.024 * S, 0.008 * S, 2, L.smooth)), matDrawerSub));
  midFace.position.set(0, midDrawerY, L.cabD * 0.5 - 0.010 * S);
  const botFace = markNamedPart(makeMesh('cart_drawer_bot_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, botDrawerH, 0.024 * S, 0.008 * S, 2, L.smooth)), matAccent));
  botFace.position.set(0, botDrawerY, L.cabD * 0.5 - 0.010 * S);
  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.56, 0.018 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const midPull = makeMesh('cart_drawer_mid_pull', pullGeo, matSteel);
  midPull.position.set(0, midDrawerY + midDrawerH * 0.24, L.cabD * 0.5 + 0.012 * S);
  const botPull = makeMesh('cart_drawer_bot_pull', pullGeo, matSteel);
  botPull.position.set(0, botDrawerY + botDrawerH * 0.28, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(midFace, botFace, midPull, botPull);

  mountSurfaceDecal('cart_front_badge', botFace, matBadgeDecal, [Math.min(L.drawerW * 0.58, 0.28 * S), 0.084 * S], {
    face: '+z', offsetUV: [0, -0.026 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- 3. Articulated Top Emergency Supply Drawer (prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, L.drawerY, L.cabD * 0.5 - 0.010 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.014 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_drawer_top_box', drawerBoxGeo, matDrawerSub));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const topFace = makeMesh('cart_drawer_top_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, L.drawerH, 0.024 * S, 0.008 * S, 2, L.smooth)), matAccent);
  topFace.position.set(0, 0, 0.0);
  const topPull = makeMesh('cart_drawer_top_pull', pullGeo, matSteel);
  topPull.position.set(0, L.drawerH * 0.20, 0.022 * S);
  drawerOff.add(drawerBox, topFace, topPull);
  drawerBoxGeo.dispose(); pullGeo.dispose();

  // Sterile medication vials packed neatly inside the sliding drawer cavity
  const vialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.044 * S], [0.009 * S, 0.052 * S], [0.011 * S, 0.062 * S], [0, 0.062 * S]], 8);
  const vialY = -(L.drawerH - 0.012 * S) * 0.5 + 0.022 * S;
  for (const [vi, vx] of [-0.11, -0.055, 0.0, 0.055].entries()) {
    const vial = makeMesh(`cart_drawer_vial_${vi + 1}`, vialGeo, vi % 2 === 0 ? matSaline : matAccent);
    vial.position.set(vx * S, vialY, -L.drawerD * 0.42);
    drawerOff.add(vial);
  }
  const medKitBox = makeMesh('cart_drawer_kit', makeRoundedBox(0.11 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.4), matShell);
  medKitBox.position.set(L.drawerW * 0.26, vialY + 0.021 * S, -L.drawerD * 0.55);
  drawerOff.add(medKitBox);
  vialGeo.dispose();

  // ---- 4. Top Tray Deck, Perimeter Containment Rails & Side Push Handle ----
  const topMesh = markNamedPart(makeMesh('cart_tabletop', makeRoundedBox(L.cabW + 0.044 * S, L.topThick, L.cabD + 0.044 * S, 0.016 * S, 2, L.smooth), matShell));
  topMesh.position.set(0, L.deckY - L.topThick * 0.5, 0);
  animGroup.add(topMesh);

  const railY = L.deckY + 0.026 * S;
  const railHalfW = L.cabW * 0.5 + 0.006 * S;
  const railRearZ = -L.cabD * 0.5 - 0.006 * S;
  const railFwdZ = L.cabD * 0.5 - 0.055 * S;
  makeStrutBetween('cart_rail_rear', [-railHalfW, railY, railRearZ], [railHalfW, railY, railRearZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(`cart_rail_side_${sideTag}`, [sx * railHalfW, railY, railRearZ], [sx * railHalfW, railY, railFwdZ], 0.008 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    makeStrutBetween(`cart_rail_post_f_${sideTag}`, [sx * railHalfW, L.deckY - 0.010 * S, railFwdZ], [sx * railHalfW, railY, railFwdZ], 0.007 * S, matSteel, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween(`cart_rail_post_b_${sideTag}`, [sx * railHalfW, L.deckY - 0.010 * S, railRearZ], [sx * railHalfW, railY, railRearZ], 0.007 * S, matSteel, { parent: animGroup, embed: 0.006 * S });
  }

  // Ergonomic side push handle on +X side
  const pushX = L.cabW * 0.5;
  const pushGeo = makeTaperedTube([
    [pushX - 0.014 * S, L.deckY - 0.020 * S, -0.14 * S],
    [pushX + 0.075 * S, L.deckY + 0.015 * S, -0.14 * S],
    [pushX + 0.075 * S, L.deckY + 0.015 * S, 0.14 * S],
    [pushX - 0.014 * S, L.deckY - 0.020 * S, 0.14 * S]
  ], 0.013 * S, 18, 10, { capEnds: true });
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', pushGeo, matSteel));
  animGroup.add(pushHandle);
  pushGeo.dispose();

  // ---- 5. Rear Service Panel, Cooling Louvers & Coiled Power Cord (-Z Polish) ----
  const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.72, 0.028 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matDrawerSub));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.cabW * 0.52, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cart_rear_louver_${li + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, L.cabBotY + L.cabH * 0.28 + li * 0.032 * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('cart_rear_warning_plate', rearPanel, matRearPlateDecal, [L.cabW * 0.50, 0.076 * S], {
    face: '+z', offsetUV: [0, 0.11 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Coiled AC power cable wrapped on rear cord hooks
  const cordPts = [];
  for (let i = 0; i <= 16; i++) {
    const t = (i / 16) * Math.PI * 2;
    cordPts.push([Math.cos(t) * 0.075 * S, L.cabBotY + L.cabH * 0.56 + Math.sin(t) * 0.052 * S, -L.cabD * 0.5 - 0.022 * S]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.008 * S, 20, 8, { closed: true });
  const cordMesh = makeMesh('cart_rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // ---- 6. Hero Defibrillator Unit (Seated on Cart Deck) ----
  const defibGroup = makeGroup('defib_unit_group');
  defibGroup.position.set(L.defibX, L.defibBaseY, L.defibZ);
  animGroup.add(defibGroup);

  // 4 rubber feet anchoring defibrillator solidly into cart deck
  const footGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`defib_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.defibW * 0.38), -0.018 * S, sz * (L.defibD * 0.36));
      defibGroup.add(f);
    }
  }
  footGeo.dispose();

  // Main contoured defibrillator chassis
  const defibBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.defibW, L.defibH, L.defibD, 0.028 * S, 2, 2.2, 0.94));
  const defibBody = markNamedPart(makeMesh('defib_main_chassis', defibBodyGeo, matShell));
  defibBody.position.set(0, L.defibH * 0.5, 0);
  defibGroup.add(defibBody);
  defibBodyGeo.dispose();

  // Protective side shock-bumpers + recessed ECG monitor bezel on +Z face
  const sideBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.defibH * 0.88, L.defibD * 0.92, 0.014 * S, 2, 2.2));
  for (const sx of [-1, 1]) {
    const sb = makeMesh(`defib_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideBumpGeo, matAccent);
    sb.position.set(sx * (L.defibW * 0.5 - 0.004 * S), L.defibH * 0.5, 0);
    defibGroup.add(sb);
  }
  sideBumpGeo.dispose();

  // Recessed front display bay (left-center of front face)
  const screenW = L.defibW * 0.56;
  const screenH = L.defibH * 0.58;
  const screenX = -L.defibW * 0.14;
  const screenY = L.defibH * 0.56;
  const screenZ = L.defibD * 0.5 + 0.002 * S;

  const bezelGeo = makeRecessedPanel(screenW + 0.026 * S, screenH + 0.026 * S, 0.024 * S, 0.013 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('defib_monitor_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(screenX, screenY, screenZ - 0.004 * S);
  defibGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Opaque recessed screen backing plate + 512px ECG canvas decal + FrontSide protective glass
  const screenBack = makeMesh('defib_monitor_screen_back', makeRoundedBox(screenW - 0.004 * S, screenH - 0.004 * S, 0.008 * S, 0.003 * S, 1, 2.6), matDarkMetal);
  screenBack.position.set(screenX, screenY, screenZ - 0.003 * S);
  defibGroup.add(screenBack);

  mountSurfaceDecal('defib_ecg_display', screenBack, matScreenDecal, [screenW - 0.008 * S, screenH - 0.008 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: defibGroup
  });

  const screenGlass = makeMesh('defib_monitor_glass', makeRoundedBox(screenW, screenH, 0.004 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(screenX, screenY, screenZ + 0.007 * S);
  defibGroup.add(screenGlass);

  // Right-side clinical control column: rotary energy dial, glowing SHOCK button, charge/sync keys & status LED strip
  const ctrlX = L.defibW * 0.28;
  const dialGeo = makeLatheProfile([[0, 0], [L.rDial, 0], [L.rDial * 0.94, 0.020 * S], [0, 0.020 * S]], 16);
  const dialMesh = markNamedPart(makeMesh('defib_energy_dial', dialGeo, matDarkMetal));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(ctrlX, L.defibH * 0.66, L.defibD * 0.5 - 0.004 * S);
  defibGroup.add(dialMesh);
  dialGeo.dispose();

  mountSurfaceDecal('defib_dial_scale', dialMesh, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: defibGroup
  });

  // Glowing SHOCK button (focal affordance)
  const shockBtn = markNamedPart(makeMesh('defib_shock_button', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.008 * S, 2, 2.4)), matEmissive, false));
  shockBtn.position.set(ctrlX, L.defibH * 0.34, L.defibD * 0.5 + 0.004 * S);
  defibGroup.add(shockBtn);

  // Soft-key micro-buttons below ECG screen
  const softKeyGeo = makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let ki = 0; ki < 4; ki++) {
    const key = makeMesh(`defib_softkey_${ki + 1}`, softKeyGeo, ki === 0 ? matEcgLed : matDarkMetal, false);
    key.position.set(screenX - screenW * 0.36 + ki * (screenW * 0.24), L.defibH * 0.16, L.defibD * 0.5 + 0.002 * S);
    defibGroup.add(key);
  }
  softKeyGeo.dispose();

  // Localized top brow status LED strip
  const statusLed = makeMesh('defib_status_led_strip', makeRoundedBox(L.defibW * 0.34, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4), matEcgLed, false);
  statusLed.position.set(screenX, L.defibH * 0.90, L.defibD * 0.5 - 0.006 * S);
  defibGroup.add(statusLed);

  // Front-top ergonomic carry handle (stays strictly forward of rear lid_pivot sweep arc!)
  const handleGeo = makeTaperedTube([
    [-L.defibW * 0.30, L.defibH - 0.014 * S, L.defibD * 0.24],
    [-L.defibW * 0.28, L.defibH + 0.056 * S, L.defibD * 0.24],
    [L.defibW * 0.28, L.defibH + 0.056 * S, L.defibD * 0.24],
    [L.defibW * 0.30, L.defibH - 0.014 * S, L.defibD * 0.24]
  ], 0.013 * S, 16, 10, { capEnds: true });
  const carryHandle = markNamedPart(makeMesh('defib_carry_handle', handleGeo, matRubber));
  defibGroup.add(carryHandle);
  handleGeo.dispose();

  // ---- 7. Twin Cradled Defibrillator Paddles & Coiled Leads ----
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.112 * S, 0.006 * S, 2, 2.5));
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.092 * S, 0.014 * S, 2, 2.2));
  const trigGeo = makeRoundedBox(0.022 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.defibW * 0.5 + 0.044 * S);
    const py = L.defibH * 0.56;

    // Side cradle pocket bracket
    const cradle = makeMesh(`defib_paddle_cradle_${tag}`, makeRoundedBox(0.052 * S, 0.036 * S, 0.126 * S, 0.008 * S, 1, 2.4), matDarkMetal);
    cradle.position.set(sx * (L.defibW * 0.5 + 0.016 * S), py - 0.028 * S, 0.01 * S);
    defibGroup.add(cradle);

    // Stainless electrode contact plate + chunky colored paddle grip + discharge button
    const plate = markNamedPart(makeMesh(`defib_paddle_plate_${tag}`, plateGeo, matSteel));
    plate.position.set(px, py - 0.004 * S, 0.01 * S);
    const grip = markNamedPart(makeMesh(`defib_paddle_grip_${tag}`, gripGeo, matAccent));
    grip.position.set(px, py + 0.028 * S, 0.01 * S);
    const trig = makeMesh(`defib_paddle_trigger_${tag}`, trigGeo, matEmissive, false);
    trig.position.set(px, py + 0.056 * S, 0.032 * S);
    defibGroup.add(plate, grip, trig);

    // Coiled electrode lead running from paddle rear into lower defibrillator port
    const leadPts = [];
    for (let i = 0; i <= 18; i++) {
      const u = i / 18;
      const lx = sx * (L.defibW * 0.5 + 0.044 * S * (1 - u * 0.85)) + Math.cos(u * Math.PI * 6) * 0.012 * S;
      const ly = py - u * (L.defibH * 0.36) + Math.sin(u * Math.PI * 6) * 0.012 * S;
      const lz = 0.01 * S + u * (L.defibD * 0.34);
      leadPts.push([lx, ly, lz]);
    }
    const leadGeo = makeTaperedTube(leadPts, 0.006 * S, 24, 6, { capEnds: true });
    const leadMesh = makeMesh(`defib_paddle_cable_${tag}`, leadGeo, matRubber);
    defibGroup.add(leadMesh);
    leadGeo.dispose();
  }
  plateGeo.dispose(); gripGeo.dispose(); trigGeo.dispose();

  // ---- 8. Rear-Top Hinged Sterile Pad Bay (lid_pivot at Z <= baseCenter.z) ----
  const bayGeo = makeRecessedPanel(L.lidW, 0.044 * S, L.lidD, 0.016 * S, 0.032 * S, 0.006 * S, { upAxis: '+y' });
  const padBay = makeMesh('defib_pad_bay', bayGeo, matDarkMetal);
  padBay.position.set(0, L.defibH - 0.016 * S, -L.defibD * 0.5 + L.lidD * 0.5 + 0.016 * S);
  defibGroup.add(padBay);
  bayGeo.dispose();

  // Spare AED gel pad pack seated inside the hollow bay
  const sparePad = makeMesh('defib_spare_pad_pack', makeRoundedBox(L.lidW * 0.62, 0.014 * S, L.lidD * 0.58, 0.004 * S, 1, 2.4), matSaline);
  sparePad.position.set(0, L.defibH - 0.018 * S, -L.defibD * 0.5 + L.lidD * 0.5 + 0.016 * S);
  defibGroup.add(sparePad);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.defibX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW + 0.008 * S, L.lidThick, L.lidD + 0.008 * S, 0.008 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('defib_pad_bay_lid', lidGeo, matAccent));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  const lidLatch = makeMesh('defib_lid_latch', makeRoundedBox(0.054 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4), matSteel);
  lidLatch.position.set(0, L.lidThick * 0.5, L.lidD + 0.008 * S);
  lidOff.add(lidMesh, lidLatch);
  lidGeo.dispose();

  // ---- 9. Optional Asymmetric Macro Structure: Side IV Pole + Medical Oxygen Tank ----
  if (hasIvPoleAndTank) {
    // Left-rear (+X, -Z) Telescoping Stainless IV Pole with Saline Bag
    const poleX = L.cabW * 0.5 + 0.036 * S;
    const poleZ = -L.cabD * 0.34;
    const poleTopY = L.deckY + 0.72 * S;

    const poleGeo = makeLatheProfile([
      [0, L.cabBotY + 0.06 * S], [L.rPole * 1.35, L.cabBotY + 0.06 * S],
      [L.rPole * 1.35, L.deckY + 0.16 * S], [L.rPole, L.deckY + 0.18 * S],
      [L.rPole, poleTopY], [0, poleTopY]
    ], 12);
    const poleMesh = markNamedPart(makeMesh('cart_iv_pole', poleGeo, matSteel));
    poleMesh.position.set(poleX, 0, poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    // Twin heavy clamp brackets anchoring IV pole into cabinet side
    for (const [ci, cy] of [L.cabBotY + 0.24 * S, L.cabTopY - 0.10 * S].entries()) {
      makeStrutBetween(`cart_iv_clamp_${ci + 1}`, [L.cabW * 0.5 - 0.015 * S, cy, poleZ], [poleX, cy, poleZ], 0.014 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });
    }

    // Curved IV hook + hanging saline infusion bag
    const hookGeo = makeTaperedTube([
      [poleX - 0.095 * S, poleTopY - 0.030 * S, poleZ],
      [poleX - 0.070 * S, poleTopY + 0.025 * S, poleZ],
      [poleX, poleTopY + 0.010 * S, poleZ],
      [poleX + 0.070 * S, poleTopY + 0.025 * S, poleZ],
      [poleX + 0.095 * S, poleTopY - 0.030 * S, poleZ]
    ], 0.006 * S, 14, 8, { capEnds: true });
    const hookMesh = makeMesh('cart_iv_hooks', hookGeo, matSteel);
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.036 * S, 0.014 * S, 2, 2.2));
    const bagMesh = markNamedPart(makeMesh('cart_iv_saline_bag', bagGeo, matSaline));
    bagMesh.position.set(poleX + 0.086 * S, poleTopY - 0.115 * S, poleZ);
    animGroup.add(bagMesh);
    bagGeo.dispose();

    // Right-side (-X) Medical Oxygen Cylinder + Regulator Gauge
    const tankX = -L.cabW * 0.5 - L.rTank - 0.022 * S;
    const tankZ = -0.04 * S;
    const tankBotY = L.plinthTopY + 0.02 * S;
    const tankH = 0.52 * S;

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.024 * S],
      [L.rTank, tankH * 0.78], [L.rTank * 0.72, tankH * 0.90],
      [L.rTank * 0.28, tankH * 0.96], [L.rTank * 0.28, tankH], [0, tankH]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('cart_oxygen_tank', tankGeo, matTank));
    tankMesh.position.set(tankX, tankBotY, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const regValve = makeMesh('cart_oxygen_regulator', makeRoundedBox(0.044 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, 2.5), matSteel);
    regValve.position.set(tankX, tankBotY + tankH + 0.024 * S, tankZ);
    animGroup.add(regValve);

    // Lower cup bracket & upper ring clamp mounting tank solidly to cart side
    const cupBracket = makeMesh('cart_tank_cup_bracket', makeRoundedBox(L.rTank * 2.1, 0.026 * S, L.rTank * 2.1, 0.008 * S, 1, 2.4), matDarkMetal);
    cupBracket.position.set(tankX + 0.012 * S, tankBotY - 0.008 * S, tankZ);
    makeStrutBetween('cart_tank_strap_upper', [-L.cabW * 0.5 + 0.014 * S, tankBotY + tankH * 0.62, tankZ], [tankX + L.rTank * 0.6, tankBotY + tankH * 0.62, tankZ], 0.015 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });
    animGroup.add(cupBracket);
  }

  // ---- 10. Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [L.cabW * 0.30, L.deckY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOff, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(cabMesh, {
    name: 'col_cart_body', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(defibGroup, {
    name: 'col_defib_unit', type: 'box', parentNode: animGroup, layer: 'prop'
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