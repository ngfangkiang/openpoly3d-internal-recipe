// Asset: oversized_metal_jack | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Six-pronged tripod-resting cast-metal jack obstacle with sculpted collars, foundry medallion, and optional bouncy ball.
export const meta = {
  id: 'oversized_metal_jack',
  name: 'Oversized Metal Jack',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'obstacle_hazard', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'toy', 'jack', 'metal', 'casual', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper tripod crown clearance point for stacking markers or pickups',
    slot_1: 'Front-facing upper arm tip anchor for status badges or sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_chrome',
      options: ['vintage_chrome', 'arcade_gold', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    tipStyle: {
      type: 'select',
      group: 'structure',
      default: 'classic_mixed',
      options: ['classic_mixed', 'all_knobs', 'spiked_hazard']
    },
    hasBouncyBall: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Cast-Iron Jack',
      values: { colorway: 'vintage_chrome', accentColor: '', armSpan: 1.15, tipStyle: 'classic_mixed', hasBouncyBall: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ball-Knob Jack',
      values: { colorway: 'arcade_gold', accentColor: '', armSpan: 0.85, tipStyle: 'all_knobs', hasBouncyBall: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Arcade Jack & Ball',
      values: { colorway: 'arcade_gold', accentColor: '#FF3B6B', armSpan: 1.50, tipStyle: 'all_knobs', hasBouncyBall: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Hazard Jack',
      values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', armSpan: 1.20, tipStyle: 'spiked_hazard', hasBouncyBall: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Spiked Obstacle',
      values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', armSpan: 1.35, tipStyle: 'spiked_hazard', hasBouncyBall: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'oversized_bouncy_ball',
    'giant_wooden_domino',
    'spring_bumper_pad',
    'oversized_toy_die'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_chrome', 'arcade_gold', 'industrial_hazard'], 'vintage_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armSpan = clamp(options.armSpan, 0.85, 1.55, 1.15);
  const tipStyle = pick(options.tipStyle, ['classic_mixed', 'all_knobs', 'spiked_hazard'], 'classic_mixed');
  const hasBouncyBall = options.hasBouncyBall !== undefined ? Boolean(options.hasBouncyBall) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armSpan, tipStyle, hasBouncyBall, nightMode, scale: scaleVal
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
    vintage_chrome:    { metal: '#B8C4D0', trim: '#D4A24C', dark: '#3A414A', rubber: '#2E333B', ball: '#C93B4B', stripe: '#FFF6E5', glow: '#00E5FF' },
    arcade_gold:       { metal: '#E0B04B', trim: '#F4D47C', dark: '#4A3828', rubber: '#323741', ball: '#2F6FD6', stripe: '#FFF6E5', glow: '#FF3B6B' },
    industrial_hazard: { metal: '#5B6470', trim: '#E8A828', dark: '#2A2F38', rubber: '#23272E', ball: '#E6532A', stripe: '#F4D03F', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const halfSpan = armSpan * 0.5 * S;
  const rTip = halfSpan * 0.21;
  const rCap = halfSpan * 0.085;
  const dTip = halfSpan - rTip;
  const dCap = dTip + (rTip - rCap) * Math.sqrt(3);
  const hubY = dTip / Math.sqrt(3) + rTip;
  const hubSize = halfSpan * 0.44;
  const rShaftRoot = halfSpan * 0.135;
  const rShaftWaist = halfSpan * 0.092;
  const rShaftNeck = halfSpan * 0.108;
  const rBall = halfSpan * 0.34;
  const ballX = dTip * 0.22;
  const ballZ = dTip * 0.72 + rBall;
  const tripodRotX = -Math.atan(Math.SQRT1_2);
  const tripodRotZ = Math.PI * 0.25;

  const L = strictLayout({
    S, halfSpan, rTip, rCap, dTip, dCap, hubY, hubSize,
    rShaftRoot, rShaftWaist, rShaftNeck, rBall, ballX, ballZ,
    tripodRotX, tripodRotZ, hasBouncyBall
  });

  const matMetal = makeMat('mat_jack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_jack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_jack_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_jack_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_jack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBall = makeMat('mat_ball_rubber', 'primary_surface', {
    color: pal.ball, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.22
  });
  const matBallStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.68, metalness: 0.02
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_jack_metal) matByName.mat_jack_metal.color.set(p.metal);
    if (matByName.mat_jack_trim) matByName.mat_jack_trim.color.set(p.trim);
    if (matByName.mat_jack_dark) matByName.mat_jack_dark.color.set(p.dark);
    if (matByName.mat_jack_rubber) matByName.mat_jack_rubber.color.set(p.rubber);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.ball);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_jack_glow) {
      matByName.mat_jack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_jack_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_jack_glow, gHex, 1.45);
    }
  });

  const jackGroup = markNamedPart(makeGroup('jack_tripod_assembly'));
  jackGroup.position.set(0, L.hubY, 0);
  jackGroup.rotation.set(L.tripodRotX, 0, L.tripodRotZ);
  animGroup.add(jackGroup);

  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.hubSize, L.hubSize, L.hubSize, L.hubSize * 0.24, 2, 2.35
  ));
  const hubCore = markNamedPart(makeMesh('jack_hub_core', hubGeo, matDark));
  jackGroup.add(hubCore);
  hubGeo.dispose();

  const bandThick = L.hubSize * 0.18;
  const bandXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hubSize + 0.018 * S, bandThick, bandThick, 0.012 * S, 1, 2.6));
  const bandYGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick - 0.008 * S, L.hubSize + 0.022 * S, bandThick - 0.008 * S, 0.012 * S, 1, 2.6));
  const bandZGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandThick - 0.016 * S, bandThick - 0.016 * S, L.hubSize + 0.026 * S, 0.012 * S, 1, 2.6));
  jackGroup.add(makeMesh('jack_hub_band_x', bandXGeo, matTrim));
  jackGroup.add(makeMesh('jack_hub_band_y', bandYGeo, matTrim));
  jackGroup.add(makeMesh('jack_hub_band_z', bandZGeo, matTrim));
  bandXGeo.dispose(); bandYGeo.dispose(); bandZGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const rOff = L.hubSize * 0.42;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        if (sx === 1 && sy === 1 && sz === 1) continue;
        const rv = makeMesh(`jack_hub_rivet_${sx > 0 ? 'p' : 'n'}${sy > 0 ? 'p' : 'n'}${sz > 0 ? 'p' : 'n'}`, rivetGeo, matTrim);
        rv.position.set(sx * rOff, sy * rOff, sz * rOff);
        jackGroup.add(rv);
      }
    }
  }
  rivetGeo.dispose();

  const segLathe = lodSeg(18, 12);
  const knobArmProfile = [
    [0, 0],
    [L.rShaftRoot, 0.02 * S],
    [L.rShaftRoot * 0.94, L.hubSize * 0.48],
    [L.rShaftWaist, L.dTip * 0.56],
    [L.rShaftNeck, L.dTip - L.rTip * 0.88],
    [L.rTip * 0.74, L.dTip - L.rTip * 0.66],
    [L.rTip * 0.96, L.dTip - L.rTip * 0.24],
    [L.rTip, L.dTip],
    [L.rTip * 0.94, L.dTip + L.rTip * 0.34],
    [L.rTip * 0.72, L.dTip + L.rTip * 0.70],
    [L.rTip * 0.36, L.dTip + L.rTip * 0.93],
    [0, L.dTip + L.rTip]
  ];
  const knobArmGeo = makeLatheProfile(knobArmProfile, segLathe, null, 38);

  const pointedArmProfile = [
    [0, 0],
    [L.rShaftRoot, 0.02 * S],
    [L.rShaftRoot * 0.94, L.hubSize * 0.48],
    [L.rShaftWaist, L.dCap * 0.52],
    [L.rShaftNeck * 1.18, L.dCap * 0.74],
    [L.rShaftNeck * 0.86, L.dCap * 0.84],
    [L.rCap * 1.05, L.dCap],
    [L.rCap * 0.82, L.dCap + L.rCap * 0.56],
    [L.rCap * 0.42, L.dCap + L.rCap * 0.88],
    [0, L.dCap + L.rCap]
  ];
  const pointedArmGeo = makeLatheProfile(pointedArmProfile, segLathe, null, 36);

  const spikeArmProfile = [
    [0, 0],
    [L.rShaftRoot, 0.02 * S],
    [L.rShaftRoot * 0.96, L.hubSize * 0.48],
    [L.rShaftWaist * 1.08, L.dCap * 0.48],
    [L.rShaftNeck * 1.38, L.dCap * 0.66],
    [L.rShaftNeck * 1.12, L.dCap * 0.74],
    [L.rCap * 1.04, L.dCap],
    [L.rCap * 0.72, L.dCap + L.rCap * 0.66],
    [0, L.dCap + L.rCap]
  ];
  const spikeArmGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeArmProfile, 8, null, 25)));

  const rootCollarGeo = makeLatheProfile([
    [0, L.hubSize * 0.36],
    [L.rShaftRoot * 1.28, L.hubSize * 0.40],
    [L.rShaftRoot * 1.24, L.hubSize * 0.54],
    [L.rShaftRoot * 1.02, L.hubSize * 0.62],
    [0, L.hubSize * 0.62]
  ], lodSeg(14, 10), null, 30);

  const gripSleeveGeo = makeLatheProfile([
    [0, L.dTip * 0.40],
    [L.rShaftWaist * 1.22, L.dTip * 0.43],
    [L.rShaftWaist * 1.18, L.dTip * 0.60],
    [L.rShaftWaist * 1.22, L.dTip * 0.66],
    [0, L.dTip * 0.68]
  ], lodSeg(14, 10), null, 28);

  const glowRingGeo = new THREE.TorusGeometry(L.rShaftNeck * 1.12, 0.012 * S, 8, lodSeg(16, 12));
  const knobBandGeo = new THREE.TorusGeometry(L.rTip * 0.99, 0.011 * S, 8, lodSeg(16, 12));
  const spikeBandGeo = new THREE.TorusGeometry(L.rShaftNeck * 1.32, 0.014 * S, 8, 8);

  const ARMS = [
    { key: 'px', rot: [0, 0, -Math.PI * 0.5], isAxisY: false },
    { key: 'nx', rot: [0, 0, Math.PI * 0.5], isAxisY: false },
    { key: 'py', rot: [0, 0, 0], isAxisY: true },
    { key: 'ny', rot: [Math.PI, 0, 0], isAxisY: true },
    { key: 'pz', rot: [Math.PI * 0.5, 0, 0], isAxisY: false },
    { key: 'nz', rot: [-Math.PI * 0.5, 0, 0], isAxisY: false }
  ];

  for (const arm of ARMS) {
    const armHolder = makeGroup(`jack_arm_grp_${arm.key}`);
    armHolder.rotation.set(arm.rot[0], arm.rot[1], arm.rot[2]);
    jackGroup.add(armHolder);

    const isSpiked = tipStyle === 'spiked_hazard' && arm.isAxisY;
    const isPointed = tipStyle === 'classic_mixed' && arm.isAxisY;
    const armGeo = isSpiked ? spikeArmGeo : (isPointed ? pointedArmGeo : knobArmGeo);
    const armMesh = markNamedPart(makeMesh(`jack_arm_${arm.key}`, armGeo, matMetal));
    armHolder.add(armMesh);

    armHolder.add(makeMesh(`jack_collar_${arm.key}`, rootCollarGeo, matTrim));
    armHolder.add(makeMesh(`jack_grip_${arm.key}`, gripSleeveGeo, matRubber));

    const gRing = makeMesh(`jack_glow_ring_${arm.key}`, glowRingGeo, matGlow, false);
    gRing.rotation.x = Math.PI * 0.5;
    gRing.position.y = isSpiked ? L.dCap * 0.58 : (isPointed ? L.dCap * 0.72 : L.dTip - L.rTip * 0.96);
    armHolder.add(gRing);

    if (isSpiked) {
      const sBand = makeMesh(`jack_tip_band_${arm.key}`, spikeBandGeo, matTrim);
      sBand.rotation.x = Math.PI * 0.5;
      sBand.position.y = L.dCap * 0.68;
      armHolder.add(sBand);
    } else if (isPointed) {
      const pBand = makeMesh(`jack_tip_band_${arm.key}`, glowRingGeo, matTrim);
      pBand.rotation.x = Math.PI * 0.5;
      pBand.position.y = L.dCap * 0.78;
      armHolder.add(pBand);
    } else {
      const kBand = makeMesh(`jack_tip_band_${arm.key}`, knobBandGeo, matTrim);
      kBand.rotation.x = Math.PI * 0.5;
      kBand.position.y = L.dTip;
      armHolder.add(kBand);
    }
  }

  knobArmGeo.dispose(); pointedArmGeo.dispose(); spikeArmGeo.dispose();
  rootCollarGeo.dispose(); gripSleeveGeo.dispose();
  glowRingGeo.dispose(); knobBandGeo.dispose(); spikeBandGeo.dispose();

  const rBezel = L.hubSize * 0.28;
  const bezelH = 0.032 * S;
  const bezelGeo = makeLatheProfile([
    [0, -bezelH * 0.6],
    [rBezel * 1.12, -bezelH * 0.6],
    [rBezel * 1.06, bezelH * 0.35],
    [rBezel * 0.96, bezelH * 0.5],
    [0, bezelH * 0.5]
  ], lodSeg(18, 12), null, 28);
  const bezelMesh = markNamedPart(makeMesh('jack_foundry_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.hubY + L.hubSize * 0.62, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_jack_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('J-06', cx, cy - 10, w * 0.64);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FOUNDRY', cx, cy + 36, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('jack_foundry_medallion', bezelMesh, matMedallion, [rBezel * 1.65, rBezel * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasBouncyBall) {
    const ballGroup = markNamedPart(makeGroup('bouncy_ball_group'));
    ballGroup.position.set(L.ballX, L.rBall, L.ballZ);
    ballGroup.rotation.set(0.28, -0.45, 0.18);
    animGroup.add(ballGroup);

    const ballGeo = new THREE.SphereGeometry(L.rBall, lodSeg(20, 14), lodSeg(14, 10));
    ballGroup.add(markNamedPart(makeMesh('bouncy_ball_core', ballGeo, matBall)));
    ballGeo.dispose();

    const stripeGeo = new THREE.TorusGeometry(L.rBall * 0.985, L.rBall * 0.085, 8, lodSeg(20, 14));
    const stripeA = makeMesh('bouncy_ball_stripe_a', stripeGeo, matBallStripe);
    ballGroup.add(stripeA);
    const stripeB = makeMesh('bouncy_ball_stripe_b', stripeGeo, matBallStripe);
    stripeB.rotation.y = Math.PI * 0.5;
    ballGroup.add(stripeB);
    stripeGeo.dispose();

    const capGeo = new THREE.SphereGeometry(L.rBall * 0.22, 10, 8);
    for (const [ci, sx] of [[1, 1], [2, -1]]) {
      const cap = makeMesh(`bouncy_ball_dot_${ci}`, capGeo, matGlow, false);
      cap.position.set(sx * L.rBall * 0.84, 0, 0);
      ballGroup.add(cap);
    }
    capGeo.dispose();

    addAutoCollider(ballGroup, {
      name: 'col_bouncy_ball',
      type: 'sphere',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  addSocket('top_stack', animGroup, [0, L.hubY + L.dTip / Math.sqrt(3) + L.rTip, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hubY + L.dTip / Math.sqrt(3), L.dTip * Math.sqrt(2 / 3) + L.rTip], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(jackGroup, {
    name: 'col_jack_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}