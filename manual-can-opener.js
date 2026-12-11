// Asset: manual_can_opener | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Articulated manual can opener with scissor-hinged upper jaw, rotary butterfly crank,
// interlocking spur gears, beveled cutting wheel, and optional bottle-opener hook.

export const meta = {
  id: 'manual_can_opener',
  name: 'Manual Can Opener',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_hinge', 'rotary_crank', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['kitchen', 'camping', 'can_opener', 'utensil', 'tool', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cutting jaw throat where a tin can rim engages between the traction wheel and rotary blade',
    top_stack: 'Upper handle spine mount for clip-on accessories or hanging display tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'retro_mint', 'camp_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.08,
      step: 0.04
    },
    hasBottleOpenerHook: {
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
    crankTurnDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: 0,
      max: 360,
      step: 15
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
      label: 'Classic Crimson Opener',
      values: { colorway: 'classic_crimson', accentColor: '', handleLength: 0.88, hasBottleOpenerHook: true, openAmount: 0.0, crankTurnDeg: 0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Opener',
      values: { colorway: 'camp_charcoal', accentColor: '', handleLength: 0.72, hasBottleOpenerHook: false, openAmount: 0.0, crankTurnDeg: 0, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Duty Mint Opener',
      values: { colorway: 'retro_mint', accentColor: '', handleLength: 1.08, hasBottleOpenerHook: true, openAmount: 0.3, crankTurnDeg: 45, scale: 1.25 }
    },
    night_or_state: {
      label: 'Open Clamping State',
      values: { colorway: 'camp_charcoal', accentColor: '#FF9E2C', handleLength: 0.92, hasBottleOpenerHook: true, openAmount: 0.8, crankTurnDeg: 90, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Mint Opener',
      values: { colorway: 'retro_mint', accentColor: '#D4A24C', handleLength: 1.00, hasBottleOpenerHook: false, openAmount: 0.4, crankTurnDeg: 30, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tin_canned_beans',
    'camping_enamel_mug',
    'folding_pocket_knife',
    'cast_iron_skillet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'retro_mint', 'camp_charcoal'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.72, 1.08, 0.88);
  const hasBottleOpenerHook = options.hasBottleOpenerHook !== undefined ? Boolean(options.hasBottleOpenerHook) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const crankTurnDeg = clamp(options.crankTurnDeg, 0, 360, 0);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasBottleOpenerHook, openAmount, crankTurnDeg, scale: scaleVal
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
    classic_crimson: { grip: '#C93B4B', steel: '#B8C4D0', darkSteel: '#3A414A', accent: '#D4A24C', pip: '#FF9E2C' },
    retro_mint:      { grip: '#59B49C', steel: '#C5D0DA', darkSteel: '#444C56', accent: '#E0B45A', pip: '#00E5FF' },
    camp_charcoal:   { grip: '#39404A', steel: '#AEB9C4', darkSteel: '#2B3138', accent: '#D97B38', pip: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);
  const pipHex = resolveHex(accentColor, pal.pip);

  const S = scaleVal;
  const totalLen = handleLength * S;
  const zRear = -totalLen * 0.56;
  const zFerrule = totalLen * 0.04;
  const gripLen = zFerrule - zRear;
  const gripCenterZ = (zRear + zFerrule) * 0.5;
  const zHead = totalLen * 0.28;
  const zDrive = zHead + 0.014 * S;
  const zHinge = zHead + 0.068 * S;

  const handleH = 0.072 * S;
  const handleW = 0.068 * S;
  const lowerGripY = handleH * 0.5;
  const upperGripY = 0.194 * S;
  const yDrive = 0.122 * S;
  const yHinge = 0.168 * S;
  const rTraction = 0.036 * S;
  const rDriveGear = 0.042 * S;
  const rDrivenGear = 0.035 * S;
  const rCutter = 0.034 * S;
  const yDriven = yDrive + rDriveGear + rDrivenGear - 0.008 * S;
  const armThick = 0.024 * S;
  const gearX = -0.056 * S;
  const wheelX = -0.026 * S;
  const crankBaseX = 0.034 * S;

  const L = strictLayout({
    S, totalLen, zRear, zFerrule, gripLen, gripCenterZ, zHead, zDrive, zHinge,
    handleH, handleW, lowerGripY, upperGripY, yDrive, yHinge, yDriven,
    rTraction, rDriveGear, rDrivenGear, rCutter, armThick, gearX, wheelX, crankBaseX,
    hasBottleOpenerHook: hasBottleOpenerHook ? 1 : 0
  });

  const matGrip = makeMat('mat_opener_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_opener_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matAccent = makeMat('mat_opener_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCore = makeMat('mat_opener_core', 'emissive_core', {
    color: pipHex, roughness: 0.14, metalness: 0.15,
    emissive: pipHex, emissiveIntensity: 0.16,
    dayEmissive: pipHex, dayEmissiveIntensity: 0.16,
    nightEmissive: pipHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    const pHex = rHex(applied.accentColor, p.pip);
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_steel) matByName.mat_opener_steel.color.set(p.steel);
    if (matByName.mat_opener_dark_steel) matByName.mat_opener_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_opener_accent) matByName.mat_opener_accent.color.set(aHex);
    if (matByName.mat_opener_core) {
      matByName.mat_opener_core.color.set(pHex);
      setDayEmissive(matByName.mat_opener_core, pHex, 0.16);
      setNightEmissive(matByName.mat_opener_core, pHex, 1.15);
    }
  });

  const lowerArmPts = [
    [L.zFerrule - 0.055 * S, L.lowerGripY - 0.018 * S],
    [L.zFerrule + 0.065 * S, L.lowerGripY + 0.008 * S],
    [L.zHead - 0.035 * S, L.yDrive - 0.044 * S],
    [L.zHinge + 0.028 * S, L.yDrive - 0.030 * S],
    [L.zHinge + 0.034 * S, L.yHinge + 0.024 * S],
    [L.zHinge - 0.022 * S, L.yHinge + 0.024 * S],
    [L.zHead - 0.042 * S, L.yDrive + 0.034 * S],
    [L.zFerrule + 0.045 * S, L.lowerGripY + 0.042 * S],
    [L.zFerrule - 0.055 * S, L.lowerGripY + 0.020 * S]
  ];
  const lowerArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    lowerArmPts, L.armThick, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lowerArmMesh = markNamedPart(makeMesh('lower_steel_arm', lowerArmGeo, matSteel));
  animGroup.add(lowerArmMesh);
  lowerArmGeo.dispose();

  const lowerGripGeo = makeRoundedBox(L.handleW, L.handleH, L.gripLen, 0.022 * S, 2, 2.35, 0.94);
  const lowerGripMesh = markNamedPart(makeMesh('lower_grip_sleeve', lowerGripGeo, matGrip));
  lowerGripMesh.position.set(0, L.lowerGripY, L.gripCenterZ);
  animGroup.add(lowerGripMesh);
  lowerGripGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW + 0.008 * S, L.handleH + 0.008 * S, 0.032 * S, 0.009 * S, 2, 2.5));
  const lowerFerrule = markNamedPart(makeMesh('lower_ferrule', ferruleGeo, matAccent));
  lowerFerrule.position.set(0, L.lowerGripY, L.zFerrule - 0.010 * S);
  animGroup.add(lowerFerrule);

  const gripRibGeo = makeRoundedBox(L.handleW + 0.009 * S, L.handleH * 0.72, 0.018 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`lower_grip_rib_${i + 1}`, gripRibGeo, matDarkSteel);
    rib.position.set(0, L.lowerGripY + 0.004 * S, L.zRear + L.gripLen * (0.28 + i * 0.22));
    animGroup.add(rib);
  }

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.096 * S, 0.118 * S, 0.007 * S, 2, 2.5));
  const lowerCheek = markNamedPart(makeMesh('lower_head_cheek', cheekGeo, matSteel));
  lowerCheek.position.set(0.016 * S, L.yDrive + 0.018 * S, L.zDrive + 0.018 * S);
  animGroup.add(lowerCheek);
  cheekGeo.dispose();

  const guideLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.088 * S, 0.004 * S, 1, 2.6));
  const guideLip = makeMesh('guide_lip', guideLipGeo, matDarkSteel);
  guideLip.position.set(L.wheelX + 0.012 * S, L.yDrive - 0.036 * S, L.zDrive + 0.018 * S);
  animGroup.add(guideLip);
  guideLipGeo.dispose();

  const matBadge = makeCanvasDecal('mat_opener_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D PRO', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('opener_brand_decal', lowerGripMesh, matBadge, [0.16 * S, 0.036 * S], {
    face: '+x',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.yDrive, L.zDrive], {
    role: 'rotary_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_turn_offset', {
    rot: [crankTurnDeg * Math.PI / 180, 0, 0]
  });

  const axleSpan = (L.crankBaseX + 0.068 * S) - (L.gearX - 0.016 * S);
  const axleCenterX = ((L.crankBaseX + 0.068 * S) + (L.gearX - 0.016 * S)) * 0.5;
  const driveAxleGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, axleSpan, 14);
  driveAxleGeo.rotateZ(Math.PI / 2);
  const driveAxle = markNamedPart(makeMesh('drive_axle', driveAxleGeo, matDarkSteel));
  driveAxle.position.set(axleCenterX, 0, 0);
  crankOffset.add(driveAxle);
  driveAxleGeo.dispose();

  const tractionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(18, L.rTraction, L.rTraction * 0.87, 0.45),
    0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const tractionWheel = markNamedPart(makeMesh('traction_wheel', tractionGeo, matDarkSteel));
  tractionWheel.position.set(L.wheelX, 0, 0);
  crankOffset.add(tractionWheel);
  tractionGeo.dispose();

  const spacerGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.018 * S, 12);
  spacerGeo.rotateZ(Math.PI / 2);
  const gearSpacer = makeMesh('gear_spacer', spacerGeo, matAccent);
  gearSpacer.position.set((L.wheelX + L.gearX) * 0.5, 0, 0);
  crankOffset.add(gearSpacer);
  spacerGeo.dispose();

  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rDriveGear, L.rDriveGear * 0.78, 0.48),
    0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const driveGear = markNamedPart(makeMesh('drive_gear', driveGearGeo, matDarkSteel));
  driveGear.position.set(L.gearX, 0, 0);
  crankOffset.add(driveGear);
  driveGearGeo.dispose();

  const bushingGeo = makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.016 * S],
    [0.019 * S, 0.022 * S],
    [0.019 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 16);
  bushingGeo.rotateZ(-Math.PI / 2);
  const crankBushing = markNamedPart(makeMesh('crank_bushing', bushingGeo, matAccent));
  crankBushing.position.set(L.crankBaseX - 0.012 * S, 0, 0);
  crankOffset.add(crankBushing);
  bushingGeo.dispose();

  const wingPts = [
    [-0.024 * S, -0.094 * S],
    [0.024 * S, -0.094 * S],
    [0.036 * S, -0.056 * S],
    [0.022 * S, -0.022 * S],
    [0.022 * S, 0.022 * S],
    [0.036 * S, 0.056 * S],
    [0.024 * S, 0.094 * S],
    [-0.024 * S, 0.094 * S],
    [-0.036 * S, 0.056 * S],
    [-0.022 * S, 0.022 * S],
    [-0.022 * S, -0.022 * S],
    [-0.036 * S, -0.056 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    wingPts, 0.034 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const crankWingBody = markNamedPart(makeMesh('crank_wing_body', wingGeo, matGrip));
  crankWingBody.position.set(L.crankBaseX + 0.048 * S, 0, 0);
  crankOffset.add(crankWingBody);
  wingGeo.dispose();

  const wingPadGeo = makeRoundedBox(0.040 * S, 0.044 * S, 0.052 * S, 0.012 * S, 2, 2.3);
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const pad = makeMesh(`crank_wing_pad_${tag}`, wingPadGeo, matDarkSteel);
    pad.position.set(L.crankBaseX + 0.052 * S, sy * 0.064 * S, 0);
    crankOffset.add(pad);
  }
  wingPadGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.012 * S],
    [0.015 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);
  capGeo.rotateZ(-Math.PI / 2);
  const crankCap = markNamedPart(makeMesh('crank_center_cap', capGeo, matAccent));
  crankCap.position.set(L.crankBaseX + 0.062 * S, 0, 0);
  crankOffset.add(crankCap);
  capGeo.dispose();

  const pipGeo = new THREE.SphereGeometry(0.009 * S, 10, 8);
  const crankPip = makeMesh('crank_core_pip', pipGeo, matCore, false);
  crankPip.position.set(L.crankBaseX + 0.078 * S, 0, 0);
  crankOffset.add(crankPip);
  pipGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yHinge, L.zHinge], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [openAmount * 0.68, 0, 0]
  });

  const hingeBoltGeo = makeLatheProfile([
    [0, -0.032 * S],
    [0.018 * S, -0.032 * S],
    [0.018 * S, -0.024 * S],
    [0.012 * S, -0.022 * S],
    [0.012 * S, 0.022 * S],
    [0.018 * S, 0.024 * S],
    [0.018 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14);
  hingeBoltGeo.rotateZ(-Math.PI / 2);
  const hingeBolt = markNamedPart(makeMesh('hinge_bolt', hingeBoltGeo, matAccent));
  leverOffset.add(hingeBolt);
  hingeBoltGeo.dispose();

  const upperArmPts = [
    [L.zFerrule - L.zHinge - 0.055 * S, L.upperGripY - L.yHinge - 0.020 * S],
    [L.zFerrule - L.zHinge + 0.055 * S, L.upperGripY - L.yHinge - 0.016 * S],
    [L.zDrive - L.zHinge - 0.025 * S, L.yDriven - L.yHinge - 0.028 * S],
    [0.026 * S, -0.022 * S],
    [0.028 * S, 0.024 * S],
    [L.zDrive - L.zHinge, L.yDriven - L.yHinge + 0.036 * S],
    [L.zFerrule - L.zHinge + 0.050 * S, L.upperGripY - L.yHinge + 0.026 * S],
    [L.zFerrule - L.zHinge - 0.055 * S, L.upperGripY - L.yHinge + 0.022 * S]
  ];
  const upperArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    upperArmPts, L.armThick, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const upperArmMesh = markNamedPart(makeMesh('upper_steel_arm', upperArmGeo, matSteel));
  leverOffset.add(upperArmMesh);
  upperArmGeo.dispose();

  const upperGripGeo = makeRoundedBox(L.handleW, L.handleH, L.gripLen, 0.022 * S, 2, 2.35, 1.06);
  const upperGripMesh = markNamedPart(makeMesh('upper_grip_sleeve', upperGripGeo, matGrip));
  upperGripMesh.position.set(0, L.upperGripY - L.yHinge, L.gripCenterZ - L.zHinge);
  leverOffset.add(upperGripMesh);
  upperGripGeo.dispose();

  const upperFerrule = markNamedPart(makeMesh('upper_ferrule', ferruleGeo, matAccent));
  upperFerrule.position.set(0, L.upperGripY - L.yHinge, L.zFerrule - L.zHinge - 0.010 * S);
  leverOffset.add(upperFerrule);
  ferruleGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`upper_grip_rib_${i + 1}`, gripRibGeo, matDarkSteel);
    rib.position.set(0, L.upperGripY - L.yHinge - 0.004 * S, (L.zRear - L.zHinge) + L.gripLen * (0.28 + i * 0.22));
    leverOffset.add(rib);
  }
  gripRibGeo.dispose();

  const cutterLocalY = L.yDriven - L.yHinge;
  const cutterLocalZ = L.zDrive - L.zHinge;
  const cutterAxleLen = 0.088 * S;
  const cutterAxleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, cutterAxleLen, 12);
  cutterAxleGeo.rotateZ(Math.PI / 2);
  const cutterAxle = markNamedPart(makeMesh('cutter_axle', cutterAxleGeo, matDarkSteel));
  cutterAxle.position.set(-0.032 * S, cutterLocalY, cutterLocalZ);
  leverOffset.add(cutterAxle);
  cutterAxleGeo.dispose();

  const drivenGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rDrivenGear, L.rDrivenGear * 0.76, 0.48),
    0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const drivenGear = markNamedPart(makeMesh('driven_gear', drivenGearGeo, matDarkSteel));
  drivenGear.position.set(L.gearX, cutterLocalY, cutterLocalZ);
  drivenGear.rotation.x = Math.PI / 10;
  leverOffset.add(drivenGear);
  drivenGearGeo.dispose();

  const cutterGeo = makeLatheProfile([
    [0, -0.009 * S],
    [L.rCutter * 0.62, -0.009 * S],
    [L.rCutter, -0.0015 * S],
    [L.rCutter, 0.0015 * S],
    [L.rCutter * 0.62, 0.009 * S],
    [0, 0.009 * S]
  ], 22);
  cutterGeo.rotateZ(Math.PI / 2);
  const cuttingWheel = markNamedPart(makeMesh('cutting_wheel', cutterGeo, matSteel));
  cuttingWheel.position.set(L.wheelX + 0.002 * S, cutterLocalY - 0.006 * S, cutterLocalZ);
  cuttingWheel.rotation.y = 0.14;
  leverOffset.add(cuttingWheel);
  cutterGeo.dispose();

  if (hasBottleOpenerHook) {
    const hookPts = [
      [L.zHinge + 0.012 * S, L.yDrive - 0.022 * S],
      [L.zHinge + 0.082 * S, L.yDrive - 0.014 * S],
      [L.zHinge + 0.102 * S, L.yDrive + 0.022 * S],
      [L.zHinge + 0.080 * S, L.yDrive + 0.044 * S],
      [L.zHinge + 0.056 * S, L.yDrive + 0.022 * S],
      [L.zHinge + 0.068 * S, L.yDrive + 0.006 * S],
      [L.zHinge + 0.042 * S, L.yDrive + 0.004 * S],
      [L.zHinge + 0.012 * S, L.yDrive + 0.028 * S]
    ];
    const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      hookPts, 0.020 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const bottleHook = markNamedPart(makeMesh('bottle_opener_hook', hookGeo, matSteel));
    animGroup.add(bottleHook);
    hookGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.056 * S, 0.004 * S, 1, 2.5));
    const lifterClip = markNamedPart(makeMesh('lid_lifter_clip', clipGeo, matSteel));
    lifterClip.position.set(0, 0.024 * S, 0.032 * S);
    leverOffset.add(lifterClip);
    clipGeo.dispose();

    const magGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.012 * S, 14);
    const lifterMagnet = makeMesh('lid_lifter_magnet', magGeo, matAccent);
    lifterMagnet.position.set(0, 0.032 * S, 0.048 * S);
    leverOffset.add(lifterMagnet);
    magGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 16);
    loopGeo.rotateY(Math.PI / 2);
    const lowerLoop = markNamedPart(makeMesh('hang_loop_lower', loopGeo, matAccent));
    lowerLoop.position.set(0, L.lowerGripY, L.zRear - 0.014 * S);
    animGroup.add(lowerLoop);

    const upperLoop = markNamedPart(makeMesh('hang_loop_upper', loopGeo, matAccent));
    upperLoop.position.set(0, L.upperGripY - L.yHinge, (L.zRear - L.zHinge) - 0.014 * S);
    leverOffset.add(upperLoop);
    loopGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.wheelX, L.yDrive + 0.034 * S, L.zDrive], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', leverOffset, [0, L.upperGripY - L.yHinge + L.handleH * 0.5, L.gripCenterZ - L.zHinge], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_opener_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_opener_lever',
    type: 'box',
    parentNode: leverOffset,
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