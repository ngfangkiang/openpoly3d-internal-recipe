// Asset: undersea_pipeline_valve | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Primary: mudmat skid + flanged subsea spool + bolted gate chamber + rotary handwheel + ROV cage

export const meta = {
  id: 'undersea_pipeline_valve',
  name: 'Undersea Pipeline Valve',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['undersea', 'subsea', 'pipeline', 'valve', 'industrial', 'machinery', 'offshore'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left high-pressure subsea pipeline flange inlet (-X)',
    port_b: 'Right high-pressure subsea pipeline flange outlet (+X)',
    custom_rov_dock: 'Front ROV torque bucket and diagnostic interface (+Z)'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'subsea_yellow',
      options: ['subsea_yellow', 'abyssal_teal', 'hazard_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flangeBolts: {
      type: 'number',
      group: 'proportion',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasRovCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wheelOpenTurns: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Offshore ROV Yellow',
      values: { colorway: 'subsea_yellow', accentColor: '', flangeBolts: 8, hasRovCage: true, wheelOpenTurns: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Spool',
      values: { colorway: 'abyssal_teal', accentColor: '', flangeBolts: 6, hasRovCage: false, wheelOpenTurns: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 12-Bolt Manifold',
      values: { colorway: 'hazard_crimson', accentColor: '', flangeBolts: 12, hasRovCage: true, wheelOpenTurns: 0.75, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Abyssal Active Beacon',
      values: { colorway: 'subsea_yellow', accentColor: '#00E5FF', flangeBolts: 10, hasRovCage: true, wheelOpenTurns: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Teal Bypass',
      values: { colorway: 'abyssal_teal', accentColor: '#FF9E2C', flangeBolts: 8, hasRovCage: false, wheelOpenTurns: 1.0, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'subsea_pipeline_junction',
    'underwater_rov_drone',
    'deep_sea_pressure_tank',
    'offshore_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['subsea_yellow', 'abyssal_teal', 'hazard_crimson'], 'subsea_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flangeBolts = clampInt(options.flangeBolts, 6, 12, 8);
  const hasRovCage = options.hasRovCage !== undefined ? Boolean(options.hasRovCage) : true;
  const wheelOpenTurns = clamp(options.wheelOpenTurns, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, flangeBolts, hasRovCage, wheelOpenTurns, nightMode, scale: scaleVal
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
    subsea_yellow:  { paint: '#E8B024', iron: '#333D47', wheel: '#D9483B', brass: '#D4A24C', zinc: '#B8C4D0', skid: '#282F36', glow: '#00E5FF' },
    abyssal_teal:   { paint: '#2D6E73', iron: '#2C333D', wheel: '#E69F2E', brass: '#D4A24C', zinc: '#AEBAC6', skid: '#242A30', glow: '#FF9E2C' },
    hazard_crimson: { paint: '#C93B4B', iron: '#363E48', wheel: '#E8B024', brass: '#D4A24C', zinc: '#B8C4D0', skid: '#262B33', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.subsea_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    skidW: 1.56 * S,
    skidH: 0.14 * S,
    skidD: 1.04 * S,
    pipeY: 0.54 * S,
    portHalfX: 0.86 * S,
    rPipe: 0.145 * S,
    rFlange: 0.255 * S,
    rChamber: 0.265 * S,
    rBonnet: 0.185 * S,
    bonnetTopY: 1.04 * S,
    wheelY: 1.24 * S,
    rWheel: 0.30 * S,
    stemRise: wheelOpenTurns * 0.085 * S,
    rGauge: 0.105 * S,
    cageHalfX: 0.72 * S,
    cageHalfZ: 0.44 * S,
    cageTopY: 1.06 * S
  });

  const matPaint = makeMat('mat_valve_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
    weathering: roleProfile.weatheringPreset, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_valve_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset, microKind: 'metal'
  });
  const matWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
    color: pal.wheel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86,
    aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_valve_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matZinc = makeMat('mat_valve_zinc', 'metal_hardware', {
    color: pal.zinc, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.80
  });
  const matSkid = makeMat('mat_valve_skid', 'stone_mineral', {
    color: pal.skid, roughness: 0.88, metalness: 0.04
  });
  const matRubber = makeMat('mat_valve_gasket', 'secondary_trim', {
    color: '#1E2228', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_valve_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.subsea_yellow;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_valve_paint) matByName.mat_valve_paint.color.set(p.paint);
    if (matByName.mat_valve_iron) matByName.mat_valve_iron.color.set(p.iron);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
    if (matByName.mat_valve_brass) matByName.mat_valve_brass.color.set(p.brass);
    if (matByName.mat_valve_zinc) matByName.mat_valve_zinc.color.set(p.zinc);
    if (matByName.mat_valve_skid) matByName.mat_valve_skid.color.set(p.skid);
    if (matByName.mat_valve_beacon) {
      matByName.mat_valve_beacon.color.set(g);
      setDayEmissive(matByName.mat_valve_beacon, g, 0.28);
      setNightEmissive(matByName.mat_valve_beacon, g, 1.55);
    }
  });

  // 1. Seabed Mudmat Skid & Pipe Cradles
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.028 * S, 2, 2.5));
  const skidMesh = markNamedPart(makeMesh('valve_mudmat_skid', skidGeo, matSkid));
  skidMesh.position.set(0, L.skidH * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW * 0.94, 0.065 * S, 0.095 * S, 0.014 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`valve_skid_rail_${sz > 0 ? 'f' : 'b'}`, skidRailGeo, matIron);
    rail.position.set(0, L.skidH + 0.024 * S, sz * (L.skidD * 0.42));
    animGroup.add(rail);
  }
  skidRailGeo.dispose();

  const anchorBoltGeo = makeRoundedBox(0.056 * S, 0.042 * S, 0.056 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`valve_skid_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
      bolt.position.set(sx * (L.skidW * 0.44), L.skidH + 0.052 * S, sz * (L.skidD * 0.42));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const cradlePts = [
    [-0.18 * S, 0],
    [0.18 * S, 0],
    [0.15 * S, L.pipeY - L.skidH - 0.04 * S],
    [0.09 * S, L.pipeY - L.skidH - 0.11 * S],
    [-0.09 * S, L.pipeY - L.skidH - 0.11 * S],
    [-0.15 * S, L.pipeY - L.skidH - 0.04 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.085 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const cradle = markNamedPart(makeMesh(`valve_pipe_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matIron));
    cradle.position.set(sx * 0.48 * S, L.skidH - 0.01 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 2. Central Forged Gate Valve Body & Bonnet Assembly
  const chamberGeo = makeLatheProfile([
    [0, 0],
    [0.18 * S, 0],
    [0.21 * S, 0.04 * S],
    [L.rChamber, 0.14 * S],
    [L.rChamber * 1.04, 0.30 * S],
    [L.rChamber, 0.46 * S],
    [L.rChamber * 1.12, 0.50 * S],
    [L.rChamber * 1.12, 0.56 * S],
    [L.rBonnet * 1.18, 0.56 * S],
    [L.rBonnet * 1.18, 0.62 * S],
    [0, 0.62 * S]
  ], 18);
  const chamberMesh = markNamedPart(makeMesh('valve_body_chamber', chamberGeo, matPaint));
  chamberMesh.position.set(0, L.pipeY - 0.30 * S, 0);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const sumpGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.14 * S, L.pipeY - 0.30 * S - L.skidH + 0.03 * S],
    [0, L.pipeY - 0.30 * S - L.skidH + 0.03 * S]
  ], 12);
  const sumpMesh = makeMesh('valve_bottom_pedestal', sumpGeo, matIron);
  sumpMesh.position.set(0, L.skidH - 0.015 * S, 0);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const bonnetGeo = makeLatheProfile([
    [0, 0],
    [L.rBonnet * 1.14, 0],
    [L.rBonnet * 1.14, 0.045 * S],
    [L.rBonnet * 0.82, 0.065 * S],
    [L.rBonnet * 0.68, 0.18 * S],
    [L.rBonnet * 0.78, 0.21 * S],
    [L.rBonnet * 0.78, 0.25 * S],
    [L.rBonnet * 0.46, 0.26 * S],
    [L.rBonnet * 0.46, 0.32 * S],
    [0, 0.32 * S]
  ], 16);
  const bonnetMesh = markNamedPart(makeMesh('valve_bonnet_neck', bonnetGeo, matIron));
  bonnetMesh.position.set(0, L.pipeY + 0.26 * S, 0);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  const bonnetBoltGeo = makeRoundedBox(0.036 * S, 0.052 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rb = L.rChamber * 0.96;
    const bMesh = makeMesh(`valve_bonnet_bolt_${i + 1}`, bonnetBoltGeo, matBrass);
    bMesh.position.set(Math.cos(ang) * rb, L.pipeY + 0.265 * S, Math.sin(ang) * rb);
    animGroup.add(bMesh);
  }
  bonnetBoltGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.36 * S, 0.08 * S, 0.010 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`valve_chamber_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matPaint);
      rib.position.set(sx * 0.13 * S, L.pipeY, sz * (L.rChamber * 0.88));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 3. Horizontal Pipeline Spools, API Flanges, Gaskets & Zinc Anode Bracelets
  const spoolLen = L.portHalfX - 0.18 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe * 1.08, 0],
    [L.rPipe * 1.08, 0.08 * S],
    [L.rPipe, 0.11 * S],
    [L.rPipe, spoolLen - 0.10 * S],
    [L.rPipe * 1.15, spoolLen - 0.065 * S],
    [L.rFlange, spoolLen - 0.065 * S],
    [L.rFlange, spoolLen - 0.010 * S],
    [L.rPipe * 0.82, spoolLen - 0.010 * S],
    [L.rPipe * 0.82, spoolLen],
    [0, spoolLen]
  ], 18);

  const gasketGeo = makeLatheProfile([
    [L.rPipe * 0.78, 0],
    [L.rPipe * 1.10, 0],
    [L.rPipe * 1.10, 0.018 * S],
    [L.rPipe * 0.78, 0.018 * S]
  ], 16);

  const anodeGeo = makeLatheProfile([
    [L.rPipe * 0.98, 0],
    [L.rPipe * 1.24, 0.012 * S],
    [L.rPipe * 1.24, 0.14 * S],
    [L.rPipe * 0.98, 0.152 * S]
  ], 12);

  const fBoltGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'b' : 'a';
    const spool = markNamedPart(makeMesh(`valve_pipe_spool_${sideTag}`, spoolGeo, matIron));
    spool.rotation.z = -sgn * Math.PI * 0.5;
    spool.position.set(sgn * 0.18 * S, L.pipeY, 0);
    animGroup.add(spool);

    const gasket = makeMesh(`valve_flange_gasket_${sideTag}`, gasketGeo, matRubber);
    gasket.rotation.z = -sgn * Math.PI * 0.5;
    gasket.position.set(sgn * (L.portHalfX - 0.012 * S), L.pipeY, 0);
    animGroup.add(gasket);

    const anode = markNamedPart(makeMesh(`valve_zinc_anode_${sideTag}`, anodeGeo, matZinc));
    anode.rotation.z = -sgn * Math.PI * 0.5;
    anode.position.set(sgn * 0.53 * S, L.pipeY, 0);
    animGroup.add(anode);

    const rBoltRing = L.rFlange * 0.81;
    const flangeX = sgn * (L.portHalfX - 0.038 * S);
    for (let bi = 0; bi < flangeBolts; bi++) {
      const ang = (bi / flangeBolts) * Math.PI * 2;
      const fBolt = makeMesh(`valve_flange_bolt_${sideTag}_${bi + 1}`, fBoltGeo, matBrass);
      fBolt.position.set(flangeX, L.pipeY + Math.cos(ang) * rBoltRing, Math.sin(ang) * rBoltRing);
      animGroup.add(fBolt);
    }
  }
  spoolGeo.dispose(); gasketGeo.dispose(); anodeGeo.dispose(); fBoltGeo.dispose();

  // 4. Rotary Handwheel Mechanism (Zeroed Rest Pose + Rising Stem)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelOffset = makeOffsetGroup(rotorPivot, 'wheel_open_offset', {
    rot: [0, wheelOpenTurns * Math.PI * 1.5, 0]
  });

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.030 * S, 10, 24);
  rimGeo.rotateX(Math.PI * 0.5);
  wheelOffset.add(markNamedPart(makeMesh('valve_handwheel_rim', rimGeo, matWheel)));
  rimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.055 * S],
    [0.078 * S, -0.055 * S],
    [0.088 * S, -0.025 * S],
    [0.088 * S, 0.032 * S],
    [0.062 * S, 0.055 * S],
    [0, 0.055 * S]
  ], 14);
  wheelOffset.add(makeMesh('valve_handwheel_hub', hubGeo, matIron));
  hubGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWheel * 0.96, 0.028 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const gripGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.072 * S, 0.016 * S, 1, 2.5);
  for (let sp = 0; sp < 5; sp++) {
    const ang = (sp / 5) * Math.PI * 2;
    const spoke = makeMesh(`valve_wheel_spoke_${sp + 1}`, spokeGeo, matWheel);
    spoke.rotation.y = ang;
    spoke.position.set(Math.cos(ang) * (L.rWheel * 0.48), 0, -Math.sin(ang) * (L.rWheel * 0.48));
    wheelOffset.add(spoke);

    const grip = makeMesh(`valve_wheel_grip_${sp + 1}`, gripGeo, matRubber);
    grip.rotation.y = ang;
    grip.position.set(Math.cos(ang) * L.rWheel, 0, -Math.sin(ang) * L.rWheel);
    wheelOffset.add(grip);
  }
  spokeGeo.dispose(); gripGeo.dispose();

  const stemH = 0.28 * S + L.stemRise;
  const stemGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, stemH - 0.02 * S],
    [0.044 * S, stemH - 0.02 * S],
    [0.044 * S, stemH],
    [0, stemH]
  ], 12);
  const stemMesh = markNamedPart(makeMesh('valve_rising_stem', stemGeo, matBrass));
  stemMesh.position.set(0, L.bonnetTopY - 0.02 * S, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  // 5. Front (+Z) Pressure Gauge Pod, ROV Torque Bucket & Hazard Nameplate
  const gaugeStemGeo = makeTaperedTube(
    [[-0.14 * S, L.pipeY + 0.08 * S, 0.14 * S], [-0.24 * S, L.pipeY + 0.16 * S, 0.24 * S], [-0.24 * S, L.pipeY + 0.20 * S, 0.28 * S]],
    [0.028 * S, 0.024 * S, 0.026 * S], 10, 8
  );
  animGroup.add(makeMesh('valve_gauge_stem', gaugeStemGeo, matBrass));
  gaugeStemGeo.dispose();

  const gaugePodGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.88, 0],
    [L.rGauge, 0.018 * S],
    [L.rGauge, 0.068 * S],
    [L.rGauge * 0.90, 0.082 * S],
    [0, 0.082 * S]
  ], 18);
  const gaugePod = markNamedPart(makeMesh('valve_pressure_gauge_pod', gaugePodGeo, matBrass));
  gaugePod.rotation.x = Math.PI * 0.5;
  gaugePod.position.set(-0.24 * S, L.pipeY + 0.20 * S, 0.26 * S);
  animGroup.add(gaugePod);
  gaugePodGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_valve_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#121820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#E8B024';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.80, Math.PI * 0.75, Math.PI * 1.95); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.80, Math.PI * 1.95, Math.PI * 2.25); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 56, w * 0.6);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.52, cy - r * 0.46); ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.16, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('valve_gauge_face_decal', gaugePod, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rovBucketGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.105 * S, 0.025 * S],
    [0.088 * S, 0.04 * S],
    [0.088 * S, 0.12 * S],
    [0.068 * S, 0.12 * S],
    [0.068 * S, 0.045 * S],
    [0, 0.045 * S]
  ], 16);
  const rovBucket = markNamedPart(makeMesh('valve_rov_torque_bucket', rovBucketGeo, matPaint));
  rovBucket.rotation.x = Math.PI * 0.5;
  rovBucket.position.set(0.24 * S, L.pipeY - 0.02 * S, 0.20 * S);
  animGroup.add(rovBucket);
  rovBucketGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('valve_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.pipeY - 0.06 * S, L.rChamber + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_valve_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B024';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0); ctx2d.lineTo(x + 18 - 18, 22); ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B024';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUBSEA V-04', w * 0.5, h * 0.56, w - 36);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('300 BAR MAX', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('valve_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.21 * S, 0.10 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 6. Rear (-Z) Pressure Equalization Bypass Loop & Bleed Valve (Back-3/4 Detail)
  const bypassPts = [
    [-0.42 * S, L.pipeY, -0.06 * S],
    [-0.42 * S, L.pipeY, -0.32 * S],
    [-0.22 * S, L.pipeY + 0.10 * S, -0.36 * S],
    [0.22 * S, L.pipeY + 0.10 * S, -0.36 * S],
    [0.42 * S, L.pipeY, -0.32 * S],
    [0.42 * S, L.pipeY, -0.06 * S]
  ];
  const bypassGeo = makeTaperedTube(bypassPts, 0.036 * S, 20, 10);
  animGroup.add(markNamedPart(makeMesh('valve_rear_bypass_pipe', bypassGeo, matBrass)));
  bypassGeo.dispose();

  const bleedBodyGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.062 * S, 0.095 * S],
    [0.042 * S, 0.12 * S],
    [0.042 * S, 0.16 * S],
    [0, 0.16 * S]
  ], 12);
  const bleedBody = makeMesh('valve_rear_bleed_body', bleedBodyGeo, matIron);
  bleedBody.position.set(0, L.pipeY + 0.06 * S, -0.36 * S);
  animGroup.add(bleedBody);
  bleedBodyGeo.dispose();

  const bleedWheelGeo = new THREE.TorusGeometry(0.072 * S, 0.014 * S, 8, 14);
  bleedWheelGeo.rotateX(Math.PI * 0.5);
  const bleedWheel = makeMesh('valve_rear_bleed_wheel', bleedWheelGeo, matWheel);
  bleedWheel.position.set(0, L.pipeY + 0.22 * S, -0.36 * S);
  animGroup.add(bleedWheel);
  bleedWheelGeo.dispose();

  // 7. Localized Status Collar LED (Active in all presets)
  const statusRingGeo = new THREE.TorusGeometry(L.rBonnet * 0.52, 0.015 * S, 8, 18);
  statusRingGeo.rotateX(Math.PI * 0.5);
  const statusRing = makeMesh('valve_bonnet_status_ring', statusRingGeo, matBeacon, false);
  statusRing.position.set(0, L.pipeY + 0.49 * S, 0);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  // 8. Structure Knob: Protective Subsea ROV Crash Frame & Asymmetric Telemetry Beacon Mast
  if (hasRovCage) {
    const rTube = 0.034 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pBot = [sx * L.cageHalfX, L.skidH, sz * L.cageHalfZ];
        const pTop = [sx * (L.cageHalfX - 0.06 * S), L.cageTopY, sz * (L.cageHalfZ - 0.04 * S)];
        makeStrutBetween(`valve_cage_post_${tag}`, pBot, pTop, rTube, matPaint, { embed: 0.025 * S, parent: animGroup });
      }
      const pTopF = [sx * (L.cageHalfX - 0.06 * S), L.cageTopY, L.cageHalfZ - 0.04 * S];
      const pTopB = [sx * (L.cageHalfX - 0.06 * S), L.cageTopY, -(L.cageHalfZ - 0.04 * S)];
      makeStrutBetween(`valve_cage_side_rail_${sx > 0 ? 'l' : 'r'}`, pTopF, pTopB, rTube, matPaint, { embed: 0.02 * S, parent: animGroup });
    }

    for (const sz of [-1, 1]) {
      const pL = [L.cageHalfX - 0.06 * S, L.cageTopY - 0.06 * S, sz * (L.cageHalfZ - 0.04 * S)];
      const pR = [-(L.cageHalfX - 0.06 * S), L.cageTopY - 0.06 * S, sz * (L.cageHalfZ - 0.04 * S)];
      makeStrutBetween(`valve_cage_crossbar_${sz > 0 ? 'f' : 'b'}`, pL, pR, rTube * 0.88, matPaint, { embed: 0.02 * S, parent: animGroup });
    }

    const skidAnodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.065 * S, 0.08 * S, 0.012 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const sAnode = makeMesh(`valve_skid_anode_${sx > 0 ? 'l' : 'r'}`, skidAnodeGeo, matZinc);
      sAnode.position.set(sx * 0.36 * S, L.skidH + 0.055 * S, L.skidD * 0.42);
      animGroup.add(sAnode);
    }
    skidAnodeGeo.dispose();

    const mastX = L.cageHalfX - 0.06 * S;
    const mastZ = -(L.cageHalfZ - 0.04 * S);
    const mastGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.056 * S, 0.04 * S],
      [0.036 * S, 0.05 * S],
      [0.036 * S, 0.22 * S],
      [0.064 * S, 0.24 * S],
      [0.064 * S, 0.28 * S],
      [0, 0.28 * S]
    ], 12);
    const mastMesh = markNamedPart(makeMesh('valve_beacon_mast', mastGeo, matIron));
    mastMesh.position.set(mastX, L.cageTopY - 0.02 * S, mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const strobeMesh = markNamedPart(makeMesh('valve_acoustic_beacon', new THREE.SphereGeometry(0.058 * S, 12, 8), matBeacon, false));
    strobeMesh.position.set(mastX, L.cageTopY + 0.29 * S, mastZ);
    animGroup.add(strobeMesh);

    const guardRingGeo = new THREE.TorusGeometry(0.072 * S, 0.010 * S, 6, 14);
    const guardRing = makeMesh('valve_beacon_guard', guardRingGeo, matBrass);
    guardRing.position.set(mastX, L.cageTopY + 0.29 * S, mastZ);
    animGroup.add(guardRing);
    guardRingGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portHalfX, L.pipeY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portHalfX, L.pipeY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('custom_rov_dock', animGroup, [0.24 * S, L.pipeY - 0.02 * S, 0.32 * S], [0, 0, 0], {
    accepts: ['tool', 'vfx_status']
  });

  addAutoCollider([skidMesh, chamberMesh], {
    name: 'col_valve_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_valve_handwheel',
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