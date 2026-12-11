// Asset: laboratory_deep_freezer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ultra-low temperature (-80C) upright clinical cryo freezer with articulated insulated door,
// sliding stainless cryo-rack drawer, recessed chamber, rear condenser coils, and LN2 backup manifold.

export const meta = {
  id: 'laboratory_deep_freezer',
  name: 'Laboratory Deep Freezer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'medical_equipment', 'customizable_colorway'],
  sceneTags: ['laboratory', 'freezer', 'cryo', 'medical', 'hospital', 'clinic', 'science', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top deck center for placing sample clipboards, cryo gloves, or small lab monitors',
    interior_socket: 'Inside sliding stainless cryo-rack drawer for sample boxes or vial trays',
    slot_1: 'Upper stainless chamber shelf for cryo storage boxes',
    slot_2: 'Lower stainless chamber shelf for reagent bottles or sample canisters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cryo_cobalt', 'sterile_stainless']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.06
    },
    hasBackupManifold: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical -80C ULT Freezer',
      values: { colorway: 'clinical_white', accentColor: '', cabinetWidth: 0.92, hasBackupManifold: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sterile Unit',
      values: { colorway: 'sterile_stainless', accentColor: '', cabinetWidth: 0.76, hasBackupManifold: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Cryo Vault',
      values: { colorway: 'cryo_cobalt', accentColor: '', cabinetWidth: 1.12, hasBackupManifold: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Cryo Lab',
      values: { colorway: 'cryo_cobalt', accentColor: '#00E5FF', cabinetWidth: 0.98, hasBackupManifold: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Amber Alert Open Bay',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', cabinetWidth: 1.04, hasBackupManifold: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge_bench',
    'biosafety_fume_hood',
    'cryogenic_sample_dewar',
    'clinical_rolling_cart'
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

  const colorway = pick(options.colorway, ['clinical_white', 'cryo_cobalt', 'sterile_stainless'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.76, 1.12, 0.92);
  const hasBackupManifold = options.hasBackupManifold !== undefined ? Boolean(options.hasBackupManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasBackupManifold, openAmount, nightMode, scale: scaleVal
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
    clinical_white:    { shell: '#EDF2F7', trim: '#394452', steel: '#BCC7D4', stripe: '#2F6FD6', rubber: '#262B32', frost: '#D7EBF7', led: '#00E5FF' },
    cryo_cobalt:       { shell: '#DCE7F3', trim: '#253244', steel: '#B4C3D4', stripe: '#1D56B8', rubber: '#22272F', frost: '#CBE6FA', led: '#00E5FF' },
    sterile_stainless: { shell: '#C8D2DC', trim: '#313944', steel: '#A9B6C4', stripe: '#3B8C5A', rubber: '#252A30', frost: '#DCECF6', led: '#38E58C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.78 * S;
  const casterH = 0.084 * S;
  const compH = 0.34 * S;
  const bodyH = 1.32 * S;
  const topH = 0.136 * S;
  const wallBorder = 0.074 * S;
  const cavityDepth = cabD * 0.74;
  const doorThick = 0.092 * S;
  const innerW = cabW - wallBorder * 2;
  const innerH = bodyH - wallBorder * 2;
  const bodyBotY = casterH + compH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const topDeckY = bodyBotY + bodyH + topH;
  const drawerW = innerW - 0.044 * S;
  const drawerH = 0.145 * S;
  const drawerD = cavityDepth - 0.08 * S;
  const drawerStroke = 0.32 * S;
  const drawerOpenRatio = openAmount > 0.35 ? clamp((openAmount - 0.35) / 0.65, 0, 1, 0) : 0;
  const rCaster = 0.032 * S;
  const rTank = 0.072 * S;
  const rGauge = 0.042 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, cabW, cabD, casterH, compH, bodyH, topH, wallBorder, cavityDepth, doorThick,
    innerW, innerH, bodyBotY, bodyCenterY, topDeckY,
    drawerW, drawerH, drawerD, drawerStroke, drawerOpenRatio,
    rCaster, rTank, rGauge, rBeacon,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_freezer_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_freezer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.10
  });
  const matSteel = makeMat('mat_freezer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_freezer_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.12
  });
  const matRubber = makeMat('mat_freezer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFrost = makeMat('mat_freezer_frost', 'stone_mineral', {
    color: pal.frost, roughness: 0.76, metalness: 0.04
  });
  const matGlass = makeMat('mat_freezer_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_freezer_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_ult_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#254566';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#142A42';
    ctx2d.fillRect(18, 18, w - 36, 46);
    ctx2d.fillStyle = '#7ED6FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('ULT-800 PRO  CRYO', 30, 50, w - 110);
    ctx2d.fillStyle = '#38E58C';
    ctx2d.beginPath();
    ctx2d.arc(w - 42, 41, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.fillText('-80.0 C', 32, 162, w - 64);
    ctx2d.strokeStyle = '#2BD9FE';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 214);
    ctx2d.lineTo(118, 210);
    ctx2d.lineTo(190, 216);
    ctx2d.lineTo(276, 206);
    ctx2d.lineTo(368, 212);
    ctx2d.lineTo(476, 208);
    ctx2d.stroke();
    ctx2d.fillStyle = '#9BB8D3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SET: -80.0C   VACUUM: OK   LN2: STBY', 30, 240, w - 60);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#4CE8FF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#4CE8FF', nightEmissiveIntensity: 1.15
  });

  const matWarningDecal = makeCanvasDecal('mat_cryo_warning_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#1D56B8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFCC00';
    ctx2d.strokeStyle = '#1B222C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w - 50, 152);
    ctx2d.lineTo(50, 152);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.fillStyle = '#1B222C';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('*', w * 0.5, 138, 80);
    ctx2d.fillStyle = '#1D56B8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CRYO -80C', w * 0.5, 200, w - 48);
    ctx2d.fillStyle = '#394452';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('USE INSULATED GLOVES', w * 0.5, 230, w - 48);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.04 });

  const matGaugeDecal = makeCanvasDecal('mat_ln2_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F6F9FC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#38A169';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E53E3E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.1);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1A202C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1A202C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, 96);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_freezer_shell) matByName.mat_freezer_shell.color.set(p.shell);
    if (matByName.mat_freezer_trim) matByName.mat_freezer_trim.color.set(p.trim);
    if (matByName.mat_freezer_steel) matByName.mat_freezer_steel.color.set(p.steel);
    if (matByName.mat_freezer_stripe) matByName.mat_freezer_stripe.color.set(p.stripe);
    if (matByName.mat_freezer_rubber) matByName.mat_freezer_rubber.color.set(p.rubber);
    if (matByName.mat_freezer_frost) matByName.mat_freezer_frost.color.set(p.frost);
    if (matByName.mat_freezer_led) {
      matByName.mat_freezer_led.color.set(gHex);
      setDayEmissive(matByName.mat_freezer_led, gHex, 0.28);
      setNightEmissive(matByName.mat_freezer_led, gHex, 1.55);
    }
    if (matByName.mat_ult_display_decal) {
      setDayEmissive(matByName.mat_ult_display_decal, '#4CE8FF', 0.24);
      setNightEmissive(matByName.mat_ult_display_decal, '#4CE8FF', 1.15);
    }
  });

  // 1. Heavy-duty locking casters & base skirt
  const wheelGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rCaster * 0.85, -0.018 * S], [L.rCaster, -0.012 * S],
    [L.rCaster, 0.012 * S], [L.rCaster * 0.85, 0.018 * S], [0, 0.018 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.casterH - L.rCaster + 0.018 * S, 0.064 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.11 * S);
      const cz = sz * (L.cabD * 0.5 - 0.11 * S);
      const wheel = makeMesh(`freezer_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`freezer_caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(cx, L.rCaster + (L.casterH - L.rCaster) * 0.5 + 0.004 * S, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  // 2. Lower compressor housing & front louvered intake grille
  const compGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.012 * S, L.compH + 0.014 * S, L.cabD - 0.012 * S, 0.018 * S, 2, L.smoothness));
  const compBase = markNamedPart(makeMesh('freezer_compressor_base', compGeo, matTrim));
  compBase.position.set(0, L.casterH + L.compH * 0.5, 0);
  animGroup.add(compBase);
  compGeo.dispose();

  const grilleW = L.cabW * 0.78;
  const grilleH = L.compH * 0.64;
  const grilleFrameGeo = makeRecessedPanel(grilleW, grilleH, 0.036 * S, 0.022 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' });
  const grilleFrame = markNamedPart(makeMesh('freezer_intake_grille', grilleFrameGeo, matShell));
  grilleFrame.position.set(-L.cabW * 0.04, L.casterH + L.compH * 0.52, L.cabD * 0.5 - 0.002 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(grilleW - 0.056 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`freezer_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(-L.cabW * 0.04, L.casterH + L.compH * 0.32 + i * 0.044 * S, L.cabD * 0.5 + 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const breakerBox = makeMesh('freezer_power_switch', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matRubber);
  breakerBox.position.set(L.cabW * 0.41, L.casterH + L.compH * 0.52, L.cabD * 0.5 + 0.004 * S);
  const powerLed = makeMesh('freezer_power_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matLed, false);
  powerLed.position.set(L.cabW * 0.41, L.casterH + L.compH * 0.59, L.cabD * 0.5 + 0.016 * S);
  animGroup.add(breakerBox, powerLed);

  // 3. Main insulated cryo cabinet (hollow recessed chamber facing +Z)
  const cabGeo = makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.wallBorder, L.cavityDepth, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('freezer_main_cabinet', cabGeo, matShell));
  cabMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Stainless interior chamber liner & accent trim band
  const backLinerGeo = makeRoundedBox(L.innerW - 0.010 * S, L.innerH - 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const backLiner = makeMesh('freezer_chamber_back_liner', backLinerGeo, matSteel);
  backLiner.position.set(0, L.bodyCenterY, L.cabD * 0.5 - L.cavityDepth + 0.010 * S);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sideBand = makeMesh(`freezer_side_accent_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.085 * S, L.cabD - 0.06 * S, 0.004 * S, 1, 2.5), matStripe);
    sideBand.position.set(sgn * (L.cabW * 0.5 + 0.003 * S), L.bodyBotY + L.bodyH * 0.78, 0);
    animGroup.add(sideBand);
  }

  // Interior stainless shelves & frosted cryo sample boxes
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016 * S, 0.020 * S, L.cavityDepth - 0.06 * S, 0.005 * S, 1, 2.6));
  const shelfYs = [
    L.bodyBotY + L.wallBorder + L.innerH * 0.24,
    L.bodyBotY + L.wallBorder + L.innerH * 0.52,
    L.bodyBotY + L.wallBorder + L.innerH * 0.78
  ];
  for (let i = 0; i < shelfYs.length; i++) {
    const shelf = markNamedPart(makeMesh(`freezer_shelf_${i + 1}`, shelfGeo, matSteel));
    shelf.position.set(0, shelfYs[i], L.cabD * 0.5 - L.cavityDepth * 0.5 - 0.01 * S);
    animGroup.add(shelf);
  }
  shelfGeo.dispose();

  const cryoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.088 * S, 0.145 * S, 0.008 * S, 1, 2.5));
  const cryoLidGeo = makeRoundedBox(0.150 * S, 0.018 * S, 0.150 * S, 0.005 * S, 1, 2.5);
  for (const [bIdx, bx, by, bz, useStripe] of [
    [1, -L.innerW * 0.26, shelfYs[2] + 0.054 * S, L.cabD * 0.5 - L.cavityDepth * 0.44, true],
    [2,  L.innerW * 0.02, shelfYs[2] + 0.054 * S, L.cabD * 0.5 - L.cavityDepth * 0.46, false],
    [3,  L.innerW * 0.28, shelfYs[2] + 0.054 * S, L.cabD * 0.5 - L.cavityDepth * 0.42, true],
    [4, -L.innerW * 0.24, shelfYs[0] + 0.054 * S, L.cabD * 0.5 - L.cavityDepth * 0.45, false],
    [5,  L.innerW * 0.20, shelfYs[0] + 0.054 * S, L.cabD * 0.5 - L.cavityDepth * 0.43, true]
  ]) {
    const box = makeMesh(`freezer_cryo_box_${bIdx}`, cryoBoxGeo, matFrost);
    box.position.set(bx, by, bz);
    const lid = makeMesh(`freezer_cryo_box_lid_${bIdx}`, cryoLidGeo, useStripe ? matStripe : matSteel);
    lid.position.set(bx, by + 0.048 * S, bz);
    animGroup.add(box, lid);
  }
  cryoBoxGeo.dispose();
  cryoLidGeo.dispose();

  // 4. Sliding stainless cryo-rack drawer (prismatic_slide on middle shelf)
  const drawerPivotY = shelfYs[1] + L.drawerH * 0.5 + 0.012 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [0, drawerPivotY, L.cabD * 0.5 - 0.055 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: L.drawerOpenRatio
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_cryo_offset', {
    pos: [0, 0, L.drawerOpenRatio * L.drawerStroke]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('freezer_cryo_drawer', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerPull = makeMesh('freezer_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matStripe);
  drawerPull.position.set(0, 0.012 * S, 0.012 * S);
  drawerOffset.add(drawerBox, drawerPull);
  drawerBoxGeo.dispose();

  const vialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.072 * S], [0.012 * S, 0.088 * S], [0, 0.088 * S]], 10);
  const vialCapGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.020 * S], [0, 0.020 * S]], 10);
  for (let vi = 0; vi < 4; vi++) {
    const vx = (vi - 1.5) * (L.drawerW * 0.21);
    const vial = makeMesh(`freezer_sample_vial_${vi + 1}`, vialGeo, matFrost);
    vial.position.set(vx, -L.drawerH * 0.34, -L.drawerD * 0.35);
    const cap = makeMesh(`freezer_sample_cap_${vi + 1}`, vialCapGeo, vi % 2 === 0 ? matStripe : matLed, false);
    cap.position.set(vx, -L.drawerH * 0.34 + 0.086 * S, -L.drawerD * 0.35);
    drawerOffset.add(vial, cap);
  }
  vialGeo.dispose();
  vialCapGeo.dispose();

  // 5. Top header hood & optional LN2 backup manifold (asymmetric hero top detail)
  const topHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.010 * S, L.topH, L.cabD + 0.016 * S, 0.022 * S, 2, L.smoothness));
  const topHood = markNamedPart(makeMesh('freezer_top_header', topHoodGeo, matShell));
  topHood.position.set(0, L.bodyBotY + L.bodyH + L.topH * 0.5 - 0.004 * S, 0.004 * S);
  animGroup.add(topHood);
  topHoodGeo.dispose();

  const topFascia = makeMesh('freezer_header_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.88, L.topH * 0.54, 0.024 * S, 0.008 * S, 1, 2.5)), matTrim);
  topFascia.position.set(0, L.bodyBotY + L.bodyH + L.topH * 0.50, L.cabD * 0.5 + 0.010 * S);
  const statusBar = makeMesh('freezer_status_led_bar', makeRoundedBox(L.cabW * 0.34, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4), matLed, false);
  statusBar.position.set(-L.cabW * 0.18, L.bodyBotY + L.bodyH + L.topH * 0.50, L.cabD * 0.5 + 0.022 * S);
  const topVent = makeMesh('freezer_top_vent_recess', makeRecessedPanel(L.cabW * 0.44, 0.022 * S, L.cabD * 0.46, 0.024 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matTrim);
  topVent.position.set(-L.cabW * 0.20, L.topDeckY - 0.006 * S, -L.cabD * 0.04);
  animGroup.add(topFascia, statusBar, topVent);

  if (hasBackupManifold) {
    const tankLen = L.cabD * 0.54;
    const tankGeo = makeLatheProfile([
      [0, -tankLen * 0.5], [L.rTank * 0.65, -tankLen * 0.46], [L.rTank, -tankLen * 0.36],
      [L.rTank, tankLen * 0.36], [L.rTank * 0.65, tankLen * 0.46], [0, tankLen * 0.5]
    ], 14);
    const tankX = L.cabW * 0.24;
    const tankY = L.topDeckY + L.rTank + 0.022 * S;
    const tankMesh = markNamedPart(makeMesh('freezer_ln2_backup_tank', tankGeo, matSteel));
    tankMesh.rotation.x = Math.PI * 0.5;
    tankMesh.position.set(tankX, tankY, -L.cabD * 0.04);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.1, 0.046 * S, 0.036 * S, 0.006 * S, 1, 2.5));
    for (const [cIdx, cz] of [[1, -L.cabD * 0.18], [2, L.cabD * 0.10]]) {
      const cradle = makeMesh(`freezer_tank_cradle_${cIdx}`, cradleGeo, matTrim);
      cradle.position.set(tankX, L.topDeckY + 0.016 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const gaugeGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rGauge, -0.016 * S], [L.rGauge, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const gaugeBody = markNamedPart(makeMesh('freezer_ln2_gauge', gaugeGeo, matTrim));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(tankX, tankY + 0.012 * S, L.cabD * 0.26);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('freezer_ln2_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const pipeGeo = makeTaperedTube([
      [tankX, tankY, L.cabD * 0.24],
      [tankX - 0.08 * S, tankY + 0.01 * S, L.cabD * 0.20],
      [tankX - 0.14 * S, L.topDeckY + 0.04 * S, L.cabD * 0.08],
      [tankX - 0.14 * S, L.topDeckY - 0.02 * S, L.cabD * 0.08]
    ], 0.012 * S, 10, 8);
    const pipeMesh = makeMesh('freezer_ln2_feed_pipe', pipeGeo, matStripe);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const beaconBase = makeMesh('freezer_beacon_base', makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.0, 0.028 * S], [0, 0.028 * S]], 12), matTrim);
    beaconBase.position.set(-L.cabW * 0.34, L.topDeckY - 0.004 * S, L.cabD * 0.26);
    const beaconCore = makeMesh('freezer_alarm_beacon', new THREE.SphereGeometry(L.rBeacon * 0.72, 10, 8), matLed, false);
    beaconCore.position.set(-L.cabW * 0.34, L.topDeckY + 0.044 * S, L.cabD * 0.26);
    const beaconDome = makeMesh('freezer_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlass, false);
    beaconDome.position.set(-L.cabW * 0.34, L.topDeckY + 0.044 * S, L.cabD * 0.26);
    animGroup.add(beaconBase, beaconCore, beaconDome);
  }

  // 6. Articulated insulated front door (hinged on viewer-left -X, swings outward -Y)
  const hingeX = -L.cabW * 0.5 + 0.014 * S;
  const hingeZ = L.cabD * 0.5 + 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.bodyCenterY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.65, 0]
  });

  const doorW = L.cabW - 0.016 * S;
  const doorH = L.bodyH - 0.018 * S;
  const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorThick, 0.022 * S, 2, L.smoothness));
  const doorSlab = markNamedPart(makeMesh('freezer_insulated_door', doorSlabGeo, matShell));
  doorSlab.position.set(doorW * 0.5 - 0.006 * S, 0, L.doorThick * 0.5 + 0.004 * S);
  doorOffset.add(doorSlab);
  doorSlabGeo.dispose();

  const gasketGeo = makeRecessedPanel(doorW - 0.048 * S, doorH - 0.048 * S, 0.024 * S, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
  const gasket = makeMesh('freezer_door_gasket', gasketGeo, matRubber);
  gasket.position.set(doorW * 0.5 - 0.006 * S, 0, 0.002 * S);
  doorOffset.add(gasket);
  gasketGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([[0, -0.042 * S], [0.016 * S, -0.042 * S], [0.016 * S, 0.042 * S], [0, 0.042 * S]], 10);
  for (const [hIdx, hy] of [[1, doorH * 0.36], [2, -doorH * 0.36]]) {
    const barrel = makeMesh(`freezer_hinge_${hIdx}`, hingeBarrelGeo, matSteel);
    barrel.position.set(hingeX - 0.010 * S, L.bodyCenterY + hy, hingeZ + 0.014 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // Ergonomic stainless cam-action handle on +X door edge
  const handleX = doorW - 0.088 * S;
  const handleZ = L.doorThick + 0.014 * S;
  const latchPlate = markNamedPart(makeMesh('freezer_cam_latch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.24 * S, 0.022 * S, 0.008 * S, 1, 2.6)), matTrim));
  latchPlate.position.set(handleX, 0.02 * S, handleZ);
  const handleGrip = markNamedPart(makeMesh('freezer_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.28 * S, 0.034 * S, 0.010 * S, 2, 2.4)), matSteel));
  handleGrip.position.set(handleX - 0.018 * S, 0.02 * S, handleZ + 0.056 * S);
  doorOffset.add(latchPlate, handleGrip);
  makeStrutBetween('freezer_handle_post_top', [handleX, 0.11 * S, handleZ], [handleX - 0.018 * S, 0.11 * S, handleZ + 0.056 * S], 0.012 * S, matSteel, { parent: doorOffset, embed: 0.010 * S });
  makeStrutBetween('freezer_handle_post_bot', [handleX, -0.07 * S, handleZ], [handleX - 0.018 * S, -0.07 * S, handleZ + 0.056 * S], 0.012 * S, matSteel, { parent: doorOffset, embed: 0.010 * S });

  // Upper digital ULT telemetry bezel + screen + glass + cryo warning plaque
  const bezelW = Math.min(doorW * 0.56, 0.44 * S);
  const bezelH = 0.22 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.028 * S, 0.020 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const displayBezel = markNamedPart(makeMesh('freezer_telemetry_bezel', bezelGeo, matTrim));
  displayBezel.position.set(doorW * 0.46, doorH * 0.27, L.doorThick + 0.014 * S);
  doorOffset.add(displayBezel);
  bezelGeo.dispose();

  mountSurfaceDecal('freezer_ult_display', displayBezel, matDisplayDecal, [bezelW - 0.044 * S, bezelH - 0.044 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S, parent: doorOffset
  });

  const displayGlass = makeMesh('freezer_display_glass', makeRoundedBox(bezelW - 0.042 * S, bezelH - 0.042 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlass, false);
  displayGlass.position.set(doorW * 0.46, doorH * 0.27, L.doorThick + 0.025 * S);
  doorOffset.add(displayGlass);

  mountSurfaceDecal('freezer_cryo_warning', doorSlab, matWarningDecal, [0.19 * S, 0.19 * S], {
    face: '+z', offsetUV: [-doorW * 0.06, -doorH * 0.14], surfaceOffset: 0.0045 * S, parent: doorOffset
  });

  // 7. Back 3/4 mechanical details: rear service bay, serpentine condenser coil & wall standoffs
  const rearBayGeo = makeRecessedPanel(L.cabW * 0.78, L.compH * 0.80, 0.030 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  const rearBay = markNamedPart(makeMesh('freezer_rear_service_panel', rearBayGeo, matSteel));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, L.casterH + L.compH * 0.50, -L.cabD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const coilZ = -L.cabD * 0.5 - 0.028 * S;
  const coilHalfW = L.cabW * 0.34;
  const coilPts = [];
  for (let r = 0; r < 6; r++) {
    const cy = L.bodyBotY + 0.18 * S + r * 0.18 * S;
    const xA = r % 2 === 0 ? -coilHalfW : coilHalfW;
    const xB = -xA;
    coilPts.push([xA, cy, coilZ], [xB, cy + 0.03 * S, coilZ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.011 * S, 24, 6);
  const coilMesh = markNamedPart(makeMesh('freezer_condenser_coil', coilGeo, matTrim));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sx = sgn * (L.cabW * 0.24);
    makeStrutBetween(`freezer_coil_rail_${sgn > 0 ? 'l' : 'r'}`, [sx, L.bodyBotY + 0.14 * S, coilZ + 0.012 * S], [sx, L.bodyBotY + 1.14 * S, coilZ + 0.012 * S], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
    const bumper = makeMesh(`freezer_rear_standoff_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.5)), matRubber);
    bumper.position.set(sgn * (L.cabW * 0.40), L.bodyBotY + L.bodyH * 0.82, -L.cabD * 0.5 - 0.028 * S);
    animGroup.add(bumper);
  }

  // 8. Sockets & analytical collider
  addSocket('tabletop_center', animGroup, [0, L.topDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, -0.01 * S, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, shelfYs[2] + 0.014 * S, L.cabD * 0.5 - L.cavityDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, shelfYs[0] + 0.014 * S, L.cabD * 0.5 - L.cavityDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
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