// Asset: can_opener_manual | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Dual-level stamped steel jaw plates + brass pivot washer + meshing drive gear/cutter wheel
// Rig: hinge_mechanism (lever_pivot Y-jaw clamp + crank_pivot Y-butterfly rotary drive)

export const meta = {
  id: 'can_opener_manual',
  name: 'Manual Can Opener',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'hinge_clamp', 'rotary_crank', 'customizable_colorway'],
  sceneTags: ['camping', 'kitchen', 'tool', 'can_opener', 'manual', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Cutting jaw pocket between drive gear and rotary cutter wheel',
    top_stack: 'Top center of turning crank hub for status markers or small props',
    slot_1: 'Rear handle hanging loop for carabiners or camp hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'camp_crimson',
      options: ['camp_crimson', 'stainless_pro', 'olive_field']
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    knobStyle: {
      type: 'select',
      group: 'structure',
      default: 'butterfly',
      options: ['butterfly', 't_bar', 'oversized_wheel']
    },
    hasLidLifter: {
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
      label: 'Camp Crimson Butterfly',
      values: { colorway: 'camp_crimson', handleLength: 0.24, knobStyle: 'butterfly', hasLidLifter: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stainless T-Bar',
      values: { colorway: 'stainless_pro', handleLength: 0.18, knobStyle: 't_bar', hasLidLifter: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Field Wheel Open',
      values: { colorway: 'olive_field', handleLength: 0.32, knobStyle: 'oversized_wheel', hasLidLifter: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Active',
      values: { colorway: 'olive_field', handleLength: 0.26, knobStyle: 'butterfly', hasLidLifter: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ergonomic Wheel Pro',
      values: { colorway: 'stainless_pro', handleLength: 0.22, knobStyle: 'oversized_wheel', hasLidLifter: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tin_ration_can',
    'camp_enamel_mug',
    'folding_pocket_knife',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['camp_crimson', 'stainless_pro', 'olive_field'], 'camp_crimson');
  const handleLength = clamp(options.handleLength, 0.18, 0.32, 0.24);
  const knobStyle = pick(options.knobStyle, ['butterfly', 't_bar', 'oversized_wheel'], 'butterfly');
  const hasLidLifter = options.hasLidLifter !== undefined ? Boolean(options.hasLidLifter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, handleLength, knobStyle, hasLidLifter, openAmount, nightMode, scale: scaleVal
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
    camp_crimson:  { grip: '#C93B4B', knob: '#323842', steel: '#BCC7D4', darkSteel: '#464F5C', brass: '#D4A24C', pip: '#FF9E2C' },
    stainless_pro: { grip: '#3A414C', knob: '#2C323B', steel: '#CFD8E3', darkSteel: '#525B68', brass: '#C9A86A', pip: '#00E5FF' },
    olive_field:   { grip: '#4B6B46', knob: '#3D352B', steel: '#A8B3BE', darkSteel: '#3B424B', brass: '#D6A148', pip: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.camp_crimson;

  const S = scaleVal;
  const hLen = handleLength * S;
  const plateThick = 0.012 * S;
  const plateGap = 0.008 * S;
  const gripThickY = 0.032 * S;
  const gripCenterY = gripThickY * 0.5 + 0.004 * S;
  const lowerPlateY = gripCenterY - (plateThick * 0.5 + plateGap * 0.5);
  const upperPlateY = gripCenterY + (plateThick * 0.5 + plateGap * 0.5);
  const headCenterY = gripCenterY;
  const hingeZ = 0.085 * S;
  const gearZ = hingeZ + 0.042 * S;
  const driveX = -0.020 * S;
  const cutterX = 0.020 * S;
  const rDriveGear = 0.024 * S;
  const rCutterWheel = 0.021 * S;
  const rPivotPin = 0.011 * S;
  const crankBaseY = upperPlateY + plateThick * 0.5 + 0.004 * S;
  const crankTopY = crankBaseY + 0.044 * S;
  const handleStartZ = hingeZ - 0.052 * S;
  const handleEndZ = handleStartZ - hLen;
  const handleHalfSepX = 0.030 * S;

  const L = strictLayout({
    S, hLen, plateThick, plateGap, gripThickY, gripCenterY,
    lowerPlateY, upperPlateY, headCenterY, hingeZ, gearZ,
    driveX, cutterX, rDriveGear, rCutterWheel, rPivotPin,
    crankBaseY, crankTopY, handleStartZ, handleEndZ, handleHalfSepX,
    smoothness: roleProfile.smoothness
  });

  const matGrip = makeMat('mat_opener_grip', 'primary_surface', {
    color: pal.grip, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matKnob = makeMat('mat_opener_knob', 'cloth_accent', {
    color: pal.knob, roughness: 0.50, metalness: 0.06,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_opener_dark_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_opener_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPip = makeMat('mat_opener_pip', 'emissive_core', {
    color: pal.pip, roughness: 0.12, metalness: 0.14,
    emissive: pal.pip, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: pal.pip, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.pip, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.camp_crimson;
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_knob) matByName.mat_opener_knob.color.set(p.knob);
    if (matByName.mat_opener_steel) matByName.mat_opener_steel.color.set(p.steel);
    if (matByName.mat_opener_dark_steel) matByName.mat_opener_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.brass);
    if (matByName.mat_opener_pip) {
      matByName.mat_opener_pip.color.set(p.pip);
      setDayEmissive(matByName.mat_opener_pip, p.pip, 0.18);
      setNightEmissive(matByName.mat_opener_pip, p.pip, 1.35);
    }
  });

  // 1. Stationary Main Frame & Lower Jaw Plate (with integrated front bottle-opener hook)
  const lowerPlatePts = [
    [-0.044 * S, -0.072 * S],
    [-0.008 * S, -0.096 * S],
    [0.016 * S, -0.092 * S],
    [0.010 * S, -0.072 * S],
    [0.022 * S, -0.058 * S],
    [0.026 * S, 0.006 * S],
    [0.004 * S, 0.042 * S],
    [-0.036 * S, 0.064 * S],
    [-0.054 * S, 0.044 * S],
    [-0.052 * S, -0.038 * S]
  ];
  const lowerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lowerPlatePts, L.plateThick, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const lowerPlateMesh = markNamedPart(makeMesh('opener_lower_plate', lowerPlateGeo, matSteel));
  lowerPlateMesh.position.set(0, L.lowerPlateY, L.hingeZ);
  animGroup.add(lowerPlateMesh);
  lowerPlateGeo.dispose();

  // Brass friction washer & main vertical hinge rivet pin
  const washerGeo = makeLatheProfile([
    [0, -L.plateGap * 0.56], [0.018 * S, -L.plateGap * 0.56],
    [0.019 * S, 0], [0.018 * S, L.plateGap * 0.56], [0, L.plateGap * 0.56]
  ], 18);
  const washerMesh = makeMesh('opener_pivot_washer', washerGeo, matBrass);
  washerMesh.position.set(0, L.headCenterY, L.hingeZ);
  animGroup.add(washerMesh);
  washerGeo.dispose();

  const pinHalfH = L.plateThick + L.plateGap * 0.5 + 0.007 * S;
  const hingePinGeo = makeLatheProfile([
    [0, -pinHalfH], [L.rPivotPin * 1.15, -pinHalfH], [L.rPivotPin * 1.32, -pinHalfH + 0.004 * S],
    [L.rPivotPin, -pinHalfH + 0.008 * S], [L.rPivotPin, pinHalfH - 0.008 * S],
    [L.rPivotPin * 1.32, pinHalfH - 0.004 * S], [L.rPivotPin * 1.15, pinHalfH], [0, pinHalfH]
  ], 18);
  const hingePinMesh = markNamedPart(makeMesh('opener_hinge_pin', hingePinGeo, matBrass));
  hingePinMesh.position.set(0, L.headCenterY, L.hingeZ);
  animGroup.add(hingePinMesh);
  hingePinGeo.dispose();

  // Lower traction drive gear & underside retainer nut
  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rDriveGear, L.rDriveGear * 0.78, 0.48),
    0.013 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const driveGearMesh = markNamedPart(makeMesh('opener_drive_gear', driveGearGeo, matDarkSteel));
  driveGearMesh.position.set(L.driveX, L.lowerPlateY - L.plateThick * 0.5 - 0.004 * S, L.gearZ);
  animGroup.add(driveGearMesh);
  driveGearGeo.dispose();

  const retainerGeo = makeLatheProfile([
    [0, -0.011 * S], [0.012 * S, -0.011 * S], [0.014 * S, -0.006 * S],
    [0.010 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const retainerMesh = makeMesh('opener_drive_retainer', retainerGeo, matBrass);
  retainerMesh.position.set(L.driveX, L.lowerPlateY - L.plateThick * 0.5 - 0.008 * S, L.gearZ);
  animGroup.add(retainerMesh);
  retainerGeo.dispose();

  // Optional magnetized lid-lifter assembly on stationary front nose
  if (hasLidLifter) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.026 * S, 0.003 * S, 2, 2.4));
    const bracketMesh = markNamedPart(makeMesh('opener_lifter_bracket', bracketGeo, matBrass));
    bracketMesh.position.set(-0.028 * S, L.lowerPlateY + L.plateThick * 0.5 + 0.004 * S, L.hingeZ + 0.068 * S);
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    const lifterArmGeo = makeTaperedTube([
      [-0.028 * S, L.lowerPlateY + L.plateThick * 0.5 + 0.005 * S, L.hingeZ + 0.068 * S],
      [-0.026 * S, L.lowerPlateY + L.plateThick * 0.5 + 0.016 * S, L.hingeZ + 0.096 * S],
      [-0.012 * S, L.lowerPlateY + L.plateThick * 0.5 + 0.012 * S, L.hingeZ + 0.118 * S]
    ], [0.005 * S, 0.0045 * S, 0.004 * S], 12, 8, { profile: 'strap', aspect: 0.55 });
    const lifterArmMesh = makeMesh('opener_lifter_arm', lifterArmGeo, matSteel);
    animGroup.add(lifterArmMesh);
    lifterArmGeo.dispose();

    const magnetPadGeo = makeLatheProfile([
      [0, -0.005 * S], [0.011 * S, -0.005 * S], [0.012 * S, 0],
      [0.011 * S, 0.005 * S], [0, 0.005 * S]
    ], 16);
    const magnetPadMesh = markNamedPart(makeMesh('opener_magnet_pad', magnetPadGeo, matDarkSteel));
    magnetPadMesh.position.set(-0.012 * S, L.lowerPlateY + L.plateThick * 0.5 + 0.012 * S, L.hingeZ + 0.118 * S);
    animGroup.add(magnetPadMesh);
    magnetPadGeo.dispose();
  }

  // Stationary right steel tang, bolster, sculpted ergonomic handle, finger ribs & hanging loop
  const tangRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.013 * S, 0.064 * S, 0.003 * S, 2, 2.4));
  const tangR = makeMesh('opener_tang_r', tangRGeo, matSteel);
  tangR.position.set(-L.handleHalfSepX * 0.92, L.lowerPlateY + 0.002 * S, L.handleStartZ + 0.020 * S);
  animGroup.add(tangR);
  tangRGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.3));
  const bolsterR = makeMesh('opener_bolster_r', bolsterGeo, matBrass);
  bolsterR.position.set(-L.handleHalfSepX, L.gripCenterY, L.handleStartZ + 0.002 * S);
  animGroup.add(bolsterR);

  const handleStations = [
    { t: 0.0,  profile: 'circle', scaleX: 0.015 * S, scaleY: 0.012 * S },
    { t: 0.16, profile: 'circle', scaleX: 0.021 * S, scaleY: 0.015 * S },
    { t: 0.55, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.016 * S },
    { t: 0.88, profile: 'circle', scaleX: 0.019 * S, scaleY: 0.014 * S },
    { t: 1.0,  profile: 'circle', scaleX: 0.013 * S, scaleY: 0.010 * S }
  ];
  const handlePathR = [
    [-L.handleHalfSepX, L.gripCenterY, L.handleStartZ],
    [-L.handleHalfSepX - 0.006 * S, L.gripCenterY, L.handleStartZ - L.hLen * 0.35],
    [-L.handleHalfSepX - 0.014 * S, L.gripCenterY, L.handleStartZ - L.hLen * 0.70],
    [-L.handleHalfSepX - 0.018 * S, L.gripCenterY, L.handleEndZ]
  ];
  const handleRGeo = makeLoftSurface(handlePathR, handleStations, {
    tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const handleRMesh = markNamedPart(makeMesh('opener_handle_r', handleRGeo, matGrip));
  animGroup.add(handleRMesh);
  handleRGeo.dispose();

  const ribGeo = makeRoundedBox(0.044 * S, 0.008 * S, 0.010 * S, 0.003 * S, 2, 2.4);
  for (const [idx, frac] of [0.28, 0.42, 0.56].entries()) {
    const zPos = L.handleStartZ - L.hLen * frac;
    const xPos = -L.handleHalfSepX - 0.018 * S * frac;
    const rib = makeMesh(`opener_grip_rib_r_${idx + 1}`, ribGeo, matDarkSteel);
    rib.position.set(xPos, L.gripCenterY + 0.015 * S, zPos);
    animGroup.add(rib);
  }

  const loopPtsR = [
    [-L.handleHalfSepX - 0.012 * S, L.gripCenterY, L.handleEndZ + 0.012 * S],
    [-L.handleHalfSepX - 0.008 * S, L.gripCenterY, L.handleEndZ - 0.022 * S],
    [-L.handleHalfSepX - 0.018 * S, L.gripCenterY, L.handleEndZ - 0.032 * S],
    [-L.handleHalfSepX - 0.028 * S, L.gripCenterY, L.handleEndZ - 0.022 * S],
    [-L.handleHalfSepX - 0.024 * S, L.gripCenterY, L.handleEndZ + 0.012 * S]
  ];
  const hangLoopRGeo = makeTaperedTube(loopPtsR, 0.0045 * S, 16, 8);
  const hangLoopR = makeMesh('opener_hang_loop_r', hangLoopRGeo, matSteel);
  animGroup.add(hangLoopR);
  hangLoopRGeo.dispose();

  // Handle brand emblem decal (top unobstructed surface)
  const matBadgeDecal = makeCanvasDecal('mat_opener_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP-CUT', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('opener_handle_badge', handleRMesh, matBadgeDecal, [0.028 * S, 0.072 * S], {
    face: '+y',
    offsetUV: [0, 0.035 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Movable Clamping Lever Assembly (Zeroed Rest Pose via lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.headCenterY, L.hingeZ], {
    role: 'jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -openAmount * 0.52, 0] });

  const upperPlateLocalY = L.upperPlateY - L.headCenterY;
  const upperPlatePts = [
    [-0.022 * S, -0.056 * S],
    [0.034 * S, -0.068 * S],
    [0.048 * S, -0.032 * S],
    [0.048 * S, 0.044 * S],
    [0.032 * S, 0.064 * S],
    [-0.006 * S, 0.036 * S],
    [-0.024 * S, -0.004 * S]
  ];
  const upperPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperPlatePts, L.plateThick, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const upperPlateMesh = markNamedPart(makeMesh('opener_upper_plate', upperPlateGeo, matSteel));
  upperPlateMesh.position.set(0, upperPlateLocalY, 0);
  leverOffset.add(upperPlateMesh);
  upperPlateGeo.dispose();

  // Rotary cutting wheel & axle rivet
  const cutterWheelGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rCutterWheel * 0.65, -0.004 * S], [L.rCutterWheel, 0],
    [L.rCutterWheel * 0.65, 0.004 * S], [0, 0.004 * S]
  ], 20);
  const cutterWheelMesh = markNamedPart(makeMesh('opener_cutting_wheel', cutterWheelGeo, matDarkSteel));
  cutterWheelMesh.position.set(L.cutterX, upperPlateLocalY - L.plateThick * 0.5 - 0.006 * S, L.gearZ - L.hingeZ);
  leverOffset.add(cutterWheelMesh);
  cutterWheelGeo.dispose();

  const cutterAxleGeo = makeLatheProfile([
    [0, -0.014 * S], [0.008 * S, -0.014 * S], [0.007 * S, 0.008 * S],
    [0.010 * S, 0.011 * S], [0.008 * S, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const cutterAxleMesh = makeMesh('opener_cutter_axle', cutterAxleGeo, matBrass);
  cutterAxleMesh.position.set(L.cutterX, upperPlateLocalY, L.gearZ - L.hingeZ);
  leverOffset.add(cutterAxleMesh);
  cutterAxleGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.044 * S, 0.004 * S, 2, 2.4));
  const cutterGuard = makeMesh('opener_cutter_guard', guardGeo, matSteel);
  cutterGuard.position.set(L.cutterX + 0.022 * S, upperPlateLocalY - 0.004 * S, L.gearZ - L.hingeZ);
  leverOffset.add(cutterGuard);
  guardGeo.dispose();

  // Night-luminous alignment indicator pip in brass bezel on upper cutter plate
  const pipBezelGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.005 * S], [0.007 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const pipBezel = makeMesh('opener_pip_bezel', pipBezelGeo, matBrass);
  pipBezel.position.set(L.cutterX * 0.55, upperPlateLocalY + L.plateThick * 0.5 - 0.001 * S, 0.016 * S);
  leverOffset.add(pipBezel);
  pipBezelGeo.dispose();

  const pipGeo = makeLatheProfile([
    [0, 0], [0.0062 * S, 0], [0.006 * S, 0.0045 * S], [0.003 * S, 0.0072 * S], [0, 0.008 * S]
  ], 14);
  const pipMesh = markNamedPart(makeMesh('opener_align_pip', pipGeo, matPip, false));
  pipMesh.position.set(L.cutterX * 0.55, upperPlateLocalY + L.plateThick * 0.5 + 0.002 * S, 0.016 * S);
  leverOffset.add(pipMesh);
  pipGeo.dispose();

  // Left handle tang, bolster, sculpted grip, ribs & tail loop (local to leverOffset)
  const tangLGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.013 * S, 0.064 * S, 0.003 * S, 2, 2.4));
  const tangL = makeMesh('opener_tang_l', tangLGeo, matSteel);
  tangL.position.set(L.handleHalfSepX * 0.92, upperPlateLocalY - 0.002 * S, (L.handleStartZ - L.hingeZ) + 0.020 * S);
  leverOffset.add(tangL);
  tangLGeo.dispose();

  const bolsterL = makeMesh('opener_bolster_l', bolsterGeo, matBrass);
  bolsterL.position.set(L.handleHalfSepX, 0, (L.handleStartZ - L.hingeZ) + 0.002 * S);
  leverOffset.add(bolsterL);
  bolsterGeo.dispose();

  const handleStartLocalZ = L.handleStartZ - L.hingeZ;
  const handleEndLocalZ = L.handleEndZ - L.hingeZ;
  const handlePathL = [
    [L.handleHalfSepX, 0, handleStartLocalZ],
    [L.handleHalfSepX + 0.006 * S, 0, handleStartLocalZ - L.hLen * 0.35],
    [L.handleHalfSepX + 0.014 * S, 0, handleStartLocalZ - L.hLen * 0.70],
    [L.handleHalfSepX + 0.018 * S, 0, handleEndLocalZ]
  ];
  const handleLGeo = makeLoftSurface(handlePathL, handleStations, {
    tubularSeg: 16, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const handleLMesh = markNamedPart(makeMesh('opener_handle_l', handleLGeo, matGrip));
  leverOffset.add(handleLMesh);
  handleLGeo.dispose();

  for (const [idx, frac] of [0.28, 0.42, 0.56].entries()) {
    const zPos = handleStartLocalZ - L.hLen * frac;
    const xPos = L.handleHalfSepX + 0.018 * S * frac;
    const rib = makeMesh(`opener_grip_rib_l_${idx + 1}`, ribGeo, matDarkSteel);
    rib.position.set(xPos, 0.015 * S, zPos);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  const loopPtsL = [
    [L.handleHalfSepX + 0.012 * S, 0, handleEndLocalZ + 0.012 * S],
    [L.handleHalfSepX + 0.008 * S, 0, handleEndLocalZ - 0.022 * S],
    [L.handleHalfSepX + 0.018 * S, 0, handleEndLocalZ - 0.032 * S],
    [L.handleHalfSepX + 0.028 * S, 0, handleEndLocalZ - 0.022 * S],
    [L.handleHalfSepX + 0.024 * S, 0, handleEndLocalZ + 0.012 * S]
  ];
  const hangLoopLGeo = makeTaperedTube(loopPtsL, 0.0045 * S, 16, 8);
  const hangLoopL = makeMesh('opener_hang_loop_l', hangLoopLGeo, matSteel);
  leverOffset.add(hangLoopL);
  hangLoopLGeo.dispose();

  // 3. Rotary Turning Crank Assembly (Centered on drive axle, zero wobble)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.driveX, L.crankBaseY, L.gearZ], {
    role: 'crank_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [0, 0, 0] });

  const stemH = L.crankTopY - L.crankBaseY;
  const stemGeo = makeLatheProfile([
    [0, -0.028 * S], [0.0075 * S, -0.028 * S], [0.0075 * S, 0.004 * S],
    [0.013 * S, 0.006 * S], [0.012 * S, 0.014 * S], [0.009 * S, 0.018 * S],
    [0.009 * S, stemH], [0, stemH]
  ], 16);
  const crankStemMesh = markNamedPart(makeMesh('opener_crank_stem', stemGeo, matSteel));
  crankOffset.add(crankStemMesh);
  stemGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, stemH - 0.016 * S], [0.016 * S, stemH - 0.016 * S], [0.018 * S, stemH - 0.006 * S],
    [0.017 * S, stemH + 0.008 * S], [0.013 * S, stemH + 0.012 * S], [0, stemH + 0.012 * S]
  ], 18);
  const crankHubMesh = markNamedPart(makeMesh('opener_crank_hub', hubGeo, matKnob));
  crankOffset.add(crankHubMesh);
  hubGeo.dispose();

  const crankScrewGeo = makeLatheProfile([
    [0, stemH + 0.010 * S], [0.0075 * S, stemH + 0.010 * S],
    [0.0065 * S, stemH + 0.015 * S], [0, stemH + 0.016 * S]
  ], 14);
  const crankScrewMesh = makeMesh('opener_crank_screw', crankScrewGeo, matBrass);
  crankOffset.add(crankScrewMesh);
  crankScrewGeo.dispose();

  if (knobStyle === 'butterfly') {
    const wingPts = [
      [0.010 * S, -0.014 * S],
      [0.056 * S, -0.024 * S],
      [0.068 * S, -0.006 * S],
      [0.066 * S, 0.016 * S],
      [0.048 * S, 0.024 * S],
      [0.010 * S, 0.014 * S]
    ];
    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.014 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }));
    const padGeo = makeRoundedBox(0.030 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.3);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const wing = markNamedPart(makeMesh(`opener_crank_wing_${side}`, wingGeo, matKnob));
      wing.position.set(0, stemH - 0.002 * S, 0);
      if (sx < 0) wing.rotation.y = Math.PI;
      crankOffset.add(wing);

      const pad = makeMesh(`opener_crank_pad_${side}`, padGeo, matGrip);
      pad.position.set(sx * 0.044 * S, stemH - 0.002 * S, 0);
      crankOffset.add(pad);
    }
    wingGeo.dispose();
    padGeo.dispose();
  } else if (knobStyle === 't_bar') {
    const barGeo = makeRoundedBox(0.118 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.4);
    const barMesh = markNamedPart(makeMesh('opener_crank_tbar', barGeo, matKnob));
    barMesh.position.set(0, stemH + 0.002 * S, 0);
    crankOffset.add(barMesh);
    barGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -0.008 * S], [0.012 * S, -0.008 * S], [0.013 * S, 0.002 * S],
      [0.009 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`opener_tbar_cap_${side}`, capGeo, matBrass);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * 0.060 * S, stemH + 0.002 * S, 0);
      crankOffset.add(cap);
    }
    capGeo.dispose();
  } else {
    const wheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, 0.056 * S, 0.046 * S, 0.52),
      0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }
    ));
    const wheelMesh = markNamedPart(makeMesh('opener_crank_wheel', wheelGeo, matKnob));
    wheelMesh.position.set(0, stemH - 0.001 * S, 0);
    crankOffset.add(wheelMesh);
    wheelGeo.dispose();

    const gripRingGeo = makeLatheProfile([
      [0.022 * S, -0.011 * S], [0.040 * S, -0.011 * S],
      [0.040 * S, 0.011 * S], [0.022 * S, 0.011 * S], [0.022 * S, -0.011 * S]
    ], 20);
    const gripRing = makeMesh('opener_crank_ring', gripRingGeo, matGrip);
    gripRing.position.set(0, stemH - 0.001 * S, 0);
    crankOffset.add(gripRing);
    gripRingGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.lowerPlateY - 0.006 * S, L.gearZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', crankOffset, [0, stemH + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.handleHalfSepX - 0.018 * S, L.gripCenterY, L.handleEndZ - 0.032 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_opener_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_opener_lever',
    type: 'box',
    parentNode: leverPivot,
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