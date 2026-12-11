// Asset: urban_shop_canopy | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable wall-mounted urban shopfront awning with striped scalloped valance,
// articulated tilt canopy, side crank gearbox, warm under-canopy downlights & hanging blade sign.

export const meta = {
  id: 'urban_shop_canopy',
  name: 'Urban Shop Canopy',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_canopy', 'emissive_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'shop', 'canopy', 'awning', 'storefront', 'signage', 'street', 'cafe', 'retail'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of awning cassette cornice for planters or small urban props',
    slot_1: 'Center under-canopy soffit hook for hanging lanterns or menu boards',
    slot_2: 'Left under-canopy soffit hook for cafe pendants or potted ferns',
    slot_3: 'Right under-canopy soffit hook for cafe pendants or wind chimes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_crimson',
      options: ['bistro_crimson', 'coastal_cobalt', 'matcha_botanical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopyWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.6,
      step: 0.2
    },
    hasHangingSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bistro Crimson Awning',
      values: { colorway: 'bistro_crimson', accentColor: '', canopyWidth: 2.8, hasHangingSign: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Stall',
      values: { colorway: 'matcha_botanical', accentColor: '', canopyWidth: 2.0, hasHangingSign: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Boulevard Canopy',
      values: { colorway: 'coastal_cobalt', accentColor: '', canopyWidth: 3.6, hasHangingSign: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Neon Cafe Canopy',
      values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', canopyWidth: 3.0, hasHangingSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Sunshade',
      values: { colorway: 'coastal_cobalt', accentColor: '#00E5FF', canopyWidth: 3.4, hasHangingSign: false, openAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sidewalk_cafe_chalkboard',
    'urban_wall_lantern',
    'storefront_flower_box',
    'bistro_patio_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'coastal_cobalt', 'matcha_botanical'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopyWidth = clamp(options.canopyWidth, 2.0, 3.6, 2.8);
  const hasHangingSign = options.hasHangingSign !== undefined ? Boolean(options.hasHangingSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopyWidth, hasHangingSign, openAmount, nightMode, scale: scaleVal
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
    bistro_crimson:   { stripeA: '#C93B4B', stripeB: '#FFF6E5', iron: '#353C46', brass: '#D4A24C', wood: '#9C6B3F', glow: '#FF9E2C', title: 'BISTRO & CAFE' },
    coastal_cobalt:   { stripeA: '#2F6FD6', stripeB: '#F4F8FC', iron: '#2E3744', brass: '#D8B05A', wood: '#8B623D', glow: '#00E5FF', title: 'HARBOR MARKET' },
    matcha_botanical: { stripeA: '#3B8C5A', stripeB: '#FBF5E6', iron: '#383B3A', brass: '#CFA049', wood: '#9A693C', glow: '#FFB84D', title: 'GREENHOUSE TEA' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const canopyW = canopyWidth * S;
  const cassetteW = canopyW + 0.18 * S;
  const cassetteH = 0.24 * S;
  const cassetteD = 0.26 * S;
  const corniceH = 0.068 * S;
  const gasketD = 0.024 * S;
  const bracketH = 0.56 * S;
  const bracketD = 0.38 * S;
  const bracketBaseY = 0.06 * S;
  const cassetteCenterY = bracketBaseY + bracketH + cassetteH * 0.5 - 0.02 * S;
  const corniceTopY = cassetteCenterY + cassetteH * 0.5 + corniceH;
  const rollerY = cassetteCenterY - 0.015 * S;
  const rollerZ = gasketD + cassetteD * 0.52;
  const rRoller = 0.056 * S;
  const canopyProj = 1.24 * S;
  const canopyDrop = 0.48 * S;
  const slopeLen = Math.hypot(canopyProj, canopyDrop);
  const basePitchRad = Math.atan2(canopyDrop, canopyProj);
  const tiltRad = (0.16 - openAmount * 0.36);
  const stripeCount = Math.max(7, Math.round(canopyWidth / 0.34) | 1);
  const valanceH = 0.20 * S;
  const leadBarH = 0.064 * S;
  const leadBarD = 0.068 * S;
  const lampCount = canopyWidth >= 3.0 ? 3 : 2;
  const rBulb = 0.036 * S;

  const L = strictLayout({
    S, canopyW, cassetteW, cassetteH, cassetteD, corniceH, gasketD,
    bracketH, bracketD, bracketBaseY, cassetteCenterY, corniceTopY,
    rollerY, rollerZ, rRoller, canopyProj, canopyDrop, slopeLen,
    basePitchRad, tiltRad, stripeCount, valanceH, leadBarH, leadBarD,
    lampCount, rBulb
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStripeA = makeMat('mat_canopy_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.38
  });
  const matStripeB = makeMat('mat_canopy_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.34
  });
  const matIron = makeMat('mat_canopy_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', normalScale: 0.24
  });
  const matBrass = makeMat('mat_canopy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_canopy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.32
  });
  const matGasket = makeMat('mat_canopy_gasket', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.28
  });
  const matLampGlow = makeMat('mat_canopy_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFasciaDecal = makeCanvasDecal('mat_canopy_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 72);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  const matBladeSignDecal = makeCanvasDecal('mat_canopy_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.58, h * 0.52, w - 96);
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.10,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canopy_stripe_a) matByName.mat_canopy_stripe_a.color.set(p.stripeA);
    if (matByName.mat_canopy_stripe_b) matByName.mat_canopy_stripe_b.color.set(p.stripeB);
    if (matByName.mat_canopy_iron) matByName.mat_canopy_iron.color.set(p.iron);
    if (matByName.mat_canopy_brass) matByName.mat_canopy_brass.color.set(p.brass);
    if (matByName.mat_canopy_wood) matByName.mat_canopy_wood.color.set(p.wood);
    if (matByName.mat_canopy_lamp_glow) {
      matByName.mat_canopy_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_canopy_lamp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_canopy_lamp_glow, gHex, 1.65);
    }
    if (matByName.mat_canopy_fascia_decal) {
      setDayEmissive(matByName.mat_canopy_fascia_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_canopy_fascia_decal, gHex, 0.42);
    }
    if (matByName.mat_canopy_sign_decal) {
      setDayEmissive(matByName.mat_canopy_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_canopy_sign_decal, gHex, 0.85);
    }
  });

  // --- Primary Wall-Mounted Cassette Housing, Waterproof Gasket & Stepped Cornice ---
  const gasketGeo = makeRoundedBox(L.cassetteW + 0.04 * S, L.cassetteH + 0.03 * S, L.gasketD, 0.008 * S, 2, smooth);
  const gasketMesh = markNamedPart(makeMesh('wall_gasket_plate', gasketGeo, matGasket));
  gasketMesh.position.set(0, L.cassetteCenterY, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const cassetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW, L.cassetteH, L.cassetteD, 0.024 * S, 2, smooth));
  const cassetteMesh = markNamedPart(makeMesh('awning_cassette_box', cassetteGeo, matIron));
  cassetteMesh.position.set(0, L.cassetteCenterY, L.gasketD + L.cassetteD * 0.5 - 0.008 * S);
  animGroup.add(cassetteMesh);
  cassetteGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW + 0.08 * S, L.corniceH, L.cassetteD + 0.07 * S, 0.018 * S, 2, smooth));
  const corniceMesh = markNamedPart(makeMesh('cassette_top_cornice', corniceGeo, matIron));
  corniceMesh.position.set(0, L.cassetteCenterY + L.cassetteH * 0.5 + L.corniceH * 0.5 - 0.008 * S, L.gasketD + (L.cassetteD + 0.07 * S) * 0.5 - 0.010 * S);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cassetteW + 0.02 * S, 0.026 * S, L.cassetteD + 0.028 * S, 0.008 * S, 1, 2.4));
  const trimBand = makeMesh('cassette_brass_trim', trimBandGeo, matBrass);
  trimBand.position.set(0, L.cassetteCenterY + L.cassetteH * 0.36, L.gasketD + L.cassetteD * 0.5 - 0.004 * S);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // Rear electrical junction box & armored conduit (Back-3/4 engineering detail)
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.055 * S, 0.012 * S, 1, 2.5));
  const jBox = makeMesh('rear_junction_box', jBoxGeo, matIron);
  jBox.position.set(L.cassetteW * 0.30, L.cassetteCenterY - L.cassetteH * 0.42, L.gasketD + 0.026 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.cassetteW * 0.30, L.cassetteCenterY - L.cassetteH * 0.46, L.gasketD + 0.028 * S],
    [L.cassetteW * 0.30, L.cassetteCenterY - L.cassetteH * 0.95, L.gasketD + 0.028 * S],
    [L.cassetteW * 0.30 + 0.08 * S, L.cassetteCenterY - L.cassetteH * 1.15, L.gasketD + 0.024 * S]
  ], 0.014 * S, 10, 8);
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matBrass);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Sculpted Cast-Iron Architectural Wall Corbel Brackets (Left & Right) ---
  const corbelPts = [
    [0, 0],
    [0.08 * S, 0],
    [0.10 * S, 0.14 * S],
    [0.20 * S, 0.28 * S],
    [L.bracketD, 0.44 * S],
    [L.bracketD, L.bracketH],
    [0, L.bracketH]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.058 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.bracketH + 0.04 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 6);
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.042 * S, 0.012 * S], [0.026 * S, 0.022 * S], [0, 0.024 * S]
  ], 12);

  const bracketX = L.canopyW * 0.46;
  const bracketNodes = [gasketMesh, cassetteMesh, corniceMesh];
  for (const [bIdx, sx] of [[0, 1], [1, -1]]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bPlate = makeMesh(`wall_bracket_plate_${tag}`, plateGeo, matIron);
    bPlate.position.set(sx * bracketX, L.bracketBaseY + L.bracketH * 0.5, 0.014 * S);
    animGroup.add(bPlate);
    bracketNodes.push(bPlate);

    const corbel = markNamedPart(makeMesh(`wall_corbel_bracket_${tag}`, corbelGeo, matIron));
    corbel.position.set(sx * bracketX, L.bracketBaseY, 0.018 * S);
    animGroup.add(corbel);
    bracketNodes.push(corbel);

    for (const by of [L.bracketBaseY + 0.06 * S, L.bracketBaseY + L.bracketH - 0.06 * S]) {
      const bolt = makeMesh(`bracket_bolt_${tag}_${bIdx}_${Math.round(by * 100)}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * bracketX, by, 0.032 * S);
      animGroup.add(bolt);
    }

    const rosette = makeMesh(`bracket_rosette_${tag}`, rosetteGeo, matBrass);
    rosette.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    rosette.position.set(sx * (bracketX + 0.026 * S), L.bracketBaseY + L.bracketH * 0.68, L.bracketD * 0.46);
    animGroup.add(rosette);
  }
  corbelGeo.dispose(); plateGeo.dispose(); boltGeo.dispose(); rosetteGeo.dispose();

  // --- Under-Canopy Warm Brass Downlight Sconces ---
  const shadeGeo = makeLatheProfile([
    [0, 0.068 * S], [0.026 * S, 0.068 * S], [0.044 * S, 0.046 * S],
    [0.068 * S, 0.012 * S], [0.064 * S, 0], [0.048 * S, 0.012 * S], [0, 0.038 * S]
  ], 14);
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
  const lampSpan = L.canopyW * 0.62;
  for (let li = 0; li < L.lampCount; li++) {
    const lx = L.lampCount === 1 ? 0 : -lampSpan * 0.5 + (li / (L.lampCount - 1)) * lampSpan;
    const lampY = L.cassetteCenterY - L.cassetteH * 0.5 - 0.046 * S;
    const lampZ = L.gasketD + L.cassetteD * 0.62;
    const shade = makeMesh(`downlight_shade_${li + 1}`, shadeGeo, matBrass);
    shade.position.set(lx, lampY, lampZ);
    animGroup.add(shade);

    const bulb = makeMesh(`downlight_bulb_${li + 1}`, bulbGeo, matLampGlow, false);
    bulb.position.set(lx, lampY + 0.012 * S, lampZ);
    animGroup.add(bulb);
  }
  shadeGeo.dispose(); bulbGeo.dispose();

  // --- Articulated Tilting Canopy Pivot & Offset (Zeroed Rest Pose) ---
  const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 14] },
    defaultOpenRatio: openAmount
  }));
  const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Watertight cylindrical roller bar inside cassette
  const rollerGeo = makeLatheProfile([
    [0, -L.canopyW * 0.5 - 0.04 * S],
    [L.rRoller, -L.canopyW * 0.5 - 0.04 * S],
    [L.rRoller, L.canopyW * 0.5 + 0.04 * S],
    [0, L.canopyW * 0.5 + 0.04 * S]
  ], 14);
  const rollerMesh = markNamedPart(makeMesh('canopy_roller_bar', rollerGeo, matIron));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  canopyOffset.add(rollerMesh);
  rollerGeo.dispose();

  // Internal sloped rafters & lateral folding support arms (visible from underside & side views)
  const frontY = -L.canopyDrop;
  const frontZ = L.canopyProj;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.canopyW * 0.46);
    makeStrutBetween(`canopy_side_rafter_${tag}`, [railX, 0.01 * S, 0], [railX, frontY, frontZ], 0.020 * S, matIron, {
      embed: 0.018 * S, parent: canopyOffset
    });
    makeStrutBetween(`canopy_folding_arm_${tag}`, [railX, -0.18 * S, 0.04 * S], [railX, frontY * 0.72, frontZ * 0.74], 0.016 * S, matBrass, {
      embed: 0.018 * S, parent: canopyOffset
    });
    const elbowMesh = makeMesh(`folding_arm_elbow_${tag}`, new THREE.SphereGeometry(0.026 * S, 10, 8), matBrass);
    elbowMesh.position.set(railX, frontY * 0.72, frontZ * 0.74);
    canopyOffset.add(elbowMesh);
  }
  makeStrutBetween('canopy_center_rafter', [0, 0.01 * S, 0], [0, frontY, frontZ], 0.018 * S, matIron, {
    embed: 0.018 * S, parent: canopyOffset
  });

  // Alternating pillowed striped awning panels & scalloped front valance lobes
  const stripeW = L.canopyW / L.stripeCount;
  const panelGeo = makeRoundedBox(stripeW + 0.008 * S, 0.048 * S, L.slopeLen + 0.04 * S, 0.018 * S, 2, 2.25);
  const valancePts = [
    [-stripeW * 0.5, L.valanceH],
    [stripeW * 0.5, L.valanceH],
    [stripeW * 0.48, L.valanceH * 0.36],
    [stripeW * 0.32, L.valanceH * 0.08],
    [0, 0],
    [-stripeW * 0.32, L.valanceH * 0.08],
    [-stripeW * 0.48, L.valanceH * 0.36]
  ];
  const valanceGeo = makeBeveledExtrude(valancePts, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  });

  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
    const matStripe = i % 2 === 0 ? matStripeA : matStripeB;
    const panel = makeMesh(`canopy_stripe_panel_${i + 1}`, panelGeo, matStripe);
    panel.position.set(sx, frontY * 0.5 + 0.028 * S, frontZ * 0.5);
    panel.rotation.x = L.basePitchRad;
    canopyOffset.add(panel);

    const lobe = makeMesh(`canopy_valance_lobe_${i + 1}`, valanceGeo, matStripe);
    lobe.position.set(sx, frontY - L.valanceH + 0.018 * S, frontZ + 0.016 * S);
    canopyOffset.add(lobe);
  }
  panelGeo.dispose(); valanceGeo.dispose();

  // Front lead bar with turned brass finials & recessed fascia signboard
  const leadBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.06 * S, L.leadBarH, L.leadBarD, 0.016 * S, 2, smooth));
  const leadBar = markNamedPart(makeMesh('canopy_front_lead_bar', leadBarGeo, matIron));
  leadBar.position.set(0, frontY + 0.008 * S, frontZ);
  canopyOffset.add(leadBar);
  leadBarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.036 * S, 0.018 * S], [0.024 * S, 0.044 * S],
    [0.032 * S, 0.064 * S], [0.016 * S, 0.088 * S], [0, 0.096 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`lead_bar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.canopyW * 0.5 + 0.026 * S), frontY + 0.008 * S, frontZ);
    canopyOffset.add(finial);
  }
  finialGeo.dispose();

  const fasciaW = Math.min(L.canopyW * 0.62, 1.48 * S);
  const fasciaH = 0.165 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRecessedPanel(fasciaW, fasciaH, 0.038 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }));
  const fasciaMesh = markNamedPart(makeMesh('canopy_fascia_plaque', fasciaGeo, matBrass));
  fasciaMesh.position.set(0, frontY - L.valanceH * 0.38, frontZ + 0.042 * S);
  canopyOffset.add(fasciaMesh);
  fasciaGeo.dispose();

  mountSurfaceDecal('canopy_fascia_title', fasciaMesh, matFasciaDecal, [fasciaW - 0.04 * S, fasciaH - 0.036 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0045 * S,
    parent: canopyOffset
  });

  // --- Side Gearbox & Articulated Crank Lever (Asymmetric Right-Side Hardware) ---
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.16 * S, 0.022 * S, 2, smooth));
  const gearboxMesh = markNamedPart(makeMesh('side_crank_gearbox', gearboxGeo, matIron));
  gearboxMesh.position.set(-L.cassetteW * 0.5 - 0.045 * S, L.rollerY, L.rollerZ);
  animGroup.add(gearboxMesh);
  gearboxGeo.dispose();

  const gearCapGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.026 * S], [0.026 * S, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const gearCap = makeMesh('side_gearbox_cap', gearCapGeo, matBrass);
  gearCap.rotation.z = Math.PI * 0.5;
  gearCap.position.set(-L.cassetteW * 0.5 - 0.095 * S, L.rollerY, L.rollerZ);
  animGroup.add(gearCap);
  gearCapGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.cassetteW * 0.5 - 0.115 * S, L.rollerY, L.rollerZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [openAmount * Math.PI * 1.5, 0, 0] });

  const crankShaftGeo = makeTaperedTube([
    [0.02 * S, 0, 0],
    [-0.045 * S, 0, 0],
    [-0.055 * S, -0.22 * S, 0.02 * S],
    [-0.125 * S, -0.22 * S, 0.02 * S]
  ], 0.012 * S, 12, 8);
  const crankShaft = makeMesh('crank_lever_arm', crankShaftGeo, matBrass);
  leverOffset.add(crankShaft);
  crankShaftGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.008 * S], [0.024 * S, 0.055 * S], [0.020 * S, 0.105 * S], [0, 0.115 * S]
  ], 12);
  const gripMesh = makeMesh('crank_wood_handle', gripGeo, matWood);
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(-0.082 * S, -0.22 * S, 0.02 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // --- Optional Structure Knob: Hanging Illuminated Blade Sign + Left Wrought-Iron Chime ---
  if (hasHangingSign) {
    const signW = 0.62 * S;
    const signH = 0.28 * S;
    const signD = 0.056 * S;
    const signX = L.canopyW * 0.22;
    const signTopY = L.cassetteCenterY - L.cassetteH * 0.5 - 0.16 * S;
    const signCenterY = signTopY - signH * 0.5;
    const signZ = L.gasketD + L.cassetteD * 0.72;

    const signHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(signW, signH, signD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }));
    const signHousing = markNamedPart(makeMesh('hanging_blade_sign', signHousingGeo, matIron));
    signHousing.position.set(signX, signCenterY, signZ);
    animGroup.add(signHousing);
    signHousingGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW + 0.02 * S, signH + 0.02 * S, 0.016 * S, 0.012 * S, 1, 2.4));
    const signRim = makeMesh('hanging_sign_rim', rimGeo, matBrass);
    signRim.position.set(signX, signCenterY, signZ - signD * 0.36);
    animGroup.add(signRim);
    rimGeo.dispose();

    mountSurfaceDecal('hanging_sign_front', signHousing, matBladeSignDecal, [signW - 0.06 * S, signH - 0.06 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [cIdx, cx] of [[1, signX - signW * 0.34], [2, signX + signW * 0.34]]) {
      makeStrutBetween(`sign_chain_${cIdx}`, [cx, L.cassetteCenterY - L.cassetteH * 0.48, signZ], [cx, signTopY + 0.012 * S, signZ], 0.008 * S, matBrass, {
        embed: 0.015 * S, parent: animGroup
      });
    }

    // Left-side asymmetric brass bell chime on a short curved bracket
    const chimeArmX = L.cassetteW * 0.5 + 0.09 * S;
    makeStrutBetween('chime_bracket_arm', [L.cassetteW * 0.5 - 0.02 * S, L.rollerY, L.rollerZ], [chimeArmX, L.rollerY - 0.03 * S, L.rollerZ], 0.012 * S, matIron, {
      embed: 0.018 * S, parent: animGroup
    });
    makeStrutBetween('chime_drop_cord', [chimeArmX, L.rollerY - 0.03 * S, L.rollerZ], [chimeArmX, L.rollerY - 0.18 * S, L.rollerZ], 0.006 * S, matBrass, {
      embed: 0.012 * S, parent: animGroup
    });
    const bellGeo = makeLatheProfile([
      [0, 0.09 * S], [0.018 * S, 0.088 * S], [0.034 * S, 0.042 * S],
      [0.052 * S, 0.006 * S], [0.044 * S, 0], [0, 0.018 * S]
    ], 14);
    const bellMesh = markNamedPart(makeMesh('side_shop_bell', bellGeo, matBrass));
    bellMesh.position.set(chimeArmX, L.rollerY - 0.25 * S, L.rollerZ);
    animGroup.add(bellMesh);
    bellGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.corniceTopY, L.gasketD + L.cassetteD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.cassetteCenterY - L.cassetteH * 0.5 - 0.01 * S, L.gasketD + L.cassetteD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.canopyW * 0.34, L.cassetteCenterY - L.cassetteH * 0.5 - 0.01 * S, L.gasketD + L.cassetteD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_3', animGroup, [-L.canopyW * 0.34, L.cassetteCenterY - L.cassetteH * 0.5 - 0.01 * S, L.gasketD + L.cassetteD * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(bracketNodes, {
    name: 'col_canopy_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(canopyOffset, {
    name: 'col_canopy_shade',
    type: 'box',
    parentNode: canopyOffset,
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