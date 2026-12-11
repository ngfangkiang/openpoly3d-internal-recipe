// Asset: yellow_monkey_bar_swing_pole | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Yellow A-frame playground monkey bar with overhead climbing rungs and articulated central swing pole
// Rig: hinge_mechanism (swing_pole_pivot) | PBR: powder-coated yellow steel, rubber grips, cast-iron clamps

export const meta = {
  id: 'yellow_monkey_bar_swing_pole',
  name: 'Yellow Monkey Bar Swing Pole',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'swingable_bar', 'climbable_frame', 'customizable_colorway'],
  sceneTags: ['playground', 'park', 'monkey_bar', 'swing', 'obstacle', 'yellow', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center grip anchor on the swinging yellow pole for characters or hanging props',
    interior_socket: 'Center floor landing zone beneath the monkey bar swing arc',
    top_stack: 'Top center of the overhead monkey bar frame for banners or rooftop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunshine_yellow',
      options: ['sunshine_yellow', 'safety_amber', 'pastel_lemon']
    },
    frameSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.70,
      max: 2.80,
      step: 0.10
    },
    rungCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasClimbingSideRungs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunshine Park Monkey Bar',
      values: { colorway: 'sunshine_yellow', frameSpan: 2.20, rungCount: 5, hasClimbingSideRungs: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mini Swing Frame',
      values: { colorway: 'pastel_lemon', frameSpan: 1.70, rungCount: 3, hasClimbingSideRungs: false, swingAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obstacle Course Span',
      values: { colorway: 'safety_amber', frameSpan: 2.80, rungCount: 7, hasClimbingSideRungs: true, swingAngle: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Twilight Park Active Swing',
      values: { colorway: 'sunshine_yellow', frameSpan: 2.30, rungCount: 5, hasClimbingSideRungs: true, swingAngle: -0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Span Trapeze Bar',
      values: { colorway: 'safety_amber', frameSpan: 2.60, rungCount: 6, hasClimbingSideRungs: false, swingAngle: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'playground_balance_beam',
    'colorful_spring_rider',
    'park_rubber_hopscotch_mat',
    'stylized_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunshine_yellow', 'safety_amber', 'pastel_lemon'], 'sunshine_yellow');
  const frameSpan = clamp(options.frameSpan, 1.70, 2.80, 2.20);
  const rungCount = clampInt(options.rungCount, 3, 7, 5);
  const hasClimbingSideRungs = options.hasClimbingSideRungs !== undefined ? Boolean(options.hasClimbingSideRungs) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, frameSpan, rungCount, hasClimbingSideRungs, swingAngle, nightMode, scale: scaleVal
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
    sunshine_yellow: {
      yellow: '#F6C62E',
      yellowAlt: '#E5A817',
      grip: '#2F6FD6',
      iron: '#3A414A',
      steel: '#B8C4D0',
      pad: '#4B5563',
      beacon: '#FF9E2C'
    },
    safety_amber: {
      yellow: '#F59E0B',
      yellowAlt: '#D97706',
      grip: '#262B33',
      iron: '#323842',
      steel: '#C4CDD6',
      pad: '#3F4752',
      beacon: '#00E5FF'
    },
    pastel_lemon: {
      yellow: '#FDE047',
      yellowAlt: '#EAB308',
      grip: '#C93B4B',
      iron: '#48505C',
      steel: '#CBD5E1',
      pad: '#525B68',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunshine_yellow;

  const S = scaleVal;
  const spanW = frameSpan * S;
  const halfSpan = spanW * 0.5;
  const frameH = 2.32 * S;
  const padH = 0.038 * S;
  const padW = 0.36 * S;
  const footSpreadZ = 0.96 * S;
  const halfFootZ = footSpreadZ * 0.5;
  const topRailSpreadZ = 0.38 * S;
  const halfTopZ = topRailSpreadZ * 0.5;
  const padD = footSpreadZ + 0.30 * S;
  const rLegBot = 0.044 * S;
  const rLegTop = 0.038 * S;
  const rTopRail = 0.040 * S;
  const rRung = 0.024 * S;
  const rSwingBar = 0.030 * S;
  const rBolt = 0.011 * S;
  const swingPivotY = frameH - 0.048 * S;
  const swingDropLen = 0.90 * S;
  const swingBarW = Math.min(0.74 * S, spanW * 0.42);
  const swingHangerHalfX = swingBarW * 0.40;
  const L = strictLayout({
    S, spanW, halfSpan, frameH, padH, padW, padD,
    footSpreadZ, halfFootZ, topRailSpreadZ, halfTopZ,
    rLegBot, rLegTop, rTopRail, rRung, rSwingBar, rBolt,
    swingPivotY, swingDropLen, swingBarW, swingHangerHalfX
  });

  const legZAtY = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.padH) / (L.frameH - L.padH)));
    return L.halfFootZ + t * (L.halfTopZ - L.halfFootZ);
  };

  const matYellow = makeMat('mat_yellow_coat', 'primary_surface', {
    color: pal.yellow,
    roughness: 0.36,
    metalness: 0.14,
    hdrMetalness: 0.28,
    clearcoat: 0.35,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matYellowAlt = makeMat('mat_yellow_accent', 'secondary_trim', {
    color: pal.yellowAlt,
    roughness: 0.40,
    metalness: 0.12,
    hdrMetalness: 0.24
  });
  const matGrip = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.80,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_rubber_pad', 'stone_mineral', {
    color: pal.pad,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: pal.beacon,
    roughness: 0.12,
    metalness: 0.12,
    emissive: pal.beacon,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.beacon,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.beacon,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunshine_yellow;
    if (matByName.mat_yellow_coat) matByName.mat_yellow_coat.color.set(p.yellow);
    if (matByName.mat_yellow_accent) matByName.mat_yellow_accent.color.set(p.yellowAlt);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.pad);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_glow, p.beacon, 0.16);
      setNightEmissive(matByName.mat_beacon_glow, p.beacon, 1.45);
    }
  });

  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.012 * S, 2, 2.4);
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rLegBot * 1.95, 0],
    [L.rLegBot * 1.95, 0.020 * S],
    [L.rLegBot * 1.38, 0.030 * S],
    [L.rLegBot * 1.24, 0.088 * S],
    [0, 0.088 * S]
  ], 14);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.115 * S, 0.018 * S, 2, 2.5));
  const endCapGeo = makeLatheProfile([
    [0, 0],
    [L.rTopRail * 1.18, 0],
    [L.rTopRail * 1.18, 0.024 * S],
    [L.rTopRail * 0.92, 0.048 * S],
    [L.rTopRail * 0.42, 0.062 * S],
    [0, 0.066 * S]
  ], 12);

  const towerNodes = { l: [], r: [] };

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const xPos = sx * L.halfSpan;

    const pad = markNamedPart(makeMesh(`base_pad_${sideTag}`, padGeo, matPad));
    pad.position.set(xPos, L.padH * 0.5, 0);
    animGroup.add(pad);
    towerNodes[sideTag].push(pad);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const zBot = sz * L.halfFootZ;
      const zTop = sz * L.halfTopZ;

      const flange = makeMesh(`anchor_flange_${sideTag}_${fbTag}`, flangeGeo, matIron);
      flange.position.set(xPos, L.padH - 0.004 * S, zBot);
      animGroup.add(flange);

      for (const [bi, bx, bz] of [[1, -0.056, -0.056], [2, 0.056, -0.056], [3, -0.056, 0.056], [4, 0.056, 0.056]]) {
        const bolt = makeMesh(`anchor_bolt_${sideTag}_${fbTag}_${bi}`, boltGeo, matSteel);
        bolt.position.set(xPos + bx * S, L.padH + 0.022 * S, zBot + bz * S);
        animGroup.add(bolt);
      }

      const legGeo = makeTaperedTube(
        [
          [xPos, L.padH + 0.012 * S, zBot],
          [xPos, L.padH + (L.frameH - L.padH) * 0.5, (zBot + zTop) * 0.5],
          [xPos, L.frameH + 0.010 * S, zTop]
        ],
        [L.rLegBot, (L.rLegBot + L.rLegTop) * 0.5, L.rLegTop],
        10,
        12
      );
      const legMesh = markNamedPart(makeMesh(`tower_leg_${sideTag}_${fbTag}`, legGeo, matYellow));
      animGroup.add(legMesh);
      towerNodes[sideTag].push(legMesh);
      legGeo.dispose();

      const collar = makeMesh(`top_collar_${sideTag}_${fbTag}`, topCollarGeo, matIron);
      collar.position.set(xPos, L.frameH, zTop);
      animGroup.add(collar);
    }

    const rungHeights = hasClimbingSideRungs
      ? [0.46 * S, 0.88 * S, 1.30 * S, 1.72 * S, 2.08 * S]
      : [0.58 * S, 2.04 * S];

    for (const [ri, ry] of rungHeights.entries()) {
      const zSpan = legZAtY(ry);
      const brace = makeStrutBetween(
        `side_rung_${sideTag}_${ri + 1}`,
        [xPos, ry, -zSpan],
        [xPos, ry, zSpan],
        L.rRung,
        matYellowAlt,
        { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
      );
      towerNodes[sideTag].push(brace);

      if (hasClimbingSideRungs && ri < 4) {
        const sleeveLen = Math.max(0.16 * S, zSpan * 0.85);
        const sleeveGeo = makeLatheProfile([
          [0, -sleeveLen * 0.5],
          [L.rRung * 1.24, -sleeveLen * 0.5],
          [L.rRung * 1.28, -sleeveLen * 0.35],
          [L.rRung * 1.28, sleeveLen * 0.35],
          [L.rRung * 1.24, sleeveLen * 0.5],
          [0, sleeveLen * 0.5]
        ], 12);
        const sleeve = makeMesh(`side_rung_grip_${sideTag}_${ri + 1}`, sleeveGeo, matGrip);
        sleeve.rotation.x = Math.PI * 0.5;
        sleeve.position.set(xPos, ry, 0);
        animGroup.add(sleeve);
        sleeveGeo.dispose();
      }
    }
  }

  const topBeamNodes = [];
  const railOverhang = 0.14 * S;
  for (const sz of [-1, 1]) {
    const fbTag = sz > 0 ? 'f' : 'b';
    const zRail = sz * L.halfTopZ;
    const railGeo = makeTaperedTube(
      [
        [-(L.halfSpan + railOverhang), L.frameH, zRail],
        [0, L.frameH, zRail],
        [L.halfSpan + railOverhang, L.frameH, zRail]
      ],
      L.rTopRail,
      12,
      12
    );
    const railMesh = markNamedPart(makeMesh(`top_rail_${fbTag}`, railGeo, matYellow));
    animGroup.add(railMesh);
    topBeamNodes.push(railMesh);
    railGeo.dispose();

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`top_rail_cap_${fbTag}_${sx < 0 ? 'l' : 'r'}`, endCapGeo, matIron);
      cap.position.set(sx * (L.halfSpan + railOverhang - 0.008 * S), L.frameH, zRail);
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      animGroup.add(cap);
    }
  }

  const rungMinX = -L.halfSpan + 0.24 * S;
  const rungMaxX = L.halfSpan - 0.24 * S;
  for (let i = 0; i < rungCount; i++) {
    const t = rungCount === 1 ? 0.5 : i / (rungCount - 1);
    const rx = rungMinX + t * (rungMaxX - rungMinX);
    const rung = makeStrutBetween(
      `overhead_rung_${i + 1}`,
      [rx, L.frameH, -L.halfTopZ],
      [rx, L.frameH, L.halfTopZ],
      L.rRung,
      matYellowAlt,
      { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
    );
    topBeamNodes.push(rung);
  }

  // Center reinforced bearing cross-beam supporting the articulated swing pole
  const bearingBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.swingBarW * 0.96, 0.072 * S, L.topRailSpreadZ + 0.06 * S, 0.016 * S, 2, 2.5));
  const bearingBeam = markNamedPart(makeMesh('swing_bearing_beam', bearingBeamGeo, matIron));
  bearingBeam.position.set(0, L.frameH + 0.008 * S, 0);
  animGroup.add(bearingBeam);
  topBeamNodes.push(bearingBeam);
  bearingBeamGeo.dispose();

  const swingAxle = makeStrutBetween(
    'swing_hinge_axle',
    [-L.swingHangerHalfX - 0.055 * S, L.swingPivotY, 0],
    [L.swingHangerHalfX + 0.055 * S, L.swingPivotY, 0],
    0.016 * S,
    matSteel,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );
  topBeamNodes.push(swingAxle);

  for (const sx of [-1, 1]) {
    const mountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.095 * S, 0.074 * S, 0.010 * S, 1, 2.6));
    const bracket = makeMesh(`swing_mount_bracket_${sx < 0 ? 'l' : 'r'}`, mountBracketGeo, matIron);
    bracket.position.set(sx * L.swingHangerHalfX, L.frameH - 0.022 * S, 0);
    animGroup.add(bracket);
    mountBracketGeo.dispose();
  }

  // Articulated Swing Pole Rig (Zeroed Rest Pose + Offset Sink)
  const swingPolePivot = markNamedPart(mountPivotAtLocal('swing_pole_pivot', animGroup, [0, L.swingPivotY, 0], {
    role: 'swing_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: (swingAngle + 1) * 0.5
  }));
  const swingOffset = makeOffsetGroup(swingPolePivot, 'swing_pole_offset', { rot: [swingAngle * 0.72, 0, 0] });

  const swingBarGeo = makeTaperedTube(
    [
      [-L.swingBarW * 0.5, -L.swingDropLen, 0],
      [0, -L.swingDropLen, 0],
      [L.swingBarW * 0.5, -L.swingDropLen, 0]
    ],
    L.rSwingBar,
    12,
    14
  );
  const swingBarMesh = markNamedPart(makeMesh('yellow_swing_pole', swingBarGeo, matYellow));
  swingOffset.add(swingBarMesh);
  swingBarGeo.dispose();

  const swingGripLen = L.swingBarW * 0.46;
  const swingGripGeo = makeLatheProfile([
    [0, -swingGripLen * 0.5],
    [L.rSwingBar * 1.24, -swingGripLen * 0.5],
    [L.rSwingBar * 1.32, -swingGripLen * 0.36],
    [L.rSwingBar * 1.26, 0],
    [L.rSwingBar * 1.32, swingGripLen * 0.36],
    [L.rSwingBar * 1.24, swingGripLen * 0.5],
    [0, swingGripLen * 0.5]
  ], 14);
  const swingGripMesh = markNamedPart(makeMesh('swing_pole_center_grip', swingGripGeo, matGrip));
  swingGripMesh.rotation.z = Math.PI * 0.5;
  swingGripMesh.position.set(0, -L.swingDropLen, 0);
  swingOffset.add(swingGripMesh);
  swingGripGeo.dispose();

  const swingCapGeo = makeLatheProfile([
    [0, 0],
    [L.rSwingBar * 1.36, 0],
    [L.rSwingBar * 1.42, 0.022 * S],
    [L.rSwingBar * 1.12, 0.044 * S],
    [L.rSwingBar * 0.48, 0.056 * S],
    [0, 0.060 * S]
  ], 12);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.068 * S, 0.056 * S, 0.010 * S, 1, 2.5));
  const linkRingGeo = new THREE.TorusGeometry(0.018 * S, 0.006 * S, 6, 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const hx = sx * L.swingHangerHalfX;

    const topClevis = makeMesh(`swing_clevis_top_${sideTag}`, clevisGeo, matSteel);
    topClevis.position.set(hx, -0.024 * S, 0);
    swingOffset.add(topClevis);

    const botClevis = makeMesh(`swing_clevis_bot_${sideTag}`, clevisGeo, matIron);
    botClevis.position.set(hx, -L.swingDropLen + 0.018 * S, 0);
    swingOffset.add(botClevis);

    makeStrutBetween(
      `swing_drop_rod_${sideTag}`,
      [hx, -0.042 * S, 0],
      [hx, -L.swingDropLen + 0.032 * S, 0],
      0.011 * S,
      matSteel,
      { embed: 0.014 * S, radialSeg: 8, parent: swingOffset }
    );

    const midRing = makeMesh(`swing_rod_collar_${sideTag}`, linkRingGeo, matYellowAlt);
    midRing.position.set(hx, -L.swingDropLen * 0.5, 0);
    midRing.rotation.x = Math.PI * 0.5;
    swingOffset.add(midRing);

    const endCap = makeMesh(`swing_pole_cap_${sideTag}`, swingCapGeo, matGrip);
    endCap.position.set(sx * (L.swingBarW * 0.5 - 0.006 * S), -L.swingDropLen, 0);
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    swingOffset.add(endCap);
  }
  swingCapGeo.dispose();
  clevisGeo.dispose();
  linkRingGeo.dispose();

  // Flanking gymnastic trapeze rings + side park safety sign when side ladder kit is enabled
  if (hasClimbingSideRungs) {
    const ringGeo = new THREE.TorusGeometry(0.088 * S, 0.016 * S, 10, 18);
    const ringOffsetX = Math.max(L.swingBarW * 0.5 + 0.24 * S, L.halfSpan * 0.62);
    const ringDropY = 0.52 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx < 0 ? 'l' : 'r';
      const rx = sx * ringOffsetX;
      makeStrutBetween(
        `gym_ring_strap_${sideTag}`,
        [rx, L.frameH, 0],
        [rx, L.frameH - ringDropY, 0],
        0.010 * S,
        matSteel,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      const ringMesh = markNamedPart(makeMesh(`gym_ring_${sideTag}`, ringGeo, matGrip));
      ringMesh.position.set(rx, L.frameH - ringDropY - 0.082 * S, 0);
      animGroup.add(ringMesh);
    }
    ringGeo.dispose();

    // Asymmetric playground safety sign mounted on right front leg
    const signY = 1.48 * S;
    const signZ = legZAtY(signY) + 0.068 * S;
    const signGroup = makeGroup('safety_sign_assembly');
    signGroup.position.set(L.halfSpan + 0.06 * S, signY, signZ);
    animGroup.add(signGroup);

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.024 * S, 0.008 * S, 1, 2.5));
    const signBoard = markNamedPart(makeMesh('park_safety_sign', signBoardGeo, matIron));
    signGroup.add(signBoard);
    signBoardGeo.dispose();

    makeStrutBetween(
      'safety_sign_mount',
      [L.halfSpan, signY, legZAtY(signY)],
      [L.halfSpan + 0.06 * S, signY, signZ - 0.006 * S],
      0.014 * S,
      matSteel,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const matSignDecal = makeCanvasDecal('mat_park_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F6C62E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#262B33';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#262B33';
      ctx2d.fillRect(16, 16, w - 32, 34);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLAY ZONE', w * 0.5, 34, w - 44);
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('MONKEY SWING', w * 0.5, 78, w - 44);
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('HOLD TIGHT · CLEAR ARC', w * 0.5, 108, w - 44);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });
    mountSurfaceDecal('park_safety_sign_decal', signBoard, matSignDecal, [0.25 * S, 0.135 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: signGroup
    });
  }

  // Asymmetric top-left solar park safety beacon (localized emissive <= 10% for nightMode)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0],
    [0.044 * S, 0.036 * S],
    [0.036 * S, 0.056 * S],
    [0, 0.056 * S]
  ], 12);
  const beaconBase = makeMesh('park_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(-L.halfSpan, L.frameH + 0.048 * S, L.halfTopZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.034 * S, 12, 10);
  const beaconLens = markNamedPart(makeMesh('park_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(-L.halfSpan, L.frameH + 0.112 * S, L.halfTopZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  padGeo.dispose();
  flangeGeo.dispose();
  boltGeo.dispose();
  topCollarGeo.dispose();
  endCapGeo.dispose();

  // Standard sockets
  addSocket('slot_1', swingOffset, [0, -L.swingDropLen, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.padH, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.frameH + L.rTopRail + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical colliders (4 primitives)
  addAutoCollider(towerNodes.l, {
    name: 'col_tower_l',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(towerNodes.r, {
    name: 'col_tower_r',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(topBeamNodes, {
    name: 'col_top_beam',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swingOffset, {
    name: 'col_swing_pole',
    type: 'box',
    parentNode: swingOffset,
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