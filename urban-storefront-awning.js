// Asset: urban_storefront_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'urban_storefront_awning',
  name: 'Urban Storefront Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_awning', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'storefront', 'awning', 'cafe', 'shop', 'signage', 'street', 'canopy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the cassette hood for mounting small shop signage or planter boxes',
    interior_socket: 'Under-canopy center mount for hanging cafe signage or festive lights',
    slot_1: 'Left under-awning bracket mount for hanging lanterns or small props',
    slot_2: 'Right under-awning bracket mount for hanging lanterns or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_crimson',
      options: ['bistro_crimson', 'emerald_patisserie', 'cobalt_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    awningWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 1.8,
      max: 3.4,
      step: 0.2
    },
    hasSconceLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Bistro Crimson Awning',
      values: {
        colorway: 'bistro_crimson',
        accentColor: '',
        awningWidth: 2.6,
        hasSconceLamps: true,
        hasHangingSign: true,
        openAmount: 0.85,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Retracted Awning',
      values: {
        colorway: 'cobalt_bakery',
        accentColor: '',
        awningWidth: 1.8,
        hasSconceLamps: false,
        hasHangingSign: false,
        openAmount: 0.2,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Patisserie Canopy',
      values: {
        colorway: 'emerald_patisserie',
        accentColor: '',
        awningWidth: 3.4,
        hasSconceLamps: true,
        hasHangingSign: true,
        openAmount: 1.0,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: {
        colorway: 'bistro_crimson',
        accentColor: '#FF9E2C',
        awningWidth: 2.8,
        hasSconceLamps: true,
        hasHangingSign: false,
        openAmount: 0.9,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Bakery Blade Sign Awning',
      values: {
        colorway: 'cobalt_bakery',
        accentColor: '#00E5FF',
        awningWidth: 2.2,
        hasSconceLamps: false,
        hasHangingSign: true,
        openAmount: 0.65,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_menu',
    'cafe_bistro_table_set',
    'wall_mounted_street_lantern',
    'storefront_planter_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'emerald_patisserie', 'cobalt_bakery'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.8, 3.4, 2.6);
  const hasSconceLamps = options.hasSconceLamps !== undefined ? Boolean(options.hasSconceLamps) : true;
  const hasHangingSign = options.hasHangingSign !== undefined ? Boolean(options.hasHangingSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasSconceLamps, hasHangingSign, openAmount, nightMode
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
    bistro_crimson: {
      fabric: '#B8323E',
      stripe: '#F5ECD8',
      iron: '#343B44',
      brass: '#D4A24C',
      wood: '#7A4E2D',
      glow: '#FF9E2C',
      signBg: '#2B221E',
      signText: '#F8E7C8'
    },
    emerald_patisserie: {
      fabric: '#2B6E52',
      stripe: '#F6F0E0',
      iron: '#2E3638',
      brass: '#DFB158',
      wood: '#8A5B36',
      glow: '#FFB347',
      signBg: '#1E332B',
      signText: '#F5ECD8'
    },
    cobalt_bakery: {
      fabric: '#2C5AA0',
      stripe: '#F4F2EB',
      iron: '#363E4A',
      brass: '#C99A49',
      wood: '#8E623A',
      glow: '#FFE08A',
      signBg: '#1E2C42',
      signText: '#F4F2EB'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const stripeCount = Math.max(7, Math.floor(awningWidth / 0.28) | 1);
  const ledgerD = 0.075;
  const ledgerH = 0.34;
  const hoodD = 0.24;
  const hoodH = 0.19;
  const rollerY = 0.54;
  const rollerZ = 0.13;
  const canopyLen = 1.18;
  const canopyThick = 0.042;
  const valanceDrop = 0.21;
  const lowerBracketY = 0.08;
  const armInsetX = awningWidth * 0.5 - 0.24;
  const restSlopeRad = 0.96;
  const openLiftRad = openAmount * 0.64;

  const L = strictLayout({
    awningWidth,
    stripeCount,
    ledgerD,
    ledgerH,
    hoodD,
    hoodH,
    rollerY,
    rollerZ,
    canopyLen,
    canopyThick,
    valanceDrop,
    lowerBracketY,
    armInsetX,
    restSlopeRad,
    openLiftRad,
    hasSconceLamps,
    hasHangingSign
  });

  const matFabric = makeMat('mat_awning_fabric', 'cloth_accent', {
    color: pal.fabric,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_awning_stripe', 'cloth_accent', {
    color: pal.stripe,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matBulb = makeMat('mat_awning_bulb', 'emissive_core', {
    color: '#FFF6E0',
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_awning_led', 'emissive_core', {
    color: '#FFF4DA',
    roughness: 0.18,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.25 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matValanceDecal = makeCanvasDecal('mat_awning_valance_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 20, w - 36, h - 40);
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BISTRO · CAFE', w * 0.5, h * 0.52, w - 68);
  }, { width: 512, height: 128, roughness: 0.58, metalness: 0.08 });

  const matBladeDecal = makeCanvasDecal('mat_awning_blade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 36, 0, Math.PI, false);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5 + 36, h * 0.36 + 10, 14, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.signText;
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.72, w - 52);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_fabric) matByName.mat_awning_fabric.color.set(p.fabric);
    if (matByName.mat_awning_stripe) matByName.mat_awning_stripe.color.set(p.stripe);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_bulb) {
      setDayEmissive(matByName.mat_awning_bulb, gHex, 0.15);
      setNightEmissive(matByName.mat_awning_bulb, gHex, 1.55);
    }
    if (matByName.mat_awning_led) {
      setDayEmissive(matByName.mat_awning_led, gHex, 0.08);
      setNightEmissive(matByName.mat_awning_led, gHex, 1.25);
    }
  });

  // 1. Wall Mounting Ledger & Protective Cassette Hood (wall-back z >= 0)
  const wallMountGroup = makeGroup('wall_mount_assembly');
  animGroup.add(wallMountGroup);

  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningWidth + 0.06, L.ledgerH, L.ledgerD, 0.014, 2, 2.5));
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matIron));
  ledgerMesh.position.set(0, L.rollerY - 0.08, L.ledgerD * 0.5);
  wallMountGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningWidth + 0.02, 0.044, 0.026, 0.008, 2, 2.4));
  const trimBar = makeMesh('awning_ledger_wood_trim', trimBarGeo, matWood);
  trimBar.position.set(0, L.rollerY - 0.18, L.ledgerD + 0.008);
  wallMountGroup.add(trimBar);
  trimBarGeo.dispose();

  const hoodProfile = [
    [0.0, -0.04],
    [L.hoodD, -0.02],
    [L.hoodD - 0.015, L.hoodH * 0.62],
    [L.hoodD * 0.62, L.hoodH],
    [0.0, L.hoodH + 0.025]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.awningWidth + 0.10, 0.012, {
    axis: 'x',
    cornerRadius: 0.018,
    bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_cassette_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.rollerY + 0.02, 0.004);
  wallMountGroup.add(hoodMesh);
  hoodGeo.dispose();

  const dripCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningWidth + 0.14, 0.026, L.hoodD * 0.86, 0.008, 2, 2.5));
  const dripCap = makeMesh('awning_drip_cap', dripCapGeo, matBrass);
  dripCap.position.set(0, L.rollerY + L.hoodH + 0.036, L.hoodD * 0.44);
  wallMountGroup.add(dripCap);
  dripCapGeo.dispose();

  const rollerDrumGeo = makeLatheProfile([
    [0, -L.awningWidth * 0.5],
    [0.056, -L.awningWidth * 0.5],
    [0.058, 0],
    [0.056, L.awningWidth * 0.5],
    [0, L.awningWidth * 0.5]
  ], 14);
  rollerDrumGeo.rotateZ(-Math.PI * 0.5);
  const rollerDrum = markNamedPart(makeMesh('awning_roller_drum', rollerDrumGeo, matFabric));
  rollerDrum.position.set(0, L.rollerY, L.rollerZ);
  wallMountGroup.add(rollerDrum);
  rollerDrumGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.22, L.hoodD + 0.02, 0.010, 2, 2.4));
  const lowerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, 0.044, 0.010, 2, 2.4));
  const boltGeo = new THREE.SphereGeometry(0.013, 8, 6);
  const bracketXs = L.awningWidth >= 3.0 ? [-L.armInsetX, 0, L.armInsetX] : [-L.armInsetX, L.armInsetX];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`cassette_cheek_${tag}`, cheekGeo, matIron);
    cheek.position.set(sx * (L.awningWidth * 0.5 + 0.036), L.rollerY + 0.05, L.hoodD * 0.5 + 0.004);
    wallMountGroup.add(cheek);

    const lowerPlate = markNamedPart(makeMesh(`wall_arm_bracket_${tag}`, lowerPlateGeo, matIron));
    lowerPlate.position.set(sx * L.armInsetX, L.lowerBracketY, 0.022);
    wallMountGroup.add(lowerPlate);

    for (const dy of [-0.045, 0.045]) {
      const bolt = makeMesh(`arm_bracket_bolt_${tag}_${dy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.armInsetX, L.lowerBracketY + dy, 0.046);
      wallMountGroup.add(bolt);
    }

    const vertStrut = makeStrutBetween(
      `wall_back_strut_${tag}`,
      [sx * L.armInsetX, L.lowerBracketY + 0.05, 0.026],
      [sx * L.armInsetX, L.rollerY - 0.16, 0.026],
      0.018,
      matIron,
      { embed: 0.02, parent: wallMountGroup }
    );
    void vertStrut;
  }

  for (const [bIdx, bx] of bracketXs.entries()) {
    const boltTop = makeMesh(`ledger_bolt_${bIdx + 1}`, boltGeo, matBrass);
    boltTop.position.set(bx, L.rollerY - 0.05, L.ledgerD + 0.006);
    wallMountGroup.add(boltTop);
  }
  cheekGeo.dispose();
  lowerPlateGeo.dispose();
  boltGeo.dispose();

  // 2. Manual Hand-Crank Mechanism (lever_pivot on right side -X)
  const crankPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -(L.awningWidth * 0.5 + 0.068),
    L.rollerY - 0.02,
    L.rollerZ
  ], {
    role: 'crank_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const gearHousingGeo = makeLatheProfile([
    [0, -0.024],
    [0.044, -0.024],
    [0.048, 0.0],
    [0.044, 0.024],
    [0, 0.024]
  ], 12);
  gearHousingGeo.rotateZ(-Math.PI * 0.5);
  const gearHousing = makeMesh('crank_gearbox', gearHousingGeo, matBrass);
  crankPivot.add(gearHousing);
  gearHousingGeo.dispose();

  const crankEyeGeo = new THREE.TorusGeometry(0.026, 0.007, 8, 14);
  const crankEye = makeMesh('crank_eyelet', crankEyeGeo, matBrass);
  crankEye.position.set(-0.014, -0.062, 0);
  crankPivot.add(crankEye);
  crankEyeGeo.dispose();

  const crankRodGeo = makeTaperedTube([
    [-0.014, -0.08, 0],
    [-0.014, -0.34, 0.02],
    [-0.075, -0.40, 0.04],
    [-0.075, -0.52, 0.04]
  ], [0.009, 0.009, 0.009, 0.014], 12, 8);
  const crankRod = makeMesh('crank_handle_rod', crankRodGeo, matIron);
  crankPivot.add(crankRod);
  crankRodGeo.dispose();

  // 3. Hinged Retractable Canopy (lid_pivot at upper-rear roller axis -> Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'awning_canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-L.openLiftRad, 0, 0]
  });

  const canopyFrame = makeGroup('canopy_slope_frame');
  canopyFrame.rotation.x = L.restSlopeRad;
  lidOffset.add(canopyFrame);

  const stripeW = L.awningWidth / L.stripeCount;
  const stripeGeo = makeRoundedBox(stripeW * 0.992, L.canopyThick, L.canopyLen, 0.010, 2, 2.3);
  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.awningWidth * 0.5 + (i + 0.5) * stripeW;
    const isPrimary = i % 2 === 0;
    const panel = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, isPrimary ? matFabric : matStripe);
    panel.position.set(sx, 0.024, L.canopyLen * 0.5);
    canopyFrame.add(panel);
  }
  stripeGeo.dispose();

  const frontBarGeo = makeLatheProfile([
    [0, -L.awningWidth * 0.5 - 0.03],
    [0.028, -L.awningWidth * 0.5 - 0.03],
    [0.032, 0],
    [0.028, L.awningWidth * 0.5 + 0.03],
    [0, L.awningWidth * 0.5 + 0.03]
  ], 12);
  frontBarGeo.rotateZ(-Math.PI * 0.5);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.position.set(0, 0.0, L.canopyLen);
  canopyFrame.add(frontBar);
  frontBarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.034, 0.008],
    [0.022, 0.026],
    [0.038, 0.052],
    [0.026, 0.074],
    [0, 0.088]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`front_bar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.awningWidth * 0.5 + 0.028), 0.0, L.canopyLen);
    canopyFrame.add(finial);
  }
  finialGeo.dispose();

  // Internal under-canopy rafters bridging roller to front bar
  for (const [rIdx, rx] of bracketXs.entries()) {
    makeStrutBetween(
      `awning_rafter_${rIdx + 1}`,
      [rx, -0.006, 0.02],
      [rx, -0.006, L.canopyLen - 0.01],
      0.016,
      matIron,
      { embed: 0.02, parent: canopyFrame }
    );
  }

  // Side canvas gusset flaps (beveled extrude along X)
  const gussetPts = [
    [0.04, 0.02],
    [L.canopyLen - 0.02, 0.02],
    [L.canopyLen - 0.02, -0.18],
    [0.04, -0.34]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.022, 0.005, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`awning_side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFabric);
    gusset.position.set(sx * (L.awningWidth * 0.5 - 0.018), 0.0, 0.0);
    canopyFrame.add(gusset);
  }
  gussetGeo.dispose();

  // Hanging Valance Apron (counter-rotated to hang vertically at default open angle)
  const valanceHost = makeGroup('awning_valance_host');
  valanceHost.position.set(0, -0.012, L.canopyLen + 0.014);
  valanceHost.rotation.x = -(L.restSlopeRad - L.openLiftRad);
  canopyFrame.add(valanceHost);

  const valanceBoardGeo = makeRoundedBox(L.awningWidth, L.valanceDrop * 0.72, 0.024, 0.007, 2, 2.3);
  const valanceBoard = markNamedPart(makeMesh('awning_valance_board', valanceBoardGeo, matFabric));
  valanceBoard.position.set(0, -L.valanceDrop * 0.36, 0);
  valanceHost.add(valanceBoard);
  valanceBoardGeo.dispose();

  const scallopGeo = makeLatheProfile([
    [0, -0.012],
    [stripeW * 0.48, -0.012],
    [stripeW * 0.48, 0.012],
    [0, 0.012]
  ], 10);
  scallopGeo.rotateX(Math.PI * 0.5);
  const trimPipingGeo = makeRoundedBox(L.awningWidth + 0.016, 0.022, 0.032, 0.006, 2, 2.4);
  const valanceTopPiping = makeMesh('awning_valance_piping', trimPipingGeo, matStripe);
  valanceTopPiping.position.set(0, -0.008, 0.002);
  valanceHost.add(valanceTopPiping);
  trimPipingGeo.dispose();

  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.awningWidth * 0.5 + (i + 0.5) * stripeW;
    const lobe = makeMesh(`awning_valance_lobe_${i + 1}`, scallopGeo, i % 2 === 0 ? matFabric : matStripe);
    lobe.position.set(sx, -L.valanceDrop * 0.70, 0.0);
    valanceHost.add(lobe);
  }
  scallopGeo.dispose();

  mountSurfaceDecal('awning_valance_sign_decal', valanceBoard, matValanceDecal, [Math.min(1.24, L.awningWidth * 0.52), L.valanceDrop * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: valanceHost
  });

  // 4. Coupled Telescoping Support Arms (wall bracket -> moving canopy underside)
  const frontAnchorDist = L.canopyLen * 0.84;
  const localArmAnchorOnOffset = [
    0,
    -Math.sin(L.restSlopeRad) * frontAnchorDist - Math.cos(L.restSlopeRad) * 0.024,
    Math.cos(L.restSlopeRad) * frontAnchorDist - Math.sin(L.restSlopeRad) * 0.024
  ];

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `support_arm_${tag}`,
      animGroup,
      [sx * L.armInsetX, L.lowerBracketY, 0.042],
      lidOffset,
      [sx * L.armInsetX, localArmAnchorOnOffset[1], localArmAnchorOnOffset[2]],
      [0.020, 0.013],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.018, overlapRatio: 0.55, maxStrokeRatio: 1.85 }
    );
  }

  // 5. Optional Gooseneck Storefront Sconce Lamps & Under-Cassette LED Strip (Structure Knob 1)
  if (L.hasSconceLamps) {
    const lampXs = L.awningWidth >= 3.0
      ? [-L.awningWidth * 0.34, 0, L.awningWidth * 0.34]
      : [-L.awningWidth * 0.28, L.awningWidth * 0.28];

    const roseGeo = makeLatheProfile([
      [0, 0],
      [0.048, 0],
      [0.044, 0.018],
      [0.024, 0.032],
      [0, 0.032]
    ], 12);
    roseGeo.rotateX(Math.PI * 0.5);

    const neckGeo = makeTaperedTube([
      [0, 0, 0.01],
      [0, 0.08, 0.14],
      [0, 0.16, 0.36],
      [0, 0.10, 0.54],
      [0, 0.01, 0.58]
    ], 0.014, 14, 8);

    const shadeGeo = makeLatheProfile([
      [0, 0.11],
      [0.034, 0.10],
      [0.048, 0.068],
      [0.125, 0.014],
      [0.138, 0.0],
      [0.116, -0.008],
      [0.034, 0.064],
      [0, 0.072]
    ], 16);

    const bulbGeo = new THREE.SphereGeometry(0.044, 12, 10);

    for (const [lIdx, lx] of lampXs.entries()) {
      const mountY = L.rollerY + L.hoodH + 0.048;
      const rose = makeMesh(`sconce_rose_${lIdx + 1}`, roseGeo, matBrass);
      rose.position.set(lx, mountY, 0.012);
      wallMountGroup.add(rose);

      const neck = makeMesh(`sconce_gooseneck_${lIdx + 1}`, neckGeo, matIron);
      neck.position.set(lx, mountY, 0.016);
      wallMountGroup.add(neck);

      const shade = markNamedPart(makeMesh(`sconce_shade_${lIdx + 1}`, shadeGeo, matIron));
      shade.position.set(lx, mountY - 0.085, 0.596);
      wallMountGroup.add(shade);

      const bulb = makeMesh(`sconce_bulb_${lIdx + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(lx, mountY - 0.082, 0.596);
      wallMountGroup.add(bulb);
    }

    const ledStripGeo = makeRoundedBox(L.awningWidth - 0.24, 0.022, 0.026, 0.006, 1, 2.2);
    const ledStrip = markNamedPart(makeMesh('awning_under_led_strip', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.rollerY - 0.235, L.ledgerD + 0.004);
    wallMountGroup.add(ledStrip);
    ledStripGeo.dispose();

    roseGeo.dispose();
    neckGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
  }

  // 6. Optional Wrought-Iron Side Scroll Bracket & Hanging Blade Sign (Structure Knob 2 · Hero Asymmetry)
  if (L.hasHangingSign) {
    const signBaseX = L.awningWidth * 0.5 + 0.042;
    const signBaseY = L.rollerY - 0.14;
    const signGroup = makeGroup('hanging_blade_sign_group');
    signGroup.position.set(signBaseX, signBaseY, 0.036);
    wallMountGroup.add(signGroup);

    const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.30, 0.072, 0.008, 2, 2.4));
    const wallPlate = makeMesh('sign_bracket_plate', wallPlateGeo, matIron);
    wallPlate.position.set(0, 0, 0);
    signGroup.add(wallPlate);
    wallPlateGeo.dispose();

    const armBarGeo = makeTaperedTube([
      [0.0, 0.09, 0.0],
      [0.24, 0.09, 0.0],
      [0.46, 0.09, 0.0],
      [0.52, 0.13, 0.0]
    ], [0.014, 0.013, 0.012, 0.010], 10, 8);
    const armBar = makeMesh('sign_bracket_arm', armBarGeo, matIron);
    signGroup.add(armBar);
    armBarGeo.dispose();

    const scrollGeo = makeTaperedTube([
      [0.01, -0.09, 0.0],
      [0.14, -0.04, 0.0],
      [0.24, 0.04, 0.0],
      [0.34, 0.085, 0.0]
    ], 0.010, 12, 8);
    const scrollMesh = makeMesh('sign_bracket_scroll', scrollGeo, matBrass);
    signGroup.add(scrollMesh);
    scrollGeo.dispose();

    for (const [cIdx, cx] of [0.14, 0.38].entries()) {
      makeStrutBetween(
        `sign_chain_${cIdx + 1}`,
        [cx, 0.088, 0.0],
        [cx, -0.025, 0.0],
        0.008,
        matBrass,
        { embed: 0.012, parent: signGroup }
      );
    }

    const signBoardGeo = makeRecessedPanel(0.36, 0.32, 0.036, 0.026, 0.008, 0.008, { upAxis: '+z' });
    const signBoard = markNamedPart(makeMesh('hanging_blade_sign', signBoardGeo, matWood));
    signBoard.position.set(0.26, -0.18, 0.0);
    signGroup.add(signBoard);
    signBoardGeo.dispose();

    mountSurfaceDecal('blade_sign_decal_front', signBoard, matBladeDecal, [0.29, 0.25], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: signGroup
    });
    mountSurfaceDecal('blade_sign_decal_back', signBoard, matBladeDecal, [0.29, 0.25], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: signGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', wallMountGroup, [0, L.rollerY + L.hoodH + 0.052, L.hoodD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', lidOffset, [0, -0.16, L.canopyLen * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', wallMountGroup, [L.armInsetX, L.lowerBracketY - 0.06, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', wallMountGroup, [-L.armInsetX, L.lowerBracketY - 0.06, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(wallMountGroup, {
    name: 'col_awning_wall_cassette',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lidOffset, {
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}