// Asset: gym_soccer_goal | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Indoor futsal/gym soccer goal with chamfered aluminum posts, gooseneck backstays, 3D braided net,
// weighted rear transport base, optional digital LED scoreboard, corner accuracy targets, and ball caddy.

export const meta = {
  id: 'gym_soccer_goal',
  name: 'Gym Soccer Goal',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_goal', 'target_zone', 'customizable_colorway'],
  sceneTags: ['gym', 'soccer', 'futsal', 'goal', 'sports', 'fitness', 'indoor', 'court'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Center of the goal line at floor level for ball or trigger placement',
    top_stack: 'Top center of crossbar or scoreboard housing for status beacons or banners',
    goal_mouth_center: 'Center of the goal mouth for goal-detection VFX or projectile targets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gym',
      options: ['classic_gym', 'futsal_pro', 'varsity_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    goalWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 2.00,
      max: 3.20,
      step: 0.20
    },
    hasScoreboard: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Classic Gym Goal',
      values: { colorway: 'classic_gym', accentColor: '', goalWidth: 2.60, hasScoreboard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Goal',
      values: { colorway: 'varsity_navy', accentColor: '', goalWidth: 2.00, hasScoreboard: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tournament Futsal Goal',
      values: { colorway: 'futsal_pro', accentColor: '', goalWidth: 3.20, hasScoreboard: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Arena Match',
      values: { colorway: 'futsal_pro', accentColor: '#00E5FF', goalWidth: 2.80, hasScoreboard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Training Frame',
      values: { colorway: 'classic_gym', accentColor: '#FF9E2C', goalWidth: 2.40, hasScoreboard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_basketball_hoop',
    'gym_bleacher_bench',
    'gym_equipment_ball_rack',
    'gym_court_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gym', 'futsal_pro', 'varsity_navy'], 'classic_gym');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const goalWidth = clamp(options.goalWidth, 2.00, 3.20, 2.60);
  const hasScoreboard = options.hasScoreboard !== undefined ? Boolean(options.hasScoreboard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, goalWidth, hasScoreboard, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_gym: {
      frame: '#EEF2F6',
      stripe: '#C93B4B',
      steel: '#495260',
      rubber: '#282D35',
      net: '#F4F1EA',
      accent: '#FF9E2C',
      boardBg: '#1C222B'
    },
    futsal_pro: {
      frame: '#F2C12E',
      stripe: '#232830',
      steel: '#3B4350',
      rubber: '#22262E',
      net: '#E9EEF4',
      accent: '#00E5FF',
      boardBg: '#171C24'
    },
    varsity_navy: {
      frame: '#E6ECF2',
      stripe: '#274C8C',
      steel: '#5A6473',
      rubber: '#2A3038',
      net: '#F6EFE2',
      accent: '#D4A24C',
      boardBg: '#1A2438'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gym;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const goalW = goalWidth * S;
  const halfW = goalW * 0.5;
  const goalH = 1.76 * S;
  const goalD = 0.96 * S;
  const topDepth = 0.58 * S;
  const postThick = 0.092 * S;
  const footH = 0.028 * S;
  const baseRailH = 0.068 * S;
  const baseRailW = 0.068 * S;
  const rBackstay = 0.024 * S;
  const rCord = 0.0085 * S;
  const rWheel = 0.068 * S;
  const wheelW = 0.044 * S;
  const boardW = 0.92 * S;
  const boardH = 0.34 * S;
  const boardD = 0.11 * S;
  const boardGapY = 0.095 * S;
  const scoreboardCenterY = goalH + postThick * 0.5 + boardGapY + boardH * 0.5;
  const scoreboardTopY = scoreboardCenterY + boardH * 0.5;
  const rTarget = 0.19 * S;
  const rBall = 0.115 * S;

  const L = strictLayout({
    S, goalW, halfW, goalH, goalD, topDepth, postThick, footH,
    baseRailH, baseRailW, rBackstay, rCord, rWheel, wheelW,
    boardW, boardH, boardD, boardGapY, scoreboardCenterY, scoreboardTopY,
    rTarget, rBall, hasScoreboard
  });

  const sm = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const matFrame = makeMat('mat_goal_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.40, metalness: 0.14, weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_goal_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_goal_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_goal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matNet = makeMat('mat_goal_net', 'cloth_accent', {
    color: pal.net, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBoardBody = makeMat('mat_goal_board_body', 'metal_hardware', {
    color: pal.boardBg, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_goal_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matAccentLed = makeMat('mat_goal_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.20,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBallWhite = makeMat('mat_goal_ball_white', 'primary_surface', {
    color: '#F5F6F8', roughness: 0.48, metalness: 0.02, microKind: 'leather'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gym;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_goal_frame) matByName.mat_goal_frame.color.set(p.frame);
    if (matByName.mat_goal_stripe) matByName.mat_goal_stripe.color.set(p.stripe);
    if (matByName.mat_goal_steel) matByName.mat_goal_steel.color.set(p.steel);
    if (matByName.mat_goal_rubber) matByName.mat_goal_rubber.color.set(p.rubber);
    if (matByName.mat_goal_net) matByName.mat_goal_net.color.set(p.net);
    if (matByName.mat_goal_board_body) matByName.mat_goal_board_body.color.set(p.boardBg);
    if (matByName.mat_goal_led) {
      matByName.mat_goal_led.color.set(aHex);
      setDayEmissive(matByName.mat_goal_led, aHex, 0.20);
      setNightEmissive(matByName.mat_goal_led, aHex, 1.45);
    }
    if (matByName.mat_goal_scoreboard_decal) {
      setDayEmissive(matByName.mat_goal_scoreboard_decal, aHex, 0.22);
      setNightEmissive(matByName.mat_goal_scoreboard_decal, aHex, 1.15);
    }
  });

  // ---- 1. Front Goal Posts, Crossbar, Miter Corner Collars & Stripes ----
  const postClearH = L.goalH - L.footH - L.postThick * 0.5;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick, postClearH, L.postThick, 0.022 * S, 2, sm));
  const footGeo = makeRoundedBox(L.postThick + 0.036 * S, L.footH, L.postThick + 0.044 * S, 0.008 * S, 2, 2.5);
  const cornerCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.020 * S, L.postThick + 0.020 * S, L.postThick + 0.020 * S, 0.022 * S, 2, sm));
  const stripeBandGeo = makeRoundedBox(L.postThick + 0.012 * S, 0.14 * S, L.postThick + 0.012 * S, 0.014 * S, 1, 2.5);
  const ledStripGeo = makeRoundedBox(0.014 * S, postClearH * 0.56, 0.012 * S, 0.004 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfW;

    const footPad = markNamedPart(makeMesh(`goal_foot_pad_${tag}`, footGeo, matRubber));
    footPad.position.set(px, L.footH * 0.5, 0);
    animGroup.add(footPad);

    const post = markNamedPart(makeMesh(`goal_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.footH + postClearH * 0.5, 0);
    animGroup.add(post);

    const collar = markNamedPart(makeMesh(`goal_corner_collar_${tag}`, cornerCollarGeo, matSteel));
    collar.position.set(px, L.goalH, 0);
    animGroup.add(collar);

    for (const [si, sy] of [0.24, 0.52, 0.80].entries()) {
      const band = makeMesh(`goal_post_stripe_${tag}_${si + 1}`, stripeBandGeo, matStripe);
      band.position.set(px, L.footH + postClearH * sy, 0);
      animGroup.add(band);
    }

    const ledStrip = makeMesh(`goal_led_strip_${tag}`, ledStripGeo, matAccentLed, false);
    ledStrip.position.set(px - sgn * (L.postThick * 0.5 + 0.004 * S), L.footH + postClearH * 0.50, L.postThick * 0.34);
    animGroup.add(ledStrip);
  }
  postGeo.dispose(); footGeo.dispose(); cornerCollarGeo.dispose(); stripeBandGeo.dispose(); ledStripGeo.dispose();

  const crossbarSpan = L.goalW - L.postThick * 0.9;
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarSpan, L.postThick, L.postThick, 0.022 * S, 2, sm));
  const crossbar = markNamedPart(makeMesh('goal_crossbar', crossbarGeo, matFrame));
  crossbar.position.set(0, L.goalH, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const crossStripeGeo = makeRoundedBox(0.16 * S, L.postThick + 0.012 * S, L.postThick + 0.012 * S, 0.014 * S, 1, 2.5);
  for (const [ci, cx] of [-L.halfW * 0.62, -L.halfW * 0.24, L.halfW * 0.24, L.halfW * 0.62].entries()) {
    const cBand = makeMesh(`goal_crossbar_stripe_${ci + 1}`, crossStripeGeo, matStripe);
    cBand.position.set(cx, L.goalH, 0);
    animGroup.add(cBand);
  }
  crossStripeGeo.dispose();

  // ---- 2. Rear Ground Frame, Counterweights, Caster Wheels & Gooseneck Backstays ----
  const baseRailLen = L.goalD - L.postThick * 0.3;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseRailW, L.baseRailH, baseRailLen, 0.014 * S, 2, sm));
  const rearPadGeo = makeRoundedBox(L.baseRailW + 0.030 * S, L.footH, 0.12 * S, 0.008 * S, 1, 2.5);
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 12);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.44, -L.wheelW * 0.56],
    [L.rWheel * 0.48, 0],
    [L.rWheel * 0.44, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 10);
  hubGeo.rotateZ(Math.PI * 0.5);
  const wheelForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.026 * S, 0.075 * S, 0.085 * S, 0.010 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfW;

    const sideRail = markNamedPart(makeMesh(`goal_base_rail_${tag}`, sideRailGeo, matSteel));
    sideRail.position.set(px, L.footH + L.baseRailH * 0.5, -L.goalD * 0.5);
    animGroup.add(sideRail);

    const rearPad = makeMesh(`goal_rear_pad_${tag}`, rearPadGeo, matRubber);
    rearPad.position.set(px, L.footH * 0.5, -L.goalD + 0.04 * S);
    animGroup.add(rearPad);

    // Rollable gym transport wheel mounted outside rear corner
    const wx = px + sgn * (L.baseRailW * 0.5 + L.wheelW * 0.5 + 0.022 * S);
    const wz = -L.goalD + 0.08 * S;
    const wheel = markNamedPart(makeMesh(`goal_transport_wheel_${tag}`, wheelGeo, matRubber));
    wheel.position.set(wx, L.rWheel, wz);
    const hub = makeMesh(`goal_wheel_hub_${tag}`, hubGeo, matSteel);
    hub.position.set(wx, L.rWheel, wz);
    const fork = makeMesh(`goal_wheel_fork_${tag}`, wheelForkGeo, matSteel);
    fork.position.set(wx - sgn * 0.018 * S, L.rWheel + 0.032 * S, wz);
    animGroup.add(wheel, hub, fork);

    // Gooseneck upper backstay curving from top corner collar to rear base rail
    const backstayPts = [
      [px, L.goalH, -L.postThick * 0.25],
      [px, L.goalH - 0.02 * S, -L.topDepth * 0.65],
      [px, L.goalH - 0.14 * S, -L.topDepth],
      [px, L.goalH * 0.52, -L.goalD * 0.84],
      [px, L.footH + L.baseRailH * 0.6, -L.goalD + 0.04 * S]
    ];
    const backstayGeo = makeTaperedTube(backstayPts, L.rBackstay, 16, 8, { profile: 'round' });
    const backstay = markNamedPart(makeMesh(`goal_backstay_${tag}`, backstayGeo, matSteel));
    animGroup.add(backstay);
    backstayGeo.dispose();

    // Diagonal brace tying front post mid-height to rear ground rail
    makeStrutBetween(
      `goal_side_brace_${tag}`,
      [px, L.goalH * 0.42, -L.postThick * 0.3],
      [px, L.footH + L.baseRailH * 0.5, -L.goalD * 0.62],
      0.016 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
    );
  }
  sideRailGeo.dispose(); rearPadGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose(); wheelForkGeo.dispose();

  // Rear counterweight ground bar + top rear spreader bar
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.goalW + L.baseRailW, L.baseRailH + 0.012 * S, 0.095 * S, 0.016 * S, 2, sm));
  const rearBar = markNamedPart(makeMesh('goal_rear_base_bar', rearBarGeo, matSteel));
  rearBar.position.set(0, L.footH + (L.baseRailH + 0.012 * S) * 0.5, -L.goalD);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  // Twin bolted counterweight blocks on rear ground bar
  const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.092 * S, 0.135 * S, 0.014 * S, 2, 2.5));
  for (const [wi, wx] of [-L.halfW * 0.55, L.halfW * 0.55].entries()) {
    const wt = markNamedPart(makeMesh(`goal_counterweight_${wi + 1}`, weightGeo, matRubber));
    wt.position.set(wx, L.footH + 0.046 * S, -L.goalD - 0.012 * S);
    animGroup.add(wt);
  }
  weightGeo.dispose();

  // Rear spec plaque + decal on -Z so back_34 has engineered detail
  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const specPlate = makeMesh('goal_rear_spec_plate', specPlateGeo, matFrame);
  specPlate.position.set(0, L.footH + 0.048 * S, -L.goalD - 0.056 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_goal_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C12E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO FUTSAL · ANTI-TIP', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('goal_rear_spec_decal', specPlate, matRearDecal, [0.32 * S, 0.054 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Upper rear horizontal spreader bar connecting the two gooseneck knees
  const rearTopY = L.goalH - 0.14 * S;
  const rearTopZ = -L.topDepth;
  makeStrutBetween(
    'goal_rear_top_spreader',
    [-L.halfW, rearTopY, rearTopZ],
    [L.halfW, rearTopY, rearTopZ],
    0.020 * S, matSteel, { parent: animGroup, embed: 0.015 * S }
  );

  // ---- 3. 3D Braided Goal Net (Back, Top Roof, Left & Right Sides + Net Clips) ----
  const netVertCols = Math.max(7, Math.round(L.goalW / (0.30 * S)));
  const netTopY = L.goalH - 0.01 * S;
  const netBotY = L.footH + L.baseRailH * 0.65;
  const netBackBotZ = -L.goalD + 0.03 * S;
  const netFrontZ = -L.postThick * 0.36;

  // Back wall vertical draped cords + top roof longitudinal cords
  for (let i = 1; i < netVertCols; i++) {
    const u = i / netVertCols;
    const nx = -L.halfW + u * L.goalW;
    const midSagZ = -0.045 * S * Math.sin(u * Math.PI);
    const backPts = [
      [nx, netTopY, netFrontZ],
      [nx, rearTopY + 0.02 * S, rearTopZ * 0.52],
      [nx, rearTopY, rearTopZ],
      [nx, (rearTopY + netBotY) * 0.52, (rearTopZ + netBackBotZ) * 0.5 + midSagZ],
      [nx, netBotY, netBackBotZ]
    ];
    const cordGeo = makeTaperedTube(backPts, L.rCord, 10, 5, { profile: 'round' });
    animGroup.add(makeMesh(`goal_net_vert_${i}`, cordGeo, matNet, false));
    cordGeo.dispose();
  }

  // Top roof transverse cords (offset +0.010*S in Y to prevent Z-fighting)
  for (const [ti, tf] of [0.34, 0.68].entries()) {
    const tz = netFrontZ + (rearTopZ - netFrontZ) * tf;
    const ty = netTopY + (rearTopY - netTopY) * tf + 0.010 * S;
    makeStrutBetween(
      `goal_net_roof_h_${ti + 1}`,
      [-L.halfW, ty, tz],
      [L.halfW, ty, tz],
      L.rCord, matNet, { parent: animGroup, radialSeg: 5, shadow: false }
    );
  }

  // Back wall horizontal cords (offset -0.012*S in Z to prevent Z-fighting)
  const backRows = 5;
  for (let r = 1; r <= backRows; r++) {
    const v = r / (backRows + 1);
    const hy = rearTopY + (netBotY - rearTopY) * v;
    const hz = rearTopZ + (netBackBotZ - rearTopZ) * v - 0.012 * S;
    const hPts = [
      [-L.halfW, hy, hz],
      [0, hy, hz - 0.036 * S * Math.sin(v * Math.PI)],
      [L.halfW, hy, hz]
    ];
    const hGeo = makeTaperedTube(hPts, L.rCord, 6, 5, { profile: 'round' });
    animGroup.add(makeMesh(`goal_net_back_h_${r}`, hGeo, matNet, false));
    hGeo.dispose();
  }

  // Left & Right side net walls (vertical + horizontal cords offset in X)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * L.halfW;
    for (let c = 1; c <= 2; c++) {
      const f = c / 3;
      const topZ = netFrontZ + (rearTopZ - netFrontZ) * f;
      const topY = netTopY + (rearTopY - netTopY) * f;
      const botZ = netFrontZ + (netBackBotZ - netFrontZ) * f;
      makeStrutBetween(
        `goal_net_side_v_${tag}_${c}`,
        [sx, topY, topZ],
        [sx, netBotY, botZ],
        L.rCord, matNet, { parent: animGroup, radialSeg: 5, shadow: false }
      );
    }
    for (let r = 1; r <= 4; r++) {
      const v = r / 5;
      const hy = rearTopY + (netBotY - rearTopY) * v;
      const backZ = rearTopZ + (netBackBotZ - rearTopZ) * v;
      makeStrutBetween(
        `goal_net_side_h_${tag}_${r}`,
        [sx + sgn * 0.010 * S, hy, netFrontZ],
        [sx + sgn * 0.010 * S, hy, backZ],
        L.rCord, matNet, { parent: animGroup, radialSeg: 5, shadow: false }
      );
    }
  }

  // Net hook clips along the rear of the crossbar
  const clipGeo = makeRoundedBox(0.028 * S, 0.032 * S, 0.034 * S, 0.006 * S, 1, 2.5);
  for (let i = 1; i < netVertCols; i += 2) {
    const u = i / netVertCols;
    const clip = makeMesh(`goal_net_clip_${i}`, clipGeo, matRubber, false);
    clip.position.set(-L.halfW + u * L.goalW, L.goalH, -L.postThick * 0.5 - 0.006 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // ---- 4. Optional Structure: Digital LED Scoreboard, Corner Accuracy Targets & Side Ball Caddy ----
  if (L.hasScoreboard) {
    // Twin steel riser struts connecting crossbar to scoreboard housing
    for (const [si, sx] of [-L.boardW * 0.30, L.boardW * 0.30].entries()) {
      makeStrutBetween(
        `goal_board_riser_${si + 1}`,
        [sx, L.goalH + L.postThick * 0.35, 0],
        [sx, L.scoreboardCenterY - L.boardH * 0.42, 0],
        0.022 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
      );
    }

    // Recessed scoreboard housing facing +Z
    const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.038 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' });
    const boardMesh = markNamedPart(makeMesh('goal_scoreboard_housing', boardGeo, matBoardBody));
    boardMesh.position.set(0, L.scoreboardCenterY, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    // Opaque LED display face inside recess + protective glass cover
    const screenPlateGeo = makeRoundedBox(L.boardW - 0.088 * S, L.boardH - 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.5);
    const screenPlate = makeMesh('goal_scoreboard_screen', screenPlateGeo, matBoardBody, false);
    screenPlate.position.set(0, L.scoreboardCenterY, L.boardD * 0.5 - 0.022 * S);
    animGroup.add(screenPlate);
    screenPlateGeo.dispose();

    const matScoreDecal = makeCanvasDecal('mat_goal_scoreboard_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D1219';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#9AA8BA';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HOME', w * 0.22, 46, 150);
      ctx2d.fillText('TIME', w * 0.50, 46, 120);
      ctx2d.fillText('AWAY', w * 0.78, 46, 150);
      ctx2d.fillStyle = '#FF5C5C';
      ctx2d.font = 'bold 78px monospace';
      ctx2d.fillText('02', w * 0.22, 134, 150);
      ctx2d.fillStyle = accentHex;
      ctx2d.font = 'bold 54px monospace';
      ctx2d.fillText('04:30', w * 0.50, 128, 160);
      ctx2d.fillStyle = '#4ADE80';
      ctx2d.font = 'bold 78px monospace';
      ctx2d.fillText('01', w * 0.78, 134, 150);
      ctx2d.fillStyle = '#CBD5E1';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('GYM ARENA · PERIOD 2', w * 0.50, 212, w - 48);
    }, {
      width: 512, height: 256, roughness: 0.20, metalness: 0.05, transparent: false,
      emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
      dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
      nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
      nightUseAccent: true
    });
    mountSurfaceDecal('goal_scoreboard_face_decal', screenPlate, matScoreDecal, [L.boardW - 0.10 * S, L.boardH - 0.10 * S], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const lensGeo = makeRoundedBox(L.boardW - 0.082 * S, L.boardH - 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const lens = makeMesh('goal_scoreboard_lens', lensGeo, matGlass, false);
    lens.position.set(0, L.scoreboardCenterY, L.boardD * 0.5 - 0.006 * S);
    animGroup.add(lens);
    lensGeo.dispose();

    // Rear louver vents on scoreboard back (-Z)
    const louverGeo = makeRoundedBox(L.boardW * 0.62, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    for (const [li, ly] of [-0.075 * S, 0, 0.075 * S].entries()) {
      const lvr = makeMesh(`goal_board_rear_louver_${li + 1}`, louverGeo, matSteel);
      lvr.position.set(0, L.scoreboardCenterY + ly, -L.boardD * 0.5 - 0.006 * S);
      animGroup.add(lvr);
    }
    louverGeo.dispose();

    // Twin upper-corner accuracy training target rings suspended inside goal mouth
    const ringPts = [];
    for (let k = 0; k < 18; k++) {
      const ang = (k / 18) * Math.PI * 2;
      ringPts.push([Math.cos(ang) * L.rTarget, Math.sin(ang) * L.rTarget, 0]);
    }
    const targetRingGeo = makeTaperedTube(ringPts, 0.015 * S, 18, 6, { closed: true, profile: 'round' });
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const cx = sgn * (L.halfW - L.postThick * 0.5 - L.rTarget - 0.09 * S);
      const cy = L.goalH - L.postThick * 0.5 - L.rTarget - 0.09 * S;
      const ring = markNamedPart(makeMesh(`goal_target_ring_${tag}`, targetRingGeo, matStripe));
      ring.position.set(cx, cy, 0);
      animGroup.add(ring);

      makeStrutBetween(`goal_target_strap_top_${tag}`, [cx, cy + L.rTarget, 0], [cx, L.goalH - L.postThick * 0.35, 0], 0.009 * S, matRubber, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`goal_target_strap_side_${tag}`, [cx + sgn * L.rTarget, cy, 0], [sgn * (L.halfW - L.postThick * 0.35), cy, 0], 0.009 * S, matRubber, { parent: animGroup, embed: 0.010 * S });
    }
    targetRingGeo.dispose();

    // Asymmetric side soccer ball caddy mounted to the right (-X) base rail with resting training ball
    const caddyX = -L.halfW - L.baseRailW * 0.5 - 0.14 * S;
    const caddyZ = -L.goalD * 0.38;
    const caddyBaseY = L.footH + L.baseRailH * 0.5;
    makeStrutBetween('goal_caddy_arm_f', [-L.halfW, caddyBaseY, caddyZ + 0.09 * S], [caddyX, caddyBaseY, caddyZ + 0.09 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('goal_caddy_arm_b', [-L.halfW, caddyBaseY, caddyZ - 0.09 * S], [caddyX, caddyBaseY, caddyZ - 0.09 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    const cradlePts = [];
    for (let k = 0; k < 14; k++) {
      const ang = (k / 14) * Math.PI * 2;
      cradlePts.push([caddyX + Math.cos(ang) * (L.rBall * 0.88), caddyBaseY + 0.02 * S, caddyZ + Math.sin(ang) * (L.rBall * 0.88)]);
    }
    const cradleGeo = makeTaperedTube(cradlePts, 0.012 * S, 14, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('goal_ball_caddy_ring', cradleGeo, matSteel)));
    cradleGeo.dispose();

    const ballY = caddyBaseY + 0.02 * S + L.rBall * 0.82;
    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.004, freq: 2.0, seed: 11 });
    const ballMesh = markNamedPart(makeMesh('goal_training_ball', ballGeo, matBallWhite));
    ballMesh.position.set(caddyX, ballY, caddyZ);
    animGroup.add(ballMesh);
    ballGeo.dispose();

    const patchGeo = makeFaceted(new THREE.CylinderGeometry(L.rBall * 0.34, L.rBall * 0.34, 0.014 * S, 5));
    const patchDirs = [
      [0, 1, 0], [0.85, 0.45, 0.25], [-0.85, 0.45, 0.25], [0, 0.45, 0.88], [0, 0.45, -0.88]
    ];
    for (const [pi, dir] of patchDirs.entries()) {
      const vDir = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
      const patch = makeMesh(`goal_ball_patch_${pi + 1}`, patchGeo, matRubber, false);
      patch.position.set(
        caddyX + vDir.x * (L.rBall - 0.004 * S),
        ballY + vDir.y * (L.rBall - 0.004 * S),
        caddyZ + vDir.z * (L.rBall - 0.004 * S)
      );
      patch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vDir);
      animGroup.add(patch);
    }
    patchGeo.dispose();
  }

  // ---- 5. Standard Sockets & Open-Mouth Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.postThick * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hasScoreboard ? L.scoreboardTopY : L.goalH + L.postThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('goal_mouth_center', animGroup, [0, L.goalH * 0.5, 0], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact', 'vfx_status']
  });

  // 4-part open-mouth physics envelope so soccer balls pass cleanly into the net
  addCollider({
    name: 'col_goal_side_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfW, L.goalH * 0.5, -L.goalD * 0.5],
    halfExtents: [L.postThick * 0.65, L.goalH * 0.5, L.goalD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_goal_side_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfW, L.goalH * 0.5, -L.goalD * 0.5],
    halfExtents: [L.postThick * 0.65, L.goalH * 0.5, L.goalD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_goal_top_bar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.goalH, -L.topDepth * 0.5],
    halfExtents: [L.halfW + L.postThick * 0.5, L.postThick * 0.65, L.topDepth * 0.55],
    layer: 'prop'
  });
  addCollider({
    name: 'col_goal_rear_net',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.goalH * 0.48, -L.goalD * 0.86],
    halfExtents: [L.halfW + L.postThick * 0.5, L.goalH * 0.48, L.goalD * 0.18],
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