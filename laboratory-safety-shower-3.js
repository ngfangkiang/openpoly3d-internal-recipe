// Asset: laboratory_safety_shower | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'laboratory_safety_shower',
  name: 'Laboratory Safety Shower',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_fixture', 'safety_equipment', 'customizable_colorway'],
  sceneTags: ['laboratory', 'safety', 'shower', 'eyewash', 'clinical', 'emergency', 'hospital', 'science'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of drench shower zone or eyewash basin for water spray VFX or status indicators',
    tabletop_center: 'Service shelf / eyewash basin zone for small clinical safety props',
    top_stack: 'Top of overhead beacon cap for status VFX or ceiling pipe drop',
    pipe_inlet: 'Rear water supply manifold flange for connecting facility piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_steel', 'emergency_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    showerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.25,
      min: 2.00,
      max: 2.50,
      step: 0.05
    },
    hasEyewashStation: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'ANSI Safety Yellow Station',
      values: { colorway: 'safety_yellow', accentColor: '', showerHeight: 2.25, hasEyewashStation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Overhead Drench',
      values: { colorway: 'clinical_steel', accentColor: '', showerHeight: 2.00, hasEyewashStation: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Active Emergency Rig',
      values: { colorway: 'emergency_green', accentColor: '', showerHeight: 2.50, hasEyewashStation: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Alarm Beacon Active',
      values: { colorway: 'safety_yellow', accentColor: '#FF3B6B', showerHeight: 2.30, hasEyewashStation: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clinical Standalone Shower',
      values: { colorway: 'clinical_steel', accentColor: '#00E5FF', showerHeight: 2.15, hasEyewashStation: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'chemical_fume_hood',
    'laboratory_work_bench',
    'hazardous_waste_drum',
    'wall_first_aid_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_steel', 'emergency_green'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const showerHeight = clamp(options.showerHeight, 2.00, 2.50, 2.25);
  const hasEyewashStation = options.hasEyewashStation !== undefined ? Boolean(options.hasEyewashStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, showerHeight, hasEyewashStation, openAmount, nightMode, scale: S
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
    safety_yellow:   { primary: '#F2C230', pipe: '#2E8B57', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#323842', glow: '#00E5FF' },
    clinical_steel:  { primary: '#E4ECF2', pipe: '#26A65B', steel: '#B8C4D0', brass: '#C99E4C', rubber: '#3A414A', glow: '#00E5FF' },
    emergency_green: { primary: '#2E8B57', pipe: '#F2C230', steel: '#BCC7D4', brass: '#D4A24C', rubber: '#2D333C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const colTopY = showerHeight * S;
  const pipeZ = -0.22 * S;
  const valveY = colTopY - 0.10 * S;
  const valveZ = pipeZ + 0.24 * S;
  const headZ = pipeZ + 0.44 * S;
  const headY = valveY - 0.14 * S;
  const eyewashY = 0.96 * S;
  const signY = Math.min(colTopY - 0.56 * S, 1.62 * S);

  const L = strictLayout({
    S,
    colTopY,
    pipeZ,
    valveY,
    valveZ,
    headZ,
    headY,
    eyewashY,
    signY,
    rPipe: 0.036 * S,
    rCollar: 0.050 * S,
    rFlange: 0.145 * S,
    flangeH: 0.048 * S,
    rBell: 0.148 * S,
    rBowl: 0.185 * S,
    rGauge: 0.056 * S,
    grateW: 0.66 * S,
    grateD: 0.64 * S,
    grateH: 0.036 * S,
    grateZ: 0.14 * S,
    hasEyewashStation: hasEyewashStation ? 1 : 0
  });

  const matPrimary = makeMat('mat_shower_primary', 'primary_surface', {
    color: pal.primary,
    roughness: Math.min(0.42, roleProfile.roughnessLadder.primary || 0.36),
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matPipe = makeMat('mat_shower_pipe', 'secondary_trim', {
    color: pal.pipe,
    roughness: 0.44,
    metalness: 0.14,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_shower_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_shower_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_shower_rubber', 'stone_mineral', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_shower_glass', 'glass_clear', {
    color: '#DDF6FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matGlow = makeMat('mat_shower_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shower_primary) matByName.mat_shower_primary.color.set(p.primary);
    if (matByName.mat_shower_pipe) matByName.mat_shower_pipe.color.set(p.pipe);
    if (matByName.mat_shower_steel) matByName.mat_shower_steel.color.set(p.steel);
    if (matByName.mat_shower_brass) matByName.mat_shower_brass.color.set(p.brass);
    if (matByName.mat_shower_rubber) matByName.mat_shower_rubber.color.set(p.rubber);
    if (matByName.mat_shower_glow) {
      matByName.mat_shower_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shower_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_shower_glow, gHex, 1.55);
    }
  });

  // 1. Base Flange, Floor Anchor Bolts & Anti-Slip Drain Grate Platform
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.020 * S],
    [L.rFlange * 0.86, 0.026 * S],
    [L.rPipe * 1.65, 0.030 * S],
    [L.rPipe * 1.45, L.flangeH],
    [0, L.flangeH]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('shower_floor_flange', flangeGeo, matSteel));
  flangeMesh.position.set(0, 0, L.pipeZ);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`shower_flange_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(
      Math.cos(ang) * L.rFlange * 0.72,
      0.024 * S,
      L.pipeZ + Math.sin(ang) * L.rFlange * 0.72
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const drainPanGeo = makeRecessedPanel(L.grateW, L.grateH, L.grateD, 0.048 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' });
  const drainPan = markNamedPart(makeMesh('shower_floor_drain_pan', drainPanGeo, matRubber));
  drainPan.position.set(0, L.grateH * 0.5, L.grateZ);
  animGroup.add(drainPan);
  drainPanGeo.dispose();

  const slatGeo = makeRoundedBox(L.grateW - 0.11 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const zOff = (i - 2.5) * 0.082 * S;
    const slat = makeMesh(`shower_drain_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.grateH - 0.008 * S, L.grateZ + zOff);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const tieBarGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.14 * S, 0.006 * S, 1, 2.5);
  const tieBar = makeMesh('shower_base_tie_bar', tieBarGeo, matSteel);
  tieBar.position.set(0, 0.011 * S, L.pipeZ + 0.08 * S);
  animGroup.add(tieBar);
  tieBarGeo.dispose();

  // 2. Main Vertical Stanchion Pipe & Sculpted Union Collars
  const colGeo = makeLatheProfile([
    [0, 0.025 * S],
    [L.rPipe, 0.025 * S],
    [L.rPipe, L.colTopY],
    [0, L.colTopY]
  ], 16);
  const colMesh = markNamedPart(makeMesh('shower_main_column', colGeo, matPipe));
  colMesh.position.set(0, 0, L.pipeZ);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar, 0],
    [L.rCollar * 1.06, 0.014 * S],
    [L.rCollar * 1.06, 0.056 * S],
    [L.rCollar, 0.070 * S],
    [0, 0.070 * S]
  ], 14);
  const collarYs = [0.40 * S, L.eyewashY - 0.035 * S, L.signY - 0.15 * S, L.valveY - 0.035 * S];
  for (const [idx, cy] of collarYs.entries()) {
    const collar = makeMesh(`shower_pipe_collar_${idx + 1}`, collarGeo, matSteel);
    collar.position.set(0, cy, L.pipeZ);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 3. Foot Pedal Actuator (Hinged at Lower Stanchion Base)
  const pedalPivot = markNamedPart(mountPivotAtLocal('foot_pedal_pivot', animGroup, [-0.14 * S, 0.055 * S, L.pipeZ + 0.04 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'foot_pedal_offset', { rot: [openAmount * 0.32, 0, 0] });

  const pedalHub = makeMesh('shower_pedal_hub', makeRoundedBox(0.06 * S, 0.042 * S, 0.055 * S, 0.008 * S, 1, 2.5), matSteel);
  pedalHub.position.set(0, 0, 0);
  const pedalPlate = makeMesh('shower_pedal_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.18 * S, 0.007 * S, 2, 2.5)), matPrimary);
  pedalPlate.position.set(0, 0.004 * S, 0.105 * S);
  const pedalGrip = makeMesh('shower_pedal_grip', makeRoundedBox(0.11 * S, 0.008 * S, 0.13 * S, 0.003 * S, 1, 2.5), matRubber);
  pedalGrip.position.set(0, 0.017 * S, 0.11 * S);
  pedalOffset.add(pedalHub, pedalPlate, pedalGrip);

  makeStrutBetween('shower_pedal_bracket', [0, 0.055 * S, L.pipeZ], [-0.14 * S, 0.055 * S, L.pipeZ + 0.04 * S], 0.015 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  // 4. Rear Service Manifold, Shutoff Wheel & Back Pressure Gauge (Back 3/4 Polish)
  const wallBracket = markNamedPart(makeMesh('shower_rear_wall_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.075 * S, 0.032 * S, 0.008 * S, 2, 2.5)), matSteel));
  wallBracket.position.set(0, 1.34 * S, L.pipeZ - 0.12 * S);
  animGroup.add(wallBracket);
  makeStrutBetween('shower_rear_brace', [0, 1.34 * S, L.pipeZ], [0, 1.34 * S, L.pipeZ - 0.115 * S], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

  const inletPipe = makeMesh('shower_rear_inlet_stub', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.12 * S], [0.046 * S, 0.12 * S], [0.046 * S, 0.145 * S], [0, 0.145 * S]], 12), matBrass);
  inletPipe.rotation.x = -Math.PI * 0.5;
  inletPipe.position.set(0, 0.62 * S, L.pipeZ);
  animGroup.add(inletPipe);

  const shutoffWheel = makeMesh('shower_shutoff_handwheel', new THREE.TorusGeometry(0.052 * S, 0.010 * S, 8, 16), matPrimary);
  shutoffWheel.rotation.y = Math.PI * 0.5;
  shutoffWheel.position.set(0.078 * S, 0.62 * S, L.pipeZ - 0.06 * S);
  animGroup.add(shutoffWheel);
  makeStrutBetween('shower_shutoff_stem', [0, 0.62 * S, L.pipeZ - 0.06 * S], [0.078 * S, 0.62 * S, L.pipeZ - 0.06 * S], 0.010 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.036 * S],
    [L.rGauge * 0.92, 0.044 * S],
    [0, 0.044 * S]
  ], 18);
  const gaugeBody = markNamedPart(makeMesh('shower_rear_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = -Math.PI * 0.5;
  gaugeBody.position.set(0, 1.18 * S, L.pipeZ - 0.055 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();
  makeStrutBetween('shower_gauge_stem', [0, 1.18 * S, L.pipeZ], [0, 1.18 * S, L.pipeZ - 0.058 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

  const matGaugeDecal = makeCanvasDecal('mat_shower_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E8B57';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1F2937';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1F2937';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.56, r * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

  mountSurfaceDecal('shower_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Overhead Gooseneck Supply Arm, Ball Valve & Iconic Flared Bell Showerhead
  const armPoints = [
    [0, L.valveY, L.pipeZ],
    [0, L.valveY, L.valveZ],
    [0, L.valveY, L.headZ - 0.04 * S],
    [0, L.valveY - 0.03 * S, L.headZ],
    [0, L.headY + 0.06 * S, L.headZ]
  ];
  const armGeo = makeTaperedTube(armPoints, L.rPipe * 0.88, 18, 12, { capEnds: true });
  const armMesh = markNamedPart(makeMesh('shower_overhead_arm', armGeo, matPipe));
  animGroup.add(armMesh);
  armGeo.dispose();

  const valveBody = markNamedPart(makeMesh('shower_overhead_valve', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.095 * S, 0.125 * S, 0.014 * S, 2, 2.5)), matBrass));
  valveBody.position.set(0, L.valveY, L.valveZ);
  animGroup.add(valveBody);

  const bellGeo = makeLatheProfile([
    [0, 0.15 * S],
    [L.rPipe * 1.05, 0.15 * S],
    [L.rPipe * 1.15, 0.11 * S],
    [L.rBell * 0.65, 0.065 * S],
    [L.rBell, 0.015 * S],
    [L.rBell * 1.02, 0.005 * S],
    [L.rBell * 0.94, 0],
    [L.rBell * 0.88, 0.022 * S],
    [0, 0.026 * S]
  ], 22);
  const bellMesh = markNamedPart(makeMesh('shower_drench_bell', bellGeo, matPrimary));
  bellMesh.position.set(0, L.headY - 0.075 * S, L.headZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const diffuserGeo = makeLatheProfile([
    [0, 0],
    [L.rBell * 0.82, 0],
    [L.rBell * 0.84, 0.016 * S],
    [0, 0.016 * S]
  ], 18);
  const diffuserMesh = makeMesh('shower_spray_diffuser', diffuserGeo, matSteel);
  diffuserMesh.position.set(0, L.headY - 0.062 * S, L.headZ);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  // 6. Top Emergency Strobe Beacon (Top-Down & Night Mode Highlight)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.066 * S, 0],
    [0.066 * S, 0.038 * S],
    [0.056 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  const beaconBase = markNamedPart(makeMesh('shower_beacon_base', beaconBaseGeo, matSteel));
  beaconBase.position.set(0, L.colTopY - 0.008 * S, L.pipeZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.032 * S, 0.065 * S],
    [0.020 * S, 0.092 * S],
    [0, 0.098 * S]
  ], 14);
  const beaconCore = makeMesh('shower_beacon_core', beaconCoreGeo, matGlow, false);
  beaconCore.position.set(0, L.colTopY + 0.034 * S, L.pipeZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0],
    [0.054 * S, 0],
    [0.054 * S, 0.075 * S],
    [0.042 * S, 0.115 * S],
    [0.018 * S, 0.132 * S],
    [0, 0.136 * S]
  ], 16);
  const beaconDome = makeMesh('shower_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0, L.colTopY + 0.032 * S, L.pipeZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 7. Articulated Overhead Pull-Rod & Triangular Safety Handle (Primary Hinge)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.062 * S, L.valveY, L.valveZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.65, 0, 0] });

  const crankArm = makeMesh('shower_valve_crank', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.007 * S, 1, 2.5)), matBrass);
  crankArm.position.set(0.062 * S, 0, 0);
  leverOffset.add(crankArm);

  const rodLen = 0.56 * S;
  makeStrutBetween('shower_pull_rod', [0.115 * S, 0, 0], [0.115 * S, -rodLen, 0], 0.009 * S, matSteel, { parent: leverOffset, embed: 0.012 * S });

  const triOuter = [[0, 0.095 * S], [0.105 * S, -0.075 * S], [-0.105 * S, -0.075 * S]];
  const triHole = [[0, 0.045 * S], [0.056 * S, -0.042 * S], [-0.056 * S, -0.042 * S]];
  const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triOuter, 0.022 * S, 0.006 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2,
    holes: [triHole]
  }));
  const pullHandle = markNamedPart(makeMesh('shower_pull_triangle', handleGeo, matPrimary));
  pullHandle.position.set(0.115 * S, -rodLen - 0.075 * S, 0);
  leverOffset.add(pullHandle);
  handleGeo.dispose();

  // 8. High-Contrast ANSI Emergency Safety Signboard
  const signBack = markNamedPart(makeMesh('shower_safety_sign', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.024 * S, 0.010 * S, 2, 2.5)), matSteel));
  signBack.position.set(0, L.signY, L.pipeZ + 0.054 * S);
  animGroup.add(signBack);

  const signGlowRim = makeMesh('shower_sign_led_strip', makeRoundedBox(0.32 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
  signGlowRim.position.set(0, L.signY + 0.125 * S, L.pipeZ + 0.054 * S);
  animGroup.add(signGlowRim);

  for (const sy of [-0.075 * S, 0.075 * S]) {
    makeStrutBetween(`shower_sign_clamp_${sy > 0 ? 'top' : 'bot'}`, [0, L.signY + sy, L.pipeZ], [0, L.signY + sy, L.pipeZ + 0.048 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  }

  const matSignDecal = makeCanvasDecal('mat_shower_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E7E48';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Safety cross & shower icon
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(58, 56, 72, 24);
    ctx2d.fillRect(82, 32, 24, 72);

    ctx2d.beginPath();
    ctx2d.moveTo(w - 130, 56);
    ctx2d.lineTo(w - 58, 56);
    ctx2d.lineTo(w - 72, 92);
    ctx2d.lineTo(w - 116, 92);
    ctx2d.closePath();
    ctx2d.fill();

    for (let dx = -24; dx <= 24; dx += 16) {
      ctx2d.beginPath();
      ctx2d.arc(w - 94 + dx, 114, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EMERGENCY', w * 0.5, 195, w - 84);
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('SAFETY SHOWER', w * 0.5, 250, w - 84);
    ctx2d.fillStyle = '#F2C230';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PULL HANDLE TO ACTIVATE', w * 0.5, 305, w - 84);
  }, { width: 512, height: 352, roughness: 0.30, metalness: 0.04 });

  mountSurfaceDecal('shower_sign_face', signBack, matSignDecal, [0.33 * S, 0.215 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Optional Mid-Height Eyewash Station (Bowl, Twin Aerators, Drain Trap & Push Paddle)
  let eyewashBowlZ = L.pipeZ + 0.27 * S;
  let eyewashBowlX = -0.10 * S;
  if (hasEyewashStation) {
    makeStrutBetween('eyewash_supply_arm', [0, L.eyewashY, L.pipeZ], [eyewashBowlX, L.eyewashY, eyewashBowlZ], 0.022 * S, matPipe, { parent: animGroup, embed: 0.015 * S });

    // Hollow sculpted eyewash basin (watertight lathe shell)
    const bowlGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.055 * S, -0.055 * S],
      [0.145 * S, -0.025 * S],
      [L.rBowl, 0.055 * S],
      [L.rBowl * 1.03, 0.072 * S],
      [L.rBowl * 0.94, 0.078 * S],
      [L.rBowl * 0.89, 0.052 * S],
      [0.115 * S, -0.005 * S],
      [0.036 * S, -0.032 * S],
      [0, -0.032 * S]
    ], 24);
    const bowlMesh = markNamedPart(makeMesh('eyewash_basin_bowl', bowlGeo, matSteel));
    bowlMesh.position.set(eyewashBowlX, L.eyewashY + 0.04 * S, eyewashBowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const bowlDrainRing = makeMesh('eyewash_drain_strainer', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.014 * S], [0, 0.014 * S]], 12), matBrass);
    bowlDrainRing.position.set(eyewashBowlX, L.eyewashY + 0.006 * S, eyewashBowlZ);
    animGroup.add(bowlDrainRing);

    // P-trap waste return pipe from bowl bottom back to lower stanchion tee
    const trapPts = [
      [eyewashBowlX, L.eyewashY - 0.01 * S, eyewashBowlZ],
      [eyewashBowlX, L.eyewashY - 0.24 * S, eyewashBowlZ],
      [eyewashBowlX * 0.65, L.eyewashY - 0.34 * S, eyewashBowlZ - 0.08 * S],
      [eyewashBowlX * 0.3, 0.44 * S, L.pipeZ + 0.06 * S],
      [0, 0.44 * S, L.pipeZ]
    ];
    const trapGeo = makeTaperedTube(trapPts, 0.020 * S, 18, 10, { capEnds: true });
    const trapMesh = makeMesh('eyewash_waste_trap', trapGeo, matSteel);
    animGroup.add(trapMesh);
    trapGeo.dispose();

    // Twin chrome eyewash aerator spouts + bright dust caps
    const capGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.024 * S, 0.022 * S],
      [0.016 * S, 0.030 * S],
      [0, 0.030 * S]
    ], 12);
    for (const [idx, sx] of [[-1, -0.072 * S], [1, 0.072 * S]]) {
      const tag = idx > 0 ? 'l' : 'r';
      const spoutPts = [
        [eyewashBowlX, L.eyewashY + 0.015 * S, eyewashBowlZ - 0.02 * S],
        [eyewashBowlX + sx, L.eyewashY + 0.045 * S, eyewashBowlZ - 0.01 * S],
        [eyewashBowlX + sx, L.eyewashY + 0.105 * S, eyewashBowlZ + 0.015 * S]
      ];
      const spoutGeo = makeTaperedTube(spoutPts, 0.011 * S, 10, 8, { capEnds: true });
      animGroup.add(makeMesh(`eyewash_spout_${tag}`, spoutGeo, matSteel));
      spoutGeo.dispose();

      const dustCap = makeMesh(`eyewash_dust_cap_${tag}`, capGeo, matPrimary);
      dustCap.position.set(eyewashBowlX + sx, L.eyewashY + 0.102 * S, eyewashBowlZ + 0.015 * S);
      dustCap.rotation.x = 0.25;
      animGroup.add(dustCap);
    }
    capGeo.dispose();

    // Articulated Push-Paddle Valve on right side of eyewash bowl
    const paddlePivot = markNamedPart(mountPivotAtLocal('eyewash_paddle_pivot', animGroup, [eyewashBowlX + L.rBowl + 0.04 * S, L.eyewashY + 0.04 * S, eyewashBowlZ], {
      role: 'push_paddle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-38, 0] },
      defaultOpenRatio: openAmount
    }));
    const paddleOffset = makeOffsetGroup(paddlePivot, 'eyewash_paddle_offset', { rot: [-openAmount * 0.55, 0, 0] });

    const valveBlock = makeMesh('eyewash_valve_block', makeRoundedBox(0.055 * S, 0.055 * S, 0.065 * S, 0.008 * S, 1, 2.5), matBrass);
    paddleOffset.add(valveBlock);
    makeStrutBetween('eyewash_valve_bridge', [eyewashBowlX + L.rBowl * 0.85, L.eyewashY + 0.04 * S, eyewashBowlZ], [eyewashBowlX + L.rBowl + 0.04 * S, L.eyewashY + 0.04 * S, eyewashBowlZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

    const paddlePlate = markNamedPart(makeMesh('eyewash_push_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.145 * S, 0.018 * S, 0.007 * S, 2, 2.5)), matPrimary));
    paddlePlate.position.set(0.015 * S, 0.095 * S, 0);
    paddleOffset.add(paddlePlate);

    const matPaddleDecal = makeCanvasDecal('mat_eyewash_push_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E7E48';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PUSH', w * 0.5, h * 0.58, w - 32);
    }, { width: 192, height: 256, roughness: 0.34, metalness: 0.05 });

    mountSurfaceDecal('eyewash_paddle_label', paddlePlate, matPaddleDecal, [0.078 * S, 0.12 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: paddleOffset
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.headY - 0.10 * S, L.headZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [
    hasEyewashStation ? eyewashBowlX : 0,
    hasEyewashStation ? L.eyewashY + 0.11 * S : 0.96 * S,
    hasEyewashStation ? eyewashBowlZ : L.pipeZ + 0.06 * S
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.colTopY + 0.17 * S, L.pipeZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('pipe_inlet', animGroup, [0, 0.62 * S, L.pipeZ - 0.145 * S], [0, Math.PI, 0], {
    provides: 'pipe_port',
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_safety_shower_main',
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