// Asset: desk_lamp_articulated | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'desk_lamp_articulated',
  name: 'Articulated Architect Desk Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'light_source', 'customizable_colorway'],
  sceneTags: ['lamp', 'lighting', 'desk', 'studio', 'architect', 'articulated', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Base organizer tray cavity for small desk items, pens, or key pickups',
    top_stack: 'Top crown of the lamp shade for perching small props or status VFX',
    slot_1: 'Front weighted base dock slot for small desk accessories or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pixar_cream',
      options: ['pixar_cream', 'studio_crimson', 'draftsman_teal', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    shadeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasOrganizerTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Classic Architect Cream',
      values: { colorway: 'pixar_cream', accentColor: '', armReach: 0.36, shadeDiameter: 0.24, hasOrganizerTray: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Task Lamp',
      values: { colorway: 'industrial_slate', accentColor: '', armReach: 0.26, shadeDiameter: 0.18, hasOrganizerTray: false, openAmount: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio Boom Lamp',
      values: { colorway: 'studio_crimson', accentColor: '', armReach: 0.46, shadeDiameter: 0.32, hasOrganizerTray: true, openAmount: 0.80, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Drafting Glow',
      values: { colorway: 'draftsman_teal', accentColor: '#FF9E2C', armReach: 0.38, shadeDiameter: 0.26, hasOrganizerTray: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Shade Minimalist',
      values: { colorway: 'pixar_cream', accentColor: '#00E5FF', armReach: 0.30, shadeDiameter: 0.30, hasOrganizerTray: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'architect_drafting_table',
    'vintage_rotary_telephone',
    'brass_magnifying_loupe',
    'wooden_pen_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pixar_cream', 'studio_crimson', 'draftsman_teal', 'industrial_slate'], 'pixar_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.26, 0.46, 0.36);
  const shadeDiameter = clamp(options.shadeDiameter, 0.18, 0.32, 0.24);
  const hasOrganizerTray = options.hasOrganizerTray !== undefined ? Boolean(options.hasOrganizerTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, shadeDiameter, hasOrganizerTray, openAmount, nightMode, scale: scaleVal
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
    pixar_cream:      { enamel: '#FFF6E5', trim: '#D4A24C', steel: '#B8C4D0', iron: '#3A414A', wood: '#9C6B3F', cord: '#C93B4B', glow: '#FF9E2C' },
    studio_crimson:   { enamel: '#C93B4B', trim: '#D4A24C', steel: '#B8C4D0', iron: '#2E333B', wood: '#6E4726', cord: '#3A414A', glow: '#FF9E2C' },
    draftsman_teal:   { enamel: '#2F6FD6', trim: '#D4A24C', steel: '#B8C4D0', iron: '#3A414A', wood: '#9C6B3F', cord: '#E2C285', glow: '#00E5FF' },
    industrial_slate: { enamel: '#525964', trim: '#B8C4D0', steel: '#8E99A8', iron: '#2E333B', wood: '#5A3A22', cord: '#FF8A80', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pixar_cream;
  const bulbHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rFoot = 0.024 * S;
  const footH = 0.016 * S;
  const rBase = 0.145 * S;
  const baseH = 0.054 * S;
  const turretY = footH + baseH - 0.008 * S;
  const turretZ = -0.028 * S;
  const rTurret = 0.044 * S;
  const turretH = 0.048 * S;
  const lowerArmY = turretY + turretH - 0.008 * S;
  const lowerLen = armReach * S;
  const upperLen = armReach * 0.90 * S;
  const strutHalfX = 0.026 * S;
  const rStrut = 0.0085 * S;
  const rJoint = 0.026 * S;
  const rShade = shadeDiameter * 0.5 * S;
  const shadeLen = shadeDiameter * 0.78 * S;
  const rNeck = rShade * 0.34;
  const neckLen = shadeLen * 0.34;
  const rBulb = rShade * 0.36;
  const trayW = 0.155 * S;
  const trayH = 0.026 * S;
  const trayD = 0.072 * S;
  const trayZ = 0.056 * S;

  const L = strictLayout({
    S, rFoot, footH, rBase, baseH, turretY, turretZ, rTurret, turretH,
    lowerArmY, lowerLen, upperLen, strutHalfX, rStrut, rJoint,
    rShade, shadeLen, rNeck, neckLen, rBulb,
    trayW, trayH, trayD, trayZ, hasOrganizerTray, openAmount
  });

  const matEnamel = makeMat('mat_lamp_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: roleProfile.roughnessLadder.primary || 0.42,
    metalness: 0.06,
    clearcoat: 0.25,
    clearcoatRoughness: 0.28
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_lamp_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.78,
    metalness: 0.08,
    microKind: 'rubber',
    microTexture: true
  });
  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02
  });
  const matCord = makeMat('mat_lamp_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'woven_basket',
    microTexture: true
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#EEF5FB',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pixar_cream;
    const bHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_enamel) matByName.mat_lamp_enamel.color.set(p.enamel);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.trim);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_cord) matByName.mat_lamp_cord.color.set(p.cord);
    if (matByName.mat_lamp_bulb) {
      matByName.mat_lamp_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_lamp_bulb, bHex, 0.24);
      setNightEmissive(matByName.mat_lamp_bulb, bHex, 1.65);
    }
  });

  // 1. Primary Weighted Base & Rubber Feet
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.92, L.footH],
    [0, L.footH]
  ], 14));
  const footAngles = [
    ['fl', Math.PI * 0.25],
    ['fr', -Math.PI * 0.25],
    ['bl', Math.PI * 0.75],
    ['br', -Math.PI * 0.75]
  ];
  for (const [fTag, ang] of footAngles) {
    const footMesh = makeMesh(`lamp_foot_${fTag}`, footGeo, matIron);
    footMesh.position.set(
      Math.sin(ang) * (L.rBase * 0.76),
      0,
      Math.cos(ang) * (L.rBase * 0.76)
    );
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  const basePlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase * 0.98, L.baseH * 0.32],
    [L.rBase * 0.90, L.baseH * 0.76],
    [L.rBase * 0.78, L.baseH],
    [0, L.baseH]
  ], 28));
  const basePlinth = markNamedPart(makeMesh('lamp_weighted_base', basePlinthGeo, matEnamel));
  basePlinth.position.set(0, L.footH - 0.004 * S, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.82, 0],
    [L.rBase * 0.80, 0.014 * S],
    [0, 0.014 * S]
  ], 24));
  const baseCollar = makeMesh('lamp_base_brass_ring', baseCollarGeo, matBrass);
  baseCollar.position.set(0, L.footH + L.baseH * 0.56, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  // Tactile Toggle Switch & Base Badge Decal
  const switchBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.044 * S, 0.005 * S, 2, 2.4));
  const switchBezel = makeMesh('lamp_switch_bezel', switchBezelGeo, matBrass);
  switchBezel.position.set(-0.068 * S, L.footH + L.baseH - 0.002 * S, 0.032 * S);
  animGroup.add(switchBezel);
  switchBezelGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.068 * S, L.footH + L.baseH + 0.004 * S, 0.032 * S], {
    role: 'power_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 25] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', {
    rot: [(nightMode ? 1 : -1) * 0.34, 0, 0]
  });
  const switchToggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const switchToggle = markNamedPart(makeMesh('lamp_power_toggle', switchToggleGeo, matCord));
  switchToggle.position.set(0, 0.008 * S, 0);
  leverOffset.add(switchToggle);
  switchToggleGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lamp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LUX-01', w * 0.5, h * 0.5, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

  mountSurfaceDecal('lamp_base_badge_decal', basePlinth, matBadgeDecal, [0.048 * S, 0.048 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0.068 * S, -0.032 * S],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Structure Knob: Organizer Tray + Stylus Pen on Base
  if (L.hasOrganizerTray) {
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.trayW, L.trayH, L.trayD,
      0.014 * S, L.trayH * 0.58, 0.005 * S,
      { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('lamp_organizer_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.baseH + L.trayH * 0.5 - 0.008 * S, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const stylusGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.058 * S],
      [0.0065 * S, -0.042 * S],
      [0.0075 * S, 0.046 * S],
      [0.0045 * S, 0.058 * S],
      [0, 0.058 * S]
    ], 12));
    const stylusPen = makeMesh('lamp_tray_stylus', stylusGeo, matBrass);
    stylusPen.rotation.z = -Math.PI * 0.5;
    stylusPen.rotation.y = 0.08;
    stylusPen.position.set(0, L.footH + L.baseH + 0.006 * S, L.trayZ);
    animGroup.add(stylusPen);
    stylusGeo.dispose();
  }

  // 2. Swivel Turret Pivot (Y-Axis Yaw)
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.turretY, L.turretZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-160, 160] },
    defaultOpenRatio: L.openAmount
  }));
  const swivelOffset = makeOffsetGroup(swivelPivot, 'swivel_offset', {
    rot: [0, (L.openAmount - 0.35) * 0.35, 0]
  });

  const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTurret, 0],
    [L.rTurret * 0.90, L.turretH * 0.65],
    [L.rTurret * 0.72, L.turretH],
    [0, L.turretH]
  ], 20));
  const turretMesh = markNamedPart(makeMesh('lamp_swivel_turret', turretGeo, matBrass));
  swivelOffset.add(turretMesh);
  turretGeo.dispose();

  const bracketEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.046 * S, 0.038 * S, 0.005 * S, 2, 2.4));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const ear = makeMesh(`lamp_base_bracket_${sTag}`, bracketEarGeo, matSteel);
    ear.position.set(sx * (L.strutHalfX + 0.012 * S), L.turretH * 0.78, 0);
    swivelOffset.add(ear);
  }
  bracketEarGeo.dispose();

  // 3. Lower Arm Pivot (X-Axis Pitch, Rear-Leaning Spring Parallelogram)
  const lowerPitchRad = 0.32 - L.openAmount * 0.24;
  const lowerArmPivot = markNamedPart(mountPivotAtLocal('lower_arm_pivot', swivelOffset, [0, L.turretH - 0.008 * S, 0], {
    role: 'lower_arm_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: L.openAmount
  }));
  const lowerArmOffset = makeOffsetGroup(lowerArmPivot, 'lower_arm_offset', {
    rot: [-lowerPitchRad, 0, 0]
  });

  const basePin = makeMesh('lamp_lower_hinge_pin', bakeConvexEdgeHighlight(makeRoundedBox(L.strutHalfX * 2.8, L.rJoint * 1.1, L.rJoint * 1.1, 0.006 * S, 2, 2.4)), matBrass);
  lowerArmOffset.add(basePin);

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const strut = makeStrutBetween(
      `lamp_lower_strut_${sTag}`,
      [sx * L.strutHalfX, 0, 0],
      [sx * L.strutHalfX, L.lowerLen, 0],
      L.rStrut,
      matEnamel,
      { embed: 0.012 * S, radialSeg: 12, parent: lowerArmOffset }
    );
    markNamedPart(strut);

    const springCoil = makeStrutBetween(
      `lamp_lower_spring_${sTag}`,
      [sx * (L.strutHalfX + 0.018 * S), L.lowerLen * 0.14, -0.022 * S],
      [sx * (L.strutHalfX + 0.018 * S), L.lowerLen * 0.82, -0.008 * S],
      L.rStrut * 1.35,
      matSteel,
      { embed: 0.010 * S, radialSeg: 12, parent: lowerArmOffset }
    );
    markNamedPart(springCoil);
  }

  const lowerCrossBrace = makeStrutBetween(
    'lamp_lower_cross_brace',
    [-L.strutHalfX, L.lowerLen * 0.50, 0],
    [L.strutHalfX, L.lowerLen * 0.50, 0],
    L.rStrut * 0.95,
    matBrass,
    { embed: 0.010 * S, radialSeg: 10, parent: lowerArmOffset }
  );
  markNamedPart(lowerCrossBrace);

  // 4. Elbow Pivot (X-Axis Pitch, Forward-Reaching Upper Boom)
  const elbowPitchRad = 1.18 - L.openAmount * 0.36;
  const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', lowerArmOffset, [0, L.lowerLen, 0], {
    role: 'elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 25] },
    defaultOpenRatio: L.openAmount
  }));
  const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', {
    rot: [elbowPitchRad, 0, 0]
  });

  const elbowHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.strutHalfX * 1.45],
    [L.rJoint, -L.strutHalfX * 1.45],
    [L.rJoint * 1.06, 0],
    [L.rJoint, L.strutHalfX * 1.45],
    [0, L.strutHalfX * 1.45]
  ], 18));
  const elbowHub = markNamedPart(makeMesh('lamp_elbow_hub', elbowHubGeo, matIron));
  elbowHub.rotation.z = -Math.PI * 0.5;
  elbowOffset.add(elbowHub);
  elbowHubGeo.dispose();

  const thumbscrewGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.022 * S, 0.010 * S],
    [0.022 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 14));
  const elbowKnobL = makeMesh('lamp_elbow_knob_l', thumbscrewGeo, matBrass);
  elbowKnobL.rotation.z = -Math.PI * 0.5;
  elbowKnobL.position.set(L.strutHalfX * 1.35, 0, 0);
  elbowOffset.add(elbowKnobL);

  const elbowKnobR = makeMesh('lamp_elbow_knob_r', thumbscrewGeo, matBrass);
  elbowKnobR.rotation.z = Math.PI * 0.5;
  elbowKnobR.position.set(-L.strutHalfX * 1.35, 0, 0);
  elbowOffset.add(elbowKnobR);
  thumbscrewGeo.dispose();

  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const uStrut = makeStrutBetween(
      `lamp_upper_strut_${sTag}`,
      [sx * (L.strutHalfX * 0.78), 0, 0],
      [sx * (L.strutHalfX * 0.78), L.upperLen, 0],
      L.rStrut * 0.92,
      matEnamel,
      { embed: 0.012 * S, radialSeg: 12, parent: elbowOffset }
    );
    markNamedPart(uStrut);
  }

  const upperSpring = makeStrutBetween(
    'lamp_upper_tension_spring',
    [0, L.upperLen * 0.16, -0.024 * S],
    [0, L.upperLen * 0.84, -0.010 * S],
    L.rStrut * 1.30,
    matSteel,
    { embed: 0.010 * S, radialSeg: 12, parent: elbowOffset }
  );
  markNamedPart(upperSpring);

  // Braided Power Cord along Upper Boom (Hero Detail)
  const cordGeo = makeTaperedTube([
    [0, -0.012 * S, -0.016 * S],
    [0.014 * S, L.upperLen * 0.32, -0.032 * S],
    [-0.012 * S, L.upperLen * 0.68, -0.028 * S],
    [0, L.upperLen + 0.008 * S, -0.014 * S]
  ], 0.0055 * S, 16, 8, { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('lamp_braided_cord', cordGeo, matCord));
  elbowOffset.add(cordMesh);
  cordGeo.dispose();

  // 5. Shade Wrist Pivot (`lid_pivot` per `hinge_mechanism` contract + `top_stack` socket)
  const wristPitchRad = 0.58 + L.openAmount * 0.32;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', elbowOffset, [0, L.upperLen, 0], {
    role: 'shade_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-75, 75], y: [-45, 45] },
    defaultOpenRatio: L.openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [wristPitchRad, 0, 0]
  });

  const wristYoke = makeMesh(
    'lamp_wrist_yoke',
    bakeConvexEdgeHighlight(makeRoundedBox(L.strutHalfX * 2.2, 0.032 * S, 0.034 * S, 0.007 * S, 2, 2.4)),
    matBrass
  );
  lidOffset.add(wristYoke);

  // Rear Rotary Knob & Socket Neck Cap
  const rotarySwitchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.neckLen - 0.028 * S],
    [L.rNeck * 0.38, -L.neckLen - 0.028 * S],
    [L.rNeck * 0.42, -L.neckLen - 0.008 * S],
    [L.rNeck * 0.78, -L.neckLen - 0.004 * S],
    [L.rNeck * 0.94, -0.012 * S],
    [0, -0.012 * S]
  ], 20));
  const neckCap = markNamedPart(makeMesh('lamp_shade_neck_cap', rotarySwitchGeo, matBrass));
  neckCap.rotation.x = Math.PI * 0.5;
  neckCap.position.set(0, -0.018 * S, 0);
  lidOffset.add(neckCap);
  rotarySwitchGeo.dispose();

  // Cooling Vent Ring on Shade Crown
  const ventCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck * 1.18, -0.022 * S],
    [L.rNeck * 1.24, 0.016 * S],
    [0, 0.016 * S]
  ], 22));
  const ventCollar = makeMesh('lamp_shade_vent_ring', ventCollarGeo, matIron);
  ventCollar.rotation.x = Math.PI * 0.5;
  ventCollar.position.set(0, -0.018 * S, 0);
  lidOffset.add(ventCollar);
  ventCollarGeo.dispose();

  // Sculpted Bell Shade Shell (Thick-walled watertight lathe profile opening toward +Z)
  const wallT = 0.010 * S;
  const shadeBellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rNeck * 0.96, -0.008 * S],
    [L.rShade * 0.68, L.shadeLen * 0.34],
    [L.rShade * 0.94, L.shadeLen * 0.76],
    [L.rShade * 1.04, L.shadeLen * 0.96],
    [L.rShade * 1.02, L.shadeLen],
    [L.rShade - wallT, L.shadeLen],
    [L.rShade * 0.84 - wallT, L.shadeLen * 0.70],
    [L.rNeck * 0.86, L.shadeLen * 0.16],
    [0, L.shadeLen * 0.14]
  ], 28));
  const shadeBell = markNamedPart(makeMesh('lamp_bell_shade', shadeBellGeo, matEnamel));
  shadeBell.rotation.x = Math.PI * 0.5;
  shadeBell.position.set(0, -0.018 * S, 0);
  lidOffset.add(shadeBell);
  shadeBellGeo.dispose();

  // Brass Rolled Lip Rim around Shade Mouth
  const shadeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rShade * 0.94, L.shadeLen - 0.010 * S],
    [L.rShade * 1.06, L.shadeLen - 0.006 * S],
    [L.rShade * 1.06, L.shadeLen + 0.008 * S],
    [L.rShade * 0.94, L.shadeLen + 0.006 * S]
  ], 28));
  const shadeRim = makeMesh('lamp_shade_brass_rim', shadeRimGeo, matBrass);
  shadeRim.rotation.x = Math.PI * 0.5;
  shadeRim.position.set(0, -0.018 * S, 0);
  lidOffset.add(shadeRim);
  shadeRimGeo.dispose();

  // Handle Bail Loop on Top-Rear of Shade (`back_34` & `top_down` silhouette polish)
  const bailGeo = makeTaperedTube([
    [-L.rNeck * 0.72, -0.004 * S, -L.neckLen * 0.45],
    [-L.rNeck * 0.52, 0.036 * S, -L.neckLen * 0.75],
    [L.rNeck * 0.52, 0.036 * S, -L.neckLen * 0.75],
    [L.rNeck * 0.72, -0.004 * S, -L.neckLen * 0.45]
  ], 0.0055 * S, 14, 8, { capEnds: true });
  const shadeBail = makeMesh('lamp_shade_adjust_handle', bailGeo, matSteel);
  lidOffset.add(shadeBail);
  bailGeo.dispose();

  // 6. Energy Core Pivot (`core_pivot`) + Emissive Bulb + Frosted Diffuser Dome
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, -0.018 * S, L.shadeLen * 0.48], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const bulbGeo = makeLatheProfile([
    [0, -L.rBulb * 0.95],
    [L.rBulb * 0.52, -L.rBulb * 0.75],
    [L.rBulb * 0.88, -L.rBulb * 0.15],
    [L.rBulb, L.rBulb * 0.35],
    [L.rBulb * 0.74, L.rBulb * 0.82],
    [0, L.rBulb * 0.98]
  ], 20);
  const bulbMesh = markNamedPart(makeMesh('lamp_filament_bulb', bulbGeo, matBulb, false));
  bulbMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const diffuserGeo = makeLatheProfile([
    [0, L.shadeLen * 0.76],
    [L.rShade * 0.55, L.shadeLen * 0.82],
    [L.rShade * 0.88, L.shadeLen * 0.92],
    [0, L.shadeLen * 0.92]
  ], 24);
  const diffuserLens = markNamedPart(makeMesh('lamp_frosted_diffuser', diffuserGeo, matGlass, false));
  diffuserLens.rotation.x = Math.PI * 0.5;
  diffuserLens.position.set(0, -0.018 * S, 0);
  lidOffset.add(diffuserLens);
  diffuserGeo.dispose();

  // 7. Strongly-Bound Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH + 0.008 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.068 * S, L.footH + L.baseH, 0.032 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.rShade * 0.65, L.shadeLen * 0.45], [-wristPitchRad, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([basePlinth, turretMesh], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeBell, neckCap], {
    name: 'col_lamp_shade',
    type: 'sphere',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}