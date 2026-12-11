// Asset: soccer_goal_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'soccer_goal_net',
  name: 'Soccer Goal Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['soccer', 'football', 'goal', 'net', 'sports', 'stadium', 'minigame', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Goal mouth center for ball impact VFX, goal triggers, or pickups',
    top_stack: 'Top center of crossbar or scoreboard for trophy/camera attachments',
    slot_1: 'Left goal-line training target or ball spawn anchor',
    slot_2: 'Right goal-line training target or ball spawn anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stadium_pro',
      options: ['stadium_pro', 'street_neon', 'championship_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    goalWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.80,
      max: 3.00,
      step: 0.10
    },
    hasTrainingTargets: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Stadium Pro Goal & Target Kit',
      values: { colorway: 'stadium_pro', accentColor: '', goalWidth: 2.40, hasTrainingTargets: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Pop-Up Goal',
      values: { colorway: 'street_neon', accentColor: '', goalWidth: 1.80, hasTrainingTargets: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Championship Arena Goal',
      values: { colorway: 'championship_gold', accentColor: '', goalWidth: 3.00, hasTrainingTargets: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Match Floodlit Goal',
      values: { colorway: 'street_neon', accentColor: '#00E5FF', goalWidth: 2.50, hasTrainingTargets: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tournament Frame',
      values: { colorway: 'championship_gold', accentColor: '#FF9E2C', goalWidth: 2.80, hasTrainingTargets: false, openAmount: 0.3, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'stadium_floodlight_tower',
    'soccer_penalty_ball',
    'sideline_team_bench',
    'electronic_match_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stadium_pro', 'street_neon', 'championship_gold'], 'stadium_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const goalWidth = clamp(options.goalWidth, 1.80, 3.00, 2.40);
  const hasTrainingTargets = options.hasTrainingTargets !== undefined ? Boolean(options.hasTrainingTargets) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, goalWidth, hasTrainingTargets, openAmount, nightMode, scale: scaleVal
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
    stadium_pro: {
      frame: '#EEF5FB',
      trim: '#2F6FD6',
      metal: '#B8C4D0',
      darkIron: '#2E333B',
      net: '#FFF6E5',
      netCord: '#C93B4B',
      turfPad: '#3B8C5A',
      target: '#C93B4B',
      glow: '#00E5FF'
    },
    street_neon: {
      frame: '#3A414A',
      trim: '#FF3B6B',
      metal: '#7A828E',
      darkIron: '#23272E',
      net: '#D8E6F2',
      netCord: '#00E5FF',
      turfPad: '#2E333B',
      target: '#FF9E2C',
      glow: '#00E5FF'
    },
    championship_gold: {
      frame: '#FFF6E5',
      trim: '#D4A24C',
      metal: '#D4A24C',
      darkIron: '#3A414A',
      net: '#FFF6E5',
      netCord: '#D4A24C',
      turfPad: '#2E6F40',
      target: '#2F6FD6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stadium_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = goalWidth * S;
  const halfW = spanW * 0.5;
  const goalH = 1.52 * S;
  const goalD = 1.08 * S;
  const topRunD = 0.42 * S;
  const frontZ = 0.36 * S;
  const rearZ = frontZ - goalD;
  const topRearZ = frontZ - topRunD;
  const rPost = 0.054 * S;
  const rStanchion = 0.034 * S;
  const rCord = 0.016 * S;
  const basePlateH = 0.036 * S;
  const sleeveH = 0.18 * S;
  const lidHingeY = 0.48 * S;
  const lidHingeZ = rearZ + 0.04 * S;
  const flapGateW = spanW * 0.56;
  const flapGateH = 0.42 * S;
  const rBall = 0.125 * S;
  const rTarget = 0.165 * S;

  const L = strictLayout({
    S,
    spanW,
    halfW,
    goalH,
    goalD,
    topRunD,
    frontZ,
    rearZ,
    topRearZ,
    rPost,
    rStanchion,
    rCord,
    basePlateH,
    sleeveH,
    lidHingeY,
    lidHingeZ,
    flapGateW,
    flapGateH,
    rBall,
    rTarget,
    hasTrainingTargets,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matFrame = makeMat('mat_goal_frame', 'primary_surface', {
    color: pal.frame,
    roughness: 0.32,
    metalness: 0.24,
    hdrMetalness: 0.42,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_goal_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.38,
    metalness: 0.18,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_goal_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matDarkIron = makeMat('mat_goal_dark_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.78
  });
  const matRubberPad = makeMat('mat_goal_rubber', 'stone_mineral', {
    color: pal.turfPad,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matNetMesh = makeMat('mat_goal_net', 'cloth_accent', {
    color: pal.net,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matNetCord = makeMat('mat_goal_cord', 'cloth_accent', {
    color: pal.netCord,
    roughness: 0.74,
    metalness: 0.04,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matTarget = makeMat('mat_goal_target', 'secondary_trim', {
    color: pal.target,
    roughness: 0.36,
    metalness: 0.16
  });
  const matBallLeather = makeMat('mat_goal_ball_leather', 'organic_skin', {
    color: '#FFF6E5',
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matEmissive = makeMat('mat_goal_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stadium_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_goal_frame) matByName.mat_goal_frame.color.set(p.frame);
    if (matByName.mat_goal_trim) matByName.mat_goal_trim.color.set(p.trim);
    if (matByName.mat_goal_metal) matByName.mat_goal_metal.color.set(p.metal);
    if (matByName.mat_goal_dark_iron) matByName.mat_goal_dark_iron.color.set(p.darkIron);
    if (matByName.mat_goal_rubber) matByName.mat_goal_rubber.color.set(p.turfPad);
    if (matByName.mat_goal_net) matByName.mat_goal_net.color.set(p.net);
    if (matByName.mat_goal_cord) matByName.mat_goal_cord.color.set(p.netCord);
    if (matByName.mat_goal_target) matByName.mat_goal_target.color.set(p.target);
    if (matByName.mat_goal_emissive) {
      matByName.mat_goal_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_goal_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_goal_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Front Goalposts, Crossbar, Sleeves & Ground Anchor Pads
  const postProfile = [
    [0, 0],
    [L.rPost, 0],
    [L.rPost, L.goalH - L.rPost * 0.5],
    [L.rPost * 0.88, L.goalH],
    [0, L.goalH]
  ];
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, 16));
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.55, L.sleeveH, L.rPost * 2.55, 0.016 * S, 2, L.smoothness));
  const frontPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basePlateH, 0.26 * S, 0.012 * S, 2, L.smoothness));
  const rearPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.basePlateH, 0.22 * S, 0.012 * S, 2, L.smoothness));
  const cornerCapGeo = makeSmoothBlob(L.rPost * 1.24, { wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 1.05, scaleY: 1.05, scaleZ: 1.05, seed: 11 });
  const stripeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.22, 0.085 * S, L.rPost * 2.22, 0.014 * S, 2, L.smoothness));

  for (const [sIdx, sx] of [[-1, -L.halfW], [1, L.halfW]]) {
    const sideTag = sIdx < 0 ? 'r' : 'l';

    const frontPad = markNamedPart(makeMesh(`goal_front_pad_${sideTag}`, frontPadGeo, matRubberPad));
    frontPad.position.set(sx, L.basePlateH * 0.5, L.frontZ);
    animGroup.add(frontPad);

    const rearPad = makeMesh(`goal_rear_pad_${sideTag}`, rearPadGeo, matRubberPad);
    rearPad.position.set(sx, L.basePlateH * 0.5, L.rearZ);
    animGroup.add(rearPad);

    const sleeve = makeMesh(`goal_post_sleeve_${sideTag}`, sleeveGeo, matTrim);
    sleeve.position.set(sx, L.basePlateH + L.sleeveH * 0.5 - 0.01 * S, L.frontZ);
    animGroup.add(sleeve);

    const post = markNamedPart(makeMesh(`goal_post_${sideTag}`, postGeo, matFrame));
    post.position.set(sx, L.basePlateH * 0.5, L.frontZ);
    animGroup.add(post);

    for (const [bIdx, by] of [[1, 0.48 * S], [2, 0.92 * S], [3, 1.28 * S]]) {
      const band = makeMesh(`goal_post_band_${sideTag}_${bIdx}`, stripeBandGeo, matTrim);
      band.position.set(sx, by, L.frontZ);
      animGroup.add(band);
    }

    const cornerElbow = markNamedPart(makeMesh(`goal_corner_joint_${sideTag}`, cornerCapGeo, matMetal));
    cornerElbow.position.set(sx, L.goalH, L.frontZ);
    animGroup.add(cornerElbow);

    // Side ground runner tube connecting front post base to rear base corner
    const sideBaseBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rStanchion * 2.1,
      L.rStanchion * 1.9,
      L.goalD + 0.04 * S,
      0.012 * S,
      2,
      L.smoothness
    ));
    const sideBaseBar = markNamedPart(makeMesh(`goal_side_base_bar_${sideTag}`, sideBaseBarGeo, matDarkIron));
    sideBaseBar.position.set(sx, L.basePlateH + L.rStanchion * 0.85, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(sideBaseBar);
    sideBaseBarGeo.dispose();

    // Curved rear tubular net stanchion bow
    const stanchionPts = [
      [sx, L.goalH - 0.02 * S, L.frontZ - 0.02 * S],
      [sx, L.goalH - 0.01 * S, L.topRearZ],
      [sx, L.goalH * 0.56, L.rearZ + 0.08 * S],
      [sx, L.basePlateH + 0.02 * S, L.rearZ]
    ];
    const stanchionGeo = makeTaperedTube(
      stanchionPts,
      [L.rStanchion, L.rStanchion * 0.96, L.rStanchion * 0.92, L.rStanchion],
      18,
      10,
      { profile: 'round', capEnds: true }
    );
    const stanchion = markNamedPart(makeMesh(`goal_rear_stanchion_${sideTag}`, stanchionGeo, matMetal));
    animGroup.add(stanchion);
    stanchionGeo.dispose();

    // Diagonal corner tension brace between front post and upper stanchion
    makeStrutBetween(
      `goal_upper_brace_${sideTag}`,
      [sx, L.goalH - 0.34 * S, L.frontZ],
      [sx, L.goalH - 0.03 * S, L.topRearZ + 0.04 * S],
      [0.022 * S, 0.022 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose();
  sleeveGeo.dispose();
  frontPadGeo.dispose();
  rearPadGeo.dispose();
  cornerCapGeo.dispose();
  stripeBandGeo.dispose();

  // Horizontal Top Crossbar & Rear Ground Crossbar
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.spanW + L.rPost * 0.8,
    L.rPost * 2.0,
    L.rPost * 2.0,
    L.rPost * 0.72,
    2,
    L.smoothness
  ));
  const crossbar = markNamedPart(makeMesh('goal_crossbar', crossbarGeo, matFrame));
  crossbar.position.set(0, L.goalH, L.frontZ);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  // Crossbar accent collars
  const crossCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.rPost * 2.24, L.rPost * 2.24, 0.015 * S, 2, L.smoothness));
  for (const [cIdx, cx] of [[1, -L.spanW * 0.28], [2, 0], [3, L.spanW * 0.28]]) {
    const collar = makeMesh(`goal_crossbar_collar_${cIdx}`, crossCollarGeo, matTrim);
    collar.position.set(cx, L.goalH, L.frontZ);
    animGroup.add(collar);
  }
  crossCollarGeo.dispose();

  // Upper rear net spreader bar & lower rear ground spreader bar
  const upperRearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.spanW + 0.02 * S,
    L.rStanchion * 1.85,
    L.rStanchion * 1.85,
    0.014 * S,
    2,
    L.smoothness
  ));
  const upperRearBar = markNamedPart(makeMesh('goal_upper_rear_spreader', upperRearBarGeo, matMetal));
  upperRearBar.position.set(0, L.goalH - 0.015 * S, L.topRearZ);
  animGroup.add(upperRearBar);
  upperRearBarGeo.dispose();

  const lowerRearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.spanW + 0.03 * S,
    L.rStanchion * 2.0,
    L.rStanchion * 2.1,
    0.014 * S,
    2,
    L.smoothness
  ));
  const lowerRearBar = markNamedPart(makeMesh('goal_lower_rear_spreader', lowerRearBarGeo, matDarkIron));
  lowerRearBar.position.set(0, L.basePlateH + L.rStanchion * 0.9, L.rearZ);
  animGroup.add(lowerRearBar);
  lowerRearBarGeo.dispose();

  // Goal-Line LED Accent Strip recessed along front ground turf strip
  const goalLinePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.spanW - 0.20 * S,
    0.018 * S,
    0.095 * S,
    0.006 * S,
    1,
    L.smoothness
  ));
  const goalLinePad = makeMesh('goal_line_turf_strip', goalLinePadGeo, matRubberPad);
  goalLinePad.position.set(0, 0.009 * S, L.frontZ);
  animGroup.add(goalLinePad);
  goalLinePadGeo.dispose();

  const goalLineLedGeo = makeRoundedBox(L.spanW - 0.32 * S, 0.012 * S, 0.032 * S, 0.004 * S, 1, 2.0);
  const goalLineLed = makeMesh('goal_line_led_strip', goalLineLedGeo, matEmissive, false);
  goalLineLed.position.set(0, 0.016 * S, L.frontZ + 0.018 * S);
  animGroup.add(goalLineLed);
  goalLineLedGeo.dispose();

  // 2. Sculpted 3D Volumetric Net Assembly (Roof Canopy, Sloped Back Net, Side Net Panels & 3D Lattice Chords)
  const netW = L.spanW - L.rPost * 0.9;
  const roofNetGeo = makeSubdividedSheet(netW, L.topRunD, 0.022 * S, {
    segX: 12,
    segY: 6,
    curveZ: -0.035 * S,
    pleatAmp: 0.008 * S,
    pleatCount: 8,
    centered: true
  });
  const roofNet = markNamedPart(makeMesh('goal_net_roof', roofNetGeo, matNetMesh));
  roofNet.rotation.x = -Math.PI * 0.5;
  roofNet.position.set(0, L.goalH - 0.022 * S, (L.frontZ + L.topRearZ) * 0.5);
  animGroup.add(roofNet);
  roofNetGeo.dispose();

  const backSlopeRunZ = L.topRearZ - L.rearZ;
  const backSlopeRiseY = L.goalH - L.lidHingeY;
  const backSlopeLen = Math.hypot(backSlopeRunZ, backSlopeRiseY);
  const backSlopeTiltX = Math.atan2(backSlopeRunZ, backSlopeRiseY);

  const backNetGeo = makeSubdividedSheet(netW, backSlopeLen, 0.024 * S, {
    segX: 14,
    segY: 10,
    curveZ: -0.055 * S,
    pleatAmp: 0.010 * S,
    pleatCount: 9,
    centered: true
  });
  const backNet = markNamedPart(makeMesh('goal_net_back_upper', backNetGeo, matNetMesh));
  backNet.rotation.x = -backSlopeTiltX;
  backNet.position.set(
    0,
    (L.goalH + L.lidHingeY) * 0.5 - 0.01 * S,
    (L.topRearZ + L.rearZ) * 0.5 + 0.015 * S
  );
  animGroup.add(backNet);
  backNetGeo.dispose();

  // Side Net Trapezoid Panels (Left & Right)
  const sideTrapPts = [
    [L.rearZ + 0.03 * S, L.basePlateH + 0.03 * S],
    [L.frontZ - 0.02 * S, L.basePlateH + 0.03 * S],
    [L.frontZ - 0.02 * S, L.goalH - 0.03 * S],
    [L.topRearZ + 0.02 * S, L.goalH - 0.03 * S]
  ];
  const sideNetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideTrapPts, 0.022 * S, 0.005 * S, {
    axis: 'x',
    cornerRadius: 0.018 * S,
    bevelSegments: 1
  }));
  for (const [sIdx, sx] of [[-1, -L.halfW + 0.028 * S], [1, L.halfW - 0.028 * S]]) {
    const sideTag = sIdx < 0 ? 'r' : 'l';
    const sideNet = markNamedPart(makeMesh(`goal_net_side_${sideTag}`, sideNetGeo, matNetMesh));
    sideNet.position.set(sx, 0, 0);
    animGroup.add(sideNet);
  }
  sideNetGeo.dispose();

  // 3D Braided Tension Cords & Interwoven Net Ribbing (Ensures Strong 4-View Readability)
  for (let i = 0; i < 5; i++) {
    const u = (i - 2) / 2.4;
    const ribX = u * netW;
    const ribPts = [
      [ribX, L.goalH - 0.01 * S, L.frontZ - 0.02 * S],
      [ribX, L.goalH - 0.035 * S, (L.frontZ + L.topRearZ) * 0.5],
      [ribX, L.goalH - 0.015 * S, L.topRearZ],
      [ribX, (L.goalH + L.lidHingeY) * 0.5 - 0.02 * S, (L.topRearZ + L.rearZ) * 0.5 - 0.03 * S],
      [ribX, L.lidHingeY, L.lidHingeZ]
    ];
    const ribGeo = makeTaperedTube(ribPts, L.rCord, 14, 6, { profile: 'round', capEnds: true });
    const ribMesh = makeMesh(`goal_net_rib_v_${i + 1}`, ribGeo, matNetCord);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  for (const [hIdx, frac] of [[1, 0.25], [2, 0.55], [3, 0.85]]) {
    const hy = L.lidHingeY + (L.goalH - L.lidHingeY) * frac;
    const hz = L.lidHingeZ + (L.topRearZ - L.lidHingeZ) * frac - Math.sin(frac * Math.PI) * 0.035 * S;
    const hCordPts = [
      [-L.halfW + 0.02 * S, hy, hz],
      [0, hy - 0.018 * S, hz - 0.025 * S],
      [L.halfW - 0.02 * S, hy, hz]
    ];
    const hCordGeo = makeTaperedTube(hCordPts, L.rCord * 0.9, 12, 6, { profile: 'round', capEnds: true });
    const hCordMesh = makeMesh(`goal_net_rib_h_${hIdx}`, hCordGeo, matNetCord);
    animGroup.add(hCordMesh);
    hCordGeo.dispose();
  }

  // 3. Articulated Rear Ball-Return Trapdoor Gate (`lid_pivot` -> `hinge_mechanism` Contract)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const gateFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.flapGateW,
    L.flapGateH,
    0.042 * S,
    0.042 * S,
    0.018 * S,
    0.008 * S,
    { upAxis: '-z' }
  ));
  const gateFrame = markNamedPart(makeMesh('goal_return_gate_frame', gateFrameGeo, matTrim));
  gateFrame.position.set(0, -L.flapGateH * 0.5, 0);
  lidOffset.add(gateFrame);
  gateFrameGeo.dispose();

  const gateBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.flapGateW * 0.72,
    0.048 * S,
    0.052 * S,
    0.012 * S,
    2,
    L.smoothness
  ));
  const gateBumper = makeMesh('goal_return_gate_bumper', gateBumperGeo, matEmissive, false);
  gateBumper.position.set(0, -L.flapGateH + 0.032 * S, -0.012 * S);
  lidOffset.add(gateBumper);
  gateBumperGeo.dispose();

  // Flanking lower rear net skirts around the center ball-return gate
  const sideSkirtW = (netW - L.flapGateW) * 0.5;
  const sideSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    sideSkirtW,
    L.flapGateH,
    0.026 * S,
    0.008 * S,
    1,
    L.smoothness
  ));
  for (const [kIdx, kx] of [[-1, -(L.flapGateW * 0.5 + sideSkirtW * 0.5)], [1, L.flapGateW * 0.5 + sideSkirtW * 0.5]]) {
    const skirt = makeMesh(`goal_rear_skirt_${kIdx < 0 ? 'r' : 'l'}`, sideSkirtGeo, matNetMesh);
    skirt.position.set(kx, L.basePlateH + L.flapGateH * 0.5, L.lidHingeZ);
    animGroup.add(skirt);
  }
  sideSkirtGeo.dispose();

  // 4. Overhead Scoreboard Header & 512px Match Display Decal
  const boardW = 0.78 * S;
  const boardH = 0.24 * S;
  const boardD = 0.095 * S;
  const boardY = L.goalH + L.rPost + boardH * 0.5 + 0.028 * S;

  for (const [mIdx, mx] of [[-1, -0.22 * S], [1, 0.22 * S]]) {
    makeStrutBetween(
      `goal_scoreboard_riser_${mIdx < 0 ? 'r' : 'l'}`,
      [mx, L.goalH + L.rPost * 0.4, L.frontZ],
      [mx, boardY - boardH * 0.35, L.frontZ],
      [0.022 * S, 0.022 * S],
      matDarkIron,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const boardShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.022 * S, 2, L.smoothness));
  const boardShell = markNamedPart(makeMesh('goal_scoreboard_shell', boardShellGeo, matDarkIron));
  boardShell.position.set(0, boardY, L.frontZ);
  animGroup.add(boardShell);
  boardShellGeo.dispose();

  const matScoreDecal = makeCanvasDecal('mat_goal_scoreboard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GOAL  3 : 2', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 256,
    height: 96,
    roughness: 0.22,
    metalness: 0.15,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.25
  });

  mountSurfaceDecal('goal_scoreboard_screen', boardShell, matScoreDecal, [boardW * 0.84, boardH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top Beacon Light Pods on Scoreboard Corners
  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.045 * S, 0.065 * S, 0.012 * S, 2, L.smoothness));
  for (const [bIdx, bx] of [[-1, -boardW * 0.34], [1, boardW * 0.34]]) {
    const beacon = makeMesh(`goal_top_beacon_${bIdx < 0 ? 'r' : 'l'}`, beaconGeo, matEmissive, false);
    beacon.position.set(bx, boardY + boardH * 0.5 + 0.016 * S, L.frontZ);
    animGroup.add(beacon);
  }
  beaconGeo.dispose();

  // 5. Structure Knob: Hanging Corner Training Targets, Soccer Ball & Training Cones
  if (L.hasTrainingTargets) {
    const targetDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S],
      [L.rTarget, -0.016 * S],
      [L.rTarget, 0.016 * S],
      [0, 0.016 * S]
    ], 20));
    targetDiscGeo.rotateX(Math.PI * 0.5);

    const matBullseyeDecal = makeCanvasDecal('mat_goal_bullseye_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2F6FD6';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('100', cx, cy, w * 0.28);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.32, metalness: 0.12 });

    for (const [tIdx, tx] of [[-1, -L.halfW + L.rTarget + 0.14 * S], [1, L.halfW - L.rTarget - 0.14 * S]]) {
      const sideTag = tIdx < 0 ? 'r' : 'l';
      const targetY = L.goalH - L.rTarget - 0.14 * S;

      makeStrutBetween(
        `goal_target_strap_${sideTag}`,
        [tx, L.goalH - 0.02 * S, L.frontZ - 0.02 * S],
        [tx, targetY + L.rTarget * 0.75, L.frontZ - 0.02 * S],
        [0.014 * S, 0.014 * S],
        matDarkIron,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );

      const targetMesh = markNamedPart(makeMesh(`goal_corner_target_${sideTag}`, targetDiscGeo, matTarget));
      targetMesh.position.set(tx, targetY, L.frontZ - 0.02 * S);
      animGroup.add(targetMesh);

      mountSurfaceDecal(`goal_target_decal_${sideTag}`, targetMesh, matBullseyeDecal, [L.rTarget * 1.72, L.rTarget * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
    targetDiscGeo.dispose();

    // Stylized Soccer Ball resting on the goal-mouth turf
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 16, hSeg: 12, amp: 0.008, freq: 4.0, seed: 23 });
    const ballMesh = markNamedPart(makeMesh('goal_soccer_ball', ballGeo, matBallLeather));
    ballMesh.position.set(-0.22 * S, L.rBall, L.frontZ - 0.18 * S);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const patchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBall * 0.36, 0],
      [L.rBall * 0.28, 0.014 * S],
      [0, 0.014 * S]
    ], 5));
    const topPatch = makeMesh('goal_ball_patch_top', patchGeo, matDarkIron);
    topPatch.position.set(-0.22 * S, L.rBall * 1.94, L.frontZ - 0.18 * S);
    animGroup.add(topPatch);
    patchGeo.dispose();

    // Pair of agility cones flanking the front goal line
    const coneGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.095 * S, 0.022 * S],
      [0.068 * S, 0.026 * S],
      [0.024 * S, 0.19 * S],
      [0, 0.19 * S]
    ], 14));
    for (const [cIdx, cx] of [[-1, -L.halfW - 0.22 * S], [1, L.halfW + 0.22 * S]]) {
      const cone = makeMesh(`goal_training_cone_${cIdx < 0 ? 'r' : 'l'}`, coneGeo, matTarget);
      cone.position.set(cx, 0, L.frontZ + 0.12 * S);
      animGroup.add(cone);
    }
    coneGeo.dispose();
  }

  // 6. Standard Sockets & Multi-Collider Physics Envelope
  addSocket('interior_socket', animGroup, [0, L.goalH * 0.45, L.frontZ - L.goalD * 0.35], [0, 0, 0], {
    accepts: ['projectile', 'pickup', 'prop_small', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, boardY + boardH * 0.5, L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.halfW * 0.52, 0.02 * S, L.frontZ - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.halfW * 0.52, 0.02 * S, L.frontZ - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_soccer_goal_bounds',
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