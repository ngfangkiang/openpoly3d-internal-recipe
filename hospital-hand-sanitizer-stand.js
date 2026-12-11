// Asset: hospital_hand_sanitizer_stand | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Persona: clinical_lab_pro
export const meta = {
  id: 'hospital_hand_sanitizer_stand',
  name: 'Hospital Hand Sanitizer Stand',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'medical_hygiene', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'sanitizer', 'dispenser', 'medical', 'hygiene', 'stand'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top-loading dispenser cavity for replacement sanitizer gel cartridge',
    top_stack: 'Top surface of hinged dispenser refill lid for small clinic tags or status beacons',
    tabletop_center: 'Center of drip catch tray shelf below dispenser nozzle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'pediatric_mint', 'icu_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.10,
      max: 1.55,
      step: 0.05
    },
    hasInfoSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFootPedal: {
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
      label: 'Clinical Corridor Stand',
      values: { colorway: 'clinical_white', accentColor: '', standHeight: 1.32, hasInfoSign: true, hasFootPedal: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pediatric Stand',
      values: { colorway: 'pediatric_mint', accentColor: '', standHeight: 1.10, hasInfoSign: false, hasFootPedal: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall ICU Refill Open',
      values: { colorway: 'icu_slate', accentColor: '', standHeight: 1.55, hasInfoSign: true, hasFootPedal: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ward Sensor Stand',
      values: { colorway: 'icu_slate', accentColor: '#00E5FF', standHeight: 1.35, hasInfoSign: true, hasFootPedal: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Pedal-Only Mint Stand',
      values: { colorway: 'pediatric_mint', accentColor: '#3FB950', standHeight: 1.25, hasInfoSign: false, hasFootPedal: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_medical_supply_cart',
    'hospital_waiting_chair',
    'hospital_wall_glove_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'pediatric_mint', 'icu_slate'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.10, 1.55, 1.32);
  const hasInfoSign = options.hasInfoSign !== undefined ? Boolean(options.hasInfoSign) : true;
  const hasFootPedal = options.hasFootPedal !== undefined ? Boolean(options.hasFootPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasInfoSign, hasFootPedal, openAmount, nightMode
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
    clinical_white: { shell: '#EEF3F7', trim: '#2F6FD6', steel: '#B8C4D0', dark: '#3A414A', rubber: '#282D34', gel: '#5BC8F5', led: '#00E5FF' },
    pediatric_mint: { shell: '#E6F5F0', trim: '#3B8C5A', steel: '#C2CDD8', dark: '#3D4852', rubber: '#2C333B', gel: '#66E0B8', led: '#3FB950' },
    icu_slate:      { shell: '#47525E', trim: '#2F80ED', steel: '#AAB7C4', dark: '#272D35', rubber: '#1F2329', gel: '#4CC3F7', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const smooth = roleProfile.smoothness || 2.45;
  const footH = 0.014;
  const baseW = 0.36;
  const baseH = 0.036;
  const baseD = 0.36;
  const baseTopY = footH + baseH;
  const postW = 0.072;
  const postD = 0.068;
  const colTopY = standHeight;
  const lowerPostH = (colTopY - baseTopY) * 0.56;
  const collarY = baseTopY + lowerPostH;
  const upperPostW = 0.056;
  const upperPostD = 0.052;
  const upperPostH = colTopY - collarY;
  const dispW = 0.165;
  const dispH = 0.295;
  const dispD = 0.135;
  const dispTopY = colTopY - 0.02;
  const dispCenterY = dispTopY - dispH * 0.5;
  const dispBackZ = upperPostD * 0.5 + 0.010;
  const dispCenterZ = dispBackZ + dispD * 0.5;
  const dispFrontZ = dispBackZ + dispD;
  const lidThick = 0.024;
  const lidHingeZ = dispBackZ + 0.014;
  const trayY = dispTopY - dispH - 0.135;
  const trayW = 0.175;
  const trayH = 0.028;
  const trayD = 0.145;
  const signW = 0.255;
  const signH = 0.315;
  const signD = 0.022;
  const signCenterY = colTopY + signH * 0.5 + 0.065;
  const signZ = -upperPostD * 0.5 - 0.018;

  const L = strictLayout({
    footH, baseW, baseH, baseD, baseTopY,
    postW, postD, colTopY, lowerPostH, collarY,
    upperPostW, upperPostD, upperPostH,
    dispW, dispH, dispD, dispTopY, dispCenterY, dispBackZ, dispCenterZ, dispFrontZ,
    lidThick, lidHingeZ,
    trayY, trayW, trayH, trayD,
    signW, signH, signD, signCenterY, signZ,
    hasInfoSign, hasFootPedal
  });

  const matShell = makeMat('mat_stand_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stand_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDark = makeMat('mat_stand_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGel = makeMat('mat_sanitizer_gel', 'cloth_accent', {
    color: pal.gel, roughness: 0.14, metalness: 0.05
  });
  const matGlass = makeMat('mat_sanitizer_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLed = makeMat('mat_sensor_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_hygiene_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, Math.round(h * 0.24));
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SANITIZE', w * 0.5, h * 0.12, w - 48);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('YOUR HANDS', w * 0.5, h * 0.20, w - 48);

    const cx = w * 0.5;
    const cy = h * 0.48;
    ctx2d.fillStyle = '#E1F2FE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(cx - 18, cy - 52, 36, 104);
    ctx2d.fillRect(cx - 52, cy - 18, 104, 36);

    ctx2d.fillStyle = '#5BC8F5';
    for (const [dx, dy, rDrop] of [[-110, 140, 18], [0, 152, 22], [110, 140, 18]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + dx, cy + dy, rDrop, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#243447';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('APPLY GEL & RUB 20s', w * 0.5, h * 0.87, w - 56);
    ctx2d.fillStyle = '#52657A';
    ctx2d.font = '22px sans-serif';
    ctx2d.fillText('INFECTION CONTROL', w * 0.5, h * 0.93, w - 56);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.04, transparent: false });

  const matRearTagDecal = makeCanvasDecal('mat_rear_asset_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#243447';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MED-HYG-04', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSPECTED OK', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_stand_shell) matByName.mat_stand_shell.color.set(p.shell);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_sanitizer_gel) matByName.mat_sanitizer_gel.color.set(p.gel);
    if (matByName.mat_sensor_led) {
      matByName.mat_sensor_led.color.set(lHex);
      setDayEmissive(matByName.mat_sensor_led, lHex, 0.32);
      setNightEmissive(matByName.mat_sensor_led, lHex, 1.45);
    }
  });

  // 1. Weighted Clinical Floor Base & Rubber Feet
  const basePlinth = markNamedPart(makeMesh(
    'stand_base_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016, 2, smooth, 0.94)),
    matShell
  ));
  basePlinth.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(basePlinth);

  const footGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.028, L.footH * 0.65], [0.024, L.footH + 0.004], [0, L.footH + 0.004]], 10);
  const boltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.012, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055), 0, sz * (L.baseD * 0.5 - 0.055));
      animGroup.add(foot);

      const bolt = makeMesh(`base_flange_bolt_${tag}`, boltGeo, matDark);
      bolt.position.set(sx * 0.058, L.baseTopY + 0.014, sz * 0.058);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  boltGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.098, 0], [0.098, 0.012], [0.082, 0.018], [0.062, 0.044], [0, 0.044]
  ], 14);
  const baseFlange = markNamedPart(makeMesh('stand_base_flange', bakeConvexEdgeHighlight(flangeGeo), matSteel));
  baseFlange.position.set(0, L.baseTopY - 0.004, 0);
  animGroup.add(baseFlange);

  // 2. Telescoping Vertical Column & Rear Service Panel
  const lowerPost = markNamedPart(makeMesh(
    'stand_post_lower',
    makeRoundedBox(L.postW, L.lowerPostH + 0.018, L.postD, 0.014, 2, smooth),
    matSteel
  ));
  lowerPost.position.set(0, L.baseTopY + L.lowerPostH * 0.5, 0);
  animGroup.add(lowerPost);

  const rearServicePanel = markNamedPart(makeMesh(
    'stand_rear_service_panel',
    makeRecessedPanel(L.postW * 0.72, L.lowerPostH * 0.42, 0.016, 0.008, 0.006, 0.003, { face: '-z' }),
    matDark
  ));
  rearServicePanel.position.set(0, L.baseTopY + L.lowerPostH * 0.52, -L.postD * 0.5 - 0.003);
  animGroup.add(rearServicePanel);

  mountSurfaceDecal('stand_rear_tag', rearServicePanel, matRearTagDecal, [0.042, 0.022], {
    face: '-z',
    offsetUV: [0, 0.06],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const adjustCollar = markNamedPart(makeMesh(
    'stand_adjust_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.056, L.postD + 0.022, 0.012, 2, smooth)),
    matDark
  ));
  adjustCollar.position.set(0, L.collarY, 0);
  animGroup.add(adjustCollar);

  const knobGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.009, 0.016], [0.018, 0.020], [0.018, 0.034], [0, 0.036]], 10);
  const adjustKnob = makeMesh('stand_adjust_knob', knobGeo, matTrim);
  adjustKnob.rotation.z = -Math.PI * 0.5;
  adjustKnob.position.set(L.postW * 0.5 + 0.006, L.collarY, 0);
  animGroup.add(adjustKnob);
  knobGeo.dispose();

  const upperPost = markNamedPart(makeMesh(
    'stand_post_upper',
    makeRoundedBox(L.upperPostW, L.upperPostH + 0.016, L.upperPostD, 0.011, 2, smooth),
    matSteel
  ));
  upperPost.position.set(0, L.collarY + L.upperPostH * 0.5, 0);
  animGroup.add(upperPost);

  const postCap = makeMesh('stand_post_cap', makeRoundedBox(L.upperPostW + 0.008, 0.018, L.upperPostD + 0.008, 0.006, 1, 2.5), matDark);
  postCap.position.set(0, L.colTopY + 0.005, 0);
  animGroup.add(postCap);

  // 3. Cantilevered Drip Catch Tray & Grate
  const trayBracket = makeMesh(
    'drip_tray_bracket',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.052, L.upperPostD + 0.022, 0.008, 2, 2.5)),
    matDark
  );
  trayBracket.position.set(0, L.trayY - 0.010, 0);
  animGroup.add(trayBracket);

  makeStrutBetween('drip_tray_arm_l', [-0.024, L.trayY - 0.012, L.upperPostD * 0.45], [-0.042, L.trayY - 0.008, L.dispCenterZ], 0.009, matSteel, { parent: animGroup, embed: 0.012 });
  makeStrutBetween('drip_tray_arm_r', [0.024, L.trayY - 0.012, L.upperPostD * 0.45], [0.042, L.trayY - 0.008, L.dispCenterZ], 0.009, matSteel, { parent: animGroup, embed: 0.012 });

  const dripTray = markNamedPart(makeMesh(
    'drip_catch_tray',
    makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.014, L.trayH * 0.65, 0.005, { upAxis: '+y' }),
    matShell
  ));
  dripTray.position.set(0, L.trayY, L.dispCenterZ);
  animGroup.add(dripTray);

  const dripGrate = makeMesh('drip_tray_grate', makeRoundedBox(L.trayW - 0.036, 0.006, L.trayD - 0.036, 0.002, 1, 2.5), matDark);
  dripGrate.position.set(0, L.trayY + 0.004, L.dispCenterZ);
  animGroup.add(dripGrate);

  // 4. Hero Dispenser Housing (True Hollow Top-Loading Cavity) & Internal Cartridge
  const dispBackplate = markNamedPart(makeMesh(
    'dispenser_backplate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.018, L.dispH + 0.020, 0.018, 0.008, 2, 2.5)),
    matDark
  ));
  dispBackplate.position.set(0, L.dispCenterY, L.dispBackZ);
  animGroup.add(dispBackplate);

  const dispBody = markNamedPart(makeMesh(
    'dispenser_housing_body',
    makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.018, L.dispH * 0.76, 0.012, { upAxis: '+y' }),
    matShell
  ));
  dispBody.position.set(0, L.dispCenterY, L.dispCenterZ);
  animGroup.add(dispBody);

  const trimBand = makeMesh(
    'dispenser_accent_band',
    makeRoundedBox(L.dispW + 0.008, 0.036, L.dispD + 0.008, 0.009, 2, smooth),
    matTrim
  );
  trimBand.position.set(0, L.dispTopY - 0.044, L.dispCenterZ);
  animGroup.add(trimBand);

  // Internal Sanitizer Gel Cartridge (visible when lid opens + through front sight window)
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.046, 0], [0.048, 0.015], [0.048, 0.145], [0.022, 0.175], [0.022, 0.198], [0, 0.198]
  ], 14);
  const gelBottle = markNamedPart(makeMesh('sanitizer_gel_cartridge', bottleGeo, matGel));
  gelBottle.position.set(0, L.dispTopY - L.dispH + 0.048, L.dispCenterZ);
  animGroup.add(gelBottle);
  bottleGeo.dispose();

  const capGeo = makeLatheProfile([[0, 0], [0.025, 0], [0.025, 0.022], [0, 0.024]], 12);
  const bottleCap = makeMesh('sanitizer_cartridge_cap', capGeo, matTrim);
  bottleCap.position.set(0, L.dispTopY - L.dispH + 0.242, L.dispCenterZ);
  animGroup.add(bottleCap);
  capGeo.dispose();

  // Front Sight Window, Status LED Bar, Sensor & Nozzle
  const sightFrame = makeMesh(
    'dispenser_sight_frame',
    makeRecessedPanel(0.044, 0.125, 0.016, 0.007, 0.009, 0.003, { face: '+z' }),
    matDark
  );
  sightFrame.position.set(0, L.dispCenterY - 0.018, L.dispFrontZ + 0.002);
  animGroup.add(sightFrame);

  const sightGelStrip = makeMesh('dispenser_sight_gel', makeRoundedBox(0.026, 0.088, 0.006, 0.002, 1, 2.4), matGel);
  sightGelStrip.position.set(0, L.dispCenterY - 0.026, L.dispFrontZ + 0.003);
  animGroup.add(sightGelStrip);

  const sightGlass = makeMesh('dispenser_sight_glass', makeRoundedBox(0.030, 0.108, 0.004, 0.002, 1, 2.4), matGlass, false);
  sightGlass.position.set(0, L.dispCenterY - 0.018, L.dispFrontZ + 0.009);
  animGroup.add(sightGlass);

  const statusLed = markNamedPart(makeMesh('dispenser_status_led', makeRoundedBox(0.068, 0.010, 0.008, 0.003, 1, 2.4), matLed, false));
  statusLed.position.set(0, L.dispTopY - 0.044, L.dispFrontZ + 0.006);
  animGroup.add(statusLed);

  const nozzleGeo = makeLatheProfile([[0, 0], [0.009, 0], [0.011, 0.018], [0.016, 0.028], [0, 0.028]], 10);
  const nozzle = markNamedPart(makeMesh('dispenser_nozzle', nozzleGeo, matSteel));
  nozzle.position.set(0, L.dispTopY - L.dispH - 0.022, L.dispCenterZ + 0.012);
  animGroup.add(nozzle);
  nozzleGeo.dispose();

  const sensorLens = makeMesh('dispenser_ir_sensor', makeRoundedBox(0.032, 0.010, 0.022, 0.004, 1, 2.4), matDark);
  sensorLens.position.set(0, L.dispTopY - L.dispH - 0.003, L.dispFrontZ - 0.028);
  animGroup.add(sensorLens);

  // 5. Articulated Top Refill Lid (lid_pivot at upper-rear rim, clears sign frame at 100% open)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.dispTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const lidMesh = markNamedPart(makeMesh(
    'dispenser_refill_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.006, L.lidThick, L.dispD + 0.006, 0.010, 2, smooth)),
    matShell
  ));
  lidMesh.position.set(0, L.lidThick * 0.5, L.dispCenterZ - L.lidHingeZ);
  lidOffset.add(lidMesh);

  const lidLatch = makeMesh('dispenser_lid_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.014, 0.014, 0.004, 1, 2.5)), matSteel);
  lidLatch.position.set(0, 0.004, L.dispFrontZ - L.lidHingeZ + 0.006);
  lidOffset.add(lidLatch);

  // 6. Articulated Elbow Pump Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.dispTopY - L.dispH + 0.022, L.dispBackZ + 0.022], {
    role: 'pump_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0, 0, 0] });

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pump_lever_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.dispW * 0.5 + 0.012), 0, 0],
      [sx * (L.dispW * 0.5 + 0.012), -0.042, L.dispD + 0.036],
      0.007, matSteel, { parent: leverOffset, embed: 0.008 }
    );
  }
  const leverPad = markNamedPart(makeMesh(
    'pump_lever_pad',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.032, 0.022, 0.036, 0.008, 2, smooth)),
    matTrim
  ));
  leverPad.position.set(0, -0.042, L.dispD + 0.042);
  leverOffset.add(leverPad);

  // 7. Optional Clinical Instruction Signboard (hasInfoSign)
  if (L.hasInfoSign) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `sign_riser_${tag}`,
        [sx * 0.022, L.colTopY - 0.08, -L.upperPostD * 0.5 - 0.004],
        [sx * 0.022, L.signCenterY - L.signH * 0.35, L.signZ],
        0.008, matSteel, { parent: animGroup, embed: 0.014 }
      );
    }

    const signFrame = markNamedPart(makeMesh(
      'clinic_info_sign_frame',
      bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.010, 2, smooth)),
      matDark
    ));
    signFrame.position.set(0, L.signCenterY, L.signZ);
    animGroup.add(signFrame);

    mountSurfaceDecal('clinic_info_sign_front', signFrame, matSignDecal, [L.signW - 0.024, L.signH - 0.024], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const signBackplate = makeMesh('clinic_info_sign_back', makeRoundedBox(L.signW - 0.026, L.signH - 0.026, 0.006, 0.003, 1, 2.5), matShell);
    signBackplate.position.set(0, L.signCenterY, L.signZ - L.signD * 0.5 - 0.002);
    animGroup.add(signBackplate);
  }

  // 8. Optional Hands-Free Foot Pedal & Linkage (hasFootPedal)
  if (L.hasFootPedal) {
    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.baseTopY + 0.036, L.postD * 0.5], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 16] },
      defaultOpenRatio: 0
    }));
    const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_rest_offset', { rot: [0, 0, 0] });

    const pedalBar = makeMesh('foot_pedal_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.016, 0.145, 0.005, 1, 2.5)), matSteel);
    pedalBar.position.set(0, 0, 0.072);
    const pedalTread = markNamedPart(makeMesh('foot_pedal_tread', makeRoundedBox(0.088, 0.018, 0.068, 0.006, 2, 2.4), matRubber));
    pedalTread.position.set(0, 0.008, 0.132);
    pedalOffset.add(pedalBar, pedalTread);

    makeStrutBetween(
      'pedal_linkage_rod',
      [0, L.baseTopY + 0.042, L.postD * 0.5 + 0.016],
      [0, L.trayY - 0.016, L.postD * 0.5 + 0.014],
      0.006, matSteel, { parent: animGroup, embed: 0.012 }
    );
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.dispCenterY + 0.02, L.dispCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.dispCenterZ - L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.trayY + L.trayH * 0.5, L.dispCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([basePlinth, baseFlange], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerPost, upperPost, dispBody], {
    name: 'col_stand_column',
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