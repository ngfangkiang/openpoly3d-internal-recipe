// Asset: vintage_typewriter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_typewriter',
  name: 'Vintage Typewriter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_mechanism', 'customizable_colorway', 'retro_prop'],
  sceneTags: ['retro_tech', 'typewriter', 'vintage', 'desk', 'writing', 'office', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the ribbon-spool bay for ink spools or glowing status FX',
    top_stack: 'Top of the ribbon hood for resting small desk accessories or pens',
    slot_1: 'Carriage platen feed slot for manuscript sheets, letters, or clue memos'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_enamel',
      options: ['emerald_enamel', 'noir_brass', 'cream_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasPaperSheet: {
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
      label: 'Emerald Enamel Classic',
      values: { colorway: 'emerald_enamel', accentColor: '', bodyWidth: 0.44, hasPaperSheet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Portable',
      values: { colorway: 'noir_brass', accentColor: '', bodyWidth: 0.36, hasPaperSheet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Cream',
      values: { colorway: 'cream_pastel', accentColor: '', bodyWidth: 0.54, hasPaperSheet: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Writer Desk',
      values: { colorway: 'noir_brass', accentColor: '#FF9E2C', bodyWidth: 0.46, hasPaperSheet: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Ribbon Service',
      values: { colorway: 'cream_pastel', accentColor: '#00E5FF', bodyWidth: 0.50, hasPaperSheet: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_bankers_lamp',
    'brass_rotary_telephone',
    'leather_desk_blotter',
    'antique_inkwell_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_enamel', 'noir_brass', 'cream_pastel'], 'emerald_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.36, 0.54, 0.44);
  const hasPaperSheet = options.hasPaperSheet !== undefined ? Boolean(options.hasPaperSheet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperSheet, openAmount, nightMode, scale: scaleVal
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
    emerald_enamel: {
      enamel: '#246B56',
      darkIron: '#2A3038',
      brass: '#D4A24C',
      chrome: '#C8D2DC',
      keyCap: '#F7EEDB',
      rubber: '#23262C',
      paper: '#F6EFE0',
      jewel: '#FF9E2C'
    },
    noir_brass: {
      enamel: '#2B303A',
      darkIron: '#1E2229',
      brass: '#DFA94B',
      chrome: '#BCC6D1',
      keyCap: '#EFE6D2',
      rubber: '#1C1F24',
      paper: '#F3EBDC',
      jewel: '#FF3B6B'
    },
    cream_pastel: {
      enamel: '#E4DAC4',
      darkIron: '#4A4640',
      brass: '#C99644',
      chrome: '#CFD8E2',
      keyCap: '#333842',
      rubber: '#2B2E34',
      paper: '#FAF6EC',
      jewel: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_enamel;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.38 * S;
  const footH = 0.018 * S;
  const baseH = 0.068 * S;
  const rearDeckY = footH + baseH;
  const midW = bodyW * 0.94;
  const midH = 0.088 * S;
  const midD = 0.14 * S;
  const midZ = -0.005 * S;
  const hoodH = 0.036 * S;
  const lidHingeY = rearDeckY + midH - 0.004 * S;
  const lidHingeZ = midZ - midD * 0.5 + 0.006 * S;
  const carriageY = rearDeckY + midH * 0.88;
  const carriageZ = -bodyD * 0.34;
  const carriageW = bodyW * 1.12;
  const rPlaten = 0.028 * S;
  const rKnob = 0.022 * S;
  const rKey = 0.0115 * S;
  const rSpool = 0.032 * S;
  const rRail = 0.0065 * S;
  const rBell = 0.022 * S;
  const keyStartZ = 0.082 * S;
  const keyRowStepZ = 0.031 * S;
  const keyRowStepY = 0.014 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, rearDeckY,
    midW, midH, midD, midZ, hoodH, lidHingeY, lidHingeZ,
    carriageY, carriageZ, carriageW,
    rPlaten, rKnob, rKey, rSpool, rRail, rBell,
    keyStartZ, keyRowStepZ, keyRowStepY, smooth
  });

  const matEnamel = makeMat('mat_tw_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: 0.38,
    metalness: 0.14,
    hdrClearcoat: 0.58,
    hdrClearcoatRoughness: 0.18,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_tw_dark_iron', 'secondary_trim', {
    color: pal.darkIron,
    roughness: 0.74,
    metalness: 0.14,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tw_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_tw_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_tw_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKeyCap = makeMat('mat_tw_keycap', 'primary_surface', {
    color: pal.keyCap,
    roughness: 0.28,
    metalness: 0.04,
    hdrClearcoat: 0.45
  });
  const matRibbon = makeMat('mat_tw_ribbon', 'cloth_accent', {
    color: '#2B2226',
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matPaper = makeMat('mat_tw_paper', 'cloth_accent', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0,
    side: THREE.DoubleSide
  });
  const matJewel = makeMat('mat_tw_jewel', 'emissive_core', {
    color: jewelHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: jewelHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: jewelHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: jewelHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_enamel;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_tw_enamel) matByName.mat_tw_enamel.color.set(p.enamel);
    if (matByName.mat_tw_dark_iron) matByName.mat_tw_dark_iron.color.set(p.darkIron);
    if (matByName.mat_tw_brass) matByName.mat_tw_brass.color.set(p.brass);
    if (matByName.mat_tw_chrome) matByName.mat_tw_chrome.color.set(p.chrome);
    if (matByName.mat_tw_keycap) matByName.mat_tw_keycap.color.set(p.keyCap);
    if (matByName.mat_tw_rubber) matByName.mat_tw_rubber.color.set(p.rubber);
    if (matByName.mat_tw_paper) matByName.mat_tw_paper.color.set(p.paper);
    if (matByName.mat_tw_jewel) {
      matByName.mat_tw_jewel.color.set(jHex);
      setDayEmissive(matByName.mat_tw_jewel, jHex, 0.18);
      setNightEmissive(matByName.mat_tw_jewel, jHex, 1.40);
    }
  });

  // 1. Rubber Feet & Cast-Iron Lower Chassis
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.022 * S, L.footH * 0.65],
    [0.018 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.42), 0, sz * (L.bodyD * 0.39));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerChassisGeo = makeRoundedBox(L.bodyW, L.baseH, L.bodyD, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96, taperAnchor: 'bottom'
  });
  const lowerChassis = markNamedPart(makeMesh('tw_lower_chassis', lowerChassisGeo, matEnamel));
  lowerChassis.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(lowerChassis);
  lowerChassisGeo.dispose();

  const keyWellGeo = makeRoundedBox(L.bodyW * 0.88, 0.032 * S, L.bodyD * 0.46, 0.010 * S, 2, L.smooth);
  const keyWell = markNamedPart(makeMesh('tw_keyboard_well', keyWellGeo, matDarkIron));
  keyWell.position.set(0, L.footH + L.baseH * 0.72, L.bodyD * 0.24);
  keyWell.rotation.x = 0.24;
  animGroup.add(keyWell);
  keyWellGeo.dispose();

  const sideCheekPts = [
    [-L.bodyD * 0.48, 0],
    [L.bodyD * 0.46, 0],
    [L.bodyD * 0.44, L.baseH * 0.62],
    [L.bodyD * 0.14, L.baseH * 0.85],
    [L.bodyD * 0.06, L.baseH + L.midH * 0.88],
    [-L.bodyD * 0.36, L.baseH + L.midH * 0.92],
    [-L.bodyD * 0.48, L.baseH * 1.18]
  ];
  const sideCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideCheekPts, 0.026 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tw_side_cheek_${sx > 0 ? 'l' : 'r'}`, sideCheekGeo, matEnamel);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.009 * S), L.footH + 0.004 * S, 0);
    animGroup.add(cheek);
  }
  sideCheekGeo.dispose();

  const frontChinTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.90, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontChinTrim = makeMesh('tw_front_brass_trim', frontChinTrimGeo, matBrass);
  frontChinTrim.position.set(0, L.footH + 0.018 * S, L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(frontChinTrim);
  frontChinTrimGeo.dispose();

  // Rear Ventilation Louver Panel & Brass Serial Plaque (back_34 polish)
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.58, L.baseH * 0.72, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S, {
    face: '-z'
  });
  const rearVent = markNamedPart(makeMesh('tw_rear_vent_bay', rearVentGeo, matDarkIron));
  rearVent.position.set(0, L.footH + L.baseH * 0.52, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_tw_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#23262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MONARCH MFG. CO.', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('NO. 1938-K · PAT. PEND.', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('tw_rear_serial_plaque', rearVent, matRearPlateDecal, [0.16 * S, 0.042 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Mid-Body Hollow Ribbon Bay, Twin Spools & Fanned Typebar Basket
  const midBayGeo = makeRecessedPanel(L.midW, L.midH, L.midD, 0.026 * S, L.midH * 0.74, 0.010 * S, {
    upAxis: '+y'
  });
  const midBay = markNamedPart(makeMesh('tw_ribbon_bay', midBayGeo, matEnamel));
  midBay.position.set(0, L.rearDeckY + L.midH * 0.5 - 0.010 * S, L.midZ);
  animGroup.add(midBay);
  midBayGeo.dispose();

  const bayFloorGeo = makeRoundedBox(L.midW - 0.056 * S, 0.012 * S, L.midD - 0.056 * S, 0.003 * S, 1, 2.4);
  const bayFloor = makeMesh('tw_ribbon_bay_floor', bayFloorGeo, matDarkIron);
  bayFloor.position.set(0, L.rearDeckY + 0.018 * S, L.midZ);
  animGroup.add(bayFloor);
  bayFloorGeo.dispose();

  const spoolFlangeGeo = makeLatheProfile([
    [0, 0],
    [L.rSpool, 0],
    [L.rSpool, 0.004 * S],
    [L.rSpool * 0.42, 0.0045 * S],
    [L.rSpool * 0.42, 0.022 * S],
    [L.rSpool, 0.0225 * S],
    [L.rSpool, 0.026 * S],
    [0.006 * S, 0.0265 * S],
    [0.006 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(14, 10));
  const spoolInkGeo = makeLatheProfile([
    [0, 0.0045 * S],
    [L.rSpool * 0.84, 0.0045 * S],
    [L.rSpool * 0.84, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const spX = sx * (L.midW * 0.27);
    const spY = L.rearDeckY + 0.024 * S;
    const sp = markNamedPart(makeMesh(`tw_ribbon_spool_${sx > 0 ? 'l' : 'r'}`, spoolFlangeGeo, matBrass));
    sp.position.set(spX, spY, L.midZ + 0.004 * S);
    animGroup.add(sp);

    const ink = makeMesh(`tw_ribbon_ink_${sx > 0 ? 'l' : 'r'}`, spoolInkGeo, matRibbon);
    ink.position.set(spX, spY, L.midZ + 0.004 * S);
    animGroup.add(ink);
  }
  spoolFlangeGeo.dispose();
  spoolInkGeo.dispose();

  const ribbonStrapGeo = makeTaperedTube([
    [-L.midW * 0.25, L.rearDeckY + 0.038 * S, L.midZ - 0.012 * S],
    [-L.midW * 0.08, L.rearDeckY + 0.044 * S, L.midZ - 0.048 * S],
    [0, L.rearDeckY + 0.046 * S, L.midZ - 0.052 * S],
    [L.midW * 0.08, L.rearDeckY + 0.044 * S, L.midZ - 0.048 * S],
    [L.midW * 0.25, L.rearDeckY + 0.038 * S, L.midZ - 0.012 * S]
  ], 0.005 * S, 10, 6, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 1, 0] });
  const ribbonStrap = makeMesh('tw_ink_ribbon_strip', ribbonStrapGeo, matRibbon);
  animGroup.add(ribbonStrap);
  ribbonStrapGeo.dispose();

  // Fanned Typebar Crescent & 7 Chrome Typebars
  const basketPts = [];
  for (let i = 0; i <= 8; i++) {
    const ang = -Math.PI * 0.38 + (i / 8) * Math.PI * 0.76;
    basketPts.push([
      Math.sin(ang) * L.midW * 0.24,
      L.rearDeckY + 0.026 * S,
      L.midZ + 0.028 * S - Math.cos(ang) * 0.042 * S
    ]);
  }
  const basketArcGeo = makeTaperedTube(basketPts, 0.007 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
  const basketArc = markNamedPart(makeMesh('tw_typebar_basket', basketArcGeo, matChrome));
  animGroup.add(basketArc);
  basketArcGeo.dispose();

  for (let i = 0; i < 7; i++) {
    const ang = -0.58 + (i / 6) * 1.16;
    const bx = Math.sin(ang) * L.midW * 0.21;
    const bz = L.midZ + 0.025 * S - Math.cos(ang) * 0.038 * S;
    const tx = Math.sin(ang) * 0.018 * S;
    const tz = L.midZ - 0.036 * S;
    makeStrutBetween(
      `tw_typebar_${i + 1}`,
      [bx, L.rearDeckY + 0.028 * S, bz],
      [tx, L.rearDeckY + 0.044 * S, tz],
      [0.0032 * S, 0.0026 * S],
      matChrome,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Front Margin Indicator Jewel (High-Contrast Focal Affordance + Night Mode Glow)
  const jewelBezelGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.013 * S, 0.008 * S],
    [0.010 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const jewelBezel = makeMesh('tw_margin_jewel_bezel', jewelBezelGeo, matBrass);
  jewelBezel.position.set(L.bodyW * 0.36, L.rearDeckY + 0.006 * S, L.bodyD * 0.22);
  jewelBezel.rotation.x = 0.24;
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const jewelMesh = markNamedPart(makeMesh('tw_margin_jewel', jewelGeo, matJewel, false));
  jewelMesh.position.set(L.bodyW * 0.36, L.rearDeckY + 0.015 * S, L.bodyD * 0.224);
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  // 3. Three-Tier Stepped Vintage Round Keyboard + Shift Keys + Spacebar
  const keyRingGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.0026 * S, -0.024 * S],
    [0.0028 * S, 0],
    [L.rKey, 0.001 * S],
    [L.rKey, 0.0075 * S],
    [L.rKey * 0.86, 0.0085 * S],
    [0, 0.0085 * S]
  ], lodSeg(10, 8));
  const keyCapGeo = makeLatheProfile([
    [0, 0.005 * S],
    [L.rKey * 0.82, 0.005 * S],
    [L.rKey * 0.80, 0.0095 * S],
    [L.rKey * 0.55, 0.0105 * S],
    [0, 0.0108 * S]
  ], lodSeg(10, 8));

  const rowCounts = [9, 9, 8];
  const keySpanW = L.bodyW * 0.74;
  for (let r = 0; r < rowCounts.length; r++) {
    const count = rowCounts[r];
    const rowZ = L.keyStartZ + r * L.keyRowStepZ;
    const rowY = L.rearDeckY + 0.014 * S - r * L.keyRowStepY;
    const stepX = keySpanW / (rowCounts[0] - 1);
    const staggerX = r === 1 ? stepX * 0.22 : (r === 2 ? stepX * 0.45 : 0);
    const startX = -((count - 1) * stepX) * 0.5 + staggerX * 0.35;
    for (let c = 0; c < count; c++) {
      const kx = startX + c * stepX;
      const kRing = makeMesh(`tw_key_ring_${r}_${c}`, keyRingGeo, matChrome);
      kRing.position.set(kx, rowY, rowZ);
      animGroup.add(kRing);

      const kCap = makeMesh(`tw_key_cap_${r}_${c}`, keyCapGeo, matKeyCap);
      kCap.position.set(kx, rowY, rowZ);
      animGroup.add(kCap);
    }
  }
  keyRingGeo.dispose();
  keyCapGeo.dispose();

  const shiftKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const shiftKey = makeMesh(`tw_shift_key_${sx > 0 ? 'l' : 'r'}`, shiftKeyGeo, matBrass);
    shiftKey.position.set(sx * (keySpanW * 0.5 + 0.024 * S), L.rearDeckY - 0.012 * S, L.keyStartZ + 2 * L.keyRowStepZ);
    animGroup.add(shiftKey);
    makeStrutBetween(
      `tw_shift_stem_${sx > 0 ? 'l' : 'r'}`,
      [sx * (keySpanW * 0.5 + 0.024 * S), L.rearDeckY - 0.014 * S, L.keyStartZ + 2 * L.keyRowStepZ],
      [sx * (keySpanW * 0.5 + 0.024 * S), L.rearDeckY - 0.042 * S, L.keyStartZ + 2 * L.keyRowStepZ],
      0.0035 * S,
      matChrome,
      { embed: 0.005 * S, radialSeg: 6, parent: animGroup }
    );
  }
  shiftKeyGeo.dispose();

  const spacebarZ = L.keyStartZ + 3 * L.keyRowStepZ + 0.008 * S;
  const spacebarY = L.rearDeckY - 0.026 * S;
  const spacebarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.44, 0.014 * S, 0.024 * S, 0.005 * S, 2, 2.5));
  const spacebar = markNamedPart(makeMesh('tw_spacebar', spacebarGeo, matDarkIron));
  spacebar.position.set(0, spacebarY, spacebarZ);
  animGroup.add(spacebar);
  spacebarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `tw_spacebar_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.bodyW * 0.16, spacebarY - 0.004 * S, spacebarZ - 0.004 * S],
      [sx * L.bodyW * 0.16, spacebarY - 0.018 * S, spacebarZ - 0.042 * S],
      0.0038 * S,
      matChrome,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 4. Hinged Ribbon-Spool Hood (lid_pivot — Zeroed Rest Pose, full-arc clearance ahead of carriage)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'ribbon_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const hoodGeo = makeRoundedBox(L.midW + 0.008 * S, L.hoodH, L.midD + 0.006 * S, 0.012 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
  });
  const hoodMesh = markNamedPart(makeMesh('tw_ribbon_hood', hoodGeo, matEnamel));
  hoodMesh.position.set(0, L.hoodH * 0.46, (L.midD + 0.006 * S) * 0.5 - 0.006 * S);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midW * 0.84, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const hoodTrim = makeMesh('tw_hood_front_trim', hoodTrimGeo, matBrass);
  hoodTrim.position.set(0, L.hoodH * 0.38, L.midD + 0.002 * S);
  lidOffset.add(hoodTrim);
  hoodTrimGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tw_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MONARCH', w * 0.5, h * 0.42, w - 30);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('STANDARD  •  1938', w * 0.5, h * 0.74, w - 34);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('tw_hood_nameplate', hoodMesh, matBrandDecal, [0.15 * S, 0.052 * S], {
    face: '+y',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Rear Carriage Rails & Sliding Carriage Assembly (carriage_pivot — prismatic_slide)
  for (const [rIdx, rz] of [[1, L.carriageZ + 0.026 * S], [2, L.carriageZ - 0.026 * S]]) {
    makeStrutBetween(
      `tw_carriage_rail_${rIdx}`,
      [-L.bodyW * 0.48, L.carriageY - 0.026 * S, rz],
      [L.bodyW * 0.48, L.carriageY - 0.026 * S, rz],
      L.rRail,
      matChrome,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Exposed Brass Margin Bell tucked behind rear-right rail
  const bellGeo = makeLatheProfile([
    [0, 0],
    [L.rBell, 0],
    [L.rBell * 0.94, 0.008 * S],
    [L.rBell * 0.58, 0.015 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const bellMesh = markNamedPart(makeMesh('tw_margin_bell', bellGeo, matBrass));
  bellMesh.position.set(-L.bodyW * 0.32, L.rearDeckY + L.midH * 0.24, L.carriageZ - 0.032 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageY, L.carriageZ], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.075 * S, 0.075 * S] },
    defaultOpenRatio: 0
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', {
    rot: [0, 0, 0],
    pos: [openAmount * 0.025 * S, 0, 0]
  });

  const carriageSledGeo = makeRoundedBox(L.carriageW * 0.92, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.6);
  const carriageSled = makeMesh('tw_carriage_sled', carriageSledGeo, matDarkIron);
  carriageSled.position.set(0, -0.020 * S, 0);
  carriageOffset.add(carriageSled);
  carriageSledGeo.dispose();

  // Platen Roller (vulcanized rubber) + Knurled End Knobs
  const platenHalfLen = L.carriageW * 0.46;
  const platenGeo = makeLatheProfile([
    [0, -platenHalfLen],
    [L.rPlaten * 0.85, -platenHalfLen],
    [L.rPlaten, -platenHalfLen + 0.006 * S],
    [L.rPlaten, platenHalfLen - 0.006 * S],
    [L.rPlaten * 0.85, platenHalfLen],
    [0, platenHalfLen]
  ], lodSeg(18, 12));
  const platenMesh = markNamedPart(makeMesh('tw_platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = Math.PI * 0.5;
  platenMesh.position.set(0, 0.012 * S, 0);
  carriageOffset.add(platenMesh);
  platenGeo.dispose();

  const cheekEndGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, -0.024 * S],
    [0.036 * S, -0.024 * S],
    [0.032 * S, 0.044 * S],
    [-0.038 * S, 0.056 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, 0.014 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob, 0.036 * S],
    [L.rKnob * 0.84, 0.040 * S],
    [0, 0.040 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const endCheek = makeMesh(`tw_carriage_cheek_${sx > 0 ? 'l' : 'r'}`, cheekEndGeo, matEnamel);
    endCheek.position.set(sx * (platenHalfLen + 0.004 * S), 0.006 * S, 0);
    carriageOffset.add(endCheek);

    const knob = markNamedPart(makeMesh(`tw_platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matChrome));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (platenHalfLen + 0.010 * S), 0.012 * S, 0);
    carriageOffset.add(knob);
  }
  cheekEndGeo.dispose();
  knobGeo.dispose();

  // Angled Paper Table Backrest + Chrome Paper Bail Bar & Pinch Rollers
  const paperTableGeo = makeRoundedBox(L.carriageW * 0.86, 0.082 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const paperTable = markNamedPart(makeMesh('tw_paper_table', paperTableGeo, matEnamel));
  paperTable.position.set(0, 0.048 * S, -0.034 * S);
  paperTable.rotation.x = -0.34;
  carriageOffset.add(paperTable);
  paperTableGeo.dispose();

  const scaleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW * 0.82, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const scaleBar = makeMesh('tw_margin_scale_bar', scaleBarGeo, matBrass);
  scaleBar.position.set(0, 0.036 * S, 0.026 * S);
  carriageOffset.add(scaleBar);
  scaleBarGeo.dispose();

  makeStrutBetween(
    'tw_paper_bail_bar',
    [-platenHalfLen, 0.044 * S, 0.014 * S],
    [platenHalfLen, 0.044 * S, 0.014 * S],
    0.0032 * S,
    matChrome,
    { embed: 0.006 * S, radialSeg: 8, parent: carriageOffset }
  );
  const bailRollerGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.018 * S, 10);
  for (const sx of [-1, 1]) {
    const roller = makeMesh(`tw_bail_roller_${sx > 0 ? 'l' : 'r'}`, bailRollerGeo, matRubber);
    roller.rotation.z = Math.PI * 0.5;
    roller.position.set(sx * L.carriageW * 0.24, 0.044 * S, 0.014 * S);
    carriageOffset.add(roller);
  }
  bailRollerGeo.dispose();

  // Articulated Carriage Return Lever (lever_pivot on left side of carriage)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', carriageOffset, [platenHalfLen - 0.006 * S, 0.042 * S, -0.006 * S], {
    role: 'return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 0] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [0, -openAmount * 0.35, 0] });

  const leverArmGeo = makeTaperedTube([
    [0, 0, 0],
    [0.018 * S, 0.014 * S, 0.026 * S],
    [0.026 * S, 0.018 * S, 0.072 * S],
    [0.012 * S, 0.016 * S, 0.118 * S]
  ], [0.0055 * S, 0.0048 * S, 0.0044 * S, 0.0040 * S], 12, 8, { profile: 'round' });
  const leverArm = markNamedPart(makeMesh('tw_return_lever_arm', leverArmGeo, matChrome));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverPaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.024 * S, 0.036 * S, 0.003 * S, 1, 2.6));
  const leverPaddle = makeMesh('tw_return_lever_paddle', leverPaddleGeo, matChrome);
  leverPaddle.position.set(0.010 * S, 0.018 * S, 0.128 * S);
  leverPaddle.rotation.y = -0.22;
  leverOffset.add(leverPaddle);
  leverPaddleGeo.dispose();

  // 6. Optional Typed Manuscript Paper Sheet (hasPaperSheet structure toggle)
  if (hasPaperSheet) {
    const paperW = L.carriageW * 0.62;
    const paperH = 0.175 * S;
    const paperGeo = makeSubdividedSheet(paperW, paperH, 0.0028 * S, {
      segX: 8, segY: 12,
      topWidthRatio: 1.0,
      bottomWidthRatio: 1.0,
      curveZ: -0.022 * S,
      slopeZ: -0.036 * S,
      centered: false
    });
    const paperMesh = markNamedPart(makeMesh('tw_paper_sheet', paperGeo, matPaper));
    paperMesh.position.set(0, 0.022 * S, -0.006 * S);
    carriageOffset.add(paperMesh);
    paperGeo.dispose();

    const matManuscriptDecal = makeCanvasDecal('mat_tw_manuscript_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(195, 70, 70, 0.38)';
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.14, 0);
      ctx2d.lineTo(w * 0.14, h);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B2826';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CHAPTER ONE', w * 0.18, h * 0.18, w * 0.72);
      ctx2d.font = '18px monospace';
      const lines = [
        'The rain tapped softly on',
        'the brass window latch as',
        'keys struck fresh ribbon.',
        'Every word left a crisp',
        'imprint across the page.'
      ];
      for (let i = 0; i < lines.length; i++) {
        ctx2d.fillText(lines[i], w * 0.18, h * (0.31 + i * 0.105), w * 0.74);
      }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0, transparent: false });

    mountSurfaceDecal('tw_manuscript_text', paperMesh, matManuscriptDecal, [paperW * 0.92, paperH * 0.86], {
      face: '+z',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.0035 * S,
      conformToSurface: 'auto',
      parent: carriageOffset
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.rearDeckY + 0.045 * S, L.midZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + 0.004 * S, L.midD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', carriageOffset, [0, 0.045 * S, -0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });

  addAutoCollider(animGroup, {
    name: 'col_typewriter_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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