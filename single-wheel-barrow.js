// Asset: single_wheel_barrow | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (barrow_pivot -> wheel_front_pivot + barrow_tilt_offset)
// Features: 5-wall hollow flared tray, rolled rim, pneumatic wheel, selectable cargo loads, asymmetric work lantern

export const meta = {
  id: 'single_wheel_barrow',
  name: 'Single Wheelbarrow',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cargo_carrier', 'pushable_prop', 'customizable_colorway'],
  sceneTags: ['wheelbarrow', 'crafting', 'garden', 'construction', 'farm', 'prop', 'resource'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside wheelbarrow tray basin for resource drops, sacks, or ore pickups',
    top_stack: 'Upper rim center above the tray for stacking crates or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'garden_emerald',
      options: ['garden_emerald', 'construction_amber', 'rustic_barn_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayLength: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.72,
      max: 1.00,
      step: 0.04
    },
    cargoType: {
      type: 'select',
      group: 'structure',
      default: 'soil_and_tools',
      options: ['soil_and_tools', 'firewood_logs', 'ore_crystals', 'empty']
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Garden Soil Wheelbarrow',
      values: { colorway: 'garden_emerald', accentColor: '', trayLength: 0.84, cargoType: 'soil_and_tools', tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Barrow',
      values: { colorway: 'rustic_barn_red', accentColor: '', trayLength: 0.72, cargoType: 'empty', tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Timber Hauler',
      values: { colorway: 'construction_amber', accentColor: '', trayLength: 1.00, cargoType: 'firewood_logs', tiltAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Mine Ore Barrow',
      values: { colorway: 'construction_amber', accentColor: '#00E5FF', trayLength: 0.88, cargoType: 'ore_crystals', tiltAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Lifted Barnwood Hauler',
      values: { colorway: 'rustic_barn_red', accentColor: '#FF9E2C', trayLength: 0.92, cargoType: 'firewood_logs', tiltAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'garden_hand_shovel',
    'stacked_firewood_rack',
    'mining_ore_crate',
    'wooden_watering_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['garden_emerald', 'construction_amber', 'rustic_barn_red'], 'garden_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayLength = clamp(options.trayLength, 0.72, 1.00, 0.84);
  const cargoType = pick(options.cargoType, ['soil_and_tools', 'firewood_logs', 'ore_crystals', 'empty'], 'soil_and_tools');
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayLength, cargoType, tiltAmount, nightMode, scale: scaleVal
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
    garden_emerald: {
      tray: '#2E7D4F',
      rim: '#1F5A38',
      wood: '#9C6B3F',
      iron: '#3A414A',
      brass: '#D4A24C',
      rubber: '#262A30',
      soil: '#523B29',
      clay: '#C46842',
      bark: '#6A472B',
      glow: '#FF9E2C'
    },
    construction_amber: {
      tray: '#E5A01D',
      rim: '#B87810',
      wood: '#8A5F38',
      iron: '#323842',
      brass: '#C8CED6',
      rubber: '#22262C',
      soil: '#4B3E34',
      clay: '#B85D3B',
      bark: '#6E4A2E',
      glow: '#FF9E2C'
    },
    rustic_barn_red: {
      tray: '#B83B3B',
      rim: '#822626',
      wood: '#734A28',
      iron: '#2F333B',
      brass: '#D4A24C',
      rubber: '#26282E',
      soil: '#563D2A',
      clay: '#C8724B',
      bark: '#5E3E24',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.garden_emerald;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.185 * S;
  const rRim = rWheel * 0.56;
  const tireW = 0.102 * S;
  const trayLen = trayLength * S;
  const trayBotLen = trayLen * 0.62;
  const trayTopW = 0.56 * S;
  const trayBotW = 0.36 * S;
  const trayH = 0.245 * S;
  const trayWallT = 0.018 * S;
  const trayCenterZ = 0.02 * S;
  const trayBotY = rWheel + 0.165 * S;
  const trayFrontBotZ = trayCenterZ + trayBotLen * 0.5;
  const trayRearBotZ = trayCenterZ - trayBotLen * 0.5;
  const trayFrontTopZ = trayCenterZ + trayLen * 0.54;
  const trayRearTopZ = trayCenterZ - trayLen * 0.46;
  const wheelZ = trayFrontTopZ + 0.11 * S;
  const railFrontX = tireW * 0.5 + 0.036 * S;
  const handleEndZ = trayRearTopZ - 0.44 * S;
  const handleY = trayBotY + 0.175 * S;
  const legFrontZ = trayRearBotZ + 0.08 * S;
  const legRearZ = trayRearBotZ - 0.15 * S;
  const legHalfW = 0.205 * S;
  const tiltRad = tiltAmount * 0.26;
  const rRail = 0.021 * S;
  const rLog = 0.056 * S;

  const L = strictLayout({
    S, rWheel, rRim, tireW, trayLen, trayBotLen, trayTopW, trayBotW, trayH,
    trayWallT, trayCenterZ, trayBotY, trayFrontBotZ, trayRearBotZ,
    trayFrontTopZ, trayRearTopZ, wheelZ, railFrontX, handleEndZ, handleY,
    legFrontZ, legRearZ, legHalfW, tiltRad, rRail, rLog
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matTray = makeMat('mat_barrow_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.42, metalness: 0.28, hdrMetalness: 0.55,
    weathering: 'subtle', microKind: 'panel_lines', normalScale: 0.28
  });
  const matRim = makeMat('mat_barrow_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matWood = makeMat('mat_barrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.45
  });
  const matIron = makeMat('mat_barrow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_barrow_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    aoAxis: 'radial_y', microTexture: true, microKind: 'rubber', normalScale: 0.55
  });
  const matGrip = makeMat('mat_barrow_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.50
  });
  const matSoil = makeMat('mat_barrow_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'stone', normalScale: 0.65
  });
  const matClay = makeMat('mat_barrow_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.78, metalness: 0.02
  });
  const matBark = makeMat('mat_barrow_bark', 'wood_natural', {
    color: pal.bark, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'bark', normalScale: 0.65
  });
  const matLeather = makeMat('mat_barrow_leather', 'cloth_accent', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.45
  });
  const matGlass = makeMat('mat_barrow_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_barrow_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.garden_emerald;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrow_tray) matByName.mat_barrow_tray.color.set(p.tray);
    if (matByName.mat_barrow_rim) matByName.mat_barrow_rim.color.set(p.rim);
    if (matByName.mat_barrow_wood) matByName.mat_barrow_wood.color.set(p.wood);
    if (matByName.mat_barrow_iron) matByName.mat_barrow_iron.color.set(p.iron);
    if (matByName.mat_barrow_brass) matByName.mat_barrow_brass.color.set(p.brass);
    if (matByName.mat_barrow_rubber) matByName.mat_barrow_rubber.color.set(p.rubber);
    if (matByName.mat_barrow_grip) matByName.mat_barrow_grip.color.set(p.rubber);
    if (matByName.mat_barrow_soil) matByName.mat_barrow_soil.color.set(p.soil);
    if (matByName.mat_barrow_clay) matByName.mat_barrow_clay.color.set(p.clay);
    if (matByName.mat_barrow_bark) matByName.mat_barrow_bark.color.set(p.bark);
    if (matByName.mat_barrow_glow) {
      matByName.mat_barrow_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrow_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_barrow_glow, gHex, 1.50);
    }
  });

  // Single-root kinematic hierarchy centered on the front wheel axle
  const barrowPivot = markNamedPart(mountPivotAtLocal('barrow_pivot', animGroup, [0, L.rWheel, L.wheelZ], {
    role: 'barrow_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: tiltAmount
  }));
  const barrowTiltOffset = makeOffsetGroup(barrowPivot, 'barrow_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  const toTiltY = (wy) => wy - L.rWheel;
  const toTiltZ = (wz) => wz - L.wheelZ;

  // ---- 1. Front Pneumatic Wheel Assembly ----
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', barrowPivot, [0, 0, 0], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfTW = L.tireW * 0.5;
  const tirePts = [
    [L.rRim * 0.96, -halfTW * 0.72],
    [L.rRim * 1.12, -halfTW * 0.94],
    [L.rWheel * 0.86, -halfTW],
    [L.rWheel * 0.97, -halfTW * 0.78],
    [L.rWheel, -halfTW * 0.35],
    [L.rWheel, halfTW * 0.35],
    [L.rWheel * 0.97, halfTW * 0.78],
    [L.rWheel * 0.86, halfTW],
    [L.rRim * 1.12, halfTW * 0.94],
    [L.rRim * 0.96, halfTW * 0.72],
    [L.rRim * 0.96, -halfTW * 0.72]
  ];
  const tireGeo = makeLatheProfile(tirePts, 24);
  const tireMesh = markNamedPart(makeMesh('barrow_wheel_tire', tireGeo, matRubber));
  tireMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(tireMesh);
  tireGeo.dispose();

  const lugGeo = makeRoundedBox(L.tireW * 0.78, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const lugCount = 12;
  for (let i = 0; i < lugCount; i++) {
    const ang = (i / lugCount) * Math.PI * 2;
    const lug = makeMesh(`barrow_tire_lug_${i + 1}`, lugGeo, matRubber);
    lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.004 * S), Math.sin(ang) * (L.rWheel - 0.004 * S));
    lug.rotation.x = ang;
    wheelPivot.add(lug);
  }
  lugGeo.dispose();

  const rimPts = [
    [0, -halfTW * 0.62],
    [L.rRim * 0.42, -halfTW * 0.62],
    [L.rRim * 0.76, -halfTW * 0.38],
    [L.rRim * 0.98, -halfTW * 0.70],
    [L.rRim * 1.02, -halfTW * 0.60],
    [L.rRim * 1.02, halfTW * 0.60],
    [L.rRim * 0.98, halfTW * 0.70],
    [L.rRim * 0.76, halfTW * 0.38],
    [L.rRim * 0.42, halfTW * 0.62],
    [0, halfTW * 0.62]
  ];
  const rimGeo = makeLatheProfile(rimPts, 20);
  const rimMesh = markNamedPart(makeMesh('barrow_wheel_rim', rimGeo, matBrass));
  rimMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(rimMesh);
  rimGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, -halfTW * 0.88],
    [0.030 * S, -halfTW * 0.88],
    [0.036 * S, -halfTW * 0.60],
    [0.036 * S, halfTW * 0.60],
    [0.030 * S, halfTW * 0.88],
    [0, halfTW * 0.88]
  ], 14);
  const hubCap = makeMesh('barrow_wheel_hub', hubCapGeo, matIron);
  hubCap.rotation.z = Math.PI * 0.5;
  wheelPivot.add(hubCap);
  hubCapGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (let bi = 0; bi < 5; bi++) {
      const a = (bi / 5) * Math.PI * 2;
      const b = makeMesh(`barrow_lug_bolt_${sx > 0 ? 'l' : 'r'}_${bi + 1}`, boltGeo, matIron);
      b.position.set(sx * (halfTW * 0.52), Math.cos(a) * L.rRim * 0.56, Math.sin(a) * L.rRim * 0.56);
      wheelPivot.add(b);
    }
  }
  boltGeo.dispose();

  // ---- 2. Chassis Frame Rails, Handles, Axle Brackets & Front Dump Guard ----
  makeStrutBetween(
    'barrow_axle_shaft',
    [-L.railFrontX - 0.012 * S, 0, 0],
    [L.railFrontX + 0.012 * S, 0, 0],
    0.015 * S,
    matIron,
    { parent: barrowTiltOffset, embed: 0.008 * S, radialSeg: 10 }
  );

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.072 * S, 0.068 * S, 0.007 * S, 1, 2.5));
  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, L.trayBotLen * 0.72, 0.009 * S, 1, 2.4));
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rRail * 1.18, 0],
    [L.rRail * 1.18, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const brk = makeMesh(`barrow_axle_bracket_${tag}`, bracketGeo, matIron);
    brk.position.set(sx * L.railFrontX, 0.022 * S, 0);
    barrowTiltOffset.add(brk);

    const railPts = [
      [sx * L.railFrontX, 0.036 * S, 0.015 * S],
      [sx * 0.135 * S, toTiltY(L.trayBotY - 0.038 * S), toTiltZ(L.trayFrontBotZ + 0.03 * S)],
      [sx * 0.168 * S, toTiltY(L.trayBotY - 0.022 * S), toTiltZ(L.trayRearBotZ - 0.02 * S)],
      [sx * 0.235 * S, toTiltY(L.handleY - 0.025 * S), toTiltZ(L.handleEndZ + 0.17 * S)],
      [sx * 0.252 * S, toTiltY(L.handleY), toTiltZ(L.handleEndZ + 0.11 * S)]
    ];
    const railGeo = makeTaperedTube(railPts, [L.rRail * 0.92, L.rRail * 1.05, L.rRail * 1.05, L.rRail, L.rRail * 0.96], 20, 10, {
      capEnds: true
    });
    const railMesh = markNamedPart(makeMesh(`barrow_frame_rail_${tag}`, railGeo, matWood));
    barrowTiltOffset.add(railMesh);
    railGeo.dispose();

    const gripStart = [sx * 0.250 * S, toTiltY(L.handleY - 0.003 * S), toTiltZ(L.handleEndZ + 0.125 * S)];
    const gripEnd = [sx * 0.264 * S, toTiltY(L.handleY + 0.014 * S), toTiltZ(L.handleEndZ)];
    const gripGeo = makeTaperedTube(
      [gripStart, [(gripStart[0] + gripEnd[0]) * 0.5, (gripStart[1] + gripEnd[1]) * 0.5 + 0.003 * S, (gripStart[2] + gripEnd[2]) * 0.5], gripEnd],
      [L.rRail * 1.24, L.rRail * 1.38, L.rRail * 1.18],
      12, 12, { capEnds: true }
    );
    const gripMesh = markNamedPart(makeMesh(`barrow_handle_grip_${tag}`, gripGeo, matGrip));
    barrowTiltOffset.add(gripMesh);
    gripGeo.dispose();

    const ferrule = makeMesh(`barrow_handle_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.position.set(gripStart[0], gripStart[1], gripStart[2] + 0.012 * S);
    ferrule.rotation.x = Math.PI * 0.5;
    barrowTiltOffset.add(ferrule);

    const riser = makeMesh(`barrow_tray_riser_${tag}`, riserGeo, matWood);
    riser.position.set(sx * 0.148 * S, toTiltY(L.trayBotY - 0.018 * S), toTiltZ(L.trayCenterZ));
    barrowTiltOffset.add(riser);
  }
  bracketGeo.dispose();
  riserGeo.dispose();
  ferruleGeo.dispose();

  // Front Nose Dump Guard U-Bar + Stay Struts
  const guardPts = [
    [-L.railFrontX, 0.032 * S, 0.01 * S],
    [-L.railFrontX * 1.05, 0.055 * S, L.rWheel + 0.048 * S],
    [-L.railFrontX * 0.58, 0.145 * S, L.rWheel + 0.056 * S],
    [0, 0.168 * S, L.rWheel + 0.058 * S],
    [L.railFrontX * 0.58, 0.145 * S, L.rWheel + 0.056 * S],
    [L.railFrontX * 1.05, 0.055 * S, L.rWheel + 0.048 * S],
    [L.railFrontX, 0.032 * S, 0.01 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.014 * S, 22, 10, { capEnds: true });
  const guardMesh = markNamedPart(makeMesh('barrow_nose_guard', guardGeo, matIron));
  barrowTiltOffset.add(guardMesh);
  guardGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `barrow_front_stay_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.railFrontX * 0.82, 0.115 * S, L.rWheel + 0.036 * S],
      [sx * 0.145 * S, toTiltY(L.trayBotY + 0.055 * S), toTiltZ(L.trayFrontBotZ + 0.04 * S)],
      0.011 * S,
      matIron,
      { parent: barrowTiltOffset, embed: 0.016 * S, radialSeg: 8 }
    );
  }

  // ---- 3. Rear Support Legs, Skid Pads & Cross-Braces ----
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.018 * S, 0.25 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const legPts = [
      [sx * 0.160 * S, toTiltY(L.trayBotY - 0.022 * S), toTiltZ(L.legFrontZ + 0.05 * S)],
      [sx * L.legHalfW, toTiltY(0.14 * S), toTiltZ(L.legFrontZ)],
      [sx * L.legHalfW, toTiltY(0.018 * S), toTiltZ(L.legFrontZ - 0.02 * S)],
      [sx * L.legHalfW, toTiltY(0.018 * S), toTiltZ(L.legRearZ + 0.02 * S)],
      [sx * L.legHalfW, toTiltY(0.14 * S), toTiltZ(L.legRearZ - 0.02 * S)],
      [sx * 0.185 * S, toTiltY(L.trayBotY + 0.015 * S), toTiltZ(L.legRearZ - 0.09 * S)]
    ];
    const legGeo = makeTaperedTube(legPts, 0.015 * S, 22, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`barrow_support_leg_${tag}`, legGeo, matIron));
    barrowTiltOffset.add(legMesh);
    legGeo.dispose();

    const skid = makeMesh(`barrow_leg_skid_${tag}`, skidGeo, matRubber);
    skid.position.set(sx * L.legHalfW, toTiltY(0.009 * S), toTiltZ((L.legFrontZ + L.legRearZ) * 0.5));
    barrowTiltOffset.add(skid);

    makeStrutBetween(
      `barrow_leg_brace_${tag}`,
      [sx * L.legHalfW, toTiltY(0.145 * S), toTiltZ(L.legFrontZ)],
      [sx * 0.155 * S, toTiltY(L.trayBotY - 0.018 * S), toTiltZ(L.trayCenterZ + 0.08 * S)],
      0.010 * S,
      matIron,
      { parent: barrowTiltOffset, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  skidGeo.dispose();

  makeStrutBetween(
    'barrow_leg_crossbar',
    [-L.legHalfW, toTiltY(0.135 * S), toTiltZ((L.legFrontZ + L.legRearZ) * 0.5)],
    [L.legHalfW, toTiltY(0.135 * S), toTiltZ((L.legFrontZ + L.legRearZ) * 0.5)],
    0.012 * S,
    matIron,
    { parent: barrowTiltOffset, embed: 0.014 * S, radialSeg: 8 }
  );

  // ---- 4. Sculpted 5-Wall Hollow Flared Tray + Rolled Tubular Rim ----
  const trayFloorGeo = makeRoundedBox(L.trayBotW + 0.012 * S, L.trayWallT, L.trayBotLen + 0.012 * S, 0.006 * S, 2, smoothVal);
  const trayFloor = markNamedPart(makeMesh('barrow_tray_floor', trayFloorGeo, matTray));
  trayFloor.userData.aoOccluder = false;
  trayFloor.position.set(0, toTiltY(L.trayBotY), toTiltZ(L.trayCenterZ));
  barrowTiltOffset.add(trayFloor);
  trayFloorGeo.dispose();

  const sideFlareDx = (L.trayTopW - L.trayBotW) * 0.5;
  const sideSlantH = Math.hypot(L.trayH, sideFlareDx);
  const sideTiltAng = Math.atan2(sideFlareDx, L.trayH);
  const sideProfile2D = [
    [L.trayRearBotZ - L.trayCenterZ, -sideSlantH * 0.5],
    [L.trayFrontBotZ - L.trayCenterZ, -sideSlantH * 0.5],
    [L.trayFrontTopZ - L.trayCenterZ, sideSlantH * 0.5],
    [L.trayRearTopZ - L.trayCenterZ, sideSlantH * 0.5]
  ];
  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, L.trayWallT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
  }));

  let leftWallMesh = null;
  let rightWallMesh = null;
  for (const sx of [-1, 1]) {
    const wall = markNamedPart(makeMesh(`barrow_tray_wall_${sx > 0 ? 'l' : 'r'}`, sideWallGeo, matTray));
    wall.userData.aoOccluder = false;
    wall.position.set(
      sx * (L.trayBotW * 0.5 + sideFlareDx * 0.5),
      toTiltY(L.trayBotY + L.trayH * 0.5),
      toTiltZ(L.trayCenterZ)
    );
    wall.rotation.z = -sx * sideTiltAng;
    barrowTiltOffset.add(wall);
    if (sx > 0) leftWallMesh = wall;
    else rightWallMesh = wall;
  }
  sideWallGeo.dispose();

  // Front sloped dump chute wall
  const frontDz = L.trayFrontTopZ - L.trayFrontBotZ;
  const frontSlantH = Math.hypot(L.trayH, frontDz);
  const frontTiltAng = Math.atan2(frontDz, L.trayH);
  const frontWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.trayBotW * 0.5, -frontSlantH * 0.5],
    [L.trayBotW * 0.5, -frontSlantH * 0.5],
    [L.trayTopW * 0.5, frontSlantH * 0.5],
    [-L.trayTopW * 0.5, frontSlantH * 0.5]
  ], L.trayWallT * 0.92, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const frontWall = markNamedPart(makeMesh('barrow_tray_front', frontWallGeo, matTray));
  frontWall.userData.aoOccluder = false;
  frontWall.position.set(
    0,
    toTiltY(L.trayBotY + L.trayH * 0.5),
    toTiltZ((L.trayFrontBotZ + L.trayFrontTopZ) * 0.5)
  );
  frontWall.rotation.x = frontTiltAng;
  barrowTiltOffset.add(frontWall);
  frontWallGeo.dispose();

  // Rear sloped wall
  const rearDz = L.trayRearBotZ - L.trayRearTopZ;
  const rearSlantH = Math.hypot(L.trayH, rearDz);
  const rearTiltAng = Math.atan2(rearDz, L.trayH);
  const rearWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-L.trayBotW * 0.5, -rearSlantH * 0.5],
    [L.trayBotW * 0.5, -rearSlantH * 0.5],
    [L.trayTopW * 0.5, rearSlantH * 0.5],
    [-L.trayTopW * 0.5, rearSlantH * 0.5]
  ], L.trayWallT * 0.92, 0.004 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const rearWall = markNamedPart(makeMesh('barrow_tray_rear', rearWallGeo, matTray));
  rearWall.userData.aoOccluder = false;
  rearWall.position.set(
    0,
    toTiltY(L.trayBotY + L.trayH * 0.5),
    toTiltZ((L.trayRearBotZ + L.trayRearTopZ) * 0.5)
  );
  rearWall.rotation.x = -rearTiltAng;
  barrowTiltOffset.add(rearWall);
  rearWallGeo.dispose();

  // Continuous rolled tubular top rim
  const rimY = toTiltY(L.trayBotY + L.trayH + 0.004 * S);
  const rimHW = L.trayTopW * 0.5;
  const rimFZ = toTiltZ(L.trayFrontTopZ);
  const rimRZ = toTiltZ(L.trayRearTopZ);
  const rimCorner = 0.048 * S;
  const rimLoopPts = [
    [rimHW - rimCorner, rimY, rimFZ],
    [rimHW, rimY, rimFZ - rimCorner],
    [rimHW, rimY, rimRZ + rimCorner],
    [rimHW - rimCorner, rimY, rimRZ],
    [-rimHW + rimCorner, rimY, rimRZ],
    [-rimHW, rimY, rimRZ + rimCorner],
    [-rimHW, rimY, rimFZ - rimCorner],
    [-rimHW + rimCorner, rimY, rimFZ]
  ];
  const rolledRimGeo = makeTaperedTube(rimLoopPts, 0.017 * S, 36, 10, { closed: true });
  const rolledRim = markNamedPart(makeMesh('barrow_tray_rim', rolledRimGeo, matRim));
  barrowTiltOffset.add(rolledRim);
  rolledRimGeo.dispose();

  // Exterior corner reinforcement straps & interior floor carriage bolts
  const ribGeo = makeRoundedBox(0.014 * S, L.trayWallT * 0.85, L.trayBotLen * 0.84, 0.004 * S, 1, 2.2);
  const floorBoltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`barrow_floor_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matRim);
    rib.position.set(sx * 0.11 * S, toTiltY(L.trayBotY + L.trayWallT * 0.5 + 0.002 * S), toTiltZ(L.trayCenterZ));
    barrowTiltOffset.add(rib);

    for (const sz of [-1, 1]) {
      const fb = makeMesh(`barrow_floor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, floorBoltGeo, matBrass);
      fb.position.set(sx * 0.135 * S, toTiltY(L.trayBotY + L.trayWallT * 0.55), toTiltZ(L.trayCenterZ + sz * L.trayBotLen * 0.28));
      barrowTiltOffset.add(fb);
    }
  }
  ribGeo.dispose();
  floorBoltGeo.dispose();

  // Side Maker Stencil Decals
  const matSideDecal = makeCanvasDecal('mat_barrow_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.82)';
    ctx2d.fillRect(10, 14, w - 20, h - 28);
    ctx2d.strokeStyle = '#E6C26E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(16, 20, w - 32, h - 40);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BARROW NO.4', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#E6C26E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.10 });

  if (leftWallMesh) {
    mountSurfaceDecal('barrow_stencil_l', leftWallMesh, matSideDecal, [0.24 * S, 0.11 * S], {
      face: '+x',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: barrowTiltOffset
    });
  }
  if (rightWallMesh) {
    mountSurfaceDecal('barrow_stencil_r', rightWallMesh, matSideDecal, [0.24 * S, 0.11 * S], {
      face: '-x',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: barrowTiltOffset
    });
  }

  // ---- 5. Asymmetric Front-Left Work Lantern (Hero Focal + Night Mode Glow) ----
  const lanternX = 0.245 * S;
  const lanternY = toTiltY(L.trayBotY + 0.065 * S);
  const lanternZ = toTiltZ(L.trayFrontTopZ - 0.04 * S);
  makeStrutBetween(
    'barrow_lantern_arm',
    [L.trayBotW * 0.46, toTiltY(L.trayBotY + 0.03 * S), toTiltZ(L.trayFrontBotZ + 0.02 * S)],
    [lanternX, lanternY + 0.048 * S, lanternZ],
    0.009 * S,
    matIron,
    { parent: barrowTiltOffset, embed: 0.015 * S, radialSeg: 8 }
  );

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.052 * S],
    [0.038 * S, -0.052 * S],
    [0.042 * S, -0.036 * S],
    [0.032 * S, -0.028 * S],
    [0, -0.028 * S]
  ], 14);
  const lanternBase = markNamedPart(makeMesh('barrow_lantern_base', lanternBaseGeo, matBrass));
  lanternBase.position.set(lanternX, lanternY, lanternZ);
  barrowTiltOffset.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternCapGeo = makeLatheProfile([
    [0, 0.028 * S],
    [0.044 * S, 0.028 * S],
    [0.032 * S, 0.050 * S],
    [0.012 * S, 0.058 * S],
    [0, 0.058 * S]
  ], 14);
  const lanternCap = makeMesh('barrow_lantern_cap', lanternCapGeo, matBrass);
  lanternCap.position.set(lanternX, lanternY, lanternZ);
  barrowTiltOffset.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, amp: 0.03, seed: 11 });
  const lanternCore = markNamedPart(makeMesh('barrow_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternY, lanternZ);
  barrowTiltOffset.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0.030 * S, -0.030 * S],
    [0.035 * S, 0],
    [0.030 * S, 0.030 * S]
  ], 14);
  const lanternGlass = makeMesh('barrow_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternY, lanternZ);
  barrowTiltOffset.add(lanternGlass);
  lanternGlassGeo.dispose();

  // ---- 6. Selectable Cargo Loads (`cargoType` structure knob) ----
  const cargoBaseY = toTiltY(L.trayBotY + L.trayWallT * 0.5);
  const cargoCenterZ = toTiltZ(L.trayCenterZ + 0.015 * S);

  if (cargoType === 'soil_and_tools') {
    const soilGeo = makeSmoothBlob(L.trayBotW * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.8,
      scaleX: 1.32, scaleY: 0.72, scaleZ: (L.trayLen / L.trayTopW) * 1.15, seed: 19
    });
    const soilMesh = markNamedPart(makeMesh('barrow_cargo_soil', soilGeo, matSoil));
    soilMesh.position.set(0, cargoBaseY + 0.115 * S, cargoCenterZ);
    barrowTiltOffset.add(soilMesh);
    soilGeo.dispose();

    // Hand trowel resting atop the soil mound
    const trowelHandleGeo = makeLatheProfile([
      [0, -0.075 * S],
      [0.015 * S, -0.070 * S],
      [0.017 * S, -0.015 * S],
      [0.012 * S, 0.025 * S],
      [0, 0.025 * S]
    ], 12);
    const trowelHandle = markNamedPart(makeMesh('barrow_trowel_handle', trowelHandleGeo, matWood));
    trowelHandle.position.set(-0.08 * S, cargoBaseY + 0.245 * S, cargoCenterZ - 0.09 * S);
    trowelHandle.rotation.set(0.68, 0.35, -0.25);
    barrowTiltOffset.add(trowelHandle);
    trowelHandleGeo.dispose();

    const trowelBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.024 * S, 0],
      [0.024 * S, 0],
      [0.036 * S, 0.075 * S],
      [0, 0.135 * S],
      [-0.036 * S, 0.075 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const trowelBlade = makeMesh('barrow_trowel_blade', trowelBladeGeo, matIron);
    trowelBlade.position.set(-0.04 * S, cargoBaseY + 0.22 * S, cargoCenterZ - 0.02 * S);
    trowelBlade.rotation.set(1.25, 0.35, -0.20);
    barrowTiltOffset.add(trowelBlade);
    trowelBladeGeo.dispose();

    // Two nestled terracotta clay pots
    const potGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.058 * S, 0.085 * S],
      [0.065 * S, 0.092 * S],
      [0.065 * S, 0.112 * S],
      [0.052 * S, 0.112 * S],
      [0.042 * S, 0.035 * S],
      [0, 0.035 * S]
    ], 16);
    for (const [pi, px, py, pz, rx, rz] of [
      [1, 0.105, 0.165, 0.055, 0.24, -0.32],
      [2, 0.015, 0.185, 0.135, -0.35, 0.18]
    ]) {
      const pot = makeMesh(`barrow_cargo_pot_${pi}`, potGeo, matClay);
      pot.position.set(px * S, cargoBaseY + py * S, cargoCenterZ + pz * S);
      pot.rotation.set(rx + (rand() - 0.5) * 0.06, rand() * Math.PI, rz + (rand() - 0.5) * 0.06);
      barrowTiltOffset.add(pot);
    }
    potGeo.dispose();
  } else if (cargoType === 'firewood_logs') {
    const logLen = L.trayBotLen * 1.06;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5],
      [L.rLog * 0.96, -logLen * 0.5],
      [L.rLog, -logLen * 0.18],
      [L.rLog * 0.94, logLen * 0.22],
      [L.rLog * 0.98, logLen * 0.5],
      [0, logLen * 0.5]
    ], 12);
    const yRow1 = cargoBaseY + L.rLog * 1.05;
    const yRow2 = yRow1 + L.rLog * Math.sqrt(3) * 0.98;
    const logSlots = [
      [-L.rLog * 2.08, yRow1, 0.0],
      [0, yRow1, 0.02 * S],
      [L.rLog * 2.08, yRow1, -0.01 * S],
      [-L.rLog * 1.04, yRow2, 0.01 * S],
      [L.rLog * 1.04, yRow2, -0.02 * S]
    ];
    for (let li = 0; li < logSlots.length; li++) {
      const [lx, ly, lz] = logSlots[li];
      const log = markNamedPart(makeMesh(`barrow_cargo_log_${li + 1}`, logGeo, matBark));
      log.position.set(lx, ly, cargoCenterZ + lz);
      log.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, rand() * Math.PI);
      barrowTiltOffset.add(log);
    }
    logGeo.dispose();

    // Leather cinch strap wrapping the log stack
    const strapPts = [
      [-L.rLog * 2.95, yRow1 - L.rLog * 0.2, cargoCenterZ],
      [-L.rLog * 2.15, yRow2 + L.rLog * 0.72, cargoCenterZ],
      [0, yRow2 + L.rLog * 1.15, cargoCenterZ],
      [L.rLog * 2.15, yRow2 + L.rLog * 0.72, cargoCenterZ],
      [L.rLog * 2.95, yRow1 - L.rLog * 0.2, cargoCenterZ],
      [0, yRow1 - L.rLog * 0.75, cargoCenterZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.018 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.35 });
    const strapMesh = makeMesh('barrow_cargo_strap', strapGeo, matLeather);
    barrowTiltOffset.add(strapMesh);
    strapGeo.dispose();
  } else if (cargoType === 'ore_crystals') {
    const rubbleGeo = makeSmoothBlob(L.trayBotW * 0.42, {
      wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.4,
      scaleX: 1.28, scaleY: 0.62, scaleZ: (L.trayLen / L.trayTopW) * 1.08, seed: 31
    });
    const rubble = markNamedPart(makeMesh('barrow_cargo_rubble', makeFaceted(rubbleGeo), matSoil));
    rubble.position.set(0, cargoBaseY + 0.095 * S, cargoCenterZ);
    barrowTiltOffset.add(rubble);
    rubbleGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.042 * S, 0.025 * S],
      [0.048 * S, 0.115 * S],
      [0, 0.205 * S]
    ], 6)));
    for (const [ci, cx, cy, cz, rx, rz, sc] of [
      [1, -0.09, 0.10, -0.05, -0.22, 0.34, 1.05],
      [2, 0.08, 0.11, 0.04, 0.28, -0.26, 0.92],
      [3, -0.01, 0.13, 0.09, 0.35, 0.12, 0.85],
      [4, 0.04, 0.12, -0.10, -0.30, -0.18, 0.78]
    ]) {
      const shard = markNamedPart(makeMesh(`barrow_cargo_crystal_${ci}`, shardGeo, matGlow, false));
      shard.position.set(cx * S, cargoBaseY + cy * S, cargoCenterZ + cz * S);
      shard.rotation.set(rx, ci * 1.1, rz);
      shard.scale.setScalar(sc);
      barrowTiltOffset.add(shard);
    }
    shardGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', barrowTiltOffset, [0, cargoBaseY + 0.14 * S, cargoCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', barrowTiltOffset, [0, toTiltY(L.trayBotY + L.trayH + 0.02 * S), cargoCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrowTiltOffset, {
    name: 'col_barrow_body',
    type: 'box',
    parentNode: barrowTiltOffset,
    layer: 'prop'
  });
  addAutoCollider(wheelPivot, {
    name: 'col_barrow_wheel',
    type: 'sphere',
    parentNode: wheelPivot,
    layer: 'prop'
  });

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