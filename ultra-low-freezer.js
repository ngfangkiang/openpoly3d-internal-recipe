// Asset: ultra_low_freezer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Upright -80C clinical ULT cryo freezer with articulated vacuum-insulated door,
// recessed stainless chamber, modular cryo specimen tiers, OLED display & rear condenser.

export const meta = {
  id: 'ultra_low_freezer',
  name: 'Ultra Low Temperature Freezer',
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
  affordances: ['placeable_floor', 'openable_container', 'clinical_equipment', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'lab', 'freezer', 'cryo', 'medical', 'storage', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Upper stainless cryo chamber shelf for sample racks or vial boxes',
    slot_1: 'Lower cryo chamber shelf for specimen containers',
    top_stack: 'Top cabinet crown deck for lab logbooks, timers, or backup modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cryo_slate', 'bio_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.14,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Clinical White -80C',
      values: { colorway: 'clinical_white', accentColor: '', cabinetWidth: 0.94, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Unit',
      values: { colorway: 'bio_mint', accentColor: '', cabinetWidth: 0.78, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'High-Capacity Biobank',
      values: { colorway: 'cryo_slate', accentColor: '', cabinetWidth: 1.14, shelfTiers: 4, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Shift Telemetry',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', cabinetWidth: 0.94, shelfTiers: 4, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cryo Vault',
      values: { colorway: 'bio_mint', accentColor: '#FF9E2C', cabinetWidth: 1.08, shelfTiers: 2, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lab_centrifuge_station',
    'medical_specimen_cart',
    'biosafety_cabinet_hood',
    'liquid_nitrogen_dewar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cryo_slate', 'bio_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.78, 1.14, 0.94);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, shelfTiers, openAmount, nightMode, scale: scaleVal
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
    clinical_white: { shell: '#EBF0F5', trim: '#2E3642', steel: '#B8C4D0', accent: '#2F6FD6', boxA: '#3A86C8', boxB: '#D95D67', glow: '#00E5FF' },
    cryo_slate:     { shell: '#475261', trim: '#232830', steel: '#C2CDD8', accent: '#00B4D8', boxA: '#2E86AB', boxB: '#E09F3E', glow: '#00E5FF' },
    bio_mint:       { shell: '#D8EBE4', trim: '#2D3C3A', steel: '#B4C6C2', accent: '#2A9D8F', boxA: '#3B8C5A', boxB: '#E76F51', glow: '#38F2C6' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 1.88 * S;
  const cabD = 0.80 * S;
  const casterH = 0.085 * S;
  const compH = 0.34 * S;
  const crownH = 0.095 * S;
  const chamberH = cabH - casterH - compH - crownH;
  const compCenterY = casterH + compH * 0.5;
  const chamberBotY = casterH + compH;
  const chamberCenterY = chamberBotY + chamberH * 0.5;
  const crownCenterY = chamberBotY + chamberH + crownH * 0.5;
  const wallBorder = 0.082 * S;
  const chamberInnerW = cabW - wallBorder * 2;
  const chamberInnerH = chamberH - wallBorder * 2;
  const chamberRecessD = cabD - 0.13 * S;
  const doorThick = 0.105 * S;
  const rWheel = 0.036 * S;
  const rHinge = 0.014 * S;
  const rCoil = 0.008 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, casterH, compH, crownH, chamberH,
    compCenterY, chamberBotY, chamberCenterY, crownCenterY,
    wallBorder, chamberInnerW, chamberInnerH, chamberRecessD,
    doorThick, rWheel, rHinge, rCoil, shelfTiers
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_freezer_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_freezer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_freezer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_freezer_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.10
  });
  const matBoxA = makeMat('mat_cryo_box_a', 'secondary_trim', {
    color: pal.boxA, roughness: 0.50, metalness: 0.04
  });
  const matBoxB = makeMat('mat_cryo_box_b', 'secondary_trim', {
    color: pal.boxB, roughness: 0.50, metalness: 0.04
  });
  const matFrostGlass = makeMat('mat_cryo_frost', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.14, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_freezer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_freezer_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-80.0°C', 28, 126, w - 170);
    ctx2d.fillStyle = '#48E596';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ULT CRYO-86 · SAFE', 30, 178, w - 190);
    ctx2d.fillStyle = '#8FB8D8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('SET -80.0  VAC OK  99%', 30, 218, w - 60);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? '#00E5FF' : '#24415A';
      ctx2d.fillRect(w - 118, 42 + i * 26, 76, 16);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.30, nightUseAccent: true
  });

  const matCryoBadge = makeCanvasDecal('mat_cryo_badge', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#163854';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#7CE8FF';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8FAFF';
    ctx2d.lineWidth = 8;
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - Math.cos(a) * r * 0.55, cy - Math.sin(a) * r * 0.55);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.55, cy + Math.sin(a) * r * 0.55);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('-86°C', cx, cy + r * 0.72, w * 0.65);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.15, clipCircle: true });

  const matSpecPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EBF0F5';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('ULT-860 PRO · 230V', 18, 42, w - 36);
    ctx2d.fillStyle = '#9EB4C7';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('HC R290/R170 CASCADE', 18, 76, w - 36);
    ctx2d.fillText('MIN CLEARANCE 150MM', 18, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_freezer_shell) matByName.mat_freezer_shell.color.set(p.shell);
    if (matByName.mat_freezer_trim) matByName.mat_freezer_trim.color.set(p.trim);
    if (matByName.mat_freezer_steel) matByName.mat_freezer_steel.color.set(p.steel);
    if (matByName.mat_freezer_accent) matByName.mat_freezer_accent.color.set(p.accent);
    if (matByName.mat_cryo_box_a) matByName.mat_cryo_box_a.color.set(p.boxA);
    if (matByName.mat_cryo_box_b) matByName.mat_cryo_box_b.color.set(p.boxB);
    if (matByName.mat_freezer_glow) {
      matByName.mat_freezer_glow.color.set(g);
      setDayEmissive(matByName.mat_freezer_glow, g, 0.32);
      setNightEmissive(matByName.mat_freezer_glow, g, 1.55);
    }
    if (matByName.mat_freezer_oled) {
      setDayEmissive(matByName.mat_freezer_oled, g, 0.38);
      setNightEmissive(matByName.mat_freezer_oled, g, 1.30);
    }
  });

  // 1. Heavy-duty casters & front leveling feet
  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rWheel * 0.88, -0.022 * S], [L.rWheel, -0.014 * S],
    [L.rWheel, 0.014 * S], [L.rWheel * 0.88, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.8));
  const footGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.022 * S, 0.020 * S], [0.010 * S, 0.024 * S], [0.010 * S, L.casterH + 0.012 * S], [0, L.casterH + 0.012 * S]], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.105 * S);
      const cz = sz * (L.cabD * 0.5 - 0.115 * S);
      const wheel = makeMesh(`freezer_caster_wheel_${tag}`, wheelGeo, matTrim);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      const fork = makeMesh(`freezer_caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(cx, L.casterH - 0.022 * S, cz);
      animGroup.add(wheel, fork);
    }
    const levelFoot = makeMesh(`freezer_level_foot_${sx > 0 ? 'l' : 'r'}`, footGeo, matTrim);
    levelFoot.position.set(sx * (L.cabW * 0.5 - 0.21 * S), 0, L.cabD * 0.5 - 0.09 * S);
    animGroup.add(levelFoot);
  }
  wheelGeo.dispose(); forkGeo.dispose(); footGeo.dispose();

  // 2. Lower compressor housing & front intake louver bay
  const compGeo = makeRecessedPanel(L.cabW - 0.016 * S, L.compH, L.cabD - 0.016 * S, 0.055 * S, 0.065 * S, 0.014 * S, { upAxis: '+z' });
  const compMesh = markNamedPart(makeMesh('freezer_compressor_deck', compGeo, matTrim));
  compMesh.position.set(0, L.compCenterY, 0);
  animGroup.add(compMesh);
  compGeo.dispose();

  const louverW = L.cabW - 0.16 * S;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(louverW, 0.018 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`freezer_intake_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.casterH + 0.072 * S + i * 0.048 * S, L.cabD * 0.5 - 0.036 * S);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const accentBar = makeMesh('freezer_lower_accent_bar', makeRoundedBox(L.cabW - 0.04 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6), matAccent);
  accentBar.position.set(0, L.chamberBotY - 0.012 * S, L.cabD * 0.5 - 0.006 * S);
  animGroup.add(accentBar);

  // 3. Main vacuum-insulated chamber (true hollow +Z cavity)
  const chamberGeo = makeRecessedPanel(L.cabW, L.chamberH, L.cabD, L.wallBorder, L.chamberRecessD, 0.018 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('freezer_chamber', chamberGeo, matShell));
  chamberMesh.position.set(0, L.chamberCenterY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Stainless inner liner back plate & cryo shelves + specimen boxes
  const linerBack = makeMesh('freezer_inner_liner_back', makeRoundedBox(L.chamberInnerW - 0.012 * S, L.chamberInnerH - 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6), matSteel);
  linerBack.position.set(0, L.chamberCenterY, L.cabD * 0.5 - L.chamberRecessD + 0.010 * S);
  animGroup.add(linerBack);

  const shelfD = L.chamberRecessD - 0.08 * S;
  const shelfZ = L.cabD * 0.5 - shelfD * 0.5 - 0.04 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberInnerW - 0.014 * S, 0.020 * S, shelfD, 0.006 * S, 1, 2.8));
  const tierGap = L.chamberInnerH / (L.shelfTiers + 0.35);
  const boxW = Math.min(0.18 * S, (L.chamberInnerW - 0.08 * S) / 3.2);
  const boxH = Math.min(0.13 * S, tierGap * 0.52);
  const boxD = Math.min(0.24 * S, shelfD * 0.48);
  const boxGeo = makeRoundedBox(boxW, boxH, boxD, 0.010 * S, 1, 2.6);
  const lidFrostGeo = makeRoundedBox(boxW + 0.008 * S, 0.022 * S, boxD + 0.008 * S, 0.006 * S, 1, 2.6);

  let topShelfY = L.chamberCenterY;
  let botShelfY = L.chamberBotY + L.wallBorder + 0.05 * S;

  for (let t = 0; t < L.shelfTiers; t++) {
    const sy = L.chamberBotY + L.wallBorder + 0.05 * S + t * tierGap;
    if (t === 0) botShelfY = sy + 0.016 * S;
    if (t === L.shelfTiers - 1) topShelfY = sy + 0.016 * S;

    const shelf = markNamedPart(makeMesh(`freezer_cryo_shelf_${t + 1}`, shelfGeo, matSteel));
    shelf.position.set(0, sy, shelfZ);
    animGroup.add(shelf);

    const boxesOnTier = t % 2 === 0 ? 3 : 2;
    const spanX = (boxesOnTier - 1) * (boxW + 0.032 * S);
    for (let b = 0; b < boxesOnTier; b++) {
      const bx = -spanX * 0.5 + b * (boxW + 0.032 * S) + (rand() - 0.5) * 0.008 * S;
      const bz = shelfZ + 0.04 * S + (rand() - 0.5) * 0.015 * S;
      const bMat = (t + b) % 2 === 0 ? matBoxA : matBoxB;
      const box = makeMesh(`freezer_specimen_box_${t + 1}_${b + 1}`, boxGeo, bMat);
      box.position.set(bx, sy + 0.010 * S + boxH * 0.5, bz);
      box.rotation.y = (rand() - 0.5) * 0.06;
      const lid = makeMesh(`freezer_specimen_lid_${t + 1}_${b + 1}`, lidFrostGeo, matFrostGlass, false);
      lid.position.set(bx, sy + 0.010 * S + boxH + 0.008 * S, bz);
      lid.rotation.y = box.rotation.y;
      animGroup.add(box, lid);
    }
  }
  shelfGeo.dispose(); boxGeo.dispose(); lidFrostGeo.dispose();

  // 4. Top crown deck & asymmetric clinical instrumentation (top_down polish)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.024 * S, L.crownH, L.cabD - 0.024 * S, 0.018 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('freezer_top_crown', crownGeo, matShell));
  crownMesh.position.set(0, L.crownCenterY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownTopY = L.crownCenterY + L.crownH * 0.5;
  const recorderBox = markNamedPart(makeMesh('freezer_backup_module', makeRoundedBox(0.24 * S, 0.078 * S, 0.22 * S, 0.014 * S, 2, 2.5), matTrim));
  recorderBox.position.set(-L.cabW * 0.28, crownTopY + 0.034 * S, -L.cabD * 0.18);
  animGroup.add(recorderBox);

  const valveGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.036 * S, 0.038 * S], [0.022 * S, 0.062 * S], [0, 0.068 * S]], 12);
  const pressureValve = makeMesh('freezer_pressure_valve', valveGeo, matSteel);
  pressureValve.position.set(L.cabW * 0.26, crownTopY - 0.006 * S, -L.cabD * 0.20);
  animGroup.add(pressureValve);
  valveGeo.dispose();

  const beaconBase = makeMesh('freezer_telemetry_base', makeRoundedBox(0.065 * S, 0.028 * S, 0.065 * S, 0.008 * S, 1, 2.6), matTrim);
  beaconBase.position.set(L.cabW * 0.34, crownTopY + 0.010 * S, L.cabD * 0.22);
  const antennaRod = makeStrutBetween('freezer_telemetry_antenna',
    [L.cabW * 0.34, crownTopY + 0.02 * S, L.cabD * 0.22],
    [L.cabW * 0.35, crownTopY + 0.19 * S, L.cabD * 0.20],
    [0.009 * S, 0.005 * S], matSteel, { parent: animGroup, embed: 0.010 * S });
  const beaconTip = makeMesh('freezer_telemetry_tip', new THREE.SphereGeometry(0.014 * S, 8, 6), matGlow, false);
  beaconTip.position.set(L.cabW * 0.35, crownTopY + 0.195 * S, L.cabD * 0.20);
  animGroup.add(beaconBase, beaconTip);
  void antennaRod;

  // 5. Rear condenser coils, wall-spacer bumpers & power conduit (back_34 polish)
  const rearBayGeo = makeRecessedPanel(L.cabW - 0.14 * S, L.chamberH * 0.62, 0.055 * S, 0.038 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('freezer_rear_condenser_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.chamberCenterY - 0.10 * S, -L.cabD * 0.5 - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  for (let c = 0; c < 6; c++) {
    const cx = -L.cabW * 0.30 + (c / 5) * (L.cabW * 0.60);
    makeStrutBetween(`freezer_condenser_coil_${c + 1}`,
      [cx, L.chamberBotY + 0.14 * S, -L.cabD * 0.5 - 0.016 * S],
      [cx, L.chamberBotY + L.chamberH * 0.68, -L.cabD * 0.5 - 0.016 * S],
      L.rCoil, matSteel, { parent: animGroup, embed: 0.012 * S });
  }

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.42 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`freezer_rear_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.cabW * 0.5 - 0.055 * S), L.chamberBotY + 0.36 * S, -L.cabD * 0.5 - 0.024 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const cordGeo = makeTaperedTube([
    [-L.cabW * 0.22, L.compCenterY + 0.06 * S, -L.cabD * 0.5 + 0.01 * S],
    [-L.cabW * 0.28, L.compCenterY - 0.04 * S, -L.cabD * 0.5 - 0.07 * S],
    [-L.cabW * 0.14, L.casterH + 0.04 * S, -L.cabD * 0.5 - 0.09 * S],
    [-L.cabW * 0.06, L.casterH + 0.09 * S, -L.cabD * 0.5 - 0.02 * S]
  ], 0.012 * S, 14, 8);
  const cordMesh = makeMesh('freezer_power_conduit', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  mountSurfaceDecal('freezer_rear_spec_decal', chamberMesh, matSpecPlate, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0, L.chamberH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Articulated Vacuum-Insulated Front Door (zeroed door_l_pivot at -X edge, opens outward via -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, L.chamberCenterY, L.cabD * 0.5], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.chamberH + 0.012 * S, L.doorThick, 0.022 * S, 2, smoothVal));
  const doorMesh = markNamedPart(makeMesh('freezer_main_door', doorGeo, matShell));
  doorMesh.position.set(L.cabW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Inner magnetic rubber gasket frame on -Z face of door
  const gasketThick = 0.024 * S;
  const gTopBotGeo = makeRoundedBox(L.cabW - 0.08 * S, 0.032 * S, gasketThick, 0.006 * S, 1, 2.6);
  const gSideGeo = makeRoundedBox(0.032 * S, L.chamberH - 0.12 * S, gasketThick, 0.006 * S, 1, 2.6);
  for (const sy of [-1, 1]) {
    const gBar = makeMesh(`freezer_door_gasket_${sy > 0 ? 'top' : 'bot'}`, gTopBotGeo, matTrim);
    gBar.position.set(L.cabW * 0.5, sy * (L.chamberH * 0.5 - 0.048 * S), -gasketThick * 0.35);
    doorOffset.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`freezer_door_gasket_${sx > 0 ? 'r' : 'l'}`, gSideGeo, matTrim);
    gSide.position.set(L.cabW * 0.5 + sx * (L.cabW * 0.5 - 0.056 * S), 0, -gasketThick * 0.35);
    doorOffset.add(gSide);
  }
  gTopBotGeo.dispose(); gSideGeo.dispose();

  // 3 heavy stainless barrel hinges along -X edge
  const hingePinGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.062 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hy] of [[-L.chamberH * 0.38], [0], [L.chamberH * 0.38]].entries()) {
    const pin = makeMesh(`freezer_hinge_pin_${hIdx + 1}`, hingePinGeo, matSteel);
    pin.position.set(-0.006 * S, hy, 0.008 * S);
    const leaf = makeMesh(`freezer_hinge_leaf_${hIdx + 1}`, hingeLeafGeo, matSteel);
    leaf.position.set(0.022 * S, hy, L.doorThick * 0.45);
    doorOffset.add(pin, leaf);
  }
  hingePinGeo.dispose(); hingeLeafGeo.dispose();

  // Recessed eye-level digital telemetry panel + 512px OLED display + LED status bar
  const panelW = Math.min(0.42 * S, L.cabW * 0.48);
  const panelH = 0.22 * S;
  const panelY = L.chamberH * 0.28;
  const panelBezelGeo = makeRecessedPanel(panelW, panelH, 0.032 * S, 0.024 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const panelBezel = markNamedPart(makeMesh('freezer_control_bezel', panelBezelGeo, matTrim));
  panelBezel.position.set(L.cabW * 0.5, panelY, L.doorThick + 0.010 * S);
  doorOffset.add(panelBezel);
  panelBezelGeo.dispose();

  mountSurfaceDecal('freezer_oled_screen', panelBezel, matDisplayDecal, [panelW - 0.056 * S, panelH - 0.056 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: doorOffset
  });

  const ledBar = markNamedPart(makeMesh('freezer_status_led', makeRoundedBox(panelW * 0.72, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6), matGlow, false));
  ledBar.position.set(L.cabW * 0.5, panelY - panelH * 0.5 - 0.022 * S, L.doorThick + 0.008 * S);
  doorOffset.add(ledBar);

  // Circular cryo hazard medallion on mid door
  const badgeDia = Math.min(0.19 * S, L.cabW * 0.22);
  mountSurfaceDecal('freezer_cryo_badge', doorMesh, matCryoBadge, [badgeDia, badgeDia], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Heavy-duty ergonomic cam-latch handle assembly on +X edge of door
  const handleX = L.cabW - 0.088 * S;
  const escutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.042 * S, 0.19 * S], [0.042 * S, 0.19 * S], [0.046 * S, -0.19 * S], [-0.042 * S, -0.19 * S]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
  const escutcheon = markNamedPart(makeMesh('freezer_latch_plate', escutcheonGeo, matSteel));
  escutcheon.position.set(handleX, 0.02 * S, L.doorThick + 0.008 * S);
  doorOffset.add(escutcheon);
  escutcheonGeo.dispose();

  const gripGeo = makeTaperedTube([
    [handleX, 0.14 * S, L.doorThick + 0.014 * S],
    [handleX, 0.12 * S, L.doorThick + 0.082 * S],
    [handleX, -0.08 * S, L.doorThick + 0.082 * S],
    [handleX, -0.10 * S, L.doorThick + 0.014 * S]
  ], 0.016 * S, 16, 8);
  const gripMesh = markNamedPart(makeMesh('freezer_cam_handle', gripGeo, matTrim));
  doorOffset.add(gripMesh);
  gripGeo.dispose();

  const keyLock = makeMesh('freezer_key_cylinder', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.024 * S, 10), matSteel);
  keyLock.rotation.x = Math.PI * 0.5;
  keyLock.position.set(handleX, -0.145 * S, L.doorThick + 0.024 * S);
  const lockRing = makeMesh('freezer_lock_ring', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 8, 14), matGlow, false);
  lockRing.position.set(handleX, -0.145 * S, L.doorThick + 0.032 * S);
  doorOffset.add(keyLock, lockRing);

  // 7. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, topShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, botShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, crownTopY, 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_freezer_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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