// Asset: articulated_desk_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Articulated studio architect desk lamp with weighted plinth, toggle switch, twin-strut spring arms, and swappable shade.

export const meta = {
  id: 'articulated_desk_lamp',
  name: 'Articulated Architect Desk Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'light_source', 'articulated_arm', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['lamp', 'desk', 'lighting', 'study', 'office', 'architect', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Base tray spot for small stationery, clips, or desk trinkets',
    top_stack: 'Weighted base deck spot for resting small tokens or keys',
    interior_socket: 'Inside lamp shade at bulb tip for spotlight cone or warm glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_sage',
      options: ['studio_sage', 'atelier_brass', 'midnight_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'classic_cone',
      options: ['classic_cone', 'banker_hood']
    },
    hasPenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Sage Architect Lamp',
      values: { colorway: 'studio_sage', accentColor: '', armReach: 0.48, shadeStyle: 'classic_cone', hasPenTray: true, tiltAmount: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Midnight Desk Lamp',
      values: { colorway: 'midnight_matte', accentColor: '', armReach: 0.36, shadeStyle: 'classic_cone', hasPenTray: false, tiltAmount: 0.15, nightMode: false }
    },
    grand_max: {
      label: 'Tall Atelier Drafting Lamp',
      values: { colorway: 'atelier_brass', accentColor: '', armReach: 0.62, shadeStyle: 'classic_cone', hasPenTray: true, tiltAmount: 0.55, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Warm Study Glow',
      values: { colorway: 'studio_sage', accentColor: '#FF9E2C', armReach: 0.50, shadeStyle: 'classic_cone', hasPenTray: true, tiltAmount: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Classic Emerald Banker Lamp',
      values: { colorway: 'atelier_brass', accentColor: '#FFB347', armReach: 0.46, shadeStyle: 'banker_hood', hasPenTray: false, tiltAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_floor_lamp',
    'wooden_writing_desk',
    'leather_desk_organizer',
    'brass_wall_sconce'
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
    makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_sage', 'atelier_brass', 'midnight_matte'], 'studio_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.36, 0.62, 0.48);
  const shadeStyle = pick(options.shadeStyle, ['classic_cone', 'banker_hood'], 'classic_cone');
  const hasPenTray = options.hasPenTray !== undefined ? Boolean(options.hasPenTray) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, armReach, shadeStyle, hasPenTray, tiltAmount, nightMode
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
    studio_sage: {
      primary: '#4F7A65',
      trim: '#3A414A',
      wood: '#8C5E35',
      brass: '#D4A24C',
      innerShade: '#FFF6E5',
      bulb: '#FF9E2C',
      rubber: '#2A2E35',
      pencil: '#E2A83B'
    },
    atelier_brass: {
      primary: '#2E6F40',
      trim: '#4D3725',
      wood: '#6E4726',
      brass: '#E2B44F',
      innerShade: '#FFF4DC',
      bulb: '#FFB347',
      rubber: '#2A2622',
      pencil: '#C93B4B'
    },
    midnight_matte: {
      primary: '#2F3A4A',
      trim: '#1F242D',
      wood: '#9C6B3F',
      brass: '#B8C4D0',
      innerShade: '#EEF5FB',
      bulb: '#00E5FF',
      rubber: '#1B1E24',
      pencil: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_sage;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const L = strictLayout({
    rBase: 0.116,
    padH: 0.006,
    baseH: 0.034,
    collarH: 0.038,
    rCollar: 0.030,
    baseMountZ: -0.028,
    lowerPivotY: 0.006 + 0.034 + 0.028,
    lowerArmLen: armReach * 0.56,
    upperArmLen: armReach * 0.46,
    armSpacing: 0.026,
    rTube: 0.0078,
    rKnuckle: 0.019,
    rShadeTop: 0.042,
    rShadeBot: 0.096,
    shadeH: 0.132,
    bankerW: 0.215,
    bankerH: 0.070,
    bankerD: 0.104,
    rBulb: 0.026,
    trayW: 0.088,
    trayD: 0.128,
    trayH: 0.024,
    trayX: 0.116 + 0.026,
    lowerRotX: -(0.34 + tiltAmount * 0.22),
    upperRotX: 1.16 + tiltAmount * 0.36
  });

  const matPrimary = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.primary,
    roughness: 0.34,
    metalness: 0.16,
    hdrMetalness: 0.22,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_arm', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.60,
    metalness: 0.28,
    hdrMetalness: 0.45,
    microTexture: true,
    microKind: 'metal'
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matInnerShade = makeMat('mat_lamp_reflector', 'secondary_trim', {
    color: pal.innerShade,
    roughness: 0.80,
    metalness: 0.02,
    emissive: nightMode ? bulbHex : '#000000',
    emissiveIntensity: nightMode ? 0.26 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.26,
    nightUseAccent: true
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matIndicator = makeMat('mat_lamp_indicator', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.40 : 0.14,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matPencil = makeMat('mat_lamp_pencil', 'cloth_accent', {
    color: pal.pencil,
    roughness: 0.54,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_sage;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.primary);
    if (matByName.mat_lamp_arm) matByName.mat_lamp_arm.color.set(p.trim);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_pencil) matByName.mat_lamp_pencil.color.set(p.pencil);
    if (matByName.mat_lamp_reflector) {
      matByName.mat_lamp_reflector.color.set(p.innerShade);
      setDayEmissive(matByName.mat_lamp_reflector, '#000000', 0.0);
      setNightEmissive(matByName.mat_lamp_reflector, bHex, 0.26);
    }
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.28);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.55);
    }
    if (matByName.mat_lamp_indicator) {
      matByName.mat_lamp_indicator.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_indicator, bHex, 0.14);
      setNightEmissive(matByName.mat_lamp_indicator, bHex, 1.40);
    }
  });

  // 1. Weighted Base Plinth, Walnut Inlay, Switch Deck & Rear Cord
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 0.98, L.padH * 0.5],
    [L.rBase * 0.94, L.padH],
    [0, L.padH]
  ], 24);
  const padMesh = makeMesh('lamp_base_pad', padGeo, matRubber);
  animGroup.add(padMesh);
  padGeo.dispose();

  const baseGeo = makeLatheProfile([
    [0, L.padH],
    [L.rBase, L.padH],
    [L.rBase * 1.015, L.padH + L.baseH * 0.28],
    [L.rBase * 0.96, L.padH + L.baseH * 0.78],
    [L.rBase * 0.87, L.padH + L.baseH],
    [0, L.padH + L.baseH]
  ], 28);
  const baseMesh = markNamedPart(makeMesh('lamp_base_plinth', baseGeo, matPrimary));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const inlayGeo = makeLatheProfile([
    [0, L.padH + L.baseH - 0.002],
    [L.rBase * 0.76, L.padH + L.baseH - 0.002],
    [L.rBase * 0.74, L.padH + L.baseH + 0.005],
    [0, L.padH + L.baseH + 0.005]
  ], 24);
  const inlayMesh = makeMesh('lamp_base_inlay', inlayGeo, matWood);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const baseRimGeo = new THREE.TorusGeometry(L.rBase * 0.77, 0.0045, 8, 28);
  const baseRimMesh = makeMesh('lamp_base_brass_ring', baseRimGeo, matBrass);
  baseRimMesh.rotation.x = Math.PI * 0.5;
  baseRimMesh.position.set(0, L.padH + L.baseH + 0.002, 0);
  animGroup.add(baseRimMesh);
  baseRimGeo.dispose();

  const switchDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.016, 0.044, 0.005, 2, 2.4));
  const switchDeck = markNamedPart(makeMesh('lamp_switch_deck', switchDeckGeo, matBrass));
  switchDeck.position.set(0, L.padH + L.baseH + 0.006, L.rBase * 0.56);
  animGroup.add(switchDeck);
  switchDeckGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_lamp_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B44F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO.04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('lamp_front_nameplate', switchDeck, matNameplateDecal, [0.052, 0.012], {
    face: '+z',
    surfaceOffset: 0.0035,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.014, L.padH + L.baseH + 0.014, L.rBase * 0.56], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-32, 32] },
    defaultOpenRatio: nightMode ? 1 : 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_toggle_offset', {
    rot: [nightMode ? 0.38 : -0.38, 0, 0]
  });
  const toggleBatGeo = makeLatheProfile([
    [0, -0.004],
    [0.0042, -0.004],
    [0.0036, 0.012],
    [0.0072, 0.022],
    [0.0055, 0.027],
    [0, 0.028]
  ], 12);
  const toggleBat = markNamedPart(makeMesh('lamp_toggle_switch', toggleBatGeo, matBrass));
  leverOffset.add(toggleBat);
  toggleBatGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.0068, 0.0022, 8, 14);
  const ledBezel = makeMesh('lamp_indicator_bezel', ledBezelGeo, matTrim);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0.018, L.padH + L.baseH + 0.014, L.rBase * 0.56);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055, 10, 8);
  const ledMesh = makeMesh('lamp_power_led', ledGeo, matIndicator, false);
  ledMesh.position.set(0.018, L.padH + L.baseH + 0.015, L.rBase * 0.56);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.012, 0],
    [0.011, 0.010],
    [0.0075, 0.022],
    [0, 0.022]
  ], 12);
  const grommet = makeMesh('lamp_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.padH + L.baseH * 0.45, -L.rBase * 0.94);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.padH + L.baseH * 0.45, -L.rBase * 0.98],
    [0.005, L.padH + 0.012, -L.rBase - 0.036],
    [0.024, L.padH + 0.005, -L.rBase - 0.068],
    [0.056, L.padH + 0.005, -L.rBase - 0.082]
  ], 0.0046, 14, 8);
  const cordMesh = makeMesh('lamp_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  if (hasPenTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010, L.trayH * 0.62, 0.005, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('lamp_pen_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayX, L.padH + L.trayH * 0.5, 0.012);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayBridge = makeStrutBetween(
      'lamp_tray_bridge',
      [L.rBase * 0.72, L.padH + L.trayH * 0.48, 0.012],
      [L.trayX - L.trayW * 0.35, L.padH + L.trayH * 0.48, 0.012],
      0.009,
      matBrass,
      { embed: 0.012, parent: animGroup }
    );
    markNamedPart(trayBridge);

    const cupGeo = makeLatheProfile([
      [0, 0],
      [0.024, 0],
      [0.026, 0.062],
      [0.022, 0.062],
      [0.020, 0.010],
      [0, 0.010]
    ], 18);
    const cupMesh = markNamedPart(makeMesh('lamp_pen_cup', cupGeo, matBrass));
    cupMesh.position.set(L.trayX + 0.002, L.padH + 0.008, -0.020);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const pencilGeo = makeLatheProfile([
      [0, 0],
      [0.0045, 0],
      [0.0045, 0.088],
      [0.0012, 0.104],
      [0, 0.106]
    ], 8);
    const pencilMesh = makeMesh('lamp_drafting_pencil', pencilGeo, matPencil);
    pencilMesh.position.set(L.trayX + 0.004, L.padH + 0.016, -0.018);
    pencilMesh.rotation.set(0.14, 0.25, -0.18);
    animGroup.add(pencilMesh);
    pencilGeo.dispose();
  }

  // 2. Swivel Collar & Articulated Lower Arm
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.18, 0],
    [L.rCollar * 1.04, L.collarH * 0.32],
    [L.rCollar * 0.88, L.collarH * 0.85],
    [L.rCollar * 0.72, L.collarH],
    [0, L.collarH]
  ], 20);
  const collarMesh = markNamedPart(makeMesh('lamp_swivel_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.padH + L.baseH - 0.003, L.baseMountZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const armLowerPivot = markNamedPart(mountPivotAtLocal('arm_lower_pivot', animGroup, [0, L.lowerPivotY, L.baseMountZ], {
    role: 'lower_arm_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-40, 35], y: [-120, 120] },
    defaultOpenRatio: tiltAmount
  }));
  const armLowerOffset = makeOffsetGroup(armLowerPivot, 'arm_lower_offset', { rot: [L.lowerRotX, 0, 0] });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armSpacing + 0.022, 0.032, 0.030, 0.007, 2, 2.4));
  const clevisMesh = makeMesh('lamp_lower_clevis', clevisGeo, matTrim);
  clevisMesh.position.set(0, 0.004, 0);
  armLowerOffset.add(clevisMesh);
  clevisGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [0.012, 0],
    [0.013, 0.008],
    [0.009, 0.014],
    [0, 0.014]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.armSpacing * 0.5);
    makeStrutBetween(
      `lamp_lower_strut_${tag}`,
      [xPos, 0.006, 0],
      [xPos, L.lowerArmLen, 0],
      L.rTube,
      matTrim,
      { embed: 0.012, radialSeg: 10, parent: armLowerOffset }
    );
    const baseKnob = makeMesh(`lamp_base_knob_${tag}`, knobGeo, matBrass);
    baseKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    baseKnob.position.set(sx * (L.armSpacing * 0.5 + 0.010), 0.004, 0);
    armLowerOffset.add(baseKnob);
  }
  knobGeo.dispose();

  makeStrutBetween(
    'lamp_lower_brace',
    [-L.armSpacing * 0.5, L.lowerArmLen * 0.52, 0],
    [L.armSpacing * 0.5, L.lowerArmLen * 0.52, 0],
    0.006,
    matBrass,
    { embed: 0.008, parent: armLowerOffset }
  );

  const springLowerGeo = wrapRibbonOnSurface(0.0072, L.lowerArmLen * 0.16, L.lowerArmLen * 0.78, {
    turns: 7,
    samples: 56,
    thickness: 0.0024,
    width: 0.0032,
    profile: 'round'
  });
  const springLower = markNamedPart(makeMesh('lamp_lower_spring', springLowerGeo, matBrass));
  springLower.position.set(0, 0, -0.020);
  armLowerOffset.add(springLower);
  springLowerGeo.dispose();

  makeStrutBetween('lamp_lower_spring_anchor_bot', [0, L.lowerArmLen * 0.16, 0], [0, L.lowerArmLen * 0.16, -0.020], 0.0042, matBrass, { embed: 0.006, parent: armLowerOffset });
  makeStrutBetween('lamp_lower_spring_anchor_top', [0, L.lowerArmLen * 0.78, 0], [0, L.lowerArmLen * 0.78, -0.020], 0.0042, matBrass, { embed: 0.006, parent: armLowerOffset });

  // 3. Elbow Friction Knuckle & Articulated Upper Arm
  const armUpperPivot = markNamedPart(mountPivotAtLocal('arm_upper_pivot', armLowerOffset, [0, L.lowerArmLen, 0], {
    role: 'upper_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 125] },
    defaultOpenRatio: tiltAmount
  }));
  const armUpperOffset = makeOffsetGroup(armUpperPivot, 'arm_upper_offset', { rot: [L.upperRotX, 0, 0] });

  const elbowHubGeo = makeLatheProfile([
    [0, -0.024],
    [L.rKnuckle, -0.024],
    [L.rKnuckle * 1.06, -0.016],
    [L.rKnuckle * 1.06, 0.016],
    [L.rKnuckle, 0.024],
    [0, 0.024]
  ], 18);
  const elbowHub = markNamedPart(makeMesh('lamp_elbow_knuckle', elbowHubGeo, matBrass));
  elbowHub.rotation.z = Math.PI * 0.5;
  armUpperOffset.add(elbowHub);
  elbowHubGeo.dispose();

  const wingNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.022, -0.006],
    [0.022, -0.006],
    [0.016, 0.008],
    [-0.016, 0.008]
  ], 0.008, 0.0025, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }));
  const wingNut = makeMesh('lamp_elbow_wingnut', wingNutGeo, matBrass);
  wingNut.rotation.y = Math.PI * 0.5;
  wingNut.position.set(0.028, 0, 0);
  armUpperOffset.add(wingNut);
  wingNutGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * (L.armSpacing * 0.42);
    makeStrutBetween(
      `lamp_upper_strut_${tag}`,
      [xPos, 0, 0],
      [xPos, L.upperArmLen, 0],
      L.rTube * 0.92,
      matTrim,
      { embed: 0.012, radialSeg: 10, parent: armUpperOffset }
    );
  }
  makeStrutBetween(
    'lamp_upper_brace',
    [-L.armSpacing * 0.42, L.upperArmLen * 0.55, 0],
    [L.armSpacing * 0.42, L.upperArmLen * 0.55, 0],
    0.0055,
    matBrass,
    { embed: 0.008, parent: armUpperOffset }
  );

  const springUpperGeo = wrapRibbonOnSurface(0.0062, L.upperArmLen * 0.18, L.upperArmLen * 0.72, {
    turns: 6,
    samples: 48,
    thickness: 0.0020,
    width: 0.0028,
    profile: 'round'
  });
  const springUpper = makeMesh('lamp_upper_spring', springUpperGeo, matBrass);
  springUpper.position.set(0, 0, 0.018);
  armUpperOffset.add(springUpper);
  springUpperGeo.dispose();

  makeStrutBetween('lamp_upper_spring_anchor_bot', [0, L.upperArmLen * 0.18, 0], [0, L.upperArmLen * 0.18, 0.018], 0.0038, matBrass, { embed: 0.006, parent: armUpperOffset });
  makeStrutBetween('lamp_upper_spring_anchor_top', [0, L.upperArmLen * 0.72, 0], [0, L.upperArmLen * 0.72, 0.018], 0.0038, matBrass, { embed: 0.006, parent: armUpperOffset });

  const elbowCableGeo = makeTaperedTube([
    [0, -0.020, -0.018],
    [0, 0.004, -0.036],
    [0, 0.034, -0.016]
  ], 0.0038, 12, 8);
  const elbowCable = makeMesh('lamp_elbow_cable', elbowCableGeo, matRubber);
  armUpperOffset.add(elbowCable);
  elbowCableGeo.dispose();

  // 4. Wrist Swivel, Swappable Lamp Shade & Energy-Core Bulb
  const shadeTargetWorldRotX = -(0.22 + tiltAmount * 0.16);
  const shadeLocalRotX = shadeTargetWorldRotX - (L.lowerRotX + L.upperRotX);

  const shadePivot = markNamedPart(mountPivotAtLocal('shade_pivot', armUpperOffset, [0, L.upperArmLen, 0], {
    role: 'shade_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-65, 65], z: [-45, 45] },
    defaultOpenRatio: tiltAmount
  }));
  const shadeOffset = makeOffsetGroup(shadePivot, 'shade_aim_offset', { rot: [shadeLocalRotX, 0, 0] });

  const wristGeo = makeLatheProfile([
    [0, -0.018],
    [0.014, -0.018],
    [0.016, 0.0],
    [0.014, 0.018],
    [0, 0.018]
  ], 14);
  const wristMesh = makeMesh('lamp_wrist_joint', wristGeo, matBrass);
  wristMesh.rotation.z = Math.PI * 0.5;
  shadeOffset.add(wristMesh);
  wristGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0.008],
    [0.020, 0.008],
    [0.026, -0.006],
    [0.030, -0.024],
    [0.024, -0.036],
    [0, -0.036]
  ], 20);
  const capMesh = markNamedPart(makeMesh('lamp_vent_cap', capGeo, matBrass));
  shadeOffset.add(capMesh);
  capGeo.dispose();

  if (shadeStyle === 'classic_cone') {
    const shadeOuterGeo = makeLatheProfile([
      [0, -0.020],
      [L.rShadeTop * 0.85, -0.020],
      [L.rShadeTop * 1.06, -0.044],
      [L.rShadeBot * 0.72, -0.088],
      [L.rShadeBot, -L.shadeH],
      [L.rShadeBot - 0.008, -L.shadeH],
      [L.rShadeBot * 0.68, -0.090],
      [L.rShadeTop * 0.86, -0.034],
      [0, -0.034]
    ], 28);
    const shadeOuter = markNamedPart(makeMesh('lamp_shade_cone', shadeOuterGeo, matPrimary));
    shadeOffset.add(shadeOuter);
    shadeOuterGeo.dispose();

    const shadeInnerGeo = makeLatheProfile([
      [0, -0.036],
      [L.rShadeTop * 0.78, -0.038],
      [L.rShadeBot * 0.63, -0.092],
      [L.rShadeBot - 0.012, -L.shadeH + 0.006],
      [L.rShadeBot - 0.015, -L.shadeH + 0.006],
      [L.rShadeBot * 0.60, -0.092],
      [0, -0.042]
    ], 24);
    const shadeInner = makeMesh('lamp_shade_reflector', shadeInnerGeo, matInnerShade);
    shadeOffset.add(shadeInner);
    shadeInnerGeo.dispose();

    const rimBeadGeo = new THREE.TorusGeometry(L.rShadeBot - 0.003, 0.005, 8, 28);
    const rimBead = makeMesh('lamp_shade_brass_rim', rimBeadGeo, matBrass);
    rimBead.rotation.x = Math.PI * 0.5;
    rimBead.position.set(0, -L.shadeH, 0);
    shadeOffset.add(rimBead);
    rimBeadGeo.dispose();

    const ventFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006, 0.014, 0.018, 0.002, 1, 2.4));
    for (let vi = 0; vi < 6; vi++) {
      const ang = (vi / 6) * Math.PI * 2;
      const fin = makeMesh(`lamp_vent_louver_${vi + 1}`, ventFinGeo, matBrass);
      fin.position.set(Math.sin(ang) * (L.rShadeTop * 0.90), -0.028, Math.cos(ang) * (L.rShadeTop * 0.90));
      fin.rotation.y = ang;
      shadeOffset.add(fin);
    }
    ventFinGeo.dispose();

    const grabHandleGeo = makeTaperedTube([
      [-0.022, -0.044, -L.rShadeTop * 0.96],
      [-0.020, -0.044, -L.rShadeTop - 0.026],
      [0.020, -0.044, -L.rShadeTop - 0.026],
      [0.022, -0.044, -L.rShadeTop * 0.96]
    ], 0.0042, 14, 8);
    const grabHandle = makeMesh('lamp_shade_handle', grabHandleGeo, matBrass);
    shadeOffset.add(grabHandle);
    grabHandleGeo.dispose();
  } else {
    const halfD = L.bankerD * 0.5;
    const hoodPts = [
      [-halfD, -L.bankerH],
      [-halfD * 0.96, -L.bankerH * 0.42],
      [-halfD * 0.52, -0.004],
      [0, 0.006],
      [halfD * 0.52, -0.004],
      [halfD * 0.96, -L.bankerH * 0.42],
      [halfD, -L.bankerH],
      [halfD - 0.012, -L.bankerH],
      [halfD * 0.80, -L.bankerH * 0.46],
      [0, -0.012],
      [-halfD * 0.80, -L.bankerH * 0.46],
      [-halfD + 0.012, -L.bankerH]
    ];
    const bankerGeo = makeBeveledExtrude(hoodPts, L.bankerW, 0.005, {
      axis: 'x',
      cornerRadius: 0.006,
      bevelSegments: 2
    });
    const bankerHood = markNamedPart(makeMesh('lamp_banker_hood', bankerGeo, matPrimary));
    bankerHood.position.set(0, -0.024, 0);
    shadeOffset.add(bankerHood);
    bankerGeo.dispose();

    const innerPlateGeo = makeRoundedBox(L.bankerW - 0.020, 0.008, L.bankerD * 0.62, 0.003, 1, 2.2);
    const innerPlate = makeMesh('lamp_banker_reflector', innerPlateGeo, matInnerShade);
    innerPlate.position.set(0, -0.040, 0);
    shadeOffset.add(innerPlate);
    innerPlateGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-halfD * 0.92, -L.bankerH - 0.002],
      [-halfD * 0.88, -L.bankerH * 0.36],
      [0, 0.008],
      [halfD * 0.88, -L.bankerH * 0.36],
      [halfD * 0.92, -L.bankerH - 0.002]
    ], 0.010, 0.003, { axis: 'x', cornerRadius: 0.005, bevelSegments: 1 }));
    const finialGeo = makeLatheProfile([
      [0, 0],
      [0.010, 0],
      [0.012, 0.007],
      [0.006, 0.014],
      [0, 0.016]
    ], 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const capX = sx * (L.bankerW * 0.5 + 0.004);
      const endCap = makeMesh(`lamp_banker_cap_${tag}`, endCapGeo, matBrass);
      endCap.position.set(capX, -0.024, 0);
      shadeOffset.add(endCap);

      const finial = makeMesh(`lamp_banker_finial_${tag}`, finialGeo, matBrass);
      finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      finial.position.set(capX + sx * 0.005, -0.024 - L.bankerH * 0.45, 0);
      shadeOffset.add(finial);

      makeStrutBetween(
        `lamp_banker_yoke_${tag}`,
        [0, -0.008, 0],
        [capX, -0.024 - L.bankerH * 0.45, 0],
        0.0052,
        matBrass,
        { embed: 0.008, parent: shadeOffset }
      );
    }
    endCapGeo.dispose();
    finialGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', shadeOffset, [0, -0.042, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const socketGeo = makeLatheProfile([
    [0, 0.006],
    [0.015, 0.006],
    [0.016, -0.012],
    [0.013, -0.018],
    [0, -0.018]
  ], 14);
  const bulbSocket = makeMesh('lamp_bulb_socket', socketGeo, matBrass);
  corePivot.add(bulbSocket);
  socketGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.014],
    [0.012, -0.016],
    [L.rBulb * 0.92, -0.032],
    [L.rBulb, -0.048],
    [L.rBulb * 0.78, -0.064],
    [L.rBulb * 0.35, -0.072],
    [0, -0.074]
  ], 18);
  const bulbMesh = markNamedPart(makeMesh('lamp_edison_bulb', bulbGeo, matBulb, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [hasPenTray ? L.trayX : -L.rBase * 0.48, L.padH + (hasPenTray ? 0.012 : L.baseH + 0.005), hasPenTray ? 0.038 : 0.015], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [-L.rBase * 0.42, L.padH + L.baseH + 0.005, -0.010], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, -0.078, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([padMesh, baseMesh, collarMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shadeOffset, {
    name: 'col_lamp_shade',
    type: 'box',
    parentNode: shadeOffset,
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