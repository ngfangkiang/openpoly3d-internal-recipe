// Asset: hospital_defibrillator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Rolling clinical defibrillator crash-cart workstation with ECG monitor, dual paddles, hinged hood, and supply drawer.
// Rig: hinge_mechanism (lid_pivot + drawer_supply_pivot) | Align: bottom-only | PBR: Clinical Lab Pro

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
  affordances: ['medical_defibrillator', 'openable_drawer', 'hinged_lid', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'defibrillator', 'aed', 'cart', 'workstation', 'emergency', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front worktop deck surface in front of the defibrillator for gel bottles or accessories',
    interior_socket: 'Inside pull-out supply drawer cavity for electrode pad packs or medkits',
    top_stack: 'Top crown of the closed defibrillator protective hood'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_red',
      options: ['clinical_red', 'icu_teal', 'ems_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    hasOxygenCylinder: {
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
      label: 'Clinical Red Crash Cart',
      values: { colorway: 'clinical_red', accentColor: '', cartWidth: 0.62, hasOxygenCylinder: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact ICU Unit',
      values: { colorway: 'icu_teal', accentColor: '', cartWidth: 0.52, hasOxygenCylinder: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide EMS Ready Cart',
      values: { colorway: 'ems_amber', accentColor: '', cartWidth: 0.78, hasOxygenCylinder: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night ER Standby',
      values: { colorway: 'clinical_red', accentColor: '#00E5FF', cartWidth: 0.64, hasOxygenCylinder: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Clinic Cart',
      values: { colorway: 'icu_teal', accentColor: '#FF9E2C', cartWidth: 0.70, hasOxygenCylinder: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'medical_crash_cabinet',
    'clinical_patient_monitor',
    'emergency_first_aid_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_red', 'icu_teal', 'ems_amber'], 'clinical_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.52, 0.78, 0.62);
  const hasOxygenCylinder = options.hasOxygenCylinder !== undefined ? Boolean(options.hasOxygenCylinder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasOxygenCylinder, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const smooth = roleProfile.smoothness || 2.45;

  const PALETTES = {
    clinical_red: { shell: '#EEF3F7', accent: '#C93B4B', dark: '#363E49', steel: '#C2CDD8', tank: '#2E8B57', glow: '#FF4B3E', ready: '#38D96C' },
    icu_teal:     { shell: '#EAF4F6', accent: '#1F8A9C', dark: '#313B45', steel: '#BDC9D4', tank: '#2B7A9E', glow: '#00E5FF', ready: '#38D96C' },
    ems_amber:    { shell: '#F4F2EC', accent: '#E08A1E', dark: '#353942', steel: '#C4CCD4', tank: '#3A824F', glow: '#FF9E2C', ready: '#38D96C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const casterH = 0.095 * S;
  const deckY = 0.80 * S;
  const deckThick = 0.044 * S;
  const cartW = cartWidth * S;
  const cartD = 0.48 * S;
  const bodyH = deckY - deckThick - casterH;
  const drawerW = cartW - 0.10 * S;
  const drawerH = 0.145 * S;
  const drawerD = cartD - 0.08 * S;
  const drawerStroke = 0.26 * S;
  const drawerY = casterH + bodyH - drawerH * 0.5 - 0.042 * S;
  const defibW = Math.min(cartW * 0.74, 0.44 * S);
  const defibH = 0.27 * S;
  const defibD = 0.25 * S;
  const defibZ = -0.055 * S;
  const lidH = 0.042 * S;
  const lidHingeY = deckY + defibH;
  const lidHingeZ = defibZ - defibD * 0.46;

  const L = strictLayout({
    S, casterH, deckY, deckThick, cartW, cartD, bodyH,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    defibW, defibH, defibD, defibZ, lidH, lidHingeY, lidHingeZ,
    rWheel: 0.036 * S, rTank: 0.058 * S, rDial: 0.028 * S, rGauge: 0.024 * S, rPole: 0.011 * S
  });

  const matShell = makeMat('mat_defib_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_defib_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.05
  });
  const matRubber = makeMat('mat_defib_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_defib_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_defib_dark_metal', 'metal_hardware', {
    color: '#3A424D', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85
  });
  const matBrass = makeMat('mat_defib_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTank = makeMat('mat_defib_tank', 'cloth_accent', {
    color: pal.tank, roughness: 0.38, metalness: 0.14
  });
  const matGlass = makeMat('mat_defib_glass', 'glass_clear', {
    color: '#A8E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_defib_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matReady = makeMat('mat_defib_ready', 'emissive_core', {
    color: pal.ready, roughness: 0.14, metalness: 0.06,
    emissive: pal.ready, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.ready, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ready, nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_defib_ecg_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(40, 140, 170, 0.24)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.fillStyle = '#102A3A';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#4FFFB0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('AED BIPHASIC · SYNC', 16, 32, 310);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('200 J', w - 102, 32, 90);

    ctx2d.strokeStyle = '#38F58A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    const baseY = 148;
    const pts = [
      [14, 0], [58, 0], [72, -14], [86, 0], [104, 0], [116, 18], [130, -74],
      [144, 34], [158, 0], [184, 0], [202, -22], [220, 0], [268, 0],
      [282, -14], [296, 0], [314, 0], [326, 18], [340, -72], [354, 32],
      [368, 0], [396, 0], [414, -20], [434, 0], [496, 0]
    ];
    for (let i = 0; i < pts.length; i++) {
      if (i === 0) ctx2d.moveTo(pts[i][0], baseY + pts[i][1]);
      else ctx2d.lineTo(pts[i][0], baseY + pts[i][1]);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3.5;
    ctx2d.beginPath();
    for (let x = 14; x <= 496; x += 8) {
      const y = 232 - Math.sin((x - 14) * 0.045) * 16 - Math.sin((x - 14) * 0.09) * 6;
      if (x === 14) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#38F58A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('HR 74', 18, 298, 150);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('SpO2 98%', 182, 298, 170);
    ctx2d.fillStyle = '#FF5A52';
    ctx2d.fillText('READY', 376, 298, 120);
  }, {
    width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBadgeDecal = makeCanvasDecal('mat_defib_aed_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.roundRect(10, 10, w - 20, h - 20, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(82, 74, 24, 0, Math.PI * 2);
    ctx2d.arc(118, 74, 24, 0, Math.PI * 2);
    ctx2d.moveTo(59, 82);
    ctx2d.lineTo(100, 134);
    ctx2d.lineTo(141, 82);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.moveTo(106, 56);
    ctx2d.lineTo(88, 92);
    ctx2d.lineTo(102, 92);
    ctx2d.lineTo(94, 122);
    ctx2d.lineTo(116, 84);
    ctx2d.lineTo(102, 84);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('AED', 162, 102, 160);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DEFIBRILLATOR', 162, 132, 166);
  }, { width: 360, height: 180, roughness: 0.32, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_defib_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CLINICAL SERIES DF-200', 22, 46, 212);
    ctx2d.fillStyle = '#9BA7B5';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('100-240V ~ 50/60Hz', 22, 82, 212);
    ctx2d.fillText('CLASS IIb · IPX4', 22, 112, 212);
  }, { width: 256, height: 140, transparent: false, roughness: 0.38, metalness: 0.25 });

  const matGaugeDecal = makeCanvasDecal('mat_defib_o2_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2E8B57';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.95); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.95, Math.PI * 2.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.54, cy - r * 0.36); ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 8, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('O2', cx - 14, cy + r * 0.52, 40);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.20, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_defib_shell) matByName.mat_defib_shell.color.set(p.shell);
    if (matByName.mat_defib_accent) matByName.mat_defib_accent.color.set(p.accent);
    if (matByName.mat_defib_rubber) matByName.mat_defib_rubber.color.set(p.dark);
    if (matByName.mat_defib_steel) matByName.mat_defib_steel.color.set(p.steel);
    if (matByName.mat_defib_tank) matByName.mat_defib_tank.color.set(p.tank);
    if (matByName.mat_defib_glow) {
      matByName.mat_defib_glow.color.set(gHex);
      setDayEmissive(matByName.mat_defib_glow, gHex, 0.30);
      setNightEmissive(matByName.mat_defib_glow, gHex, 1.45);
    }
    if (matByName.mat_defib_ready) {
      matByName.mat_defib_ready.color.set(p.ready);
      setDayEmissive(matByName.mat_defib_ready, p.ready, 0.22);
      setNightEmissive(matByName.mat_defib_ready, p.ready, 1.15);
    }
    if (matByName.mat_defib_ecg_screen) {
      setDayEmissive(matByName.mat_defib_ecg_screen, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_defib_ecg_screen, '#FFFFFF', 1.15);
    }
  });

  // 1. Mobile Crash-Cart Chassis, Bumper Plinth & 4 Swivel Casters
  const plinthH = 0.044 * S;
  const plinthMesh = markNamedPart(makeMesh(
    'cart_bumper_plinth',
    makeRoundedBox(L.cartW + 0.045 * S, plinthH, L.cartD + 0.045 * S, 0.018 * S, 2, smooth),
    matRubber
  ));
  plinthMesh.position.set(0, L.casterH + plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.010 * S],
    [L.rWheel, 0.010 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.casterH - L.rWheel + 0.014 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cartW * 0.5 - 0.068 * S);
      const cz = sz * (L.cartD * 0.5 - 0.068 * S);
      const wheel = makeMesh(`cart_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      const yoke = makeMesh(`cart_caster_yoke_${tag}`, yokeGeo, matDarkMetal);
      yoke.position.set(cx, L.rWheel + (L.casterH - L.rWheel) * 0.5 + 0.006 * S, cz);
      animGroup.add(wheel, yoke);
    }
  }
  wheelGeo.dispose();
  yokeGeo.dispose();

  // Lower cabinet shell + recessed upper drawer bay
  const lowerCabH = L.bodyH - L.drawerH - 0.056 * S;
  const lowerCabMesh = markNamedPart(makeMesh(
    'cart_lower_cabinet',
    makeRoundedBox(L.cartW, lowerCabH, L.cartD, 0.020 * S, 2, smooth),
    matShell
  ));
  lowerCabMesh.position.set(0, L.casterH + lowerCabH * 0.5 + 0.016 * S, 0);
  animGroup.add(lowerCabMesh);

  const lowerDoorFace = makeMesh(
    'cart_lower_door_panel',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW, lowerCabH * 0.78, 0.020 * S, 0.008 * S, 2, smooth)),
    matAccent
  );
  lowerDoorFace.position.set(0, L.casterH + lowerCabH * 0.52 + 0.016 * S, L.cartD * 0.5 + 0.008 * S);
  animGroup.add(lowerDoorFace);

  mountSurfaceDecal('cart_front_aed_badge', lowerDoorFace, matBadgeDecal, [0.22 * S, 0.11 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const upperBayH = L.drawerH + 0.054 * S;
  const upperBayGeo = makeRecessedPanel(L.cartW, upperBayH, L.cartD, 0.044 * S, L.cartD * 0.84, 0.014 * S, { upAxis: '+z' });
  const upperBayMesh = markNamedPart(makeMesh('cart_drawer_bay', upperBayGeo, matShell));
  upperBayMesh.position.set(0, L.deckY - L.deckThick - upperBayH * 0.5 + 0.008 * S, 0);
  animGroup.add(upperBayMesh);
  upperBayGeo.dispose();

  // 2. Pull-Out Medical Supply Drawer (prismatic_slide + hollow interior + pads/gel)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.cartD * 0.5 - 0.014 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW - 0.018 * S, L.drawerH - 0.016 * S, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_supply_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('cart_supply_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.008 * S, L.drawerH, 0.022 * S, 0.008 * S, 2, smooth)), matAccent);
  drawerFront.position.set(0, 0, 0.010 * S);
  const drawerHandle = makeMesh('cart_supply_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matSteel);
  drawerHandle.position.set(0, 0.018 * S, 0.028 * S);
  drawerOff.add(drawerBox, drawerFront, drawerHandle);
  drawerBoxGeo.dispose();

  // Interior medical supplies (2 electrode pad packets + conductive gel bottle)
  const padPackGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.14 * S, 0.005 * S, 1, 2.6);
  const padPack1 = makeMesh('drawer_electrode_pack_1', padPackGeo, matShell);
  padPack1.position.set(-L.drawerW * 0.22, -L.drawerH * 0.16, -L.drawerD * 0.42);
  padPack1.rotation.y = 0.06;
  const padPack2 = makeMesh('drawer_electrode_pack_2', padPackGeo, matAccent);
  padPack2.position.set(-L.drawerW * 0.20, -L.drawerH * 0.16 + 0.020 * S, -L.drawerD * 0.44);
  padPack2.rotation.y = -0.04;
  const gelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.075 * S], [0.012 * S, 0.092 * S], [0.009 * S, 0.108 * S], [0, 0.108 * S]
  ], 10);
  const gelBottle = makeMesh('drawer_gel_bottle', gelGeo, matTank);
  gelBottle.rotation.x = Math.PI * 0.5;
  gelBottle.position.set(L.drawerW * 0.22, -L.drawerH * 0.14, -L.drawerD * 0.34);
  drawerOff.add(padPack1, padPack2, gelBottle);
  padPackGeo.dispose();
  gelGeo.dispose();

  // 3. Top Antimicrobial Worktop Deck & Guard Rails
  const topDeck = markNamedPart(makeMesh(
    'cart_top_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.036 * S, L.deckThick, L.cartD + 0.036 * S, 0.016 * S, 2, smooth)),
    matShell
  ));
  topDeck.position.set(0, L.deckY - L.deckThick * 0.5, 0);
  animGroup.add(topDeck);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * (L.cartW * 0.5 + 0.006 * S);
    makeStrutBetween(`deck_side_rail_${tag}`, [rx, L.deckY + 0.034 * S, -L.cartD * 0.46], [rx, L.deckY + 0.034 * S, L.cartD * 0.44], 0.008 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    for (const [pi, pz] of [[1, -L.cartD * 0.42], [2, L.cartD * 0.40]]) {
      makeStrutBetween(`deck_rail_post_${tag}_${pi}`, [rx, L.deckY - 0.008 * S, pz], [rx, L.deckY + 0.036 * S, pz], 0.007 * S, matSteel, { parent: animGroup });
    }
  }

  // Rear tubular stainless push handle + dark rubber grip + recessed rear service panel (-Z)
  const pushY = L.deckY + 0.075 * S;
  const pushZ = -L.cartD * 0.5 - 0.075 * S;
  for (const sx of [-1, 1]) {
    const px = sx * (L.cartW * 0.38);
    makeStrutBetween(`cart_push_arm_${sx > 0 ? 'l' : 'r'}`, [px, L.deckY - 0.016 * S, -L.cartD * 0.46], [px, pushY, pushZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
  }
  makeStrutBetween('cart_push_bar', [-L.cartW * 0.38, pushY, pushZ], [L.cartW * 0.38, pushY, pushZ], 0.013 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
  makeStrutBetween('cart_push_grip', [-L.cartW * 0.24, pushY, pushZ], [L.cartW * 0.24, pushY, pushZ], 0.017 * S, matRubber, { parent: animGroup, embed: 0.004 * S });

  const rearPanelGeo = makeRecessedPanel(L.cartW * 0.78, lowerCabH * 0.74, 0.026 * S, 0.024 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('cart_rear_service_panel', rearPanelGeo, matDarkMetal));
  rearPanel.position.set(0, L.casterH + lowerCabH * 0.54 + 0.016 * S, -L.cartD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cartW * 0.52, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`cart_rear_vent_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.casterH + lowerCabH * 0.30 + i * 0.026 * S, -L.cartD * 0.5 - 0.012 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  mountSurfaceDecal('cart_rear_spec_plate', rearPanel, matRearPlateDecal, [0.18 * S, 0.095 * S], {
    face: '-z', offsetUV: [0, 0.065 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Hero Biphasic Defibrillator Console Seated on Top Deck
  const defibBody = markNamedPart(makeMesh(
    'defib_main_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.defibW, L.defibH, L.defibD, 0.022 * S, 2, smooth, 0.94)),
    matShell
  ));
  defibBody.position.set(0, L.deckY + L.defibH * 0.5 - 0.006 * S, L.defibZ);
  animGroup.add(defibBody);

  // Accent crown bumper around defibrillator perimeter
  const defibTrimBand = makeMesh(
    'defib_accent_trim',
    makeRoundedBox(L.defibW + 0.012 * S, 0.030 * S, L.defibD + 0.012 * S, 0.012 * S, 2, smooth),
    matAccent
  );
  defibTrimBand.position.set(0, L.deckY + 0.022 * S, L.defibZ);
  animGroup.add(defibTrimBand);

  // Recessed ECG monitor bezel + 512px ECG display + glass cover
  const screenW = L.defibW * 0.58;
  const screenH = L.defibH * 0.54;
  const screenX = -L.defibW * 0.14;
  const screenY = L.deckY + L.defibH * 0.54;
  const screenZ = L.defibZ + L.defibD * 0.5 + 0.002 * S;

  const bezelGeo = makeRecessedPanel(screenW + 0.032 * S, screenH + 0.032 * S, 0.024 * S, 0.014 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('defib_screen_bezel', bezelGeo, matRubber));
  screenBezel.position.set(screenX, screenY, screenZ);
  animGroup.add(screenBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('defib_ecg_display', screenBezel, matScreenDecal, [screenW, screenH], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });

  const screenGlass = makeMesh('defib_screen_glass', makeRoundedBox(screenW + 0.006 * S, screenH + 0.006 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
  screenGlass.position.set(screenX, screenY, screenZ + 0.011 * S);
  animGroup.add(screenGlass);

  // Right-side tactile control cluster: Rotary Joules dial, SHOCK button, CHARGE & ANALYZE LEDs
  const ctrlX = L.defibW * 0.30;
  const ctrlZ = L.defibZ + L.defibD * 0.5 + 0.008 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.012 * S], [L.rDial * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const energyDial = markNamedPart(makeMesh('defib_energy_dial', dialGeo, matDarkMetal));
  energyDial.rotation.x = Math.PI * 0.5;
  energyDial.position.set(ctrlX, L.deckY + L.defibH * 0.72, ctrlZ);
  animGroup.add(energyDial);
  dialGeo.dispose();

  const dialPointer = makeMesh('defib_dial_pointer', makeRoundedBox(0.006 * S, 0.020 * S, 0.008 * S, 0.002 * S, 1, 2.5), matAccent);
  dialPointer.position.set(ctrlX + 0.008 * S, L.deckY + L.defibH * 0.72 + 0.008 * S, ctrlZ + 0.020 * S);
  dialPointer.rotation.z = -0.65;
  animGroup.add(dialPointer);

  const shockBezel = makeMesh('defib_shock_btn_bezel', makeRoundedBox(0.068 * S, 0.044 * S, 0.016 * S, 0.008 * S, 1, 2.6), matRubber);
  shockBezel.position.set(ctrlX, L.deckY + L.defibH * 0.36, ctrlZ);
  const shockBtn = markNamedPart(makeMesh('defib_shock_button', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.030 * S, 0.014 * S, 0.006 * S, 1, 2.6)), matGlow, false));
  shockBtn.position.set(ctrlX, L.deckY + L.defibH * 0.36, ctrlZ + 0.010 * S);
  animGroup.add(shockBezel, shockBtn);

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const readyLed = makeMesh('defib_ready_led', ledGeo, matReady, false);
  readyLed.position.set(ctrlX - 0.020 * S, L.deckY + L.defibH * 0.19, ctrlZ + 0.006 * S);
  const chargeLed = makeMesh('defib_charge_led', ledGeo, matGlow, false);
  chargeLed.position.set(ctrlX + 0.020 * S, L.deckY + L.defibH * 0.19, ctrlZ + 0.006 * S);
  animGroup.add(readyLed, chargeLed);
  ledGeo.dispose();

  // Status emissive bar along upper front brow
  const statusBar = makeMesh('defib_status_bar', makeRoundedBox(L.defibW * 0.42, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.6), matReady, false);
  statusBar.position.set(screenX, L.deckY + L.defibH - 0.022 * S, screenZ + 0.008 * S);
  animGroup.add(statusBar);

  // 5. Hinged Protective Top Hood / Carry Lid (lid_pivot at upper-rear rim, zeroed rest pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidShellGeo = makeRecessedPanel(L.defibW * 0.98, L.lidH, L.defibD * 0.96, 0.024 * S, L.lidH * 0.65, 0.010 * S, { upAxis: '-y' });
  const lidShell = markNamedPart(makeMesh('defib_protective_lid', lidShellGeo, matAccent));
  lidShell.position.set(0, L.lidH * 0.5, L.defibD * 0.46);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Ergonomic carry handle mounted cleanly on top of the hinged lid
  const handleSpan = L.defibW * 0.48;
  const handleArchY = L.lidH + 0.048 * S;
  const handleZ = L.defibD * 0.46;
  for (const sx of [-1, 1]) {
    makeStrutBetween(`defib_handle_post_${sx > 0 ? 'l' : 'r'}`, [sx * handleSpan * 0.5, L.lidH - 0.008 * S, handleZ], [sx * handleSpan * 0.46, handleArchY, handleZ], 0.011 * S, matRubber, { parent: lidOffset });
  }
  makeStrutBetween('defib_handle_grip', [-handleSpan * 0.48, handleArchY, handleZ], [handleSpan * 0.48, handleArchY, handleZ], 0.015 * S, matRubber, { parent: lidOffset, embed: 0.006 * S });

  // 6. Dual Defibrillator Shock Paddles (Sternum & Apex) in Side Holsters + Coiled Cords
  const holsterGeo = makeRoundedBox(0.052 * S, 0.125 * S, 0.135 * S, 0.012 * S, 2, smooth);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.088 * S, 0.098 * S, 0.006 * S, 2, smooth));
  const gripGeo = makeRoundedBox(0.032 * S, 0.084 * S, 0.038 * S, 0.012 * S, 2, 2.3);
  const thumbBtnGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.defibW * 0.5 + 0.020 * S);
    const hy = L.deckY + L.defibH * 0.50;
    const holster = makeMesh(`defib_paddle_holster_${tag}`, holsterGeo, matRubber);
    holster.position.set(hx, hy, L.defibZ);
    animGroup.add(holster);

    const px = sx * (L.defibW * 0.5 + 0.042 * S);
    const plate = markNamedPart(makeMesh(`defib_paddle_plate_${tag}`, plateGeo, matSteel));
    plate.position.set(px, hy + 0.014 * S, L.defibZ);
    const grip = makeMesh(`defib_paddle_grip_${tag}`, gripGeo, matAccent);
    grip.position.set(px + sx * 0.024 * S, hy + 0.024 * S, L.defibZ);
    const thumbBtn = makeMesh(`defib_paddle_btn_${tag}`, thumbBtnGeo, matGlow, false);
    thumbBtn.position.set(px + sx * 0.038 * S, hy + 0.052 * S, L.defibZ + 0.012 * S);
    animGroup.add(plate, grip, thumbBtn);

    // Coiled cord arching cleanly from paddle base into defibrillator lower side port
    const cordPts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const cx = px + sx * (0.018 * S * Math.sin(t * Math.PI)) - sx * 0.036 * S * t;
      const cy = (hy - 0.028 * S) * (1 - t) + (L.deckY + 0.048 * S) * t - Math.sin(t * Math.PI) * 0.035 * S;
      const cz = L.defibZ + Math.sin(t * Math.PI * 5) * 0.012 * S;
      cordPts.push([cx, cy, cz]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 18, 7);
    const cord = makeMesh(`defib_paddle_cord_${tag}`, cordGeo, matRubber);
    animGroup.add(cord);
    cordGeo.dispose();
  }
  holsterGeo.dispose();
  plateGeo.dispose();
  gripGeo.dispose();
  thumbBtnGeo.dispose();

  // 7. Optional Structure Extension: Side Oxygen Cylinder + Regulator + IV Pole
  if (hasOxygenCylinder) {
    const tankX = -(L.cartW * 0.5 + L.rTank + 0.024 * S);
    const tankZ = -0.02 * S;
    const tankBaseY = L.casterH + 0.055 * S;
    const tankH = 0.54 * S;

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.022 * S], [L.rTank, tankH * 0.78],
      [L.rTank * 0.72, tankH * 0.90], [0.022 * S, tankH * 0.96], [0.022 * S, tankH], [0, tankH]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('cart_oxygen_cylinder', tankGeo, matTank));
    tankMesh.position.set(tankX, tankBaseY, tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    // Twin steel mounting collars bridging tank to cabinet wall
    const bracketGeo = makeRoundedBox(L.rTank * 2 + 0.048 * S, 0.026 * S, L.rTank * 2 + 0.018 * S, 0.008 * S, 1, 2.6);
    for (const [bi, by] of [[1, tankBaseY + tankH * 0.24], [2, tankBaseY + tankH * 0.66]]) {
      const brk = makeMesh(`cart_o2_bracket_${bi}`, bracketGeo, matDarkMetal);
      brk.position.set(tankX + 0.020 * S, by, tankZ);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    // Brass regulator + circular pressure gauge decal
    const regY = tankBaseY + tankH + 0.028 * S;
    const regMesh = makeMesh('cart_o2_regulator', bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.048 * S, 0.044 * S, 0.008 * S, 1, 2.8)), matBrass);
    regMesh.position.set(tankX, regY, tankZ);
    animGroup.add(regMesh);

    const gaugeGeo = makeLatheProfile([
      [0, -0.010 * S], [L.rGauge, -0.010 * S], [L.rGauge, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const gaugeBody = makeMesh('cart_o2_gauge', gaugeGeo, matSteel);
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(tankX, regY + 0.004 * S, tankZ + 0.026 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('cart_o2_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
    });

    // Rear-left stainless IV pole with dual curved hanger hooks
    const poleX = L.cartW * 0.5 + 0.024 * S;
    const poleZ = -L.cartD * 0.34;
    const poleTopY = L.deckY + 0.62 * S;
    makeStrutBetween('cart_iv_pole_bracket', [L.cartW * 0.5 - 0.010 * S, L.deckY - 0.06 * S, poleZ], [poleX, L.deckY - 0.06 * S, poleZ], 0.016 * S, matDarkMetal, { parent: animGroup });
    makeStrutBetween('cart_iv_pole_shaft', [poleX, L.deckY - 0.16 * S, poleZ], [poleX, poleTopY, poleZ], L.rPole, matSteel, { parent: animGroup });
    makeStrutBetween('cart_iv_hook_bar', [poleX - 0.075 * S, poleTopY - 0.012 * S, poleZ], [poleX + 0.075 * S, poleTopY - 0.012 * S, poleZ], 0.007 * S, matSteel, { parent: animGroup });
    for (const sx of [-1, 1]) {
      makeStrutBetween(`cart_iv_hook_tip_${sx > 0 ? 'l' : 'r'}`, [poleX + sx * 0.075 * S, poleTopY - 0.012 * S, poleZ], [poleX + sx * 0.075 * S, poleTopY - 0.048 * S, poleZ], 0.006 * S, matSteel, { parent: animGroup });
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.deckY, L.cartD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.056 * S, L.defibD * 0.46], [0, 0, 0], {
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