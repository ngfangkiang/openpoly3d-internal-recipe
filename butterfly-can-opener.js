// Asset: butterfly_can_opener | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Mechanical butterfly-wing manual can opener with articulated scissor jaw lever,
// 12-tooth traction drive gear, beveled cutting wheel, and optional magnetic lid lifter.

export const meta = {
  id: 'butterfly_can_opener',
  name: 'Butterfly Can Opener',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactable_mechanism', 'kitchen_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'kitchen', 'utensil', 'can_opener', 'butterfly', 'mechanical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Jaw clamping zone between the traction gear and cutting wheel',
    top_stack: 'Top center of the butterfly crank hub for indicator or small prop attachment',
    slot_1: 'Rear hanging eyelet for camp rack or pegboard hook mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'camp_crimson',
      options: ['camp_crimson', 'heritage_teal', 'obsidian_pro']
    },
    openerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.32,
      max: 0.50,
      step: 0.02
    },
    gripStyle: {
      type: 'select',
      group: 'structure',
      default: 'cushioned_rubber',
      options: ['cushioned_rubber', 'wood_inlay', 'vintage_steel']
    },
    hasMagneticLifter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Camp Crimson Opener',
      values: {
        colorway: 'camp_crimson',
        openerLength: 0.40,
        gripStyle: 'cushioned_rubber',
        hasMagneticLifter: true,
        openAmount: 0.15,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Vintage Steel',
      values: {
        colorway: 'obsidian_pro',
        openerLength: 0.32,
        gripStyle: 'vintage_steel',
        hasMagneticLifter: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Duty Diner Teal',
      values: {
        colorway: 'heritage_teal',
        openerLength: 0.50,
        gripStyle: 'cushioned_rubber',
        hasMagneticLifter: true,
        openAmount: 0.65,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Camp Tactical',
      values: {
        colorway: 'obsidian_pro',
        openerLength: 0.42,
        gripStyle: 'cushioned_rubber',
        hasMagneticLifter: true,
        openAmount: 0.45,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Artisan Wood Inlay Open',
      values: {
        colorway: 'heritage_teal',
        openerLength: 0.44,
        gripStyle: 'wood_inlay',
        hasMagneticLifter: false,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'camp_tin_can',
    'enamel_camp_mug',
    'folding_pocket_knife',
    'portable_camp_stove'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['camp_crimson', 'heritage_teal', 'obsidian_pro'], 'camp_crimson');
  const openerLength = clamp(options.openerLength, 0.32, 0.50, 0.40);
  const gripStyle = pick(options.gripStyle, ['cushioned_rubber', 'wood_inlay', 'vintage_steel'], 'cushioned_rubber');
  const hasMagneticLifter = options.hasMagneticLifter !== undefined ? Boolean(options.hasMagneticLifter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    openerLength,
    gripStyle,
    hasMagneticLifter,
    openAmount,
    nightMode,
    scale: scaleVal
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
    camp_crimson: {
      grip: '#C93B4B',
      trimDark: '#2E343D',
      steel: '#C2CCD6',
      gear: '#3E4652',
      brass: '#D4A24C',
      wood: '#8D5B34',
      accent: '#FF9E2C'
    },
    heritage_teal: {
      grip: '#2F8A8C',
      trimDark: '#28333B',
      steel: '#CFD8E2',
      gear: '#38414C',
      brass: '#DFB154',
      wood: '#9C6B3F',
      accent: '#00E5FF'
    },
    obsidian_pro: {
      grip: '#343A44',
      trimDark: '#1F242B',
      steel: '#AAB5C0',
      gear: '#2B313A',
      brass: '#C87E4E',
      wood: '#6E4726',
      accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.camp_crimson;

  const S = scaleVal;
  const totalLen = openerLength * S;
  const handleLen = totalLen * 0.64;
  const headLen = totalLen * 0.36;
  const gripThick = 0.036 * S;
  const handleY = gripThick * 0.5;
  const plateThick = 0.009 * S;
  const pivotZ = totalLen * 0.16;
  const gearX = 0.017 * S;
  const gearZ = pivotZ + headLen * 0.36;
  const cutterX = -0.023 * S;
  const cutterZ = pivotZ + headLen * 0.36;
  const rGearOuter = 0.023 * S;
  const rGearInner = 0.017 * S;
  const rCutter = 0.019 * S;
  const rSpindle = 0.0085 * S;
  const rRivet = 0.013 * S;
  const rHub = 0.016 * S;
  const rEyelet = 0.011 * S;
  const rMagnet = 0.014 * S;
  const crankBaseY = handleY + 0.048 * S;
  const crankHubH = 0.024 * S;
  const wingSpan = 0.064 * S;
  const rearSpreadX = 0.034 * S;
  const primaryY = handleY - plateThick * 0.62;
  const leverY = handleY + plateThick * 0.62;

  const L = strictLayout({
    S,
    totalLen,
    handleLen,
    headLen,
    gripThick,
    handleY,
    plateThick,
    pivotZ,
    gearX,
    gearZ,
    cutterX,
    cutterZ,
    rGearOuter,
    rGearInner,
    rCutter,
    rSpindle,
    rRivet,
    rHub,
    rEyelet,
    rMagnet,
    crankBaseY,
    crankHubH,
    wingSpan,
    rearSpreadX,
    primaryY,
    leverY
  });

  const matSteel = makeMat('mat_opener_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matGear = makeMat('mat_opener_gear', 'metal_hardware', {
    color: pal.gear,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.85,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_opener_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_opener_grip', 'primary_surface', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrimDark = makeMat('mat_opener_trim_dark', 'secondary_trim', {
    color: pal.trimDark,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matWood = makeMat('mat_opener_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matIndicator = makeMat('mat_opener_indicator', 'emissive_core', {
    color: pal.accent,
    roughness: 0.14,
    metalness: 0.18,
    emissive: pal.accent,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.accent,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.accent,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.camp_crimson;
    if (matByName.mat_opener_steel) matByName.mat_opener_steel.color.set(p.steel);
    if (matByName.mat_opener_gear) matByName.mat_opener_gear.color.set(p.gear);
    if (matByName.mat_opener_brass) matByName.mat_opener_brass.color.set(p.brass);
    if (matByName.mat_opener_grip) matByName.mat_opener_grip.color.set(p.grip);
    if (matByName.mat_opener_trim_dark) matByName.mat_opener_trim_dark.color.set(p.trimDark);
    if (matByName.mat_opener_wood) matByName.mat_opener_wood.color.set(p.wood);
    if (matByName.mat_opener_indicator) {
      matByName.mat_opener_indicator.color.set(p.accent);
      setDayEmissive(matByName.mat_opener_indicator, p.accent, 0.16);
      setNightEmissive(matByName.mat_opener_indicator, p.accent, 1.35);
    }
  });

  // ---- Primary Fixed Arm (Crosses from +X Jaw Head to -X Rear Handle) ----
  const primaryPts = [
    [-L.rearSpreadX - 0.011 * S, -L.handleLen],
    [-L.rearSpreadX + 0.011 * S, -L.handleLen],
    [-0.008 * S, -0.020 * S],
    [0.018 * S, 0.005 * S],
    [0.042 * S, L.headLen * 0.34],
    [0.036 * S, L.headLen * 0.78],
    [0.018 * S, L.headLen * 0.94],
    [0.004 * S, L.headLen * 0.80],
    [0.008 * S, L.headLen * 0.66],
    [-0.008 * S, L.headLen * 0.68],
    [-0.018 * S, L.headLen * 0.28],
    [-0.022 * S, -0.010 * S]
  ];
  const primaryPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    primaryPts,
    L.plateThick,
    0.0022 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const primaryArmPlate = markNamedPart(makeMesh('primary_arm_plate', primaryPlateGeo, matSteel));
  primaryArmPlate.rotation.x = Math.PI * 0.5;
  primaryArmPlate.position.set(0, L.primaryY, L.pivotZ);
  animGroup.add(primaryArmPlate);
  primaryPlateGeo.dispose();

  // Reinforced jaw boss housing around gear spindle
  const jawBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.044 * S,
    L.plateThick * 1.65,
    0.056 * S,
    0.006 * S,
    2,
    2.4
  ));
  const jawBoss = markNamedPart(makeMesh('primary_jaw_collar', jawBossGeo, matSteel));
  jawBoss.position.set(L.gearX + 0.004 * S, L.primaryY + 0.003 * S, L.gearZ);
  animGroup.add(jawBoss);
  jawBossGeo.dispose();

  // Stamped spec decal on top face of jaw housing
  const matSpecDecal = makeCanvasDecal('mat_opener_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP NO.7', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STEEL CUT', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('jaw_spec_decal', jawBoss, matSpecDecal, [0.032 * S, 0.022 * S], {
    face: '+y',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Bottle-opener pry lip accent at front nose
  const pryLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.018 * S,
    0.007 * S,
    0.014 * S,
    0.002 * S,
    1,
    2.4
  ));
  const pryLip = makeMesh('bottle_opener_lip', pryLipGeo, matGear);
  pryLip.position.set(0.012 * S, L.primaryY, L.pivotZ + L.headLen * 0.84);
  animGroup.add(pryLip);
  pryLipGeo.dispose();

  // ---- Fulcrum Thrust Washer & Domed Rivets ----
  const washerGeo = makeLatheProfile([
    [0, -0.0012 * S],
    [L.rRivet * 1.25, -0.0012 * S],
    [L.rRivet * 1.25, 0.0012 * S],
    [0, 0.0012 * S]
  ], 18);
  const fulcrumWasher = makeMesh('fulcrum_washer', washerGeo, matBrass);
  fulcrumWasher.position.set(0, L.handleY, L.pivotZ);
  animGroup.add(fulcrumWasher);
  washerGeo.dispose();

  const rivetProfile = [
    [0, 0],
    [L.rRivet * 1.12, 0],
    [L.rRivet * 1.12, 0.003 * S],
    [L.rRivet * 0.86, 0.0075 * S],
    [L.rRivet * 0.38, 0.0095 * S],
    [0, 0.010 * S]
  ];
  const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile(rivetProfile, 18));
  const rivetTop = markNamedPart(makeMesh('fulcrum_rivet_top', rivetGeo, matBrass));
  rivetTop.position.set(0, L.leverY + L.plateThick * 0.48, L.pivotZ);
  animGroup.add(rivetTop);

  const rivetBot = makeMesh('fulcrum_rivet_bot', rivetGeo, matBrass);
  rivetBot.rotation.x = Math.PI;
  rivetBot.position.set(0, L.primaryY - L.plateThick * 0.48, L.pivotZ);
  animGroup.add(rivetBot);
  rivetGeo.dispose();

  // ---- Drive Traction Gear, Spindle & Iconic Butterfly Wing Crank ----
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.primaryY - L.plateThick * 0.65, L.gearZ], {
    role: 'traction_drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const gearOffset = makeOffsetGroup(gearPivot, 'gear_spin_offset', { rot: [0, openAmount * Math.PI * 0.75, 0] });

  const cogPts = makeCogPoints(12, L.rGearOuter, L.rGearInner, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    cogPts,
    0.011 * S,
    0.0018 * S,
    { axis: 'z', bevelSegments: 2 }
  ));
  const driveGear = markNamedPart(makeMesh('drive_traction_gear', cogGeo, matGear));
  driveGear.rotation.x = Math.PI * 0.5;
  gearOffset.add(driveGear);
  cogGeo.dispose();

  const gearRetainerGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rSpindle * 1.25, -0.004 * S],
    [L.rSpindle * 1.15, 0.002 * S],
    [0, 0.002 * S]
  ], 16);
  const gearRetainer = makeMesh('drive_gear_retainer', gearRetainerGeo, matBrass);
  gearRetainer.position.set(0, -0.0055 * S, 0);
  gearOffset.add(gearRetainer);
  gearRetainerGeo.dispose();

  // Stepped brass bushing collar around spindle on top of primary jaw
  const bushingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.95, 0],
    [L.rSpindle * 1.95, 0.007 * S],
    [L.rSpindle * 1.55, 0.012 * S],
    [L.rSpindle * 1.55, 0.018 * S],
    [0, 0.018 * S]
  ], 18));
  const spindleBushing = markNamedPart(makeMesh('spindle_bushing', bushingGeo, matBrass));
  spindleBushing.position.set(L.gearX, L.primaryY + L.plateThick * 0.45, L.gearZ);
  animGroup.add(spindleBushing);
  bushingGeo.dispose();

  // Drive spindle shaft bridging gear to butterfly crank
  const spindleH = L.crankBaseY - L.primaryY + 0.012 * S;
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle, 0],
    [L.rSpindle, spindleH],
    [0, spindleH]
  ], 16);
  const driveSpindle = makeMesh('drive_spindle_shaft', spindleGeo, matSteel);
  driveSpindle.position.set(L.gearX, L.primaryY - 0.006 * S, L.gearZ);
  animGroup.add(driveSpindle);
  spindleGeo.dispose();

  // Butterfly Crank Pivot (Zeroed Rest Pose; preview spin sunk into offset)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [L.gearX, L.crankBaseY, L.gearZ], {
    role: 'butterfly_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', {
    rot: [0, openAmount * Math.PI * 0.75, 0]
  });

  // Central chamfered crank hub
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.004 * S],
    [L.rHub * 0.86, -0.004 * S],
    [L.rHub, 0.002 * S],
    [L.rHub, L.crankHubH - 0.004 * S],
    [L.rHub * 0.88, L.crankHubH],
    [0, L.crankHubH]
  ], 20));
  const crankHub = markNamedPart(makeMesh('butterfly_crank_hub', hubGeo, matSteel));
  crankOffset.add(crankHub);
  hubGeo.dispose();

  // Emissive alignment ring collar around crank hub (high-contrast affordance)
  const ringGeo = new THREE.TorusGeometry(L.rHub * 0.96, 0.0028 * S, 8, 20);
  const crankIndicator = makeMesh('crank_indicator_ring', ringGeo, matIndicator, false);
  crankIndicator.rotation.x = Math.PI * 0.5;
  crankIndicator.position.set(0, L.crankHubH * 0.45, 0);
  crankOffset.add(crankIndicator);
  ringGeo.dispose();

  // Circular brand medallion decal on flat top of butterfly crank hub
  const matHubMedallion = makeCanvasDecal('mat_crank_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURN', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('crank_hub_medallion', crankHub, matHubMedallion, [L.rHub * 1.55, L.rHub * 1.55], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: crankOffset
  });

  // Symmetrical Butterfly Wing Paddles (L / R)
  const wingPts = [
    [0, -0.007 * S],
    [L.wingSpan * 0.36, -0.011 * S],
    [L.wingSpan * 0.78, -0.008 * S],
    [L.wingSpan, 0.006 * S],
    [L.wingSpan * 0.94, 0.028 * S],
    [L.wingSpan * 0.62, 0.036 * S],
    [L.wingSpan * 0.24, 0.022 * S],
    [0, 0.016 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    wingPts,
    0.011 * S,
    0.0028 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const wingGripPadGeo = makeRoundedBox(L.wingSpan * 0.48, 0.022 * S, 0.0145 * S, 0.004 * S, 2, 2.3);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wing = markNamedPart(makeMesh(`butterfly_wing_${tag}`, wingGeo, matSteel));
    wing.position.set(sx * (L.rHub * 0.68), 0.005 * S, 0);
    if (sx < 0) wing.rotation.y = Math.PI;
    crankOffset.add(wing);

    const pad = makeMesh(`butterfly_wing_pad_${tag}`, wingGripPadGeo, matGrip);
    pad.position.set(sx * (L.rHub * 0.68 + L.wingSpan * 0.56), 0.017 * S, 0);
    crankOffset.add(pad);
  }
  wingGeo.dispose();
  wingGripPadGeo.dispose();

  // ---- Optional Magnetic Lid Lifter (Structure Toggle) ----
  if (hasMagneticLifter) {
    const lifterArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.010 * S,
      0.007 * S,
      0.068 * S,
      0.002 * S,
      1,
      2.4
    ));
    const lifterArm = markNamedPart(makeMesh('magnetic_lifter_arm', lifterArmGeo, matSteel));
    lifterArm.position.set(L.gearX + 0.029 * S, L.primaryY + 0.008 * S, L.gearZ + 0.016 * S);
    lifterArm.rotation.y = -0.14;
    animGroup.add(lifterArm);
    lifterArmGeo.dispose();

    const magnetCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rMagnet * 1.15, 0],
      [L.rMagnet * 1.15, 0.010 * S],
      [L.rMagnet * 0.96, 0.013 * S],
      [0, 0.013 * S]
    ], 18));
    const magnetCup = markNamedPart(makeMesh('magnetic_lifter_cup', magnetCupGeo, matBrass));
    magnetCup.position.set(L.gearX + 0.025 * S, L.primaryY + 0.003 * S, L.gearZ + 0.048 * S);
    animGroup.add(magnetCup);
    magnetCupGeo.dispose();

    const magnetPuckGeo = makeLatheProfile([
      [0, 0],
      [L.rMagnet * 0.85, 0],
      [L.rMagnet * 0.85, 0.005 * S],
      [0, 0.005 * S]
    ], 16);
    const magnetPuck = makeMesh('magnetic_lifter_puck', magnetPuckGeo, matGrip);
    magnetPuck.position.set(L.gearX + 0.025 * S, L.primaryY + 0.014 * S, L.gearZ + 0.048 * S);
    animGroup.add(magnetPuck);
    magnetPuckGeo.dispose();

    const lifterRivet = makeMesh('magnetic_lifter_rivet', new THREE.SphereGeometry(0.0045 * S, 8, 6), matBrass);
    lifterRivet.position.set(L.gearX + 0.032 * S, L.primaryY + 0.013 * S, L.gearZ - 0.008 * S);
    animGroup.add(lifterRivet);
  }

  // ---- Secondary Hinged Lever Arm & Cutting Wheel (lever_pivot) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.pivotZ], {
    role: 'jaw_lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-36, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', {
    rot: [0, -openAmount * 0.56, 0]
  });

  // Secondary lever plate crosses from -X Cutting Jaw to +X Rear Handle
  const leverPts = [
    [L.rearSpreadX - 0.011 * S, -L.handleLen],
    [L.rearSpreadX + 0.011 * S, -L.handleLen],
    [0.022 * S, -0.012 * S],
    [0.014 * S, 0.020 * S],
    [-0.006 * S, L.headLen * 0.58],
    [-0.036 * S, L.headLen * 0.58],
    [-0.040 * S, L.headLen * 0.24],
    [-0.018 * S, -0.008 * S],
    [0.008 * S, -0.022 * S]
  ];
  const leverPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    leverPts,
    L.plateThick,
    0.0022 * S,
    { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const leverArmPlate = markNamedPart(makeMesh('lever_arm_plate', leverPlateGeo, matSteel));
  leverArmPlate.rotation.x = Math.PI * 0.5;
  leverOffset.add(leverArmPlate);
  leverPlateGeo.dispose();

  // Angled Cutting Wheel Bracket & Razor Disc (meshes cleanly beside traction gear)
  const cutterLocalZ = L.cutterZ - L.pivotZ;
  const cutterCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.018 * S,
    0.024 * S,
    0.028 * S,
    0.004 * S,
    1,
    2.4
  ));
  const cutterCarrier = makeMesh('cutter_wheel_carrier', cutterCarrierGeo, matSteel);
  cutterCarrier.position.set(L.cutterX - 0.006 * S, -0.005 * S, cutterLocalZ);
  leverOffset.add(cutterCarrier);
  cutterCarrierGeo.dispose();

  const cutterWheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.0038 * S],
    [L.rCutter * 0.62, -0.0038 * S],
    [L.rCutter, -0.0006 * S],
    [L.rCutter, 0.0006 * S],
    [L.rCutter * 0.62, 0.0038 * S],
    [0, 0.0038 * S]
  ], 24));
  const cutterWheel = markNamedPart(makeMesh('cutting_wheel_disc', cutterWheelGeo, matGear));
  cutterWheel.position.set(L.cutterX + 0.005 * S, -0.010 * S, cutterLocalZ);
  cutterWheel.rotation.z = 0.26;
  leverOffset.add(cutterWheel);
  cutterWheelGeo.dispose();

  const cutterCapGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0],
    [0.0068 * S, 0.005 * S],
    [0, 0.0055 * S]
  ], 14);
  const cutterCap = makeMesh('cutter_axle_cap', cutterCapGeo, matBrass);
  cutterCap.position.set(L.cutterX - 0.006 * S, 0.0065 * S, cutterLocalZ);
  leverOffset.add(cutterCap);
  cutterCapGeo.dispose();

  // Jaw alignment stop lug with subtle night indicator pip
  const stopLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.009 * S, 0.016 * S, 0.002 * S, 1, 2.4));
  const stopLug = makeMesh('lever_stop_lug', stopLugGeo, matTrimDark);
  stopLug.position.set(-0.022 * S, 0.007 * S, 0.020 * S);
  leverOffset.add(stopLug);
  stopLugGeo.dispose();

  const lockPip = makeMesh('lever_lock_pip', new THREE.SphereGeometry(0.0038 * S, 8, 6), matIndicator, false);
  lockPip.position.set(-0.022 * S, 0.012 * S, 0.020 * S);
  leverOffset.add(lockPip);

  // ---- Helper Builder for Ergonomic Handle Grips (Primary & Lever Arms) ----
  const buildHandleAssembly = (prefix, parentNode, sideSign, yOffsetLocal, zStart, zEnd) => {
    const grp = makeGroup(`${prefix}_handle_group`);
    const midZ = (zStart + zEnd) * 0.5;
    const gripSpan = Math.abs(zEnd - zStart);
    const dx = sideSign * (L.rearSpreadX - 0.012 * S);
    const yawAngle = Math.atan2(dx, -gripSpan);

    grp.position.set(sideSign * (L.rearSpreadX * 0.68), yOffsetLocal, midZ);
    grp.rotation.y = yawAngle;
    parentNode.add(grp);

    if (gripStyle === 'cushioned_rubber') {
      const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.028 * S,
        L.gripThick,
        gripSpan,
        0.009 * S,
        2,
        2.3,
        0.92
      ));
      const sleeve = markNamedPart(makeMesh(`${prefix}_rubber_sleeve`, sleeveGeo, matGrip));
      grp.add(sleeve);
      sleeveGeo.dispose();

      const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.031 * S,
        L.gripThick * 0.94,
        0.018 * S,
        0.005 * S,
        2,
        2.4
      ));
      const bolsterFront = makeMesh(`${prefix}_bolster_front`, bolsterGeo, matTrimDark);
      bolsterFront.position.set(0, 0, gripSpan * 0.45);
      grp.add(bolsterFront);

      const bolsterRear = makeMesh(`${prefix}_bolster_rear`, bolsterGeo, matTrimDark);
      bolsterRear.position.set(0, 0, -gripSpan * 0.45);
      grp.add(bolsterRear);
      bolsterGeo.dispose();

      const ribGeo = makeRoundedBox(0.0305 * S, L.gripThick * 0.88, 0.008 * S, 0.0025 * S, 1, 2.3);
      for (let ri = 0; ri < 4; ri++) {
        const rz = -gripSpan * 0.24 + ri * (gripSpan * 0.16);
        const rib = makeMesh(`${prefix}_grip_rib_${ri + 1}`, ribGeo, matTrimDark);
        rib.position.set(0, 0, rz);
        grp.add(rib);
      }
      ribGeo.dispose();
    } else if (gripStyle === 'wood_inlay') {
      const scaleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.026 * S,
        L.gripThick * 0.96,
        gripSpan * 0.94,
        0.007 * S,
        2,
        2.4
      ));
      const woodScale = markNamedPart(makeMesh(`${prefix}_wood_scale`, scaleGeo, matWood));
      grp.add(woodScale);
      scaleGeo.dispose();

      const pinGeo = makeLatheProfile([
        [0, -L.gripThick * 0.50],
        [0.0042 * S, -L.gripThick * 0.50],
        [0.0042 * S, L.gripThick * 0.50],
        [0, L.gripThick * 0.50]
      ], 12);
      for (const [pi, pz] of [[1, -gripSpan * 0.30], [2, 0], [3, gripSpan * 0.30]]) {
        const pin = makeMesh(`${prefix}_brass_pin_${pi}`, pinGeo, matBrass);
        pin.position.set(0, 0, pz);
        grp.add(pin);
      }
      pinGeo.dispose();
    } else {
      // vintage_steel: fluted all-metal handle with raised center spine & curled edge flanges
      const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.015 * S,
        L.gripThick * 0.72,
        gripSpan * 0.92,
        0.004 * S,
        2,
        2.5
      ));
      const spine = markNamedPart(makeMesh(`${prefix}_steel_spine`, spineGeo, matSteel));
      grp.add(spine);
      spineGeo.dispose();

      const flangeGeo = makeRoundedBox(0.024 * S, 0.006 * S, gripSpan * 0.88, 0.002 * S, 1, 2.4);
      const flangeTop = makeMesh(`${prefix}_steel_flange_top`, flangeGeo, matSteel);
      flangeTop.position.set(0, L.gripThick * 0.32, 0);
      grp.add(flangeTop);
      const flangeBot = makeMesh(`${prefix}_steel_flange_bot`, flangeGeo, matSteel);
      flangeBot.position.set(0, -L.gripThick * 0.32, 0);
      grp.add(flangeBot);
      flangeGeo.dispose();
    }

    // Rear hanging eyelet loop on handle tail
    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.0036 * S, 8, 16);
    const eyelet = makeMesh(`${prefix}_hang_eyelet`, eyeletGeo, matBrass);
    eyelet.rotation.x = Math.PI * 0.5;
    eyelet.position.set(0, 0, -gripSpan * 0.52 - L.rEyelet * 0.45);
    grp.add(eyelet);
    eyeletGeo.dispose();
  };

  buildHandleAssembly(
    'primary',
    animGroup,
    -1,
    L.handleY,
    L.pivotZ - 0.042 * S,
    L.pivotZ - L.handleLen
  );
  buildHandleAssembly(
    'lever',
    leverOffset,
    1,
    L.handleY - L.leverY,
    -0.042 * S,
    -L.handleLen
  );

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [0, L.handleY, L.gearZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', crankOffset, [0, L.crankHubH + 0.004 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rearSpreadX, L.handleY, L.pivotZ - L.handleLen - L.rEyelet], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_opener_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lever_arm',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
  });
  addAutoCollider(crankOffset, {
    name: 'col_butterfly_crank',
    type: 'box',
    parentNode: crankOffset,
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