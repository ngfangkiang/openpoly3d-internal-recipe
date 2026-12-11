// Asset: toy_bowling_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Style: vinyl_chibi
// Glossy toy bowling ball with recessed rubber finger holes, star studs, rear valve badge, optional LED glow & wooden display cradle.

export const meta = {
  id: 'toy_bowling_ball',
  name: 'Toy Bowling Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rollable_toy', 'minigame_prop', 'customizable_colorway'],
  sceneTags: ['toy', 'bowling', 'ball', 'arcade', 'minigame', 'casual', 'sport', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Geometric center of the bowling ball for pickup attachment, rolling trails, or impact VFX',
    top_stack: 'Top crown of the bowling ball for stacking small props, stickers, or trophy toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_cherry',
      options: ['arcade_cherry', 'cosmic_cobalt', 'sunny_bumble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.20,
      max: 0.36,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    starStudCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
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
      label: 'Arcade Cherry Hero',
      values: { colorway: 'arcade_cherry', accentColor: '', ballRadius: 0.28, hasDisplayStand: true, starStudCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Floor Ball',
      values: { colorway: 'sunny_bumble', accentColor: '', ballRadius: 0.20, hasDisplayStand: false, starStudCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Trophy Ball',
      values: { colorway: 'cosmic_cobalt', accentColor: '', ballRadius: 0.36, hasDisplayStand: true, starStudCount: 6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cosmic Glow Bowling',
      values: { colorway: 'cosmic_cobalt', accentColor: '#00E5FF', ballRadius: 0.30, hasDisplayStand: true, starStudCount: 6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Street Play Ball',
      values: { colorway: 'sunny_bumble', accentColor: '#FF3B6B', ballRadius: 0.26, hasDisplayStand: false, starStudCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'toy_bowling_pin',
    'arcade_bowling_lane_bumper',
    'mini_trophy_cup',
    'toy_score_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_cherry', 'cosmic_cobalt', 'sunny_bumble'], 'arcade_cherry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballRadius = clamp(options.ballRadius, 0.20, 0.36, 0.28);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const starStudCount = clampInt(options.starStudCount, 0, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballRadius, hasDisplayStand, starStudCount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    arcade_cherry: { shell: '#D93B4E', stripe: '#FFF5E1', rubber: '#2D3542', wood: '#B98452', metal: '#E0B24C', glow: '#FF9E2C' },
    cosmic_cobalt: { shell: '#2B62D9', stripe: '#E8F3FF', rubber: '#262C3A', wood: '#8E603A', metal: '#C4D0DC', glow: '#00E5FF' },
    sunny_bumble:  { shell: '#F2B530', stripe: '#FFF8E8', rubber: '#2E3138', wood: '#9C6B3F', metal: '#D4A24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_cherry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const rThumb = rBall * 0.145;
  const rFinger = rBall * 0.125;
  const rStandOuter = rBall * 0.80;
  const rStandInner = rBall * 0.50;
  const standFootH = 0.022 * S;
  const standH = 0.092 * S;
  const seatContactY = standFootH + standH * 0.82;
  const ballDrop = Math.sqrt(Math.max(0.001, rBall * rBall - rStandInner * rStandInner));
  const ballCenterY = hasDisplayStand
    ? Math.max(rBall + 0.015 * S, seatContactY + ballDrop - 0.008 * S)
    : rBall;
  const rBadge = rBall * 0.24;
  const rValve = rBall * 0.13;

  const L = strictLayout({
    S, rBall, rThumb, rFinger, rStandOuter, rStandInner,
    standFootH, standH, ballCenterY, rBadge, rValve,
    hasDisplayStand, starStudCount
  });

  const matShell = makeMat('mat_ball_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.16,
    metalness: 0.06,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    hdrClearcoat: 0.90,
    aoMode: 'warm',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
  });
  const matStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.34,
    metalness: 0.10,
    aoMode: 'warm'
  });
  const matRubber = makeMat('mat_grip_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHoleCavity = makeMat('mat_hole_cavity', 'stone_mineral', {
    color: '#1A1F28',
    roughness: 0.92,
    metalness: 0.0
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matHardware = makeMat('mat_ball_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_ball_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_cherry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_shell) matByName.mat_ball_shell.color.set(p.shell);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_ball_hardware) matByName.mat_ball_hardware.color.set(p.metal);
    if (matByName.mat_ball_glow) {
      matByName.mat_ball_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ball_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_ball_glow, gHex, 1.45);
    }
  });

  const makeSphericalMount = (name, parent, azDeg, elDeg, radiusOffset = 0) => {
    const az = (azDeg * Math.PI) / 180;
    const el = (elDeg * Math.PI) / 180;
    const nx = Math.cos(el) * Math.sin(az);
    const ny = Math.sin(el);
    const nz = Math.cos(el) * Math.cos(az);
    const g = makeGroup(name);
    const rPos = L.rBall + radiusOffset;
    g.position.set(nx * rPos, ny * rPos, nz * rPos);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz));
    parent.add(g);
    return g;
  };

  const makeStar2D = (rOuter, rInner, points = 5) => {
    const pts = [];
    for (let i = 0; i < points * 2; i++) {
      const ang = (i * Math.PI) / points - Math.PI * 0.5;
      const rad = i % 2 === 0 ? rOuter : rInner;
      pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    return pts;
  };

  const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'rolling_body',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const spherePts = [];
  const latSteps = lodSeg(18, 12);
  for (let i = 0; i <= latSteps; i++) {
    const theta = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const rVal = i === 0 || i === latSteps ? 0 : Math.cos(theta) * L.rBall;
    const yVal = Math.sin(theta) * L.rBall;
    spherePts.push([rVal, yVal]);
  }
  const ballGeo = makeLatheProfile(spherePts, lodSeg(28, 18));
  const ballMesh = markNamedPart(makeMesh('ball_shell', ballGeo, matShell));
  ballPivot.add(ballMesh);
  ballGeo.dispose();

  const stripeHalfH = L.rBall * 0.145;
  const rStripeOut = L.rBall + 0.0055 * S;
  const rStripeIn = L.rBall - 0.012 * S;
  const stripeGeo = makeLatheProfile([
    [rStripeIn, -stripeHalfH],
    [rStripeOut - 0.003 * S, -stripeHalfH],
    [rStripeOut, -stripeHalfH * 0.72],
    [rStripeOut, stripeHalfH * 0.72],
    [rStripeOut - 0.003 * S, stripeHalfH],
    [rStripeIn, stripeHalfH],
    [rStripeIn, -stripeHalfH]
  ], lodSeg(28, 18));
  const stripeMesh = markNamedPart(makeMesh('equator_stripe_band', stripeGeo, matStripe));
  ballPivot.add(stripeMesh);
  stripeGeo.dispose();

  const pinY = stripeHalfH + 0.010 * S;
  const rPinRing = Math.sqrt(Math.max(0.001, L.rBall * L.rBall - pinY * pinY)) + 0.0035 * S;
  const pinGeo = new THREE.TorusGeometry(rPinRing, 0.0055 * S, 8, lodSeg(28, 18));
  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const pinMesh = makeMesh(`pinstripe_${tag}`, pinGeo, matHardware);
    pinMesh.rotation.x = Math.PI * 0.5;
    pinMesh.position.y = sy * pinY;
    ballPivot.add(pinMesh);
  }
  pinGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rBall + 0.0085 * S, 0.0065 * S, 8, lodSeg(28, 18));
  const glowRing = markNamedPart(makeMesh('glow_equator_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI * 0.5;
  ballPivot.add(glowRing);
  glowRingGeo.dispose();

  const holeSpecs = [
    { name: 'thumb', az: 0, el: 22, rHole: L.rThumb },
    { name: 'index', az: -18, el: 45, rHole: L.rFinger },
    { name: 'middle', az: 18, el: 45, rHole: L.rFinger }
  ];
  for (const h of holeSpecs) {
    const holeGroup = makeSphericalMount(`finger_hole_${h.name}_grp`, ballPivot, h.az, h.el, 0);
    const rIn = h.rHole * 0.88;
    const rOut = h.rHole * 1.34;
    const bezelGeo = makeLatheProfile([
      [rIn, -0.020 * S],
      [rOut, -0.020 * S],
      [rOut, 0.003 * S],
      [rOut - 0.005 * S, 0.011 * S],
      [rIn + 0.004 * S, 0.011 * S],
      [rIn, 0.004 * S],
      [rIn, -0.020 * S]
    ], lodSeg(18, 12));
    const bezelMesh = markNamedPart(makeMesh(`finger_bezel_${h.name}`, bezelGeo, matRubber));
    holeGroup.add(bezelMesh);
    bezelGeo.dispose();

    const cavityGeo = makeLatheProfile([
      [0, -0.018 * S],
      [rIn * 0.96, -0.018 * S],
      [rIn * 0.96, 0.001 * S],
      [rIn * 0.62, -0.006 * S],
      [0, -0.009 * S]
    ], lodSeg(16, 12));
    const cavityMesh = makeMesh(`finger_cavity_${h.name}`, cavityGeo, matHoleCavity, false);
    holeGroup.add(cavityMesh);
    cavityGeo.dispose();

    const rimGeo = new THREE.TorusGeometry((rIn + rOut) * 0.5, 0.0038 * S, 6, lodSeg(18, 12));
    const rimMesh = makeMesh(`finger_rim_${h.name}`, rimGeo, matHardware);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.y = 0.011 * S;
    holeGroup.add(rimMesh);
    rimGeo.dispose();
  }

  const starGroup = makeSphericalMount('hero_star_mount', ballPivot, 46, 20, -0.004 * S);
  const starBackGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBall * 0.22, -0.014 * S],
    [L.rBall * 0.22, 0.006 * S],
    [L.rBall * 0.19, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(20, 14));
  const starBackMesh = makeMesh('front_star_backing', starBackGeo, matStripe);
  starGroup.add(starBackMesh);
  starBackGeo.dispose();

  const starPts = makeStar2D(L.rBall * 0.175, L.rBall * 0.078, 5);
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.016 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const starMesh = markNamedPart(makeMesh('front_hero_star', starGeo, matHardware));
  starMesh.position.y = 0.014 * S;
  starGroup.add(starMesh);
  starGeo.dispose();

  const badgeGroup = makeSphericalMount('weight_badge_mount', ballPivot, -44, 20, -0.005 * S);
  const badgeDiscGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBadge, -0.014 * S],
    [L.rBadge, 0.008 * S],
    [L.rBadge * 0.92, 0.013 * S],
    [0, 0.013 * S]
  ], lodSeg(20, 14));
  const badgeDisc = markNamedPart(makeMesh('front_weight_disc', badgeDiscGeo, matHardware));
  badgeGroup.add(badgeDisc);
  badgeDiscGeo.dispose();

  const matWeightDecal = makeCanvasDecal('mat_weight_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93B4E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262C3A';
    ctx2d.font = 'bold 96px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8', w * 0.5, h * 0.44, w * 0.65);
    ctx2d.fillStyle = '#D93B4E';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('TOY BOWL', w * 0.5, h * 0.74, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('front_weight_decal', badgeDisc, matWeightDecal, [L.rBadge * 1.66, L.rBadge * 1.66], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: badgeGroup
  });

  const backGroup = makeSphericalMount('rear_valve_mount', ballPivot, 180, 18, -0.004 * S);
  const valveBezelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rValve * 1.28, -0.014 * S],
    [L.rValve * 1.28, 0.006 * S],
    [L.rValve * 1.05, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12));
  const valveBezel = markNamedPart(makeMesh('back_valve_bezel', valveBezelGeo, matRubber));
  backGroup.add(valveBezel);
  valveBezelGeo.dispose();

  const valveCapGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rValve * 0.68, 0.006 * S],
    [L.rValve * 0.58, 0.016 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const valveCap = makeMesh('back_valve_cap', valveCapGeo, matHardware);
  backGroup.add(valveCap);
  valveCapGeo.dispose();

  const backTagGroup = makeSphericalMount('rear_emblem_mount', ballPivot, 180, -24, -0.004 * S);
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBall * 0.42, 0.018 * S, L.rBall * 0.18, 0.006 * S, 1, 2.5));
  const backPlate = makeMesh('back_plate_badge', backPlateGeo, matStripe);
  backPlate.position.y = 0.004 * S;
  backTagGroup.add(backPlate);
  backPlateGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBall * 0.16, -0.012 * S],
    [L.rBall * 0.16, 0.004 * S],
    [L.rBall * 0.11, 0.010 * S],
    [0, 0.011 * S]
  ], lodSeg(16, 12));
  const crownCap = makeMesh('top_crown_cap', crownGeo, matStripe);
  crownCap.position.y = L.rBall - 0.003 * S;
  ballPivot.add(crownCap);
  crownGeo.dispose();

  if (L.starStudCount > 0) {
    const studGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      makeStar2D(0.026 * S, 0.012 * S, 5), 0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    const lensGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (let i = 0; i < L.starStudCount; i++) {
      const az = 30 + (i * 360) / L.starStudCount;
      const el = i % 2 === 0 ? -18 : 26;
      const studHost = makeSphericalMount(`star_stud_mount_${i + 1}`, ballPivot, az, el, -0.003 * S);
      const stud = makeMesh(`star_stud_${i + 1}`, studGeo, matHardware);
      stud.position.y = 0.005 * S;
      studHost.add(stud);

      const lens = makeMesh(`led_lens_${i + 1}`, lensGeo, matGlow, false);
      lens.scale.set(1, 0.55, 1);
      lens.position.y = 0.013 * S;
      studHost.add(lens);
    }
    studGeo.dispose();
    lensGeo.dispose();
  }

  let standGroup = null;
  if (L.hasDisplayStand) {
    standGroup = makeGroup('display_stand_group');
    animGroup.add(standGroup);

    const standCupGeo = makeLatheProfile([
      [L.rStandInner * 0.94, L.standFootH],
      [L.rStandOuter, L.standFootH],
      [L.rStandOuter * 1.03, L.standFootH + L.standH * 0.28],
      [L.rStandOuter * 0.92, L.standFootH + L.standH],
      [L.rStandInner * 1.08, L.standFootH + L.standH],
      [L.rStandInner * 0.92, L.standFootH + L.standH * 0.58],
      [L.rStandInner * 0.94, L.standFootH]
    ], lodSeg(28, 18));
    const standBase = markNamedPart(makeMesh('stand_base', standCupGeo, matWood));
    standGroup.add(standBase);
    standCupGeo.dispose();

    const cushionGeo = new THREE.TorusGeometry((L.rStandInner + L.rStandOuter * 0.52) * 0.52, 0.013 * S, 8, lodSeg(26, 16));
    const cushion = markNamedPart(makeMesh('stand_cushion_ring', cushionGeo, matRubber));
    cushion.rotation.x = Math.PI * 0.5;
    cushion.position.y = L.standFootH + L.standH * 0.90;
    standGroup.add(cushion);
    cushionGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.standFootH + 0.008 * S, 0.052 * S, 0.008 * S, 1, 2.4));
    for (let f = 0; f < 4; f++) {
      const ang = (f * Math.PI) * 0.5 + Math.PI * 0.25;
      const rFoot = L.rStandOuter * 0.80;
      const foot = makeMesh(`stand_foot_${f + 1}`, footGeo, matRubber);
      foot.position.set(Math.sin(ang) * rFoot, (L.standFootH + 0.008 * S) * 0.5, Math.cos(ang) * rFoot);
      foot.rotation.y = ang;
      standGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStandOuter * 0.62, L.standH * 0.48, 0.022 * S, 0.006 * S, 1, 2.6));
    const plaque = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matHardware));
    plaque.position.set(0, L.standFootH + L.standH * 0.48, L.rStandOuter * 0.99);
    standGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#262C3A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E0B24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#FFF5E1';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STRIKE!', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.20 });
    mountSurfaceDecal('stand_plaque_decal', plaque, matPlaqueDecal, [L.rStandOuter * 0.54, L.standH * 0.36], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: standGroup
    });
  }

  addSocket('pickup_center', ballPivot, [0, 0, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_trail', 'vfx_impact']
  });
  addSocket('top_stack', ballPivot, [0, L.rBall, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_bowling_ball',
    type: 'sphere',
    parentNode: ballPivot,
    center: [0, 0, 0],
    radius: L.rBall,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_display_stand',
      type: 'box',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}