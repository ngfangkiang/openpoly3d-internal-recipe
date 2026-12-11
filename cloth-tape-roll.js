// Asset: cloth_tape_roll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi woven cloth tape roll with hollow cardboard core, peeled adhesive tail,
// spec label decal, and optional clip-on serrated metal cutter assembly.

export const meta = {
  id: 'cloth_tape_roll',
  name: 'Cloth Tape Roll',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['tape', 'cloth', 'craft', 'repair', 'supply', 'pickup', 'loot', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center anchor for hand-carry, inventory pickup, or magnetic loot attraction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gaffer_charcoal',
      options: ['gaffer_charcoal', 'medical_cream', 'hazard_amber', 'ranger_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rollThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.068,
      min: 0.040,
      max: 0.095,
      step: 0.005
    },
    tapeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.09,
      max: 0.20,
      step: 0.01
    },
    hasCutterClip: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gaffer Cloth Tape',
      values: { colorway: 'gaffer_charcoal', accentColor: '', rollThickness: 0.068, tapeWidth: 0.14, hasCutterClip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Medical Tape',
      values: { colorway: 'medical_cream', accentColor: '', rollThickness: 0.042, tapeWidth: 0.09, hasCutterClip: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Hazard Roll',
      values: { colorway: 'hazard_amber', accentColor: '', rollThickness: 0.092, tapeWidth: 0.19, hasCutterClip: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Night Tape',
      values: { colorway: 'gaffer_charcoal', accentColor: '#00E5FF', rollThickness: 0.072, tapeWidth: 0.15, hasCutterClip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Field Tape',
      values: { colorway: 'ranger_olive', accentColor: '#FF9E2C', rollThickness: 0.080, tapeWidth: 0.12, hasCutterClip: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'utility_craft_knife',
    'field_repair_kit',
    'canvas_tool_pouch',
    'brass_measuring_tape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gaffer_charcoal', 'medical_cream', 'hazard_amber', 'ranger_olive'], 'gaffer_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rollThickness = clamp(options.rollThickness, 0.040, 0.095, 0.068);
  const tapeWidth = clamp(options.tapeWidth, 0.09, 0.20, 0.14);
  const hasCutterClip = options.hasCutterClip !== undefined ? Boolean(options.hasCutterClip) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, rollThickness, tapeWidth, hasCutterClip, nightMode, scale: S });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    gaffer_charcoal: { cloth: '#3D4450', adhesive: '#C8CFD8', core: '#9C6B3F', metal: '#B8C4D0', brass: '#D4A24C', stripe: '#FF9E2C', badgeBg: '#272D36' },
    medical_cream:   { cloth: '#EDE5D4', adhesive: '#FFFDF7', core: '#A87C4F', metal: '#C4CED8', brass: '#D4A24C', stripe: '#C93B4B', badgeBg: '#2E5B88' },
    hazard_amber:    { cloth: '#D98E2B', adhesive: '#F2DC9B', core: '#8B5A32', metal: '#4B535E', brass: '#E6B84C', stripe: '#00E5FF', badgeBg: '#2A2F38' },
    ranger_olive:    { cloth: '#4C6B4A', adhesive: '#C8D1BA', core: '#8B5E38', metal: '#7E8894', brass: '#D4A24C', stripe: '#FF9E2C', badgeBg: '#324231' }
  };
  const pal = PALETTES[colorway] || PALETTES.gaffer_charcoal;
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const rCoreIn = 0.072 * S;
  const rCoreOut = 0.088 * S;
  const rRollOut = rCoreOut + rollThickness * S;
  const tapeH = tapeWidth * S;
  const coreTopY = tapeH + 0.008 * S;
  const coreBotY = 0.005 * S;
  const L = strictLayout({
    S, rCoreIn, rCoreOut, rRollOut, tapeH, coreTopY, coreBotY,
    rollDepth: rollThickness * S,
    badgeW: 0.086 * S,
    badgeH: Math.min(tapeH * 0.68, 0.086 * S),
    badgeD: 0.014 * S,
    hasCutterClip
  });

  const matCloth = makeMat('mat_tape_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matAdhesive = makeMat('mat_tape_adhesive', 'secondary_trim', {
    color: pal.adhesive, roughness: 0.22, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.24
  });
  const matCore = makeMat('mat_tape_core', 'wood_natural', {
    color: pal.core, roughness: 0.86, metalness: 0.0, microKind: 'cork'
  });
  const matCoreDark = makeMat('mat_tape_core_trim', 'wood_natural', {
    color: '#6E4726', roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matMetal = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkTrim = makeMat('mat_tape_housing', 'primary_surface', {
    color: pal.badgeBg, roughness: 0.48, metalness: 0.08, microKind: 'rubber'
  });
  const matGlowStripe = makeMat('mat_tape_glow_stripe', 'emissive_core', {
    color: stripeHex, roughness: 0.32, metalness: 0.06,
    emissive: stripeHex, emissiveIntensity: nightMode ? 1.35 : 0.08,
    dayEmissive: stripeHex, dayEmissiveIntensity: 0.08,
    nightEmissive: stripeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gaffer_charcoal;
    const sHex = rHex(applied.accentColor, p.stripe);
    if (matByName.mat_tape_cloth) matByName.mat_tape_cloth.color.set(p.cloth);
    if (matByName.mat_tape_adhesive) matByName.mat_tape_adhesive.color.set(p.adhesive);
    if (matByName.mat_tape_core) matByName.mat_tape_core.color.set(p.core);
    if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.metal);
    if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
    if (matByName.mat_tape_housing) matByName.mat_tape_housing.color.set(p.badgeBg);
    if (matByName.mat_tape_glow_stripe) {
      matByName.mat_tape_glow_stripe.color.set(sHex);
      setDayEmissive(matByName.mat_tape_glow_stripe, sHex, 0.08);
      setNightEmissive(matByName.mat_tape_glow_stripe, sHex, 1.35);
    }
  });

  // 1. Primary: Hollow Cardboard Core & Chunky Woven Cloth Roll
  const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoreIn, L.coreBotY],
    [L.rCoreOut + 0.002 * S, L.coreBotY],
    [L.rCoreOut + 0.002 * S, L.coreTopY],
    [L.rCoreIn + 0.003 * S, L.coreTopY],
    [L.rCoreIn, L.coreTopY - 0.003 * S],
    [L.rCoreIn, L.coreBotY]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('tape_cardboard_core', coreGeo, matCore)));
  coreGeo.dispose();

  const coreRimTopGeo = makeLatheProfile([
    [L.rCoreIn - 0.003 * S, L.coreTopY - 0.006 * S],
    [L.rCoreIn + 0.004 * S, L.coreTopY - 0.006 * S],
    [L.rCoreIn + 0.004 * S, L.coreTopY + 0.003 * S],
    [L.rCoreIn - 0.002 * S, L.coreTopY + 0.003 * S],
    [L.rCoreIn - 0.003 * S, L.coreTopY - 0.006 * S]
  ], 24);
  animGroup.add(makeMesh('core_rim_top', coreRimTopGeo, matCoreDark));
  coreRimTopGeo.dispose();

  const coreRimBotGeo = makeLatheProfile([
    [L.rCoreIn - 0.003 * S, L.coreBotY],
    [L.rCoreIn + 0.004 * S, L.coreBotY],
    [L.rCoreIn + 0.004 * S, L.coreBotY + 0.008 * S],
    [L.rCoreIn - 0.003 * S, L.coreBotY + 0.008 * S],
    [L.rCoreIn - 0.003 * S, L.coreBotY]
  ], 24);
  animGroup.add(makeMesh('core_rim_bot', coreRimBotGeo, matCoreDark));
  coreRimBotGeo.dispose();

  for (const [si, fracY] of [[1, 0.36], [2, 0.66]]) {
    const sy = L.coreBotY + (L.coreTopY - L.coreBotY) * fracY;
    const spiralGeo = makeLatheProfile([
      [L.rCoreIn - 0.0025 * S, sy - 0.0025 * S],
      [L.rCoreIn + 0.002 * S, sy - 0.0025 * S],
      [L.rCoreIn + 0.002 * S, sy + 0.0025 * S],
      [L.rCoreIn - 0.0025 * S, sy + 0.0025 * S],
      [L.rCoreIn - 0.0025 * S, sy - 0.0025 * S]
    ], 20);
    animGroup.add(makeMesh(`core_spiral_${si}`, spiralGeo, matCoreDark));
    spiralGeo.dispose();
  }

  const rollGeo = makeLatheProfile([
    [L.rCoreOut - 0.002 * S, 0],
    [L.rRollOut - 0.008 * S, 0],
    [L.rRollOut, 0.008 * S],
    [L.rRollOut, L.tapeH - 0.008 * S],
    [L.rRollOut - 0.008 * S, L.tapeH],
    [L.rCoreOut - 0.002 * S, L.tapeH],
    [L.rCoreOut - 0.002 * S, 0]
  ], 28);
  const rollMesh = markNamedPart(makeMesh('tape_cloth_roll', rollGeo, matCloth));
  animGroup.add(rollMesh);
  rollGeo.dispose();

  for (const [pi, frac] of [[1, 0.28], [2, 0.54], [3, 0.78]]) {
    const rPly = L.rCoreOut + L.rollDepth * frac;
    const plyGeo = makeLatheProfile([
      [rPly - 0.0022 * S, L.tapeH - 0.002 * S],
      [rPly + 0.0022 * S, L.tapeH - 0.002 * S],
      [rPly + 0.0018 * S, L.tapeH + 0.0045 * S],
      [rPly - 0.0018 * S, L.tapeH + 0.0045 * S],
      [rPly - 0.0022 * S, L.tapeH - 0.002 * S]
    ], 24);
    animGroup.add(makeMesh(`tape_top_ply_${pi}`, plyGeo, pi === 2 ? matAdhesive : matCloth));
    plyGeo.dispose();
  }

  const stripeY0 = L.tapeH * 0.14;
  const stripeY1 = stripeY0 + 0.011 * S;
  const stripeGeo = makeLatheProfile([
    [L.rRollOut - 0.002 * S, stripeY0],
    [L.rRollOut + 0.0035 * S, stripeY0 + 0.0015 * S],
    [L.rRollOut + 0.0035 * S, stripeY1 - 0.0015 * S],
    [L.rRollOut - 0.002 * S, stripeY1],
    [L.rRollOut - 0.002 * S, stripeY0]
  ], 28);
  animGroup.add(markNamedPart(makeMesh('tape_glow_stripe', stripeGeo, matGlowStripe, false)));
  stripeGeo.dispose();

  // 2. Secondary: Peeled Cloth Tape Tail + Glossy Adhesive Backing + Folded Pull Tab
  const tailY = L.tapeH * 0.5;
  const tailPts = [
    [L.rRollOut * Math.cos(-0.34), tailY, L.rRollOut * Math.sin(-0.34)],
    [(L.rRollOut + 0.002 * S) * Math.cos(-0.08), tailY, (L.rRollOut + 0.002 * S) * Math.sin(-0.08)],
    [L.rRollOut + 0.022 * S, tailY, 0.058 * S],
    [L.rRollOut + 0.056 * S, tailY, 0.118 * S],
    [L.rRollOut + 0.044 * S, tailY, 0.166 * S]
  ];
  const tailStations = [
    { t: 0.0, profile: 'rect', scaleX: L.tapeH * 0.46, scaleY: 0.0045 * S },
    { t: 0.4, profile: 'rect', scaleX: L.tapeH * 0.46, scaleY: 0.0045 * S },
    { t: 1.0, profile: 'rect', scaleX: L.tapeH * 0.45, scaleY: 0.0042 * S }
  ];
  const tailGeo = makeLoftSurface(tailPts, tailStations, {
    tubularSeg: 16, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
  });
  animGroup.add(markNamedPart(makeMesh('tape_peeled_tail', tailGeo, matCloth)));
  tailGeo.dispose();

  const adhPts = [
    [L.rRollOut + 0.015 * S, tailY, 0.056 * S],
    [L.rRollOut + 0.049 * S, tailY, 0.116 * S],
    [L.rRollOut + 0.037 * S, tailY, 0.161 * S]
  ];
  const adhStations = [
    { t: 0.0, profile: 'rect', scaleX: L.tapeH * 0.42, scaleY: 0.0022 * S },
    { t: 1.0, profile: 'rect', scaleX: L.tapeH * 0.41, scaleY: 0.0022 * S }
  ];
  const adhGeo = makeLoftSurface(adhPts, adhStations, {
    tubularSeg: 10, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0]
  });
  animGroup.add(makeMesh('tape_adhesive_backing', adhGeo, matAdhesive));
  adhGeo.dispose();

  const tabGeo = makeRoundedBox(0.016 * S, L.tapeH * 0.88, 0.022 * S, 0.003 * S, 1, 2.4);
  const tabMesh = markNamedPart(makeMesh('tape_starter_tab', tabGeo, matGlowStripe, false));
  tabMesh.position.set(L.rRollOut + 0.039 * S, tailY, 0.169 * S);
  tabMesh.rotation.y = -0.58;
  animGroup.add(tabMesh);
  tabGeo.dispose();

  // 3. Tertiary: Front Spec Label Plaque + Decal & Rear Batch Plate
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.badgeW, L.badgeH, L.badgeD, 0.004 * S, 1, 2.5));
  const badgeMesh = markNamedPart(makeMesh('tape_spec_badge', badgeGeo, matDarkTrim));
  badgeMesh.position.set(0, L.tapeH * 0.56, L.rRollOut + 0.002 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_tape_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLOTH TAPE', w * 0.5, h * 0.17, w - 28);
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('50MM HEAVY', w * 0.5, h * 0.58, w - 32);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, h * 0.78, w - 48, 12);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.06, transparent: false });

  mountSurfaceDecal('tape_front_label_decal', badgeMesh, matLabelDecal, [L.badgeW * 0.86, L.badgeH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.badgeH * 0.72, 0.012 * S, 0.004 * S, 1, 2.5));
  const rearPad = makeMesh('tape_rear_stamp_pad', rearPadGeo, matDarkTrim);
  rearPad.position.set(0, L.tapeH * 0.56, -(L.rRollOut + 0.002 * S));
  animGroup.add(rearPad);
  rearPadGeo.dispose();

  const rStud = 0.0065 * S;
  const rearStudGeo = new THREE.SphereGeometry(rStud, 8, 6);
  for (const [ri, rx] of [[1, -0.022 * S], [2, 0.022 * S]]) {
    const stud = makeMesh(`tape_rear_stud_${ri}`, rearStudGeo, matBrass);
    stud.position.set(rx, L.tapeH * 0.56, -(L.rRollOut + 0.008 * S));
    animGroup.add(stud);
  }
  rearStudGeo.dispose();

  // 4. Optional Structure: Clip-On Serrated Metal Cutter Assembly
  if (hasCutterClip) {
    const cutX = -(L.rRollOut + 0.011 * S);
    const armLen = L.rollDepth + 0.018 * S;
    const armCenterX = -(L.rCoreOut + L.rollDepth * 0.5 + 0.005 * S);

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.tapeH + 0.022 * S, 0.068 * S, 0.005 * S, 1, 2.6));
    const spine = markNamedPart(makeMesh('cutter_saddle_body', spineGeo, matMetal));
    spine.position.set(cutX, L.tapeH * 0.5 + 0.005 * S, 0);
    animGroup.add(spine);
    spineGeo.dispose();

    const topArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.6));
    const topArm = makeMesh('cutter_top_arm', topArmGeo, matMetal);
    topArm.position.set(armCenterX, L.tapeH + 0.015 * S, 0);
    animGroup.add(topArm);
    topArmGeo.dispose();

    const botArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen * 0.72, 0.012 * S, 0.050 * S, 0.004 * S, 1, 2.6));
    const botArm = makeMesh('cutter_bot_arm', botArmGeo, matMetal);
    botArm.position.set(-(L.rRollOut - armLen * 0.28), 0.014 * S, 0);
    animGroup.add(botArm);
    botArmGeo.dispose();

    const bladeH = L.tapeH * 0.82;
    const toothCount = 5;
    const bladePts = [[0, -bladeH * 0.5], [0, bladeH * 0.5]];
    for (let i = 0; i < toothCount; i++) {
      const yTop = bladeH * 0.5 - (i / toothCount) * bladeH;
      const yMid = bladeH * 0.5 - ((i + 0.5) / toothCount) * bladeH;
      const yBot = bladeH * 0.5 - ((i + 1) / toothCount) * bladeH;
      bladePts.push([0.018 * S, yMid]);
      bladePts.push([0.008 * S, yBot]);
      if (i === 0) bladePts[1] = [0.008 * S, yTop];
    }
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.006 * S, 0.0015 * S, {
      axis: 'x', bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh('cutter_serrated_blade', bladeGeo, matBrass));
    bladeMesh.position.set(cutX + 0.002 * S, L.tapeH * 0.5 + 0.004 * S, 0.032 * S);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    const rRoller = 0.009 * S;
    const rollerGeo = makeLatheProfile([
      [0, 0], [rRoller, 0], [rRoller, L.tapeH + 0.004 * S], [0, L.tapeH + 0.004 * S]
    ], 12);
    const roller = makeMesh('cutter_guide_roller', rollerGeo, matDarkTrim);
    roller.position.set(cutX + 0.012 * S, 0.012 * S, 0.022 * S);
    animGroup.add(roller);
    rollerGeo.dispose();

    const rRivet = 0.007 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [ci, cy] of [[1, L.tapeH * 0.25], [2, L.tapeH * 0.78]]) {
      const rv = makeMesh(`cutter_rivet_${ci}`, rivetGeo, matBrass);
      rv.position.set(cutX - 0.008 * S, cy, -0.016 * S);
      animGroup.add(rv);
    }
    rivetGeo.dispose();

    const gripGeo = makeRoundedBox(0.007 * S, L.tapeH * 0.42, 0.008 * S, 0.002 * S, 1, 2.4);
    for (const [gi, gz] of [[1, -0.004 * S], [2, 0.010 * S]]) {
      const gr = makeMesh(`cutter_grip_rib_${gi}`, gripGeo, matDarkTrim);
      gr.position.set(cutX - 0.009 * S, L.tapeH * 0.5 + 0.004 * S, gz);
      animGroup.add(gr);
    }
    gripGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.tapeH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_cloth_tape_roll', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}