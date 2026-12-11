// Asset: laboratory_culture_incubator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Persona: clinical_lab_pro
// Features: Hollow stainless incubation chamber, hinged glass door, prismatic culture tray, 512px LCD telemetry, asymmetric CO2 manifold.

export const meta = {
  id: 'laboratory_culture_incubator',
  name: 'Laboratory Culture Incubator',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_equipment', 'openable_door', 'sliding_tray', 'customizable_colorway'],
  sceneTags: ['laboratory', 'incubator', 'medical', 'clinical', 'science', 'biotech', 'hospital', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of primary sliding culture shelf inside chamber for specimen flasks or petri stacks',
    top_stack: 'Top housing deck for stacking lab notebooks, pipettes, or small monitors',
    tabletop_center: 'Primary top surface mount point for auxiliary diagnostic instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'bio_teal', 'stainless_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chamberWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.92,
      step: 0.05
    },
    shelfTiers: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGasManifold: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical CO2 Incubator',
      values: { colorway: 'clinical_white', accentColor: '', chamberWidth: 0.76, shelfTiers: 3, hasGasManifold: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Benchtop Unit',
      values: { colorway: 'stainless_pro', accentColor: '', chamberWidth: 0.62, shelfTiers: 2, hasGasManifold: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Bio-Lab Chamber',
      values: { colorway: 'bio_teal', accentColor: '', chamberWidth: 0.92, shelfTiers: 4, hasGasManifold: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Night Incubation Cycle',
      values: { colorway: 'clinical_white', accentColor: '#00E5FF', chamberWidth: 0.80, shelfTiers: 3, hasGasManifold: true, openAmount: 0.25, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone 4-Tier Unit',
      values: { colorway: 'stainless_pro', accentColor: '#3FB950', chamberWidth: 0.86, shelfTiers: 4, hasGasManifold: false, openAmount: 0.60, nightMode: false }
    }
  },
  relatedAssets: [
    'clinical_centrifuge_unit',
    'laboratory_fume_hood',
    'medical_specimen_cart',
    'sterile_autoclave_chamber'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'bio_teal', 'stainless_pro'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chamberWidth = clamp(options.chamberWidth, 0.62, 0.92, 0.76);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasGasManifold = options.hasGasManifold !== undefined ? Boolean(options.hasGasManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chamberWidth, shelfTiers, hasGasManifold, openAmount, nightMode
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
    clinical_white: { shell: '#EEF3F7', trim: '#2E6F9E', steel: '#BCC7D2', dark: '#343D48', cyl: '#3A82B5', agarA: '#FF9E2C', agarB: '#3FB950', glow: '#00E5FF' },
    bio_teal:       { shell: '#D9ECEA', trim: '#1F7A72', steel: '#B4C4CC', dark: '#2C383C', cyl: '#2A9D8F', agarA: '#FF6B6B', agarB: '#F2B83B', glow: '#38F2C6' },
    stainless_pro:  { shell: '#C5CFD8', trim: '#3A4654', steel: '#DDE4EC', dark: '#282E36', cyl: '#4E5D6C', agarA: '#00C2FF', agarB: '#FF9E2C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const cabW = chamberWidth * S;
  const cabD = 0.64 * S;
  const footH = 0.055 * S;
  const plinthH = 0.22 * S;
  const cabH = 0.78 * S;
  const headerH = 0.185 * S;
  const wallT = 0.055 * S;
  const chamberD = cabD - 0.095 * S;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const totalH = cabTopY + headerH;
  const doorW = cabW - 0.036 * S;
  const doorH = cabH - 0.036 * S;
  const doorT = 0.044 * S;
  const trayStroke = chamberD * 0.52;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, cabH, headerH, wallT,
    chamberD, innerW, innerH, cabBotY, cabCenterY, cabTopY, totalH,
    doorW, doorH, doorT, trayStroke, shelfTiers, hasGasManifold
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_inc_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.40, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.18
  });
  const matTrim = makeMat('mat_inc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.12
  });
  const matSteel = makeMat('mat_inc_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_inc_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_inc_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matGlass = makeMat('mat_inc_glass', 'glass_clear', {
    color: '#AEE3F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matCyl = makeMat('mat_inc_cylinder', 'secondary_trim', {
    color: pal.cyl, roughness: 0.34, metalness: 0.42, hdrMetalness: 0.72
  });
  const matBrass = makeMat('mat_inc_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAgarA = makeMat('mat_inc_agar_a', 'cloth_accent', {
    color: pal.agarA, roughness: 0.16, metalness: 0.04
  });
  const matAgarB = makeMat('mat_inc_agar_b', 'cloth_accent', {
    color: pal.agarB, roughness: 0.18, metalness: 0.04
  });
  const matGlow = makeMat('mat_inc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matScreenDecal = makeCanvasDecal('mat_inc_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1824';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A68';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#132A3E';
    ctx2d.fillRect(18, 18, w - 36, 42);
    ctx2d.fillStyle = '#6CE5FF';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('CO2 INCUBATOR  //  ACTIVE', 30, 47, w - 60);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 62px monospace';
    ctx2d.fillText('37.0 C', 28, 134, 230);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('5.0% CO2', 276, 128, 212);
    ctx2d.fillStyle = '#9EC5DA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('RH 95%   UV: STANDBY', 28, 178, w - 56);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i <= 28; i++) {
      const px = 28 + (i / 28) * (w - 56);
      const py = 216 + Math.sin(i * 0.65) * 10;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#38C8F0', emissiveIntensity: nightMode ? 0.95 : 0.30,
    dayEmissive: '#38C8F0', dayEmissiveIntensity: 0.30,
    nightEmissive: '#38C8F0', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_inc_shell) matByName.mat_inc_shell.color.set(p.shell);
    if (matByName.mat_inc_trim) matByName.mat_inc_trim.color.set(p.trim);
    if (matByName.mat_inc_steel) matByName.mat_inc_steel.color.set(p.steel);
    if (matByName.mat_inc_dark) matByName.mat_inc_dark.color.set(p.dark);
    if (matByName.mat_inc_cylinder) matByName.mat_inc_cylinder.color.set(p.cyl);
    if (matByName.mat_inc_agar_a) matByName.mat_inc_agar_a.color.set(p.agarA);
    if (matByName.mat_inc_agar_b) matByName.mat_inc_agar_b.color.set(p.agarB);
    if (matByName.mat_inc_glow) {
      matByName.mat_inc_glow.color.set(gHex);
      setDayEmissive(matByName.mat_inc_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_inc_glow, gHex, 1.45);
    }
    if (matByName.mat_inc_lcd_decal) {
      setDayEmissive(matByName.mat_inc_lcd_decal, '#38C8F0', 0.30);
      setNightEmissive(matByName.mat_inc_lcd_decal, '#38C8F0', 0.95);
    }
  });

  // 1. Leveling Feet & Equipment Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S],
    [0.022 * S, 0.024 * S], [0.016 * S, L.footH + 0.016 * S], [0, L.footH + 0.016 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`inc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh('inc_plinth_base', makeRoundedBox(L.cabW - 0.02 * S, L.plinthH, L.cabD - 0.02 * S, 0.016 * S, 2, smooth), matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const ventBay = makeMesh('inc_plinth_vent_bay', makeRecessedPanel(L.cabW * 0.66, L.plinthH * 0.58, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' }), matSteel);
  ventBay.position.set(0, L.footH + L.plinthH * 0.52, (L.cabD - 0.02 * S) * 0.5 + 0.004 * S);
  animGroup.add(ventBay);

  const slatGeo = makeRoundedBox(L.cabW * 0.58, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`inc_vent_slat_${i + 1}`, slatGeo, matDark);
    slat.position.set(0, L.footH + L.plinthH * 0.34 + i * 0.026 * S, (L.cabD - 0.02 * S) * 0.5 + 0.010 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 2. Main Hollow Incubation Cabinet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.chamberD, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('inc_main_cabinet', cabGeo, matShell));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const linerBack = makeMesh('inc_chamber_back_liner', makeRoundedBox(L.innerW - 0.016 * S, L.innerH - 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6), matSteel);
  linerBack.position.set(0, L.cabCenterY, -L.cabD * 0.5 + (L.cabD - L.chamberD) + 0.010 * S);
  animGroup.add(linerBack);

  const railGeo = makeRoundedBox(0.016 * S, L.innerH - 0.04 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rail = makeMesh(`inc_rack_rail_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
      rail.position.set(sx * (L.innerW * 0.5 - 0.012 * S), L.cabCenterY, (L.cabD * 0.5 - L.chamberD * 0.5) + sz * (L.chamberD * 0.34));
      animGroup.add(rail);
    }
  }
  railGeo.dispose();

  const chamberLed = makeMesh('inc_chamber_led_bar', makeRoundedBox(L.innerW * 0.68, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
  chamberLed.position.set(0, L.cabBotY + L.cabH - L.wallT - 0.012 * S, L.cabD * 0.5 - 0.075 * S);
  animGroup.add(chamberLed);

  // 3. Upper Control Header & 512px Telemetry Display
  const headerMesh = markNamedPart(makeMesh('inc_control_header', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.020 * S, 2, smooth)), matShell));
  headerMesh.position.set(0, L.cabTopY + L.headerH * 0.5 - 0.006 * S, 0);
  animGroup.add(headerMesh);

  const fasciaBand = makeMesh('inc_header_fascia', makeRoundedBox(L.cabW - 0.04 * S, L.headerH * 0.72, 0.018 * S, 0.008 * S, 2, 2.6), matTrim);
  fasciaBand.position.set(0, L.cabTopY + L.headerH * 0.5 - 0.004 * S, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(fasciaBand);

  const lcdW = L.cabW * 0.44;
  const lcdH = L.headerH * 0.56;
  const lcdBezel = markNamedPart(makeMesh('inc_lcd_bezel', makeRecessedPanel(lcdW + 0.026 * S, lcdH + 0.022 * S, 0.022 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matDark));
  lcdBezel.position.set(-L.cabW * 0.16, L.cabTopY + L.headerH * 0.5 - 0.004 * S, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(lcdBezel);

  const lcdPlate = makeMesh('inc_lcd_screen', makeRoundedBox(lcdW, lcdH, 0.008 * S, 0.002 * S, 1, 2.8), matDark, false);
  lcdPlate.position.set(-L.cabW * 0.16, L.cabTopY + L.headerH * 0.5 - 0.004 * S, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(lcdPlate);

  mountSurfaceDecal('inc_lcd_telemetry', lcdPlate, matScreenDecal, [lcdW * 0.96, lcdH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0.017 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));
  const tempKnob = markNamedPart(makeMesh('inc_temp_dial', knobGeo, matSteel));
  tempKnob.rotation.x = Math.PI * 0.5;
  tempKnob.position.set(L.cabW * 0.28, L.cabTopY + L.headerH * 0.5 - 0.004 * S, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(tempKnob);
  knobGeo.dispose();

  const btnGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`inc_keypad_btn_${b + 1}`, btnGeo, b === 0 ? matGlow : matSteel, false);
    btn.position.set(L.cabW * 0.11 + b * 0.034 * S, L.cabTopY + L.headerH * 0.5 + 0.018 * S, L.cabD * 0.5 + 0.016 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusBar = makeMesh('inc_status_led_strip', makeRoundedBox(0.095 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.6), matGlow, false);
  statusBar.position.set(L.cabW * 0.145, L.cabTopY + L.headerH * 0.5 - 0.026 * S, L.cabD * 0.5 + 0.016 * S);
  animGroup.add(statusBar);

  // 4. Interior Culture Shelves & Specimens (Middle Shelf = Prismatic Slide)
  const shelfW = L.innerW - 0.024 * S;
  const shelfD = L.chamberD - 0.055 * S;
  const shelfZCenter = L.cabD * 0.5 - L.chamberD * 0.5 - 0.006 * S;
  const rDish = 0.044 * S;
  const dishBaseGeo = makeLatheProfile([
    [0, 0], [rDish, 0], [rDish, 0.016 * S], [rDish * 0.90, 0.016 * S], [rDish * 0.90, 0.004 * S], [0, 0.004 * S]
  ], lodSeg(12, 8));
  const agarGeo = makeLatheProfile([
    [0, 0.004 * S], [rDish * 0.86, 0.004 * S], [rDish * 0.86, 0.011 * S], [0, 0.011 * S]
  ], lodSeg(12, 8));
  const flaskGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.014 * S], [0.018 * S, 0.092 * S],
    [0.018 * S, 0.128 * S], [0.022 * S, 0.132 * S], [0, 0.132 * S]
  ], lodSeg(12, 8));
  const brothGeo = makeLatheProfile([
    [0, 0.004 * S], [0.040 * S, 0.004 * S], [0.042 * S, 0.014 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(10, 8));
  const stopperGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.019 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(10, 8));

  const slideTierIdx = Math.floor(L.shelfTiers / 2);
  const traySlideRatio = openAmount >= 0.80 ? ((openAmount - 0.80) / 0.20) * 0.65 : 0.0;
  let primaryTrayOffset = animGroup;

  for (let t = 0; t < L.shelfTiers; t++) {
    const frac = (t + 0.65) / (L.shelfTiers + 0.35);
    const shelfY = L.cabBotY + L.wallT + frac * (L.innerH - 0.06 * S);
    let shelfHost = animGroup;
    let localY = shelfY;
    let localZ = shelfZCenter;

    if (t === slideTierIdx) {
      const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, shelfY, shelfZCenter], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] },
        defaultOpenRatio: traySlideRatio
      }));
      primaryTrayOffset = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, traySlideRatio * L.trayStroke] });
      shelfHost = primaryTrayOffset;
      localY = 0;
      localZ = 0;
    }

    const shelfPlate = markNamedPart(makeMesh(`inc_shelf_tier_${t + 1}`, makeRoundedBox(shelfW, 0.016 * S, shelfD, 0.004 * S, 1, 2.6), matSteel));
    shelfPlate.position.set(0, localY, localZ);
    shelfHost.add(shelfPlate);

    const lip = makeMesh(`inc_shelf_lip_${t + 1}`, makeRoundedBox(shelfW, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.6), matTrim);
    lip.position.set(0, localY + 0.006 * S, localZ + shelfD * 0.5 - 0.006 * S);
    shelfHost.add(lip);

    // Populate petri dishes and Erlenmeyer culture flasks
    const dishCols = L.cabW >= 0.80 ? 3 : 2;
    for (let c = 0; c < dishCols; c++) {
      const dx = -shelfW * 0.28 + (c / Math.max(1, dishCols - 1)) * (shelfW * 0.32);
      const dz = localZ + (c % 2 === 0 ? 0.065 * S : -0.045 * S) + (rand() - 0.5) * 0.016 * S;
      const dish = makeMesh(`inc_petri_t${t + 1}_${c + 1}`, dishBaseGeo, matGlass, false);
      dish.position.set(dx, localY + 0.008 * S, dz);
      const agar = makeMesh(`inc_agar_t${t + 1}_${c + 1}`, agarGeo, (t + c) % 2 === 0 ? matAgarA : matAgarB);
      agar.position.set(dx, localY + 0.008 * S, dz);
      shelfHost.add(dish, agar);
    }

    const fx = shelfW * 0.26;
    const fz = localZ - 0.02 * S + (t % 2 === 0 ? 0.04 * S : -0.04 * S);
    const flask = makeMesh(`inc_flask_t${t + 1}`, flaskGeo, matGlass, false);
    flask.position.set(fx, localY + 0.008 * S, fz);
    const broth = makeMesh(`inc_broth_t${t + 1}`, brothGeo, t % 2 === 0 ? matAgarB : matAgarA);
    broth.position.set(fx, localY + 0.008 * S, fz);
    const stopper = makeMesh(`inc_stopper_t${t + 1}`, stopperGeo, matRubber);
    stopper.position.set(fx, localY + 0.132 * S, fz);
    shelfHost.add(flask, broth, stopper);
  }
  dishBaseGeo.dispose(); agarGeo.dispose(); flaskGeo.dispose(); brothGeo.dispose(); stopperGeo.dispose();

  // 5. Hinged Insulated Glass Observation Door (Left-Hinged on -X, Swings Outward -Y)
  const doorHingeX = -L.doorW * 0.5;
  const doorHingeZ = L.cabD * 0.5 + 0.012 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.cabCenterY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.92, 0] });

  const railW = 0.068 * S;
  const winW = L.doorW - railW * 2;
  const winH = L.doorH - railW * 2;

  const doorTop = makeMesh('inc_door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railW, L.doorT, 0.010 * S, 2, smooth)), matShell);
  doorTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - railW * 0.5, L.doorT * 0.5);
  const doorBot = makeMesh('inc_door_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, railW, L.doorT, 0.010 * S, 2, smooth)), matShell);
  doorBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + railW * 0.5, L.doorT * 0.5);
  const doorLeft = makeMesh('inc_door_rail_l', bakeConvexEdgeHighlight(makeRoundedBox(railW, winH + 0.016 * S, L.doorT, 0.010 * S, 2, smooth)), matShell);
  doorLeft.position.set(railW * 0.5, 0, L.doorT * 0.5);
  const doorRight = makeMesh('inc_door_rail_r', bakeConvexEdgeHighlight(makeRoundedBox(railW, winH + 0.016 * S, L.doorT, 0.010 * S, 2, smooth)), matShell);
  doorRight.position.set(L.doorW - railW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorTop, doorBot, doorLeft, doorRight);

  const doorGasket = makeMesh('inc_door_gasket', makeRecessedPanel(L.doorW - 0.018 * S, L.doorH - 0.018 * S, 0.014 * S, 0.022 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' }), matRubber);
  doorGasket.position.set(L.doorW * 0.5, 0, -0.004 * S);
  doorOffset.add(doorGasket);

  const doorGlass = markNamedPart(makeMesh('inc_door_glass', makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.8), matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorT * 0.45);
  doorOffset.add(doorGlass);

  // Twin Stainless Barrel Hinges (at hinge axis)
  const hingeGeo = makeLatheProfile([
    [0, -0.028 * S], [0.013 * S, -0.028 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(10, 8));
  for (const [hIdx, hy] of [[1, L.doorH * 0.32], [2, -L.doorH * 0.32]]) {
    const hinge = makeMesh(`inc_door_hinge_${hIdx}`, hingeGeo, matSteel);
    hinge.position.set(0, hy, 0.004 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Ergonomic Stainless Latch Handle on right edge (+X of door)
  const handleX = L.doorW - railW * 0.48;
  const handleBar = markNamedPart(makeMesh('inc_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.008 * S, 2, 2.4)), matSteel));
  handleBar.position.set(handleX, 0, L.doorT + 0.036 * S);
  doorOffset.add(handleBar);
  for (const [sIdx, sy] of [[1, 0.092 * S], [2, -0.092 * S]]) {
    makeStrutBetween(`inc_handle_post_${sIdx}`, [handleX, sy, L.doorT - 0.006 * S], [handleX, sy, L.doorT + 0.036 * S], 0.010 * S, matDark, { parent: doorOffset });
  }

  // Front Safety / Calibration Badge on Bottom Door Rail
  const matBadgeDecal = makeCanvasDecal('mat_inc_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BIO-SAFE CLASS II', 36, 30, w - 44);
    ctx2d.fillStyle = '#8FB6D2';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('ISO-17025 CAL', 36, 52, w - 44);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('inc_door_badge', doorBot, matBadgeDecal, [0.16 * S, 0.040 * S], {
    face: '+z',
    offsetUV: [-L.doorW * 0.24, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 6. Top Service Deck & HEPA Filter Vent (Top-Down Polish)
  const topVent = markNamedPart(makeMesh('inc_top_hepa_hatch', makeRecessedPanel(L.cabW * 0.56, 0.024 * S, L.cabD * 0.52, 0.026 * S, 0.012 * S, 0.006 * S, { upAxis: '+y' }), matSteel));
  topVent.position.set(0, L.totalH + 0.004 * S, -0.02 * S);
  animGroup.add(topVent);

  const topTrimBar = makeMesh('inc_top_exhaust_cap', makeRoundedBox(L.cabW * 0.42, 0.014 * S, 0.045 * S, 0.005 * S, 1, 2.6), matDark);
  topTrimBar.position.set(0, L.totalH + 0.009 * S, -L.cabD * 0.36);
  animGroup.add(topTrimBar);

  // 7. Rear Service Panel, Louvers, Power Box & Spec Plate (Back-3/4 Polish)
  const rearPanel = markNamedPart(makeMesh('inc_rear_service_panel', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.72, 0.036 * S, 0.026 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }), matSteel));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(rearPanel);

  const rearLouverGeo = makeRoundedBox(L.cabW * 0.54, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 6; i++) {
    const louver = makeMesh(`inc_rear_louver_${i + 1}`, rearLouverGeo, matDark);
    louver.position.set(0, L.cabCenterY - 0.14 * S + i * 0.046 * S, -L.cabD * 0.5 - 0.022 * S);
    animGroup.add(louver);
  }
  rearLouverGeo.dispose();

  const pwrBox = makeMesh('inc_rear_power_box', makeRoundedBox(0.11 * S, 0.095 * S, 0.042 * S, 0.008 * S, 1, 2.6), matDark);
  pwrBox.position.set(-L.cabW * 0.28, L.footH + L.plinthH * 0.55, -L.cabD * 0.5 - 0.014 * S);
  animGroup.add(pwrBox);

  const rearPort = makeMesh('inc_rear_co2_port', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.028 * S], [0, 0.028 * S]], lodSeg(10, 8)), matBrass);
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(L.cabW * 0.26, L.cabBotY + 0.14 * S, -L.cabD * 0.5 + 0.004 * S);
  animGroup.add(rearPort);

  const matRearSpecDecal = makeCanvasDecal('mat_inc_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1C242C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MODEL: BIO-INC 370', 18, 36, w - 36);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('230V ~ 50/60Hz 450W', 18, 66, w - 36);
    ctx2d.fillText('CO2 INLET: 0.15 MPa', 18, 94, w - 36);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.25 });
  mountSurfaceDecal('inc_rear_nameplate', cabMesh, matRearSpecDecal, [0.18 * S, 0.088 * S], {
    face: '-z',
    offsetUV: [0, L.cabH * 0.36],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Asymmetric CO2 Gas Cylinder & Regulator Manifold (+X Side — Clear of Left-Hinged Door)
  if (L.hasGasManifold) {
    const rCyl = 0.072 * S;
    const cylX = L.cabW * 0.5 + rCyl + 0.042 * S;
    const cylZ = -0.05 * S;
    const cylH = 0.68 * S;
    const cylGeo = makeLatheProfile([
      [0, 0], [rCyl * 0.94, 0], [rCyl, 0.025 * S], [rCyl, cylH * 0.76],
      [rCyl * 0.78, cylH * 0.88], [0.026 * S, cylH * 0.96], [0.024 * S, cylH], [0, cylH]
    ], lodSeg(14, 10));
    const cylMesh = markNamedPart(makeMesh('inc_co2_cylinder', cylGeo, matCyl));
    cylMesh.position.set(cylX, L.footH + 0.02 * S, cylZ);
    animGroup.add(cylMesh);
    cylGeo.dispose();

    const cradlePlate = makeMesh('inc_co2_cradle_base', makeRoundedBox(rCyl * 2.2, 0.024 * S, rCyl * 2.2, 0.008 * S, 1, 2.6), matDark);
    cradlePlate.position.set(cylX - 0.015 * S, L.footH + 0.012 * S, cylZ);
    animGroup.add(cradlePlate);

    for (const [bIdx, by] of [[1, L.footH + 0.20 * S], [2, L.footH + 0.48 * S]]) {
      const strap = makeMesh(`inc_co2_strap_${bIdx}`, new THREE.TorusGeometry(rCyl + 0.007 * S, 0.008 * S, 8, lodSeg(16, 10)), matDark);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(cylX, by, cylZ);
      animGroup.add(strap);
      makeStrutBetween(`inc_co2_bracket_${bIdx}`, [L.cabW * 0.5 - 0.012 * S, by, cylZ], [cylX - rCyl, by, cylZ], 0.011 * S, matSteel, { parent: animGroup });
    }

    const valveY = L.footH + 0.02 * S + cylH + 0.032 * S;
    const valveBody = makeMesh('inc_co2_regulator', makeRoundedBox(0.056 * S, 0.068 * S, 0.052 * S, 0.010 * S, 1, 2.6), matBrass);
    valveBody.position.set(cylX, valveY, cylZ);
    animGroup.add(valveBody);

    const rGauge = 0.032 * S;
    const gaugeGeo = makeLatheProfile([
      [0, 0], [rGauge, 0], [rGauge, 0.020 * S], [rGauge * 0.88, 0.022 * S], [0, 0.022 * S]
    ], lodSeg(14, 10));
    const gaugeMesh = markNamedPart(makeMesh('inc_co2_gauge', gaugeGeo, matSteel));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(cylX, valveY + 0.010 * S, cylZ + 0.024 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_inc_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rr = w * 0.45;
      ctx2d.fillStyle = '#F7FAFC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B3440';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr * 0.72, Math.PI * 0.75, Math.PI * 1.55);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D9383A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr * 0.72, Math.PI * 1.55, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rr * 0.42, cy - rr * 0.52);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + rr * 0.52, rr * 1.2);
    }, { width: 256, height: 256, roughness: 0.14, metalness: 0.05, clipCircle: true });
    mountSurfaceDecal('inc_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const hoseGeo = makeTaperedTube([
      [cylX - 0.022 * S, valveY, cylZ - 0.015 * S],
      [cylX - 0.03 * S, valveY - 0.04 * S, -L.cabD * 0.5 - 0.06 * S],
      [L.cabW * 0.38, L.cabBotY + 0.30 * S, -L.cabD * 0.5 - 0.085 * S],
      [L.cabW * 0.26, L.cabBotY + 0.14 * S, -L.cabD * 0.5 - 0.016 * S]
    ], 0.009 * S, lodSeg(16, 10), 8);
    const hoseMesh = makeMesh('inc_co2_supply_hose', hoseGeo, matRubber);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 9. Sockets & Analytical Collider
  addSocket('interior_socket', primaryTrayOffset, [0, 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.totalH + 0.016 * S, 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_incubator_body',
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