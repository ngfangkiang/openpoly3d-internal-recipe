// Asset: vintage_ribbon_typewriter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'vintage_ribbon_typewriter',
  name: 'Vintage Ribbon Typewriter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_ribbon_hood', 'sliding_carriage', 'customizable_colorway'],
  sceneTags: ['retro', 'typewriter', 'vintage', 'desk', 'writing', 'office', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the openable ribbon bay between the twin ink spools',
    slot_1: 'Paper feed slot emerging from the rear platen roller',
    top_stack: 'Top surface of the hinged ribbon hood for small desk notes or stamps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_enamel',
      options: ['mint_enamel', 'royal_obsidian', 'crimson_reporter']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.58,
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Enamel Desk Hero',
      values: { colorway: 'mint_enamel', accentColor: '', chassisWidth: 0.48, hasPaperSheet: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Portable',
      values: { colorway: 'royal_obsidian', accentColor: '', chassisWidth: 0.42, hasPaperSheet: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Crimson Newsroom Open Bay',
      values: { colorway: 'crimson_reporter', accentColor: '', chassisWidth: 0.58, hasPaperSheet: true, openAmount: 0.7, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Late-Night Noir Desk Lamp',
      values: { colorway: 'royal_obsidian', accentColor: '#FF9E2C', chassisWidth: 0.50, hasPaperSheet: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Serviceable Mint Chassis',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', chassisWidth: 0.54, hasPaperSheet: false, openAmount: 0.9, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_bankers_desk_lamp',
    'retro_rotary_telephone',
    'brass_inkwell_quill_set',
    'leather_manuscript_folder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_enamel', 'royal_obsidian', 'crimson_reporter'], 'mint_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.42, 0.58, 0.48);
  const hasPaperSheet = options.hasPaperSheet !== undefined ? Boolean(options.hasPaperSheet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasPaperSheet, openAmount, nightMode, scale: scaleVal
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
    mint_enamel:      { enamel: '#6EC4A8', iron: '#343A42', chrome: '#C8D2DC', brass: '#D4A24C', keycap: '#FFF5E0', shade: '#2D6A4F', bulb: '#FF9E2C' },
    royal_obsidian:   { enamel: '#2A3038', iron: '#1E2228', chrome: '#C2CCD6', brass: '#DDA84B', keycap: '#F6EBD4', shade: '#1F5C44', bulb: '#FFAA3B' },
    crimson_reporter: { enamel: '#B83B44', iron: '#333036', chrome: '#CFD7DF', brass: '#DFAA4E', keycap: '#FFF4DE', shade: '#265E4A', bulb: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_enamel;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const bodyW = chassisWidth * S;
  const footH = 0.024 * S;
  const rFoot = 0.026 * S;
  const bodyH = 0.145 * S;
  const bodyD = 0.210 * S;
  const bodyCenterZ = -0.020 * S;
  const bodyFrontZ = bodyCenterZ + bodyD * 0.5;
  const bodyBackZ = bodyCenterZ - bodyD * 0.5;

  const deckW = bodyW - 0.018 * S;
  const deckH = 0.068 * S;
  const deckD = 0.205 * S;
  const deckBotY = footH + 0.008 * S;
  const deckCenterZ = bodyFrontZ + deckD * 0.5 - 0.014 * S;
  const deckFrontZ = deckCenterZ + deckD * 0.5;

  const lidW = bodyW - 0.016 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = bodyBackZ + 0.018 * S;
  const lidD = bodyFrontZ - lidHingeZ;
  const lidThick = 0.028 * S;

  const carriageW = bodyW + 0.070 * S;
  const carriageH = 0.056 * S;
  const carriageD = 0.095 * S;
  const carriageY = footH + bodyH * 0.78;
  const carriageZ = bodyBackZ - 0.068 * S;
  const rPlaten = 0.036 * S;
  const platenRelY = 0.036 * S;
  const platenLen = carriageW - 0.052 * S;
  const rKnob = 0.024 * S;

  const rSpool = Math.min(0.044 * S, bodyW * 0.11);
  const spoolX = bodyW * 0.26;
  const spoolY = footH + bodyH * 0.56;
  const spoolZ = bodyCenterZ + 0.006 * S;
  const rKey = 0.0145 * S;
  const rBell = 0.030 * S;

  const L = strictLayout({
    S, smooth, bodyW, footH, rFoot, bodyH, bodyD, bodyCenterZ, bodyFrontZ, bodyBackZ,
    deckW, deckH, deckD, deckBotY, deckCenterZ, deckFrontZ,
    lidW, lidHingeY, lidHingeZ, lidD, lidThick,
    carriageW, carriageH, carriageD, carriageY, carriageZ,
    rPlaten, platenRelY, platenLen, rKnob, rSpool, spoolX, spoolY, spoolZ, rKey, rBell
  });

  const matEnamel = makeMat('mat_typewriter_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.32, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.18
  });
  const matIron = makeMat('mat_typewriter_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.78, metalness: 0.18, microTexture: true, microKind: 'metal', normalScale: 0.35
  });
  const matChrome = makeMat('mat_typewriter_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_typewriter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_typewriter_rubber', 'secondary_trim', {
    color: '#23262B', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matKeycap = makeMat('mat_typewriter_keycap', 'cloth_accent', {
    color: pal.keycap, roughness: 0.42, metalness: 0.02
  });
  const matRibbon = makeMat('mat_typewriter_ribbon', 'cloth_accent', {
    color: '#2B2024', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matShade = makeMat('mat_lamp_shade', 'primary_surface', {
    color: pal.shade, roughness: 0.26, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.20
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.05,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.14,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.14,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_enamel;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_typewriter_enamel) matByName.mat_typewriter_enamel.color.set(p.enamel);
    if (matByName.mat_typewriter_iron) matByName.mat_typewriter_iron.color.set(p.iron);
    if (matByName.mat_typewriter_chrome) matByName.mat_typewriter_chrome.color.set(p.chrome);
    if (matByName.mat_typewriter_brass) matByName.mat_typewriter_brass.color.set(p.brass);
    if (matByName.mat_typewriter_keycap) matByName.mat_typewriter_keycap.color.set(p.keycap);
    if (matByName.mat_lamp_shade) matByName.mat_lamp_shade.color.set(p.shade);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.14);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.65);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.96, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.82, L.footH],
    [0, L.footH]
  ], 12);
  const footX = L.bodyW * 0.5 - 0.048 * S;
  const footFrontZ = L.deckFrontZ - 0.042 * S;
  const footBackZ = L.bodyBackZ + 0.036 * S;
  for (const [fx, fz, tag] of [
    [footX, footFrontZ, 'fl'], [-footX, footFrontZ, 'fr'],
    [footX, footBackZ, 'bl'], [-footX, footBackZ, 'br']
  ]) {
    const foot = makeMesh(`rubber_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bayGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.034 * S, L.bodyH * 0.62, 0.014 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('chassis_ribbon_bay', bayGeo, matEnamel));
  bayMesh.position.set(0, L.footH + L.bodyH * 0.5, L.bodyCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('chassis_keyboard_deck', deckGeo, matEnamel));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, L.deckCenterZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const keyWellGeo = makeRoundedBox(L.deckW - 0.032 * S, 0.022 * S, L.deckD - 0.036 * S, 0.006 * S, 1, 2.8);
  const keyWell = makeMesh('keyboard_recess_well', keyWellGeo, matIron);
  keyWell.position.set(0, L.deckBotY + L.deckH - 0.002 * S, L.deckCenterZ + 0.004 * S);
  animGroup.add(keyWell);
  keyWellGeo.dispose();

  const cheekPts = [
    [-0.08 * S, 0],
    [0.10 * S, 0],
    [0.10 * S, 0.055 * S],
    [0.01 * S, 0.125 * S],
    [-0.08 * S, 0.125 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.020 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`chassis_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matEnamel);
    cheek.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.footH + 0.014 * S, L.bodyFrontZ + 0.018 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  const chromeTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.008 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const frontTrim = makeMesh('chassis_front_trim_bar', chromeTrimGeo, matChrome);
  frontTrim.position.set(0, L.deckBotY + L.deckH * 0.42, L.deckFrontZ + 0.003 * S);
  animGroup.add(frontTrim);
  chromeTrimGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, 0],
    [L.rSpool, 0],
    [L.rSpool, 0.006 * S],
    [L.rSpool * 0.46, 0.008 * S],
    [L.rSpool * 0.46, 0.030 * S],
    [L.rSpool, 0.032 * S],
    [L.rSpool, 0.038 * S],
    [L.rSpool * 0.24, 0.038 * S],
    [L.rSpool * 0.24, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  const inkBandGeo = makeLatheProfile([
    [0, 0.007 * S],
    [L.rSpool * 0.84, 0.007 * S],
    [L.rSpool * 0.84, 0.031 * S],
    [0, 0.031 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sp = markNamedPart(makeMesh(`ribbon_spool_${tag}`, spoolGeo, matBrass));
    sp.position.set(sx * L.spoolX, L.spoolY, L.spoolZ);
    animGroup.add(sp);

    const ink = makeMesh(`ribbon_roll_${tag}`, inkBandGeo, matRibbon);
    ink.position.set(sx * L.spoolX, L.spoolY, L.spoolZ);
    animGroup.add(ink);
  }
  spoolGeo.dispose();
  inkBandGeo.dispose();

  const ribbonPts = [
    [L.spoolX, L.spoolY + 0.019 * S, L.spoolZ - L.rSpool * 0.72],
    [L.spoolX * 0.52, L.spoolY + 0.022 * S, L.bodyBackZ + 0.046 * S],
    [0, L.spoolY + 0.024 * S, L.bodyBackZ + 0.040 * S],
    [-L.spoolX * 0.52, L.spoolY + 0.022 * S, L.bodyBackZ + 0.046 * S],
    [-L.spoolX, L.spoolY + 0.019 * S, L.spoolZ - L.rSpool * 0.72]
  ];
  const ribbonGeo = makeTaperedTube(ribbonPts, 0.008 * S, 18, 6, {
    profile: 'ribbon', aspect: 1.9, normalHint: [0, 1, 0]
  });
  const ribbonMesh = markNamedPart(makeMesh('ink_ribbon_strip', ribbonGeo, matRibbon));
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  const vibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const vibFork = makeMesh('ribbon_vibrator_fork', vibGeo, matChrome);
  vibFork.position.set(0, L.spoolY + 0.024 * S, L.bodyBackZ + 0.040 * S);
  animGroup.add(vibFork);
  vibGeo.dispose();

  for (let ti = -3; ti <= 3; ti++) {
    const ang = ti * 0.24;
    const pA = [Math.sin(ang) * 0.088 * S, L.spoolY - 0.004 * S, L.spoolZ + 0.036 * S - (1 - Math.cos(ang)) * 0.032 * S];
    const pB = [Math.sin(ang) * 0.024 * S, L.spoolY + 0.014 * S, L.bodyBackZ + 0.056 * S];
    makeStrutBetween(`typebar_arm_${ti + 4}`, pA, pB, 0.0032 * S, matChrome, { radialSeg: 6, parent: animGroup });
  }

  const keyRimGeo = makeLatheProfile([
    [0, 0],
    [L.rKey * 0.42, 0],
    [L.rKey * 0.42, 0.012 * S],
    [L.rKey * 1.05, 0.014 * S],
    [L.rKey * 1.05, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const keyCapGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rKey * 0.86, 0.022 * S],
    [L.rKey * 0.86, 0.027 * S],
    [0, 0.029 * S]
  ], 10);

  const rowSpecs = [
    { count: 7, y: L.deckBotY + L.deckH + 0.024 * S, z: L.deckCenterZ - 0.052 * S, span: L.deckW - 0.092 * S },
    { count: 7, y: L.deckBotY + L.deckH + 0.016 * S, z: L.deckCenterZ - 0.018 * S, span: L.deckW - 0.082 * S },
    { count: 6, y: L.deckBotY + L.deckH + 0.008 * S, z: L.deckCenterZ + 0.016 * S, span: L.deckW - 0.105 * S },
    { count: 5, y: L.deckBotY + L.deckH + 0.001 * S, z: L.deckCenterZ + 0.048 * S, span: L.deckW - 0.138 * S }
  ];
  let keyIdx = 0;
  for (const row of rowSpecs) {
    for (let i = 0; i < row.count; i++) {
      keyIdx++;
      const t = row.count > 1 ? i / (row.count - 1) - 0.5 : 0;
      const kx = t * row.span;
      const rim = makeMesh(`key_rim_${keyIdx}`, keyRimGeo, matChrome);
      rim.position.set(kx, row.y, row.z);
      animGroup.add(rim);

      const cap = makeMesh(`key_cap_${keyIdx}`, keyCapGeo, matKeycap);
      cap.position.set(kx, row.y, row.z);
      animGroup.add(cap);
    }
  }
  keyRimGeo.dispose();
  keyCapGeo.dispose();

  const shiftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const shiftKey = makeMesh(`shift_key_${sx > 0 ? 'l' : 'r'}`, shiftGeo, matIron);
    shiftKey.position.set(sx * (L.deckW * 0.5 - 0.044 * S), L.deckBotY + L.deckH + 0.016 * S, L.deckCenterZ + 0.048 * S);
    animGroup.add(shiftKey);
  }
  shiftGeo.dispose();

  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.48, 0.016 * S, 0.024 * S, 0.006 * S, 2, L.smooth));
  const spaceBar = markNamedPart(makeMesh('spacebar_key', spaceGeo, matIron));
  spaceBar.position.set(0, L.deckBotY + L.deckH + 0.010 * S, L.deckFrontZ - 0.026 * S);
  animGroup.add(spaceBar);
  spaceGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-68, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const lidGeo = makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.010 * S, 2, L.smooth);
  const lidMesh = markNamedPart(makeMesh('ribbon_hood_lid', lidGeo, matEnamel));
  lidMesh.position.set(0, L.lidThick * 0.46, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.42, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.8));
  const lidLip = makeMesh('ribbon_hood_lift_lip', lidLipGeo, matChrome);
  lidLip.position.set(0, L.lidThick * 0.30, L.lidD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.008 * S, -0.024 * S],
    [0.008 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const pin = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matBrass);
    pin.rotation.z = -Math.PI * 0.5;
    pin.position.set(sx * (L.lidW * 0.34), L.lidHingeY + 0.004 * S, L.lidHingeZ);
    animGroup.add(pin);
  }
  hingePinGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_brand_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5CE78';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POLYTYPE 1948', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('typewriter_brand_badge', lidMesh, matBadgeDecal, [0.16 * S, 0.046 * S], {
    face: '+y',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const railBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.036 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const railBar = makeMesh('carriage_rail_bar', railBarGeo, matChrome);
  railBar.position.set(0, L.carriageY - 0.020 * S, L.carriageZ + 0.010 * S);
  animGroup.add(railBar);
  railBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `carriage_rail_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.bodyW * 0.36), L.carriageY - 0.024 * S, L.bodyBackZ + 0.020 * S],
      [sx * (L.bodyW * 0.36), L.carriageY - 0.020 * S, L.carriageZ + 0.010 * S],
      0.011 * S, matIron, { radialSeg: 8, parent: animGroup }
    );
  }

  const bellGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 0.35, 0],
    [L.rBell * 0.35, 0.008 * S],
    [L.rBell, 0.010 * S],
    [L.rBell * 0.92, 0.022 * S],
    [L.rBell * 0.52, 0.032 * S],
    [0, 0.036 * S]
  ], 16);
  const marginBell = markNamedPart(makeMesh('margin_warning_bell', bellGeo, matBrass));
  marginBell.position.set(-L.bodyW * 0.32, L.footH + L.bodyH - 0.026 * S, L.bodyBackZ - 0.018 * S);
  animGroup.add(marginBell);
  bellGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.bodyW * 0.68, L.bodyH * 0.56, 0.016 * S, 0.014 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' });
  const rearPlate = makeMesh('rear_inspection_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.footH + L.bodyH * 0.44, L.bodyBackZ - 0.008 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageY, L.carriageZ], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.075 * S, 0.075 * S] },
    defaultOpenRatio: 0.5
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { pos: [0, 0, 0] });

  const carBedGeo = makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.010 * S, 2, L.smooth);
  const carBed = markNamedPart(makeMesh('carriage_bed', carBedGeo, matIron));
  carBed.position.set(0, 0, 0);
  carriageOffset.add(carBed);
  carBedGeo.dispose();

  const carCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.carriageH + 0.038 * S, L.carriageD + 0.016 * S, 0.007 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const cCheek = makeMesh(`carriage_end_cheek_${sx > 0 ? 'l' : 'r'}`, carCheekGeo, matEnamel);
    cCheek.position.set(sx * (L.carriageW * 0.5 - 0.010 * S), 0.018 * S, 0);
    carriageOffset.add(cCheek);
  }
  carCheekGeo.dispose();

  const platenPivot = markNamedPart(mountPivotAtLocal('platen_pivot', carriageOffset, [0, L.platenRelY, 0], {
    role: 'platen_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfPlaten = L.platenLen * 0.5;
  const platenGeo = makeLatheProfile([
    [0, -halfPlaten],
    [L.rPlaten * 0.96, -halfPlaten],
    [L.rPlaten, -halfPlaten + 0.008 * S],
    [L.rPlaten, halfPlaten - 0.008 * S],
    [L.rPlaten * 0.96, halfPlaten],
    [0, halfPlaten]
  ], 20);
  const platenMesh = markNamedPart(makeMesh('platen_roller', platenGeo, matRubber));
  platenMesh.rotation.z = -Math.PI * 0.5;
  platenPivot.add(platenMesh);
  platenGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.028 * S],
    [L.rKnob, 0.032 * S],
    [L.rKnob * 1.04, 0.044 * S],
    [L.rKnob * 0.92, 0.056 * S],
    [0, 0.058 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matIron);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (halfPlaten + 0.012 * S), 0, 0);
    platenPivot.add(knob);
  }
  knobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', carriageOffset, [L.carriageW * 0.5 - 0.012 * S, L.platenRelY + 0.022 * S, 0.020 * S], {
    role: 'return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-32, 0] }
  }));
  const leverCurve = [
    [0, 0, 0],
    [0.026 * S, 0.016 * S, 0.048 * S],
    [0.014 * S, 0.022 * S, 0.115 * S],
    [-0.018 * S, 0.024 * S, 0.155 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverCurve, [0.008 * S, 0.007 * S, 0.006 * S, 0.0065 * S], 16, 8);
  const leverArm = markNamedPart(makeMesh('carriage_return_lever', leverArmGeo, matChrome));
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.042 * S, 0.005 * S, 1, 2.8));
  const leverPaddle = makeMesh('return_lever_paddle', paddleGeo, matChrome);
  leverPaddle.position.set(-0.020 * S, 0.024 * S, 0.162 * S);
  leverPaddle.rotation.y = -0.35;
  leverPivot.add(leverPaddle);
  paddleGeo.dispose();

  if (hasPaperSheet) {
    const paperW = L.platenLen * 0.72;
    const paperH = 0.24 * S;

    const supportGeo = bakeConvexEdgeHighlight(makeRoundedBox(paperW + 0.036 * S, 0.135 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    const paperSupport = makeMesh('paper_support_table', supportGeo, matEnamel);
    paperSupport.position.set(0, L.platenRelY + 0.068 * S, -L.rPlaten - 0.024 * S);
    paperSupport.rotation.x = -0.28;
    carriageOffset.add(paperSupport);
    supportGeo.dispose();

    const matPaper = makeCanvasDecal('mat_typed_paper_sheet', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FAF3E0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5D8BC';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B2826';
      ctx2d.font = 'bold 26px "Courier New", monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('CHAPTER ONE', w * 0.5, 68, w - 80);
      ctx2d.font = '18px "Courier New", monospace';
      ctx2d.textAlign = 'left';
      const lines = [
        'October 14, 1948 — Rain tapped',
        'against the newsroom window as',
        'the brass keys struck clean ink',
        'onto fresh cotton bond paper.',
        'Every carriage return chimed a',
        'bright note into the quiet hall.'
      ];
      for (let li = 0; li < lines.length; li++) {
        ctx2d.fillText(lines[li], 42, 126 + li * 34, w - 84);
      }
      ctx2d.fillStyle = '#A83232';
      ctx2d.fillRect(42, 340, 118, 4);
    }, { width: 512, height: 512, transparent: false, doubleSide: true, roughness: 0.86, metalness: 0.0 });

    const sheetGeo = makeSubdividedSheet(paperW, paperH, 0.0025 * S, {
      segX: 8, segY: 12, curveZ: -0.024 * S, slopeZ: -0.042 * S, centered: false
    });
    const paperSheet = markNamedPart(makeMesh('typed_paper_sheet', sheetGeo, matPaper));
    paperSheet.position.set(0, L.platenRelY + L.rPlaten * 0.48, -L.rPlaten * 0.45);
    carriageOffset.add(paperSheet);
    sheetGeo.dispose();

    makeStrutBetween(
      'paper_bail_rod',
      [-paperW * 0.56, L.platenRelY + L.rPlaten + 0.009 * S, 0.012 * S],
      [paperW * 0.56, L.platenRelY + L.rPlaten + 0.009 * S, 0.012 * S],
      0.004 * S, matChrome, { radialSeg: 8, parent: carriageOffset }
    );
    const pinchGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.009 * S, -0.010 * S],
      [0.009 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      const pinch = makeMesh(`paper_bail_roller_${sx > 0 ? 'l' : 'r'}`, pinchGeo, matRubber);
      pinch.rotation.z = -Math.PI * 0.5;
      pinch.position.set(sx * paperW * 0.30, L.platenRelY + L.rPlaten + 0.009 * S, 0.012 * S);
      carriageOffset.add(pinch);
    }
    pinchGeo.dispose();
  }

  const lampClampX = L.bodyW * 0.5 + 0.004 * S;
  const lampClampY = L.footH + L.bodyH * 0.54;
  const lampClampZ = L.bodyCenterZ + 0.024 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const lampClamp = markNamedPart(makeMesh('desk_lamp_clamp', clampGeo, matBrass));
  lampClamp.position.set(lampClampX, lampClampY, lampClampZ);
  animGroup.add(lampClamp);
  clampGeo.dispose();

  const neckPts = [
    [lampClampX + 0.004 * S, lampClampY + 0.016 * S, lampClampZ],
    [lampClampX + 0.046 * S, lampClampY + 0.095 * S, lampClampZ + 0.004 * S],
    [lampClampX + 0.052 * S, lampClampY + 0.210 * S, lampClampZ + 0.012 * S],
    [lampClampX - 0.014 * S, lampClampY + 0.258 * S, lampClampZ + 0.024 * S]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.009 * S, 0.0075 * S, 0.007 * S, 0.008 * S], 18, 8);
  const lampNeck = markNamedPart(makeMesh('desk_lamp_gooseneck', neckGeo, matBrass));
  animGroup.add(lampNeck);
  neckGeo.dispose();

  const headX = lampClampX - 0.032 * S;
  const headY = lampClampY + 0.250 * S;
  const headZ = lampClampZ + 0.026 * S;
  const shadeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.040 * S, 0.062 * S, 0.014 * S, 2, L.smooth));
  const lampShade = markNamedPart(makeMesh('desk_lamp_shade', shadeGeo, matShade));
  lampShade.position.set(headX, headY, headZ);
  lampShade.rotation.z = 0.28;
  animGroup.add(lampShade);
  shadeGeo.dispose();

  const bulbGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
  const lampBulb = markNamedPart(makeMesh('desk_lamp_bulb', bulbGeo, matBulb, false));
  lampBulb.position.set(headX - 0.006 * S, headY - 0.014 * S, headZ);
  animGroup.add(lampBulb);
  bulbGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.spoolY + 0.026 * S, L.spoolZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', carriageOffset, [0, L.platenRelY + L.rPlaten + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([bayMesh, deckMesh], {
    name: 'col_typewriter_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_typewriter_carriage',
    type: 'box',
    parentNode: carriageOffset,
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