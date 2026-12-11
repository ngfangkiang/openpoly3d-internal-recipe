// Asset: gym_punching_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'gym_punching_bag',
  name: 'Gym Punching Bag',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_punching_bag', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'punching_bag', 'training', 'heavy_bag'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front strike zone on the heavy punching bag for impact VFX',
    slot_1: 'Side accessory peg on the upright frame for hanging boxing gloves or towels',
    top_stack: 'Top of the overhead boom arm for mounting gym signage or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'champion_gold', 'tactical_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.12,
      min: 1.92,
      max: 2.32,
      step: 0.05
    },
    hasSpeedBag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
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
      label: 'Classic Crimson Heavy Bag',
      values: { colorway: 'classic_crimson', accentColor: '', standHeight: 2.12, hasSpeedBag: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Stand',
      values: { colorway: 'tactical_stealth', accentColor: '', standHeight: 1.92, hasSpeedBag: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Champion Dual Station',
      values: { colorway: 'champion_gold', accentColor: '', standHeight: 2.32, hasSpeedBag: true, swingAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym',
      values: { colorway: 'tactical_stealth', accentColor: '#00E5FF', standHeight: 2.15, hasSpeedBag: true, swingAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Single-Bag Frame',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', standHeight: 2.05, hasSpeedBag: false, swingAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_dumbbell_rack',
    'gym_weight_bench',
    'gym_boxing_gloves',
    'gym_treadmill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'champion_gold', 'tactical_stealth'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.92, 2.32, 2.12);
  const hasSpeedBag = options.hasSpeedBag !== undefined ? Boolean(options.hasSpeedBag) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasSpeedBag, swingAmount, nightMode, scale: scaleVal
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
    classic_crimson: {
      frame: '#2E343D',
      bag: '#B82B36',
      trim: '#262A30',
      chrome: '#B8C4D0',
      iron: '#3A414A',
      rubber: '#22252A',
      wood: '#9C6B3F',
      glow: '#FF5252'
    },
    champion_gold: {
      frame: '#2A2D34',
      bag: '#272B33',
      trim: '#D4A24C',
      chrome: '#D4A24C',
      iron: '#3E434C',
      rubber: '#1E2025',
      wood: '#8A5B32',
      glow: '#FF9E2C'
    },
    tactical_stealth: {
      frame: '#3B424D',
      bag: '#333942',
      trim: '#525964',
      chrome: '#A6B4C2',
      iron: '#2C3138',
      rubber: '#1B1E22',
      wood: '#6E4726',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = standHeight * S;
  const baseW = 1.12 * S;
  const baseD = 1.24 * S;
  const footH = 0.036 * S;
  const railH = 0.064 * S;
  const railW = 0.068 * S;
  const postW = 0.084 * S;
  const postD = 0.084 * S;
  const postZ = -0.46 * S;
  const bagZ = 0.26 * S;
  const boomY = H - 0.042 * S;
  const swivelY = boomY - 0.062 * S;
  const chainDrop = 0.28 * S;
  const bagH = 0.98 * S;
  const rBag = 0.175 * S;
  const rPlate = 0.145 * S;
  const rDrum = 0.24 * S;
  const speedY = Math.min(H - 0.36 * S, 1.72 * S);
  const speedZ = postZ - 0.34 * S;

  const L = strictLayout({
    S, H, baseW, baseD, footH, railH, railW, postW, postD,
    postZ, bagZ, boomY, swivelY, chainDrop, bagH, rBag, rPlate,
    rDrum, speedY, speedZ, hasSpeedBag
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_stand_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.56, weathering: 'subtle'
  });
  const matBag = makeMat('mat_bag_leather', 'cloth_accent', {
    color: pal.bag, roughness: 0.62, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_weight_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_speed_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02
  });
  const matGlow = makeMat('mat_timer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.bag);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_weight_iron) matByName.mat_weight_iron.color.set(p.iron);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_speed_wood) matByName.mat_speed_wood.color.set(p.wood);
    if (matByName.mat_timer_glow) {
      matByName.mat_timer_glow.color.set(g);
      setDayEmissive(matByName.mat_timer_glow, g, 0.22);
      setNightEmissive(matByName.mat_timer_glow, g, 1.45);
    }
  });

  // --- Base Frame & Anti-Slip Feet ---
  const railY = L.footH + L.railH * 0.5;
  const sideRailX = L.baseW * 0.5 - L.railW * 0.5;
  const rearBar = markNamedPart(makeMesh(
    'stand_base_rear_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.railH, L.railW, 0.010 * S, 2, smoothVal)),
    matFrame
  ));
  rearBar.position.set(0, railY, L.postZ);
  animGroup.add(rearBar);

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.baseD, 0.010 * S, 2, smoothVal));
  const footPadGeo = makeRoundedBox(0.115 * S, L.footH, 0.145 * S, 0.010 * S, 2, 2.4);
  const footFrontZ = L.baseD * 0.5 - 0.08 * S;
  const footBackZ = -L.baseD * 0.5 + 0.08 * S;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideRail = markNamedPart(makeMesh(`stand_base_rail_${tag}`, sideRailGeo, matFrame));
    sideRail.position.set(sgn * sideRailX, railY, 0.02 * S);
    animGroup.add(sideRail);

    for (const [fzTag, fz] of [['f', footFrontZ], ['b', footBackZ]]) {
      const pad = makeMesh(`stand_foot_${tag}_${fzTag}`, footPadGeo, matRubber);
      pad.position.set(sgn * sideRailX, L.footH * 0.5, fz + 0.02 * S);
      animGroup.add(pad);
    }
  }
  sideRailGeo.dispose();
  footPadGeo.dispose();

  const centerFoot = makeMesh('stand_foot_rear_mid', makeRoundedBox(0.14 * S, L.footH, 0.12 * S, 0.010 * S, 2, 2.4), matRubber);
  centerFoot.position.set(0, L.footH * 0.5, L.postZ);
  animGroup.add(centerFoot);

  // --- Upright Column, Overhead Cantilever Boom & Stabilizer Braces ---
  const postH = L.H - L.footH - L.railH * 0.5;
  const uprightPost = markNamedPart(makeMesh(
    'stand_upright_post',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.012 * S, 2, smoothVal)),
    matFrame
  ));
  uprightPost.position.set(0, L.footH + L.railH * 0.5 + postH * 0.5, L.postZ);
  animGroup.add(uprightPost);

  const boomLen = (L.bagZ - L.postZ) + 0.16 * S;
  const boomCenterZ = (L.postZ + L.bagZ) * 0.5 + 0.04 * S;
  const topBoom = markNamedPart(makeMesh(
    'stand_overhead_boom',
    bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.96, 0.084 * S, boomLen, 0.012 * S, 2, smoothVal)),
    matFrame
  ));
  topBoom.position.set(0, L.boomY, boomCenterZ);
  animGroup.add(topBoom);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.28 * S, 0], [0, -0.28 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const topGusset = makeMesh('stand_top_gusset', gussetGeo, matIron);
  topGusset.position.set(0, L.boomY - 0.032 * S, L.postZ + L.postD * 0.42);
  animGroup.add(topGusset);
  gussetGeo.dispose();

  const baseGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.14 * S, 0], [0.05 * S, 0.18 * S], [-0.05 * S, 0.18 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const baseGusset = makeMesh('stand_base_gusset', baseGussetGeo, matIron);
  baseGusset.position.set(0, railY + L.railH * 0.35, L.postZ + L.postD * 0.52);
  animGroup.add(baseGusset);
  baseGussetGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stand_side_brace_${tag}`,
      [sgn * sideRailX, railY + 0.01 * S, L.postZ + 0.38 * S],
      [sgn * (L.postW * 0.42), L.H * 0.48, L.postZ],
      0.024 * S,
      matFrame,
      { parent: animGroup, embed: 0.018 * S }
    );
  }

  // --- Rear Counterweight Plates (Back 3/4 & Top-Down Detail) ---
  const plateGeo = makeLatheProfile([
    [0, 0], [L.rPlate, 0], [L.rPlate, 0.032 * S],
    [L.rPlate * 0.82, 0.032 * S], [L.rPlate * 0.78, 0.024 * S],
    [0.032 * S, 0.024 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const pegGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.22 * S], [0.014 * S, 0.23 * S], [0, 0.23 * S]], 10);
  const collarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.baseW * 0.30);
    const py = railY + L.railH * 0.42;
    const peg = makeMesh(`stand_weight_peg_${tag}`, pegGeo, matChrome);
    peg.position.set(px, py, L.postZ);
    animGroup.add(peg);

    for (let pi = 0; pi < 2; pi++) {
      const plate = markNamedPart(makeMesh(`stand_weight_plate_${tag}_${pi + 1}`, plateGeo, matIron));
      plate.position.set(px, py + 0.008 * S + pi * 0.038 * S, L.postZ);
      animGroup.add(plate);
    }

    const collar = makeMesh(`stand_weight_collar_${tag}`, collarGeo, matRubber);
    collar.position.set(px, py + 0.088 * S, L.postZ);
    animGroup.add(collar);
  }
  plateGeo.dispose();
  pegGeo.dispose();
  collarGeo.dispose();

  // --- Digital Gym Round Timer & Glove Peg on Upright Column ---
  const timerY = L.H * 0.64;
  const timerHousing = markNamedPart(makeMesh(
    'stand_timer_console',
    makeRecessedPanel(0.20 * S, 0.13 * S, 0.055 * S, 0.016 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }),
    matIron
  ));
  timerHousing.position.set(0, timerY, L.postZ + L.postD * 0.5 + 0.024 * S);
  animGroup.add(timerHousing);

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384352';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF5252';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('03:00', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ROUND 04', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('stand_timer_display', timerHousing, matTimerDecal, [0.16 * S, 0.092 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const timerLed = makeMesh('stand_timer_led_bar', makeRoundedBox(0.14 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
  timerLed.position.set(0, timerY + 0.072 * S, L.postZ + L.postD * 0.5 + 0.036 * S);
  animGroup.add(timerLed);

  const gloveHook = markNamedPart(makeMesh(
    'stand_glove_peg',
    makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.14 * S], [0.022 * S, 0.155 * S], [0, 0.165 * S]], 10),
    matChrome
  ));
  gloveHook.rotation.z = -Math.PI * 0.5;
  gloveHook.position.set(L.postW * 0.45, L.H * 0.56, L.postZ);
  animGroup.add(gloveHook);

  // --- Optional Rear Speed-Bag Rebound Platform (Structure Knob) ---
  if (L.hasSpeedBag) {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `speed_platform_arm_${tag}`,
        [sgn * 0.035 * S, L.speedY + 0.02 * S, L.postZ - 0.02 * S],
        [sgn * 0.12 * S, L.speedY + 0.02 * S, L.speedZ + 0.06 * S],
        0.018 * S,
        matFrame,
        { parent: animGroup, embed: 0.015 * S }
      );
      makeStrutBetween(
        `speed_platform_brace_${tag}`,
        [sgn * 0.035 * S, L.speedY - 0.20 * S, L.postZ - 0.02 * S],
        [sgn * 0.12 * S, L.speedY - 0.01 * S, L.speedZ + 0.04 * S],
        0.014 * S,
        matIron,
        { parent: animGroup, embed: 0.015 * S }
      );
    }

    const drumGeo = makeLatheProfile([
      [0, 0], [L.rDrum, 0], [L.rDrum, 0.036 * S], [L.rDrum - 0.008 * S, 0.042 * S], [0, 0.042 * S]
    ], 22);
    const drumMesh = markNamedPart(makeMesh('speed_bag_drum', drumGeo, matWood));
    drumMesh.position.set(0, L.speedY, L.speedZ);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const drumRim = makeMesh('speed_bag_drum_rim', new THREE.TorusGeometry(L.rDrum + 0.004 * S, 0.012 * S, 8, 22), matFrame);
    drumRim.rotation.x = Math.PI * 0.5;
    drumRim.position.set(0, L.speedY + 0.020 * S, L.speedZ);
    animGroup.add(drumRim);

    const speedSwivel = makeMesh('speed_bag_swivel', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.020 * S, -0.025 * S], [0.010 * S, -0.048 * S], [0, -0.052 * S]], 10), matChrome);
    speedSwivel.position.set(0, L.speedY + 0.004 * S, L.speedZ);
    animGroup.add(speedSwivel);

    const speedBagGeo = makeLatheProfile([
      [0, 0], [0.018 * S, -0.015 * S], [0.026 * S, -0.055 * S],
      [0.068 * S, -0.115 * S], [0.088 * S, -0.185 * S],
      [0.072 * S, -0.245 * S], [0.032 * S, -0.275 * S], [0, -0.282 * S]
    ], 16);
    const speedBag = markNamedPart(makeMesh('speed_bag_body', speedBagGeo, matBag));
    speedBag.position.set(0, L.speedY - 0.044 * S, L.speedZ);
    animGroup.add(speedBag);
    speedBagGeo.dispose();
  }

  // --- Overhead Swivel Bracket & Articulated Heavy Punching Bag ---
  const bracketMount = makeMesh('stand_swivel_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.095 * S, 0.008 * S, 1, 2.8)), matChrome);
  bracketMount.position.set(0, L.boomY - 0.048 * S, L.bagZ);
  animGroup.add(bracketMount);

  const bagSwivelPivot = markNamedPart(mountPivotAtLocal('bag_swivel_pivot', animGroup, [0, L.swivelY, L.bagZ], {
    role: 'bag_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    defaultOpenRatio: swingAmount
  }));
  const bagOffset = makeOffsetGroup(bagSwivelPivot, 'bag_swing_offset', { rot: [swingAmount * 0.32, 0, 0] });

  const swivelRing = makeMesh('bag_swivel_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14), matChrome);
  swivelRing.position.set(0, -0.014 * S, 0);
  bagOffset.add(swivelRing);

  const springHousing = makeMesh('bag_tension_spring', makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, -0.020 * S],
    [0.018 * S, -0.026 * S], [0.024 * S, -0.038 * S],
    [0.018 * S, -0.050 * S], [0.024 * S, -0.062 * S],
    [0.016 * S, -0.080 * S], [0, -0.084 * S]
  ], 12), matChrome);
  springHousing.position.set(0, -0.028 * S, 0);
  bagOffset.add(springHousing);

  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagH;
  const bagMidY = (bagTopY + bagBotY) * 0.5;

  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.42, bagBotY + 0.016 * S],
    [L.rBag * 0.86, bagBotY + 0.065 * S],
    [L.rBag * 1.02, bagBotY + 0.22 * S],
    [L.rBag * 1.01, bagMidY],
    [L.rBag * 0.98, bagTopY - 0.14 * S],
    [L.rBag * 0.88, bagTopY - 0.045 * S],
    [L.rBag * 0.48, bagTopY - 0.010 * S],
    [0, bagTopY]
  ], 22);
  const bagMesh = markNamedPart(makeMesh('heavy_bag_body', bagGeo, matBag));
  bagOffset.add(bagMesh);
  bagGeo.dispose();

  const topBandGeo = makeLatheProfile([
    [L.rBag * 0.97, bagTopY - 0.14 * S],
    [L.rBag * 1.03, bagTopY - 0.135 * S],
    [L.rBag * 1.02, bagTopY - 0.055 * S],
    [L.rBag * 0.92, bagTopY - 0.048 * S]
  ], 22);
  const topBand = makeMesh('heavy_bag_collar_top', topBandGeo, matTrim);
  bagOffset.add(topBand);
  topBandGeo.dispose();

  const botBandGeo = makeLatheProfile([
    [L.rBag * 0.92, bagBotY + 0.062 * S],
    [L.rBag * 1.05, bagBotY + 0.072 * S],
    [L.rBag * 1.05, bagBotY + 0.145 * S],
    [L.rBag * 0.98, bagBotY + 0.152 * S]
  ], 22);
  const botBand = makeMesh('heavy_bag_collar_bottom', botBandGeo, matTrim);
  bagOffset.add(botBand);
  botBandGeo.dispose();

  const strapGeo = makeRoundedBox(0.042 * S, 0.11 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const dRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 12);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const ringX = cx * (L.rBag * 0.90);
    const ringZ = cz * (L.rBag * 0.90);

    makeStrutBetween(
      `bag_chain_${i + 1}`,
      [0, -0.098 * S, 0],
      [ringX, bagTopY - 0.018 * S, ringZ],
      0.008 * S,
      matChrome,
      { parent: bagOffset, embed: 0.012 * S }
    );

    const dRing = makeMesh(`bag_dring_${i + 1}`, dRingGeo, matChrome);
    dRing.position.set(ringX, bagTopY - 0.024 * S, ringZ);
    dRing.rotation.y = -ang + Math.PI * 0.5;
    bagOffset.add(dRing);

    const strap = makeMesh(`bag_strap_tab_${i + 1}`, strapGeo, matTrim);
    strap.position.set(cx * (L.rBag * 1.01), bagTopY - 0.092 * S, cz * (L.rBag * 1.01));
    strap.rotation.y = -ang + Math.PI * 0.5;
    bagOffset.add(strap);

    const rivet = makeMesh(`bag_strap_rivet_${i + 1}`, rivetGeo, matChrome);
    rivet.position.set(cx * (L.rBag * 1.04), bagTopY - 0.096 * S, cz * (L.rBag * 1.04));
    bagOffset.add(rivet);
  }
  strapGeo.dispose();
  rivetGeo.dispose();
  dRingGeo.dispose();

  const bottomLoop = makeMesh('bag_bottom_tether_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matChrome);
  bottomLoop.position.set(0, bagBotY - 0.014 * S, 0);
  bagOffset.add(bottomLoop);

  const matBagDecal = makeCanvasDecal('mat_bag_target_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(28, 36, w - 56, 42);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO HEAVY', w * 0.5, 58, w - 72);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.62, 54, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.62, 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.62, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 320, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('heavy_bag_front_logo', bagMesh, matBagDecal, [0.21 * S, 0.28 * S], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagOffset
  });

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', bagOffset, [0, bagMidY, L.rBag + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postW * 0.45 + 0.12 * S, L.H * 0.56, L.postZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.boomY + 0.044 * S, boomCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([rearBar], {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.02 * S,
    layer: 'prop'
  });
  addAutoCollider([uprightPost, topBoom], {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    pad: 0.01 * S,
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_heavy_bag',
    type: 'capsule',
    parentNode: bagOffset,
    axis: 'y',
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