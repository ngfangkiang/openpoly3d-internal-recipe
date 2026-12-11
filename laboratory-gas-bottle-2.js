// Asset: laboratory_gas_bottle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pressurized stylized lab gas cylinder with dual-stage brass regulator, twin circular gauges,
// articulated shutoff lever & valve handwheel, optional safety cage, and braided delivery hose.

export const meta = {
  id: 'laboratory_gas_bottle',
  name: 'Laboratory Gas Bottle',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'interactive_valve', 'gas_supply', 'customizable_colorway'],
  sceneTags: ['laboratory', 'science', 'gas_cylinder', 'pressure_tank', 'clinical', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Regulator brass outlet barb for gas hose or emitter VFX attachment',
    top_stack: 'Top valve crown or safety collar anchor for status signifiers or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_nitrogen',
      options: ['clinical_nitrogen', 'oxygen_medical', 'cryo_argon', 'hazard_acetylene']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasSafetyCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeliveryHose: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Nitrogen Tank',
      values: {
        colorway: 'clinical_nitrogen', accentColor: '', tankHeight: 1.20,
        hasSafetyCage: true, hasDeliveryHose: true, openAmount: 0.0, nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Medical O2 Bottle',
      values: {
        colorway: 'oxygen_medical', accentColor: '', tankHeight: 0.85,
        hasSafetyCage: false, hasDeliveryHose: false, openAmount: 0.0, nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Cryo Argon Cylinder',
      values: {
        colorway: 'cryo_argon', accentColor: '', tankHeight: 1.50,
        hasSafetyCage: true, hasDeliveryHose: true, openAmount: 0.8, nightMode: false
      }
    },
    night_or_state: {
      label: 'Active Cryo Night Supply',
      values: {
        colorway: 'cryo_argon', accentColor: '#00E5FF', tankHeight: 1.25,
        hasSafetyCage: true, hasDeliveryHose: false, openAmount: 0.5, nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Valve Acetylene Tank',
      values: {
        colorway: 'hazard_acetylene', accentColor: '#FF9E2C', tankHeight: 1.05,
        hasSafetyCage: false, hasDeliveryHose: true, openAmount: 0.3, nightMode: false
      }
    }
  },
  relatedAssets: [
    'lab_fume_hood_station',
    'laboratory_glass_beaker_set',
    'cryogenic_sample_dewar',
    'wall_mounted_gas_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['clinical_nitrogen', 'oxygen_medical', 'cryo_argon', 'hazard_acetylene'],
    'clinical_nitrogen'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.85, 1.55, 1.20);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const hasDeliveryHose = options.hasDeliveryHose !== undefined ? Boolean(options.hasDeliveryHose) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasSafetyCage, hasDeliveryHose, openAmount, nightMode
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
    clinical_nitrogen: {
      tank: '#2F6FD6', shoulder: '#D9E4F0', accent: '#C93B4B',
      brass: '#D4A24C', iron: '#3A414A', rubber: '#2B3038', led: '#00E5FF'
    },
    oxygen_medical: {
      tank: '#EEF5FB', shoulder: '#3B8C5A', accent: '#2E8B57',
      brass: '#D4A24C', iron: '#4B5563', rubber: '#2F3640', led: '#3FB950'
    },
    cryo_argon: {
      tank: '#2E5E54', shoulder: '#94B8B0', accent: '#E07A2F',
      brass: '#C99A49', iron: '#353C45', rubber: '#262B33', led: '#00E5FF'
    },
    hazard_acetylene: {
      tank: '#8C3338', shoulder: '#E6B84C', accent: '#F29F05',
      brass: '#D4A24C', iron: '#383E47', rubber: '#2A2D34', led: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_nitrogen;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = clamp(tankHeight / 1.20, 0.78, 1.18, 1.0);
  const rTank = 0.142 * S;
  const rNeck = 0.038 * S;
  const footH = 0.058 * S;
  const bodyCylTopY = tankHeight * 0.68;
  const shoulderTopY = tankHeight * 0.81;
  const neckTopY = tankHeight * 0.865;
  const valveTopY = neckTopY + 0.088 * S;
  const wheelY = valveTopY + 0.036 * S;
  const rWheel = 0.056 * S;
  const regY = neckTopY + 0.050 * S;
  const regZ = rNeck + 0.074 * S;
  const rReg = 0.034 * S;
  const rGauge = 0.036 * S;
  const rGaugeFace = 0.029 * S;
  const gaugeDepth = 0.024 * S;
  const bandY = tankHeight * 0.36;
  const rCage = rTank * 0.72;
  const cageTopY = wheelY + 0.042 * S;
  const rHose = 0.012 * S;
  const outletX = 0.068 * S;

  const L = strictLayout({
    S, tankHeight, rTank, rNeck, footH, bodyCylTopY, shoulderTopY, neckTopY,
    valveTopY, wheelY, rWheel, regY, regZ, rReg, rGauge, rGaugeFace, gaugeDepth,
    bandY, rCage, cageTopY, rHose, outletX, hasSafetyCage, hasDeliveryHose
  });

  const matTank = makeMat('mat_gas_tank', 'primary_surface', {
    color: pal.tank,
    roughness: 0.42,
    metalness: 0.16,
    hdrMetalness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matShoulder = makeMat('mat_gas_shoulder', 'secondary_trim', {
    color: pal.shoulder,
    roughness: 0.40,
    metalness: 0.14,
    hdrMetalness: 0.28
  });
  const matBrass = makeMat('mat_gas_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_gas_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_gas_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matAccent = makeMat('mat_gas_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.46,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_gas_glass', 'glass_clear', {
    color: '#D6F0FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_gas_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_nitrogen;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_gas_tank) matByName.mat_gas_tank.color.set(p.tank);
    if (matByName.mat_gas_shoulder) matByName.mat_gas_shoulder.color.set(p.shoulder);
    if (matByName.mat_gas_brass) matByName.mat_gas_brass.color.set(p.brass);
    if (matByName.mat_gas_iron) matByName.mat_gas_iron.color.set(p.iron);
    if (matByName.mat_gas_rubber) matByName.mat_gas_rubber.color.set(p.rubber);
    if (matByName.mat_gas_accent) matByName.mat_gas_accent.color.set(aHex);
    if (matByName.mat_gas_led) {
      matByName.mat_gas_led.color.set(lHex);
      setDayEmissive(matByName.mat_gas_led, lHex, 0.20);
      setNightEmissive(matByName.mat_gas_led, lHex, 1.35);
    }
  });

  // 1. Primary Pressurized Cylinder Shell (watertight ogive lathe)
  const ogiveH = L.shoulderTopY - L.bodyCylTopY;
  const tankProfile = [
    [0, 0],
    [L.rTank * 0.90, 0],
    [L.rTank * 0.97, 0.016 * L.S],
    [L.rTank, 0.045 * L.S],
    [L.rTank, L.bodyCylTopY],
    [L.rTank * 0.96, L.bodyCylTopY + ogiveH * 0.28],
    [L.rTank * 0.84, L.bodyCylTopY + ogiveH * 0.56],
    [L.rTank * 0.62, L.bodyCylTopY + ogiveH * 0.80],
    [L.rNeck * 1.18, L.shoulderTopY],
    [L.rNeck * 1.18, L.shoulderTopY + 0.014 * L.S],
    [L.rNeck, L.shoulderTopY + 0.018 * L.S],
    [L.rNeck, L.neckTopY],
    [0, L.neckTopY]
  ];
  const tankGeo = makeLatheProfile(tankProfile, 24, null, 38);
  const tankMesh = markNamedPart(makeMesh('tank_body', tankGeo, matTank));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Color-coded upper shoulder identification band
  const shoulderBandGeo = makeLatheProfile([
    [L.rTank + 0.005 * L.S, L.bodyCylTopY - 0.048 * L.S],
    [L.rTank + 0.007 * L.S, L.bodyCylTopY - 0.042 * L.S],
    [L.rTank + 0.007 * L.S, L.bodyCylTopY + 0.004 * L.S],
    [L.rTank * 0.965 + 0.006 * L.S, L.bodyCylTopY + ogiveH * 0.26],
    [L.rTank * 0.955, L.bodyCylTopY + ogiveH * 0.26],
    [L.rTank - 0.004 * L.S, L.bodyCylTopY - 0.048 * L.S]
  ], 24, null, 32);
  const shoulderBand = markNamedPart(makeMesh('tank_shoulder_band', shoulderBandGeo, matShoulder));
  animGroup.add(shoulderBand);
  shoulderBandGeo.dispose();

  // Heavy rubber base boot & 4 tactile floor bumper lugs
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rTank + 0.014 * L.S, 0],
    [L.rTank + 0.016 * L.S, L.footH * 0.45],
    [L.rTank + 0.010 * L.S, L.footH],
    [L.rTank - 0.006 * L.S, L.footH],
    [0, L.footH * 0.65]
  ], 20, null, 30);
  const bootMesh = markNamedPart(makeMesh('tank_foot_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const lugGeo = makeRoundedBox(0.036 * L.S, L.footH * 0.78, 0.022 * L.S, 0.006 * L.S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const lug = makeMesh(`tank_boot_lug_${i + 1}`, lugGeo, matIron);
    lug.position.set(Math.sin(ang) * (L.rTank + 0.012 * L.S), L.footH * 0.44, Math.cos(ang) * (L.rTank + 0.012 * L.S));
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // Mid-height restraint strap with rear anchor D-ring & front tension clamp
  const bandH = 0.042 * L.S;
  const bandGeo = makeLatheProfile([
    [L.rTank - 0.004 * L.S, L.bandY - bandH * 0.5],
    [L.rTank + 0.011 * L.S, L.bandY - bandH * 0.5],
    [L.rTank + 0.013 * L.S, L.bandY],
    [L.rTank + 0.011 * L.S, L.bandY + bandH * 0.5],
    [L.rTank - 0.004 * L.S, L.bandY + bandH * 0.5]
  ], 24, null, 28);
  const bandMesh = markNamedPart(makeMesh('tank_restraint_band', bandGeo, matIron));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * L.S, bandH * 1.12, 0.032 * L.S, 0.006 * L.S, 1, 2.6));
  const frontClamp = makeMesh('tank_band_clamp_front', clampGeo, matIron);
  frontClamp.position.set(0, L.bandY, L.rTank + 0.016 * L.S);
  animGroup.add(frontClamp);
  clampGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * L.S, 8, 6);
  for (const [rIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const bolt = makeMesh(`tank_clamp_bolt_${rIdx + 1}`, rivetGeo, matBrass);
    bolt.position.set(sx[0] * 0.016 * L.S, L.bandY, L.rTank + 0.032 * L.S);
    animGroup.add(bolt);
  }
  rivetGeo.dispose();

  const rearMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * L.S, bandH * 1.05, 0.026 * L.S, 0.006 * L.S, 1, 2.5));
  const rearMount = makeMesh('tank_rear_anchor_block', rearMountGeo, matIron);
  rearMount.position.set(0, L.bandY, -(L.rTank + 0.014 * L.S));
  animGroup.add(rearMount);
  rearMountGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.022 * L.S, 0.0055 * L.S, 8, 14);
  const rearRing = makeMesh('tank_rear_d_ring', rearRingGeo, matBrass);
  rearRing.rotation.x = Math.PI * 0.5;
  rearRing.position.set(0, L.bandY - 0.008 * L.S, -(L.rTank + 0.032 * L.S));
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 2. Brass Neck Valve Assembly & Top Rotary Handwheel
  const valveBodyGeo = makeLatheProfile([
    [0, L.neckTopY - 0.018 * L.S],
    [L.rNeck * 0.88, L.neckTopY - 0.018 * L.S],
    [L.rNeck * 0.96, L.neckTopY + 0.010 * L.S],
    [L.rNeck * 0.72, L.neckTopY + 0.022 * L.S],
    [L.rNeck * 0.78, L.neckTopY + 0.068 * L.S],
    [L.rNeck * 0.52, L.valveTopY],
    [L.rNeck * 0.34, L.valveTopY + 0.032 * L.S],
    [0, L.valveTopY + 0.032 * L.S]
  ], 14, null, 28);
  const valveBody = markNamedPart(makeMesh('valve_body', valveBodyGeo, matBrass));
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_handwheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const wheelOffset = makeOffsetGroup(wheelPivot, 'valve_wheel_offset', { rot: [0, openAmount * Math.PI * 1.5, 0] });

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * L.S, 10, 18);
  const wheelRim = makeMesh('valve_wheel_rim', wheelRimGeo, matAccent);
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelOffset.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.014 * L.S],
    [0.018 * L.S, -0.014 * L.S],
    [0.018 * L.S, 0.012 * L.S],
    [0.012 * L.S, 0.018 * L.S],
    [0, 0.018 * L.S]
  ], 12, null, 28);
  const wheelHub = makeMesh('valve_wheel_hub', wheelHubGeo, matBrass);
  wheelOffset.add(wheelHub);
  wheelHubGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    makeStrutBetween(
      `valve_wheel_spoke_${i + 1}`,
      [0, 0, 0],
      [Math.cos(a) * L.rWheel, 0, Math.sin(a) * L.rWheel],
      0.0065 * L.S,
      matAccent,
      { embed: 0.008 * L.S, radialSeg: 8, parent: wheelOffset }
    );
  }

  // 3. Dual-Stage Brass Regulator Manifold (+Z) & Articulated Shutoff Lever
  makeStrutBetween(
    'regulator_inlet_stem',
    [0, L.regY, 0],
    [0, L.regY, L.regZ],
    [0.014 * L.S, 0.016 * L.S],
    matBrass,
    { embed: 0.012 * L.S, radialSeg: 10, parent: animGroup }
  );

  const regBodyGeo = makeLatheProfile([
    [0, -0.032 * L.S],
    [L.rReg * 0.92, -0.032 * L.S],
    [L.rReg, -0.016 * L.S],
    [L.rReg, 0.018 * L.S],
    [L.rReg * 0.78, 0.036 * L.S],
    [L.rReg * 0.42, 0.044 * L.S],
    [0, 0.044 * L.S]
  ], 16, null, 30);
  const regBody = markNamedPart(makeMesh('regulator_body', regBodyGeo, matBrass));
  regBody.rotation.x = Math.PI * 0.5;
  regBody.position.set(0, L.regY, L.regZ);
  animGroup.add(regBody);
  regBodyGeo.dispose();

  const tKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * L.S, 0.016 * L.S, 0.018 * L.S, 0.005 * L.S, 1, 2.6));
  const tKnob = makeMesh('regulator_pressure_knob', tKnobGeo, matIron);
  tKnob.position.set(0, L.regY, L.regZ + 0.052 * L.S);
  animGroup.add(tKnob);
  tKnobGeo.dispose();

  makeStrutBetween(
    'regulator_knob_shaft',
    [0, L.regY, L.regZ + 0.025 * L.S],
    [0, L.regY, L.regZ + 0.052 * L.S],
    0.007 * L.S,
    matBrass,
    { embed: 0.008 * L.S, radialSeg: 8, parent: animGroup }
  );

  // Brass side gas outlet nozzle (+X)
  makeStrutBetween(
    'regulator_outlet_nozzle',
    [0, L.regY, L.regZ],
    [L.outletX, L.regY, L.regZ],
    [0.011 * L.S, 0.0085 * L.S],
    matBrass,
    { embed: 0.010 * L.S, radialSeg: 10, parent: animGroup }
  );

  // Quarter-turn shutoff lever on -X side of regulator (mandatory hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.046 * L.S, L.regY, L.regZ], {
    role: 'shutoff_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * (Math.PI * 0.5), 0, 0] });

  makeStrutBetween(
    'lever_spindle',
    [0.024 * L.S, 0, 0],
    [-0.008 * L.S, 0, 0],
    0.008 * L.S,
    matBrass,
    { embed: 0.008 * L.S, radialSeg: 8, parent: leverOffset }
  );
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * L.S, 0.018 * L.S, 0.072 * L.S, 0.004 * L.S, 1, 2.5));
  const leverArm = makeMesh('shutoff_lever_handle', leverArmGeo, matAccent);
  leverArm.position.set(-0.008 * L.S, 0, 0.030 * L.S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // 4. Twin Circular Pressure Gauges (High & Low Stage) with 256px Dial Decals
  const makeGaugeDialDecal = (decalName, unitText, needleAngleDeg, zoneSplit) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    // Colored pressure arc (green -> amber -> red)
    ctx2d.lineWidth = 14;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * (0.78 + zoneSplit));
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E6A23C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * (0.78 + zoneSplit), Math.PI * 1.92);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.92, Math.PI * 2.22);
    ctx2d.stroke();

    // Tick marks
    ctx2d.strokeStyle = '#1E2530';
    ctx2d.lineWidth = 4;
    for (let t = 0; t <= 10; t++) {
      const a = Math.PI * 0.78 + (t / 10) * Math.PI * 1.44;
      const r0 = t % 2 === 0 ? rad * 0.62 : rad * 0.70;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E2530';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(unitText, cx, cy + rad * 0.56, rad * 1.1);

    // Needle
    const na = (needleAngleDeg * Math.PI) / 180;
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(na) * rad * 0.16, cy - Math.sin(na) * rad * 0.16);
    ctx2d.lineTo(cx + Math.cos(na) * rad * 0.72, cy + Math.sin(na) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2B3038';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05 });

  const matDialHigh = makeGaugeDialDecal('mat_gauge_dial_high', 'BAR', -40 + openAmount * 65, 0.72);
  const matDialLow = makeGaugeDialDecal('mat_gauge_dial_low', 'PSI', -115 + openAmount * 95, 0.88);

  const gaugeCaseGeo = makeLatheProfile([
    [0, -L.gaugeDepth * 0.5],
    [L.rGauge * 0.94, -L.gaugeDepth * 0.5],
    [L.rGauge, -L.gaugeDepth * 0.30],
    [L.rGauge, L.gaugeDepth * 0.36],
    [L.rGaugeFace * 1.04, L.gaugeDepth * 0.5],
    [0, L.gaugeDepth * 0.5]
  ], 18, null, 28);
  const gaugeLensGeo = makeLatheProfile([
    [0, 0],
    [L.rGaugeFace * 0.98, 0],
    [L.rGaugeFace * 0.92, 0.005 * L.S],
    [0, 0.006 * L.S]
  ], 16, null, 24);

  const gaugeConfigs = [
    { name: 'gauge_high', gx: -0.044 * L.S, gy: L.regY + 0.068 * L.S, gz: L.regZ + 0.008 * L.S, dial: matDialHigh },
    { name: 'gauge_low', gx: 0.044 * L.S, gy: L.regY + 0.068 * L.S, gz: L.regZ + 0.008 * L.S, dial: matDialLow }
  ];
  for (const gc of gaugeConfigs) {
    makeStrutBetween(
      `${gc.name}_riser`,
      [gc.gx * 0.35, L.regY + 0.014 * L.S, L.regZ],
      [gc.gx, gc.gy - L.rGauge * 0.75, gc.gz],
      0.0075 * L.S,
      matBrass,
      { embed: 0.010 * L.S, radialSeg: 8, parent: animGroup }
    );
    const gMesh = markNamedPart(makeMesh(gc.name, gaugeCaseGeo, matBrass));
    gMesh.rotation.x = Math.PI * 0.5;
    gMesh.position.set(gc.gx, gc.gy, gc.gz);
    animGroup.add(gMesh);

    mountSurfaceDecal(`${gc.name}_face`, gMesh, gc.dial, [L.rGaugeFace * 1.80, L.rGaugeFace * 1.80], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.003 * L.S,
      parent: animGroup
    });

    const lens = makeMesh(`${gc.name}_lens`, gaugeLensGeo, matGlass, false);
    lens.rotation.x = Math.PI * 0.5;
    lens.position.set(gc.gx, gc.gy, gc.gz + L.gaugeDepth * 0.5 + 0.004 * L.S);
    animGroup.add(lens);
  }
  gaugeCaseGeo.dispose();
  gaugeLensGeo.dispose();

  // Localized LED Pressure Status Indicator on Regulator Collar
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * L.S, 0.024 * L.S, 0.024 * L.S, 0.005 * L.S, 1, 2.5));
  const ledHousing = markNamedPart(makeMesh('status_led_housing', ledHousingGeo, matIron));
  ledHousing.position.set(0, L.regY - 0.038 * L.S, L.regZ + 0.010 * L.S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0095 * L.S, 0)));
  const ledCore = markNamedPart(makeMesh('status_led_core', ledCoreGeo, matLed, false));
  ledCore.position.set(0, L.regY - 0.038 * L.S, L.regZ + 0.024 * L.S);
  animGroup.add(ledCore);
  ledCoreGeo.dispose();

  // 5. Optional Protective Valve Safety Cage (hasSafetyCage structure knob)
  if (L.hasSafetyCage) {
    const cageH = L.cageTopY - (L.shoulderTopY - 0.015 * L.S);
    const guardArchPts = [
      [-0.026 * L.S, 0],
      [0.026 * L.S, 0],
      [0.022 * L.S, cageH],
      [-0.022 * L.S, cageH]
    ];
    const guardPillarGeo = bakeConvexEdgeHighlight(
      makeBeveledExtrude(guardArchPts, 0.014 * L.S, 0.004 * L.S, { axis: 'z', cornerRadius: 0.005 * L.S, bevelSegments: 1 })
    );
    const cageAngles = [Math.PI * 0.62, Math.PI, -Math.PI * 0.62];
    for (let i = 0; i < cageAngles.length; i++) {
      const a = cageAngles[i];
      const pillar = makeMesh(`safety_cage_pillar_${i + 1}`, guardPillarGeo, matIron);
      pillar.position.set(Math.sin(a) * L.rCage, L.shoulderTopY - 0.018 * L.S, Math.cos(a) * L.rCage);
      pillar.rotation.y = a;
      animGroup.add(pillar);
    }
    guardPillarGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rCage, 0.011 * L.S, 10, 22);
    const cageRing = markNamedPart(makeMesh('safety_cage_halo', cageRingGeo, matIron));
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, L.cageTopY - 0.008 * L.S, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 6. Optional Braided Flexible Delivery Hose & Side Holster Clip (hasDeliveryHose structure knob)
  if (L.hasDeliveryHose) {
    const hosePts = [
      [L.outletX - 0.006 * L.S, L.regY, L.regZ],
      [L.rTank + 0.036 * L.S, L.regY - 0.020 * L.S, L.regZ * 0.65],
      [L.rTank + 0.044 * L.S, L.bodyCylTopY + 0.02 * L.S, 0.045 * L.S],
      [L.rTank + 0.034 * L.S, (L.bodyCylTopY + L.bandY) * 0.52, -0.025 * L.S],
      [L.rTank + 0.024 * L.S, L.bandY + 0.035 * L.S, -0.015 * L.S],
      [L.rTank + 0.024 * L.S, L.bandY - 0.032 * L.S, -0.015 * L.S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 20, 10, { profile: 'round', capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('delivery_gas_hose', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * L.S, 0.036 * L.S, 0.032 * L.S, 0.006 * L.S, 1, 2.5));
    const hoseClip = makeMesh('hose_holster_clip', clipGeo, matIron);
    hoseClip.position.set(L.rTank + 0.018 * L.S, L.bandY, -0.015 * L.S);
    animGroup.add(hoseClip);
    clipGeo.dispose();

    const couplerGeo = makeLatheProfile([
      [0, -0.026 * L.S],
      [0.015 * L.S, -0.026 * L.S],
      [0.017 * L.S, -0.008 * L.S],
      [0.013 * L.S, 0.018 * L.S],
      [0, 0.018 * L.S]
    ], 12, null, 28);
    const coupler = markNamedPart(makeMesh('hose_quick_coupler', couplerGeo, matBrass));
    coupler.position.set(L.rTank + 0.024 * L.S, L.bandY - 0.038 * L.S, -0.015 * L.S);
    animGroup.add(coupler);
    couplerGeo.dispose();
  }

  // 7. Front Lab Specification Label & Rear Hydro-Test Inspection Stencil
  const matFrontLabel = makeCanvasDecal('mat_tank_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Header bar
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(10, 10, w - 20, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAB GRADE GAS', w * 0.5, 53, w - 48);

    // GHS pressurized diamond pictogram (left)
    const dx = 94;
    const dy = 160;
    const dr = 56;
    ctx2d.save();
    ctx2d.translate(dx, dy);
    ctx2d.rotate(Math.PI / 4);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.strokeStyle = '#D9383A';
    ctx2d.lineWidth = 9;
    ctx2d.fillRect(-dr * 0.72, -dr * 0.72, dr * 1.44, dr * 1.44);
    ctx2d.strokeRect(-dr * 0.72, -dr * 0.72, dr * 1.44, dr * 1.44);
    ctx2d.restore();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(dx - 24, dy - 8, 40, 16);
    ctx2d.fillRect(dx + 16, dy - 4, 10, 8);

    // Spec text block (right)
    ctx2d.fillStyle = '#0F172A';
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('200 BAR', 180, 134, w - 204);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#334155';
    ctx2d.fillText('PURITY 99.999%', 180, 174, w - 204);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HIGH PRESSURE', 180, 212, w - 204);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04 });

  const tankMidY = L.neckTopY * 0.5;
  const frontLabelY = L.tankHeight * 0.54;
  mountSurfaceDecal('tank_front_label', tankMesh, matFrontLabel, [L.rTank * 1.48, L.tankHeight * 0.16], {
    face: '+z',
    offsetUV: [0, frontLabelY - tankMidY],
    surfaceOffset: 0.0045 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_tank_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYDRO TEST OK', w * 0.5, 52, w - 32);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ISO-9809 · LAB', w * 0.5, 94, w - 32);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('tank_rear_stencil', tankMesh, matRearStencil, [L.rTank * 1.15, L.tankHeight * 0.095], {
    face: '-z',
    offsetUV: [0, frontLabelY - tankMidY],
    surfaceOffset: 0.0045 * L.S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('slot_1', animGroup, [L.outletX + 0.006 * L.S, L.regY, L.regZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_muzzle']
  });
  addSocket('top_stack', animGroup, [0, L.hasSafetyCage ? L.cageTopY : L.wheelY + 0.022 * L.S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_gas_bottle_body',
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