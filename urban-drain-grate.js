// Asset: urban_drain_grate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Hinged cast-iron storm drain grate over hollow concrete catch basin, outlet pipe, sediment trap, and optional curb inlet header.
// Rig: hinge_mechanism (`lid_pivot` at upper-rear rim, -X upward opening capped at -82 deg for zero curb-header sweep clipping).

export const meta = {
  id: 'urban_drain_grate',
  name: 'Urban Drain Grate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'drain', 'grate', 'sewer', 'municipal', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside catch basin cavity for hidden loot, pipe valves, or rising steam VFX',
    top_stack: 'Top center of hinged grate for traffic cones, puddles, or small street props',
    slot_1: 'Right-rear collar mount for utility beacons, survey markers, or hazard cones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'galvanized_steel', 'weathered_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    slatCount: {
      type: 'integer',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasCurbHeader: {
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
      label: 'Municipal Curb Drain',
      values: { colorway: 'cast_iron', accentColor: '', grateWidth: 0.96, slatCount: 7, hasCurbHeader: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Flush Alley Grate',
      values: { colorway: 'galvanized_steel', accentColor: '', grateWidth: 0.72, slatCount: 5, hasCurbHeader: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Storm Basin Open',
      values: { colorway: 'weathered_bronze', accentColor: '', grateWidth: 1.24, slatCount: 9, hasCurbHeader: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Maintenance Access',
      values: { colorway: 'cast_iron', accentColor: '#FF9E2C', grateWidth: 1.00, slatCount: 7, hasCurbHeader: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Industrial Trench Grate',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', grateWidth: 1.12, slatCount: 8, hasCurbHeader: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'street_traffic_cone',
    'municipal_fire_hydrant',
    'cast_iron_manhole_cover',
    'roadwork_hazard_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'galvanized_steel', 'weathered_bronze'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 0.72, 1.24, 0.96);
  const slatCount = clampInt(options.slatCount, 5, 9, 7);
  const hasCurbHeader = options.hasCurbHeader !== undefined ? Boolean(options.hasCurbHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grateWidth, slatCount, hasCurbHeader, openAmount, nightMode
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
    cast_iron: {
      asphalt: '#2E333B',
      concrete: '#8A919B',
      iron: '#3A414A',
      trim: '#D4A24C',
      tray: '#6A7480',
      water: '#1F3B47',
      leaf: '#C4682E',
      glow: '#FF9E2C'
    },
    galvanized_steel: {
      asphalt: '#323740',
      concrete: '#9AA1AB',
      iron: '#7F8C99',
      trim: '#E0A82E',
      tray: '#95A2B0',
      water: '#244552',
      leaf: '#B57B35',
      glow: '#00E5FF'
    },
    weathered_bronze: {
      asphalt: '#302F2D',
      concrete: '#8F8A80',
      iron: '#59483B',
      trim: '#C99342',
      tray: '#6F685F',
      water: '#233D3B',
      leaf: '#B85428',
      glow: '#FFB833'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameWall = 0.082;
  const baseW = grateWidth;
  const baseD = 0.74;
  const baseH = 0.24;
  const apronH = 0.058;
  const basinBotY = 0.014;
  const rimTopY = basinBotY + baseH;
  const basinDepth = 0.175;
  const basinFloorY = rimTopY - basinDepth;
  const innerW = baseW - frameWall * 2;
  const innerD = baseD - frameWall * 2;
  const grateW = innerW + 0.036;
  const grateD = innerD + 0.036;
  const grateH = 0.034;
  const railW = 0.044;
  const lidHingeY = rimTopY + 0.008;
  const lidHingeZ = -grateD * 0.5;
  const curbD = 0.14;
  const curbH = 0.17;
  const curbFrontZ = lidHingeZ - 0.062;
  const curbCenterZ = curbFrontZ - curbD * 0.5;
  const smoothness = roleProfile.smoothness || 2.5;
  const L = strictLayout({
    frameWall, baseW, baseD, baseH, apronH, basinBotY, rimTopY, basinDepth, basinFloorY,
    innerW, innerD, grateW, grateD, grateH, railW, lidHingeY, lidHingeZ,
    curbD, curbH, curbFrontZ, curbCenterZ, smoothness, slatCount, hasCurbHeader
  });

  const matAsphalt = makeMat('mat_drain_asphalt', 'primary_surface', {
    color: pal.asphalt, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matConcrete = makeMat('mat_drain_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_drain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_drain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTray = makeMat('mat_drain_tray', 'metal_hardware', {
    color: pal.tray, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84, microTexture: true, microKind: 'panel_lines'
  });
  const matWater = makeMat('mat_drain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.16, surfaceFinish: 'glossy'
  });
  const matLeaf = makeMat('mat_drain_leaf', 'wood_natural', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_drain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drain_asphalt) matByName.mat_drain_asphalt.color.set(p.asphalt);
    if (matByName.mat_drain_concrete) matByName.mat_drain_concrete.color.set(p.concrete);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_drain_trim) matByName.mat_drain_trim.color.set(p.trim);
    if (matByName.mat_drain_tray) matByName.mat_drain_tray.color.set(p.tray);
    if (matByName.mat_drain_water) matByName.mat_drain_water.color.set(p.water);
    if (matByName.mat_drain_leaf) matByName.mat_drain_leaf.color.set(p.leaf);
    if (matByName.mat_drain_glow) {
      matByName.mat_drain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drain_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drain_glow, gHex, 1.45);
    }
  });

  const apronExtraBack = L.hasCurbHeader ? 0.16 : 0.0;
  const apronD = L.baseD + 0.16 + apronExtraBack;
  const apronZ = -apronExtraBack * 0.5;
  const apronGeo = makeRoundedBox(L.baseW + 0.16, L.apronH, apronD, 0.014, 2, L.smoothness, 0.96);
  const apronMesh = markNamedPart(makeMesh('drain_asphalt_apron', apronGeo, matAsphalt));
  apronMesh.position.set(0, L.apronH * 0.5, apronZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const basinGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.frameWall, L.basinDepth, 0.014, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('drain_basin_base', basinGeo, matConcrete));
  basinMesh.position.set(0, L.basinBotY + L.baseH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const ledgeThick = 0.022;
  const ledgeH = 0.024;
  const ledgeY = L.rimTopY - 0.016;
  const ledgeFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW + 0.028, ledgeH, ledgeThick, 0.005, 1, 2.8));
  for (const [tag, lz] of [['f', L.grateD * 0.5 + 0.004], ['b', -L.grateD * 0.5 - 0.004]]) {
    const ledge = makeMesh(`drain_seat_ledge_${tag}`, ledgeFBGeo, matIron);
    ledge.position.set(0, ledgeY, lz);
    animGroup.add(ledge);
  }
  ledgeFBGeo.dispose();

  const ledgeLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(ledgeThick, ledgeH, L.grateD - 0.016, 0.005, 1, 2.8));
  for (const [tag, lx] of [['l', -L.grateW * 0.5 - 0.004], ['r', L.grateW * 0.5 + 0.004]]) {
    const ledge = makeMesh(`drain_seat_ledge_${tag}`, ledgeLRGeo, matIron);
    ledge.position.set(lx, ledgeY, 0);
    animGroup.add(ledge);
  }
  ledgeLRGeo.dispose();

  const waterGeo = makeRoundedBox(L.innerW - 0.014, 0.018, L.innerD - 0.014, 0.004, 1, 2.6);
  const waterMesh = markNamedPart(makeMesh('drain_sump_water', waterGeo, matWater, false));
  waterMesh.position.set(0, L.basinFloorY + 0.010, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rPipe = 0.056;
  const pipeProfile = [
    [0, 0], [rPipe * 1.24, 0], [rPipe * 1.24, 0.018], [rPipe, 0.022],
    [rPipe, 0.072], [rPipe * 0.80, 0.072], [rPipe * 0.80, 0.016], [0, 0.016]
  ];
  const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile(pipeProfile, 14));
  const pipeMesh = markNamedPart(makeMesh('drain_outlet_pipe', pipeGeo, matTray));
  pipeMesh.rotation.z = -Math.PI * 0.5;
  pipeMesh.position.set(-L.innerW * 0.5 - 0.012, L.basinFloorY + 0.068, -0.04);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(rPipe * 0.74, rPipe * 0.74, 0.024, 12);
  const boreMesh = makeMesh('drain_pipe_bore', boreGeo, matAsphalt, false);
  boreMesh.rotation.z = Math.PI * 0.5;
  boreMesh.position.set(-L.innerW * 0.5 + 0.014, L.basinFloorY + 0.068, -0.04);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  const trayW = L.innerW * 0.52;
  const trayD = L.innerD * 0.62;
  const trayGeo = makeRecessedPanel(trayW, 0.044, trayD, 0.018, 0.030, 0.005, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('drain_sediment_tray', trayGeo, matTray));
  trayMesh.position.set(L.innerW * 0.18, L.basinFloorY + 0.036, 0.03);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const leafShape = [
    [0, 0.036], [0.022, 0.012], [0.016, -0.024], [0, -0.034], [-0.016, -0.024], [-0.022, 0.012]
  ];
  const leafGeo = makeBeveledExtrude(leafShape, 0.006, 0.002, { axis: 'y', cornerRadius: 0.004, bevelSegments: 1 });
  const leafCoords = [
    [L.innerW * 0.14, L.basinFloorY + 0.034, 0.01],
    [L.innerW * 0.24, L.basinFloorY + 0.035, 0.07],
    [L.innerW * 0.11, L.basinFloorY + 0.034, -0.05]
  ];
  for (const [idx, [lx, ly, lz]] of leafCoords.entries()) {
    const leaf = makeMesh(`drain_leaf_${idx + 1}`, leafGeo, matLeaf, false);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.018, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.2, scaleY: 0.62, scaleZ: 0.9, seed: 13 });
  const pebble = makeMesh('drain_sump_pebble', pebbleGeo, matConcrete, false);
  pebble.position.set(L.innerW * 0.21, L.basinFloorY + 0.035, -0.02);
  animGroup.add(pebble);
  pebbleGeo.dispose();

  const rBolt = 0.016;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.08, 0.018, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`drain_corner_bolt_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.042), L.rimTopY + 0.006, sz * (L.baseD * 0.5 - 0.042));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const hingeSpanX = L.grateW * 0.30;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.028, 0.044, 0.006, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.072, 8);
  for (const [side, hx] of [['l', -hingeSpanX], ['r', hingeSpanX]]) {
    const knuckle = makeMesh(`drain_hinge_base_${side}`, knuckleGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY - 0.008, L.lidHingeZ - 0.018);
    animGroup.add(knuckle);

    const pin = makeMesh(`drain_hinge_pin_${side}`, pinGeo, matTrim);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_drain_foundry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#30363E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORM DRAIN', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NO DUMPING · CITY DPW', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.25 });

  mountSurfaceDecal('drain_front_plaque', basinMesh, matFoundryDecal, [0.30, 0.095], {
    face: '+z',
    offsetUV: [0, 0.018],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  if (L.hasCurbHeader) {
    const curbBaseH = L.rimTopY + L.curbH - 0.014;
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.12, curbBaseH, L.curbD, 0.016, 2, L.smoothness, 0.97));
    const curbMesh = markNamedPart(makeMesh('drain_curb_header', curbGeo, matConcrete));
    curbMesh.position.set(0, 0.014 + curbBaseH * 0.5, L.curbCenterZ);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const throatW = L.innerW * 0.78;
    const throatH = 0.095;
    const throatGeo = makeRecessedPanel(throatW, throatH, 0.044, 0.014, 0.032, 0.005, { face: '+z' });
    const throatMesh = markNamedPart(makeMesh('drain_curb_throat', throatGeo, matIron));
    throatMesh.position.set(0, L.rimTopY + throatH * 0.5 + 0.008, L.curbFrontZ + 0.012);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    const trashPinGeo = new THREE.CylinderGeometry(0.007, 0.007, throatH - 0.016, 8);
    for (let i = 0; i < 3; i++) {
      const tx = ((i - 1) / 1.5) * (throatW * 0.36);
      const tPin = makeMesh(`drain_throat_pin_${i + 1}`, trashPinGeo, matTrim);
      tPin.position.set(tx, L.rimTopY + throatH * 0.5 + 0.008, L.curbFrontZ + 0.014);
      animGroup.add(tPin);
    }
    trashPinGeo.dispose();

    const reflectorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076, 0.022, 0.046, 0.005, 1, 2.8));
    const reflectorLensGeo = makeRoundedBox(0.056, 0.012, 0.014, 0.003, 1, 2.5);
    const curbTopY = 0.014 + curbBaseH;
    for (const [side, rx] of [['l', -L.baseW * 0.34], ['r', L.baseW * 0.34]]) {
      const housing = makeMesh(`drain_reflector_housing_${side}`, reflectorHousingGeo, matIron);
      housing.position.set(rx, curbTopY + 0.007, L.curbCenterZ + 0.012);
      animGroup.add(housing);

      const lens = makeMesh(`drain_reflector_lens_${side}`, reflectorLensGeo, matGlow, false);
      lens.position.set(rx, curbTopY + 0.008, L.curbCenterZ + 0.034);
      animGroup.add(lens);
    }
    reflectorHousingGeo.dispose();
    reflectorLensGeo.dispose();

    const valveCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.052, 0], [0.052, 0.014], [0.042, 0.022], [0.042, 0.032], [0, 0.032]
    ], 12));
    const valveCap = markNamedPart(makeMesh('drain_curb_valve_cap', valveCapGeo, matTrim));
    valveCap.position.set(L.baseW * 0.44, curbTopY - 0.004, L.curbCenterZ);
    animGroup.add(valveCap);
    valveCapGeo.dispose();

    mountSurfaceDecal('drain_curb_stencil', curbMesh, matFoundryDecal, [0.34, 0.082], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const grateY = 0.004;
  const fbRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.grateH, L.railW, 0.006, 1, 2.8));
  const rearRail = markNamedPart(makeMesh('drain_grate_rail_rear', fbRailGeo, matIron));
  rearRail.position.set(0, grateY, L.railW * 0.5);
  lidOffset.add(rearRail);

  const frontRail = markNamedPart(makeMesh('drain_grate_rail_front', fbRailGeo, matIron));
  frontRail.position.set(0, grateY, L.grateD - L.railW * 0.5);
  lidOffset.add(frontRail);
  fbRailGeo.dispose();

  const sideSpanD = L.grateD - L.railW * 2 + 0.004;
  const lrRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.grateH - 0.004, sideSpanD, 0.005, 1, 2.8));
  for (const [side, sx] of [['l', -L.grateW * 0.5 + L.railW * 0.5], ['r', L.grateW * 0.5 - L.railW * 0.5]]) {
    const sRail = makeMesh(`drain_grate_rail_${side}`, lrRailGeo, matIron);
    sRail.position.set(sx, grateY, L.grateD * 0.5);
    lidOffset.add(sRail);
  }
  lrRailGeo.dispose();

  const usableSpanX = L.grateW - L.railW * 2;
  const slatW = Math.min(0.032, (usableSpanX / (L.slatCount * 2 + 1)) * 1.08);
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.grateH - 0.006, sideSpanD, 0.004, 1, 2.8));
  for (let i = 0; i < L.slatCount; i++) {
    const u = (i + 1) / (L.slatCount + 1);
    const sx = -usableSpanX * 0.5 + u * usableSpanX;
    const slat = makeMesh(`drain_grate_slat_${i + 1}`, slatGeo, matIron);
    slat.position.set(sx, grateY - 0.001, L.grateD * 0.5);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const crossRibGeo = makeRoundedBox(usableSpanX + 0.012, L.grateH * 0.52, 0.020, 0.003, 1, 2.6);
  for (const [idx, frac] of [[1, 0.34], [2, 0.66]]) {
    const rib = makeMesh(`drain_grate_rib_${idx}`, crossRibGeo, matIron);
    rib.position.set(0, grateY - 0.007, L.grateD * frac);
    lidOffset.add(rib);
  }
  crossRibGeo.dispose();

  const leafHingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.022, 0.052, 0.005, 1, 2.6));
  for (const [side, hx] of [['l', -hingeSpanX], ['r', hingeSpanX]]) {
    const hLeaf = makeMesh(`drain_hinge_leaf_${side}`, leafHingeGeo, matTrim);
    hLeaf.position.set(hx, grateY + 0.002, 0.016);
    lidOffset.add(hLeaf);
  }
  leafHingeGeo.dispose();

  const pryLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.016, 0.038, 0.004, 1, 2.8));
  const pryLug = markNamedPart(makeMesh('drain_grate_pry_lug', pryLugGeo, matTrim));
  pryLug.position.set(0, grateY + 0.016, L.grateD - L.railW * 0.5);
  lidOffset.add(pryLug);
  pryLugGeo.dispose();

  const lockStudGeo = makeRoundedBox(0.038, 0.010, 0.014, 0.003, 1, 2.5);
  const lockStud = makeMesh('drain_grate_indicator', lockStudGeo, matGlow, false);
  lockStud.position.set(0, grateY + 0.024, L.grateD - L.railW * 0.5);
  lidOffset.add(lockStud);
  lockStudGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.045, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, grateY + L.grateH * 0.5, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.42, L.rimTopY, -L.baseD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_drain_basin',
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