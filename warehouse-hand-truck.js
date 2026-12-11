// Asset: warehouse_hand_truck | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial warehouse hand truck with rolling wheels, brake lever, telescoping handle, and cargo stack.
export const meta = {
  id: 'warehouse_hand_truck',
  name: 'Warehouse Hand Truck',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'cargo_carrier', 'customizable_colorway'],
  sceneTags: ['warehouse', 'hand_truck', 'dolly', 'logistics', 'industrial', 'cargo', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the steel toe plate for stacking shipping cartons, crates, or kegs',
    top_stack: 'Top of the cargo stack or upper crossbar for a scanner or clipboard prop',
    slot_1: 'Right frame utility clip for a handheld barcode scanner or work gloves'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_red',
      options: ['safety_red', 'hazard_yellow', 'cobalt_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.02,
      max: 1.42,
      step: 0.05
    },
    cargoLoad: {
      type: 'select',
      group: 'structure',
      default: 'stacked_boxes',
      options: ['empty', 'single_crate', 'stacked_boxes']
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
      label: 'Loaded Red Hand Truck',
      values: { colorway: 'safety_red', accentColor: '', frameHeight: 1.22, cargoLoad: 'stacked_boxes', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Dolly',
      values: { colorway: 'cobalt_steel', accentColor: '', frameHeight: 1.02, cargoLoad: 'empty', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Tall Truck',
      values: { colorway: 'hazard_yellow', accentColor: '', frameHeight: 1.42, cargoLoad: 'stacked_boxes', openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Beacon Truck',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', frameHeight: 1.25, cargoLoad: 'single_crate', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Extended Handle Crate Dolly',
      values: { colorway: 'cobalt_steel', accentColor: '#00E5FF', frameHeight: 1.15, cargoLoad: 'single_crate', openAmount: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'corrugated_cargo_crate',
    'warehouse_safety_cone',
    'hydraulic_pallet_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_red', 'hazard_yellow', 'cobalt_steel'], 'safety_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.02, 1.42, 1.22);
  const cargoLoad = pick(options.cargoLoad, ['empty', 'single_crate', 'stacked_boxes'], 'stacked_boxes');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, cargoLoad, openAmount, nightMode, scale: scaleVal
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
    safety_red:    { frame: '#C93B4B', iron: '#3A414A', chrome: '#B8C4D0', strap: '#E89B2D', beacon: '#FF9E2C', boxA: '#B8895A', boxB: '#9C6B3F' },
    hazard_yellow: { frame: '#E0A82E', iron: '#333942', chrome: '#C2CDD8', strap: '#2F6FD6', beacon: '#FF9E2C', boxA: '#AD8258', boxB: '#8E643B' },
    cobalt_steel:  { frame: '#2F6FD6', iron: '#38404B', chrome: '#C4D0DC', strap: '#E05A47', beacon: '#00E5FF', boxA: '#B58B61', boxB: '#956940' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const frameH = frameHeight * S;
  const halfW = 0.215 * S;
  const rTube = 0.020 * S;
  const rWheel = 0.125 * S;
  const tireW = 0.072 * S;
  const wheelX = halfW + 0.068 * S;
  const frameZ = 0.0;
  const axleZ = -0.118 * S;
  const plateThick = 0.016 * S;
  const plateD = 0.30 * S;
  const plateW = (halfW + 0.028 * S) * 2;
  const plateTopY = plateThick;
  const extMaxSlide = 0.22 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.55);

  const L = strictLayout({
    S, frameH, halfW, rTube, rWheel, tireW, wheelX, frameZ, axleZ,
    plateThick, plateD, plateW, plateTopY, extMaxSlide, smooth
  });

  const matFrame = makeMat('mat_truck_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.36, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_dark_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.46, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTire = makeMat('mat_rubber_tire', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matRim = makeMat('mat_wheel_rim', 'primary_surface', {
    color: pal.frame, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82,
    aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: '#262B32', roughness: 0.84, metalness: 0.02,
    microKind: 'knurled_grip'
  });
  const matBoxA = makeMat('mat_cargo_box_a', 'wood_natural', {
    color: pal.boxA, roughness: 0.82, metalness: 0.0,
    microKind: 'cork', weathering: 'subtle'
  });
  const matBoxB = makeMat('mat_cargo_box_b', 'wood_natural', {
    color: pal.boxB, roughness: 0.80, metalness: 0.0,
    microKind: 'cork', weathering: 'subtle'
  });
  const matTape = makeMat('mat_packing_tape', 'cloth_accent', {
    color: '#D8C094', roughness: 0.52, metalness: 0.02
  });
  const matStrap = makeMat('mat_cinch_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.74, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_truck_frame) matByName.mat_truck_frame.color.set(p.frame);
    if (matByName.mat_wheel_rim) matByName.mat_wheel_rim.color.set(p.frame);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_chrome_steel) matByName.mat_chrome_steel.color.set(p.chrome);
    if (matByName.mat_cinch_strap) matByName.mat_cinch_strap.color.set(p.strap);
    if (matByName.mat_cargo_box_a) matByName.mat_cargo_box_a.color.set(p.boxA);
    if (matByName.mat_cargo_box_b) matByName.mat_cargo_box_b.color.set(p.boxB);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_safety_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_safety_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Tubular Steel U-Frame & Curved Push Handles
  const framePts = [
    [-L.halfW, L.plateThick * 0.6, L.frameZ],
    [-L.halfW, L.frameH * 0.45, L.frameZ],
    [-L.halfW, L.frameH * 0.84, L.frameZ],
    [-L.halfW, L.frameH * 0.96, L.frameZ - 0.055 * S],
    [-L.halfW * 0.68, L.frameH, L.frameZ - 0.115 * S],
    [0, L.frameH, L.frameZ - 0.128 * S],
    [L.halfW * 0.68, L.frameH, L.frameZ - 0.115 * S],
    [L.halfW, L.frameH * 0.96, L.frameZ - 0.055 * S],
    [L.halfW, L.frameH * 0.84, L.frameZ],
    [L.halfW, L.frameH * 0.45, L.frameZ],
    [L.halfW, L.plateThick * 0.6, L.frameZ]
  ];
  const frameGeo = makeTaperedTube(framePts, L.rTube, 36, 10, { capEnds: true });
  const frameMesh = markNamedPart(makeMesh('truck_main_frame', frameGeo, matFrame));
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Secondary ergonomic loop handles on left & right upper bends
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const loopPts = [
      [sx * L.halfW, L.frameH * 0.72, L.frameZ],
      [sx * L.halfW, L.frameH * 0.76, L.frameZ - 0.125 * S],
      [sx * L.halfW, L.frameH * 0.88, L.frameZ - 0.155 * S],
      [sx * L.halfW, L.frameH * 0.95, L.frameZ - 0.068 * S]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.rTube * 0.86, 16, 8, { capEnds: true });
    animGroup.add(makeMesh(`handle_loop_${sideTag}`, loopGeo, matFrame));
    loopGeo.dispose();

    const gripPts = [
      [sx * L.halfW, L.frameH * 0.785, L.frameZ - 0.136 * S],
      [sx * L.halfW, L.frameH * 0.865, L.frameZ - 0.152 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, L.rTube * 1.18, 6, 10, { capEnds: true });
    animGroup.add(makeMesh(`handle_grip_${sideTag}`, gripGeo, matGrip));
    gripGeo.dispose();
  }

  // 2. Heavy-Duty Beveled Steel Toe Plate & Side Gussets
  const toePts = [
    [-L.plateW * 0.5, -0.025 * S],
    [L.plateW * 0.5, -0.025 * S],
    [L.plateW * 0.46, L.plateD],
    [-L.plateW * 0.46, L.plateD]
  ];
  const toeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toePts, L.plateThick, 0.004 * S, {
    axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const toeMesh = markNamedPart(makeMesh('truck_toe_plate', toeGeo, matIron));
  toeMesh.position.set(0, L.plateThick * 0.5, 0);
  animGroup.add(toeMesh);
  toeGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 - 0.01 * S, 0.115 * S, 0.022 * S, 0.006 * S, 2, L.smooth));
  const kickPlate = markNamedPart(makeMesh('truck_kick_plate', kickPlateGeo, matIron));
  kickPlate.position.set(0, L.plateThick + 0.056 * S, L.frameZ + 0.008 * S);
  animGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const gussetPts = [
    [-0.015 * S, 0],
    [L.plateD * 0.48, 0],
    [-0.015 * S, 0.16 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gusset = makeMesh(`toe_gusset_${sideTag}`, gussetGeo, matIron);
    gusset.position.set(sx * (L.halfW - 0.004 * S), L.plateThick - 0.002 * S, L.frameZ);
    animGroup.add(gusset);

    for (const [ri, ry] of [[1, 0.055], [2, 0.105]]) {
      const riv = makeMesh(`frame_rivet_${sideTag}_${ri}`, rivetGeo, matChrome);
      riv.position.set(sx * (L.halfW - 0.036 * S), L.plateThick + ry * S, L.frameZ + 0.020 * S);
      animGroup.add(riv);
    }
  }
  gussetGeo.dispose();
  rivetGeo.dispose();

  // 3. Curved Load-Rest Crossbars & Central Spine Strap
  const crossbarGeo = makeCurvedPatch(L.halfW * 2 + 0.012 * S, 0.052 * S, 0.016 * S, 0.85, 0, { segX: 10, segY: 2 });
  const barRatios = [0.24, 0.44, 0.64, 0.83];
  for (const [idx, frac] of barRatios.entries()) {
    const bar = makeMesh(`frame_crossbar_${idx + 1}`, crossbarGeo, matFrame);
    bar.position.set(0, L.frameH * frac, L.frameZ - 0.008 * S);
    animGroup.add(bar);
  }
  crossbarGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.frameH * 0.68, 0.014 * S, 0.005 * S, 2, L.smooth));
  const spineMesh = makeMesh('frame_center_spine', spineGeo, matIron);
  spineMesh.position.set(0, L.frameH * 0.51, L.frameZ - 0.022 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // Rear Stair-Climber Skid Rails (Back-3/4 Industrial Detail)
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const skidPts = [
      [sx * (L.halfW - 0.015 * S), L.rWheel + 0.02 * S, L.axleZ + 0.015 * S],
      [sx * (L.halfW - 0.015 * S), L.rWheel + 0.14 * S, L.axleZ - 0.018 * S],
      [sx * (L.halfW - 0.015 * S), L.rWheel + 0.34 * S, L.frameZ - 0.026 * S],
      [sx * (L.halfW - 0.015 * S), L.rWheel + 0.39 * S, L.frameZ]
    ];
    const skidGeo = makeTaperedTube(skidPts, 0.012 * S, 14, 8, { profile: 'strap', aspect: 1.4, capEnds: true });
    animGroup.add(makeMesh(`stair_skid_${sideTag}`, skidGeo, matIron));
    skidGeo.dispose();
  }

  // 4. Axle Brackets, Wheel Guards & Solid Steel Axle Shaft
  const bracketPts = [
    [-0.015 * S, 0.018 * S],
    [-L.axleZ + 0.032 * S, L.rWheel - 0.028 * S],
    [-L.axleZ + 0.032 * S, L.rWheel + 0.032 * S],
    [-0.015 * S, L.rWheel + 0.095 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.018 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const guardGeo = makeCurvedPatch(0.024 * S, L.rWheel * 1.45, 0.012 * S, 0, 1.8, { segX: 2, segY: 8 });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const brk = makeMesh(`axle_bracket_${sideTag}`, bracketGeo, matIron);
    brk.rotation.y = Math.PI;
    brk.position.set(sx * (L.halfW + 0.006 * S), 0, L.frameZ);
    animGroup.add(brk);

    const guard = makeMesh(`wheel_guard_${sideTag}`, guardGeo, matFrame);
    guard.rotation.y = sx * Math.PI * 0.5;
    guard.position.set(sx * (L.halfW + 0.022 * S), L.rWheel + 0.02 * S, L.axleZ + 0.068 * S);
    animGroup.add(guard);
  }
  bracketGeo.dispose();
  guardGeo.dispose();

  makeStrutBetween(
    'truck_axle_shaft',
    [-L.wheelX - 0.018 * S, L.rWheel, L.axleZ],
    [L.wheelX + 0.018 * S, L.rWheel, L.axleZ],
    0.013 * S,
    matChrome,
    { radialSeg: 10, parent: animGroup }
  );

  // 5. Twin Pneumatic Wheels (Zeroed Rigid Pivots Centered at [0, 0, 0])
  const tireProfile = [
    [0, -L.tireW * 0.42],
    [L.rWheel * 0.56, -L.tireW * 0.42],
    [L.rWheel * 0.62, -L.tireW * 0.50],
    [L.rWheel * 0.88, -L.tireW * 0.48],
    [L.rWheel, -L.tireW * 0.34],
    [L.rWheel, L.tireW * 0.34],
    [L.rWheel * 0.88, L.tireW * 0.48],
    [L.rWheel * 0.62, L.tireW * 0.50],
    [L.rWheel * 0.56, L.tireW * 0.42],
    [0, L.tireW * 0.42]
  ];
  const tireGeo = makeLatheProfile(tireProfile, 22);
  const rimProfile = [
    [0, -L.tireW * 0.46],
    [L.rWheel * 0.54, -L.tireW * 0.46],
    [L.rWheel * 0.58, -L.tireW * 0.32],
    [L.rWheel * 0.58, L.tireW * 0.32],
    [L.rWheel * 0.54, L.tireW * 0.46],
    [0, L.tireW * 0.46]
  ];
  const rimGeo = makeLatheProfile(rimProfile, 16);
  const hubGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, L.tireW + 0.022 * S, 10);
  const lugGeo = makeRoundedBox(L.tireW * 0.82, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const tireMesh = makeMesh(`wheel_tire_${sideTag}`, tireGeo, matTire);
    tireMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(tireMesh);

    const rimMesh = makeMesh(`wheel_rim_${sideTag}`, rimGeo, matRim);
    rimMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(rimMesh);

    const hubMesh = makeMesh(`wheel_hub_${sideTag}`, hubGeo, matChrome);
    hubMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(hubMesh);

    for (let ti = 0; ti < 8; ti++) {
      const ang = (ti / 8) * Math.PI * 2;
      const lug = makeMesh(`wheel_tread_${sideTag}_${ti + 1}`, lugGeo, matTire, false);
      lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.003 * S), Math.sin(ang) * (L.rWheel - 0.003 * S));
      lug.rotation.x = ang;
      wPivot.add(lug);
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();
  lugGeo.dispose();

  // 6. Telescoping Upper Handle Extension (Prismatic Slide Pivot)
  const handleExtPivot = markNamedPart(mountPivotAtLocal('handle_ext_pivot', animGroup, [0, L.frameH * 0.82, L.frameZ - 0.036 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.extMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const handleExtOffset = makeOffsetGroup(handleExtPivot, 'handle_ext_offset', [0, 0, 0], [0, openAmount * L.extMaxSlide, 0]);

  const extSpanX = L.halfW * 0.56;
  const extPts = [
    [-extSpanX, -0.10 * S, 0],
    [-extSpanX, 0.08 * S, -0.025 * S],
    [-extSpanX * 0.85, 0.14 * S, -0.055 * S],
    [0, 0.15 * S, -0.062 * S],
    [extSpanX * 0.85, 0.14 * S, -0.055 * S],
    [extSpanX, 0.08 * S, -0.025 * S],
    [extSpanX, -0.10 * S, 0]
  ];
  const extGeo = makeTaperedTube(extPts, 0.013 * S, 20, 8, { capEnds: true });
  handleExtOffset.add(makeMesh('telescoping_p_handle', extGeo, matChrome));
  extGeo.dispose();

  const topGripGeo = makeRoundedBox(extSpanX * 1.15, 0.034 * S, 0.036 * S, 0.012 * S, 2, 2.4);
  const topGrip = makeMesh('telescoping_top_grip', topGripGeo, matGrip);
  topGrip.position.set(0, 0.15 * S, -0.062 * S);
  handleExtOffset.add(topGrip);
  topGripGeo.dispose();

  // 7. Brake / Tilt Release Lever (Mandatory hinge_mechanism Baseline Pivot)
  const leverCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.048 * S, 0.046 * S, 0.008 * S, 1, 2.8));
  const leverCollar = makeMesh('brake_lever_collar', leverCollarGeo, matIron);
  leverCollar.position.set(-L.halfW, L.frameH * 0.84, L.frameZ - 0.022 * S);
  animGroup.add(leverCollar);
  leverCollarGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - 0.016 * S, L.frameH * 0.84, L.frameZ - 0.042 * S], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-openAmount * 0.62, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.115 * S, 0.006 * S, 1, 2.6));
  const leverArm = makeMesh('brake_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0, 0, -0.052 * S);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverTipGeo = makeRoundedBox(0.028 * S, 0.030 * S, 0.042 * S, 0.010 * S, 2, 2.4);
  const leverTip = makeMesh('brake_lever_tip', leverTipGeo, matGrip);
  leverTip.position.set(0, 0, -0.108 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 8. Rear Safety Beacon (Night Glow) & Asymmetric Clipboard Holster
  const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  const beaconBase = markNamedPart(makeMesh('safety_beacon_housing', beaconBaseGeo, matIron));
  beaconBase.position.set(L.halfW * 0.52, L.frameH * 0.83, L.frameZ - 0.036 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeRoundedBox(0.046 * S, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.2);
  const beaconLens = makeMesh('safety_beacon_lens', beaconLensGeo, matBeacon, false);
  beaconLens.position.set(L.halfW * 0.52, L.frameH * 0.83, L.frameZ - 0.056 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // Asymmetric Side Clipboard Holster on Right Upright (-X)
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.175 * S, 0.135 * S, 0.006 * S, 2, 2.6));
  const holsterMesh = markNamedPart(makeMesh('manifest_clipboard', holsterGeo, matIron));
  holsterMesh.position.set(-L.halfW - 0.024 * S, L.frameH * 0.58, L.frameZ + 0.015 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const clipGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.058 * S, 0.005 * S, 1, 2.6);
  const clipMesh = makeMesh('manifest_clip', clipGeo, matChrome);
  clipMesh.position.set(-L.halfW - 0.024 * S, L.frameH * 0.58 + 0.072 * S, L.frameZ + 0.015 * S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // Hazard Stencil Decal on Kick Plate
  const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B422';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
    ctx2d.strokeStyle = '#E6B422';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 300 KG', w * 0.5, h * 0.52, w * 0.56);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('kickplate_hazard_decal', kickPlate, matHazardDecal, [L.halfW * 1.65, 0.078 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Cargo Load Structure (Empty / Single Crate / Stacked Boxes)
  let topSocketY = L.frameH * 0.86;
  let topSocketZ = L.frameZ + 0.04 * S;

  if (cargoLoad !== 'empty') {
    const box1W = L.halfW * 1.82;
    const box1H = 0.34 * S;
    const box1D = 0.275 * S;
    const box1Z = L.frameZ + L.rTube + 0.012 * S + box1D * 0.5;
    const box1Y = L.plateTopY - 0.003 * S + box1H * 0.5;

    const box1Geo = makeRoundedBox(box1W, box1H, box1D, 0.014 * S, 2, 2.5, 0.985);
    const box1Mesh = markNamedPart(makeMesh('cargo_crate_lower', box1Geo, matBoxA));
    box1Mesh.position.set(0, box1Y, box1Z);
    animGroup.add(box1Mesh);
    box1Geo.dispose();

    const tape1Geo = makeRoundedBox(0.056 * S, 0.006 * S, box1D + 0.008 * S, 0.002 * S, 1, 2.4);
    const tape1 = makeMesh('cargo_tape_lower', tape1Geo, matTape);
    tape1.position.set(0, box1Y + box1H * 0.5 + 0.001 * S, box1Z);
    animGroup.add(tape1);
    tape1Geo.dispose();

    const matShippingLabel = makeCanvasDecal('mat_shipping_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#262B32';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(14, 14, w - 28, 34);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRIORITY CARGO', w * 0.5, 31, w - 40);
      ctx2d.fillStyle = '#1E2228';
      for (let bx = 24; bx < w - 24; bx += 11) {
        const bw = (bx % 3 === 0) ? 6 : 3;
        ctx2d.fillRect(bx, 62, bw, 46);
      }
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText('WH-04 // FRAGILE', w * 0.5, 130, w - 36);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.0 });

    mountSurfaceDecal('cargo_shipping_label', box1Mesh, matShippingLabel, [box1W * 0.54, box1H * 0.44], {
      face: '+z',
      offsetUV: [0.03 * S, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Tensioned Nylon Cinch Strap + Ratchet Buckle wrapping lower crate & frame
    const strapY = box1Y + 0.015 * S;
    const strapPts = [
      [-L.halfW - 0.018 * S, strapY, L.frameZ - 0.024 * S],
      [L.halfW + 0.018 * S, strapY, L.frameZ - 0.024 * S],
      [box1W * 0.5 + 0.010 * S, strapY, box1Z + box1D * 0.5 + 0.008 * S],
      [-box1W * 0.5 - 0.010 * S, strapY, box1Z + box1D * 0.5 + 0.008 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 28, 6, {
      closed: true, profile: 'strap', aspect: 1.85, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('cargo_cinch_strap', strapGeo, matStrap)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.024 * S, 0.006 * S, 1, 2.8));
    const buckle = makeMesh('cinch_ratchet_buckle', buckleGeo, matChrome);
    buckle.position.set(-box1W * 0.24, strapY, box1Z + box1D * 0.5 + 0.014 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    topSocketY = box1Y + box1H * 0.5;
    topSocketZ = box1Z;

    if (cargoLoad === 'stacked_boxes') {
      const box2W = box1W * 0.84;
      const box2H = 0.27 * S;
      const box2D = box1D * 0.88;
      const box2Y = box1Y + box1H * 0.5 - 0.004 * S + box2H * 0.5;
      const box2Z = box1Z - 0.008 * S;

      const box2Geo = makeRoundedBox(box2W, box2H, box2D, 0.013 * S, 2, 2.5, 0.99);
      const box2Mesh = markNamedPart(makeMesh('cargo_crate_upper', box2Geo, matBoxB));
      box2Mesh.position.set(0.012 * S, box2Y, box2Z);
      box2Mesh.rotation.y = 0.06;
      animGroup.add(box2Mesh);
      box2Geo.dispose();

      const tape2Geo = makeRoundedBox(box2W + 0.008 * S, 0.006 * S, 0.048 * S, 0.002 * S, 1, 2.4);
      const tape2 = makeMesh('cargo_tape_upper', tape2Geo, matTape);
      tape2.position.set(0.012 * S, box2Y + box2H * 0.5 + 0.001 * S, box2Z);
      tape2.rotation.y = 0.06;
      animGroup.add(tape2);
      tape2Geo.dispose();

      mountSurfaceDecal('cargo_top_label', box2Mesh, matShippingLabel, [box2W * 0.52, box2D * 0.48], {
        face: '+y',
        offsetUV: [-0.02 * S, -0.01 * S],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      topSocketY = box2Y + box2H * 0.5;
      topSocketZ = box2Z;
    }
  }

  // Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plateTopY, L.plateD * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, topSocketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.halfW - 0.045 * S, L.frameH * 0.62, L.frameZ + 0.015 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([frameMesh, kickPlate], {
    name: 'col_hand_truck_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(toeMesh, {
    name: 'col_hand_truck_toe',
    type: 'box',
    parentNode: animGroup,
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