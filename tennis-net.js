// Asset: tennis_net | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized tournament tennis net with catenary headband, 3D braided cord lattice, winch crank, singles sticks, and court accessories.

export const meta = {
  id: 'tennis_net',
  name: 'Tournament Tennis Net',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_barrier', 'court_divider', 'customizable_colorway'],
  sceneTags: ['tennis', 'net', 'sports', 'court', 'minigame', 'prop', 'tournament'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of net headband for trophy, ball, or VFX impact signifier',
    slot_1: 'Left post outer mount for ball basket or towel hook',
    slot_2: 'Right post outer mount for court scoreboard or water bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'wimbledon_green',
      options: ['wimbledon_green', 'us_open_blue', 'roland_clay']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    netSpan: {
      type: 'number',
      group: 'proportion',
      default: 4.0,
      min: 2.8,
      max: 5.2,
      step: 0.2
    },
    hasSinglesSticks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNetSensorAndBalls: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Championship Grass Net',
      values: { colorway: 'wimbledon_green', accentColor: '', netSpan: 4.0, hasSinglesSticks: true, hasNetSensorAndBalls: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Practice Net',
      values: { colorway: 'us_open_blue', accentColor: '', netSpan: 2.8, hasSinglesSticks: false, hasNetSensorAndBalls: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Slam Doubles Net',
      values: { colorway: 'roland_clay', accentColor: '', netSpan: 5.2, hasSinglesSticks: true, hasNetSensorAndBalls: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Session Pro Net',
      values: { colorway: 'us_open_blue', accentColor: '#00E5FF', netSpan: 4.2, hasSinglesSticks: true, hasNetSensorAndBalls: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clay Singles Classic',
      values: { colorway: 'roland_clay', accentColor: '#FF9E2C', netSpan: 3.6, hasSinglesSticks: true, hasNetSensorAndBalls: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tennis_racket_pro',
    'tennis_ball_hopper',
    'umpire_high_chair',
    'court_scoreboard_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['wimbledon_green', 'us_open_blue', 'roland_clay'], 'wimbledon_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const netSpan = clamp(options.netSpan, 2.8, 5.2, 4.0);
  const hasSinglesSticks = options.hasSinglesSticks !== undefined ? Boolean(options.hasSinglesSticks) : true;
  const hasNetSensorAndBalls = options.hasNetSensorAndBalls !== undefined ? Boolean(options.hasNetSensorAndBalls) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, netSpan, hasSinglesSticks, hasNetSensorAndBalls, nightMode, scale: scaleVal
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
    wimbledon_green: { post: '#1E5B3A', band: '#F5F7F2', cord: '#252B31', brass: '#D4A24C', steel: '#BCC7D2', rubber: '#2C3138', led: '#39E58C', badgeBg: '#17432B' },
    us_open_blue:    { post: '#2458A8', band: '#F4F8FC', cord: '#1F252E', brass: '#D9AE54', steel: '#C4CFD9', rubber: '#272C34', led: '#00E5FF', badgeBg: '#1A3E78' },
    roland_clay:     { post: '#3B4A42', band: '#FAF5EB', cord: '#2A2724', brass: '#D49A42', steel: '#B9C1C8', rubber: '#322C29', led: '#FF9E2C', badgeBg: '#A64B2A' }
  };
  const pal = PALETTES[colorway] || PALETTES.wimbledon_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const span = netSpan * S;
  const halfSpan = span * 0.5;
  const postH = 1.08 * S;
  const centerH = 0.92 * S;
  const netTopAtPost = 1.035 * S;
  const netBotY = 0.058 * S;
  const rPost = 0.050 * S;
  const rBase = 0.138 * S;
  const baseH = 0.064 * S;
  const bandH = 0.072 * S;
  const bandThick = 0.028 * S;
  const sideBandW = 0.056 * S;
  const centerStrapW = 0.056 * S;
  const netEndX = halfSpan - rPost - 0.026 * S;
  const rCordH = 0.0062 * S;
  const rCordV = 0.0044 * S;
  const rCable = 0.0055 * S;
  const rPulley = 0.024 * S;
  const rStick = 0.017 * S;
  const rBall = 0.044 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, span, halfSpan, postH, centerH, netTopAtPost, netBotY,
    rPost, rBase, baseH, bandH, bandThick, sideBandW, centerStrapW,
    netEndX, rCordH, rCordV, rCable, rPulley, rStick, rBall, smoothness
  });

  const evalCatenaryY = (x) => {
    const u = Math.min(1, Math.abs(x) / Math.max(0.001, L.netEndX));
    return L.centerH + (L.netTopAtPost - L.centerH) * (u * u);
  };

  const matPost = makeMat('mat_post_paint', 'primary_surface', { color: pal.post, roughness: 0.42, metalness: 0.12 });
  const matCanvas = makeMat('mat_canvas_band', 'primary_surface', { color: pal.band, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
  const matCord = makeMat('mat_net_cord', 'cloth_accent', { color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_brass_buckle', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', { color: pal.rubber, roughness: 0.78, metalness: 0.02, microKind: 'rubber' });
  const matBall = makeMat('mat_tennis_ball', 'cloth_accent', { color: '#D6F03A', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.wimbledon_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_post_paint) matByName.mat_post_paint.color.set(p.post);
    if (matByName.mat_canvas_band) matByName.mat_canvas_band.color.set(p.band);
    if (matByName.mat_net_cord) matByName.mat_net_cord.color.set(p.cord);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_brass_buckle) matByName.mat_brass_buckle.color.set(p.brass);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(lHex);
      setDayEmissive(matByName.mat_led_accent, lHex, 0.20);
      setNightEmissive(matByName.mat_led_accent, lHex, 1.45);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.42], [L.rBase * 0.86, L.baseH * 0.68],
    [L.rPost * 1.45, L.baseH * 0.72], [L.rPost * 1.38, L.baseH], [0, L.baseH]
  ], 16));
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.30, 0.022 * S], [L.rPost * 1.24, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const postGeo = makeLatheProfile([
    [0, L.baseH * 0.65], [L.rPost * 1.06, L.baseH * 0.65], [L.rPost, L.baseH * 1.35],
    [L.rPost, L.postH - 0.045 * S], [L.rPost * 0.94, L.postH], [0, L.postH]
  ], 16);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.12, 0], [L.rPost * 1.16, 0.018 * S], [L.rPost * 1.02, 0.042 * S],
    [L.rPost * 0.68, 0.058 * S], [0, 0.064 * S]
  ], 16);
  const ledRingGeo = new THREE.TorusGeometry(L.rPost * 1.08, 0.0085 * S, 8, 18);
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.018 * S, 6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, L.smoothness));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.046 * S, 0.042 * S, 0.008 * S, 1, L.smoothness));
  const pulleyGeo = makeLatheProfile([
    [0, -0.011 * S], [L.rPulley, -0.011 * S], [L.rPulley * 0.78, 0], [L.rPulley, 0.011 * S], [0, 0.011 * S]
  ], 14);

  let postLMesh = null;
  let postRMesh = null;

  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const px = sx * L.halfSpan;
    const plinth = markNamedPart(makeMesh(`net_plinth_${sideTag}`, plinthGeo, matRubber));
    plinth.position.set(px, 0, 0);
    animGroup.add(plinth);

    const post = markNamedPart(makeMesh(`net_post_${sideTag}`, postGeo, matPost));
    post.position.set(px, 0, 0);
    animGroup.add(post);
    if (sx < 0) postLMesh = post; else postRMesh = post;

    const midCollar = makeMesh(`net_post_collar_${sideTag}`, collarGeo, matSteel);
    midCollar.position.set(px, L.postH * 0.14, 0);
    animGroup.add(midCollar);

    const cap = markNamedPart(makeMesh(`net_post_cap_${sideTag}`, capGeo, matSteel));
    cap.position.set(px, L.postH - 0.010 * S, 0);
    animGroup.add(cap);

    const ledRing = makeMesh(`net_post_led_${sideTag}`, ledRingGeo, matLed, false);
    ledRing.rotation.x = Math.PI / 2;
    ledRing.position.set(px, L.postH - 0.008 * S, 0);
    animGroup.add(ledRing);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`net_bolt_${sideTag}_${bi}`, boltGeo, matBrass);
      bolt.position.set(px + Math.cos(ang) * L.rBase * 0.74, L.baseH * 0.44, Math.sin(ang) * L.rBase * 0.74);
      animGroup.add(bolt);
    }

    const innerX = px - sx * (L.rPost + 0.016 * S);
    makeStrutBetween(`net_lacing_rod_${sideTag}`, [innerX, L.netBotY + 0.015 * S, 0], [innerX, L.netTopAtPost - 0.03 * S, 0], 0.007 * S, matSteel, { radialSeg: 8, parent: animGroup });

    for (const [bi, by] of [[1, 0.16], [2, 0.52], [3, 0.88]]) {
      const brk = makeMesh(`net_lacing_bracket_${sideTag}_${bi}`, bracketGeo, matSteel);
      brk.position.set(px - sx * (L.rPost + 0.005 * S), L.postH * by, 0);
      animGroup.add(brk);
    }

    const clevis = makeMesh(`net_pulley_clevis_${sideTag}`, clevisGeo, matSteel);
    clevis.position.set(px - sx * (L.rPost * 0.78), L.netTopAtPost + 0.008 * S, 0);
    animGroup.add(clevis);

    const pulley = makeMesh(`net_pulley_wheel_${sideTag}`, pulleyGeo, matBrass);
    pulley.rotation.x = Math.PI / 2;
    pulley.position.set(px - sx * (L.rPost + 0.012 * S), L.netTopAtPost + 0.010 * S, 0);
    animGroup.add(pulley);
  }
  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose(); capGeo.dispose();
  ledRingGeo.dispose(); boltGeo.dispose(); bracketGeo.dispose(); clevisGeo.dispose(); pulleyGeo.dispose();

  const winchY = L.postH * 0.68;
  const winchX = L.halfSpan + L.rPost + 0.022 * S;
  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.135 * S, 0.082 * S, 0.014 * S, 2, L.smoothness));
  const gearbox = markNamedPart(makeMesh('net_winch_gearbox', gearboxGeo, matSteel));
  gearbox.position.set(winchX, winchY, 0);
  animGroup.add(gearbox);
  gearboxGeo.dispose();

  const gearPts = makeCogPoints(12, 0.044 * S, 0.033 * S, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const ratchetGear = markNamedPart(makeMesh('net_winch_ratchet', gearGeo, matBrass));
  ratchetGear.position.set(winchX + 0.006 * S, winchY, 0.044 * S);
  animGroup.add(ratchetGear);
  gearGeo.dispose();

  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [winchX + 0.042 * S, winchY, 0], {
    role: 'winch_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_rest_offset', { rot: [0.42, 0, 0] });

  const crankArmGeo = makeTaperedTube([
    [-0.012 * S, 0, 0], [0.026 * S, 0, 0], [0.038 * S, -0.055 * S, 0.048 * S], [0.044 * S, -0.115 * S, 0.082 * S]
  ], [0.013 * S, 0.012 * S, 0.010 * S, 0.010 * S], 12, 8, { profile: 'round' });
  const crankArm = makeMesh('net_crank_arm', crankArmGeo, matSteel);
  crankOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.018 * S, 0.020 * S], [0.018 * S, 0.072 * S], [0.013 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const crankGrip = makeMesh('net_crank_grip', crankGripGeo, matRubber);
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.038 * S, -0.115 * S, 0.082 * S);
  crankOffset.add(crankGrip);
  crankGripGeo.dispose();

  const plaqueY = L.postH * 0.68;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.145 * S, 0.095 * S, 0.008 * S, 2, L.smoothness));
  const plaqueMesh = markNamedPart(makeMesh('net_court_plaque', plaqueGeo, matSteel));
  plaqueMesh.position.set(-L.halfSpan - L.rPost - 0.008 * S, plaqueY, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCourtDecal = makeCanvasDecal('mat_court_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F5F7F2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(20, 22, w - 40, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COURT', w * 0.5, h * 0.48, w - 36);
    ctx2d.fillStyle = '#D6F03A';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('01', w * 0.5, h * 0.78, w - 36);
  }, { width: 192, height: 256, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('net_court_plaque_decal', plaqueMesh, matCourtDecal, [0.078 * S, 0.126 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const headbandPts = [];
  const headSegs = 20;
  for (let i = 0; i <= headSegs; i++) {
    const t = i / headSegs;
    const x = -L.netEndX + t * (2 * L.netEndX);
    headbandPts.push([x, evalCatenaryY(x), 0]);
  }
  const headbandGeo = makeTaperedTube(headbandPts, L.bandThick * 0.5, 24, 8, {
    profile: 'rect',
    aspect: L.bandH / L.bandThick,
    squareness: 0.65,
    normalHint: [0, 1, 0]
  });
  const headbandMesh = markNamedPart(makeMesh('net_headband', headbandGeo, matCanvas));
  animGroup.add(headbandMesh);
  headbandGeo.dispose();

  const bottomHemGeo = makeTaperedTube([
    [-L.netEndX, L.netBotY, 0], [0, L.netBotY, 0], [L.netEndX, L.netBotY, 0]
  ], L.bandThick * 0.36, 12, 8, { profile: 'rect', aspect: 1.5, squareness: 0.6, normalHint: [0, 1, 0] });
  const bottomHemMesh = markNamedPart(makeMesh('net_bottom_hem', bottomHemGeo, matCord));
  animGroup.add(bottomHemMesh);
  bottomHemGeo.dispose();

  const sideBandH = L.netTopAtPost - L.netBotY;
  const sideBandGeo = makeRoundedBox(L.sideBandW, sideBandH, L.bandThick * 0.76, 0.008 * S, 1, L.smoothness);
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const sb = makeMesh(`net_side_band_${tag}`, sideBandGeo, matCord);
    sb.position.set(sx * (L.netEndX - L.sideBandW * 0.35), L.netBotY + sideBandH * 0.5, 0);
    animGroup.add(sb);

    const cablePts = sx > 0
      ? [[L.netEndX - 0.02 * S, L.netTopAtPost + 0.010 * S, 0], [L.halfSpan - L.rPost - 0.012 * S, L.netTopAtPost + 0.016 * S, 0], [L.halfSpan + L.rPost * 0.65, L.netTopAtPost - 0.02 * S, 0], [winchX, winchY + 0.04 * S, 0]]
      : [[-L.netEndX + 0.02 * S, L.netTopAtPost + 0.010 * S, 0], [-L.halfSpan + L.rPost + 0.012 * S, L.netTopAtPost + 0.016 * S, 0], [-L.halfSpan - L.rPost * 0.55, L.netTopAtPost - 0.05 * S, 0], [-L.halfSpan - L.rPost * 0.85, plaqueY + 0.09 * S, 0]];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 12, 6, { profile: 'round' });
    animGroup.add(makeMesh(`net_tension_cable_${tag}`, cableGeo, matSteel));
    cableGeo.dispose();
  }
  sideBandGeo.dispose();

  const hRows = 6;
  for (let row = 1; row <= hRows; row++) {
    const frac = row / (hRows + 1);
    const rowPts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const x = -L.netEndX + t * (2 * L.netEndX);
      const topY = evalCatenaryY(x) - L.bandH * 0.45;
      const y = L.netBotY + (topY - L.netBotY) * frac;
      rowPts.push([x, y, 0]);
    }
    const rowGeo = makeTaperedTube(rowPts, L.rCordH, 16, 6, { profile: 'round' });
    animGroup.add(makeMesh(`net_cord_h_${row}`, rowGeo, matCord));
    rowGeo.dispose();
  }

  const vCols = Math.max(12, Math.round(netSpan * 4.5));
  const innerSpan = (L.netEndX - L.sideBandW * 0.7) * 2;
  for (let col = 1; col < vCols; col++) {
    const x = -innerSpan * 0.5 + (col / vCols) * innerSpan;
    if (Math.abs(x) < L.centerStrapW * 0.45) continue;
    const topY = evalCatenaryY(x) - L.bandH * 0.40;
    makeStrutBetween(`net_cord_v_${col}`, [x, L.netBotY, 0], [x, topY, 0], L.rCordV, matCord, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
  }

  const anchorPlateGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.016 * S], [0.048 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const anchorPlate = markNamedPart(makeMesh('net_center_anchor_plate', anchorPlateGeo, matSteel));
  anchorPlate.position.set(0, 0, 0);
  animGroup.add(anchorPlate);
  anchorPlateGeo.dispose();

  const anchorRing = makeMesh('net_center_anchor_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14), matBrass);
  anchorRing.position.set(0, 0.024 * S, 0);
  animGroup.add(anchorRing);

  const strapTopY = L.centerH + L.bandH * 0.52;
  const strapH = strapTopY - 0.024 * S;
  const strapGeo = makeRoundedBox(L.centerStrapW, strapH, L.bandThick + 0.014 * S, 0.007 * S, 1, L.smoothness);
  const centerStrap = markNamedPart(makeMesh('net_center_strap', strapGeo, matCanvas));
  centerStrap.position.set(0, 0.024 * S + strapH * 0.5, 0);
  animGroup.add(centerStrap);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.centerStrapW + 0.018 * S, 0.056 * S, 0.018 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }));
  for (const [bTag, sz] of [['f', 1], ['b', -1]]) {
    const buckle = makeMesh(`net_center_buckle_${bTag}`, buckleGeo, matBrass);
    buckle.position.set(0, L.centerH * 0.56, sz * (L.bandThick * 0.5 + 0.014 * S));
    if (sz < 0) buckle.rotation.y = Math.PI;
    animGroup.add(buckle);
  }
  buckleGeo.dispose();

  if (hasSinglesSticks) {
    const stickX = L.halfSpan * 0.74;
    const stickTopY = evalCatenaryY(stickX) - L.bandH * 0.42;
    const stickBootGeo = makeLatheProfile([
      [0, 0], [L.rStick * 1.85, 0], [L.rStick * 1.75, 0.026 * S], [L.rStick * 1.25, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const stickShaftGeo = makeLatheProfile([
      [0, 0.036 * S], [L.rStick, 0.036 * S], [L.rStick * 0.92, stickTopY], [0, stickTopY]
    ], 12);

    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
      const xPos = sx * stickX;
      const boot = makeMesh(`singles_stick_boot_${tag}`, stickBootGeo, matRubber);
      boot.position.set(xPos, 0, 0);
      animGroup.add(boot);

      const shaft = markNamedPart(makeMesh(`singles_stick_${tag}`, stickShaftGeo, matSteel));
      shaft.position.set(xPos, 0, 0);
      animGroup.add(shaft);

      makeStrutBetween(`singles_fork_f_${tag}`, [xPos, stickTopY - 0.015 * S, 0], [xPos, stickTopY + 0.045 * S, L.bandThick * 0.62], 0.007 * S, matBrass, { radialSeg: 8, parent: animGroup });
      makeStrutBetween(`singles_fork_b_${tag}`, [xPos, stickTopY - 0.015 * S, 0], [xPos, stickTopY + 0.045 * S, -L.bandThick * 0.62], 0.007 * S, matBrass, { radialSeg: 8, parent: animGroup });
    }
    stickBootGeo.dispose(); stickShaftGeo.dispose();
  }

  if (hasNetSensorAndBalls) {
    const sensorX = L.halfSpan - L.rPost - 0.012 * S;
    const sensorY = L.netTopAtPost - 0.14 * S;
    const sensorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.054 * S, 0.088 * S, 0.044 * S, 0.010 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }));
    const sensorBox = markNamedPart(makeMesh('net_let_sensor', sensorGeo, matRubber));
    sensorBox.position.set(sensorX, sensorY, 0.032 * S);
    animGroup.add(sensorBox);
    sensorGeo.dispose();

    const sensorLed = makeMesh('net_let_sensor_led', new THREE.SphereGeometry(0.012 * S, 10, 8), matLed, false);
    sensorLed.position.set(sensorX, sensorY + 0.012 * S, 0.050 * S);
    animGroup.add(sensorLed);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
    const seamGeo = new THREE.TorusGeometry(L.rBall * 0.96, 0.0032 * S, 6, 18);
    const ballPositions = [
      [-L.halfSpan + L.rBase + L.rBall + 0.045 * S, L.rBall, 0.16 * S, 0.3],
      [-L.halfSpan + L.rBase + L.rBall * 3.5 + 0.075 * S, L.rBall, 0.22 * S, 1.4],
      [-L.halfSpan + L.rBase + L.rBall * 2.1 + 0.065 * S, L.rBall, 0.06 * S, 2.5]
    ];
    for (let bi = 0; bi < ballPositions.length; bi++) {
      const [bx, by, bz, brot] = ballPositions[bi];
      const ball = makeMesh(`tennis_ball_${bi + 1}`, ballGeo, matBall);
      ball.position.set(bx, by, bz);
      animGroup.add(ball);

      const seam = makeMesh(`tennis_ball_seam_${bi + 1}`, seamGeo, matCanvas, false);
      seam.position.set(bx, by, bz);
      seam.rotation.set(brot, brot * 0.7, 0.5);
      animGroup.add(seam);
    }
    ballGeo.dispose(); seamGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.centerH + L.bandH * 0.52, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [-L.halfSpan - L.rPost - 0.04 * S, L.postH * 0.55, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.halfSpan + L.rPost + 0.04 * S, L.postH * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([headbandMesh, bottomHemMesh, centerStrap], {
    name: 'col_net_barrier',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (postLMesh) {
    addAutoCollider(postLMesh, {
      name: 'col_post_l',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (postRMesh) {
    addAutoCollider(postRMesh, {
      name: 'col_post_r',
      type: 'capsule',
      parentNode: animGroup,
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