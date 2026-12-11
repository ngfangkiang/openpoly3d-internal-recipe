// Asset: urban_shop_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted retractable striped storefront awning with sculpted fascia signage,
// telescoping folding arms, manual crank lever, and optional wrought-iron sconce lanterns.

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
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'retractable_awning', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'shop', 'awning', 'storefront', 'signage', 'cafe', 'street', 'canopy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the awning cassette fascia for mounting rooftop lettering, planters, or street props',
    interior_socket: 'Under-canopy sheltered center for hanging menu boards, fairy lights, or ambient VFX',
    slot_1: 'Front-left awning bracket hook for hanging flower baskets, lanterns, or promotional tags',
    slot_2: 'Front-right awning bracket hook for hanging flower baskets, wind chimes, or promotional tags'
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
      default: 2.60,
      min: 1.80,
      max: 3.40,
      step: 0.20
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
      values: { colorway: 'bistro_crimson', accentColor: '', awningWidth: 2.60, hasSideLanterns: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boutique Canopy',
      values: { colorway: 'patisserie_cobalt', accentColor: '', awningWidth: 1.80, hasSideLanterns: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cafe Storefront',
      values: { colorway: 'botanical_sage', accentColor: '', awningWidth: 3.40, hasSideLanterns: true, openAmount: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', awningWidth: 2.80, hasSideLanterns: true, openAmount: 0.1, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retracted Minimal Awning',
      values: { colorway: 'patisserie_cobalt', accentColor: '#00E5FF', awningWidth: 2.40, hasSideLanterns: false, openAmount: 0.8, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cafe_chalkboard_menu',
    'wrought_iron_wall_lantern',
    'wooden_planter_box',
    'hanging_blade_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, buildTelescopingPiston,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'botanical_sage', 'patisserie_cobalt'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.80, 3.40, 2.60);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasSideLanterns, openAmount, nightMode, scale: scaleVal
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
    bistro_crimson:    { fabricA: '#C93B4B', fabricB: '#FFF6E5', wood: '#6E4726', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', signBg: '#2B1D16' },
    botanical_sage:    { fabricA: '#3B8C5A', fabricB: '#F8F3E4', wood: '#7D5430', iron: '#363E44', brass: '#D8A94E', glow: '#FFB84D', signBg: '#1E2D24' },
    patisserie_cobalt: { fabricA: '#2F6FD6', fabricB: '#FFF8EC', wood: '#5C3D28', iron: '#383F4B', brass: '#DFB054', glow: '#FFAE42', signBg: '#1C2638' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const awningW = awningWidth * S;
  const projD = 1.16 * S;
  const dropH = 0.50 * S;
  const slopeAng = Math.atan2(dropH, projD);
  const slopeLen = Math.hypot(projD, dropH);
  const canopyThick = 0.044 * S;
  const valanceH = 0.21 * S;
  const ledgerD = 0.056 * S;
  const ledgerH = 0.62 * S;
  const ledgerW = awningW + 0.14 * S;
  const hingeY = 0.76 * S;
  const hingeZ = 0.095 * S;
  const hoodBotY = hingeY + 0.12 * S;
  const hoodH = 0.28 * S;
  const hoodD = 0.25 * S;
  const stripeCount = awningWidth >= 3.0 ? 9 : (awningWidth <= 2.0 ? 5 : 7);
  const stripeW = awningW / stripeCount;
  const armX = awningW * 0.5 - 0.14 * S;
  const bracketPinY = hingeY - 0.44 * S;
  const rRoller = 0.036 * S;
  const rBar = 0.024 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, awningW, projD, dropH, slopeAng, slopeLen, canopyThick, valanceH,
    ledgerD, ledgerH, ledgerW, hingeY, hingeZ, hoodBotY, hoodH, hoodD,
    stripeCount, stripeW, armX, bracketPinY, rRoller, rBar, smooth
  });

  const matFabricA = makeMat('mat_awning_fabric_a', 'cloth_accent', {
    color: pal.fabricA, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFabricB = makeMat('mat_awning_fabric_b', 'cloth_accent', {
    color: pal.fabricB, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_awning_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_awning_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_awning_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFasciaDecal = makeCanvasDecal('mat_awning_fascia_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE · CAFÉ', w * 0.5, h * 0.52, w - 72);
  }, {
    width: 512, height: 128, roughness: 0.38, metalness: 0.12,
    transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matBladeDecal = makeCanvasDecal('mat_awning_blade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.53, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.10,
    transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.02,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_awning_fabric_a) matByName.mat_awning_fabric_a.color.set(p.fabricA);
    if (matByName.mat_awning_fabric_b) matByName.mat_awning_fabric_b.color.set(p.fabricB);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_awning_glow) {
      matByName.mat_awning_glow.color.set(gHex);
      setDayEmissive(matByName.mat_awning_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_awning_glow, gHex, 1.45);
    }
    if (matByName.mat_awning_fascia_decal) {
      setDayEmissive(matByName.mat_awning_fascia_decal, '#FFF6E5', 0.04);
      setNightEmissive(matByName.mat_awning_fascia_decal, gHex, 0.65);
    }
    if (matByName.mat_awning_blade_decal) {
      setDayEmissive(matByName.mat_awning_blade_decal, '#FFF6E5', 0.02);
      setNightEmissive(matByName.mat_awning_blade_decal, gHex, 0.48);
    }
  });

  // 1. Primary Wall Ledger & Mounting Hardware (back face flush at z = 0)
  const ledgerGeo = makeRoundedBox(L.ledgerW, L.ledgerH, L.ledgerD, 0.012 * S, 2, L.smooth);
  const ledgerMesh = markNamedPart(makeMesh('awning_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.hingeY - 0.14 * S, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`awning_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.ledgerW * 0.5 - 0.065 * S), L.hingeY - 0.14 * S + sy * (L.ledgerH * 0.34), L.ledgerD - 0.004 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Upper Cassette Hood, Stepped Rain Cornice & Recessed Fascia Signboard
  const hoodGeo = makeRoundedBox(L.awningW + 0.08 * S, L.hoodH, L.hoodD, 0.018 * S, 2, L.smooth);
  const hoodMesh = markNamedPart(makeMesh('awning_cassette_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.hoodBotY + L.hoodH * 0.5, L.hoodD * 0.5 + 0.012 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningW + 0.16 * S, 0.044 * S, L.hoodD + 0.055 * S, 0.012 * S, 2, L.smooth));
  const corniceMesh = markNamedPart(makeMesh('awning_rain_cornice', corniceGeo, matBrass));
  corniceMesh.position.set(0, L.hoodBotY + L.hoodH + 0.020 * S, (L.hoodD + 0.055 * S) * 0.5 + 0.008 * S);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const signW = L.awningW * 0.72;
  const signH = L.hoodH * 0.74;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(signW, signH, 0.036 * S, 0.022 * S, 0.016 * S, 0.007 * S, { upAxis: '+z' }));
  const signFrameMesh = markNamedPart(makeMesh('awning_fascia_frame', signFrameGeo, matBrass));
  signFrameMesh.position.set(0, L.hoodBotY + L.hoodH * 0.5, L.hoodD + 0.024 * S);
  animGroup.add(signFrameMesh);
  signFrameGeo.dispose();

  const signBoardGeo = makeRoundedBox(signW - 0.048 * S, signH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const signBoardMesh = makeMesh('awning_sign_board', signBoardGeo, matWood);
  signBoardMesh.position.set(0, L.hoodBotY + L.hoodH * 0.5, L.hoodD + 0.034 * S);
  animGroup.add(signBoardMesh);
  signBoardGeo.dispose();

  mountSurfaceDecal('awning_fascia_sign', signBoardMesh, matFasciaDecal, [signW - 0.056 * S, signH - 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Under-Canopy Warm LED Light Bar
  const ledBarGeo = makeRoundedBox(L.awningW * 0.84, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  const ledBarMesh = markNamedPart(makeMesh('awning_under_led', ledBarGeo, matGlow, false));
  ledBarMesh.position.set(0, L.hoodBotY - 0.010 * S, L.hoodD * 0.78);
  animGroup.add(ledBarMesh);
  ledBarGeo.dispose();

  // 3. Wall Support Brackets & Decorative Wrought-Iron Scrolls
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.52 * S, 0.036 * S, 0.009 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.088 * S, 0.14 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * L.armX;

    const flange = makeMesh(`awning_bracket_flange_${tag}`, flangeGeo, matIron);
    flange.position.set(bx, L.hingeY - 0.24 * S, L.ledgerD + 0.014 * S);
    animGroup.add(flange);

    const collar = makeMesh(`awning_roller_collar_${tag}`, collarGeo, matIron);
    collar.position.set(bx, L.hingeY, L.hingeZ);
    animGroup.add(collar);

    const scrollGeo = makeTaperedTube([
      [bx, L.hingeY - 0.08 * S, L.ledgerD + 0.015 * S],
      [bx, L.hingeY - 0.14 * S, L.ledgerD + 0.11 * S],
      [bx, L.hingeY - 0.26 * S, L.ledgerD + 0.13 * S],
      [bx, L.hingeY - 0.36 * S, L.ledgerD + 0.06 * S],
      [bx, L.hingeY - 0.42 * S, L.ledgerD + 0.015 * S]
    ], 0.012 * S, 14, 6);
    const scroll = makeMesh(`awning_bracket_scroll_${tag}`, scrollGeo, matBrass);
    animGroup.add(scroll);
    scrollGeo.dispose();
  }
  flangeGeo.dispose();
  collarGeo.dispose();

  // 4. Retractable Canopy Hinge Rig (lid_pivot at upper-rear roller, Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.62, 0, 0] });

  // Roller Drum inside Cassette
  const rollerGeo = makeLatheProfile([
    [0, -L.awningW * 0.5],
    [L.rRoller, -L.awningW * 0.5],
    [L.rRoller, L.awningW * 0.5],
    [0, L.awningW * 0.5]
  ], 12);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_drum', rollerGeo, matIron));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  lidOffset.add(rollerMesh);
  rollerGeo.dispose();

  // Alternating Striped Canopy Panels & Scalloped Front Valance
  const panelGeo = makeRoundedBox(L.stripeW - 0.004 * S, L.canopyThick, L.slopeLen + 0.04 * S, 0.016 * S, 2, L.smooth);
  const scallopHalfW = (L.stripeW - 0.004 * S) * 0.5;
  const scallopPts = [
    [-scallopHalfW, 0],
    [scallopHalfW, 0],
    [scallopHalfW, -L.valanceH * 0.62],
    [scallopHalfW * 0.72, -L.valanceH * 0.90],
    [scallopHalfW * 0.30, -L.valanceH],
    [-scallopHalfW * 0.30, -L.valanceH],
    [-scallopHalfW * 0.72, -L.valanceH * 0.90],
    [-scallopHalfW, -L.valanceH * 0.62]
  ];
  const valanceGeo = makeBeveledExtrude(scallopPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  });

  for (let i = 0; i < L.stripeCount; i++) {
    const px = -L.awningW * 0.5 + (i + 0.5) * L.stripeW;
    const stripeMat = i % 2 === 0 ? matFabricA : matFabricB;

    const panel = makeMesh(`awning_canopy_stripe_${i + 1}`, panelGeo, stripeMat);
    panel.position.set(px, -L.dropH * 0.5, L.projD * 0.5);
    panel.rotation.x = L.slopeAng;
    lidOffset.add(panel);

    const valance = makeMesh(`awning_valance_scallop_${i + 1}`, valanceGeo, stripeMat);
    valance.position.set(px, -L.dropH - 0.006 * S, L.projD + 0.004 * S);
    lidOffset.add(valance);
  }
  panelGeo.dispose();
  valanceGeo.dispose();

  // Front Lead Bar, Brass Piping Trim & Decorative End Finials
  const leadBarGeo = makeLatheProfile([
    [0, -L.awningW * 0.5 - 0.03 * S],
    [L.rBar, -L.awningW * 0.5 - 0.03 * S],
    [L.rBar, L.awningW * 0.5 + 0.03 * S],
    [0, L.awningW * 0.5 + 0.03 * S]
  ], 10);
  const leadBarMesh = markNamedPart(makeMesh('awning_front_bar', leadBarGeo, matIron));
  leadBarMesh.rotation.z = -Math.PI * 0.5;
  leadBarMesh.position.set(0, -L.dropH - 0.016 * S, L.projD - 0.012 * S);
  lidOffset.add(leadBarMesh);
  leadBarGeo.dispose();

  const pipingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.awningW + 0.012 * S, 0.022 * S, 0.028 * S, 0.007 * S, 1, 2.6));
  const pipingMesh = makeMesh('awning_valance_piping', pipingGeo, matBrass);
  pipingMesh.position.set(0, -L.dropH + 0.002 * S, L.projD + 0.012 * S);
  lidOffset.add(pipingMesh);
  pipingGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.028 * S, 0.005 * S], [0.036 * S, 0.028 * S], [0.024 * S, 0.052 * S], [0, 0.064 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`awning_bar_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.awningW * 0.5 + 0.026 * S), -L.dropH - 0.016 * S, L.projD - 0.012 * S);
    lidOffset.add(finial);
  }
  finialGeo.dispose();

  // Side Triangular Gusset Flaps (axis: 'x' maps 2D u -> +Z, v -> +Y)
  const gussetGeo = makeBeveledExtrude([
    [0.02 * S, -0.02 * S],
    [L.projD - 0.02 * S, -L.dropH - 0.01 * S],
    [0.02 * S, -L.dropH * 0.72]
  ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 });
  for (const sx of [-1, 1]) {
    const flap = makeMesh(`awning_side_flap_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFabricA);
    flap.position.set(sx * (L.awningW * 0.5 - 0.014 * S), 0, 0);
    lidOffset.add(flap);
  }
  gussetGeo.dispose();

  // 5. Coupled Telescoping Support Arms (Wall Bracket -> Moving Front Bar)
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `awning_arm_${tag}`,
      animGroup,
      [sx * L.armX, L.bracketPinY, L.ledgerD + 0.022 * S],
      lidOffset,
      [sx * L.armX, -L.dropH - 0.024 * S, L.projD - 0.10 * S],
      [0.019 * S, 0.013 * S],
      { cylinder: matIron, rod: matBrass },
      { embed: 0.018 * S, maxStrokeRatio: 0.85 }
    );
  }

  // 6. Asymmetric Right-Side Manual Crank Gearbox & Lever (Hero Asymmetry)
  const gearX = -(L.awningW * 0.5 + 0.055 * S);
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.095 * S, 0.014 * S, 2, L.smooth));
  const gearboxMesh = markNamedPart(makeMesh('awning_crank_gearbox', gearboxGeo, matBrass));
  gearboxMesh.position.set(gearX, L.hingeY, L.hingeZ);
  animGroup.add(gearboxMesh);
  gearboxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [gearX - 0.032 * S, L.hingeY, L.hingeZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-180, 180] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [openAmount * Math.PI * 1.5, 0, 0] });
  const crankArm = makeStrutBetween('awning_crank_arm', [0, 0, 0], [-0.016 * S, -0.22 * S, 0], [0.011 * S, 0.010 * S], matIron, {
    embed: 0.010 * S, parent: leverOffset
  });
  const crankKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.008 * S], [0.020 * S, 0.055 * S], [0.016 * S, 0.092 * S], [0, 0.098 * S]
  ], 10);
  const crankKnob = makeMesh('awning_crank_knob', crankKnobGeo, matWood);
  crankKnob.rotation.z = Math.PI * 0.5;
  crankKnob.position.set(-0.014 * S, -0.22 * S, 0);
  leverOffset.add(crankKnob);
  crankKnobGeo.dispose();

  // 7. Optional Flanking Wrought-Iron Sconce Lanterns & Hanging Cafe Blade Sign
  if (hasSideLanterns) {
    const rosetteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.14 * S, 0.030 * S, 0.012 * S, 2, L.smooth));
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.092 * S, 0], [0.082 * S, 0.024 * S], [0.042 * S, 0.068 * S], [0.016 * S, 0.088 * S], [0, 0.105 * S]
    ], 10));
    const glassGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.068 * S, 0.045 * S], [0.072 * S, 0.125 * S], [0.058 * S, 0.165 * S], [0, 0.165 * S]
    ], 10);
    const bulbGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.015 * S], [0.028 * S, 0.052 * S], [0.018 * S, 0.085 * S], [0, 0.095 * S]
    ], 8);
    const dripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0.016 * S], [0.054 * S, 0.036 * S], [0, 0.038 * S]
    ], 10));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.ledgerW * 0.5 + 0.14 * S);
      const ly = L.hingeY - 0.12 * S;
      const lz = 0.24 * S;

      const rosette = makeMesh(`awning_lantern_rosette_${tag}`, rosetteGeo, matIron);
      rosette.position.set(lx, ly, 0.015 * S);
      animGroup.add(rosette);

      const neckGeo = makeTaperedTube([
        [lx, ly, 0.012 * S],
        [lx, ly + 0.09 * S, 0.11 * S],
        [lx, ly + 0.08 * S, lz],
        [lx, ly + 0.01 * S, lz]
      ], 0.013 * S, 12, 6);
      const neck = makeMesh(`awning_lantern_arm_${tag}`, neckGeo, matIron);
      animGroup.add(neck);
      neckGeo.dispose();

      const cap = markNamedPart(makeMesh(`awning_lantern_cap_${tag}`, capGeo, matBrass));
      cap.position.set(lx, ly - 0.075 * S, lz);
      animGroup.add(cap);

      const glass = makeMesh(`awning_lantern_glass_${tag}`, glassGeo, matGlass, false);
      glass.position.set(lx, ly - 0.235 * S, lz);
      animGroup.add(glass);

      const bulb = makeMesh(`awning_lantern_bulb_${tag}`, bulbGeo, matGlow, false);
      bulb.position.set(lx, ly - 0.195 * S, lz);
      animGroup.add(bulb);

      const drip = makeMesh(`awning_lantern_drip_${tag}`, dripGeo, matBrass);
      drip.position.set(lx, ly - 0.270 * S, lz);
      animGroup.add(drip);
    }
    rosetteGeo.dispose();
    capGeo.dispose();
    glassGeo.dispose();
    bulbGeo.dispose();
    dripGeo.dispose();

    // Asymmetric Left-Side Hanging "OPEN" Blade Sign
    const signX = L.ledgerW * 0.5 + 0.14 * S;
    const barY = L.hingeY - 0.48 * S;
    makeStrutBetween('awning_blade_bar', [signX, barY, 0.008 * S], [signX, barY, 0.44 * S], 0.012 * S, matIron, {
      embed: 0.010 * S, parent: animGroup
    });
    makeStrutBetween('awning_blade_chain_1', [signX, barY, 0.14 * S], [signX, barY - 0.085 * S, 0.14 * S], 0.006 * S, matBrass, {
      embed: 0.008 * S, parent: animGroup
    });
    makeStrutBetween('awning_blade_chain_2', [signX, barY, 0.36 * S], [signX, barY - 0.085 * S, 0.36 * S], 0.006 * S, matBrass, {
      embed: 0.008 * S, parent: animGroup
    });

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.16 * S, 0.30 * S, 0.006 * S, 2, L.smooth));
    const bladeMesh = markNamedPart(makeMesh('awning_blade_sign', bladeGeo, matWood));
    bladeMesh.position.set(signX, barY - 0.16 * S, 0.25 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    mountSurfaceDecal('awning_blade_face_out', bladeMesh, matBladeDecal, [0.26 * S, 0.125 * S], {
      face: '+x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('awning_blade_face_in', bladeMesh, matBladeDecal, [0.26 * S, 0.125 * S], {
      face: '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.hoodBotY + L.hoodH + 0.042 * S, L.hoodD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.hingeY - 0.28 * S, L.projD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', lidOffset, [L.armX, -L.dropH - 0.045 * S, L.projD - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', lidOffset, [-L.armX, -L.dropH - 0.045 * S, L.projD - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([ledgerMesh, hoodMesh, corniceMesh], {
    name: 'col_awning_hood',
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