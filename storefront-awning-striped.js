// Asset: storefront_awning_striped | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted Parisian striped storefront awning with hinged canopy, scalloped valance, wrought-iron scrolls, hand crank & warm cafe globe lights.

export const meta = {
  id: 'storefront_awning_striped',
  name: 'Striped Storefront Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'articulated_canopy', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['storefront', 'awning', 'striped', 'cafe', 'shop', 'signage', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor centered on the fascia ledger beam (+Z outward)',
    slot_1: 'Left under-awning hook for hanging cafe lanterns or flower baskets',
    slot_2: 'Right under-awning hook for hanging cafe lanterns or flower baskets',
    top_stack: 'Top fascia hood ledge for small signage or perched props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_crimson',
      options: ['bistro_crimson', 'patisserie_mint', 'espresso_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    awningWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.6,
      max: 3.2,
      step: 0.2
    },
    stripeCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 5,
      max: 13,
      step: 2
    },
    hasSideCurtains: {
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
      label: 'Classic Bistro Awning',
      values: {
        colorway: 'bistro_crimson',
        accentColor: '',
        awningWidth: 2.4,
        stripeCount: 9,
        hasSideCurtains: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Window Canopy',
      values: {
        colorway: 'patisserie_mint',
        accentColor: '',
        awningWidth: 1.6,
        stripeCount: 5,
        hasSideCurtains: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Cafe Terrace',
      values: {
        colorway: 'espresso_navy',
        accentColor: '',
        awningWidth: 3.2,
        stripeCount: 13,
        hasSideCurtains: true,
        openAmount: 0.2,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: {
        colorway: 'bistro_crimson',
        accentColor: '#FF9E2C',
        awningWidth: 2.6,
        stripeCount: 9,
        hasSideCurtains: true,
        openAmount: 0.3,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Side Market Shade',
      values: {
        colorway: 'patisserie_mint',
        accentColor: '#FFD166',
        awningWidth: 2.2,
        stripeCount: 7,
        hasSideCurtains: false,
        openAmount: 0.6,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cafe_chalkboard_menu',
    'wall_mounted_cafe_lantern',
    'wooden_flower_windowbox',
    'brass_shop_sign_bracket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'patisserie_mint', 'espresso_navy'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.6, 3.2, 2.4);
  const rawStripes = clampInt(options.stripeCount, 5, 13, 9);
  const stripeCount = rawStripes % 2 === 0 ? Math.min(13, rawStripes + 1) : rawStripes;
  const hasSideCurtains = options.hasSideCurtains !== undefined ? Boolean(options.hasSideCurtains) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, stripeCount, hasSideCurtains, openAmount, nightMode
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
    bistro_crimson:  { stripeA: '#C23846', stripeB: '#F7EFE0', wood: '#6E4526', iron: '#353C46', brass: '#D8A64A', bulb: '#FF9E2C' },
    patisserie_mint: { stripeA: '#3B9678', stripeB: '#FAF4E8', wood: '#8B5E38', iron: '#3F4954', brass: '#E2B456', bulb: '#FFD166' },
    espresso_navy:   { stripeA: '#2B4A78', stripeB: '#F4ECDC', wood: '#5A3820', iron: '#2F343D', brass: '#D49E44', bulb: '#FFA83E' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const w = awningWidth;
  const halfW = w * 0.5;
  const projD = clamp(0.88 + (w - 1.6) * 0.14, 0.88, 1.12, 0.98);
  const dropH = projD * 0.44;
  const valanceH = 0.21;
  const mountY = 0.88;
  const pivotZ = 0.105;
  const ledgerD = 0.075;
  const ledgerH = 0.16;
  const rRoller = 0.044;
  const rBar = 0.019;
  const rBulb = 0.025;
  const rBolt = 0.012;
  const stripeW = w / stripeCount;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    w, halfW, projD, dropH, valanceH, mountY, pivotZ,
    ledgerD, ledgerH, rRoller, rBar, rBulb, rBolt,
    stripeW, stripeCount, hasSideCurtains, openAmount, smoothVal
  });

  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'primary_surface', {
    color: pal.stripeB, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matUnderLiner = makeMat('mat_awning_liner', 'secondary_trim', {
    color: '#3B342E', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBulb = makeMat('mat_awning_bulb', 'emissive_core', {
    color: '#FFF4DC', roughness: 0.14, metalness: 0.06,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.14,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_awning_sign_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, cw - 24, ch - 24);
    ctx2d.strokeStyle = '#F7EFE0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, cw - 48, ch - 48);

    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFÉ BISTRO', cw * 0.5, ch * 0.44, cw - 84);

    ctx2d.fillStyle = '#D8A64A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('★  OPEN DAILY  ★', cw * 0.5, ch * 0.74, cw - 100);
  }, {
    width: 512,
    height: 192,
    roughness: 0.36,
    metalness: 0.12,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_bulb) {
      setDayEmissive(matByName.mat_awning_bulb, bHex, 0.14);
      setNightEmissive(matByName.mat_awning_bulb, bHex, 1.45);
    }
    if (matByName.mat_awning_sign_decal) {
      setDayEmissive(matByName.mat_awning_sign_decal, bHex, 0.04);
      setNightEmissive(matByName.mat_awning_sign_decal, bHex, 0.42);
    }
  });

  // 1. Wall Ledger Beam & Top Rain Flashing Hood
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.14, L.ledgerH, L.ledgerD, 0.015, 2, L.smoothVal));
  const ledgerMesh = markNamedPart(makeMesh('awning_ledger_beam', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.mountY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const hoodPts = [
    [0.005, 0.042],
    [0.195, 0.008],
    [0.195, -0.014],
    [0.025, 0.018],
    [0.005, 0.018]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.w + 0.18, 0.007, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_top_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.mountY + L.ledgerH * 0.5 - 0.012, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  // 2. Rolled Canvas Drum & Brass End Caps
  const rollerLen = L.w + 0.04;
  const rollerGeo = makeLatheProfile([
    [0, -rollerLen * 0.5],
    [L.rRoller * 0.92, -rollerLen * 0.5],
    [L.rRoller, -rollerLen * 0.47],
    [L.rRoller * 0.98, 0],
    [L.rRoller, rollerLen * 0.47],
    [L.rRoller * 0.92, rollerLen * 0.5],
    [0, rollerLen * 0.5]
  ], 16);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matStripeB));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.mountY - 0.01, L.pivotZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028],
    [L.rRoller * 1.12, -0.028],
    [L.rRoller * 1.16, -0.012],
    [L.rRoller * 1.08, 0.012],
    [L.rRoller * 0.72, 0.026],
    [0, 0.028]
  ], 14));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`awning_roller_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.halfW + 0.028), L.mountY - 0.01, L.pivotZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 3. Wall-Mounted Wrought-Iron Escutcheon Brackets, Bolts & Decorative Scrolls
  const platePts = [
    [-0.032, 0.055],
    [0.032, 0.055],
    [0.026, -0.44],
    [0.0, -0.49],
    [-0.026, -0.44]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.024, 0.005, {
    axis: 'z', cornerRadius: 0.008, bevelSegments: 1
  }));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.058, 0.095, 0.009, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.halfW - 0.045);

    const plate = markNamedPart(makeMesh(`wall_bracket_plate_${tag}`, plateGeo, matIron));
    plate.position.set(bx, L.mountY - 0.06, 0.016);
    animGroup.add(plate);

    const knuckle = makeMesh(`wall_hinge_knuckle_${tag}`, knuckleGeo, matIron);
    knuckle.position.set(bx, L.mountY - 0.01, 0.068);
    animGroup.add(knuckle);

    for (const [bi, by] of [[1, L.mountY - 0.015], [2, L.mountY - 0.44]]) {
      const bolt = makeMesh(`wall_bracket_bolt_${tag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(bx, by, 0.032);
      animGroup.add(bolt);
    }

    // Diagonal brace & decorative wrought-iron scroll under bracket
    makeStrutBetween(
      `wall_bracket_brace_${tag}`,
      [bx, L.mountY - 0.44, 0.026],
      [bx, L.mountY - 0.05, 0.24],
      [0.014, 0.013],
      matIron,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );

    const scrollPts = [
      [bx, L.mountY - 0.36, 0.03],
      [bx, L.mountY - 0.30, 0.115],
      [bx, L.mountY - 0.21, 0.145],
      [bx, L.mountY - 0.15, 0.095],
      [bx, L.mountY - 0.19, 0.055],
      [bx, L.mountY - 0.24, 0.075]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.009, 0.009, 0.008, 0.007, 0.006, 0.005], 18, 6, { capEnds: true });
    const scrollMesh = makeMesh(`wall_iron_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  plateGeo.dispose();
  boltGeo.dispose();
  knuckleGeo.dispose();

  if (L.w >= 2.2) {
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.01, 0.02], [0.12, 0.02], [0.10, -0.05], [0.05, -0.18], [0.01, -0.22]
    ], 0.032, 0.005, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }));
    const corbel = makeMesh('wall_center_corbel', corbelGeo, matIron);
    corbel.position.set(0, L.mountY - 0.05, 0.015);
    animGroup.add(corbel);
    corbelGeo.dispose();
  }

  // 4. Hero Top Fascia Crest Signboard & 512px Canvas Decal
  const signW = Math.min(L.w * 0.56, 1.24);
  const signH = 0.30;
  const signY = L.mountY + L.ledgerH * 0.5 + signH * 0.5 + 0.048;
  const signZ = 0.095;

  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.042, 0.014, 2, 2.5));
  const signFrame = markNamedPart(makeMesh('awning_sign_plaque', signFrameGeo, matIron));
  signFrame.position.set(0, signY, signZ);
  animGroup.add(signFrame);
  signFrameGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `awning_sign_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (signW * 0.34), L.mountY + L.ledgerH * 0.5 + 0.005, signZ],
      [sx * (signW * 0.34), signY - signH * 0.45, signZ],
      0.013,
      matBrass,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
  }

  mountSurfaceDecal('awning_sign_decal', signFrame, matSignDecal, [signW - 0.048, signH - 0.044], {
    face: '+z',
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Right-Side Manual Crank Assembly (Hero Asymmetry, Zeroed lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - 0.068, L.mountY - 0.01, L.pivotZ], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: L.openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [L.openAmount * Math.PI * 2, 0, 0] });

  const crankShaftGeo = makeLatheProfile([
    [0, -0.025], [0.015, -0.025], [0.018, 0.018], [0, 0.020]
  ], 10);
  const crankShaft = makeMesh('crank_gear_boss', crankShaftGeo, matIron);
  crankShaft.rotation.z = Math.PI * 0.5;
  leverOffset.add(crankShaft);
  crankShaftGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.17, 0.026, 0.006, 1, 2.8));
  const crankArm = makeMesh('crank_arm', crankArmGeo, matBrass);
  crankArm.position.set(-0.016, -0.072, 0);
  leverOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.011, 0.0], [0.016, 0.02], [0.019, 0.055], [0.015, 0.095], [0, 0.102]
  ], 12);
  const crankGrip = makeMesh('crank_wood_grip', crankGripGeo, matWood);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.018, -0.145, 0);
  leverOffset.add(crankGrip);
  crankGripGeo.dispose();

  // 6. Articulated Striped Canopy (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.mountY - 0.01, L.pivotZ], {
    role: 'awning_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 0.68, 0, 0] });

  // Sculpted catenary-arched stripe profile in YZ plane (u -> +Z, v -> +Y via axis: 'x')
  const canopyThick = 0.024;
  const stripePts = [];
  const segs = 7;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const zPt = t * L.projD;
    const sag = -Math.sin(t * Math.PI) * 0.038;
    const yPt = -t * L.dropH + sag + canopyThick * 0.5;
    stripePts.push([zPt, yPt]);
  }
  for (let i = segs; i >= 0; i--) {
    const t = i / segs;
    const zPt = t * L.projD;
    const sag = -Math.sin(t * Math.PI) * 0.038;
    const yPt = -t * L.dropH + sag - canopyThick * 0.5;
    stripePts.push([zPt, yPt]);
  }
  const stripeGeo = makeBeveledExtrude(stripePts, Math.max(0.06, L.stripeW - 0.005), 0.005, {
    axis: 'x', cornerRadius: 0.004, bevelSegments: 1
  });

  // Scalloped front valance tab in XY plane (axis: 'z')
  const tabHalfW = Math.max(0.03, (L.stripeW - 0.006) * 0.5);
  const archR = Math.min(tabHalfW, L.valanceH * 0.44);
  const straightY = -(L.valanceH - archR);
  const valancePts = [[-tabHalfW, 0.008], [tabHalfW, 0.008], [tabHalfW, straightY]];
  const arcSteps = 7;
  for (let i = 0; i <= arcSteps; i++) {
    const ang = -Math.PI * (i / arcSteps);
    valancePts.push([Math.cos(ang) * tabHalfW, straightY + Math.sin(ang) * archR]);
  }
  const valanceGeo = makeBeveledExtrude(valancePts, 0.018, 0.004, {
    axis: 'z', cornerRadius: 0.003, bevelSegments: 1
  });

  for (let idx = 0; idx < L.stripeCount; idx++) {
    const isPrimary = idx % 2 === 0;
    const matPanel = isPrimary ? matStripeA : matStripeB;
    const cx = -L.halfW + (idx + 0.5) * L.stripeW;

    const stripeMesh = makeMesh(`awning_stripe_${idx + 1}`, stripeGeo, matPanel);
    stripeMesh.position.set(cx, 0, 0);
    lidOffset.add(stripeMesh);

    const valanceMesh = makeMesh(`awning_valance_${idx + 1}`, valanceGeo, matPanel);
    valanceMesh.position.set(cx, -L.dropH - 0.006, L.projD - 0.004);
    lidOffset.add(valanceMesh);
  }
  stripeGeo.dispose();
  valanceGeo.dispose();

  // Dark canvas under-liner (offset beneath stripes for zero Z-fighting and clean underside)
  const linerPts = [];
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    const zPt = 0.02 + t * (L.projD - 0.045);
    const sag = -Math.sin(t * Math.PI) * 0.038;
    linerPts.push([zPt, -t * L.dropH + sag - canopyThick * 0.5 - 0.008]);
  }
  for (let i = 6; i >= 0; i--) {
    const t = i / 6;
    const zPt = 0.02 + t * (L.projD - 0.045);
    const sag = -Math.sin(t * Math.PI) * 0.038;
    linerPts.push([zPt, -t * L.dropH + sag - canopyThick * 0.5 - 0.020]);
  }
  const linerGeo = makeBeveledExtrude(linerPts, L.w - 0.05, 0.002, { axis: 'x', bevelSegments: 1 });
  const linerMesh = markNamedPart(makeMesh('awning_under_liner', linerGeo, matUnderLiner));
  lidOffset.add(linerMesh);
  linerGeo.dispose();

  // 7. Front Lead Bar, Brass Finials & Lateral Support Arms
  const barLen = L.w + 0.04;
  const frontBarGeo = makeLatheProfile([
    [0, -barLen * 0.5],
    [L.rBar, -barLen * 0.5],
    [L.rBar, barLen * 0.5],
    [0, barLen * 0.5]
  ], 12);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.rotation.z = -Math.PI * 0.5;
  frontBar.position.set(0, -L.dropH - 0.016, L.projD - 0.026);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBar * 1.15, 0], [L.rBar * 1.45, 0.016],
    [L.rBar * 1.10, 0.038], [L.rBar * 1.38, 0.056],
    [L.rBar * 0.65, 0.078], [0, 0.086]
  ], 12));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = makeMesh(`awning_finial_${tag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfW + 0.016), -L.dropH - 0.016, L.projD - 0.026);
    lidOffset.add(finial);

    makeStrutBetween(
      `awning_support_arm_${tag}`,
      [sx * (L.halfW - 0.045), -0.022, 0.0],
      [sx * (L.halfW - 0.045), -L.dropH - 0.016, L.projD - 0.026],
      [0.015, 0.014],
      matIron,
      { embed: 0.014, radialSeg: 8, parent: lidOffset }
    );
  }
  finialGeo.dispose();

  // Mid-span under-rafter tension bar
  makeStrutBetween(
    'awning_mid_tension_bar',
    [-L.halfW + 0.045, -L.dropH * 0.52 - 0.045, L.projD * 0.5],
    [L.halfW - 0.045, -L.dropH * 0.52 - 0.045, L.projD * 0.5],
    0.012,
    matIron,
    { embed: 0.012, radialSeg: 8, parent: lidOffset }
  );

  // 8. Optional Side Gusset Curtains + Brass Grommet Trim (Structure Knob)
  if (L.hasSideCurtains) {
    const gussetPts = [
      [0.02, -0.018],
      [L.projD - 0.012, -L.dropH - 0.014],
      [L.projD - 0.012, -L.dropH - L.valanceH * 0.72],
      [0.02, -L.dropH - L.valanceH * 0.36]
    ];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.016, 0.004, {
      axis: 'x', cornerRadius: 0.006, bevelSegments: 1
    });
    const trimPts = [
      [0.024, -L.dropH - L.valanceH * 0.36],
      [L.projD - 0.014, -L.dropH - L.valanceH * 0.72],
      [L.projD - 0.014, -L.dropH - L.valanceH * 0.72 - 0.022],
      [0.024, -L.dropH - L.valanceH * 0.36 - 0.022]
    ];
    const trimGeo = makeBeveledExtrude(trimPts, 0.020, 0.003, {
      axis: 'x', cornerRadius: 0.003, bevelSegments: 1
    });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const gusset = markNamedPart(makeMesh(`awning_side_curtain_${tag}`, gussetGeo, matStripeA));
      gusset.position.set(sx * (L.halfW - 0.014), 0, 0);
      lidOffset.add(gusset);

      const trim = makeMesh(`awning_side_trim_${tag}`, trimGeo, matStripeB);
      trim.position.set(sx * (L.halfW - 0.014), 0, 0);
      lidOffset.add(trim);
    }
    gussetGeo.dispose();
    trimGeo.dispose();
  }

  // 9. Warm Cafe Globe String Lights tucked under Front Lead Bar
  const bulbCount = clampInt(Math.round(L.w * 2.2), 5, 7, 5);
  const wirePts = [];
  const wireZ = L.projD - 0.052;
  const wireBaseY = -L.dropH - 0.036;
  const spanHalf = L.halfW - 0.14;
  for (let i = 0; i <= 16; i++) {
    const t = i / 16;
    const xPos = -spanHalf + t * (spanHalf * 2);
    const droop = -Math.sin(t * Math.PI) * 0.028;
    wirePts.push([xPos, wireBaseY + droop, wireZ]);
  }
  const wireGeo = makeTaperedTube(wirePts, 0.005, 18, 6, { capEnds: true });
  const wireMesh = makeMesh('awning_light_wire', wireGeo, matIron);
  lidOffset.add(wireMesh);
  wireGeo.dispose();

  const socketGeo = makeLatheProfile([
    [0, 0.014], [0.009, 0.014], [0.012, -0.004], [0.010, -0.012], [0, -0.012]
  ], 10);
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);

  for (let i = 0; i < bulbCount; i++) {
    const t = bulbCount === 1 ? 0.5 : i / (bulbCount - 1);
    const xPos = -spanHalf + t * (spanHalf * 2);
    const droop = -Math.sin(t * Math.PI) * 0.028;
    const by = wireBaseY + droop;

    const sock = makeMesh(`awning_bulb_socket_${i + 1}`, socketGeo, matBrass);
    sock.position.set(xPos, by - 0.010, wireZ);
    lidOffset.add(sock);

    const bulb = makeMesh(`awning_cafe_bulb_${i + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(xPos, by - 0.038, wireZ);
    lidOffset.add(bulb);
  }
  socketGeo.dispose();
  bulbGeo.dispose();

  // 10. Standard Sockets & Colliders
  addSocket('wall_mount', animGroup, [0, L.mountY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [-L.halfW * 0.72, -L.dropH - 0.032, L.projD - 0.055], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', lidOffset, [L.halfW * 0.72, -L.dropH - 0.032, L.projD - 0.055], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.mountY + L.ledgerH * 0.5 + 0.032, 0.085], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ledgerMesh, hoodMesh, signFrame], {
    name: 'col_awning_wall_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(lidOffset, {
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: lidOffset,
    layer: 'architecture'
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