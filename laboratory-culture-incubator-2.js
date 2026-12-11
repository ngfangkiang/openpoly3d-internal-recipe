// Asset: laboratory_culture_incubator | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical CO2 cell-culture incubator with windowed hinged door, tiered stainless culture racks, and side CO2 regulator.
// Rig: hinge_mechanism (door_l_pivot) | Align: bottom-only | Role: clinical_lab_pro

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
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'laboratory', 'incubator', 'medical', 'science', 'culture', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top deck of the incubator for stacking sample trays, notebooks, or secondary lab monitors',
    interior_socket: 'Primary interior culture shelf center for Petri dishes, flasks, or bio-sample pickups',
    slot_1: 'Upper culture rack slot for sample dishes or small reagent bottles',
    slot_2: 'Lower culture rack slot for Erlenmeyer flasks or micro-well plates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'sterile_teal', 'biosafety_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.15,
      max: 1.65,
      step: 0.05
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasGasCylinder: {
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
      values: { colorway: 'clinical_white', accentColor: '', cabinetHeight: 1.38, shelfTiers: 3, hasGasCylinder: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Bench Incubator',
      values: { colorway: 'sterile_teal', accentColor: '', cabinetHeight: 1.15, shelfTiers: 2, hasGasCylinder: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall 4-Tier Bio-Chamber',
      values: { colorway: 'clinical_white', accentColor: '', cabinetHeight: 1.65, shelfTiers: 4, hasGasCylinder: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night UV Sterile Cycle',
      values: { colorway: 'biosafety_slate', accentColor: '#00E5FF', cabinetHeight: 1.45, shelfTiers: 3, hasGasCylinder: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone 4-Shelf Unit',
      values: { colorway: 'sterile_teal', accentColor: '#FF9E2C', cabinetHeight: 1.30, shelfTiers: 4, hasGasCylinder: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'laboratory_centrifuge_unit',
    'biosafety_laminar_hood',
    'clinical_microscope_station',
    'mobile_medical_sample_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'sterile_teal', 'biosafety_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.15, 1.65, 1.38);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasGasCylinder = options.hasGasCylinder !== undefined ? Boolean(options.hasGasCylinder) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, shelfTiers, hasGasCylinder, openAmount, nightMode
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
    clinical_white:  { shell: '#E9EFF4', header: '#D5E0EA', trim: '#384350', steel: '#BCC7D2', tank: '#2F6FD6', agarA: '#E86A7C', agarB: '#58C4A0', glow: '#00E5FF' },
    sterile_teal:    { shell: '#D8ECEA', header: '#B5D7D4', trim: '#2A3B42', steel: '#C2CDD8', tank: '#2E7D6F', agarA: '#F29F3D', agarB: '#48A9E6', glow: '#38F2C6' },
    biosafety_slate: { shell: '#56606D', header: '#3E4652', trim: '#232830', steel: '#B4C0CC', tank: '#C93B4B', agarA: '#5CE07E', agarB: '#E8739A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.052;
  const plinthH = 0.088;
  const headerH = 0.21;
  const cabW = 0.76;
  const cabD = 0.70;
  const cabH = cabinetHeight - footH - plinthH - headerH;
  const wallThick = 0.068;
  const chamberW = cabW - wallThick * 2;
  const chamberH = cabH - wallThick * 2;
  const chamberD = cabD - wallThick - 0.035;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const headerBotY = cabBotY + cabH;
  const headerCenterY = headerBotY + headerH * 0.5;
  const totalH = headerBotY + headerH;
  const doorThick = 0.048;
  const doorW = cabW - 0.024;
  const doorH = cabH - 0.024;
  const doorHingeX = -cabW * 0.5 + 0.012;
  const doorHingeZ = cabD * 0.5 + 0.008;
  const rFoot = 0.036;
  const rTank = 0.095;
  const tankH = Math.min(cabH + plinthH * 0.6, 0.96);
  const tankX = cabW * 0.5 + rTank + 0.055;
  const tankZ = -0.06;
  const rGauge = 0.036;
  const rPetri = 0.048;
  const rFlask = 0.042;
  const chamberBotY = cabBotY + wallThick;
  const chamberTopY = cabBotY + cabH - wallThick;
  const shelfStepY = (chamberTopY - chamberBotY - 0.14) / Math.max(1, shelfTiers);
  const botShelfY = chamberBotY + 0.06;
  const midShelfY = botShelfY + shelfStepY * Math.floor(shelfTiers * 0.5);
  const topShelfY = botShelfY + shelfStepY * (shelfTiers - 1);

  const L = strictLayout({
    footH, plinthH, headerH, cabW, cabD, cabH, wallThick,
    chamberW, chamberH, chamberD, cabBotY, cabCenterY,
    headerBotY, headerCenterY, totalH,
    doorThick, doorW, doorH, doorHingeX, doorHingeZ,
    rFoot, rTank, tankH, tankX, tankZ, rGauge, rPetri, rFlask,
    chamberBotY, chamberTopY, shelfStepY, botShelfY, midShelfY, topShelfY,
    shelfTiers, hasGasCylinder
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_inc_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
  });
  const matHeader = makeMat('mat_inc_header', 'primary_surface', {
    color: pal.header, roughness: 0.38, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_inc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_inc_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_inc_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTank = makeMat('mat_inc_tank', 'secondary_trim', {
    color: pal.tank, roughness: 0.44, metalness: 0.22
  });
  const matGlass = makeMat('mat_inc_glass', 'glass_clear', {
    color: '#A8DFF5', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matAgarA = makeMat('mat_inc_agar_a', 'organic_skin', {
    color: pal.agarA, roughness: 0.18, metalness: 0.04
  });
  const matAgarB = makeMat('mat_inc_agar_b', 'organic_skin', {
    color: pal.agarB, roughness: 0.18, metalness: 0.04
  });
  const matGlow = makeMat('mat_inc_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_inc_shell) matByName.mat_inc_shell.color.set(p.shell);
    if (matByName.mat_inc_header) matByName.mat_inc_header.color.set(p.header);
    if (matByName.mat_inc_trim) matByName.mat_inc_trim.color.set(p.trim);
    if (matByName.mat_inc_steel) matByName.mat_inc_steel.color.set(p.steel);
    if (matByName.mat_inc_tank) matByName.mat_inc_tank.color.set(p.tank);
    if (matByName.mat_inc_agar_a) matByName.mat_inc_agar_a.color.set(p.agarA);
    if (matByName.mat_inc_agar_b) matByName.mat_inc_agar_b.color.set(p.agarB);
    if (matByName.mat_inc_glow) {
      matByName.mat_inc_glow.color.set(gHex);
      setDayEmissive(matByName.mat_inc_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_inc_glow, gHex, 1.45);
    }
  });

  // 1. Leveling Feet & Plinth Base
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, 0.016], [L.rFoot * 0.58, 0.022],
    [L.rFoot * 0.58, L.footH + 0.014], [0, L.footH + 0.014]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`inc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085), 0, sz * (L.cabD * 0.5 - 0.085));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'inc_base_plinth',
    makeRoundedBox(L.cabW - 0.036, L.plinthH + 0.012, L.cabD - 0.036, 0.014, 2, smoothVal),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const frontVentGrille = makeMesh(
    'inc_plinth_intake',
    makeRecessedPanel(L.cabW * 0.58, L.plinthH * 0.52, 0.024, 0.010, 0.014, 0.004, { upAxis: '+z' }),
    matSteel
  );
  frontVentGrille.position.set(0, L.footH + L.plinthH * 0.5, (L.cabD - 0.036) * 0.5 + 0.004);
  animGroup.add(frontVentGrille);

  // 2. Main Hollow Insulated Chamber Cabinet (+Z open cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.chamberD, 0.018, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('inc_chamber_body', cabGeo, matShell));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Stainless inner rear diffuser wall + HEPA fan shroud + top UV bar
  const chamberBackZ = L.cabD * 0.5 - L.chamberD;
  const diffuserMesh = markNamedPart(makeMesh(
    'inc_inner_diffuser',
    makeRoundedBox(L.chamberW - 0.024, L.chamberH - 0.024, 0.018, 0.006, 1, 2.6),
    matSteel
  ));
  diffuserMesh.position.set(0, L.cabCenterY, chamberBackZ + 0.016);
  animGroup.add(diffuserMesh);

  const fanShroudGeo = makeLatheProfile([
    [0, 0], [0.095, 0], [0.095, 0.018], [0.072, 0.024], [0, 0.024]
  ], 16);
  const fanShroud = makeMesh('inc_hepa_fan_shroud', fanShroudGeo, matTrim);
  fanShroud.rotation.x = Math.PI * 0.5;
  fanShroud.position.set(0, L.chamberTopY - 0.13, chamberBackZ + 0.024);
  animGroup.add(fanShroud);
  fanShroudGeo.dispose();

  const uvBar = markNamedPart(makeMesh(
    'inc_chamber_uv_bar',
    makeRoundedBox(L.chamberW * 0.68, 0.018, 0.028, 0.006, 1, 2.4),
    matGlow,
    false
  ));
  uvBar.position.set(0, L.chamberTopY - 0.016, 0.06);
  animGroup.add(uvBar);

  // Magnetic perimeter seal gasket on front rim
  const gasketThick = 0.014;
  const gasketTop = makeMesh('inc_gasket_top', makeRoundedBox(L.cabW - 0.036, gasketThick, 0.016, 0.004, 1, 2.4), matTrim);
  gasketTop.position.set(0, L.cabBotY + L.cabH - 0.032, L.cabD * 0.5 + 0.003);
  const gasketBot = makeMesh('inc_gasket_bot', makeRoundedBox(L.cabW - 0.036, gasketThick, 0.016, 0.004, 1, 2.4), matTrim);
  gasketBot.position.set(0, L.cabBotY + 0.032, L.cabD * 0.5 + 0.003);
  animGroup.add(gasketTop, gasketBot);

  // 3. Interior Tiered Stainless Shelves & Bio-Cultures
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW - 0.016, 0.016, L.chamberD - 0.075, 0.005, 1, 2.6));
  const railGeo = makeRoundedBox(0.014, 0.018, L.chamberD - 0.085, 0.003, 1, 2.6);
  const petriGeo = makeLatheProfile([
    [0, 0], [L.rPetri, 0], [L.rPetri, 0.016], [L.rPetri * 0.92, 0.016],
    [L.rPetri * 0.92, 0.005], [0, 0.005]
  ], 14);
  const agarGeo = makeLatheProfile([
    [0, 0], [L.rPetri * 0.86, 0], [L.rPetri * 0.86, 0.008], [0, 0.008]
  ], 12);
  const flaskGeo = makeLatheProfile([
    [0, 0], [L.rFlask, 0], [L.rFlask * 0.94, 0.022], [L.rFlask * 0.34, 0.095],
    [L.rFlask * 0.34, 0.125], [L.rFlask * 0.42, 0.132], [0, 0.132]
  ], 14);
  const brothGeo = makeLatheProfile([
    [0, 0], [L.rFlask * 0.82, 0], [L.rFlask * 0.72, 0.032], [0, 0.032]
  ], 12);
  const stopperGeo = makeLatheProfile([
    [0, 0], [L.rFlask * 0.30, 0], [L.rFlask * 0.36, 0.024], [0, 0.024]
  ], 10);

  for (let i = 0; i < L.shelfTiers; i++) {
    const sy = L.botShelfY + i * L.shelfStepY;
    const shelf = markNamedPart(makeMesh(`inc_shelf_${i + 1}`, shelfGeo, matSteel));
    shelf.position.set(0, sy, 0.015);
    animGroup.add(shelf);

    for (const sx of [-1, 1]) {
      const rail = makeMesh(`inc_shelf_rail_${i + 1}_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
      rail.position.set(sx * (L.chamberW * 0.5 - 0.008), sy - 0.012, 0.015);
      animGroup.add(rail);
    }

    // Petri dishes (2-3 per shelf with subtle natural jitter)
    const dishOffsets = i % 2 === 0
      ? [[-0.17, 0.06], [-0.04, -0.05]]
      : [[-0.16, -0.04], [0.02, 0.07], [0.16, -0.03]];
    for (const [dIdx, [dx, dz]] of dishOffsets.entries()) {
      const jx = (rand() - 0.5) * 0.016;
      const jz = (rand() - 0.5) * 0.016;
      const dish = makeMesh(`inc_petri_${i + 1}_${dIdx + 1}`, petriGeo, matGlass, false);
      dish.position.set(dx + jx, sy + 0.008, dz + jz + 0.02);
      const agar = makeMesh(`inc_agar_${i + 1}_${dIdx + 1}`, agarGeo, (i + dIdx) % 2 === 0 ? matAgarA : matAgarB);
      agar.position.set(dx + jx, sy + 0.010, dz + jz + 0.02);
      animGroup.add(dish, agar);
    }

    // Erlenmeyer culture flask on alternating right/left side
    const fx = i % 2 === 0 ? 0.16 : -0.15;
    const fz = i % 2 === 0 ? -0.02 : 0.08;
    const flask = makeMesh(`inc_flask_${i + 1}`, flaskGeo, matGlass, false);
    flask.position.set(fx, sy + 0.008, fz);
    const broth = makeMesh(`inc_broth_${i + 1}`, brothGeo, i % 2 === 0 ? matAgarB : matAgarA);
    broth.position.set(fx, sy + 0.010, fz);
    const stopper = makeMesh(`inc_stopper_${i + 1}`, stopperGeo, matTrim);
    stopper.position.set(fx, sy + 0.132, fz);
    animGroup.add(flask, broth, stopper);
  }
  shelfGeo.dispose(); railGeo.dispose(); petriGeo.dispose(); agarGeo.dispose();
  flaskGeo.dispose(); brothGeo.dispose(); stopperGeo.dispose();

  // 4. Top Control Header Module + 512px Digital Telemetry Display
  const headerMesh = markNamedPart(makeMesh(
    'inc_control_header',
    makeRoundedBox(L.cabW - 0.016, L.headerH, L.cabD - 0.016, 0.018, 2, smoothVal),
    matHeader
  ));
  headerMesh.position.set(0, L.headerCenterY, 0);
  animGroup.add(headerMesh);

  const ctrlBezel = markNamedPart(makeMesh(
    'inc_ctrl_bezel',
    makeRecessedPanel(L.cabW * 0.82, L.headerH * 0.68, 0.028, 0.014, 0.014, 0.006, { upAxis: '+z' }),
    matTrim
  ));
  ctrlBezel.position.set(0, L.headerCenterY, (L.cabD - 0.016) * 0.5 + 0.004);
  animGroup.add(ctrlBezel);

  const screenBacking = makeMesh(
    'inc_telemetry_screen',
    makeRoundedBox(L.cabW * 0.44, L.headerH * 0.46, 0.010, 0.004, 1, 2.6),
    matTrim
  );
  screenBacking.position.set(-L.cabW * 0.13, L.headerCenterY, (L.cabD - 0.016) * 0.5 + 0.010);
  animGroup.add(screenBacking);

  const matScreenDecal = makeCanvasDecal('mat_inc_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.fillText('37.0 C', 26, 98, 260);
    ctx2d.fillStyle = '#5CE07E';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('CO2 5.0%', 26, 162, 230);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('RH 95%  OK', 26, 214, 240);
    ctx2d.fillStyle = '#173042';
    ctx2d.fillRect(306, 36, 178, 180);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(316, 170);
    ctx2d.lineTo(352, 132);
    ctx2d.lineTo(392, 140);
    ctx2d.lineTo(432, 86);
    ctx2d.lineTo(474, 82);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05,
    transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('inc_screen_face', screenBacking, matScreenDecal, [L.cabW * 0.42, L.headerH * 0.42], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  // Control tactile buttons, rotary dial & status LED strip
  const dialGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.022, 0.018], [0.018, 0.022], [0, 0.022]
  ], 12);
  const tempDial = makeMesh('inc_temp_dial', dialGeo, matSteel);
  tempDial.rotation.x = Math.PI * 0.5;
  tempDial.position.set(L.cabW * 0.26, L.headerCenterY + 0.008, (L.cabD - 0.016) * 0.5 + 0.012);
  animGroup.add(tempDial);
  dialGeo.dispose();

  const btnGeo = makeRoundedBox(0.022, 0.016, 0.014, 0.004, 1, 2.4);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`inc_ctrl_btn_${b + 1}`, btnGeo, b === 0 ? matGlow : matSteel, b !== 0);
    btn.position.set(L.cabW * 0.12 + b * 0.032, L.headerCenterY - 0.022, (L.cabD - 0.016) * 0.5 + 0.014);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledStrip = makeMesh('inc_status_led_strip', makeRoundedBox(L.cabW * 0.18, 0.012, 0.010, 0.003, 1, 2.4), matGlow, false);
  ledStrip.position.set(L.cabW * 0.18, L.headerCenterY + 0.034, (L.cabD - 0.016) * 0.5 + 0.014);
  animGroup.add(ledStrip);

  // Top Deck Exhaust Cowl & Tie-Down Rings (Top-Down View Polish)
  const topCowl = markNamedPart(makeMesh(
    'inc_top_vent_cowl',
    makeRecessedPanel(L.cabW * 0.54, 0.032, L.cabD * 0.42, 0.024, 0.018, 0.006, { upAxis: '+y' }),
    matSteel
  ));
  topCowl.position.set(0, L.totalH + 0.012, -L.cabD * 0.14);
  animGroup.add(topCowl);

  // 5. Rear Service Panel, Condenser Louvers & Spec Plate (Back 3/4 Polish)
  const rearBay = markNamedPart(makeMesh(
    'inc_rear_service_bay',
    makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.64, 0.030, 0.022, 0.018, 0.006, { upAxis: '-z' }),
    matSteel
  ));
  rearBay.position.set(0, L.cabCenterY - 0.02, -L.cabD * 0.5 - 0.006);
  animGroup.add(rearBay);

  const slatGeo = makeRoundedBox(L.cabW * 0.60, 0.014, 0.018, 0.003, 1, 2.4);
  for (let s = 0; s < 5; s++) {
    const slat = makeMesh(`inc_rear_louver_${s + 1}`, slatGeo, matTrim);
    slat.rotation.x = 0.28;
    slat.position.set(0, L.cabCenterY + 0.12 - s * 0.065, -L.cabD * 0.5 - 0.012);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const manifoldBox = markNamedPart(makeMesh(
    'inc_rear_gas_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.095, 0.055, 0.008, 1, 2.6)),
    matTrim
  ));
  manifoldBox.position.set(L.cabW * 0.20, L.cabBotY + 0.14, -L.cabD * 0.5 - 0.022);
  animGroup.add(manifoldBox);

  const portGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.028], [0, 0.028]], 10);
  const gasInletPort = makeMesh('inc_gas_inlet_port', portGeo, matBrass);
  gasInletPort.rotation.x = -Math.PI * 0.5;
  gasInletPort.position.set(L.cabW * 0.24, L.cabBotY + 0.14, -L.cabD * 0.5 - 0.044);
  animGroup.add(gasInletPort);
  portGeo.dispose();

  // 6. Hinged Windowed Front Door (Zeroed Rest Pose on door_l_pivot at -X)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const frameW = 0.088;
  const winW = L.doorW - frameW * 2;
  const winH = L.doorH - frameW * 2;
  const dCX = L.doorW * 0.5;
  const dCZ = L.doorThick * 0.5;

  const doorTopRail = markNamedPart(makeMesh('inc_door_rail_top', makeRoundedBox(L.doorW, frameW, L.doorThick, 0.014, 2, smoothVal), matShell));
  doorTopRail.position.set(dCX, L.doorH * 0.5 - frameW * 0.5, dCZ);
  const doorBotRail = makeMesh('inc_door_rail_bot', makeRoundedBox(L.doorW, frameW, L.doorThick, 0.014, 2, smoothVal), matShell);
  doorBotRail.position.set(dCX, -L.doorH * 0.5 + frameW * 0.5, dCZ);
  const doorLeftStile = makeMesh('inc_door_stile_l', makeRoundedBox(frameW, winH + 0.016, L.doorThick, 0.012, 2, smoothVal), matShell);
  doorLeftStile.position.set(frameW * 0.5, 0, dCZ);
  const doorRightStile = makeMesh('inc_door_stile_r', makeRoundedBox(frameW, winH + 0.016, L.doorThick, 0.012, 2, smoothVal), matShell);
  doorRightStile.position.set(L.doorW - frameW * 0.5, 0, dCZ);
  const doorGlass = markNamedPart(makeMesh('inc_door_window_glass', makeRoundedBox(winW + 0.016, winH + 0.016, 0.012, 0.004, 1, 2.6), matGlass, false));
  doorGlass.position.set(dCX, 0, dCZ);
  const winTrimT = makeMesh('inc_door_win_trim_t', makeRoundedBox(winW + 0.024, 0.014, L.doorThick + 0.008, 0.004, 1, 2.4), matTrim);
  winTrimT.position.set(dCX, winH * 0.5 + 0.005, dCZ);
  const winTrimB = makeMesh('inc_door_win_trim_b', makeRoundedBox(winW + 0.024, 0.014, L.doorThick + 0.008, 0.004, 1, 2.4), matTrim);
  winTrimB.position.set(dCX, -winH * 0.5 - 0.005, dCZ);
  doorOff.add(doorTopRail, doorBotRail, doorLeftStile, doorRightStile, doorGlass, winTrimT, winTrimB);

  // Heavy Stainless Door Handle + Standoffs (+X latch side of door)
  const hX = L.doorW - 0.044;
  const hSpan = Math.min(0.28, L.doorH * 0.36);
  const hZ = L.doorThick + 0.042;
  makeStrutBetween('inc_door_handle_bar', [hX, -hSpan * 0.5, hZ], [hX, hSpan * 0.5, hZ], 0.013, matSteel, { parent: doorOff, embed: 0.010 });
  makeStrutBetween('inc_door_handle_post_t', [hX, hSpan * 0.5 - 0.014, L.doorThick - 0.012], [hX, hSpan * 0.5 - 0.014, hZ + 0.004], 0.011, matTrim, { parent: doorOff });
  makeStrutBetween('inc_door_handle_post_b', [hX, -hSpan * 0.5 + 0.014, L.doorThick - 0.012], [hX, -hSpan * 0.5 + 0.014, hZ + 0.004], 0.011, matTrim, { parent: doorOff });

  // Twin Hinge Knuckles along -X door axis
  const hingeGeo = makeLatheProfile([[0, 0], [0.016, 0], [0.016, 0.068], [0, 0.068]], 10);
  for (const [hIdx, hy] of [[1, L.doorH * 0.32], [2, -L.doorH * 0.32]]) {
    const knuckle = makeMesh(`inc_hinge_knuckle_${hIdx}`, hingeGeo, matSteel);
    knuckle.position.set(-0.006, hy - 0.034, 0.002);
    doorOff.add(knuckle);
  }
  hingeGeo.dispose();

  // Bio-Safety Badge Decal on Door Bottom Rail
  const matBadgeDecal = makeCanvasDecal('mat_inc_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2936';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CO2 BIO-INCUBATOR', 18, 42, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS-A STERILE', 18, 72, w - 36);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('inc_door_badge', doorBotRail, matBadgeDecal, [0.19, 0.058], {
    face: '+z', offsetUV: [-0.16, 0], surfaceOffset: 0.0045, parent: doorOff
  });

  // 7. Macro Asymmetric Hero Accent: Side-Mounted CO2 Gas Cylinder & Regulator (+X side)
  if (L.hasGasCylinder) {
    const cradleBase = markNamedPart(makeMesh(
      'inc_tank_cradle',
      makeRoundedBox(L.rTank * 2.35, 0.052, L.rTank * 2.35, 0.012, 2, smoothVal),
      matTrim
    ));
    cradleBase.position.set(L.tankX, 0.026, L.tankZ);
    animGroup.add(cradleBase);

    makeStrutBetween('inc_cradle_bridge', [L.cabW * 0.5 - 0.02, 0.032, L.tankZ], [L.tankX - L.rTank * 0.8, 0.032, L.tankZ], 0.018, matTrim, { parent: animGroup });

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.94, 0], [L.rTank, 0.035], [L.rTank, L.tankH * 0.78],
      [L.rTank * 0.86, L.tankH * 0.88], [L.rTank * 0.42, L.tankH * 0.95],
      [L.rTank * 0.28, L.tankH], [0, L.tankH]
    ], 18);
    const tankMesh = markNamedPart(makeMesh('inc_co2_cylinder', tankGeo, matTank));
    tankMesh.position.set(L.tankX, 0.044, L.tankZ);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    // Retaining straps anchoring tank to +X cabinet wall
    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008, 0.010, 8, 18);
    for (const [sIdx, sy] of [[1, 0.30], [2, 0.64]]) {
      const strap = makeMesh(`inc_tank_strap_${sIdx}`, strapGeo, matSteel);
      strap.rotation.x = Math.PI * 0.5;
      strap.position.set(L.tankX, sy, L.tankZ);
      animGroup.add(strap);
      makeStrutBetween(`inc_tank_bracket_${sIdx}`, [L.cabW * 0.5 - 0.015, sy, L.tankZ], [L.tankX - L.rTank, sy, L.tankZ], 0.012, matSteel, { parent: animGroup });
    }
    strapGeo.dispose();

    // Brass Valve, Handwheel & Circular Pressure Gauge
    const valveY = 0.044 + L.tankH;
    const valveGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.022, 0.068], [0.016, 0.088], [0, 0.088]
    ], 12);
    const valveBody = markNamedPart(makeMesh('inc_tank_valve', valveGeo, matBrass));
    valveBody.position.set(L.tankX, valveY - 0.010, L.tankZ);
    animGroup.add(valveBody);
    valveGeo.dispose();

    const wheelMesh = makeMesh('inc_tank_handwheel', new THREE.TorusGeometry(0.034, 0.007, 8, 14), matTrim);
    wheelMesh.rotation.x = Math.PI * 0.5;
    wheelMesh.position.set(L.tankX, valveY + 0.078, L.tankZ);
    animGroup.add(wheelMesh);

    const gaugeGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.024], [0, 0.024]
    ], 16);
    const gaugeBody = markNamedPart(makeMesh('inc_co2_gauge', gaugeGeo, matBrass));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(L.tankX, valveY + 0.036, L.tankZ + 0.032);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_inc_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
      ctx2d.fillStyle = '#F7FAFC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B3540';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#27AE60';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.8, Math.PI * 1.6);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E74C3C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.6, Math.PI * 2.1);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1A202C';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.32);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1A202C';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.fillText('BAR', cx - 24, cy + rad * 0.52, 60);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.08 });
    mountSurfaceDecal('inc_co2_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004, parent: animGroup
    });

    // Armored Flexible Gas Hose curving into Rear Manifold
    const hosePts = [
      [L.tankX, valveY + 0.032, L.tankZ - 0.016],
      [L.tankX + 0.03, valveY - 0.08, -L.cabD * 0.5 - 0.04],
      [L.cabW * 0.44, L.cabBotY + 0.36, -L.cabD * 0.5 - 0.10],
      [L.cabW * 0.24, L.cabBotY + 0.14, -L.cabD * 0.5 - 0.056]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.011, 18, 8);
    const hoseMesh = makeMesh('inc_co2_supply_hose', hoseGeo, matTrim);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    addCollider({
      name: 'col_co2_cylinder',
      type: 'capsule',
      parentNode: animGroup,
      center: [L.tankX, L.tankH * 0.5 + 0.044, L.tankZ],
      radius: L.rTank + 0.012,
      height: L.tankH + 0.08,
      axis: 'y',
      layer: 'prop'
    });
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.totalH, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.midShelfY + 0.012, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.11, L.topShelfY + 0.012, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0.11, L.botShelfY + 0.012, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([cabMesh, headerMesh, plinthMesh], {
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