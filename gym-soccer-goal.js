// Asset: gym_soccer_goal | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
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
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'sports_goal', 'target_zone', 'customizable_colorway'],
  sceneTags: ['gym', 'soccer', 'futsal', 'goal', 'sports', 'fitness', 'indoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the goal mouth interior for soccer balls or goal-line VFX',
    top_stack: 'Top center of the crossbar for score beacons or training cameras',
    slot_1: 'Side post anchor for cones, water bottles, or gym accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'futsal_classic',
      options: ['futsal_classic', 'varsity_navy', 'pro_carbon']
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
    hasTrainingKit: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Futsal Goal',
      values: { colorway: 'futsal_classic', accentColor: '', goalWidth: 2.60, hasTrainingKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Youth Training Goal',
      values: { colorway: 'varsity_navy', accentColor: '', goalWidth: 2.00, hasTrainingKit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Tournament Goal',
      values: { colorway: 'pro_carbon', accentColor: '', goalWidth: 3.20, hasTrainingKit: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Arena Sensor Goal',
      values: { colorway: 'pro_carbon', accentColor: '#00E5FF', goalWidth: 2.60, hasTrainingKit: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Varsity Match Goal',
      values: { colorway: 'varsity_navy', accentColor: '#FF9E2C', goalWidth: 2.80, hasTrainingKit: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_futsal_ball',
    'gym_training_cone_set',
    'gym_scoreboard_stand',
    'gym_locker_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeStrutBetween, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['futsal_classic', 'varsity_navy', 'pro_carbon'], 'futsal_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const goalWidth = clamp(options.goalWidth, 2.00, 3.20, 2.60);
  const hasTrainingKit = options.hasTrainingKit !== undefined ? Boolean(options.hasTrainingKit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, goalWidth, hasTrainingKit, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    futsal_classic: { post: '#F2F5F9', stripe: '#D63844', metal: '#9AA6B4', rubber: '#2B3038', bag: '#394659', target: '#FF9E2C', glow: '#3FB950' },
    varsity_navy:   { post: '#EEF3F8', stripe: '#2859B8', metal: '#A6B3C2', rubber: '#262C36', bag: '#2E4368', target: '#FF5A4E', glow: '#FF9E2C' },
    pro_carbon:     { post: '#3B424E', stripe: '#E6A82E', metal: '#B8C4D0', rubber: '#22262D', bag: '#4A3628', target: '#00E5FF', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.futsal_classic;
  const glowHex = resolveHex(accentColor, pal.glow);
  const targetHex = resolveHex(accentColor, pal.target);

  const goalW = goalWidth * S;
  const halfW = goalW * 0.5;
  const goalH = 1.72 * S;
  const depth = 1.08 * S;
  const topDepth = 0.44 * S;
  const frontZ = depth * 0.42;
  const rearZ = frontZ - depth;
  const topBackZ = frontZ - topDepth;
  const postThick = 0.088 * S;
  const padH = 0.032 * S;
  const railH = 0.052 * S;
  const rBackstay = 0.024 * S;
  const rWheel = 0.068 * S;
  const rTarget = 0.21 * S;
  const rBall = 0.115 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);

  const L = strictLayout({
    S, goalW, halfW, goalH, depth, topDepth, frontZ, rearZ, topBackZ,
    postThick, padH, railH, rBackstay, rWheel, rTarget, rBall, smooth, hasTrainingKit
  });

  const matPost = makeMat('mat_goal_post', 'primary_surface', {
    color: pal.post, roughness: 0.36, metalness: 0.20, hdrMetalness: 0.42
  });
  const matStripe = makeMat('mat_goal_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.38, metalness: 0.12, hdrMetalness: 0.28
  });
  const matMetal = makeMat('mat_goal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_goal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBag = makeMat('mat_goal_sandbag', 'cloth_accent', {
    color: pal.bag, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTarget = makeMat('mat_goal_target', 'cloth_accent', {
    color: targetHex, roughness: 0.48, metalness: 0.05
  });
  const matEmissive = makeMat('mat_goal_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNet = makeCanvasDecal('mat_goal_net', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F7F9FC';
    ctx2d.lineWidth = 7;
    const step = 32;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(x + h, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#E5ECF4';
    for (let y = 0; y <= h; y += step * 0.5) {
      for (let x = 0; x <= w; x += step * 0.5) {
        if (((Math.round(x / (step * 0.5)) + Math.round(y / (step * 0.5))) % 2) === 0) {
          ctx2d.beginPath();
          ctx2d.arc(x, y, 4.5, 0, Math.PI * 2);
          ctx2d.fill();
        }
      }
    }
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, alphaTest: 0.35, transparent: false, doubleSide: true });
  if (matNet.map) {
    matNet.map.wrapS = THREE.RepeatWrapping;
    matNet.map.wrapT = THREE.RepeatWrapping;
    matNet.map.repeat.set(2.2, 1.6);
  }

  const matDisplayDecal = makeCanvasDecal('mat_goal_sensor_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B212A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384658';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GYM PRO · 00', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 96, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.futsal_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    const tHex = rHex(applied.accentColor, p.target);
    if (matByName.mat_goal_post) matByName.mat_goal_post.color.set(p.post);
    if (matByName.mat_goal_stripe) matByName.mat_goal_stripe.color.set(p.stripe);
    if (matByName.mat_goal_metal) matByName.mat_goal_metal.color.set(p.metal);
    if (matByName.mat_goal_rubber) matByName.mat_goal_rubber.color.set(p.rubber);
    if (matByName.mat_goal_sandbag) matByName.mat_goal_sandbag.color.set(p.bag);
    if (matByName.mat_goal_target) matByName.mat_goal_target.color.set(tHex);
    if (matByName.mat_goal_led) {
      matByName.mat_goal_led.color.set(gHex);
      setDayEmissive(matByName.mat_goal_led, gHex, 0.22);
      setNightEmissive(matByName.mat_goal_led, gHex, 1.45);
    }
    if (matByName.mat_goal_sensor_decal) {
      setDayEmissive(matByName.mat_goal_sensor_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_goal_sensor_decal, gHex, 1.15);
    }
  });

  const postH = L.goalH - L.padH * 0.7;
  const postGeo = makeRoundedBox(L.postThick, postH, L.postThick, 0.022 * S, 2, L.smooth);
  const stripeGeo = makeRoundedBox(L.postThick + 0.012 * S, 0.20 * S, L.postThick + 0.012 * S, 0.014 * S, 1, L.smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.044 * S, 0.056 * S, L.postThick + 0.052 * S, 0.010 * S, 1, 2.8));
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.036 * S, L.postThick + 0.036 * S, L.postThick + 0.036 * S, 0.016 * S, 2, 2.6));
  const padGeo = makeRoundedBox(0.14 * S, L.padH, 0.16 * S, 0.010 * S, 1, 2.5);
  const clipGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.034 * S, 0.006 * S, 1, 2.6);

  const postMeshes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfW;

    const post = markNamedPart(makeMesh(`goal_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.padH * 0.7 + postH * 0.5, L.frontZ);
    animGroup.add(post);
    postMeshes.push(post);

    for (const [si, sy] of [0.34, 0.86, 1.38].entries()) {
      const band = makeMesh(`post_stripe_${tag}_${si + 1}`, stripeGeo, matStripe);
      band.position.set(px, sy * S, L.frontZ);
      animGroup.add(band);
    }

    const shoe = makeMesh(`post_shoe_${tag}`, shoeGeo, matMetal);
    shoe.position.set(px, L.padH + 0.020 * S, L.frontZ - 0.006 * S);
    animGroup.add(shoe);

    const gusset = markNamedPart(makeMesh(`goal_corner_gusset_${tag}`, gussetGeo, matMetal));
    gusset.position.set(px, L.goalH, L.frontZ);
    animGroup.add(gusset);

    const padFront = makeMesh(`floor_pad_f_${tag}`, padGeo, matRubber);
    padFront.position.set(px, L.padH * 0.5, L.frontZ);
    const padRear = makeMesh(`floor_pad_b_${tag}`, padGeo, matRubber);
    padRear.position.set(px, L.padH * 0.5, L.rearZ);
    animGroup.add(padFront, padRear);

    for (const [ci, cy] of [0.30, 0.72, 1.14, 1.52].entries()) {
      const clip = makeMesh(`net_clip_post_${tag}_${ci + 1}`, clipGeo, matRubber);
      clip.position.set(px, cy * S, L.frontZ - L.postThick * 0.5 - 0.008 * S);
      animGroup.add(clip);
    }
  }
  postGeo.dispose(); stripeGeo.dispose(); shoeGeo.dispose(); gussetGeo.dispose();

  const crossbarGeo = makeRoundedBox(L.goalW + L.postThick * 0.9, L.postThick, L.postThick, 0.022 * S, 2, L.smooth);
  const crossbar = markNamedPart(makeMesh('goal_crossbar', crossbarGeo, matPost));
  crossbar.position.set(0, L.goalH, L.frontZ);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const barStripeGeo = makeRoundedBox(0.24 * S, L.postThick + 0.012 * S, L.postThick + 0.012 * S, 0.014 * S, 1, L.smooth);
  for (const [bi, frac] of [-0.66, -0.22, 0.22, 0.66].entries()) {
    const sb = makeMesh(`crossbar_stripe_${bi + 1}`, barStripeGeo, matStripe);
    sb.position.set(frac * L.halfW, L.goalH, L.frontZ);
    animGroup.add(sb);
  }
  barStripeGeo.dispose();

  for (const [ci, frac] of [-0.75, -0.38, 0, 0.38, 0.75].entries()) {
    const clip = makeMesh(`net_clip_top_${ci + 1}`, clipGeo, matRubber);
    clip.position.set(frac * L.halfW, L.goalH - 0.008 * S, L.frontZ - L.postThick * 0.5 - 0.008 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.11 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  const sensorHousing = markNamedPart(makeMesh('goal_sensor_housing', sensorHousingGeo, matRubber));
  sensorHousing.position.set(0, L.goalH + L.postThick * 0.5 + 0.044 * S, L.frontZ);
  animGroup.add(sensorHousing);
  sensorHousingGeo.dispose();

  mountSurfaceDecal('goal_counter_decal', sensorHousing, matDisplayDecal, [0.38 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledGeo = makeRoundedBox(0.26 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const led = makeMesh(`goal_led_strip_${sgn > 0 ? 'l' : 'r'}`, ledGeo, matEmissive, false);
    led.position.set(sgn * (L.halfW * 0.52), L.goalH - L.postThick * 0.5 - 0.004 * S, L.frontZ + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const railY = L.padH + L.railH * 0.5 - 0.006 * S;
  const sideRailGeo = makeRoundedBox(L.railH, L.railH, L.depth, 0.014 * S, 1, 2.6);
  const rearBarGeo = makeRoundedBox(L.goalW + L.railH, L.railH + 0.008 * S, L.railH + 0.008 * S, 0.014 * S, 1, 2.6);
  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rWheel * 0.92, -0.022 * S], [L.rWheel, -0.012 * S],
    [L.rWheel, 0.012 * S], [L.rWheel * 0.92, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rWheel * 0.42, -0.026 * S], [L.rWheel * 0.42, 0.026 * S], [0, 0.026 * S]
  ], 10);

  const rearFrameMeshes = [];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.halfW;

    const sideRail = markNamedPart(makeMesh(`ground_rail_${tag}`, sideRailGeo, matMetal));
    sideRail.position.set(px, railY, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(sideRail);
    rearFrameMeshes.push(sideRail);

    const stayPts = [
      [px, L.goalH - 0.03 * S, L.frontZ - 0.02 * S],
      [px, L.goalH - 0.04 * S, L.topBackZ + 0.08 * S],
      [px, L.goalH - 0.14 * S, L.topBackZ - 0.02 * S],
      [px, railY + 0.02 * S, L.rearZ + 0.02 * S]
    ];
    const stayGeo = makeTaperedTube(stayPts, L.rBackstay, 16, 10, { profile: 'round', capEnds: true });
    const stay = markNamedPart(makeMesh(`backstay_${tag}`, stayGeo, matMetal));
    animGroup.add(stay);
    rearFrameMeshes.push(stay);
    stayGeo.dispose();

    makeStrutBetween(
      `corner_strut_${tag}`,
      [px, L.goalH - 0.34 * S, L.frontZ - 0.02 * S],
      [px, L.goalH - 0.08 * S, L.topBackZ + 0.06 * S],
      0.015 * S, matMetal, { parent: animGroup, embed: 0.015 * S }
    );

    const bracket = makeMesh(`wheel_bracket_${tag}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.11 * S, 0.008 * S, 1, 2.6), matMetal);
    bracket.position.set(px + sgn * 0.048 * S, railY + 0.038 * S, L.rearZ - 0.045 * S);
    animGroup.add(bracket);

    const wheel = markNamedPart(makeMesh(`transport_wheel_${tag}`, wheelGeo, matRubber));
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(px + sgn * 0.078 * S, L.rWheel + 0.016 * S, L.rearZ - 0.085 * S);
    const hub = makeMesh(`transport_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(px + sgn * 0.078 * S, L.rWheel + 0.016 * S, L.rearZ - 0.085 * S);
    animGroup.add(wheel, hub);
  }
  sideRailGeo.dispose(); wheelGeo.dispose(); hubGeo.dispose();

  const rearBar = markNamedPart(makeMesh('rear_ground_bar', rearBarGeo, matMetal));
  rearBar.position.set(0, railY, L.rearZ);
  animGroup.add(rearBar);
  rearFrameMeshes.push(rearBar);
  rearBarGeo.dispose();

  const padCenter = makeMesh('floor_pad_b_center', padGeo, matRubber);
  padCenter.position.set(0, L.padH * 0.5, L.rearZ);
  animGroup.add(padCenter);
  padGeo.dispose();

  const rearTopBar = makeStrutBetween(
    'rear_top_bar',
    [-L.halfW, L.goalH - 0.08 * S, L.topBackZ],
    [L.halfW, L.goalH - 0.08 * S, L.topBackZ],
    0.020 * S, matMetal, { parent: animGroup, embed: 0.018 * S }
  );
  rearFrameMeshes.push(rearTopBar);

  const netSlopeDx = L.topBackZ - L.rearZ;
  const netSlopeDy = (L.goalH - 0.08 * S) - (railY + 0.01 * S);
  const netBackLen = Math.hypot(netSlopeDx, netSlopeDy);
  const netBackTilt = Math.atan2(netSlopeDx, netSlopeDy);
  const netBackGeo = makeSubdividedSheet(L.goalW - 0.04 * S, netBackLen, 0.008 * S, {
    segX: 10, segY: 8, curveZ: -0.055 * S, centered: true
  });
  const netBack = markNamedPart(makeMesh('net_back', netBackGeo, matNet, false));
  netBack.position.set(0, (L.goalH - 0.08 * S + railY + 0.01 * S) * 0.5, (L.topBackZ + L.rearZ) * 0.5);
  netBack.rotation.x = netBackTilt;
  animGroup.add(netBack);
  netBackGeo.dispose();

  const netRoofGeo = makeSubdividedSheet(L.goalW - 0.04 * S, L.topDepth - 0.02 * S, 0.008 * S, {
    segX: 10, segY: 4, curveZ: -0.032 * S, centered: true
  });
  const netRoof = markNamedPart(makeMesh('net_roof', netRoofGeo, matNet, false));
  netRoof.position.set(0, L.goalH - 0.045 * S, (L.frontZ + L.topBackZ) * 0.5);
  netRoof.rotation.x = Math.PI * 0.5;
  animGroup.add(netRoof);
  netRoofGeo.dispose();

  const sideNetPts = [
    [L.frontZ - 0.03 * S, railY + 0.015 * S],
    [L.rearZ + 0.02 * S, railY + 0.015 * S],
    [L.topBackZ + 0.01 * S, L.goalH - 0.07 * S],
    [L.frontZ - 0.03 * S, L.goalH - 0.03 * S]
  ];
  const sideNetGeo = makeBeveledExtrude(sideNetPts, 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
  for (const sgn of [-1, 1]) {
    const sideNet = markNamedPart(makeMesh(`net_side_${sgn > 0 ? 'l' : 'r'}`, sideNetGeo, matNet, false));
    sideNet.position.set(sgn * (L.halfW - 0.018 * S), 0, 0);
    animGroup.add(sideNet);
  }
  sideNetGeo.dispose();

  if (hasTrainingKit) {
    const bagGeo = makeRoundedBox(0.38 * S, 0.13 * S, 0.22 * S, 0.045 * S, 2, 2.2);
    const strapGeo = makeRoundedBox(0.036 * S, 0.145 * S, 0.236 * S, 0.008 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * (L.halfW * 0.56);
      const bag = markNamedPart(makeMesh(`sandbag_${tag}`, bagGeo, matBag));
      bag.position.set(bx, railY + 0.068 * S, L.rearZ);
      bag.rotation.y = sgn * 0.06;
      const strap = makeMesh(`sandbag_strap_${tag}`, strapGeo, matRubber);
      strap.position.set(bx, railY + 0.068 * S, L.rearZ);
      strap.rotation.y = sgn * 0.06;
      animGroup.add(bag, strap);
    }
    bagGeo.dispose(); strapGeo.dispose();

    const targetGeo = new THREE.TorusGeometry(L.rTarget, 0.022 * S, 10, 20);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const tx = sgn * (L.halfW - L.postThick * 0.5 - L.rTarget - 0.07 * S);
      const ty = L.goalH - L.postThick * 0.5 - L.rTarget - 0.07 * S;
      const tz = L.frontZ - 0.01 * S;
      const ring = markNamedPart(makeMesh(`target_ring_${tag}`, targetGeo, matTarget));
      ring.position.set(tx, ty, tz);
      animGroup.add(ring);
      makeStrutBetween(`target_strap_top_${tag}`, [tx, ty + L.rTarget, tz], [tx, L.goalH - L.postThick * 0.4, L.frontZ], 0.008 * S, matRubber, { parent: animGroup });
      makeStrutBetween(`target_strap_side_${tag}`, [tx + sgn * L.rTarget, ty, tz], [sgn * (L.halfW - L.postThick * 0.4), ty, L.frontZ], 0.008 * S, matRubber, { parent: animGroup });
    }
    targetGeo.dispose();

    const ballGeo = makeSmoothBlob(L.rBall, { wSeg: 14, hSeg: 10, amp: 0.015, freq: 6.0, seed: 11 });
    const ball = markNamedPart(makeMesh('training_ball', ballGeo, matPost));
    ball.position.set(L.halfW + 0.24 * S, L.rBall, L.frontZ - 0.14 * S);
    const ballPatchGeo = new THREE.IcosahedronGeometry(L.rBall * 1.015, 0);
    const ballPatch = makeMesh('training_ball_seams', ballPatchGeo, matStripe);
    ballPatch.scale.set(0.62, 0.62, 0.62);
    ballPatch.position.set(L.halfW + 0.24 * S, L.rBall + 0.048 * S, L.frontZ - 0.14 * S + 0.042 * S);
    animGroup.add(ball, ballPatch);
    ballGeo.dispose(); ballPatchGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, 0.02 * S, (L.frontZ + L.rearZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.goalH + L.postThick * 0.5 + 0.10 * S, L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.halfW - 0.22 * S, 0.0, L.frontZ - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(postMeshes[0], { name: 'col_goal_post_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(postMeshes[1], { name: 'col_goal_post_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(crossbar, { name: 'col_goal_crossbar', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rearFrameMeshes, { name: 'col_goal_rear_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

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