// Asset: mech_toe_pad | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Heavy-duty articulated mech toe pad with hollow hydraulic damper bay, hinged armored cowling,
// coupled telescoping piston, rear ankle clevis yoke, and optional side stabilizer claws.

export const meta = {
  id: 'mech_toe_pad',
  name: 'Heavy Mech Toe Pad',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'mechanical_component', 'customizable_colorway'],
  sceneTags: ['mech', 'mecha', 'toe_pad', 'hydraulic', 'industrial', 'sci_fi', 'salvage', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hydraulic damper service bay for energy cells or diagnostic modules',
    top_stack: 'Top flat armor deck of the hinged toe cowling for stacking small tools or beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'titan_slate',
      options: ['titan_slate', 'hazard_ochre', 'arctic_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasStabilizerClaws: {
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
      label: 'Titan Slate Toe Pad',
      values: { colorway: 'titan_slate', accentColor: '', padWidth: 0.78, hasStabilizerClaws: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Scout Foot Pad',
      values: { colorway: 'arctic_vanguard', accentColor: '', padWidth: 0.64, hasStabilizerClaws: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Siege Pad (Open)',
      values: { colorway: 'hazard_ochre', accentColor: '', padWidth: 0.96, hasStabilizerClaws: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Service Bay',
      values: { colorway: 'titan_slate', accentColor: '#00E5FF', padWidth: 0.80, hasStabilizerClaws: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Hazard Pad',
      values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', padWidth: 0.88, hasStabilizerClaws: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'mech_ankle_actuator',
    'hydraulic_knee_joint',
    'mech_armor_pauldron',
    'industrial_power_cell'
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
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['titan_slate', 'hazard_ochre', 'arctic_vanguard'], 'titan_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.64, 0.96, 0.78);
  const hasStabilizerClaws = options.hasStabilizerClaws !== undefined ? Boolean(options.hasStabilizerClaws) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, padWidth, hasStabilizerClaws, openAmount, nightMode, scale: scaleVal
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
    titan_slate: {
      armor: '#4B5666',
      trim: '#B8C4D0',
      frame: '#2F3540',
      rubber: '#23262C',
      brass: '#D4A24C',
      glow: '#00E5FF'
    },
    hazard_ochre: {
      armor: '#D68B28',
      trim: '#3A414A',
      frame: '#292E36',
      rubber: '#202328',
      brass: '#E2B44F',
      glow: '#FF9E2C'
    },
    arctic_vanguard: {
      armor: '#D8E1EA',
      trim: '#465870',
      frame: '#343D4A',
      rubber: '#252A32',
      brass: '#C99A49',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.titan_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const treadH = 0.032 * S;
  const solePlateH = 0.058 * S;
  const soleH = treadH + solePlateH;
  const soleW = padWidth * S;
  const soleD = 1.04 * S;

  const chassisW = soleW - 0.072 * S;
  const chassisH = 0.175 * S;
  const chassisD = 0.76 * S;
  const chassisZ = 0.02 * S;

  const lidHingeY = soleH + chassisH + 0.008 * S;
  const lidHingeZ = chassisZ - chassisD * 0.5;
  const hoodLen = chassisD + 0.14 * S;
  const hoodH = 0.185 * S;
  const hoodW = chassisW + 0.024 * S;

  const rPin = 0.044 * S;
  const rGauge = 0.058 * S;
  const rDamper = 0.068 * S;
  const rCoil = 0.088 * S;
  const rBolt = 0.014 * S;
  const rHose = 0.015 * S;

  const L = strictLayout({
    S,
    treadH,
    solePlateH,
    soleH,
    soleW,
    soleD,
    chassisW,
    chassisH,
    chassisD,
    chassisZ,
    lidHingeY,
    lidHingeZ,
    hoodLen,
    hoodH,
    hoodW,
    rPin,
    rGauge,
    rDamper,
    rCoil,
    rBolt,
    rHose,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matArmor = makeMat('mat_toe_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.36,
    metalness: 0.42,
    hdrMetalness: 0.76,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_toe_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matFrame = makeMat('mat_toe_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.46,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_toe_chrome', 'metal_hardware', {
    color: '#D5DEE8',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matBrass = makeMat('mat_toe_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_toe_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_toe_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.titan_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_toe_armor) matByName.mat_toe_armor.color.set(p.armor);
    if (matByName.mat_toe_trim) matByName.mat_toe_trim.color.set(p.trim);
    if (matByName.mat_toe_frame) matByName.mat_toe_frame.color.set(p.frame);
    if (matByName.mat_toe_rubber) matByName.mat_toe_rubber.color.set(p.rubber);
    if (matByName.mat_toe_brass) matByName.mat_toe_brass.color.set(p.brass);
    if (matByName.mat_toe_glow) {
      matByName.mat_toe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_toe_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_toe_glow, gHex, 1.55);
    }
  });

  // 1. Primary: Vulcanized Rubber Tread Sole & Ground Cleats (y = 0 -> soleH)
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.soleW * 0.92, L.treadH, 0.19 * S, 0.010 * S, 2, 2.5));
  for (const [idx, tz] of [[-0.34 * S], [0.02 * S], [0.36 * S]].entries()) {
    const lug = makeMesh(`toe_tread_lug_${idx + 1}`, treadGeo, matRubber);
    lug.position.set(0, L.treadH * 0.5, tz[0]);
    animGroup.add(lug);
  }
  treadGeo.dispose();

  const solePts = [
    [-L.soleW * 0.44, -L.soleD * 0.48],
    [L.soleW * 0.44, -L.soleD * 0.48],
    [L.soleW * 0.50, -L.soleD * 0.08],
    [L.soleW * 0.46, L.soleD * 0.34],
    [L.soleW * 0.34, L.soleD * 0.50],
    [-L.soleW * 0.34, L.soleD * 0.50],
    [-L.soleW * 0.46, L.soleD * 0.34],
    [-L.soleW * 0.50, -L.soleD * 0.08]
  ];
  const soleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(solePts, L.solePlateH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  }));
  const soleMesh = markNamedPart(makeMesh('toe_rubber_sole', soleGeo, matRubber));
  soleMesh.position.set(0, L.treadH + L.solePlateH * 0.5, 0);
  animGroup.add(soleMesh);
  soleGeo.dispose();

  // 2. Primary: Hollow Forged Steel Sub-Frame Chassis (upward-opening hydraulic service bay)
  const chassisGeo = makeRecessedPanel(L.chassisW, L.chassisH, L.chassisD, 0.068 * S, L.chassisH * 0.72, 0.016 * S, {
    upAxis: '+y'
  });
  const chassisMesh = markNamedPart(makeMesh('toe_chassis_frame', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.soleH + L.chassisH * 0.5, L.chassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 3. Secondary: Rear Ankle-Mount Clevis Yoke & Pivot Pin (-Z detail for back_34 & top_down)
  const clevisPts = [
    [-0.17 * S, 0],
    [0.04 * S, 0],
    [0.04 * S, 0.155 * S],
    [-0.08 * S, 0.160 * S],
    [-0.17 * S, 0.115 * S]
  ];
  const clevisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clevisPts, 0.056 * S, 0.010 * S, {
    axis: 'x',
    cornerRadius: 0.016 * S,
    bevelSegments: 2
  }));
  const clevisX = L.chassisW * 0.28;
  const clevisZ = L.lidHingeZ - 0.012 * S;
  for (const sgn of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`toe_ankle_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matTrim));
    ear.position.set(sgn * clevisX, L.soleH - 0.008 * S, clevisZ);
    animGroup.add(ear);
  }
  clevisGeo.dispose();

  const pinLen = clevisX * 2 + 0.11 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [L.rPin, -pinLen * 0.5],
    [L.rPin, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 14);
  pinGeo.rotateZ(Math.PI * 0.5);
  const pinMesh = markNamedPart(makeMesh('toe_ankle_pin', pinGeo, matChrome));
  pinMesh.position.set(0, L.soleH + 0.095 * S, clevisZ - 0.095 * S);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 1.18, 0],
    [L.rPin * 1.18, 0.018 * S],
    [L.rPin * 0.85, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`toe_ankle_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (pinLen * 0.5 - 0.004 * S), L.soleH + 0.095 * S, clevisZ - 0.095 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(clevisX * 1.32, 0.088 * S, 0.085 * S, 0.014 * S, 2, 2.5));
  const manifold = markNamedPart(makeMesh('toe_rear_manifold', manifoldGeo, matFrame));
  manifold.position.set(0, L.soleH + 0.052 * S, clevisZ - 0.036 * S);
  animGroup.add(manifold);
  manifoldGeo.dispose();

  for (const sgn of [-1, 1]) {
    const hosePts = [
      [sgn * clevisX * 0.38, L.soleH + 0.062 * S, clevisZ - 0.065 * S],
      [sgn * (clevisX + 0.075 * S), L.soleH + 0.055 * S, clevisZ - 0.045 * S],
      [sgn * (L.chassisW * 0.44), L.soleH + 0.068 * S, L.lidHingeZ + 0.05 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 10, 8, { capEnds: true });
    animGroup.add(makeMesh(`toe_rear_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matRubber));
    hoseGeo.dispose();
  }

  // 4. Secondary: Internal Hydraulic Shock-Absorber Core (inside hollow bay)
  const bayFloorY = L.soleH + L.chassisH * 0.28;
  const damperCylGeo = makeLatheProfile([
    [0, 0],
    [L.rDamper, 0],
    [L.rDamper, 0.095 * S],
    [L.rDamper * 0.82, 0.110 * S],
    [0, 0.110 * S]
  ], 14);
  const damperCyl = markNamedPart(makeMesh('toe_damper_cyl', damperCylGeo, matTrim));
  damperCyl.position.set(0, bayFloorY - 0.008 * S, L.chassisZ - 0.10 * S);
  animGroup.add(damperCyl);
  damperCylGeo.dispose();

  const damperRodGeo = makeLatheProfile([
    [0, 0],
    [L.rDamper * 0.48, 0],
    [L.rDamper * 0.48, 0.055 * S],
    [0, 0.055 * S]
  ], 12);
  const damperRod = makeMesh('toe_damper_rod', damperRodGeo, matChrome);
  damperRod.position.set(0, bayFloorY + 0.090 * S, L.chassisZ - 0.10 * S);
  animGroup.add(damperRod);
  damperRodGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.013 * S, 8, 16);
  coilGeo.rotateX(Math.PI * 0.5);
  for (let i = 0; i < 3; i++) {
    const coil = makeMesh(`toe_shock_coil_${i + 1}`, coilGeo, matBrass);
    coil.position.set(0, bayFloorY + 0.022 * S + i * 0.032 * S, L.chassisZ - 0.10 * S);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const coreCellGeo = makeRoundedBox(0.14 * S, 0.062 * S, 0.12 * S, 0.016 * S, 2, 2.4);
  const coreCell = markNamedPart(makeMesh('toe_pressure_core', coreCellGeo, matGlow, false));
  coreCell.position.set(0, bayFloorY + 0.030 * S, L.chassisZ + 0.18 * S);
  animGroup.add(coreCell);
  coreCellGeo.dispose();

  // 5. Primary: Hinged Armored Upper Toe Cowling (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hoodPts = [
    [0, 0],
    [L.hoodLen, 0],
    [L.hoodLen, 0.068 * S],
    [L.hoodLen * 0.64, L.hoodH],
    [L.hoodLen * 0.14, L.hoodH],
    [0, 0.095 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.hoodW, 0.016 * S, {
    axis: 'x',
    cornerRadius: 0.022 * S,
    bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('toe_armor_hood', hoodGeo, matArmor));
  hoodMesh.position.set(0, 0, 0);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const cheekPts = [
    [L.hoodLen * 0.08, 0.010 * S],
    [L.hoodLen * 0.88, 0.010 * S],
    [L.hoodLen * 0.62, L.hoodH * 0.72],
    [L.hoodLen * 0.16, L.hoodH * 0.72]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.024 * S, 0.008 * S, {
    axis: 'x',
    cornerRadius: 0.014 * S,
    bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`toe_cheek_plate_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sgn * (L.hoodW * 0.5 + 0.006 * S), 0, 0);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.78, 0.072 * S, 0.072 * S, 0.014 * S, 2, L.smoothness));
  const noseBumper = markNamedPart(makeMesh('toe_nose_bumper', noseGeo, matFrame));
  noseBumper.position.set(0, 0.034 * S, L.hoodLen + 0.018 * S);
  lidOffset.add(noseBumper);
  noseGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const latchMesh = markNamedPart(makeMesh('toe_front_latch', latchGeo, matBrass));
  latchMesh.position.set(0, -0.016 * S, L.hoodLen + 0.044 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.014 * S],
    [L.rBolt * 0.72, 0.020 * S],
    [0, 0.020 * S]
  ], 6);
  for (const [bi, bx, bz] of [
    [1, -L.hoodW * 0.36, L.hoodLen * 0.22],
    [2, L.hoodW * 0.36, L.hoodLen * 0.22],
    [3, -L.hoodW * 0.36, L.hoodLen * 0.56],
    [4, L.hoodW * 0.36, L.hoodLen * 0.56]
  ]) {
    const bolt = makeMesh(`toe_hood_bolt_${bi}`, boltGeo, matTrim);
    bolt.position.set(bx, L.hoodH - 0.004 * S, bz);
    lidOffset.add(bolt);
  }
  boltGeo.dispose();

  // Coupled telescoping hydraulic hood strut (animGroup bay -> lidOffset underside)
  buildTelescopingPiston(
    'hood_strut_piston',
    animGroup,
    [0, bayFloorY + 0.018 * S, L.chassisZ + 0.055 * S],
    lidOffset,
    [0, 0.042 * S, L.hoodLen * 0.44],
    [0.022 * S, 0.013 * S],
    { cylinder: matFrame, rod: matChrome },
    { embed: 0.012 * S, maxStrokeRatio: 2.4 }
  );

  // 6. Tertiary: Side Status Beacons, Asymmetric Pressure Gauge (-X) & Tow Shackle (+X)
  const beaconHsgGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const beaconLensGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.072 * S, 0.005 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const hsg = makeMesh(`toe_beacon_housing_${sgn > 0 ? 'l' : 'r'}`, beaconHsgGeo, matFrame);
    hsg.position.set(sgn * (L.chassisW * 0.5 + 0.008 * S), L.soleH + L.chassisH * 0.62, L.chassisZ + 0.19 * S);
    animGroup.add(hsg);

    const lens = makeMesh(`toe_beacon_lens_${sgn > 0 ? 'l' : 'r'}`, beaconLensGeo, matGlow, false);
    lens.position.set(sgn * (L.chassisW * 0.5 + 0.022 * S), L.soleH + L.chassisH * 0.62, L.chassisZ + 0.19 * S);
    animGroup.add(lens);
  }
  beaconHsgGeo.dispose();
  beaconLensGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.026 * S],
    [L.rGauge * 0.92, 0.034 * S],
    [0, 0.034 * S]
  ], 16);
  const gaugeBezel = markNamedPart(makeMesh('toe_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = Math.PI * 0.5;
  gaugeBezel.position.set(-L.chassisW * 0.5 + 0.008 * S, L.soleH + L.chassisH * 0.50, L.chassisZ - 0.14 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);
  shackleGeo.rotateY(Math.PI * 0.5);
  const shackleMesh = markNamedPart(makeMesh('toe_tow_shackle', shackleGeo, matTrim));
  shackleMesh.position.set(L.chassisW * 0.5 + 0.016 * S, L.soleH + L.chassisH * 0.48, L.chassisZ - 0.14 * S);
  animGroup.add(shackleMesh);
  shackleGeo.dispose();

  // 7. Structure Knob: Toggleable Side Outrigger Stabilizer Claws
  if (hasStabilizerClaws) {
    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.095 * S, 0.18 * S, 0.012 * S, 2, 2.5));
    const clawPts = [
      [0, 0.012 * S],
      [0.14 * S, 0.012 * S],
      [0.16 * S, 0.068 * S],
      [0.05 * S, 0.115 * S],
      [-0.02 * S, 0.095 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.11 * S, 0.010 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 1
    }));
    const clawPadGeo = makeRoundedBox(0.12 * S, 0.026 * S, 0.12 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mount = makeMesh(`toe_claw_mount_${tag}`, mountGeo, matFrame);
      mount.position.set(sgn * (L.chassisW * 0.5 + 0.020 * S), L.soleH + 0.058 * S, L.chassisZ - 0.01 * S);
      animGroup.add(mount);

      const claw = markNamedPart(makeMesh(`toe_claw_${tag}`, clawGeo, matArmor));
      if (sgn < 0) claw.rotation.y = Math.PI;
      claw.position.set(sgn * (L.chassisW * 0.5 + 0.036 * S), 0.010 * S, L.chassisZ - 0.01 * S);
      animGroup.add(claw);

      const cPad = makeMesh(`toe_claw_pad_${tag}`, clawPadGeo, matRubber);
      cPad.position.set(sgn * (L.chassisW * 0.5 + 0.125 * S), 0.013 * S, L.chassisZ - 0.01 * S);
      animGroup.add(cPad);

      makeStrutBetween(
        `toe_claw_strut_${tag}`,
        [sgn * (L.chassisW * 0.5 - 0.008 * S), L.soleH + L.chassisH * 0.78, L.chassisZ - 0.01 * S],
        [sgn * (L.chassisW * 0.5 + 0.120 * S), 0.075 * S, L.chassisZ - 0.01 * S],
        [0.016 * S, 0.013 * S],
        matChrome,
        { embed: 0.012 * S, parent: animGroup }
      );
    }
    mountGeo.dispose();
    clawGeo.dispose();
    clawPadGeo.dispose();
  }

  // 8. Surface Decals: Top Cowling Tactical Stencil & Side Circular Pressure Gauge
  const matStencil = makeCanvasDecal('mat_toe_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 12);
      ctx2d.lineTo(x + 22, 12);
      ctx2d.lineTo(x + 8, 42);
      ctx2d.lineTo(x - 14, 42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TP-09 HEAVY', w * 0.5, h * 0.68, w - 56);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });

  mountSurfaceDecal('toe_top_stencil', hoodMesh, matStencil, [L.hoodW * 0.56, L.hoodLen * 0.28], {
    face: '+y',
    offsetUV: [0, L.hoodLen * 0.11],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const matGaugeDial = makeCanvasDecal('mat_toe_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#141922';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.18,
    metalness: 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15
  });

  mountSurfaceDecal('toe_gauge_dial', gaugeBezel, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.065 * S, L.chassisZ + 0.08 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH, L.hoodLen * 0.38], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_mech_toe_pad_main',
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