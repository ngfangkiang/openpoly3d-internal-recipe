// Asset: examination_table_paper | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical examination table crepe-paper roll & antibacterial dispenser with hinged reload hood,
// serrated stainless tear bar, draped perforated sheet, sliding supply tray, and optional spare roll caddy.

export const meta = {
  id: 'examination_table_paper',
  name: 'Examination Table Paper',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'medical_dispenser', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'examination', 'paper', 'dispenser', 'hygiene', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower hygiene supply drawer for gloves, swabs, or spare clips',
    top_stack: 'Top center of closed dispenser hood for light medical charts or small clinic supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'mint_pediatric', 'slate_diagnostic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasSpareRoll: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical White Dispenser',
      values: { colorway: 'clinical_white', accentColor: '', rollWidth: 0.54, hasSpareRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Roll',
      values: { colorway: 'clinical_white', accentColor: '', rollWidth: 0.44, hasSpareRoll: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Diagnostic Reload',
      values: { colorway: 'slate_diagnostic', accentColor: '', rollWidth: 0.68, hasSpareRoll: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Ward UV Ready',
      values: { colorway: 'slate_diagnostic', accentColor: '#00E5FF', rollWidth: 0.58, hasSpareRoll: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pediatric Mint Single',
      values: { colorway: 'mint_pediatric', accentColor: '#3B8C5A', rollWidth: 0.60, hasSpareRoll: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medical_examination_table',
    'clinic_supply_cabinet',
    'medical_sharps_container',
    'hospital_rolling_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'mint_pediatric', 'slate_diagnostic'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollWidth = clamp(options.rollWidth, 0.44, 0.68, 0.54);
  const hasSpareRoll = options.hasSpareRoll !== undefined ? Boolean(options.hasSpareRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rollWidth, hasSpareRoll, openAmount, nightMode, scale: scaleVal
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
    clinical_white:   { shell: '#EEF3F7', trim: '#2F6FD6', steel: '#BCC7D3', rubber: '#323842', paper: '#FAFBF8', core: '#9C734B', led: '#00E5FF', glove: '#6EC5E9' },
    mint_pediatric:   { shell: '#DDF2EA', trim: '#3B8C5A', steel: '#C2CDD8', rubber: '#374049', paper: '#FFFDF5', core: '#A27B52', led: '#3FB950', glove: '#8AD9B2' },
    slate_diagnostic: { shell: '#566170', trim: '#2E3642', steel: '#B4C0CC', rubber: '#252A32', paper: '#F4F7FA', core: '#8B6542', led: '#00E5FF', glove: '#52A8D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.45;

  const S = scaleVal;
  const rollW = rollWidth * S;
  const rRoll = 0.072 * S;
  const rCore = 0.024 * S;
  const rSpindle = 0.014 * S;
  const bodyW = rollW + 0.092 * S;
  const bodyD = 0.28 * S;
  const footH = 0.024 * S;
  const plinthH = 0.022 * S;
  const drawerBayH = 0.096 * S;
  const troughH = 0.144 * S;
  const troughTopY = footH + plinthH + drawerBayH + troughH;
  const drawerY = footH + plinthH + drawerBayH * 0.5;
  const drawerW = bodyW - 0.088 * S;
  const drawerH = drawerBayH - 0.018 * S;
  const drawerD = bodyD - 0.048 * S;
  const drawerStroke = 0.14 * S;
  const rollCenterY = troughTopY - 0.028 * S;
  const rollCenterZ = -0.008 * S;
  const lidHingeY = troughTopY;
  const lidHingeZ = -bodyD * 0.5;
  const hoodH = 0.064 * S;
  const hoodArchH = 0.066 * S;
  const spareX = bodyW * 0.5 + rRoll + 0.044 * S;
  const spareRollH = rollW * 0.56;

  const L = strictLayout({
    S, rollW, rRoll, rCore, rSpindle, bodyW, bodyD, footH, plinthH,
    drawerBayH, troughH, troughTopY, drawerY, drawerW, drawerH, drawerD, drawerStroke,
    rollCenterY, rollCenterZ, lidHingeY, lidHingeZ, hoodH, hoodArchH,
    spareX, spareRollH, hasSpareRoll
  });

  const matShell = makeMat('mat_dispenser_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dispenser_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matSteel = makeMat('mat_dispenser_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_exam_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_paper_core', 'wood_natural', {
    color: pal.core, roughness: 0.86, metalness: 0.02, microKind: 'cork'
  });
  const matGlove = makeMat('mat_clinic_supply', 'cloth_accent', {
    color: pal.glove, roughness: 0.52, metalness: 0.02
  });
  const matGlass = makeMat('mat_level_window', 'glass_clear', {
    color: '#D8F1FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_dispenser_shell) matByName.mat_dispenser_shell.color.set(p.shell);
    if (matByName.mat_dispenser_trim) matByName.mat_dispenser_trim.color.set(p.trim);
    if (matByName.mat_dispenser_steel) matByName.mat_dispenser_steel.color.set(p.steel);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_exam_paper) matByName.mat_exam_paper.color.set(p.paper);
    if (matByName.mat_paper_core) matByName.mat_paper_core.color.set(p.core);
    if (matByName.mat_clinic_supply) matByName.mat_clinic_supply.color.set(p.glove);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.20);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Recessed Lower Drawer Bay ---
  const plinthGeo = makeRoundedBox(L.bodyW + 0.016 * S, L.plinthH, L.bodyD + 0.016 * S, 0.008 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('dispenser_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bodyW, L.drawerBayH, L.bodyD, 0.036 * S, L.bodyD * 0.82, 0.010 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('dispenser_drawer_bay', bayGeo, matShell));
  bayMesh.position.set(0, L.drawerY, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // --- Recessed Upper Roll Trough (True +Y Cavity) ---
  const troughGeo = makeRecessedPanel(L.bodyW, L.troughH, L.bodyD, 0.032 * S, L.troughH * 0.78, 0.012 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('dispenser_roll_trough', troughGeo, matShell));
  troughMesh.position.set(0, L.footH + L.plinthH + L.drawerBayH + L.troughH * 0.5, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  // --- Corner Rubber Feet & Side Trim Bumpers ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.025 * S, 0.006 * S], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`dispenser_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(f);
    }
    const bumper = makeMesh(`dispenser_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014 * S, 0.026 * S, L.bodyD * 0.74, 0.005 * S, 1, 2.5), matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.005 * S), L.footH + L.plinthH + L.drawerBayH + L.troughH * 0.48, 0);
    animGroup.add(bumper);
  }
  footGeo.dispose();

  // --- Front Stainless Paper Guide Apron & Status LED ---
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.024 * S, 0.016 * S, 0.036 * S, 0.006 * S, 2, 2.5));
  const apronMesh = markNamedPart(makeMesh('paper_front_apron', apronGeo, matSteel));
  apronMesh.position.set(0, L.troughTopY - 0.008 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const ledBezel = makeMesh('status_led_bezel', makeRoundedBox(0.068 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6), matRubber);
  ledBezel.position.set(-L.bodyW * 0.5 + 0.062 * S, L.troughTopY - 0.042 * S, L.bodyD * 0.5 + 0.004 * S);
  const ledStrip = markNamedPart(makeMesh('status_led_strip', makeRoundedBox(0.048 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.6), matLed, false));
  ledStrip.position.set(-L.bodyW * 0.5 + 0.062 * S, L.troughTopY - 0.042 * S, L.bodyD * 0.5 + 0.009 * S);
  animGroup.add(ledBezel, ledStrip);

  // --- Back-3/4 Service & Wall-Mount Detail (-Z Face) ---
  const rearPanel = markNamedPart(makeMesh('rear_mount_panel', makeRecessedPanel(L.bodyW * 0.72, L.troughH * 0.76, 0.018 * S, 0.016 * S, 0.009 * S, 0.004 * S), matSteel));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.footH + L.plinthH + L.drawerBayH + L.troughH * 0.46, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);

  for (let vi = 0; vi < 3; vi++) {
    const slat = makeMesh(`rear_vent_slat_${vi + 1}`, makeRoundedBox(L.bodyW * 0.42, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matTrim);
    slat.position.set(0, L.drawerY + (vi - 1) * 0.022 * S, -L.bodyD * 0.5 - 0.005 * S);
    animGroup.add(slat);
  }

  // --- Spindle Mounts & Articulated Hero Examination Table Paper Roll ---
  const hubGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, 0.016 * S], [L.rSpindle, 0.018 * S], [L.rSpindle, 0.056 * S], [0, 0.056 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const hub = makeMesh(`spindle_hub_${sgn > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
    hub.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    hub.position.set(sgn * (L.bodyW * 0.5 - 0.018 * S), L.rollCenterY, L.rollCenterZ);
    animGroup.add(hub);
  }
  hubGeo.dispose();

  const rollPivot = markNamedPart(mountPivotAtLocal('paper_roll_pivot', animGroup, [0, L.rollCenterY, L.rollCenterZ], {
    role: 'roll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const rollSpinOffset = makeOffsetGroup(rollPivot, 'paper_roll_offset', { rot: [openAmount * 0.65, 0, 0] });

  const halfRollW = L.rollW * 0.5;
  const rollGeo = makeLatheProfile([
    [0, -halfRollW], [L.rCore + 0.004 * S, -halfRollW], [L.rRoll - 0.006 * S, -halfRollW],
    [L.rRoll, -halfRollW + 0.005 * S], [L.rRoll, halfRollW - 0.005 * S],
    [L.rRoll - 0.006 * S, halfRollW], [L.rCore + 0.004 * S, halfRollW], [0, halfRollW]
  ], 22);
  const rollMesh = markNamedPart(makeMesh('paper_roll_body', rollGeo, matPaper));
  rollMesh.rotation.z = -Math.PI * 0.5;
  rollSpinOffset.add(rollMesh);
  rollGeo.dispose();

  const coreHalfW = halfRollW + 0.006 * S;
  const coreGeo = makeLatheProfile([
    [0, -coreHalfW], [L.rCore, -coreHalfW], [L.rCore, coreHalfW], [0, coreHalfW]
  ], 14);
  const coreMesh = markNamedPart(makeMesh('paper_roll_core', coreGeo, matCore));
  coreMesh.rotation.z = -Math.PI * 0.5;
  rollSpinOffset.add(coreMesh);
  coreGeo.dispose();

  // --- Draped Unrolled Examination Paper Sheet (Watertight S-Curve Extrusion) ---
  const drapeSpine = [
    [L.rollCenterZ + L.rRoll * 0.20, L.rollCenterY + L.rRoll * 0.94],
    [L.rollCenterZ + L.rRoll * 0.82, L.rollCenterY + L.rRoll * 0.64],
    [L.bodyD * 0.5 - 0.010 * S, L.troughTopY + 0.006 * S],
    [L.bodyD * 0.5 + 0.032 * S, L.troughTopY - 0.012 * S],
    [L.bodyD * 0.5 + 0.056 * S, L.troughTopY - 0.058 * S],
    [L.bodyD * 0.5 + 0.066 * S, L.troughTopY - 0.112 * S]
  ];
  const halfSheetT = 0.0032 * S;
  const sheetPts = [];
  for (let i = 0; i < drapeSpine.length; i++) {
    sheetPts.push([drapeSpine[i][0] + halfSheetT, drapeSpine[i][1] + halfSheetT]);
  }
  for (let i = drapeSpine.length - 1; i >= 0; i--) {
    sheetPts.push([drapeSpine[i][0] - halfSheetT, drapeSpine[i][1] - halfSheetT]);
  }
  const drapeGeo = makeBeveledExtrude(sheetPts, L.rollW * 0.96, 0.0015 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  });
  const drapeMesh = markNamedPart(makeMesh('paper_drape_sheet', drapeGeo, matPaper));
  animGroup.add(drapeMesh);
  drapeGeo.dispose();

  // --- Lower Prismatic Slide Hygiene Supply Drawer ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.drawerY, L.bodyD * 0.5 - 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('supply_drawer_box', drawerBoxGeo, matShell));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.020 * S, 0.006 * S, 2, smooth));
  const drawerFront = markNamedPart(makeMesh('supply_drawer_front', drawerFrontGeo, matShell));
  drawerFront.position.set(0, 0, 0.008 * S);
  drawerFrontGeo.dispose();

  const drawerPull = makeMesh('supply_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matSteel);
  drawerPull.position.set(0, 0.010 * S, 0.024 * S);

  const gloveBox = makeMesh('drawer_glove_pack', makeRoundedBox(L.drawerW * 0.44, L.drawerH * 0.56, L.drawerD * 0.62, 0.006 * S, 1, 2.4), matGlove);
  gloveBox.position.set(-L.drawerW * 0.21, -0.004 * S, -L.drawerD * 0.48);
  const swabPack = makeMesh('drawer_swab_pack', makeRoundedBox(L.drawerW * 0.34, L.drawerH * 0.48, L.drawerD * 0.54, 0.006 * S, 1, 2.4), matPaper);
  swabPack.position.set(L.drawerW * 0.24, -0.008 * S, -L.drawerD * 0.46);
  drawerOff.add(drawerBox, drawerFront, drawerPull, gloveBox, swabPack);

  // --- Clinical Hygiene Label Decal on Drawer Front ---
  const matHygieneDecal = makeCanvasDecal('mat_clinic_hygiene_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(28, 34, 42, 14);
    ctx2d.fillRect(42, 20, 14, 42);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SANITARY EXAM PAPER', 90, 44, w - 110);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CREPE ROLL  •  SINGLE USE', 90, 72, w - 110);
  }, { width: 512, height: 96, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('drawer_hygiene_label', drawerFront, matHygieneDecal, [L.drawerW * 0.52, L.drawerH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.016 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOff
  });

  // --- Hinged Reload Hood (lid_pivot, Zeroed Rest Pose, Hollow Vault) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.bodyW, L.bodyW * 0.98, L.hoodH, L.bodyD, L.bodyD * 0.96, L.hoodArchH, {
    hollow: true, wallThickness: 0.020 * S
  });
  const hoodMesh = markNamedPart(makeMesh('dispenser_reload_hood', hoodGeo, matShell));
  hoodMesh.position.set(0, L.hoodH * 0.5 + 0.010 * S, L.bodyD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hingeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.014 * S, -0.022 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`hood_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * (L.bodyW * 0.34), 0.004 * S, -0.004 * S);
    lidOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // --- Clear Acrylic Roll-Level Inspection Window ---
  const winBezelGeo = makeRoundedBox(L.rollW * 0.44, 0.014 * S, 0.072 * S, 0.006 * S, 2, 2.5);
  const winBezel = markNamedPart(makeMesh('hood_window_bezel', winBezelGeo, matTrim));
  winBezel.position.set(0, L.hoodH + L.hoodArchH + 0.006 * S, L.bodyD * 0.5);
  const winGlass = markNamedPart(makeMesh('hood_window_glass', makeRoundedBox(L.rollW * 0.38, 0.008 * S, 0.052 * S, 0.003 * S, 1, 2.5), matGlass, false));
  winGlass.position.set(0, L.hoodH + L.hoodArchH + 0.014 * S, L.bodyD * 0.5);
  lidOffset.add(winBezel, winGlass);
  winBezelGeo.dispose();

  // --- Serrated Brushed Stainless Tear Bar & Lift Tab ---
  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.016 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const tearBar = markNamedPart(makeMesh('hood_tear_bar', tearBarGeo, matSteel));
  tearBar.position.set(0, 0.016 * S, L.bodyD + 0.006 * S);
  tearBarGeo.dispose();

  const liftTab = makeMesh('hood_lift_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5)), matTrim);
  liftTab.position.set(0, L.hoodH * 0.72, L.bodyD + 0.008 * S);
  lidOffset.add(tearBar, liftTab);

  // --- Optional Side-Mounted Upright Spare Paper Roll Caddy (Zero Lid Sweep Interference) ---
  if (L.hasSpareRoll) {
    const caddyBaseGeo = makeLatheProfile([
      [0, 0], [L.rRoll + 0.018 * S, 0], [L.rRoll + 0.022 * S, 0.012 * S],
      [L.rRoll + 0.012 * S, 0.028 * S], [0, 0.028 * S]
    ], 18);
    const caddyBase = markNamedPart(makeMesh('spare_caddy_base', caddyBaseGeo, matTrim));
    caddyBase.position.set(L.spareX, 0, -0.012 * S);
    animGroup.add(caddyBase);
    caddyBaseGeo.dispose();

    const postGeo = makeLatheProfile([
      [0, 0.018 * S], [L.rSpindle, 0.018 * S], [L.rSpindle, L.spareRollH + 0.056 * S],
      [L.rSpindle * 1.45, L.spareRollH + 0.068 * S], [0, L.spareRollH + 0.072 * S]
    ], 12);
    const caddyPost = markNamedPart(makeMesh('spare_caddy_post', postGeo, matSteel));
    caddyPost.position.set(L.spareX, 0, -0.012 * S);
    animGroup.add(caddyPost);
    postGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `spare_caddy_bridge_${sz > 0 ? 'f' : 'b'}`,
        [L.bodyW * 0.5 - 0.014 * S, L.footH + L.plinthH * 0.6, -0.012 * S + sz * 0.045 * S],
        [L.spareX - L.rRoll * 0.65, 0.018 * S, -0.012 * S + sz * 0.032 * S],
        0.009 * S, matSteel, { parent: animGroup, embed: 0.018 * S }
      );
    }

    const spareRollGeo = makeLatheProfile([
      [0, 0], [L.rCore + 0.004 * S, 0], [L.rRoll - 0.005 * S, 0],
      [L.rRoll, 0.006 * S], [L.rRoll, L.spareRollH - 0.006 * S],
      [L.rRoll - 0.005 * S, L.spareRollH], [L.rCore + 0.004 * S, L.spareRollH], [0, L.spareRollH]
    ], 20);
    const spareRoll = markNamedPart(makeMesh('spare_paper_roll', spareRollGeo, matPaper));
    spareRoll.position.set(L.spareX, 0.028 * S, -0.012 * S);
    animGroup.add(spareRoll);
    spareRollGeo.dispose();

    const spareCoreGeo = makeLatheProfile([
      [0, 0], [L.rCore, 0], [L.rCore, L.spareRollH + 0.008 * S], [0, L.spareRollH + 0.008 * S]
    ], 14);
    const spareCore = makeMesh('spare_paper_core', spareCoreGeo, matCore);
    spareCore.position.set(L.spareX, 0.026 * S, -0.012 * S);
    animGroup.add(spareCore);
    spareCoreGeo.dispose();

    const bandGeo = makeLatheProfile([
      [L.rRoll + 0.002 * S, 0], [L.rRoll + 0.005 * S, 0.003 * S],
      [L.rRoll + 0.005 * S, 0.056 * S], [L.rRoll + 0.002 * S, 0.059 * S]
    ], 20);
    const spareBand = makeMesh('spare_roll_band', bandGeo, matTrim);
    spareBand.position.set(L.spareX, 0.028 * S + L.spareRollH * 0.38, -0.012 * S);
    animGroup.add(spareBand);
    bandGeo.dispose();
  }

  // --- Standard Hardware Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', drawerOff, [0, 0.006 * S, -L.drawerD * 0.46], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.hoodArchH + 0.016 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_exam_paper_dispenser',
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