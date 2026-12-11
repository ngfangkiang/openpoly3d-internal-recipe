// Asset: wheelbarrow | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (chassis_pivot -> wheel_front_pivot)
// Stylized vinyl-chibi garden & workshop wheelbarrow with hollow flared tray, cargo variants, and night lantern.

export const meta = {
  id: 'wheelbarrow',
  name: 'Stylized Workshop Wheelbarrow',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cargo_carrier', 'rolling_wheel', 'customizable_colorway'],
  sceneTags: ['wheelbarrow', 'farm', 'garden', 'workshop', 'crafting', 'prop', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow wheelbarrow tray for hauling resources, crates, or harvest pickups',
    top_stack: 'Top center of tray rim for stacking planks, sacks, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_red',
      options: ['heritage_red', 'orchard_green', 'timber_oak', 'industrial_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.74,
      step: 0.02
    },
    cargoType: {
      type: 'select',
      group: 'structure',
      default: 'soil_pumpkins',
      options: ['soil_pumpkins', 'firewood_logs', 'stone_bricks', 'empty']
    },
    hasLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Harvest Garden Wheelbarrow',
      values: {
        colorway: 'heritage_red',
        accentColor: '',
        trayWidth: 0.62,
        cargoType: 'soil_pumpkins',
        hasLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Timber Barrow',
      values: {
        colorway: 'timber_oak',
        accentColor: '',
        trayWidth: 0.52,
        cargoType: 'empty',
        hasLantern: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Masonry Barrow',
      values: {
        colorway: 'industrial_yellow',
        accentColor: '',
        trayWidth: 0.74,
        cargoType: 'stone_bricks',
        hasLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Lantern Firewood Barrow',
      values: {
        colorway: 'orchard_green',
        accentColor: '#FF9E2C',
        trayWidth: 0.64,
        cargoType: 'firewood_logs',
        hasLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Timber Log Hauler',
      values: {
        colorway: 'timber_oak',
        accentColor: '#00E5FF',
        trayWidth: 0.68,
        cargoType: 'firewood_logs',
        hasLantern: false,
        nightMode: false,
        scale: 1.10
      }
    }
  },
  relatedAssets: [
    'garden_watering_can',
    'stacked_firewood_rack',
    'wooden_harvest_crate',
    'hand_trowel_toolset'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_red', 'orchard_green', 'timber_oak', 'industrial_yellow'], 'heritage_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.52, 0.74, 0.62);
  const cargoType = pick(options.cargoType, ['soil_pumpkins', 'firewood_logs', 'stone_bricks', 'empty'], 'soil_pumpkins');
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cargoType, hasLantern, nightMode, scale: scaleVal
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
    heritage_red:      { tray: '#C93B4B', rim: '#A32A38', wood: '#9C6B3F', iron: '#3A414A', brass: '#D4A24C', grip: '#4A3122', glow: '#FF9E2C' },
    orchard_green:     { tray: '#3B8C5A', rim: '#2A6B43', wood: '#9E6E42', iron: '#384048', brass: '#D8A64E', grip: '#4D3525', glow: '#FF9E2C' },
    timber_oak:        { tray: '#8E5F36', rim: '#6E4726', wood: '#A8784A', iron: '#363C44', brass: '#CFA04A', grip: '#452E1E', glow: '#FFB347' },
    industrial_yellow: { tray: '#E0A32A', rim: '#B87F1B', wood: '#7E5634', iron: '#343A42', brass: '#C49A45', grip: '#2D3138', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.175 * S;
  const tireW = 0.088 * S;
  const zWheel = 0.42 * S;
  const trayW = trayWidth * S;
  const botW = trayW * 0.64;
  const zTray = -0.02 * S;
  const yBot = 0.38 * S;
  const yTop = 0.62 * S;
  const trayH = yTop - yBot;
  const botFrontZ = zTray + 0.24 * S;
  const botRearZ = zTray - 0.24 * S;
  const topFrontZ = zTray + 0.46 * S;
  const topRearZ = zTray - 0.32 * S;
  const wallT = 0.024 * S;
  const rHandle = 0.021 * S;
  const xFork = tireW * 0.5 + 0.044 * S;
  const xHandleRear = trayW * 0.43;
  const yHandleRear = 0.46 * S;
  const zHandleRear = -0.74 * S;
  const yFork = rWheel + 0.022 * S;
  const zFork = zWheel + 0.04 * S;
  const legShoeH = 0.024 * S;
  const sideTilt = Math.atan2((trayW - botW) * 0.5, trayH);
  const sideSlantH = Math.hypot((trayW - botW) * 0.5, trayH);
  const frontTilt = Math.atan2(topFrontZ - botFrontZ, trayH);
  const frontSlantH = Math.hypot(topFrontZ - botFrontZ, trayH);
  const rearTilt = Math.atan2(botRearZ - topRearZ, trayH);
  const rearSlantH = Math.hypot(botRearZ - topRearZ, trayH);

  const L = strictLayout({
    S, rWheel, tireW, zWheel, trayW, botW, zTray, yBot, yTop, trayH,
    botFrontZ, botRearZ, topFrontZ, topRearZ, wallT,
    rHandle, xFork, xHandleRear, yHandleRear, zHandleRear, yFork, zFork, legShoeH,
    sideTilt, sideSlantH, frontTilt, frontSlantH, rearTilt, rearSlantH
  });

  const toChassis = (x, y, z) => [x, y - L.rWheel, z - L.zWheel];
  const evalRailAtZ = (zVal) => {
    const t = (L.zFork - zVal) / (L.zFork - L.zHandleRear);
    return {
      x: L.xFork + (L.xHandleRear - L.xFork) * t,
      y: L.yFork + (L.yHandleRear - L.yFork) * t
    };
  };

  const smoothVal = roleProfile.smoothness || 2.35;
  const matTray = makeMat('mat_wb_tray', 'primary_surface', {
    color: pal.tray,
    roughness: colorway === 'timber_oak' ? 0.72 : 0.42,
    metalness: colorway === 'timber_oak' ? 0.03 : 0.16,
    microTexture: true,
    microKind: colorway === 'timber_oak' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matRim = makeMat('mat_wb_rim', 'secondary_trim', {
    color: pal.rim,
    roughness: 0.38,
    metalness: 0.24,
    hdrMetalness: 0.45
  });
  const matWood = makeMat('mat_wb_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_wb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_wb_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_wb_rubber', 'secondary_trim', {
    color: '#2B3038',
    roughness: 0.82,
    metalness: 0.02,
    aoAxis: 'radial_y',
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_wb_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matSoil = makeMat('mat_wb_soil', 'stone_mineral', {
    color: '#4F3826',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matPumpkin = makeMat('mat_wb_pumpkin', 'organic_skin', {
    color: '#E67A2E',
    roughness: 0.46,
    metalness: 0.02
  });
  const matStem = makeMat('mat_wb_stem', 'organic_skin', {
    color: '#3F6E36',
    roughness: 0.78,
    metalness: 0.02
  });
  const matBark = makeMat('mat_wb_bark', 'wood_natural', {
    color: '#634329',
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matCutWood = makeMat('mat_wb_cut_wood', 'wood_natural', {
    color: '#D8B180',
    roughness: 0.76,
    metalness: 0.02
  });
  const matStone = makeMat('mat_wb_stone', 'stone_mineral', {
    color: '#808792',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matBrick = makeMat('mat_wb_brick', 'stone_mineral', {
    color: '#A85442',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_wb_glass', 'glass_clear', {
    color: '#FFF2CC',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matLanternCore = makeMat('mat_wb_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_wb_tray) matByName.mat_wb_tray.color.set(p.tray);
    if (matByName.mat_wb_rim) matByName.mat_wb_rim.color.set(p.rim);
    if (matByName.mat_wb_wood) matByName.mat_wb_wood.color.set(p.wood);
    if (matByName.mat_wb_iron) matByName.mat_wb_iron.color.set(p.iron);
    if (matByName.mat_wb_brass) matByName.mat_wb_brass.color.set(p.brass);
    if (matByName.mat_wb_grip) matByName.mat_wb_grip.color.set(p.grip);
    if (matByName.mat_wb_lantern_core) {
      matByName.mat_wb_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_wb_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_wb_lantern_core, gHex, 1.45);
    }
  });

  // Single-root kinematic hierarchy anchored at the front wheel axle
  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.rWheel, L.zWheel], {
    role: 'tilt_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 55] }
  }));
  const chassisBody = makeOffsetGroup(chassisPivot, 'chassis_body_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  // Front Wheel Assembly (centered strictly at [0, 0, 0] on wheel_front_pivot)
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', chassisPivot, [0, 0, 0], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const rRim = L.rWheel * 0.56;
  const halfTW = L.tireW * 0.5;
  const tireProfile = [
    [rRim * 0.94, -halfTW * 0.72],
    [L.rWheel * 0.82, -halfTW],
    [L.rWheel * 0.96, -halfTW * 0.86],
    [L.rWheel, -halfTW * 0.42],
    [L.rWheel, halfTW * 0.42],
    [L.rWheel * 0.96, halfTW * 0.86],
    [L.rWheel * 0.82, halfTW],
    [rRim * 0.94, halfTW * 0.72],
    [rRim * 0.94, -halfTW * 0.72]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 22);
  const tireMesh = markNamedPart(makeMesh('wheel_front_tire', tireGeo, matRubber));
  tireMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(tireMesh);
  tireGeo.dispose();

  const rimGeo = makeLatheProfile([
    [0, -halfTW * 0.58],
    [rRim * 0.36, -halfTW * 0.58],
    [rRim * 0.46, -halfTW * 0.34],
    [rRim * 0.86, -halfTW * 0.46],
    [rRim * 0.98, -halfTW * 0.66],
    [rRim * 0.98, halfTW * 0.66],
    [rRim * 0.86, halfTW * 0.46],
    [rRim * 0.46, halfTW * 0.34],
    [rRim * 0.36, halfTW * 0.58],
    [0, halfTW * 0.58]
  ], 18);
  const rimMesh = markNamedPart(makeMesh('wheel_front_rim', rimGeo, matRim));
  rimMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(rimMesh);
  rimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -halfTW * 0.88],
    [0.032 * S, -halfTW * 0.88],
    [0.036 * S, -halfTW * 0.55],
    [0.036 * S, halfTW * 0.55],
    [0.032 * S, halfTW * 0.88],
    [0, halfTW * 0.88]
  ], 12);
  const hubMesh = makeMesh('wheel_front_hub', hubGeo, matIron);
  hubMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(hubMesh);
  hubGeo.dispose();

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const sy = Math.cos(ang) * (rRim * 0.84);
    const sz = Math.sin(ang) * (rRim * 0.84);
    makeStrutBetween(`wheel_spoke_${i + 1}`, [0, 0, 0], [0, sy, sz], [0.010 * S, 0.008 * S], matBrass, {
      embed: 0.010 * S, radialSeg: 8, parent: wheelPivot
    });
  }

  // Axle Shaft & Wheel Fork Brackets (mechanical bridge embedding >= 0.02m into wheel hub & frame rails)
  makeStrutBetween('wheel_axle_shaft', [-L.xFork - 0.022 * S, 0, 0], [L.xFork + 0.022 * S, 0, 0], 0.015 * S, matIron, {
    embed: 0.010 * S, radialSeg: 10, parent: chassisBody
  });

  const capNutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.016 * S, 6)));
  const forkBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.068 * S, 0.088 * S, 0.007 * S, 1, 2.6));
  const gripFerruleGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rHandle * 1.18, -0.012 * S], [L.rHandle * 1.24, 0],
    [L.rHandle * 1.18, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const legShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.legShoeH, 0.115 * S, 0.008 * S, 1, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';

    const capNut = makeMesh(`axle_nut_${tag}`, capNutGeo, matBrass);
    capNut.rotation.z = Math.PI * 0.5;
    capNut.position.set(sx * (L.xFork + 0.022 * S), 0, 0);
    chassisBody.add(capNut);

    const forkBracket = makeMesh(`fork_bracket_${tag}`, forkBracketGeo, matIron);
    forkBracket.position.set(sx * L.xFork, 0.012 * S, 0.012 * S);
    chassisBody.add(forkBracket);

    // Main Wooden Handle Rail
    const railPts = [
      toChassis(sx * L.xFork, L.yFork, L.zFork),
      toChassis(sx * evalRailAtZ(0.05 * S).x, evalRailAtZ(0.05 * S).y, 0.05 * S),
      toChassis(sx * evalRailAtZ(-0.34 * S).x, evalRailAtZ(-0.34 * S).y, -0.34 * S),
      toChassis(sx * L.xHandleRear, L.yHandleRear, L.zHandleRear)
    ];
    const railGeo = makeTaperedTube(railPts, [L.rHandle * 1.04, L.rHandle * 1.08, L.rHandle * 1.02, L.rHandle * 0.92], 16, 10, {
      profile: 'round', capEnds: true
    });
    const railMesh = markNamedPart(makeMesh(`handle_rail_${tag}`, railGeo, matWood));
    chassisBody.add(railMesh);
    railGeo.dispose();

    // Ergonomic Sculpted Handle Grip & Brass Ferrule
    const zGripStart = L.zHandleRear + 0.18 * S;
    const zGripEnd = L.zHandleRear - 0.04 * S;
    const gStart = evalRailAtZ(zGripStart);
    const gEnd = evalRailAtZ(zGripEnd);
    const gripPts = [
      toChassis(sx * gStart.x, gStart.y, zGripStart),
      toChassis(sx * ((gStart.x + gEnd.x) * 0.5), (gStart.y + gEnd.y) * 0.5, (zGripStart + zGripEnd) * 0.5),
      toChassis(sx * gEnd.x, gEnd.y, zGripEnd)
    ];
    const gripGeo = makeTaperedTube(gripPts, [L.rHandle * 1.16, L.rHandle * 1.32, L.rHandle * 1.12], 12, 10, {
      profile: 'round', capEnds: true
    });
    const gripMesh = markNamedPart(makeMesh(`handle_grip_${tag}`, gripGeo, matGrip));
    chassisBody.add(gripMesh);
    gripGeo.dispose();

    const ferrule = makeMesh(`handle_ferrule_${tag}`, gripFerruleGeo, matBrass);
    const pFer = toChassis(sx * gStart.x, gStart.y, zGripStart);
    ferrule.position.set(pFer[0], pFer[1], pFer[2]);
    ferrule.rotation.x = Math.PI * 0.5;
    chassisBody.add(ferrule);

    // Wedge Bolster bridging angled rail cleanly to horizontal tray bottom
    const rFront = evalRailAtZ(L.botFrontZ - 0.04 * S);
    const rRear = evalRailAtZ(L.botRearZ + 0.04 * S);
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [L.botRearZ + 0.04 * S, rRear.y - 0.010 * S],
      [L.botFrontZ - 0.04 * S, rFront.y - 0.010 * S],
      [L.botFrontZ - 0.04 * S, L.yBot + 0.008 * S],
      [L.botRearZ + 0.04 * S, L.yBot + 0.008 * S]
    ], 0.034 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    const bolster = makeMesh(`tray_bolster_${tag}`, bolsterGeo, matWood);
    const bolsterX = sx * ((rFront.x + rRear.x) * 0.5);
    bolster.position.set(bolsterX, -L.rWheel, -L.zWheel);
    chassisBody.add(bolster);
    bolsterGeo.dispose();

    // Front Tray Nose Support Strut (fork -> slanted front tray wall)
    makeStrutBetween(
      `front_tray_strut_${tag}`,
      toChassis(sx * L.xFork, L.yFork + 0.01 * S, L.zWheel + 0.02 * S),
      toChassis(sx * (L.botW * 0.42), L.yBot + L.trayH * 0.48, L.botFrontZ + (L.topFrontZ - L.botFrontZ) * 0.46),
      0.012 * S, matIron, { embed: 0.018 * S, radialSeg: 8, parent: chassisBody }
    );

    // Rear Support Leg & Flat Ground Skid Shoe (y = 0.000 exact floor contact)
    const legTopZ = -0.25 * S;
    const legTop = evalRailAtZ(legTopZ);
    const legBotX = legTop.x + 0.032 * S;
    const legBotZ = -0.23 * S;
    makeStrutBetween(
      `rear_leg_${tag}`,
      toChassis(sx * legTop.x, legTop.y, legTopZ),
      toChassis(sx * legBotX, L.legShoeH * 0.7, legBotZ),
      [0.016 * S, 0.014 * S], matIron, { embed: 0.016 * S, radialSeg: 8, parent: chassisBody }
    );

    const shoe = makeMesh(`rear_leg_shoe_${tag}`, legShoeGeo, matIron);
    const pShoe = toChassis(sx * legBotX, L.legShoeH * 0.5, legBotZ);
    shoe.position.set(pShoe[0], pShoe[1], pShoe[2]);
    chassisBody.add(shoe);

    // Diagonal Leg Brace forward to rail
    const braceFrontZ = -0.02 * S;
    const braceFront = evalRailAtZ(braceFrontZ);
    makeStrutBetween(
      `leg_diag_brace_${tag}`,
      toChassis(sx * (legTop.x + 0.018 * S), 0.14 * S, -0.238 * S),
      toChassis(sx * braceFront.x, braceFront.y, braceFrontZ),
      0.010 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: chassisBody }
    );

    // Fork Bolt Detail
    const fBolt = makeMesh(`fork_bolt_${tag}_${sideIdx}`, boltGeo, matBrass);
    fBolt.position.set(sx * (L.xFork + 0.014 * S), 0.034 * S, 0.028 * S);
    chassisBody.add(fBolt);
  }
  capNutGeo.dispose(); forkBracketGeo.dispose(); gripFerruleGeo.dispose(); legShoeGeo.dispose();

  // Rear Leg Cross-Brace & Under-Tray Crossbeam
  const legMidX = evalRailAtZ(-0.25 * S).x + 0.018 * S;
  makeStrutBetween('rear_leg_crossbrace', toChassis(-legMidX, 0.14 * S, -0.238 * S), toChassis(legMidX, 0.14 * S, -0.238 * S), 0.011 * S, matIron, {
    embed: 0.016 * S, radialSeg: 8, parent: chassisBody
  });
  const crossRear = evalRailAtZ(-0.26 * S);
  makeStrutBetween('under_tray_crossbeam', toChassis(-crossRear.x, crossRear.y - 0.008 * S, -0.26 * S), toChassis(crossRear.x, crossRear.y - 0.008 * S, -0.26 * S), 0.014 * S, matIron, {
    embed: 0.018 * S, radialSeg: 8, parent: chassisBody
  });

  // Front Tubular Tipping Bumper Hoop arcing around front wheel
  const zBumper = L.zWheel + L.rWheel + 0.048 * S;
  const bumperPts = [
    toChassis(-L.xFork, L.yFork, L.zFork),
    toChassis(-L.xFork * 0.96, L.yFork + 0.02 * S, zBumper - 0.03 * S),
    toChassis(-L.xFork * 0.55, L.yFork + 0.04 * S, zBumper),
    toChassis(L.xFork * 0.55, L.yFork + 0.04 * S, zBumper),
    toChassis(L.xFork * 0.96, L.yFork + 0.02 * S, zBumper - 0.03 * S),
    toChassis(L.xFork, L.yFork, L.zFork)
  ];
  const bumperGeo = makeTaperedTube(bumperPts, 0.013 * S, 18, 8, { profile: 'round', capEnds: true });
  const bumperMesh = markNamedPart(makeMesh('front_nose_bumper', bumperGeo, matIron));
  chassisBody.add(bumperMesh);
  bumperGeo.dispose();

  // Hollow Flared Wheelbarrow Tray (5-wall non-coplanar basin + closed rolled rim)
  const floorGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.botW + L.wallT * 0.5, L.wallT, (L.botFrontZ - L.botRearZ) + L.wallT * 0.5,
    0.007 * S, 1, smoothVal
  ));
  const floorMesh = markNamedPart(makeMesh('tray_floor', floorGeo, matTray));
  floorMesh.userData.aoOccluder = false;
  const pFloor = toChassis(0, L.yBot + L.wallT * 0.35, (L.botFrontZ + L.botRearZ) * 0.5);
  floorMesh.position.set(pFloor[0], pFloor[1], pFloor[2]);
  chassisBody.add(floorMesh);
  floorGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[L.botRearZ, 0], [L.botFrontZ, 0], [L.topFrontZ, L.sideSlantH], [L.topRearZ, L.sideSlantH]],
    L.wallT, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wall = markNamedPart(makeMesh(`tray_wall_${tag}`, sideWallGeo, matTray));
    wall.userData.aoOccluder = false;
    const pSide = toChassis(sx * L.botW * 0.5, L.yBot, 0);
    wall.position.set(pSide[0], pSide[1], pSide[2]);
    wall.rotation.z = -sx * L.sideTilt;
    chassisBody.add(wall);
  }
  sideWallGeo.dispose();

  const frontWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.botW * 0.5 + 0.004 * S, 0], [L.botW * 0.5 - 0.004 * S, 0], [L.trayW * 0.5 - 0.004 * S, L.frontSlantH], [-L.trayW * 0.5 + 0.004 * S, L.frontSlantH]],
    L.wallT, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const frontWall = markNamedPart(makeMesh('tray_wall_front', frontWallGeo, matTray));
  frontWall.userData.aoOccluder = false;
  const pFrontW = toChassis(0, L.yBot, L.botFrontZ);
  frontWall.position.set(pFrontW[0], pFrontW[1], pFrontW[2]);
  frontWall.rotation.x = L.frontTilt;
  chassisBody.add(frontWall);
  frontWallGeo.dispose();

  const rearWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.botW * 0.5 + 0.004 * S, 0], [L.botW * 0.5 - 0.004 * S, 0], [L.trayW * 0.5 - 0.004 * S, L.rearSlantH], [-L.trayW * 0.5 + 0.004 * S, L.rearSlantH]],
    L.wallT, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const rearWall = markNamedPart(makeMesh('tray_wall_rear', rearWallGeo, matTray));
  rearWall.userData.aoOccluder = false;
  const pRearW = toChassis(0, L.yBot, L.botRearZ);
  rearWall.position.set(pRearW[0], pRearW[1], pRearW[2]);
  rearWall.rotation.x = -L.rearTilt;
  chassisBody.add(rearWall);
  rearWallGeo.dispose();

  // Rolled Top Steel Rim Collar sealing all 4 top wall edges
  const rCorner = 0.045 * S;
  const hx = L.trayW * 0.5;
  const rimPts = [
    toChassis(hx - rCorner, L.yTop, L.topFrontZ),
    toChassis(hx, L.yTop, L.topFrontZ - rCorner),
    toChassis(hx, L.yTop, L.topRearZ + rCorner),
    toChassis(hx - rCorner, L.yTop, L.topRearZ),
    toChassis(-hx + rCorner, L.yTop, L.topRearZ),
    toChassis(-hx, L.yTop, L.topRearZ + rCorner),
    toChassis(-hx, L.yTop, L.topFrontZ - rCorner),
    toChassis(-hx + rCorner, L.yTop, L.topFrontZ)
  ];
  const rimTubeGeo = makeTaperedTube(rimPts, 0.019 * S, 36, 10, { profile: 'round', closed: true });
  const rimTubeMesh = markNamedPart(makeMesh('tray_rolled_rim', rimTubeGeo, matRim));
  chassisBody.add(rimTubeMesh);
  rimTubeGeo.dispose();

  // Exterior Side Reinforcement Ribs & Riveted Workshop Emblem Plaque
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.sideSlantH * 0.68, 0.022 * S, 0.005 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, rz] of [-0.14 * S, 0.14 * S].entries()) {
      const rib = makeMesh(`tray_side_rib_${tag}_${rIdx + 1}`, ribGeo, matRim);
      const midX = sx * (L.botW * 0.5 + (L.trayW - L.botW) * 0.25 + L.wallT * 0.55);
      const pRib = toChassis(midX, L.yBot + L.trayH * 0.48, rz);
      rib.position.set(pRib[0], pRib[1], pRib[2]);
      rib.rotation.z = -sx * L.sideTilt;
      chassisBody.add(rib);
    }
  }
  ribGeo.dispose();

  // Interior floor carriage bolts
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const iBolt = makeMesh(`tray_floor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      const pB = toChassis(sx * L.botW * 0.30, L.yBot + L.wallT * 0.85, L.zTray + sz * 0.14 * S);
      iBolt.position.set(pB[0], pB[1], pB[2]);
      chassisBody.add(iBolt);
    }
  }
  boltGeo.dispose();

  // Workshop Nameplate Plaque + Canvas Decal on outer +X side wall
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.076 * S, 0.18 * S, 0.004 * S, 1, 2.5));
  const badgePlate = markNamedPart(makeMesh('tray_badge_plate', badgePlateGeo, matBrass));
  const pBadge = toChassis(L.botW * 0.5 + (L.trayW - L.botW) * 0.27 + L.wallT * 0.62, L.yBot + L.trayH * 0.52, L.zTray + 0.01 * S);
  badgePlate.position.set(pBadge[0], pBadge[1], pBadge[2]);
  badgePlate.rotation.z = -L.sideTilt;
  chassisBody.add(badgePlate);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_wb_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COZY CRAFT', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#E0B454';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BARROW NO.04', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('tray_badge_decal', badgePlate, matBadgeDecal, [0.155 * S, 0.060 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: chassisBody
  });

  // Cargo Variants (Structure Knob)
  if (cargoType === 'soil_pumpkins') {
    const soilGeo = makeSmoothBlob(L.botW * 0.48, {
      wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8,
      scaleX: 1.08, scaleY: 0.44, scaleZ: 1.38, seed: 19
    });
    const soilMesh = markNamedPart(makeMesh('cargo_soil_mound', soilGeo, matSoil));
    const pSoil = toChassis(0, L.yBot + L.trayH * 0.62, L.zTray + 0.03 * S);
    soilMesh.position.set(pSoil[0], pSoil[1], pSoil[2]);
    chassisBody.add(soilMesh);
    soilGeo.dispose();

    // Two stylized harvest pumpkins nestled on the soil mound
    const buildPumpkin = (pName, rPump, px, py, pz, rotY, tiltZ) => {
      const pGrp = makeOffsetGroup(chassisBody, `${pName}_grp`, { rot: [0, rotY, tiltZ], pos: toChassis(px, py, pz) });
      const lobeGeo = makeLatheProfile([
        [0, -rPump * 0.76],
        [rPump * 0.62, -rPump * 0.72],
        [rPump * 1.0, -rPump * 0.25],
        [rPump * 1.0, rPump * 0.25],
        [rPump * 0.62, rPump * 0.72],
        [0, rPump * 0.76]
      ], 14, [1.0, 1.0, 0.88]);
      const pMesh = markNamedPart(makeMesh(pName, lobeGeo, matPumpkin));
      pGrp.add(pMesh);
      lobeGeo.dispose();

      const stemPts = [
        [0, rPump * 0.64, 0],
        [rPump * 0.06, rPump * 0.96, rPump * 0.04],
        [rPump * 0.22, rPump * 1.12, rPump * 0.12]
      ];
      const stemGeo = makeTaperedTube(stemPts, [rPump * 0.16, rPump * 0.12, rPump * 0.08], 8, 7, { capEnds: true });
      const stemMesh = makeMesh(`${pName}_stem`, stemGeo, matStem);
      pGrp.add(stemMesh);
      stemGeo.dispose();
    };
    buildPumpkin('cargo_pumpkin_large', 0.125 * S, -0.075 * S, L.yTop + 0.045 * S, L.zTray + 0.06 * S, 0.4, 0.12);
    buildPumpkin('cargo_pumpkin_small', 0.092 * S, 0.115 * S, L.yTop + 0.030 * S, L.zTray - 0.05 * S, -0.6, -0.14);

    // Asymmetric garden trowel tucked into the soil
    const trowelGrp = makeOffsetGroup(chassisBody, 'cargo_trowel_grp', {
      rot: [0.35, -0.45, -0.28],
      pos: toChassis(0.10 * S, L.yTop + 0.02 * S, L.zTray + 0.16 * S)
    });
    const trowelHandleGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.01 * S], [0.018 * S, 0.09 * S], [0.014 * S, 0.14 * S], [0, 0.145 * S]
    ], 10);
    trowelGrp.add(makeMesh('cargo_trowel_handle', trowelHandleGeo, matWood));
    trowelHandleGeo.dispose();
    const trowelBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.030 * S, 0], [0.030 * S, 0], [0.024 * S, -0.10 * S], [0, -0.135 * S], [-0.024 * S, -0.10 * S]],
      0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S }
    ));
    trowelGrp.add(makeMesh('cargo_trowel_blade', trowelBladeGeo, matIron));
    trowelBladeGeo.dispose();
  } else if (cargoType === 'firewood_logs') {
    const rLog = 0.064 * S;
    const logLen = 0.44 * S;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5], [rLog * 0.96, -logLen * 0.5], [rLog, -logLen * 0.35],
      [rLog * 0.95, 0], [rLog * 1.02, logLen * 0.35], [rLog * 0.96, logLen * 0.5], [0, logLen * 0.5]
    ], 12);
    const endCapGeo = new THREE.CylinderGeometry(rLog * 0.86, rLog * 0.86, logLen + 0.006 * S, 10);
    const yRow1 = L.yBot + L.wallT + rLog;
    const yRow2 = yRow1 + rLog * Math.sqrt(3) + 0.004 * S;
    const logSlots = [
      [-rLog * 2.08, yRow1], [0, yRow1], [rLog * 2.08, yRow1],
      [-rLog * 1.05, yRow2], [rLog * 1.05, yRow2]
    ];
    for (const [idx, [lx, ly]] of logSlots.entries()) {
      const tilt = (rand() - 0.5) * 0.06;
      const logMesh = markNamedPart(makeMesh(`cargo_log_${idx + 1}`, logGeo, matBark));
      const pLog = toChassis(lx, ly, L.zTray + 0.03 * S);
      logMesh.position.set(pLog[0], pLog[1], pLog[2]);
      logMesh.rotation.set(Math.PI * 0.5 + tilt, tilt, 0);
      chassisBody.add(logMesh);

      const capMesh = makeMesh(`cargo_log_core_${idx + 1}`, endCapGeo, matCutWood);
      capMesh.position.set(pLog[0], pLog[1], pLog[2]);
      capMesh.rotation.set(Math.PI * 0.5 + tilt, tilt, 0);
      chassisBody.add(capMesh);
    }
    logGeo.dispose(); endCapGeo.dispose();

    // Leather cinch strap wrapping perimeter of log pyramid
    const strapPts = [
      toChassis(-rLog * 3.15, yRow1, L.zTray + 0.03 * S),
      toChassis(-rLog * 2.10, yRow2 + rLog * 0.95, L.zTray + 0.03 * S),
      toChassis(0, yRow2 + rLog * 1.15, L.zTray + 0.03 * S),
      toChassis(rLog * 2.10, yRow2 + rLog * 0.95, L.zTray + 0.03 * S),
      toChassis(rLog * 3.15, yRow1, L.zTray + 0.03 * S),
      toChassis(0, yRow1 - rLog * 0.95, L.zTray + 0.03 * S)
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 24, 8, { profile: 'strap', aspect: 1.8, closed: true });
    chassisBody.add(makeMesh('cargo_log_strap', strapGeo, matGrip));
    strapGeo.dispose();
  } else if (cargoType === 'stone_bricks') {
    const bW = 0.165 * S;
    const bH = 0.072 * S;
    const bD = 0.092 * S;
    const brickGeo = bakeConvexEdgeHighlight(makeRoundedBox(bW, bH, bD, 0.008 * S, 1, 2.5));
    const brickSlots = [
      [-bW * 0.56, L.yBot + L.wallT + bH * 0.5, L.zTray - 0.06 * S, 0.03, matBrick],
      [bW * 0.56, L.yBot + L.wallT + bH * 0.5, L.zTray - 0.05 * S, -0.04, matStone],
      [-bW * 0.54, L.yBot + L.wallT + bH * 0.5, L.zTray + 0.07 * S, -0.02, matStone],
      [bW * 0.55, L.yBot + L.wallT + bH * 0.5, L.zTray + 0.08 * S, 0.05, matBrick],
      [-bW * 0.42, L.yBot + L.wallT + bH * 1.54, L.zTray + 0.01 * S, 0.08, matBrick],
      [bW * 0.44, L.yBot + L.wallT + bH * 1.54, L.zTray + 0.02 * S, -0.06, matBrick],
      [0.01 * S, L.yBot + L.wallT + bH * 2.58, L.zTray + 0.01 * S, 0.14, matStone]
    ];
    for (const [bi, [bx, by, bz, ry, bMat]] of brickSlots.entries()) {
      const brick = markNamedPart(makeMesh(`cargo_brick_${bi + 1}`, brickGeo, bMat));
      const pBr = toChassis(bx, by, bz);
      brick.position.set(pBr[0], pBr[1], pBr[2]);
      brick.rotation.y = ry;
      chassisBody.add(brick);
    }
    brickGeo.dispose();
  }

  // Asymmetric Hooked Brass Work Lantern (Structure + Night Mode Focal Accent)
  if (hasLantern) {
    const lanternAnchorX = L.trayW * 0.5 + 0.055 * S;
    const lanternAnchorY = L.yTop - 0.01 * S;
    const lanternAnchorZ = L.topFrontZ - 0.14 * S;

    const hookPts = [
      toChassis(L.trayW * 0.5 - 0.01 * S, L.yTop - 0.06 * S, lanternAnchorZ),
      toChassis(lanternAnchorX, L.yTop + 0.03 * S, lanternAnchorZ),
      toChassis(lanternAnchorX + 0.012 * S, lanternAnchorY, lanternAnchorZ)
    ];
    const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 12, 8, { capEnds: true });
    chassisBody.add(makeMesh('lantern_hook_arm', hookGeo, matIron));
    hookGeo.dispose();

    const pLan = toChassis(lanternAnchorX + 0.012 * S, lanternAnchorY - 0.095 * S, lanternAnchorZ);
    const lanternGrp = makeOffsetGroup(chassisBody, 'work_lantern_grp', { rot: [0, 0, 0.05], pos: pLan });

    const rLantern = 0.044 * S;
    const lanCapGeo = makeLatheProfile([
      [0, 0.065 * S], [rLantern * 0.45, 0.060 * S], [rLantern * 1.15, 0.038 * S],
      [rLantern * 1.15, 0.026 * S], [0, 0.026 * S]
    ], 12);
    lanternGrp.add(markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass)));
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, -0.072 * S], [rLantern * 0.98, -0.072 * S], [rLantern * 1.08, -0.046 * S],
      [rLantern * 0.92, -0.036 * S], [0, -0.036 * S]
    ], 12);
    lanternGrp.add(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [rLantern * 0.78, -0.038 * S], [rLantern * 0.94, -0.005 * S], [rLantern * 0.78, 0.028 * S]
    ], 12);
    lanternGrp.add(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
    lanGlassGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, -0.024 * S], [rLantern * 0.34, -0.014 * S], [rLantern * 0.24, 0.012 * S], [0, 0.022 * S]
    ], 10);
    lanternGrp.add(markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matLanternCore, false)));
    lanCoreGeo.dispose();

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 6, 12), matIron);
    bailRing.position.set(0, 0.080 * S, 0);
    lanternGrp.add(bailRing);
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', chassisBody, toChassis(0, L.yBot + L.wallT + 0.02 * S, L.zTray), [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', chassisBody, toChassis(0, L.yTop, L.zTray), [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisBody, {
    name: 'col_wheelbarrow_body',
    type: 'box',
    parentNode: chassisBody,
    layer: 'prop'
  });
  addCollider({
    name: 'col_wheel_front',
    type: 'sphere',
    parentNode: wheelPivot,
    center: [0, 0, 0],
    radius: L.rWheel,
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