// Asset: boxing_punching_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Heavy-duty freestanding boxing punching bag gantry with swinging chain harness,
// Olympic counterweight plates, height-lock cam lever, and overhead digital round timer.

export const meta = {
  id: 'boxing_punching_bag',
  name: 'Heavy Punching Bag Stand',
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
  affordances: ['placeable_floor', 'interactive_fitness', 'swinging_target', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'punching_bag', 'heavy_bag', 'workout', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap of overhead gantry boom for mounted gym cameras or status signifiers',
    slot_1: 'Rear upright accessory peg for hanging boxing gloves or jump ropes',
    custom_strike_target: 'Front center strike zone of the swinging heavy bag for impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pro',
      options: ['crimson_pro', 'obsidian_gold', 'vintage_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.95,
      max: 2.35,
      step: 0.05
    },
    hasWeightPlates: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Crimson Heavy Bag',
      values: { colorway: 'crimson_pro', accentColor: '', standHeight: 2.15, hasWeightPlates: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Trainer',
      values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 1.95, hasWeightPlates: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Championship Tall Rig',
      values: { colorway: 'vintage_leather', accentColor: '', standHeight: 2.35, hasWeightPlates: true, swingAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Sparring',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', standHeight: 2.20, hasWeightPlates: true, swingAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Leather Unloaded',
      values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', standHeight: 2.05, hasWeightPlates: false, swingAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'boxing_glove_rack',
    'gym_dumbbell_rack',
    'speed_bag_platform',
    'adjustable_weight_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pro', 'obsidian_gold', 'vintage_leather'], 'crimson_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.95, 2.35, 2.15);
  const hasWeightPlates = options.hasWeightPlates !== undefined ? Boolean(options.hasWeightPlates) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasWeightPlates, swingAmount, nightMode, scale: S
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
    crimson_pro:     { bag: '#B92B38', stripe: '#F5EFE6', frame: '#2E343D', chrome: '#C4CFD9', rubber: '#1F2329', plate: '#3A414C', glow: '#FF3B6B' },
    obsidian_gold:   { bag: '#262B33', stripe: '#D4A24C', frame: '#1F242B', chrome: '#D4A24C', rubber: '#171A1F', plate: '#2E333C', glow: '#00E5FF' },
    vintage_leather: { bag: '#7E4A28', stripe: '#E8D5B5', frame: '#383C42', chrome: '#B8C4D0', rubber: '#262320', plate: '#45484F', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameH = standHeight * S;
  const footH = 0.032 * S;
  const beamThick = 0.072 * S;
  const baseBeamY = footH + beamThick * 0.5;
  const uprightZ = -0.54 * S;
  const bagZ = 0.12 * S;
  const boomY = frameH - beamThick * 0.5;
  const hookY = boomY - beamThick * 0.5 - 0.034 * S;
  const chainDrop = 0.28 * S;
  const bagH = 1.06 * S;
  const rBag = 0.18 * S;
  const rearHalfW = 0.54 * S;
  const frontHalfW = 0.48 * S;
  const rearZ = -0.62 * S;
  const frontZ = 0.50 * S;
  const smooth = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, frameH, footH, beamThick, baseBeamY, uprightZ, bagZ, boomY, hookY,
    chainDrop, bagH, rBag, rearHalfW, frontHalfW, rearZ, frontZ, smooth, hasWeightPlates
  });

  const matBag = makeMat('mat_bag_leather', 'primary_surface', {
    color: pal.bag, roughness: 0.62, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_bag_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPlate = makeMat('mat_weight_plate', 'metal_hardware', {
    color: pal.plate, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, weathering: 'subtle'
  });
  const matLed = makeMat('mat_timer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBagDecal = makeCanvasDecal('mat_bag_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C1F26';
    ctx2d.beginPath();
    ctx2d.roundRect(24, 24, w - 48, h - 48, 28);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8D5B5';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 62, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 26, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO BOXING', w * 0.5, h * 0.78, w - 96);
  }, { width: 512, height: 512, roughness: 0.52, metalness: 0.05 });

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10141A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2C3542';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 88px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('03:00', w * 0.5, h * 0.46, w - 48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ROUND 01 · HEAVY BAG', w * 0.5, h * 0.80, w - 48);
  }, {
    width: 512, height: 192, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.bag);
    if (matByName.mat_bag_stripe) matByName.mat_bag_stripe.color.set(p.stripe);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_weight_plate) matByName.mat_weight_plate.color.set(p.plate);
    if (matByName.mat_timer_led) {
      matByName.mat_timer_led.color.set(g);
      setDayEmissive(matByName.mat_timer_led, g, 0.24);
      setNightEmissive(matByName.mat_timer_led, g, 1.45);
    }
    if (matByName.mat_timer_screen_decal) {
      setDayEmissive(matByName.mat_timer_screen_decal, '#FFFFFF', 0.20);
      setNightEmissive(matByName.mat_timer_screen_decal, '#FFFFFF', 0.85);
    }
  });

  // --- 1. Heavy-Duty Floor Base Frame & Stabilizer Legs ---
  const rearCross = markNamedPart(makeMesh(
    'stand_base_rear_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rearHalfW * 2 + 0.08 * S, L.beamThick, L.beamThick, 0.012 * S, 2, L.smooth)),
    matFrame
  ));
  rearCross.position.set(0, L.baseBeamY, L.rearZ);
  animGroup.add(rearCross);

  const spineLen = Math.abs(L.rearZ - L.uprightZ) + 0.22 * S;
  const centerSpine = makeMesh(
    'stand_base_center_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(L.beamThick * 1.15, L.beamThick * 0.96, spineLen, 0.012 * S, 2, L.smooth)),
    matFrame
  );
  centerSpine.position.set(0, L.baseBeamY, L.uprightZ + 0.02 * S);
  animGroup.add(centerSpine);

  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.010 * S, 2, 2.4);
  const pegGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.02 * S], [0.020 * S, 0.025 * S],
    [0.020 * S, 0.24 * S], [0.016 * S, 0.25 * S], [0, 0.25 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const legA = [sgn * L.rearHalfW, L.baseBeamY, L.rearZ];
    const legB = [sgn * L.frontHalfW, L.baseBeamY, L.frontZ];
    makeStrutBetween(`stand_base_leg_${tag}`, legA, legB, [L.beamThick * 0.52, L.beamThick * 0.48], matFrame, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 8
    });

    const fRear = makeMesh(`stand_foot_rear_${tag}`, footGeo, matRubber);
    fRear.position.set(sgn * L.rearHalfW, L.footH * 0.5, L.rearZ);
    const fFront = makeMesh(`stand_foot_front_${tag}`, footGeo, matRubber);
    fFront.position.set(sgn * L.frontHalfW, L.footH * 0.5, L.frontZ);
    animGroup.add(fRear, fFront);

    const endCap = makeMesh(`stand_leg_cap_${tag}`, makeRoundedBox(0.088 * S, 0.084 * S, 0.036 * S, 0.008 * S, 1, 2.5), matRubber);
    endCap.position.set(sgn * L.frontHalfW, L.baseBeamY, L.frontZ + 0.02 * S);
    animGroup.add(endCap);
  }
  const fCenter = makeMesh('stand_foot_center', footGeo, matRubber);
  fCenter.position.set(0, L.footH * 0.5, L.uprightZ);
  animGroup.add(fCenter);
  footGeo.dispose();

  // Weight-plate pegs (3 locations: left rear, right rear, left/right front or center rear)
  const pegCoords = [
    ['l', L.rearHalfW - 0.02 * S, L.rearZ],
    ['r', -L.rearHalfW + 0.02 * S, L.rearZ],
    ['f_l', L.frontHalfW, L.frontZ - 0.14 * S],
    ['f_r', -L.frontHalfW, L.frontZ - 0.14 * S]
  ];
  const plateGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.155 * S, 0.008 * S], [0.155 * S, 0.034 * S],
    [0.145 * S, 0.042 * S], [0.065 * S, 0.042 * S], [0.055 * S, 0.036 * S], [0, 0.036 * S]
  ], 16);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S], [0.028 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);

  for (const [pTag, px, pz] of pegCoords) {
    const pegBaseY = L.baseBeamY + L.beamThick * 0.45;
    const peg = makeMesh(`stand_weight_peg_${pTag}`, pegGeo, matChrome);
    peg.position.set(px, pegBaseY, pz);
    animGroup.add(peg);

    if (L.hasWeightPlates) {
      const p1 = markNamedPart(makeMesh(`weight_plate_${pTag}_1`, plateGeo, matPlate));
      p1.position.set(px, pegBaseY + 0.012 * S, pz);
      const p2 = makeMesh(`weight_plate_${pTag}_2`, plateGeo, matPlate);
      p2.position.set(px, pegBaseY + 0.058 * S, pz);
      const col = makeMesh(`weight_collar_${pTag}`, collarGeo, matChrome);
      col.position.set(px, pegBaseY + 0.104 * S, pz);
      animGroup.add(p1, p2, col);
    }
  }
  pegGeo.dispose(); plateGeo.dispose(); collarGeo.dispose();

  // --- 2. Rear Upright Column, Telescopic Sleeve, Height-Lock Lever & Overhead Boom ---
  const lowerColH = L.frameH * 0.56;
  const upperColH = L.frameH - lowerColH + 0.08 * S;
  const colOuter = markNamedPart(makeMesh(
    'stand_upright_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, lowerColH, 0.092 * S, 0.014 * S, 2, L.smooth)),
    matFrame
  ));
  colOuter.position.set(0, L.baseBeamY + lowerColH * 0.5, L.uprightZ);
  animGroup.add(colOuter);

  const colInner = markNamedPart(makeMesh(
    'stand_upright_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, upperColH, 0.074 * S, 0.011 * S, 2, L.smooth)),
    matChrome
  ));
  colInner.position.set(0, L.frameH - upperColH * 0.5 - 0.01 * S, L.uprightZ);
  animGroup.add(colInner);

  const lockCollarY = L.baseBeamY + lowerColH;
  const lockCollar = makeMesh(
    'stand_height_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.075 * S, 0.114 * S, 0.012 * S, 2, 2.5)),
    matFrame
  );
  lockCollar.position.set(0, lockCollarY, L.uprightZ);
  animGroup.add(lockCollar);

  // Height-lock cam lever (hinge_mechanism standard lever_pivot on rear face)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, lockCollarY, L.uprightZ - 0.058 * S], {
    role: 'height_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverArm = makeMesh(
    'height_lever_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.4)),
    matChrome
  );
  leverArm.position.set(0, -0.042 * S, -0.016 * S);
  const leverKnob = makeMesh('height_lever_knob', new THREE.SphereGeometry(0.022 * S, 10, 8), matRubber);
  leverKnob.position.set(0, -0.098 * S, -0.016 * S);
  leverPivot.add(leverArm, leverKnob);

  // Rear back-3/4 details: rear service badge + dual glove/towel pegs
  const rearBadge = makeMesh(
    'stand_rear_spec_plate',
    makeRecessedPanel(0.068 * S, 0.24 * S, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }),
    matPlate
  );
  rearBadge.position.set(0, L.baseBeamY + lowerColH * 0.48, L.uprightZ - 0.050 * S);
  animGroup.add(rearBadge);

  const rearPegBar = makeMesh(
    'stand_rear_glove_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5)),
    matFrame
  );
  rearPegBar.position.set(0, L.baseBeamY + lowerColH * 0.78, L.uprightZ - 0.052 * S);
  animGroup.add(rearPegBar);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stand_base_gusset_${tag}`,
      [sgn * 0.042 * S, L.baseBeamY + 0.34 * S, L.uprightZ],
      [sgn * (L.rearHalfW * 0.62), L.baseBeamY, L.rearZ + 0.02 * S],
      0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );
    const pegTip = makeMesh(`stand_glove_peg_${tag}`, new THREE.SphereGeometry(0.018 * S, 8, 6), matRubber);
    pegTip.position.set(sgn * 0.165 * S, L.baseBeamY + lowerColH * 0.78, L.uprightZ - 0.052 * S);
    animGroup.add(pegTip);
  }

  // Overhead cantilevered boom + diagonal brace + bolted steel gusset plates
  const boomLen = (L.bagZ - L.uprightZ) + 0.24 * S;
  const boomCenterZ = (L.uprightZ + L.bagZ) * 0.5 + 0.04 * S;
  const boomMesh = markNamedPart(makeMesh(
    'stand_overhead_boom',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.beamThick, boomLen, 0.013 * S, 2, L.smooth)),
    matFrame
  ));
  boomMesh.position.set(0, L.boomY, boomCenterZ);
  animGroup.add(boomMesh);

  const boomCap = makeMesh(
    'stand_boom_front_cap',
    makeRoundedBox(0.094 * S, L.beamThick + 0.008 * S, 0.028 * S, 0.008 * S, 1, 2.5),
    matRubber
  );
  boomCap.position.set(0, L.boomY, boomCenterZ + boomLen * 0.5 + 0.006 * S);
  animGroup.add(boomCap);

  makeStrutBetween(
    'stand_overhead_brace',
    [0, L.boomY - 0.36 * S, L.uprightZ + 0.01 * S],
    [0, L.boomY - 0.01 * S, L.uprightZ + 0.38 * S],
    0.024 * S, matFrame, { parent: animGroup, embed: 0.024 * S, radialSeg: 8 }
  );

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.06 * S, -0.06 * S], [0.22 * S, -0.06 * S], [-0.06 * S, 0.22 * S]],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const gusset = makeMesh(`stand_elbow_gusset_${tag}`, gussetGeo, matPlate);
    gusset.position.set(sgn * 0.048 * S, L.boomY - 0.09 * S, L.uprightZ + 0.03 * S);
    animGroup.add(gusset);

    for (const [bi, by, bz] of [[1, 0.01, -0.01], [2, -0.08, 0.08]]) {
      const bolt = makeMesh(`stand_gusset_bolt_${tag}_${bi}`, boltGeo, matChrome);
      bolt.position.set(sgn * 0.056 * S, L.boomY - 0.04 * S + by * S, L.uprightZ + 0.03 * S + bz * S);
      animGroup.add(bolt);
    }
  }
  gussetGeo.dispose();
  boltGeo.dispose();

  // Digital round-timer & LED bar on top of overhead boom
  const timerW = 0.24 * S;
  const timerH = 0.096 * S;
  const timerD = 0.072 * S;
  const timerHousing = markNamedPart(makeMesh(
    'stand_round_timer',
    bakeConvexEdgeHighlight(makeRoundedBox(timerW, timerH, timerD, 0.012 * S, 2, 2.5)),
    matFrame
  ));
  timerHousing.position.set(0, L.boomY + L.beamThick * 0.5 + timerH * 0.5 - 0.008 * S, L.bagZ - 0.08 * S);
  animGroup.add(timerHousing);

  mountSurfaceDecal('timer_display_screen', timerHousing, matTimerDecal, [timerW * 0.84, timerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledStrip = makeMesh(
    'timer_status_led',
    makeRoundedBox(timerW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4),
    matLed, false
  );
  ledStrip.position.set(0, L.boomY + L.beamThick * 0.5 + timerH - 0.006 * S, L.bagZ - 0.08 * S + timerD * 0.32);
  animGroup.add(ledStrip);

  // --- 3. Overhead Swivel, 4-Chain Harness & Swinging Heavy Punching Bag ---
  const swivelPlate = makeMesh(
    'bag_swivel_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.6)),
    matChrome
  );
  swivelPlate.position.set(0, L.boomY - L.beamThick * 0.5 - 0.008 * S, L.bagZ);
  animGroup.add(swivelPlate);

  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.hookY, L.bagZ], {
    role: 'bag_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-25, 25] },
    defaultOpenRatio: swingAmount,
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.6 }
  }));

  const bagOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [swingAmount * 0.25, 0, swingAmount * 0.06]
  });

  const swivelRing = markNamedPart(makeMesh(
    'bag_swivel_ring',
    new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 16),
    matChrome
  ));
  swivelRing.position.set(0, 0, 0);
  bagOffset.add(swivelRing);

  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagH;
  const bagMidY = (bagTopY + bagBotY) * 0.5;

  // Watertight sculpted heavy punching bag body (subtle vinyl-chibi gravity sag)
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.42, bagBotY + 0.008 * S],
    [L.rBag * 0.84, bagBotY + 0.045 * S],
    [L.rBag * 1.04, bagBotY + 0.16 * S],
    [L.rBag * 1.05, bagBotY + 0.36 * S],
    [L.rBag * 1.00, bagMidY + 0.08 * S],
    [L.rBag * 0.96, bagTopY - 0.14 * S],
    [L.rBag * 0.86, bagTopY - 0.04 * S],
    [L.rBag * 0.48, bagTopY - 0.006 * S],
    [0, bagTopY]
  ], 20);
  const bagMesh = markNamedPart(makeMesh('punching_bag_body', bagGeo, matBag));
  bagOffset.add(bagMesh);
  bagGeo.dispose();

  // Mid contrast target stripe & reinforced top/bottom leather collars
  const stripeGeo = makeLatheProfile([
    [0, bagMidY - 0.11 * S],
    [L.rBag * 1.052, bagMidY - 0.11 * S],
    [L.rBag * 1.045, bagMidY + 0.11 * S],
    [0, bagMidY + 0.11 * S]
  ], 20);
  const stripeMesh = makeMesh('punching_bag_stripe', stripeGeo, matStripe);
  bagOffset.add(stripeMesh);
  stripeGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [0, bagTopY - 0.11 * S],
    [L.rBag * 0.985, bagTopY - 0.11 * S],
    [L.rBag * 0.96, bagTopY - 0.045 * S],
    [0, bagTopY - 0.045 * S]
  ], 20);
  const topCollar = makeMesh('punching_bag_top_collar', topCollarGeo, matRubber);
  bagOffset.add(topCollar);
  topCollarGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [0, bagBotY + 0.055 * S],
    [L.rBag * 0.98, bagBotY + 0.055 * S],
    [L.rBag * 1.058, bagBotY + 0.125 * S],
    [0, bagBotY + 0.125 * S]
  ], 20);
  const botCollar = makeMesh('punching_bag_bot_collar', botCollarGeo, matRubber);
  bagOffset.add(botCollar);
  botCollarGeo.dispose();

  // 4 suspension chains, D-rings, and stitched leather anchor tabs
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const tabGeo = makeRoundedBox(0.046 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const dx = Math.cos(ang);
    const dz = Math.sin(ang);
    const ringX = dx * L.rBag * 0.88;
    const ringZ = dz * L.rBag * 0.88;
    const ringY = bagTopY + 0.008 * S;

    makeStrutBetween(
      `bag_chain_${i + 1}`,
      [dx * 0.018 * S, -0.022 * S, dz * 0.018 * S],
      [ringX, ringY, ringZ],
      0.0085 * S, matChrome, { parent: bagOffset, embed: 0.012 * S, radialSeg: 6 }
    );

    const dRing = makeMesh(`bag_dring_${i + 1}`, dRingGeo, matChrome);
    dRing.position.set(ringX, ringY, ringZ);
    dRing.rotation.y = -ang;
    bagOffset.add(dRing);

    const tab = makeMesh(`bag_strap_tab_${i + 1}`, tabGeo, matRubber);
    tab.position.set(dx * L.rBag * 0.94, bagTopY - 0.068 * S, dz * L.rBag * 0.94);
    tab.rotation.y = Math.atan2(dx, dz);
    bagOffset.add(tab);
  }
  dRingGeo.dispose();
  tabGeo.dispose();

  // Bottom tie-down D-ring
  const botRing = makeMesh('bag_bottom_tiedown', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12), matChrome);
  botRing.position.set(0, bagBotY - 0.016 * S, 0);
  bagOffset.add(botRing);

  // Front emblem & strike target decal on +Z face of heavy bag
  mountSurfaceDecal('punching_bag_front_emblem', bagMesh, matBagDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagOffset
  });

  // --- 4. Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.boomY + L.beamThick * 0.5, boomCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.14 * S, L.baseBeamY + lowerColH * 0.78, L.uprightZ - 0.065 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_strike_target', bagOffset, [0, bagMidY, L.rBag * 1.05], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.baseBeamY + 0.06 * S, -0.06 * S],
    halfExtents: [L.rearHalfW + 0.14 * S, 0.12 * S, 0.62 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stand_upright',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.frameH * 0.5, L.uprightZ],
    halfExtents: [0.12 * S, L.frameH * 0.5, 0.12 * S],
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_punching_bag',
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