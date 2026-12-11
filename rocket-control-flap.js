// Asset: rocket_control_flap | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated aerospace rocket control flap with hydraulic actuators and TPS shield.

export const meta = {
  id: 'rocket_control_flap',
  name: 'Rocket Control Flap',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'aerodynamic_flap', 'hydraulic_actuator', 'pipe_ports'],
  sceneTags: ['rocket', 'flap', 'aerospace', 'space', 'actuator', 'machinery', 'control_surface'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left hydraulic manifold pressure port for booster fluid lines',
    port_b: 'Right hydraulic manifold return port for booster fluid lines',
    thruster_fx: 'Wingtip attitude-control vernier thruster exhaust nozzle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_stainless',
      options: ['orbital_stainless', 'ceramic_stealth', 'rescue_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flapSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    hasHeatShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deflectionDeg: {
      type: 'number',
      group: 'state',
      default: 15,
      min: -40,
      max: 40,
      step: 5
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
      label: 'Orbital Stainless Flap',
      values: { colorway: 'orbital_stainless', accentColor: '', flapSpan: 1.25, hasHeatShield: true, deflectionDeg: 15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unshielded Fin',
      values: { colorway: 'ceramic_stealth', accentColor: '', flapSpan: 0.90, hasHeatShield: false, deflectionDeg: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Booster Flap',
      values: { colorway: 'rescue_orange', accentColor: '', flapSpan: 1.60, hasHeatShield: true, deflectionDeg: 30, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Re-Entry Telemetry',
      values: { colorway: 'ceramic_stealth', accentColor: '#00E5FF', flapSpan: 1.30, hasHeatShield: true, deflectionDeg: -25, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long-Span Bare Aero Fin',
      values: { colorway: 'rescue_orange', accentColor: '#FF9E2C', flapSpan: 1.45, hasHeatShield: false, deflectionDeg: -15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_rocket_thruster',
    'space_hydraulic_manifold',
    'launch_pad_umbilical_arm',
    'booster_landing_leg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_stainless', 'ceramic_stealth', 'rescue_orange'], 'orbital_stainless');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flapSpan = clamp(options.flapSpan, 0.90, 1.65, 1.25);
  const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
  const deflectionDeg = clamp(options.deflectionDeg, -40, 40, 15);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, flapSpan, hasHeatShield, deflectionDeg, nightMode, scale: S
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
    orbital_stainless: { blade: '#C2CCD6', housing: '#3B434F', gear: '#D4A24C', tps: '#262A31', trim: '#525B68', glow: '#FF9E2C' },
    ceramic_stealth:   { blade: '#5E6875', housing: '#2B313B', gear: '#9FAAB8', tps: '#1C2026', trim: '#3D4552', glow: '#00E5FF' },
    rescue_orange:     { blade: '#D9642A', housing: '#343B46', gear: '#D4A24C', tps: '#252930', trim: '#B8C4D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_stainless;
  const glowHex = resolveHex(accentColor, pal.glow);

  const padH = 0.036 * S;
  const plinthW = 1.16 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.86 * S;
  const plinthZ = -0.18 * S;
  const plinthTopY = padH - 0.010 * S + plinthH;
  const housingW = 0.88 * S;
  const housingH = 0.78 * S;
  const housingD = 0.52 * S;
  const housingZ = -0.22 * S;
  const housingTopY = plinthTopY + housingH - 0.012 * S;
  const hingeY = plinthTopY + 0.44 * S;
  const hingeZ = 0.24 * S;
  const bladeLen = flapSpan * S;
  const bladeRootHalfW = 0.36 * S;
  const bladeTipHalfW = 0.18 * S;
  const rGear = 0.155 * S;
  const rTube = 0.068 * S;
  const rGauge = 0.088 * S;
  const deflectRad = (deflectionDeg * Math.PI) / 180;

  const L = strictLayout({
    S, padH, plinthW, plinthH, plinthD, plinthZ, plinthTopY,
    housingW, housingH, housingD, housingZ, housingTopY,
    hingeY, hingeZ, bladeLen, bladeRootHalfW, bladeTipHalfW,
    rGear, rTube, rGauge, deflectRad, hasHeatShield
  });

  const matBlade = makeMat('mat_flap_blade', 'primary_surface', {
    color: pal.blade,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_flap_housing', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.82,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matGear = makeMat('mat_flap_gear', 'metal_hardware', {
    color: pal.gear,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matChrome = makeMat('mat_flap_chrome', 'metal_hardware', {
    color: '#DCE4EC',
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matTrim = makeMat('mat_flap_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86
  });
  const matTps = makeMat('mat_flap_tps', 'stone_mineral', {
    color: pal.tps,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_flap_rubber', 'stone_mineral', {
    color: '#22262C',
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_flap_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_stainless;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_flap_blade) matByName.mat_flap_blade.color.set(p.blade);
    if (matByName.mat_flap_housing) matByName.mat_flap_housing.color.set(p.housing);
    if (matByName.mat_flap_gear) matByName.mat_flap_gear.color.set(p.gear);
    if (matByName.mat_flap_tps) matByName.mat_flap_tps.color.set(p.tps);
    if (matByName.mat_flap_trim) matByName.mat_flap_trim.color.set(p.trim);
    if (matByName.mat_flap_beacon) {
      matByName.mat_flap_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_flap_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_flap_beacon, gHex, 1.55);
    }
  });

  const padGeo = makeRoundedBox(0.22 * S, L.padH, 0.22 * S, 0.012 * S, 1, 2.5);
  const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`flap_damper_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
      pad.position.set(sx * (L.plinthW * 0.39), L.padH * 0.5, L.plinthZ + sz * (L.plinthD * 0.36));
      animGroup.add(pad);

      const bolt = makeMesh(`flap_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.plinthW * 0.41), L.plinthTopY + 0.014 * S, L.plinthZ + sz * (L.plinthD * 0.37));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.55, 0.96));
  const plinthMesh = markNamedPart(makeMesh('flap_mount_plinth', plinthGeo, matHousing));
  plinthMesh.position.set(0, L.plinthTopY - L.plinthH * 0.5, L.plinthZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.036 * S, 2, 2.5, 0.95));
  const housingMesh = markNamedPart(makeMesh('flap_fairing_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingTopY - L.housingH * 0.5, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const topBayGeo = makeRecessedPanel(0.56 * S, 0.064 * S, 0.32 * S, 0.045 * S, 0.036 * S, 0.010 * S, { upAxis: '+y' });
  const topBay = markNamedPart(makeMesh('flap_top_telemetry_bay', topBayGeo, matTrim));
  topBay.position.set(-0.04 * S, L.housingTopY + 0.022 * S, L.housingZ);
  animGroup.add(topBay);
  topBayGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.044 * S, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`flap_hoist_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * 0.34 * S, L.housingTopY + 0.018 * S, L.housingZ - 0.12 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.034 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12);
  const beaconBase = makeMesh('flap_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(0.30 * S, L.housingTopY - 0.008 * S, L.housingZ + 0.12 * S);
  const beaconDome = markNamedPart(makeMesh('flap_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false));
  beaconDome.position.set(0.30 * S, L.housingTopY + 0.058 * S, L.housingZ + 0.12 * S);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  const cheekPts = [
    [-0.18 * S, L.plinthTopY - 0.012 * S],
    [0.27 * S, L.hingeY - 0.115 * S],
    [0.29 * S, L.hingeY + 0.115 * S],
    [-0.04 * S, L.housingTopY - 0.04 * S],
    [-0.18 * S, L.housingTopY - 0.04 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.072 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const collarGeo = makeLatheProfile([
    [0, -0.028 * S], [0.115 * S, -0.028 * S], [0.115 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  collarGeo.rotateZ(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`flap_cheek_gusset_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim));
    cheek.position.set(sx * (L.housingW * 0.5 - 0.014 * S), 0, 0);
    animGroup.add(cheek);

    const collar = makeMesh(`flap_hinge_collar_${sx > 0 ? 'l' : 'r'}`, collarGeo, matHousing);
    collar.position.set(sx * (L.housingW * 0.5 + 0.016 * S), L.hingeY, L.hingeZ);
    animGroup.add(collar);
  }
  cheekGeo.dispose();
  collarGeo.dispose();

  const servoGeo = makeLatheProfile([
    [0, 0], [0.125 * S, 0], [0.132 * S, 0.03 * S], [0.125 * S, 0.16 * S], [0.095 * S, 0.19 * S], [0, 0.19 * S]
  ], 14);
  servoGeo.rotateZ(Math.PI * 0.5);
  const servoHousing = markNamedPart(makeMesh('flap_servo_motor', servoGeo, matHousing));
  servoHousing.position.set(-(L.housingW * 0.5 + 0.022 * S), L.hingeY, L.hingeZ);
  animGroup.add(servoHousing);
  servoGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.housingW * 0.5 + 0.068 * S, L.hingeY, L.hingeZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46), 0.052 * S, 0.008 * S, {
    axis: 'x', bevelSegments: 1
  }));
  gearPivot.add(markNamedPart(makeMesh('flap_drive_gear', cogGeo, matGear)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([
    [0, -0.042 * S], [0.068 * S, -0.042 * S], [0.068 * S, 0.048 * S], [0.042 * S, 0.062 * S], [0, 0.062 * S]
  ], 12);
  gearHubGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(makeMesh('flap_drive_hub', gearHubGeo, matChrome));
  gearHubGeo.dispose();

  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.34 * S, 0.18 * S, 0.022 * S, 2, 2.5));
  const manifold = markNamedPart(makeMesh('flap_rear_manifold', manifoldGeo, matTrim));
  manifold.position.set(0, L.plinthTopY + 0.24 * S, L.housingZ - L.housingD * 0.5 - 0.07 * S);
  animGroup.add(manifold);
  manifoldGeo.dispose();

  const finGeo = makeRoundedBox(0.028 * S, 0.34 * S, 0.075 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`flap_radiator_fin_${i + 1}`, finGeo, matHousing);
    fin.position.set((-0.24 + i * 0.16) * S, L.housingTopY - 0.19 * S, L.housingZ - L.housingD * 0.5 - 0.028 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.11 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.12 * S], [0, 0.12 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`flap_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * 0.33 * S, L.plinthTopY + 0.24 * S, L.housingZ - L.housingD * 0.5 - 0.07 * S);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const gaugeBodyGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.92, 0.056 * S], [0, 0.056 * S]
  ], 16);
  gaugeBodyGeo.rotateX(-Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('flap_pressure_gauge_housing', gaugeBodyGeo, matTrim));
  gaugeBody.position.set(-0.22 * S, L.plinthTopY + 0.26 * S, L.housingZ - L.housingD * 0.5 - 0.155 * S);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_flap_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.52);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('flap_pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matHousingStencil = makeCanvasDecal('mat_flap_housing_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    for (let x = 12; x < w - 20; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 18, 10);
      ctx2d.lineTo(x + 8, 36);
      ctx2d.lineTo(x - 10, 36);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLAP-04', w * 0.5, 92, w - 40);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HYD-ACTUATOR', w * 0.5, 128, w - 40);
  }, { width: 320, height: 150, roughness: 0.40, metalness: 0.18 });
  mountSurfaceDecal('flap_housing_front_stencil', housingMesh, matHousingStencil, [0.46 * S, 0.21 * S], {
    face: '+z', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: (deflectionDeg + 45) / 90
  }));
  const flapOffset = makeOffsetGroup(rotorPivot, 'flap_deflect_offset', { rot: [-L.deflectRad, 0, 0] });

  const halfSpanTube = L.housingW * 0.5 - 0.036 * S;
  const tubeGeo = makeLatheProfile([
    [0, -halfSpanTube], [L.rTube, -halfSpanTube], [L.rTube, halfSpanTube], [0, halfSpanTube]
  ], 16);
  tubeGeo.rotateZ(-Math.PI * 0.5);
  const torqueTube = markNamedPart(makeMesh('flap_torque_tube', tubeGeo, matTrim));
  flapOffset.add(torqueTube);
  tubeGeo.dispose();

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.17 * S, 0.28 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const clevis = makeMesh(`flap_root_clevis_${sx > 0 ? 'l' : 'r'}`, clevisGeo, matHousing);
    clevis.position.set(sx * 0.24 * S, -0.025 * S, 0.13 * S);
    flapOffset.add(clevis);
  }
  clevisGeo.dispose();

  const airfoilProfile = [
    [0.0, 1.0], [0.72, 0.80], [1.0, 0.18], [1.0, -0.18], [0.72, -0.80],
    [0.0, -1.0], [-0.72, -0.80], [-1.0, -0.18], [-1.0, 0.18], [-0.72, 0.80]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [
      [0, 0, 0.04 * S],
      [0, 0, L.bladeLen * 0.34],
      [0, 0, L.bladeLen * 0.76],
      [0, 0, L.bladeLen]
    ],
    [
      { t: 0.0, profile: airfoilProfile, scaleX: L.bladeRootHalfW, scaleY: 0.068 * S },
      { t: 0.34, profile: airfoilProfile, scaleX: L.bladeRootHalfW * 0.94, scaleY: 0.062 * S },
      { t: 0.76, profile: airfoilProfile, scaleX: L.bladeTipHalfW * 1.24, scaleY: 0.042 * S },
      { t: 1.0, profile: airfoilProfile, scaleX: L.bladeTipHalfW, scaleY: 0.020 * S }
    ],
    { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  ));
  const bladeMesh = markNamedPart(makeMesh('flap_blade_main', bladeGeo, matBlade));
  flapOffset.add(bladeMesh);
  bladeGeo.dispose();

  const ribLengths = [L.bladeLen * 0.78, L.bladeLen * 0.84, L.bladeLen * 0.78];
  const ribXs = [-0.18 * S, 0, 0.18 * S];
  for (let r = 0; r < 3; r++) {
    const rLen = ribLengths[r];
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, rLen, 0.008 * S, 1, 2.5, 0.88));
    const rib = makeMesh(`flap_dorsal_rib_${r + 1}`, ribGeo, matTrim);
    rib.position.set(ribXs[r], 0.056 * S, 0.10 * S + rLen * 0.5);
    rib.rotation.x = 0.032;
    flapOffset.add(rib);
    ribGeo.dispose();
  }

  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeTipHalfW * 2.04, 0.048 * S, 0.095 * S, 0.012 * S, 2, 2.4));
  const tipCap = markNamedPart(makeMesh('flap_tip_fairing', tipCapGeo, matHousing));
  tipCap.position.set(0, 0, L.bladeLen + 0.028 * S);
  flapOffset.add(tipCap);
  tipCapGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.036 * S, 0.068 * S], [0.028 * S, 0.068 * S], [0, 0.018 * S]
  ], 12);
  nozzleGeo.rotateX(Math.PI * 0.5);
  const vernierNozzle = markNamedPart(makeMesh('flap_vernier_nozzle', nozzleGeo, matChrome));
  vernierNozzle.position.set(0, 0, L.bladeLen + 0.068 * S);
  flapOffset.add(vernierNozzle);
  nozzleGeo.dispose();

  const matBladeDecal = makeCanvasDecal('mat_flap_blade_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#202630';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO STEP', w * 0.5, 68, w - 36);
    ctx2d.fillStyle = '#D94826';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('AERO SURFACE', w * 0.5, 108, w - 36);
  }, { width: 320, height: 140, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('flap_blade_dorsal_stencil', bladeMesh, matBladeDecal, [0.32 * S, 0.14 * S], {
    face: '+y', offsetUV: [0, -L.bladeLen * 0.16], surfaceOffset: 0.005 * S, parent: flapOffset
  });

  if (L.hasHeatShield) {
    const tileW = 0.18 * S;
    const tileD = L.bladeLen * 0.24;
    const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, 0.024 * S, tileD, 0.006 * S, 1, 2.6));
    let tIdx = 0;
    for (let row = 0; row < 3; row++) {
      const zPos = 0.22 * S + row * (tileD + 0.022 * S);
      const xSpread = (0.145 - row * 0.024) * S;
      for (const sx of [-1, 1]) {
        tIdx++;
        const tile = makeMesh(`flap_tps_tile_${tIdx}`, tileGeo, matTps);
        tile.position.set(sx * xSpread, -0.056 * S + row * 0.010 * S, zPos);
        tile.rotation.x = -0.036;
        flapOffset.add(tile);
      }
    }
    tileGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeTipHalfW * 2.12, 0.036 * S, 0.075 * S, 0.010 * S, 2, 2.5));
    const tpsLip = markNamedPart(makeMesh('flap_tps_leading_lip', lipGeo, matTps));
    tpsLip.position.set(0, -0.020 * S, L.bladeLen - 0.012 * S);
    flapOffset.add(tpsLip);
    lipGeo.dispose();

    const sensorGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.016 * S, 0.042 * S], [0, 0.048 * S]], 10);
    const sensor = makeMesh('flap_tps_thermal_probe', sensorGeo, matGear);
    sensor.rotation.x = Math.PI;
    sensor.position.set(0, -0.052 * S, L.bladeLen * 0.48);
    flapOffset.add(sensor);
    sensorGeo.dispose();
  }

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `flap_actuator_${tag}`,
      animGroup,
      [sx * 0.24 * S, L.plinthTopY + 0.14 * S, 0.02 * S],
      flapOffset,
      [sx * 0.24 * S, -0.095 * S, 0.22 * S],
      [0.044 * S, 0.024 * S],
      { cylinder: matHousing, rod: matChrome },
      { embed: 0.024 * S, maxStrokeRatio: 1.65 }
    );
  }

  addSocket('port_a', animGroup, [-0.45 * S, L.plinthTopY + 0.24 * S, L.housingZ - L.housingD * 0.5 - 0.07 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.45 * S, L.plinthTopY + 0.24 * S, L.housingZ - L.housingD * 0.5 - 0.07 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('thruster_fx', flapOffset, [0, 0, L.bladeLen + 0.136 * S], [0, 0, 0], {
    accepts: ['vfx_thruster']
  });

  addAutoCollider(animGroup, {
    name: 'col_flap_bulkhead',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(flapOffset, {
    name: 'col_flap_blade',
    type: 'box',
    parentNode: flapOffset,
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