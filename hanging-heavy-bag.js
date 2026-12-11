// Asset: hanging_heavy_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Freestanding cantilevered steel heavy-bag stand with articulated pendulum bag, 4-chain swivel, counterweight plates & round timer.
export const meta = {
  id: 'hanging_heavy_bag',
  name: 'Hanging Heavy Bag',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_punching_bag', 'gym_training_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'heavy_bag', 'punching_bag', 'training', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Rear mast utility tray for boxing gloves, hand wraps, or water bottle',
    slot_1: 'Front center strike zone on the heavy bag for impact VFX or target sensors'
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
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.24,
      step: 0.04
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
      label: 'Crimson Pro Heavy Bag',
      values: { colorway: 'crimson_pro', accentColor: '', bagHeight: 1.06, hasWeightPlates: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Light Rack',
      values: { colorway: 'obsidian_gold', accentColor: '', bagHeight: 0.88, hasWeightPlates: false, swingAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Muay Thai Long Bag',
      values: { colorway: 'crimson_pro', accentColor: '#FF9E2C', bagHeight: 1.24, hasWeightPlates: true, swingAmount: 0.3, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Sparring Session',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bagHeight: 1.06, hasWeightPlates: true, swingAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Vintage Gym Classic',
      values: { colorway: 'vintage_leather', accentColor: '#FF9E2C', bagHeight: 1.16, hasWeightPlates: false, swingAmount: 0.2, nightMode: false, scale: 0.96 }
    }
  },
  relatedAssets: [
    'boxing_glove_pair',
    'gym_dumbbell_rack',
    'speed_bag_platform',
    'adjustable_weight_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pro', 'obsidian_gold', 'vintage_leather'], 'crimson_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.88, 1.24, 1.06);
  const hasWeightPlates = options.hasWeightPlates !== undefined ? Boolean(options.hasWeightPlates) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasWeightPlates, swingAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_pro:     { bag: '#B82E3A', band: '#242933', frame: '#2E343E', trim: '#D4A24C', rubber: '#22262C', chrome: '#C2CDD8', glow: '#FF4B4B' },
    obsidian_gold:   { bag: '#262B34', band: '#D4A24C', frame: '#1F232A', trim: '#E6B84C', rubber: '#181B20', chrome: '#BCC8D4', glow: '#00E5FF' },
    vintage_leather: { bag: '#7A4728', band: '#E8D5B7', frame: '#3A3E44', trim: '#C99648', rubber: '#262422', chrome: '#B0BAC4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.032 * S;
  const baseBeamH = 0.072 * S;
  const baseBeamY = footH + baseBeamH * 0.5;
  const mastZ = -0.68 * S;
  const mastW = 0.112 * S;
  const mastD = 0.112 * S;
  const standH = 2.24 * S;
  const beamY = standH - 0.065 * S;
  const bagZ = 0.16 * S;
  const pivotY = beamY - 0.095 * S;
  const chainDrop = 0.34 * S;
  const bagH = bagHeight * S;
  const rBag = 0.195 * S;
  const rPlate = 0.175 * S;
  const smoothEdge = roleProfile.smoothness || 2.55;
  const L = strictLayout({
    S, footH, baseBeamH, baseBeamY, mastZ, mastW, mastD, standH, beamY,
    bagZ, pivotY, chainDrop, bagH, rBag, rPlate, smoothEdge
  });

  const matLeather = makeMat('mat_bag_leather', 'primary_surface', {
    color: pal.bag, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matBand = makeMat('mat_bag_band', 'cloth_accent', {
    color: pal.band, roughness: 0.58, metalness: 0.03, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_stand_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_hardware_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_hardware_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_timer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.bag);
    if (matByName.mat_bag_band) matByName.mat_bag_band.color.set(p.band);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_hardware_chrome) matByName.mat_hardware_chrome.color.set(p.chrome);
    if (matByName.mat_hardware_trim) matByName.mat_hardware_trim.color.set(p.trim);
    if (matByName.mat_timer_glow) {
      matByName.mat_timer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_timer_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_timer_glow, gHex, 1.45);
    }
  });

  const standGroup = animGroup;
  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.16 * S, 0.012 * S, 2, 2.4);
  const footCoords = [
    ['fl', 0.56 * S, 0.44 * S],
    ['fr', -0.56 * S, 0.44 * S],
    ['bl', 0.54 * S, L.mastZ - 0.16 * S],
    ['br', -0.54 * S, L.mastZ - 0.16 * S]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    standGroup.add(foot);
  }
  footGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.14 * S, L.baseBeamH, 0.088 * S, 0.014 * S, 2, L.smoothEdge));
  const rearBar = markNamedPart(makeMesh('stand_rear_crossbar', rearBarGeo, matFrame));
  rearBar.position.set(0, L.baseBeamY, L.mastZ - 0.16 * S);
  standGroup.add(rearBar);
  rearBarGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.baseBeamH + 0.008 * S, 0.46 * S, 0.014 * S, 2, L.smoothEdge));
  const spineBeam = makeMesh('stand_center_spine', spineGeo, matFrame);
  spineBeam.position.set(0, L.baseBeamY + 0.004 * S, L.mastZ + 0.03 * S);
  standGroup.add(spineBeam);
  spineGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stand_outrigger_${tag}`,
      [sgn * 0.04 * S, L.baseBeamY, L.mastZ + 0.04 * S],
      [sgn * 0.56 * S, L.baseBeamY, 0.44 * S],
      [0.040 * S, 0.036 * S],
      matFrame,
      { parent: standGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    makeStrutBetween(
      `stand_rear_brace_${tag}`,
      [sgn * 0.48 * S, L.baseBeamY, L.mastZ - 0.16 * S],
      [sgn * 0.05 * S, L.baseBeamY + 0.34 * S, L.mastZ],
      0.024 * S,
      matFrame,
      { parent: standGroup, embed: 0.02 * S, radialSeg: 8 }
    );
  }

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.010 * S, 2, L.smoothEdge));
  const basePlinth = makeMesh('stand_mast_plinth', basePlinthGeo, matFrame);
  basePlinth.position.set(0, L.footH + L.baseBeamH + 0.016 * S, L.mastZ);
  standGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`stand_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * 0.082 * S, L.footH + L.baseBeamH + 0.036 * S, L.mastZ + sz * 0.082 * S);
      standGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const mastH = L.standH - L.footH - L.baseBeamH;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.016 * S, 2, L.smoothEdge));
  const mastMesh = markNamedPart(makeMesh('stand_upright_mast', mastGeo, matFrame));
  mastMesh.position.set(0, L.footH + L.baseBeamH + mastH * 0.5, L.mastZ);
  standGroup.add(mastMesh);
  mastGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, mastH * 0.78, 0.026 * S, 0.008 * S, 1, L.smoothEdge));
  const rearSpine = makeMesh('stand_mast_rear_rib', rearSpineGeo, matTrim);
  rearSpine.position.set(0, L.footH + L.baseBeamH + mastH * 0.46, L.mastZ - L.mastD * 0.5 - 0.008 * S);
  standGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.026 * S, 0.14 * S, L.mastD + 0.026 * S, 0.014 * S, 2, L.smoothEdge));
  const sleeveMesh = markNamedPart(makeMesh('stand_height_collar', sleeveGeo, matTrim));
  sleeveMesh.position.set(0, 1.38 * S, L.mastZ);
  standGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', standGroup, [L.mastW * 0.5 + 0.016 * S, 1.38 * S, L.mastZ], {
    role: 'height_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] }
  }));
  const pinStem = makeMesh('lock_pin_stem', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.055 * S, 8), matChrome);
  pinStem.rotation.z = -Math.PI * 0.5;
  pinStem.position.set(0.024 * S, 0, 0);
  const pinKnob = makeMesh('lock_pin_knob', new THREE.SphereGeometry(0.024 * S, 10, 8), matRubber);
  pinKnob.position.set(0.056 * S, 0, 0);
  leverPivot.add(pinStem, pinKnob);

  const trayY = 0.94 * S;
  const trayMesh = markNamedPart(makeMesh(
    'stand_utility_tray',
    makeRecessedPanel(0.28 * S, 0.055 * S, 0.18 * S, 0.018 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }),
    matFrame
  ));
  trayMesh.position.set(0, trayY, L.mastZ - L.mastD * 0.5 - 0.088 * S);
  standGroup.add(trayMesh);

  const timerHousing = markNamedPart(makeMesh(
    'stand_timer_module',
    makeRecessedPanel(0.16 * S, 0.12 * S, 0.052 * S, 0.014 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  timerHousing.position.set(0, 1.56 * S, L.mastZ + L.mastD * 0.5 + 0.022 * S);
  standGroup.add(timerHousing);

  const matTimerDecal = makeCanvasDecal('mat_timer_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B485C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RND 03', w * 0.5, 62, w - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 68px monospace';
    ctx2d.fillText('02:45', w * 0.5, 140, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 170, w - 56, 22);
    ctx2d.fillStyle = '#1C2430';
    ctx2d.fillRect(w - 92, 170, 64, 22);
  }, {
    width: 256, height: 224, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#446688', dayEmissiveIntensity: 0.18,
    nightEmissive: '#88CCFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('timer_screen_face', timerHousing, matTimerDecal, [0.125 * S, 0.088 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.003 * S, parent: standGroup
  });

  const ledStrip = makeMesh('timer_status_led', makeRoundedBox(0.115 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(0, 1.628 * S, L.mastZ + L.mastD * 0.5 + 0.042 * S);
  standGroup.add(ledStrip);

  const boomLen = (L.bagZ - L.mastZ) + 0.24 * S;
  const boomZ = (L.mastZ + L.bagZ) * 0.5 + 0.02 * S;
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.098 * S, boomLen, 0.016 * S, 2, L.smoothEdge));
  const boomMesh = markNamedPart(makeMesh('stand_cantilever_boom', boomGeo, matFrame));
  boomMesh.position.set(0, L.beamY, boomZ);
  standGroup.add(boomMesh);
  boomGeo.dispose();

  const capGeo = makeRoundedBox(0.108 * S, 0.104 * S, 0.028 * S, 0.010 * S, 1, 2.4);
  for (const [cTag, cz] of [['front', boomZ + boomLen * 0.5], ['rear', boomZ - boomLen * 0.5]]) {
    const cap = makeMesh(`stand_boom_cap_${cTag}`, capGeo, matRubber);
    cap.position.set(0, L.beamY, cz);
    standGroup.add(cap);
  }
  capGeo.dispose();

  makeStrutBetween(
    'stand_cantilever_brace',
    [0, 1.64 * S, L.mastZ + 0.02 * S],
    [0, L.beamY - 0.02 * S, L.bagZ - 0.30 * S],
    0.032 * S,
    matFrame,
    { parent: standGroup, embed: 0.025 * S, radialSeg: 8 }
  );

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, -0.22 * S]],
    0.020 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`stand_top_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sgn * (L.mastW * 0.5 + 0.006 * S), L.beamY - 0.04 * S, L.mastZ + L.mastD * 0.5 - 0.02 * S);
    standGroup.add(gusset);
  }
  gussetGeo.dispose();

  const clevisPlate = makeMesh('stand_swivel_clevis', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.028 * S, 0.12 * S, 0.008 * S, 1, 2.5)), matTrim);
  clevisPlate.position.set(0, L.beamY - 0.056 * S, L.bagZ);
  const eyeRing = makeMesh('stand_swivel_eyebolt', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 14), matChrome);
  eyeRing.position.set(0, L.pivotY + 0.012 * S, L.bagZ);
  standGroup.add(clevisPlate, eyeRing);

  const plateGeo = makeLatheProfile([
    [0.024 * S, 0], [0.042 * S, 0], [0.042 * S, 0.014 * S], [L.rPlate * 0.78, 0.014 * S],
    [L.rPlate * 0.84, 0.004 * S], [L.rPlate, 0.004 * S], [L.rPlate, 0.038 * S],
    [L.rPlate * 0.84, 0.038 * S], [L.rPlate * 0.78, 0.028 * S], [0.042 * S, 0.028 * S],
    [0.042 * S, 0.042 * S], [0.024 * S, 0.042 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pegBaseX = sgn * 0.42 * S;
    const pegZ = L.mastZ - 0.16 * S;
    makeStrutBetween(
      `stand_weight_peg_${tag}`,
      [pegBaseX, L.baseBeamY + 0.02 * S, pegZ],
      [pegBaseX, L.baseBeamY + 0.24 * S, pegZ],
      0.018 * S,
      matChrome,
      { parent: standGroup, embed: 0.02 * S, radialSeg: 10 }
    );
    if (hasWeightPlates) {
      for (let pi = 0; pi < 2; pi++) {
        const plate = markNamedPart(makeMesh(`weight_plate_${tag}_${pi + 1}`, plateGeo, matRubber));
        plate.position.set(pegBaseX, L.footH + L.baseBeamH + 0.008 * S + pi * 0.046 * S, pegZ);
        standGroup.add(plate);
      }
      const collar = makeMesh(`weight_collar_${tag}`, new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.024 * S, 10), matTrim);
      collar.position.set(pegBaseX, L.footH + L.baseBeamH + 0.114 * S, pegZ);
      standGroup.add(collar);
    }
  }
  plateGeo.dispose();

  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', standGroup, [0, L.pivotY, L.bagZ], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 18], z: [-24, 24] },
    defaultOpenRatio: swingAmount,
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));
  const bagOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [-swingAmount * 0.32, 0, swingAmount * 0.08]
  });

  const swivelBarrelGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.022 * S, -0.022 * S], [0.014 * S, -0.048 * S],
    [0.020 * S, -0.068 * S], [0, -0.072 * S]
  ], 10);
  const swivelBarrel = makeMesh('bag_swivel_barrel', swivelBarrelGeo, matChrome);
  const masterRing = makeMesh('bag_master_ring', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14), matChrome);
  masterRing.position.set(0, -0.082 * S, 0);
  bagOffset.add(swivelBarrel, masterRing);
  swivelBarrelGeo.dispose();

  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagH;
  const bagMidY = (bagTopY + bagBotY) * 0.5;

  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.48, bagBotY + 0.012 * S],
    [L.rBag * 0.86, bagBotY + 0.048 * S],
    [L.rBag * 1.03, bagBotY + L.bagH * 0.16],
    [L.rBag * 1.04, bagBotY + L.bagH * 0.36],
    [L.rBag * 1.00, bagBotY + L.bagH * 0.62],
    [L.rBag * 0.96, bagBotY + L.bagH * 0.86],
    [L.rBag * 0.88, bagTopY - 0.042 * S],
    [L.rBag * 0.55, bagTopY - 0.010 * S],
    [0, bagTopY]
  ], 22);
  const bagMesh = markNamedPart(makeMesh('heavy_bag_body', bagGeo, matLeather));
  bagOffset.add(bagMesh);
  bagGeo.dispose();

  const collarTopGeo = makeLatheProfile([
    [L.rBag * 0.93, bagTopY - 0.135 * S],
    [L.rBag * 0.99, bagTopY - 0.130 * S],
    [L.rBag * 0.99, bagTopY - 0.056 * S],
    [L.rBag * 0.91, bagTopY - 0.050 * S]
  ], 20);
  const collarTop = markNamedPart(makeMesh('heavy_bag_top_collar', collarTopGeo, matBand));
  bagOffset.add(collarTop);
  collarTopGeo.dispose();

  const collarBotGeo = makeLatheProfile([
    [L.rBag * 0.98, bagBotY + 0.056 * S],
    [L.rBag * 1.055, bagBotY + 0.064 * S],
    [L.rBag * 1.055, bagBotY + 0.135 * S],
    [L.rBag * 1.01, bagBotY + 0.142 * S]
  ], 20);
  const collarBot = makeMesh('heavy_bag_bottom_collar', collarBotGeo, matBand);
  bagOffset.add(collarBot);
  collarBotGeo.dispose();

  const strikeBandGeo = makeLatheProfile([
    [L.rBag * 0.98, bagMidY - 0.095 * S],
    [L.rBag * 1.032, bagMidY - 0.088 * S],
    [L.rBag * 1.032, bagMidY + 0.088 * S],
    [L.rBag * 0.97, bagMidY + 0.095 * S]
  ], 20);
  const strikeBand = markNamedPart(makeMesh('heavy_bag_strike_band', strikeBandGeo, matBand));
  bagOffset.add(strikeBand);
  strikeBandGeo.dispose();

  const rearSeamGeo = makeRoundedBox(0.024 * S, L.bagH * 0.72, 0.018 * S, 0.006 * S, 1, 2.4);
  const rearSeam = makeMesh('heavy_bag_rear_seam', rearSeamGeo, matBand);
  rearSeam.position.set(0, bagMidY, -L.rBag * 0.99);
  bagOffset.add(rearSeam);
  rearSeamGeo.dispose();

  const topCapGeo = makeLatheProfile([
    [0, bagTopY - 0.002 * S], [L.rBag * 0.42, bagTopY - 0.002 * S],
    [L.rBag * 0.44, bagTopY + 0.012 * S], [0, bagTopY + 0.018 * S]
  ], 14);
  const topCap = makeMesh('heavy_bag_top_cap', topCapGeo, matBand);
  bagOffset.add(topCap);
  topCapGeo.dispose();

  const botTab = makeMesh('heavy_bag_bottom_tab', makeRoundedBox(0.064 * S, 0.036 * S, 0.028 * S, 0.006 * S, 1, 2.4), matBand);
  botTab.position.set(0, bagBotY - 0.006 * S, 0);
  const botRing = makeMesh('heavy_bag_bottom_dring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 12), matChrome);
  botRing.position.set(0, bagBotY - 0.032 * S, 0);
  bagOffset.add(botTab, botRing);

  const strapGeo = makeRoundedBox(0.044 * S, 0.13 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 10);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const rAnchor = L.rBag * 0.90;
    const ax = cx * rAnchor;
    const az = cz * rAnchor;
    const ay = bagTopY - 0.038 * S;

    const strap = makeMesh(`bag_crown_strap_${ci + 1}`, strapGeo, matBand);
    strap.position.set(cx * (L.rBag * 0.95), bagTopY - 0.092 * S, cz * (L.rBag * 0.95));
    strap.rotation.y = Math.atan2(cx, cz);
    bagOffset.add(strap);

    const rivet = makeMesh(`bag_strap_rivet_${ci + 1}`, rivetGeo, matTrim);
    rivet.position.set(cx * (L.rBag * 1.00), bagTopY - 0.112 * S, cz * (L.rBag * 1.00));
    bagOffset.add(rivet);

    const dRing = makeMesh(`bag_dring_${ci + 1}`, dRingGeo, matChrome);
    dRing.position.set(ax, ay + 0.026 * S, az);
    dRing.rotation.y = Math.atan2(cx, cz);
    bagOffset.add(dRing);

    const pTop = [cx * 0.022 * S, -0.095 * S, cz * 0.022 * S];
    const pBot = [ax, ay + 0.036 * S, az];
    makeStrutBetween(`bag_chain_core_${ci + 1}`, pTop, pBot, 0.0055 * S, matChrome, {
      parent: bagOffset, embed: 0.012 * S, radialSeg: 6
    });
    for (let li = 1; li <= 4; li++) {
      const t = li / 5;
      const link = makeMesh(`bag_chain_link_${ci + 1}_${li}`, linkGeo, matChrome);
      link.position.set(
        pTop[0] + (pBot[0] - pTop[0]) * t,
        pTop[1] + (pBot[1] - pTop[1]) * t,
        pTop[2] + (pBot[2] - pTop[2]) * t
      );
      link.rotation.y = Math.atan2(cx, cz) + (li % 2 === 0 ? 0 : Math.PI * 0.5);
      bagOffset.add(link);
    }
  }
  strapGeo.dispose(); dRingGeo.dispose(); linkGeo.dispose(); rivetGeo.dispose();

  const matBagDecal = makeCanvasDecal('mat_bag_front_logo', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IRON GYM', w * 0.5, h * 0.46, w * 0.68);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('100 LB', w * 0.5, h * 0.62, w * 0.54);
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.08, clipCircle: true });
  mountSurfaceDecal('heavy_bag_front_crest', bagMesh, matBagDecal, [0.21 * S, 0.21 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.02 * S], surfaceOffset: 0.008 * S,
    conformToSurface: 'auto', parent: bagOffset
  });

  addSocket('top_stack', standGroup, [0, trayY + 0.015 * S, L.mastZ - L.mastD * 0.5 - 0.088 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', bagOffset, [0, bagMidY, L.rBag * 1.04], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: standGroup,
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_heavy_bag',
    type: 'capsule',
    axis: 'y',
    parentNode: bagOffset,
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