// Asset: urban_shop_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable urban storefront awning with scalloped striped canopy, cast-iron hood, and warm bistro sconces.

export const meta = {
  id: 'urban_shop_awning',
  name: 'Urban Shop Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_canopy', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['urban', 'shop', 'awning', 'storefront', 'cafe', 'canopy', 'street', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-mounting datum centered on the awning ledger',
    top_stack: 'Top shelf of the protective metal hood for perched birds or mini roof signs',
    interior_socket: 'Center underside soffit volume for hanging storefront boards or festoon lights',
    slot_1: 'Left front load-bar hanger for flower baskets, lanterns, or sale tags',
    slot_2: 'Right front load-bar hanger for flower baskets, lanterns, or sale tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_crimson',
      options: ['bistro_crimson', 'botanical_sage', 'patisserie_cobalt']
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
      max: 3.6,
      step: 0.2
    },
    hasUnderLamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGussets: {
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
      label: 'Bistro Crimson Awning',
      values: { colorway: 'bistro_crimson', accentColor: '', awningWidth: 2.6, hasUnderLamps: true, hasSideGussets: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Narrow Canopy',
      values: { colorway: 'botanical_sage', accentColor: '', awningWidth: 1.8, hasUnderLamps: false, hasSideGussets: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Corner Marquee',
      values: { colorway: 'patisserie_cobalt', accentColor: '', awningWidth: 3.6, hasUnderLamps: true, hasSideGussets: true, openAmount: 0.1, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', awningWidth: 2.8, hasUnderLamps: true, hasSideGussets: false, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tilted Open-Air Awning',
      values: { colorway: 'botanical_sage', accentColor: '#FFE082', awningWidth: 2.2, hasUnderLamps: false, hasSideGussets: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_easel',
    'wall_mounted_shop_blade_sign',
    'cafe_terrace_planter_box',
    'vintage_gooseneck_wall_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'botanical_sage', 'patisserie_cobalt'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.8, 3.6, 2.6);
  const hasUnderLamps = options.hasUnderLamps !== undefined ? Boolean(options.hasUnderLamps) : true;
  const hasSideGussets = options.hasSideGussets !== undefined ? Boolean(options.hasSideGussets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasUnderLamps, hasSideGussets, openAmount, nightMode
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
    bistro_crimson:    { primary: '#B8333D', cream: '#F4EBD9', iron: '#353C45', brass: '#D4A24C', enamel: '#2A313B', bulb: '#FF9E2C', title: 'CORNER BISTRO' },
    botanical_sage:    { primary: '#3B7A57', cream: '#F3EFE4', iron: '#383E3A', brass: '#CFA052', enamel: '#26382E', bulb: '#FFB347', title: 'BOTANICA SHOP' },
    patisserie_cobalt: { primary: '#2F5FA8', cream: '#F7F1E3', iron: '#323846', brass: '#DFB15B', enamel: '#23304A', bulb: '#FFA834', title: 'PATISSERIE' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const w = awningWidth;
  const halfW = w * 0.5;
  const projD = 1.24;
  const dropH = 0.52;
  const slopeLen = Math.hypot(projD, dropH);
  const slopeRad = Math.atan2(dropH, projD);
  const valanceH = 0.21;
  const wallPlateH = 0.52;
  const cassetteD = 0.22;
  const hingeY = wallPlateH + 0.05;
  const hingeZ = 0.095;
  const hoodTopY = 0.175;
  const rRoller = 0.044;
  const rawStripes = Math.max(7, Math.round(w / 0.25));
  const stripeCount = rawStripes % 2 === 0 ? rawStripes + 1 : rawStripes;
  const stripeW = w / stripeCount;
  const lampCount = w >= 3.0 ? 3 : 2;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    w, halfW, projD, dropH, slopeLen, slopeRad, valanceH,
    wallPlateH, cassetteD, hingeY, hingeZ, hoodTopY, rRoller,
    stripeCount, stripeW, lampCount, hasUnderLamps, hasSideGussets
  });

  const matFabricMain = makeMat('mat_awning_fabric_main', 'cloth_accent', {
    color: pal.primary, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matFabricCream = makeMat('mat_awning_fabric_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_awning_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matEnamel = makeMat('mat_awning_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08, clearcoat: 0.32
  });
  const matBulb = makeMat('mat_awning_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.15,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_awning_sign_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, cw - 32, ch - 32);
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, cw * 0.5, ch * 0.52, cw - 68);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0,
    nightEmissive: '#FFF2CC', nightEmissiveIntensity: 0.38
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_awning_fabric_main) matByName.mat_awning_fabric_main.color.set(p.primary);
    if (matByName.mat_awning_fabric_cream) matByName.mat_awning_fabric_cream.color.set(p.cream);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_enamel) matByName.mat_awning_enamel.color.set(p.enamel);
    if (matByName.mat_awning_bulb) {
      matByName.mat_awning_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_awning_bulb, bHex, 0.15);
      setNightEmissive(matByName.mat_awning_bulb, bHex, 1.55);
    }
    if (matByName.mat_awning_sign_decal) {
      setDayEmissive(matByName.mat_awning_sign_decal, '#000000', 0);
      setNightEmissive(matByName.mat_awning_sign_decal, '#FFF2CC', 0.38);
    }
  });

  // 1. Static wall-mounted ledger, protective rain hood, rear bolts, and corbel brackets
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.08, 0.15, 0.056, 0.012, 2, smoothK));
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matIron));
  ledgerMesh.position.set(0, L.hingeY - 0.015, 0.028);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const rearBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.068, 0.018, 0.008, 1, 2.6));
  const boltOffsets = [-L.halfW + 0.22, -L.halfW * 0.34, L.halfW * 0.34, L.halfW - 0.22];
  for (const [bi, bx] of boltOffsets.entries()) {
    const boltPlate = makeMesh(`awning_rear_anchor_${bi + 1}`, rearBoltGeo, matBrass);
    boltPlate.position.set(bx, L.hingeY - 0.015, 0.004);
    animGroup.add(boltPlate);
  }
  rearBoltGeo.dispose();

  const hoodPts = [
    [0.016, L.hingeY + 0.055],
    [0.016, L.hingeY + L.hoodTopY],
    [0.145, L.hingeY + L.hoodTopY - 0.012],
    [0.245, L.hingeY + 0.115],
    [0.232, L.hingeY + 0.088],
    [0.135, L.hingeY + 0.132],
    [0.048, L.hingeY + 0.128],
    [0.048, L.hingeY + 0.055]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.w + 0.10, 0.008, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_hood_cassette', hoodGeo, matIron));
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w - 0.04, 0.022, 0.042, 0.006, 2, 2.4));
  const topTrim = makeMesh('awning_hood_trim', topTrimGeo, matBrass);
  topTrim.position.set(0, L.hingeY + L.hoodTopY + 0.006, 0.082);
  animGroup.add(topTrim);
  topTrimGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.19, 0.23, 0.014, 2, 2.3));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.028, 0.016], [0.016, 0.032], [0.024, 0.050], [0.010, 0.068], [0, 0.072]
  ], lodSeg(12, 8));
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, L.wallPlateH, 0.036, 0.010, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endX = sx * (L.halfW + 0.048);
    const cap = makeMesh(`awning_cassette_cap_${tag}`, capGeo, matIron);
    cap.position.set(endX, L.hingeY + 0.075, 0.125);
    animGroup.add(cap);

    const finial = makeMesh(`awning_end_finial_${tag}`, finialGeo, matBrass);
    finial.rotation.z = -sx * Math.PI * 0.5;
    finial.position.set(endX + sx * 0.014, L.hingeY + 0.015, L.hingeZ);
    animGroup.add(finial);

    const brX = sx * (L.halfW - 0.12);
    const wallPlate = markNamedPart(makeMesh(`awning_wall_bracket_${tag}`, wallPlateGeo, matIron));
    wallPlate.position.set(brX, L.wallPlateH * 0.5, 0.022);
    animGroup.add(wallPlate);

    for (const [ri, ry] of [0.07, L.wallPlateH - 0.07].entries()) {
      const rv = makeMesh(`awning_bracket_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(brX, ry, 0.042);
      animGroup.add(rv);
    }

    const corbelGeo = makeTaperedTube([
      [brX, 0.08, 0.032],
      [brX, 0.24, 0.115],
      [brX, 0.42, 0.155],
      [brX, L.hingeY - 0.02, L.hingeZ]
    ], [0.018, 0.016, 0.015, 0.018], lodSeg(12, 8), 8, { profile: 'strap', aspect: 1.4 });
    const corbel = makeMesh(`awning_corbel_brace_${tag}`, corbelGeo, matIron);
    animGroup.add(corbel);
    corbelGeo.dispose();

    if (L.hasSideGussets) {
      const scrollGeo = makeTaperedTube([
        [brX, 0.18, 0.042],
        [brX, 0.27, 0.095],
        [brX, 0.34, 0.068],
        [brX, 0.38, 0.118]
      ], 0.0085, lodSeg(12, 8), 8, { profile: 'round' });
      const scroll = makeMesh(`awning_corbel_scroll_${tag}`, scrollGeo, matBrass);
      animGroup.add(scroll);
      scrollGeo.dispose();
    }
  }
  capGeo.dispose();
  finialGeo.dispose();
  wallPlateGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric manual crank gearbox & hanging crank loop on right end
  const gearX = -(L.halfW + 0.072);
  const gearBoxGeo = makeLatheProfile([
    [0, 0], [0.034, 0], [0.038, 0.022], [0.032, 0.056], [0.018, 0.072], [0, 0.072]
  ], lodSeg(12, 8));
  const gearBox = markNamedPart(makeMesh('awning_crank_gearbox', gearBoxGeo, matIron));
  gearBox.position.set(gearX, L.hingeY - 0.065, L.hingeZ);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const crankRing = makeMesh('awning_crank_eyelet', new THREE.TorusGeometry(0.022, 0.0065, 8, 14), matBrass);
  crankRing.position.set(gearX, L.hingeY - 0.088, L.hingeZ);
  animGroup.add(crankRing);

  // 2. Optional under-awning warm bistro gooseneck sconces
  if (L.hasUnderLamps) {
    const lampSpan = L.w - 0.72;
    const conduitY = L.hingeY - 0.185;
    const conduit = makeStrutBetween(
      'awning_lamp_conduit',
      [-lampSpan * 0.5, conduitY, 0.032],
      [lampSpan * 0.5, conduitY, 0.032],
      0.011, matBrass, { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(conduit);

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.062, 0.042, 0.009, 1, 2.5));
    const shadeGeo = makeLatheProfile([
      [0, 0.105], [0.022, 0.105], [0.030, 0.088], [0.058, 0.064],
      [0.108, 0.018], [0.116, 0.006], [0.102, 0.004], [0.048, 0.054], [0, 0.072]
    ], lodSeg(16, 10));
    const bulbGeo = new THREE.SphereGeometry(0.036, lodSeg(12, 8), lodSeg(10, 6));
    const capNutGeo = new THREE.SphereGeometry(0.015, 8, 6);

    for (let i = 0; i < L.lampCount; i++) {
      const frac = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
      const lx = -lampSpan * 0.5 + frac * lampSpan;

      const jBox = makeMesh(`awning_lamp_box_${i + 1}`, jBoxGeo, matIron);
      jBox.position.set(lx, conduitY, 0.032);
      animGroup.add(jBox);

      const neckGeo = makeTaperedTube([
        [lx, conduitY, 0.048],
        [lx, conduitY + 0.042, 0.155],
        [lx, conduitY + 0.025, 0.255],
        [lx, conduitY - 0.045, 0.285]
      ], 0.011, lodSeg(12, 8), 8, { profile: 'round' });
      const neck = makeMesh(`awning_lamp_arm_${i + 1}`, neckGeo, matBrass);
      animGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`awning_lamp_shade_${i + 1}`, shadeGeo, matEnamel));
      shade.position.set(lx, conduitY - 0.145, 0.285);
      animGroup.add(shade);

      const capNut = makeMesh(`awning_lamp_cap_${i + 1}`, capNutGeo, matBrass);
      capNut.position.set(lx, conduitY - 0.038, 0.285);
      animGroup.add(capNut);

      const bulb = makeMesh(`awning_lamp_bulb_${i + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(lx, conduitY - 0.128, 0.285);
      animGroup.add(bulb);
    }
    jBoxGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
    capNutGeo.dispose();
  }

  // 3. Articulated retractable canopy assembly (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'awning_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  const rollerGeo = makeLatheProfile([
    [0, -L.halfW - 0.01], [L.rRoller, -L.halfW - 0.01], [L.rRoller, L.halfW + 0.01], [0, L.halfW + 0.01]
  ], lodSeg(14, 10));
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matFabricMain));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  lidOffset.add(rollerMesh);
  rollerGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, -0.022], [L.rRoller + 0.008, -0.022], [L.rRoller + 0.008, 0.022], [0, 0.022]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const collar = makeMesh(`awning_roller_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matIron);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sx * (L.halfW + 0.012), 0, 0);
    lidOffset.add(collar);
  }
  collarGeo.dispose();

  // Alternating pillowed fabric canopy stripes
  const stripeGeo = makeRoundedBox(L.stripeW - 0.003, 0.034, L.slopeLen, 0.012, 2, 2.2);
  const canopyMidY = -L.dropH * 0.5 + 0.012;
  const canopyMidZ = L.projD * 0.5;

  for (let i = 0; i < L.stripeCount; i++) {
    const sxPos = -L.halfW + (i + 0.5) * L.stripeW;
    const sMat = i % 2 === 0 ? matFabricMain : matFabricCream;
    const stripe = makeMesh(`awning_canopy_stripe_${i + 1}`, stripeGeo, sMat);
    stripe.position.set(sxPos, canopyMidY, canopyMidZ);
    stripe.rotation.x = L.slopeRad;
    lidOffset.add(stripe);
    if (i === Math.floor(L.stripeCount * 0.5)) markNamedPart(stripe);
  }
  stripeGeo.dispose();

  // Front structural load bar & articulated folding underside arms
  const frontBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.036, 0.044, 0.044, 0.011, 2, 2.4));
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.position.set(0, -L.dropH - 0.016, L.projD - 0.014);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const elbowGeo = makeLatheProfile([
    [0, -0.024], [0.024, -0.024], [0.028, 0], [0.024, 0.024], [0, 0.024]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.halfW - 0.14);
    const elbowPos = [armX - sx * 0.08, -L.dropH * 0.58 - 0.04, L.projD * 0.48];
    const rearAnchor = [armX, -0.035, 0.035];
    const frontAnchor = [armX, -L.dropH - 0.016, L.projD - 0.018];

    makeStrutBetween(`awning_arm_upper_${tag}`, rearAnchor, elbowPos, [0.016, 0.014], matIron, {
      embed: 0.014, radialSeg: 8, parent: lidOffset
    });
    makeStrutBetween(`awning_arm_lower_${tag}`, elbowPos, frontAnchor, [0.014, 0.015], matIron, {
      embed: 0.014, radialSeg: 8, parent: lidOffset
    });

    const elbow = makeMesh(`awning_arm_elbow_${tag}`, elbowGeo, matBrass);
    elbow.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    lidOffset.add(elbow);
  }
  elbowGeo.dispose();

  // Scalloped hanging front valance lobes + brass header trim
  const hwLobe = (L.stripeW - 0.004) * 0.5;
  const lobePts = [
    [-hwLobe, 0],
    [hwLobe, 0],
    [hwLobe, -L.valanceH * 0.62],
    [hwLobe * 0.72, -L.valanceH * 0.90],
    [hwLobe * 0.28, -L.valanceH],
    [-hwLobe * 0.28, -L.valanceH],
    [-hwLobe * 0.72, -L.valanceH * 0.90],
    [-hwLobe, -L.valanceH * 0.62]
  ];
  const lobeGeo = makeBeveledExtrude(lobePts, 0.020, 0.005, {
    axis: 'z', cornerRadius: 0.008, bevelSegments: 2
  });
  for (let i = 0; i < L.stripeCount; i++) {
    const lxPos = -L.halfW + (i + 0.5) * L.stripeW;
    const vMat = i % 2 === 0 ? matFabricMain : matFabricCream;
    const lobe = makeMesh(`awning_valance_lobe_${i + 1}`, lobeGeo, vMat);
    lobe.position.set(lxPos, -L.dropH - 0.002, L.projD + 0.010);
    lidOffset.add(lobe);
    if (i === Math.floor(L.stripeCount * 0.5)) markNamedPart(lobe);
  }
  lobeGeo.dispose();

  const valanceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.02, 0.024, 0.028, 0.007, 2, 2.4));
  const valanceTrim = makeMesh('awning_valance_trim', valanceTrimGeo, matBrass);
  valanceTrim.position.set(0, -L.dropH + 0.004, L.projD + 0.012);
  lidOffset.add(valanceTrim);
  valanceTrimGeo.dispose();

  // Center storefront fascia nameplate + high-res canvas decal
  const plaqueW = Math.min(L.w * 0.48, 1.12);
  const plaqueH = 0.165;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.008, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('awning_fascia_plaque', plaqueGeo, matEnamel));
  plaqueMesh.position.set(0, -L.dropH - 0.088, L.projD + 0.028);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('awning_sign_decal', plaqueMesh, matSignDecal, [plaqueW * 0.92, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // 4. Optional side triangular fabric gussets & asymmetric hanging cafe emblem tag
  if (L.hasSideGussets) {
    const gussetPts = [
      [0.04, -0.015],
      [L.projD - 0.01, -L.dropH],
      [L.projD - 0.01, -L.dropH - L.valanceH * 0.65],
      [L.projD * 0.52, -L.dropH - L.valanceH * 0.35],
      [0.04, -L.dropH * 0.52]
    ];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.020, 0.005, {
      axis: 'x', cornerRadius: 0.008, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
      const gusset = markNamedPart(makeMesh(`awning_side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFabricMain));
      gusset.position.set(sx * (L.halfW - 0.016), 0, 0);
      lidOffset.add(gusset);
    }
    gussetGeo.dispose();

    const tagX = L.halfW - 0.24;
    const tagY = -L.dropH - L.valanceH - 0.095;
    const tagZ = L.projD - 0.018;
    const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.16, 0.020, 0.008, 2, 2.3));
    const tagBoard = markNamedPart(makeMesh('awning_hanging_tag', tagBoardGeo, matEnamel));
    tagBoard.position.set(tagX, tagY, tagZ);
    lidOffset.add(tagBoard);
    tagBoardGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018, 0.0045, 6, 12);
    for (const [ri, rx] of [-0.075, 0.075].entries()) {
      const ring = makeMesh(`awning_tag_ring_${ri + 1}`, ringGeo, matBrass);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(tagX + rx, -L.dropH - L.valanceH - 0.006, tagZ);
      lidOffset.add(ring);
    }
    ringGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_awning_tag_decal', (ctx2d, cw, ch) => {
      ctx2d.fillStyle = '#2A313B';
      ctx2d.fillRect(0, 0, cw, ch);
      ctx2d.strokeStyle = '#DFB15B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, cw - 16, ch - 16);
      ctx2d.fillStyle = '#F7F1E3';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPEN', cw * 0.5, ch * 0.52, cw - 36);
    }, { width: 192, height: 128, roughness: 0.38, metalness: 0.10 });
    mountSurfaceDecal('awning_tag_decal', tagBoard, matTagDecal, [0.21, 0.135], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: lidOffset
    });
  }

  // 5. Sockets & analytical OBB colliders
  addSocket('wall_mount', animGroup, [0, L.hingeY, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.hoodTopY + 0.016, 0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hingeY - L.dropH * 0.45, L.projD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [L.halfW * 0.68, -L.dropH - 0.036, L.projD - 0.016], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', lidOffset, [-L.halfW * 0.68, -L.dropH - 0.036, L.projD - 0.016], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_awning_wall_housing',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.hingeY + L.hoodTopY) * 0.5, L.cassetteD * 0.52],
    halfExtents: [L.halfW + 0.06, (L.hingeY + L.hoodTopY) * 0.5, L.cassetteD * 0.55],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_awning_canopy_obb',
    type: 'box',
    parentNode: lidOffset,
    center: [0, -L.dropH * 0.5, L.projD * 0.5],
    rot: [L.slopeRad, 0, 0],
    halfExtents: [L.halfW + 0.02, 0.055, L.slopeLen * 0.52],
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