// Asset: car_wreck_cover | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical ruined sedan cover prop with hollow cabin, hinged wrecked driver door, exposed engine bay, and toggleable barricade gear.

export const meta = {
  id: 'car_wreck_cover',
  name: 'Car Wreck Cover',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'openable_door', 'customizable_colorway'],
  sceneTags: ['debris', 'car_wreck', 'cover', 'barricade', 'destructible', 'urban', 'tactical', 'post_apoc'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Hollow wrecked cabin floor for stashing loot crates, ammo boxes, or fire VFX',
    top_stack: 'Roof deck for stacking supply crates, turrets, or tactical beacons',
    slot_1: 'Front hood deck for placing medkits, tools, or hazard flares',
    slot_2: 'Rear trunk deck for mounting supply packs or radio gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_sedan',
      options: ['rusted_sedan', 'burnt_taxi', 'military_hulk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 3.40,
      min: 2.80,
      max: 4.10,
      step: 0.10
    },
    hasBarricadeGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Fortified Rusted Sedan',
      values: { colorway: 'rusted_sedan', accentColor: '', bodyLength: 3.40, hasBarricadeGear: true, doorOpenAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Compact Cab',
      values: { colorway: 'burnt_taxi', accentColor: '', bodyLength: 2.80, hasBarricadeGear: false, doorOpenAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Barricade Hulk',
      values: { colorway: 'military_hulk', accentColor: '', bodyLength: 4.10, hasBarricadeGear: true, doorOpenAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smoldering Night Wreck',
      values: { colorway: 'burnt_taxi', accentColor: '#FF9E2C', bodyLength: 3.50, hasBarricadeGear: true, doorOpenAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Door Military Shell',
      values: { colorway: 'military_hulk', accentColor: '#00E5FF', bodyLength: 3.80, hasBarricadeGear: false, doorOpenAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'stacked_sandbag_wall',
    'explosive_hazard_barrel_cluster',
    'collapsed_street_lamp_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeWheelWellChassis, buildVehicleWheel,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_sedan', 'burnt_taxi', 'military_hulk'], 'rusted_sedan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 2.80, 4.10, 3.40);
  const hasBarricadeGear = options.hasBarricadeGear !== undefined ? Boolean(options.hasBarricadeGear) : true;
  const doorOpenAmount = clamp(options.doorOpenAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasBarricadeGear, doorOpenAmount, nightMode, scale: scaleVal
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
    rusted_sedan:  { body: '#4A6B78', rust: '#7C432B', iron: '#333942', steel: '#AEB8C4', rubber: '#262A30', sandbag: '#9E8E6E', hazard: '#FF9E2C', glass: '#8FD3F4', decalBg: '#D4A24C' },
    burnt_taxi:    { body: '#C4932E', rust: '#4D362A', iron: '#2D3138', steel: '#A3ADB8', rubber: '#22252A', sandbag: '#8B7E66', hazard: '#FF5238', glass: '#82BBD6', decalBg: '#2B2F36' },
    military_hulk: { body: '#4E5D42', rust: '#6E5438', iron: '#2E343B', steel: '#9EA8B0', rubber: '#24282D', sandbag: '#7F7558', hazard: '#FF9E2C', glass: '#88C4D8', decalBg: '#3A4532' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_sedan;
  const hazHex = resolveHex(accentColor, pal.hazard);

  const S = scaleVal;
  const len = bodyLength * S;
  const wid = 1.62 * S;
  const halfL = len * 0.5;
  const halfW = wid * 0.5;
  const rWheel = 0.30 * S;
  const tireW = 0.22 * S;
  const groundY = 0.20 * S;
  const beltY = 0.82 * S;
  const floorY = 0.28 * S;
  const frontAxleZ = halfL * 0.58;
  const rearAxleZ = -halfL * 0.56;
  const hoodLen = len * 0.27;
  const trunkLen = len * 0.23;
  const doorFrontZ = Math.min(halfL - hoodLen - 0.04 * S, frontAxleZ - rWheel - 0.09 * S);
  const doorRearZ = Math.max(-(halfL - trunkLen) + 0.04 * S, rearAxleZ + rWheel + 0.09 * S);
  const doorLen = Math.max(0.62 * S, doorFrontZ - doorRearZ);
  const doorBotY = groundY + 0.10 * S;
  const doorH = beltY - doorBotY;
  const doorMidY = doorBotY + doorH * 0.5;
  const cabFrontZ = doorFrontZ + 0.06 * S;
  const cabRearZ = doorRearZ - 0.14 * S;
  const cabMidZ = (cabFrontZ + cabRearZ) * 0.5;
  const roofY = 1.38 * S;
  const roofThick = 0.058 * S;
  const roofTopY = roofY + roofThick * 0.5;
  const roofHalfW = halfW * 0.76;
  const roofFrontZ = cabFrontZ - 0.22 * S;
  const roofRearZ = cabRearZ + 0.20 * S;
  const hoodMidZ = (cabFrontZ + halfL) * 0.5;
  const trunkMidZ = (cabRearZ - halfL) * 0.5;
  const trackHalfX = halfW - tireW * 0.34;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, len, wid, halfL, halfW, rWheel, tireW, groundY, beltY, floorY,
    frontAxleZ, rearAxleZ, hoodLen, trunkLen,
    doorFrontZ, doorRearZ, doorLen, doorBotY, doorH, doorMidY,
    cabFrontZ, cabRearZ, cabMidZ, roofY, roofThick, roofTopY, roofHalfW,
    roofFrontZ, roofRearZ, hoodMidZ, trunkMidZ, trackHalfX, smooth
  });

  const matBody = makeMat('mat_wreck_body', 'primary_surface', {
    color: pal.body, roughness: 0.54, metalness: 0.16, hdrMetalness: 0.28,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRust = makeMat('mat_wreck_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.82, metalness: 0.08,
    microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_wreck_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    microKind: 'metal'
  });
  const matSteel = makeMat('mat_wreck_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_wreck_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_wreck_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matConcrete = makeMat('mat_wreck_concrete', 'stone_mineral', {
    color: '#7A828E', roughness: 0.88, metalness: 0.02,
    microKind: 'stone'
  });
  const matGlass = makeMat('mat_wreck_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matHazard = makeMat('mat_wreck_hazard', 'emissive_core', {
    color: hazHex, roughness: 0.16, metalness: 0.12,
    emissive: hazHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: hazHex, dayEmissiveIntensity: 0.22,
    nightEmissive: hazHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_wreck_ember', 'emissive_core', {
    color: '#FF5A1F', roughness: 0.22, metalness: 0.08,
    emissive: '#FF5A1F', emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: '#FF5A1F', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF5A1F', nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_sedan;
    const hHex = rHex(applied.accentColor, p.hazard);
    if (matByName.mat_wreck_body) matByName.mat_wreck_body.color.set(p.body);
    if (matByName.mat_wreck_rust) matByName.mat_wreck_rust.color.set(p.rust);
    if (matByName.mat_wreck_iron) matByName.mat_wreck_iron.color.set(p.iron);
    if (matByName.mat_wreck_steel) matByName.mat_wreck_steel.color.set(p.steel);
    if (matByName.mat_wreck_rubber) matByName.mat_wreck_rubber.color.set(p.rubber);
    if (matByName.mat_wreck_sandbag) matByName.mat_wreck_sandbag.color.set(p.sandbag);
    if (matByName.mat_wreck_glass) matByName.mat_wreck_glass.color.set(p.glass);
    if (matByName.mat_wreck_hazard) {
      matByName.mat_wreck_hazard.color.set(hHex);
      setDayEmissive(matByName.mat_wreck_hazard, hHex, 0.22);
      setNightEmissive(matByName.mat_wreck_hazard, hHex, 1.65);
    }
    if (matByName.mat_wreck_ember) {
      setDayEmissive(matByName.mat_wreck_ember, '#FF5A1F', 0.08);
      setNightEmissive(matByName.mat_wreck_ember, '#FF5A1F', 1.45);
    }
  });

  // 1. Hollow Wrecked Chassis with Wheel Wells, Cockpit Cutout & Door Cutout
  const chassisGeo = makeWheelWellChassis({
    length: L.len,
    width: L.wid,
    groundClearance: L.groundY,
    beltlineY: L.beltY,
    hoodSlopeDrop: 0.075 * S,
    trunkSlopeDrop: 0.055 * S,
    hoodLength: L.hoodLen,
    trunkLength: L.trunkLen,
    bevel: 0.042 * S,
    cornerRadius: 0.13 * S,
    doorCutout: { zRear: L.doorRearZ, zFront: L.doorFrontZ, botY: L.doorBotY },
    cockpitCutout: { zRear: L.cabRearZ, zFront: L.cabFrontZ, floorY: L.floorY },
    axles: [
      { z: L.frontAxleZ, wheelRadius: L.rWheel, wellClearance: 0.05 * S, axleY: L.rWheel, tireWidth: L.tireW },
      { z: L.rearAxleZ, wheelRadius: L.rWheel, wellClearance: 0.05 * S, axleY: L.rWheel, tireWidth: L.tireW }
    ]
  });
  const chassisMesh = markNamedPart(makeMesh('wreck_chassis', chassisGeo, matBody));
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Rocker skirts & rust oxidation patches (protruding >= 0.010 * S for zero Z-fighting)
  const rustPatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.18 * S, 0.44 * S, 0.008 * S, 1, 2.8));
  for (const [idx, sx, py, pz] of [
    [1, 1, L.beltY - 0.18 * S, L.rearAxleZ - 0.10 * S],
    [2, -1, L.beltY - 0.22 * S, L.frontAxleZ + 0.05 * S],
    [3, -1, L.beltY - 0.16 * S, L.rearAxleZ - 0.14 * S]
  ]) {
    const patch = makeMesh(`wreck_rust_patch_${idx}`, rustPatchGeo, matRust);
    patch.position.set(sx * (L.halfW + 0.006 * S), py, pz);
    patch.rotation.x = (rand() - 0.5) * 0.08;
    animGroup.add(patch);
  }
  rustPatchGeo.dispose();

  // 2. Three Intact Weathered Wheels + Missing Front-Right Wheel on Cinderblock Stack
  const wheelSpecs = [
    { id: 'fl', side: 'l', sx: 1, z: L.frontAxleZ },
    { id: 'rl', side: 'l', sx: 1, z: L.rearAxleZ },
    { id: 'rr', side: 'r', sx: -1, z: L.rearAxleZ }
  ];
  for (const ws of wheelSpecs) {
    const wRes = buildVehicleWheel(`wreck_wheel_${ws.id}`, animGroup, {
      scale: S, wheelR: L.rWheel, tireW: L.tireW, side: ws.side, spokeCount: 5
    }, {
      tire: matRubber, rim: matRust, rotor: matIron, caliper: matSteel
    });
    wRes.group.position.set(ws.sx * L.trackHalfX, L.rWheel, ws.z);
    makeStrutBetween(
      `wreck_axle_${ws.id}`,
      [0, L.rWheel, ws.z],
      [ws.sx * (L.trackHalfX - 0.02 * S), L.rWheel, ws.z],
      0.045 * S, matIron, { embed: 0.03 * S, parent: animGroup }
    );
  }

  // Missing FR wheel: exposed rusted brake rotor & axle stub + cinderblock support resting at y = 0
  makeStrutBetween(
    'wreck_axle_fr_stub',
    [0, L.rWheel, L.frontAxleZ],
    [-(L.trackHalfX - 0.06 * S), L.rWheel, L.frontAxleZ],
    0.042 * S, matIron, { embed: 0.03 * S, parent: animGroup }
  );
  const rotorGeo = makeLatheProfile([
    [0, -0.028 * S], [0.16 * S, -0.028 * S], [0.16 * S, 0.028 * S], [0.06 * S, 0.034 * S], [0.06 * S, 0.065 * S], [0, 0.065 * S]
  ], 14);
  const frRotor = markNamedPart(makeMesh('wreck_fr_exposed_hub', rotorGeo, matRust));
  frRotor.rotation.z = Math.PI * 0.5;
  frRotor.position.set(-(L.trackHalfX - 0.06 * S), L.rWheel, L.frontAxleZ);
  animGroup.add(frRotor);
  rotorGeo.dispose();

  const blockH = (L.groundY + 0.018 * S) * 0.5;
  const cinderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, blockH, 0.34 * S, 0.012 * S, 1, 2.8));
  for (const bi of [0, 1]) {
    const blk = makeMesh(`wreck_cinderblock_${bi + 1}`, cinderGeo, matConcrete);
    blk.position.set(-(L.halfW - 0.24 * S), blockH * 0.5 + bi * (blockH - 0.004 * S), L.frontAxleZ - 0.44 * S);
    blk.rotation.y = bi === 0 ? 0.08 : -0.06;
    animGroup.add(blk);
  }
  cinderGeo.dispose();

  // 3. Hollow Cabin Interior (Dashboard, Steering Column, Tilted Seats)
  const dashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wid - 0.26 * S, 0.22 * S, 0.30 * S, 0.024 * S, 2, L.smooth));
  const dashMesh = markNamedPart(makeMesh('wreck_dashboard', dashGeo, matIron));
  dashMesh.position.set(0, L.beltY - 0.14 * S, L.cabFrontZ - 0.16 * S);
  animGroup.add(dashMesh);
  dashGeo.dispose();

  const steerX = L.halfW * 0.38;
  makeStrutBetween(
    'wreck_steer_column',
    [steerX, L.beltY - 0.14 * S, L.cabFrontZ - 0.12 * S],
    [steerX, L.beltY - 0.03 * S, L.cabFrontZ - 0.36 * S],
    0.024 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
  );
  const rSteering = 0.14 * S;
  const steerWheel = makeMesh('wreck_steer_wheel', new THREE.TorusGeometry(rSteering, 0.018 * S, 8, 16), matRubber);
  steerWheel.position.set(steerX, L.beltY - 0.02 * S, L.cabFrontZ - 0.37 * S);
  steerWheel.rotation.x = 0.42;
  animGroup.add(steerWheel);

  const seatBaseGeo = makeRoundedBox(0.44 * S, 0.12 * S, 0.44 * S, 0.028 * S, 2, 2.2);
  const seatBackGeo = makeRoundedBox(0.42 * S, 0.52 * S, 0.11 * S, 0.028 * S, 2, 2.2);
  for (const [si, sx, tiltZ] of [[1, 0.34, -0.06], [2, -0.34, 0.11]]) {
    const sBase = makeMesh(`wreck_seat_base_${si}`, seatBaseGeo, matRust);
    sBase.position.set(sx * S, L.floorY + 0.08 * S, L.cabMidZ + 0.04 * S);
    animGroup.add(sBase);

    const sBack = makeMesh(`wreck_seat_back_${si}`, seatBackGeo, matRust);
    sBack.position.set(sx * S, L.floorY + 0.34 * S, L.cabMidZ - 0.16 * S);
    sBack.rotation.set(-0.24 - (si - 1) * 0.12, 0, tiltZ);
    animGroup.add(sBack);
  }
  seatBaseGeo.dispose(); seatBackGeo.dispose();

  // 4. Greenhouse Pillars, Crumpled Roof Deck & Jagged Shattered Glass Shards
  const pillarPairs = [
    { tag: 'a', botZ: L.cabFrontZ - 0.04 * S, topZ: L.roofFrontZ + 0.03 * S, r: 0.034 * S },
    { tag: 'b', botZ: L.doorRearZ - 0.02 * S, topZ: L.doorRearZ - 0.04 * S, r: 0.036 * S },
    { tag: 'c', botZ: L.cabRearZ + 0.04 * S, topZ: L.roofRearZ - 0.03 * S, r: 0.044 * S }
  ];
  for (const pp of pillarPairs) {
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const sagY = (sx < 0 && pp.tag === 'b') ? -0.035 * S : 0;
      makeStrutBetween(
        `wreck_pillar_${pp.tag}_${sideTag}`,
        [sx * (L.halfW - 0.055 * S), L.beltY - 0.02 * S, pp.botZ],
        [sx * (L.roofHalfW - 0.04 * S), L.roofY + sagY, pp.topZ],
        pp.r, matBody, { embed: 0.028 * S, parent: animGroup }
      );
    }
  }

  const roofLen = Math.max(0.82 * S, L.roofFrontZ - L.roofRearZ);
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofHalfW * 2, L.roofThick, roofLen, 0.020 * S, 2, L.smooth, 0.94));
  const roofMesh = markNamedPart(makeMesh('wreck_roof_deck', roofGeo, matBody));
  roofMesh.position.set(0, L.roofY, (L.roofFrontZ + L.roofRearZ) * 0.5);
  roofMesh.rotation.z = 0.022;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // Roof reinforcement ribs (stepped proud of roof deck)
  const roofRibGeo = makeRoundedBox(0.055 * S, 0.022 * S, roofLen * 0.84, 0.008 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`wreck_roof_rib_${sx > 0 ? 'l' : 'r'}`, roofRibGeo, matRust);
    rib.position.set(sx * (L.roofHalfW * 0.54), L.roofTopY + 0.006 * S, (L.roofFrontZ + L.roofRearZ) * 0.5);
    rib.rotation.z = 0.022;
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  // Shattered windshield & rear window corner shards (leaving center blown open)
  const shardGeo = makeBeveledExtrude(
    [[0, 0], [0.46 * S, 0], [0.24 * S, 0.22 * S], [0.08 * S, 0.46 * S], [0, 0.48 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }
  );
  const frontSlopeAng = Math.atan2(L.cabFrontZ - L.roofFrontZ, L.roofY - L.beltY);
  const frontShardL = makeMesh('wreck_windshield_shard_l', shardGeo, matGlass, false);
  frontShardL.position.set(L.halfW - 0.14 * S, L.beltY - 0.01 * S, L.cabFrontZ - 0.05 * S);
  frontShardL.rotation.set(-frontSlopeAng, Math.PI, 0);
  animGroup.add(frontShardL);

  const rearSlopeAng = Math.atan2(L.roofRearZ - L.cabRearZ, L.roofY - L.beltY);
  const rearShardR = makeMesh('wreck_rear_glass_shard_r', shardGeo, matGlass, false);
  rearShardR.position.set(-(L.halfW - 0.14 * S), L.beltY - 0.01 * S, L.cabRearZ + 0.05 * S);
  rearShardR.rotation.set(rearSlopeAng, 0, 0);
  animGroup.add(rearShardR);
  shardGeo.dispose();

  // 5. Exposed Damaged Engine Bay & Propped Buckled Hood
  const engineBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.46 * S, 0.022 * S, 2, 2.8));
  const engineBlock = markNamedPart(makeMesh('wreck_engine_block', engineBlockGeo, matIron));
  engineBlock.position.set(0, L.beltY - 0.06 * S, L.hoodMidZ);
  animGroup.add(engineBlock);
  engineBlockGeo.dispose();

  const valveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.36 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const vc = makeMesh(`wreck_valve_cover_${sx > 0 ? 'l' : 'r'}`, valveGeo, matSteel);
    vc.position.set(sx * 0.17 * S, L.beltY + 0.05 * S, L.hoodMidZ);
    vc.rotation.z = -sx * 0.28;
    animGroup.add(vc);
  }
  valveGeo.dispose();

  // Hose & smoldering ember core inside engine bay
  const hoseGeo = makeTaperedTube([
    [0.14 * S, L.beltY + 0.04 * S, L.hoodMidZ + 0.12 * S],
    [0.24 * S, L.beltY + 0.11 * S, L.hoodMidZ + 0.22 * S],
    [0.10 * S, L.beltY + 0.02 * S, L.halfL - 0.14 * S]
  ], 0.026 * S, 10, 8);
  animGroup.add(makeMesh('wreck_radiator_hose', hoseGeo, matRubber));
  hoseGeo.dispose();

  const emberGeo = makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.5, scaleX: 1.4, scaleY: 0.5, scaleZ: 1.1, seed: 19 }));
  const emberMesh = markNamedPart(makeMesh('wreck_engine_ember', emberGeo, matEmber, false));
  emberMesh.position.set(-0.04 * S, L.beltY + 0.06 * S, L.hoodMidZ + 0.04 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Buckled hood slab propped open at +14 deg with bent support rod
  const hoodSlabW = L.wid - 0.16 * S;
  const hoodSlabD = L.hoodLen - 0.08 * S;
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodSlabW, 0.045 * S, hoodSlabD, 0.016 * S, 2, L.smooth));
  const hoodMesh = markNamedPart(makeMesh('wreck_buckled_hood', hoodGeo, matBody));
  const hoodPitch = -0.22;
  hoodMesh.position.set(0, L.beltY + 0.11 * S, L.hoodMidZ);
  hoodMesh.rotation.set(hoodPitch, 0.025, -0.02);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  makeStrutBetween(
    'wreck_hood_prop_rod',
    [0.32 * S, L.beltY - 0.02 * S, L.halfL - 0.18 * S],
    [0.30 * S, L.beltY + 0.20 * S, L.halfL - 0.22 * S],
    0.014 * S, matSteel, { embed: 0.018 * S, parent: animGroup }
  );

  // 6. Front & Rear Bumpers, Recessed Grille, Headlights, Exhaust & Rear License Plate
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wid + 0.08 * S, 0.16 * S, 0.14 * S, 0.026 * S, 2, 2.8));
  const frontBumper = markNamedPart(makeMesh('wreck_bumper_front', bumperGeo, matIron));
  frontBumper.position.set(0, L.groundY + 0.12 * S, L.halfL + 0.04 * S);
  frontBumper.rotation.z = -0.045;
  animGroup.add(frontBumper);

  const rearBumper = markNamedPart(makeMesh('wreck_bumper_rear', bumperGeo, matIron));
  rearBumper.position.set(0, L.groundY + 0.13 * S, -(L.halfL + 0.04 * S));
  rearBumper.rotation.z = 0.03;
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  // Recessed front grille
  const grilleGeo = makeRecessedPanel(L.wid * 0.52, 0.22 * S, 0.065 * S, 0.028 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
  const grilleMesh = markNamedPart(makeMesh('wreck_front_grille', grilleGeo, matIron));
  grilleMesh.position.set(0, L.groundY + 0.34 * S, L.halfL + 0.008 * S);
  animGroup.add(grilleMesh);
  grilleGeo.dispose();

  // Twin headlights (left shattered dark iron, right cracked glowing amber hazard)
  const rHeadlight = 0.085 * S;
  const lampBezelGeo = makeLatheProfile([
    [0, -0.035 * S], [rHeadlight, -0.035 * S], [rHeadlight, 0.025 * S], [rHeadlight * 0.78, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const lampLensGeo = makeLatheProfile([
    [0, 0], [rHeadlight * 0.72, 0], [rHeadlight * 0.68, 0.022 * S], [0, 0.026 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const hBezel = makeMesh(`wreck_headlight_${sx > 0 ? 'l' : 'r'}`, lampBezelGeo, matSteel);
    hBezel.rotation.x = Math.PI * 0.5;
    hBezel.position.set(sx * (L.halfW - 0.22 * S), L.groundY + 0.36 * S, L.halfL + 0.006 * S);
    animGroup.add(hBezel);

    if (sx < 0) {
      const hBulb = makeMesh('wreck_headlight_hazard_r', lampLensGeo, matHazard, false);
      hBulb.rotation.x = Math.PI * 0.5;
      hBulb.position.set(sx * (L.halfW - 0.22 * S), L.groundY + 0.36 * S, L.halfL + 0.028 * S);
      animGroup.add(hBulb);
    }
  }
  lampBezelGeo.dispose(); lampLensGeo.dispose();

  // Rear taillight housings & sagging exhaust pipe (Back-3/4 Polish)
  const tailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.12 * S, 0.055 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tMat = sx > 0 ? matHazard : matRust;
    const tMesh = makeMesh(`wreck_taillight_${sx > 0 ? 'l' : 'r'}`, tailGeo, tMat, sx < 0);
    tMesh.position.set(sx * (L.halfW - 0.24 * S), L.beltY - 0.20 * S, -(L.halfL + 0.008 * S));
    animGroup.add(tMesh);
  }
  tailGeo.dispose();

  const exhaustGeo = makeTaperedTube([
    [-0.44 * S, L.groundY + 0.06 * S, -(L.halfL - 0.28 * S)],
    [-0.46 * S, L.groundY - 0.01 * S, -(L.halfL + 0.04 * S)],
    [-0.47 * S, L.groundY - 0.04 * S, -(L.halfL + 0.18 * S)]
  ], 0.036 * S, 8, 8);
  animGroup.add(makeMesh('wreck_exhaust_pipe', exhaustGeo, matSteel));
  exhaustGeo.dispose();

  // Rear license plate mount + crisp weathered decal
  const plateHolderGeo = makeRoundedBox(0.36 * S, 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.8);
  const plateHolder = makeMesh('wreck_rear_plate_holder', plateHolderGeo, matIron);
  plateHolder.position.set(0, L.groundY + 0.34 * S, -(L.halfL + 0.006 * S));
  animGroup.add(plateHolder);
  plateHolderGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_wreck_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9CFC0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7C432B';
    ctx2d.fillRect(14, 14, 48, 22);
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WRK-404', w * 0.5, h * 0.56, w - 40);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.12 });
  mountSurfaceDecal('wreck_rear_plate_decal', plateHolder, matPlateDecal, [0.32 * S, 0.135 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Articulated Left Driver Door (`door_l_pivot` -> `door_l_offset`) + Static Right Door
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.halfW - 0.025 * S, L.doorMidY, L.doorFrontZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-72, 0] },
    defaultOpenRatio: doorOpenAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -doorOpenAmount * 1.18, 0] });

  const doorThick = 0.085 * S;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorThick, L.doorH - 0.02 * S, L.doorLen - 0.03 * S, 0.018 * S, 2, L.smooth));
  const doorPanel = markNamedPart(makeMesh('wreck_door_l_panel', doorPanelGeo, matBody));
  doorPanel.position.set(0, 0, -L.doorLen * 0.5);
  doorOffset.add(doorPanel);

  // Door window frame struts (empty window opening) + door handle + side mirror
  const frameTopY = L.roofY - L.doorMidY - 0.03 * S;
  const frameBotY = L.doorH * 0.5 - 0.02 * S;
  const frameInsetX = -(L.halfW - L.roofHalfW) * 0.85;
  makeStrutBetween(
    'wreck_door_l_frame_f',
    [0, frameBotY, -0.04 * S],
    [frameInsetX, frameTopY, -0.20 * S],
    0.022 * S, matIron, { embed: 0.02 * S, parent: doorOffset }
  );
  makeStrutBetween(
    'wreck_door_l_frame_r',
    [0, frameBotY, -(L.doorLen - 0.04 * S)],
    [frameInsetX, frameTopY, -(L.doorLen - 0.05 * S)],
    0.022 * S, matIron, { embed: 0.02 * S, parent: doorOffset }
  );
  makeStrutBetween(
    'wreck_door_l_frame_t',
    [frameInsetX, frameTopY, -0.20 * S],
    [frameInsetX, frameTopY, -(L.doorLen - 0.05 * S)],
    0.022 * S, matIron, { embed: 0.02 * S, parent: doorOffset }
  );

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.14 * S, 0.008 * S, 1, 2.8));
  const doorHandleL = makeMesh('wreck_door_l_handle', handleGeo, matSteel);
  doorHandleL.position.set(doorThick * 0.5 + 0.012 * S, L.doorH * 0.24, -(L.doorLen * 0.78));
  doorOffset.add(doorHandleL);

  const mirrorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.08 * S, 0.075 * S, 0.016 * S, 1, 2.5));
  const mirrorL = makeMesh('wreck_mirror_l', mirrorGeo, matIron);
  mirrorL.position.set(doorThick * 0.5 + 0.06 * S, L.doorH * 0.44, -0.10 * S);
  doorOffset.add(mirrorL);

  // Stenciled hazard & sector decal on articulated left door
  const matDoorDecal = makeCanvasDecal('mat_wreck_door_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 42, 0);
      ctx2d.lineTo(i * 42 + 20, 0);
      ctx2d.lineTo(i * 42 - 10, 38);
      ctx2d.lineTo(i * 42 - 30, 38);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5F0E6';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COVER-07', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.60, metalness: 0.10 });
  mountSurfaceDecal('wreck_door_l_stencil', doorPanel, matDoorDecal, [L.doorLen * 0.56, L.doorH * 0.42], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Static dented right passenger door
  const doorPanelR = makeMesh('wreck_door_r_panel', doorPanelGeo, matBody);
  doorPanelR.position.set(-(L.halfW - 0.025 * S), L.doorMidY, (L.doorFrontZ + L.doorRearZ) * 0.5);
  animGroup.add(doorPanelR);

  const doorHandleR = makeMesh('wreck_door_r_handle', handleGeo, matSteel);
  doorHandleR.position.set(-(L.halfW + 0.024 * S), L.doorMidY + L.doorH * 0.24, L.doorRearZ + L.doorLen * 0.22);
  animGroup.add(doorHandleR);
  doorPanelGeo.dispose(); handleGeo.dispose(); mirrorGeo.dispose();

  // 8. Structure Knob: Tactical Barricade Gear (Roof Shield, Sandbags, Propped Spare Tire, Roof Beacon)
  if (hasBarricadeGear) {
    // Welded steel rifle-cover parapet plate on left roof edge
    const shieldLen = roofLen * 0.92;
    const shieldH = 0.34 * S;
    const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, shieldH, shieldLen, 0.008 * S, 1, 2.8));
    const shieldMesh = markNamedPart(makeMesh('wreck_roof_shield_plate', shieldGeo, matIron));
    const shieldX = L.roofHalfW - 0.08 * S;
    const shieldY = L.roofTopY + shieldH * 0.46;
    const shieldZ = (L.roofFrontZ + L.roofRearZ) * 0.5;
    shieldMesh.position.set(shieldX, shieldY, shieldZ);
    shieldMesh.rotation.z = 0.14;
    animGroup.add(shieldMesh);
    shieldGeo.dispose();

    // Diagonal brace struts anchoring roof shield to roof deck
    for (const sz of [-0.32, 0.32]) {
      makeStrutBetween(
        `wreck_shield_brace_${sz > 0 ? 'f' : 'r'}`,
        [shieldX - 0.03 * S, shieldY + 0.06 * S, shieldZ + sz * shieldLen],
        [shieldX - 0.28 * S, L.roofTopY - 0.01 * S, shieldZ + sz * shieldLen],
        0.018 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
      );
    }

    // Stacked sandbags along rear trunk deck (2 pyramid tiers, zero clipping)
    const bagGeo = makeSmoothBlob(0.16 * S, {
      wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.8, scaleX: 1.55, scaleY: 0.52, scaleZ: 0.88, seed: 31
    });
    const bagBaseY = L.beltY - 0.035 * S;
    const bagRow1 = [
      [-0.42, 0, 0.06],
      [0.0, 0.02, -0.04],
      [0.42, -0.01, 0.08]
    ];
    for (const [bi, [bx, bzOff, rotY]] of bagRow1.entries()) {
      const bag = makeMesh(`wreck_sandbag_b_${bi + 1}`, bagGeo, matSandbag);
      bag.position.set(bx * S, bagBaseY + 0.075 * S, L.trunkMidZ + bzOff * S);
      bag.rotation.y = rotY;
      animGroup.add(bag);
    }
    const bagRow2 = [[-0.21, -0.05], [0.21, 0.07]];
    for (const [bi, [bx, rotY]] of bagRow2.entries()) {
      const bag = makeMesh(`wreck_sandbag_t_${bi + 1}`, bagGeo, matSandbag);
      bag.position.set(bx * S, bagBaseY + 0.205 * S, L.trunkMidZ);
      bag.rotation.y = rotY;
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Loose spare tire leaning against rear-right quarter panel (floor-safe pivot lift)
    const rSpareTire = 0.28 * S;
    const spareTilt = 0.34;
    const spareCenterY = rSpareTire * Math.cos(spareTilt) + 0.012 * S;
    const spareRes = buildVehicleWheel('wreck_propped_spare_tire', animGroup, {
      scale: S * 0.94, wheelR: rSpareTire, tireW: 0.20 * S, side: 'r', spokeCount: 5
    }, {
      tire: matRubber, rim: matSteel, rotor: matIron, caliper: matRust
    });
    spareRes.group.position.set(-(L.halfW + 0.17 * S), spareCenterY, L.rearAxleZ - 0.36 * S);
    spareRes.group.rotation.set(0, 0.12, spareTilt);

    // Compact magnetic tactical hazard strobe beacon on roof rear-right corner
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.062 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.065 * S], [0.022 * S, 0.090 * S], [0, 0.095 * S]
    ], 12);
    const beaconX = -(L.roofHalfW - 0.16 * S);
    const beaconZ = L.roofRearZ + 0.16 * S;
    const bBase = makeMesh('wreck_beacon_base', beaconBaseGeo, matIron);
    bBase.position.set(beaconX, L.roofTopY - 0.008 * S, beaconZ);
    animGroup.add(bBase);
    const bDome = markNamedPart(makeMesh('wreck_beacon_dome', beaconDomeGeo, matHazard, false));
    bDome.position.set(beaconX, L.roofTopY + 0.024 * S, beaconZ);
    animGroup.add(bDome);
    beaconBaseGeo.dispose(); beaconDomeGeo.dispose();
  }

  // 9. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.06 * S, L.cabMidZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + 0.01 * S, (L.roofFrontZ + L.roofRearZ) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.beltY + 0.15 * S, L.hoodMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.beltY - 0.02 * S, L.trunkMidZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_wreck_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(roofMesh, {
    name: 'col_wreck_roof',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorPanel, {
    name: 'col_wreck_door_l',
    type: 'box',
    parentNode: doorOffset,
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