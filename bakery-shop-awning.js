// Asset: bakery_shop_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Retractable striped storefront awning with timber fascia, wrought-iron scrolls, hanging bakery sign, and warm brass sconces.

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
  affordances: ['placeable_wall', 'retractable_awning', 'storefront_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['bakery', 'awning', 'shop', 'storefront', 'signage', 'cafe', 'lantern', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting anchor on back of timber fascia facing outward',
    top_stack: 'Top center of canopy ridge for stacking snow, vines, or festive garlands',
    slot_1: 'Sheltered under-awning display zone for hanging baskets or chalkboard menus'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_cream',
      options: ['parisian_cream', 'mint_patisserie', 'boulangerie_navy']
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
    hasHangingSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternSconces: {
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
      label: 'Parisian Cream Bakery',
      values: { colorway: 'parisian_cream', accentColor: '', awningWidth: 2.6, hasHangingSign: true, hasLanternSconces: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cafe Canopy',
      values: { colorway: 'mint_patisserie', accentColor: '', awningWidth: 1.8, hasHangingSign: false, hasLanternSconces: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Boulangerie Front',
      values: { colorway: 'boulangerie_navy', accentColor: '', awningWidth: 3.6, hasHangingSign: true, hasLanternSconces: true, openAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Glow Patisserie',
      values: { colorway: 'parisian_cream', accentColor: '#FF9E2C', awningWidth: 2.8, hasHangingSign: true, hasLanternSconces: true, openAmount: 0.0, nightMode: true }
    },
    alt_silhouette: {
      label: 'Retracted Mint Awning',
      values: { colorway: 'mint_patisserie', accentColor: '#FF6B9D', awningWidth: 2.4, hasHangingSign: true, hasLanternSconces: false, openAmount: 0.65, nightMode: false }
    }
  },
  relatedAssets: [
    'artisan_bakery_display_case',
    'sidewalk_chalkboard_menu',
    'vintage_bakery_bread_rack',
    'brass_storefront_wall_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_cream', 'mint_patisserie', 'boulangerie_navy'], 'parisian_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.8, 3.6, 2.6);
  const hasHangingSign = options.hasHangingSign !== undefined ? Boolean(options.hasHangingSign) : true;
  const hasLanternSconces = options.hasLanternSconces !== undefined ? Boolean(options.hasLanternSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, hasHangingSign, hasLanternSconces, openAmount, nightMode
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
    parisian_cream:   { stripeA: '#C94A4A', stripeB: '#FFF5E4', trim: '#8F2D2D', wood: '#7E5130', iron: '#343A42', brass: '#D4A24C', bulb: '#FF9E2C', signBg: '#4A2E1B' },
    mint_patisserie:  { stripeA: '#4DA88A', stripeB: '#FFF9EE', trim: '#2E735C', wood: '#6A472C', iron: '#3A424A', brass: '#DCBA66', bulb: '#FFB347', signBg: '#2F4A42' },
    boulangerie_navy: { stripeA: '#2D4D7C', stripeB: '#FCEFD8', trim: '#1E3354', wood: '#603E24', iron: '#2C323B', brass: '#CFA049', bulb: '#FFAA3B', signBg: '#1F304A' }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_cream;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const W = awningWidth;
  const halfW = W * 0.5;
  const stripeCount = Math.max(7, Math.min(15, (Math.round(W / 0.28) | 1)));
  const stripeW = W / stripeCount;
  const fasciaW = W + 0.14;
  const fasciaH = 0.28;
  const fasciaD = 0.075;
  const fasciaY = 0.68;
  const rollerY = fasciaY - 0.10;
  const rollerZ = fasciaD + 0.036;
  const canopyDepth = 1.08;
  const canopyDrop = 0.46;
  const valanceH = 0.16;
  const rRoller = 0.044;
  const rBar = 0.020;
  const bracketBotY = 0.08;
  const L = strictLayout({
    W, halfW, stripeCount, stripeW,
    fasciaW, fasciaH, fasciaD, fasciaY,
    rollerY, rollerZ, canopyDepth, canopyDrop, valanceH,
    rRoller, rBar, bracketBotY,
    hasHangingSign: hasHangingSign ? 1 : 0,
    hasLanternSconces: hasLanternSconces ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'primary_surface', {
    color: pal.stripeB, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_awning_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03
  });
  const matWood = makeMat('mat_fascia_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_warm_bulb', 'emissive_core', {
    color: '#FFF4D2', roughness: 0.16, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFasciaDecal = makeCanvasDecal('mat_fascia_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C99A45';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE · BAKERY', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#E5BE67';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('FRESH PASTRIES & ARTISAN BREAD', w * 0.5, h * 0.74, w - 80);
  }, {
    width: 512, height: 128, roughness: 0.42, metalness: 0.12, transparent: false,
    dayEmissive: '#FFE4B5', dayEmissiveIntensity: 0.04,
    nightEmissive: bulbHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_cream;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_trim) matByName.mat_awning_trim.color.set(p.trim);
    if (matByName.mat_fascia_wood) matByName.mat_fascia_wood.color.set(p.wood);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_warm_bulb) {
      setDayEmissive(matByName.mat_warm_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_warm_bulb, bHex, 1.65);
    }
    if (matByName.mat_fascia_nameplate_decal) {
      setDayEmissive(matByName.mat_fascia_nameplate_decal, '#FFE4B5', 0.04);
      setNightEmissive(matByName.mat_fascia_nameplate_decal, bHex, 0.42);
    }
  });

  // ---- Primary Wall-Mounted Timber Fascia & Cornice ----
  const fasciaGroup = [];
  const fasciaGeo = makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.014, 2, smoothVal);
  const fasciaMesh = markNamedPart(makeMesh('awning_wall_fascia', fasciaGeo, matWood));
  fasciaMesh.position.set(0, L.fasciaY, L.fasciaD * 0.5);
  animGroup.add(fasciaMesh);
  fasciaGroup.push(fasciaMesh);
  fasciaGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW + 0.08, 0.044, L.fasciaD + 0.036, 0.012, 2, smoothVal));
  const corniceMesh = markNamedPart(makeMesh('awning_cornice_cap', corniceGeo, matWood));
  corniceMesh.position.set(0, L.fasciaY + L.fasciaH * 0.5 + 0.014, (L.fasciaD + 0.036) * 0.5);
  animGroup.add(corniceMesh);
  fasciaGroup.push(corniceMesh);
  corniceGeo.dispose();

  const lowerRailGeo = makeRoundedBox(L.fasciaW + 0.03, 0.028, L.fasciaD + 0.014, 0.008, 2, smoothVal);
  const lowerRail = makeMesh('awning_lower_moulding', lowerRailGeo, matWood);
  lowerRail.position.set(0, L.fasciaY - L.fasciaH * 0.5 - 0.008, (L.fasciaD + 0.014) * 0.5);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  // Rear wall cleats & lag bolts (Back-3/4 architectural detail)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.16, 0.016, 0.004, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.014, 6);
  for (const sx of [-1, 1]) {
    const cx = sx * (L.halfW - 0.24);
    const cleat = makeMesh(`awning_back_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
    cleat.position.set(cx, L.fasciaY, 0.004);
    animGroup.add(cleat);
    for (const bx of [-0.06, 0.06]) {
      const bolt = makeMesh(`awning_back_bolt_${sx > 0 ? 'l' : 'r'}_${bx > 0 ? '1' : '2'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(cx + bx, L.fasciaY, -0.004);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  // Front fascia bakery nameplate plaque
  const plateW = Math.min(L.W * 0.58, 1.48);
  const plateH = 0.17;
  const nameplateGeo = makeRecessedPanel(plateW, plateH, 0.024, 0.014, 0.009, 0.005, { upAxis: '+z' });
  const nameplateMesh = markNamedPart(makeMesh('awning_nameplate_frame', nameplateGeo, matBrass));
  nameplateMesh.position.set(0, L.fasciaY + 0.032, L.fasciaD + 0.006);
  animGroup.add(nameplateMesh);
  nameplateGeo.dispose();

  mountSurfaceDecal('awning_nameplate_sign', nameplateMesh, matFasciaDecal, [plateW - 0.032, plateH - 0.032], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.009,
    surfaceOffset: 0.003,
    parent: animGroup
  });

  // ---- Wrought-Iron Wall Brackets, Scroll Braces & Roller Hood ----
  const bracketPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036, 0.22], [0.036, 0.22], [0.044, -0.18], [0.0, -0.24], [-0.044, -0.18]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  const finialGeo = makeLatheProfile([
    [0.0, -0.02], [0.042, -0.02], [0.046, 0.0], [0.032, 0.025],
    [0.040, 0.052], [0.020, 0.075], [0.014, 0.095], [0.0, 0.105]
  ], 14);

  const hoodPts = [];
  const hoodSeg = 10;
  for (let i = 0; i <= hoodSeg; i++) {
    const a = -Math.PI * 0.08 + (i / hoodSeg) * Math.PI * 0.62;
    hoodPts.push([Math.sin(a) * (L.rRoller + 0.022), Math.cos(a) * (L.rRoller + 0.022)]);
  }
  for (let i = hoodSeg; i >= 0; i--) {
    const a = -Math.PI * 0.08 + (i / hoodSeg) * Math.PI * 0.62;
    hoodPts.push([Math.sin(a) * (L.rRoller + 0.008), Math.cos(a) * (L.rRoller + 0.008)]);
  }
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.W + 0.04, 0.004, { axis: 'x', bevelSegments: 1 }));
  const hoodMesh = markNamedPart(makeMesh('awning_roller_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.rollerY, L.rollerZ);
  animGroup.add(hoodMesh);
  fasciaGroup.push(hoodMesh);
  hoodGeo.dispose();

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.halfW + 0.012);

    const bPlate = makeMesh(`wall_bracket_${sideTag}`, bracketPlateGeo, matIron);
    bPlate.position.set(bx, L.rollerY - 0.16, 0.012);
    animGroup.add(bPlate);
    fasciaGroup.push(bPlate);

    for (const [ri, ry] of [[1, 0.12], [2, -0.14]]) {
      const rv = makeMesh(`bracket_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
      rv.position.set(bx, L.rollerY - 0.16 + ry, 0.025);
      animGroup.add(rv);
    }

    const scrollGeo = makeTaperedTube([
      [bx, L.bracketBotY + 0.06, 0.018],
      [bx, L.bracketBotY + 0.18, 0.14],
      [bx, L.rollerY - 0.18, 0.16],
      [bx, L.rollerY - 0.08, 0.07],
      [bx, L.rollerY, L.rollerZ]
    ], [0.016, 0.014, 0.013, 0.014, 0.016], 18, 8, { profile: 'rect', aspect: 0.7 });
    const scrollMesh = makeMesh(`scroll_brace_${sideTag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const finial = makeMesh(`roller_finial_${sideTag}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.halfW + 0.024), L.rollerY, L.rollerZ);
    animGroup.add(finial);
  }
  bracketPlateGeo.dispose();
  rivetGeo.dispose();
  finialGeo.dispose();

  // ---- Articulated Retractable Awning Canopy (lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rollerY, L.rollerZ], {
    role: 'awning_canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  // Build curved roof-slope stripe profile in 2D (u -> +Z, v -> +Y)
  const stripePts = [];
  const slopeSteps = 8;
  const canopyThick = 0.028;
  for (let i = 0; i <= slopeSteps; i++) {
    const t = i / slopeSteps;
    const u = t * L.canopyDepth;
    const sag = Math.sin(t * Math.PI) * 0.042;
    const v = -t * L.canopyDrop + sag;
    stripePts.push([u, v + canopyThick * 0.5]);
  }
  for (let i = slopeSteps; i >= 0; i--) {
    const t = i / slopeSteps;
    const u = t * L.canopyDepth;
    const sag = Math.sin(t * Math.PI) * 0.042;
    const v = -t * L.canopyDrop + sag;
    stripePts.push([u, v - canopyThick * 0.5]);
  }
  const stripeGeo = makeBeveledExtrude(stripePts, L.stripeW - 0.005, 0.005, {
    axis: 'x', bevelSegments: 2, cornerRadius: 0.004
  });

  // Scalloped front valance tab profile
  const scallopHalfW = L.stripeW * 0.49;
  const scallopPts = [
    [-scallopHalfW, 0.012],
    [scallopHalfW, 0.012],
    [scallopHalfW, -L.valanceH * 0.58],
    [scallopHalfW * 0.72, -L.valanceH * 0.90],
    [0, -L.valanceH],
    [-scallopHalfW * 0.72, -L.valanceH * 0.90],
    [-scallopHalfW, -L.valanceH * 0.58]
  ];
  const scallopGeo = makeBeveledExtrude(scallopPts, 0.020, 0.004, {
    axis: 'z', bevelSegments: 2, cornerRadius: 0.012
  });
  const trimBeadGeo = makeRoundedBox(L.stripeW - 0.008, 0.016, 0.028, 0.005, 1, 2.4);

  for (let i = 0; i < L.stripeCount; i++) {
    const sx = -L.halfW + (i + 0.5) * L.stripeW;
    const stripeMat = (i % 2 === 0) ? matStripeA : matStripeB;
    const stripeMesh = makeMesh(`canopy_stripe_${i + 1}`, stripeGeo, stripeMat);
    stripeMesh.position.set(sx, 0, 0);
    if (i === Math.floor(L.stripeCount * 0.5)) markNamedPart(stripeMesh);
    lidOffset.add(stripeMesh);

    const scallop = makeMesh(`valance_scallop_${i + 1}`, scallopGeo, stripeMat);
    scallop.position.set(sx, -L.canopyDrop - 0.004, L.canopyDepth - 0.002);
    lidOffset.add(scallop);

    const bead = makeMesh(`valance_trim_${i + 1}`, trimBeadGeo, matTrim);
    bead.position.set(sx, -L.canopyDrop + 0.002, L.canopyDepth + 0.004);
    lidOffset.add(bead);
  }
  stripeGeo.dispose();
  scallopGeo.dispose();
  trimBeadGeo.dispose();

  // Side fabric skirts & articulated metal frame arms
  const skirtGeo = makeBeveledExtrude([
    [0.02, 0.0], [L.canopyDepth - 0.02, -L.canopyDrop],
    [L.canopyDepth - 0.02, -L.canopyDrop - L.valanceH * 0.55],
    [0.02, -L.canopyDrop * 0.62]
  ], 0.016, 0.003, { axis: 'x', bevelSegments: 1 });
  const barFinialGeo = makeLatheProfile([
    [0.0, -0.01], [0.022, -0.01], [0.026, 0.01], [0.018, 0.032], [0.0, 0.044]
  ], 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const skirt = makeMesh(`canopy_side_skirt_${sideTag}`, skirtGeo, matStripeA);
    skirt.position.set(sx * (L.halfW - 0.014), 0, 0);
    lidOffset.add(skirt);

    makeStrutBetween(`canopy_arm_${sideTag}`,
      [sx * (L.halfW - 0.026), -0.018, 0.01],
      [sx * (L.halfW - 0.026), -L.canopyDrop - 0.012, L.canopyDepth - 0.022],
      0.016, matIron, { embed: 0.015, radialSeg: 8, parent: lidOffset }
    );

    const barFinial = makeMesh(`front_bar_finial_${sideTag}`, barFinialGeo, matBrass);
    barFinial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    barFinial.position.set(sx * (L.halfW + 0.018), -L.canopyDrop - 0.014, L.canopyDepth - 0.020);
    lidOffset.add(barFinial);
  }
  skirtGeo.dispose();
  barFinialGeo.dispose();

  const frontBarGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, L.W + 0.04, 12);
  const frontBar = markNamedPart(makeMesh('canopy_front_bar', frontBarGeo, matIron));
  frontBar.rotation.z = Math.PI * 0.5;
  frontBar.position.set(0, -L.canopyDrop - 0.014, L.canopyDepth - 0.020);
  lidOffset.add(frontBar);
  frontBarGeo.dispose();

  // Under-valance warm fairy bulbs when lantern sconces are active
  if (hasLanternSconces) {
    const bulbCount = Math.max(5, Math.min(9, Math.floor(L.W / 0.36)));
    const bulbCapGeo = new THREE.CylinderGeometry(0.010, 0.012, 0.016, 8);
    const fairyBulbGeo = new THREE.SphereGeometry(0.018, 10, 8);
    for (let i = 0; i < bulbCount; i++) {
      const bx = -L.halfW + 0.22 + (i / (bulbCount - 1)) * (L.W - 0.44);
      const cap = makeMesh(`fairy_socket_${i + 1}`, bulbCapGeo, matBrass);
      cap.position.set(bx, -L.canopyDrop - 0.032, L.canopyDepth - 0.022);
      lidOffset.add(cap);

      const bulb = makeMesh(`fairy_bulb_${i + 1}`, fairyBulbGeo, matBulb, false);
      bulb.position.set(bx, -L.canopyDrop - 0.052, L.canopyDepth - 0.022);
      lidOffset.add(bulb);
    }
    bulbCapGeo.dispose();
    fairyBulbGeo.dispose();
  }

  // ---- Manual Retract Crank Lever (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - 0.055, L.rollerY, L.rollerZ], {
    role: 'crank_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankArmGeo = makeTaperedTube([
    [0.01, 0, 0], [-0.035, 0, 0], [-0.042, -0.16, 0.02], [-0.048, -0.24, 0.03]
  ], 0.011, 12, 8);
  const crankArm = makeMesh('crank_lever_arm', crankArmGeo, matBrass);
  leverPivot.add(crankArm);
  crankArmGeo.dispose();

  const crankHandleGeo = makeLatheProfile([
    [0.0, 0.0], [0.014, 0.0], [0.020, 0.022], [0.018, 0.072], [0.012, 0.092], [0.0, 0.098]
  ], 10);
  const crankHandle = makeMesh('crank_wooden_grip', crankHandleGeo, matWood);
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.045, -0.24, 0.03);
  leverPivot.add(crankHandle);
  crankHandleGeo.dispose();

  // ---- Optional Asymmetric Hanging Bakery Signboard (Left Side) ----
  if (hasHangingSign) {
    const signBaseX = L.halfW + 0.06;
    const signArmY = L.fasciaY - 0.04;
    const signArmZ = 0.24;

    const signArmGeo = makeTaperedTube([
      [signBaseX - 0.06, signArmY, 0.02],
      [signBaseX + 0.04, signArmY, 0.10],
      [signBaseX + 0.42, signArmY, signArmZ],
      [signBaseX + 0.54, signArmY + 0.02, signArmZ + 0.06]
    ], [0.018, 0.016, 0.015, 0.012], 14, 8, { profile: 'rect', aspect: 0.85 });
    const signArm = markNamedPart(makeMesh('sign_bracket_arm', signArmGeo, matIron));
    animGroup.add(signArm);
    signArmGeo.dispose();

    const signScrollGeo = makeTaperedTube([
      [signBaseX - 0.03, signArmY - 0.22, 0.02],
      [signBaseX + 0.14, signArmY - 0.16, 0.11],
      [signBaseX + 0.28, signArmY - 0.06, 0.18],
      [signBaseX + 0.34, signArmY, 0.21]
    ], 0.011, 14, 8);
    const signScroll = makeMesh('sign_bracket_scroll', signScrollGeo, matIron);
    animGroup.add(signScroll);
    signScrollGeo.dispose();

    const signW = 0.36;
    const signH = 0.28;
    const signCenterX = signBaseX + 0.28;
    const signCenterY = signArmY - 0.24;
    const signCenterZ = signArmZ - 0.05;

    const signBoardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-signW * 0.46, signH * 0.46], [0, signH * 0.54], [signW * 0.46, signH * 0.46],
      [signW * 0.52, 0], [signW * 0.46, -signH * 0.46], [0, -signH * 0.54],
      [-signW * 0.46, -signH * 0.46], [-signW * 0.52, 0]
    ], 0.032, 0.006, { axis: 'z', cornerRadius: 0.022, bevelSegments: 2 }));
    const signBoard = markNamedPart(makeMesh('hanging_bakery_sign', signBoardGeo, matWood));
    signBoard.position.set(signCenterX, signCenterY, signCenterZ);
    signBoard.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    for (const [ci, dx] of [[1, -0.10], [2, 0.10]]) {
      makeStrutBetween(`sign_chain_${ci}`,
        [signCenterX + dx, signArmY, signCenterZ + dx * 0.36],
        [signCenterX + dx, signCenterY + signH * 0.46, signCenterZ],
        0.009, matBrass, { embed: 0.015, radialSeg: 8, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_hanging_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7E5130';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      // Stylized golden croissant icon
      ctx2d.fillStyle = '#D9913B';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.38, 66, 30, 0, Math.PI, Math.PI * 2);
      ctx2d.ellipse(w * 0.5, h * 0.40, 56, 22, 0, 0, Math.PI);
      ctx2d.fill();
      ctx2d.strokeStyle = '#8F5019';
      ctx2d.lineWidth = 4;
      for (const ox of [-28, 0, 28]) {
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + ox, h * 0.26);
        ctx2d.lineTo(w * 0.5 + ox * 0.85, h * 0.48);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#4A2E1B';
      ctx2d.font = 'bold 38px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAKERY', w * 0.5, h * 0.68, w - 56);
      ctx2d.fillStyle = '#A86228';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('FRESH DAILY', w * 0.5, h * 0.84, w - 72);
    }, { width: 384, height: 288, roughness: 0.48, metalness: 0.05 });

    mountSurfaceDecal('hanging_sign_face_f', signBoard, matSignDecal, [signW * 0.82, signH * 0.78], {
      face: '+z', surfaceOffset: 0.004, parent: animGroup
    });
    mountSurfaceDecal('hanging_sign_face_b', signBoard, matSignDecal, [signW * 0.82, signH * 0.78], {
      face: '-z', surfaceOffset: 0.004, parent: animGroup
    });
  }

  // ---- Optional Twin Brass Wall-Mounted Gooseneck Lanterns ----
  if (hasLanternSconces) {
    const rosetteGeo = makeLatheProfile([
      [0.0, 0.0], [0.052, 0.0], [0.056, 0.012], [0.042, 0.024], [0.022, 0.028], [0.0, 0.028]
    ], 12);
    const shadeGeo = makeLatheProfile([
      [0.0, 0.07], [0.022, 0.07], [0.036, 0.052], [0.072, 0.022],
      [0.088, 0.0], [0.078, -0.006], [0.0, -0.006]
    ], 14);
    const globeGeo = new THREE.SphereGeometry(0.058, 12, 10);
    const innerBulbGeo = new THREE.SphereGeometry(0.028, 10, 8);
    const dropFinialGeo = makeLatheProfile([
      [0.0, 0.0], [0.018, 0.0], [0.012, -0.018], [0.0, -0.036]
    ], 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lx = sx * Math.max(L.halfW - 0.22, plateW * 0.5 + 0.16);
      const ly = L.fasciaY + 0.03;
      const lz = L.fasciaD;

      const rosette = makeMesh(`lantern_rosette_${sideTag}`, rosetteGeo, matBrass);
      rosette.rotation.x = Math.PI * 0.5;
      rosette.position.set(lx, ly, lz - 0.004);
      animGroup.add(rosette);

      const neckGeo = makeTaperedTube([
        [lx, ly, lz + 0.01],
        [lx, ly + 0.09, lz + 0.08],
        [lx, ly + 0.13, lz + 0.17],
        [lx, ly + 0.09, lz + 0.22],
        [lx, ly + 0.04, lz + 0.22]
      ], 0.012, 14, 8);
      const neck = makeMesh(`lantern_gooseneck_${sideTag}`, neckGeo, matIron);
      animGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`lantern_shade_${sideTag}`, shadeGeo, matBrass));
      shade.position.set(lx, ly - 0.01, lz + 0.22);
      animGroup.add(shade);

      const globe = makeMesh(`lantern_globe_${sideTag}`, globeGeo, matGlass, false);
      globe.position.set(lx, ly - 0.052, lz + 0.22);
      animGroup.add(globe);

      const innerBulb = makeMesh(`lantern_bulb_${sideTag}`, innerBulbGeo, matBulb, false);
      innerBulb.position.set(lx, ly - 0.048, lz + 0.22);
      animGroup.add(innerBulb);

      const dropFinial = makeMesh(`lantern_finial_${sideTag}`, dropFinialGeo, matBrass);
      dropFinial.position.set(lx, ly - 0.106, lz + 0.22);
      animGroup.add(dropFinial);
    }
    rosetteGeo.dispose();
    shadeGeo.dispose();
    globeGeo.dispose();
    innerBulbGeo.dispose();
    dropFinialGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('wall_mount', animGroup, [0, L.fasciaY, 0], [0, Math.PI, 0], {
    provides: 'wall_mount',
    accepts: ['prop_small']
  });
  addSocket('top_stack', lidOffset, [0, -L.canopyDrop * 0.35 + 0.045, L.canopyDepth * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rollerY - 0.38, L.canopyDepth * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(fasciaGroup, {
    name: 'col_awning_fascia',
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