// Asset: bakery_shop_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable Parisian bakery storefront awning with striped scalloped canopy, telescoping wrought-iron arms, and brass sconce lanterns.

export const meta = {
  id: 'bakery_shop_awning',
  name: 'Bakery Shop Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_canopy', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['bakery', 'awning', 'shop', 'storefront', 'signage', 'cozy', 'cafe', 'patisserie'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Under-awning center anchor for hanging flower baskets, lanterns, or wind chimes',
    top_stack: 'Top canopy crest mount for rooftop signage, perched birds, or seasonal garlands',
    wall_mount: 'Right-side wall bracket mount for a hanging bakery shingle sign or menu plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_cream',
      options: ['paris_cream', 'berry_patisserie', 'mint_boulangerie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    awningWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.20,
      step: 0.10
    },
    hasLanternAndSign: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Paris Cream Patisserie',
      values: { colorway: 'paris_cream', accentColor: '', awningWidth: 2.40, hasLanternAndSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Café Canopy',
      values: { colorway: 'mint_boulangerie', accentColor: '', awningWidth: 1.80, hasLanternAndSign: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Berry Boulangerie',
      values: { colorway: 'berry_patisserie', accentColor: '', awningWidth: 3.20, hasLanternAndSign: true, openAmount: 0.3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Glow Bakery',
      values: { colorway: 'paris_cream', accentColor: '#FF9E2C', awningWidth: 2.50, hasLanternAndSign: true, openAmount: 0.1, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retracted Awning',
      values: { colorway: 'berry_patisserie', accentColor: '#FFD166', awningWidth: 2.80, hasLanternAndSign: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_display_case',
    'sidewalk_chalkboard_menu',
    'brass_storefront_lantern',
    'artisan_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, buildTelescopingPiston,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_cream', 'berry_patisserie', 'mint_boulangerie'], 'paris_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.80, 3.20, 2.40);
  const hasLanternAndSign = options.hasLanternAndSign !== undefined ? Boolean(options.hasLanternAndSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasLanternAndSign, openAmount, nightMode, scale: scaleVal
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
    paris_cream: {
      stripeA: '#C93B4B',
      stripeB: '#FFF6E5',
      wood: '#8C5832',
      iron: '#353C45',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    berry_patisserie: {
      stripeA: '#8E3B5E',
      stripeB: '#FDEBD6',
      wood: '#6E4226',
      iron: '#2E333B',
      brass: '#E0B054',
      glow: '#FFB347'
    },
    mint_boulangerie: {
      stripeA: '#3B8C6E',
      stripeB: '#FAF4E6',
      wood: '#A06D42',
      iron: '#3E4652',
      brass: '#D4A24C',
      glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const width = awningWidth * S;
  const depth = 1.06 * S;
  const dropH = 0.56 * S;
  const valanceH = 0.21 * S;
  const ledgerH = 0.28 * S;
  const ledgerD = 0.095 * S;
  const rollerY = 0.96 * S;
  const rollerZ = ledgerD + 0.055 * S;
  const rRoller = 0.044 * S;
  const armX = width * 0.44;
  const corbelPinY = rollerY - 0.52 * S;
  const corbelPinZ = ledgerD + 0.032 * S;
  let stripeCount = Math.max(7, Math.round(awningWidth / 0.24));
  if (stripeCount % 2 === 0) stripeCount += 1;
  const stripeW = (width - 0.06 * S) / stripeCount;

  const L = strictLayout({
    S, width, depth, dropH, valanceH, ledgerH, ledgerD,
    rollerY, rollerZ, rRoller, armX, corbelPinY, corbelPinZ,
    stripeCount, stripeW, hasLanternAndSign
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_awning_glass', 'glass_clear', {
    color: '#FFF8EB', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_awning_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_glow) {
      matByName.mat_awning_glow.color.set(gHex);
      setDayEmissive(matByName.mat_awning_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_awning_glow, gHex, 1.45);
    }
  });

  // --- Primary Wall Fascia Ledger & Weather Hood ---
  const ledgerGeo = makeRoundedBox(L.width + 0.10 * S, L.ledgerH, L.ledgerD, 0.016 * S, 2, smoothVal);
  const ledgerMesh = markNamedPart(makeMesh('awning_ledger_board', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.rollerY + 0.02 * S, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width + 0.16 * S, 0.044 * S, L.ledgerD + 0.026 * S, 0.010 * S, 2, smoothVal));
  const crownMesh = makeMesh('awning_crown_molding', crownGeo, matWood);
  crownMesh.position.set(0, L.rollerY + L.ledgerH * 0.5 + 0.028 * S, (L.ledgerD + 0.026 * S) * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const baseMoldGeo = makeRoundedBox(L.width + 0.06 * S, 0.036 * S, L.ledgerD + 0.014 * S, 0.008 * S, 2, smoothVal);
  const baseMold = makeMesh('awning_base_molding', baseMoldGeo, matWood);
  baseMold.position.set(0, L.rollerY - L.ledgerH * 0.5 - 0.002 * S, (L.ledgerD + 0.014 * S) * 0.5);
  animGroup.add(baseMold);
  baseMoldGeo.dispose();

  const cleatGeo = makeRoundedBox(0.14 * S, 0.20 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (const [ci, cx] of [-L.armX, 0, L.armX].entries()) {
    const cleat = makeMesh(`wall_back_cleat_${ci + 1}`, cleatGeo, matIron);
    cleat.position.set(cx, L.rollerY + 0.02 * S, 0.013 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const hoodPts = [
    [0.01 * S, 0.045 * S],
    [0.24 * S, -0.025 * S],
    [0.255 * S, -0.055 * S],
    [0.22 * S, -0.055 * S],
    [0.01 * S, 0.015 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.width + 0.04 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_weather_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.rollerY + L.ledgerH * 0.5 + 0.025 * S, 0);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodRibGeo = makeBeveledExtrude(
    [[0.018 * S, 0.054 * S], [0.245 * S, -0.016 * S], [0.245 * S, -0.032 * S], [0.018 * S, 0.034 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const ribPositions = [-L.width * 0.36, -L.width * 0.12, L.width * 0.12, L.width * 0.36];
  for (const [ri, rx] of ribPositions.entries()) {
    const rib = makeMesh(`hood_standing_rib_${ri + 1}`, hoodRibGeo, matBrass);
    rib.position.set(rx, L.rollerY + L.ledgerH * 0.5 + 0.025 * S, 0);
    animGroup.add(rib);
  }
  hoodRibGeo.dispose();

  // --- Roller Drum, Wall Corbels & Brackets ---
  const rollerProfile = [
    [0, -L.width * 0.49],
    [L.rRoller * 0.85, -L.width * 0.49],
    [L.rRoller, -L.width * 0.47],
    [L.rRoller, L.width * 0.47],
    [L.rRoller * 0.85, L.width * 0.49],
    [0, L.width * 0.49]
  ];
  const rollerGeo = makeLatheProfile(rollerProfile, 16);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matIron));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.rollerY, L.rollerZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.036 * S, 0.006 * S],
    [0.024 * S, 0.028 * S],
    [0.040 * S, 0.056 * S],
    [0.026 * S, 0.082 * S],
    [0, 0.095 * S]
  ];
  const finialGeo = makeLatheProfile(finialProfile, 12);

  const corbelPts = [
    [0.008 * S, 0.08 * S],
    [0.105 * S, 0.08 * S],
    [0.105 * S, -0.04 * S],
    [0.068 * S, -0.18 * S],
    [0.045 * S, -0.34 * S],
    [0.085 * S, -0.44 * S],
    [0.085 * S, -0.56 * S],
    [0.008 * S, -0.58 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.044 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = makeMesh(`roller_finial_${tag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.width * 0.49), L.rollerY, L.rollerZ);
    animGroup.add(finial);

    const corbel = markNamedPart(makeMesh(`wall_corbel_${tag}`, corbelGeo, matIron));
    corbel.position.set(sx * L.armX, L.rollerY - 0.04 * S, 0);
    animGroup.add(corbel);

    for (const [bi, by] of [L.rollerY + 0.02 * S, L.corbelPinY].entries()) {
      const bolt = makeMesh(`corbel_bolt_${tag}_${bi + 1}`, rivetGeo, matBrass);
      bolt.position.set(sx * L.armX, by, L.ledgerD + 0.012 * S);
      animGroup.add(bolt);
    }
  }
  finialGeo.dispose();
  corbelGeo.dispose();
  rivetGeo.dispose();

  // --- Hinged Retractable Canopy (Zeroed lid_pivot -> awning_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'awning_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 8] },
    defaultOpenRatio: openAmount
  }));
  const awningOffset = makeOffsetGroup(lidPivot, 'awning_open_offset', { rot: [-openAmount * 0.62, 0, 0] });

  const slopeProfile2D = [
    [-0.02 * S, 0.044 * S],
    [L.depth * 0.34, -L.dropH * 0.28],
    [L.depth * 0.68, -L.dropH * 0.62],
    [L.depth, -L.dropH],
    [L.depth - 0.016 * S, -L.dropH - 0.036 * S],
    [L.depth * 0.66, -L.dropH * 0.62 - 0.034 * S],
    [L.depth * 0.32, -L.dropH * 0.28 - 0.032 * S],
    [-0.02 * S, 0.010 * S]
  ];
  const stripeGeo = makeBeveledExtrude(slopeProfile2D, L.stripeW - 0.004 * S, 0.007 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });

  const scallopHalfW = (L.stripeW - 0.006 * S) * 0.5;
  const scallopPts = [
    [-scallopHalfW, 0.015 * S],
    [scallopHalfW, 0.015 * S],
    [scallopHalfW, -L.valanceH * 0.58],
    [scallopHalfW * 0.65, -L.valanceH * 0.92],
    [0, -L.valanceH],
    [-scallopHalfW * 0.65, -L.valanceH * 0.92],
    [-scallopHalfW, -L.valanceH * 0.58]
  ];
  const scallopGeo = makeBeveledExtrude(scallopPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  });

  const startX = -((L.stripeCount - 1) * 0.5) * L.stripeW;
  for (let i = 0; i < L.stripeCount; i++) {
    const sx = startX + i * L.stripeW;
    const matCloth = i % 2 === 0 ? matStripeA : matStripeB;

    const gore = makeMesh(`canopy_stripe_${i + 1}`, stripeGeo, matCloth);
    gore.position.set(sx, 0, 0);
    awningOffset.add(gore);

    const flap = makeMesh(`valance_scallop_${i + 1}`, scallopGeo, matCloth);
    flap.position.set(sx, -L.dropH - 0.012 * S, L.depth - 0.010 * S);
    awningOffset.add(flap);
  }
  stripeGeo.dispose();
  scallopGeo.dispose();

  // Front Hem Bar & Brass End Caps
  const frontBarGeo = makeRoundedBox(L.width + 0.02 * S, 0.036 * S, 0.036 * S, 0.010 * S, 2, smoothVal);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.position.set(0, -L.dropH - 0.018 * S, L.depth - 0.018 * S);
  awningOffset.add(frontBar);
  frontBarGeo.dispose();

  const endCapGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const gussetPts = [
    [-0.01 * S, 0.018 * S],
    [L.depth - 0.02 * S, -L.dropH - 0.015 * S],
    [L.depth - 0.02 * S, -L.dropH - L.valanceH * 0.72],
    [-0.01 * S, -L.dropH * 0.55]
  ];
  const gussetGeo = makeBeveledExtrude(gussetPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const endCap = makeMesh(`front_bar_cap_${tag}`, endCapGeo, matBrass);
    endCap.position.set(sx * (L.width * 0.5 + 0.014 * S), -L.dropH - 0.018 * S, L.depth - 0.018 * S);
    awningOffset.add(endCap);

    const gusset = makeMesh(`side_gusset_${tag}`, gussetGeo, matStripeA);
    gusset.position.set(sx * (L.width * 0.5 - 0.028 * S), 0, 0);
    awningOffset.add(gusset);

    makeStrutBetween(
      `canopy_rafter_${tag}`,
      [sx * L.armX, -0.01 * S, 0.02 * S],
      [sx * L.armX, -L.dropH - 0.02 * S, L.depth - 0.02 * S],
      0.018 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: awningOffset }
    );

    buildTelescopingPiston(
      `support_arm_${tag}`,
      animGroup, [sx * L.armX, L.corbelPinY, L.corbelPinZ],
      awningOffset, [sx * L.armX, -L.dropH * 0.74, L.depth * 0.74],
      [0.018 * S, 0.011 * S],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.016 * S, maxStrokeRatio: 1.55 }
    );
  }
  endCapGeo.dispose();
  gussetGeo.dispose();

  // --- Front Valance Bakery Crest Plaque & Typography Decal ---
  const plaqueW = Math.min(L.width * 0.54, 1.32 * S);
  const plaqueH = L.valanceH * 0.74;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('valance_bakery_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, -L.dropH - L.valanceH * 0.44, L.depth + 0.014 * S);
  awningOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matValanceDecal = makeCanvasDecal('mat_valance_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A2316';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B054';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.48, w - 56);

    ctx2d.fillStyle = '#E0B054';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ARTISAN BAKERY & PASTRY', w * 0.5, h * 0.78, w - 72);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.12,
    dayEmissive: '#FFF0D0', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFCC80', nightEmissiveIntensity: 0.28
  });
  mountSurfaceDecal('valance_bakery_decal', plaqueMesh, matValanceDecal, [plaqueW * 0.92, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: awningOffset
  });

  // --- Conditional Storefront Sconce Lanterns, Hanging Croissant Sign & Hand Crank ---
  if (hasLanternAndSign) {
    const rosetteProfile = [
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.016 * S], [0.032 * S, 0.028 * S], [0, 0.032 * S]
    ];
    const rosetteGeo = makeLatheProfile(rosetteProfile, 12);

    const shadeProfile = [
      [0, 0], [0.018 * S, 0.005 * S], [0.048 * S, 0.025 * S],
      [0.095 * S, 0.052 * S], [0.105 * S, 0.068 * S], [0.088 * S, 0.072 * S], [0, 0.048 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, 14);
    const rBulb = 0.034 * S;
    const rGlobe = 0.064 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const globeGeo = new THREE.SphereGeometry(rGlobe, 12, 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.width * 0.5 - 0.14 * S);
      const ly = L.rollerY + L.ledgerH * 0.5 + 0.09 * S;

      const rosette = makeMesh(`sconce_rosette_${tag}`, rosetteGeo, matBrass);
      rosette.rotation.x = Math.PI * 0.5;
      rosette.position.set(lx, ly, L.ledgerD * 0.4);
      animGroup.add(rosette);

      const neckPts = [
        [lx, ly, L.ledgerD * 0.5],
        [lx, ly + 0.09 * S, L.ledgerD + 0.12 * S],
        [lx, ly + 0.06 * S, L.ledgerD + 0.25 * S],
        [lx, ly - 0.02 * S, L.ledgerD + 0.27 * S]
      ];
      const neckGeo = makeTaperedTube(neckPts, [0.014 * S, 0.011 * S, 0.010 * S], 10, 8);
      const neck = makeMesh(`sconce_arm_${tag}`, neckGeo, matIron);
      animGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`sconce_shade_${tag}`, shadeGeo, matBrass));
      shade.position.set(lx, ly - 0.078 * S, L.ledgerD + 0.27 * S);
      animGroup.add(shade);

      const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
      bulb.position.set(lx, ly - 0.068 * S, L.ledgerD + 0.27 * S);
      animGroup.add(bulb);

      const globe = makeMesh(`sconce_globe_${tag}`, globeGeo, matGlass, false);
      globe.position.set(lx, ly - 0.074 * S, L.ledgerD + 0.27 * S);
      animGroup.add(globe);
    }
    rosetteGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
    globeGeo.dispose();

    // Asymmetric Hanging Bakery Shingle Sign (+X Side)
    const signArmY = L.rollerY - 0.14 * S;
    const signBaseX = L.width * 0.5 + 0.01 * S;
    const signEndX = signBaseX + 0.44 * S;
    const signZ = L.ledgerD + 0.06 * S;

    makeStrutBetween('shingle_bracket_arm', [signBaseX - 0.05 * S, signArmY, signZ], [signEndX, signArmY, signZ], 0.014 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('shingle_bracket_brace', [signBaseX - 0.04 * S, signArmY - 0.22 * S, signZ], [signBaseX + 0.22 * S, signArmY, signZ], 0.011 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });

    const signCenterX = signBaseX + 0.23 * S;
    const signW = 0.34 * S;
    const signH = 0.24 * S;
    const signCenterY = signArmY - 0.21 * S;

    for (const [ci, dx] of [-0.10 * S, 0.10 * S].entries()) {
      makeStrutBetween(
        `shingle_chain_${ci + 1}`,
        [signCenterX + dx, signArmY - 0.005 * S, signZ],
        [signCenterX + dx, signCenterY + signH * 0.46, signZ],
        0.008 * S, matBrass, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.028 * S, 0.014 * S, 2, smoothVal));
    const shingleMesh = markNamedPart(makeMesh('bakery_shingle_sign', shingleGeo, matWood));
    shingleMesh.position.set(signCenterX, signCenterY, signZ);
    animGroup.add(shingleMesh);
    shingleGeo.dispose();

    const matShingleDecal = makeCanvasDecal('mat_shingle_croissant_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      // Stylized golden croissant silhouette
      ctx2d.fillStyle = '#D98A2B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.46, 46, Math.PI * 1.08, Math.PI * 1.92, false);
      ctx2d.arc(w * 0.5, h * 0.56, 26, Math.PI * 1.88, Math.PI * 1.12, true);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#8C4E14';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();

      ctx2d.fillStyle = '#3A2316';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH BREAD', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06 });

    mountSurfaceDecal('shingle_decal_front', shingleMesh, matShingleDecal, [signW * 0.88, signH * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('shingle_decal_back', shingleMesh, matShingleDecal, [signW * 0.88, signH * 0.84], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Manual Retracting Crank Gearbox (-X Side)
    const crankX = -L.width * 0.5 - 0.02 * S;
    const gearGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.075 * S, 0.012 * S, 2, smoothVal);
    const gearBox = markNamedPart(makeMesh('crank_gearbox', gearGeo, matIron));
    gearBox.position.set(crankX, L.rollerY - 0.01 * S, L.rollerZ);
    animGroup.add(gearBox);
    gearGeo.dispose();

    const crankPts = [
      [crankX, L.rollerY - 0.04 * S, L.rollerZ],
      [crankX - 0.02 * S, L.rollerY - 0.34 * S, L.rollerZ],
      [crankX - 0.09 * S, L.rollerY - 0.38 * S, L.rollerZ + 0.02 * S],
      [crankX - 0.09 * S, L.rollerY - 0.49 * S, L.rollerZ + 0.02 * S]
    ];
    const crankGeo = makeTaperedTube(crankPts, 0.010 * S, 10, 8);
    const crankRod = makeMesh('crank_rod', crankGeo, matBrass);
    animGroup.add(crankRod);
    crankGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, -0.048 * S], [0.016 * S, -0.042 * S], [0.018 * S, 0], [0.016 * S, 0.042 * S], [0, 0.048 * S]
    ], 10);
    const crankGrip = makeMesh('crank_wood_grip', gripGeo, matWood);
    crankGrip.position.set(crankX - 0.09 * S, L.rollerY - 0.44 * S, L.rollerZ + 0.02 * S);
    animGroup.add(crankGrip);
    gripGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.rollerY - L.dropH * 0.55, L.depth * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', awningOffset, [0, 0.06 * S, L.depth * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [L.width * 0.5 + 0.04 * S, L.rollerY - 0.14 * S, L.ledgerD + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bakery_awning',
    type: 'box',
    parentNode: animGroup,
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