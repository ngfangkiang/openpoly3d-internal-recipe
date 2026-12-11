// Asset: spoke_valve_wheel | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy industrial flanged gate valve with hero spoke handwheel (rotor_pivot Z),
// dual 0.25m pipe ports (port_a/port_b), bolted rear cover, and optional top pressure gauge.

export const meta = {
  id: 'spoke_valve_wheel',
  name: 'Spoke Valve Wheel',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['valve', 'wheel', 'spoke', 'pipe', 'factory', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left (-X) flanged pipe intake port (0.25m standard OD)',
    port_b: 'Right (+X) flanged pipe outlet port (0.25m standard OD)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_iron',
      options: ['crimson_iron', 'steampunk_brass', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spokeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.06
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Iron 5-Spoke',
      values: {
        colorway: 'crimson_iron',
        accentColor: '',
        spokeCount: 5,
        wheelDiameter: 0.62,
        hasPressureGauge: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact 3-Spoke Inline',
      values: {
        colorway: 'hazard_yellow',
        accentColor: '',
        spokeCount: 3,
        wheelDiameter: 0.48,
        hasPressureGauge: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Brass 6-Spoke',
      values: {
        colorway: 'steampunk_brass',
        accentColor: '',
        spokeCount: 6,
        wheelDiameter: 0.78,
        hasPressureGauge: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Active Pressure Valve',
      values: {
        colorway: 'crimson_iron',
        accentColor: '#00E5FF',
        spokeCount: 5,
        wheelDiameter: 0.66,
        hasPressureGauge: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide 4-Spoke Brass Wheel',
      values: {
        colorway: 'steampunk_brass',
        accentColor: '#FF9E2C',
        spokeCount: 4,
        wheelDiameter: 0.72,
        hasPressureGauge: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'flanged_pipe_elbow',
    'industrial_pressure_tank',
    'steam_gauge_manifold',
    'cast_iron_gate_valve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_iron', 'steampunk_brass', 'hazard_yellow'], 'crimson_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spokeCount = clampInt(options.spokeCount, 3, 6, 5);
  const wheelDiameter = clamp(options.wheelDiameter, 0.48, 0.78, 0.62);
  const hasPressureGauge = options.hasPressureGauge !== undefined ? Boolean(options.hasPressureGauge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spokeCount, wheelDiameter, hasPressureGauge, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_iron: {
      wheel: '#C93B4B',
      body: '#3A414A',
      machined: '#D4A24C',
      base: '#282D35',
      glow: '#FF9E2C'
    },
    steampunk_brass: {
      wheel: '#D4A24C',
      body: '#4A3F38',
      machined: '#B8C4D0',
      base: '#2C2724',
      glow: '#00E5FF'
    },
    hazard_yellow: {
      wheel: '#E5A924',
      body: '#323842',
      machined: '#B8C4D0',
      base: '#22262E',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = wheelDiameter * 0.5 * S;
  const rRimTube = 0.030 * S;
  const rHub = 0.082 * S;
  const rBody = 0.175 * S;
  const rPipe = 0.125 * S;
  const rFlange = 0.195 * S;
  const halfSpanX = 0.38 * S;
  const baseW = 0.72 * S;
  const baseH = 0.085 * S;
  const baseD = 0.44 * S;
  const axleY = Math.max(0.46 * S, rWheel + rRimTube + 0.09 * S);
  const wheelZ = 0.36 * S;
  const rGauge = 0.095 * S;
  const gaugeY = axleY + rWheel + 0.14 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD,
    rWheel, rRimTube, rHub, rBody, rPipe, rFlange, halfSpanX,
    axleY, wheelZ, rGauge, gaugeY
  });

  const matWheel = makeMat('mat_valve_wheel', 'primary_surface', {
    color: pal.wheel,
    roughness: 0.34,
    metalness: 0.24,
    hdrMetalness: 0.42,
    aoAxis: 'radial_z',
    weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_valve_body', 'metal_hardware', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.82,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matMachined = makeMat('mat_valve_machined', 'metal_hardware', {
    color: pal.machined,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWheelMachined = makeMat('mat_valve_wheel_hw', 'metal_hardware', {
    color: pal.machined,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matBase = makeMat('mat_valve_base', 'stone_mineral', {
    color: pal.base,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_valve_glass', 'glass_clear', {
    color: '#A8E0F8',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_valve_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
    if (matByName.mat_valve_body) matByName.mat_valve_body.color.set(p.body);
    if (matByName.mat_valve_machined) matByName.mat_valve_machined.color.set(p.machined);
    if (matByName.mat_valve_wheel_hw) matByName.mat_valve_wheel_hw.color.set(p.machined);
    if (matByName.mat_valve_base) matByName.mat_valve_base.color.set(p.base);
    if (matByName.mat_valve_beacon) {
      matByName.mat_valve_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_valve_beacon, gHex, 0.24);
      setNightEmissive(matByName.mat_valve_beacon, gHex, 1.55);
    }
    if (matByName.mat_valve_gauge_decal) {
      setDayEmissive(matByName.mat_valve_gauge_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_valve_gauge_decal, gHex, 1.15);
    }
  });

  // 1. Base Plinth, Saddles & Anchor Bolts
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, 2.5);
  const plinthMesh = markNamedPart(makeMesh('valve_plinth_base', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const saddleH = L.axleY - L.rPipe - L.baseH + 0.036 * S;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, saddleH, 0.22 * S, 0.016 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const saddle = markNamedPart(makeMesh(`valve_saddle_${sgn > 0 ? 'r' : 'l'}`, saddleGeo, matBody));
    saddle.position.set(sgn * 0.22 * S, L.baseH + saddleH * 0.5 - 0.012 * S, 0);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * 0.028 * S, Math.sin(a) * 0.028 * S]);
  }
  const anchorBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, 0.026 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`valve_anchor_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matMachined);
      bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.008 * S, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Central Cast-Iron Valve Chamber & Twin Flanged Pipe Ports
  const bodyProfile = [
    [0, -0.18 * S],
    [L.rPipe * 1.06, -0.18 * S],
    [L.rBody * 0.92, -0.11 * S],
    [L.rBody, -0.04 * S],
    [L.rBody, 0.04 * S],
    [L.rBody * 0.92, 0.11 * S],
    [L.rPipe * 1.06, 0.18 * S],
    [0, 0.18 * S]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, 18);
  bodyGeo.rotateZ(-Math.PI * 0.5);
  const bodyMesh = markNamedPart(makeMesh('valve_body_core', bodyGeo, matBody));
  bodyMesh.position.set(0, L.axleY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const pipeNeckGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe, 0],
    [L.rPipe, 0.21 * S],
    [L.rPipe * 1.08, 0.22 * S],
    [0, 0.22 * S]
  ], 16);
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.048 * S],
    [L.rPipe * 1.12, 0.052 * S],
    [0, 0.052 * S]
  ], 18);
  const flangeBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hexPts.map(([x, y]) => [x * 0.72, y * 0.72]),
    0.068 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const neck = makeMesh(`valve_pipe_neck_${tag}`, pipeNeckGeo, matBody);
    neck.rotation.z = -sgn * Math.PI * 0.5;
    neck.position.set(sgn * 0.14 * S, L.axleY, 0);
    animGroup.add(neck);

    const flange = markNamedPart(makeMesh(`valve_flange_${tag}`, flangeGeo, matBody));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.halfSpanX - 0.048 * S), L.axleY, 0);
    animGroup.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const bAng = (bi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const fBolt = makeMesh(`valve_flange_bolt_${tag}_${bi + 1}`, flangeBoltGeo, matMachined);
      fBolt.position.set(
        sgn * (L.halfSpanX - 0.024 * S),
        L.axleY + Math.sin(bAng) * (L.rFlange * 0.80),
        Math.cos(bAng) * (L.rFlange * 0.80)
      );
      animGroup.add(fBolt);
    }
  }
  pipeNeckGeo.dispose();
  flangeGeo.dispose();
  flangeBoltGeo.dispose();

  // 3. Forward Bonnet, Packing Gland & Back-3/4 Inspection Cover
  const bonnetPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    bonnetPts.push([Math.cos(a) * 0.138 * S, Math.sin(a) * 0.138 * S]);
  }
  const bonnetCollarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bonnetPts, 0.046 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }));
  const bonnetCollar = markNamedPart(makeMesh('valve_bonnet_collar', bonnetCollarGeo, matBody));
  bonnetCollar.position.set(0, L.axleY, 0.168 * S);
  animGroup.add(bonnetCollar);
  bonnetCollarGeo.dispose();

  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.088 * S, 0.06 * S],
    [0.066 * S, 0.11 * S],
    [0.072 * S, 0.13 * S],
    [0, 0.13 * S]
  ], 14);
  bonnetGeo.rotateX(Math.PI * 0.5);
  const bonnetMesh = markNamedPart(makeMesh('valve_bonnet_housing', bonnetGeo, matBody));
  bonnetMesh.position.set(0, L.axleY, 0.18 * S);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.042 * S],
    [0.030 * S, 0.046 * S],
    [0.030 * S, 0.115 * S],
    [0, 0.115 * S]
  ], 14);
  glandGeo.rotateX(Math.PI * 0.5);
  const glandMesh = markNamedPart(makeMesh('valve_packing_gland', glandGeo, matMachined));
  glandMesh.position.set(0, L.axleY, 0.285 * S);
  animGroup.add(glandMesh);
  glandGeo.dispose();

  const rearCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.045 * S, 0.012 * S, 2, 2.5));
  const rearCover = markNamedPart(makeMesh('valve_rear_cover', rearCoverGeo, matBody));
  rearCover.position.set(0, L.axleY, -0.168 * S);
  animGroup.add(rearCover);
  rearCoverGeo.dispose();

  const rearBoltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hexPts.map(([x, y]) => [x * 0.65, y * 0.65]),
    0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  for (const [ri, rx, ry] of [[1, -0.078 * S, 0.068 * S], [2, 0.078 * S, 0.068 * S], [3, -0.078 * S, -0.068 * S], [4, 0.078 * S, -0.068 * S]]) {
    const rBolt = makeMesh(`valve_rear_bolt_${ri}`, rearBoltGeo, matMachined);
    rBolt.position.set(rx, L.axleY + ry, -0.190 * S);
    animGroup.add(rBolt);
  }
  rearBoltGeo.dispose();

  const matSpecPlate = makeCanvasDecal('mat_valve_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(16, 16, w - 32, 30);
    ctx2d.fillStyle = '#181C24';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX 450 PSI', w * 0.5, 38, w - 40);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('VALVE-09A', w * 0.5, 84, w - 40);
    ctx2d.fillStyle = '#9AA6B8';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('DN250 · CW SHUT', w * 0.5, 110, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('valve_rear_spec_plate', rearCover, matSpecPlate, [0.145 * S, 0.078 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hero Spoke Valve Wheel Assembly (rotor_pivot, Z-axis continuous rotation)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.wheelZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rimGeo = new THREE.TorusGeometry(L.rWheel, L.rRimTube, 14, 32);
  const rimMesh = markNamedPart(makeMesh('valve_wheel_rim', rimGeo, matWheel));
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.055 * S],
    [L.rHub * 0.92, -0.055 * S],
    [L.rHub, -0.025 * S],
    [L.rHub, 0.025 * S],
    [L.rHub * 0.78, 0.048 * S],
    [0, 0.048 * S]
  ], 16);
  hubGeo.rotateX(Math.PI * 0.5);
  const hubMesh = markNamedPart(makeMesh('valve_wheel_hub', hubGeo, matWheel));
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const capNutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    hexPts.map(([x, y]) => [x * 1.45, y * 1.45]),
    0.036 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const capNut = markNamedPart(makeMesh('valve_wheel_cap_nut', capNutGeo, matWheelMachined));
  capNut.position.set(0, 0, 0.046 * S);
  rotorPivot.add(capNut);
  capNutGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.068 * S, 0.015 * S, 1, 2.5));
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2 + Math.PI * 0.5;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const pStart = [ca * (L.rHub * 0.70), sa * (L.rHub * 0.70), 0];
    const pEnd = [ca * (L.rWheel - L.rRimTube * 0.30), sa * (L.rWheel - L.rRimTube * 0.30), 0];
    makeStrutBetween(`valve_wheel_spoke_${i + 1}`, pStart, pEnd, [0.023 * S, 0.017 * S], matWheel, {
      embed: 0.008 * S,
      radialSeg: 10,
      parent: rotorPivot
    });

    const knuckle = makeMesh(`valve_wheel_grip_${i + 1}`, knuckleGeo, matWheelMachined);
    knuckle.position.set(ca * L.rWheel, sa * L.rWheel, 0);
    knuckle.rotation.z = ang;
    rotorPivot.add(knuckle);
  }
  knuckleGeo.dispose();

  // Asymmetric ergonomic spinner handle on top spoke (inside rim envelope)
  const spinnerGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.025 * S],
    [0.024 * S, 0.035 * S],
    [0.028 * S, 0.065 * S],
    [0.022 * S, 0.088 * S],
    [0, 0.092 * S]
  ], 12);
  spinnerGeo.rotateX(Math.PI * 0.5);
  const spinnerMesh = markNamedPart(makeMesh('valve_wheel_spinner_knob', spinnerGeo, matWheelMachined));
  spinnerMesh.position.set(0, L.rWheel * 0.86, 0.016 * S);
  rotorPivot.add(spinnerMesh);
  spinnerGeo.dispose();

  // 5. Optional Top-Mounted Brass Pressure Gauge & Status Beacon
  if (hasPressureGauge) {
    const stemBotY = L.axleY + L.rBody - 0.020 * S;
    const stemTopY = L.gaugeY - L.rGauge + 0.018 * S;
    const stemH = Math.max(0.08 * S, stemTopY - stemBotY);
    const stemGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0],
      [0.038 * S, 0.03 * S],
      [0.022 * S, 0.035 * S],
      [0.022 * S, stemH * 0.45],
      [0.034 * S, stemH * 0.48],
      [0.034 * S, stemH * 0.60],
      [0.022 * S, stemH * 0.63],
      [0.022 * S, stemH],
      [0, stemH]
    ], 12);
    const stemMesh = markNamedPart(makeMesh('valve_gauge_stem', stemGeo, matMachined));
    stemMesh.position.set(0, stemBotY, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const gaugeDepth = 0.072 * S;
    const gaugeBodyGeo = makeLatheProfile([
      [0, -gaugeDepth * 0.5],
      [L.rGauge * 0.90, -gaugeDepth * 0.5],
      [L.rGauge, -gaugeDepth * 0.34],
      [L.rGauge, gaugeDepth * 0.36],
      [L.rGauge * 0.88, gaugeDepth * 0.5],
      [0, gaugeDepth * 0.5]
    ], 20);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('valve_gauge_body', gaugeBodyGeo, matMachined));
    gaugeBody.position.set(0, L.gaugeY, 0);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.89, 0.012 * S, 8, 22);
    const bezelMesh = makeMesh('valve_gauge_bezel', bezelGeo, matBody);
    bezelMesh.position.set(0, L.gaugeY, gaugeDepth * 0.5 + 0.002 * S);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F5F0E1';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2A303A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();

      for (let t = 0; t <= 10; t++) {
        const a = Math.PI * 0.78 + (t / 10) * Math.PI * 1.44;
        const r0 = rad * (t % 2 === 0 ? 0.68 : 0.78);
        const r1 = rad * 0.88;
        ctx2d.strokeStyle = t >= 8 ? '#C93B4B' : '#2A303A';
        ctx2d.lineWidth = t % 2 === 0 ? 6 : 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#2A303A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + rad * 0.52, rad * 1.1);

      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 9;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.42);
      ctx2d.stroke();

      ctx2d.fillStyle = '#2A303A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.28,
      metalness: 0.05,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('valve_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.56, L.rGauge * 1.56], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.006 * S, 20);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = makeMesh('valve_gauge_glass', lensGeo, matGlass, false);
    lensMesh.position.set(0, L.gaugeY, gaugeDepth * 0.5 + 0.010 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const beaconMesh = makeMesh('valve_status_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matBeacon, false);
    beaconMesh.position.set(0, L.gaugeY + L.rGauge + 0.014 * S, 0);
    animGroup.add(beaconMesh);
  }

  // 6. Standard Pipe Ports & Analytical Colliders
  addSocket('port_a', animGroup, [-L.halfSpanX, L.axleY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.halfSpanX, L.axleY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, bodyMesh], {
    name: 'col_valve_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_valve_wheel',
    type: 'box',
    parentNode: rotorPivot,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}