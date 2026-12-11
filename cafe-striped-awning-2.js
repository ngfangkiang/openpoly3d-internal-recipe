// Asset: cafe_striped_awning | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted Parisian bistro striped awning with scalloped valance, wrought-iron scrolls & night festoon bulbs.
export const meta = {
  id: 'cafe_striped_awning',
  name: 'Cafe Striped Awning',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.4,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'retractable_canopy', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['cafe', 'awning', 'storefront', 'signage', 'bistro', 'striped', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting ledger center facing -Z against storefront facade',
    under_canopy_lamp: 'Underside center mount for hanging bistro menu board or pendant lamp',
    sign_front: 'Front valance fascia center for custom cafe medallion or open sign'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parisian_crimson',
      options: ['parisian_crimson', 'matcha_cream', 'coastal_navy']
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
    stripeCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 11,
      step: 2
    },
    hasBistroLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideGussets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Parisian Crimson Bistro',
      values: {
        colorway: 'parisian_crimson',
        accentColor: '',
        awningWidth: 2.6,
        stripeCount: 7,
        hasBistroLights: true,
        hasSideGussets: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Espresso Canopy',
      values: {
        colorway: 'matcha_cream',
        accentColor: '',
        awningWidth: 1.8,
        stripeCount: 5,
        hasBistroLights: false,
        hasSideGussets: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Boulangerie Awning',
      values: {
        colorway: 'coastal_navy',
        accentColor: '',
        awningWidth: 3.4,
        stripeCount: 11,
        hasBistroLights: true,
        hasSideGussets: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: {
        colorway: 'parisian_crimson',
        accentColor: '#FF9E2C',
        awningWidth: 2.8,
        stripeCount: 9,
        hasBistroLights: true,
        hasSideGussets: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Side Matcha Shade',
      values: {
        colorway: 'matcha_cream',
        accentColor: '#FF6B4A',
        awningWidth: 2.4,
        stripeCount: 7,
        hasBistroLights: true,
        hasSideGussets: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'cafe_chalkboard_aframe',
    'bistro_round_patio_table',
    'wall_mounted_cafe_lantern',
    'wooden_window_flower_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parisian_crimson', 'matcha_cream', 'coastal_navy'], 'parisian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const awningWidth = clamp(options.awningWidth, 1.8, 3.4, 2.6);
  const rawStripes = clampInt(options.stripeCount, 5, 11, 7);
  const stripeCount = rawStripes % 2 === 0 ? Math.min(11, rawStripes + 1) : rawStripes;
  const hasBistroLights = options.hasBistroLights !== undefined ? Boolean(options.hasBistroLights) : true;
  const hasSideGussets = options.hasSideGussets !== undefined ? Boolean(options.hasSideGussets) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, awningWidth, stripeCount, hasBistroLights, hasSideGussets, nightMode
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
    parisian_crimson: {
      stripeA: '#C93B4B',
      stripeB: '#FFF6E5',
      wood: '#7A4E2D',
      iron: '#343B44',
      brass: '#D4A24C',
      liner: '#5C3038',
      bulb: '#FF9E2C',
      signBg: '#2A1D1B'
    },
    matcha_cream: {
      stripeA: '#3B8C5A',
      stripeB: '#F9F1DF',
      wood: '#9C6B3F',
      iron: '#3B3532',
      brass: '#D8A84E',
      liner: '#2B4C38',
      bulb: '#FFB347',
      signBg: '#233329'
    },
    coastal_navy: {
      stripeA: '#285496',
      stripeB: '#F4F7FA',
      wood: '#845D3E',
      iron: '#3A424D',
      brass: '#E0B454',
      liner: '#1E3557',
      bulb: '#FFC266',
      signBg: '#1B283D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.parisian_crimson;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const w = awningWidth;
  const halfW = w * 0.5;
  const projZ = 1.06;
  const dropY = 0.54;
  const slopeLen = Math.hypot(projZ, dropY);
  const slopeAng = Math.atan2(dropY, projZ);
  const ledgerH = 0.14;
  const ledgerD = 0.065;
  const hingeY = 0.78;
  const hingeZ = ledgerD + 0.048;
  const valanceH = 0.21;
  const canvasThick = 0.026;
  const rRoller = 0.042;
  const rLeadBar = 0.022;
  const rBolt = 0.015;
  const bracketX = halfW - 0.06;
  const bracketBotY = hingeY - dropY - 0.14;
  const bulbCount = Math.min(7, Math.max(5, Math.round(w * 2.1)));

  const L = strictLayout({
    w, halfW, projZ, dropY, slopeLen, slopeAng,
    ledgerH, ledgerD, hingeY, hingeZ, valanceH, canvasThick,
    rRoller, rLeadBar, rBolt, bracketX, bracketBotY,
    stripeCount, bulbCount, hasBistroLights, hasSideGussets
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.35;

  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.32
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'primary_surface', {
    color: pal.stripeB, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.28
  });
  const matLiner = makeMat('mat_awning_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
  });
  const matWood = makeMat('mat_awning_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBulb = makeMat('mat_bistro_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.12, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.85 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_cafe_sign_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, cw - 24, ch - 24);
    ctx2d.strokeStyle = pal.stripeB;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, cw - 44, ch - 44);
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFÉ BISTRO', cw * 0.5, ch * 0.44, cw - 68);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH ROAST · PATISSERIE', cw * 0.5, ch * 0.74, cw - 76);
  }, {
    width: 512, height: 224, roughness: 0.36, metalness: 0.15,
    transparent: false,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: bulbHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parisian_crimson;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_awning_liner) matByName.mat_awning_liner.color.set(p.liner);
    if (matByName.mat_awning_wood) matByName.mat_awning_wood.color.set(p.wood);
    if (matByName.mat_awning_iron) matByName.mat_awning_iron.color.set(p.iron);
    if (matByName.mat_awning_brass) matByName.mat_awning_brass.color.set(p.brass);
    if (matByName.mat_bistro_bulb) {
      matByName.mat_bistro_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_bistro_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_bistro_bulb, bHex, 1.85);
    }
    if (matByName.mat_cafe_sign_decal) {
      setDayEmissive(matByName.mat_cafe_sign_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_cafe_sign_decal, bHex, 0.32);
    }
  });

  // 1. Wall-mounted ledger beam, rain hood & wrought-iron backplates
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w + 0.12, L.ledgerH, L.ledgerD, 0.014, 2, smooth));
  const ledgerMesh = markNamedPart(makeMesh('wall_ledger_beam', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.hingeY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const hoodPts = [
    [0.0, 0.048],
    [0.14, 0.042],
    [0.19, -0.014],
    [0.172, -0.024],
    [0.125, 0.024],
    [0.0, 0.028]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.w + 0.16, 0.005, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const hoodMesh = markNamedPart(makeMesh('rain_hood_cap', hoodGeo, matIron));
  hoodMesh.position.set(0, L.hingeY + L.ledgerH * 0.5 + 0.006, 0.002);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const wallPlateH = L.hingeY - L.bracketBotY + 0.10;
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, wallPlateH, 0.024, 0.008, 2, 2.5));
  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  const bracketXs = L.w >= 2.8 ? [-L.bracketX, 0, L.bracketX] : [-L.bracketX, L.bracketX];

  for (const [bIdx, bx] of bracketXs.entries()) {
    const tag = bx < -0.1 ? 'r' : (bx > 0.1 ? 'l' : 'c');
    const plate = markNamedPart(makeMesh(`wall_bracket_${tag}`, wallPlateGeo, matIron));
    plate.position.set(bx, L.bracketBotY + wallPlateH * 0.5 - 0.02, 0.014);
    animGroup.add(plate);

    for (const [kIdx, by] of [L.bracketBotY + 0.04, L.hingeY - 0.02].entries()) {
      const bolt = makeMesh(`wall_bolt_${bIdx}_${kIdx}`, boltGeo, matBrass);
      bolt.position.set(bx, by, 0.028);
      animGroup.add(bolt);
    }
  }
  wallPlateGeo.dispose();
  boltGeo.dispose();

  // Roller drum & brass end finials
  const rollerProfile = [
    [0, -L.halfW - 0.02],
    [L.rRoller * 0.85, -L.halfW - 0.02],
    [L.rRoller, -L.halfW],
    [L.rRoller, L.halfW],
    [L.rRoller * 0.85, L.halfW + 0.02],
    [0, L.halfW + 0.02]
  ];
  const rollerGeo = makeLatheProfile(rollerProfile, 14);
  const rollerMesh = markNamedPart(makeMesh('awning_roller_tube', rollerGeo, matIron));
  rollerMesh.rotation.z = -Math.PI * 0.5;
  rollerMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(rollerMesh);
  rollerGeo.dispose();

  const finialProfile = [
    [0, 0],
    [L.rRoller * 1.15, 0],
    [L.rRoller * 1.15, 0.024],
    [L.rRoller * 0.65, 0.042],
    [L.rRoller * 0.88, 0.068],
    [L.rRoller * 0.42, 0.095],
    [0, 0.105]
  ];
  const finialGeo = makeLatheProfile(finialProfile, 12);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`roller_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    fin.position.set(sx * (L.halfW + 0.012), L.hingeY, L.hingeZ);
    animGroup.add(fin);

    // Side wrought-iron support arm & decorative S-scroll bracket
    const armY = L.hingeY - L.dropY;
    makeStrutBetween(
      `side_support_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bracketX, armY, 0.018],
      [sx * L.bracketX, armY, L.hingeZ + L.projZ],
      0.015, matIron, { embed: 0.014, parent: animGroup }
    );
    makeStrutBetween(
      `side_diag_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bracketX, L.bracketBotY + 0.02, 0.022],
      [sx * L.bracketX, armY, L.hingeZ + L.projZ * 0.52],
      0.012, matIron, { embed: 0.014, parent: animGroup }
    );

    const scrollPts = [
      [sx * L.bracketX, L.bracketBotY + 0.05, 0.04],
      [sx * L.bracketX, L.bracketBotY + 0.12, 0.16],
      [sx * L.bracketX, armY - 0.04, 0.24],
      [sx * L.bracketX, armY - 0.01, 0.38],
      [sx * L.bracketX, armY - 0.06, 0.46],
      [sx * L.bracketX, armY - 0.11, 0.40]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.011, 0.010, 0.009, 0.009, 0.008, 0.007], 16, 8, {
      profile: 'round', capEnds: true
    });
    const scrollMesh = makeMesh(`iron_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  finialGeo.dispose();

  // Asymmetric hero accent: right-side manual crank gearbox + hanging brass crank eyelet
  const gearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.095, 0.088, 0.012, 2, 2.4));
  const gearMesh = markNamedPart(makeMesh('crank_gearbox', gearGeo, matIron));
  gearMesh.position.set(-L.halfW - 0.045, L.hingeY - 0.02, L.hingeZ);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const crankLoopGeo = new THREE.TorusGeometry(0.032, 0.008, 8, 16);
  const crankLoop = makeMesh('crank_eyelet', crankLoopGeo, matBrass);
  crankLoop.position.set(-L.halfW - 0.045, L.hingeY - 0.092, L.hingeZ);
  animGroup.add(crankLoop);
  crankLoopGeo.dispose();

  // 2. Articulated Awning Canopy Pivot
  const canopyPivot = markNamedPart(mountPivotAtLocal('canopy_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'awning_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 14] }
  }));
  const canopyOffset = makeOffsetGroup(canopyPivot, 'canopy_offset', { rot: [0, 0, 0] });

  // Inner backing liner (inset from top & sides for zero Z-fighting and clean underside)
  const linerGeo = makeRoundedBox(L.w - 0.04, 0.014, L.slopeLen - 0.03, 0.005, 1, 2.2);
  const linerMesh = markNamedPart(makeMesh('canopy_underside_liner', linerGeo, matLiner));
  const linerOff = -0.012;
  linerMesh.position.set(
    0,
    -L.dropY * 0.5 + linerOff * Math.cos(L.slopeAng),
    L.projZ * 0.5 + linerOff * Math.sin(L.slopeAng)
  );
  linerMesh.rotation.x = L.slopeAng;
  canopyOffset.add(linerMesh);
  linerGeo.dispose();

  // Alternating 3D quilted fabric stripes + matching scalloped valance tabs
  const stripeW = L.w / L.stripeCount;
  const stripeGeo = makeRoundedBox(stripeW - 0.004, L.canvasThick, L.slopeLen, 0.010, 2, smooth);
  const tabW = stripeW - 0.004;
  const tabHalfW = tabW * 0.5;
  const tabArchR = Math.min(tabHalfW, L.valanceH * 0.52);
  const tabStraightH = L.valanceH - tabArchR;
  const tabPts = [
    [-tabHalfW, 0],
    [tabHalfW, 0],
    [tabHalfW, -tabStraightH]
  ];
  const archSegs = 8;
  for (let a = 1; a <= archSegs; a++) {
    const theta = (a / archSegs) * Math.PI;
    tabPts.push([
      Math.cos(theta) * tabHalfW,
      -tabStraightH - Math.sin(theta) * tabArchR
    ]);
  }
  const valanceGeo = makeBeveledExtrude(tabPts, 0.016, 0.004, {
    axis: 'z', bevelSegments: 1
  });

  const stripeOff = 0.008;
  for (let i = 0; i < L.stripeCount; i++) {
    const sxPos = -L.halfW + (i + 0.5) * stripeW;
    const matPanel = i % 2 === 0 ? matStripeA : matStripeB;

    const panel = makeMesh(`canopy_stripe_${i}`, stripeGeo, matPanel);
    panel.position.set(
      sxPos,
      -L.dropY * 0.5 + stripeOff * Math.cos(L.slopeAng),
      L.projZ * 0.5 + stripeOff * Math.sin(L.slopeAng)
    );
    panel.rotation.x = L.slopeAng;
    canopyOffset.add(panel);

    const tab = makeMesh(`valance_tab_${i}`, valanceGeo, matPanel);
    tab.position.set(sxPos, -L.dropY, L.projZ + 0.014);
    canopyOffset.add(tab);
  }
  stripeGeo.dispose();
  valanceGeo.dispose();

  // Front lead bar & brass finials
  const leadProfile = [
    [0, -L.halfW - 0.02],
    [L.rLeadBar, -L.halfW - 0.02],
    [L.rLeadBar, L.halfW + 0.02],
    [0, L.halfW + 0.02]
  ];
  const leadGeo = makeLatheProfile(leadProfile, 12);
  const leadMesh = markNamedPart(makeMesh('front_lead_bar', leadGeo, matIron));
  leadMesh.rotation.z = -Math.PI * 0.5;
  leadMesh.position.set(0, -L.dropY, L.projZ);
  canopyOffset.add(leadMesh);
  leadGeo.dispose();

  const frontFinGeo = new THREE.SphereGeometry(L.rLeadBar * 1.45, 10, 8);
  for (const sx of [-1, 1]) {
    const fFin = makeMesh(`front_finial_${sx > 0 ? 'l' : 'r'}`, frontFinGeo, matBrass);
    fFin.position.set(sx * (L.halfW + 0.028), -L.dropY, L.projZ);
    canopyOffset.add(fFin);
  }
  frontFinGeo.dispose();

  // Optional side triangular fabric gussets
  if (L.hasSideGussets) {
    const gussetPts = [
      [0.015, -0.012],
      [L.projZ - 0.018, -L.dropY + 0.008],
      [0.015, -L.dropY + 0.008]
    ];
    const gussetGeo = makeBeveledExtrude(gussetPts, 0.018, 0.004, {
      axis: 'x', cornerRadius: 0.008, bevelSegments: 1
    });
    for (const sx of [-1, 1]) {
      const gusset = markNamedPart(makeMesh(`side_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matStripeA));
      gusset.position.set(sx * (L.halfW - 0.022), 0, 0);
      canopyOffset.add(gusset);
    }
    gussetGeo.dispose();
  }

  // Front framed Cafe Bistro medallion plaque + canvas decal
  const signW = Math.min(0.86, L.w * 0.34);
  const signH = 0.24;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW + 0.036, signH + 0.036, 0.028, 0.010, 2, 2.4));
  const signFrame = markNamedPart(makeMesh('cafe_sign_frame', signFrameGeo, matBrass));
  signFrame.position.set(0, -L.dropY - L.valanceH * 0.38, L.projZ + 0.036);
  canopyOffset.add(signFrame);
  signFrameGeo.dispose();

  const signBoardGeo = makeRoundedBox(signW, signH, 0.022, 0.006, 1, 2.2);
  const signBoard = markNamedPart(makeMesh('cafe_sign_board', signBoardGeo, matIron));
  signBoard.position.set(0, -L.dropY - L.valanceH * 0.38, L.projZ + 0.044);
  canopyOffset.add(signBoard);
  signBoardGeo.dispose();

  mountSurfaceDecal('cafe_sign_graphic', signBoard, matSignDecal, [signW * 0.94, signH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: canopyOffset
  });

  // Optional festoon bistro string lights under front lead bar
  if (L.hasBistroLights) {
    const wireSpan = L.w - 0.16;
    const wirePts = [];
    const wireSamples = 18;
    for (let s = 0; s <= wireSamples; s++) {
      const u = s / wireSamples;
      const wx = -wireSpan * 0.5 + u * wireSpan;
      const sag = Math.sin(u * Math.PI) * 0.065;
      wirePts.push([wx, -L.dropY - 0.022 - sag, L.projZ - 0.065]);
    }
    const wireGeo = makeTaperedTube(wirePts, 0.006, 20, 6, { profile: 'round', capEnds: true });
    const wireMesh = markNamedPart(makeMesh('bistro_light_cable', wireGeo, matIron));
    canopyOffset.add(wireMesh);
    wireGeo.dispose();

    const sockGeo = new THREE.CylinderGeometry(0.013, 0.016, 0.028, 8);
    const bulbProfile = [
      [0, -0.058],
      [0.018, -0.054],
      [0.028, -0.038],
      [0.026, -0.018],
      [0.013, 0.0],
      [0, 0.0]
    ];
    const bulbGeo = makeLatheProfile(bulbProfile, 10);

    for (let b = 0; b < L.bulbCount; b++) {
      const u = (b + 0.5) / L.bulbCount;
      const bx = -wireSpan * 0.5 + u * wireSpan;
      const sag = Math.sin(u * Math.PI) * 0.065;
      const by = -L.dropY - 0.022 - sag;
      const bz = L.projZ - 0.065;

      const sock = makeMesh(`bistro_socket_${b}`, sockGeo, matBrass);
      sock.position.set(bx, by - 0.014, bz);
      canopyOffset.add(sock);

      const bulb = makeMesh(`bistro_bulb_${b}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by - 0.026, bz);
      canopyOffset.add(bulb);
    }
    sockGeo.dispose();
    bulbGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.hingeY, 0], [0, Math.PI, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('under_canopy_lamp', canopyOffset, [0, -L.dropY * 0.48, L.projZ * 0.52], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('sign_front', canopyOffset, [0, -L.dropY - L.valanceH * 0.38, L.projZ + 0.062], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_wall_ledger',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.hingeY + L.bracketBotY) * 0.5, L.ledgerD * 0.5],
    halfExtents: [L.halfW + 0.06, (L.hingeY - L.bracketBotY) * 0.5 + 0.08, L.ledgerD * 0.5 + 0.02],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_awning_canopy',
    type: 'box',
    parentNode: canopyOffset,
    center: [0, -L.dropY * 0.5, L.projZ * 0.5],
    rot: [L.slopeAng, 0, 0],
    halfExtents: [L.halfW + 0.02, 0.045, L.slopeLen * 0.5 + 0.02],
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