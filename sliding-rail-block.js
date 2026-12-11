// Asset: sliding_rail_block | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (prismatic_slide)
// Features: Recessed twin-rail track bed, articulated sliding block carriage, shock bumpers, day/night status core

export const meta = {
  id: 'sliding_rail_block',
  name: 'Sliding Rail Block',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'pushable_block', 'customizable_colorway'],
  sceneTags: ['puzzle', 'rail', 'slider', 'block', 'mechanism', 'trigger', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the sliding block for stacking crates, pressure weights, or trigger beacons',
    slot_1: 'Right-side push bar mount for attaching handles, latches, or status indicators',
    interior_socket: 'Center of the recessed rail channel for floor triggers or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_amber',
      options: ['industrial_amber', 'arcane_slate', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.60,
      step: 0.20
    },
    hasSafetyBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slidePosition: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: 'Industrial Amber Rail Block',
      values: { colorway: 'industrial_amber', accentColor: '', railLength: 1.80, hasSafetyBumpers: true, slidePosition: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Slider',
      values: { colorway: 'arcane_slate', accentColor: '', railLength: 1.40, hasSafetyBumpers: false, slidePosition: -0.6, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Extended Heavy Track Block',
      values: { colorway: 'cyber_cobalt', accentColor: '', railLength: 2.60, hasSafetyBumpers: true, slidePosition: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Beacon Slider',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', railLength: 2.00, hasSafetyBumpers: true, slidePosition: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Arcane Track Block',
      values: { colorway: 'arcane_slate', accentColor: '#FF9E2C', railLength: 2.20, hasSafetyBumpers: false, slidePosition: -0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'heavy_wall_lever',
    'retractable_spike_trap',
    'magnetic_rail_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_amber', 'arcane_slate', 'cyber_cobalt'], 'industrial_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railLength = clamp(options.railLength, 1.40, 2.60, 1.80);
  const hasSafetyBumpers = options.hasSafetyBumpers !== undefined ? Boolean(options.hasSafetyBumpers) : true;
  const slidePosition = clamp(options.slidePosition, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, railLength, hasSafetyBumpers, slidePosition, nightMode, scale: scaleVal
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
    industrial_amber: { primary: '#D98A2B', trim: '#D4A24C', iron: '#3A414A', steel: '#B8C4D0', rubber: '#2B3038', glow: '#FF9E2C' },
    arcane_slate:     { primary: '#636E7B', trim: '#C69C53', iron: '#2F3540', steel: '#9BA6B5', rubber: '#262B33', glow: '#3FB950' },
    cyber_cobalt:     { primary: '#2F6FD6', trim: '#D4A24C', iron: '#2E3440', steel: '#C2CEDB', rubber: '#232830', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const railLen = railLength * S;
  const sleeperH = 0.056 * S;
  const sleeperD = 0.68 * S;
  const trackD = 0.56 * S;
  const channelH = 0.064 * S;
  const stopW = 0.14 * S;
  const stopH = 0.28 * S;
  const stopCenterX = railLen * 0.5 - stopW * 0.5 - 0.02 * S;
  const stopInnerX = stopCenterX - stopW * 0.5;
  const rRail = 0.024 * S;
  const railOffsetZ = 0.19 * S;
  const railCenterY = sleeperH + channelH + 0.052 * S;
  const bumperPadDepth = (hasSafetyBumpers ? 0.075 : 0.032) * S;

  const blockW = 0.64 * S;
  const blockH = 0.54 * S;
  const blockD = 0.58 * S;
  const carriageH = 0.075 * S;
  const carriageBaseY = railCenterY;
  const blockCenterLocalY = carriageH + blockH * 0.5 + 0.012 * S;
  const deckH = 0.055 * S;
  const blockTopY = carriageH + blockH + deckH + 0.012 * S;
  const maxSlide = Math.max(0.08 * S, stopInnerX - bumperPadDepth - blockW * 0.5 - 0.025 * S);
  const slideOffsetX = slidePosition * maxSlide;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, railLen, sleeperH, sleeperD, trackD, channelH,
    stopW, stopH, stopCenterX, stopInnerX, rRail, railOffsetZ, railCenterY,
    bumperPadDepth, blockW, blockH, blockD, carriageH, carriageBaseY,
    blockCenterLocalY, deckH, blockTopY, maxSlide, slideOffsetX, smooth
  });

  const matPrimary = makeMat('mat_block_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.56,
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_block_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_rail_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_status_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_primary) matByName.mat_block_primary.color.set(p.primary);
    if (matByName.mat_block_trim) matByName.mat_block_trim.color.set(p.trim);
    if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
    if (matByName.mat_rail_steel) matByName.mat_rail_steel.color.set(p.steel);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_status_glow) {
      matByName.mat_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_status_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_status_glow, gHex, 1.45);
    }
  });

  // ---- 1. Static Rail Bed & Foundation ----
  const railBedGroup = markNamedPart(makeGroup('rail_bed_assembly'));
  animGroup.add(railBedGroup);

  const sleeperCount = Math.max(4, Math.round(railLength / 0.42) + 1);
  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.sleeperH, L.sleeperD, 0.014 * S, 2, L.smooth));
  const boltGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
  ], 6);

  for (let i = 0; i < sleeperCount; i++) {
    const u = sleeperCount === 1 ? 0 : (i / (sleeperCount - 1)) * 2 - 1;
    const sx = u * (L.railLen * 0.5 - 0.09 * S);
    const sleeper = makeMesh(`rail_sleeper_${i + 1}`, sleeperGeo, matIron);
    sleeper.position.set(sx, L.sleeperH * 0.5, 0);
    railBedGroup.add(sleeper);

    if (i === 0 || i === sleeperCount - 1 || i === Math.floor(sleeperCount * 0.5)) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`sleeper_bolt_${i + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(sx, L.sleeperH - 0.004 * S, sz * (L.sleeperD * 0.5 - 0.042 * S));
        railBedGroup.add(bolt);
      }
    }
  }
  sleeperGeo.dispose();

  const channelLen = L.railLen - 0.06 * S;
  const channelGeo = makeRecessedPanel(channelLen, L.channelH, L.trackD, 0.055 * S, L.channelH * 0.65, 0.012 * S, { upAxis: '+y' });
  const channelMesh = markNamedPart(makeMesh('rail_track_channel', channelGeo, matIron));
  channelMesh.position.set(0, L.sleeperH + L.channelH * 0.5, 0);
  railBedGroup.add(channelMesh);
  channelGeo.dispose();

  // Central guide rack teeth inside the recessed channel
  const rackBarGeo = makeRoundedBox(L.stopInnerX * 1.92, 0.018 * S, 0.065 * S, 0.005 * S, 1, 2.8);
  const rackBar = makeMesh('rail_center_rack', rackBarGeo, matSteel);
  rackBar.position.set(0, L.sleeperH + L.channelH * 0.42, 0);
  railBedGroup.add(rackBar);
  rackBarGeo.dispose();

  // Twin horizontal precision guide rails
  const railSpan = L.stopCenterX * 2;
  const railRodGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, L.rRail * 2, L.rRail * 2, L.rRail * 0.85, 2, 2.2));
  for (const sz of [-1, 1]) {
    const railRod = markNamedPart(makeMesh(`guide_rail_${sz > 0 ? 'front' : 'rear'}`, railRodGeo, matSteel));
    railRod.position.set(0, L.railCenterY, sz * L.railOffsetZ);
    railBedGroup.add(railRod);
  }
  railRodGeo.dispose();

  // End bumper stop blocks
  const stopProfile = [
    [-L.stopW * 0.5, 0],
    [L.stopW * 0.5, 0],
    [L.stopW * 0.5, L.stopH],
    [-L.stopW * 0.12, L.stopH],
    [-L.stopW * 0.5, L.stopH * 0.58]
  ];
  const stopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stopProfile, L.trackD + 0.03 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const padGeo = makeRoundedBox(0.034 * S, L.stopH * 0.52, L.trackD * 0.72, 0.010 * S, 2, 2.4);
  const beaconCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.026 * S], [0.018 * S, 0.044 * S], [0, 0.048 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const stopMesh = markNamedPart(makeMesh(`bumper_stop_${sideTag}`, stopGeo, matIron));
    stopMesh.position.set(sx * L.stopCenterX, L.sleeperH + L.channelH - 0.012 * S, 0);
    if (sx > 0) stopMesh.rotation.y = Math.PI;
    railBedGroup.add(stopMesh);

    const padMesh = makeMesh(`bumper_pad_${sideTag}`, padGeo, matRubber);
    padMesh.position.set(sx * (L.stopInnerX - 0.012 * S), L.sleeperH + L.channelH + L.stopH * 0.52, 0);
    railBedGroup.add(padMesh);

    if (hasSafetyBumpers) {
      for (const sz of [-1, 1]) {
        const pOuter = [sx * (L.stopInnerX + 0.008 * S), L.railCenterY + 0.075 * S, sz * (L.railOffsetZ * 0.78)];
        const pInner = [sx * (L.stopInnerX - L.bumperPadDepth + 0.008 * S), L.railCenterY + 0.075 * S, sz * (L.railOffsetZ * 0.78)];
        const pistonRod = makeStrutBetween(`shock_piston_${sideTag}_${sz > 0 ? 'f' : 'b'}`, pOuter, pInner, [0.016 * S, 0.014 * S], matSteel, { embed: 0.010 * S, parent: railBedGroup });
        pistonRod.castShadow = true;
      }

      const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.stopH * 0.36, L.trackD * 0.84, 0.008 * S, 1, 2.6));
      const guardBar = makeMesh(`shock_guard_plate_${sideTag}`, guardGeo, matTrim);
      guardBar.position.set(sx * (L.stopInnerX - L.bumperPadDepth + 0.014 * S), L.railCenterY + 0.075 * S, 0);
      railBedGroup.add(guardBar);
      guardGeo.dispose();

      const beaconBaseGeo = makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.8);
      const beaconBase = makeMesh(`end_beacon_base_${sideTag}`, beaconBaseGeo, matTrim);
      beaconBase.position.set(sx * (L.stopCenterX + sx * 0.010 * S), L.sleeperH + L.channelH + L.stopH - 0.004 * S, 0);
      railBedGroup.add(beaconBase);
      beaconBaseGeo.dispose();

      const beacon = makeMesh(`end_beacon_glow_${sideTag}`, beaconCapGeo, matGlow, false);
      beacon.position.set(sx * (L.stopCenterX + sx * 0.010 * S), L.sleeperH + L.channelH + L.stopH + 0.004 * S, 0);
      railBedGroup.add(beacon);
    }
  }
  stopGeo.dispose();
  padGeo.dispose();
  beaconCapGeo.dispose();

  // ---- 2. Articulated Prismatic Slide Pivot & Offset ----
  const blockSlidePivot = markNamedPart(mountPivotAtLocal('block_slide_pivot', animGroup, [0, L.carriageBaseY, 0], {
    role: 'rail_slider',
    kind: 'prismatic_slide',
    rotationMode: 'linear',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: (slidePosition + 1) * 0.5
  }));

  const blockSlideOffset = makeOffsetGroup(blockSlidePivot, 'block_slide_offset', {
    rot: [0, 0, 0],
    pos: [L.slideOffsetX, 0, 0]
  });

  // Linear bearing carriage saddle & 4 rail guide shoes
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW * 0.94, L.carriageH, L.blockD * 0.88, 0.016 * S, 2, L.smooth));
  const saddleMesh = markNamedPart(makeMesh('carriage_saddle', saddleGeo, matIron));
  saddleMesh.position.set(0, L.carriageH * 0.5 + 0.010 * S, 0);
  blockSlideOffset.add(saddleMesh);
  saddleGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.rRail * 3.2, L.rRail * 3.4, 0.014 * S, 2, 2.3));
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rRail * 1.55, -0.014 * S], [L.rRail * 1.55, 0.014 * S], [0, 0.014 * S]
  ], 10);
  const shoeOffsetX = L.blockW * 0.34;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`guide_shoe_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matTrim);
      shoe.position.set(sx * shoeOffsetX, 0, sz * L.railOffsetZ);
      blockSlideOffset.add(shoe);

      const collar = makeMesh(`bearing_collar_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matSteel);
      collar.rotation.z = Math.PI * 0.5;
      collar.position.set(sx * (shoeOffsetX + 0.068 * S), 0, sz * L.railOffsetZ);
      blockSlideOffset.add(collar);
    }
  }
  shoeGeo.dispose();
  collarGeo.dispose();

  // ---- 3. Hero Sliding Block Body (Primary -> Secondary -> Tertiary) ----
  const blockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.036 * S, 2, L.smooth, 0.95));
  const blockBody = markNamedPart(makeMesh('sliding_block_body', blockBodyGeo, matPrimary));
  blockBody.position.set(0, L.blockCenterLocalY, 0);
  blockSlideOffset.add(blockBody);
  blockBodyGeo.dispose();

  // Top recessed stacking deck
  const topDeckGeo = makeRecessedPanel(L.blockW * 0.84, L.deckH, L.blockD * 0.84, 0.055 * S, L.deckH * 0.45, 0.010 * S, { upAxis: '+y' });
  const topDeck = markNamedPart(makeMesh('block_top_deck', topDeckGeo, matIron));
  topDeck.position.set(0, L.carriageH + L.blockH + L.deckH * 0.5 + 0.006 * S, 0);
  blockSlideOffset.add(topDeck);
  topDeckGeo.dispose();

  // 4 Chamfered Corner Armor Bumpers + Rivets
  const cornerW = 0.088 * S;
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, L.blockH * 0.92, cornerW, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`block_corner_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.blockW * 0.5 - cornerW * 0.34), L.blockCenterLocalY, sz * (L.blockD * 0.5 - cornerW * 0.34));
      blockSlideOffset.add(corner);

      const rivet = makeMesh(`block_rivet_${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      rivet.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      rivet.position.set(sx * (L.blockW * 0.5 - cornerW * 0.34), L.blockCenterLocalY + L.blockH * 0.34, sz * (L.blockD * 0.5 + 0.008 * S));
      blockSlideOffset.add(rivet);
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // Side Push-Handle Bars (-X and +X)
  const handleMountGeo = makeRoundedBox(0.036 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.6);
  const handleGripGeo = makeRoundedBox(0.032 * S, 0.036 * S, L.blockD * 0.44, 0.014 * S, 2, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const hMount = makeMesh(`push_bar_mount_${tag}_${sz > 0 ? 'f' : 'b'}`, handleMountGeo, matIron);
      hMount.position.set(sx * (L.blockW * 0.5 + 0.012 * S), L.blockCenterLocalY + 0.03 * S, sz * (L.blockD * 0.22));
      blockSlideOffset.add(hMount);
    }
    const grip = makeMesh(`push_bar_grip_${tag}`, handleGripGeo, matRubber);
    grip.position.set(sx * (L.blockW * 0.5 + 0.038 * S), L.blockCenterLocalY + 0.03 * S, 0);
    blockSlideOffset.add(grip);
  }
  handleMountGeo.dispose();
  handleGripGeo.dispose();

  // ---- 4. Central Energy/Status Core (`core_pivot`) on Front & Back ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', blockSlideOffset, [0, L.blockCenterLocalY + 0.075 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.072 * S], [0.088 * S, 0.072 * S], [0.105 * S, 0], [0.088 * S, -0.072 * S], [-0.088 * S, -0.072 * S], [-0.105 * S, 0]],
    0.026 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));

  for (const sz of [1, -1]) {
    const faceTag = sz > 0 ? 'front' : 'rear';
    const bezel = makeMesh(`core_bezel_${faceTag}`, bezelGeo, matIron);
    bezel.position.set(0, L.blockCenterLocalY + 0.075 * S, sz * (L.blockD * 0.5 + 0.004 * S));
    blockSlideOffset.add(bezel);

    const gem = makeMesh(`status_core_${faceTag}`, coreGemGeo, matGlow, false);
    gem.scale.set(1.18, 0.82, 0.55);
    gem.position.set(0, 0, sz * (L.blockD * 0.5 + 0.016 * S));
    corePivot.add(gem);
  }
  bezelGeo.dispose();
  coreGemGeo.dispose();

  // ---- 5. Asymmetric Mechanical Details (Side Latch Box + Rear Conduit Loop) ----
  const latchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.075 * S, 0.012 * S, 2, 2.5));
  const latchBox = makeMesh('side_limit_switch_box', latchBoxGeo, matIron);
  latchBox.position.set(L.blockW * 0.24, L.blockCenterLocalY + L.blockH * 0.24, -L.blockD * 0.5 - 0.026 * S);
  blockSlideOffset.add(latchBox);
  latchBoxGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [L.blockW * 0.24, L.blockCenterLocalY + L.blockH * 0.14, -L.blockD * 0.5 - 0.036 * S],
    [L.blockW * 0.28, L.blockCenterLocalY - 0.02 * S, -L.blockD * 0.5 - 0.068 * S],
    [L.blockW * 0.14, L.carriageH + 0.045 * S, -L.blockD * 0.5 - 0.052 * S],
    [0.02 * S, L.carriageH + 0.035 * S, -L.blockD * 0.42]
  ], 0.014 * S, 12, 8, { profile: 'round' });
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matRubber);
  blockSlideOffset.add(conduitMesh);
  conduitGeo.dispose();

  // ---- 6. Crisp Stencil Decals (Front, Back & Top) ----
  const matSlideStencil = makeCanvasDecal('mat_slide_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#F2B83B';
    // Left arrow
    ctx2d.beginPath();
    ctx2d.moveTo(26, h * 0.5);
    ctx2d.lineTo(58, h * 0.26);
    ctx2d.lineTo(58, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();

    // Right arrow
    ctx2d.beginPath();
    ctx2d.moveTo(w - 26, h * 0.5);
    ctx2d.lineTo(w - 58, h * 0.26);
    ctx2d.lineTo(w - 58, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SLIDE', w * 0.5, h * 0.52, w - 132);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });

  mountSurfaceDecal('block_front_stencil', blockBody, matSlideStencil, [L.blockW * 0.58, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.145 * S],
    surfaceOffset: 0.005 * S,
    parent: blockSlideOffset
  });
  mountSurfaceDecal('block_back_stencil', blockBody, matSlideStencil, [L.blockW * 0.58, 0.115 * S], {
    face: '-z',
    offsetUV: [0, -0.145 * S],
    surfaceOffset: 0.005 * S,
    parent: blockSlideOffset
  });

  const matTopPlateDecal = makeCanvasDecal('mat_top_load_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(32, 32); ctx2d.lineTo(w - 32, h - 32);
    ctx2d.moveTo(w - 32, 32); ctx2d.lineTo(32, h - 32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(w * 0.22, h * 0.36, w * 0.56, h * 0.28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAIL-01', w * 0.5, h * 0.5, w * 0.50);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.20 });

  mountSurfaceDecal('block_top_load_plate', topDeck, matTopPlateDecal, [L.blockW * 0.54, L.blockD * 0.54], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: L.deckH * 0.45,
    parent: blockSlideOffset
  });

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', blockSlideOffset, [0, L.blockTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', blockSlideOffset, [L.blockW * 0.5 + 0.055 * S, L.blockCenterLocalY + 0.03 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.sleeperH + L.channelH, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(railBedGroup, {
    name: 'col_rail_bed',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(blockSlideOffset, {
    name: 'col_sliding_block',
    type: 'box',
    parentNode: blockSlideOffset,
    layer: 'mechanism'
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