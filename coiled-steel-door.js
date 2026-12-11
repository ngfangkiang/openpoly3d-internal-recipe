// Asset: coiled_steel_door | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m modular industrial coiled steel roll-up shutter door with overhead drum hood,
// C-channel guide tracks, dynamic coiling curtain, wall control station, and optional safety package.

export const meta = {
  id: 'coiled_steel_door',
  name: 'Coiled Steel Door',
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
  affordances: ['modular_2m_snap', 'openable_gate', 'tiling_wall', 'industrial_shutter'],
  sceneTags: ['warehouse', 'industrial', 'door', 'shutter', 'steel', 'modular', 'logistics'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall mating anchor at x = -1.0m',
    snap_right: 'Right 2.0m modular wall mating anchor at x = +1.0m',
    wall_mount: 'Front right pier mount for badge scanners, intercoms, or warning lights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'hazard_industrial', 'dark_bunker']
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
      min: 2.8,
      max: 3.4,
      step: 0.2
    },
    hasSafetyPackage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVisionSlats: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Galvanized Warehouse Bay',
      values: {
        colorway: 'galvanized_steel',
        accentColor: '',
        wallHeight: 3.0,
        hasSafetyPackage: true,
        hasVisionSlats: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Solid Bunker Shutter',
      values: {
        colorway: 'dark_bunker',
        accentColor: '',
        wallHeight: 2.8,
        hasSafetyPackage: false,
        hasVisionSlats: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Tall Loading Bay Open',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '',
        wallHeight: 3.4,
        hasSafetyPackage: true,
        hasVisionSlats: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Shift Security Bay',
      values: {
        colorway: 'dark_bunker',
        accentColor: '#FF9E2C',
        wallHeight: 3.0,
        hasSafetyPackage: true,
        hasVisionSlats: false,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Raised Clean Dock Bay',
      values: {
        colorway: 'hazard_industrial',
        accentColor: '#00E5FF',
        wallHeight: 3.2,
        hasSafetyPackage: false,
        hasVisionSlats: true,
        openAmount: 0.8,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'warehouse_pallet_rack',
    'industrial_steel_wall',
    'loading_dock_bumper',
    'warehouse_cargo_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'hazard_industrial', 'dark_bunker'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.8, 3.4, 3.0);
  const hasSafetyPackage = options.hasSafetyPackage !== undefined ? Boolean(options.hasSafetyPackage) : true;
  const hasVisionSlats = options.hasVisionSlats !== undefined ? Boolean(options.hasVisionSlats) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasSafetyPackage, hasVisionSlats, openAmount, nightMode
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
    galvanized_steel: {
      wall: '#808892',
      slat: '#AEB8C4',
      frame: '#3B424D',
      hardware: '#C6D0DA',
      hazard: '#E5A924',
      rubber: '#252930',
      beacon: '#FF9E2C'
    },
    hazard_industrial: {
      wall: '#747B84',
      slat: '#909BA6',
      frame: '#2E3540',
      hardware: '#BCC6D0',
      hazard: '#F2B824',
      rubber: '#23272D',
      beacon: '#FF7A1A'
    },
    dark_bunker: {
      wall: '#525A65',
      slat: '#646E7B',
      frame: '#272C34',
      hardware: '#9AA4B0',
      hazard: '#D49A2A',
      rubber: '#1E2228',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.34;
  const corniceH = 0.20;
  const dadoH = 0.42;
  const doorW = 1.44;
  const doorH = 2.16;
  const sidePierW = (wallW - doorW) * 0.5;
  const headerH = wallH - corniceH - doorH;
  const maxSlideY = 1.66;
  const slideY = openAmount * maxSlideY;
  const hoodW = doorW + 0.18;
  const hoodH = 0.36;
  const hoodD = 0.32;
  const hoodY = doorH + hoodH * 0.5 + 0.04;
  const hoodZ = wallD * 0.5 + hoodD * 0.5 - 0.05;
  const rCoil = 0.115 + openAmount * 0.024;
  const rMotor = 0.088;
  const rBollard = 0.052;
  const rBeacon = 0.052;
  const rConduit = 0.014;
  const rBolt = 0.011;

  const L = strictLayout({
    wallW, wallH, wallD, corniceH, dadoH, doorW, doorH, sidePierW, headerH,
    maxSlideY, slideY, hoodW, hoodH, hoodD, hoodY, hoodZ,
    rCoil, rMotor, rBollard, rBeacon, rConduit, rBolt,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matWall = makeMat('mat_csd_wall', 'stone_mineral', {
    color: pal.wall,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matSlat = makeMat('mat_csd_slat', 'primary_surface', {
    color: pal.slat,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_csd_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.82,
    weathering: 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matHardware = makeMat('mat_csd_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_csd_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.48,
    metalness: 0.08,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_csd_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_csd_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.58,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_csd_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_csd_wall) matByName.mat_csd_wall.color.set(p.wall);
    if (matByName.mat_csd_slat) matByName.mat_csd_slat.color.set(p.slat);
    if (matByName.mat_csd_frame) matByName.mat_csd_frame.color.set(p.frame);
    if (matByName.mat_csd_hardware) matByName.mat_csd_hardware.color.set(p.hardware);
    if (matByName.mat_csd_hazard) matByName.mat_csd_hazard.color.set(p.hazard);
    if (matByName.mat_csd_rubber) matByName.mat_csd_rubber.color.set(p.rubber);
    if (matByName.mat_csd_beacon) {
      matByName.mat_csd_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_csd_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_csd_beacon, bHex, 1.55);
    }
  });

  // 1. Primary 2.000m Grid-Locked Concrete & Steel Wall Surround
  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.010, L.dadoH, L.wallD + 0.036, 0.010, 1, 2.8));
  const trackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.doorH + 0.06, 0.115, 0.008, 1, 2.8));
  const trackFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.048, 0.032, 0.006, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.wallH - L.corniceH - 0.14, 0.044, 0.008, 1, 2.8));

  const pierMeshes = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);
    pierMeshes[tag] = pier;

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matFrame);
    dado.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5 - 0.003), L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const track = markNamedPart(makeMesh(`guide_track_${tag}`, trackGeo, matFrame));
    track.position.set(sgn * (L.doorW * 0.5 - 0.022), (L.doorH + 0.06) * 0.5, 0.045);
    animGroup.add(track);

    for (const [fi, fy] of [[1, 0.42], [2, 1.12], [3, 1.84]]) {
      const flange = makeMesh(`track_bracket_${tag}_${fi}`, trackFlangeGeo, matHardware);
      flange.position.set(sgn * (L.doorW * 0.5 + 0.042), fy, L.wallD * 0.5 + 0.012);
      animGroup.add(flange);

      const bolt = makeMesh(`track_bolt_${tag}_${fi}`, boltGeo, matHardware);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sgn * (L.doorW * 0.5 + 0.062), fy, L.wallD * 0.5 + 0.028);
      animGroup.add(bolt);
    }

    const backRib = makeMesh(`back_stiffener_${tag}`, backRibGeo, matFrame);
    backRib.position.set(sgn * (L.wallW * 0.5 - 0.14), (L.wallH - L.corniceH) * 0.5, -L.wallD * 0.5 - 0.016);
    animGroup.add(backRib);
  }
  pierGeo.dispose(); dadoGeo.dispose(); trackGeo.dispose(); trackFlangeGeo.dispose(); boltGeo.dispose(); backRibGeo.dispose();

  const headerGeo = makeRoundedBox(L.doorW, L.headerH, L.wallD, 0.010, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const headerMesh = markNamedPart(makeMesh('wall_header', headerGeo, matWall));
  headerMesh.position.set(0, L.doorH + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const lintelBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.14, 0.078, L.wallD + 0.056, 0.010, 1, 2.8));
  const lintelBeam = markNamedPart(makeMesh('door_lintel_beam', lintelBeamGeo, matFrame));
  lintelBeam.position.set(0, L.doorH + 0.036, 0);
  animGroup.add(lintelBeam);
  lintelBeamGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, {
    segments: 1, smoothness: L.smoothness, flatAxes: ['x']
  });
  const corniceMesh = markNamedPart(makeMesh('wall_cornice', corniceGeo, matFrame));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  // Top-down roof flashing ribs & lifting lugs on cornice (strictly inboard |x| <= 0.90)
  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.032, L.wallD + 0.02, 0.006, 1, 2.6));
  for (const [ri, rx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
    const rib = makeMesh(`cornice_roof_rib_${ri}`, roofRibGeo, matHardware);
    rib.position.set(rx, L.wallH + 0.012, 0);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  // Rear electrical conduit & junction box for back_34 richness
  const backJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.18, 0.068, 0.010, 1, 2.6));
  const backJunction = markNamedPart(makeMesh('back_junction_box', backJunctionGeo, matFrame));
  backJunction.position.set(-0.82, 1.38, -L.wallD * 0.5 - 0.028);
  animGroup.add(backJunction);
  backJunctionGeo.dispose();

  makeStrutBetween('back_conduit_vert', [-0.82, 1.46, -L.wallD * 0.5 - 0.024], [-0.82, L.doorH + 0.24, -L.wallD * 0.5 - 0.024], L.rConduit, matHardware, { embed: 0.015, radialSeg: 8, parent: animGroup });
  makeStrutBetween('back_conduit_horiz', [-0.82, L.doorH + 0.24, -L.wallD * 0.5 - 0.024], [0.76, L.doorH + 0.24, -L.wallD * 0.5 - 0.024], L.rConduit, matHardware, { embed: 0.015, radialSeg: 8, parent: animGroup });

  // 2. Overhead Coiled Steel Drum Hood & Drive Motor
  const hoodProfile = [
    [-L.hoodD * 0.5, -L.hoodH * 0.5],
    [L.hoodD * 0.36, -L.hoodH * 0.5],
    [L.hoodD * 0.5, -L.hoodH * 0.22],
    [L.hoodD * 0.5, L.hoodH * 0.30],
    [L.hoodD * 0.28, L.hoodH * 0.5],
    [-L.hoodD * 0.5, L.hoodH * 0.5]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.hoodW, 0.014, {
    axis: 'x', cornerRadius: 0.022, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('coil_hood_housing', hoodGeo, matFrame));
  hoodMesh.position.set(0, L.hoodY, L.hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const endPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.hoodH + 0.036, L.hoodD + 0.034, 0.012, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const ep = makeMesh(`hood_endplate_${sgn > 0 ? 'l' : 'r'}`, endPlateGeo, matHardware);
    ep.position.set(sgn * (L.hoodW * 0.5 + 0.012), L.hoodY, L.hoodZ);
    animGroup.add(ep);
  }
  endPlateGeo.dispose();

  // Electric chain-hoist drive motor on right endplate (-X side, inboard of -0.996m)
  const motorLen = 0.14;
  const motorPairs = [
    [0, -motorLen * 0.5],
    [L.rMotor * 0.88, -motorLen * 0.5],
    [L.rMotor, -motorLen * 0.36],
    [L.rMotor * 0.92, -motorLen * 0.24],
    [L.rMotor, -motorLen * 0.12],
    [L.rMotor * 0.92, 0.0],
    [L.rMotor, motorLen * 0.12],
    [L.rMotor * 0.92, motorLen * 0.24],
    [L.rMotor, motorLen * 0.38],
    [L.rMotor * 0.80, motorLen * 0.5],
    [0, motorLen * 0.5]
  ];
  const motorGeo = makeLatheProfile(motorPairs, 14);
  const motorMesh = markNamedPart(makeMesh('drive_motor_housing', motorGeo, matFrame));
  motorMesh.rotation.z = Math.PI * 0.5;
  motorMesh.position.set(-(L.hoodW * 0.5 + 0.092), L.hoodY, L.hoodZ - 0.01);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  // Articulated Overhead Coil Drum Pivot (visible through lower throat & side bearing hubs)
  const coilPivot = markNamedPart(mountPivotAtLocal('coil_drum_pivot', animGroup, [0, L.hoodY - 0.02, L.hoodZ - 0.01], {
    role: 'drum_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const coilOff = makeOffsetGroup(coilPivot, 'coil_drum_offset', { rot: [openAmount * Math.PI * 2.2, 0, 0] });

  const rollHalfW = L.doorW * 0.5 - 0.02;
  const coilPairs = [
    [0, -rollHalfW],
    [L.rCoil * 1.06, -rollHalfW],
    [L.rCoil * 1.06, -rollHalfW + 0.025],
    [L.rCoil, -rollHalfW + 0.032],
    [L.rCoil * 0.95, -rollHalfW * 0.5],
    [L.rCoil, 0],
    [L.rCoil * 0.95, rollHalfW * 0.5],
    [L.rCoil, rollHalfW - 0.032],
    [L.rCoil * 1.06, rollHalfW - 0.025],
    [L.rCoil * 1.06, rollHalfW],
    [0, rollHalfW]
  ];
  const coilGeo = makeLatheProfile(coilPairs, 16);
  const coilMesh = markNamedPart(makeMesh('coil_steel_roll', coilGeo, matSlat));
  coilMesh.rotation.z = -Math.PI * 0.5;
  coilOff.add(coilMesh);
  coilGeo.dispose();

  // 3. Articulated Rolling Steel Shutter Curtain (prismatic_slide on +Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [0, 0, 0.045], {
    role: 'shutter_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxSlideY] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_slide_offset', { rot: [0, 0, 0], pos: [0, L.slideY, 0] });

  const visibleH = Math.max(0.42, L.doorH - L.slideY);
  const sealH = 0.028;
  const botBarH = 0.088;
  const curtainW = L.doorW - 0.06;

  // EPDM bottom rubber seal
  const sealGeo = makeRoundedBox(curtainW, sealH, 0.046, 0.008, 1, 2.4);
  const sealMesh = markNamedPart(makeMesh('shutter_rubber_seal', sealGeo, matRubber));
  sealMesh.position.set(0, sealH * 0.5, 0);
  doorOff.add(sealMesh);
  sealGeo.dispose();

  // Heavy T-section steel bottom bar
  const botBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(curtainW + 0.012, botBarH, 0.054, 0.008, 1, 2.8));
  const botBarMesh = markNamedPart(makeMesh('shutter_bottom_bar', botBarGeo, matFrame));
  botBarMesh.position.set(0, sealH + botBarH * 0.5, 0);
  doorOff.add(botBarMesh);
  botBarGeo.dispose();

  // Twin steel lift handles + central slide-bolt lock on bottom bar
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * 0.42;
    const hy = sealH + botBarH * 0.52;
    makeStrutBetween(`shutter_handle_post_a_${tag}`, [hx - 0.055, hy, 0.022], [hx - 0.055, hy, 0.068], 0.009, matHardware, { embed: 0.008, radialSeg: 6, parent: doorOff });
    makeStrutBetween(`shutter_handle_post_b_${tag}`, [hx + 0.055, hy, 0.022], [hx + 0.055, hy, 0.068], 0.009, matHardware, { embed: 0.008, radialSeg: 6, parent: doorOff });
    makeStrutBetween(`shutter_handle_grip_${tag}`, [hx - 0.060, hy, 0.068], [hx + 0.060, hy, 0.068], 0.011, matHardware, { embed: 0.005, radialSeg: 8, parent: doorOff });
  }
  const lockBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, 0.028, 0.006, 1, 2.8));
  const lockBox = makeMesh('shutter_center_lock', lockBoxGeo, matHardware);
  lockBox.position.set(0, sealH + botBarH * 0.5, 0.036);
  doorOff.add(lockBox);
  lockBoxGeo.dispose();

  // Interlocking corrugated steel slats from bottom bar up to hood throat
  const slatStartY = sealH + botBarH;
  const slatSpanH = Math.max(0.24, visibleH - slatStartY + 0.04);
  const slatPitch = 0.135;
  const slatCount = Math.max(2, Math.floor(slatSpanH / slatPitch));
  const actualPitch = slatSpanH / slatCount;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(curtainW, actualPitch * 0.88, 0.036, 0.007, 1, 2.5));
  const beadGeo = makeRoundedBox(curtainW - 0.02, actualPitch * 0.18, 0.044, 0.004, 1, 2.4);
  const visionWindowRow = hasVisionSlats && slatCount >= 7 ? Math.min(slatCount - 2, Math.round(slatCount * 0.62)) : -1;
  const visionPaneGeo = makeRoundedBox(0.24, actualPitch * 0.52, 0.014, 0.003, 1, 2.4);
  const visionFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.27, actualPitch * 0.68, 0.046, 0.005, 1, 2.6));

  for (let i = 0; i < slatCount; i++) {
    const sy = slatStartY + (i + 0.5) * actualPitch;
    const slat = makeMesh(`shutter_slat_${i + 1}`, slatGeo, matSlat);
    slat.position.set(0, sy, 0);
    doorOff.add(slat);

    const bead = makeMesh(`shutter_bead_${i + 1}`, beadGeo, matFrame);
    bead.position.set(0, sy - actualPitch * 0.44, 0);
    doorOff.add(bead);

    if (i === visionWindowRow) {
      for (const [vi, vx] of [[1, -0.36], [2, 0.0], [3, 0.36]]) {
        const vFrame = makeMesh(`vision_frame_${vi}`, visionFrameGeo, matFrame);
        vFrame.position.set(vx, sy, 0);
        doorOff.add(vFrame);

        const vPane = makeMesh(`vision_pane_${vi}`, visionPaneGeo, matGlass, false);
        vPane.position.set(vx, sy, 0.020);
        doorOff.add(vPane);
      }
    }
  }
  slatGeo.dispose(); beadGeo.dispose(); visionPaneGeo.dispose(); visionFrameGeo.dispose();

  // 4. Wall-Mounted Industrial Control Box + Emergency Release Lever
  const ctrlX = -(L.wallW * 0.5 - L.sidePierW * 0.5);
  const ctrlY = 1.28;
  const ctrlZ = L.wallD * 0.5 + 0.042;
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.24, 0.082, 0.012, 1, 2.8));
  const ctrlBox = markNamedPart(makeMesh('wall_control_box', ctrlBoxGeo, matFrame));
  ctrlBox.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const btnGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.016, 10);
  const btnColors = [
    ['up', 0.055, matHardware],
    ['stop', 0.0, matHazard],
    ['down', -0.055, matHardware]
  ];
  for (const [bName, bDy, bMat] of btnColors) {
    const btn = makeMesh(`control_btn_${bName}`, btnGeo, bMat);
    btn.rotation.x = Math.PI * 0.5;
    btn.position.set(ctrlX, ctrlY + bDy, ctrlZ + 0.044);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.012, 8, 6);
  const statusLed = makeMesh('control_status_led', statusLedGeo, matBeacon, false);
  statusLed.position.set(ctrlX, ctrlY + 0.095, ctrlZ + 0.042);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Manual Emergency Chain-Release Lever (hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX + 0.072, ctrlY - 0.02, ctrlZ], {
    role: 'manual_override_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(openAmount - 0.5) * 0.55, 0, 0] });
  makeStrutBetween('override_lever_arm', [0, 0, 0], [0.022, 0.095, 0.045], 0.008, matHardware, { embed: 0.006, radialSeg: 8, parent: leverOff });
  const leverKnob = makeMesh('override_lever_knob', new THREE.SphereGeometry(0.018, 10, 8), matHazard);
  leverKnob.position.set(0.022, 0.095, 0.045);
  leverOff.add(leverKnob);

  // Front electrical conduit from control box up to drive motor
  makeStrutBetween('front_conduit_up', [ctrlX, ctrlY + 0.11, L.wallD * 0.5 + 0.018], [ctrlX, L.hoodY, L.wallD * 0.5 + 0.018], L.rConduit, matHardware, { embed: 0.015, radialSeg: 8, parent: animGroup });

  // 5. Optional Safety Package (Overhead Strobe Beacon + Twin Steel Bumper Bollards)
  if (hasSafetyPackage) {
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.06, 0.12, 0.010, 1, 2.8));
    const beaconBase = markNamedPart(makeMesh('safety_beacon_base', beaconBaseGeo, matFrame));
    beaconBase.position.set(0.56, L.hoodY + L.hoodH * 0.5 + 0.024, L.hoodZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconPairs = [
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.068],
      [L.rBeacon * 0.72, 0.105],
      [0, 0.118]
    ];
    const beaconDomeGeo = makeLatheProfile(beaconPairs, 14);
    const beaconDome = markNamedPart(makeMesh('safety_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0.56, L.hoodY + L.hoodH * 0.5 + 0.048, L.hoodZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const bollardH = 0.76;
    const bollardPairs = [
      [0, 0],
      [L.rBollard * 1.45, 0],
      [L.rBollard * 1.45, 0.028],
      [L.rBollard, 0.036],
      [L.rBollard, bollardH - 0.045],
      [L.rBollard * 0.80, bollardH - 0.012],
      [0, bollardH]
    ];
    const bollardGeo = makeLatheProfile(bollardPairs, 14);
    const collarGeo = new THREE.CylinderGeometry(L.rBollard * 1.06, L.rBollard * 1.06, 0.065, 14);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.85;
      const bz = L.wallD * 0.5 + 0.16;
      const bollard = markNamedPart(makeMesh(`bumper_bollard_${tag}`, bollardGeo, matHazard));
      bollard.position.set(bx, 0, bz);
      animGroup.add(bollard);

      const collar = makeMesh(`bollard_collar_${tag}`, collarGeo, matRubber);
      collar.position.set(bx, bollardH * 0.72, bz);
      animGroup.add(collar);
    }
    bollardGeo.dispose(); collarGeo.dispose();
  }

  // 6. Industrial Decals (Hazard Bottom Bar + Overhead Bay Stencil)
  const matHazardDecal = makeCanvasDecal('mat_csd_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(w * 0.24, h * 0.14, w * 0.52, h * 0.72);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.24 + 3, h * 0.14 + 3, w * 0.52 - 6, h * 0.72 - 6);
    ctx2d.fillStyle = '#F7C948';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · KEEP CLEAR', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 64, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('shutter_hazard_decal', botBarMesh, matHazardDecal, [curtainW * 0.62, botBarH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  const matHoodDecal = makeCanvasDecal('mat_csd_hood_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A22B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAY 04 · COIL STEEL', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.40, metalness: 0.22 });

  mountSurfaceDecal('hood_bay_decal', hoodMesh, matHoodDecal, [0.74, 0.17], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // 7. Standard Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [L.wallW * 0.5 - L.sidePierW * 0.5, 1.78, L.wallD * 0.5 + 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pierMeshes.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pierMeshes.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([headerMesh, hoodMesh, corniceMesh], { name: 'col_header_hood', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(doorOff, { name: 'col_shutter_curtain', type: 'box', parentNode: doorOff, layer: 'mechanism' });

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