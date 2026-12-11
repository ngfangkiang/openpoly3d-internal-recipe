// Asset: tactical_wire_coil | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m perimeter concertina wire coil barricade with steel X-frames, sandbags, hazard placard, and strobe beacon.

export const meta = {
  id: 'tactical_wire_coil',
  name: 'Tactical Wire Coil',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'perimeter_barrier', 'tactical_obstacle', 'customizable_colorway'],
  sceneTags: ['tactical', 'wire', 'coil', 'concertina', 'barricade', 'fence', 'modular', 'military', 'perimeter'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular grid mating anchor for chaining perimeter wire barriers',
    snap_right: 'Right 2.0m modular grid mating anchor for chaining perimeter wire barriers',
    top_beacon: 'Right-post top mount for tactical warning beacons or perimeter sensor pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_sand', 'urban_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.04
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasHazardSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopTier: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Perimeter Coil',
      values: { colorway: 'olive_drab', accentColor: '', coilRadius: 0.42, coilTurns: 7, hasHazardSign: true, hasTopTier: false, nightMode: false }
    },
    compact_min: {
      label: 'Low Urban Wire Strip',
      values: { colorway: 'urban_slate', accentColor: '', coilRadius: 0.34, coilTurns: 5, hasHazardSign: false, hasTopTier: false, nightMode: false }
    },
    grand_max: {
      label: 'Fortified Double-Tier Coil',
      values: { colorway: 'olive_drab', accentColor: '', coilRadius: 0.50, coilTurns: 9, hasHazardSign: true, hasTopTier: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Checkpoint Barricade',
      values: { colorway: 'urban_slate', accentColor: '#FF9E2C', coilRadius: 0.42, coilTurns: 7, hasHazardSign: true, hasTopTier: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Desert Stacked Barrier',
      values: { colorway: 'desert_sand', accentColor: '#FF3B6B', coilRadius: 0.46, coilTurns: 6, hasHazardSign: false, hasTopTier: true, nightMode: false }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'chainlink_security_fence',
    'tactical_sandbag_wall',
    'portable_floodlight_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_sand', 'urban_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilRadius = clamp(options.coilRadius, 0.34, 0.50, 0.42);
  const coilTurns = clampInt(options.coilTurns, 5, 9, 7);
  const hasHazardSign = options.hasHazardSign !== undefined ? Boolean(options.hasHazardSign) : true;
  const hasTopTier = options.hasTopTier !== undefined ? Boolean(options.hasTopTier) : false;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coilRadius, coilTurns, hasHazardSign, hasTopTier, nightMode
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
    olive_drab:  { frame: '#4C5B3C', concrete: '#7D838B', sandbag: '#9B8A68', wire: '#B8C4D0', hardware: '#3A414A', beacon: '#FF9E2C' },
    desert_sand: { frame: '#9C835E', concrete: '#A89A84', sandbag: '#C4AD82', wire: '#C0C6CC', hardware: '#463F38', beacon: '#FF3B6B' },
    urban_slate: { frame: '#4A5564', concrete: '#6E7580', sandbag: '#757B82', wire: '#B4C0CC', hardware: '#2E343C', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const curbH = 0.14;
  const curbD = 0.72;
  const rCoil = coilRadius;
  const rInnerCoil = rCoil * 0.77;
  const rUpperCoil = rCoil * 0.74;
  const rWire = 0.015;
  const rInnerWire = 0.011;
  const coilCenterY = curbH + rCoil * 0.94;
  const upperCoilY = coilCenterY + rCoil * 1.18;
  const frameTopY = hasTopTier ? upperCoilY + rUpperCoil * 0.56 : coilCenterY + rCoil * 0.76;
  const postTopY = frameTopY + 0.08;
  const barrierH = hasTopTier ? upperCoilY + rUpperCoil + 0.10 : postTopY + 0.14;

  const L = strictLayout({
    wallW: 2.0,
    coilHalfSpan: 0.94,
    curbH,
    curbD,
    rCoil,
    rInnerCoil,
    rUpperCoil,
    rWire,
    rInnerWire,
    coilCenterY,
    upperCoilY,
    frameTopY,
    postTopY,
    barrierH,
    coilTurns,
    frameHalfZ: curbD * 0.36
  });

  const matConcrete = makeMat('mat_curb_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matFrame = makeMat('mat_frame_steel', 'primary_surface', {
    color: pal.frame,
    roughness: 0.54,
    metalness: 0.24,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.barrierH]
  });
  const matSandbag = makeMat('mat_sandbag_canvas', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWire = makeMat('mat_wire_galvanized', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_hardware_dark', 'secondary_trim', {
    color: pal.hardware,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBeacon = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_curb_concrete) matByName.mat_curb_concrete.color.set(p.concrete);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.frame);
    if (matByName.mat_sandbag_canvas) matByName.mat_sandbag_canvas.color.set(p.sandbag);
    if (matByName.mat_wire_galvanized) matByName.mat_wire_galvanized.color.set(p.wire);
    if (matByName.mat_hardware_dark) matByName.mat_hardware_dark.color.set(p.hardware);
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.65);
    }
  });

  // 1. Exact 2.000m grid-locked concrete sleeper base with flat X mating faces
  const curbGeo = makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.016, {
    segments: 1, smoothness: 2.5, taper: 0.90, flatAxes: ['x']
  });
  const curbMesh = markNamedPart(makeMesh('barrier_base_rail', curbGeo, matConcrete));
  curbMesh.position.set(0, L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Flush longitudinal ground-anchor tie rails (exact 2.000m span, flat X ends)
  const tieRailGeo = makeRoundedBox(L.wallW, 0.036, 0.044, 0.008, { segments: 1, smoothness: 2.6, flatAxes: ['x'] });
  for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
    const rail = makeMesh(`tension_rail_${sideTag}`, tieRailGeo, matHardware);
    rail.position.set(0, L.curbH + 0.010, sz * (L.curbD * 0.36));
    animGroup.add(rail);
  }
  tieRailGeo.dispose();

  // Curb anchor bolts & reflective cat-eye studs (strictly inboard of |x| <= 0.92m)
  const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 6);
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.026, 0.022, 0.005, 1, 2.8));
  for (const [idx, bx] of [-0.88, -0.32, 0.32, 0.88].entries()) {
    const bolt = makeMesh(`curb_anchor_bolt_${idx + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.curbH + 0.028, (idx % 2 === 0 ? 1 : -1) * (L.curbD * 0.36));
    animGroup.add(bolt);

    const studF = makeMesh(`curb_reflector_${idx + 1}`, studGeo, matBeacon, false);
    studF.position.set(bx, L.curbH * 0.52, (idx % 2 === 0 ? 1 : -1) * (L.curbD * 0.5 + 0.004));
    animGroup.add(studF);
  }
  boltGeo.dispose();
  studGeo.dispose();

  // 2. Three heavy steel X-frame support cradles (x = -0.78, 0, +0.78)
  const frameXs = [-0.78, 0.0, 0.78];
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.026, 0.13, 0.006, 1, 2.8));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.11, 0.082, 0.009, 1, 2.8));
  const hubBoltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.098, 6);
  hubBoltGeo.rotateZ(Math.PI * 0.5);

  for (const [fi, fx] of frameXs.entries()) {
    const fTag = fi === 0 ? 'l' : fi === 1 ? 'c' : 'r';
    const xBaseY = L.curbH - 0.025;
    const xCrossY = L.curbH + L.rCoil * 0.62;
    const zSpanBot = L.frameHalfZ;
    const zSpanTop = L.frameHalfZ * 0.92;

    // Offset front-to-back and back-to-front legs along X by ±0.022m so crossing struts never Z-fight
    makeStrutBetween(
      `xframe_strut_a_${fTag}`,
      [fx - 0.022, xBaseY, zSpanBot],
      [fx - 0.022, L.frameTopY, -zSpanTop],
      [0.026, 0.024],
      matFrame,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `xframe_strut_b_${fTag}`,
      [fx + 0.022, xBaseY, -zSpanBot],
      [fx + 0.022, L.frameTopY, zSpanTop],
      [0.026, 0.024],
      matFrame,
      { embed: 0.015, radialSeg: 8, parent: animGroup }
    );

    for (const [si, sz] of [['f', 1], ['b', -1]]) {
      const fp = makeMesh(`xframe_foot_${fTag}_${si}`, footPlateGeo, matHardware);
      fp.position.set(fx, L.curbH + 0.010, sz * zSpanBot);
      animGroup.add(fp);
    }

    const gusset = markNamedPart(makeMesh(`xframe_gusset_${fTag}`, gussetGeo, matHardware));
    gusset.position.set(fx, xCrossY, 0);
    animGroup.add(gusset);

    const hBolt = makeMesh(`xframe_bolt_${fTag}`, hubBoltGeo, matWire);
    hBolt.position.set(fx, xCrossY, 0);
    animGroup.add(hBolt);
  }
  footPlateGeo.dispose();
  gussetGeo.dispose();
  hubBoltGeo.dispose();

  // Horizontal spine tension bar bridging all 3 X-frames
  const spineBar = markNamedPart(makeStrutBetween(
    'spine_tension_bar',
    [-0.82, L.curbH + L.rCoil * 0.62, 0],
    [0.82, L.curbH + L.rCoil * 0.62, 0],
    0.022,
    matHardware,
    { embed: 0.02, radialSeg: 8, parent: animGroup }
  ));
  spineBar.userData.aoOccluder = true;

  // 3. Sculpted Helical Concertina Wire Coils + Stylized Razor-Barb Clips
  const razorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036, 0.020], [0, 0.008], [0.036, 0.020], [0.026, 0], [0.036, -0.020], [0, -0.008], [-0.036, -0.020], [-0.026, 0]],
    0.010, 0.0025, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 }
  ));

  const buildHelixPoints = (xStart, xEnd, centerY, radius, turns, phaseRad, samplesPerTurn) => {
    const pts = [];
    const totalSteps = turns * samplesPerTurn;
    for (let i = 0; i <= totalSteps; i++) {
      const t = i / totalSteps;
      const ang = t * turns * Math.PI * 2 + phaseRad;
      const x = xStart + (xEnd - xStart) * t;
      const y = centerY + Math.sin(ang) * radius;
      const z = Math.cos(ang) * radius * 0.88;
      pts.push([x, y, z]);
    }
    return pts;
  };

  // Primary outer concertina coil
  const mainPts = buildHelixPoints(-L.coilHalfSpan, L.coilHalfSpan, L.coilCenterY, L.rCoil, L.coilTurns, 0.25, 14);
  const mainCoilGeo = makeTaperedTube(mainPts, L.rWire, L.coilTurns * 14, 6, { profile: 'round', capEnds: true });
  const mainCoil = markNamedPart(makeMesh('concertina_coil_main', mainCoilGeo, matWire));
  animGroup.add(mainCoil);
  mainCoilGeo.dispose();

  // Counter-wound inner tension coil for dense tactical silhouette
  const innerPts = buildHelixPoints(-L.coilHalfSpan + 0.03, L.coilHalfSpan - 0.03, L.coilCenterY - 0.015, L.rInnerCoil, Math.max(4, L.coilTurns - 1), Math.PI * 0.85, 12);
  const innerCoilGeo = makeTaperedTube(innerPts, L.rInnerWire, Math.max(4, L.coilTurns - 1) * 12, 5, { profile: 'round', capEnds: true });
  const innerCoil = markNamedPart(makeMesh('concertina_coil_inner', innerCoilGeo, matHardware));
  animGroup.add(innerCoil);
  innerCoilGeo.dispose();

  // Place stylized razor-barb clips along outer coil crest & front arcs
  const barbCount = L.coilTurns * 2;
  for (let b = 0; b < barbCount; b++) {
    const t = (b + 0.5) / barbCount;
    const ang = t * L.coilTurns * Math.PI * 2 + 0.25;
    const bx = -L.coilHalfSpan + (L.coilHalfSpan * 2) * t;
    const by = L.coilCenterY + Math.sin(ang) * L.rCoil;
    const bz = Math.cos(ang) * L.rCoil * 0.88;
    const barb = makeMesh(`razor_barb_${b + 1}`, razorGeo, matWire);
    barb.position.set(bx, by, bz);
    barb.rotation.set(ang * 0.35, (b % 2 === 0 ? 0.35 : -0.35), ang);
    animGroup.add(barb);
  }

  // Optional upper stacked concertina tier + guy-wire tensioners
  if (hasTopTier) {
    const upperTurns = Math.max(4, L.coilTurns - 1);
    const upperPts = buildHelixPoints(-L.coilHalfSpan + 0.04, L.coilHalfSpan - 0.04, L.upperCoilY, L.rUpperCoil, upperTurns, 0.9, 12);
    const upperCoilGeo = makeTaperedTube(upperPts, L.rWire * 0.92, upperTurns * 12, 6, { profile: 'round', capEnds: true });
    const upperCoil = markNamedPart(makeMesh('concertina_coil_upper', upperCoilGeo, matWire));
    animGroup.add(upperCoil);
    upperCoilGeo.dispose();

    const upperBarbs = upperTurns;
    for (let ub = 0; ub < upperBarbs; ub++) {
      const t = (ub + 0.5) / upperBarbs;
      const ang = t * upperTurns * Math.PI * 2 + 0.9;
      const bx = -(L.coilHalfSpan - 0.04) + (L.coilHalfSpan - 0.04) * 2 * t;
      const by = L.upperCoilY + Math.sin(ang) * L.rUpperCoil;
      const bz = Math.cos(ang) * L.rUpperCoil * 0.88;
      const barb = makeMesh(`razor_barb_upper_${ub + 1}`, razorGeo, matWire);
      barb.position.set(bx, by, bz);
      barb.rotation.set(ang * 0.4, 0.25, ang);
      animGroup.add(barb);
    }

    // Upper horizontal tie-wire linking X-frame tops
    makeStrutBetween(
      'upper_tension_wire_f',
      [-0.78, L.frameTopY - 0.04, L.frameHalfZ * 0.86],
      [0.78, L.frameTopY - 0.04, L.frameHalfZ * 0.86],
      0.011,
      matHardware,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'upper_tension_wire_b',
      [-0.78, L.frameTopY - 0.04, -L.frameHalfZ * 0.86],
      [0.78, L.frameTopY - 0.04, -L.frameHalfZ * 0.86],
      0.011,
      matHardware,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
  }
  razorGeo.dispose();

  // 4. Stylized Tactical Sandbag Counterweights (front & back ledges for 4-view richness)
  const sandbagLayout = [
    [-0.44, L.curbH + 0.052,  L.curbD * 0.24,  0.08],
    [ 0.46, L.curbH + 0.052,  L.curbD * 0.23, -0.07],
    [-0.42, L.curbH + 0.052, -L.curbD * 0.24, -0.09],
    [ 0.40, L.curbH + 0.052, -L.curbD * 0.23,  0.06]
  ];
  const tieCordGeo = new THREE.TorusGeometry(0.052, 0.008, 6, 10);
  tieCordGeo.rotateY(Math.PI * 0.5);

  for (let si = 0; si < sandbagLayout.length; si++) {
    const [sx, sy, sz, baseYaw] = sandbagLayout[si];
    const bagGeo = makeSmoothBlob(0.15, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.48, scaleY: 0.44, scaleZ: 0.84, seed: 11 + si * 7
    });
    const bag = markNamedPart(makeMesh(`sandbag_${si + 1}`, bagGeo, matSandbag));
    const microYaw = baseYaw + (rand() - 0.5) * 0.08;
    bag.position.set(sx, sy, sz);
    bag.rotation.set(0, microYaw, 0);
    animGroup.add(bag);
    bagGeo.dispose();

    const tie = makeMesh(`sandbag_tie_${si + 1}`, tieCordGeo, matHardware);
    tie.position.set(sx + 0.16 * Math.cos(microYaw), sy + 0.005, sz - 0.16 * Math.sin(microYaw));
    tie.rotation.y = microYaw;
    animGroup.add(tie);
  }
  tieCordGeo.dispose();

  // 5. Optional Asymmetric Front Hazard Sign + Right-Post Tactical Strobe Beacon
  if (hasHazardSign) {
    const signGroup = makeGroup('hazard_sign_assembly');
    const signX = -0.34;
    const signY = L.curbH + L.rCoil * 0.84;
    const signZ = L.rCoil * 0.90 + 0.035;
    signGroup.position.set(signX, signY, signZ);
    signGroup.rotation.set(-0.14, 0.04, 0);
    animGroup.add(signGroup);

    const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.25, 0.024, 0.008, 1, 2.8));
    const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signPlateGeo, matHardware));
    signGroup.add(signPlate);
    signPlateGeo.dispose();

    // Rear reinforcement rib so back_34 looks engineered
    const rearRibGeo = makeRoundedBox(0.34, 0.045, 0.018, 0.005, 1, 2.6);
    const rearRib = makeMesh('hazard_sign_rear_rib', rearRibGeo, matFrame);
    rearRib.position.set(0, 0, -0.018);
    signGroup.add(rearRib);
    rearRibGeo.dispose();

    // Twin U-clamp struts anchoring sign cleanly back into the horizontal spine bar
    for (const [ci, cx] of [[-0.14, 'l'], [0.14, 'r']].map(([v, t]) => [t, v])) {
      makeStrutBetween(
        `hazard_sign_clamp_${ci}`,
        [signX + cx, signY, signZ - 0.01],
        [signX + cx, L.curbH + L.rCoil * 0.62, 0.0],
        0.014,
        matHardware,
        { embed: 0.02, radialSeg: 6, parent: animGroup }
      );
    }

    const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.fillRect(0, 0, w, h);

      // Bold black hazard chevron border top & bottom
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, 0, w, 30);
      ctx2d.fillRect(0, h - 30, w, 30);
      ctx2d.fillStyle = '#F2B83B';
      for (let x = -30; x < w + 30; x += 48) {
        ctx2d.beginPath();
        ctx2d.moveTo(x, 0);
        ctx2d.lineTo(x + 22, 0);
        ctx2d.lineTo(x + 6, 30);
        ctx2d.lineTo(x - 16, 30);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(x, h - 30);
        ctx2d.lineTo(x + 22, h - 30);
        ctx2d.lineTo(x + 6, h);
        ctx2d.lineTo(x - 16, h);
        ctx2d.closePath();
        ctx2d.fill();
      }

      // Warning triangle icon on left
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(96, 56);
      ctx2d.lineTo(148, 152);
      ctx2d.lineTo(44, 152);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(91, 86, 10, 34);
      ctx2d.fillRect(91, 128, 10, 12);

      // Crisp tactical typography with explicit maxWidth
      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', 174, 88, 310);
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('RAZOR WIRE ZONE', 176, 138, 310);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

    mountSurfaceDecal('hazard_sign_decal', signPlate, matHazardDecal, [0.40, 0.21], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: signGroup
    });

    // Right-hand post tactical strobe beacon (balances left-offset sign)
    const beaconX = 0.78;
    const beaconZ = L.frameHalfZ * 0.90;
    const beaconMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.068, 0.084, 0.010, 1, 2.8));
    const beaconMount = markNamedPart(makeMesh('beacon_housing', beaconMountGeo, matHardware));
    beaconMount.position.set(beaconX, L.frameTopY + 0.028, beaconZ);
    animGroup.add(beaconMount);
    beaconMountGeo.dispose();

    const beaconLensGeo = new THREE.CylinderGeometry(0.028, 0.032, 0.066, 10);
    const beaconLens = markNamedPart(makeMesh('beacon_lens', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, L.frameTopY + 0.092, beaconZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    const beaconCapGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.014, 10);
    const beaconCap = makeMesh('beacon_cap', beaconCapGeo, matHardware);
    beaconCap.position.set(beaconX, L.frameTopY + 0.128, beaconZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();
  }

  // 6. Standard 2.0m Modular Snap Sockets & Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_beacon', animGroup, [0.78, L.postTopY, L.frameHalfZ * 0.90], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wire_barrier',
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