// Asset: high_vis_vest_hanger | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Industrial freestanding PPE high-visibility vest hanger stand with swinging coat hanger,
// retro-reflective safety vest, optional overhead PPE signboard, and optional side hard-hat rack.

export const meta = {
  id: 'high_vis_vest_hanger',
  name: 'High-Vis Vest Hanger',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'safety_station', 'customizable_colorway', 'night_reflective'],
  sceneTags: ['safety', 'ppe', 'construction', 'warehouse', 'industrial', 'vest', 'hanger', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center coat hanger hook anchor for hanging vests or safety gear',
    top_stack: 'Top center of stand or overhead signboard for beacon or status indicator',
    interior_socket: 'Front plinth deck for placing safety boots, cones, or small PPE kits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_lime',
      options: ['safety_lime', 'highway_orange', 'rescue_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.25,
      max: 1.75,
      step: 0.05
    },
    hasSafetySign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHardHat: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Site Safety Vest Stand',
      values: { colorway: 'safety_lime', accentColor: '', standHeight: 1.48, hasSafetySign: true, hasHardHat: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Vest Hanger',
      values: { colorway: 'highway_orange', accentColor: '', standHeight: 1.25, hasSafetySign: false, hasHardHat: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Foreman PPE Station',
      values: { colorway: 'highway_orange', accentColor: '', standHeight: 1.75, hasSafetySign: true, hasHardHat: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Reflective Stand',
      values: { colorway: 'safety_lime', accentColor: '#00E5FF', standHeight: 1.50, hasSafetySign: true, hasHardHat: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rescue Crew Hat Rack',
      values: { colorway: 'rescue_red', accentColor: '#FF9E2C', standHeight: 1.38, hasSafetySign: false, hasHardHat: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'safety_traffic_cone_set',
    'wall_mounted_first_aid_kit',
    'industrial_hard_hat_shelf',
    'caution_wet_floor_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_lime', 'highway_orange', 'rescue_red'], 'safety_lime');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.25, 1.75, 1.48);
  const hasSafetySign = options.hasSafetySign !== undefined ? Boolean(options.hasSafetySign) : true;
  const hasHardHat = options.hasHardHat !== undefined ? Boolean(options.hasHardHat) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSafetySign, hasHardHat, nightMode, scale: scaleVal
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
    safety_lime:    { vest: '#C9F02E', trim: '#2A3038', frame: '#363D47', steel: '#B8C4D0', hat: '#F5C423', reflect: '#E8F2F8', led: '#FFD23F', signBg: '#F4C424' },
    highway_orange: { vest: '#FF6A1A', trim: '#2A3038', frame: '#343B44', steel: '#B8C4D0', hat: '#F4F7FA', reflect: '#EDF4FA', led: '#FF9E2C', signBg: '#FF8C24' },
    rescue_red:     { vest: '#E03444', trim: '#252B33', frame: '#333A45', steel: '#C2CDD8', hat: '#F5C423', reflect: '#EEF6FF', led: '#00E5FF', signBg: '#F4C424' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_lime;
  const reflectHex = resolveHex(accentColor, pal.reflect);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.4;
  const footH = 0.024 * S;
  const baseW = 0.64 * S;
  const baseH = 0.068 * S;
  const baseD = 0.44 * S;
  const postX = 0.265 * S;
  const postZ = -0.02 * S;
  const rPost = 0.020 * S;
  const rBar = 0.022 * S;
  const crossbarY = standHeight * S;
  const lowerRailY = footH + baseH + 0.14 * S;
  const rHook = 0.0075 * S;
  const vestW = 0.43 * S;
  const vestH = 0.54 * S;
  const vestD = 0.132 * S;
  const vestCenterY = -0.445 * S;
  const signW = 0.50 * S;
  const signH = 0.19 * S;
  const signD = 0.032 * S;
  const signY = crossbarY + 0.205 * S;
  const rHat = 0.115 * S;

  const L = strictLayout({
    S, sm, footH, baseW, baseH, baseD, postX, postZ, rPost, rBar,
    crossbarY, lowerRailY, rHook, vestW, vestH, vestD, vestCenterY,
    signW, signH, signD, signY, rHat, hasSafetySign, hasHardHat
  });

  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.62,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matVest = makeMat('mat_vest_cloth', 'cloth_accent', {
    color: pal.vest, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matVestTrim = makeMat('mat_vest_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'cloth'
  });
  const matReflect = makeMat('mat_vest_reflect', 'emissive_core', {
    color: reflectHex, roughness: 0.16, metalness: 0.28, hdrMetalness: 0.45,
    emissive: reflectHex, emissiveIntensity: nightMode ? 0.95 : 0.06,
    dayEmissive: reflectHex, dayEmissiveIntensity: 0.06,
    nightEmissive: reflectHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  const matHat = makeMat('mat_hardhat_shell', 'secondary_trim', {
    color: pal.hat, roughness: 0.22, metalness: 0.06, surfaceFinish: 'glossy'
  });
  const matSignLed = makeMat('mat_sign_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.12,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_id_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matSignBack = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.signBg, roughness: 0.36, metalness: 0.12
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_lime;
    const refH = rHex(applied.accentColor, p.reflect);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_vest_cloth) matByName.mat_vest_cloth.color.set(p.vest);
    if (matByName.mat_vest_trim) matByName.mat_vest_trim.color.set(p.trim);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_hardhat_shell) matByName.mat_hardhat_shell.color.set(p.hat);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.signBg);
    if (matByName.mat_vest_reflect) {
      matByName.mat_vest_reflect.color.set(refH);
      setDayEmissive(matByName.mat_vest_reflect, refH, 0.06);
      setNightEmissive(matByName.mat_vest_reflect, refH, 0.95);
    }
    if (matByName.mat_sign_led) {
      matByName.mat_sign_led.color.set(lHex);
      setDayEmissive(matByName.mat_sign_led, lHex, 0.12);
      setNightEmissive(matByName.mat_sign_led, lHex, 1.45);
    }
  });

  // 1. Weighted Industrial Base Plinth & Leveling Feet
  const footGeo = makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.010 * S, 2, L.sm);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.058 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, {
    segments: 2, smoothness: L.sm, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_base_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4C424';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -h; x < w + h; x += 42) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(2, 2, w - 4, h - 4);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.05 });
  mountSurfaceDecal('base_hazard_strip', plinthMesh, matHazardDecal, [L.baseW * 0.74, L.baseH * 0.52], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.050 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
  const elbowGeo = new THREE.SphereGeometry(L.rBar * 1.18, 12, 10);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rBar * 1.04, 0], [L.rBar * 1.04, 0.016 * S], [L.rBar * 0.72, 0.026 * S], [0, 0.028 * S]
  ], 12);

  // 2. Twin-Post Industrial Portal Frame
  const postBotY = L.footH + L.baseH * 0.45;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const postGeo = makeTaperedTube(
      [[sx * L.postX, postBotY, L.postZ], [sx * L.postX, L.crossbarY, L.postZ]],
      L.rPost, 6, 12
    );
    const postMesh = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matFrame));
    animGroup.add(postMesh);
    postGeo.dispose();

    const flange = makeMesh(`post_flange_${tag}`, flangeGeo, matSteel);
    flange.position.set(sx * L.postX, L.footH + L.baseH - 0.008 * S, L.postZ);
    animGroup.add(flange);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`flange_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.postX - 0.018 * S), L.footH + L.baseH + 0.008 * S, L.postZ + sz * 0.034 * S);
      animGroup.add(bolt);
    }

    const brace = makeStrutBetween(
      `post_brace_${tag}`,
      [sx * (L.postX - 0.01 * S), L.footH + L.baseH - 0.005 * S, L.postZ + 0.14 * S],
      [sx * L.postX, L.footH + L.baseH + 0.22 * S, L.postZ],
      0.012 * S, matFrame, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(brace);

    const elbow = makeMesh(`frame_elbow_${tag}`, elbowGeo, matSteel);
    elbow.position.set(sx * L.postX, L.crossbarY, L.postZ);
    animGroup.add(elbow);

    const cap = makeMesh(`bar_cap_${tag}`, capGeo, matRubber);
    cap.position.set(sx * (L.postX + 0.032 * S), L.crossbarY, L.postZ);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  flangeGeo.dispose(); boltGeo.dispose(); elbowGeo.dispose(); capGeo.dispose();

  const lowerRail = makeStrutBetween(
    'stand_lower_rail',
    [-L.postX, L.lowerRailY, L.postZ],
    [L.postX, L.lowerRailY, L.postZ],
    0.014 * S, matSteel, { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(lowerRail);

  const crossbarGeo = makeTaperedTube(
    [[-L.postX - 0.034 * S, L.crossbarY, L.postZ], [L.postX + 0.034 * S, L.crossbarY, L.postZ]],
    L.rBar, 8, 12
  );
  const crossbarMesh = markNamedPart(makeMesh('stand_top_crossbar', crossbarGeo, matSteel));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.052 * S, 0.010 * S, 2, L.sm));
  const saddleMesh = makeMesh('crossbar_center_saddle', saddleGeo, matRubber);
  saddleMesh.position.set(0, L.crossbarY, L.postZ);
  animGroup.add(saddleMesh);
  saddleGeo.dispose();

  // 3. Swinging Coat Hanger & High-Vis Safety Vest
  const hangerPivot = markNamedPart(mountPivotAtLocal('hanger_pivot', animGroup, [0, L.crossbarY, L.postZ], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-14, 14] }
  }));
  const hangerOffset = makeOffsetGroup(hangerPivot, 'hanger_swing_offset', { rot: [0, 0, 0] });

  const hookPts = [
    [0, 0.032 * S, -0.022 * S],
    [0, 0.038 * S, 0.016 * S],
    [0, 0.012 * S, 0.036 * S],
    [0, -0.028 * S, 0.018 * S],
    [0, -0.058 * S, 0],
    [0, -0.098 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, L.rHook, 14, 10);
  const hookMesh = markNamedPart(makeMesh('hanger_steel_hook', hookGeo, matSteel));
  hangerOffset.add(hookMesh);
  hookGeo.dispose();

  const swivelGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.022 * S], [0.012 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const swivelMesh = makeMesh('hanger_swivel_collar', swivelGeo, matSteel);
  swivelMesh.position.set(0, -0.112 * S, 0);
  hangerOffset.add(swivelMesh);
  swivelGeo.dispose();

  const shoulderBarPts = [
    [-0.215 * S, -0.182 * S, 0],
    [-0.145 * S, -0.142 * S, 0],
    [-0.055 * S, -0.112 * S, 0],
    [0, -0.105 * S, 0],
    [0.055 * S, -0.112 * S, 0],
    [0.145 * S, -0.142 * S, 0],
    [0.215 * S, -0.182 * S, 0]
  ];
  const shoulderBarGeo = makeTaperedTube(shoulderBarPts, 0.014 * S, 16, 10, {
    profile: 'd_trim', aspect: 1.35, normalHint: [0, 1, 0]
  });
  const shoulderBarMesh = markNamedPart(makeMesh('hanger_shoulder_bar', shoulderBarGeo, matRubber));
  hangerOffset.add(shoulderBarMesh);
  shoulderBarGeo.dispose();

  makeStrutBetween(
    'hanger_cross_rod',
    [-0.195 * S, -0.184 * S, 0],
    [0.195 * S, -0.184 * S, 0],
    0.008 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: hangerOffset }
  );

  // Main Sculpted Vest Torso Shell
  const vestCoreGeo = makeRoundedBox(L.vestW, L.vestH, L.vestD, 0.032 * S, {
    segments: 3, smoothness: 2.35, taper: 0.90
  });
  const vestCoreMesh = markNamedPart(makeMesh('high_vis_vest_body', vestCoreGeo, matVest));
  vestCoreMesh.position.set(0, L.vestCenterY, 0);
  hangerOffset.add(vestCoreMesh);
  vestCoreGeo.dispose();

  // Contoured Left & Right Shoulder Yokes (forming clear V-neck around hanger neck)
  const shoulderYokeGeo = makeRoundedBox(0.118 * S, 0.088 * S, L.vestD * 0.88, 0.022 * S, 2, 2.3);
  const armholeTrimGeo = makeRoundedBox(0.024 * S, 0.215 * S, L.vestD * 0.92, 0.008 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yoke = makeMesh(`vest_shoulder_yoke_${tag}`, shoulderYokeGeo, matVest);
    yoke.position.set(sx * 0.132 * S, -0.174 * S, 0);
    yoke.rotation.z = -sx * 0.20;
    hangerOffset.add(yoke);

    const armTrim = makeMesh(`vest_armhole_trim_${tag}`, armholeTrimGeo, matVestTrim);
    armTrim.position.set(sx * (L.vestW * 0.485), -0.295 * S, 0);
    hangerOffset.add(armTrim);
  }
  shoulderYokeGeo.dispose(); armholeTrimGeo.dispose();

  // V-Neck Collar Piping & Inner Back Collar Yoke
  const collarPts = [
    [-0.086 * S, -0.145 * S, 0.048 * S],
    [-0.046 * S, -0.215 * S, L.vestD * 0.5 + 0.006 * S],
    [0, -0.268 * S, L.vestD * 0.5 + 0.008 * S],
    [0.046 * S, -0.215 * S, L.vestD * 0.5 + 0.006 * S],
    [0.086 * S, -0.145 * S, 0.048 * S]
  ];
  const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 14, 8);
  const collarMesh = makeMesh('vest_vneck_trim', collarGeo, matVestTrim);
  hangerOffset.add(collarMesh);
  collarGeo.dispose();

  const backCollarGeo = makeRoundedBox(0.18 * S, 0.056 * S, 0.036 * S, 0.012 * S, 2, 2.4);
  const backCollar = makeMesh('vest_back_collar', backCollarGeo, matVestTrim);
  backCollar.position.set(0, -0.162 * S, -L.vestD * 0.34);
  hangerOffset.add(backCollar);
  backCollarGeo.dispose();

  // Bottom Hem Binding Trim
  const hemTrimGeo = makeRoundedBox(L.vestW + 0.014 * S, 0.022 * S, L.vestD + 0.014 * S, 0.008 * S, 2, 2.5);
  const hemTrim = makeMesh('vest_hem_binding', hemTrimGeo, matVestTrim);
  hemTrim.position.set(0, L.vestCenterY - L.vestH * 0.5 + 0.006 * S, 0);
  hangerOffset.add(hemTrim);
  hemTrimGeo.dispose();

  // Front Center Zipper Placket & Metallic Pull Tab
  const placketGeo = makeRoundedBox(0.026 * S, 0.445 * S, 0.016 * S, 0.005 * S, 2, 2.6);
  const placket = markNamedPart(makeMesh('vest_zipper_placket', placketGeo, matVestTrim));
  placket.position.set(0, -0.492 * S, L.vestD * 0.5 + 0.005 * S);
  hangerOffset.add(placket);
  placketGeo.dispose();

  const zipPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const zipPull = makeMesh('vest_zipper_pull', zipPullGeo, matSteel);
  zipPull.position.set(0, -0.285 * S, L.vestD * 0.5 + 0.016 * S);
  hangerOffset.add(zipPull);
  zipPullGeo.dispose();

  // Retro-Reflective Safety Bands (Front, Sides, and Back X-Cross)
  const beltBorderGeo = makeRoundedBox(L.vestW + 0.014 * S, 0.062 * S, L.vestD + 0.014 * S, 0.010 * S, 2, 2.5);
  const beltReflectGeo = makeRoundedBox(L.vestW + 0.024 * S, 0.044 * S, L.vestD + 0.024 * S, 0.008 * S, 2, 2.5);
  for (const [bIdx, by] of [[1, L.vestCenterY - 0.145 * S], [2, L.vestCenterY + 0.015 * S]]) {
    const border = makeMesh(`vest_reflect_border_${bIdx}`, beltBorderGeo, matVestTrim);
    border.position.set(0, by, 0);
    hangerOffset.add(border);

    const band = markNamedPart(makeMesh(`vest_reflect_belt_${bIdx}`, beltReflectGeo, matReflect));
    band.position.set(0, by, 0);
    hangerOffset.add(band);
  }
  beltBorderGeo.dispose(); beltReflectGeo.dispose();

  const vertReflectGeo = makeRoundedBox(0.044 * S, 0.255 * S, 0.014 * S, 0.005 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const vStripe = makeMesh(`vest_reflect_shoulder_${sx > 0 ? 'l' : 'r'}`, vertReflectGeo, matReflect);
    vStripe.position.set(sx * 0.125 * S, -0.298 * S, L.vestD * 0.5 + 0.009 * S);
    hangerOffset.add(vStripe);
  }
  vertReflectGeo.dispose();

  // Back-3/4 Iconic X-Cross Reflective Harness (offset in Z to guarantee zero Z-fighting)
  const backCrossGeo = makeRoundedBox(0.044 * S, 0.345 * S, 0.012 * S, 0.004 * S, 2, 2.5);
  const backCross1 = markNamedPart(makeMesh('vest_reflect_back_x1', backCrossGeo, matReflect));
  backCross1.position.set(0, -0.325 * S, -L.vestD * 0.5 - 0.008 * S);
  backCross1.rotation.z = 0.56;
  hangerOffset.add(backCross1);

  const backCross2 = makeMesh('vest_reflect_back_x2', backCrossGeo, matReflect);
  backCross2.position.set(0, -0.325 * S, -L.vestD * 0.5 - 0.016 * S);
  backCross2.rotation.z = -0.56;
  hangerOffset.add(backCross2);
  backCrossGeo.dispose();

  // Front Cargo Pockets & Asymmetric PPE Details (ID Badge + Marker Pen)
  const pocketGeo = makeRoundedBox(0.115 * S, 0.112 * S, 0.022 * S, 0.008 * S, 2, 2.4);
  const flapGeo = makeRoundedBox(0.122 * S, 0.032 * S, 0.026 * S, 0.006 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pocket = makeMesh(`vest_pocket_${tag}`, pocketGeo, matVest);
    pocket.position.set(sx * 0.125 * S, -0.595 * S, L.vestD * 0.5 + 0.010 * S);
    hangerOffset.add(pocket);

    const flap = makeMesh(`vest_pocket_flap_${tag}`, flapGeo, matVestTrim);
    flap.position.set(sx * 0.125 * S, -0.545 * S, L.vestD * 0.5 + 0.014 * S);
    hangerOffset.add(flap);
  }
  pocketGeo.dispose(); flapGeo.dispose();

  // Right Chest Clear ID Badge Holder + Decal
  const idCardGeo = makeRoundedBox(0.088 * S, 0.064 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const idCardMesh = markNamedPart(makeMesh('vest_id_badge_card', idCardGeo, matSteel));
  idCardMesh.position.set(-0.115 * S, -0.345 * S, L.vestD * 0.5 + 0.018 * S);
  hangerOffset.add(idCardMesh);
  idCardGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_vest_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1F6FEB';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SITE PPE', w * 0.5, 32, w - 24);
    ctx2d.fillStyle = '#24292F';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ZONE A', w * 0.5, 96, w - 24);
    ctx2d.fillStyle = '#6E7781';
    ctx2d.fillRect(28, 118, w - 56, 16);
  }, { width: 256, height: 160, roughness: 0.32, metalness: 0.04, transparent: false });
  mountSurfaceDecal('vest_id_badge_face', idCardMesh, matIdDecal, [0.078 * S, 0.054 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: hangerOffset
  });

  const idGlassGeo = makeRoundedBox(0.094 * S, 0.070 * S, 0.006 * S, 0.003 * S, 1, 2.8);
  const idGlass = makeMesh('vest_id_glass_cover', idGlassGeo, matGlass, false);
  idGlass.position.set(-0.115 * S, -0.345 * S, L.vestD * 0.5 + 0.028 * S);
  hangerOffset.add(idGlass);
  idGlassGeo.dispose();

  // Left Chest Asymmetric Radio Loop & Clipped Safety Marker
  const loopGeo = makeRoundedBox(0.054 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const radioLoop = makeMesh('vest_radio_loop', loopGeo, matVestTrim);
  radioLoop.position.set(0.118 * S, -0.335 * S, L.vestD * 0.5 + 0.016 * S);
  hangerOffset.add(radioLoop);
  loopGeo.dispose();

  const penGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.085 * S], [0.005 * S, 0.105 * S], [0, 0.108 * S]
  ], 10);
  const penMesh = makeMesh('vest_clipped_marker', penGeo, matHat);
  penMesh.position.set(0.125 * S, -0.375 * S, L.vestD * 0.5 + 0.020 * S);
  penMesh.rotation.z = -0.14;
  hangerOffset.add(penMesh);
  penGeo.dispose();

  // 4. Optional Overhead Safety PPE Signboard
  if (hasSafetySign) {
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `sign_stanchion_${tag}`,
        [sx * 0.155 * S, L.crossbarY - 0.008 * S, L.postZ],
        [sx * 0.155 * S, L.signY - L.signH * 0.42, L.postZ],
        0.011 * S, matSteel, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.012 * S, 2, L.sm));
    const signMesh = markNamedPart(makeMesh('safety_sign_board', signGeo, matSignBack));
    signMesh.position.set(0, L.signY, L.postZ);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_safety_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4C424';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1D2229';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F4C424';
      ctx2d.fillRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#1D2229';
      ctx2d.fillRect(20, 20, w - 40, 74);
      ctx2d.fillStyle = '#F4C424';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SAFETY FIRST', w * 0.5, 72, w - 64);
      ctx2d.fillStyle = '#1D2229';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.fillText('HI-VIS VEST', w * 0.5, 162, w - 64);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('PPE STATION', w * 0.5, 212, w - 64);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04, transparent: false });
    mountSurfaceDecal('safety_sign_front_graphic', signMesh, matSignDecal, [L.signW * 0.90, L.signH * 0.86], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const backBraceGeo = makeRoundedBox(0.052 * S, L.signH * 0.72, 0.016 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const brace = makeMesh(`sign_back_brace_${sx > 0 ? 'l' : 'r'}`, backBraceGeo, matFrame);
      brace.position.set(sx * 0.155 * S, L.signY - 0.01 * S, L.postZ - L.signD * 0.5 - 0.004 * S);
      animGroup.add(brace);
    }
    backBraceGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.86, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.6));
    const hood = makeMesh('sign_led_hood', hoodGeo, matFrame);
    hood.position.set(0, L.signY + L.signH * 0.5 + 0.010 * S, L.postZ + 0.010 * S);
    animGroup.add(hood);
    hoodGeo.dispose();

    const ledGeo = makeRoundedBox(L.signW * 0.76, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.8);
    const ledStrip = markNamedPart(makeMesh('sign_led_strip', ledGeo, matSignLed, false));
    ledStrip.position.set(0, L.signY + L.signH * 0.5 - 0.004 * S, L.postZ + 0.022 * S);
    animGroup.add(ledStrip);
    ledGeo.dispose();
  }

  // 5. Optional Side Hard-Hat Peg & Hanging Safety Hard Hat
  if (hasHardHat) {
    const pegY = L.crossbarY - 0.22 * S;
    const pegPts = [
      [-L.postX + 0.008 * S, pegY, L.postZ],
      [-L.postX - 0.055 * S, pegY + 0.012 * S, L.postZ],
      [-L.postX - 0.105 * S, pegY + 0.044 * S, L.postZ]
    ];
    const pegGeo = makeTaperedTube(pegPts, 0.010 * S, 10, 8);
    const pegMesh = markNamedPart(makeMesh('side_hardhat_peg', pegGeo, matSteel));
    animGroup.add(pegMesh);
    pegGeo.dispose();

    const tipGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    const tipMesh = makeMesh('side_hardhat_peg_tip', tipGeo, matRubber);
    tipMesh.position.set(-L.postX - 0.108 * S, pegY + 0.046 * S, L.postZ);
    animGroup.add(tipMesh);
    tipGeo.dispose();

    const hatGroup = markNamedPart(makeGroup('hanging_safety_hardhat'));
    hatGroup.position.set(-L.postX - 0.125 * S, pegY + 0.032 * S, L.postZ + 0.015 * S);
    hatGroup.rotation.set(0.18, 0.25, 0.92);
    animGroup.add(hatGroup);

    const domeGeo = makeLatheProfile([
      [0, 0], [L.rHat * 0.98, 0], [L.rHat * 1.02, 0.028 * S],
      [L.rHat * 0.94, 0.072 * S], [L.rHat * 0.68, 0.112 * S],
      [L.rHat * 0.32, 0.132 * S], [0, 0.136 * S]
    ], 18);
    const domeMesh = makeMesh('hardhat_dome', domeGeo, matHat);
    hatGroup.add(domeMesh);
    domeGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, L.rHat * 1.68, 0.010 * S, 2, 2.4));
    const ridgeMesh = makeMesh('hardhat_crown_ridge', ridgeGeo, matHat);
    ridgeMesh.position.set(0, 0.124 * S, 0);
    hatGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const brimGeo = makeBeveledExtrude([
      [-L.rHat * 0.92, -0.02 * S], [L.rHat * 0.92, -0.02 * S],
      [L.rHat * 0.72, 0.088 * S], [0, 0.108 * S], [-L.rHat * 0.72, 0.088 * S]
    ], 0.014 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 });
    const brimMesh = makeMesh('hardhat_front_brim', brimGeo, matHat);
    brimMesh.position.set(0, 0.006 * S, L.rHat * 0.84);
    hatGroup.add(brimMesh);
    brimGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, 0], [L.rHat * 0.92, 0], [L.rHat * 0.92, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const bandMesh = makeMesh('hardhat_suspension_band', bandGeo, matRubber);
    bandMesh.position.set(0, -0.006 * S, 0);
    hatGroup.add(bandMesh);
    bandGeo.dispose();
  }

  // 6. Sockets & Analytical Colliders
  addSocket('slot_1', hangerOffset, [0, -0.105 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasSafetySign ? L.signY + L.signH * 0.5 + 0.024 * S : L.crossbarY + 0.028 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH + 0.005 * S, 0.10 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (L.footH + L.baseH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addAutoCollider([plinthMesh, crossbarMesh, vestCoreMesh], {
    name: 'col_vest_hanger_bounds',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}