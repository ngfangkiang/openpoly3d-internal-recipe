// Asset: overhead_drench_shower | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// ANSI-style industrial & laboratory emergency overhead drench shower with hinged pull-rod valve,
// optional cantilevered eyewash basin, safety signage decal, pressure gauge, and night strobe beacon.

export const meta = {
  id: 'overhead_drench_shower',
  name: 'Overhead Drench Shower',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'safety_station', 'customizable_colorway'],
  sceneTags: ['safety', 'shower', 'emergency', 'lab', 'industrial', 'drench', 'decontamination', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_spray: 'Directly under the overhead drench showerhead diffuser for water deluge VFX',
    pipe_inlet: 'Rear facility water supply flange for modular industrial piping',
    top_beacon: 'Top cap of vertical stanchion for optional alarm sensor or auxiliary strobe'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_green', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    showerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.10,
      max: 2.60,
      step: 0.05
    },
    hasEyewashStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pullActivated: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Combo',
      values: { colorway: 'safety_yellow', accentColor: '', showerHeight: 2.35, hasEyewashStation: true, pullActivated: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Overhead Only',
      values: { colorway: 'clinical_green', accentColor: '', showerHeight: 2.10, hasEyewashStation: false, pullActivated: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Industrial Decontam',
      values: { colorway: 'hazard_steel', accentColor: '', showerHeight: 2.60, hasEyewashStation: true, pullActivated: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Emergency Alarm Active',
      values: { colorway: 'safety_yellow', accentColor: '#FF3B6B', showerHeight: 2.35, hasEyewashStation: true, pullActivated: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clinical Deluge Post',
      values: { colorway: 'clinical_green', accentColor: '#00E5FF', showerHeight: 2.45, hasEyewashStation: false, pullActivated: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_mounted_eyewash_station',
    'chemical_spill_containment_pallet',
    'industrial_emergency_alarm_panel',
    'hazmat_decontamination_curtain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_green', 'hazard_steel'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const showerHeight = clamp(options.showerHeight, 2.10, 2.60, 2.35);
  const hasEyewashStation = options.hasEyewashStation !== undefined ? Boolean(options.hasEyewashStation) : true;
  const pullActivated = clamp(options.pullActivated, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, showerHeight, hasEyewashStation, pullActivated, nightMode, scale: scaleVal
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
    safety_yellow:  { pipe: '#F0B624', shroud: '#F5C438', trim: '#38404A', chrome: '#C6D1DC', brass: '#D4A24C', rubber: '#2B313A', signBg: '#1F7A4C', beacon: '#FF9E2C' },
    clinical_green: { pipe: '#2E9B5E', shroud: '#39B36E', trim: '#3E4854', chrome: '#CFD9E3', brass: '#CFA04E', rubber: '#2E3640', signBg: '#1B6E43', beacon: '#00E5FF' },
    hazard_steel:   { pipe: '#7B8796', shroud: '#E6A82E', trim: '#303740', chrome: '#B8C4D0', brass: '#C99642', rubber: '#262B33', signBg: '#236B46', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const padW = 0.64 * S;
  const padD = 0.72 * S;
  const padH = 0.036 * S;
  const padZ = 0.05 * S;
  const zPipe = -0.18 * S;
  const rPipe = 0.034 * S;
  const rFlange = 0.115 * S;
  const yTop = showerHeight * S;
  const yArm = yTop - 0.17 * S;
  const zHead = 0.25 * S;
  const rHeadTop = 0.044 * S;
  const rHeadRim = 0.145 * S;
  const headH = 0.155 * S;
  const ySign = Math.min(yArm - 0.34 * S, 1.62 * S);
  const yEye = 1.04 * S;
  const zBowl = 0.14 * S;
  const rBowl = 0.165 * S;
  const xValve = 0.078 * S;
  const zValve = 0.03 * S;
  const yInlet = 0.48 * S;
  const rGauge = 0.046 * S;
  const yGauge = 1.34 * S;
  const rBeacon = 0.046 * S;

  const L = strictLayout({
    S, padW, padD, padH, padZ, zPipe, rPipe, rFlange, yTop, yArm, zHead,
    rHeadTop, rHeadRim, headH, ySign, yEye, zBowl, rBowl, xValve, zValve,
    yInlet, rGauge, yGauge, rBeacon, hasEyewashStation
  });

  const matPipe = makeMat('mat_shower_pipe', 'primary_surface', {
    color: pal.pipe, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.36,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matShroud = makeMat('mat_shower_shroud', 'primary_surface', {
    color: pal.shroud, roughness: 0.36, metalness: 0.06, hdrMetalness: 0.14,
    weathering: 'none'
  });
  const matTrim = makeMat('mat_shower_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.36, hdrMetalness: 0.68,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_shower_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_shower_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_shower_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matGlass = makeMat('mat_shower_glass', 'glass_clear', {
    color: '#E6F5FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_shower_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_shower_pipe) matByName.mat_shower_pipe.color.set(p.pipe);
    if (matByName.mat_shower_shroud) matByName.mat_shower_shroud.color.set(p.shroud);
    if (matByName.mat_shower_trim) matByName.mat_shower_trim.color.set(p.trim);
    if (matByName.mat_shower_chrome) matByName.mat_shower_chrome.color.set(p.chrome);
    if (matByName.mat_shower_brass) matByName.mat_shower_brass.color.set(p.brass);
    if (matByName.mat_shower_rubber) matByName.mat_shower_rubber.color.set(p.rubber);
    if (matByName.mat_shower_beacon) {
      matByName.mat_shower_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_shower_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_shower_beacon, bHex, 1.45);
    }
  });

  // 1. Recessed Floor Drain Grate Plinth & Bolted Column Flange
  const padGeo = makeRecessedPanel(L.padW, L.padH, L.padD, 0.048 * S, L.padH * 0.45, 0.008 * S, { upAxis: '+y' });
  const padMesh = markNamedPart(makeMesh('shower_floor_plinth', padGeo, matRubber));
  padMesh.position.set(0, L.padH * 0.5, L.padZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.11 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const gz = L.padZ - 0.06 * S + i * 0.068 * S;
    const slat = makeMesh(`shower_drain_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.padH - 0.008 * S, gz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.024 * S],
    [L.rFlange * 0.62, 0.036 * S],
    [L.rPipe * 1.38, 0.072 * S],
    [L.rPipe * 1.38, 0.095 * S],
    [0, 0.095 * S]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('shower_floor_flange', flangeGeo, matTrim));
  flangeMesh.position.set(0, L.padH - 0.010 * S, L.zPipe);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.024 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`shower_anchor_bolt_${i + 1}`, boltGeo, matChrome);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.78, L.padH + 0.016 * S, L.zPipe + Math.sin(ang) * L.rFlange * 0.78);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Vertical Standpipe, Reinforcement Collars & Overhead Cantilever Arm
  const pipeGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe, 0],
    [L.rPipe, L.yTop - L.padH],
    [0, L.yTop - L.padH]
  ], 14);
  const pipeMesh = markNamedPart(makeMesh('shower_standpipe', pipeGeo, matPipe));
  pipeMesh.position.set(0, L.padH, L.zPipe);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPipe * 1.42, 0],
    [L.rPipe * 1.48, 0.014 * S],
    [L.rPipe * 1.48, 0.066 * S],
    [L.rPipe * 1.42, 0.080 * S],
    [0, 0.080 * S]
  ], 14));
  for (const [idx, cy] of [[1, L.yInlet], [2, L.yEye], [3, L.yArm - 0.04 * S]]) {
    const collar = makeMesh(`shower_pipe_collar_${idx}`, collarGeo, matTrim);
    collar.position.set(0, cy - 0.04 * S, L.zPipe);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Rear Supply Inlet Stub, Wall Brace & Shut-off Handwheel (back_34 detail)
  const inletPipe = makeStrutBetween(
    'shower_rear_inlet_pipe',
    [0, L.yInlet, L.zPipe],
    [0, L.yInlet, L.zPipe - 0.16 * S],
    L.rPipe * 0.78,
    matTrim,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(inletPipe);

  const rearFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPipe * 1.75, 0],
    [L.rPipe * 1.75, 0.022 * S],
    [0, 0.022 * S]
  ], 12));
  const rearFlange = makeMesh('shower_inlet_flange', rearFlangeGeo, matChrome);
  rearFlange.rotation.x = -Math.PI * 0.5;
  rearFlange.position.set(0, L.yInlet, L.zPipe - 0.155 * S);
  animGroup.add(rearFlange);
  rearFlangeGeo.dispose();

  const wheelRimPts = [];
  const rWheel = 0.058 * S;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    wheelRimPts.push([Math.cos(a) * rWheel, Math.sin(a) * rWheel, 0]);
  }
  const shutoffRimGeo = makeTaperedTube(wheelRimPts, 0.009 * S, 16, 8, { closed: true });
  const shutoffRim = makeMesh('shower_shutoff_wheel', shutoffRimGeo, matBrass);
  shutoffRim.position.set(-0.088 * S, L.yInlet, L.zPipe - 0.08 * S);
  shutoffRim.rotation.y = Math.PI * 0.5;
  animGroup.add(shutoffRim);
  shutoffRimGeo.dispose();

  makeStrutBetween(
    'shower_shutoff_stem',
    [0, L.yInlet, L.zPipe - 0.08 * S],
    [-0.088 * S, L.yInlet, L.zPipe - 0.08 * S],
    0.012 * S,
    matBrass,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );

  // Overhead Cantilever Arm, Stay-Open Ball Valve & Bell Drench Showerhead
  const armPts = [
    [0, L.yArm, L.zPipe],
    [0, L.yArm, L.zPipe + 0.14 * S],
    [0, L.yArm, L.zHead - 0.05 * S],
    [0, L.yArm - 0.02 * S, L.zHead],
    [0, L.yArm - 0.09 * S, L.zHead]
  ];
  const armGeo = makeTaperedTube(armPts, L.rPipe * 0.90, 18, 12);
  const armMesh = markNamedPart(makeMesh('shower_overhead_arm', armGeo, matPipe));
  animGroup.add(armMesh);
  armGeo.dispose();

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.088 * S, 0.115 * S, 0.014 * S, 2, 2.4));
  const valveBody = markNamedPart(makeMesh('shower_ball_valve', valveBodyGeo, matBrass));
  valveBody.position.set(0, L.yArm, L.zValve);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.headH],
    [L.rHeadTop, L.headH],
    [L.rHeadTop * 1.12, L.headH * 0.78],
    [L.rHeadRim * 0.72, L.headH * 0.42],
    [L.rHeadRim, 0.018 * S],
    [L.rHeadRim * 0.96, 0],
    [L.rHeadRim * 0.86, 0.008 * S],
    [L.rHeadRim * 0.82, 0.032 * S],
    [0, 0.032 * S]
  ], 20));
  const headMesh = markNamedPart(makeMesh('shower_drench_head', headGeo, matShroud));
  headMesh.position.set(0, L.yArm - 0.075 * S - L.headH, L.zHead);
  animGroup.add(headMesh);
  headGeo.dispose();

  const diffuserGeo = makeLatheProfile([
    [0, 0],
    [L.rHeadRim * 0.78, 0],
    [L.rHeadRim * 0.78, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const diffuserMesh = makeMesh('shower_nozzle_diffuser', diffuserGeo, matChrome);
  diffuserMesh.position.set(0, L.yArm - 0.075 * S - L.headH + 0.022 * S, L.zHead);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  const nozzleRingGeo = new THREE.TorusGeometry(L.rHeadRim * 0.48, 0.006 * S, 6, 16);
  const nozzleRing = makeMesh('shower_nozzle_ring', nozzleRingGeo, matTrim);
  nozzleRing.rotation.x = Math.PI * 0.5;
  nozzleRing.position.set(0, L.yArm - 0.075 * S - L.headH + 0.020 * S, L.zHead);
  animGroup.add(nozzleRing);
  nozzleRingGeo.dispose();

  // 3. Primary Hinged Valve Lever & Triangular Pull Rod (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.xValve, L.yArm, L.zValve], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] },
    defaultOpenRatio: pullActivated
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [pullActivated * 0.78, 0, 0] });

  const crankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.135 * S, 0.006 * S, 1, 2.5));
  const crankMesh = makeMesh('shower_valve_crank', crankGeo, matChrome);
  crankMesh.position.set(0.036 * S, 0, 0.048 * S);
  leverOffset.add(crankMesh);
  crankGeo.dispose();

  const rodLen = 0.68 * S;
  const rodX = 0.078 * S;
  const rodZ = 0.095 * S;
  makeStrutBetween(
    'shower_pull_rod',
    [rodX, 0, rodZ],
    [rodX, -rodLen, rodZ],
    0.009 * S,
    matChrome,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );

  const triH = 0.145 * S;
  const triW = 0.088 * S;
  const triPts = [
    [rodX, -rodLen, rodZ],
    [rodX + triW, -rodLen - triH, rodZ],
    [rodX - triW, -rodLen - triH, rodZ]
  ];
  const triGeo = makeTaperedTube(triPts, 0.011 * S, 18, 8, { closed: true });
  const triHandle = markNamedPart(makeMesh('shower_pull_handle', triGeo, matShroud));
  leverOffset.add(triHandle);
  triGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(triW * 1.45, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const gripMesh = makeMesh('shower_pull_grip', gripGeo, matRubber);
  gripMesh.position.set(rodX, -rodLen - triH, rodZ);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  // 4. High-Visibility Emergency Safety Sign + 512px Canvas Decal
  const signW = 0.34 * S;
  const signH = 0.24 * S;
  const signD = 0.018 * S;
  const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.6));
  const signMesh = markNamedPart(makeMesh('shower_safety_sign', signGeo, matTrim));
  signMesh.position.set(0, L.ySign, L.zPipe + L.rPipe + signD * 0.5 + 0.016 * S);
  animGroup.add(signMesh);
  signGeo.dispose();

  makeStrutBetween(
    'shower_sign_bracket_top',
    [0, L.ySign + signH * 0.28, L.zPipe],
    [0, L.ySign + signH * 0.28, L.zPipe + L.rPipe + 0.018 * S],
    0.014 * S,
    matTrim,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'shower_sign_bracket_bot',
    [0, L.ySign - signH * 0.28, L.zPipe],
    [0, L.ySign - signH * 0.28, L.zPipe + L.rPipe + 0.018 * S],
    0.014 * S,
    matTrim,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const matSignDecal = makeCanvasDecal('mat_shower_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAF8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B7A4A';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1B7A4A';
    ctx2d.fillRect(18, 18, w - 36, 76);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EMERGENCY', w * 0.5, 58, w - 64);

    // Stylized safety cross + shower spray icon
    ctx2d.fillStyle = '#1B7A4A';
    ctx2d.fillRect(46, 128, 56, 18);
    ctx2d.fillRect(65, 109, 18, 56);

    ctx2d.fillStyle = '#16241D';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SAFETY SHOWER', w * 0.58, 134, w * 0.68);
    ctx2d.fillStyle = '#D94826';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PULL HANDLE TO ACTIVATE', w * 0.54, 198, w - 64);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.05 });

  mountSurfaceDecal('shower_sign_face', signMesh, matSignDecal, [signW * 0.92, signH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Side Pressure Gauge with Circular Dial Decal
  const gaugeX = -L.rPipe - 0.068 * S;
  makeStrutBetween(
    'shower_gauge_stem',
    [0, L.yGauge, L.zPipe],
    [gaugeX, L.yGauge, L.zPipe],
    0.011 * S,
    matBrass,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rGauge, -0.022 * S],
    [L.rGauge * 1.05, 0],
    [L.rGauge, 0.024 * S],
    [0, 0.024 * S]
  ], 16));
  const gaugeMesh = markNamedPart(makeMesh('shower_pressure_gauge', gaugeGeo, matChrome));
  gaugeMesh.rotation.x = Math.PI * 0.5;
  gaugeMesh.position.set(gaugeX, L.yGauge, L.zPipe + 0.010 * S);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_shower_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B333D';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2E9B5E';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D94826';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.45, cy - r * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.48, r * 0.9);
  }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

  mountSurfaceDecal('shower_gauge_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.48, L.rGauge * 1.48], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Emergency Alarm Strobe Beacon & Protective Cage (Localized Night Emissive)
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBeacon * 1.18, 0],
    [L.rBeacon * 1.12, 0.036 * S],
    [L.rBeacon * 0.92, 0.048 * S],
    [0, 0.048 * S]
  ], 14));
  const beaconBase = markNamedPart(makeMesh('shower_beacon_base', beaconBaseGeo, matTrim));
  beaconBase.position.set(0, L.yTop - 0.008 * S, L.zPipe);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.62, 0],
    [L.rBeacon * 0.56, 0.058 * S],
    [L.rBeacon * 0.30, 0.088 * S],
    [0, 0.095 * S]
  ], 14);
  const beaconCore = markNamedPart(makeMesh('shower_beacon_core', beaconCoreGeo, matBeacon, false));
  beaconCore.position.set(0, L.yTop + 0.034 * S, L.zPipe);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [L.rBeacon * 0.92, 0],
    [L.rBeacon * 0.88, 0.072 * S],
    [L.rBeacon * 0.55, 0.118 * S],
    [0, 0.130 * S]
  ], 16);
  const beaconDome = makeMesh('shower_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.yTop + 0.036 * S, L.zPipe);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.06, 0.005 * S, 6, 16);
  const cageRing = makeMesh('shower_beacon_cage_ring', cageRingGeo, matChrome);
  cageRing.rotation.x = Math.PI * 0.5;
  cageRing.position.set(0, L.yTop + 0.125 * S, L.zPipe);
  animGroup.add(cageRing);
  cageRingGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const rx = Math.cos(a) * L.rBeacon * 1.06;
    const rz = Math.sin(a) * L.rBeacon * 1.06;
    makeStrutBetween(
      `shower_beacon_guard_${i + 1}`,
      [rx, L.yTop + 0.025 * S, L.zPipe + rz],
      [rx, L.yTop + 0.125 * S, L.zPipe + rz],
      0.0045 * S,
      matChrome,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 7. Optional Mid-Height Eyewash Station (Structure Knob)
  if (L.hasEyewashStation) {
    makeStrutBetween(
      'eyewash_supply_arm',
      [0, L.yEye, L.zPipe],
      [0, L.yEye, L.zBowl],
      0.022 * S,
      matPipe,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      'eyewash_drain_brace',
      [0, L.yEye - 0.14 * S, L.zPipe],
      [0, L.yEye - 0.02 * S, L.zBowl],
      0.016 * S,
      matTrim,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBowl * 0.42, 0],
      [L.rBowl * 0.88, 0.032 * S],
      [L.rBowl, 0.095 * S],
      [L.rBowl * 1.05, 0.114 * S],
      [L.rBowl * 0.96, 0.122 * S],
      [L.rBowl * 0.89, 0.106 * S],
      [L.rBowl * 0.78, 0.042 * S],
      [L.rBowl * 0.36, 0.022 * S],
      [0, 0.022 * S]
    ], 22));
    const bowlMesh = markNamedPart(makeMesh('eyewash_basin_bowl', bowlGeo, matShroud));
    bowlMesh.position.set(0, L.yEye - 0.015 * S, L.zBowl);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.018 * S, 0.048 * S],
      [0.024 * S, 0.062 * S],
      [0, 0.062 * S]
    ], 10));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    for (const [sideTag, sx] of [['l', 0.068 * S], ['r', -0.068 * S]]) {
      makeStrutBetween(
        `eyewash_manifold_${sideTag}`,
        [0, L.yEye + 0.024 * S, L.zBowl - 0.02 * S],
        [sx, L.yEye + 0.032 * S, L.zBowl + 0.015 * S],
        0.010 * S,
        matChrome,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
      const noz = makeMesh(`eyewash_nozzle_${sideTag}`, nozzleGeo, matChrome);
      noz.position.set(sx, L.yEye + 0.028 * S, L.zBowl + 0.018 * S);
      noz.rotation.z = sx > 0 ? 0.16 : -0.16;
      animGroup.add(noz);

      const cap = makeMesh(`eyewash_dust_cap_${sideTag}`, capGeo, matShroud);
      cap.position.set(sx + (sx > 0 ? -0.010 * S : 0.010 * S), L.yEye + 0.094 * S, L.zBowl + 0.018 * S);
      animGroup.add(cap);
    }
    nozzleGeo.dispose();
    capGeo.dispose();

    const paddlePivot = markNamedPart(mountPivotAtLocal('eyewash_paddle_pivot', animGroup, [-L.rBowl - 0.02 * S, L.yEye + 0.03 * S, L.zBowl - 0.02 * S], {
      role: 'eyewash_paddle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-45, 0] },
      defaultOpenRatio: pullActivated
    }));
    const paddleOffset = makeOffsetGroup(paddlePivot, 'eyewash_paddle_offset', { rot: [0, 0, -pullActivated * 0.55] });

    const paddleStem = makeStrutBetween(
      'eyewash_paddle_stem',
      [0.03 * S, 0, 0],
      [-0.045 * S, 0.02 * S, 0],
      0.011 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 8, parent: paddleOffset }
    );
    markNamedPart(paddleStem);

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.092 * S, 0.006 * S, 1, 2.5));
    const flagMesh = markNamedPart(makeMesh('eyewash_push_paddle', flagGeo, matShroud));
    flagMesh.position.set(-0.048 * S, 0.068 * S, 0);
    paddleOffset.add(flagMesh);
    flagGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('vfx_spray', animGroup, [0, L.yArm - 0.075 * S - L.headH, L.zHead], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('pipe_inlet', animGroup, [0, L.yInlet, L.zPipe - 0.165 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_beacon', animGroup, [0, L.yTop + 0.165 * S, L.zPipe], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(padMesh, { name: 'col_shower_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(pipeMesh, { name: 'col_shower_column', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'prop' });
  addAutoCollider(headMesh, { name: 'col_shower_canopy', type: 'box', parentNode: animGroup, layer: 'prop' });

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