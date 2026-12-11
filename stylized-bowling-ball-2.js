// Asset: stylized_bowling_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Sculpted urethane bowling ball with 3-finger grip inserts, CG/mass-bias pins, pro stripe band & arcade trophy stand.

export const meta = {
  id: 'stylized_bowling_ball',
  name: 'Stylized Bowling Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pickable', 'rollable_prop', 'customizable_colorway'],
  sceneTags: ['bowling', 'ball', 'minigame', 'arcade', 'sports', 'prop', 'casual'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip_center: 'Center of the three-finger grip cluster for character pickup or throwing',
    top_stack: 'Top apex of the bowling ball for VFX status aura or arcade highlight marker'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_cobalt',
      options: ['cosmic_cobalt', 'crimson_strike', 'emerald_alley', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.01
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStripeBand: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cosmic Cobalt Strike',
      values: { colorway: 'cosmic_cobalt', accentColor: '', ballDiameter: 0.24, hasDisplayStand: true, hasStripeBand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Junior Alley Ball',
      values: { colorway: 'emerald_alley', accentColor: '', ballDiameter: 0.19, hasDisplayStand: false, hasStripeBand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavyweight Pro Trophy',
      values: { colorway: 'midnight_gold', accentColor: '', ballDiameter: 0.30, hasDisplayStand: true, hasStripeBand: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Cosmic Glow Alley Night',
      values: { colorway: 'cosmic_cobalt', accentColor: '#00E5FF', ballDiameter: 0.25, hasDisplayStand: true, hasStripeBand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Bare Crimson Ball',
      values: { colorway: 'crimson_strike', accentColor: '#FF9E2C', ballDiameter: 0.26, hasDisplayStand: false, hasStripeBand: true, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'bowling_pin_set',
    'arcade_ball_return_rack',
    'bowling_lane_segment',
    'retro_bowling_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeRoundedBox, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_cobalt', 'crimson_strike', 'emerald_alley', 'midnight_gold'], 'cosmic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.18, 0.32, 0.24);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasStripeBand = options.hasStripeBand !== undefined ? Boolean(options.hasStripeBand) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasDisplayStand, hasStripeBand, nightMode, scale: scaleVal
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
    cosmic_cobalt:  { shell: '#2154B8', band: '#4D94FF', metal: '#D4A24C', stand: '#333A46', rubber: '#22262E', glow: '#00E5FF', weight: '14 LB' },
    crimson_strike: { shell: '#B8293D', band: '#F26457', metal: '#E0B25A', stand: '#3A3238', rubber: '#262124', glow: '#FF9E2C', weight: '15 LB' },
    emerald_alley:  { shell: '#1F7A53', band: '#56C271', metal: '#C6D2DE', stand: '#2E3B38', rubber: '#1F2624', glow: '#7CFF6B', weight: '10 LB' },
    midnight_gold:  { shell: '#252B3B', band: '#D9A441', metal: '#F0C45A', stand: '#1F232C', rubber: '#181A20', glow: '#FF3B6B', weight: '16 LB' }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const standFootH = 0.016 * S;
  const standBaseH = 0.042 * S;
  const standCradleH = 0.032 * S;
  const standOuterR = rBall * 0.88;
  const standCradleR = rBall * 0.74;
  const ballCenterY = hasDisplayStand
    ? standFootH + standBaseH + Math.sqrt(Math.max(0.0001, rBall * rBall - standCradleR * standCradleR * 0.62))
    : rBall;
  const rFinger = rBall * 0.122;
  const rThumb = rBall * 0.152;
  const rMedallion = rBall * 0.25;

  const L = strictLayout({
    S, rBall, standFootH, standBaseH, standCradleH, standOuterR, standCradleR,
    ballCenterY, rFinger, rThumb, rMedallion, hasDisplayStand, hasStripeBand
  });

  const matShell = makeMat('mat_ball_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.14,
    metalness: 0.10,
    clearcoat: 0.82,
    clearcoatRoughness: 0.10,
    hdrClearcoat: 0.96,
    hdrClearcoatRoughness: 0.06,
    aoMode: 'warm',
    aoBottom: 0.76,
    aoTop: 1.04
  });

  const matBand = makeMat('mat_ball_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.26,
    metalness: 0.18,
    clearcoat: 0.55,
    hdrClearcoat: 0.78
  });

  const matRubber = makeMat('mat_ball_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.45
  });

  const matMetal = makeMat('mat_ball_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matStand = makeMat('mat_stand_body', 'stone_mineral', {
    color: pal.stand,
    roughness: 0.74,
    metalness: 0.12,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.35
  });

  const matGlow = makeMat('mat_ball_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_shell) matByName.mat_ball_shell.color.set(p.shell);
    if (matByName.mat_ball_band) matByName.mat_ball_band.color.set(p.band);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.rubber);
    if (matByName.mat_ball_metal) matByName.mat_ball_metal.color.set(p.metal);
    if (matByName.mat_stand_body) matByName.mat_stand_body.color.set(p.stand);
    if (matByName.mat_ball_emissive) {
      matByName.mat_ball_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_ball_emissive, gHex, 0.16);
      setNightEmissive(matByName.mat_ball_emissive, gHex, 1.45);
    }
  });

  const upVec = new THREE.Vector3(0, 1, 0);
  const ballGroup = markNamedPart(makeGroup('bowling_ball_assembly'));
  ballGroup.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballGroup);

  // 1. Primary sculpted urethane sphere via watertight LatheProfile
  const sphereSteps = lodSeg(18, 12);
  const spherePts = [];
  for (let i = 0; i <= sphereSteps; i++) {
    const theta = -Math.PI * 0.5 + (Math.PI * i) / sphereSteps;
    const r = i === 0 || i === sphereSteps ? 0 : Math.cos(theta) * L.rBall;
    const y = Math.sin(theta) * L.rBall;
    spherePts.push([r, y]);
  }
  const ballGeo = makeLatheProfile(spherePts, lodSeg(28, 18), null, 60);
  const ballMesh = markNamedPart(makeMesh('ball_core_shell', ballGeo, matShell));
  ballGroup.add(ballMesh);
  ballGeo.dispose();

  // 2. Three-finger sculpted grip inserts (thumb + middle + ring)
  const gripSpecs = [
    { tag: 'finger_l', dir: [0.21, 0.84, 0.50], rHole: L.rFinger },
    { tag: 'finger_r', dir: [-0.21, 0.84, 0.50], rHole: L.rFinger },
    { tag: 'thumb', dir: [0.0, 0.46, 0.888], rHole: L.rThumb }
  ];

  for (const g of gripSpecs) {
    const dirVec = new THREE.Vector3(g.dir[0], g.dir[1], g.dir[2]).normalize();
    const gripNode = makeGroup(`grip_${g.tag}_node`);
    gripNode.position.copy(dirVec).multiplyScalar(L.rBall);
    gripNode.quaternion.setFromUnitVectors(upVec, dirVec);
    ballGroup.add(gripNode);

    const rInner = g.rHole * 0.78;
    const rLip = g.rHole * 1.18;
    const bezelGeo = makeLatheProfile([
      [0, -0.012 * S],
      [rLip * 0.96, -0.012 * S],
      [rLip, 0.002 * S],
      [rLip * 0.94, 0.0068 * S],
      [rInner * 1.06, 0.0072 * S],
      [rInner, 0.0045 * S],
      [rInner, -0.004 * S],
      [0, -0.004 * S]
    ], lodSeg(18, 12), null, 45);
    const bezelMesh = markNamedPart(makeMesh(`grip_bezel_${g.tag}`, bezelGeo, matRubber));
    gripNode.add(bezelMesh);
    bezelGeo.dispose();

    const wellGeo = makeLatheProfile([
      [0, -0.008 * S],
      [rInner * 0.92, -0.008 * S],
      [rInner * 0.92, 0.0028 * S],
      [rInner * 0.65, 0.0018 * S],
      [0, 0.0014 * S]
    ], lodSeg(14, 10), null, 40);
    const wellMesh = makeMesh(`grip_well_${g.tag}`, wellGeo, matStand);
    gripNode.add(wellMesh);
    wellGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(rLip * 1.02, 0.0022 * S, 8, lodSeg(18, 12));
    glowRingGeo.rotateX(Math.PI * 0.5);
    const glowRing = makeMesh(`grip_glow_ring_${g.tag}`, glowRingGeo, matGlow, false);
    glowRing.position.set(0, 0.0042 * S, 0);
    gripNode.add(glowRing);
    glowRingGeo.dispose();
  }

  // 3. Authentic CG Pin & Mass-Bias markers (asymmetric hero detail on upper-front flanks)
  const pinSpecs = [
    { tag: 'cg_pin', dir: [0.56, 0.66, 0.50], rPin: L.rBall * 0.072, coreMat: matGlow },
    { tag: 'mass_bias', dir: [-0.56, 0.58, 0.59], rPin: L.rBall * 0.062, coreMat: matBand }
  ];
  for (const pin of pinSpecs) {
    const dirVec = new THREE.Vector3(pin.dir[0], pin.dir[1], pin.dir[2]).normalize();
    const pinNode = makeGroup(`ball_${pin.tag}_node`);
    pinNode.position.copy(dirVec).multiplyScalar(L.rBall);
    pinNode.quaternion.setFromUnitVectors(upVec, dirVec);
    ballGroup.add(pinNode);

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.008 * S],
      [pin.rPin * 1.24, -0.008 * S],
      [pin.rPin * 1.24, 0.0025 * S],
      [pin.rPin * 1.08, 0.0048 * S],
      [pin.rPin * 0.72, 0.0048 * S],
      [0, 0.002 * S]
    ], lodSeg(14, 10), null, 40));
    const ringMesh = makeMesh(`ball_${pin.tag}_ring`, ringGeo, matMetal);
    pinNode.add(ringMesh);
    ringGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -0.004 * S],
      [pin.rPin * 0.68, -0.004 * S],
      [pin.rPin * 0.68, 0.0054 * S],
      [pin.rPin * 0.42, 0.0066 * S],
      [0, 0.0070 * S]
    ], lodSeg(12, 8), null, 45);
    const coreMesh = makeMesh(`ball_${pin.tag}_core`, coreGeo, pin.coreMat, false);
    pinNode.add(coreMesh);
    coreGeo.dispose();
  }

  // 4. Rear-3/4 Pro Weight Medallion + Circular Canvas Decal
  const rearDir = new THREE.Vector3(0, 0.46, -0.888).normalize();
  const medallionNode = markNamedPart(makeGroup('ball_rear_medallion_node'));
  medallionNode.position.copy(rearDir).multiplyScalar(L.rBall);
  medallionNode.quaternion.setFromUnitVectors(upVec, rearDir);
  ballGroup.add(medallionNode);

  const medFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [L.rMedallion * 1.12, -0.012 * S],
    [L.rMedallion * 1.12, 0.003 * S],
    [L.rMedallion * 1.02, 0.0072 * S],
    [L.rMedallion * 0.88, 0.0072 * S],
    [L.rMedallion * 0.84, 0.0042 * S],
    [0, 0.0042 * S]
  ], lodSeg(22, 14), null, 40));
  const medFrameMesh = markNamedPart(makeMesh('ball_rear_medallion_frame', medFrameGeo, matMetal));
  medallionNode.add(medFrameMesh);
  medFrameGeo.dispose();

  const medCapGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rMedallion * 0.83, -0.006 * S],
    [L.rMedallion * 0.83, 0.0056 * S],
    [0, 0.0056 * S]
  ], lodSeg(20, 12), null, 35);
  const medCapMesh = makeMesh('ball_rear_medallion_cap', medCapGeo, matStand);
  medallionNode.add(medCapMesh);
  medCapGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_ball_weight_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.weight, w * 0.5, h * 0.44, w * 0.72);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('STRIKE PRO', w * 0.5, h * 0.70, w * 0.68);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('ball_rear_medallion_decal', medCapMesh, matMedallionDecal, [L.rMedallion * 1.48, L.rMedallion * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: medallionNode
  });

  // 5. Optional Pro-Tour Equatorial Stripe Band & Side Chevrons (Structure Knob)
  if (L.hasStripeBand) {
    const bandLat = 0.145;
    const rBandOut = L.rBall + 0.0052 * S;
    const bandPts = [
      [0, -Math.sin(bandLat) * L.rBall],
      [Math.cos(bandLat) * (L.rBall - 0.006 * S), -Math.sin(bandLat) * L.rBall],
      [Math.cos(bandLat * 0.82) * rBandOut, -Math.sin(bandLat * 0.82) * rBandOut],
      [rBandOut, 0],
      [Math.cos(bandLat * 0.82) * rBandOut, Math.sin(bandLat * 0.82) * rBandOut],
      [Math.cos(bandLat) * (L.rBall - 0.006 * S), Math.sin(bandLat) * L.rBall],
      [0, Math.sin(bandLat) * L.rBall]
    ];
    const bandGeo = makeLatheProfile(bandPts, lodSeg(28, 18), null, 45);
    const bandMesh = markNamedPart(makeMesh('ball_equator_band', bandGeo, matBand));
    ballGroup.add(bandMesh);
    bandGeo.dispose();

    const pinY = Math.sin(bandLat * 0.84) * (rBandOut + 0.0012 * S);
    const pinR = Math.cos(bandLat * 0.84) * (rBandOut + 0.0012 * S);
    const pinStripeGeo = new THREE.TorusGeometry(pinR, 0.0024 * S, 8, lodSeg(28, 18));
    pinStripeGeo.rotateX(Math.PI * 0.5);
    for (const [sTag, sgnY] of [['upper', 1], ['lower', -1]]) {
      const stripe = makeMesh(`ball_pinstripe_${sTag}`, pinStripeGeo, matGlow, false);
      stripe.position.set(0, sgnY * pinY, 0);
      ballGroup.add(stripe);
    }
    pinStripeGeo.dispose();

    const chevGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0.010 * S],
      [0.0, 0.024 * S],
      [0.022 * S, 0.010 * S],
      [0.014 * S, -0.014 * S],
      [0.0, -0.004 * S],
      [-0.014 * S, -0.014 * S]
    ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const crest = makeMesh(`ball_side_crest_${sideTag}`, chevGeo, matMetal);
      crest.position.set(sx * (rBandOut + 0.0015 * S), 0, 0);
      crest.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      ballGroup.add(crest);
    }
    chevGeo.dispose();
  }

  // 6. Optional Arcade Trophy Display Stand / Ball Cup (Structure Knob)
  if (L.hasDisplayStand) {
    const standGroup = markNamedPart(makeGroup('display_stand_assembly'));
    animGroup.add(standGroup);

    const baseGeo = makeLatheProfile([
      [0, L.standFootH],
      [L.standOuterR, L.standFootH],
      [L.standOuterR * 0.96, L.standFootH + L.standBaseH * 0.55],
      [L.standCradleR * 1.06, L.standFootH + L.standBaseH],
      [0, L.standFootH + L.standBaseH]
    ], lodSeg(24, 16), null, 45);
    const baseMesh = markNamedPart(makeMesh('stand_base_ring', baseGeo, matStand));
    standGroup.add(baseMesh);
    baseGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, L.standFootH + L.standBaseH - 0.008 * S],
      [L.standCradleR * 1.02, L.standFootH + L.standBaseH - 0.008 * S],
      [L.standCradleR * 1.08, L.standFootH + L.standBaseH + L.standCradleH * 0.72],
      [L.standCradleR * 0.98, L.standFootH + L.standBaseH + L.standCradleH],
      [L.standCradleR * 0.82, L.standFootH + L.standBaseH + L.standCradleH * 0.82],
      [L.standCradleR * 0.58, L.standFootH + L.standBaseH + L.standCradleH * 0.12],
      [0, L.standFootH + L.standBaseH + L.standCradleH * 0.05]
    ], lodSeg(24, 16), null, 45);
    const cradleMesh = markNamedPart(makeMesh('stand_upper_cradle', cradleGeo, matStand));
    standGroup.add(cradleMesh);
    cradleGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.standOuterR * 0.92, L.standFootH + L.standBaseH * 0.42],
      [L.standOuterR * 1.01, L.standFootH + L.standBaseH * 0.46],
      [L.standOuterR * 1.01, L.standFootH + L.standBaseH * 0.64],
      [L.standOuterR * 0.90, L.standFootH + L.standBaseH * 0.68],
      [L.standOuterR * 0.88, L.standFootH + L.standBaseH * 0.44]
    ], lodSeg(24, 16), null, 35));
    const collarMesh = makeMesh('stand_trim_collar', collarGeo, matMetal);
    standGroup.add(collarMesh);
    collarGeo.dispose();

    const footGeo = makeRoundedBox(0.036 * S, L.standFootH + 0.008 * S, 0.044 * S, 0.007 * S, 2, roleProfile.smoothness);
    const padGeo = makeRoundedBox(0.032 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 3;
      const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matRubber);
      foot.position.set(Math.sin(ang) * L.standOuterR * 0.78, (L.standFootH + 0.008 * S) * 0.5, Math.cos(ang) * L.standOuterR * 0.78);
      foot.rotation.y = ang;
      standGroup.add(foot);

      const pad = makeMesh(`stand_pad_${i + 1}`, padGeo, matRubber);
      pad.position.set(Math.sin(ang) * L.standCradleR * 0.88, L.standFootH + L.standBaseH + L.standCradleH * 0.84, Math.cos(ang) * L.standCradleR * 0.88);
      pad.rotation.y = ang;
      pad.rotation.x = 0.42;
      standGroup.add(pad);
    }
    footGeo.dispose();
    padGeo.dispose();

    const plaqueGroup = makeGroup('stand_plaque_group');
    plaqueGroup.position.set(0, L.standFootH + L.standBaseH * 0.52, L.standOuterR * 0.97);
    plaqueGroup.rotation.x = -0.26;
    standGroup.add(plaqueGroup);

    const plaqueW = Math.min(0.115 * S, L.standOuterR * 1.08);
    const plaqueH = 0.034 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-plaqueW * 0.5, plaqueH * 0.5],
      [plaqueW * 0.5, plaqueH * 0.5],
      [plaqueW * 0.46, -plaqueH * 0.5],
      [-plaqueW * 0.46, -plaqueH * 0.5]
    ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matMetal));
    plaqueGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A2218';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(`PRO ${pal.weight}`, w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.72], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: plaqueGroup
    });
  }

  // Sockets & Colliders
  const gripCenterDir = new THREE.Vector3(0, 0.72, 0.69).normalize();
  addSocket('grip_center', ballGroup, [
    gripCenterDir.x * L.rBall,
    gripCenterDir.y * L.rBall,
    gripCenterDir.z * L.rBall
  ], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });

  addSocket('top_stack', ballGroup, [0, L.rBall, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(ballGroup, {
    name: 'col_bowling_ball',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasDisplayStand) {
    addAutoCollider(animGroup, {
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