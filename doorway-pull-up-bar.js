// Asset: doorway_pull_up_bar | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Multi-grip leverage doorway pull-up bar with foldable hook frame & optional telemetry pod.
// Rig: hinge_mechanism (lever_pivot folds rear hook frame) | Pivot: bottom-center (+Z front).

export const meta = {
  id: 'doorway_pull_up_bar',
  name: 'Doorway Pull-Up Bar',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['gym_equipment', 'foldable_frame', 'multi_grip_bar', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'pullup', 'bar', 'home_gym', 'workout', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left under-bar D-ring anchor for resistance bands or gym rings',
    slot_2: 'Right under-bar D-ring anchor for resistance bands or gym rings',
    top_stack: 'Top center of foldable doorway catch bar for hanging towels or straps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_carbon',
      options: ['pro_carbon', 'gym_crimson', 'titanium_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.84,
      max: 1.20,
      step: 0.06
    },
    hasParallelGrips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSmartCounter: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Carbon Multi-Grip',
      values: { colorway: 'pro_carbon', accentColor: '', widthSpan: 1.02, hasParallelGrips: true, hasSmartCounter: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Folded Bar',
      values: { colorway: 'titanium_volt', accentColor: '', widthSpan: 0.84, hasParallelGrips: false, hasSmartCounter: false, openAmount: 0.8, nightMode: false }
    },
    grand_max: {
      label: 'Wide Crimson Gym Bar',
      values: { colorway: 'gym_crimson', accentColor: '', widthSpan: 1.20, hasParallelGrips: true, hasSmartCounter: true, openAmount: 0.0, nightMode: false }
    },
    night_or_state: {
      label: 'Night Telemetry Mode',
      values: { colorway: 'pro_carbon', accentColor: '#00E5FF', widthSpan: 1.08, hasParallelGrips: true, hasSmartCounter: true, openAmount: 0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Straight Smart Bar',
      values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', widthSpan: 0.96, hasParallelGrips: false, hasSmartCounter: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'adjustable_dumbbell_rack',
    'foldable_weight_bench',
    'gym_kettlebell_set',
    'foam_roller_mat_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_carbon', 'gym_crimson', 'titanium_volt'], 'pro_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.84, 1.20, 1.02);
  const hasParallelGrips = options.hasParallelGrips !== undefined ? Boolean(options.hasParallelGrips) : true;
  const hasSmartCounter = options.hasSmartCounter !== undefined ? Boolean(options.hasSmartCounter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasParallelGrips, hasSmartCounter, openAmount, nightMode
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
    pro_carbon:    { steel: '#2D333B', bracket: '#454E5A', rubber: '#22262C', accent: '#D4A24C', led: '#00E5FF' },
    gym_crimson:   { steel: '#2A2E35', bracket: '#3D434D', rubber: '#1F2227', accent: '#C93B4B', led: '#FF5A5F' },
    titanium_volt: { steel: '#6C7684', bracket: '#3E4652', rubber: '#262B32', accent: '#8CC63F', led: '#A8FF35' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_carbon;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const halfW = widthSpan * 0.5;
  const jambX = halfW * 0.60;
  const L = strictLayout({
    widthSpan,
    halfW,
    jambX,
    footH: 0.036,
    postH: 0.305,
    postW: 0.068,
    postD: 0.032,
    jambPlateZ: -0.015,
    tieY: 0.088,
    barY: 0.240,
    barZ: 0.095,
    rTube: 0.019,
    rGrip: 0.0255,
    rCollar: 0.0275,
    hingeY: 0.305,
    hingeZ: -0.015,
    hookTopY: 0.155,
    hookBackZ: -0.220,
    parallelX: jambX * 0.58,
    parallelFrontZ: 0.265,
    hasParallelGrips,
    hasSmartCounter
  });

  const sm = roleProfile.smoothness || 2.55;
  const matSteel = makeMat('mat_bar_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBracket = makeMat('mat_bar_bracket', 'metal_hardware', {
    color: pal.bracket, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.85,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_bar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber', weathering: 'none'
  });
  const matAccent = makeMat('mat_bar_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matLed = makeMat('mat_bar_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_bar_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });

  const matScreenDecal = makeCanvasDecal('mat_bar_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('REPS 24', 28, 72, 220);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('03:45', w - 28, 68, 160);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MAX LOAD 150KG', 28, h - 28, 250);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('LOCK OK', w - 28, h - 28, 150);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matRearDecal = makeCanvasDecal('mat_bar_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-DOOR 150KG', w * 0.5, h * 0.45, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FIT 65-95CM FRAME', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_carbon;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
    if (matByName.mat_bar_bracket) matByName.mat_bar_bracket.color.set(p.bracket);
    if (matByName.mat_bar_rubber) matByName.mat_bar_rubber.color.set(p.rubber);
    if (matByName.mat_bar_accent) matByName.mat_bar_accent.color.set(aHex);
    if (matByName.mat_bar_led) {
      matByName.mat_bar_led.color.set(lHex);
      setDayEmissive(matByName.mat_bar_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bar_led, lHex, 1.45);
    }
    if (matByName.mat_bar_screen_decal) {
      setDayEmissive(matByName.mat_bar_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_bar_screen_decal, '#FFFFFF', 0.95);
    }
  });

  // --- Primary Structure: Main Ergonomic Pull-Up Crossbar ---
  const mainBarPts = [
    [-L.halfW, L.barY - 0.038, L.barZ + 0.018],
    [-L.jambX - 0.055, L.barY, L.barZ],
    [0, L.barY, L.barZ],
    [L.jambX + 0.055, L.barY, L.barZ],
    [L.halfW, L.barY - 0.038, L.barZ + 0.018]
  ];
  const mainBar = markNamedPart(makeMesh(
    'bar_main_crossbar',
    makeTaperedTube(mainBarPts, L.rTube, 26, 12, { capEnds: true }),
    matSteel
  ));
  animGroup.add(mainBar);

  // Outer wide-grip & inner close-grip foam sleeves + machined collars + end caps
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012], [L.rCollar, -0.012], [L.rCollar + 0.002, -0.006],
    [L.rCollar + 0.002, 0.006], [L.rCollar, 0.012], [0, 0.012]
  ], 12));
  const endCapGeo = makeLatheProfile([
    [0, 0], [L.rGrip + 0.001, 0], [L.rGrip, 0.014], [L.rTube * 0.72, 0.024], [0, 0.026]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const widePts = [
      [sgn * (L.jambX + 0.068), L.barY - 0.003, L.barZ + 0.002],
      [sgn * (L.halfW - 0.016), L.barY - 0.034, L.barZ + 0.016]
    ];
    const wideGrip = markNamedPart(makeMesh(
      `bar_wide_grip_${tag}`,
      makeTaperedTube(widePts, L.rGrip, 10, 12, { capEnds: true }),
      matRubber
    ));
    animGroup.add(wideGrip);

    const closeStart = Math.min(L.jambX - 0.048, 0.255);
    const closeEnd = 0.095;
    const closePts = [
      [sgn * closeEnd, L.barY, L.barZ],
      [sgn * closeStart, L.barY, L.barZ]
    ];
    const closeGrip = markNamedPart(makeMesh(
      `bar_close_grip_${tag}`,
      makeTaperedTube(closePts, L.rGrip, 8, 12, { capEnds: true }),
      matRubber
    ));
    animGroup.add(closeGrip);

    const colOut = makeMesh(`bar_collar_out_${tag}`, collarGeo, matAccent);
    colOut.rotation.z = Math.PI * 0.5;
    colOut.position.set(sgn * (L.jambX + 0.056), L.barY, L.barZ);
    const colIn = makeMesh(`bar_collar_in_${tag}`, collarGeo, matAccent);
    colIn.rotation.z = Math.PI * 0.5;
    colIn.position.set(sgn * (closeEnd - 0.010), L.barY, L.barZ);
    animGroup.add(colOut, colIn);

    const cap = makeMesh(`bar_end_cap_${tag}`, endCapGeo, matAccent);
    cap.position.set(sgn * (L.halfW - 0.010), L.barY - 0.036, L.barZ + 0.017);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.56 : Math.PI * 0.56;
    animGroup.add(cap);
  }
  collarGeo.dispose();
  endCapGeo.dispose();

  // --- Secondary Structure: Door-Jamb Vertical Braces, Rubber Pads, Gussets & Tie Bar ---
  const footGeo = makeRoundedBox(L.postW + 0.022, L.footH, 0.118, 0.012, 2, sm);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH - L.footH * 0.5, L.postD, 0.008, 2, sm));
  const jambPadGeo = makeRoundedBox(L.postW + 0.014, L.postH - 0.068, 0.036, 0.010, 2, 2.3);
  const gussetPts = [
    [L.jambPlateZ + 0.005, L.barY - 0.135],
    [L.jambPlateZ + 0.005, L.barY + 0.010],
    [L.barZ, L.barY + 0.010],
    [L.barZ, L.barY - 0.022]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018, 0.004, {
    axis: 'x', cornerRadius: 0.006, bevelSegments: 1
  }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.008, 0.056, 0.056, 0.010, 2, sm));
  const boltGeo = new THREE.CylinderGeometry(0.0075, 0.0075, 0.016, 6);
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.046, 0.046, 0.008, 2, sm));
  const pinGeo = makeLatheProfile([
    [0, -0.044], [0.011, -0.044], [0.011, 0.036], [0.017, 0.036], [0.017, 0.048], [0, 0.048]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jx = sgn * L.jambX;

    const foot = markNamedPart(makeMesh(`jamb_foot_${tag}`, footGeo, matRubber));
    foot.position.set(jx, L.footH * 0.5, L.jambPlateZ + 0.008);
    animGroup.add(foot);

    const post = markNamedPart(makeMesh(`jamb_post_${tag}`, postGeo, matBracket));
    post.position.set(jx, L.footH * 0.5 + (L.postH - L.footH * 0.5) * 0.5, L.jambPlateZ);
    animGroup.add(post);

    const pad = markNamedPart(makeMesh(`jamb_pad_${tag}`, jambPadGeo, matRubber));
    pad.position.set(jx, L.footH + (L.postH - 0.068) * 0.5 + 0.010, L.jambPlateZ - L.postD * 0.5 - 0.012);
    animGroup.add(pad);

    makeStrutBetween(
      `jamb_arm_${tag}`,
      [jx, L.barY, L.jambPlateZ],
      [jx, L.barY, L.barZ],
      0.019,
      matSteel,
      { parent: animGroup, embed: 0.012, radialSeg: 10 }
    );

    const gusset = markNamedPart(makeMesh(`jamb_gusset_${tag}`, gussetGeo, matBracket));
    gusset.position.set(jx, 0, 0);
    animGroup.add(gusset);

    const clampBlk = makeMesh(`jamb_bar_clamp_${tag}`, clampGeo, matBracket);
    clampBlk.position.set(jx, L.barY, L.barZ);
    animGroup.add(clampBlk);

    for (const [bi, by, bz] of [[1, L.barY - 0.095, L.jambPlateZ + 0.014], [2, L.barY + 0.022, L.barZ + 0.024]]) {
      const bolt = makeMesh(`jamb_bolt_${tag}_${bi}`, boltGeo, matAccent);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(jx, by, bz);
      animGroup.add(bolt);
    }

    const knuckle = markNamedPart(makeMesh(`hinge_knuckle_${tag}`, knuckleGeo, matBracket));
    knuckle.position.set(jx, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);

    const pin = makeMesh(`hinge_pin_${tag}`, pinGeo, matAccent);
    pin.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    pin.position.set(jx, L.hingeY, L.hingeZ);
    animGroup.add(pin);
  }
  footGeo.dispose(); postGeo.dispose(); jambPadGeo.dispose();
  gussetGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();
  knuckleGeo.dispose(); pinGeo.dispose();

  // Lower Stabilizer Tie-Bar + Rear Spec Plaque (BACK 3/4 Detail)
  makeStrutBetween(
    'jamb_tie_bar',
    [-L.jambX, L.tieY, L.jambPlateZ],
    [L.jambX, L.tieY, L.jambPlateZ],
    0.014,
    matSteel,
    { parent: animGroup, embed: 0.016, radialSeg: 10 }
  );

  const rearPlate = markNamedPart(makeMesh(
    'bar_rear_spec_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.048, 0.016, 0.004, 1, 2.6)),
    matBracket
  ));
  rearPlate.position.set(0, L.tieY, L.jambPlateZ - 0.012);
  animGroup.add(rearPlate);

  mountSurfaceDecal('bar_rear_spec_decal', rearPlate, matRearDecal, [0.145, 0.036], {
    face: '-z', surfaceOffset: 0.0035, parent: animGroup
  });

  // --- Optional Structure 1: Neutral-Grip Parallel Hammer Handles ---
  if (L.hasParallelGrips) {
    const pClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.052, 0.052, 0.008, 2, sm));
    const pCapGeo = makeLatheProfile([[0, 0], [L.rGrip, 0], [L.rTube * 0.7, 0.018], [0, 0.020]], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * L.parallelX;

      const pClamp = makeMesh(`parallel_clamp_${tag}`, pClampGeo, matBracket);
      pClamp.position.set(px, L.barY, L.barZ);
      animGroup.add(pClamp);

      const pArmPts = [
        [px, L.barY, L.barZ],
        [px, L.barY + 0.006, L.barZ + 0.065],
        [px, L.barY, L.parallelFrontZ]
      ];
      const pArm = markNamedPart(makeMesh(
        `parallel_arm_${tag}`,
        makeTaperedTube(pArmPts, 0.0165, 12, 10, { capEnds: true }),
        matSteel
      ));
      animGroup.add(pArm);

      const pGrip = markNamedPart(makeMesh(
        `parallel_grip_${tag}`,
        makeTaperedTube(
          [[px, L.barY + 0.002, L.barZ + 0.048], [px, L.barY, L.parallelFrontZ - 0.012]],
          L.rGrip - 0.001, 8, 12, { capEnds: true }
        ),
        matRubber
      ));
      animGroup.add(pGrip);

      const pCap = makeMesh(`parallel_cap_${tag}`, pCapGeo, matAccent);
      pCap.rotation.x = Math.PI * 0.5;
      pCap.position.set(px, L.barY, L.parallelFrontZ - 0.008);
      animGroup.add(pCap);

      makeStrutBetween(
        `parallel_brace_${tag}`,
        [px, L.barY - 0.008, L.barZ + 0.095],
        [sgn * L.jambX, L.barY - 0.095, L.jambPlateZ + 0.008],
        0.010,
        matSteel,
        { parent: animGroup, embed: 0.010, radialSeg: 8 }
      );
    }
    pClampGeo.dispose();
    pCapGeo.dispose();
  }

  // --- Optional Structure 2: Center Smart Rep-Counter Telemetry Pod & Resistance D-Rings ---
  if (L.hasSmartCounter) {
    const saddle = makeMesh(
      'bar_counter_saddle',
      bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.050, 0.050, 0.008, 2, sm)),
      matBracket
    );
    saddle.position.set(0, L.barY, L.barZ);
    animGroup.add(saddle);

    const counterGroup = new THREE.Group();
    counterGroup.name = 'bar_counter_pod_group';
    counterGroup.position.set(0, L.barY + 0.042, L.barZ + 0.012);
    counterGroup.rotation.x = -0.34;
    animGroup.add(counterGroup);

    const counterHost = markNamedPart(makeMesh(
      'bar_counter_housing',
      makeRecessedPanel(0.148, 0.068, 0.036, 0.012, 0.014, 0.006, { face: '+z' }),
      matBracket
    ));
    counterGroup.add(counterHost);

    mountSurfaceDecal('bar_counter_screen', counterHost, matScreenDecal, [0.118, 0.042], {
      face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.002, parent: counterGroup
    });

    const screenGlass = makeMesh(
      'bar_counter_glass',
      makeRoundedBox(0.120, 0.044, 0.004, 0.002, 1, 2.5),
      matGlass,
      false
    );
    screenGlass.position.set(0, 0, 0.015);
    counterGroup.add(screenGlass);

    const ledStrip = makeMesh(
      'bar_counter_led_strip',
      makeRoundedBox(0.088, 0.007, 0.008, 0.003, 1, 2.5),
      matLed,
      false
    );
    ledStrip.position.set(0, 0.035, 0.008);
    counterGroup.add(ledStrip);

    const sideBtn = makeMesh(
      'bar_counter_btn',
      makeRoundedBox(0.012, 0.022, 0.014, 0.003, 1, 2.5),
      matAccent
    );
    sideBtn.position.set(0.077, 0, 0);
    counterGroup.add(sideBtn);

    const dRingGeo = new THREE.TorusGeometry(0.022, 0.0055, 8, 14);
    const dTabGeo = makeRoundedBox(0.022, 0.024, 0.022, 0.004, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const dx = sgn * 0.145;
      const dTab = makeMesh(`bar_dring_tab_${tag}`, dTabGeo, matBracket);
      dTab.position.set(dx, L.barY - 0.022, L.barZ);
      const dRing = markNamedPart(makeMesh(`bar_dring_${tag}`, dRingGeo, matAccent));
      dRing.position.set(dx, L.barY - 0.044, L.barZ);
      animGroup.add(dTab, dRing);
    }
    dRingGeo.dispose();
    dTabGeo.dispose();
  }

  // --- Articulated Mechanism: Foldable Rear Leverage Hook Frame (lever_pivot) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'fold_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_fold_offset', {
    rot: [-openAmount * (72 * Math.PI / 180), 0, 0]
  });

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jx = sgn * L.jambX;
    const armPts = [
      [jx, 0, 0],
      [jx, L.hookTopY * 0.62, L.hookBackZ * 0.25],
      [jx, L.hookTopY, L.hookBackZ * 0.68],
      [jx, L.hookTopY, L.hookBackZ]
    ];
    const leverArm = markNamedPart(makeMesh(
      `lever_arm_${tag}`,
      makeTaperedTube(armPts, 0.0165, 16, 10, { capEnds: true }),
      matSteel
    ));
    leverOffset.add(leverArm);

    makeStrutBetween(
      `lever_brace_${tag}`,
      [jx, L.hookTopY * 0.55, L.hookBackZ * 0.28],
      [jx * 0.72, L.hookTopY, L.hookBackZ],
      0.011,
      matBracket,
      { parent: leverOffset, embed: 0.010, radialSeg: 8 }
    );
  }

  const catchW = L.jambX * 2 + 0.14;
  const catchBar = markNamedPart(makeMesh(
    'lever_catch_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(catchW, 0.036, 0.044, 0.009, 2, sm)),
    matSteel
  ));
  catchBar.position.set(0, L.hookTopY, L.hookBackZ);
  leverOffset.add(catchBar);

  const catchPad = markNamedPart(makeMesh(
    'lever_catch_pad',
    makeRoundedBox(catchW - 0.08, 0.048, 0.056, 0.014, 2, 2.2),
    matRubber
  ));
  catchPad.position.set(0, L.hookTopY, L.hookBackZ + 0.004);
  leverOffset.add(catchPad);

  const catchCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.044, 0.050, 0.006, 1, sm));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`lever_cap_${sgn > 0 ? 'l' : 'r'}`, catchCapGeo, matAccent);
    cap.position.set(sgn * (catchW * 0.5 + 0.004), L.hookTopY, L.hookBackZ);
    leverOffset.add(cap);
  }
  catchCapGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('slot_1', animGroup, [-0.145, L.barY - 0.062, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_2', animGroup, [0.145, L.barY - 0.062, L.barZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', leverOffset, [0, L.hookTopY + 0.026, L.hookBackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bar_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lever_frame',
    type: 'box',
    parentNode: leverOffset,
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