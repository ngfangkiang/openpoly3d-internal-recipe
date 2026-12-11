// Asset: warehouse_rolling_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Modular 2.0m industrial rolling shutter loading bay door with overhead drum hood,
// prismatic rolling shutter curtain, chain hoist gearbox, and toggleable safety hardware.

export const meta = {
  id: 'warehouse_rolling_door',
  name: 'Warehouse Rolling Door',
  pack: 'warehouse_logistics',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_shutter', 'tiling_wall', 'industrial_loading_bay'],
  sceneTags: ['warehouse', 'logistics', 'rolling_door', 'shutter', 'modular', 'industrial', 'loading_bay'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating face at X = -1.0m',
    snap_right: 'Right 2.0m modular wall mating face at X = +1.0m',
    wall_mount: 'Front left pier mount for keypad, scanner, or intercom'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'safety_amber', 'port_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.6,
      step: 0.2
    },
    hasSafetyHardware: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Loading Bay',
      values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 3.0, hasSafetyHardware: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Shutter Wall',
      values: { colorway: 'galvanized_steel', accentColor: '', wallHeight: 2.6, hasSafetyHardware: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Open Hazard Bay',
      values: { colorway: 'safety_amber', accentColor: '', wallHeight: 3.6, hasSafetyHardware: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Dock Bay',
      values: { colorway: 'port_navy', accentColor: '#FF9E2C', wallHeight: 3.2, hasSafetyHardware: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Port Navy Bare Bay',
      values: { colorway: 'port_navy', accentColor: '#00E5FF', wallHeight: 3.0, hasSafetyHardware: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'loading_dock_bumper',
    'industrial_forklift',
    'wooden_shipping_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'safety_amber', 'port_navy'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
  const hasSafetyHardware = options.hasSafetyHardware !== undefined ? Boolean(options.hasSafetyHardware) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, wallHeight, hasSafetyHardware, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    galvanized_steel: {
      wall: '#6C7582',
      concrete: '#828890',
      shutter: '#AEB8C4',
      steel: '#373E48',
      hazard: '#E5A924',
      beacon: '#FF9E2C',
      led: '#00E5FF'
    },
    safety_amber: {
      wall: '#5A626E',
      concrete: '#7B8088',
      shutter: '#D49A2A',
      steel: '#2F353E',
      hazard: '#F2B824',
      beacon: '#FF7A1A',
      led: '#3FB950'
    },
    port_navy: {
      wall: '#3D526B',
      concrete: '#77808A',
      shutter: '#95A5B8',
      steel: '#2B333E',
      hazard: '#E8A825',
      beacon: '#FF9E2C',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const ledHex = resolveHex(accentColor, pal.led);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.34;
  const corniceH = 0.14;
  const dadoH = 0.42;
  const doorW = 1.36;
  const doorH = Math.min(2.14, wallH - 0.56);
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallH - corniceH - doorH;
  const hoodW = doorW + 0.18;
  const hoodH = 0.34;
  const hoodD = 0.28;
  const hoodCenterY = doorH + hoodH * 0.5 - 0.02;
  const hoodCenterZ = wallD * 0.5 + hoodD * 0.5 - 0.015;
  const shutterZ = wallD * 0.5 + 0.045;
  const maxSlideY = doorH - 0.22;
  const openSlideY = openAmount * maxSlideY;
  const curtainExposedH = Math.max(0.22, doorH - openSlideY);

  const L = strictLayout({
    wallW, wallH, wallD, corniceH, dadoH, doorW, doorH, sidePierW, headerH,
    hoodW, hoodH, hoodD, hoodCenterY, hoodCenterZ, shutterZ, maxSlideY, openSlideY, curtainExposedH,
    rDrum: 0.105,
    rBollard: 0.056,
    rBeacon: 0.042,
    rBolt: 0.011,
    rConduit: 0.014,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matWall = makeMat('mat_wh_wall', 'primary_surface', {
    color: pal.wall, roughness: 0.58, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
  });
  const matConcrete = makeMat('mat_wh_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
  });
  const matShutter = makeMat('mat_wh_shutter', 'primary_surface', {
    color: pal.shutter, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_wh_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matHazard = makeMat('mat_wh_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.44, metalness: 0.08
  });
  const matRubber = makeMat('mat_wh_rubber', 'secondary_trim', {
    color: '#23272D', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_wh_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_wh_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_wh_wall) matByName.mat_wh_wall.color.set(p.wall);
    if (matByName.mat_wh_concrete) matByName.mat_wh_concrete.color.set(p.concrete);
    if (matByName.mat_wh_shutter) matByName.mat_wh_shutter.color.set(p.shutter);
    if (matByName.mat_wh_steel) matByName.mat_wh_steel.color.set(p.steel);
    if (matByName.mat_wh_hazard) matByName.mat_wh_hazard.color.set(p.hazard);
    if (matByName.mat_wh_beacon) {
      matByName.mat_wh_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_wh_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_wh_beacon, bHex, 1.55);
    }
    if (matByName.mat_wh_led) {
      matByName.mat_wh_led.color.set(lHex);
      setDayEmissive(matByName.mat_wh_led, lHex, 0.22);
      setNightEmissive(matByName.mat_wh_led, lHex, 1.45);
    }
  });

  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.014, L.dadoH, L.wallD + 0.036, 0.012, 1, 2.5);
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.doorH + 0.04, L.wallD + 0.024, 0.010, 1, 2.8));
  const ribGeo = makeRoundedBox(L.sidePierW - 0.08, 0.022, L.wallD + 0.020, 0.005, 1, 2.6);
  const pierMeshes = [];

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);
    pierMeshes.push(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matConcrete);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const jamb = markNamedPart(makeMesh(`door_jamb_${tag}`, jambGeo, matSteel));
    jamb.position.set(sgn * (L.doorW * 0.5 + 0.032), (L.doorH + 0.04) * 0.5, 0);
    jamb.userData.aoOccluder = false;
    animGroup.add(jamb);

    for (const [ri, ry] of [1.05, 1.65, 2.25].entries()) {
      if (ry < L.wallH - L.corniceH - 0.12) {
        const rib = makeMesh(`wall_rib_${tag}_${ri + 1}`, ribGeo, matSteel);
        rib.position.set(pierX, ry, 0);
        animGroup.add(rib);
      }
    }
  }
  pierGeo.dispose();
  dadoGeo.dispose();
  jambGeo.dispose();
  ribGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.14, 0.072, L.wallD + 0.032, 0.010, 1, 2.8));
  const lintel = markNamedPart(makeMesh('door_lintel', lintelGeo, matSteel));
  lintel.position.set(0, L.doorH + 0.036, 0);
  lintel.userData.aoOccluder = false;
  animGroup.add(lintel);
  lintelGeo.dispose();

  const thresholdGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.04, 0.018, L.wallD + 0.08, 0.004, 1, 2.8));
  const threshold = makeMesh('door_threshold_plate', thresholdGeo, matSteel);
  threshold.position.set(0, 0.009, 0);
  threshold.userData.aoOccluder = false;
  animGroup.add(threshold);
  thresholdGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.048, 0.012, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const cornice = markNamedPart(makeMesh('wall_cornice', corniceGeo, matSteel));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const copingRibGeo = makeRoundedBox(0.055, 0.022, L.wallD + 0.056, 0.005, 1, 2.6);
  const eyeBoltGeo = new THREE.TorusGeometry(0.028, 0.008, 6, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cRib = makeMesh(`cornice_rib_${tag}`, copingRibGeo, matHazard);
    cRib.position.set(sgn * 0.72, L.wallH + 0.006, 0);
    animGroup.add(cRib);

    const eye = makeMesh(`roof_lift_eye_${tag}`, eyeBoltGeo, matSteel);
    eye.position.set(sgn * 0.52, L.wallH + 0.022, 0);
    animGroup.add(eye);
  }
  copingRibGeo.dispose();
  eyeBoltGeo.dispose();

  // Back (-Z) interior industrial detail: rear I-beam gussets, junction box & conduit
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08, 0.08], [0.08, 0.08], [0.08, -0.08]],
    0.028, 0.005, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gusset = makeMesh(`rear_gusset_${tag}`, gussetGeo, matSteel);
    gusset.position.set(sgn * (L.doorW * 0.5 - 0.06), L.doorH - 0.06, -L.wallD * 0.5 - 0.006);
    if (sgn < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.22, 0.075, 0.012, 1, 2.6));
  const rearJunction = markNamedPart(makeMesh('rear_junction_box', rearJunctionGeo, matSteel));
  rearJunction.position.set(-0.83, 1.48, -L.wallD * 0.5 - 0.032);
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  const rearConduitGeo = makeTaperedTube(
    [[-0.83, 1.56, -L.wallD * 0.5 - 0.025], [-0.83, L.wallH - 0.30, -L.wallD * 0.5 - 0.025], [-0.55, L.wallH - 0.30, -L.wallD * 0.5 - 0.025]],
    L.rConduit, 10, 6
  );
  const rearConduit = makeMesh('rear_conduit_pipe', rearConduitGeo, matSteel);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  // Twin vertical C-channel guide rails + mounting brackets & bolts on +Z face
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, L.doorH + 0.06, 0.088, 0.008, 1, 2.8));
  const railSlotGeo = makeRoundedBox(0.028, L.doorH + 0.04, 0.056, 0.004, 1, 2.8);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railX = sgn * (L.doorW * 0.5 + 0.024);
    const rail = markNamedPart(makeMesh(`shutter_rail_${tag}`, railGeo, matSteel));
    rail.position.set(railX, (L.doorH + 0.06) * 0.5, L.shutterZ);
    animGroup.add(rail);

    const flange = makeMesh(`shutter_rail_flange_${tag}`, railSlotGeo, matHazard);
    flange.position.set(railX + sgn * 0.036, (L.doorH + 0.04) * 0.5, L.shutterZ - 0.012);
    animGroup.add(flange);

    for (let bi = 0; bi < 4; bi++) {
      const by = 0.28 + bi * ((L.doorH - 0.44) / 3);
      const bolt = makeMesh(`rail_bolt_${tag}_${bi + 1}`, boltGeo, matShutter);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(railX + sgn * 0.036, by, L.shutterZ + 0.014);
      animGroup.add(bolt);
    }
  }
  railGeo.dispose();
  railSlotGeo.dispose();
  boltGeo.dispose();

  // Overhead roller drum housing (chamfered industrial hood) + rotary drum axle + right motor gearbox & pull chain
  const hoodProfile = [
    [-L.hoodD * 0.5, -L.hoodH * 0.5],
    [L.hoodD * 0.5 - 0.055, -L.hoodH * 0.5],
    [L.hoodD * 0.5, -L.hoodH * 0.5 + 0.055],
    [L.hoodD * 0.5, L.hoodH * 0.5 - 0.045],
    [L.hoodD * 0.5 - 0.045, L.hoodH * 0.5],
    [-L.hoodD * 0.5, L.hoodH * 0.5]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.hoodW, 0.012, {
    axis: 'x', cornerRadius: 0.010, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('shutter_drum_hood', hoodGeo, matSteel));
  hoodMesh.position.set(0, L.hoodCenterY, L.hoodCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.hoodH + 0.024, L.hoodD + 0.024, 0.008, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = makeMesh(`drum_hood_cap_${tag}`, endPlateGeo, matHazard);
    cap.position.set(sgn * (L.hoodW * 0.5 + 0.008), L.hoodCenterY, L.hoodCenterZ);
    animGroup.add(cap);
  }
  endPlateGeo.dispose();

  // Rotary internal roller drum pivot
  const drumPivot = markNamedPart(mountPivotAtLocal('drum_roller_pivot', animGroup, [0, L.hoodCenterY - 0.015, L.hoodCenterZ - 0.01], {
    role: 'shutter_drum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const drumOffset = makeOffsetGroup(drumPivot, 'drum_roll_offset', { rot: [openAmount * Math.PI * 2.5, 0, 0] });
  const coiledR = L.rDrum + openAmount * 0.022;
  const drumLathe = makeLatheProfile([
    [0, -L.doorW * 0.49],
    [coiledR, -L.doorW * 0.49],
    [coiledR, L.doorW * 0.49],
    [0, L.doorW * 0.49]
  ], 14);
  const drumMesh = markNamedPart(makeMesh('shutter_roller_drum', drumLathe, matShutter));
  drumMesh.rotation.z = -Math.PI * 0.5;
  drumOffset.add(drumMesh);
  drumLathe.dispose();

  // Right-side asymmetric electric motor gearbox + manual pull-chain hoist (within x in [-0.992, +0.992])
  const motorX = L.hoodW * 0.5 + 0.095;
  const motorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.22, 0.20, 0.018, 2, 2.5));
  const motorMesh = markNamedPart(makeMesh('motor_gearbox_r', motorGeo, matSteel));
  motorMesh.position.set(motorX, L.hoodCenterY - 0.02, L.hoodCenterZ - 0.01);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  const finGeo = makeRoundedBox(0.158, 0.014, 0.16, 0.004, 1, 2.6);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`motor_fin_${fi + 1}`, finGeo, matShutter);
    fin.position.set(motorX, L.hoodCenterY - 0.08 + fi * 0.042, L.hoodCenterZ - 0.01);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const chainLoopPts = [
    [motorX + 0.02, L.hoodCenterY - 0.11, L.hoodCenterZ + 0.03],
    [motorX + 0.035, 1.45, L.hoodCenterZ + 0.04],
    [motorX + 0.02, 1.02, L.hoodCenterZ + 0.035],
    [motorX - 0.015, 1.02, L.hoodCenterZ + 0.02],
    [motorX - 0.02, 1.45, L.hoodCenterZ + 0.02],
    [motorX - 0.01, L.hoodCenterY - 0.11, L.hoodCenterZ + 0.01]
  ];
  const chainGeo = makeTaperedTube(chainLoopPts, 0.0085, 14, 6, { closed: true });
  const chainMesh = markNamedPart(makeMesh('hoist_chain_loop', chainGeo, matShutter));
  animGroup.add(chainMesh);
  chainGeo.dispose();

  // Prismatic rolling shutter curtain pivot (Zeroed Rest Pose; preview lift in shutter_open_offset)
  const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [0, 0, L.shutterZ], {
    role: 'shutter_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxSlideY] },
    defaultOpenRatio: openAmount
  }));
  const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [0, 0, 0], pos: [0, L.openSlideY, 0] });

  const sealH = 0.034;
  const botBarH = 0.11;
  const rubberSealGeo = makeRoundedBox(L.doorW - 0.02, sealH, 0.048, 0.008, 1, 2.4);
  const rubberSeal = makeMesh('shutter_bottom_seal', rubberSealGeo, matRubber);
  rubberSeal.position.set(0, sealH * 0.5, 0);
  shutterOff.add(rubberSeal);
  rubberSealGeo.dispose();

  const botBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.015, botBarH, 0.062, 0.010, 1, 2.8));
  const botBar = markNamedPart(makeMesh('shutter_bottom_bar', botBarGeo, matHazard));
  botBar.position.set(0, sealH + botBarH * 0.5, 0);
  shutterOff.add(botBar);
  botBarGeo.dispose();

  const slatStartY = sealH + botBarH;
  const slatSpanH = Math.max(0.08, L.curtainExposedH - slatStartY + 0.03);
  const slatPitch = 0.135;
  const slatCount = Math.max(1, Math.ceil(slatSpanH / slatPitch));
  const actualSlatH = slatSpanH / slatCount;
  const slatGeo = makeRoundedBox(L.doorW - 0.018, actualSlatH - 0.006, 0.044, 0.009, 1, 2.4);
  const slatRibGeo = makeRoundedBox(L.doorW - 0.03, 0.014, 0.052, 0.004, 1, 2.6);

  for (let si = 0; si < slatCount; si++) {
    const sy = slatStartY + (si + 0.5) * actualSlatH;
    const slat = makeMesh(`shutter_slat_${si + 1}`, slatGeo, matShutter);
    slat.position.set(0, sy, 0);
    shutterOff.add(slat);

    if (si % 2 === 0 && actualSlatH > 0.07) {
      const sRib = makeMesh(`shutter_slat_rib_${si + 1}`, slatRibGeo, matSteel);
      sRib.position.set(0, sy, 0);
      shutterOff.add(sRib);
    }
  }
  slatGeo.dispose();
  slatRibGeo.dispose();

  const handleGeo = makeTaperedTube(
    [[-0.065, 0, 0], [-0.065, 0, 0.038], [0.065, 0, 0.038], [0.065, 0, 0]],
    0.011, 10, 6
  );
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handle = makeMesh(`shutter_lift_handle_${tag}`, handleGeo, matSteel);
    handle.position.set(sgn * 0.38, sealH + botBarH * 0.52, 0.024);
    shutterOff.add(handle);
  }
  handleGeo.dispose();

  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.072, 0.032, 0.008, 1, 2.8));
  const lockBox = markNamedPart(makeMesh('shutter_center_lock', lockBoxGeo, matSteel));
  lockBox.position.set(0, sealH + botBarH * 0.52, 0.034);
  shutterOff.add(lockBox);
  lockBoxGeo.dispose();

  // Decals: Bay 04 header stencil on drum hood (+Z) & Keep Clear interior stencil (-Z)
  const matBayDecal = makeCanvasDecal('mat_wh_bay_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 26);
      ctx2d.lineTo(x + 24, h - 26);
      ctx2d.lineTo(x + 12, h);
      ctx2d.lineTo(x - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOADING BAY 04', w * 0.5, h * 0.40, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('bay_number_sign', hoodMesh, matBayDecal, [0.96, 0.21], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_wh_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.48, metalness: 0.06 });

  mountSurfaceDecal('rear_safety_sign', headerMesh, matRearDecal, [0.84, 0.19], {
    face: '-z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // Toggleable Safety Hardware: twin safety bollards, control switch box + conduit, overhead beacon & bay light
  if (hasSafetyHardware) {
    const bollardFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.026, 0.18, 0.008, 1, 2.8));
    const bollardProfile = [
      [0, 0], [L.rBollard, 0], [L.rBollard, 0.64],
      [L.rBollard * 0.85, 0.69], [L.rBollard * 0.45, 0.72], [0, 0.73]
    ];
    const bollardGeo = makeLatheProfile(bollardProfile, 14);
    const bollardBandGeo = new THREE.CylinderGeometry(L.rBollard + 0.004, L.rBollard + 0.004, 0.075, 14);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.84;
      const bz = L.wallD * 0.5 + 0.19;

      const flange = makeMesh(`bollard_flange_${tag}`, bollardFlangeGeo, matSteel);
      flange.position.set(bx, 0.013, bz);
      animGroup.add(flange);

      const post = markNamedPart(makeMesh(`safety_bollard_${tag}`, bollardGeo, matHazard));
      post.position.set(bx, 0.024, bz);
      animGroup.add(post);

      const band = makeMesh(`bollard_band_${tag}`, bollardBandGeo, matRubber);
      band.position.set(bx, 0.52, bz);
      animGroup.add(band);
    }
    bollardFlangeGeo.dispose();
    bollardGeo.dispose();
    bollardBandGeo.dispose();

    // Left pier push-button control box + emissive LEDs + conduit pipe
    const ctrlX = -0.84;
    const ctrlY = 1.32;
    const ctrlZ = L.wallD * 0.5 + 0.042;
    const ctrlBoxGeo = makeRecessedPanel(0.145, 0.24, 0.082, 0.018, 0.024, 0.008, { upAxis: '+z' });
    const ctrlBox = markNamedPart(makeMesh('control_switch_box', ctrlBoxGeo, matSteel));
    ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
    animGroup.add(ctrlBox);
    ctrlBoxGeo.dispose();

    const btnGeo = makeRoundedBox(0.036, 0.036, 0.022, 0.007, 1, 2.5);
    const btnUp = makeMesh('control_btn_up', btnGeo, matLed, false);
    btnUp.position.set(ctrlX, ctrlY + 0.055, ctrlZ + 0.024);
    const btnStop = makeMesh('control_btn_stop', btnGeo, matHazard);
    btnStop.position.set(ctrlX, ctrlY, ctrlZ + 0.024);
    const btnDown = makeMesh('control_btn_down', btnGeo, matShutter);
    btnDown.position.set(ctrlX, ctrlY - 0.055, ctrlZ + 0.024);
    animGroup.add(btnUp, btnStop, btnDown);
    btnGeo.dispose();

    const ctrlConduitGeo = makeTaperedTube(
      [[ctrlX, ctrlY + 0.11, ctrlZ - 0.015], [ctrlX, L.hoodCenterY, ctrlZ - 0.015], [-L.hoodW * 0.5, L.hoodCenterY, ctrlZ - 0.015]],
      L.rConduit, 10, 6
    );
    const ctrlConduit = makeMesh('control_conduit_pipe', ctrlConduitGeo, matSteel);
    animGroup.add(ctrlConduit);
    ctrlConduitGeo.dispose();

    // Overhead amber warning beacon + LED bay floodlight bar
    const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.25, 0.045, 12);
    const beaconLensGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.065], [L.rBeacon * 0.65, 0.092], [0, 0.10]
    ], 12);
    const beaconY = L.hoodCenterY + L.hoodH * 0.5;
    const beaconX = -L.hoodW * 0.36;
    const beaconBase = makeMesh('dock_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(beaconX, beaconY + 0.02, L.hoodCenterZ + 0.02);
    const beaconLens = markNamedPart(makeMesh('dock_beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, beaconY + 0.04, L.hoodCenterZ + 0.02);
    animGroup.add(beaconBase, beaconLens);
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();

    const lampHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.056, 0.11, 0.010, 1, 2.8));
    const lampHousing = markNamedPart(makeMesh('dock_floodlight_bar', lampHousingGeo, matSteel));
    lampHousing.position.set(0.18, Math.min(L.wallH - L.corniceH - 0.06, beaconY + 0.08), L.wallD * 0.5 + 0.05);
    const lampLensGeo = makeRoundedBox(0.48, 0.024, 0.072, 0.005, 1, 2.4);
    const lampLens = makeMesh('dock_floodlight_lens', lampLensGeo, matLed, false);
    lampLens.position.set(0.18, lampHousing.position.y - 0.024, L.wallD * 0.5 + 0.06);
    animGroup.add(lampHousing, lampLens);
    lampHousingGeo.dispose();
    lampLensGeo.dispose();
  }

  // Standard 2.0m modular snap sockets + wall mount socket
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [-0.84, 1.32, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  // Analytical colliders preserving open doorway pass-through + dynamic shutter curtain collider
  addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([headerMesh, hoodMesh, cornice], { name: 'col_header_hood', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(shutterOff, { name: 'col_shutter_curtain', type: 'box', parentNode: shutterOff, layer: 'mechanism' });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}