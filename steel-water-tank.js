// Asset: steel_water_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial vertical steel water tank with rotary valve wheel, sight glass, pressure gauge, and flanged ports
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism

export const meta = {
  id: 'steel_water_tank',
  name: 'Industrial Steel Water Tank',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'fluid_storage', 'customizable_colorway'],
  sceneTags: ['water_tank', 'steel', 'industrial', 'factory', 'machinery', 'storage', 'valve', 'cistern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower-left flanged intake pipe port for modular industrial piping',
    port_b: 'Lower-right flanged outlet pipe port for modular industrial piping',
    top_mount: 'Top service dome mount for beacons, sensors, or vent stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'industrial_blue', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.00,
      min: 1.60,
      max: 2.50,
      step: 0.10
    },
    bandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasAccessLadder: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Factory Tank',
      values: { colorway: 'galvanized_steel', accentColor: '', tankHeight: 2.00, bandCount: 3, hasAccessLadder: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Tank',
      values: { colorway: 'industrial_blue', accentColor: '', tankHeight: 1.60, bandCount: 2, hasAccessLadder: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy High-Capacity Silo',
      values: { colorway: 'hazard_yellow', accentColor: '', tankHeight: 2.50, bandCount: 4, hasAccessLadder: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Pump Tank',
      values: { colorway: 'industrial_blue', accentColor: '#00E5FF', tankHeight: 2.10, bandCount: 3, hasAccessLadder: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Reinforced Low Reserve',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', tankHeight: 1.80, bandCount: 4, hasAccessLadder: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_pump_skid',
    'flanged_steel_pipe_elbow',
    'factory_pressure_manifold',
    'concrete_water_basin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'industrial_blue', 'hazard_yellow'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.60, 2.50, 2.00);
  const bandCount = clampInt(options.bandCount, 2, 4, 3);
  const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, bandCount, hasAccessLadder, nightMode, scale: S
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
    galvanized_steel: {
      steel: '#A8B5C2',
      trim: '#3B434E',
      brass: '#D4A24C',
      wheel: '#C93B4B',
      concrete: '#5E6570',
      water: '#2FA4E7',
      glow: '#FF9E2C'
    },
    industrial_blue: {
      steel: '#3A6B9C',
      trim: '#2B3440',
      brass: '#D9AD5B',
      wheel: '#E55B3C',
      concrete: '#565E68',
      water: '#38BDF8',
      glow: '#00E5FF'
    },
    hazard_yellow: {
      steel: '#D4A238',
      trim: '#323842',
      brass: '#B8C4D0',
      wheel: '#C93B4B',
      concrete: '#585E66',
      water: '#29B6F6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.92 * S;
  const baseH = 0.22 * S;
  const baseD = 1.92 * S;
  const legH = 0.34 * S;
  const rTank = 0.72 * S;
  const tankBotY = baseH + legH - 0.04 * S;
  const cylH = tankHeight * S;
  const domeH = 0.24 * S;
  const tankTopY = tankBotY + domeH + cylH + domeH;
  const portY = tankBotY + domeH + 0.28 * S;
  const portOutX = rTank + 0.24 * S;
  const rPipe = 0.105 * S;
  const rFlange = 0.165 * S;
  const rWheel = 0.165 * S;
  const valveX = 0.22 * S;
  const valveY = tankBotY + domeH + 0.34 * S;
  const valveZ = rTank + 0.17 * S;
  const gaugeX = -0.24 * S;
  const gaugeY = tankBotY + domeH + cylH * 0.42;
  const gaugeZ = rTank + 0.06 * S;
  const rGaugeFace = 0.088 * S;
  const sightY = tankBotY + domeH + cylH * 0.56;
  const sightH = Math.min(cylH * 0.54, 1.05 * S);

  const L = strictLayout({
    S, baseW, baseH, baseD, legH, rTank, tankBotY, cylH, domeH, tankTopY,
    portY, portOutX, rPipe, rFlange, rWheel, valveX, valveY, valveZ,
    gaugeX, gaugeY, gaugeZ, rGaugeFace, sightY, sightH, bandCount, hasAccessLadder
  });

  const matSteel = makeMat('mat_tank_steel', 'primary_surface', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.46,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWheel = makeMat('mat_valve_wheel', 'metal_hardware', {
    color: pal.wheel,
    roughness: 0.30,
    metalness: 0.42,
    hdrMetalness: 0.72,
    aoAxis: 'radial_z'
  });
  const matConcrete = makeMat('mat_tank_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matWater = makeMat('mat_water_col', 'emissive_core', {
    color: pal.water,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.85 : 0.18,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.18,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.85
  });
  const matBeacon = makeMat('mat_tank_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_valve_wheel) matByName.mat_valve_wheel.color.set(p.wheel);
    if (matByName.mat_tank_concrete) matByName.mat_tank_concrete.color.set(p.concrete);
    if (matByName.mat_water_col) {
      matByName.mat_water_col.color.set(p.water);
      setDayEmissive(matByName.mat_water_col, p.water, 0.18);
      setNightEmissive(matByName.mat_water_col, p.water, 0.85);
    }
    if (matByName.mat_tank_beacon) {
      matByName.mat_tank_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_tank_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_tank_beacon, gHex, 1.55);
    }
  });

  // 1. Concrete Foundation Plinth & Anchor Bolts
  const baseSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, 2.5));
  const baseSlab = markNamedPart(makeMesh('tank_concrete_plinth', baseSlabGeo, matConcrete));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.010 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.028 * S], [0.016 * S, 0.036 * S], [0, 0.036 * S]], 6);
  const legRadius = L.rTank * 0.78;
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const lx = Math.cos(ang) * legRadius;
    const lz = Math.sin(ang) * legRadius;

    const plate = makeMesh(`tank_foot_plate_${i + 1}`, plateGeo, matTrim);
    plate.position.set(lx, L.baseH + 0.014 * S, lz);
    plate.rotation.y = -ang;
    animGroup.add(plate);

    const bolt = makeMesh(`tank_foot_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(lx + Math.cos(ang) * 0.07 * S, L.baseH + 0.026 * S, lz + Math.sin(ang) * 0.07 * S);
    animGroup.add(bolt);

    const leg = makeStrutBetween(
      `tank_support_leg_${i + 1}`,
      [lx, L.baseH + 0.01 * S, lz],
      [Math.cos(ang) * (L.rTank * 0.68), L.tankBotY + L.domeH * 0.72, Math.sin(ang) * (L.rTank * 0.68)],
      [0.068 * S, 0.056 * S],
      matTrim,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(leg);
  }
  plateGeo.dispose();
  boltGeo.dispose();

  const braceRingGeo = new THREE.TorusGeometry(L.rTank * 0.73, 0.024 * S, 8, 24);
  braceRingGeo.rotateX(Math.PI * 0.5);
  const braceRing = makeMesh('tank_leg_brace_ring', braceRingGeo, matTrim);
  braceRing.position.set(0, L.baseH + L.legH * 0.48, 0);
  animGroup.add(braceRing);
  braceRingGeo.dispose();

  // 2. Primary Steel Water Tank Vessel (Watertight Lathe)
  const vesselPairs = [
    [0, 0],
    [L.rTank * 0.42, 0.02 * S],
    [L.rTank * 0.78, 0.09 * S],
    [L.rTank * 0.96, L.domeH * 0.72],
    [L.rTank, L.domeH],
    [L.rTank, L.domeH + L.cylH * 0.33],
    [L.rTank * 1.008, L.domeH + L.cylH * 0.335],
    [L.rTank, L.domeH + L.cylH * 0.345],
    [L.rTank, L.domeH + L.cylH * 0.66],
    [L.rTank * 1.008, L.domeH + L.cylH * 0.665],
    [L.rTank, L.domeH + L.cylH * 0.675],
    [L.rTank, L.domeH + L.cylH],
    [L.rTank * 0.96, L.domeH + L.cylH + L.domeH * 0.28],
    [L.rTank * 0.76, L.domeH + L.cylH + L.domeH * 0.76],
    [L.rTank * 0.42, L.domeH + L.cylH + L.domeH * 0.96],
    [0, L.domeH + L.cylH + L.domeH]
  ];
  const vesselGeo = makeLatheProfile(vesselPairs, 28);
  const tankVessel = markNamedPart(makeMesh('tank_steel_vessel', vesselGeo, matSteel));
  tankVessel.position.set(0, L.tankBotY, 0);
  animGroup.add(tankVessel);
  vesselGeo.dispose();

  // 3. Circumferential Steel Reinforcement Bands & Tension Bolts
  const rBandInner = L.rTank - 0.014 * S;
  const rBandOuter = L.rTank + 0.028 * S;
  const bandH = 0.072 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBandInner, -bandH * 0.5],
    [rBandOuter * 0.985, -bandH * 0.5],
    [rBandOuter, -bandH * 0.36],
    [rBandOuter, bandH * 0.36],
    [rBandOuter * 0.985, bandH * 0.5],
    [rBandInner, bandH * 0.5]
  ], 28));
  const rivetGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let b = 0; b < L.bandCount; b++) {
    const frac = (b + 1) / (L.bandCount + 1);
    const by = L.tankBotY + L.domeH + L.cylH * frac;
    const band = markNamedPart(makeMesh(`tank_reinforce_band_${b + 1}`, bandGeo, matTrim));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (let r = 0; r < 6; r++) {
      const rang = (r / 6) * Math.PI * 2 + Math.PI / 6;
      const rivet = makeMesh(`tank_band_${b + 1}_rivet_${r + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(rang) * (rBandOuter + 0.004 * S), by, Math.sin(rang) * (rBandOuter + 0.004 * S));
      animGroup.add(rivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Sight-Glass Water Level Indicator (+Z)
  const sightW = 0.14 * S;
  const sightD = 0.09 * S;
  const sightFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(sightW, L.sightH, sightD, 0.024 * S, 0.055 * S, 0.010 * S, { upAxis: '+z' }));
  const sightFrame = markNamedPart(makeMesh('tank_sight_housing', sightFrameGeo, matTrim));
  sightFrame.position.set(0, L.sightY, L.rTank + sightD * 0.5 - 0.015 * S);
  animGroup.add(sightFrame);
  sightFrameGeo.dispose();

  const elbowGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.075 * S], [0, 0.075 * S]], 10);
  elbowGeo.rotateX(Math.PI * 0.5);
  for (const [eIdx, sy] of [[1, L.sightY + L.sightH * 0.42], [2, L.sightY - L.sightH * 0.42]]) {
    const elbow = makeMesh(`tank_sight_elbow_${eIdx}`, elbowGeo, matBrass);
    elbow.position.set(0, sy, L.rTank - 0.025 * S);
    animGroup.add(elbow);
  }
  elbowGeo.dispose();

  const waterFillH = L.sightH * 0.62;
  const waterGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, waterFillH], [0, waterFillH]], 12);
  const waterCol = markNamedPart(makeMesh('tank_sight_water', waterGeo, matWater, false));
  waterCol.position.set(0, L.sightY - L.sightH * 0.42, L.rTank + 0.042 * S);
  animGroup.add(waterCol);
  waterGeo.dispose();

  const glassTubeGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, L.sightH * 0.84], [0, L.sightH * 0.84]], 14);
  const glassTube = makeMesh('tank_sight_glass', glassTubeGeo, matGlass, false);
  glassTube.position.set(0, L.sightY - L.sightH * 0.42, L.rTank + 0.042 * S);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // 5. Rotary Main Valve Assembly (rotor_pivot)
  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.082 * S, 0.04 * S], [0.058 * S, 0.055 * S],
    [0.058 * S, 0.14 * S], [0.032 * S, 0.16 * S], [0.032 * S, 0.22 * S], [0, 0.22 * S]
  ], 14);
  bonnetGeo.rotateX(Math.PI * 0.5);
  const valveBonnet = markNamedPart(makeMesh('tank_valve_bonnet', bonnetGeo, matBrass));
  valveBonnet.position.set(L.valveX, L.valveY, L.rTank - 0.055 * S);
  animGroup.add(valveBonnet);
  bonnetGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.valveX, L.valveY, L.valveZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.022 * S, 10, 20);
  rotorPivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', wheelRimGeo, matWheel)));
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(L.rWheel * 1.92, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  const spoke1 = makeMesh('tank_valve_spoke_1', spokeGeo, matWheel);
  const spoke2 = makeMesh('tank_valve_spoke_2', spokeGeo, matWheel);
  spoke2.rotation.z = Math.PI * 0.5;
  rotorPivot.add(spoke1, spoke2);
  spokeGeo.dispose();

  const wheelNutGeo = makeLatheProfile([[0, -0.024 * S], [0.038 * S, -0.024 * S], [0.038 * S, 0.024 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]], 6);
  wheelNutGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('tank_valve_nut', wheelNutGeo, matBrass));
  wheelNutGeo.dispose();

  // 6. Circular Pressure Gauge & Front Tank Stencil Decal
  const gaugeStem = makeStrutBetween(
    'tank_gauge_stem',
    [L.gaugeX, L.gaugeY, L.rTank - 0.08 * S],
    [L.gaugeX, L.gaugeY, L.gaugeZ + 0.02 * S],
    0.022 * S,
    matBrass,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(gaugeStem);

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGaugeFace * 1.06, 0], [L.rGaugeFace * 1.12, 0.015 * S],
    [L.rGaugeFace * 1.12, 0.068 * S], [L.rGaugeFace, 0.076 * S], [0, 0.076 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('tank_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(L.gaugeX, L.gaugeY, L.gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#252B34';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#2E8B57';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.46, rad * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.52, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#B8E8FF', nightEmissiveIntensity: 0.45
  });
  mountSurfaceDecal('tank_gauge_dial', gaugeBody, matGaugeDecal, [L.rGaugeFace * 1.80, L.rGaugeFace * 1.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matStencilDecal = makeCanvasDecal('mat_tank_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5A93C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('H2O · 12KL', w * 0.5, h * 0.54, w - 36);
    ctx2d.fillStyle = '#E5A93C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('POTABLE WATER', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('tank_front_stencil', tankVessel, matStencilDecal, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0.30 * S, 0.18 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Left (-X) & Right (+X) Flanged Pipe Ports + Support Stanchions
  const portGeo = makeLatheProfile([
    [0, 0], [L.rPipe, 0], [L.rPipe, 0.24 * S],
    [L.rFlange, 0.24 * S], [L.rFlange, 0.285 * S], [L.rPipe * 0.78, 0.285 * S], [0, 0.285 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`tank_pipe_port_${sgn > 0 ? 'r' : 'l'}`, portGeo, matTrim));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rTank - 0.045 * S), L.portY, 0);
    animGroup.add(port);

    makeStrutBetween(
      `tank_pipe_stanchion_${sgn > 0 ? 'r' : 'l'}`,
      [sgn * (L.rTank + 0.14 * S), L.baseH + 0.01 * S, 0],
      [sgn * (L.rTank + 0.14 * S), L.portY - L.rPipe * 0.65, 0],
      0.032 * S,
      matTrim,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  portGeo.dispose();

  // 8. Rear (-Z) Overflow Downcomer Pipe & Drain Clamps (back_34 detail)
  const overflowPts = [
    [0, L.tankBotY + L.domeH + L.cylH - 0.14 * S, -L.rTank + 0.04 * S],
    [0, L.tankBotY + L.domeH + L.cylH - 0.14 * S, -L.rTank - 0.13 * S],
    [0, L.tankBotY + L.domeH + L.cylH - 0.26 * S, -L.rTank - 0.15 * S],
    [0, L.baseH + 0.12 * S, -L.rTank - 0.15 * S],
    [0, L.baseH + 0.04 * S, -L.rTank - 0.15 * S]
  ];
  const overflowGeo = makeTaperedTube(overflowPts, 0.036 * S, 18, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('tank_overflow_pipe', overflowGeo, matTrim)));
  overflowGeo.dispose();

  const drainBaseGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.075 * S, 0.045 * S], [0.052 * S, 0.07 * S], [0, 0.07 * S]], 12);
  const drainBase = makeMesh('tank_overflow_drain_pad', drainBaseGeo, matBrass);
  drainBase.position.set(0, L.baseH - 0.008 * S, -L.rTank - 0.15 * S);
  animGroup.add(drainBase);
  drainBaseGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const cy = L.tankBotY + L.domeH + L.cylH * (0.20 + c * 0.30);
    makeStrutBetween(
      `tank_overflow_clamp_${c + 1}`,
      [0, cy, -L.rTank + 0.03 * S],
      [0, cy, -L.rTank - 0.15 * S],
      0.022 * S,
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 9. Top Service Dome: Manhole Hatch, Gooseneck Vent & Status Beacon (top_down & night detail)
  const hatchGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.22 * S, 0.07 * S], [0.25 * S, 0.07 * S],
    [0.25 * S, 0.105 * S], [0.20 * S, 0.135 * S], [0, 0.145 * S]
  ], 18);
  const hatch = markNamedPart(makeMesh('tank_top_manhole', hatchGeo, matTrim));
  hatch.position.set(0, L.tankTopY - 0.03 * S, 0);
  animGroup.add(hatch);
  hatchGeo.dispose();

  const hatchBarGeo = makeRoundedBox(0.24 * S, 0.026 * S, 0.032 * S, 0.008 * S, 1, 2.6);
  const hatchBar = makeMesh('tank_manhole_handle', hatchBarGeo, matBrass);
  hatchBar.position.set(0, L.tankTopY + 0.13 * S, 0);
  animGroup.add(hatchBar);
  hatchBarGeo.dispose();

  const ventPts = [
    [0.34 * S, L.tankTopY - 0.12 * S, 0.14 * S],
    [0.34 * S, L.tankTopY + 0.18 * S, 0.14 * S],
    [0.38 * S, L.tankTopY + 0.26 * S, 0.14 * S],
    [0.46 * S, L.tankTopY + 0.25 * S, 0.14 * S],
    [0.48 * S, L.tankTopY + 0.16 * S, 0.14 * S]
  ];
  const ventGeo = makeTaperedTube(ventPts, 0.028 * S, 14, 10, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('tank_top_vent_pipe', ventGeo, matBrass)));
  ventGeo.dispose();

  const beaconMast = makeStrutBetween(
    'tank_beacon_mast',
    [-0.34 * S, L.tankTopY - 0.12 * S, -0.18 * S],
    [-0.34 * S, L.tankTopY + 0.22 * S, -0.18 * S],
    0.024 * S,
    matTrim,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(beaconMast);

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 12);
  const beaconBase = makeMesh('tank_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(-0.34 * S, L.tankTopY + 0.21 * S, -0.18 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matBeacon, false));
  beaconDome.position.set(-0.34 * S, L.tankTopY + 0.285 * S, -0.18 * S);
  animGroup.add(beaconDome);

  // 10. Optional Steel Access Ladder (front-left 45 deg flank for clean asymmetry & pipe clearance)
  if (L.hasAccessLadder) {
    const ladderGroup = markNamedPart(makeGroup('tank_access_ladder'));
    ladderGroup.rotation.y = -Math.PI * 0.25;
    animGroup.add(ladderGroup);

    const railX = 0.155 * S;
    const railZ = L.rTank + 0.145 * S;
    const ladderTopY = L.tankBotY + L.domeH + L.cylH + 0.18 * S;
    const ladderBotY = L.baseH + 0.01 * S;

    for (const sx of [-1, 1]) {
      const railPts = [
        [sx * railX, ladderBotY, railZ],
        [sx * railX, ladderTopY, railZ],
        [sx * railX, ladderTopY + 0.10 * S, railZ - 0.08 * S],
        [sx * railX, ladderTopY + 0.04 * S, L.rTank - 0.08 * S]
      ];
      const railGeo = makeTaperedTube(railPts, 0.020 * S, 16, 8, { capEnds: true });
      ladderGroup.add(makeMesh(`tank_ladder_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim));
      railGeo.dispose();

      for (const [bIdx, byFrac] of [[1, 0.22], [2, 0.78]]) {
        const by = L.tankBotY + L.domeH + L.cylH * byFrac;
        makeStrutBetween(
          `tank_ladder_bracket_${sx > 0 ? 'l' : 'r'}_${bIdx}`,
          [sx * railX, by, L.rTank - 0.03 * S],
          [sx * railX, by, railZ],
          0.016 * S,
          matTrim,
          { embed: 0.015 * S, radialSeg: 8, parent: ladderGroup }
        );
      }
    }

    const rungCount = clampInt(Math.round((ladderTopY - ladderBotY) / (0.28 * S)), 5, 9, 7);
    for (let r = 0; r < rungCount; r++) {
      const ry = ladderBotY + 0.18 * S + (r / Math.max(1, rungCount - 1)) * (ladderTopY - ladderBotY - 0.30 * S);
      makeStrutBetween(
        `tank_ladder_rung_${r + 1}`,
        [-railX, ry, railZ],
        [railX, ry, railZ],
        0.014 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 8, parent: ladderGroup }
      );
    }
  }

  // 11. Hardware Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_mount', animGroup, [0, L.tankTopY + 0.145 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseSlab, { name: 'col_tank_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(tankVessel, { name: 'col_tank_vessel', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });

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