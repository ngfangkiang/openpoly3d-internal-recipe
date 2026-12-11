// Asset: industrial_slide_rail | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Precision motorized linear slide rail with twin hardened guide rods, spinning ball-screw drive, and prismatic T-slot carriage.
// Rig: rotary_mechanism (gear_pivot X-spin + carriage_pivot X-prismatic slide + optional manual rotor_pivot).

export const meta = {
  id: 'industrial_slide_rail',
  name: 'Industrial Linear Slide Rail',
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
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'prismatic_slide', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['factory', 'machinery', 'slide_rail', 'linear_actuator', 'cnc', 'industrial', 'automation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top T-slot tooling plate on the sliding carriage for mounting robotic arms, grippers, or payloads',
    port_a: 'Left end-block pneumatic and power conduit port',
    port_b: 'Right end-block pneumatic and sensor conduit port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_amber',
      options: ['industrial_amber', 'cnc_cobalt', 'factory_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 1.8,
      min: 1.2,
      max: 2.4,
      step: 0.2
    },
    hasDriveMotor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    carriagePos: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Motorized Amber Actuator',
      values: { colorway: 'industrial_amber', accentColor: '', railLength: 1.8, hasDriveMotor: true, carriagePos: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Manual Stage',
      values: { colorway: 'cnc_cobalt', accentColor: '', railLength: 1.2, hasDriveMotor: false, carriagePos: -0.6, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Long-Stroke Heavy Rail',
      values: { colorway: 'factory_crimson', accentColor: '', railLength: 2.4, hasDriveMotor: true, carriagePos: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift CNC Rail',
      values: { colorway: 'cnc_cobalt', accentColor: '#00E5FF', railLength: 2.0, hasDriveMotor: true, carriagePos: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Manual Crimson Slide',
      values: { colorway: 'factory_crimson', accentColor: '#FF9E2C', railLength: 1.6, hasDriveMotor: false, carriagePos: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'articulated_robotic_arm',
    'industrial_conveyor_belt',
    'factory_control_console',
    'pneumatic_clamp_press'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_amber', 'cnc_cobalt', 'factory_crimson'], 'industrial_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 1.2, 2.4, 1.8);
  const hasDriveMotor = options.hasDriveMotor !== undefined ? Boolean(options.hasDriveMotor) : true;
  const carriagePos = clamp(options.carriagePos, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, railLength, hasDriveMotor, carriagePos, nightMode, scale: S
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
    industrial_amber: { bed: '#525964', housing: '#363D47', carriage: '#E29828', spin: '#D4A24C', chrome: '#C8D3DE', base: '#242830', glow: '#FF9E2C' },
    cnc_cobalt:       { bed: '#5A6370', housing: '#303846', carriage: '#2F6FD6', spin: '#B8C4D0', chrome: '#D4DEE8', base: '#20252E', glow: '#00E5FF' },
    factory_crimson:  { bed: '#4F5560', housing: '#343840', carriage: '#C93B4B', spin: '#D8A95B', chrome: '#C6D0DA', base: '#23262C', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const railLen = railLength * S;
  const footH = 0.044 * S;
  const bedH = 0.145 * S;
  const bedD = 0.38 * S;
  const bedCenterY = footH + bedH * 0.5 - 0.008 * S;
  const bedTopY = footH + bedH - 0.008 * S;
  const blockW = 0.17 * S;
  const blockH = 0.34 * S;
  const blockD = 0.43 * S;
  const blockX = railLen * 0.5 - blockW * 0.42;
  const innerSpan = railLen - blockW * 1.85;
  const rodZ = 0.12 * S;
  const rRod = 0.023 * S;
  const rodY = bedTopY + 0.062 * S;
  const rScrew = 0.024 * S;
  const screwY = bedTopY + 0.072 * S;
  const rGear = 0.078 * S;
  const carriageW = 0.36 * S;
  const carriageH = 0.115 * S;
  const carriageD = 0.39 * S;
  const plateW = 0.33 * S;
  const plateH = 0.036 * S;
  const plateD = 0.34 * S;
  const carriageBaseY = rodY + 0.022 * S;
  const maxTravel = Math.max(0.14 * S, innerSpan * 0.5 - carriageW * 0.5 - 0.045 * S);
  const slideX = carriagePos * maxTravel;
  const rWheel = 0.125 * S;
  const smoothVal = roleProfile ? roleProfile.smoothness : 2.5;

  const L = strictLayout({
    S, railLen, footH, bedH, bedD, bedCenterY, bedTopY,
    blockW, blockH, blockD, blockX, innerSpan,
    rodZ, rRod, rodY, rScrew, screwY, rGear,
    carriageW, carriageH, carriageD, plateW, plateH, plateD,
    carriageBaseY, maxTravel, slideX, rWheel, smoothVal
  });

  const matBase = makeMat('mat_rail_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matBed = makeMat('mat_rail_bed', 'primary_surface', {
    color: pal.bed, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_rail_housing', 'secondary_trim', {
    color: pal.housing, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matCarriage = makeMat('mat_rail_carriage', 'primary_surface', {
    color: pal.carriage, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.76
  });
  const matChrome = makeMat('mat_rail_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSpin = makeMat('mat_rail_spin', 'metal_hardware', {
    color: pal.spin, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matGlow = makeMat('mat_rail_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rail_base) matByName.mat_rail_base.color.set(p.base);
    if (matByName.mat_rail_bed) matByName.mat_rail_bed.color.set(p.bed);
    if (matByName.mat_rail_housing) matByName.mat_rail_housing.color.set(p.housing);
    if (matByName.mat_rail_carriage) matByName.mat_rail_carriage.color.set(p.carriage);
    if (matByName.mat_rail_chrome) matByName.mat_rail_chrome.color.set(p.chrome);
    if (matByName.mat_rail_spin) matByName.mat_rail_spin.color.set(p.spin);
    if (matByName.mat_rail_beacon) {
      matByName.mat_rail_beacon.color.set(g);
      setDayEmissive(matByName.mat_rail_beacon, g, 0.28);
      setNightEmissive(matByName.mat_rail_beacon, g, 1.55);
    }
  });

  // 1. Anti-vibration floor feet & heavy extruded rail bed
  const footGeo = makeRoundedBox(0.19 * S, L.footH, 0.45 * S, 0.012 * S, 1, 2.6);
  const footCount = railLength >= 2.0 ? 3 : 2;
  for (let i = 0; i < footCount; i++) {
    const t = footCount === 1 ? 0 : (i / (footCount - 1)) * 2 - 1;
    const foot = makeMesh(`rail_floor_foot_${i + 1}`, footGeo, matBase);
    foot.position.set(t * (L.railLen * 0.42), L.footH * 0.5, 0);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railLen - L.blockW * 0.6, L.bedH, L.bedD, 0.018 * S, 2, L.smoothVal));
  const bedMesh = markNamedPart(makeMesh('rail_extrusion_bed', bedGeo, matBed));
  bedMesh.position.set(0, L.bedCenterY, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const slotStripGeo = makeRecessedPanel(L.innerSpan * 0.94, 0.068 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.005 * S, { face: '+z' });
  const frontSlot = makeMesh('rail_front_tslot', slotStripGeo, matHousing);
  frontSlot.position.set(0, L.bedCenterY, L.bedD * 0.5 + 0.004 * S);
  animGroup.add(frontSlot);
  slotStripGeo.dispose();

  const backSlotGeo = makeRecessedPanel(L.innerSpan * 0.94, 0.068 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const backSlot = makeMesh('rail_rear_tslot', backSlotGeo, matHousing);
  backSlot.position.set(0, L.bedCenterY, -L.bedD * 0.5 - 0.004 * S);
  animGroup.add(backSlot);
  backSlotGeo.dispose();

  // 2. Left & Right cast end blocks, flange bolts, bumpers & conduit ports
  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.022 * S, 2, L.smoothVal));
  const capBoltGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.016 * S], [0.012 * S, 0.020 * S], [0, 0.020 * S]], 8);
  const bumperGeo = makeRoundedBox(0.026 * S, 0.075 * S, 0.08 * S, 0.008 * S, 1, 2.4);
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.036 * S, 0.018 * S],
    [0.036 * S, 0.072 * S], [0.026 * S, 0.072 * S], [0, 0.072 * S]
  ], 12);

  let rightBlockMesh = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const blk = markNamedPart(makeMesh(`rail_end_block_${tag}`, blockGeo, matHousing));
    blk.position.set(sgn * L.blockX, L.footH + L.blockH * 0.5 - 0.006 * S, 0);
    animGroup.add(blk);
    if (sgn > 0) rightBlockMesh = blk;

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rail_block_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, capBoltGeo, matChrome);
      bolt.position.set(sgn * L.blockX, L.footH + L.blockH - 0.010 * S, sz * (L.blockD * 0.34));
      animGroup.add(bolt);
    }

    const bumper = makeMesh(`rail_end_bumper_${tag}`, bumperGeo, matBase);
    bumper.position.set(sgn * (L.blockX - L.blockW * 0.5 - 0.008 * S), L.screwY, 0);
    animGroup.add(bumper);

    const port = makeMesh(`rail_conduit_port_${tag}`, flangeGeo, matChrome);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.blockX + L.blockW * 0.46), L.bedCenterY, -L.blockD * 0.28);
    animGroup.add(port);
  }
  blockGeo.dispose(); capBoltGeo.dispose(); bumperGeo.dispose(); flangeGeo.dispose();

  // Right idler bearing cap
  const idlerCapGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.028 * S], [0.048 * S, 0.042 * S], [0, 0.042 * S]
  ], 14);
  idlerCapGeo.rotateZ(-Math.PI * 0.5);
  const idlerCap = makeMesh('rail_idler_bearing_cap', idlerCapGeo, matChrome);
  idlerCap.position.set(L.blockX + L.blockW * 0.46, L.screwY, 0);
  animGroup.add(idlerCap);
  idlerCapGeo.dispose();

  // 3. Twin hardened chrome linear guide rods & machined support risers
  const rodLen = L.blockX * 2;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.5], [L.rRod, -rodLen * 0.5], [L.rRod, rodLen * 0.5], [0, rodLen * 0.5]
  ], 14);
  rodGeo.rotateZ(-Math.PI * 0.5);
  const riserGeo = makeRoundedBox(L.innerSpan + 0.04 * S, 0.048 * S, 0.036 * S, 0.006 * S, 1, 2.6);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const riser = makeMesh(`rail_guide_riser_${tag}`, riserGeo, matHousing);
    riser.position.set(0, L.bedTopY + 0.018 * S, sz * L.rodZ);
    animGroup.add(riser);

    const rod = markNamedPart(makeMesh(`rail_guide_rod_${tag}`, rodGeo, matChrome));
    rod.position.set(0, L.rodY, sz * L.rodZ);
    animGroup.add(rod);
  }
  rodGeo.dispose(); riserGeo.dispose();

  // 4. Rotary Ball-Screw Drive & Timing Gear (gear_pivot, local X spin axis)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.screwY, 0], {
    role: 'lead_screw_drive',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const screwLen = L.blockX * 2;
  const screwPts = [[0, -screwLen * 0.5], [L.rScrew * 0.85, -screwLen * 0.5]];
  const threadSteps = Math.max(14, Math.round(railLength * 11));
  const spanHalf = L.innerSpan * 0.48;
  for (let i = 0; i <= threadSteps; i++) {
    const u = i / threadSteps;
    const yPos = -spanHalf + u * (spanHalf * 2);
    const rVal = i % 2 === 0 ? L.rScrew : L.rScrew * 0.78;
    screwPts.push([rVal, yPos]);
  }
  screwPts.push([L.rScrew * 0.85, screwLen * 0.5], [0, screwLen * 0.5]);
  const screwGeo = makeLatheProfile(screwPts, 12);
  screwGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(markNamedPart(makeMesh('rail_ball_screw', screwGeo, matSpin)));
  screwGeo.dispose();

  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
    0.044 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const driveGear = markNamedPart(makeMesh('rail_drive_pulley_gear', cogGeo, matSpin));
  driveGear.position.set(-L.blockX + L.blockW * 0.5 + 0.032 * S, 0, 0);
  gearPivot.add(driveGear);
  cogGeo.dispose();

  // 5. Prismatic Sliding Carriage Assembly (carriage_pivot -> carriage_slide_offset)
  const carriagePivot = markNamedPart(mountPivotAtLocal('carriage_pivot', animGroup, [0, L.carriageBaseY, 0], {
    role: 'linear_carriage',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxTravel, L.maxTravel] },
    defaultOpenRatio: (carriagePos + 1) * 0.5
  }));
  const carriageOffset = makeOffsetGroup(carriagePivot, 'carriage_slide_offset', { rot: [0, 0, 0], pos: [L.slideX, 0, 0] });

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carriageW, L.carriageH, L.carriageD, 0.020 * S, 2, L.smoothVal));
  const saddleMesh = markNamedPart(makeMesh('carriage_saddle_body', saddleGeo, matCarriage));
  saddleMesh.position.set(0, L.carriageH * 0.5 - 0.010 * S, 0);
  carriageOffset.add(saddleMesh);
  saddleGeo.dispose();

  const bearingGeo = makeRoundedBox(0.115 * S, 0.072 * S, 0.078 * S, 0.014 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bearing = makeMesh(`carriage_bearing_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, bearingGeo, matHousing);
      bearing.position.set(sx * (L.carriageW * 0.30), -0.022 * S, sz * L.rodZ);
      carriageOffset.add(bearing);
    }
  }
  bearingGeo.dispose();

  const ballNutGeo = makeLatheProfile([
    [0, -0.055 * S], [0.048 * S, -0.055 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]
  ], 12);
  ballNutGeo.rotateZ(-Math.PI * 0.5);
  const ballNut = makeMesh('carriage_ball_nut', ballNutGeo, matChrome);
  ballNut.position.set(0, -0.012 * S, 0);
  carriageOffset.add(ballNut);
  ballNutGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.010 * S, 2, 2.6));
  const topPlate = markNamedPart(makeMesh('carriage_tooling_plate', plateGeo, matChrome));
  topPlate.position.set(0, L.carriageH - 0.012 * S + L.plateH * 0.5, 0);
  carriageOffset.add(topPlate);
  plateGeo.dispose();

  const tSlotBarGeo = makeRoundedBox(L.plateW * 0.88, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const groove = makeMesh(`carriage_tslot_bar_${sz > 0 ? 'f' : 'b'}`, tSlotBarGeo, matHousing);
    groove.position.set(0, L.carriageH - 0.012 * S + L.plateH + 0.004 * S, sz * 0.075 * S);
    carriageOffset.add(groove);
  }
  tSlotBarGeo.dispose();

  const mountBoltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S], [0, 0.014 * S]], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const mBolt = makeMesh(`carriage_plate_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, mountBoltGeo, matHousing);
      mBolt.position.set(sx * (L.plateW * 0.38), L.carriageH - 0.014 * S + L.plateH, sz * (L.plateD * 0.36));
      carriageOffset.add(mBolt);
    }
  }
  mountBoltGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.14 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const carriageLed = makeMesh('carriage_status_led', ledStripGeo, matGlow, false);
  carriageLed.position.set(0, L.carriageH * 0.72, L.carriageD * 0.5 + 0.004 * S);
  carriageOffset.add(carriageLed);
  ledStripGeo.dispose();

  // Rear sensor flag for back_34 detail
  const flagGeo = makeRoundedBox(0.065 * S, 0.055 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  const sensorFlag = makeMesh('carriage_rear_sensor_flag', flagGeo, matHousing);
  sensorFlag.position.set(0, L.carriageH * 0.42, -L.carriageD * 0.5 - 0.012 * S);
  carriageOffset.add(sensorFlag);
  flagGeo.dispose();

  // 6. Optical Limit Switch Towers on Front Rail Lip
  const sensorBodyGeo = makeRoundedBox(0.048 * S, 0.062 * S, 0.046 * S, 0.008 * S, 1, 2.4);
  const sensorLedGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const sx = sgn * (L.blockX - L.blockW * 0.5 - 0.036 * S);
    const sBody = makeMesh(`rail_limit_switch_${tag}`, sensorBodyGeo, matHousing);
    sBody.position.set(sx, L.bedTopY + 0.024 * S, L.bedD * 0.46);
    animGroup.add(sBody);

    const sLed = makeMesh(`rail_limit_led_${tag}`, sensorLedGeo, matGlow, false);
    sLed.position.set(sx, L.bedTopY + 0.058 * S, L.bedD * 0.46);
    animGroup.add(sLed);
  }
  sensorBodyGeo.dispose(); sensorLedGeo.dispose();

  // 7. Structure Toggle: Motorized NEMA Stepper + Rear Cable Drag Chain vs Manual Handwheel
  if (hasDriveMotor) {
    const motorX = -L.blockX - L.blockW * 0.5 - 0.125 * S;
    const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.23 * S, 0.23 * S, 0.024 * S, 2, 2.5));
    const motorBody = markNamedPart(makeMesh('rail_stepper_motor', motorGeo, matHousing));
    motorBody.position.set(motorX, L.screwY, 0);
    animGroup.add(motorBody);
    motorGeo.dispose();

    const finGeo = makeRoundedBox(0.16 * S, 0.018 * S, 0.252 * S, 0.005 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
      const fin = makeMesh(`rail_motor_fin_${f + 1}`, finGeo, matBed);
      fin.position.set(motorX - 0.01 * S, L.screwY - 0.066 * S + f * 0.044 * S, 0);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const encGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.072 * S, 0.055 * S], [0.056 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    encGeo.rotateZ(Math.PI * 0.5);
    const encCap = makeMesh('rail_motor_encoder_cap', encGeo, matCarriage);
    encCap.position.set(motorX - 0.115 * S, L.screwY, 0);
    animGroup.add(encCap);
    encGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.032 * S, 0.042 * S], [0, 0.042 * S]], 10);
    const beaconBase = makeMesh('rail_status_beacon_base', beaconBaseGeo, matHousing);
    beaconBase.position.set(motorX + 0.04 * S, L.screwY + 0.112 * S, 0);
    const beaconDome = makeMesh('rail_status_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconDome.position.set(motorX + 0.04 * S, L.screwY + 0.160 * S, 0);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // Rear cable drag-chain trough for rich back_34 & top_down silhouette
    const troughGeo = makeRoundedBox(L.innerSpan * 0.96, 0.042 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    const trough = markNamedPart(makeMesh('rail_rear_cable_trough', troughGeo, matBase));
    trough.position.set(0, L.bedCenterY - 0.015 * S, -L.bedD * 0.5 - 0.036 * S);
    animGroup.add(trough);
    troughGeo.dispose();

    const linkGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.056 * S, 0.006 * S, 1, 2.4);
    const linkCount = Math.max(6, Math.round(railLength * 4.5));
    for (let k = 0; k < linkCount; k++) {
      const u = (k + 0.5) / linkCount - 0.5;
      const link = makeMesh(`rail_cable_link_${k + 1}`, linkGeo, matHousing);
      link.position.set(u * L.innerSpan * 0.88, L.bedCenterY + 0.018 * S, -L.bedD * 0.5 - 0.036 * S);
      animGroup.add(link);
    }
    linkGeo.dispose();
  } else {
    const wheelPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [-L.blockX - L.blockW * 0.5 - 0.055 * S, L.screwY, 0], {
      role: 'manual_handwheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.036 * S, -0.05 * S], [0.036 * S, 0.035 * S], [0, 0.035 * S]], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    wheelPivot.add(makeMesh('rail_handwheel_hub', hubGeo, matSpin));
    hubGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.018 * S, 8, 18);
    rimGeo.rotateY(Math.PI * 0.5);
    wheelPivot.add(makeMesh('rail_handwheel_rim', rimGeo, matSpin));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.018 * S, L.rWheel * 1.92, 0.022 * S, 0.005 * S, 1, 2.5);
    const sp1 = makeMesh('rail_handwheel_spoke_1', spokeGeo, matHousing);
    const sp2 = makeMesh('rail_handwheel_spoke_2', spokeGeo, matHousing);
    sp2.rotation.x = Math.PI * 0.5;
    wheelPivot.add(sp1, sp2);
    spokeGeo.dispose();

    const knobGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.068 * S], [0, 0.074 * S]], 10);
    knobGeo.rotateZ(Math.PI * 0.5);
    const crankKnob = makeMesh('rail_handwheel_crank', knobGeo, matCarriage);
    crankKnob.position.set(-0.012 * S, L.rWheel * 0.88, 0);
    wheelPivot.add(crankKnob);
    knobGeo.dispose();
  }

  // 8. Decals: Front metric scale ruler, carriage ID plate, and circular torque gauge
  const matScaleDecal = makeCanvasDecal('mat_rail_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    for (let i = 0; i <= 20; i++) {
      const px = 24 + (i / 20) * (w - 48);
      const tickH = i % 5 === 0 ? 34 : 18;
      ctx2d.beginPath();
      ctx2d.moveTo(px, h - 14);
      ctx2d.lineTo(px, h - 14 - tickH);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LINEAR AXIS X-01  //  PRECISION SLIDE', w * 0.5, 52, w - 48);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('rail_front_scale_decal', bedMesh, matScaleDecal, [Math.min(L.innerSpan * 0.72, 0.92 * S), 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.018 * S,
    parent: animGroup
  });

  const matCarriageDecal = makeCanvasDecal('mat_carriage_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1F28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SLIDE-01', w * 0.5, 62, w - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MAX 250 KG', w * 0.5, 98, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });

  mountSurfaceDecal('carriage_front_id_decal', saddleMesh, matCarriageDecal, [0.18 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: carriageOffset
  });

  if (rightBlockMesh) {
    const dialBezelGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.018 * S], [0.048 * S, 0.022 * S], [0, 0.022 * S]], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('rail_torque_gauge_bezel', dialBezelGeo, matChrome);
    dialBezel.position.set(L.blockX, L.screwY, L.blockD * 0.5 - 0.004 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    const matDial = makeCanvasDecal('mat_rail_torque_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141820';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
      width: 256, height: 256, clipCircle: true,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });

    mountSurfaceDecal('rail_torque_dial_face', dialBezel, matDial, [0.086 * S, 0.086 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', carriageOffset, [0, L.carriageH - 0.012 * S + L.plateH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('port_a', animGroup, [-(L.blockX + L.blockW * 0.46 + 0.072 * S), L.bedCenterY, -L.blockD * 0.28], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.blockX + L.blockW * 0.46 + 0.072 * S, L.bedCenterY, -L.blockD * 0.28], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_slide_rail_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(carriageOffset, {
    name: 'col_slide_rail_carriage',
    type: 'box',
    parentNode: carriageOffset,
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