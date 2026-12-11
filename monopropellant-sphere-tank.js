// Asset: monopropellant_sphere_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'monopropellant_sphere_tank',
  name: 'Monopropellant Sphere Tank',
  pack: 'space_pack',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'propellant_storage', 'customizable_colorway'],
  sceneTags: ['space', 'monopropellant', 'tank', 'hydrazine', 'aerospace', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Pressurant helium inlet flange on left manifold (-X) for pipe connections',
    port_b: 'Monopropellant feed outlet flange on right manifold (+X) for thruster lines',
    top_vent: 'Top pressure-relief valve nozzle (+Y) for venting or telemetry attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_titanium',
      options: ['orbital_titanium', 'gold_mli_foil', 'hazard_hydrazine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.68,
      step: 0.04
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasValveWheel: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Titanium Tank',
      values: { colorway: 'orbital_titanium', accentColor: '', tankRadius: 0.56, hasProtectiveCage: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Sphere',
      values: { colorway: 'orbital_titanium', accentColor: '', tankRadius: 0.44, hasProtectiveCage: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Gold MLI Vessel',
      values: { colorway: 'gold_mli_foil', accentColor: '', tankRadius: 0.68, hasProtectiveCage: true, hasValveWheel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Pressurized Unit',
      values: { colorway: 'hazard_hydrazine', accentColor: '#00E5FF', tankRadius: 0.56, hasProtectiveCage: true, hasValveWheel: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed MLI Valve Rig',
      values: { colorway: 'gold_mli_foil', accentColor: '#FF9E2C', tankRadius: 0.60, hasProtectiveCage: false, hasValveWheel: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rcs_thruster_quad',
    'cryogenic_fuel_manifold',
    'orbital_solar_array',
    'satellite_telemetry_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_titanium', 'gold_mli_foil', 'hazard_hydrazine'], 'orbital_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankRadius = clamp(options.tankRadius, 0.44, 0.68, 0.56);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankRadius, hasProtectiveCage, hasValveWheel, nightMode, scale: S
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
    orbital_titanium: { shell: '#C8D2DC', frame: '#3A424E', hardware: '#DCE4EC', base: '#262B34', accent: '#E06C28', valve: '#D94B3D', glow: '#00E5FF' },
    gold_mli_foil:    { shell: '#DDA93E', frame: '#343B46', hardware: '#C4CED8', base: '#232830', accent: '#2F6FD6', valve: '#E8A838', glow: '#FF9E2C' },
    hazard_hydrazine: { shell: '#D8DCE0', frame: '#2E343E', hardware: '#B8C4D0', base: '#20242C', accent: '#E6B422', valve: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTank = tankRadius * S;
  const baseH = 0.14 * S;
  const baseW = Math.max(1.16, tankRadius * 2.28) * S;
  const baseD = baseW;
  const tankCenterY = baseH + rTank + 0.24 * S;
  const rBand = rTank + 0.032 * S;
  const rCradle = rTank * 0.84;
  const cradleY = tankCenterY - rTank * 0.56;
  const sumpY = tankCenterY - rTank - 0.05 * S;
  const topBossY = tankCenterY + rTank;
  const valveY = topBossY + 0.22 * S;
  const portX = baseW * 0.5 + 0.12 * S;
  const portY = baseH + 0.22 * S;
  const rCage = rTank + 0.115 * S;
  const topHaloY = topBossY + 0.11 * S;
  const rTopHalo = 0.24 * S;
  const rGauge = 0.088 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, rTank, baseH, baseW, baseD, tankCenterY, rBand, rCradle, cradleY,
    sumpY, topBossY, valveY, portX, portY, rCage, topHaloY, rTopHalo, rGauge,
    hasProtectiveCage, hasValveWheel
  });

  const matShell = makeMat('mat_tank_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: colorway === 'gold_mli_foil' ? 'cloth_fold' : 'panel_lines'
  });
  const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
    microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_tank_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBase = makeMat('mat_tank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_tank_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.56, metalness: 0.08
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84,
    aoAxis: 'radial_y'
  });
  const matGlow = makeMat('mat_tank_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_hardware) matByName.mat_tank_hardware.color.set(p.hardware);
    if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
    if (matByName.mat_tank_accent) matByName.mat_tank_accent.color.set(p.accent);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_beacon) {
      matByName.mat_tank_beacon.color.set(g);
      setDayEmissive(matByName.mat_tank_beacon, g, 0.28);
      setNightEmissive(matByName.mat_tank_beacon, g, 1.50);
    }
  });

  // 1. Primary Skid Base & Corner Anchor Pads
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth));
  const baseSlab = markNamedPart(makeMesh('tank_skid_base', baseGeo, matBase));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.036 * S, 0.20 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.018 * S, 0.030 * S], [0, 0.030 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`tank_anchor_pad_${tag}`, padGeo, matFrame);
      pad.position.set(sx * (L.baseW * 0.39), L.baseH + 0.012 * S, sz * (L.baseD * 0.39));
      animGroup.add(pad);

      const bolt = makeMesh(`tank_anchor_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.028 * S, sz * (L.baseD * 0.43));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  // 2. Hero Spherical Pressure Vessel (Watertight Lathe Profile)
  const spherePts = [];
  const latSteps = 18;
  for (let i = 0; i <= latSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const r = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rTank;
    const y = Math.sin(phi) * L.rTank;
    spherePts.push([r, y]);
  }
  const sphereGeo = makeLatheProfile(spherePts, 28);
  const sphereMesh = markNamedPart(makeMesh('tank_pressure_sphere', sphereGeo, matShell));
  sphereMesh.position.set(0, L.tankCenterY, 0);
  animGroup.add(sphereMesh);
  sphereGeo.dispose();

  // 3. Equatorial Weld Belly Band & 8 Clamping Lugs
  const bandPts = [
    [L.rTank - 0.015 * S, -0.056 * S],
    [L.rBand, -0.044 * S],
    [L.rBand + 0.010 * S, -0.020 * S],
    [L.rBand + 0.010 * S, 0.020 * S],
    [L.rBand, 0.044 * S],
    [L.rTank - 0.015 * S, 0.056 * S]
  ];
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile(bandPts, 28));
  const bandMesh = markNamedPart(makeMesh('tank_equator_band', bandGeo, matFrame));
  bandMesh.position.set(0, L.tankCenterY, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const accentStripeGeo = makeLatheProfile([
    [L.rTank - 0.005 * S, -0.016 * S],
    [L.rTank + 0.012 * S, -0.012 * S],
    [L.rTank + 0.012 * S, 0.012 * S],
    [L.rTank - 0.005 * S, 0.016 * S]
  ], 28);
  const accentStripe = makeMesh('tank_upper_stripe', accentStripeGeo, matAccent);
  accentStripe.position.set(0, L.tankCenterY + L.rTank * 0.36, 0);
  accentStripe.scale.set(0.935, 1.0, 0.935);
  animGroup.add(accentStripe);
  accentStripeGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.068 * S, 0.064 * S, 0.010 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
    const lug = makeMesh(`tank_band_lug_${i + 1}`, lugGeo, matHardware);
    lug.position.set(Math.cos(ang) * (L.rBand + 0.012 * S), L.tankCenterY, Math.sin(ang) * (L.rBand + 0.012 * S));
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 4. Lower Cradle Ring & 4 Structural Support Struts
  const cradlePts = [
    [L.rCradle - 0.035 * S, -0.042 * S],
    [L.rCradle + 0.045 * S, -0.042 * S],
    [L.rCradle + 0.052 * S, 0.0],
    [L.rCradle + 0.038 * S, 0.044 * S],
    [L.rCradle - 0.045 * S, 0.044 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(cradlePts, 24));
  const cradleMesh = markNamedPart(makeMesh('tank_cradle_ring', cradleGeo, matFrame));
  cradleMesh.position.set(0, L.cradleY, 0);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    makeStrutBetween(
      `tank_cradle_leg_${i + 1}`,
      [cx * (L.baseW * 0.40), L.baseH + 0.01 * S, cz * (L.baseD * 0.40)],
      [cx * (L.rCradle + 0.015 * S), L.cradleY, cz * (L.rCradle + 0.015 * S)],
      [0.042 * S, 0.034 * S],
      matFrame,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // 5. Bottom Sump, Central Manifold & Side Pipe Flanges (port_a / port_b)
  const sumpGeo = makeLatheProfile([
    [0, -0.09 * S],
    [0.14 * S, -0.09 * S],
    [0.16 * S, -0.02 * S],
    [0.20 * S, 0.06 * S],
    [0, 0.06 * S]
  ], 16);
  const sumpMesh = markNamedPart(makeMesh('tank_bottom_sump', sumpGeo, matHardware));
  sumpMesh.position.set(0, L.sumpY, 0);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const sumpCollar = makeMesh('tank_sump_pedestal', makeRoundedBox(0.32 * S, L.sumpY - L.baseH + 0.04 * S, 0.26 * S, 0.020 * S, 1, 2.6), matFrame);
  sumpCollar.position.set(0, L.baseH + (L.sumpY - L.baseH) * 0.5, 0);
  animGroup.add(sumpCollar);

  const flangeGeo = makeLatheProfile([
    [0.065 * S, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.036 * S],
    [0.105 * S, 0.036 * S],
    [0.105 * S, 0.14 * S],
    [0.065 * S, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'b' : 'a';
    const pipeGeo = makeTaperedTube([
      [sgn * 0.10 * S, L.sumpY - 0.03 * S, 0],
      [sgn * (L.baseW * 0.28), L.portY, 0],
      [sgn * (L.portX - 0.11 * S), L.portY, 0]
    ], 0.056 * S, 12, 10);
    animGroup.add(makeMesh(`tank_feed_pipe_${side}`, pipeGeo, matHardware));
    pipeGeo.dispose();

    const flange = markNamedPart(makeMesh(`tank_pipe_flange_${side}`, flangeGeo, matFrame));
    flange.rotation.z = sgn * Math.PI * 0.5;
    flange.position.set(sgn * L.portX, L.portY, 0);
    animGroup.add(flange);

    makeStrutBetween(
      `tank_pipe_stanchion_${side}`,
      [sgn * (L.baseW * 0.40), L.baseH, 0],
      [sgn * (L.baseW * 0.40), L.portY, 0],
      0.032 * S,
      matFrame,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  flangeGeo.dispose();

  // 6. Top Polar Pressurant Boss, Vent Nozzle & Rotary Valve Pivot
  const topBossGeo = makeLatheProfile([
    [0, -0.05 * S],
    [0.24 * S, -0.05 * S],
    [0.22 * S, 0.03 * S],
    [0.17 * S, 0.055 * S],
    [0.15 * S, 0.12 * S],
    [0, 0.12 * S]
  ], 18);
  const topBoss = markNamedPart(makeMesh('tank_top_boss', topBossGeo, matHardware));
  topBoss.position.set(0, L.topBossY, 0);
  animGroup.add(topBoss);
  topBossGeo.dispose();

  const manifoldBox = markNamedPart(makeMesh('tank_top_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.20 * S, 0.018 * S, 1, 2.6)), matFrame));
  manifoldBox.position.set(0, L.topBossY + 0.14 * S, 0);
  animGroup.add(manifoldBox);

  const ventNozzleGeo = makeLatheProfile([
    [0.032 * S, 0],
    [0.058 * S, 0],
    [0.052 * S, 0.05 * S],
    [0.042 * S, 0.10 * S],
    [0.026 * S, 0.10 * S]
  ], 12);
  const ventNozzle = makeMesh('tank_vent_nozzle', ventNozzleGeo, matHardware);
  ventNozzle.position.set(-0.08 * S, L.topBossY + 0.18 * S, -0.05 * S);
  animGroup.add(ventNozzle);
  ventNozzleGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.valveY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: L.hasValveWheel ? 10 : 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const stemGeo = makeLatheProfile([
    [0, -0.045 * S],
    [0.042 * S, -0.045 * S],
    [0.042 * S, 0.025 * S],
    [0.058 * S, 0.038 * S],
    [0.048 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);
  rotorPivot.add(markNamedPart(makeMesh('tank_valve_hub', stemGeo, matValve)));
  stemGeo.dispose();

  if (L.hasValveWheel) {
    const rimGeo = new THREE.TorusGeometry(0.185 * S, 0.024 * S, 10, 20);
    rimGeo.rotateX(Math.PI * 0.5);
    const wheelRim = markNamedPart(makeMesh('tank_valve_wheel_rim', rimGeo, matValve));
    wheelRim.position.set(0, 0.035 * S, 0);
    rotorPivot.add(wheelRim);
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.35 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('tank_valve_spoke_1', spokeGeo, matHardware);
    sp1.position.set(0, 0.035 * S, 0);
    const sp2 = makeMesh('tank_valve_spoke_2', spokeGeo, matHardware);
    sp2.position.set(0, 0.035 * S, 0);
    sp2.rotation.y = Math.PI * 0.5;
    rotorPivot.add(sp1, sp2);
    spokeGeo.dispose();
  } else {
    const vaneGeo = makeRoundedBox(0.16 * S, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    for (let v = 0; v < 2; v++) {
      const vane = makeMesh(`tank_servo_vane_${v + 1}`, vaneGeo, matValve);
      vane.position.set(0, 0.032 * S, 0);
      vane.rotation.y = v * Math.PI * 0.5;
      rotorPivot.add(vane);
    }
    vaneGeo.dispose();
  }

  // 7. Protective Roll-Cage Structure (Optional Structure Knob)
  if (L.hasProtectiveCage) {
    const haloGeo = new THREE.TorusGeometry(L.rTopHalo, 0.024 * S, 10, 24);
    haloGeo.rotateX(Math.PI * 0.5);
    const topHalo = markNamedPart(makeMesh('tank_cage_top_halo', haloGeo, matFrame));
    topHalo.position.set(0, L.topHaloY, 0);
    animGroup.add(topHalo);
    haloGeo.dispose();

    const clampGeo = makeRoundedBox(0.068 * S, 0.064 * S, 0.068 * S, 0.010 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const ribPts = [
        [cx * (L.baseW * 0.42), L.baseH + 0.01 * S, cz * (L.baseD * 0.42)],
        [cx * (L.rCage * 0.96), L.cradleY + 0.06 * S, cz * (L.rCage * 0.96)],
        [cx * L.rCage, L.tankCenterY, cz * L.rCage],
        [cx * (L.rCage * 0.84), L.tankCenterY + L.rTank * 0.68, cz * (L.rCage * 0.84)],
        [cx * L.rTopHalo, L.topHaloY, cz * L.rTopHalo]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.026 * S, 16, 8);
      animGroup.add(makeMesh(`tank_cage_rib_${i + 1}`, ribGeo, matFrame));
      ribGeo.dispose();

      const bumper = makeMesh(`tank_cage_clamp_${i + 1}`, clampGeo, matAccent);
      bumper.position.set(cx * (L.rBand + 0.048 * S), L.tankCenterY, cz * (L.rBand + 0.048 * S));
      bumper.rotation.y = -ang;
      animGroup.add(bumper);
    }
    clampGeo.dispose();
  }

  // 8. Front-Left Asymmetric Telemetry Pod & Circular Pressure Gauge
  const podX = -L.baseW * 0.21;
  const podY = L.baseH + 0.24 * S;
  const podZ = L.baseD * 0.41;
  const podGeo = makeRecessedPanel(0.30 * S, 0.26 * S, 0.14 * S, 0.024 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' });
  const podMesh = markNamedPart(makeMesh('tank_telemetry_pod', podGeo, matFrame));
  podMesh.position.set(podX, podY, podZ);
  animGroup.add(podMesh);
  podGeo.dispose();

  makeStrutBetween(
    'tank_telemetry_pedestal',
    [podX, L.baseH, podZ - 0.01 * S],
    [podX, podY - 0.10 * S, podZ - 0.01 * S],
    0.034 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  const dialBodyGeo = makeLatheProfile([
    [0, -0.028 * S],
    [L.rGauge, -0.028 * S],
    [L.rGauge, 0.028 * S],
    [0, 0.028 * S]
  ], 18);
  const dialMesh = markNamedPart(makeMesh('tank_pressure_dial', dialBodyGeo, matHardware));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(podX - 0.055 * S, podY + 0.015 * S, podZ + 0.052 * S);
  animGroup.add(dialMesh);
  dialBodyGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.011 * S, 8, 20);
  const bezelMesh = makeMesh('tank_dial_bezel', bezelGeo, matAccent);
  bezelMesh.position.set(podX - 0.055 * S, podY + 0.015 * S, podZ + 0.080 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tank_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.55); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.55, Math.PI * 2.15); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.28); ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('tank_gauge_face', dialMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const statusScreenMesh = makeMesh('tank_telemetry_screen', makeRoundedBox(0.088 * S, 0.15 * S, 0.022 * S, 0.005 * S, 1, 2.4), matBase);
  statusScreenMesh.position.set(podX + 0.072 * S, podY, podZ + 0.050 * S);
  animGroup.add(statusScreenMesh);

  const matScreenDecal = makeCanvasDecal('mat_tank_screen_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D151F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3FB950';
    for (let b = 0; b < 5; b++) {
      ctx2d.fillRect(22, h - 42 - b * 36, w - 44, 24);
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('94%', w * 0.5, 42, w - 24);
  }, {
    width: 128, height: 256, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('tank_screen_decal', statusScreenMesh, matScreenDecal, [0.076 * S, 0.136 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 9. Front-Right Status Beacon & Quick-Fill Port
  const beaconX = L.baseW * 0.22;
  const beaconZ = L.baseD * 0.40;
  const beaconPost = makeMesh('tank_beacon_post', makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.044 * S, 0.20 * S], [0.054 * S, 0.22 * S], [0, 0.22 * S]
  ], 12), matFrame);
  beaconPost.position.set(beaconX, L.baseH, beaconZ);
  const beaconOrb = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.048 * S, 12, 10), matGlow, false));
  beaconOrb.position.set(beaconX, L.baseH + 0.255 * S, beaconZ);
  animGroup.add(beaconPost, beaconOrb);

  // 10. Front Equatorial Hazard Stencil Plaque
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.125 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const stencilPlate = markNamedPart(makeMesh('tank_stencil_plaque', plaqueGeo, matFrame));
  stencilPlate.position.set(0, L.tankCenterY, L.rBand + 0.018 * S);
  animGroup.add(stencilPlate);
  plaqueGeo.dispose();

  const matStencil = makeCanvasDecal('mat_tank_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#1E242C';
    for (let x = -20; x < w + 20; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 14, 0); ctx2d.lineTo(x + 4, 20); ctx2d.lineTo(x - 10, 20);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N2H4 MONO', w * 0.5, 72, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HIGH PRESSURE', w * 0.5, 98, w - 24);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('tank_hazard_stencil', stencilPlate, matStencil, [0.29 * S, 0.105 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 11. Rear Avionics Heater Box, Cooling Fins & Umbilical Conduits (Back-3/4 Polish)
  const rearBox = markNamedPart(makeMesh('tank_rear_heater_box', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.14 * S, 0.018 * S, 1, 2.6)), matFrame));
  rearBox.position.set(0, L.baseH + 0.16 * S, -L.baseD * 0.36);
  animGroup.add(rearBox);

  const finGeo = makeRoundedBox(0.34 * S, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.6);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`tank_rear_fin_${f + 1}`, finGeo, matHardware);
    fin.position.set(0, L.baseH + 0.095 * S + f * 0.062 * S, -L.baseD * 0.435);
    animGroup.add(fin);
  }
  finGeo.dispose();

  for (const sgn of [-1, 1]) {
    const conduitGeo = makeTaperedTube([
      [sgn * 0.14 * S, L.baseH + 0.26 * S, -L.baseD * 0.34],
      [sgn * 0.18 * S, L.cradleY + 0.06 * S, -(L.rTank * 0.94)],
      [sgn * 0.16 * S, L.tankCenterY - 0.02 * S, -(L.rBand - 0.01 * S)]
    ], 0.020 * S, 12, 8);
    animGroup.add(makeMesh(`tank_rear_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matAccent));
    conduitGeo.dispose();
  }

  // 12. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('top_vent', animGroup, [-0.08 * S, L.topBossY + 0.28 * S, -0.05 * S], [0, 0, 0], { accepts: ['pipe_port', 'vfx_status'] });

  addAutoCollider(baseSlab, { name: 'col_tank_skid', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(sphereMesh, { name: 'col_tank_vessel', type: 'sphere', parentNode: animGroup, layer: 'mechanism' });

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