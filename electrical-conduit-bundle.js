// Asset: electrical_conduit_bundle | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular horizontal EMT/armored electrical conduit bundle with Unistrut stanchions,
// U-bolt clamps, and an openable NEMA-4X junction box with recessed terminal wiring.

export const meta = {
  id: 'electrical_conduit_bundle',
  name: 'Electrical Conduit Bundle',
  pack: 'modular_building_kit',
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
  affordances: ['modular_2m_snap', 'openable_container', 'industrial_mep', 'customizable_colorway'],
  sceneTags: ['industrial', 'electrical', 'conduit', 'pipes', 'junction_box', 'modular', 'factory'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular conduit mating port at x = -1.0m',
    snap_right: 'Right 2m modular conduit mating port at x = +1.0m',
    interior_socket: 'Inside hollow NEMA junction box cavity for relay modules or status VFX',
    top_stack: 'Top center of junction box housing for beacons or stacked instrumentation'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_industrial',
      options: ['galvanized_industrial', 'hazard_factory', 'cleanroom_facility']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bundleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    conduitCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasStatusBeacon: {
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
      label: 'Galvanized 4-Run Bundle',
      values: { colorway: 'galvanized_industrial', accentColor: '', bundleHeight: 1.0, conduitCount: 4, hasStatusBeacon: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cleanroom 3-Run',
      values: { colorway: 'cleanroom_facility', accentColor: '', bundleHeight: 0.80, conduitCount: 3, hasStatusBeacon: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Factory 5-Run Open',
      values: { colorway: 'hazard_factory', accentColor: '', bundleHeight: 1.25, conduitCount: 5, hasStatusBeacon: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Active Night Telemetry',
      values: { colorway: 'galvanized_industrial', accentColor: '#00E5FF', bundleHeight: 1.05, conduitCount: 4, hasStatusBeacon: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'High-Capacity Bare 5-Run',
      values: { colorway: 'hazard_factory', accentColor: '#FF9E2C', bundleHeight: 1.15, conduitCount: 5, hasStatusBeacon: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'industrial_breaker_panel',
    'modular_cable_tray_2m',
    'wall_junction_box',
    'factory_pipe_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_industrial', 'hazard_factory', 'cleanroom_facility'], 'galvanized_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bundleHeight = clamp(options.bundleHeight, 0.80, 1.25, 1.0);
  const conduitCount = clampInt(options.conduitCount, 3, 5, 4);
  const hasStatusBeacon = options.hasStatusBeacon !== undefined ? Boolean(options.hasStatusBeacon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bundleHeight, conduitCount, hasStatusBeacon, openAmount, nightMode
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
    galvanized_industrial: {
      enamel: '#586573',
      pipe: '#B8C4D0',
      pipeAlt: '#8E9AA6',
      iron: '#3A414A',
      brass: '#D4A24C',
      rubber: '#2B3038',
      led: '#FF9E2C'
    },
    hazard_factory: {
      enamel: '#D99B26',
      pipe: '#9CA6B0',
      pipeAlt: '#525964',
      iron: '#2E333B',
      brass: '#E0AE4B',
      rubber: '#252930',
      led: '#FF3B6B'
    },
    cleanroom_facility: {
      enamel: '#DCE3EA',
      pipe: '#C6D2DC',
      pipeAlt: '#6D88A3',
      iron: '#48525E',
      brass: '#C9A45C',
      rubber: '#343B45',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_industrial;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.5;
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    spanW: 2.0,
    bundleH: bundleHeight,
    baseH: 0.052,
    baseD: 0.24,
    railH: 0.050,
    railD: 0.052,
    railZ: -0.095,
    stanchionW: 0.062,
    stanchionD: 0.064,
    stanchionX: 0.68,
    stanchionZ: -0.056,
    pipeZ: 0.014,
    rMainPipe: 0.042,
    rSubPipe: 0.028,
    rSmallPipe: 0.020,
    boxW: 0.42,
    boxH: Math.min(0.46, bundleHeight * 0.48),
    boxD: 0.20,
    boxCenterY: Math.max(0.36, bundleHeight * 0.52),
    boxCenterZ: 0.092,
    doorThick: 0.024,
    rGland: 0.032,
    rBeacon: 0.042,
    conduitCount
  });

  const boxFrontZ = L.boxCenterZ + L.boxD * 0.5;
  const boxTopY = L.boxCenterY + L.boxH * 0.5;
  const doorW = L.boxW - 0.028;
  const doorH = L.boxH - 0.028;

  const matEnamel = makeMat('mat_conduit_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.50, metalness: 0.16,
    weathering: wPreset, microKind: 'panel_lines', aoYRange: [0, L.bundleH]
  });
  const matPipe = makeMat('mat_conduit_pipe', 'secondary_trim', {
    color: pal.pipe, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    weathering: wPreset, aoYRange: [0, L.bundleH]
  });
  const matPipeAlt = makeMat('mat_conduit_pipe_alt', 'secondary_trim', {
    color: pal.pipeAlt, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
    weathering: wPreset, aoYRange: [0, L.bundleH]
  });
  const matIron = makeMat('mat_conduit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    weathering: wPreset, aoYRange: [0, L.bundleH]
  });
  const matBrass = makeMat('mat_conduit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_conduit_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', aoYRange: [0, L.bundleH]
  });
  const matWireRed = makeMat('mat_wire_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.62, metalness: 0.04 });
  const matWireBlue = makeMat('mat_wire_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.62, metalness: 0.04 });
  const matWireGreen = makeMat('mat_wire_green', 'cloth_accent', { color: '#3B8C5A', roughness: 0.62, metalness: 0.04 });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.55, depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.25,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_industrial;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_conduit_enamel) matByName.mat_conduit_enamel.color.set(p.enamel);
    if (matByName.mat_conduit_pipe) matByName.mat_conduit_pipe.color.set(p.pipe);
    if (matByName.mat_conduit_pipe_alt) matByName.mat_conduit_pipe_alt.color.set(p.pipeAlt);
    if (matByName.mat_conduit_iron) matByName.mat_conduit_iron.color.set(p.iron);
    if (matByName.mat_conduit_brass) matByName.mat_conduit_brass.color.set(p.brass);
    if (matByName.mat_conduit_rubber) matByName.mat_conduit_rubber.color.set(p.rubber);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.25);
      setNightEmissive(matByName.mat_status_led, lHex, 1.55);
    }
  });

  // 1. Floor-Resting 2.000m Unistrut Plinth & Rear Carrier Channels (flat X mating faces)
  const baseRailGeo = makeRoundedBox(L.spanW, L.baseH, L.baseD, 0.010, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  const baseRail = markNamedPart(makeMesh('unistrut_base_plinth', baseRailGeo, matRubber));
  baseRail.position.set(0, L.baseH * 0.5, -0.02);
  animGroup.add(baseRail);
  baseRailGeo.dispose();

  const carrierRailGeo = makeRoundedBox(L.spanW, L.railH, L.railD, 0.008, {
    segments: 1, smoothness: smooth, flatAxes: ['x']
  });
  for (const [rIdx, ry] of [[1, L.baseH + 0.075], [2, L.bundleH - 0.065]]) {
    const rail = markNamedPart(makeMesh(`unistrut_rear_rail_${rIdx}`, carrierRailGeo, matIron));
    rail.position.set(0, ry, L.railZ);
    animGroup.add(rail);
  }
  carrierRailGeo.dispose();

  // 2. Vertical Unistrut Stanchions, Gusset Feet & Rear Anchor Plates
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, L.bundleH - L.baseH * 0.6, L.stanchionD, 0.009, {
    segments: 1, smoothness: smooth
  }));
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.022, 0.20, 0.006, { segments: 1, smoothness: smooth }));
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.018, 6);
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.018, 0.005, { segments: 1, smoothness: smooth }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'r' : 'l';
    const sx = sgn * L.stanchionX;

    const st = markNamedPart(makeMesh(`stanchion_${tag}`, stanchionGeo, matIron));
    st.position.set(sx, L.baseH * 0.6 + (L.bundleH - L.baseH * 0.6) * 0.5, L.stanchionZ);
    animGroup.add(st);

    const fp = makeMesh(`stanchion_foot_${tag}`, footPlateGeo, matEnamel);
    fp.position.set(sx, L.baseH + 0.006, -0.02);
    animGroup.add(fp);

    for (const bx of [-0.048, 0.048]) {
      for (const bz of [-0.068, 0.068]) {
        const bolt = makeMesh(`foot_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(sx + bx, L.baseH + 0.021, -0.02 + bz);
        animGroup.add(bolt);
      }
    }

    const backPlate = makeMesh(`rear_anchor_plate_${tag}`, rearPlateGeo, matEnamel);
    backPlate.position.set(sx, L.bundleH * 0.5, L.railZ - L.railD * 0.5 - 0.006);
    animGroup.add(backPlate);

    makeStrutBetween(
      `stanchion_gusset_${tag}`,
      [sx, L.baseH + 0.012, 0.055],
      [sx, L.baseH + 0.17, L.stanchionZ + 0.022],
      0.013, matIron, { embed: 0.014, radialSeg: 8, parent: animGroup }
    );
  }
  stanchionGeo.dispose();
  footPlateGeo.dispose();
  boltGeo.dispose();
  rearPlateGeo.dispose();

  // 3. Horizontal 2.000m Conduit Runs, Threaded Couplings & U-Bolt Saddle Clamps
  const yMin = L.baseH + 0.11;
  const yMax = L.bundleH - 0.085;
  const pipeSpecs = [];
  for (let i = 0; i < L.conduitCount; i++) {
    const t = L.conduitCount > 1 ? i / (L.conduitCount - 1) : 0.5;
    const py = yMin + (yMax - yMin) * t;
    const isMain = i === Math.floor(L.conduitCount * 0.5);
    const rPipe = isMain ? L.rMainPipe : (i % 2 === 0 ? L.rSubPipe : L.rSmallPipe);
    const pMat = isMain ? matPipe : (i % 2 === 0 ? matPipeAlt : matPipe);
    pipeSpecs.push({ idx: i + 1, y: py, r: rPipe, isMain, mat: pMat });
  }

  for (const ps of pipeSpecs) {
    const pipeGeo = makeLatheProfile(
      [[0, -1.0], [ps.r, -1.0], [ps.r, 1.0], [0, 1.0]],
      14
    );
    const pipeMesh = markNamedPart(makeMesh(`conduit_pipe_${ps.idx}`, pipeGeo, ps.mat));
    pipeMesh.rotation.z = -Math.PI * 0.5;
    pipeMesh.position.set(0, ps.y, L.pipeZ);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const coupR = ps.r + 0.009;
    const coupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.042], [ps.r + 0.002, -0.042], [coupR, -0.032],
      [coupR, -0.008], [coupR + 0.004, 0], [coupR, 0.008],
      [coupR, 0.032], [ps.r + 0.002, 0.042], [0, 0.042]
    ], 12));
    for (const sgn of [-1, 1]) {
      const coup = makeMesh(`conduit_coupling_${ps.idx}_${sgn > 0 ? 'r' : 'l'}`, coupGeo, matBrass);
      coup.rotation.z = -Math.PI * 0.5;
      coup.position.set(sgn * 0.44, ps.y, L.pipeZ);
      animGroup.add(coup);

      const clampW = 0.038;
      const clampH = ps.r * 2 + 0.022;
      const clampD = ps.r + 0.056;
      const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(clampW, clampH, clampD, 0.006, { segments: 1, smoothness: 2.6 }));
      const clampMesh = makeMesh(`pipe_clamp_${ps.idx}_${sgn > 0 ? 'r' : 'l'}`, clampGeo, matIron);
      clampMesh.position.set(sgn * L.stanchionX, ps.y, L.pipeZ - 0.018);
      animGroup.add(clampMesh);
      clampGeo.dispose();
    }
    coupGeo.dispose();
  }

  // Rear braided flex bypass loop for back-3/4 silhouette interest
  const rearLoopPts = [
    [-0.56, yMin + 0.04, L.railZ - 0.028],
    [-0.28, yMin - 0.02, L.railZ - 0.072],
    [0.0, L.bundleH * 0.46, L.railZ - 0.088],
    [0.28, yMax - 0.04, L.railZ - 0.072],
    [0.56, yMax - 0.02, L.railZ - 0.028]
  ];
  const rearFlexGeo = makeTaperedTube(rearLoopPts, 0.016, 18, 8, { capEnds: true });
  const rearFlex = markNamedPart(makeMesh('rear_armored_flex_loop', rearFlexGeo, matRubber));
  animGroup.add(rearFlex);
  rearFlexGeo.dispose();

  // 4. Central NEMA-4X Hollow Junction Box, Side Brass Cable Glands & Internal Terminal Wiring
  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.030, L.boxD * 0.72, 0.012, { face: '+z' });
  const boxMesh = markNamedPart(makeMesh('nema_junction_box', boxGeo, matEnamel));
  boxMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  boxMesh.userData.aoOccluder = false;
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [L.rGland * 0.72, -0.028], [L.rGland, -0.012],
    [L.rGland, 0.012], [L.rGland * 0.80, 0.028], [0, 0.028]
  ], 10));
  for (const sgn of [-1, 1]) {
    for (const [gIdx, gyOff] of [[1, -0.09], [2, 0.09]]) {
      const gland = makeMesh(`box_cable_gland_${sgn > 0 ? 'r' : 'l'}_${gIdx}`, glandGeo, matBrass);
      gland.rotation.z = -Math.PI * 0.5;
      gland.position.set(sgn * (L.boxW * 0.5 + 0.012), L.boxCenterY + gyOff, L.pipeZ + 0.022);
      animGroup.add(gland);
    }
  }
  glandGeo.dispose();

  // Interior DIN rail, 3 terminal blocks & color-coded jumper wires
  const innerBackZ = L.boxCenterZ - L.boxD * 0.5 + L.boxD * 0.28;
  const dinRailGeo = makeRoundedBox(L.boxW * 0.74, 0.044, 0.018, 0.004, { segments: 1, smoothness: 2.6 });
  const dinRail = makeMesh('interior_din_rail', dinRailGeo, matPipe);
  dinRail.position.set(0, L.boxCenterY, innerBackZ + 0.012);
  animGroup.add(dinRail);
  dinRailGeo.dispose();

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.095, 0.044, 0.006, { segments: 1, smoothness: 2.6 }));
  const screwGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.012, 6);
  const wireMats = [matWireRed, matWireBlue, matWireGreen];
  for (let bi = 0; bi < 3; bi++) {
    const bx = (bi - 1) * 0.092;
    const tb = makeMesh(`terminal_block_${bi + 1}`, blockGeo, matRubber);
    tb.position.set(bx, L.boxCenterY, innerBackZ + 0.036);
    animGroup.add(tb);

    for (const sy of [-0.026, 0.026]) {
      const sc = makeMesh(`terminal_screw_${bi + 1}_${sy > 0 ? 't' : 'b'}`, screwGeo, matBrass);
      sc.rotation.x = Math.PI * 0.5;
      sc.position.set(bx, L.boxCenterY + sy, innerBackZ + 0.060);
      animGroup.add(sc);
    }

    const wPts = [
      [-L.boxW * 0.38, L.boxCenterY + (bi - 1) * 0.065, innerBackZ + 0.028],
      [bx - 0.025, L.boxCenterY + 0.095 - bi * 0.02, innerBackZ + 0.056],
      [bx, L.boxCenterY + 0.028, innerBackZ + 0.054]
    ];
    const wGeo = makeTaperedTube(wPts, 0.007, 10, 6, { capEnds: true });
    const wMesh = makeMesh(`interior_wire_${bi + 1}`, wGeo, wireMats[bi]);
    animGroup.add(wMesh);
    wGeo.dispose();
  }
  blockGeo.dispose();
  screwGeo.dispose();

  // 5. Hinged Junction Box Inspection Door (Zeroed Rest Pose via makeOffsetGroup)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.boxW * 0.5 + 0.014, L.boxCenterY, boxFrontZ + 0.004
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', {
    rot: [0, -openAmount * 1.75, 0]
  });

  const doorLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, L.doorThick, 0.010, {
    segments: 2, smoothness: smooth
  }));
  const doorLeaf = markNamedPart(makeMesh('junction_door_leaf', doorLeafGeo, matEnamel));
  doorLeaf.position.set(doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorLeaf);
  doorLeafGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.048, 8);
  for (const [hi, hy] of [[1, -doorH * 0.30], [2, doorH * 0.30]]) {
    const hk = makeMesh(`door_hinge_knuckle_${hi}`, hingeKnuckleGeo, matIron);
    hk.position.set(0.004, hy, L.doorThick * 0.5);
    doorOffset.add(hk);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.046, 0.022, 0.006, { segments: 1, smoothness: 2.8 }));
  for (const [li, ly] of [[1, -doorH * 0.24], [2, doorH * 0.24]]) {
    const latch = makeMesh(`door_cam_latch_${li}`, latchGeo, matBrass);
    latch.position.set(doorW - 0.034, ly, L.doorThick + 0.008);
    doorOffset.add(latch);
  }
  latchGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.018, 0.021, 0.014, 10);
  const ledLensGeo = new THREE.SphereGeometry(0.013, 10, 8);
  for (const [si, sxOff] of [[1, -0.055], [2, 0.055]]) {
    const bezel = makeMesh(`door_led_bezel_${si}`, ledBezelGeo, matIron);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(doorW * 0.5 + sxOff, -doorH * 0.28, L.doorThick + 0.005);
    doorOffset.add(bezel);

    const lens = makeMesh(`door_led_lens_${si}`, ledLensGeo, matLed, false);
    lens.position.set(doorW * 0.5 + sxOff, -doorH * 0.28, L.doorThick + 0.010);
    doorOffset.add(lens);
  }
  ledBezelGeo.dispose();
  ledLensGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_conduit_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2229';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 32, w - 40);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('480V · 3-PHASE', w * 0.5, h * 0.68, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });

  mountSurfaceDecal('junction_hazard_decal', doorLeaf, matHazardDecal, [doorW * 0.64, doorH * 0.30], {
    face: '+z',
    offsetUV: [0, doorH * 0.16],
    surfaceOffset: 0.0045,
    parent: doorOffset
  });

  // 6. Optional Top Industrial Status Beacon & Armored Whip
  if (hasStatusBeacon) {
    const beaconX = 0.09;
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.10, 0], [L.rBeacon * 1.05, 0.024],
      [L.rBeacon * 0.85, 0.036], [L.rBeacon * 0.85, 0.052], [0, 0.052]
    ], 12));
    const beaconBase = markNamedPart(makeMesh('status_beacon_base', beaconBaseGeo, matIron));
    beaconBase.position.set(beaconX, boxTopY - 0.010, L.boxCenterZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCoreGeo = new THREE.CylinderGeometry(L.rBeacon * 0.56, L.rBeacon * 0.62, 0.068, 10);
    const beaconCore = markNamedPart(makeMesh('status_beacon_core', beaconCoreGeo, matLed, false));
    beaconCore.position.set(beaconX, boxTopY + 0.072, L.boxCenterZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.88, 0], [L.rBeacon * 0.86, 0.065],
      [L.rBeacon * 0.62, 0.098], [0, 0.108]
    ], 12);
    const beaconDome = makeMesh('status_beacon_dome', beaconDomeGeo, matGlass, false);
    beaconDome.position.set(beaconX, boxTopY + 0.038, L.boxCenterZ);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const whipPts = [
      [-0.10, boxTopY - 0.008, L.boxCenterZ],
      [-0.14, boxTopY + 0.11, L.boxCenterZ - 0.02],
      [-0.32, Math.min(L.bundleH - 0.02, boxTopY + 0.12), L.pipeZ],
      [-0.44, yMax, L.pipeZ]
    ];
    const whipGeo = makeTaperedTube(whipPts, 0.015, 16, 8, { capEnds: true });
    const whipMesh = markNamedPart(makeMesh('top_armored_whip', whipGeo, matRubber));
    animGroup.add(whipMesh);
    whipGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port'],
    provides: 'pipe_port'
  });
  addSocket('interior_socket', animGroup, [0, L.boxCenterY, L.boxCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, boxTopY, L.boxCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_conduit_bundle',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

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