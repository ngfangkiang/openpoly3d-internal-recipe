// Asset: bakery_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable Parisian boulangerie awning with scalloped striped canopy, recessed fascia signboard, gooseneck lamps, and hanging brass lanterns.

export const meta = {
  id: 'bakery_awning',
  name: 'Bakery Awning',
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
  affordances: ['wall_mounted', 'retractable_awning', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['bakery', 'awning', 'cafe', 'shopfront', 'signage', 'cozy', 'pastry'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-back anchor for flush shopfront facade mounting',
    slot_1: 'Left under-bracket hook for hanging lanterns or flower baskets',
    slot_2: 'Right under-bracket hook for hanging lanterns or flower baskets',
    top_stack: 'Top fascia cornice ledge for perched birds, herbs, or seasonal garland'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_berry',
      options: ['parisian_berry', 'butter_cream', 'pistachio_mint']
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
      min: 1.8,
      max: 3.2,
      step: 0.1
    },
    stripeCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasSideLanterns: {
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
      label: 'Parisian Berry Boulangerie',
      values: { colorway: 'parisian_berry', accentColor: '', awningWidth: 2.4, stripeCount: 7, hasSideLanterns: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mint Patisserie',
      values: { colorway: 'pistachio_mint', accentColor: '', awningWidth: 1.8, stripeCount: 5, hasSideLanterns: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brioche Storefront',
      values: { colorway: 'butter_cream', accentColor: '', awningWidth: 3.2, stripeCount: 11, hasSideLanterns: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Glow Bakery',
      values: { colorway: 'parisian_berry', accentColor: '#FF9E2C', awningWidth: 2.6, stripeCount: 9, hasSideLanterns: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retracted Morning Awning',
      values: { colorway: 'butter_cream', accentColor: '#FF5E7E', awningWidth: 2.2, stripeCount: 7, hasSideLanterns: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'cafe_chalkboard_aframe',
    'bakery_display_case',
    'wrought_iron_wall_lantern',
    'bistro_patio_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_berry', 'butter_cream', 'pistachio_mint'], 'parisian_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.8, 3.2, 2.4);
  let stripeCount = clampInt(options.stripeCount, 5, 11, 7);
  if (stripeCount % 2 === 0) stripeCount = Math.min(11, stripeCount + 1);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, stripeCount, hasSideLanterns, openAmount, nightMode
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
    parisian_berry: {
      stripeA: '#C93B4B', stripeB: '#FFF6E5', wood: '#8B5A32', trim: '#D4A24C',
      iron: '#3A414A', pastry: '#DF9B46', glow: '#FF9E2C', signBg: '#3D2618'
    },
    butter_cream: {
      stripeA: '#D98A36', stripeB: '#FFF7E8', wood: '#6E4726', trim: '#E0B052',
      iron: '#363B44', pastry: '#E8A84E', glow: '#FFB347', signBg: '#332014'
    },
    pistachio_mint: {
      stripeA: '#3B8C5A', stripeB: '#F8F4E8', wood: '#9C6B3F', trim: '#D4A24C',
      iron: '#3E4652', pastry: '#E2A149', glow: '#FFE082', signBg: '#233B2E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_berry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    w: awningWidth,
    halfW: awningWidth * 0.5,
    stripeCount,
    hasSideLanterns,
    ledgerH: 0.16,
    ledgerD: 0.075,
    rollerY: 0.78,
    rollerZ: 0.095,
    rRoller: 0.042,
    projD: 0.88,
    dropH: 0.34,
    valanceH: 0.165,
    signW: Math.min(awningWidth * 0.78, 1.95),
    signH: 0.28,
    signD: 0.088,
    signY: 1.09,
    armX: awningWidth * 0.5 - 0.11,
    bracketBotY: 0.16,
    lanternX: awningWidth * 0.5 + 0.14,
    lanternHookY: 0.62,
    lanternZ: 0.28
  });

  const matFabricA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matFabricB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matPastry = makeMat('mat_awning_pastry', 'primary_surface', {
    color: pal.pastry, roughness: 0.52, metalness: 0.02, microKind: 'cork'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF6E0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_bakery_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.42, w - 84);

    ctx2d.fillStyle = pal.trim;
    ctx2d.font = '600 22px Georgia, serif';
    ctx2d.fillText('ARTISAN BAKERY  •  EST. 1924', w * 0.5, h * 0.74, w - 96);

    for (const sx of [-1, 1]) {
      const cx = w * 0.5 + sx * (w * 0.37);
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.42, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 192, roughness: 0.44, metalness: 0.08, transparent: false,
    dayEmissive: '#3D2618', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_berry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.trim);
    if (matByName.mat_awning_pastry) matByName.mat_awning_pastry.color.set(p.pastry);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
    if (matByName.mat_bakery_sign_decal) {
      setDayEmissive(matByName.mat_bakery_sign_decal, p.signBg, 0.04);
      setNightEmissive(matByName.mat_bakery_sign_decal, gHex, 0.52);
    }
  });

  // 1. Wall Ledger Beam & Mounting Plates
  const ledgerGeo = makeRoundedBox(L.w + 0.10, L.ledgerH, L.ledgerD, 0.014, 2, 2.35);
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.rollerY + 0.02, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const hoodCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.14, 0.036, 0.165, 0.010, 2, 2.5));
  const hoodCap = markNamedPart(makeMesh('awning_rain_hood', hoodCapGeo, matBrass));
  hoodCap.position.set(0, L.rollerY + L.ledgerH * 0.5 + 0.025, 0.088);
  animGroup.add(hoodCap);
  hoodCapGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.20, 0.022, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.016, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flange = makeMesh(`wall_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(sx * L.armX, L.rollerY + 0.02, 0.011);
    animGroup.add(flange);

    for (const sy of [-0.065, 0.065]) {
      const bolt = makeMesh(`wall_bolt_${tag}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.armX, L.rollerY + 0.02 + sy, 0.024);
      animGroup.add(bolt);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 2. Upper Recessed Bakery Fascia Signboard & Sculpted Croissant Crest
  const signHousingGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.038, 0.028, 0.012, { face: '+z' });
  const signHousing = markNamedPart(makeMesh('bakery_sign_housing', signHousingGeo, matWood));
  signHousing.position.set(0, L.signY, L.signD * 0.5 + 0.004);
  animGroup.add(signHousing);
  signHousingGeo.dispose();

  mountSurfaceDecal('bakery_sign_plaque', signHousing, matSignDecal, [L.signW - 0.088, L.signH - 0.086], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.028,
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.09, 0.044, L.signD + 0.042, 0.012, 2, 2.4));
  const cornice = markNamedPart(makeMesh('bakery_sign_cornice', corniceGeo, matWood));
  cornice.position.set(0, L.signY + L.signH * 0.5 + 0.018, (L.signD + 0.042) * 0.5);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const trimRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.04, 0.020, 0.024, 0.006, 1, 2.8));
  const trimRail = makeMesh('bakery_sign_brass_rail', trimRailGeo, matBrass);
  trimRail.position.set(0, L.signY - L.signH * 0.5 - 0.004, L.signD + 0.004);
  animGroup.add(trimRail);
  trimRailGeo.dispose();

  const crestBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22, 0], [-0.18, 0.095], [-0.08, 0.145], [0, 0.16], [0.08, 0.145], [0.18, 0.095], [0.22, 0]],
    0.042, 0.008, { axis: 'z', cornerRadius: 0.016, bevelSegments: 2 }
  ));
  const crestBack = markNamedPart(makeMesh('bakery_sign_crest', crestBackGeo, matWood));
  crestBack.position.set(0, L.signY + L.signH * 0.5 + 0.030, 0.056);
  animGroup.add(crestBack);
  crestBackGeo.dispose();

  const croissantPts = [
    [-0.105, 0.032, 0.004], [-0.065, 0.072, 0.012], [0, 0.092, 0.018],
    [0.065, 0.072, 0.012], [0.105, 0.032, 0.004]
  ];
  const croissantGeo = makeTaperedTube(croissantPts, [0.012, 0.026, 0.034, 0.026, 0.012], 14, 10, {
    profile: 'round', capEnds: true
  });
  const croissantMesh = markNamedPart(makeMesh('bakery_croissant_emblem', croissantGeo, matPastry));
  croissantMesh.position.set(0, L.signY + L.signH * 0.5 + 0.042, 0.082);
  animGroup.add(croissantMesh);
  croissantGeo.dispose();

  // Twin Gooseneck Sign Spotlights
  const shadeGeo = makeLatheProfile(
    [[0, 0], [0.055, 0.0], [0.048, 0.028], [0.028, 0.062], [0.014, 0.078], [0, 0.078]],
    14
  );
  const bulbGeo = new THREE.SphereGeometry(0.022, 10, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lampX = sx * (L.signW * 0.30);
    const armPts = [
      [lampX, L.signY + L.signH * 0.5 + 0.02, 0.07],
      [lampX, L.signY + L.signH * 0.5 + 0.11, 0.14],
      [lampX, L.signY + L.signH * 0.5 + 0.11, 0.25],
      [lampX, L.signY + L.signH * 0.5 + 0.05, 0.28]
    ];
    const armGeo = makeTaperedTube(armPts, 0.010, 12, 8, { capEnds: true });
    animGroup.add(makeMesh(`sign_gooseneck_${tag}`, armGeo, matIron));
    armGeo.dispose();

    const shade = makeMesh(`sign_lamp_shade_${tag}`, shadeGeo, matBrass);
    shade.position.set(lampX, L.signY + L.signH * 0.5 - 0.015, 0.28);
    shade.rotation.x = 0.28;
    animGroup.add(shade);

    const bulb = makeMesh(`sign_lamp_bulb_${tag}`, bulbGeo, matGlow, false);
    bulb.position.set(lampX, L.signY + L.signH * 0.5 - 0.008, 0.278);
    animGroup.add(bulb);
  }
  shadeGeo.dispose();
  bulbGeo.dispose();

  // 3. Wrought-Iron Wall Corbel Brackets & Scrollwork
  const backBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.rollerY - L.bracketBotY + 0.06, 0.036, 0.008, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.armX;

    const backBar = markNamedPart(makeMesh(`bracket_wall_${tag}`, backBarGeo, matIron));
    backBar.position.set(bx, (L.rollerY + L.bracketBotY) * 0.5, 0.020);
    animGroup.add(backBar);

    const scrollPts = [
      [bx, L.bracketBotY + 0.05, 0.032],
      [bx, L.bracketBotY + 0.18, 0.145],
      [bx, L.bracketBotY + 0.34, 0.185],
      [bx, L.rollerY - 0.08, 0.265],
      [bx, L.rollerY - 0.02, 0.12]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.014, 0.013, 0.012, 0.013, 0.014], 14, 8, { capEnds: true });
    animGroup.add(makeMesh(`bracket_scroll_${tag}`, scrollGeo, matIron));
    scrollGeo.dispose();

    animGroup.add(makeStrutBetween(
      `bracket_brace_${tag}`,
      [bx, L.bracketBotY + 0.06, 0.030],
      [bx, L.rollerY - 0.04, 0.24],
      0.011, matIron, { embed: 0.015 }
    ));

    const pivotEar = makeMesh(`roller_ear_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.095, 0.12, 0.008, 1, 2.8)), matIron);
    pivotEar.position.set(sx * (L.halfW + 0.024), L.rollerY, 0.068);
    animGroup.add(pivotEar);

    const rvt = makeMesh(`bracket_rivet_${tag}`, rivetGeo, matBrass);
    rvt.position.set(bx, L.bracketBotY + 0.06, 0.040);
    animGroup.add(rvt);
  }
  backBarGeo.dispose();
  rivetGeo.dispose();

  // 4. Asymmetric Right-Side Manual Winding Crank (-X)
  const crankX = -(L.halfW + 0.060);
  const gearBox = markNamedPart(makeMesh('crank_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.095, 0.085, 0.010, 1, 2.8)), matIron));
  gearBox.position.set(crankX, L.rollerY - 0.01, L.rollerZ);
  animGroup.add(gearBox);

  animGroup.add(makeStrutBetween(
    'crank_rod',
    [crankX - 0.012, L.rollerY - 0.03, L.rollerZ],
    [crankX - 0.045, L.bracketBotY + 0.14, L.rollerZ + 0.04],
    0.009, matBrass, { embed: 0.012 }
  ));

  const handleGeo = makeLatheProfile(
    [[0, 0], [0.016, 0.012], [0.019, 0.055], [0.015, 0.105], [0, 0.115]],
    10
  );
  const crankHandle = makeMesh('crank_handle', handleGeo, matWood);
  crankHandle.position.set(crankX - 0.045, L.bracketBotY + 0.14, L.rollerZ + 0.04);
  crankHandle.rotation.z = Math.PI * 0.45;
  animGroup.add(crankHandle);
  handleGeo.dispose();

  // 5. Optional Hanging Brass Bakery Lanterns & Mini Pretzel Medallion
  if (L.hasSideLanterns) {
    const capGeo = makeLatheProfile(
      [[0, 0], [0.072, 0.0], [0.066, 0.022], [0.038, 0.058], [0.014, 0.078], [0, 0.088]],
      12
    );
    const botCapGeo = makeLatheProfile(
      [[0, 0], [0.014, 0.012], [0.056, 0.042], [0.062, 0.052], [0, 0.052]],
      12
    );
    const glassGeo = makeLatheProfile(
      [[0, 0], [0.046, 0], [0.058, 0.115], [0, 0.115]],
      8
    );
    const coreGeo = new THREE.OctahedronGeometry(0.024, 1);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * L.lanternX;
      const hookPts = [
        [sx * L.armX, L.lanternHookY - 0.08, 0.032],
        [sx * (L.halfW + 0.04), L.lanternHookY + 0.05, 0.15],
        [lx, L.lanternHookY + 0.02, L.lanternZ]
      ];
      const hookGeo = makeTaperedTube(hookPts, 0.011, 12, 8, { capEnds: true });
      animGroup.add(makeMesh(`lantern_arm_${tag}`, hookGeo, matIron));
      hookGeo.dispose();

      animGroup.add(makeStrutBetween(
        `lantern_chain_${tag}`,
        [lx, L.lanternHookY + 0.02, L.lanternZ],
        [lx, L.lanternHookY - 0.12, L.lanternZ],
        0.007, matIron, { embed: 0.014 }
      ));

      const topY = L.lanternHookY - 0.19;
      const cap = markNamedPart(makeMesh(`lantern_cap_${tag}`, capGeo, matBrass));
      cap.position.set(lx, topY, L.lanternZ);
      animGroup.add(cap);

      const glass = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      glass.position.set(lx, topY - 0.115, L.lanternZ);
      animGroup.add(glass);

      const core = makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false);
      core.position.set(lx, topY - 0.060, L.lanternZ);
      animGroup.add(core);

      const botCap = makeMesh(`lantern_base_${tag}`, botCapGeo, matBrass);
      botCap.position.set(lx, topY - 0.165, L.lanternZ);
      animGroup.add(botCap);
    }
    capGeo.dispose();
    botCapGeo.dispose();
    glassGeo.dispose();
    coreGeo.dispose();

    // Asymmetric Left-Side Hanging Bakery Emblem (+X)
    const tagX = L.armX;
    animGroup.add(makeStrutBetween(
      'pastry_tag_chain',
      [tagX, L.bracketBotY + 0.05, 0.11],
      [tagX, L.bracketBotY - 0.06, 0.11],
      0.006, matBrass, { embed: 0.012 }
    ));
    const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.065, 0.055], [0.065, 0.055], [0.075, -0.02], [0, -0.075], [-0.075, -0.02]],
      0.018, 0.005, { axis: 'z', cornerRadius: 0.014, bevelSegments: 1 }
    ));
    const med = markNamedPart(makeMesh('bakery_hanging_medallion', medGeo, matBrass));
    med.position.set(tagX, L.bracketBotY - 0.11, 0.11);
    animGroup.add(med);
    medGeo.dispose();
  }

  // 6. Articulated Retractable Canopy (Zeroed Rest Pose lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'awning_pitch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

  // Roller Drum
  const rollerGeo = makeLatheProfile(
    [[0, -L.halfW], [L.rRoller, -L.halfW], [L.rRoller, L.halfW], [0, L.halfW]],
    14
  );
  rollerGeo.rotateZ(-Math.PI * 0.5);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matFabricA));
  lidOffset.add(rollerMesh);
  rollerGeo.dispose();

  // Alternating Pillowy Striped Canopy Ribs + Scalloped Valance
  const stripeW = L.w / L.stripeCount;
  const canopyProfile2D = [
    [0.0, 0.036],
    [L.projD * 0.35, -L.dropH * 0.28 + 0.044],
    [L.projD * 0.70, -L.dropH * 0.64 + 0.040],
    [L.projD, -L.dropH + 0.022],
    [L.projD, -L.dropH - 0.016],
    [L.projD * 0.70, -L.dropH * 0.64 + 0.002],
    [L.projD * 0.35, -L.dropH * 0.28 + 0.006],
    [0.0, -0.004]
  ];
  const stripeGeo = makeBeveledExtrude(canopyProfile2D, stripeW - 0.004, 0.007, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 1
  });

  const valHalfW = stripeW * 0.49;
  const scallopPts = [
    [-valHalfW, 0.0],
    [valHalfW, 0.0],
    [valHalfW, -L.valanceH * 0.62],
    [valHalfW * 0.80, -L.valanceH * 0.88],
    [valHalfW * 0.42, -L.valanceH],
    [-valHalfW * 0.42, -L.valanceH],
    [-valHalfW * 0.80, -L.valanceH * 0.88],
    [-valHalfW, -L.valanceH * 0.62]
  ];
  const scallopGeo = makeBeveledExtrude(scallopPts, 0.024, 0.006, {
    axis: 'z', cornerRadius: 0.012, bevelSegments: 1
  });

  const beadGeo = new THREE.SphereGeometry(0.013, 8, 6);
  for (let i = 0; i < L.stripeCount; i++) {
    const cx = -L.halfW + (i + 0.5) * stripeW;
    const matStripe = i % 2 === 0 ? matFabricA : matFabricB;

    const rib = makeMesh(`awning_stripe_${i}`, stripeGeo, matStripe);
    rib.position.set(cx, 0, 0);
    lidOffset.add(rib);

    const val = makeMesh(`awning_valance_${i}`, scallopGeo, matStripe);
    val.position.set(cx, -L.dropH - 0.004, L.projD - 0.008);
    lidOffset.add(val);

    const bead = makeMesh(`awning_tassel_${i}`, beadGeo, matBrass);
    bead.position.set(cx, -L.dropH - L.valanceH - 0.010, L.projD - 0.008);
    lidOffset.add(bead);
  }
  stripeGeo.dispose();
  scallopGeo.dispose();
  beadGeo.dispose();

  // Side Gusset Flaps (for rich side & back-3/4 silhouette)
  const flapPts = [
    [0.01, 0.01],
    [L.projD - 0.02, -L.dropH - 0.01],
    [L.projD - 0.02, -L.dropH - L.valanceH * 0.72],
    [0.01, -L.dropH * 0.52]
  ];
  const flapGeo = makeBeveledExtrude(flapPts, 0.018, 0.005, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const flap = makeMesh(`awning_side_flap_${sx > 0 ? 'l' : 'r'}`, flapGeo, matFabricA);
    flap.position.set(sx * (L.halfW - 0.018), 0, 0);
    lidOffset.add(flap);
  }
  flapGeo.dispose();

  // Front Hem Bar, Brass Finials & Underside Iron Rafters
  const frontBarGeo = makeLatheProfile(
    [[0, -(L.halfW + 0.04)], [0.018, -(L.halfW + 0.04)], [0.018, L.halfW + 0.04], [0, L.halfW + 0.04]],
    10
  );
  frontBarGeo.rotateZ(-Math.PI * 0.5);
  const frontBar = markNamedPart(makeMesh('awning_front_bar', frontBarGeo, matIron));
  frontBar.position.set(0, -L.dropH - 0.012, L.projD - 0.024);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  const finialGeo = makeLatheProfile(
    [[0, 0], [0.022, 0.008], [0.028, 0.028], [0.018, 0.052], [0, 0.062]],
    10
  );
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`front_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.halfW + 0.036), -L.dropH - 0.012, L.projD - 0.024);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    lidOffset.add(fin);
  }
  finialGeo.dispose();

  for (const [idx, rx] of [[0, -L.armX], [1, 0], [2, L.armX]]) {
    lidOffset.add(makeStrutBetween(
      `awning_rafter_${idx}`,
      [rx, -0.012, 0.0],
      [rx, -L.dropH - 0.016, L.projD - 0.024],
      0.011, matIron, { embed: 0.015 }
    ));
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.rollerY, 0], [0, 0, 0], {
    provides: 'wall_mount',
    accepts: ['prop_small']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternHookY - 0.02, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.lanternX, L.lanternHookY - 0.02, L.lanternZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.signY + L.signH * 0.5 + 0.042, 0.06], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ledgerMesh, signHousing, cornice], {
    name: 'col_awning_fascia',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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