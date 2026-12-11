// Asset: hospital_oxygen_tank | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'hospital_oxygen_tank',
  name: 'Hospital Oxygen Tank',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'medical_equipment', 'rotatable_valve', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'oxygen', 'tank', 'cylinder', 'icu', 'clinical_lab_pro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    pipe_port: 'Barbed medical oxygen outlet port for attaching masks or ventilator tubing',
    interior_socket: 'Rear cart basket or collar hook slot for small clinical accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_green',
      options: ['medical_green', 'iso_white', 'icu_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasTrolleyCart: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHumidifier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
      label: 'Clinical Green E-Cylinder Cart',
      values: { colorway: 'medical_green', accentColor: '', tankHeight: 1.08, hasTrolleyCart: true, hasHumidifier: true, valveOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Standalone Cylinder',
      values: { colorway: 'iso_white', accentColor: '', tankHeight: 0.80, hasTrolleyCart: false, hasHumidifier: false, valveOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall ICU Reserve Tank',
      values: { colorway: 'icu_teal', accentColor: '', tankHeight: 1.35, hasTrolleyCart: true, hasHumidifier: true, valveOpen: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ward Active Flow',
      values: { colorway: 'icu_teal', accentColor: '#00E5FF', tankHeight: 1.15, hasTrolleyCart: true, hasHumidifier: true, valveOpen: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'ISO White Floor Humidifier',
      values: { colorway: 'iso_white', accentColor: '#FF9E2C', tankHeight: 0.95, hasTrolleyCart: false, hasHumidifier: true, valveOpen: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_iv_drip_stand',
    'hospital_patient_monitor',
    'hospital_crash_cart',
    'hospital_adjustable_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_green', 'iso_white', 'icu_teal'], 'medical_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.80, 1.35, 1.08);
  const hasTrolleyCart = options.hasTrolleyCart !== undefined ? Boolean(options.hasTrolleyCart) : true;
  const hasHumidifier = options.hasHumidifier !== undefined ? Boolean(options.hasHumidifier) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasTrolleyCart, hasHumidifier, valveOpen, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    medical_green: { body: '#2B8A5B', shoulder: '#EBF2F5', cart: '#C4D0DA', brass: '#D4A84E', rubber: '#2C323B', hose: '#7DD4B0', water: '#58C4E8', led: '#00E676' },
    iso_white:     { body: '#E8EFF5', shoulder: '#FFFFFF', cart: '#B8C5D2', brass: '#CFA452', rubber: '#323842', hose: '#7CC6E8', water: '#4FC3F7', led: '#00E5FF' },
    icu_teal:      { body: '#1E7F91', shoulder: '#E4F3F7', cart: '#BCC9D6', brass: '#D6AE58', rubber: '#283038', hose: '#72D5E0', water: '#4DD0E1', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const rTank = clamp(0.115 + (tankHeight - 1.08) * 0.032, 0.104, 0.130, 0.115);
  const rNeck = 0.030;
  const rWheel = 0.078;
  const rGauge = 0.042;
  const rJar = 0.035;
  const rFlow = 0.014;
  const plateH = 0.022;
  const plateY = 0.036;
  const tankBaseY = hasTrolleyCart ? (plateY + plateH * 0.5 + 0.008) : 0.016;
  const bodyCylH = tankHeight * 0.67;
  const shoulderH = tankHeight * 0.17;
  const neckH = 0.052;
  const tankBodyH = bodyCylH + shoulderH + neckH;
  const regBaseY = tankBaseY + tankBodyH;
  const handleY = regBaseY + 0.17;
  const wheelZ = -(rTank + 0.068);
  const wheelX = rTank + 0.056;
  const railX = rTank * 0.72;
  const railZ = -(rTank + 0.034);

  const L = strictLayout({
    tankHeight, rTank, rNeck, rWheel, rGauge, rJar, rFlow,
    plateH, plateY, tankBaseY, bodyCylH, shoulderH, neckH, tankBodyH,
    regBaseY, handleY, wheelZ, wheelX, railX, railZ,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_o2_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22
  });
  const matShoulder = makeMat('mat_o2_shoulder', 'secondary_trim', {
    color: pal.shoulder, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.35
  });
  const matSteel = makeMat('mat_o2_steel', 'metal_hardware', {
    color: pal.cart, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_o2_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_o2_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTire = makeMat('mat_o2_tire', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_o2_grip', 'secondary_trim', {
    color: '#22272F', roughness: 0.84, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matHose = makeMat('mat_o2_hose', 'cloth_accent', {
    color: pal.hose, roughness: 0.48, metalness: 0.02
  });
  const matGlass = makeMat('mat_o2_glass', 'glass_clear', {
    color: '#D8F4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
    side: THREE.FrontSide, depthWrite: false, renderOrder: 6
  });
  const matWater = makeMat('mat_o2_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.04,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.22
  });
  const matLed = makeMat('mat_o2_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matGaugeDial = makeCanvasDecal('mat_o2_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.12);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2B9E62';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.14, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#26303D';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.78 + (i / 10) * Math.PI * 1.44;
      const r0 = i % 2 === 0 ? rad * 0.62 : rad * 0.70;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.86), cy + Math.sin(a) * (rad * 0.86));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#1D2733';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('O2 PSI', cx, cy + rad * 0.44, rad * 1.2);
    ctx2d.fillStyle = '#1E7F91';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('2000', cx, cy - rad * 0.24, rad * 0.9);
    const needleAng = Math.PI * (1.28 + valveOpen * 0.55);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(needleAng) * (rad * 0.66), cy + Math.sin(needleAng) * (rad * 0.66));
    ctx2d.stroke();
    ctx2d.fillStyle = '#26303D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.28, metalness: 0.05, clipCircle: true,
    emissive: '#D8F8FF', emissiveIntensity: nightMode ? 0.72 : 0.06,
    dayEmissive: '#D8F8FF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#B8F2FF', nightEmissiveIntensity: 0.72
  });

  const matTankLabel = makeCanvasDecal('mat_o2_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FBFD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#248255';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.strokeStyle = '#1B5E3F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MEDICAL GAS', w * 0.5, h * 0.17, w - 36);
    ctx2d.fillStyle = '#18242E';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.fillText('OXYGEN', w * 0.5, h * 0.48, w - 40);
    ctx2d.fillStyle = '#248255';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('O2 · USP', w * 0.5, h * 0.66, w - 48);
    ctx2d.fillStyle = '#D93848';
    ctx2d.fillRect(w * 0.14, h * 0.74, w * 0.14, h * 0.14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.195, h * 0.76, w * 0.03, h * 0.10);
    ctx2d.fillRect(w * 0.16, h * 0.795, w * 0.10, h * 0.03);
    ctx2d.fillStyle = '#364654';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OXIDIZER 2.2', w * 0.34, h * 0.81, w * 0.56);
    ctx2d.fillText('KEEP OIL FREE', w * 0.34, h * 0.88, w * 0.56);
  }, { width: 256, height: 320, roughness: 0.42, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_green;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_o2_body) matByName.mat_o2_body.color.set(p.body);
    if (matByName.mat_o2_shoulder) matByName.mat_o2_shoulder.color.set(p.shoulder);
    if (matByName.mat_o2_steel) matByName.mat_o2_steel.color.set(p.cart);
    if (matByName.mat_o2_brass) matByName.mat_o2_brass.color.set(p.brass);
    if (matByName.mat_o2_rubber) matByName.mat_o2_rubber.color.set(p.rubber);
    if (matByName.mat_o2_tire) matByName.mat_o2_tire.color.set(p.rubber);
    if (matByName.mat_o2_hose) matByName.mat_o2_hose.color.set(p.hose);
    if (matByName.mat_o2_water) {
      matByName.mat_o2_water.color.set(p.water);
      setDayEmissive(matByName.mat_o2_water, p.water, 0.04);
      setNightEmissive(matByName.mat_o2_water, p.water, 0.22);
    }
    if (matByName.mat_o2_led) {
      matByName.mat_o2_led.color.set(g);
      setDayEmissive(matByName.mat_o2_led, g, 0.22);
      setNightEmissive(matByName.mat_o2_led, g, 1.45);
    }
    if (matByName.mat_o2_gauge_dial) {
      setDayEmissive(matByName.mat_o2_gauge_dial, '#D8F8FF', 0.06);
      setNightEmissive(matByName.mat_o2_gauge_dial, '#B8F2FF', 0.72);
    }
  });

  // 1. Primary Oxygen Cylinder Body (Watertight Lathe)
  const cylPts = [
    [0, 0],
    [L.rTank * 0.88, 0],
    [L.rTank * 0.98, 0.015],
    [L.rTank, 0.036],
    [L.rTank, L.bodyCylH]
  ];
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    const ang = t * Math.PI * 0.5;
    const rad = L.rNeck + (L.rTank - L.rNeck) * Math.cos(ang);
    const yy = L.bodyCylH + L.shoulderH * Math.sin(ang);
    cylPts.push([rad, yy]);
  }
  cylPts.push([L.rNeck, L.tankBodyH], [0, L.tankBodyH]);

  const tankGeo = makeLatheProfile(cylPts, 24);
  const tankMesh = markNamedPart(makeMesh('oxygen_cylinder_body', tankGeo, matBody));
  tankMesh.position.set(0, L.tankBaseY, 0);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Raised Clinical Color-Coding Shoulder Band
  const bandPts = [];
  for (let i = 0; i <= 5; i++) {
    const t = 0.08 + (i / 5) * 0.72;
    const ang = t * Math.PI * 0.5;
    const rad = L.rNeck + (L.rTank - L.rNeck) * Math.cos(ang) + 0.0055;
    const yy = L.bodyCylH + L.shoulderH * Math.sin(ang);
    bandPts.push([rad, yy]);
  }
  const bandTop = bandPts[bandPts.length - 1];
  const bandBot = bandPts[0];
  const shoulderBandGeo = makeLatheProfile([
    [bandBot[0] - 0.008, bandBot[1]],
    ...bandPts,
    [bandTop[0] - 0.008, bandTop[1]]
  ], 24);
  const shoulderBand = markNamedPart(makeMesh('cylinder_shoulder_band', shoulderBandGeo, matShoulder));
  shoulderBand.position.set(0, L.tankBaseY, 0);
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  // Cylinder Neck Threaded Collar & Hex Nut
  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * (L.rNeck + 0.014), Math.sin(a) * (L.rNeck + 0.014)]);
  }
  const neckCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.030, 0.004, { axis: 'y', bevelSegments: 1 }));
  const neckCollar = markNamedPart(makeMesh('cylinder_neck_collar', neckCollarGeo, matSteel));
  neckCollar.position.set(0, L.regBaseY - 0.018, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  // Conformed Front Clinical O2 Label Decal
  mountSurfaceDecal('oxygen_front_label', tankMesh, matTankLabel, [L.rTank * 1.12, L.bodyCylH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.02],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Floor Boot (Standalone) OR Rolling Medical Trolley Cart
  if (!hasTrolleyCart) {
    const bootGeo = makeLatheProfile([
      [0, 0],
      [L.rTank + 0.015, 0],
      [L.rTank + 0.018, 0.018],
      [L.rTank + 0.012, 0.088],
      [L.rTank - 0.006, 0.088],
      [L.rTank - 0.006, 0.018],
      [0, 0.018]
    ], 22);
    const bootMesh = markNamedPart(makeMesh('cylinder_rubber_boot', bootGeo, matRubber));
    bootMesh.position.set(0, 0, 0);
    animGroup.add(bootMesh);
    bootGeo.dispose();

    const bumperGeo = new THREE.TorusGeometry(L.rTank + 0.009, 0.011, 8, 22);
    const bumperRing = makeMesh('cylinder_waist_bumper', bumperGeo, matRubber);
    bumperRing.rotation.x = Math.PI / 2;
    bumperRing.position.set(0, L.tankBaseY + L.bodyCylH * 0.86, 0);
    animGroup.add(bumperRing);
    bumperGeo.dispose();

    const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.072, 0.008, 0.003, 1, 2.5));
    const rearTag = makeMesh('cylinder_inspection_tag', rearTagGeo, matShoulder);
    rearTag.position.set(0, L.regBaseY - 0.055, -(L.rNeck + 0.022));
    rearTag.rotation.x = 0.22;
    animGroup.add(rearTag);
    rearTagGeo.dispose();
  } else {
    // Contoured Steel Cradle Base Plate
    const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.38, L.plateH, L.rTank * 2.34, 0.008, 2, L.smoothness));
    const basePlate = markNamedPart(makeMesh('cart_base_plate', basePlateGeo, matSteel));
    basePlate.position.set(0, L.plateY, -0.010);
    animGroup.add(basePlate);
    basePlateGeo.dispose();

    // Anti-Vibration Rubber Cradle Pad
    const padGeo = makeLatheProfile([[0, 0], [L.rTank + 0.006, 0], [L.rTank + 0.004, 0.012], [0, 0.012]], 20);
    const basePad = makeMesh('cart_rubber_pad', padGeo, matRubber);
    basePad.position.set(0, L.plateY + L.plateH * 0.5 - 0.002, 0);
    animGroup.add(basePad);
    padGeo.dispose();

    // Curved Front Retaining Lip
    const lipPts = [];
    for (let i = 0; i <= 8; i++) {
      const a = -Math.PI * 0.44 + (i / 8) * Math.PI * 0.88;
      lipPts.push([Math.sin(a) * (L.rTank + 0.012), L.plateY + L.plateH * 0.5 + 0.024, Math.cos(a) * (L.rTank + 0.012)]);
    }
    const lipGeo = makeTaperedTube(lipPts, 0.011, 12, 8, { profile: 'strap', aspect: 1.8 });
    const frontLip = makeMesh('cart_front_retainer_lip', lipGeo, matSteel);
    animGroup.add(frontLip);
    lipGeo.dispose();

    // Front Rubber Stabilizer Foot (Contacts y = 0)
    const footGeo = makeRoundedBox(L.rTank * 1.15, L.plateY - L.plateH * 0.5 + 0.008, 0.042, 0.008, 2, 2.5);
    const frontFoot = markNamedPart(makeMesh('cart_front_stabilizer_foot', footGeo, matRubber));
    frontFoot.position.set(0, (L.plateY - L.plateH * 0.5 + 0.008) * 0.5, L.rTank * 0.78);
    animGroup.add(frontFoot);
    footGeo.dispose();

    // Rear Twin Upright Frame Rails + Push Handle
    const railBotY = L.plateY + 0.004;
    const handleBackZ = L.railZ - 0.085;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(`cart_upright_${tag}`, [sgn * L.railX, railBotY, L.railZ], [sgn * L.railX, L.handleY - 0.06, L.railZ], 0.012, matSteel, { parent: animGroup, embed: 0.012 });
      makeStrutBetween(`cart_axle_brace_${tag}`, [sgn * L.railX, L.plateY + 0.006, L.railZ], [sgn * (L.wheelX - 0.022), L.rWheel, L.wheelZ], 0.012, matSteel, { parent: animGroup, embed: 0.012 });
      makeStrutBetween(`cart_wheel_gusset_${tag}`, [sgn * L.railX, L.plateY + 0.14, L.railZ], [sgn * (L.wheelX - 0.022), L.rWheel, L.wheelZ], 0.010, matSteel, { parent: animGroup, embed: 0.012 });
    }

    // Ergonomic Curved Push Handle + Knurled Grip
    const handlePts = [
      [-L.railX, L.handleY - 0.068, L.railZ],
      [-L.railX, L.handleY - 0.006, L.railZ - 0.028],
      [-L.railX * 0.78, L.handleY + 0.016, handleBackZ],
      [0, L.handleY + 0.022, handleBackZ - 0.012],
      [L.railX * 0.78, L.handleY + 0.016, handleBackZ],
      [L.railX, L.handleY - 0.006, L.railZ - 0.028],
      [L.railX, L.handleY - 0.068, L.railZ]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0125, 18, 8);
    const pushHandle = markNamedPart(makeMesh('cart_push_handle', handleGeo, matSteel));
    animGroup.add(pushHandle);
    handleGeo.dispose();

    const gripPts = [
      [-L.railX * 0.62, L.handleY + 0.018, handleBackZ - 0.004],
      [0, L.handleY + 0.022, handleBackZ - 0.012],
      [L.railX * 0.62, L.handleY + 0.018, handleBackZ - 0.004]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.018, 10, 10);
    const handleGrip = markNamedPart(makeMesh('cart_handle_grip', gripGeo, matGrip));
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // Horizontal Rear Crossbars
    const strapY = L.tankBaseY + L.bodyCylH * 0.64;
    makeStrutBetween('cart_crossbar_upper', [-L.railX, strapY, L.railZ], [L.railX, strapY, L.railZ], 0.011, matSteel, { parent: animGroup, embed: 0.012 });
    makeStrutBetween('cart_crossbar_lower', [-L.railX, L.tankBaseY + 0.16, L.railZ], [L.railX, L.tankBaseY + 0.16, L.railZ], 0.010, matSteel, { parent: animGroup, embed: 0.012 });

    // Tank Retaining Strap Collar + Quick-Release Clasp
    const strapPts = [];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      strapPts.push([Math.sin(a) * (L.rTank + 0.010), strapY, Math.cos(a) * (L.rTank + 0.010)]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.010, 22, 8, { profile: 'strap', aspect: 2.2, closed: true });
    const tankStrap = markNamedPart(makeMesh('cart_retaining_strap', strapGeo, matRubber));
    animGroup.add(tankStrap);
    strapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.034, 0.024, 0.006, 1, 2.6));
    const claspMesh = makeMesh('cart_strap_clasp', claspGeo, matSteel);
    claspMesh.position.set(0, strapY, L.rTank + 0.016);
    animGroup.add(claspMesh);
    claspGeo.dispose();

    // Rear Axle + Twin Medical Rubber Wheels (Grounded at y = 0)
    makeStrutBetween('cart_rear_axle', [-L.wheelX, L.rWheel, L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.010, matSteel, { parent: animGroup, embed: 0.010 });
    const wheelGeo = makeLatheProfile([
      [0, -0.016], [L.rWheel * 0.86, -0.016], [L.rWheel, -0.010],
      [L.rWheel, 0.010], [L.rWheel * 0.86, 0.016], [0, 0.016]
    ], 18);
    const hubGeo = makeLatheProfile([
      [0, -0.019], [L.rWheel * 0.52, -0.019], [L.rWheel * 0.56, -0.012],
      [L.rWheel * 0.56, 0.012], [L.rWheel * 0.52, 0.019], [0, 0.019]
    ], 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const tire = markNamedPart(makeMesh(`cart_wheel_${tag}`, wheelGeo, matTire));
      tire.rotation.z = Math.PI / 2;
      tire.position.set(sgn * L.wheelX, L.rWheel, L.wheelZ);
      const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI / 2;
      hub.position.set(sgn * L.wheelX, L.rWheel, L.wheelZ);
      animGroup.add(tire, hub);
    }
    wheelGeo.dispose();
    hubGeo.dispose();

    // Rear Stainless Accessory Basket (Back 3/4 Detail)
    const basketY = L.tankBaseY + L.bodyCylH * 0.40;
    const basketGeo = makeRecessedPanel(L.railX * 1.92, 0.115, 0.095, 0.014, 0.092, 0.006, { upAxis: '+y' });
    const rearBasket = markNamedPart(makeMesh('cart_rear_basket', basketGeo, matSteel));
    rearBasket.position.set(0, basketY, L.railZ - 0.056);
    animGroup.add(rearBasket);
    basketGeo.dispose();

    const maskConeGeo = makeLatheProfile([[0.012, 0], [0.032, 0.052], [0.026, 0.052], [0.008, 0.006]], 14);
    const maskCone = makeMesh('basket_o2_mask', maskConeGeo, matHose);
    maskCone.position.set(-0.022, basketY - 0.005, L.railZ - 0.054);
    maskCone.rotation.set(0.32, 0.45, -0.18);
    animGroup.add(maskCone);
    maskConeGeo.dispose();
  }

  // 3. Brass Valve Stem + Articulated Handwheel (lever_pivot)
  const stemGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.024], [0.018, 0.030],
    [0.018, 0.072], [0.014, 0.078], [0.014, 0.104], [0, 0.104]
  ], 14);
  const valveStem = markNamedPart(makeMesh('valve_brass_stem', stemGeo, matBrass));
  valveStem.position.set(0, L.regBaseY - 0.008, 0);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.regBaseY + 0.098, 0], {
    role: 'valve_handwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 180] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, valveOpen * Math.PI * 0.75, 0] });

  const wheelHubGeo = makeLatheProfile([[0, -0.010], [0.018, -0.010], [0.020, 0.012], [0.012, 0.018], [0, 0.018]], 12);
  const handwheelHub = markNamedPart(makeMesh('valve_handwheel_hub', wheelHubGeo, matRubber));
  leverOffset.add(handwheelHub);
  wheelHubGeo.dispose();

  const handwheelRimGeo = new THREE.TorusGeometry(0.044, 0.009, 8, 18);
  const handwheelRim = makeMesh('valve_handwheel_rim', handwheelRimGeo, matBody);
  handwheelRim.rotation.x = Math.PI / 2;
  handwheelRim.position.set(0, 0.004, 0);
  leverOffset.add(handwheelRim);
  handwheelRimGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    makeStrutBetween(`valve_spoke_${i + 1}`, [0, 0.004, 0], [Math.cos(a) * 0.042, 0.004, Math.sin(a) * 0.042], 0.0065, matSteel, { parent: leverOffset, embed: 0.006 });
  }

  const capNutGeo = new THREE.CylinderGeometry(0.009, 0.010, 0.008, 8);
  const capNut = makeMesh('valve_top_cap', capNutGeo, matBrass);
  capNut.position.set(0, 0.020, 0);
  leverOffset.add(capNut);
  capNutGeo.dispose();

  // 4. Dual-Stage Regulator Block + 512px Pressure Gauge + Status LED
  const regY = L.regBaseY + 0.048;
  const regZ = 0.056;
  makeStrutBetween('regulator_inlet_neck', [0, regY, 0.008], [0, regY, regZ - 0.016], 0.014, matBrass, { parent: animGroup, embed: 0.010 });

  const regBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.064, 0.056, 0.010, 2, L.smoothness));
  const regBody = markNamedPart(makeMesh('regulator_body', regBodyGeo, matSteel));
  regBody.position.set(0, regY, regZ);
  animGroup.add(regBody);
  regBodyGeo.dispose();

  const ledBezelGeo = makeRoundedBox(0.044, 0.014, 0.010, 0.003, 1, 2.6);
  const ledBezel = makeMesh('regulator_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(0.014, regY - 0.012, regZ + 0.028);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.034, 0.007, 0.006, 0.002, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('regulator_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0.014, regY - 0.012, regZ + 0.032);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Pressure Gauge Housing, Dial Decal, and Glass Lens
  const gaugeX = -0.044;
  const gaugeY = regY + 0.062;
  const gaugeZ = regZ + 0.006;
  makeStrutBetween('gauge_brass_stem', [gaugeX * 0.65, regY + 0.020, regZ], [gaugeX, gaugeY - L.rGauge + 0.006, gaugeZ], 0.009, matBrass, { parent: animGroup, embed: 0.008 });

  const gaugeGeo = makeLatheProfile([
    [0, -0.014], [L.rGauge * 0.90, -0.014], [L.rGauge, -0.008],
    [L.rGauge, 0.014], [L.rGauge * 0.88, 0.016], [0, 0.016]
  ], 20);
  const gaugeCase = markNamedPart(makeMesh('pressure_gauge_case', gaugeGeo, matBrass));
  gaugeCase.rotation.x = Math.PI / 2;
  gaugeCase.position.set(gaugeX, gaugeY, gaugeZ);
  animGroup.add(gaugeCase);
  gaugeGeo.dispose();

  mountSurfaceDecal('pressure_gauge_dial', gaugeCase, matGaugeDial, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038,
    parent: animGroup
  });

  const lensGeo = makeLatheProfile([[0, 0], [L.rGauge * 0.84, 0], [L.rGauge * 0.78, 0.006], [0, 0.008]], 16);
  const gaugeLens = makeMesh('pressure_gauge_lens', lensGeo, matGlass, false);
  gaugeLens.rotation.x = Math.PI / 2;
  gaugeLens.position.set(gaugeX, gaugeY, gaugeZ + 0.015);
  animGroup.add(gaugeLens);
  lensGeo.dispose();

  // 5. Optional Calibrated Flowmeter, Humidifier Bottle & Coiled Oxygen Tubing
  let portPos = [0.062, regY, regZ];
  if (hasHumidifier) {
    const humX = 0.088;
    const humZ = regZ;
    makeStrutBetween('humidifier_manifold', [0.036, regY, regZ], [humX, regY, humZ], 0.010, matBrass, { parent: animGroup, embed: 0.008 });

    // Flowmeter Base Block & Knurled Control Dial
    const flowBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.040, 0.036, 0.006, 1, 2.6));
    const flowBase = markNamedPart(makeMesh('flowmeter_base', flowBaseGeo, matSteel));
    flowBase.position.set(humX, regY, humZ);
    animGroup.add(flowBase);
    flowBaseGeo.dispose();

    const dialKnobGeo = makeLatheProfile([[0, 0], [0.013, 0], [0.015, 0.008], [0.013, 0.020], [0, 0.020]], 12);
    const flowKnob = makeMesh('flowmeter_control_knob', dialKnobGeo, matBody);
    flowKnob.rotation.x = Math.PI / 2;
    flowKnob.position.set(humX, regY, humZ + 0.016);
    animGroup.add(flowKnob);
    dialKnobGeo.dispose();

    // Vertical Clear Flowmeter Tube + Floating Ball Indicator
    const flowBotY = regY + 0.020;
    const flowH = 0.115;
    const flowTubeGeo = makeLatheProfile([[0, 0], [L.rFlow, 0], [L.rFlow, flowH], [0, flowH]], 14);
    const flowTube = markNamedPart(makeMesh('flowmeter_glass_tube', flowTubeGeo, matGlass, false));
    flowTube.position.set(humX, flowBotY, humZ);
    animGroup.add(flowTube);
    flowTubeGeo.dispose();

    const flowCapGeo = makeLatheProfile([[0, 0], [L.rFlow + 0.004, 0], [L.rFlow + 0.004, 0.016], [0, 0.016]], 12);
    const flowCap = makeMesh('flowmeter_top_cap', flowCapGeo, matBrass);
    flowCap.position.set(humX, flowBotY + flowH - 0.004, humZ);
    animGroup.add(flowCap);
    flowCapGeo.dispose();

    const flowBallGeo = new THREE.SphereGeometry(0.0075, 10, 8);
    const flowBall = makeMesh('flowmeter_indicator_ball', flowBallGeo, matLed, false);
    flowBall.position.set(humX, flowBotY + 0.018 + valveOpen * (flowH - 0.036), humZ);
    animGroup.add(flowBall);
    flowBallGeo.dispose();

    // Humidifier Threaded Cap, Acrylic Jar, Sterile Water & Dip Tube
    const jarTopY = regY - 0.022;
    const jarH = 0.125;
    const jarCapGeo = makeLatheProfile([[0, 0], [L.rJar + 0.004, 0], [L.rJar + 0.004, 0.024], [0.020, 0.028], [0, 0.028]], 16);
    const jarCap = markNamedPart(makeMesh('humidifier_jar_cap', jarCapGeo, matBody));
    jarCap.position.set(humX, jarTopY - 0.022, humZ);
    animGroup.add(jarCap);
    jarCapGeo.dispose();

    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.84, 0], [L.rJar, 0.014],
      [L.rJar, jarH], [0, jarH]
    ], 18);
    const jarMesh = markNamedPart(makeMesh('humidifier_jar_glass', jarGeo, matGlass, false));
    jarMesh.position.set(humX, jarTopY - 0.020 - jarH, humZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const waterH = jarH * 0.56;
    const waterGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.78, 0], [L.rJar * 0.86, 0.010],
      [L.rJar * 0.86, waterH], [0, waterH]
    ], 16);
    const waterMesh = makeMesh('humidifier_sterile_water', waterGeo, matWater);
    waterMesh.position.set(humX, jarTopY - 0.016 - jarH, humZ);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    makeStrutBetween('humidifier_dip_tube', [humX, jarTopY - 0.012, humZ], [humX, jarTopY - jarH + 0.014, humZ], 0.0045, matSteel, { parent: animGroup, embed: 0.004 });

    // Barbed Outlet Nozzle + Flexible Oxygen Hose Loop
    const nozzleY = jarTopY - 0.010;
    makeStrutBetween('oxygen_outlet_barb', [humX + L.rJar - 0.004, nozzleY, humZ], [humX + L.rJar + 0.026, nozzleY, humZ], 0.006, matBrass, { parent: animGroup, embed: 0.004 });
    portPos = [humX + L.rJar + 0.026, nozzleY, humZ];

    const hosePts = [
      [humX + L.rJar + 0.020, nozzleY, humZ],
      [humX + L.rJar + 0.056, nozzleY - 0.035, humZ - 0.010],
      [L.rTank + 0.055, L.tankBaseY + L.bodyCylH * 0.72, 0.018],
      [L.rTank + 0.042, L.tankBaseY + L.bodyCylH * 0.52, -0.028],
      [L.rTank + 0.028, L.tankBaseY + L.bodyCylH * 0.66, -0.055],
      [L.rTank * 0.84, L.tankBaseY + L.bodyCylH * 0.88, -0.058]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0075, 18, 8);
    const hoseMesh = markNamedPart(makeMesh('oxygen_delivery_hose', hoseGeo, matHose));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  } else {
    makeStrutBetween('oxygen_direct_barb', [0.042, regY, regZ], [0.068, regY, regZ], 0.0065, matBrass, { parent: animGroup, embed: 0.005 });
    portPos = [0.068, regY, regZ];
  }

  // 6. Sockets & Analytical Colliders
  addSocket('pipe_port', animGroup, portPos, [0, Math.PI / 2, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, hasTrolleyCart ? [0, L.tankBaseY + L.bodyCylH * 0.40, L.railZ - 0.056] : [0, L.regBaseY + 0.12, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_oxygen_tank_main',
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