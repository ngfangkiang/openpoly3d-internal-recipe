// Asset: striped_shop_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: wall-back

export const meta = {
  id: 'striped_shop_awning',
  name: 'Striped Shop Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_canopy', 'storefront_signage', 'emissive_night', 'customizable_colorway'],
  sceneTags: ['awning', 'shop', 'storefront', 'striped', 'cafe', 'bakery', 'signage', 'canopy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting plate center for flush attachment to a storefront facade',
    slot_1: 'Under-canopy center anchor for hanging a menu board, lantern, or floral basket',
    top_stack: 'Top center of the upper cassette hood for signage letters or rooftop accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_bistro',
      options: ['paris_bistro', 'mint_patisserie', 'coastal_gelato']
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
    hasStringLights: {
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
      label: 'Paris Bistro Awning',
      values: { colorway: 'paris_bistro', accentColor: '', awningWidth: 2.4, hasStringLights: true, hasHangingSign: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Boutique Canopy',
      values: { colorway: 'mint_patisserie', accentColor: '', awningWidth: 1.6, hasStringLights: false, hasHangingSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Corner Café Awning',
      values: { colorway: 'coastal_gelato', accentColor: '', awningWidth: 3.2, hasStringLights: true, hasHangingSign: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'paris_bistro', accentColor: '#FF9E2C', awningWidth: 2.6, hasStringLights: true, hasHangingSign: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Folded Patisserie Awning',
      values: { colorway: 'mint_patisserie', accentColor: '#00E5FF', awningWidth: 2.0, hasStringLights: false, hasHangingSign: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_menu',
    'cafe_bistro_table_set',
    'wall_mounted_shop_lantern',
    'window_flower_planter_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_bistro', 'mint_patisserie', 'coastal_gelato'], 'paris_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.6, 3.2, 2.4);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const hasHangingSign = options.hasHangingSign !== undefined ? Boolean(options.hasHangingSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasStringLights, hasHangingSign, openAmount, nightMode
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
    paris_bistro: {
      primary: '#C93B4B', cream: '#FFF6E5', liner: '#5A2229',
      wood: '#7C4F2B', iron: '#343A44', brass: '#D4A24C',
      bulb: '#FF9E2C', title: 'CAFÉ BISTRO', sub: 'OPEN · EST. 1928'
    },
    mint_patisserie: {
      primary: '#3B8C5A', cream: '#FFF8EC', liner: '#244A34',
      wood: '#8E623B', iron: '#3A424C', brass: '#DFB35C',
      bulb: '#FFD166', title: 'PATISSERIE', sub: 'FRESH DAILY'
    },
    coastal_gelato: {
      primary: '#2F6FD6', cream: '#F7FAFF', liner: '#1F3E73',
      wood: '#9C6B3F', iron: '#2F394A', brass: '#D6AC56',
      bulb: '#FFB347', title: 'GELATERIA', sub: 'ARTISAN CONES'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_bistro;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const rawStripes = Math.round(awningWidth / 0.24);
  const stripeCount = Math.max(7, rawStripes % 2 === 0 ? rawStripes + 1 : rawStripes);
  const stripeW = awningWidth / stripeCount;
  const projD = 1.02;
  const dropH = 0.46;
  const valanceH = 0.21;
  const cassetteH = 0.19;
  const cassetteD = 0.16;
  const ledgerH = 0.20;
  const ledgerD = 0.055;
  const hingeY = 0.88;
  const hingeZ = cassetteD * 0.62;
  const armX = awningWidth * 0.5 - 0.11;
  const bracketBotY = 0.24;
  const plaqueW = Math.min(awningWidth * 0.48, 0.96);
  const plaqueH = 0.125;
  const signW = 0.42;
  const signH = 0.30;
  const signDropY = 0.26;
  const bulbCount = Math.max(5, Math.round(awningWidth / 0.38));

  const L = strictLayout({
    awningW: awningWidth,
    stripeCount,
    stripeW,
    projD,
    dropH,
    valanceH,
    cassetteH,
    cassetteD,
    ledgerH,
    ledgerD,
    hingeY,
    hingeZ,
    armX,
    bracketBotY,
    plaqueW,
    plaqueH,
    signW,
    signH,
    signDropY,
    bulbCount
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matPrimary = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.primary, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matCream = makeMat('mat_awning_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.42
  });
  const matLiner = makeMat('mat_awning_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.88, metalness: 0.02
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.5
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBulb = makeMat('mat_awning_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.12,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_bistro;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.primary);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.cream);
    if (matByName.mat_awning_liner) matByName.mat_awning_liner.color.set(p.liner);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_bulb) {
      matByName.mat_awning_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_awning_bulb, bHex, 0.12);
      setNightEmissive(matByName.mat_awning_bulb, bHex, 1.55);
    }
  });

  // 1. Rear Wall Ledger Rail, Protective Cassette Hood & Rear Anchor Hardware
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningW + 0.12, L.ledgerH, L.ledgerD, 0.012, 2, smooth));
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.hingeY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const hoodPts = [
    [0.0, L.cassetteH * 0.52],
    [L.cassetteD + 0.035, L.cassetteH * 0.34],
    [L.cassetteD + 0.042, L.cassetteH * 0.16],
    [L.cassetteD * 0.25, L.cassetteH * 0.16],
    [L.cassetteD * 0.25, -L.cassetteH * 0.42],
    [0.0, -L.cassetteH * 0.42]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.awningW + 0.08, 0.008, {
    axis: 'x', cornerRadius: 0.010, bevelSegments: 1
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_cassette_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.hingeY + 0.025, L.ledgerD - 0.012);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(0.038, 0.038, L.awningW + 0.02, 12);
  const rollerMesh = makeMesh('awning_roller_drum', rollerGeo, matBrass);
  rollerMesh.rotation.z = Math.PI * 0.5;
  rollerMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, L.cassetteH + 0.024, L.cassetteD + 0.048, 0.012, 2, smooth));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 6);
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.ledgerH + 0.06, 0.018, 0.005, 1, 2.8));

  for (const sx of [-1, 1]) {
    const cap = makeMesh(`cassette_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matIron);
    cap.position.set(sx * (L.awningW * 0.5 + 0.045), L.hingeY + 0.012, L.cassetteD * 0.5 + 0.018);
    animGroup.add(cap);

    const boss = makeMesh(`cassette_boss_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    boss.rotation.z = Math.PI * 0.5;
    boss.position.set(sx * (L.awningW * 0.5 + 0.072), L.hingeY, L.hingeZ);
    animGroup.add(boss);
  }

  for (const [idx, px] of [[-L.armX], [0], [L.armX]].map((v, i) => [i + 1, v[0]])) {
    const plate = makeMesh(`rear_anchor_plate_${idx}`, rearPlateGeo, matIron);
    plate.position.set(px, L.hingeY, 0.009);
    animGroup.add(plate);

    for (const sy of [-1, 1]) {
      const rearBolt = makeMesh(`rear_anchor_bolt_${idx}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      rearBolt.rotation.x = Math.PI * 0.5;
      rearBolt.position.set(px, L.hingeY + sy * (L.ledgerH * 0.44), 0.012);
      animGroup.add(rearBolt);
    }
  }
  endCapGeo.dispose(); boltGeo.dispose(); rearPlateGeo.dispose();

  // Fascia Storefront Nameplate + 512px Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.026, 0.006, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('awning_fascia_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.hingeY + L.cassetteH * 0.5 + 0.025, L.ledgerD + 0.045);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matFasciaDecal = makeCanvasDecal('mat_awning_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.iron;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.cream;
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.77, w - 64);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('awning_fascia_decal', plaqueMesh, matFasciaDecal, [L.plaqueW * 0.92, L.plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.004, parent: animGroup
  });

  // 2. Twin Cast-Iron Wall Stanchions & Scroll Brackets
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.hingeY - L.bracketBotY + 0.08, 0.052, 0.010, 2, smooth));
  const stanchionFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.09, 0.064, 0.010, 1, 2.8));
  const scrollPts = [
    [0, L.hingeY - 0.12, L.ledgerD + 0.01],
    [0, L.hingeY - 0.22, L.ledgerD + 0.14],
    [0, L.hingeY - 0.36, L.ledgerD + 0.11],
    [0, L.bracketBotY + 0.12, L.ledgerD + 0.05],
    [0, L.bracketBotY + 0.02, L.ledgerD + 0.01]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.014, 0.012, 0.011, 0.012, 0.014], 16, 8, { profile: 'rect', aspect: 1.35 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stanchion = makeMesh(`wall_stanchion_${tag}`, stanchionGeo, matIron);
    stanchion.position.set(sx * L.armX, (L.hingeY + L.bracketBotY) * 0.5, 0.026);
    animGroup.add(stanchion);

    const foot = makeMesh(`stanchion_foot_${tag}`, stanchionFootGeo, matBrass);
    foot.position.set(sx * L.armX, L.bracketBotY, 0.036);
    animGroup.add(foot);

    const scroll = makeMesh(`stanchion_scroll_${tag}`, scrollGeo, matIron);
    scroll.position.set(sx * L.armX, 0, 0);
    animGroup.add(scroll);
  }
  stanchionGeo.dispose(); stanchionFootGeo.dispose(); scrollGeo.dispose();

  // Asymmetric Hero Detail: Right-Side Manual Gear Crank (crank_pivot)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-(L.awningW * 0.5 + 0.082), L.hingeY, L.hingeZ], {
    role: 'hand_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankArm = makeStrutBetween('crank_arm', [0, 0, 0], [-0.022, -0.15, 0.025], 0.011, matIron, {
    embed: 0.008, radialSeg: 8, parent: crankPivot
  });
  crankArm.name = 'crank_arm';
  const rCrankHandle = 0.018;
  const crankGripGeo = makeLatheProfile([
    [0, 0], [rCrankHandle * 0.7, 0.006], [rCrankHandle, 0.03],
    [rCrankHandle * 0.92, 0.075], [rCrankHandle * 0.65, 0.095], [0, 0.10]
  ], 10);
  const crankGrip = makeMesh('crank_wood_grip', crankGripGeo, matWood);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-0.022, -0.15, 0.025);
  crankPivot.add(crankGrip);
  crankGripGeo.dispose();

  // 3. Articulated Striped Canopy & Scalloped Valance (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 10] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.72, 0, 0] });

  // Sculpted Curved 3D Awning Stripe Profile (axis: 'x' maps 2D (u, v) -> 3D (x, +Y, +Z))
  const stripePts = [
    [0.0, 0.022],
    [L.projD * 0.34, -L.dropH * 0.28 + 0.028],
    [L.projD * 0.70, -L.dropH * 0.64 + 0.024],
    [L.projD, -L.dropH + 0.018],
    [L.projD, -L.dropH - 0.014],
    [L.projD * 0.70, -L.dropH * 0.64 - 0.010],
    [L.projD * 0.34, -L.dropH * 0.28 - 0.008],
    [0.0, -0.012]
  ];
  const stripeGeo = makeBeveledExtrude(stripePts, L.stripeW - 0.004, 0.005, {
    axis: 'x', cornerRadius: 0.005, bevelSegments: 1
  });

  // Semicircular Scalloped Valance Tab Profile (axis: 'z' maps 2D (x, y) -> 3D (x, y, z))
  const valHalfW = (L.stripeW - 0.005) * 0.5;
  const valTopY = L.valanceH * 0.5;
  const valArcCenterY = valTopY - (L.valanceH - valHalfW * 0.86);
  const valPts = [[-valHalfW, valTopY], [valHalfW, valTopY]];
  const arcSteps = 7;
  for (let s = 0; s <= arcSteps; s++) {
    const ang = -Math.PI * (s / arcSteps);
    valPts.push([Math.cos(ang) * valHalfW, valArcCenterY + Math.sin(ang) * (valHalfW * 0.86)]);
  }
  const valanceGeo = makeBeveledExtrude(valPts, 0.018, 0.004, {
    axis: 'z', cornerRadius: 0.003, bevelSegments: 1
  });

  for (let i = 0; i < L.stripeCount; i++) {
    const cx = -L.awningW * 0.5 + (i + 0.5) * L.stripeW;
    const matStripe = i % 2 === 0 ? matPrimary : matCream;
    const stripe = makeMesh(`canopy_stripe_${i + 1}`, stripeGeo, matStripe);
    stripe.position.set(cx, 0, 0);
    lidOffset.add(stripe);

    const tab = makeMesh(`valance_scallop_${i + 1}`, valanceGeo, matStripe);
    tab.position.set(cx, -L.dropH - L.valanceH * 0.5 + 0.008, L.projD - 0.008);
    lidOffset.add(tab);
  }
  stripeGeo.dispose();
  valanceGeo.dispose();

  // Recessed Dark Canvas Underside Liner (Zero Coplanar Z-Fighting)
  const linerPts = [
    [0.02, -0.016],
    [L.projD * 0.50, -L.dropH * 0.46 - 0.015],
    [L.projD - 0.02, -L.dropH - 0.018],
    [L.projD - 0.02, -L.dropH - 0.026],
    [L.projD * 0.50, -L.dropH * 0.46 - 0.024],
    [0.02, -0.024]
  ];
  const linerGeo = makeBeveledExtrude(linerPts, L.awningW - 0.036, 0.002, { axis: 'x', bevelSegments: 1 });
  const linerMesh = markNamedPart(makeMesh('canopy_under_liner', linerGeo, matLiner));
  lidOffset.add(linerMesh);
  linerGeo.dispose();

  // Front Tension Bar & Brass Acorn Finials
  const rFrontBar = 0.020;
  const frontBarGeo = new THREE.CylinderGeometry(rFrontBar, rFrontBar, L.awningW + 0.06, 12);
  const frontBar = markNamedPart(makeMesh('canopy_front_bar', frontBarGeo, matIron));
  frontBar.rotation.z = Math.PI * 0.5;
  frontBar.position.set(0, -L.dropH - 0.018, L.projD - 0.036);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const rFinial = 0.032;
  const finialGeo = makeLatheProfile([
    [0, 0], [rFinial * 0.72, 0.008], [rFinial, 0.028],
    [rFinial * 0.82, 0.052], [rFinial * 0.35, 0.072], [0, 0.082]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`front_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.awningW * 0.5 + 0.026), -L.dropH - 0.018, L.projD - 0.036);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  // Twin Articulated Telescoping Support Arms (look_at_pair across lid_pivot)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `support_arm_${tag}`,
      animGroup,
      [sx * L.armX, L.bracketBotY + 0.02, 0.048],
      lidOffset,
      [sx * L.armX, -L.dropH * 0.74 - 0.018, L.projD * 0.74],
      [0.017, 0.011],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.014, maxStrokeRatio: 0.75 }
    );
  }

  // 4. Optional Structure 1: Under-Canopy Festive Café String Lights
  if (hasStringLights) {
    const lightSpanW = L.awningW - 0.24;
    const wirePts = [];
    const wireSegs = 24;
    const lightYBase = -L.dropH - 0.042;
    const lightZ = L.projD - 0.068;
    for (let k = 0; k <= wireSegs; k++) {
      const u = k / wireSegs;
      const wx = -lightSpanW * 0.5 + u * lightSpanW;
      const sag = Math.sin(u * Math.PI) * 0.055;
      wirePts.push([wx, lightYBase - sag, lightZ]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.0055, 24, 6);
    const wireMesh = markNamedPart(makeMesh('string_light_wire', wireGeo, matIron));
    lidOffset.add(wireMesh);
    wireGeo.dispose();

    const socketGeo = new THREE.CylinderGeometry(0.011, 0.013, 0.022, 8);
    const rBulb = 0.024;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    for (let b = 0; b < L.bulbCount; b++) {
      const u = (b + 0.5) / L.bulbCount;
      const bx = -lightSpanW * 0.5 + u * lightSpanW;
      const sag = Math.sin(u * Math.PI) * 0.055;
      const by = lightYBase - sag;

      const cap = makeMesh(`light_socket_${b + 1}`, socketGeo, matBrass);
      cap.position.set(bx, by - 0.012, lightZ);
      lidOffset.add(cap);

      const bulb = makeMesh(`light_bulb_${b + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by - 0.036, lightZ);
      lidOffset.add(bulb);
    }
    socketGeo.dispose();
    bulbGeo.dispose();
  }

  // 5. Optional Structure 2: Asymmetric Left-Side Wrought-Iron Hanging Shop Sign
  if (hasHangingSign) {
    const brkX = L.awningW * 0.5 + 0.045;
    const brkY = L.hingeY - 0.28;
    const brkLen = L.signW + 0.16;

    const brkWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.24, 0.044, 0.008, 1, 2.8));
    const brkWall = makeMesh('sign_wall_mount', brkWallGeo, matIron);
    brkWall.position.set(brkX, brkY, 0.022);
    animGroup.add(brkWall);
    brkWallGeo.dispose();

    const brkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(brkLen, 0.026, 0.026, 0.006, 1, 2.8));
    const brkBar = markNamedPart(makeMesh('sign_bracket_bar', brkBarGeo, matIron));
    brkBar.position.set(brkX + brkLen * 0.5, brkY + 0.08, 0.036);
    animGroup.add(brkBar);
    brkBarGeo.dispose();

    const brkScrollPts = [
      [brkX + 0.01, brkY - 0.08, 0.036],
      [brkX + brkLen * 0.28, brkY - 0.04, 0.036],
      [brkX + brkLen * 0.42, brkY + 0.04, 0.036],
      [brkX + brkLen * 0.55, brkY + 0.08, 0.036]
    ];
    const brkScrollGeo = makeTaperedTube(brkScrollPts, [0.011, 0.009, 0.009, 0.011], 12, 6);
    const brkScroll = makeMesh('sign_bracket_scroll', brkScrollGeo, matIron);
    animGroup.add(brkScroll);
    brkScrollGeo.dispose();

    const brkTipGeo = new THREE.SphereGeometry(0.022, 8, 6);
    const brkTip = makeMesh('sign_bracket_tip', brkTipGeo, matBrass);
    brkTip.position.set(brkX + brkLen + 0.01, brkY + 0.08, 0.036);
    animGroup.add(brkTip);
    brkTipGeo.dispose();

    const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', animGroup, [brkX + brkLen * 0.56, brkY + 0.068, 0.036], {
      role: 'hanging_sign_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-16, 16], z: [-14, 14] },
      idleMotion: { swayAmpDeg: 2.5, swayHz: 0.45 }
    }));

    for (const sx of [-1, 1]) {
      const chainX = sx * (L.signW * 0.34);
      makeStrutBetween(`sign_chain_${sx > 0 ? 'l' : 'r'}`, [chainX, 0.004, 0], [chainX, -(L.signDropY - L.signH * 0.5), 0], 0.006, matBrass, {
        embed: 0.006, radialSeg: 6, parent: signPivot
      });
    }

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.034, 0.010, 2, smooth));
    const signBoard = markNamedPart(makeMesh('hanging_sign_board', signGeo, matWood));
    signBoard.position.set(0, -L.signDropY, 0);
    signPivot.add(signBoard);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_hanging_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.cream;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.primary;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.primary;
      ctx2d.font = 'bold 58px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('OPEN', w * 0.5, h * 0.44, w - 48);
      ctx2d.fillStyle = pal.iron;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('WELCOME', w * 0.5, h * 0.74, w - 56);
    }, { width: 256, height: 192, roughness: 0.48, metalness: 0.04 });

    mountSurfaceDecal('hanging_sign_decal_front', signBoard, matSignDecal, [L.signW * 0.86, L.signH * 0.82], {
      face: '+z', surfaceOffset: 0.004, parent: signPivot
    });
    mountSurfaceDecal('hanging_sign_decal_back', signBoard, matSignDecal, [L.signW * 0.86, L.signH * 0.82], {
      face: '-z', surfaceOffset: 0.004, parent: signPivot
    });
  }

  // 6. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.hingeY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', lidOffset, [0, -L.dropH - 0.045, L.projD * 0.55], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hingeY + L.cassetteH * 0.5 + 0.09, L.ledgerD + 0.045], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_awning_cassette',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.hingeY, L.cassetteD * 0.5 + 0.02],
    halfExtents: [L.awningW * 0.5 + 0.07, L.cassetteH * 0.65, L.cassetteD * 0.6 + 0.02],
    layer: 'prop'
  });
  addCollider({
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: lidOffset,
    center: [0, -L.dropH * 0.5, L.projD * 0.5],
    rot: [Math.atan2(L.dropH, L.projD), 0, 0],
    halfExtents: [L.awningW * 0.5 + 0.04, 0.06, Math.hypot(L.projD, L.dropH) * 0.52],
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