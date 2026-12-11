// Asset: curved_copper_pipe | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: center (locked)
export const meta = {
  id: 'curved_copper_pipe',
  name: 'Curved Copper Pipe',
  pack: 'steampunk',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'any',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['pipe', 'copper', 'elbow', 'steampunk', 'machinery', 'industrial', 'valve'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Bottom flanged inlet port (-Y) for modular steampunk pipe runs',
    port_b: 'Front flanged outlet port (+Z) for modular steampunk pipe runs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'verdigris_patina', 'boiler_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bendRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.38,
      max: 0.68,
      step: 0.06
    },
    flangeBolts: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasPressureGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Burnished Copper Elbow',
      values: { colorway: 'burnished_copper', accentColor: '', bendRadius: 0.52, flangeBolts: 6, hasPressureGauge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boiler Elbow',
      values: { colorway: 'boiler_iron', accentColor: '', bendRadius: 0.38, flangeBolts: 4, hasPressureGauge: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 8-Bolt Conduit',
      values: { colorway: 'burnished_copper', accentColor: '', bendRadius: 0.68, flangeBolts: 8, hasPressureGauge: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pressurized Verdigris Night',
      values: { colorway: 'verdigris_patina', accentColor: '#00E5FF', bendRadius: 0.52, flangeBolts: 8, hasPressureGauge: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Swept Patina Bend',
      values: { colorway: 'verdigris_patina', accentColor: '#FF9E2C', bendRadius: 0.58, flangeBolts: 6, hasPressureGauge: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steampunk_pressure_boiler',
    'brass_junction_manifold',
    'industrial_steam_valve',
    'copper_exhaust_stack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'verdigris_patina', 'boiler_iron'], 'burnished_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bendRadius = clamp(options.bendRadius, 0.38, 0.68, 0.52);
  const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bendRadius, flangeBolts, hasPressureGauge, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    burnished_copper: { copper: '#C87544', brass: '#D4A24C', wheel: '#C93B4B', iron: '#3A414A', rubber: '#2B2E33', glow: '#FF9E2C' },
    verdigris_patina: { copper: '#5C8F78', brass: '#C8A055', wheel: '#D4A24C', iron: '#2F3A3A', rubber: '#262B2C', glow: '#00E5FF' },
    boiler_iron:      { copper: '#6E5A4F', brass: '#B8C4D0', wheel: '#D95D39', iron: '#2D333B', rubber: '#23262B', glow: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPipe = 0.125 * S;
  const rFlange = rPipe * 1.56;
  const rBoltCircle = rPipe * 1.34;
  const rBend = bendRadius * S;
  const stubLen = 0.16 * S;
  const arcCenterY = -(rBend - stubLen) * 0.5;
  const arcCenterZ = (rBend - stubLen) * 0.5;
  const portAY = arcCenterY - stubLen;
  const portAZ = arcCenterZ - rBend;
  const portBY = arcCenterY + rBend;
  const portBZ = arcCenterZ + stubLen;
  const valveZ = arcCenterZ + 0.01 * S;
  const valveBaseY = portBY + rPipe * 0.86;
  const valveWheelY = valveBaseY + 0.24 * S;
  const rWheel = 0.155 * S;
  const rGauge = 0.082 * S;
  const L = strictLayout({
    S, rPipe, rFlange, rBoltCircle, rBend, stubLen,
    arcCenterY, arcCenterZ, portAY, portAZ, portBY, portBZ,
    valveZ, valveBaseY, valveWheelY, rWheel, rGauge
  });

  const matCopper = makeMat('mat_pipe_copper', 'primary_surface', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_pipe_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrassSpin = makeMat('mat_pipe_brass_spin', 'secondary_trim', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matWheel = makeMat('mat_pipe_wheel', 'metal_hardware', {
    color: pal.wheel, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.74, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_pipe_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_pipe_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pipe_glass', 'glass_clear', {
    color: '#9BE2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pipe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pipe_copper) matByName.mat_pipe_copper.color.set(p.copper);
    if (matByName.mat_pipe_brass) matByName.mat_pipe_brass.color.set(p.brass);
    if (matByName.mat_pipe_brass_spin) matByName.mat_pipe_brass_spin.color.set(p.brass);
    if (matByName.mat_pipe_wheel) matByName.mat_pipe_wheel.color.set(p.wheel);
    if (matByName.mat_pipe_iron) matByName.mat_pipe_iron.color.set(p.iron);
    if (matByName.mat_pipe_rubber) matByName.mat_pipe_rubber.color.set(p.rubber);
    if (matByName.mat_pipe_glow) {
      matByName.mat_pipe_glow.color.set(g);
      setDayEmissive(matByName.mat_pipe_glow, g, 0.22);
      setNightEmissive(matByName.mat_pipe_glow, g, 1.45);
    }
  });

  const evalArcPoint = (theta) => [
    0,
    L.arcCenterY + L.rBend * Math.sin(theta),
    L.arcCenterZ - L.rBend * Math.cos(theta)
  ];

  // 1. Primary 90-degree Curved Copper Pipe Body
  const pipePts = [[0, L.portAY + 0.015 * S, L.portAZ]];
  const arcSteps = 14;
  for (let i = 0; i <= arcSteps; i++) {
    pipePts.push(evalArcPoint((i / arcSteps) * (Math.PI * 0.5)));
  }
  pipePts.push([0, L.portBY, L.portBZ - 0.015 * S]);

  const pipeGeo = makeTaperedTube(pipePts, L.rPipe, 28, 16, { capEnds: true });
  const pipeMesh = markNamedPart(makeMesh('pipe_elbow_body', pipeGeo, matCopper));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // 2. Flanged Couplings, Matte Rubber Gaskets & Recessed Dark Bores
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.036 * S],
    [L.rPipe * 1.18, 0.044 * S],
    [L.rPipe * 1.12, 0.095 * S],
    [L.rPipe * 0.96, 0.095 * S],
    [0, 0.095 * S]
  ], 18));
  const gasketGeo = makeLatheProfile([
    [L.rPipe * 0.78, 0],
    [L.rFlange * 0.94, 0],
    [L.rFlange * 0.94, 0.010 * S],
    [L.rPipe * 0.78, 0.010 * S],
    [L.rPipe * 0.78, 0]
  ], 18);
  const boreGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe * 0.76, 0],
    [L.rPipe * 0.76, 0.014 * S],
    [L.rPipe * 0.86, 0.014 * S],
    [L.rPipe * 0.86, 0.002 * S],
    [0, 0.002 * S]
  ], 16);

  // Port A (Bottom inlet facing -Y)
  const flangeA = markNamedPart(makeMesh('pipe_flange_a', flangeGeo, matBrass));
  flangeA.position.set(0, L.portAY + 0.010 * S, L.portAZ);
  animGroup.add(flangeA);

  const gasketA = makeMesh('pipe_gasket_a', gasketGeo, matRubber);
  gasketA.position.set(0, L.portAY, L.portAZ);
  animGroup.add(gasketA);

  const boreA = makeMesh('pipe_bore_a', boreGeo, matIron);
  boreA.position.set(0, L.portAY - 0.003 * S, L.portAZ);
  animGroup.add(boreA);

  // Port B (Front outlet facing +Z)
  const flangeB = markNamedPart(makeMesh('pipe_flange_b', flangeGeo, matBrass));
  flangeB.rotation.x = -Math.PI * 0.5;
  flangeB.position.set(0, L.portBY, L.portBZ - 0.010 * S);
  animGroup.add(flangeB);

  const gasketB = makeMesh('pipe_gasket_b', gasketGeo, matRubber);
  gasketB.rotation.x = -Math.PI * 0.5;
  gasketB.position.set(0, L.portBY, L.portBZ);
  animGroup.add(gasketB);

  const boreB = makeMesh('pipe_bore_b', boreGeo, matIron);
  boreB.rotation.x = -Math.PI * 0.5;
  boreB.position.set(0, L.portBY, L.portBZ + 0.003 * S);
  animGroup.add(boreB);

  flangeGeo.dispose();
  gasketGeo.dispose();
  boreGeo.dispose();

  // 3. Flange Hex Bolts (Structure Knob: flangeBolts = 4..8)
  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.056 * S, 6);
  for (let i = 0; i < flangeBolts; i++) {
    const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
    const bx = Math.cos(ang) * L.rBoltCircle;
    const bz = Math.sin(ang) * L.rBoltCircle;

    const boltA = makeMesh(`pipe_bolt_a_${i + 1}`, boltGeo, matIron);
    boltA.position.set(bx, L.portAY + 0.032 * S, L.portAZ + bz);
    animGroup.add(boltA);

    const boltB = makeMesh(`pipe_bolt_b_${i + 1}`, boltGeo, matIron);
    boltB.rotation.x = Math.PI * 0.5;
    boltB.position.set(bx, L.portBY + bz, L.portBZ - 0.032 * S);
    animGroup.add(boltB);
  }
  boltGeo.dispose();

  // 4. Segmented Reinforcement Collars & Back-3/4 Drain Petcock
  const collarGeo = new THREE.TorusGeometry(L.rPipe * 1.03, 0.018 * S, 8, 18);
  const collarAngles = [Math.PI * 0.125, Math.PI * 0.25, Math.PI * 0.375];
  for (const [idx, theta] of collarAngles.entries()) {
    const [cx, cy, cz] = evalArcPoint(theta);
    const collar = markNamedPart(makeMesh(`pipe_collar_${idx + 1}`, collarGeo, idx === 1 ? matIron : matBrass));
    collar.position.set(cx, cy, cz);
    collar.rotation.x = Math.PI * 0.5 - theta;
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // Back-3/4 Drain Petcock at outer 30-deg bend
  const drainTheta = Math.PI * 0.18;
  const [dx, dy, dz] = evalArcPoint(drainTheta);
  const drainNy = Math.sin(drainTheta);
  const drainNz = -Math.cos(drainTheta);
  const drainGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S],
    [0.018 * S, 0.038 * S], [0.018 * S, 0.068 * S],
    [0.026 * S, 0.074 * S], [0, 0.078 * S]
  ], 10);
  const drainPlug = markNamedPart(makeMesh('pipe_rear_drain_plug', drainGeo, matBrass));
  drainPlug.position.set(dx, dy + drainNy * (L.rPipe - 0.012 * S), dz + drainNz * (L.rPipe - 0.012 * S));
  drainPlug.rotation.x = -(Math.PI * 0.5 - drainTheta);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  // 5. Top Valve Bonnet, Illuminated Sight-Glass Ring & Rotary Handwheel (rotor_pivot)
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.065 * S, 0.16 * S, 0.014 * S, 2, 2.5));
  const valveSaddle = markNamedPart(makeMesh('pipe_valve_saddle', saddleGeo, matIron));
  valveSaddle.position.set(0, L.valveBaseY + 0.008 * S, L.valveZ);
  animGroup.add(valveSaddle);
  saddleGeo.dispose();

  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S],
    [0.040 * S, 0.044 * S], [0.040 * S, 0.088 * S],
    [0.048 * S, 0.096 * S], [0.048 * S, 0.118 * S],
    [0.028 * S, 0.128 * S], [0, 0.128 * S]
  ], 14);
  const valveBonnet = markNamedPart(makeMesh('pipe_valve_bonnet', bonnetGeo, matBrass));
  valveBonnet.position.set(0, L.valveBaseY + 0.035 * S, L.valveZ);
  animGroup.add(valveBonnet);
  bonnetGeo.dispose();

  const sightGlowGeo = new THREE.TorusGeometry(0.043 * S, 0.011 * S, 8, 16);
  sightGlowGeo.rotateX(Math.PI * 0.5);
  const sightGlow = markNamedPart(makeMesh('pipe_sight_glow', sightGlowGeo, matGlow, false));
  sightGlow.position.set(0, L.valveBaseY + 0.100 * S, L.valveZ);
  animGroup.add(sightGlow);
  sightGlowGeo.dispose();

  const sightGlassGeo = new THREE.CylinderGeometry(0.054 * S, 0.054 * S, 0.034 * S, 16);
  const sightGlass = makeMesh('pipe_sight_glass', sightGlassGeo, matGlass, false);
  sightGlass.position.set(0, L.valveBaseY + 0.100 * S, L.valveZ);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.11 * S], [0, 0.11 * S]
  ], 10);
  const valveStem = makeMesh('pipe_valve_stem', stemGeo, matIron);
  valveStem.position.set(0, L.valveBaseY + 0.145 * S, L.valveZ);
  animGroup.add(valveStem);
  stemGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveWheelY, L.valveZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, 20);
  wheelRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('pipe_valve_rim', wheelRimGeo, matWheel)));
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.036 * S, 0.018 * S],
    [0.022 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  rotorPivot.add(makeMesh('pipe_valve_hub', wheelHubGeo, matBrassSpin));
  wheelHubGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const spoke1 = makeMesh('pipe_valve_spoke_1', spokeGeo, matBrassSpin);
  const spoke2 = makeMesh('pipe_valve_spoke_2', spokeGeo, matBrassSpin);
  spoke2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(spoke1, spoke2);
  spokeGeo.dispose();

  // 6. Optional Pressure Gauge, Dial Decal, Bypass Line & Mounting Brackets
  if (hasPressureGauge) {
    const midTheta = Math.PI * 0.25;
    const [mx, my, mz] = evalArcPoint(midTheta);
    const gaugeX = L.rPipe + 0.095 * S;
    const gaugeY = my + 0.02 * S;
    const gaugeZ = mz + 0.02 * S;

    const gaugeStem = makeStrutBetween(
      'pipe_gauge_stem',
      [mx + L.rPipe * 0.78, my, mz],
      [gaugeX, gaugeY, gaugeZ - 0.015 * S],
      [0.016 * S, 0.014 * S],
      matBrass,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(gaugeStem);

    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.030 * S],
      [L.rGauge * 0.92, -0.030 * S],
      [L.rGauge, -0.020 * S],
      [L.rGauge, 0.024 * S],
      [L.rGauge * 0.88, 0.024 * S],
      [0, 0.024 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pipe_gauge_body', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(gaugeX, gaugeY, gaugeZ);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_pipe_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B2E33';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2B2E33';
        ctx2d.lineWidth = t % 2 === 0 ? 7 : 4;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + w * 0.25, w * 0.48);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 9;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - w * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B2E33';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.05,
      dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const dialDiam = L.rGauge * 1.54;
    mountSurfaceDecal('pipe_gauge_dial', gaugeBody, matDialDecal, [dialDiam, dialDiam], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.90, 0.011 * S, 8, 18);
    const bezel = makeMesh('pipe_gauge_bezel', bezelGeo, matIron);
    bezel.position.set(gaugeX, gaugeY, gaugeZ + 0.026 * S);
    animGroup.add(bezel);
    bezelGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.84, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.38);
    lensGeo.rotateX(Math.PI * 0.5);
    const lens = makeMesh('pipe_gauge_glass', lensGeo, matGlass, false);
    lens.position.set(gaugeX, gaugeY, gaugeZ + 0.014 * S);
    animGroup.add(lens);
    lensGeo.dispose();

    // Inner-Curve Secondary Copper Bypass Line
    const bypassPts = [
      [0, L.arcCenterY + 0.01 * S, L.portAZ + L.rPipe * 0.78],
      [0, L.arcCenterY + L.rBend * 0.44, L.arcCenterZ - L.rBend * 0.44],
      [0, L.portBY - L.rPipe * 0.78, L.arcCenterZ - 0.01 * S]
    ];
    const bypassGeo = makeTaperedTube(bypassPts, 0.022 * S, 14, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('pipe_bypass_tube', bypassGeo, matCopper)));
    bypassGeo.dispose();

    // Twin Cast-Iron Mounting Bracket Foot Tabs on Outer Flank (-X)
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.048 * S, 0.088 * S, 0.010 * S, 1, 2.6));
    const lowPos = evalArcPoint(Math.PI * 0.125);
    const highPos = evalArcPoint(Math.PI * 0.375);
    for (const [bIdx, bp] of [[1, lowPos], [2, highPos]]) {
      const brk = makeMesh(`pipe_mount_bracket_${bIdx}`, bracketGeo, matIron);
      brk.position.set(-L.rPipe - 0.018 * S, bp[1], bp[2]);
      animGroup.add(brk);
    }
    bracketGeo.dispose();
  }

  addSocket('port_a', animGroup, [0, L.portAY, L.portAZ], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0, L.portBY, L.portBZ], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_copper_pipe_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}