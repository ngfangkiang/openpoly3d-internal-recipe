// Asset: urban_punching_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Urban heavy punching bag on a gusseted steel stand with pendulum swing pivot, counterweight stack, and optional rear speed-bag deck.

export const meta = {
  id: 'urban_punching_bag',
  name: 'Urban Heavy Punching Bag',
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
  affordances: ['placeable_floor', 'interactive_training', 'swinging_target', 'customizable_colorway'],
  sceneTags: ['gym', 'boxing', 'urban', 'punching_bag', 'fitness', 'street', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bag_impact_front: 'Front striking zone on heavy bag for hit VFX sparks and impact rings',
    glove_hook: 'Side peg on upright post for hanging boxing gloves or jump rope',
    base_tray: 'Rear steel base deck for kettlebells, water bottle, or gym bag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_crimson',
      options: ['street_crimson', 'alley_olive', 'neon_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.18,
      min: 1.90,
      max: 2.45,
      step: 0.05
    },
    hasSpeedBagDeck: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Street Crimson Combo Stand',
      values: { colorway: 'street_crimson', accentColor: '', frameHeight: 2.18, hasSpeedBagDeck: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Heavy Bag',
      values: { colorway: 'alley_olive', accentColor: '', frameHeight: 1.90, hasSpeedBagDeck: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Heavyweight Rig',
      values: { colorway: 'street_crimson', accentColor: '#FF9E2C', frameHeight: 2.45, hasSpeedBagDeck: true, swingAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Gym Timer Active',
      values: { colorway: 'neon_midnight', accentColor: '#00E5FF', frameHeight: 2.20, hasSpeedBagDeck: true, swingAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Heavy Bag Mid-Swing',
      values: { colorway: 'alley_olive', accentColor: '#FF3B6B', frameHeight: 2.10, hasSpeedBagDeck: false, swingAmount: -0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_boxing_gloves',
    'industrial_dumbbell_rack',
    'gym_utility_bench',
    'street_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_crimson', 'alley_olive', 'neon_midnight'], 'street_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.90, 2.45, 2.18);
  const hasSpeedBagDeck = options.hasSpeedBagDeck !== undefined ? Boolean(options.hasSpeedBagDeck) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasSpeedBagDeck, swingAmount, nightMode, scale: S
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
    street_crimson: {
      bag: '#B5343E',
      frame: '#2E343E',
      tape: '#E6DEC8',
      wood: '#9C6B3F',
      steel: '#B8C4D0',
      iron: '#3A414A',
      rubber: '#23272E',
      glow: '#FF9E2C'
    },
    alley_olive: {
      bag: '#4D6144',
      frame: '#343A40',
      tape: '#DFCFAF',
      wood: '#8A5D36',
      steel: '#AEB9C4',
      iron: '#363C44',
      rubber: '#20242A',
      glow: '#FF6B35'
    },
    neon_midnight: {
      bag: '#2A3F66',
      frame: '#232833',
      tape: '#D5DEE8',
      wood: '#7A5438',
      steel: '#C4D0DC',
      iron: '#323845',
      rubber: '#1B1F26',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameH = frameHeight * S;
  const matH = 0.022 * S;
  const railH = 0.068 * S;
  const railW = 0.072 * S;
  const postW = 0.095 * S;
  const postD = 0.095 * S;
  const postZ = -0.44 * S;
  const bagZ = 0.24 * S;
  const boomLen = (bagZ - postZ) + 0.16 * S;
  const boomY = frameH - 0.055 * S;
  const hookY = boomY - 0.055 * S;
  const chainDrop = 0.26 * S;
  const bagLen = clamp(frameH * 0.48, 0.92 * S, 1.18 * S, 1.04 * S);
  const rBag = 0.185 * S;
  const outriggerX = 0.54 * S;
  const outriggerFrontZ = 0.52 * S;
  const rearTailZ = -0.78 * S;
  const rPlate = 0.145 * S;
  const speedDeckY = Math.min(frameH - 0.34 * S, 1.82 * S);
  const speedDeckZ = postZ - 0.36 * S;
  const rSpeedDeck = 0.25 * S;
  const rSpeedBag = 0.088 * S;

  const L = strictLayout({
    S, frameH, matH, railH, railW, postW, postD, postZ, bagZ,
    boomLen, boomY, hookY, chainDrop, bagLen, rBag,
    outriggerX, outriggerFrontZ, rearTailZ, rPlate,
    speedDeckY, speedDeckZ, rSpeedDeck, rSpeedBag,
    hasSpeedBagDeck
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const matFrame = makeMat('mat_bag_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBagLeather = makeMat('mat_bag_leather', 'secondary_trim', {
    color: pal.bag, roughness: 0.72, metalness: 0.03,
    microKind: 'leather', weathering: 'subtle'
  });
  const matTape = makeMat('mat_bag_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.86, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_bag_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_bag_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bag_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.48, metalness: 0.50, hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_bag_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matGlow = makeMat('mat_bag_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_frame) matByName.mat_bag_frame.color.set(p.frame);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.bag);
    if (matByName.mat_bag_tape) matByName.mat_bag_tape.color.set(p.tape);
    if (matByName.mat_bag_rubber) matByName.mat_bag_rubber.color.set(p.rubber);
    if (matByName.mat_bag_steel) matByName.mat_bag_steel.color.set(p.steel);
    if (matByName.mat_bag_iron) matByName.mat_bag_iron.color.set(p.iron);
    if (matByName.mat_bag_wood) matByName.mat_bag_wood.color.set(p.wood);
    if (matByName.mat_bag_glow) {
      matByName.mat_bag_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bag_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bag_glow, gHex, 1.45);
    }
  });

  // 1. Heavy Rubber Floor Mat & Base Chassis
  const floorMatGeo = makeRoundedBox(L.outriggerX * 2.15, L.matH, (L.outriggerFrontZ - L.rearTailZ) + 0.14 * S, 0.012 * S, 2, smooth);
  const floorMat = markNamedPart(makeMesh('base_rubber_mat', floorMatGeo, matRubber));
  floorMat.position.set(0, L.matH * 0.5, (L.outriggerFrontZ + L.rearTailZ) * 0.5);
  animGroup.add(floorMat);
  floorMatGeo.dispose();

  const railY = L.matH + L.railH * 0.5 - 0.004 * S;
  const spineLen = (0.14 * S) - L.rearTailZ;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 1.25, L.railH, spineLen, 0.012 * S, 2, smooth));
  const spineMesh = markNamedPart(makeMesh('base_spine_rail', spineGeo, matFrame));
  spineMesh.position.set(0, railY, (0.14 * S + L.rearTailZ) * 0.5);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.outriggerX * 1.92, L.railH * 0.92, L.railW, 0.010 * S, 2, smooth));
  const crossBar = makeMesh('base_rear_crossbar', crossBarGeo, matFrame);
  crossBar.position.set(0, railY, L.postZ);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const footPadGeo = makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.010 * S, 1, 2.6);
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.018 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `base_outrigger_${tag}`,
      [sgn * 0.04 * S, railY, L.postZ + 0.04 * S],
      [sgn * L.outriggerX, railY, L.outriggerFrontZ],
      [L.railW * 0.52, L.railW * 0.46],
      matFrame,
      { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
    );
    const outFoot = makeMesh(`base_foot_front_${tag}`, footPadGeo, matRubber);
    outFoot.position.set(sgn * L.outriggerX, L.matH + 0.018 * S, L.outriggerFrontZ);
    animGroup.add(outFoot);

    // Side weight-plate stabilizer pegs & cast-iron plates
    const pegX = sgn * (L.outriggerX * 0.82);
    const pegGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S],
      [0.018 * S, 0.024 * S], [0.018 * S, 0.24 * S], [0, 0.24 * S]
    ], 10);
    const peg = makeMesh(`weight_peg_${tag}`, pegGeo, matSteel);
    peg.position.set(pegX, L.matH + L.railH - 0.008 * S, L.postZ);
    animGroup.add(peg);
    pegGeo.dispose();

    const plateGeo = makeLatheProfile([
      [0.020 * S, 0], [L.rPlate, 0], [L.rPlate, 0.034 * S],
      [L.rPlate * 0.78, 0.034 * S], [L.rPlate * 0.74, 0.024 * S],
      [0.042 * S, 0.024 * S], [0.038 * S, 0.034 * S], [0.020 * S, 0.034 * S]
    ], 14);
    for (let pi = 0; pi < 2; pi++) {
      const plate = makeMesh(`weight_plate_${tag}_${pi + 1}`, plateGeo, matIron);
      plate.position.set(pegX, L.matH + L.railH + 0.016 * S + pi * 0.040 * S, L.postZ);
      animGroup.add(plate);
    }
    plateGeo.dispose();

    const collar = makeMesh(`weight_collar_${tag}`, new THREE.TorusGeometry(0.024 * S, 0.009 * S, 8, 12), matRubber);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(pegX, L.matH + L.railH + 0.105 * S, L.postZ);
    animGroup.add(collar);
  }

  const rearFoot = makeMesh('base_foot_rear', footPadGeo, matRubber);
  rearFoot.position.set(0, L.matH + 0.018 * S, L.rearTailZ);
  animGroup.add(rearFoot);
  footPadGeo.dispose();

  // Rear weighted tray deck
  const trayGeo = makeRecessedPanel(0.32 * S, 0.042 * S, 0.26 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('base_rear_tray', trayGeo, matIron));
  trayMesh.position.set(0, L.matH + L.railH + 0.014 * S, L.rearTailZ + 0.16 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // 2. Main Upright Column, Gussets & Overhead Boom
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.85, 0.028 * S, L.postD * 1.85, 0.008 * S, 2, smooth));
  const flange = makeMesh('upright_base_flange', flangeGeo, matIron);
  flange.position.set(0, L.matH + L.railH + 0.010 * S, L.postZ);
  animGroup.add(flange);
  flangeGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * L.postW * 0.68, L.matH + L.railH + 0.028 * S, L.postZ + sz * L.postD * 0.68);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postH = L.frameH - (L.matH + L.railH);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014 * S, 2, smooth));
  const uprightPost = markNamedPart(makeMesh('upright_post', postGeo, matFrame));
  uprightPost.position.set(0, L.matH + L.railH + postH * 0.5, L.postZ);
  animGroup.add(uprightPost);
  postGeo.dispose();

  // Side & rear structural diagonal braces
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `upright_brace_${tag}`,
      [sgn * (L.outriggerX * 0.64), railY + 0.02 * S, L.postZ + 0.22 * S],
      [sgn * (L.postW * 0.42), L.frameH * 0.42, L.postZ + 0.01 * S],
      0.026 * S,
      matFrame,
      { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
    );
  }
  makeStrutBetween(
    'upright_brace_rear',
    [0, railY + 0.02 * S, L.rearTailZ + 0.06 * S],
    [0, L.frameH * 0.36, L.postZ - 0.02 * S],
    0.028 * S,
    matFrame,
    { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
  );

  // Overhead cantilevered boom + gusset + diagonal knee strut
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.92, 0.088 * S, L.boomLen, 0.014 * S, 2, smooth));
  const boomMesh = markNamedPart(makeMesh('overhead_boom', boomGeo, matFrame));
  boomMesh.position.set(0, L.boomY, L.postZ + L.boomLen * 0.5 - 0.08 * S);
  animGroup.add(boomMesh);
  boomGeo.dispose();

  makeStrutBetween(
    'boom_knee_brace',
    [0, L.boomY - 0.44 * S, L.postZ + 0.02 * S],
    [0, L.boomY - 0.02 * S, L.bagZ - 0.14 * S],
    0.028 * S,
    matIron,
    { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
  );

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, -0.22 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const boomGusset = makeMesh('boom_corner_gusset', gussetGeo, matIron);
  boomGusset.position.set(0, L.boomY - 0.03 * S, L.postZ + 0.04 * S);
  animGroup.add(boomGusset);
  gussetGeo.dispose();

  const boomCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.12, 0.106 * S, 0.075 * S, 0.012 * S, 2, smooth));
  const boomCap = makeMesh('boom_end_cap', boomCapGeo, matIron);
  boomCap.position.set(0, L.boomY, L.bagZ + 0.04 * S);
  animGroup.add(boomCap);
  boomCapGeo.dispose();

  // Rear / Side Urban Gym Round-Timer Box & Glove Hanger Pegs (back_34 detail)
  const timerBoxGeo = makeRecessedPanel(0.16 * S, 0.11 * S, 0.062 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' });
  const timerBox = markNamedPart(makeMesh('rear_timer_console', timerBoxGeo, matIron));
  timerBox.position.set(0, L.frameH * 0.56, L.postZ - L.postD * 0.5 - 0.024 * S);
  animGroup.add(timerBox);
  timerBoxGeo.dispose();

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12171E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#384656';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RD 03', w * 0.5, 44, w - 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.fillText('02:45', w * 0.5, 96, w - 24);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('timer_screen_face', timerBox, matTimerDecal, [0.125 * S, 0.074 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ledStrip = makeMesh('timer_led_bar', makeRoundedBox(0.11 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
  ledStrip.position.set(0, L.frameH * 0.56 + 0.062 * S, L.postZ - L.postD * 0.5 - 0.036 * S);
  animGroup.add(ledStrip);

  // Side glove-hanger peg on upright post
  makeStrutBetween(
    'glove_hanger_peg',
    [L.postW * 0.42, L.frameH * 0.62, L.postZ],
    [L.postW * 0.5 + 0.11 * S, L.frameH * 0.62 + 0.04 * S, L.postZ],
    [0.012 * S, 0.010 * S],
    matSteel,
    { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
  );
  const pegKnob = makeMesh('glove_peg_knob', new THREE.SphereGeometry(0.018 * S, 8, 6), matRubber);
  pegKnob.position.set(L.postW * 0.5 + 0.115 * S, L.frameH * 0.62 + 0.042 * S, L.postZ);
  animGroup.add(pegKnob);

  // Urban hazard stencil on upright column side
  const matHazardDecal = makeCanvasDecal('mat_upright_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B931';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i + 18 - h, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, h * 0.34, w - 20, h * 0.34);
    ctx2d.fillStyle = '#F7F3E3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('80 KG', w * 0.5, h * 0.58, w - 28);
  }, { width: 128, height: 192, roughness: 0.48, metalness: 0.10 });
  mountSurfaceDecal('upright_hazard_stencil', uprightPost, matHazardDecal, [0.068 * S, 0.16 * S], {
    face: '+x',
    offsetUV: [0, 0.12 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Swinging Heavy Punching Bag Assembly (Zeroed Pendulum Pivot)
  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.hookY, L.bagZ], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 22], z: [-30, 30] },
    defaultOpenRatio: swingAmount
  }));
  const bagSwingOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [-swingAmount * 0.34, 0, swingAmount * 0.14]
  });

  const swivelGeo = makeLatheProfile([
    [0, 0.045 * S], [0.022 * S, 0.045 * S], [0.024 * S, 0.010 * S],
    [0.016 * S, -0.022 * S], [0.026 * S, -0.042 * S], [0, -0.048 * S]
  ], 10);
  const swivelMesh = markNamedPart(makeMesh('bag_swivel_bolt', swivelGeo, matSteel));
  bagSwingOffset.add(swivelMesh);
  swivelGeo.dispose();

  const topRing = makeMesh('bag_top_ring', new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14), matSteel);
  topRing.position.set(0, -0.062 * S, 0);
  bagSwingOffset.add(topRing);

  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagLen;

  // Sculpted watertight heavy leather punching bag with gravity sag
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.72, bagBotY + 0.02 * S],
    [L.rBag * 0.96, bagBotY + 0.08 * S],
    [L.rBag * 1.04, bagBotY + L.bagLen * 0.24],
    [L.rBag * 1.02, bagBotY + L.bagLen * 0.52],
    [L.rBag * 0.96, bagBotY + L.bagLen * 0.80],
    [L.rBag * 0.86, bagTopY - 0.04 * S],
    [L.rBag * 0.62, bagTopY - 0.01 * S],
    [0, bagTopY]
  ], 18);
  const bagMesh = markNamedPart(makeMesh('punching_bag_body', bagGeo, matBagLeather));
  bagSwingOffset.add(bagMesh);
  bagGeo.dispose();

  // Reinforced top & bottom stitched leather collars (stepped +0.010*S proud)
  const topCollarGeo = makeLatheProfile([
    [L.rBag * 0.84, bagTopY - 0.13 * S],
    [L.rBag * 0.99, bagTopY - 0.125 * S],
    [L.rBag * 0.97, bagTopY - 0.035 * S],
    [L.rBag * 0.82, bagTopY - 0.025 * S]
  ], 16);
  const topCollar = makeMesh('bag_top_collar', topCollarGeo, matRubber);
  bagSwingOffset.add(topCollar);
  topCollarGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [L.rBag * 0.92, bagBotY + 0.04 * S],
    [L.rBag * 1.07, bagBotY + 0.05 * S],
    [L.rBag * 1.07, bagBotY + 0.14 * S],
    [L.rBag * 0.95, bagBotY + 0.15 * S]
  ], 16);
  const botCollar = makeMesh('bag_bottom_collar', botCollarGeo, matRubber);
  bagSwingOffset.add(botCollar);
  botCollarGeo.dispose();

  // Athletic tape wrap band around upper-middle striking zone
  const tapeY0 = bagBotY + L.bagLen * 0.56;
  const tapeY1 = bagBotY + L.bagLen * 0.72;
  const tapeGeo = makeLatheProfile([
    [L.rBag * 0.97, tapeY0],
    [L.rBag * 1.06, tapeY0 + 0.012 * S],
    [L.rBag * 1.05, (tapeY0 + tapeY1) * 0.5],
    [L.rBag * 1.04, tapeY1 - 0.012 * S],
    [L.rBag * 0.95, tapeY1]
  ], 16);
  const tapeBand = markNamedPart(makeMesh('bag_athletic_wrap', tapeGeo, matTape));
  bagSwingOffset.add(tapeBand);
  tapeGeo.dispose();

  // 4 suspension chains + riveted leather D-ring tabs
  const tabGeo = makeRoundedBox(0.044 * S, 0.088 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const dRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang) * L.rBag * 0.86;
    const cz = Math.sin(ang) * L.rBag * 0.86;

    const tab = makeMesh(`bag_strap_tab_${ci + 1}`, tabGeo, matRubber);
    tab.position.set(cx * 1.04, bagTopY - 0.065 * S, cz * 1.04);
    tab.rotation.y = -ang + Math.PI * 0.5;
    bagSwingOffset.add(tab);

    const dRing = makeMesh(`bag_dring_${ci + 1}`, dRingGeo, matSteel);
    dRing.position.set(cx, bagTopY - 0.008 * S, cz);
    dRing.rotation.y = -ang;
    bagSwingOffset.add(dRing);

    makeStrutBetween(
      `bag_chain_${ci + 1}`,
      [0, -0.068 * S, 0],
      [cx, bagTopY - 0.006 * S, cz],
      0.009 * S,
      matSteel,
      { parent: bagSwingOffset, embed: 0.012 * S, radialSeg: 6 }
    );
  }
  tabGeo.dispose();
  dRingGeo.dispose();

  // Bottom tie-down loop
  const botRing = makeMesh('bag_bottom_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, 12), matSteel);
  botRing.position.set(0, bagBotY - 0.018 * S, 0);
  bagSwingOffset.add(botRing);

  // Urban Gym Logo & Target Decal on Front of Heavy Bag
  const matBagDecal = makeCanvasDecal('mat_bag_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F7F3E3';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7F3E3';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('K.O.', w * 0.5, h * 0.52, w * 0.56);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('URBAN GYM', w * 0.5, h * 0.68, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.04, clipCircle: true });
  mountSurfaceDecal('bag_front_target_decal', bagMesh, matBagDecal, [L.rBag * 1.18, L.rBag * 1.18], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bagSwingOffset
  });

  // 4. Optional Rear Cantilevered Speed-Bag Deck
  if (L.hasSpeedBagDeck) {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      makeStrutBetween(
        `speed_deck_arm_${tag}`,
        [sgn * 0.036 * S, L.speedDeckY + 0.02 * S, L.postZ - 0.02 * S],
        [sgn * 0.14 * S, L.speedDeckY + 0.02 * S, L.speedDeckZ + 0.04 * S],
        0.020 * S,
        matIron,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
      );
    }
    const deckGeo = makeLatheProfile([
      [0, 0], [L.rSpeedDeck, 0], [L.rSpeedDeck, 0.034 * S], [0, 0.034 * S]
    ], 18);
    const deckMesh = markNamedPart(makeMesh('speed_bag_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.speedDeckY, L.speedDeckZ);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const deckRim = makeMesh('speed_deck_rim', new THREE.TorusGeometry(L.rSpeedDeck + 0.008 * S, 0.015 * S, 8, 20), matIron);
    deckRim.rotation.x = Math.PI / 2;
    deckRim.position.set(0, L.speedDeckY + 0.017 * S, L.speedDeckZ);
    animGroup.add(deckRim);

    const sSwivelGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.026 * S, -0.022 * S], [0.014 * S, -0.046 * S], [0, -0.050 * S]
    ], 10);
    const sSwivel = makeMesh('speed_bag_swivel', sSwivelGeo, matSteel);
    sSwivel.position.set(0, L.speedDeckY + 0.004 * S, L.speedDeckZ);
    animGroup.add(sSwivel);
    sSwivelGeo.dispose();

    const sBagGeo = makeLatheProfile([
      [0, -0.26 * S],
      [L.rSpeedBag * 0.65, -0.24 * S],
      [L.rSpeedBag, -0.17 * S],
      [L.rSpeedBag * 0.88, -0.10 * S],
      [L.rSpeedBag * 0.34, -0.03 * S],
      [0, 0]
    ], 14);
    const sBag = markNamedPart(makeMesh('speed_bag_body', sBagGeo, matBagLeather));
    sBag.position.set(0, L.speedDeckY - 0.042 * S, L.speedDeckZ);
    animGroup.add(sBag);
    sBagGeo.dispose();
  }

  // 5. Semantic Sockets & Analytical Colliders
  addSocket('bag_impact_front', bagSwingOffset, [0, bagBotY + L.bagLen * 0.48, L.rBag + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('glove_hook', animGroup, [L.postW * 0.5 + 0.115 * S, L.frameH * 0.62 + 0.042 * S, L.postZ], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('base_tray', animGroup, [0, L.matH + L.railH + 0.028 * S, L.rearTailZ + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bagSwingOffset, {
    name: 'col_heavy_bag',
    type: 'capsule',
    axis: 'y',
    parentNode: bagSwingOffset,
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