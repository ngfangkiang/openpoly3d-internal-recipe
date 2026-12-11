// Asset: toy_bowling_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi toy bowling ball with recessed finger grips, cosmic LED accents, optional cradle stand, and mini pins.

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
  affordances: ['placeable_floor', 'rollable_toy', 'cosmic_glow', 'customizable_colorway'],
  sceneTags: ['toy', 'bowling', 'ball', 'minigame', 'arcade', 'vinyl', 'casual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the toy bowling ball for stacking mini trophies or VFX badges',
    grip_slot: 'Front-upper finger-grip cluster anchor for carry or trail VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_berry',
      options: ['cosmic_berry', 'arcade_cobalt', 'sunburst_mango']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.16,
      max: 0.28,
      step: 0.02
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMiniPins: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Cosmic Berry Hero Ball',
      values: { colorway: 'cosmic_berry', accentColor: '', ballRadius: 0.22, hasDisplayStand: true, hasMiniPins: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Ball',
      values: { colorway: 'arcade_cobalt', accentColor: '', ballRadius: 0.16, hasDisplayStand: false, hasMiniPins: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Alley Set',
      values: { colorway: 'sunburst_mango', accentColor: '', ballRadius: 0.28, hasDisplayStand: true, hasMiniPins: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cosmic Neon Night Set',
      values: { colorway: 'arcade_cobalt', accentColor: '#00E5FF', ballRadius: 0.22, hasDisplayStand: true, hasMiniPins: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor Strike Trio',
      values: { colorway: 'sunburst_mango', accentColor: '#FF3B6B', ballRadius: 0.24, hasDisplayStand: false, hasMiniPins: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'toy_bowling_pin_set',
    'mini_bowling_lane_segment',
    'arcade_ball_return_rack',
    'vinyl_trophy_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_berry', 'arcade_cobalt', 'sunburst_mango'], 'cosmic_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballRadius = clamp(options.ballRadius, 0.16, 0.28, 0.22);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasMiniPins = options.hasMiniPins !== undefined ? Boolean(options.hasMiniPins) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballRadius, hasDisplayStand, hasMiniPins, nightMode, scale: scaleVal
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
    cosmic_berry:   { ball: '#C93B6B', stripe: '#FFF6E5', stand: '#2F6FD6', rubber: '#2E333B', hardware: '#D4A24C', pin: '#FFF6E5', pinStripe: '#E63946', glow: '#00E5FF' },
    arcade_cobalt:  { ball: '#2F6FD6', stripe: '#FFCA3A', stand: '#3A414A', rubber: '#262B33', hardware: '#B8C4D0', pin: '#EEF5FB', pinStripe: '#FF3B6B', glow: '#00E5FF' },
    sunburst_mango: { ball: '#F28C28', stripe: '#FFF6E5', stand: '#3B8C5A', rubber: '#332C28', hardware: '#D4A24C', pin: '#FFF6E5', pinStripe: '#2F6FD6', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_berry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const standBaseH = 0.044 * S;
  const standRimY = 0.096 * S;
  const ballCenterY = hasDisplayStand ? (standBaseH + rBall) : rBall;
  const dyRim = Math.max(0.01 * S, ballCenterY - standRimY);
  const rStandInner = Math.sqrt(Math.max(0.002 * S * S, rBall * rBall - dyRim * dyRim)) - 0.004 * S;
  const rStandOuter = rStandInner + 0.036 * S;
  const rThumb = rBall * 0.145;
  const rFinger = rBall * 0.118;
  const pinH = rBall * 1.48;
  const rPin = rBall * 0.24;
  const pinOffsetX = Math.max(rBall, hasDisplayStand ? rStandOuter : rBall) + rPin + 0.048 * S;
  const pinOffsetZ = -rBall * 0.46;

  const L = strictLayout({
    S, rBall, standBaseH, standRimY, ballCenterY, rStandInner, rStandOuter,
    rThumb, rFinger, pinH, rPin, pinOffsetX, pinOffsetZ
  });

  const matBall = makeMat('mat_ball_vinyl', 'primary_surface', {
    color: pal.ball, roughness: 0.16, metalness: 0.06,
    clearcoat: 0.65, clearcoatRoughness: 0.14, weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.34, metalness: 0.08
  });
  const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.5
  });
  const matStand = makeMat('mat_stand_body', 'primary_surface', {
    color: pal.stand, roughness: 0.44, metalness: 0.04
  });
  const matHardware = makeMat('mat_hardware_trim', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPin = makeMat('mat_pin_body', 'cloth_accent', {
    color: pal.pin, roughness: 0.24, metalness: 0.04
  });
  const matPinStripe = makeMat('mat_pin_stripe', 'cloth_accent', {
    color: pal.pinStripe, roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_cosmic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_berry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_vinyl) matByName.mat_ball_vinyl.color.set(p.ball);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.stand);
    if (matByName.mat_hardware_trim) matByName.mat_hardware_trim.color.set(p.hardware);
    if (matByName.mat_pin_body) matByName.mat_pin_body.color.set(p.pin);
    if (matByName.mat_pin_stripe) matByName.mat_pin_stripe.color.set(p.pinStripe);
    if (matByName.mat_cosmic_glow) {
      matByName.mat_cosmic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cosmic_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cosmic_glow, gHex, 1.35);
    }
  });

  const upVec = new THREE.Vector3(0, 1, 0);
  const fwdVec = new THREE.Vector3(0, 0, 1);
  const orientOnSphere = (obj, azDeg, elDeg, radiusDist, baseAxis) => {
    const az = THREE.MathUtils.degToRad(azDeg);
    const el = THREE.MathUtils.degToRad(elDeg);
    const nx = Math.sin(az) * Math.cos(el);
    const ny = Math.sin(el);
    const nz = Math.cos(az) * Math.cos(el);
    obj.position.set(nx * radiusDist, ny * radiusDist, nz * radiusDist);
    obj.quaternion.setFromUnitVectors(baseAxis, new THREE.Vector3(nx, ny, nz));
  };

  const makeStarPoints = (rOuter, rInner) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i * Math.PI) / 5 + Math.PI / 2;
      const rad = i % 2 === 0 ? rOuter : rInner;
      pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    return pts;
  };

  const ballRollPivot = markNamedPart(mountPivotAtLocal('ball_roll_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const segBall = lodSeg(26, 16);
  const ballProfile = [];
  const latSteps = 18;
  for (let i = 0; i <= latSteps; i++) {
    const t = i / latSteps;
    const phi = -Math.PI * 0.5 + t * Math.PI;
    const eqGroove = Math.abs(phi) < 0.045 ? -0.0025 * S : 0;
    const rad = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rBall + eqGroove;
    const y = Math.sin(phi) * L.rBall;
    ballProfile.push([Math.max(0, rad), y]);
  }
  const ballGeo = makeLatheProfile(ballProfile, segBall);
  const ballMesh = markNamedPart(makeMesh('ball_shell', ballGeo, matBall));
  ballRollPivot.add(ballMesh);
  ballGeo.dispose();

  const makeBandLathe = (elMinDeg, elMaxDeg, rOutOffset, rInInset) => {
    const a0 = THREE.MathUtils.degToRad(elMinDeg);
    const a1 = THREE.MathUtils.degToRad(elMaxDeg);
    const r0 = L.rBall + rOutOffset;
    const rIn = L.rBall - rInInset;
    const pts = [
      [Math.cos(a0) * rIn, Math.sin(a0) * rIn],
      [Math.cos(a0) * r0, Math.sin(a0) * r0],
      [Math.cos((a0 + a1) * 0.5) * (r0 + 0.0015 * S), Math.sin((a0 + a1) * 0.5) * (r0 + 0.0015 * S)],
      [Math.cos(a1) * r0, Math.sin(a1) * r0],
      [Math.cos(a1) * rIn, Math.sin(a1) * rIn]
    ];
    return makeLatheProfile(pts, segBall);
  };

  const eqBandGeo = makeBandLathe(-7.0, 7.0, 0.005 * S, 0.012 * S);
  const eqBandMesh = markNamedPart(makeMesh('ball_equator_band', eqBandGeo, matStripe));
  ballRollPivot.add(eqBandMesh);
  eqBandGeo.dispose();

  const upperPinGeo = makeBandLathe(8.5, 11.2, 0.0065 * S, 0.010 * S);
  const upperPinMesh = makeMesh('ball_pinstripe_upper', upperPinGeo, matHardware);
  ballRollPivot.add(upperPinMesh);
  upperPinGeo.dispose();

  const lowerPinGeo = makeBandLathe(-11.2, -8.5, 0.0065 * S, 0.010 * S);
  const lowerPinMesh = makeMesh('ball_pinstripe_lower', lowerPinGeo, matHardware);
  ballRollPivot.add(lowerPinMesh);
  lowerPinGeo.dispose();

  const segHole = lodSeg(16, 10);
  const fingerSpecs = [
    ['thumb', 0, 25, L.rThumb],
    ['index', -18, 50, L.rFinger],
    ['middle', 18, 50, L.rFinger]
  ];
  for (const [tag, azDeg, elDeg, rHole] of fingerSpecs) {
    const rOuterBezel = rHole * 1.32;
    const rInnerLip = rHole * 0.88;
    const bezelGeo = makeLatheProfile([
      [rInnerLip, -0.016 * S],
      [rOuterBezel, -0.016 * S],
      [rOuterBezel * 1.04, 0.003 * S],
      [rHole * 1.08, 0.010 * S],
      [rInnerLip, 0.006 * S],
      [rInnerLip, -0.016 * S]
    ], segHole);
    const bezelMesh = markNamedPart(makeMesh(`finger_bezel_${tag}`, bezelGeo, matStripe));
    orientOnSphere(bezelMesh, azDeg, elDeg, L.rBall - 0.002 * S, upVec);
    ballRollPivot.add(bezelMesh);
    bezelGeo.dispose();

    const boreGeo = makeLatheProfile([
      [0, -0.020 * S],
      [rInnerLip * 1.02, -0.020 * S],
      [rInnerLip * 1.02, 0.001 * S],
      [0, -0.006 * S]
    ], segHole);
    const boreMesh = makeMesh(`finger_bore_${tag}`, boreGeo, matRubber, false);
    orientOnSphere(boreMesh, azDeg, elDeg, L.rBall - 0.001 * S, upVec);
    ballRollPivot.add(boreMesh);
    boreGeo.dispose();
  }

  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeStarPoints(L.rBall * 0.24, L.rBall * 0.11),
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const flankRingGeo = makeLatheProfile([
    [L.rBall * 0.25, -0.012 * S],
    [L.rBall * 0.31, -0.012 * S],
    [L.rBall * 0.31, 0.006 * S],
    [L.rBall * 0.25, 0.006 * S],
    [L.rBall * 0.25, -0.012 * S]
  ], segHole);

  for (const [side, azDeg] of [['l', 90], ['r', -90]]) {
    const starMesh = markNamedPart(makeMesh(`flank_star_${side}`, starGeo, matHardware));
    orientOnSphere(starMesh, azDeg, 16, L.rBall - 0.003 * S, fwdVec);
    ballRollPivot.add(starMesh);

    const ringMesh = makeMesh(`flank_ring_${side}`, flankRingGeo, matGlow, false);
    orientOnSphere(ringMesh, azDeg, 16, L.rBall - 0.002 * S, upVec);
    ballRollPivot.add(ringMesh);
  }
  starGeo.dispose();
  flankRingGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBall * 0.19, -0.014 * S],
    [L.rBall * 0.19, 0.004 * S],
    [L.rBall * 0.14, 0.010 * S],
    [0, 0.012 * S]
  ], segHole);
  const crownCap = markNamedPart(makeMesh('crown_cap_plug', crownCapGeo, matHardware));
  crownCap.position.set(0, L.rBall - 0.003 * S, 0);
  ballRollPivot.add(crownCap);
  crownCapGeo.dispose();

  const crownGlowGeo = makeLatheProfile([
    [L.rBall * 0.195, -0.010 * S],
    [L.rBall * 0.245, -0.010 * S],
    [L.rBall * 0.245, 0.005 * S],
    [L.rBall * 0.195, 0.005 * S],
    [L.rBall * 0.195, -0.010 * S]
  ], segHole);
  const crownGlow = makeMesh('crown_glow_ring', crownGlowGeo, matGlow, false);
  crownGlow.position.set(0, L.rBall - 0.006 * S, 0);
  ballRollPivot.add(crownGlow);
  crownGlowGeo.dispose();

  const pipGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.018 * S, -0.010 * S],
    [0.018 * S, 0.006 * S],
    [0.011 * S, 0.012 * S],
    [0, 0.013 * S]
  ], 10);
  for (const [idx, azDeg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
    const pip = makeMesh(`equator_pip_${idx}`, pipGeo, matGlow, false);
    orientOnSphere(pip, azDeg, 0, L.rBall + 0.001 * S, upVec);
    ballRollPivot.add(pip);
  }
  pipGeo.dispose();

  const rBadge = L.rBall * 0.25;
  const rearBadgeGeo = makeLatheProfile([
    [0, -0.016 * S],
    [rBadge, -0.016 * S],
    [rBadge, 0.008 * S],
    [rBadge * 0.90, 0.013 * S],
    [0, 0.013 * S]
  ], segHole);
  const rearBadgeFrame = markNamedPart(makeMesh('rear_badge_frame', rearBadgeGeo, matHardware));
  rearBadgeFrame.rotation.x = -Math.PI * 0.5;
  rearBadgeFrame.position.set(0, 0, -(L.rBall - 0.004 * S));
  ballRollPivot.add(rearBadgeFrame);
  rearBadgeGeo.dispose();

  const matWeightDecal = makeCanvasDecal('mat_weight_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222834';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('8 LB', w * 0.5, h * 0.44, w * 0.72);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('TOY PRO', w * 0.5, h * 0.72, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

  const rearDecalDiameter = rBadge * 1.62;
  mountSurfaceDecal('rear_badge_decal', rearBadgeFrame, matWeightDecal, [rearDecalDiameter, rearDecalDiameter], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: ballRollPivot
  });

  if (hasDisplayStand) {
    const standGroup = makeGroup('display_stand_group');
    animGroup.add(standGroup);

    const footH = 0.018 * S;
    const standProfile = [
      [0, footH * 0.6],
      [L.rStandOuter * 1.05, footH * 0.6],
      [L.rStandOuter * 1.08, L.standBaseH * 0.7],
      [L.rStandOuter, L.standRimY * 0.88],
      [L.rStandOuter * 0.94, L.standRimY],
      [L.rStandInner, L.standRimY],
      [L.rStandInner * 0.82, L.standBaseH],
      [0, L.standBaseH]
    ];
    const standGeo = makeLatheProfile(standProfile, segBall);
    const standMesh = markNamedPart(makeMesh('stand_ring_body', standGeo, matStand));
    standGroup.add(standMesh);
    standGeo.dispose();

    const lipGeo = makeLatheProfile([
      [L.rStandInner, L.standRimY - 0.010 * S],
      [L.rStandOuter * 0.97, L.standRimY - 0.010 * S],
      [L.rStandOuter * 0.99, L.standRimY + 0.006 * S],
      [L.rStandInner * 0.98, L.standRimY + 0.006 * S],
      [L.rStandInner, L.standRimY - 0.010 * S]
    ], segBall);
    const lipMesh = makeMesh('stand_lip_trim', lipGeo, matHardware);
    standGroup.add(lipMesh);
    lipGeo.dispose();

    const ledGeo = makeLatheProfile([
      [L.rStandOuter * 0.99, L.standBaseH * 0.72],
      [L.rStandOuter * 1.09, L.standBaseH * 0.72],
      [L.rStandOuter * 1.09, L.standBaseH * 1.06],
      [L.rStandOuter * 0.99, L.standBaseH * 1.06],
      [L.rStandOuter * 0.99, L.standBaseH * 0.72]
    ], segBall);
    const ledMesh = makeMesh('stand_led_strip', ledGeo, matGlow, false);
    standGroup.add(ledMesh);
    ledGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, footH + 0.008 * S, 0.056 * S, 0.010 * S, 2, 2.4));
    for (const [fIdx, angDeg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
      const ang = THREE.MathUtils.degToRad(angDeg);
      const rFoot = L.rStandOuter * 0.84;
      const foot = makeMesh(`stand_foot_${fIdx}`, footGeo, matRubber);
      foot.position.set(Math.sin(ang) * rFoot, (footH + 0.008 * S) * 0.5, Math.cos(ang) * rFoot);
      foot.rotation.y = ang;
      standGroup.add(foot);
    }
    footGeo.dispose();

    const plaqueW = L.rStandOuter * 0.92;
    const plaqueH = 0.044 * S;
    const plaqueD = 0.022 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.007 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('stand_plaque_plate', plaqueGeo, matHardware));
    plaqueMesh.position.set(0, L.standRimY * 0.54, L.rStandOuter * 1.02);
    standGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D2430';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STRIKE!', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.15 });

    mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.74], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: standGroup
    });

    addAutoCollider(standGroup, {
      name: 'col_display_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (hasMiniPins) {
    const pinsGroup = makeGroup('mini_pins_group');
    animGroup.add(pinsGroup);

    const segPin = lodSeg(18, 12);
    const pinProfile = [
      [0, 0.012 * S],
      [L.rPin * 0.68, 0.012 * S],
      [L.rPin * 0.96, L.pinH * 0.24],
      [L.rPin, L.pinH * 0.38],
      [L.rPin * 0.74, L.pinH * 0.56],
      [L.rPin * 0.36, L.pinH * 0.70],
      [L.rPin * 0.38, L.pinH * 0.78],
      [L.rPin * 0.50, L.pinH * 0.88],
      [L.rPin * 0.42, L.pinH * 0.96],
      [0, L.pinH]
    ];
    const pinGeo = makeLatheProfile(pinProfile, segPin);
    const pinPadGeo = makeLatheProfile([
      [0, 0],
      [L.rPin * 0.72, 0],
      [L.rPin * 0.72, 0.014 * S],
      [0, 0.014 * S]
    ], segPin);
    const makePinNeckStripe = (yBot, yTop, rBand) => makeLatheProfile([
      [rBand - 0.008 * S, yBot],
      [rBand + 0.004 * S, yBot],
      [rBand + 0.004 * S, yTop],
      [rBand - 0.008 * S, yTop],
      [rBand - 0.008 * S, yBot]
    ], segPin);
    const stripeLowGeo = makePinNeckStripe(L.pinH * 0.67, L.pinH * 0.715, L.rPin * 0.39);
    const stripeHighGeo = makePinNeckStripe(L.pinH * 0.735, L.pinH * 0.78, L.rPin * 0.39);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const px = sgn * L.pinOffsetX;
      const pz = L.pinOffsetZ;
      const pinBody = markNamedPart(makeMesh(`mini_pin_${side}_body`, pinGeo, matPin));
      pinBody.position.set(px, 0, pz);
      pinsGroup.add(pinBody);

      const pinPad = makeMesh(`mini_pin_${side}_base_pad`, pinPadGeo, matRubber);
      pinPad.position.set(px, 0, pz);
      pinsGroup.add(pinPad);

      const sLow = makeMesh(`mini_pin_${side}_stripe_1`, stripeLowGeo, matPinStripe);
      sLow.position.set(px, 0, pz);
      pinsGroup.add(sLow);

      const sHigh = makeMesh(`mini_pin_${side}_stripe_2`, stripeHighGeo, matPinStripe);
      sHigh.position.set(px, 0, pz);
      pinsGroup.add(sHigh);
    }

    pinGeo.dispose();
    pinPadGeo.dispose();
    stripeLowGeo.dispose();
    stripeHighGeo.dispose();

    addAutoCollider(pinsGroup, {
      name: 'col_mini_pins',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', ballRollPivot, [0, L.rBall + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('grip_slot', ballRollPivot, [0, L.rBall * 0.56, L.rBall * 0.85], [0, 0, 0], {
    accepts: ['pickup', 'vfx_trail']
  });

  addAutoCollider(ballRollPivot, {
    name: 'col_bowling_ball',
    type: 'sphere',
    parentNode: ballRollPivot,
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