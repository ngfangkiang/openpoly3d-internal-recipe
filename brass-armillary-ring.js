// Asset: brass_armillary_ring | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Blueprint: Steampunk astronomical brass armillary sphere with concentric rotary gimbals, celestial core, and lateral clockwork drive.
// Rig: rotary_mechanism (ring_outer_pivot -> ring_inner_pivot -> core_pivot; optional gear_pivot & rotor_pivot).

export const meta = {
  id: 'brass_armillary_ring',
  name: 'Brass Armillary Ring',
  pack: 'steampunk',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'celestial_orrery', 'customizable_colorway'],
  sceneTags: ['armillary', 'brass', 'steampunk', 'astronomy', 'clockwork', 'orrery', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear-left brass pressure conduit port for steampunk pipe attachment',
    port_b: 'Rear-right brass pressure conduit port for steampunk pipe attachment',
    vfx_origin: 'Center of the rotating celestial core for arcane or solar aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_brass',
      options: ['burnished_brass', 'oxidized_verdigris', 'obsidian_orrery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ringRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.02
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasClockworkDrive: {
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
      label: 'Burnished Brass Armillary',
      values: { colorway: 'burnished_brass', accentColor: '', ringRadius: 0.42, ringCount: 3, hasClockworkDrive: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Study Sphere',
      values: { colorway: 'oxidized_verdigris', accentColor: '', ringRadius: 0.32, ringCount: 2, hasClockworkDrive: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Observatory Orrery',
      values: { colorway: 'burnished_brass', accentColor: '#FF9E2C', ringRadius: 0.52, ringCount: 4, hasClockworkDrive: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nocturnal Aether Armillary',
      values: { colorway: 'obsidian_orrery', accentColor: '#00E5FF', ringRadius: 0.44, ringCount: 3, hasClockworkDrive: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Verdigris Four-Ring Relic',
      values: { colorway: 'oxidized_verdigris', accentColor: '#FF3B6B', ringRadius: 0.48, ringCount: 4, hasClockworkDrive: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_astronomer_telescope',
    'clockwork_pressure_boiler',
    'steampunk_celestial_globe',
    'brass_flanged_steam_pipe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_brass', 'oxidized_verdigris', 'obsidian_orrery'], 'burnished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ringRadius = clamp(options.ringRadius, 0.32, 0.54, 0.42);
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const hasClockworkDrive = options.hasClockworkDrive !== undefined ? Boolean(options.hasClockworkDrive) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, ringRadius, ringCount, hasClockworkDrive, nightMode, scale: S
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
    burnished_brass: {
      brass: '#D4A24C',
      bronze: '#9A6F32',
      iron: '#3A414A',
      wood: '#6E4726',
      stone: '#2C313A',
      glow: '#FF9E2C'
    },
    oxidized_verdigris: {
      brass: '#C49A48',
      bronze: '#4E8276',
      iron: '#323A42',
      wood: '#5A3E2A',
      stone: '#2E3438',
      glow: '#3FB950'
    },
    obsidian_orrery: {
      brass: '#DFB664',
      bronze: '#7C5D34',
      iron: '#242933',
      wood: '#423026',
      stone: '#1E222B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rOuter = ringRadius * S;
  const rInner = rOuter * 0.80;
  const rColure = rOuter * 0.63;
  const rEcliptic = rOuter * 0.90;
  const rHorizon = rOuter + 0.11 * S;
  const rCradle = rOuter + 0.055 * S;
  const rCore = Math.max(0.062 * S, rOuter * 0.18);
  const plinthH = 0.11 * S;
  const drumH = 0.10 * S;
  const colH = 0.28 * S;
  const cradleBotY = plinthH + drumH + colH;
  const centerY = cradleBotY + rCradle + 0.03 * S;
  const plinthW = Math.max(0.76 * S, rHorizon * 1.48);
  const plinthD = Math.max(0.76 * S, rHorizon * 1.48);
  const driveX = -(rHorizon + 0.16 * S);
  const driveY = plinthH + 0.24 * S;
  const rGear = 0.16 * S;
  const rPinion = 0.085 * S;

  const L = strictLayout({
    S,
    rOuter,
    rInner,
    rColure,
    rEcliptic,
    rHorizon,
    rCradle,
    rCore,
    plinthH,
    drumH,
    colH,
    cradleBotY,
    centerY,
    plinthW,
    plinthD,
    driveX,
    driveY,
    rGear,
    rPinion,
    ringCount,
    hasClockworkDrive
  });

  const matStone = makeMat('mat_armillary_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_armillary_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03
  });
  const matIron = makeMat('mat_armillary_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.40,
    metalness: 0.50,
    hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matBronze = makeMat('mat_armillary_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.30,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrassStatic = makeMat('mat_armillary_brass_static', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.57,
    hdrMetalness: 0.92
  });
  const matBrassSpinY = makeMat('mat_armillary_brass_spin_y', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matBrassSpinX = makeMat('mat_armillary_brass_spin_x', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.23,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matGearSpinZ = makeMat('mat_armillary_gear_spin_z', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matCore = makeMat('mat_armillary_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_armillary_stone) matByName.mat_armillary_stone.color.set(p.stone);
    if (matByName.mat_armillary_wood) matByName.mat_armillary_wood.color.set(p.wood);
    if (matByName.mat_armillary_iron) matByName.mat_armillary_iron.color.set(p.iron);
    if (matByName.mat_armillary_bronze) matByName.mat_armillary_bronze.color.set(p.bronze);
    if (matByName.mat_armillary_brass_static) matByName.mat_armillary_brass_static.color.set(p.brass);
    if (matByName.mat_armillary_brass_spin_y) matByName.mat_armillary_brass_spin_y.color.set(p.brass);
    if (matByName.mat_armillary_brass_spin_x) matByName.mat_armillary_brass_spin_x.color.set(p.brass);
    if (matByName.mat_armillary_gear_spin_z) matByName.mat_armillary_gear_spin_z.color.set(p.brass);
    if (matByName.mat_armillary_core) {
      matByName.mat_armillary_core.color.set(g);
      setDayEmissive(matByName.mat_armillary_core, g, 0.26);
      setNightEmissive(matByName.mat_armillary_core, g, 1.55);
    }
  });

  const makeRingLoopPts = (rad, count, plane) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const c = Math.cos(a) * rad;
      const s = Math.sin(a) * rad;
      if (plane === 'xy') pts.push([c, s, 0]);
      else if (plane === 'yz') pts.push([0, c, s]);
      else pts.push([c, 0, s]);
    }
    return pts;
  };

  // --- 1. Stepped Plinth, Walnut Compass Drum & Pedestal Column ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.55, 0.94));
  const plinthMesh = markNamedPart(makeMesh('armillary_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const footBolt = makeMesh(`plinth_corner_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrassStatic);
      footBolt.position.set(sx * (L.plinthW * 0.40), L.plinthH + 0.016 * S, sz * (L.plinthD * 0.40));
      animGroup.add(footBolt);
    }
  }
  boltGeo.dispose();

  const rDrum = L.plinthW * 0.34;
  const drumGeo = makeLatheProfile([
    [0, 0],
    [rDrum * 1.04, 0],
    [rDrum * 1.04, L.drumH * 0.25],
    [rDrum * 0.96, L.drumH * 0.38],
    [rDrum * 0.94, L.drumH * 0.86],
    [rDrum * 0.88, L.drumH],
    [0, L.drumH]
  ], lodSeg(20, 12));
  const drumMesh = markNamedPart(makeMesh('armillary_wood_drum', drumGeo, matWood));
  drumMesh.position.set(0, L.plinthH - 0.008 * S, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_armillary_compass_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r0 = i % 4 === 0 ? w * 0.14 : w * 0.34;
      ctx2d.strokeStyle = i % 4 === 0 ? glowHex : '#D4A24C';
      ctx2d.lineWidth = i % 4 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * r0, h * 0.5 + Math.sin(a) * r0);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.43, h * 0.5 + Math.sin(a) * w * 0.43);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('N', w * 0.5, h * 0.14, 34);
    ctx2d.fillText('S', w * 0.5, h * 0.86, 34);
    ctx2d.fillText('E', w * 0.86, h * 0.5, 34);
    ctx2d.fillText('W', w * 0.14, h * 0.5, 34);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.90
  });
  const dialDiameter = rDrum * 1.62;
  mountSurfaceDecal('armillary_compass_dial', drumMesh, matCompassDecal, [dialDiameter, dialDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const colGeo = makeLatheProfile([
    [0, 0],
    [0.13 * S, 0],
    [0.13 * S, 0.03 * S],
    [0.095 * S, 0.06 * S],
    [0.068 * S, 0.11 * S],
    [0.088 * S, 0.16 * S],
    [0.064 * S, 0.21 * S],
    [0.115 * S, 0.26 * S],
    [0.125 * S, L.colH],
    [0, L.colH]
  ], lodSeg(16, 12));
  const colMesh = markNamedPart(makeMesh('armillary_pedestal_column', colGeo, matBronze));
  colMesh.position.set(0, L.plinthH + L.drumH - 0.012 * S, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  // Rear breather manifold & brass pipe flanges for back-3/4 detail + port_a / port_b
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.12 * S, 0.11 * S, 0.018 * S, 1, 2.6));
  const manifold = markNamedPart(makeMesh('armillary_rear_manifold', manifoldGeo, matIron));
  manifold.position.set(0, L.plinthH + 0.09 * S, -(L.plinthD * 0.34));
  animGroup.add(manifold);
  manifoldGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.062 * S, 0.022 * S], [0.044 * S, 0.022 * S],
    [0.044 * S, 0.085 * S], [0.056 * S, 0.085 * S], [0.056 * S, 0.105 * S], [0, 0.105 * S]
  ], lodSeg(12, 8));
  for (const sgn of [-1, 1]) {
    const fl = makeMesh(`armillary_pipe_port_${sgn < 0 ? 'a' : 'b'}`, flangeGeo, matBrassStatic);
    fl.rotation.x = -Math.PI * 0.5;
    fl.position.set(sgn * 0.11 * S, L.plinthH + 0.09 * S, -(L.plinthD * 0.39));
    animGroup.add(fl);
  }
  flangeGeo.dispose();

  // --- 2. Stationary Horizon Table Ring, 4 Scroll Struts & Meridian Cradle ---
  const segRing = lodSeg(32, 20);
  const horizonGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    makeRingLoopPts(L.rHorizon, segRing, 'xz'),
    0.036 * S,
    segRing,
    8,
    { closed: true, profile: 'rect', aspect: 0.42, normalHint: [0, 1, 0] }
  ));
  const horizonMesh = markNamedPart(makeMesh('armillary_horizon_ring', horizonGeo, matBrassStatic));
  horizonMesh.position.set(0, L.centerY, 0);
  animGroup.add(horizonMesh);
  horizonGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.024 * S], [0.014 * S, 0.052 * S], [0.004 * S, 0.072 * S], [0, 0.078 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5;
    const fx = Math.cos(a) * L.rHorizon;
    const fz = Math.sin(a) * L.rHorizon;
    const strutPts = [
      [Math.cos(a) * 0.095 * S, L.cradleBotY - 0.025 * S, Math.sin(a) * 0.095 * S],
      [Math.cos(a) * (L.rHorizon * 0.66), L.cradleBotY + 0.06 * S, Math.sin(a) * (L.rHorizon * 0.66)],
      [Math.cos(a) * (L.rHorizon * 0.98), L.centerY - 0.14 * S, Math.sin(a) * (L.rHorizon * 0.98)],
      [fx, L.centerY - 0.008 * S, fz]
    ];
    const strutGeo = makeTaperedTube(strutPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.018 * S], 12, 6, { profile: 'rect', aspect: 0.85 });
    animGroup.add(makeMesh(`horizon_support_strut_${i + 1}`, strutGeo, matBronze));
    strutGeo.dispose();

    const finial = makeMesh(`horizon_cardinal_finial_${i + 1}`, finialGeo, matBrassStatic);
    finial.position.set(fx, L.centerY + 0.012 * S, fz);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Stationary lower meridian cradle arc (in XY plane, cradling outer gimbal bearings)
  const cradlePts = [];
  const cradleSteps = 14;
  for (let i = 0; i <= cradleSteps; i++) {
    const ang = -Math.PI + (i / cradleSteps) * Math.PI;
    cradlePts.push([Math.cos(ang) * L.rCradle, L.centerY + Math.sin(ang) * L.rCradle, 0]);
  }
  const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, 0.026 * S, 20, 8, { profile: 'rect', aspect: 0.72, normalHint: [0, 0, 1] }));
  const cradleMesh = markNamedPart(makeMesh('armillary_meridian_cradle', cradleGeo, matIron));
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const cradleFoot = makeStrutBetween(
    'armillary_cradle_neck',
    [0, L.cradleBotY - 0.02 * S, 0],
    [0, L.centerY - L.rCradle + 0.01 * S, 0],
    [0.056 * S, 0.044 * S],
    matBronze,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(cradleFoot);

  const bearingGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.030 * S, 0.026 * S], [0.030 * S, 0.068 * S], [0, 0.068 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const bearing = makeMesh(`cradle_trunnion_bearing_${sgn > 0 ? 'l' : 'r'}`, bearingGeo, matBrassStatic);
    bearing.rotation.z = sgn * Math.PI * 0.5;
    bearing.position.set(sgn * (L.rCradle + 0.015 * S), L.centerY, 0);
    animGroup.add(bearing);
  }
  bearingGeo.dispose();

  // --- 3. Concentric Rotary Gimbal Rings (Zeroed Rest Pose, Centered at [0, 0, 0]) ---
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.centerY, 0], {
    role: 'gimbal_outer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const outerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    makeRingLoopPts(L.rOuter, segRing, 'xy'),
    0.024 * S,
    segRing,
    8,
    { closed: true, profile: 'rect', aspect: 0.55, normalHint: [0, 0, 1] }
  ));
  ringOuterPivot.add(markNamedPart(makeMesh('armillary_outer_ring', outerRingGeo, matBrassSpinY)));
  outerRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`outer_ring_degree_stud_${i + 1}`, studGeo, matBronze);
    stud.position.set(Math.cos(a) * (L.rOuter + 0.016 * S), Math.sin(a) * (L.rOuter + 0.016 * S), 0);
    ringOuterPivot.add(stud);
  }

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `outer_gimbal_axle_${sgn > 0 ? 'top' : 'bot'}`,
      [sgn * (L.rOuter - 0.012 * S), 0, 0],
      [sgn * (L.rInner - 0.012 * S), 0, 0],
      0.013 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: ringOuterPivot }
    );
  }

  if (L.ringCount >= 4) {
    const eclipticOffset = makeOffsetGroup(ringOuterPivot, 'ecliptic_tilt_offset', { rot: [0.41, 0, 0.22] });
    const eclipticGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      makeRingLoopPts(L.rEcliptic, segRing, 'xz'),
      0.032 * S,
      segRing,
      8,
      { closed: true, profile: 'rect', aspect: 1.45, normalHint: [0, 1, 0] }
    ));
    eclipticOffset.add(markNamedPart(makeMesh('armillary_zodiac_ecliptic_band', eclipticGeo, matBronze)));
    eclipticGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const boss = makeMesh(`ecliptic_zodiac_boss_${i + 1}`, studGeo, matBrassSpinY);
      boss.position.set(Math.cos(a) * (L.rEcliptic + 0.018 * S), 0, Math.sin(a) * (L.rEcliptic + 0.018 * S));
      eclipticOffset.add(boss);
    }
  }

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
    role: 'gimbal_inner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: -14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    makeRingLoopPts(L.rInner, segRing, 'yz'),
    0.020 * S,
    segRing,
    8,
    { closed: true, profile: 'rect', aspect: 0.58, normalHint: [1, 0, 0] }
  ));
  ringInnerPivot.add(markNamedPart(makeMesh('armillary_inner_ring', innerRingGeo, matBrassSpinX)));
  innerRingGeo.dispose();

  if (L.ringCount >= 3) {
    const colureOffset = makeOffsetGroup(ringInnerPivot, 'colure_tilt_offset', { rot: [0, 0.65, 0.35] });
    const colureGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      makeRingLoopPts(L.rColure, lodSeg(28, 18), 'xy'),
      0.016 * S,
      lodSeg(28, 18),
      8,
      { closed: true, profile: 'rect', aspect: 0.62, normalHint: [0, 0, 1] }
    ));
    colureOffset.add(markNamedPart(makeMesh('armillary_colure_ring', colureGeo, matBrassSpinX)));
    colureGeo.dispose();
  }

  // Sculpted brass polar axis arrow passing through the inner sphere
  const arrowOffset = makeOffsetGroup(ringInnerPivot, 'polar_arrow_offset', { rot: [0, 0, -0.41] });
  const arrowHalfLen = L.rInner + 0.14 * S;
  makeStrutBetween(
    'armillary_polar_arrow_shaft',
    [0, -arrowHalfLen * 0.90, 0],
    [0, arrowHalfLen * 0.90, 0],
    0.011 * S,
    matIron,
    { embed: 0.01 * S, radialSeg: 8, parent: arrowOffset }
  );
  const arrowTipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.085 * S], [0.036 * S, -0.02 * S], [0, 0.005 * S], [-0.036 * S, -0.02 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const arrowTip = markNamedPart(makeMesh('armillary_polar_arrow_tip', arrowTipGeo, matBrassSpinX));
  arrowTip.position.set(0, arrowHalfLen * 0.92, 0);
  arrowOffset.add(arrowTip);
  arrowTipGeo.dispose();

  const arrowTailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.045 * S], [0.034 * S, -0.045 * S], [0, -0.022 * S], [-0.034 * S, -0.045 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const arrowTail = makeMesh('armillary_polar_arrow_tail', arrowTailGeo, matBrassSpinX);
  arrowTail.position.set(0, -arrowHalfLen * 0.90, 0);
  arrowOffset.add(arrowTail);
  arrowTailGeo.dispose();

  // --- 4. Celestial Core Pivot (Standard Energy Core Node) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', ringInnerPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  corePivot.add(markNamedPart(makeMesh('armillary_celestial_core', coreGeo, matCore, false)));
  coreGeo.dispose();

  const coreCageGeo = makeTaperedTube(
    makeRingLoopPts(L.rCore * 1.38, 20, 'xz'),
    0.010 * S,
    20,
    6,
    { closed: true, profile: 'round' }
  );
  corePivot.add(makeMesh('armillary_core_cage_ring', coreCageGeo, matBrassSpinY));
  coreCageGeo.dispose();

  const moonDist = Math.min(L.rColure * 0.72, L.rCore * 2.25);
  makeStrutBetween('armillary_moon_arm', [0, 0, 0], [moonDist, 0.02 * S, 0], 0.007 * S, matBrassSpinY, { embed: 0.01 * S, radialSeg: 6, parent: corePivot });
  const moonMesh = makeMesh('armillary_orbit_moon', new THREE.SphereGeometry(0.026 * S, 10, 8), matBrassSpinY);
  moonMesh.position.set(moonDist, 0.02 * S, 0);
  corePivot.add(moonMesh);

  studGeo.dispose();

  // --- 5. Hero Asymmetry: Lateral Steampunk Clockwork Drive (Strictly Outside 360° Ring Sweep) ---
  if (L.hasClockworkDrive) {
    const drivePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, L.plinthH * 0.92, 0.42 * S, 0.020 * S, 2, 2.5));
    const drivePad = makeMesh('clockwork_drive_plinth', drivePadGeo, matStone);
    drivePad.position.set(L.driveX, L.plinthH * 0.46, 0);
    animGroup.add(drivePad);
    drivePadGeo.dispose();

    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.28 * S, 0.022 * S, 2, 2.55));
    const housingMesh = markNamedPart(makeMesh('clockwork_drive_housing', housingGeo, matIron));
    housingMesh.position.set(L.driveX, L.driveY, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    // Bridge plinth & housing into main pedestal via brass drive shaft
    makeStrutBetween(
      'clockwork_drive_shaft',
      [L.driveX + 0.10 * S, L.plinthH + 0.14 * S, 0],
      [-0.08 * S, L.plinthH + 0.14 * S, 0],
      0.024 * S,
      matBrassStatic,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX, L.driveY + 0.04 * S, 0.175 * S], {
      role: 'clockwork_drive_gear',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
      0.042 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('clockwork_primary_gear', cogGeo, matGearSpinZ)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.032 * S], [0.048 * S, -0.032 * S], [0.048 * S, 0.032 * S], [0, 0.032 * S]], 10);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('clockwork_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.driveX - 0.16 * S, L.driveY - 0.11 * S, 0.175 * S], {
      role: 'clockwork_pinion',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: -30, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeCogPoints(8, L.rPinion, L.rPinion * 0.74, 0.48),
      0.038 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    rotorPivot.add(makeMesh('clockwork_pinion_gear', pinionGeo, matGearSpinZ));
    pinionGeo.dispose();

    // Circular sidereal pressure dial on outer -X face of drive housing
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.088 * S, 0], [0.088 * S, 0.022 * S], [0.076 * S, 0.028 * S], [0, 0.028 * S]], 16);
    const dialBezel = makeMesh('clockwork_dial_bezel', dialBezelGeo, matBrassStatic);
    dialBezel.rotation.z = Math.PI * 0.5;
    dialBezel.position.set(L.driveX - 0.115 * S, L.driveY + 0.03 * S, 0);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDialDecal = makeCanvasDecal('mat_clockwork_dial_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181C24';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.28);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', w * 0.5, h * 0.74, 80);
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('clockwork_pressure_dial', dialBezel, matDialDecal, [0.132 * S, 0.132 * S], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Top sight-lamp beacon on drive housing
    const lampBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const lampBase = makeMesh('clockwork_lamp_base', lampBaseGeo, matBronze);
    lampBase.position.set(L.driveX, L.driveY + 0.165 * S, 0);
    animGroup.add(lampBase);
    lampBaseGeo.dispose();

    const lampOrb = makeMesh('clockwork_sight_lamp', new THREE.SphereGeometry(0.032 * S, 10, 8), matCore, false);
    lampOrb.position.set(L.driveX, L.driveY + 0.205 * S, 0);
    animGroup.add(lampOrb);
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('port_a', animGroup, [-0.11 * S, L.plinthH + 0.09 * S, -(L.plinthD * 0.39 + 0.105 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.11 * S, L.plinthH + 0.09 * S, -(L.plinthD * 0.39 + 0.105 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_armillary_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_armillary_sphere',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.centerY, 0],
    radius: L.rHorizon + 0.03 * S,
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