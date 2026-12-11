// Asset: retro_date_stamper | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Mechanical heavy-duty desk date stamper with spring-loaded press carriage, rotary date bands, slide-out ink cartridge, and optional walnut desk cradle.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_date_stamper',
  name: 'Retro Mechanical Date Stamper',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'kinetic_mechanism', 'customizable_colorway'],
  sceneTags: ['retro', 'office', 'stamper', 'date_stamp', 'desk', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the ergonomic press handle for charms or desk indicators',
    interior_socket: 'Center impression zone beneath the date drum for paper slips or ink targets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_steel',
      options: ['vintage_steel', 'brass_bureau', 'crimson_clerk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasDeskCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Steel Desk Stamper',
      values: { colorway: 'vintage_steel', accentColor: '', frameWidth: 0.36, hasDeskCradle: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clerk Stamper',
      values: { colorway: 'crimson_clerk', accentColor: '', frameWidth: 0.28, hasDeskCradle: false, pressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Bureau Press',
      values: { colorway: 'brass_bureau', accentColor: '', frameWidth: 0.48, hasDeskCradle: true, pressAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Shift Lit Stamper',
      values: { colorway: 'vintage_steel', accentColor: '#00E5FF', frameWidth: 0.38, hasDeskCradle: true, pressAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Press',
      values: { colorway: 'brass_bureau', accentColor: '#FF9E2C', frameWidth: 0.44, hasDeskCradle: false, pressAmount: 0.9, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'brass_desk_ink_pad',
    'rotary_desk_calendar',
    'vintage_metal_stapler',
    'enamel_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeCogPoints, wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_steel', 'brass_bureau', 'crimson_clerk'], 'vintage_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.28, 0.48, 0.36);
  const hasDeskCradle = options.hasDeskCradle !== undefined ? Boolean(options.hasDeskCradle) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, hasDeskCradle, pressAmount, nightMode, scale: scaleVal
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
    vintage_steel: {
      body: '#4E6B7A',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      rubber: '#2B3038',
      ink: '#C93B4B',
      wood: '#8A5A36',
      glow: '#00E5FF'
    },
    brass_bureau: {
      body: '#2F5249',
      steel: '#9CA6B2',
      brass: '#E2B24C',
      rubber: '#342B24',
      ink: '#2F6FD6',
      wood: '#6E4726',
      glow: '#FF9E2C'
    },
    crimson_clerk: {
      body: '#B53844',
      steel: '#C4CCD4',
      brass: '#D8A852',
      rubber: '#282C34',
      ink: '#2F6FD6',
      wood: '#9C6B3F',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cradleH = 0.032 * S;
  const cradleDeckY = 0.022 * S;
  const stampBaseY = hasDeskCradle ? cradleDeckY : 0;
  const baseW = frameWidth * S;
  const baseD = 0.24 * S;
  const footH = 0.020 * S;
  const rFoot = 0.024 * S;
  const cheekW = 0.042 * S;
  const cheekH = 0.24 * S;
  const innerSpanW = baseW - cheekW * 2;
  const housingH = 0.115 * S;
  const housingY = stampBaseY + footH + cheekH - housingH * 0.42;
  const housingTopY = housingY + housingH * 0.5;
  const inkSlotY = stampBaseY + footH + 0.095 * S;
  const inkSlideMax = 0.11 * S;
  const pressTravel = 0.046 * S;
  const carriageRestY = housingTopY + 0.056 * S;
  const yokeH = 0.044 * S;
  const yokeW = baseW * 0.90;
  const yokeD = baseD * 0.64;
  const rodX = baseW * 0.5 - cheekW * 0.5;
  const rRod = 0.011 * S;
  const rSpring = 0.019 * S;
  const handleH = 0.195 * S;
  const rHandleBase = 0.028 * S;
  const rHandleBulb = 0.056 * S;
  const rHandleCap = 0.044 * S;
  const handleTopLocalY = yokeH * 0.5 + handleH;
  const drumLocalY = -(carriageRestY - (stampBaseY + footH + 0.068 * S));
  const rDrum = 0.032 * S;
  const rCogOuter = 0.042 * S;
  const rCogInner = 0.034 * S;
  const rRivet = 0.0085 * S;
  const rLed = 0.012 * S;
  const cradleW = baseW + 0.12 * S;
  const cradleD = baseD + 0.19 * S;
  const cradleCenterZ = 0.055 * S;

  const L = strictLayout({
    S, hasDeskCradle, cradleH, cradleDeckY, stampBaseY,
    baseW, baseD, footH, rFoot, cheekW, cheekH, innerSpanW,
    housingH, housingY, housingTopY, inkSlotY, inkSlideMax,
    pressTravel, carriageRestY, yokeH, yokeW, yokeD,
    rodX, rRod, rSpring, handleH, rHandleBase, rHandleBulb, rHandleCap,
    handleTopLocalY, drumLocalY, rDrum, rCogOuter, rCogInner,
    rRivet, rLed, cradleW, cradleD, cradleCenterZ
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_stamper_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, clearcoat: 0.22, clearcoatRoughness: 0.28, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_stamper_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_stamper_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRubber = makeMat('mat_stamper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_stamper_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.03, microKind: 'knurled_grip'
  });
  const matInk = makeMat('mat_stamper_ink', 'secondary_trim', {
    color: pal.ink, roughness: 0.74, metalness: 0.04, microKind: 'cloth'
  });
  const matWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matPaper = makeMat('mat_stamp_paper', 'cloth_accent', {
    color: '#F6EEDF', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_index_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_stamper_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stamper_body) matByName.mat_stamper_body.color.set(p.body);
    if (matByName.mat_stamper_steel) matByName.mat_stamper_steel.color.set(p.steel);
    if (matByName.mat_stamper_brass) matByName.mat_stamper_brass.color.set(p.brass);
    if (matByName.mat_stamper_rubber) matByName.mat_stamper_rubber.color.set(p.rubber);
    if (matByName.mat_stamper_grip) matByName.mat_stamper_grip.color.set(p.rubber);
    if (matByName.mat_stamper_ink) matByName.mat_stamper_ink.color.set(p.ink);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_stamper_glow) {
      matByName.mat_stamper_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stamper_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_stamper_glow, gHex, 1.35);
    }
  });

  // 1. Optional Walnut Desk Cradle & Stamped Approval Slip
  if (L.hasDeskCradle) {
    const cradleGeo = makeRecessedPanel(L.cradleW, L.cradleH, L.cradleD, 0.026 * S, L.cradleH - L.cradleDeckY, 0.008 * S, { upAxis: '+y' });
    const cradleMesh = markNamedPart(makeMesh('desk_cradle_tray', cradleGeo, matWood));
    cradleMesh.position.set(0, L.cradleH * 0.5, L.cradleCenterZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW - 0.03 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    for (const [rIdx, rz] of [[1, L.cradleCenterZ + L.cradleD * 0.5 - 0.012 * S], [2, L.cradleCenterZ - L.cradleD * 0.5 + 0.012 * S]]) {
      const rail = makeMesh(`cradle_brass_rail_${rIdx}`, railGeo, matBrass);
      rail.position.set(0, L.cradleH + 0.002 * S, rz);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const paperW = Math.min(L.baseW * 0.78, L.cradleW - 0.08 * S);
    const paperD = 0.115 * S;
    const paperH = 0.006 * S;
    const paperGeo = makeRoundedBox(paperW, paperH, paperD, 0.002 * S, 1, 2.8);
    const paperMesh = markNamedPart(makeMesh('stamped_paper_slip', paperGeo, matPaper));
    paperMesh.position.set(0.012 * S, L.cradleDeckY + paperH * 0.5, L.baseD * 0.5 + 0.068 * S);
    paperMesh.rotation.y = -0.05;
    animGroup.add(paperMesh);
    paperGeo.dispose();

    const matStampSlipDecal = makeCanvasDecal('mat_stamp_slip_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EEDF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(20, 18, w - 40, h - 36);
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(30, 28, w - 60, h - 56);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VERIFIED', w * 0.5, h * 0.34, w - 84);
      ctx2d.font = 'bold 34px monospace';
      ctx2d.fillText('09 DEC 2026', w * 0.5, h * 0.68, w - 84);
    }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

    mountSurfaceDecal('paper_stamp_imprint', paperMesh, matStampSlipDecal, [paperW * 0.84, paperD * 0.78], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 2. Static Stamper Base Frame, Feet, Side Cheeks & Upper Enamel Housing
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.45],
    [L.rFoot * 0.78, L.footH],
    [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stamper_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - L.cheekW * 0.5), L.stampBaseY, sz * (L.baseD * 0.5 - L.rFoot * 1.15));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cheekProfile = [
    [-L.baseD * 0.5, 0],
    [L.baseD * 0.5, 0],
    [L.baseD * 0.46, L.cheekH * 0.42],
    [L.baseD * 0.38, L.cheekH],
    [-L.baseD * 0.38, L.cheekH],
    [-L.baseD * 0.46, L.cheekH * 0.42]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, L.cheekW, 0.007 * S, {
    axis: 'x',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`stamper_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel));
    cheek.position.set(sx * (L.baseW * 0.5 - L.cheekW * 0.5), L.stampBaseY + L.footH - 0.004 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW + 0.02 * S, 0.026 * S, 0.032 * S, 0.007 * S, 2, smooth));
  const rearLowerRail = makeMesh('stamper_rear_tie_bar', lowerRailGeo, matSteel);
  rearLowerRail.position.set(0, L.stampBaseY + L.footH + 0.024 * S, -L.baseD * 0.5 + 0.026 * S);
  animGroup.add(rearLowerRail);
  lowerRailGeo.dispose();

  const housingGeo = makeRoundedBox(L.baseW + 0.016 * S, L.housingH, L.baseD * 0.84, 0.018 * S, 2, smooth, 0.95);
  const housingMesh = markNamedPart(makeMesh('stamper_upper_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.housingY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.018 * S, L.baseD * 0.86, 0.006 * S, 2, 2.6));
  const collarBand = makeMesh('stamper_waist_trim', collarBandGeo, matBrass);
  collarBand.position.set(0, L.housingY - L.housingH * 0.44, 0);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // Front Recessed Date Index Window + Full-Bleed Decal + Acrylic Lens
  const winW = L.baseW * 0.66;
  const winH = L.housingH * 0.54;
  const winD = 0.024 * S;
  const winRecess = 0.012 * S;
  const winGeo = makeRecessedPanel(winW, winH, winD, 0.012 * S, winRecess, 0.004 * S, { face: '+z' });
  const winMesh = markNamedPart(makeMesh('stamper_index_bezel', winGeo, matBrass));
  winMesh.position.set(-0.014 * S, L.housingY + 0.006 * S, L.baseD * 0.42 + 0.008 * S);
  animGroup.add(winMesh);
  winGeo.dispose();

  const matIndexDecal = makeCanvasDecal('mat_index_card_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = pal.ink;
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OFFICIAL DATE STAMP', w * 0.5, 50, w - 68);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 56px monospace';
    ctx2d.fillText('09 DEC 2026', w * 0.5, h * 0.66, w - 64);
  }, { width: 512, height: 256, roughness: 0.55, metalness: 0.0, transparent: false });

  mountSurfaceDecal('stamper_index_card', winMesh, matIndexDecal, [winW - 0.028 * S, winH - 0.028 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: winRecess,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  const lensGeo = makeRoundedBox(winW - 0.022 * S, winH - 0.022 * S, 0.005 * S, 0.002 * S, 1, 2.5);
  const lensMesh = makeMesh('stamper_index_lens', lensGeo, matGlass, false);
  lensMesh.position.set(-0.014 * S, L.housingY + 0.006 * S, L.baseD * 0.42 + 0.008 * S + winD * 0.5 - 0.003 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // Asymmetric Front-Right Status LED Jewel & Night Edge Strip
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.012 * S], [L.rLed * 1.15, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const ledBezel = makeMesh('stamper_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.baseW * 0.38, L.housingY + 0.010 * S, L.baseD * 0.42);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledJewel = markNamedPart(makeMesh('stamper_led_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLed, 1))), matGlow, false));
  ledJewel.scale.set(1, 1, 0.65);
  ledJewel.position.set(L.baseW * 0.38, L.housingY + 0.010 * S, L.baseD * 0.42 + 0.015 * S);
  animGroup.add(ledJewel);

  const glowBarGeo = makeRoundedBox(winW * 0.72, 0.007 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const glowBar = makeMesh('stamper_night_strip', glowBarGeo, matGlow, false);
  glowBar.position.set(-0.014 * S, L.housingY - winH * 0.5 - 0.004 * S, L.baseD * 0.42 + 0.006 * S);
  animGroup.add(glowBar);
  glowBarGeo.dispose();

  // Back-3/4 Polish: Rear Serial Plate, Brass Rivets & Transport Lock Latch
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.62, L.housingH * 0.54, 0.014 * S, 0.004 * S, 1, 2.5));
  const backPlate = markNamedPart(makeMesh('stamper_rear_serial_plate', backPlateGeo, matSteel));
  backPlate.position.set(0, L.housingY + 0.004 * S, -L.baseD * 0.42 - 0.005 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_serial_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL DS-2026', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('HEAVY DUTY STEEL', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.35, transparent: false });

  mountSurfaceDecal('stamper_serial_decal', backPlate, matSerialDecal, [L.baseW * 0.54, L.housingH * 0.42], {
    face: '-z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`stamper_rear_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.baseW * 0.40), L.housingY + sy * (L.housingH * 0.28), -L.baseD * 0.42 - 0.004 * S);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const latchMesh = markNamedPart(makeMesh('stamper_lock_latch', latchGeo, matInk));
  latchMesh.position.set(L.baseW * 0.5 + 0.012 * S, L.housingY - 0.008 * S, -0.02 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // 3. Slide-Out Self-Inking Pad Cartridge (prismatic_slide along +Z)
  const inkPivot = markNamedPart(mountPivotAtLocal('drawer_ink_pivot', animGroup, [0, L.inkSlotY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.inkSlideMax] },
    defaultOpenRatio: 0
  }));
  const inkOffset = makeOffsetGroup(inkPivot, 'drawer_ink_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const inkCaseW = L.innerSpanW - 0.014 * S;
  const inkCaseH = 0.026 * S;
  const inkCaseD = L.baseD * 0.72;
  const inkCaseGeo = makeRecessedPanel(inkCaseW, inkCaseH, inkCaseD, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const inkCase = markNamedPart(makeMesh('ink_cartridge_tray', inkCaseGeo, matRubber));
  inkCase.position.set(0, 0, 0.008 * S);
  inkOffset.add(inkCase);
  inkCaseGeo.dispose();

  const inkPadGeo = makeRoundedBox(inkCaseW - 0.024 * S, 0.012 * S, inkCaseD - 0.024 * S, 0.003 * S, 1, 2.6);
  const inkPad = makeMesh('ink_felt_pad', inkPadGeo, matInk);
  inkPad.position.set(0, 0.003 * S, 0.008 * S);
  inkOffset.add(inkPad);
  inkPadGeo.dispose();

  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const pullTab = markNamedPart(makeMesh('ink_pull_tab', pullTabGeo, matInk));
  pullTab.position.set(0, 0, inkCaseD * 0.5 + 0.016 * S);
  inkOffset.add(pullTab);
  pullTabGeo.dispose();

  // 4. Articulated Press Carriage & Ergonomic Handle (prismatic_slide along -Y)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.carriageRestY, 0], {
    role: 'stamp_press_carriage',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.pressTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', {
    rot: [0, 0, 0],
    pos: [0, -pressAmount * L.pressTravel, 0]
  });

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, 2, smooth));
  const yokeMesh = markNamedPart(makeMesh('stamper_press_yoke', yokeGeo, matBody));
  yokeMesh.position.set(0, 0, 0);
  leverOffset.add(yokeMesh);
  yokeGeo.dispose();

  const yokeBoltGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.008 * S], [0.010 * S, 0.012 * S], [0, 0.012 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const rod = makeStrutBetween(
      `stamper_guide_rod_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.rodX, 0.005 * S, 0],
      [sx * L.rodX, L.drumLocalY - 0.005 * S, 0],
      L.rRod,
      matSteel,
      { embed: 0.008 * S, radialSeg: 10, parent: leverOffset }
    );
    markNamedPart(rod);

    const springGeo = wrapRibbonOnSurface(L.rSpring, -0.072 * S, -0.012 * S, {
      turns: 5,
      samples: 44,
      thickness: 0.0055 * S,
      width: 0.0055 * S,
      profile: 'round'
    });
    const springMesh = makeMesh(`stamper_coil_spring_${sx > 0 ? 'l' : 'r'}`, springGeo, matBrass);
    springMesh.position.set(sx * L.rodX, 0, 0);
    leverOffset.add(springMesh);
    springGeo.dispose();

    const bolt = makeMesh(`yoke_top_bolt_${sx > 0 ? 'l' : 'r'}`, yokeBoltGeo, matBrass);
    bolt.position.set(sx * (L.yokeW * 0.38), L.yokeH * 0.5 - 0.002 * S, 0);
    leverOffset.add(bolt);
  }
  yokeBoltGeo.dispose();

  // Ergonomic Turned Handle + Ferrule + Grip Sleeve + Top Medallion
  const ferruleH = 0.028 * S;
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleBase * 1.28, 0],
    [L.rHandleBase * 1.24, ferruleH * 0.5],
    [L.rHandleBase * 1.04, ferruleH],
    [0, ferruleH]
  ], 18);
  const ferruleMesh = makeMesh('handle_brass_ferrule', ferruleGeo, matBrass);
  ferruleMesh.position.set(0, L.yokeH * 0.5 - 0.006 * S, 0);
  leverOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleBase, 0],
    [L.rHandleBase * 0.90, L.handleH * 0.22],
    [L.rHandleBulb * 0.88, L.handleH * 0.52],
    [L.rHandleBulb, L.handleH * 0.72],
    [L.rHandleBulb * 0.92, L.handleH * 0.88],
    [L.rHandleCap, L.handleH * 0.96],
    [L.rHandleCap * 0.86, L.handleH],
    [0, L.handleH]
  ], 22);
  const handleMesh = markNamedPart(makeMesh('stamper_ergonomic_handle', handleGeo, matBody));
  handleMesh.position.set(0, L.yokeH * 0.5, 0);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleBulb * 0.96, 0],
    [L.rHandleBulb * 1.03, L.handleH * 0.14],
    [L.rHandleBulb * 1.03, L.handleH * 0.26],
    [L.rHandleBulb * 0.96, L.handleH * 0.34],
    [0, L.handleH * 0.34]
  ], 20);
  const gripMesh = makeMesh('handle_knurled_grip', gripGeo, matGrip);
  gripMesh.position.set(0, L.yokeH * 0.5 + L.handleH * 0.48, 0);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rHandleCap * 0.96, 0],
    [L.rHandleCap * 0.92, 0.012 * S],
    [L.rHandleCap * 0.82, 0.016 * S],
    [0, 0.016 * S]
  ], 20);
  const capMesh = markNamedPart(makeMesh('handle_crown_cap', capGeo, matBrass));
  capMesh.position.set(0, L.handleTopLocalY - 0.008 * S, 0);
  leverOffset.add(capMesh);
  capGeo.dispose();

  const matCrownDecal = makeCanvasDecal('mat_handle_crown_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#262C34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DATE', cx, cy - 22, w * 0.64);
    ctx2d.fillStyle = '#E2B24C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('2026', cx, cy + 28, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.30, clipCircle: true });

  mountSurfaceDecal('handle_crown_medallion', capMesh, matCrownDecal, [L.rHandleCap * 1.48, L.rHandleCap * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: leverOffset
  });

  // 5. Rotary Date Band Drum & Adjustment Cog Wheels (rigid_pivot around X)
  const dateWheelPivot = markNamedPart(mountPivotAtLocal('date_wheel_pivot', leverOffset, [0, L.drumLocalY, 0], {
    role: 'rotary_date_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const dateWheelOffset = makeOffsetGroup(dateWheelPivot, 'date_wheel_offset', {
    rot: [pressAmount * 0.45, 0, 0],
    pos: [0, 0, 0]
  });

  makeStrutBetween(
    'date_drum_axle',
    [-L.rodX, 0, 0],
    [L.rodX, 0, 0],
    0.011 * S,
    matSteel,
    { embed: 0.010 * S, radialSeg: 10, parent: dateWheelOffset }
  );

  const bandCount = 4;
  const drumTotalW = L.innerSpanW - 0.026 * S;
  const bandW = (drumTotalW / bandCount) * 0.72;
  const bandStep = drumTotalW / bandCount;

  const bandGeo = makeLatheProfile([
    [0, -bandW * 0.5],
    [L.rDrum, -bandW * 0.5],
    [L.rDrum * 1.03, -bandW * 0.25],
    [L.rDrum * 1.03, bandW * 0.25],
    [L.rDrum, bandW * 0.5],
    [0, bandW * 0.5]
  ], 18);
  const cogPts = makeCogPoints(12, L.rCogOuter, L.rCogInner, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, bandW * 0.42, 0.003 * S, {
    axis: 'x',
    bevelSegments: 1
  }));
  const flangeGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rDrum * 1.10, -0.004 * S],
    [L.rDrum * 1.10, 0.004 * S],
    [0, 0.004 * S]
  ], 16);

  for (let i = 0; i < bandCount; i++) {
    const bx = -drumTotalW * 0.5 + bandStep * (i + 0.5);
    const band = makeMesh(`date_rubber_band_${i + 1}`, bandGeo, matRubber);
    band.rotation.z = -Math.PI * 0.5;
    band.position.set(bx, 0, 0);
    dateWheelOffset.add(band);

    const cog = makeMesh(`date_adjust_cog_${i + 1}`, cogGeo, matBrass);
    cog.position.set(bx, 0, 0);
    dateWheelOffset.add(cog);
  }
  for (let f = 0; f <= bandCount; f++) {
    const fx = -drumTotalW * 0.5 + bandStep * f;
    const flange = makeMesh(`date_divider_flange_${f + 1}`, flangeGeo, matSteel);
    flange.rotation.z = -Math.PI * 0.5;
    flange.position.set(fx, 0, 0);
    dateWheelOffset.add(flange);
  }
  bandGeo.dispose();
  cogGeo.dispose();
  flangeGeo.dispose();

  const diePlateGeo = makeRoundedBox(drumTotalW * 0.94, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.5);
  const diePlate = markNamedPart(makeMesh('stamp_rubber_die_plate', diePlateGeo, matInk));
  diePlate.position.set(0, -L.rDrum - 0.005 * S, 0);
  dateWheelOffset.add(diePlate);
  diePlateGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, L.handleTopLocalY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.stampBaseY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stamper_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_stamper_press',
    type: 'capsule',
    parentNode: leverOffset,
    axis: 'y',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}