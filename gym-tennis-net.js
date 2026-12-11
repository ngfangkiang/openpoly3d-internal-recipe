// Asset: gym_tennis_net | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Portable indoor gymnasium tennis net with weighted wheeled sled bases, tension winch, catenary braided net & optional ball caddy.
// Rig: hinge_mechanism (lever_pivot tension crank) | Style: vinyl_chibi / industrial_heavy_hazard

export const meta = {
  id: 'gym_tennis_net',
  name: 'Gym Tennis Net',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_barrier', 'interactive_winch', 'customizable_colorway'],
  sceneTags: ['gym', 'tennis', 'net', 'sports', 'fitness', 'court', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    court_center: 'Top center of net headband for status markers or gameplay VFX',
    post_top_l: 'Top cap of left net post for referee camera or court beacon',
    post_top_r: 'Top cap of right net post for referee camera or court beacon',
    interior_socket: 'Inside courtside ball caddy basket for tennis balls or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_court_green',
      options: ['pro_court_green', 'club_navy_red', 'minimal_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.40,
      max: 4.20,
      step: 0.20
    },
    hasBallCaddy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankTurn: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Court Green Net',
      values: { colorway: 'pro_court_green', accentColor: '', netSpan: 3.20, hasBallCaddy: true, crankTurn: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'minimal_obsidian', accentColor: '', netSpan: 2.40, hasBallCaddy: false, crankTurn: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Championship Net',
      values: { colorway: 'club_navy_red', accentColor: '', netSpan: 4.20, hasBallCaddy: true, crankTurn: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Indoor Court',
      values: { colorway: 'minimal_obsidian', accentColor: '#00E5FF', netSpan: 3.40, hasBallCaddy: true, crankTurn: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Club Open-Court Net',
      values: { colorway: 'club_navy_red', accentColor: '#FF9E2C', netSpan: 3.60, hasBallCaddy: false, crankTurn: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_umpire_chair',
    'gym_tennis_racket_rack',
    'gym_scoreboard_stand',
    'gym_court_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_court_green', 'club_navy_red', 'minimal_obsidian'], 'pro_court_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 2.40, 4.20, 3.20);
  const hasBallCaddy = options.hasBallCaddy !== undefined ? Boolean(options.hasBallCaddy) : true;
  const crankTurn = clamp(options.crankTurn, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasBallCaddy, crankTurn, nightMode, scale: scaleVal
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
    pro_court_green:  { post: '#245B43', trim: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038', canvas: '#F5F4EE', cord: '#2A2F36', ball: '#D4EE36', glow: '#39E68C' },
    club_navy_red:    { post: '#223B68', trim: '#C6D0DC', brass: '#D9A74A', rubber: '#262A32', canvas: '#F7F5EE', cord: '#252A33', ball: '#D9F03A', glow: '#FF5C5C' },
    minimal_obsidian: { post: '#323842', trim: '#BDC7D4', brass: '#CFA04E', rubber: '#1F2329', canvas: '#F2F4F7', cord: '#22262C', ball: '#D2EC34', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_court_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = netSpan * S;
  const postX = spanW * 0.5;
  const postW = 0.088 * S;
  const postH = 1.07 * S;
  const footH = 0.028 * S;
  const sledW = 0.135 * S;
  const sledH = 0.064 * S;
  const sledD = 0.72 * S;
  const sledCenterY = footH + sledH * 0.5 - 0.004 * S;
  const rWheel = 0.036 * S;
  const netHalfW = postX - postW * 0.5 - 0.036 * S;
  const yNetBot = 0.115 * S;
  const yNetPostTop = 1.02 * S;
  const yNetCenterTop = 0.914 * S;
  const headbandH = 0.068 * S;
  const winchY = 0.78 * S;
  const caddyX = -postX - 0.36 * S;
  const caddyZ = -0.06 * S;
  const caddyY = 0.56 * S;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, spanW, postX, postW, postH, footH, sledW, sledH, sledD, sledCenterY,
    rWheel, netHalfW, yNetBot, yNetPostTop, yNetCenterTop, headbandH,
    winchY, caddyX, caddyZ, caddyY, smooth
  });

  const evalCatenaryY = (xVal) => {
    const u = Math.min(1, Math.abs(xVal) / Math.max(0.001, L.netHalfW));
    return L.yNetCenterTop + (L.yNetPostTop - L.yNetCenterTop) * u * u;
  };

  const matPost = makeMat('mat_net_post', 'primary_surface', {
    color: pal.post, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_net_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_net_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_net_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCanvas = makeMat('mat_net_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_net_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBall = makeMat('mat_tennis_ball', 'cloth_accent', {
    color: pal.ball, roughness: 0.88, metalness: 0.0
  });
  const matGlow = makeMat('mat_court_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_court_green;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_net_post) matByName.mat_net_post.color.set(p.post);
    if (matByName.mat_net_steel) matByName.mat_net_steel.color.set(p.trim);
    if (matByName.mat_net_brass) matByName.mat_net_brass.color.set(p.brass);
    if (matByName.mat_net_rubber) matByName.mat_net_rubber.color.set(p.rubber);
    if (matByName.mat_net_canvas) matByName.mat_net_canvas.color.set(p.canvas);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
    if (matByName.mat_court_led) {
      matByName.mat_court_led.color.set(gHex);
      setDayEmissive(matByName.mat_court_led, gHex, 0.22);
      setNightEmissive(matByName.mat_court_led, gHex, 1.45);
    }
  });

  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.014 * S, 2, L.smooth));
  const footPadGeo = makeRoundedBox(L.sledW + 0.016 * S, L.footH, 0.11 * S, 0.008 * S, 1, 2.4);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.sledCenterY, L.postW, 0.016 * S, 2, L.smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, 0.032 * S, L.postW + 0.032 * S, 0.008 * S, 1, 2.6));
  const capGeo = makeRoundedBox(L.postW + 0.016 * S, 0.034 * S, L.postW + 0.016 * S, 0.012 * S, 2, 2.3);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 6);
  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.85, -0.016 * S], [L.rWheel, -0.011 * S],
    [L.rWheel, 0.011 * S], [L.rWheel * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const hubGeo = makeLatheProfile([
    [0, -0.019 * S], [L.rWheel * 0.44, -0.019 * S], [L.rWheel * 0.44, 0.019 * S], [0, 0.019 * S]
  ], 10);
  const pulleyGeo = makeLatheProfile([
    [0, -0.014 * S], [0.024 * S, -0.014 * S], [0.015 * S, 0], [0.024 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const bumperGeo = makeRoundedBox(0.016 * S, 0.22 * S, L.postW * 0.68, 0.006 * S, 1, 2.4);

  let leftPostMesh = null;
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const sled = markNamedPart(makeMesh(`net_sled_${tag}`, sledGeo, matPost));
    sled.position.set(px, L.sledCenterY, 0);
    animGroup.add(sled);

    for (const [fzTag, fz] of [['f', L.sledD * 0.5 - 0.07 * S], ['b', -L.sledD * 0.5 + 0.07 * S]]) {
      const pad = makeMesh(`net_foot_pad_${tag}_${fzTag}`, footPadGeo, matRubber);
      pad.position.set(px, L.footH * 0.5, fz);
      animGroup.add(pad);
    }

    const postHBody = L.postH - L.sledCenterY;
    const post = markNamedPart(makeMesh(`net_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.sledCenterY + postHBody * 0.5, 0);
    animGroup.add(post);
    if (sgn < 0) leftPostMesh = post;

    const flange = makeMesh(`net_post_flange_${tag}`, flangeGeo, matSteel);
    flange.position.set(px, L.sledCenterY + L.sledH * 0.5 + 0.012 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`net_flange_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.004 * S), L.sledCenterY + L.sledH * 0.5 + 0.028 * S, bz * (L.postW * 0.5 + 0.004 * S));
        animGroup.add(bolt);
      }
    }

    for (const gz of [-1, 1]) {
      makeStrutBetween(
        `net_gusset_${tag}_${gz > 0 ? 'f' : 'b'}`,
        [px, L.sledCenterY + 0.012 * S, gz * (L.sledD * 0.5 - 0.11 * S)],
        [px, 0.34 * S, gz * (L.postW * 0.35)],
        0.016 * S, matSteel, { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
      );
    }

    const cap = makeMesh(`net_post_cap_${tag}`, capGeo, matRubber);
    cap.position.set(px, L.postH + 0.014 * S, 0);
    animGroup.add(cap);

    const pulley = makeMesh(`net_pulley_${tag}`, pulleyGeo, matBrass);
    pulley.rotation.x = Math.PI * 0.5;
    pulley.position.set(px - sgn * (L.postW * 0.5 + 0.008 * S), L.yNetPostTop, 0);
    animGroup.add(pulley);

    const bumper = makeMesh(`net_post_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(px + sgn * (L.postW * 0.5 + 0.004 * S), 0.42 * S, 0);
    animGroup.add(bumper);

    const ledStrip = makeMesh(`net_post_led_${tag}`, makeRoundedBox(0.012 * S, 0.14 * S, 0.022 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(px, L.postH - 0.11 * S, L.postW * 0.5 + 0.004 * S);
    animGroup.add(ledStrip);

    const casterZ = -L.sledD * 0.5 - 0.032 * S;
    const casterBracket = makeMesh(`net_caster_bracket_${tag}`, makeRoundedBox(0.088 * S, 0.046 * S, 0.056 * S, 0.008 * S, 1, 2.5), matSteel);
    casterBracket.position.set(px, L.rWheel + 0.018 * S, casterZ + 0.018 * S);
    animGroup.add(casterBracket);

    for (const cx of [-0.032 * S, 0.032 * S]) {
      const wTag = cx < 0 ? 'i' : 'o';
      const wheel = makeMesh(`net_caster_wheel_${tag}_${wTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(px + cx, L.rWheel, casterZ);
      const hub = makeMesh(`net_caster_hub_${tag}_${wTag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(px + cx, L.rWheel, casterZ);
      animGroup.add(wheel, hub);
    }
  }
  sledGeo.dispose(); footPadGeo.dispose(); postGeo.dispose(); flangeGeo.dispose();
  capGeo.dispose(); boltGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();
  pulleyGeo.dispose(); bumperGeo.dispose();

  const crossBar = markNamedPart(makeMesh('net_base_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(L.spanW - L.sledW + 0.036 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, L.smooth)), matPost));
  crossBar.position.set(0, L.sledCenterY - 0.004 * S, 0);
  animGroup.add(crossBar);

  const centerAnchorPlate = makeMesh('net_center_anchor_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.12 * S, 0.006 * S, 1, 2.6)), matSteel);
  centerAnchorPlate.position.set(0, L.sledCenterY + 0.022 * S, 0);
  animGroup.add(centerAnchorPlate);

  const matCourtBadge = makeCanvasDecal('mat_court_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5F4EE';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COURT 01', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#39E68C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PRO GYM NET', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  const plaqueFrame = makeMesh('court_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.135 * S, 0.016 * S, 0.004 * S, 1, 2.5)), matSteel);
  plaqueFrame.position.set(-L.postX, 0.68 * S, L.postW * 0.5 + 0.006 * S);
  animGroup.add(plaqueFrame);
  mountSurfaceDecal('court_plaque_face', plaqueFrame, matCourtBadge, [0.068 * S, 0.118 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const winchBox = markNamedPart(makeMesh('winch_housing', bakeConvexEdgeHighlight(makeRecessedPanel(0.068 * S, 0.16 * S, 0.092 * S, 0.014 * S, 0.022 * S, 0.006 * S, { upAxis: '+x' })), matSteel));
  winchBox.position.set(L.postX + L.postW * 0.5 + 0.028 * S, L.winchY, 0);
  animGroup.add(winchBox);

  const cogPts = makeCogPoints(12, 0.044 * S, 0.032 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('winch_ratchet_gear', cogGeo, matBrass));
  ratchetGear.position.set(L.postX + L.postW * 0.5 + 0.066 * S, L.winchY, 0);
  animGroup.add(ratchetGear);
  cogGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.postX + L.postW * 0.5 + 0.078 * S, L.winchY, 0], {
    role: 'winch_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: crankTurn
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [crankTurn * Math.PI * 1.5, 0, 0] });

  const crankHub = makeMesh('winch_crank_hub', makeLatheProfile([[0, -0.014 * S], [0.018 * S, -0.014 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]], 10), matSteel);
  crankHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(crankHub);
  makeStrutBetween('winch_crank_arm', [0.006 * S, 0, 0], [0.016 * S, -0.135 * S, 0], 0.011 * S, matSteel, { parent: leverOffset, embed: 0.008 * S, radialSeg: 8 });
  const gripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.004 * S], [0.018 * S, 0.022 * S],
    [0.016 * S, 0.064 * S], [0.019 * S, 0.088 * S], [0, 0.094 * S]
  ], 10);
  const crankGrip = makeMesh('winch_crank_grip', gripGeo, matRubber);
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.012 * S, -0.135 * S, 0);
  leverOffset.add(crankGrip);
  gripGeo.dispose();

  const catSamples = 16;
  const cablePts = [];
  const headbandPts = [];
  for (let i = 0; i <= catSamples; i++) {
    const t = i / catSamples;
    const x = -L.netHalfW + t * (L.netHalfW * 2);
    const y = evalCatenaryY(x);
    cablePts.push([x, y, 0]);
    headbandPts.push([x, y - L.headbandH * 0.35, 0]);
  }
  cablePts.unshift([-L.postX + L.postW * 0.35, L.yNetPostTop, 0]);
  cablePts.push([L.postX - L.postW * 0.35, L.yNetPostTop, 0]);

  const cableMesh = markNamedPart(makeMesh('net_top_cable', makeTaperedTube(cablePts, 0.0055 * S, 20, 6), matSteel));
  animGroup.add(cableMesh);

  const headbandGeo = makeTaperedTube(headbandPts, L.headbandH * 0.5, 20, 8, {
    profile: 'rect', aspect: 0.34, normalHint: [0, 0, 1], capEnds: true
  });
  const headbandMesh = markNamedPart(makeMesh('net_top_headband', headbandGeo, matCanvas));
  animGroup.add(headbandMesh);

  const botTapePts = [[-L.netHalfW, L.yNetBot, 0], [0, L.yNetBot, 0], [L.netHalfW, L.yNetBot, 0]];
  const botTape = markNamedPart(makeMesh('net_bottom_tape', makeTaperedTube(botTapePts, 0.016 * S, 10, 6, { profile: 'rect', aspect: 0.45, normalHint: [0, 0, 1], capEnds: true }), matRubber));
  animGroup.add(botTape);

  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const sx = sgn * L.netHalfW;
    const sideH = L.yNetPostTop - L.yNetBot - L.headbandH * 0.35;
    const sideTape = makeMesh(`net_side_tape_${tag}`, makeRoundedBox(0.032 * S, sideH, 0.018 * S, 0.005 * S, 1, 2.5), matRubber);
    sideTape.position.set(sx, L.yNetBot + sideH * 0.5, 0);
    animGroup.add(sideTape);

    for (let li = 0; li < 4; li++) {
      const ly = L.yNetBot + 0.08 * S + (li / 3) * (sideH - 0.16 * S);
      makeStrutBetween(
        `net_lacing_${tag}_${li + 1}`,
        [sx, ly, 0],
        [sgn * (L.postX - L.postW * 0.42), ly, 0],
        0.006 * S, matCord, { parent: animGroup, embed: 0.008 * S, radialSeg: 5 }
      );
    }
  }

  const hRows = 6;
  for (let r = 1; r <= hRows; r++) {
    const frac = r / (hRows + 1);
    const rowPts = [];
    for (let i = 0; i <= 12; i++) {
      const x = -L.netHalfW + (i / 12) * (L.netHalfW * 2);
      const yTop = evalCatenaryY(x) - L.headbandH * 0.62;
      const y = L.yNetBot + frac * (yTop - L.yNetBot);
      rowPts.push([x, y, 0.0025 * S]);
    }
    const hCord = makeMesh(`net_cord_h_${r}`, makeTaperedTube(rowPts, 0.0042 * S, 14, 5), matCord, false);
    animGroup.add(hCord);
  }

  const vCols = Math.max(11, Math.round(netSpan * 4.5));
  for (let c = 1; c < vCols; c++) {
    const x = -L.netHalfW + (c / vCols) * (L.netHalfW * 2);
    if (Math.abs(x) < 0.04 * S) continue;
    const yTop = evalCatenaryY(x) - L.headbandH * 0.55;
    makeStrutBetween(
      `net_cord_v_${c}`,
      [x, L.yNetBot, -0.0025 * S],
      [x, yTop, -0.0025 * S],
      0.0038 * S, matCord, { parent: animGroup, embed: 0.008 * S, radialSeg: 4, shadow: false }
    );
  }

  const strapH = L.yNetCenterTop - L.sledCenterY - 0.012 * S;
  const centerStrap = markNamedPart(makeMesh('net_center_strap', makeRoundedBox(0.052 * S, strapH, 0.028 * S, 0.006 * S, 1, 2.5), matCanvas));
  centerStrap.position.set(0, L.sledCenterY + 0.024 * S + strapH * 0.5, 0);
  const centerBuckle = makeMesh('net_center_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.6)), matSteel);
  centerBuckle.position.set(0, L.yNetBot + 0.24 * S, 0);
  animGroup.add(centerStrap, centerBuckle);

  if (hasBallCaddy) {
    const basketW = 0.28 * S;
    const basketH = 0.24 * S;
    const basketD = 0.28 * S;
    const basket = markNamedPart(makeMesh('ball_caddy_basket', makeRecessedPanel(basketW, basketH, basketD, 0.022 * S, basketH * 0.76, 0.008 * S, { upAxis: '+y' }), matSteel));
    basket.position.set(L.caddyX, L.caddyY, L.caddyZ);
    animGroup.add(basket);

    const caddyFootGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const topX = L.caddyX + sx * (basketW * 0.5 - 0.028 * S);
        const topZ = L.caddyZ + sz * (basketD * 0.5 - 0.028 * S);
        const botX = L.caddyX + sx * (basketW * 0.5 + 0.018 * S);
        const botZ = L.caddyZ + sz * (basketD * 0.5 + 0.018 * S);
        makeStrutBetween(`ball_caddy_leg_${lTag}`, [botX, 0.012 * S, botZ], [topX, L.caddyY - basketH * 0.42, topZ], 0.010 * S, matPost, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
        const cFoot = makeMesh(`ball_caddy_foot_${lTag}`, caddyFootGeo, matRubber);
        cFoot.position.set(botX, 0.011 * S, botZ);
        animGroup.add(cFoot);
      }
    }
    caddyFootGeo.dispose();

    const rBall = 0.034 * S;
    const ballGeo = makeSmoothBlob(rBall, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, seed: 11 });
    const ballOffsets = [
      [-0.055, 0.02, -0.045], [0.052, 0.02, -0.048],
      [-0.048, 0.02, 0.052], [0.054, 0.02, 0.046], [0.0, 0.068, 0.0]
    ];
    for (let bi = 0; bi < ballOffsets.length; bi++) {
      const [bx, by, bz] = ballOffsets[bi];
      const ball = makeMesh(`tennis_ball_${bi + 1}`, ballGeo, matBall);
      ball.position.set(L.caddyX + bx * S, L.caddyY - 0.01 * S + by * S, L.caddyZ + bz * S);
      animGroup.add(ball);
    }
    ballGeo.dispose();

    addSocket('interior_socket', animGroup, [L.caddyX, L.caddyY + 0.08 * S, L.caddyZ], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addSocket('court_center', animGroup, [0, L.yNetCenterTop + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('post_top_l', animGroup, [-L.postX, L.postH + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('post_top_r', animGroup, [L.postX, L.postH + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.postH * 0.5, 0],
    halfExtents: [L.postX + L.postW * 0.6, L.postH * 0.5, 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sled_l',
    type: 'box',
    parentNode: animGroup,
    center: [-L.postX, L.sledCenterY, -0.02 * S],
    halfExtents: [L.sledW * 0.55, L.sledH * 0.65, L.sledD * 0.54],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sled_r',
    type: 'box',
    parentNode: animGroup,
    center: [L.postX, L.sledCenterY, -0.02 * S],
    halfExtents: [L.sledW * 0.55, L.sledH * 0.65, L.sledD * 0.54],
    layer: 'prop'
  });
  if (hasBallCaddy) {
    addCollider({
      name: 'col_ball_caddy',
      type: 'box',
      parentNode: animGroup,
      center: [L.caddyX, (L.caddyY + 0.12 * S) * 0.5, L.caddyZ],
      halfExtents: [0.16 * S, (L.caddyY + 0.12 * S) * 0.5, 0.16 * S],
      layer: 'prop'
    });
  }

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