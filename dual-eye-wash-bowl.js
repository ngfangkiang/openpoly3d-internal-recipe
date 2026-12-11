// Asset: dual_eye_wash_bowl | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Emergency pedestal dual eye wash station with hollow stainless basin, aerated nozzles, flip-open dust caps, stay-open push paddle, foot pedal, and optional ANSI safety signboard.

export const meta = {
  id: 'dual_eye_wash_bowl',
  name: 'Dual Eye Wash Bowl',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_safety_fixture', 'openable_dust_caps', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'lab', 'safety', 'eyewash', 'medical', 'industrial', 'fixture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Bowl basin center plane for emergency wash interaction or prop alignment',
    interior_socket: 'Inside eyewash basin for water spray VFX or status indicators',
    pipe_inlet: 'Rear supply and drain manifold port on -Z for modular wall plumbing hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_green',
      options: ['clinical_green', 'hazard_yellow', 'stainless_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.88,
      max: 1.16,
      step: 0.04
    },
    hasSafetySign: {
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
      step: 0.2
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Safety Green',
      values: { colorway: 'clinical_green', accentColor: '', stationHeight: 1.02, hasSafetySign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Pedestal',
      values: { colorway: 'stainless_lab', accentColor: '', stationHeight: 0.88, hasSafetySign: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Active Hazard Station',
      values: { colorway: 'hazard_yellow', accentColor: '', stationHeight: 1.16, hasSafetySign: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Emergency Night Flush',
      values: { colorway: 'clinical_green', accentColor: '#00E5FF', stationHeight: 1.04, hasSafetySign: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Yellow Bowl',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', stationHeight: 0.96, hasSafetySign: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'emergency_drench_shower',
    'wall_first_aid_cabinet',
    'clinical_biohazard_bin',
    'lab_fume_hood_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_green', 'hazard_yellow', 'stainless_lab'], 'clinical_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 0.88, 1.16, 1.02);
  const hasSafetySign = options.hasSafetySign !== undefined ? Boolean(options.hasSafetySign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasSafetySign, openAmount, nightMode, scale: S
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
    clinical_green: { coat: '#1E8E4E', bowl: '#C4D0DA', trim: '#E8B931', brass: '#D4A24C', dark: '#2E3540', rubber: '#262C34', glow: '#38F28C' },
    hazard_yellow:  { coat: '#E6B422', bowl: '#E8BC2C', trim: '#1E8E4E', brass: '#C9963B', dark: '#292E36', rubber: '#22262C', glow: '#FF9E2C' },
    stainless_lab:  { coat: '#98A8B8', bowl: '#CFD9E2', trim: '#239454', brass: '#B8C4D0', dark: '#363E4A', rubber: '#282E36', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bowlRimY = stationHeight * S;
  const bowlH = 0.135 * S;
  const bowlBotY = bowlRimY - bowlH;
  const rBowl = 0.175 * S;
  const rFlange = 0.145 * S;
  const rPipe = 0.025 * S;
  const valveY = bowlBotY - 0.085 * S;
  const nozzleX = 0.072 * S;
  const nozzleZ = -0.014 * S;
  const nozzleTopY = bowlBotY + 0.095 * S;
  const rNozzle = 0.024 * S;
  const rCap = 0.026 * S;
  const paddleX = rBowl + 0.036 * S;
  const paddleY = bowlRimY - 0.032 * S;
  const drainZ = -0.078 * S;
  const signZ = -rBowl - 0.038 * S;
  const signCenterY = bowlRimY + 0.30 * S;
  const signW = 0.32 * S;
  const signH = 0.21 * S;

  const L = strictLayout({
    S, bowlRimY, bowlH, bowlBotY, rBowl, rFlange, rPipe, valveY,
    nozzleX, nozzleZ, nozzleTopY, rNozzle, rCap, paddleX, paddleY,
    drainZ, signZ, signCenterY, signW, signH,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matCoat = makeMat('mat_eyewash_coat', 'primary_surface', {
    color: pal.coat, roughness: 0.42, metalness: 0.14, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBowl = makeMat('mat_eyewash_bowl', 'metal_hardware', {
    color: pal.bowl, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_eyewash_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.12
  });
  const matBrass = makeMat('mat_eyewash_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_eyewash_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_eyewash_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWater = makeMat('mat_eyewash_water', 'glass_clear', {
    color: '#9EE8FF', roughness: 0.10, metalness: 0.06,
    transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlow = makeMat('mat_eyewash_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eyewash_coat) matByName.mat_eyewash_coat.color.set(p.coat);
    if (matByName.mat_eyewash_bowl) matByName.mat_eyewash_bowl.color.set(p.bowl);
    if (matByName.mat_eyewash_trim) matByName.mat_eyewash_trim.color.set(p.trim);
    if (matByName.mat_eyewash_brass) matByName.mat_eyewash_brass.color.set(p.brass);
    if (matByName.mat_eyewash_dark) matByName.mat_eyewash_dark.color.set(p.dark);
    if (matByName.mat_eyewash_glow) {
      matByName.mat_eyewash_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eyewash_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_eyewash_glow, gHex, 1.45);
    }
  });

  // 1. Floor Flange Base & Anchor Bolts
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange, 0], [L.rFlange, 0.022 * S], [L.rFlange * 0.88, 0.032 * S],
    [L.rPipe * 1.95, 0.042 * S], [L.rPipe * 1.65, 0.072 * S], [0, 0.072 * S]
  ], 18);
  const flangeMesh = markNamedPart(makeMesh('eyewash_floor_flange', flangeGeo, matCoat));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0.008 * S, 0.020 * S], [0, 0.020 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`eyewash_anchor_bolt_${i + 1}`, boltGeo, matBowl);
    bolt.position.set(Math.cos(ang) * L.rFlange * 0.74, 0.022 * S, Math.sin(ang) * L.rFlange * 0.74);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Pedestal Standpipe, Mid Union Collar & Rear Drain Plumbing
  const pipeGeo = makeLatheProfile([
    [0, 0.05 * S], [L.rPipe, 0.05 * S], [L.rPipe, L.valveY + 0.02 * S], [0, L.valveY + 0.02 * S]
  ], 14);
  const pipeMesh = markNamedPart(makeMesh('eyewash_standpipe', pipeGeo, matCoat));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPipe * 1.42, 0], [L.rPipe * 1.48, 0.012 * S],
    [L.rPipe * 1.48, 0.048 * S], [L.rPipe * 1.42, 0.060 * S], [0, 0.060 * S]
  ], 12);
  const midCollar = makeMesh('eyewash_pipe_union', collarGeo, matBrass);
  midCollar.position.set(0, L.valveY * 0.54, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const drainPipeGeo = makeLatheProfile([
    [0, 0.02 * S], [0.019 * S, 0.02 * S], [0.019 * S, L.valveY - 0.02 * S], [0, L.valveY - 0.02 * S]
  ], 12);
  const drainPipe = markNamedPart(makeMesh('eyewash_rear_drain_pipe', drainPipeGeo, matDark));
  drainPipe.position.set(0, 0, L.drainZ);
  animGroup.add(drainPipe);
  drainPipeGeo.dispose();

  const pTrapGeo = makeTaperedTube([
    [0, L.bowlBotY + 0.012 * S, 0],
    [0, L.valveY - 0.03 * S, 0],
    [0, L.valveY - 0.065 * S, L.drainZ * 0.52],
    [0, L.valveY - 0.03 * S, L.drainZ]
  ], 0.019 * S, 12, 10, { capEnds: true });
  const pTrapMesh = makeMesh('eyewash_drain_ptrap', pTrapGeo, matDark);
  animGroup.add(pTrapMesh);
  pTrapGeo.dispose();

  makeStrutBetween('eyewash_rear_pipe_clamp', [0, L.valveY * 0.54 + 0.03 * S, 0], [0, L.valveY * 0.54 + 0.03 * S, L.drainZ], 0.014 * S, matDark, { parent: animGroup, embed: 0.012 * S });

  const inletFlangeGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.022 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const inletFlange = makeMesh('eyewash_rear_inlet_port', inletFlangeGeo, matBrass);
  inletFlange.rotation.x = -Math.PI * 0.5;
  inletFlange.position.set(0, L.valveY * 0.36, L.drainZ - 0.016 * S);
  animGroup.add(inletFlange);
  inletFlangeGeo.dispose();

  // 3. Valve Manifold Block & Pressure Gauge with Circular Decal
  const valveBlock = markNamedPart(makeMesh(
    'eyewash_valve_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.072 * S, 0.082 * S, 0.012 * S, 2, L.smoothness)),
    matBrass
  ));
  valveBlock.position.set(0, L.valveY, 0);
  animGroup.add(valveBlock);

  const rGauge = 0.028 * S;
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge * 1.06, 0.008 * S], [rGauge * 1.06, 0.022 * S], [rGauge * 0.96, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const gaugeBezel = markNamedPart(makeMesh('eyewash_pressure_gauge', gaugeBezelGeo, matBowl));
  gaugeBezel.rotation.z = Math.PI * 0.5;
  gaugeBezel.position.set(-0.056 * S, L.valveY, 0.014 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();
  makeStrutBetween('eyewash_gauge_stem', [-0.035 * S, L.valveY, 0.014 * S], [-0.062 * S, L.valveY, 0.014 * S], 0.008 * S, matBrass, { parent: animGroup });

  const matGaugeDecal = makeCanvasDecal('mat_eyewash_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#F7FAF9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E8E4E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D63B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.54, w * 0.5);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.05 });
  mountSurfaceDecal('eyewash_gauge_face', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '-x', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 4. Hinged Foot Pedal & Vertical Activation Linkage
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, 0.075 * S, 0.025 * S], {
    role: 'foot_pedal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: openAmount
  }));
  const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_open_offset', { rot: [openAmount * 0.35, 0, 0] });
  const pedalArm = makeMesh('eyewash_pedal_arm', makeRoundedBox(0.036 * S, 0.016 * S, 0.16 * S, 0.005 * S, 1, 2.6), matDark);
  pedalArm.position.set(0, 0, 0.08 * S);
  const pedalPad = markNamedPart(makeMesh('eyewash_pedal_pad', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.078 * S, 0.006 * S, 2, 2.5)), matRubber));
  pedalPad.position.set(0, 0.006 * S, 0.175 * S);
  pedalOff.add(pedalArm, pedalPad);

  makeStrutBetween('eyewash_pedal_linkage', [0.032 * S, 0.08 * S, 0.028 * S], [0.042 * S, L.valveY, 0.012 * S], 0.006 * S, matBowl, { parent: animGroup, embed: 0.010 * S });

  // 5. Hollow Double-Walled Stainless Eye Wash Bowl & Drain Strainer
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [0.040 * S, 0],
    [0.048 * S, 0.014 * S],
    [0.122 * S, 0.026 * S],
    [0.162 * S, 0.068 * S],
    [L.rBowl, L.bowlH - 0.018 * S],
    [L.rBowl + 0.014 * S, L.bowlH - 0.008 * S],
    [L.rBowl + 0.014 * S, L.bowlH],
    [L.rBowl - 0.006 * S, L.bowlH],
    [L.rBowl - 0.014 * S, L.bowlH - 0.020 * S],
    [0.146 * S, 0.060 * S],
    [0.095 * S, 0.028 * S],
    [0.034 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('eyewash_main_bowl', bowlGeo, matBowl));
  bowlMesh.position.set(0, L.bowlBotY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const strainerGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const strainerMesh = makeMesh('eyewash_drain_strainer', strainerGeo, matDark);
  strainerMesh.position.set(0, L.bowlBotY + 0.019 * S, 0);
  animGroup.add(strainerMesh);
  strainerGeo.dispose();

  const bowlCollarGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.018 * S], [0.046 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const bowlCollar = makeMesh('eyewash_bowl_collar', bowlCollarGeo, matBrass);
  bowlCollar.position.set(0, L.bowlBotY - 0.024 * S, 0);
  animGroup.add(bowlCollar);
  bowlCollarGeo.dispose();

  // 6. Internal Twin Spray Manifold, Aerated Nozzles & Flip-Open Dust Caps
  const supplyRiseGeo = makeTaperedTube([
    [0, L.valveY + 0.02 * S, 0.015 * S],
    [0, L.bowlBotY + 0.055 * S, -0.055 * S],
    [0, L.bowlBotY + 0.065 * S, L.nozzleZ - 0.032 * S]
  ], 0.011 * S, 10, 8, { capEnds: true });
  const supplyRise = makeMesh('eyewash_supply_riser', supplyRiseGeo, matBowl);
  animGroup.add(supplyRise);
  supplyRiseGeo.dispose();

  const crossbarGeo = makeTaperedTube([
    [-L.nozzleX, L.bowlBotY + 0.062 * S, L.nozzleZ],
    [-L.nozzleX * 0.5, L.bowlBotY + 0.064 * S, L.nozzleZ - 0.030 * S],
    [0, L.bowlBotY + 0.065 * S, L.nozzleZ - 0.032 * S],
    [L.nozzleX * 0.5, L.bowlBotY + 0.064 * S, L.nozzleZ - 0.030 * S],
    [L.nozzleX, L.bowlBotY + 0.062 * S, L.nozzleZ]
  ], 0.010 * S, 14, 8, { capEnds: true });
  const crossbar = markNamedPart(makeMesh('eyewash_nozzle_manifold', crossbarGeo, matBowl));
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const nozzleBodyGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.015 * S, 0.016 * S], [L.rNozzle * 0.92, 0.036 * S],
    [L.rNozzle, 0.044 * S], [L.rNozzle * 0.82, 0.044 * S], [L.rNozzle * 0.78, 0.038 * S], [0, 0.038 * S]
  ], 14);
  const bumperGeo = new THREE.TorusGeometry(L.rNozzle * 0.96, 0.0055 * S, 8, 16);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rCap, 0], [L.rCap, 0.008 * S], [L.rCap * 0.84, 0.014 * S], [0, 0.014 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const nx = sgn * L.nozzleX;
    const ny = L.bowlBotY + 0.052 * S;

    const nozzle = markNamedPart(makeMesh(`eyewash_nozzle_${tag}`, nozzleBodyGeo, matBrass));
    nozzle.position.set(nx, ny, L.nozzleZ);
    animGroup.add(nozzle);

    const bumper = makeMesh(`eyewash_eyecup_${tag}`, bumperGeo, matRubber);
    bumper.rotation.x = Math.PI * 0.5;
    bumper.position.set(nx, L.nozzleTopY, L.nozzleZ);
    animGroup.add(bumper);

    const aerator = makeMesh(`eyewash_aerator_${tag}`, new THREE.CylinderGeometry(L.rNozzle * 0.72, L.rNozzle * 0.72, 0.005 * S, 12), matBowl);
    aerator.position.set(nx, L.nozzleTopY - 0.003 * S, L.nozzleZ);
    animGroup.add(aerator);

    const capPivot = markNamedPart(mountPivotAtLocal(`lid_${tag}_pivot`, animGroup, [nx, L.nozzleTopY + 0.004 * S, L.nozzleZ - L.rCap], {
      role: 'dust_cap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const capOff = makeOffsetGroup(capPivot, `lid_${tag}_open_offset`, { rot: [-openAmount * 1.75, 0, 0] });
    const capMesh = makeMesh(`eyewash_dust_cap_${tag}`, capGeo, matTrim);
    capMesh.position.set(0, 0, L.rCap);
    const capTab = makeMesh(`eyewash_cap_tab_${tag}`, makeRoundedBox(0.016 * S, 0.005 * S, 0.014 * S, 0.002 * S, 1, 2.4), matTrim);
    capTab.position.set(0, 0.003 * S, L.rCap * 1.95);
    capOff.add(capMesh, capTab);

    if (openAmount > 0.25) {
      const arcH = (0.095 + openAmount * 0.065) * S;
      const streamGeo = makeTaperedTube([
        [nx, L.nozzleTopY + 0.002 * S, L.nozzleZ],
        [nx * 0.78, L.nozzleTopY + arcH * 0.78, L.nozzleZ + 0.022 * S],
        [nx * 0.52, L.nozzleTopY + arcH, L.nozzleZ + 0.048 * S],
        [nx * 0.28, L.nozzleTopY + arcH * 0.55, L.nozzleZ + 0.072 * S],
        [nx * 0.16, L.bowlBotY + 0.032 * S, L.nozzleZ + 0.088 * S]
      ], [0.006 * S, 0.009 * S, 0.011 * S, 0.009 * S, 0.007 * S], 14, 8, { capEnds: true });
      const streamMesh = makeMesh(`eyewash_water_arc_${tag}`, streamGeo, matWater, false);
      animGroup.add(streamMesh);
      streamGeo.dispose();
    }
  }
  nozzleBodyGeo.dispose();
  bumperGeo.dispose();
  capGeo.dispose();

  // 7. Side Stay-Open Valve Stem & Hinged PUSH Paddle
  makeStrutBetween('eyewash_valve_arm_h', [0.035 * S, L.valveY, 0], [L.paddleX, L.valveY, 0.012 * S], 0.010 * S, matBowl, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('eyewash_valve_arm_v', [L.paddleX, L.valveY, 0.012 * S], [L.paddleX, L.paddleY, 0.012 * S], 0.009 * S, matBowl, { parent: animGroup, embed: 0.010 * S });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.paddleX, L.paddleY, 0.012 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.85, 0, 0] });

  const leverHub = makeMesh('eyewash_lever_hub', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.026 * S, 10), matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0], [0.048 * S, 0], [0.056 * S, 0.115 * S], [-0.056 * S, 0.115 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const paddleMesh = markNamedPart(makeMesh('eyewash_push_paddle', paddleGeo, matTrim));
  paddleMesh.position.set(0.012 * S, 0.006 * S, 0);
  leverOff.add(leverHub, paddleMesh);
  paddleGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_eyewash_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E8E4E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.44, w - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.82);
    ctx2d.lineTo(w * 0.32, h * 0.58);
    ctx2d.lineTo(w * 0.68, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 192, height: 192, roughness: 0.34, metalness: 0.04 });
  mountSurfaceDecal('eyewash_push_label', paddleMesh, matPushDecal, [0.088 * S, 0.088 * S], {
    face: '+z', offsetUV: [0, 0.004 * S], surfaceOffset: 0.0035 * S, parent: leverOff
  });

  // 8. Optional Emergency ANSI Safety Signboard, Rear Inspection Tag & LED Beacon
  let signFrameMesh = null;
  if (hasSafetySign) {
    makeStrutBetween('eyewash_sign_post', [0, L.valveY, L.drainZ], [0, L.signCenterY, L.signZ], 0.014 * S, matCoat, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('eyewash_sign_brace', [0, L.bowlBotY + 0.02 * S, -0.02 * S], [0, L.bowlBotY + 0.02 * S, L.signZ + 0.01 * S], 0.011 * S, matDark, { parent: animGroup, embed: 0.012 * S });

    signFrameMesh = markNamedPart(makeMesh(
      'eyewash_safety_sign_board',
      bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.022 * S, 0.008 * S, 2, L.smoothness)),
      matCoat
    ));
    signFrameMesh.position.set(0, L.signCenterY, L.signZ);
    animGroup.add(signFrameMesh);

    const matSignFront = makeCanvasDecal('mat_eyewash_sign_front', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#188246';
      ctx2d.fillRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);

      // Stylized medical cross
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(58, 56, 22, 68);
      ctx2d.fillRect(35, 79, 68, 22);

      // Stylized eye + droplets icon
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.64, h * 0.38, 58, 28, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.64, h * 0.38, 14, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('EMERGENCY EYEWASH', w * 0.5, h * 0.80, w - 68);
    }, { width: 512, height: 320, roughness: 0.32, metalness: 0.04 });
    mountSurfaceDecal('eyewash_sign_front_decal', signFrameMesh, matSignFront, [L.signW * 0.90, L.signH * 0.88], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const matSignBack = makeCanvasDecal('mat_eyewash_sign_back', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EBF0F2';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2E3540';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#188246';
      ctx2d.fillRect(18, 18, w - 36, 44);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('WEEKLY FLUSH LOG', w * 0.5, 48, w - 48);
      ctx2d.strokeStyle = '#6E7A88';
      ctx2d.lineWidth = 3;
      for (let row = 0; row < 4; row++) {
        const ry = 88 + row * 34;
        ctx2d.beginPath();
        ctx2d.moveTo(28, ry);
        ctx2d.lineTo(w - 28, ry);
        ctx2d.stroke();
      }
    }, { width: 256, height: 224, roughness: 0.45, metalness: 0.02 });
    mountSurfaceDecal('eyewash_sign_back_tag', signFrameMesh, matSignBack, [L.signW * 0.58, L.signH * 0.68], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const beaconBase = makeMesh('eyewash_beacon_housing', makeRoundedBox(0.11 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5), matDark);
    beaconBase.position.set(0, L.signCenterY + L.signH * 0.5 + 0.008 * S, L.signZ);
    const beaconLed = markNamedPart(makeMesh('eyewash_status_beacon', makeRoundedBox(0.088 * S, 0.016 * S, 0.024 * S, 0.006 * S, 2, 2.4), matGlow, false));
    beaconLed.position.set(0, L.signCenterY + L.signH * 0.5 + 0.024 * S, L.signZ);
    animGroup.add(beaconBase, beaconLed);
  }

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.bowlRimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.bowlBotY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('pipe_inlet', animGroup, [0, L.valveY * 0.36, L.drainZ - 0.044 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([flangeMesh, pipeMesh, valveBlock, drainPipe], {
    name: 'col_eyewash_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bowlMesh, paddleMesh], {
    name: 'col_eyewash_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (signFrameMesh) {
    addAutoCollider(signFrameMesh, {
      name: 'col_eyewash_sign',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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