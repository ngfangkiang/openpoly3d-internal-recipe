// Asset: rotating_crank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Balanced hand-crank actuator with meshing spur gear, torque dial, and optional safety guard.

export const meta = {
  id: 'rotating_crank',
  name: 'Rotating Crank',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'interactive_crank', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['crank', 'rotating', 'machinery', 'factory', 'gear', 'industrial', 'winch'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged shaft/pipe coupling port',
    port_b: 'Right flanged shaft/pipe coupling port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'factory_brass',
      options: ['factory_brass', 'hazard_steel', 'steampunk_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    teethCount: {
      type: 'number',
      group: 'proportion',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    crankArmRatio: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.2,
      step: 0.1
    },
    hasSafetyGuard: {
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
      label: 'Factory Brass Crank',
      values: { colorway: 'factory_brass', accentColor: '', teethCount: 12, crankArmRatio: 1.0, hasSafetyGuard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Crank',
      values: { colorway: 'hazard_steel', accentColor: '', teethCount: 8, crankArmRatio: 0.8, hasSafetyGuard: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Heavy Steampunk Winch',
      values: { colorway: 'steampunk_copper', accentColor: '', teethCount: 16, crankArmRatio: 1.2, hasSafetyGuard: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Active Crank',
      values: { colorway: 'factory_brass', accentColor: '#00E5FF', teethCount: 12, crankArmRatio: 1.1, hasSafetyGuard: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Exposed Steel Drive',
      values: { colorway: 'hazard_steel', accentColor: '#FF9E2C', teethCount: 14, crankArmRatio: 1.0, hasSafetyGuard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_gearbox_manifold',
    'hydraulic_lever_console',
    'flanged_steam_pipe_elbow',
    'heavy_chain_hoist_winch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['factory_brass', 'hazard_steel', 'steampunk_copper'], 'factory_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const teethCount = clampInt(options.teethCount, 8, 16, 12);
  const crankArmRatio = clamp(options.crankArmRatio, 0.8, 1.2, 1.0);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, teethCount, crankArmRatio, hasSafetyGuard, nightMode, scale: S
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
    factory_brass:    { housing: '#3A414A', gear: '#D4A24C', crank: '#B8C4D0', guard: '#525964', grip: '#8B5A32', base: '#252932', glow: '#FF9E2C' },
    hazard_steel:     { housing: '#4A5260', gear: '#B8C4D0', crank: '#D9A234', guard: '#363C46', grip: '#4A3628', base: '#20242C', glow: '#FF3B6B' },
    steampunk_copper: { housing: '#3D3532', gear: '#C87648', crank: '#D4A24C', guard: '#4F443E', grip: '#6E3F24', base: '#272320', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.factory_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    baseW: 1.18 * S,
    baseH: 0.16 * S,
    baseD: 0.84 * S,
    subH: 0.06 * S,
    housingW: 0.76 * S,
    housingH: 0.78 * S,
    housingD: 0.48 * S,
    housingZ: -0.06 * S,
    housingY: (0.16 + 0.05 + 0.39) * S,
    frontFaceZ: (-0.06 + 0.24) * S,
    backFaceZ: (-0.06 - 0.24) * S,
    topCapY: (0.16 + 0.05 + 0.78) * S,
    portY: 0.62 * S,
    gearX: -0.21 * S,
    gearY: 0.58 * S,
    gearZ: 0.235 * S,
    rGear: 0.22 * S,
    rotorX: 0.155 * S,
    rotorY: 0.67 * S,
    rotorZ: 0.235 * S,
    rPinion: 0.185 * S,
    crankArmLen: 0.255 * crankArmRatio * S,
    counterLen: 0.195 * crankArmRatio * S,
    rGauge: 0.105 * S,
    rGuard: 0.258 * S
  });

  const matBase = makeMat('mat_crank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matHousing = makeMat('mat_crank_housing', 'metal_hardware', {
    color: pal.housing, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matGuard = makeMat('mat_crank_guard', 'secondary_trim', {
    color: pal.guard, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_crank_trim', 'metal_hardware', {
    color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGear = makeMat('mat_crank_gear', 'metal_hardware', {
    color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matCrank = makeMat('mat_crank_arm', 'metal_hardware', {
    color: pal.crank, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matHandleGrip = makeMat('mat_crank_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.03, microKind: 'knurled_grip', aoAxis: 'radial_z'
  });
  const matGlow = makeMat('mat_crank_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDial = makeCanvasDecal('mat_crank_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#FF4D4F' : '#DCE4EC';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.31, h * 0.5 + Math.sin(a) * h * 0.31);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RPM', w * 0.5, h * 0.74, w * 0.45);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.73, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matHazardStencil = makeCanvasDecal('mat_crank_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A922';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.5, 0);
      ctx2d.lineTo(x + h * 0.5, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CRANK DRIVE', w * 0.5, h * 0.52, w * 0.62);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.factory_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crank_housing) matByName.mat_crank_housing.color.set(p.housing);
    if (matByName.mat_crank_guard) matByName.mat_crank_guard.color.set(p.guard);
    if (matByName.mat_crank_trim) matByName.mat_crank_trim.color.set(p.gear);
    if (matByName.mat_crank_gear) matByName.mat_crank_gear.color.set(p.gear);
    if (matByName.mat_crank_arm) matByName.mat_crank_arm.color.set(p.crank);
    if (matByName.mat_crank_grip) matByName.mat_crank_grip.color.set(p.grip);
    if (matByName.mat_crank_base) matByName.mat_crank_base.color.set(p.base);
    if (matByName.mat_crank_beacon) {
      matByName.mat_crank_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_crank_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_crank_beacon, gHex, 1.55);
    }
    if (matByName.mat_crank_gauge_dial) {
      setDayEmissive(matByName.mat_crank_gauge_dial, gHex, 0.22);
      setNightEmissive(matByName.mat_crank_gauge_dial, gHex, 1.15);
    }
  });

  // 1. Primary Plinth, Subplate & Gearbox Pedestal
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5);
  const plinthMesh = markNamedPart(makeMesh('crank_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const subplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, L.subH, 0.62 * S, 0.016 * S, 2, 2.55));
  const subplateMesh = markNamedPart(makeMesh('crank_subplate', subplateGeo, matGuard));
  subplateMesh.position.set(0, L.baseH + L.subH * 0.5 - 0.008 * S, L.housingZ);
  animGroup.add(subplateMesh);
  subplateGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.036 * S, 2, 2.55));
  const housingMesh = markNamedPart(makeMesh('crank_gearbox_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingY, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.056 * S, 0.39 * S, 0.016 * S, 2, 2.5));
  const topCapMesh = markNamedPart(makeMesh('crank_top_cap', topCapGeo, matGuard));
  topCapMesh.position.set(0, L.topCapY + 0.014 * S, L.housingZ);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  mountSurfaceDecal('crank_hazard_stencil', housingMesh, matHazardStencil, [0.46 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.31 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Anchor Bolts, Side Gussets, Pipe Flanges & Rear Cooling Fins
  const boltGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S],
    [0.024 * S, 0.016 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`crank_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH - 0.006 * S, sz * (L.baseD * 0.38));
      animGroup.add(bolt);
    }
    makeStrutBetween(
      `crank_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.36 * S, L.baseH + 0.28 * S, L.housingZ],
      [sx * 0.50 * S, L.baseH - 0.01 * S, L.housingZ],
      [0.028 * S, 0.034 * S],
      matGuard,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  boltGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
    [0.105 * S, 0.038 * S], [0.105 * S, 0.165 * S], [0, 0.165 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`crank_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHousing));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.housingW * 0.5 - 0.01 * S), L.portY, L.housingZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const finGeo = makeRoundedBox(0.58 * S, 0.028 * S, 0.065 * S, 0.007 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`crank_cooling_fin_${f + 1}`, finGeo, matGuard);
    fin.position.set(0, L.baseH + 0.16 * S + f * 0.115 * S, L.backFaceZ - 0.018 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const backPlate = makeMesh('crank_back_plate', backPlateGeo, matTrim);
  backPlate.position.set(0, L.baseH + 0.68 * S, L.backFaceZ - 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  // 3. Top Cap Hardware: Torque Gauge Pod, Oil Cap, Lifting Ring & Status Beacon
  const gaugeStemGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.036 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const gaugeStem = makeMesh('crank_gauge_stem', gaugeStemGeo, matTrim);
  gaugeStem.position.set(-0.21 * S, L.topCapY + 0.03 * S, L.housingZ + 0.04 * S);
  animGroup.add(gaugeStem);
  gaugeStemGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.045 * S], [L.rGauge * 0.96, -0.045 * S], [L.rGauge, -0.025 * S],
    [L.rGauge, 0.032 * S], [L.rGauge * 0.94, 0.042 * S], [0, 0.042 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('crank_gauge_housing', gaugeBodyGeo, matHousing));
  gaugeBody.position.set(-0.21 * S, L.topCapY + 0.165 * S, L.housingZ + 0.04 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const gaugeBezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.013 * S, 8, 20);
  const gaugeBezel = makeMesh('crank_gauge_bezel', gaugeBezelGeo, matTrim);
  gaugeBezel.position.set(-0.21 * S, L.topCapY + 0.165 * S, L.housingZ + 0.082 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const dialDiam = L.rGauge * 1.72;
  mountSurfaceDecal('crank_gauge_dial', gaugeBody, matGaugeDial, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const oilCapGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S],
    [0.062 * S, 0.042 * S], [0.058 * S, 0.062 * S], [0, 0.062 * S]
  ], 10);
  const oilCap = makeMesh('crank_oil_cap', oilCapGeo, matTrim);
  oilCap.position.set(0.02 * S, L.topCapY + 0.032 * S, L.housingZ - 0.07 * S);
  animGroup.add(oilCap);
  oilCapGeo.dispose();

  const liftRingGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 14);
  const liftRing = makeMesh('crank_lift_ring', liftRingGeo, matGuard);
  liftRing.position.set(0.02 * S, L.topCapY + 0.072 * S, L.housingZ + 0.07 * S);
  animGroup.add(liftRing);
  liftRingGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const beaconBase = makeMesh('crank_beacon_base', beaconBaseGeo, matHousing);
  beaconBase.position.set(0.22 * S, L.topCapY + 0.032 * S, L.housingZ);
  const beaconDome = markNamedPart(makeMesh('crank_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 8), matGlow, false));
  beaconDome.position.set(0.22 * S, L.topCapY + 0.095 * S, L.housingZ);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 4. Front Bearing Bosses Bridging Housing to Spinning Shafts
  const bossGeo = makeLatheProfile([
    [0, -0.02 * S], [0.092 * S, -0.02 * S], [0.086 * S, 0.048 * S],
    [0.062 * S, 0.058 * S], [0.062 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  bossGeo.rotateX(Math.PI * 0.5);
  const bossGear = makeMesh('crank_bearing_boss_gear', bossGeo, matGuard);
  bossGear.position.set(L.gearX, L.gearY, L.frontFaceZ);
  const bossRotor = makeMesh('crank_bearing_boss_rotor', bossGeo, matGuard);
  bossRotor.position.set(L.rotorX, L.rotorY, L.frontFaceZ);
  animGroup.add(bossGear, bossRotor);
  bossGeo.dispose();

  // 5. Driven Spur Gear (gear_pivot — counter-rotating on Z)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.gearY, L.gearZ], {
    role: 'gear_drive',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: -28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const drivenCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(teethCount, L.rGear, L.rGear * 0.80, 0.46),
    0.068 * S, 0.011 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('crank_driven_gear', drivenCogGeo, matGear)));
  drivenCogGeo.dispose();

  const drivenHubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.082 * S, -0.055 * S], [0.082 * S, 0.055 * S],
    [0.052 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  drivenHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('crank_driven_hub', drivenHubGeo, matCrank));
  drivenHubGeo.dispose();

  const gearBoltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const gb = makeMesh(`crank_driven_bolt_${i + 1}`, gearBoltGeo, matCrank);
    gb.position.set(Math.cos(a) * 0.115 * S, Math.sin(a) * 0.115 * S, 0.036 * S);
    gearPivot.add(gb);
  }
  gearBoltGeo.dispose();

  // 6. Primary Rotating Crank Assembly (rotor_pivot — balanced flywheel pinion + crank arm + counterweight + handle)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rotorX, L.rotorY, L.rotorZ], {
    role: 'crank_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const pinionTeeth = Math.max(8, teethCount - 2);
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(pinionTeeth, L.rPinion, L.rPinion * 0.78, 0.46),
    0.066 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
  ));
  rotorPivot.add(markNamedPart(makeMesh('crank_pinion_gear', pinionGeo, matGear)));
  pinionGeo.dispose();

  const rotorHubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.076 * S, -0.055 * S], [0.076 * S, 0.095 * S],
    [0.058 * S, 0.112 * S], [0, 0.112 * S]
  ], 14);
  rotorHubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('crank_rotor_hub', rotorHubGeo, matCrank));
  rotorHubGeo.dispose();

  const armPts = [
    [-0.062 * S, -L.counterLen * 0.62],
    [0.062 * S, -L.counterLen * 0.62],
    [0.044 * S, L.crankArmLen + 0.036 * S],
    [0, L.crankArmLen + 0.056 * S],
    [-0.044 * S, L.crankArmLen + 0.036 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.046 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const armMesh = markNamedPart(makeMesh('crank_arm_bar', armGeo, matCrank));
  armMesh.position.set(0, 0, 0.088 * S);
  rotorPivot.add(armMesh);
  armGeo.dispose();

  const cwPts = [
    [-0.115 * S, -L.counterLen * 0.55],
    [-0.085 * S, -L.counterLen],
    [0, -L.counterLen - 0.025 * S],
    [0.085 * S, -L.counterLen],
    [0.115 * S, -L.counterLen * 0.55],
    [0.055 * S, -0.035 * S],
    [-0.055 * S, -0.035 * S]
  ];
  const cwGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cwPts, 0.062 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 1
  }));
  const cwMesh = markNamedPart(makeMesh('crank_counterweight', cwGeo, matGear));
  cwMesh.position.set(0, 0, 0.088 * S);
  rotorPivot.add(cwMesh);
  cwGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.038 * S], [0.024 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  collarGeo.rotateX(Math.PI * 0.5);
  const handleCollar = makeMesh('crank_handle_collar', collarGeo, matGear);
  handleCollar.position.set(0, L.crankArmLen, 0.105 * S);
  rotorPivot.add(handleCollar);
  collarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.033 * S, 0.028 * S], [0.037 * S, 0.085 * S],
    [0.034 * S, 0.145 * S], [0.025 * S, 0.168 * S], [0, 0.168 * S]
  ], 14);
  gripGeo.rotateX(Math.PI * 0.5);
  const handleGrip = markNamedPart(makeMesh('crank_handle_grip', gripGeo, matHandleGrip));
  handleGrip.position.set(0, L.crankArmLen, 0.142 * S);
  rotorPivot.add(handleGrip);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  capGeo.rotateX(Math.PI * 0.5);
  const handleCap = makeMesh('crank_handle_cap', capGeo, matGear);
  handleCap.position.set(0, L.crankArmLen, 0.305 * S);
  rotorPivot.add(handleCap);
  capGeo.dispose();

  // 7. Optional Structure Knob: Curved Gear Safety Guard Shroud
  if (hasSafetyGuard) {
    const guardPts = [];
    const segs = 12;
    const aStart = Math.PI * 0.52;
    const aEnd = Math.PI * 1.48;
    for (let i = 0; i <= segs; i++) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      guardPts.push([Math.cos(a) * (L.rGuard + 0.026 * S), Math.sin(a) * (L.rGuard + 0.026 * S)]);
    }
    for (let i = segs; i >= 0; i--) {
      const a = aStart + (i / segs) * (aEnd - aStart);
      guardPts.push([Math.cos(a) * L.rGuard, Math.sin(a) * L.rGuard]);
    }
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.105 * S, 0.008 * S, {
      axis: 'z', bevelSegments: 1
    }));
    const guardMesh = markNamedPart(makeMesh('crank_safety_guard', guardGeo, matGuard));
    guardMesh.position.set(L.gearX, L.gearY, L.gearZ);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const braceGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    const guardBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    for (const [bTag, sy] of [['top', 1], ['bot', -1]]) {
      const brace = makeMesh(`crank_guard_brace_${bTag}`, braceGeo, matTrim);
      brace.position.set(L.gearX - 0.04 * S, L.gearY + sy * (L.rGuard + 0.012 * S), L.frontFaceZ + 0.042 * S);
      animGroup.add(brace);

      const gBolt = makeMesh(`crank_guard_bolt_${bTag}`, guardBoltGeo, matHousing);
      gBolt.position.set(L.gearX - 0.04 * S, L.gearY + sy * (L.rGuard + 0.030 * S), L.gearZ);
      animGroup.add(gBolt);
    }
    braceGeo.dispose();
    guardBoltGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.155 * S), L.portY, L.housingZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.155 * S, L.portY, L.housingZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_rotating_crank_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}