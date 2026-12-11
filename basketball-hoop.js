// Asset: basketball_hoop | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (breakaway rim) | Pivot: bottom-center
// Features: Weighted wheeled base, telescoping stanchion, acrylic backboard, woven net, optional shot clock & padding

export const meta = {
  id: 'basketball_hoop',
  name: 'Streetball Basketball Hoop',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'sports_goal', 'customizable_colorway'],
  sceneTags: ['basketball', 'hoop', 'sports', 'court', 'streetball', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the basketball rim for scoring triggers, ball pass-through, or swish VFX',
    top_stack: 'Top center above the backboard or shot clock for pennants, beacons, or status icons',
    slot_1: 'Front ballast tank deck for resting a spare basketball or sports bottle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_arena',
      options: ['pro_arena', 'street_classic', 'cyber_court']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rimHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.05,
      min: 2.45,
      max: 3.25,
      step: 0.10
    },
    hasShotClock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBackboardPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rimFlex: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Arena Hoop',
      values: { colorway: 'pro_arena', accentColor: '', rimHeight: 3.05, hasShotClock: true, hasBackboardPad: true, rimFlex: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Youth Street Hoop',
      values: { colorway: 'street_classic', accentColor: '', rimHeight: 2.45, hasShotClock: false, hasBackboardPad: false, rimFlex: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Championship Dunk Hoop',
      values: { colorway: 'pro_arena', accentColor: '', rimHeight: 3.25, hasShotClock: true, hasBackboardPad: true, rimFlex: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Night Court Hoop',
      values: { colorway: 'cyber_court', accentColor: '#00E5FF', rimHeight: 3.05, hasShotClock: true, hasBackboardPad: false, rimFlex: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Padded Driveway Hoop',
      values: { colorway: 'street_classic', accentColor: '#FF9E2C', rimHeight: 2.75, hasShotClock: false, hasBackboardPad: true, rimFlex: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'pro_basketball',
    'court_scoreboard_stand',
    'park_bench_metal',
    'ball_storage_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_arena', 'street_classic', 'cyber_court'], 'pro_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rimHeight = clamp(options.rimHeight, 2.45, 3.25, 3.05);
  const hasShotClock = options.hasShotClock !== undefined ? Boolean(options.hasShotClock) : true;
  const hasBackboardPad = options.hasBackboardPad !== undefined ? Boolean(options.hasBackboardPad) : true;
  const rimFlex = clamp(options.rimFlex, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rimHeight, hasShotClock, hasBackboardPad, rimFlex, nightMode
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
    pro_arena:      { base: '#2D3440', pole: '#363E4A', pad: '#2458B8', rim: '#E8562A', steel: '#B8C4D0', led: '#FF3B4E', ball: '#D96B27' },
    street_classic: { base: '#3B424D', pole: '#4A525E', pad: '#C93B4B', rim: '#F26419', steel: '#AEB9C4', led: '#FF9E2C', ball: '#CC5E20' },
    cyber_court:    { base: '#1E2430', pole: '#2A3242', pad: '#323B52', rim: '#FF4F79', steel: '#9EB2C9', led: '#00E5FF', ball: '#E67A2E' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_arena;
  const ledHex = resolveHex(accentColor, pal.led);
  const padHex = resolveHex(accentColor, pal.pad);

  const smooth = roleProfile.smoothness || 2.45;
  const baseW = 0.88;
  const baseD = 1.18;
  const baseH = 0.22;
  const footH = 0.032;
  const baseZ = -0.34;
  const poleZ = -0.36;
  const poleW = 0.125;
  const poleMidY = rimHeight * 0.56;
  const poleTopY = rimHeight + 0.44;
  const boardW = 1.56;
  const boardH = 1.02;
  const boardD = 0.044;
  const frameW = 0.048;
  const frameD = 0.054;
  const boardRearZ = 0.34;
  const boardZ = boardRearZ + 0.046;
  const boardFrontZ = boardZ + boardD * 0.5;
  const boardCenterY = rimHeight + 0.36;
  const boardTopY = boardCenterY + boardH * 0.5;
  const boardBotY = boardCenterY - boardH * 0.5;
  const rWheel = 0.075;
  const rRim = 0.23;
  const rRimTube = 0.014;
  const rimCenterOffsetZ = 0.075 + rRim;
  const netLen = 0.42;
  const rNetTop = rRim * 0.94;
  const rNetMid = rRim * 0.72;
  const rNetBot = rRim * 0.54;
  const shotClockW = 0.56;
  const shotClockH = 0.34;
  const shotClockD = 0.16;
  const shotClockY = boardTopY + 0.29;
  const shotClockTopY = shotClockY + shotClockH * 0.5 + 0.042;
  const rBall = 0.122;

  const L = strictLayout({
    rimHeight, baseW, baseD, baseH, footH, baseZ, poleZ, poleW, poleMidY, poleTopY,
    boardW, boardH, boardD, frameW, frameD, boardRearZ, boardZ, boardFrontZ,
    boardCenterY, boardTopY, boardBotY, rWheel, rRim, rRimTube, rimCenterOffsetZ,
    netLen, rNetTop, rNetMid, rNetBot, shotClockW, shotClockH, shotClockD,
    shotClockY, shotClockTopY, rBall
  });

  const matBase = makeMat('mat_hoop_base', 'primary_surface', {
    color: pal.base, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matPole = makeMat('mat_hoop_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_hoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRim = makeMat('mat_hoop_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.28, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPad = makeMat('mat_hoop_pad', 'cloth_accent', {
    color: padHex, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matRubber = makeMat('mat_hoop_rubber', 'secondary_trim', {
    color: '#232830', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matNet = makeMat('mat_hoop_net', 'cloth_accent', {
    color: '#F2F4F8', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBall = makeMat('mat_hoop_ball', 'secondary_trim', {
    color: pal.ball, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_hoop_glass', 'glass_clear', {
    color: '#D8EEFF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_hoop_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matClockDecal = makeCanvasDecal('mat_shot_clock_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10141B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3545';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF3B30';
    ctx2d.font = 'bold 144px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24', w * 0.5, h * 0.46, w - 72);
    ctx2d.fillStyle = '#FFB020';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SHOT CLOCK', w * 0.5, h * 0.83, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08,
    transparent: false,
    emissive: '#FF5533', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#FF5533', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF5533', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_arena;
    const nextLed = rHex(applied.accentColor, p.led);
    const nextPad = rHex(applied.accentColor, p.pad);
    if (matByName.mat_hoop_base) matByName.mat_hoop_base.color.set(p.base);
    if (matByName.mat_hoop_pole) matByName.mat_hoop_pole.color.set(p.pole);
    if (matByName.mat_hoop_steel) matByName.mat_hoop_steel.color.set(p.steel);
    if (matByName.mat_hoop_rim) matByName.mat_hoop_rim.color.set(p.rim);
    if (matByName.mat_hoop_pad) matByName.mat_hoop_pad.color.set(nextPad);
    if (matByName.mat_hoop_ball) matByName.mat_hoop_ball.color.set(p.ball);
    if (matByName.mat_hoop_led) {
      matByName.mat_hoop_led.color.set(nextLed);
      setDayEmissive(matByName.mat_hoop_led, nextLed, 0.14);
      setNightEmissive(matByName.mat_hoop_led, nextLed, 1.45);
    }
    if (matByName.mat_shot_clock_decal) {
      setDayEmissive(matByName.mat_shot_clock_decal, '#FF5533', 0.22);
      setNightEmissive(matByName.mat_shot_clock_decal, '#FF5533', 1.25);
    }
  });

  // 1. Weighted Ballast Tank Base, Stabilizer Feet & Transport Wheels
  const baseTankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045, 2, smooth, 0.90));
  const baseTank = markNamedPart(makeMesh('ballast_base', baseTankGeo, matBase));
  baseTank.position.set(0, L.footH + L.baseH * 0.5, L.baseZ);
  animGroup.add(baseTank);
  baseTankGeo.dispose();

  const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.036, L.baseD * 0.74, 0.016, 2, smooth));
  const baseCap = makeMesh('ballast_top_cap', baseCapGeo, matBase);
  baseCap.position.set(0, L.footH + L.baseH + 0.012, L.baseZ - 0.03);
  animGroup.add(baseCap);
  baseCapGeo.dispose();

  const fillPlugGeo = makeLatheProfile([
    [0, 0], [0.048, 0], [0.052, 0.016], [0.044, 0.032], [0, 0.032]
  ], 14);
  const fillPlug = makeMesh('ballast_fill_plug', fillPlugGeo, matRim);
  fillPlug.position.set(L.baseW * 0.24, L.footH + L.baseH + 0.026, L.baseZ - L.baseD * 0.26);
  animGroup.add(fillPlug);
  fillPlugGeo.dispose();

  const footGeo = makeRoundedBox(0.14, L.footH, 0.16, 0.010, 1, 2.8);
  for (const [fi, fx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const foot = makeMesh(`base_foot_${fi}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, L.baseZ + L.baseD * 0.34);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const wheelAxleZ = L.baseZ - L.baseD * 0.38;
  const axleGeo = new THREE.CylinderGeometry(0.016, 0.016, L.baseW + 0.14, 10);
  axleGeo.rotateZ(Math.PI * 0.5);
  const rearAxle = makeMesh('rear_wheel_axle', axleGeo, matSteel);
  rearAxle.position.set(0, L.rWheel, wheelAxleZ);
  animGroup.add(rearAxle);
  axleGeo.dispose();

  const tireGeo = makeLatheProfile([
    [0, -0.026], [L.rWheel * 0.92, -0.026], [L.rWheel, -0.016],
    [L.rWheel, 0.016], [L.rWheel * 0.92, 0.026], [0, 0.026]
  ], 18);
  tireGeo.rotateZ(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.030], [L.rWheel * 0.48, -0.030], [L.rWheel * 0.48, 0.030], [0, 0.030]
  ], 14);
  hubGeo.rotateZ(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const tire = makeMesh(`transport_wheel_${side}`, tireGeo, matRubber);
    tire.position.set(sx * (L.baseW * 0.5 + 0.038), L.rWheel, wheelAxleZ);
    animGroup.add(tire);

    const hub = makeMesh(`transport_hub_${side}`, hubGeo, matSteel);
    hub.position.set(sx * (L.baseW * 0.5 + 0.038), L.rWheel, wheelAxleZ);
    animGroup.add(hub);
  }
  tireGeo.dispose();
  hubGeo.dispose();

  const matBaseDecal = makeCanvasDecal('mat_base_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8562A';
    ctx2d.fillRect(14, 14, w - 28, 12);
    ctx2d.fillStyle = '#F2F5FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO COURT', w * 0.5, h * 0.62, w - 40);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('base_front_badge', baseTank, matBaseDecal, [0.36, 0.11], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 2. Main Support Stanchion, Flange Bolts, Struts & Crank
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.032, 0.28, 0.008, 1, 3.0));
  const flange = markNamedPart(makeMesh('pole_base_flange', flangeGeo, matSteel));
  flange.position.set(0, L.footH + L.baseH + 0.034, L.poleZ);
  animGroup.add(flange);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.022, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * 0.095, L.footH + L.baseH + 0.052, L.poleZ + sz * 0.095);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const lowerPoleH = L.poleMidY - (L.footH + L.baseH);
  const lowerPoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW, lowerPoleH, L.poleW, 0.024, 2, 2.6));
  const lowerPole = markNamedPart(makeMesh('pole_lower', lowerPoleGeo, matPole));
  lowerPole.position.set(0, L.footH + L.baseH + lowerPoleH * 0.5, L.poleZ);
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.036, 0.12, L.poleW + 0.036, 0.016, 2, 2.8));
  const poleCollar = markNamedPart(makeMesh('pole_telescoping_collar', collarGeo, matSteel));
  poleCollar.position.set(0, L.poleMidY, L.poleZ);
  animGroup.add(poleCollar);
  collarGeo.dispose();

  const upperPoleH = L.poleTopY - L.poleMidY + 0.04;
  const upperPoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW * 0.84, upperPoleH, L.poleW * 0.84, 0.020, 2, 2.6));
  const upperPole = markNamedPart(makeMesh('pole_upper', upperPoleGeo, matPole));
  upperPole.position.set(0, L.poleMidY + upperPoleH * 0.5 - 0.02, L.poleZ);
  animGroup.add(upperPole);
  upperPoleGeo.dispose();

  const poleCapGeo = makeRoundedBox(L.poleW * 0.92, 0.034, L.poleW * 0.92, 0.012, 1, 2.6);
  const poleCap = makeMesh('pole_top_cap', poleCapGeo, matRubber);
  poleCap.position.set(0, L.poleTopY + 0.018, L.poleZ);
  animGroup.add(poleCap);
  poleCapGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `base_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.28, L.footH + L.baseH, L.baseZ + L.baseD * 0.36],
      [sx * (L.poleW * 0.42), L.poleMidY - 0.06, L.poleZ + L.poleW * 0.32],
      0.020,
      matSteel,
      { embed: 0.025, radialSeg: 8, parent: animGroup }
    );
  }

  // Rear height-adjustment crank assembly (back_34 detail)
  const crankBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.16, 0.072, 0.012, 1, 2.8));
  const crankBox = markNamedPart(makeMesh('height_crank_box', crankBoxGeo, matSteel));
  crankBox.position.set(0, 1.24, L.poleZ - L.poleW * 0.5 - 0.028);
  animGroup.add(crankBox);
  crankBoxGeo.dispose();

  makeStrutBetween(
    'height_crank_arm',
    [0, 1.24, L.poleZ - L.poleW * 0.5 - 0.055],
    [0.085, 1.15, L.poleZ - L.poleW * 0.5 - 0.115],
    0.011,
    matSteel,
    { embed: 0.015, radialSeg: 8, parent: animGroup }
  );
  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.016, 0], [0.019, 0.035], [0.015, 0.075], [0, 0.075]
  ], 10);
  crankGripGeo.rotateX(-Math.PI * 0.5);
  const crankGrip = makeMesh('height_crank_grip', crankGripGeo, matRubber);
  crankGrip.position.set(0.085, 1.15, L.poleZ - L.poleW * 0.5 - 0.115);
  animGroup.add(crankGrip);
  crankGripGeo.dispose();

  // 3. Cantilever Extension Boom & Rear Backboard H-Frame
  const boomLen = L.boardRearZ - L.poleZ + 0.06;
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.076, boomLen, 0.014, 2, 2.8));
  const boomTop = markNamedPart(makeMesh('cantilever_boom_top', boomGeo, matPole));
  boomTop.position.set(0, L.rimHeight + 0.34, (L.poleZ + L.boardRearZ) * 0.5);
  animGroup.add(boomTop);

  const boomBot = markNamedPart(makeMesh('cantilever_boom_bot', boomGeo, matPole));
  boomBot.position.set(0, L.rimHeight + 0.05, (L.poleZ + L.boardRearZ) * 0.5);
  animGroup.add(boomBot);
  boomGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `boom_diag_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.035, L.rimHeight - 0.24, L.poleZ + 0.03],
      [sx * 0.28, L.rimHeight + 0.06, L.boardRearZ + 0.01],
      0.018,
      matSteel,
      { embed: 0.022, radialSeg: 8, parent: animGroup }
    );
  }

  const hBarVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.66, 0.042, 0.008, 1, 3.0));
  for (const sx of [-1, 1]) {
    const hBarV = makeMesh(`backboard_hframe_v_${sx > 0 ? 'l' : 'r'}`, hBarVGeo, matPole);
    hBarV.position.set(sx * 0.32, L.boardCenterY - 0.04, L.boardRearZ);
    animGroup.add(hBarV);
  }
  hBarVGeo.dispose();

  const hBarHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.70, 0.044, 0.040, 0.008, 1, 3.0));
  for (const [hi, hy] of [[1, L.rimHeight + 0.05], [2, L.rimHeight + 0.44]]) {
    const hBarH = makeMesh(`backboard_hframe_h_${hi}`, hBarHGeo, matPole);
    hBarH.position.set(0, hy, L.boardRearZ);
    animGroup.add(hBarH);
  }
  hBarHGeo.dispose();

  // 4. Pro Acrylic Backboard, Perimeter Frame, Shooter's Square & LED Accent
  const railHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.frameW, L.frameD, 0.010, 2, 2.8));
  const railTop = markNamedPart(makeMesh('backboard_rail_top', railHGeo, matSteel));
  railTop.position.set(0, L.boardTopY - L.frameW * 0.5, L.boardZ);
  animGroup.add(railTop);

  const railBot = markNamedPart(makeMesh('backboard_rail_bot', railHGeo, matSteel));
  railBot.position.set(0, L.boardBotY + L.frameW * 0.5, L.boardZ);
  animGroup.add(railBot);
  railHGeo.dispose();

  const railVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.boardH - L.frameW * 2 - 0.004, L.frameD, 0.010, 2, 2.8));
  for (const sx of [-1, 1]) {
    const railV = makeMesh(`backboard_rail_${sx > 0 ? 'l' : 'r'}`, railVGeo, matSteel);
    railV.position.set(sx * (L.boardW * 0.5 - L.frameW * 0.5), L.boardCenterY, L.boardZ);
    animGroup.add(railV);
  }
  railVGeo.dispose();

  const glassGeo = makeRoundedBox(L.boardW - L.frameW * 2 + 0.014, L.boardH - L.frameW * 2 + 0.014, 0.018, 0.004, 1, 2.4);
  const boardGlass = markNamedPart(makeMesh('backboard_glass', glassGeo, matGlass, false));
  boardGlass.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(boardGlass);
  glassGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_backboard_markings', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    const sqW = w * 0.34;
    const sqH = h * 0.42;
    const sqX = (w - sqW) * 0.5;
    const sqY = h * 0.48;
    ctx2d.strokeStyle = '#FF5A2C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(sqX, sqY, sqW, sqH);
  }, { width: 512, height: 340, roughness: 0.25, metalness: 0.04, transparent: true });
  mountSurfaceDecal('backboard_shooters_square', boardGlass, matBoardDecal, [L.boardW - L.frameW * 2.1, L.boardH - L.frameW * 2.1], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Localized LED accent perimeter strips (<= 10% surface area)
  const ledTopGeo = makeRoundedBox(L.boardW - L.frameW * 2.2, 0.014, 0.012, 0.004, 1, 2.4);
  const ledTop = markNamedPart(makeMesh('backboard_led_top', ledTopGeo, matLed, false));
  ledTop.position.set(0, L.boardTopY - L.frameW - 0.008, L.boardFrontZ - 0.002);
  animGroup.add(ledTop);
  ledTopGeo.dispose();

  const ledSideGeo = makeRoundedBox(0.014, L.boardH - L.frameW * 2.4, 0.012, 0.004, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ledSide = makeMesh(`backboard_led_${sx > 0 ? 'l' : 'r'}`, ledSideGeo, matLed, false);
    ledSide.position.set(sx * (L.boardW * 0.5 - L.frameW - 0.008), L.boardCenterY, L.boardFrontZ - 0.002);
    animGroup.add(ledSide);
  }
  ledSideGeo.dispose();

  // 5. Optional Pro Padding & Resting Spare Basketball (structure knob: hasBackboardPad)
  if (hasBackboardPad) {
    const padBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.032, 0.068, L.frameD + 0.028, 0.020, 2, smooth));
    const padBot = markNamedPart(makeMesh('backboard_pad_bottom', padBotGeo, matPad));
    padBot.position.set(0, L.boardBotY - 0.014, L.boardZ);
    animGroup.add(padBot);
    padBotGeo.dispose();

    const padSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.24, L.frameD + 0.026, 0.018, 2, smooth));
    for (const sx of [-1, 1]) {
      const padSide = makeMesh(`backboard_pad_${sx > 0 ? 'l' : 'r'}`, padSideGeo, matPad);
      padSide.position.set(sx * (L.boardW * 0.5 + 0.012), L.boardBotY + 0.12, L.boardZ);
      animGroup.add(padSide);
    }
    padSideGeo.dispose();

    const polePadH = Math.min(1.22, lowerPoleH - 0.16);
    const polePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.poleW + 0.056, polePadH, L.poleW + 0.056, 0.032, 2, smooth));
    const polePad = markNamedPart(makeMesh('pole_safety_pad', polePadGeo, matPad));
    polePad.position.set(0, L.footH + L.baseH + 0.08 + polePadH * 0.5, L.poleZ);
    animGroup.add(polePad);
    polePadGeo.dispose();

    const strapGeo = makeRoundedBox(L.poleW + 0.068, 0.032, L.poleW + 0.068, 0.008, 1, 2.8);
    for (const [si, sy] of [[1, 0.22], [2, 0.50], [3, 0.78]]) {
      const strap = makeMesh(`pole_pad_strap_${si}`, strapGeo, matRubber);
      strap.position.set(0, L.footH + L.baseH + 0.08 + polePadH * sy, L.poleZ);
      animGroup.add(strap);
    }
    strapGeo.dispose();

    // Resting basketball in a cradle ring on the front-left of the ballast base
    const ballX = -L.baseW * 0.24;
    const ballZ = L.baseZ + L.baseD * 0.24;
    const cradleY = L.footH + L.baseH + 0.014;
    const cradleGeo = new THREE.TorusGeometry(L.rBall * 0.72, 0.014, 8, 18);
    cradleGeo.rotateX(Math.PI * 0.5);
    const cradle = makeMesh('base_ball_cradle', cradleGeo, matRubber);
    cradle.position.set(ballX, cradleY, ballZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const ballGeo = new THREE.SphereGeometry(L.rBall, 18, 14);
    const spareBall = markNamedPart(makeMesh('spare_basketball', ballGeo, matBall));
    spareBall.position.set(ballX, cradleY + L.rBall * 0.78, ballZ);
    animGroup.add(spareBall);
    ballGeo.dispose();

    const seamGeo = new THREE.TorusGeometry(L.rBall + 0.002, 0.0038, 6, 22);
    const seam1 = makeMesh('basketball_seam_h', seamGeo, matRubber);
    seam1.position.copy(spareBall.position);
    seam1.rotation.x = Math.PI * 0.5;
    animGroup.add(seam1);
    const seam2 = makeMesh('basketball_seam_v', seamGeo, matRubber);
    seam2.position.copy(spareBall.position);
    seam2.rotation.y = Math.PI * 0.35;
    animGroup.add(seam2);
    seamGeo.dispose();
  }

  // 6. Breakaway Rim & Woven Net (Zeroed Rest Pose Hinge Mechanism)
  const rimPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.rimHeight, L.boardFrontZ], {
    role: 'rim_breakaway_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: rimFlex
  }));
  const rimOffset = makeOffsetGroup(rimPivot, 'rim_flex_offset', { rot: [rimFlex * 0.42, 0, 0] });

  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.13, 0.022, 0.008, 1, 3.0));
  const rimPlate = markNamedPart(makeMesh('rim_mount_plate', plateGeo, matRim));
  rimPlate.position.set(0, -0.018, 0.011);
  rimOffset.add(rimPlate);
  plateGeo.dispose();

  const springBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.068, 0.088, 0.010, 1, 3.0));
  const springBox = makeMesh('rim_spring_housing', springBoxGeo, matRim);
  springBox.position.set(0, -0.044, 0.056);
  rimOffset.add(springBox);
  springBoxGeo.dispose();

  const gussetPts = [[0, 0.012], [0.085, 0.012], [0.062, -0.068], [0, -0.068]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.014, 0.003, { axis: 'x', cornerRadius: 0.004, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`rim_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matRim);
    gusset.position.set(sx * 0.058, 0, 0.016);
    rimOffset.add(gusset);
  }
  gussetGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rRim, L.rRimTube, 10, 26);
  rimGeo.rotateX(Math.PI * 0.5);
  const rimRing = markNamedPart(makeMesh('basketball_rim', rimGeo, matRim));
  rimRing.position.set(0, 0, L.rimCenterOffsetZ);
  rimOffset.add(rimRing);
  rimGeo.dispose();

  // Woven diamond basketball net (8 CW + 8 CCW spiraling tapered tubes)
  const netStrands = 8;
  for (let i = 0; i < netStrands; i++) {
    const a0 = (i / netStrands) * Math.PI * 2;
    const step = Math.PI / netStrands;
    for (const dir of [1, -1]) {
      const rShift = dir > 0 ? 0.0035 : -0.0035;
      const a1 = a0 + dir * step * 1.15;
      const a2 = a0 + dir * step * 2.3;
      const pts = [
        [Math.cos(a0) * (L.rNetTop + rShift), -0.006, L.rimCenterOffsetZ + Math.sin(a0) * (L.rNetTop + rShift)],
        [Math.cos(a1) * (L.rNetMid + rShift), -L.netLen * 0.52, L.rimCenterOffsetZ + Math.sin(a1) * (L.rNetMid + rShift)],
        [Math.cos(a2) * (L.rNetBot + rShift), -L.netLen, L.rimCenterOffsetZ + Math.sin(a2) * (L.rNetBot + rShift)]
      ];
      const strandGeo = makeTaperedTube(pts, [0.0052, 0.0046, 0.0042], { tubularSeg: 6, radialSeg: 5, capEnds: true });
      const strand = makeMesh(`net_strand_${dir > 0 ? 'cw' : 'ccw'}_${i + 1}`, strandGeo, matNet, false);
      rimOffset.add(strand);
      strandGeo.dispose();
    }
  }

  const netBotRingGeo = new THREE.TorusGeometry(L.rNetBot, 0.0055, 6, 18);
  netBotRingGeo.rotateX(Math.PI * 0.5);
  const netBotRing = makeMesh('net_bottom_ring', netBotRingGeo, matNet, false);
  netBotRing.position.set(0, -L.netLen, L.rimCenterOffsetZ);
  rimOffset.add(netBotRing);
  netBotRingGeo.dispose();

  // 7. Optional Overhead Shot Clock Module (structure knob: hasShotClock)
  if (hasShotClock) {
    const scPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.16, 0.036, 0.006, 1, 2.8));
    for (const sx of [-1, 1]) {
      const scPost = makeMesh(`shot_clock_mount_${sx > 0 ? 'l' : 'r'}`, scPostGeo, matSteel);
      scPost.position.set(sx * 0.20, L.boardTopY + 0.065, L.boardZ);
      animGroup.add(scPost);
    }
    scPostGeo.dispose();

    const scHousingGeo = makeRecessedPanel(L.shotClockW, L.shotClockH, L.shotClockD, 0.034, 0.022, 0.012, { upAxis: '+z' });
    const scHousing = markNamedPart(makeMesh('shot_clock_housing', scHousingGeo, matPole));
    scHousing.position.set(0, L.shotClockY, L.boardZ);
    animGroup.add(scHousing);
    scHousingGeo.dispose();

    mountSurfaceDecal('shot_clock_display', scHousing, matClockDecal, [L.shotClockW - 0.082, L.shotClockH - 0.082], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.022,
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const buzzerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shotClockW * 0.72, 0.036, 0.056, 0.010, 1, 2.6));
    const buzzer = markNamedPart(makeMesh('shot_clock_buzzer', buzzerGeo, matLed, false));
    buzzer.position.set(0, L.shotClockY + L.shotClockH * 0.5 + 0.018, L.boardZ);
    animGroup.add(buzzer);
    buzzerGeo.dispose();

    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.12, 0.048, 0.008, 1, 2.8));
    const jBox = makeMesh('shot_clock_rear_jbox', jBoxGeo, matBase);
    jBox.position.set(0, L.shotClockY - 0.02, L.boardZ - L.shotClockD * 0.5 - 0.020);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    makeStrutBetween(
      'shot_clock_conduit',
      [0, L.shotClockY - 0.06, L.boardZ - L.shotClockD * 0.5 - 0.024],
      [0, L.poleTopY - 0.06, L.poleZ + 0.02],
      0.012,
      matRubber,
      { embed: 0.02, radialSeg: 6, parent: animGroup }
    );
  }

  // 8. Hardware Interface Sockets & Analytical Colliders
  addSocket('interior_socket', rimOffset, [0, -0.02, L.rimCenterOffsetZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasShotClock ? L.shotClockTopY : L.boardTopY, L.boardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.24, L.footH + L.baseH + 0.014, L.baseZ + L.baseD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseTank, {
    name: 'col_hoop_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_pole',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH + L.poleTopY) * 0.5, L.poleZ],
    halfExtents: [L.poleW * 0.72, (L.poleTopY - L.footH - L.baseH) * 0.5, L.poleW * 0.72],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_backboard',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY, L.boardZ],
    halfExtents: [L.boardW * 0.52, L.boardH * 0.52, L.frameD * 0.75],
    layer: 'prop'
  });
  addCollider({
    name: 'col_hoop_rim',
    type: 'box',
    parentNode: rimOffset,
    center: [0, -L.netLen * 0.25, L.rimCenterOffsetZ],
    halfExtents: [L.rRim + 0.02, L.netLen * 0.30, L.rRim + 0.02],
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