// Asset: shopfront_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable European bistro shopfront awning with striped sagged canopy, scalloped valance, wrought-iron scroll brackets, Edison bulbs & hand crank.

export const meta = {
  id: 'shopfront_awning',
  name: 'Shopfront Awning',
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
  sceneTags: ['shopfront', 'awning', 'canopy', 'signage', 'bistro', 'cafe', 'retail', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the protective weather hood for hanging signs or small rooftop props',
    interior_socket: 'Under-canopy center mount for hanging shop lanterns or menu boards',
    slot_1: 'Left wrought-iron bracket hook for hanging flower baskets or wind chimes',
    slot_2: 'Right wrought-iron bracket hook for hanging flower baskets or wind chimes'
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
      default: 2.40,
      min: 1.60,
      max: 3.20,
      step: 0.20
    },
    hasUnderLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideValance: {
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
      values: { colorway: 'bistro_crimson', accentColor: '', awningWidth: 2.40, hasUnderLights: true, hasSideValance: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Window Canopy',
      values: { colorway: 'patisserie_mint', accentColor: '', awningWidth: 1.60, hasUnderLights: false, hasSideValance: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Espresso Storefront',
      values: { colorway: 'espresso_navy', accentColor: '', awningWidth: 3.20, hasUnderLights: true, hasSideValance: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', awningWidth: 2.60, hasUnderLights: true, hasSideValance: false, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retracted Patisserie Canopy',
      values: { colorway: 'patisserie_mint', accentColor: '#FFD166', awningWidth: 2.00, hasUnderLights: false, hasSideValance: true, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_sign',
    'hanging_shop_lantern',
    'wrought_iron_flower_box',
    'bistro_cafe_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'patisserie_mint', 'espresso_navy'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.60, 3.20, 2.40);
  const hasUnderLights = options.hasUnderLights !== undefined ? Boolean(options.hasUnderLights) : true;
  const hasSideValance = options.hasSideValance !== undefined ? Boolean(options.hasSideValance) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasUnderLights, hasSideValance, openAmount, nightMode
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
    bistro_crimson:  { stripeA: '#C93B4B', stripeB: '#FFF6E5', frame: '#2E3540', brass: '#D4A24C', wood: '#7A4E2D', glow: '#FF9E2C', title: 'BISTRO · CAFÉ' },
    patisserie_mint: { stripeA: '#3B8C6E', stripeB: '#FFF8EE', frame: '#444E5C', brass: '#E2B45A', wood: '#9C6B3F', glow: '#FFD166', title: 'PATISSERIE' },
    espresso_navy:   { stripeA: '#2B4C7E', stripeB: '#F4EAD5', frame: '#262C35', brass: '#D49A42', wood: '#5A3A22', glow: '#FFAE42', title: 'ESPRESSO BAR' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const W = awningWidth;
  const halfW = W * 0.5;
  const proj = 1.12;
  const slopeDrop = 0.44;
  const valanceH = 0.22;
  const rollerY = 0.78;
  const rollerZ = 0.145;
  const ledgerH = 0.18;
  const ledgerD = 0.072;
  const hoodD = 0.25;
  const hoodH = 0.14;
  const rRoller = 0.056;
  const rFrontBar = 0.024;
  const rBulb = 0.032;
  const rBolt = 0.012;
  const stripeCount = Math.max(5, Math.round(W / 0.27) | 1);
  const stripeW = W / stripeCount;
  const lampCount = Math.max(3, Math.round(W / 0.54));

  const L = strictLayout({
    W, halfW, proj, slopeDrop, valanceH, rollerY, rollerZ,
    ledgerH, ledgerD, hoodD, hoodH, rRoller, rFrontBar, rBulb, rBolt,
    stripeCount, stripeW, lampCount,
    hasUnderLights: hasUnderLights ? 1 : 0,
    hasSideValance: hasSideValance ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matFabricA = makeMat('mat_awning_fabric_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFabricB = makeMat('mat_awning_fabric_b', 'primary_surface', {
    color: pal.stripeB, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_awning_iron', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_awning_glass', 'glass_clear', {
    color: '#FFF9EC', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBulbGlow = makeMat('mat_awning_bulb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_fabric_a) matByName.mat_awning_fabric_a.color.set(p.stripeA);
    if (matByName.mat_awning_fabric_b) matByName.mat_awning_fabric_b.color.set(p.stripeB);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.frame);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_bulb_glow) {
      matByName.mat_awning_bulb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_awning_bulb_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_awning_bulb_glow, gHex, 1.65);
    }
  });

  // 1. Stationary Wall Ledger, Weather Hood & Wrought-Iron Mounting Brackets
  const ledgerGeo = makeRoundedBox(L.W + 0.14, L.ledgerH, L.ledgerD, 0.016, 2, smoothVal);
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.rollerY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const rearCleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.04, 0.055, 0.018, 0.006, 1, 2.6));
  const rearCleat = makeMesh('awning_rear_cleat', rearCleatGeo, matIron);
  rearCleat.position.set(0, L.rollerY, 0.009);
  animGroup.add(rearCleat);
  rearCleatGeo.dispose();

  const hoodPts = [
    [0.0, 0.0],
    [0.0, L.hoodH],
    [L.hoodD * 0.45, L.hoodH * 0.96],
    [L.hoodD * 0.85, L.hoodH * 0.72],
    [L.hoodD, L.hoodH * 0.36],
    [L.hoodD - 0.022, L.hoodH * 0.22],
    [L.hoodD * 0.78, L.hoodH * 0.54],
    [L.hoodD * 0.36, L.hoodH * 0.72],
    [0.024, L.hoodH * 0.72],
    [0.024, 0.0]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.W + 0.18, 0.008, {
    axis: 'x', cornerRadius: 0.010, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('awning_weather_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.rollerY + L.ledgerH * 0.40, 0.004);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.20, 0.024, 0.026, 0.007, 1, 2.6));
  const hoodTrim = makeMesh('awning_hood_trim', hoodTrimGeo, matBrass);
  hoodTrim.position.set(0, L.rollerY + L.ledgerH * 0.40 + L.hoodH * 0.30, L.hoodD + 0.006);
  animGroup.add(hoodTrim);
  hoodTrimGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.54, 0.048, 0.012, 2, 2.5));
  const bracketFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, 0.064, 0.064, 0.012, 1, 2.5));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [0.044, -0.028], [0.056, -0.018], [0.056, 0.018], [0.042, 0.028], [0, 0.028]
  ], 14));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const bx = sx * (L.halfW - 0.02);

    const pilaster = markNamedPart(makeMesh(`awning_wall_bracket_${sideTag}`, pilasterGeo, matIron));
    pilaster.position.set(bx, L.rollerY - 0.26, 0.028);
    animGroup.add(pilaster);

    const foot = makeMesh(`awning_bracket_foot_${sideTag}`, bracketFootGeo, matBrass);
    foot.position.set(bx, L.rollerY - 0.53, 0.036);
    animGroup.add(foot);

    for (const [bi, by] of [[1, L.rollerY - 0.14], [2, L.rollerY - 0.44]]) {
      const bolt = makeMesh(`awning_bracket_bolt_${sideTag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(bx, by, 0.056);
      animGroup.add(bolt);
    }

    const bearing = makeMesh(`awning_bearing_${sideTag}`, bearingGeo, matBrass);
    bearing.rotation.z = Math.PI * 0.5;
    bearing.position.set(sx * (L.halfW + 0.022), L.rollerY, L.rollerZ);
    animGroup.add(bearing);

    makeStrutBetween(
      `awning_bearing_arm_${sideTag}`,
      [bx, L.rollerY, 0.035],
      [sx * (L.halfW + 0.015), L.rollerY, L.rollerZ],
      [0.022, 0.020],
      matIron,
      { embed: 0.016, parent: animGroup }
    );

    // Ornate S-scroll wrought-iron corbel supporting the bearing arm
    const scrollPts = [
      [bx, L.rollerY - 0.48, 0.045],
      [bx, L.rollerY - 0.36, 0.16],
      [bx, L.rollerY - 0.22, 0.11],
      [bx, L.rollerY - 0.10, 0.18],
      [sx * (L.halfW + 0.008), L.rollerY - 0.025, L.rollerZ]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.016, 0.015, 0.014, 0.014, 0.016], 18, 6, {
      profile: 'rect', aspect: 0.85
    });
    const scrollMesh = makeMesh(`awning_scroll_corbel_${sideTag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hookRing = makeMesh(`awning_bracket_hook_${sideTag}`, new THREE.TorusGeometry(0.026, 0.007, 8, 12), matBrass);
    hookRing.rotation.y = Math.PI * 0.5;
    hookRing.position.set(bx, L.rollerY - 0.555, 0.072);
    animGroup.add(hookRing);
  }
  pilasterGeo.dispose();
  bracketFootGeo.dispose();
  boltGeo.dispose();
  bearingGeo.dispose();

  // Optional Under-Awning Edison Globe String Lights
  if (hasUnderLights) {
    const railY = L.rollerY - L.ledgerH * 0.5 - 0.048;
    const railZ = L.ledgerD + 0.038;
    const railSpan = L.halfW - 0.12;
    makeStrutBetween('awning_light_conduit', [-railSpan, railY, railZ], [railSpan, railY, railZ], 0.012, matIron, {
      embed: 0.01, parent: animGroup
    });
    for (const [stTag, sx] of [['l', 1], ['r', -1]]) {
      makeStrutBetween(
        `awning_light_standoff_${stTag}`,
        [sx * (railSpan - 0.04), railY + 0.04, 0.03],
        [sx * (railSpan - 0.04), railY, railZ],
        0.010,
        matBrass,
        { embed: 0.014, parent: animGroup }
      );
    }

    const socketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.0], [0.018, 0.0], [0.022, -0.018], [0.016, -0.038], [0, -0.038]
    ], 10));
    const globeGeo = new THREE.SphereGeometry(L.rBulb, 12, 10);
    const coreGeo = new THREE.SphereGeometry(L.rBulb * 0.46, 8, 6);
    const cageGeo = new THREE.TorusGeometry(L.rBulb * 1.08, 0.004, 6, 12);

    for (let i = 0; i < L.lampCount; i++) {
      const t = L.lampCount === 1 ? 0.5 : i / (L.lampCount - 1);
      const lx = -railSpan + 0.10 + t * ((railSpan - 0.10) * 2);

      const sock = makeMesh(`awning_lamp_socket_${i + 1}`, socketGeo, matBrass);
      sock.position.set(lx, railY, railZ);
      animGroup.add(sock);

      const core = makeMesh(`awning_lamp_filament_${i + 1}`, coreGeo, matBulbGlow, false);
      core.position.set(lx, railY - 0.056, railZ);
      animGroup.add(core);

      const globe = makeMesh(`awning_lamp_globe_${i + 1}`, globeGeo, matGlass, false);
      globe.position.set(lx, railY - 0.058, railZ);
      animGroup.add(globe);

      const cage = makeMesh(`awning_lamp_cage_${i + 1}`, cageGeo, matBrass);
      cage.rotation.x = Math.PI * 0.5;
      cage.position.set(lx, railY - 0.058, railZ);
      animGroup.add(cage);
    }
    socketGeo.dispose();
    globeGeo.dispose();
    coreGeo.dispose();
    cageGeo.dispose();
  }

  // Asymmetric Side Hand-Crank Mechanism (Right / -X side)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.halfW + 0.058), L.rollerY - 0.01, L.rollerZ], {
    role: 'crank_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'crank_spin_offset', { rot: [0, 0, openAmount * Math.PI * 2] });

  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.072, 0.072, 0.012, 1, 2.5));
  const gearBox = makeMesh('awning_crank_gearbox', gearBoxGeo, matIron);
  gearBox.position.set(0.010, 0, 0);
  leverOffset.add(gearBox);
  gearBoxGeo.dispose();

  makeStrutBetween('awning_crank_arm', [-0.010, 0, 0], [-0.026, -0.22, 0.04], 0.010, matBrass, {
    embed: 0.012, parent: leverOffset
  });
  const crankHandleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014, 0], [0.020, 0.022], [0.020, 0.082], [0.014, 0.10], [0, 0.10]
  ], 10));
  const crankHandle = makeMesh('awning_crank_handle', crankHandleGeo, matWood);
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.024, -0.22, 0.04);
  leverOffset.add(crankHandle);
  crankHandleGeo.dispose();

  // 2. Articulated Retractable Canopy Assembly (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-46, 6] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.70, 0, 0] });

  const rollerGeo = makeLatheProfile([
    [0, -L.halfW], [L.rRoller, -L.halfW], [L.rRoller, L.halfW], [0, L.halfW]
  ], 16);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matFabricA));
  rollerMesh.rotation.z = Math.PI * 0.5;
  lidOffset.add(rollerMesh);
  rollerGeo.dispose();

  // Gently sagged canopy stripe profile (axis: 'x' maps 2D [u, v] -> 3D [-w, v, u])
  const canopyProfile = [];
  const segs = 10;
  const thick = 0.026;
  for (let s = 0; s <= segs; s++) {
    const t = s / segs;
    const u = t * L.proj;
    const sag = Math.sin(t * Math.PI) * 0.036;
    const v = 0.042 * (1 - t) - L.slopeDrop * t - sag;
    canopyProfile.push([u, v]);
  }
  for (let s = segs; s >= 0; s--) {
    const t = s / segs;
    const u = t * L.proj;
    const sag = Math.sin(t * Math.PI) * 0.036;
    const v = 0.042 * (1 - t) - L.slopeDrop * t - sag - thick;
    canopyProfile.push([u, v]);
  }
  const stripeGeo = makeBeveledExtrude(canopyProfile, L.stripeW - 0.004, 0.005, {
    axis: 'x', cornerRadius: 0.004, bevelSegments: 1
  });

  // Scalloped front valance tongue profile (axis: 'z')
  const hw = L.stripeW * 0.5 - 0.003;
  const scallopR = Math.min(hw, L.valanceH * 0.42);
  const valancePts = [[-hw, 0], [hw, 0], [hw, -(L.valanceH - scallopR)]];
  for (let k = 0; k <= 8; k++) {
    const ang = -k * (Math.PI / 8);
    valancePts.push([Math.cos(ang) * hw, -(L.valanceH - scallopR) + Math.sin(ang) * scallopR]);
  }
  const valanceGeo = makeBeveledExtrude(valancePts, 0.018, 0.004, {
    axis: 'z', cornerRadius: 0.004, bevelSegments: 1
  });

  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.halfW + (i + 0.5) * L.stripeW;
    const matStripe = i % 2 === 0 ? matFabricA : matFabricB;

    const panel = makeMesh(`awning_canopy_stripe_${i + 1}`, stripeGeo, matStripe);
    panel.position.set(sx, 0, 0);
    lidOffset.add(panel);

    const tongue = makeMesh(`awning_valance_scallop_${i + 1}`, valanceGeo, matStripe);
    tongue.position.set(sx, -L.slopeDrop - 0.012, L.proj + 0.006);
    lidOffset.add(tongue);
  }
  stripeGeo.dispose();
  valanceGeo.dispose();

  // Front Hem Bar, Brass Trim Piping & Decorative Turned Finials
  makeStrutBetween(
    'awning_front_bar',
    [-L.halfW - 0.018, -L.slopeDrop - 0.014, L.proj - 0.006],
    [L.halfW + 0.018, -L.slopeDrop - 0.014, L.proj - 0.006],
    L.rFrontBar,
    matIron,
    { embed: 0.01, parent: lidOffset }
  );

  const pipingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.012, 0.018, 0.016, 0.005, 1, 2.4));
  const piping = makeMesh('awning_valance_piping', pipingGeo, matBrass);
  piping.position.set(0, -L.slopeDrop - 0.010, L.proj + 0.018);
  lidOffset.add(piping);
  pipingGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026, 0], [0.022, 0.014], [0.034, 0.032], [0.032, 0.052], [0.014, 0.068], [0, 0.072]
  ], 12));
  for (const [fTag, sx] of [['l', 1], ['r', -1]]) {
    const finial = makeMesh(`awning_front_finial_${fTag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfW + 0.014), -L.slopeDrop - 0.014, L.proj - 0.006);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  // Under-Canopy Support Arms & Center Rafter
  const armOffsets = L.W >= 2.4 ? [-L.halfW + 0.14, 0, L.halfW - 0.14] : [-L.halfW + 0.14, L.halfW - 0.14];
  const knuckleGeo = new THREE.SphereGeometry(0.022, 8, 6);
  for (let ai = 0; ai < armOffsets.length; ai++) {
    const ax = armOffsets[ai];
    const midY = -L.slopeDrop * 0.58 - 0.04;
    const midZ = L.proj * 0.52;
    makeStrutBetween(`awning_arm_rear_${ai + 1}`, [ax, -0.04, 0.02], [ax, midY, midZ], 0.015, matIron, {
      embed: 0.014, parent: lidOffset
    });
    makeStrutBetween(`awning_arm_front_${ai + 1}`, [ax, midY, midZ], [ax, -L.slopeDrop - 0.014, L.proj - 0.01], 0.014, matIron, {
      embed: 0.014, parent: lidOffset
    });
    const knuckle = makeMesh(`awning_arm_knuckle_${ai + 1}`, knuckleGeo, matBrass);
    knuckle.position.set(ax, midY, midZ);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Front Valance Sign Plaque & Crisp Typography Decal
  const plaqueW = Math.min(L.W * 0.56, 1.04);
  const plaqueH = 0.125;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020, 0.007, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('awning_sign_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, -L.slopeDrop - L.valanceH * 0.46, L.proj + 0.022);
  lidOffset.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_awning_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.34, metalness: 0.12,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });
  mountSurfaceDecal('awning_sign_decal', plaqueMesh, matSignDecal, [plaqueW - 0.036, plaqueH - 0.022], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  // Optional Side Triangular Fabric Gusset Curtains
  if (hasSideValance) {
    const sidePts = [
      [0.02, 0.01],
      [L.proj - 0.01, -L.slopeDrop - 0.01],
      [L.proj - 0.01, -L.slopeDrop - L.valanceH * 0.78],
      [L.proj * 0.52, -L.slopeDrop - L.valanceH * 0.62],
      [0.02, -L.slopeDrop - L.valanceH * 0.32]
    ];
    const sideGeo = makeBeveledExtrude(sidePts, 0.018, 0.004, {
      axis: 'x', cornerRadius: 0.006, bevelSegments: 1
    });
    for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
      const sideCurtain = markNamedPart(makeMesh(`awning_side_valance_${sTag}`, sideGeo, matFabricA));
      sideCurtain.position.set(sx * (L.halfW - 0.014), 0, 0);
      lidOffset.add(sideCurtain);
    }
    sideGeo.dispose();
  }

  // 3. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.rollerY + L.ledgerH * 0.40 + L.hoodH, L.hoodD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.rollerY - 0.26, L.proj * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.halfW - 0.02, L.rollerY - 0.56, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-(L.halfW - 0.02), L.rollerY - 0.56, 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ledgerMesh, hoodMesh], {
    name: 'col_awning_wall_mount',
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