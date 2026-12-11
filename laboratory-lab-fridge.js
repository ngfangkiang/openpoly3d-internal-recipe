// Asset: laboratory_lab_fridge | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical biomedical cold-storage refrigerator with recessed chamber, glass door, cryo drawer & sample stock
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_lab_fridge',
  name: 'Laboratory Lab Fridge',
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
  affordances: ['placeable_floor', 'openable_container', 'cold_storage', 'customizable_colorway'],
  sceneTags: ['laboratory', 'fridge', 'refrigerator', 'medical', 'clinical', 'science', 'biotech', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Middle refrigerated shelf center for reagent bottles, vaccine trays, or sample boxes',
    slot_1: 'Upper cold-storage shelf slot for lab vials or specimen kits',
    slot_2: 'Lower cold-storage shelf slot for sample racks or media flasks',
    top_stack: 'Top crown deck of the lab fridge for small instruments or clipboards'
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
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSampleStock: {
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
      label: 'Clinical White Lab Fridge',
      values: { colorway: 'clinical_white', accentColor: '', shelfTiers: 3, hasSampleStock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Unit',
      values: { colorway: 'bio_mint', accentColor: '', shelfTiers: 2, hasSampleStock: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full-Stock Cryo Cabinet',
      values: { colorway: 'cryo_slate', accentColor: '', shelfTiers: 4, hasSampleStock: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Cold Storage',
      values: { colorway: 'cryo_slate', accentColor: '#00E5FF', shelfTiers: 4, hasSampleStock: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bio-Mint Inspection Mode',
      values: { colorway: 'bio_mint', accentColor: '#2EE6A6', shelfTiers: 3, hasSampleStock: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'clinical_lab_bench',
    'laboratory_centrifuge',
    'biohazard_sample_rack',
    'medical_supply_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cryo_slate', 'bio_mint'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasSampleStock = options.hasSampleStock !== undefined ? Boolean(options.hasSampleStock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelfTiers, hasSampleStock, openAmount, nightMode, scale: S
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
    clinical_white: {
      body: '#EEF3F7',
      interior: '#D8E5EE',
      trim: '#465262',
      steel: '#BCC8D4',
      rubber: '#2A3038',
      glass: '#8FD3F4',
      reagentA: '#2F6FD6',
      reagentB: '#D97724',
      reagentC: '#2AA876',
      glow: '#00E5FF'
    },
    cryo_slate: {
      body: '#3B4554',
      interior: '#CBD8E4',
      trim: '#1F252F',
      steel: '#C4CFD9',
      rubber: '#1A1E25',
      glass: '#7DC9F2',
      reagentA: '#38BDF8',
      reagentB: '#F59E0B',
      reagentC: '#EC4899',
      glow: '#38BDF8'
    },
    bio_mint: {
      body: '#D6ECE6',
      interior: '#E6F4F0',
      trim: '#2F4D4C',
      steel: '#B8C6D0',
      rubber: '#263234',
      glass: '#84DCE6',
      reagentA: '#10B981',
      reagentB: '#E07A38',
      reagentC: '#3B82F6',
      glow: '#2EE6A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = 0.78 * S;
  const cabH = 1.78 * S;
  const cabD = 0.70 * S;
  const footH = 0.055 * S;
  const plinthH = 0.16 * S;
  const headerH = 0.17 * S;
  const chamberH = cabH - plinthH - headerH;
  const chamberY = footH + plinthH + chamberH * 0.5;
  const wallBorder = 0.055 * S;
  const innerW = cabW - wallBorder * 2;
  const innerH = chamberH - wallBorder * 2;
  const recessDepth = cabD - 0.075 * S;
  const innerBackZ = cabD * 0.5 - recessDepth;
  const innerFrontZ = cabD * 0.5;
  const chamberBotY = footH + plinthH + wallBorder;
  const chamberTopY = footH + plinthH + chamberH - wallBorder;
  const doorThick = 0.046 * S;
  const drawerW = innerW - 0.042 * S;
  const drawerH = 0.165 * S;
  const drawerD = recessDepth - 0.09 * S;
  const drawerStroke = 0.28 * S;
  const drawerPreview = openAmount > 0.30 ? ((openAmount - 0.30) / 0.70) * 0.52 : 0.0;
  const shelfZoneBotY = chamberBotY + drawerH + 0.07 * S;
  const shelfZoneTopY = chamberTopY - 0.11 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, plinthH, headerH, chamberH, chamberY,
    wallBorder, innerW, innerH, recessDepth, innerBackZ, innerFrontZ,
    chamberBotY, chamberTopY, doorThick, drawerW, drawerH, drawerD,
    drawerStroke, drawerPreview, shelfZoneBotY, shelfZoneTopY, smooth
  });

  const matBody = makeMat('mat_fridge_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matInterior = makeMat('mat_fridge_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.46, metalness: 0.04
  });
  const matTrim = makeMat('mat_fridge_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.14
  });
  const matSteel = makeMat('mat_fridge_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fridge_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fridge_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
  });
  const matShelfGlass = makeMat('mat_fridge_shelf_glass', 'glass_clear', {
    color: '#CFEAF7', roughness: 0.14, metalness: 0.12,
    transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
  });
  const matReagentA = makeMat('mat_reagent_blue', 'cloth_accent', {
    color: pal.reagentA, roughness: 0.18, metalness: 0.08
  });
  const matReagentB = makeMat('mat_reagent_amber', 'cloth_accent', {
    color: pal.reagentB, roughness: 0.18, metalness: 0.08
  });
  const matReagentC = makeMat('mat_reagent_green', 'cloth_accent', {
    color: pal.reagentC, roughness: 0.22, metalness: 0.06
  });
  const matCapWhite = makeMat('mat_vial_cap', 'secondary_trim', {
    color: '#F4F7FA', roughness: 0.52, metalness: 0.02
  });
  const matGlow = makeMat('mat_fridge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matInteriorLed = makeMat('mat_fridge_interior_led', 'emissive_core', {
    color: '#E8FAFF', roughness: 0.14, metalness: 0.05,
    emissive: '#BFF4FF', emissiveIntensity: nightMode ? 1.15 : 0.24,
    dayEmissive: '#BFF4FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#BFF4FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fridge_body) matByName.mat_fridge_body.color.set(p.body);
    if (matByName.mat_fridge_interior) matByName.mat_fridge_interior.color.set(p.interior);
    if (matByName.mat_fridge_trim) matByName.mat_fridge_trim.color.set(p.trim);
    if (matByName.mat_fridge_steel) matByName.mat_fridge_steel.color.set(p.steel);
    if (matByName.mat_fridge_rubber) matByName.mat_fridge_rubber.color.set(p.rubber);
    if (matByName.mat_fridge_glass) matByName.mat_fridge_glass.color.set(p.glass);
    if (matByName.mat_reagent_blue) matByName.mat_reagent_blue.color.set(p.reagentA);
    if (matByName.mat_reagent_amber) matByName.mat_reagent_amber.color.set(p.reagentB);
    if (matByName.mat_reagent_green) matByName.mat_reagent_green.color.set(p.reagentC);
    if (matByName.mat_fridge_glow) {
      matByName.mat_fridge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fridge_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_fridge_glow, gHex, 1.45);
    }
    if (matByName.mat_fridge_interior_led) {
      setDayEmissive(matByName.mat_fridge_interior_led, '#BFF4FF', 0.24);
      setNightEmissive(matByName.mat_fridge_interior_led, '#BFF4FF', 1.15);
    }
  });

  // 1. Leveling Feet (4 corner rubber pads + stainless stems)
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S], [0.022 * S, 0.026 * S],
    [0.016 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, 0.024 * S], [0.024 * S, 0.024 * S], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.085 * S);
      const fz = sz * (L.cabD * 0.5 - 0.085 * S);
      const foot = makeMesh(`fridge_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`fridge_foot_stem_${tag}`, footCollarGeo, matSteel);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Lower Compressor Plinth & Front Intake Louver Grille
  const plinthGeo = makeRoundedBox(L.cabW, L.plinthH, L.cabD, 0.016 * S, 2, L.smooth);
  const plinthMesh = markNamedPart(makeMesh('fridge_plinth_base', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const grilleFrameGeo = makeRecessedPanel(L.cabW * 0.78, L.plinthH * 0.64, 0.028 * S, 0.016 * S, 0.018 * S, 0.005 * S, { face: '+z' });
  const grilleFrame = markNamedPart(makeMesh('fridge_intake_grille', grilleFrameGeo, matRubber));
  grilleFrame.position.set(0, L.footH + L.plinthH * 0.5, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(grilleFrame);
  grilleFrameGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.72, 0.011 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const t = (i / 3) - 0.5;
    const louver = makeMesh(`fridge_front_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.footH + L.plinthH * 0.5 + t * (L.plinthH * 0.40), L.cabD * 0.5 + 0.014 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 3. Main Hollow Refrigerated Chamber (Native +Z Recessed Cavity)
  const chamberGeo = makeRecessedPanel(L.cabW, L.chamberH, L.cabD, L.wallBorder, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('fridge_chamber_body', chamberGeo, matBody));
  chamberMesh.position.set(0, L.chamberY, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  // Interior rear sanitary liner + cold-air plenum duct + interior LED light bar
  const linerGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const linerMesh = makeMesh('fridge_interior_liner', linerGeo, matInterior);
  linerMesh.position.set(0, L.chamberY, L.innerBackZ + 0.010 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const plenumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.innerH * 0.86, 0.024 * S, 0.007 * S, 1, 2.5));
  const plenumMesh = markNamedPart(makeMesh('fridge_cold_plenum', plenumGeo, matSteel));
  plenumMesh.position.set(0, L.chamberY + 0.02 * S, L.innerBackZ + 0.024 * S);
  animGroup.add(plenumMesh);
  plenumGeo.dispose();

  const ledHousingGeo = makeRoundedBox(0.028 * S, L.innerH * 0.82, 0.022 * S, 0.006 * S, 1, 2.5);
  const ledStripGeo = makeRoundedBox(0.014 * S, L.innerH * 0.78, 0.012 * S, 0.003 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * (L.innerW * 0.5 - 0.022 * S);
    const housing = makeMesh(`fridge_led_rail_${tag}`, ledHousingGeo, matTrim);
    housing.position.set(hx, L.chamberY, L.innerFrontZ - 0.048 * S);
    const strip = makeMesh(`fridge_led_strip_${tag}`, ledStripGeo, matInteriorLed, false);
    strip.position.set(hx - sgn * 0.010 * S, L.chamberY, L.innerFrontZ - 0.048 * S);
    animGroup.add(housing, strip);
  }
  ledHousingGeo.dispose();
  ledStripGeo.dispose();

  // 4. Upper Digital Control Header Fascia & Telemetry Screen
  const headerY = L.footH + L.cabH - L.headerH * 0.5;
  const headerGeo = makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.016 * S, 2, L.smooth);
  const headerMesh = markNamedPart(makeMesh('fridge_control_header', headerGeo, matBody));
  headerMesh.position.set(0, headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const ctrlBezelGeo = makeRecessedPanel(L.cabW * 0.82, L.headerH * 0.64, 0.026 * S, 0.014 * S, 0.012 * S, 0.006 * S, { face: '+z' });
  const ctrlBezel = markNamedPart(makeMesh('fridge_control_bezel', ctrlBezelGeo, matTrim));
  ctrlBezel.position.set(0, headerY, L.cabD * 0.5 + 0.007 * S);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_fridge_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A54';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 68px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('+4.0°C', 28, h * 0.48, 250);
    ctx2d.fillStyle = '#7CC9F2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BIOMEDICAL COLD STORAGE', 290, h * 0.30, 200);
    ctx2d.fillStyle = '#38E89A';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('STATUS: NOMINAL', 290, h * 0.56, 200);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('ALARM OK  |  RH 42%', 290, h * 0.78, 200);
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#103848', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#103848', dayEmissiveIntensity: 0.35,
    nightEmissive: '#145870', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('fridge_temp_display', ctrlBezel, matDisplayDecal, [L.cabW * 0.48, L.headerH * 0.44], {
    face: '+z',
    offsetUV: [-L.cabW * 0.10, 0],
    insideRecess: true,
    recessDepth: 0.008 * S,
    parent: animGroup
  });

  // Tactile buttons, status LED, and key lock on right side of control bezel
  const btnGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`fridge_ctrl_btn_${b + 1}`, btnGeo, matSteel);
    btn.position.set(L.cabW * 0.19 + b * 0.036 * S, headerY - 0.012 * S, L.cabD * 0.5 + 0.016 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('fridge_status_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matGlow, false);
  statusLed.position.set(L.cabW * 0.22, headerY + 0.022 * S, L.cabD * 0.5 + 0.018 * S);
  animGroup.add(statusLed);

  const lockGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]], 10);
  const keyLock = makeMesh('fridge_header_lock', lockGeo, matSteel);
  keyLock.rotation.x = Math.PI * 0.5;
  keyLock.position.set(L.cabW * 0.32, headerY + 0.018 * S, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(keyLock);
  lockGeo.dispose();

  // 5. Top-Down Crown Shroud, Louvers & Data-Logger Sensor Stub
  const roofY = L.footH + L.cabH;
  const topShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.80, 0.052 * S, L.cabD * 0.72, 0.012 * S, 2, L.smooth));
  const topShroud = markNamedPart(makeMesh('fridge_top_evaporator_shroud', topShroudGeo, matTrim));
  topShroud.position.set(0, roofY + 0.022 * S, -0.04 * S);
  animGroup.add(topShroud);
  topShroudGeo.dispose();

  const topSlatGeo = makeRoundedBox(L.cabW * 0.58, 0.009 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`fridge_top_vent_${i + 1}`, topSlatGeo, matSteel);
    slat.position.set(-0.04 * S, roofY + 0.050 * S, -0.18 * S + i * 0.065 * S);
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  const sensorStubGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.014 * S, 0.028 * S], [0.007 * S, 0.095 * S], [0, 0.102 * S]], 10);
  const sensorStub = makeMesh('fridge_telemetry_antenna', sensorStubGeo, matSteel);
  sensorStub.position.set(L.cabW * 0.28, roofY + 0.042 * S, -L.cabD * 0.20);
  animGroup.add(sensorStub);
  sensorStubGeo.dispose();

  // 6. Back 3/4 Service Detail: Recessed Maintenance Panel, Serpentine Condenser Coils & Wall Standoffs
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.84, L.chamberH * 0.88, 0.024 * S, 0.028 * S, 0.014 * S, 0.006 * S, { face: '+z' });
  const rearPanel = markNamedPart(makeMesh('fridge_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.chamberY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const coilPts = [];
  const coilRows = 7;
  const coilHalfW = L.cabW * 0.31;
  const coilBotY = L.footH + L.plinthH + 0.16 * S;
  const coilTopY = L.footH + L.cabH - L.headerH - 0.14 * S;
  const coilZ = -L.cabD * 0.5 - 0.032 * S;
  for (let r = 0; r < coilRows; r++) {
    const yRow = coilBotY + (r / (coilRows - 1)) * (coilTopY - coilBotY);
    const dir = r % 2 === 0 ? 1 : -1;
    coilPts.push([-dir * coilHalfW, yRow, coilZ]);
    coilPts.push([dir * coilHalfW, yRow, coilZ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.010 * S, 42, 8, { profile: 'round' });
  const coilMesh = markNamedPart(makeMesh('fridge_condenser_coils', coilGeo, matRubber));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sx = sgn * (L.cabW * 0.24);
    makeStrutBetween(`fridge_coil_rail_${sgn > 0 ? 'l' : 'r'}`, [sx, coilBotY - 0.04 * S, coilZ + 0.012 * S], [sx, coilTopY + 0.04 * S, coilZ + 0.012 * S], 0.010 * S, matSteel, { parent: animGroup, embed: 0.01 * S });
    const bumperGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    const bumper = makeMesh(`fridge_wall_standoff_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
    bumper.position.set(sgn * (L.cabW * 0.38), L.footH + L.plinthH * 0.5, -L.cabD * 0.5 - 0.022 * S);
    animGroup.add(bumper);
    bumperGeo.dispose();
  }

  const matRearPlate = makeCanvasDecal('mat_fridge_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D5DEE6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MODEL: CRYO-LAB 400', 22, 46, w - 44);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('220-240V ~ 50Hz | R600a', 22, 84, w - 44);
    ctx2d.fillText('CERTIFIED BIO-STORAGE', 22, 114, w - 44);
  }, { width: 256, height: 140, roughness: 0.34, metalness: 0.42 });
  mountSurfaceDecal('fridge_rear_spec_plate', headerMesh, matRearPlate, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Pull-Out Lower Cryo Specimen Drawer (prismatic_slide)
  const drawerY = L.chamberBotY + L.drawerH * 0.5 + 0.010 * S;
  const drawerZRest = L.innerFrontZ - 0.045 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cryo_pivot', animGroup, [0, drawerY, drawerZRest], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: L.drawerPreview
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_cryo_offset', { pos: [0, 0, L.drawerPreview * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.80, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('fridge_cryo_drawer_box', drawerBoxGeo, matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = makeRoundedBox(L.drawerW + 0.010 * S, L.drawerH * 0.96, 0.016 * S, 0.006 * S, 1, 2.5);
  const drawerFace = makeMesh('fridge_cryo_drawer_face', drawerFaceGeo, matShelfGlass);
  drawerFace.position.set(0, 0, 0.004 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const drawerPull = makeMesh('fridge_cryo_drawer_pull', drawerPullGeo, matSteel);
  drawerPull.position.set(0, L.drawerH * 0.34, 0.016 * S);
  drawerOffset.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose();
  drawerFaceGeo.dispose();
  drawerPullGeo.dispose();

  if (hasSampleStock) {
    const cryoBoxGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.16 * S, 0.008 * S, 1, 2.4);
    for (const [ci, cx] of [[1, -0.14 * S], [2, 0.12 * S]]) {
      const cBox = makeMesh(`cryo_sample_box_${ci}`, cryoBoxGeo, ci === 1 ? matReagentA : matReagentC);
      cBox.position.set(cx, -L.drawerH * 0.12, -L.drawerD * 0.52);
      cBox.rotation.y = (rand() - 0.5) * 0.08;
      drawerOffset.add(cBox);
    }
    cryoBoxGeo.dispose();
  }

  // 8. Adjustable Interior Shelves (shelfTiers: 2..4) & Laboratory Sample Stock
  const shelfW = L.innerW - 0.024 * S;
  const shelfD = L.recessDepth - 0.10 * S;
  const shelfZ = L.innerBackZ + 0.045 * S + shelfD * 0.5;
  const shelfPlateGeo = makeRoundedBox(shelfW, 0.014 * S, shelfD, 0.004 * S, 1, 2.4);
  const shelfLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW + 0.006 * S, 0.022 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const shelfBracketGeo = makeRoundedBox(0.018 * S, 0.024 * S, shelfD * 0.72, 0.004 * S, 1, 2.4);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.088 * S], [0.018 * S, 0.118 * S],
    [0.018 * S, 0.136 * S], [0, 0.136 * S]
  ], 12);
  const bottleCapGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  const flaskGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.016 * S], [0.016 * S, 0.095 * S],
    [0.016 * S, 0.132 * S], [0.021 * S, 0.138 * S], [0, 0.138 * S]
  ], 12);
  const rackBaseGeo = makeRoundedBox(0.16 * S, 0.034 * S, 0.078 * S, 0.006 * S, 1, 2.4);
  const vialGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.068 * S], [0, 0.068 * S]
  ], 8);
  const sampleBoxGeo = makeRoundedBox(0.15 * S, 0.068 * S, 0.13 * S, 0.008 * S, 1, 2.4);

  const shelfYs = [];
  for (let i = 0; i < shelfTiers; i++) {
    const frac = shelfTiers === 1 ? 0.5 : i / (shelfTiers - 1);
    const sy = L.shelfZoneBotY + frac * (L.shelfZoneTopY - L.shelfZoneBotY);
    shelfYs.push(sy);

    const shelfPlate = markNamedPart(makeMesh(`fridge_shelf_${i + 1}`, shelfPlateGeo, matShelfGlass));
    shelfPlate.position.set(0, sy, shelfZ);
    const shelfLip = makeMesh(`fridge_shelf_lip_${i + 1}`, shelfLipGeo, matSteel);
    shelfLip.position.set(0, sy, shelfZ + shelfD * 0.5 + 0.004 * S);
    animGroup.add(shelfPlate, shelfLip);

    for (const sgn of [-1, 1]) {
      const brk = makeMesh(`fridge_shelf_clip_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, shelfBracketGeo, matSteel);
      brk.position.set(sgn * (L.innerW * 0.5 - 0.008 * S), sy - 0.010 * S, shelfZ);
      animGroup.add(brk);
    }

    if (hasSampleStock) {
      const topY = sy + 0.007 * S;
      const pattern = i % 3;
      if (pattern === 0) {
        const mats = [matReagentA, matReagentB, matReagentC];
        for (let b = 0; b < 3; b++) {
          const bx = -0.17 * S + b * 0.115 * S;
          const bz = shelfZ + (b % 2 === 0 ? 0.04 * S : -0.05 * S);
          const bottle = makeMesh(`lab_reagent_bottle_${i + 1}_${b + 1}`, bottleGeo, mats[(i + b) % 3]);
          bottle.position.set(bx, topY, bz);
          const cap = makeMesh(`lab_reagent_cap_${i + 1}_${b + 1}`, bottleCapGeo, matCapWhite);
          cap.position.set(bx, topY + 0.128 * S, bz);
          animGroup.add(bottle, cap);
        }
        const sBox = makeMesh(`lab_sample_box_${i + 1}`, sampleBoxGeo, matCapWhite);
        sBox.position.set(0.17 * S, topY + 0.034 * S, shelfZ - 0.02 * S);
        sBox.rotation.y = (rand() - 0.5) * 0.10;
        animGroup.add(sBox);
      } else if (pattern === 1) {
        const rack = makeMesh(`lab_vial_rack_${i + 1}`, rackBaseGeo, matSteel);
        rack.position.set(-0.12 * S, topY + 0.017 * S, shelfZ + 0.02 * S);
        animGroup.add(rack);
        for (let v = 0; v < 4; v++) {
          const vx = -0.175 * S + v * 0.036 * S;
          const vial = makeMesh(`lab_vial_${i + 1}_${v + 1}`, vialGeo, v % 2 === 0 ? matReagentA : matReagentC);
          vial.position.set(vx, topY + 0.022 * S, shelfZ + 0.02 * S);
          animGroup.add(vial);
        }
        const flask = makeMesh(`lab_flask_${i + 1}`, flaskGeo, matReagentC);
        flask.position.set(0.14 * S, topY, shelfZ - 0.01 * S);
        animGroup.add(flask);
      } else {
        const b1 = makeMesh(`lab_media_bottle_${i + 1}_1`, bottleGeo, matReagentB);
        b1.position.set(-0.14 * S, topY, shelfZ);
        const c1 = makeMesh(`lab_media_cap_${i + 1}_1`, bottleCapGeo, matCapWhite);
        c1.position.set(-0.14 * S, topY + 0.128 * S, shelfZ);
        const sBox2 = makeMesh(`lab_vaccine_case_${i + 1}`, sampleBoxGeo, matReagentA);
        sBox2.position.set(0.10 * S, topY + 0.034 * S, shelfZ + 0.01 * S);
        sBox2.rotation.y = (rand() - 0.5) * 0.08;
        animGroup.add(b1, c1, sBox2);
      }
    }
  }
  shelfPlateGeo.dispose();
  shelfLipGeo.dispose();
  shelfBracketGeo.dispose();
  bottleGeo.dispose();
  bottleCapGeo.dispose();
  flaskGeo.dispose();
  rackBaseGeo.dispose();
  vialGeo.dispose();
  sampleBoxGeo.dispose();

  // 9. Articulated Glass-Window Door (door_l_pivot on -X edge, swings outward -Y)
  const hingeX = -L.cabW * 0.5 + 0.014 * S;
  const hingeZ = L.cabD * 0.5 + 0.008 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, L.chamberY, hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  // Visible upper & lower stainless hinge knuckles mounted on stationary cabinet edge
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const hingePinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.068 * S], [0, 0.068 * S]], 8);
  for (const [hi, hy] of [[1, L.chamberY + L.chamberH * 0.5 - 0.045 * S], [2, L.chamberY - L.chamberH * 0.5 + 0.045 * S]]) {
    const knuckle = makeMesh(`fridge_hinge_knuckle_${hi}`, hingeKnuckleGeo, matSteel);
    knuckle.position.set(hingeX - 0.004 * S, hy, hingeZ - 0.006 * S);
    const pin = makeMesh(`fridge_hinge_pin_${hi}`, hingePinGeo, matTrim);
    pin.position.set(hingeX, hy - 0.034 * S, hingeZ);
    animGroup.add(knuckle, pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  // 4-bar hollow door frame (left/right stiles + top/bottom rails) around true glass window aperture
  const doorW = L.cabW - 0.024 * S;
  const doorH = L.chamberH - 0.012 * S;
  const stileW = 0.072 * S;
  const railH = 0.088 * S;
  const doorCenterX = doorW * 0.5;
  const doorCenterZ = L.doorThick * 0.5 + 0.006 * S;
  const winW = doorW - stileW * 2;
  const winH = doorH - railH * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, doorH, L.doorThick, 0.010 * S, 2, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.008 * S, railH, L.doorThick, 0.010 * S, 2, L.smooth));
  const gasketSideGeo = makeRoundedBox(0.018 * S, doorH - 0.02 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const gasketTopGeo = makeRoundedBox(doorW - 0.036 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);

  const stileL = markNamedPart(makeMesh('fridge_door_stile_l', stileGeo, matBody));
  stileL.position.set(stileW * 0.5, 0, doorCenterZ);
  const stileR = markNamedPart(makeMesh('fridge_door_stile_r', stileGeo, matBody));
  stileR.position.set(doorW - stileW * 0.5, 0, doorCenterZ);
  const railTop = makeMesh('fridge_door_rail_top', railGeo, matBody);
  railTop.position.set(doorCenterX, doorH * 0.5 - railH * 0.5, doorCenterZ);
  const railBot = markNamedPart(makeMesh('fridge_door_rail_bot', railGeo, matBody));
  railBot.position.set(doorCenterX, -doorH * 0.5 + railH * 0.5, doorCenterZ);

  const gasketL = makeMesh('fridge_gasket_l', gasketSideGeo, matRubber);
  gasketL.position.set(0.018 * S, 0, 0.002 * S);
  const gasketR = makeMesh('fridge_gasket_r', gasketSideGeo, matRubber);
  gasketR.position.set(doorW - 0.018 * S, 0, 0.002 * S);
  const gasketT = makeMesh('fridge_gasket_top', gasketTopGeo, matRubber);
  gasketT.position.set(doorCenterX, doorH * 0.5 - 0.018 * S, 0.002 * S);
  const gasketB = makeMesh('fridge_gasket_bot', gasketTopGeo, matRubber);
  gasketB.position.set(doorCenterX, -doorH * 0.5 + 0.018 * S, 0.002 * S);

  const glassGeo = makeRoundedBox(winW + 0.010 * S, winH + 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const doorGlass = markNamedPart(makeMesh('fridge_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(doorCenterX, 0, doorCenterZ);

  // Full-height stainless ergonomic vertical handle on right stile
  const handleX = doorW - stileW * 0.48;
  const handleH = doorH * 0.52;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, handleH, 0.024 * S, 0.008 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('fridge_door_handle', handleBarGeo, matSteel));
  handleBar.position.set(handleX, 0.02 * S, doorCenterZ + L.doorThick * 0.5 + 0.044 * S);

  const standoffGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.011 * S, 0.056 * S], [0, 0.056 * S]], 10);
  for (const [si, sy] of [[1, 0.02 * S + handleH * 0.42], [2, 0.02 * S - handleH * 0.42]]) {
    const standoff = makeMesh(`fridge_handle_standoff_${si}`, standoffGeo, matSteel);
    standoff.rotation.x = Math.PI * 0.5;
    standoff.position.set(handleX, sy, doorCenterZ + L.doorThick * 0.5 - 0.010 * S);
    doorOffset.add(standoff);
  }

  doorOffset.add(stileL, stileR, railTop, railBot, gasketL, gasketR, gasketT, gasketB, doorGlass, handleBar);
  stileGeo.dispose();
  railGeo.dispose();
  gasketSideGeo.dispose();
  gasketTopGeo.dispose();
  glassGeo.dispose();
  handleBarGeo.dispose();
  standoffGeo.dispose();

  // Clinical warning label decal on lower door rail
  const matDoorLabel = makeCanvasDecal('mat_fridge_door_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F2537';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(0, 0, 18, h);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('+2°C TO +8°C · LAB SAMPLES ONLY', 32, h * 0.5, w - 48);
  }, { width: 384, height: 64, roughness: 0.30, metalness: 0.08 });
  mountSurfaceDecal('fridge_door_warning_label', railBot, matDoorLabel, [winW * 0.72, railH * 0.54], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 10. Sockets & Analytical Collider
  const midShelfY = shelfYs[Math.floor(shelfYs.length / 2)] + 0.010 * S;
  const topShelfY = shelfYs[shelfYs.length - 1] + 0.010 * S;
  const botShelfY = shelfYs[0] + 0.010 * S;

  addSocket('interior_socket', animGroup, [0, midShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, topShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, botShelfY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, roofY + 0.052 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lab_fridge_body',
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