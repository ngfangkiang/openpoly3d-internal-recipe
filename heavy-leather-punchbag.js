// Asset: heavy_leather_punchbag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'heavy_leather_punchbag',
  name: 'Heavy Leather Punchbag',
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
  affordances: ['placeable_floor', 'swinging_punchbag', 'gym_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'punchbag', 'leather', 'training', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bag_impact_zone: 'Front strike center of the swinging leather bag for impact VFX',
    slot_1: 'Base tray spot for boxing gloves, hand wraps, or water bottle',
    top_stack: 'Top cap of the upright steel column for a gym signifier or mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_oxblood',
      options: ['vintage_oxblood', 'classic_cognac', 'championship_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagLength: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.30,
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Oxblood Heavy Bag',
      values: { colorway: 'vintage_oxblood', accentColor: '', bagLength: 1.08, hasWeightPlates: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cognac Bag',
      values: { colorway: 'classic_cognac', accentColor: '', bagLength: 0.85, hasWeightPlates: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Championship Heavy Rig',
      values: { colorway: 'championship_black', accentColor: '', bagLength: 1.30, hasWeightPlates: true, swingAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Sparring Rig',
      values: { colorway: 'championship_black', accentColor: '#FF3B6B', bagLength: 1.12, hasWeightPlates: true, swingAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unweighted Cognac Stand',
      values: { colorway: 'classic_cognac', accentColor: '#FF9E2C', bagLength: 1.00, hasWeightPlates: false, swingAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boxing_speedbag_platform',
    'leather_boxing_gloves_rack',
    'heavy_weight_bench',
    'gym_kettlebell_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_oxblood', 'classic_cognac', 'championship_black'], 'vintage_oxblood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagLength = clamp(options.bagLength, 0.85, 1.30, 1.08);
  const hasWeightPlates = options.hasWeightPlates !== undefined ? Boolean(options.hasWeightPlates) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagLength, hasWeightPlates, swingAmount, nightMode, scale: scaleVal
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
    vintage_oxblood:    { leather: '#6B2428', trim: '#D8B98E', steel: '#2F353F', chrome: '#C0CAD4', iron: '#3A404A', glow: '#FF9E2C', crestBg: '#3D1518', crestInk: '#F4D49C' },
    classic_cognac:     { leather: '#8C4E27', trim: '#3D2516', steel: '#363C46', chrome: '#C4CED8', iron: '#414752', glow: '#00E5FF', crestBg: '#522C14', crestInk: '#FFF2D6' },
    championship_black: { leather: '#2A2D34', trim: '#C93B4B', steel: '#242830', chrome: '#CAD4DE', iron: '#343A44', glow: '#FF3B6B', crestBg: '#191C22', crestInk: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_oxblood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    standTopY: 2.18 * S,
    uprightZ: -0.44 * S,
    postW: 0.092 * S,
    beamH: 0.072 * S,
    baseFootH: 0.032 * S,
    boomFrontZ: 0.16 * S,
    hookY: 2.06 * S,
    chainDrop: 0.34 * S,
    bagLen: bagLength * S,
    rBag: 0.185 * S,
    rPlate: 0.145 * S,
    hasWeightPlates
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matLeather = makeMat('mat_punchbag_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.03,
    microKind: 'leather', weathering: weatherVal
  });
  const matLeatherTrim = makeMat('mat_punchbag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.02,
    microKind: 'leather', weathering: weatherVal
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: weatherVal
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: '#23262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCastIron = makeMat('mat_weight_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.46, metalness: 0.50, hdrMetalness: 0.80,
    microKind: 'metal', weathering: weatherVal
  });
  const matGlow = makeMat('mat_timer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4658';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('03:00', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#9FB0C4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('RND 04 · 128 BPM', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matBagDecal = makeCanvasDecal('mat_punchbag_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.crestBg;
    ctx2d.beginPath();
    ctx2d.roundRect(18, 16, w - 36, h - 32, 22);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.crestInk;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(28, 26, w - 56, h - 52, 16);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crestInk;
    ctx2d.font = 'bold 58px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRON RING', w * 0.5, h * 0.40, w - 96);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('HEAVY LEATHER · 100 LB', w * 0.5, h * 0.71, w - 96);
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.06, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_oxblood;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_punchbag_leather) matByName.mat_punchbag_leather.color.set(p.leather);
    if (matByName.mat_punchbag_trim) matByName.mat_punchbag_trim.color.set(p.trim);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_weight_iron) matByName.mat_weight_iron.color.set(p.iron);
    if (matByName.mat_timer_glow) {
      matByName.mat_timer_glow.color.set(g);
      setDayEmissive(matByName.mat_timer_glow, g, 0.22);
      setNightEmissive(matByName.mat_timer_glow, g, 1.45);
    }
    if (matByName.mat_timer_screen_decal) {
      setDayEmissive(matByName.mat_timer_screen_decal, g, 0.18);
      setNightEmissive(matByName.mat_timer_screen_decal, g, 0.95);
    }
  });

  // --- Primary Structure: Grounded Heavy-Duty Steel Gallows Stand ---
  const standParts = [];
  const baseHubY = L.baseFootH + L.beamH * 0.5;
  const baseHub = markNamedPart(makeMesh('stand_base_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.beamH + 0.012 * S, 0.28 * S, 0.014 * S, 2, smoothVal)), matSteel));
  baseHub.position.set(0, baseHubY, L.uprightZ);
  animGroup.add(baseHub);
  standParts.push(baseHub);

  const footPadGeo = makeRoundedBox(0.14 * S, L.baseFootH, 0.16 * S, 0.008 * S, 1, 2.6);
  const footCoords = [
    ['l_f', 0.48 * S, 0.42 * S],
    ['r_f', -0.48 * S, 0.42 * S],
    ['b_c', 0, -0.66 * S],
    ['c_m', 0, L.uprightZ]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const pad = makeMesh(`stand_foot_pad_${tag}`, footPadGeo, matRubber);
    pad.position.set(fx, L.baseFootH * 0.5, fz);
    animGroup.add(pad);
    standParts.push(pad);
  }
  footPadGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const legStrut = makeStrutBetween(
      `stand_base_leg_${tag}`,
      [sgn * 0.06 * S, baseHubY, L.uprightZ + 0.06 * S],
      [sgn * 0.48 * S, baseHubY, 0.42 * S],
      [0.036 * S, 0.032 * S],
      matSteel,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    standParts.push(legStrut);

    const endCap = makeMesh(`stand_leg_cap_${tag}`, makeRoundedBox(0.085 * S, L.beamH * 0.92, 0.085 * S, 0.010 * S, 1, 2.5), matRubber);
    endCap.position.set(sgn * 0.48 * S, baseHubY, 0.42 * S);
    animGroup.add(endCap);
  }

  const rearSpine = makeStrutBetween(
    'stand_base_rear_spine',
    [0, baseHubY, L.uprightZ - 0.06 * S],
    [0, baseHubY, -0.66 * S],
    [0.036 * S, 0.034 * S],
    matSteel,
    { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );
  const frontCrossbar = makeStrutBetween(
    'stand_base_crossbar',
    [-0.27 * S, baseHubY, -0.02 * S],
    [0.27 * S, baseHubY, -0.02 * S],
    0.026 * S,
    matSteel,
    { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );
  standParts.push(rearSpine, frontCrossbar);

  const uprightH = L.standTopY - baseHubY;
  const uprightPost = markNamedPart(makeMesh('stand_upright_column', bakeConvexEdgeHighlight(makeRoundedBox(L.postW, uprightH, L.postW, 0.014 * S, 2, smoothVal)), matSteel));
  uprightPost.position.set(0, baseHubY + uprightH * 0.5, L.uprightZ);
  animGroup.add(uprightPost);
  standParts.push(uprightPost);

  const rearServiceChannel = makeMesh('stand_rear_service_channel', makeRecessedPanel(L.postW * 0.68, uprightH * 0.58, 0.028 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matCastIron);
  rearServiceChannel.position.set(0, baseHubY + uprightH * 0.44, L.uprightZ - L.postW * 0.5 - 0.006 * S);
  animGroup.add(rearServiceChannel);

  const rearHookPts = [
    [0, 1.32 * S, L.uprightZ - L.postW * 0.5],
    [0, 1.32 * S, L.uprightZ - L.postW * 0.5 - 0.075 * S],
    [0, 1.38 * S, L.uprightZ - L.postW * 0.5 - 0.095 * S]
  ];
  const rearHook = makeMesh('stand_rear_gear_hook', makeTaperedTube(rearHookPts, [0.010 * S, 0.009 * S, 0.008 * S], 10, 8), matChrome);
  animGroup.add(rearHook);

  const rearBrace = makeStrutBetween(
    'stand_rear_stabilizer_brace',
    [0, baseHubY + 0.02 * S, -0.64 * S],
    [0, 0.52 * S, L.uprightZ - 0.02 * S],
    0.022 * S,
    matSteel,
    { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );
  standParts.push(rearBrace);

  const boomLen = L.boomFrontZ - (L.uprightZ - L.postW * 0.55);
  const boomZCenter = (L.boomFrontZ + (L.uprightZ - L.postW * 0.55)) * 0.5;
  const boomY = L.standTopY - L.beamH * 0.5;
  const boomMesh = markNamedPart(makeMesh('stand_overhead_boom', bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.94, L.beamH, boomLen, 0.012 * S, 2, smoothVal)), matSteel));
  boomMesh.position.set(0, boomY, boomZCenter);
  animGroup.add(boomMesh);
  standParts.push(boomMesh);

  const topCap = makeMesh('stand_top_cap_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, 0.018 * S, L.postW * 1.18, 0.005 * S, 1, 2.6)), matChrome);
  topCap.position.set(0, L.standTopY + 0.006 * S, L.uprightZ);
  animGroup.add(topCap);

  const diagBrace = makeStrutBetween(
    'stand_boom_diag_brace',
    [0, L.standTopY - 0.56 * S, L.uprightZ + 0.02 * S],
    [0, boomY - 0.015 * S, -0.05 * S],
    0.028 * S,
    matSteel,
    { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
  );
  standParts.push(diagBrace);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, -0.22 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`stand_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matCastIron);
    gusset.position.set(sgn * (L.postW * 0.5 + 0.006 * S), boomY - L.beamH * 0.45, L.uprightZ + L.postW * 0.45);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [bi, by, bz] of [
      [1, boomY, L.uprightZ + 0.015 * S],
      [2, boomY - 0.14 * S, L.uprightZ + 0.02 * S],
      [3, baseHubY + 0.06 * S, L.uprightZ + 0.04 * S]
    ]) {
      const bolt = makeMesh(`stand_bolt_${sx > 0 ? 'l' : 'r'}_${bi}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.postW * 0.5 + 0.012 * S), by, bz);
      animGroup.add(bolt);
    }
  }

  // --- Secondary Detail: Digital Strike Timer Module on Upright ---
  const timerX = L.postW * 0.5 + 0.072 * S;
  const timerY = 1.46 * S;
  const timerZ = L.uprightZ + 0.02 * S;
  makeStrutBetween('timer_mount_arm', [L.postW * 0.4, timerY, L.uprightZ], [timerX - 0.04 * S, timerY, timerZ], 0.014 * S, matChrome, { parent: animGroup, embed: 0.012 * S });
  const timerBox = markNamedPart(makeMesh('stand_timer_module', makeRecessedPanel(0.15 * S, 0.095 * S, 0.044 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matSteel));
  timerBox.position.set(timerX, timerY, timerZ);
  animGroup.add(timerBox);
  mountSurfaceDecal('timer_screen_face', timerBox, matTimerDecal, [0.115 * S, 0.060 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.002 * S, parent: animGroup
  });
  const timerLed = makeMesh('timer_status_led', makeRoundedBox(0.095 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.2), matGlow, false);
  timerLed.position.set(timerX, timerY + 0.052 * S, timerZ + 0.012 * S);
  animGroup.add(timerLed);

  // --- Structural Toggle: Cast-Iron Counterweight Plates & Pegs ---
  if (hasWeightPlates) {
    const plateGeo = makeLatheProfile([
      [0.024 * S, 0], [L.rPlate, 0], [L.rPlate, 0.032 * S],
      [L.rPlate * 0.82, 0.036 * S], [L.rPlate * 0.78, 0.026 * S],
      [0.048 * S, 0.026 * S], [0.044 * S, 0.036 * S], [0.024 * S, 0.036 * S]
    ], 16);
    const pegGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.020 * S, 0.19 * S], [0.014 * S, 0.21 * S], [0, 0.21 * S]], 10);
    const pegSpots = [
      ['l', 0.34 * S, 0.14 * S],
      ['r', -0.34 * S, 0.14 * S],
      ['rear', 0, -0.58 * S]
    ];
    for (const [ptag, px, pz] of pegSpots) {
      const peg = makeMesh(`weight_peg_${ptag}`, pegGeo, matChrome);
      peg.position.set(px, baseHubY + L.beamH * 0.35, pz);
      animGroup.add(peg);
      for (let pi = 0; pi < 2; pi++) {
        const plate = markNamedPart(makeMesh(`weight_plate_${ptag}_${pi + 1}`, plateGeo, matCastIron));
        plate.position.set(px, baseHubY + L.beamH * 0.42 + pi * 0.044 * S, pz);
        animGroup.add(plate);
      }
      const collar = makeMesh(`weight_collar_${ptag}`, makeLatheProfile([[0.022 * S, 0], [0.034 * S, 0], [0.034 * S, 0.022 * S], [0.022 * S, 0.022 * S]], 10), matChrome);
      collar.position.set(px, baseHubY + L.beamH * 0.42 + 0.092 * S, pz);
      animGroup.add(collar);
    }
    plateGeo.dispose();
    pegGeo.dispose();
  }

  // --- Overhead Swivel Bracket ---
  const swivelPlate = makeMesh('stand_swivel_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.12 * S, 0.006 * S, 1, 2.6)), matChrome);
  swivelPlate.position.set(0, boomY - L.beamH * 0.5 - 0.008 * S, 0);
  const eyeBolt = makeMesh('stand_eye_bolt', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14), matChrome);
  eyeBolt.position.set(0, L.hookY + 0.020 * S, 0);
  animGroup.add(swivelPlate, eyeBolt);

  // --- Articulated Swinging Heavy Leather Punchbag (Zeroed Rest Pose) ---
  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.hookY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-42, 42], z: [-32, 32] },
    defaultOpenRatio: swingAmount
  }));
  const bagSwingOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [-swingAmount * 0.42, 0, swingAmount * 0.14]
  });

  const swivelSpring = makeMesh('bag_shock_spring', makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.026 * S, -0.015 * S], [0.019 * S, -0.030 * S],
    [0.026 * S, -0.045 * S], [0.019 * S, -0.060 * S], [0.024 * S, -0.075 * S], [0, -0.082 * S]
  ], 12), matChrome);
  const spreaderRing = makeMesh('bag_spreader_ring', new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14), matChrome);
  spreaderRing.position.set(0, -0.095 * S, 0);
  bagSwingOffset.add(swivelSpring, spreaderRing);

  const bagTopY = -L.chainDrop;
  const bagBotY = -(L.chainDrop + L.bagLen);
  const bagProfile = [
    [0, bagTopY + 0.032 * S],
    [L.rBag * 0.48, bagTopY + 0.026 * S],
    [L.rBag * 0.88, bagTopY + 0.008 * S],
    [L.rBag * 0.96, bagTopY - 0.04 * S],
    [L.rBag * 0.99, bagTopY - L.bagLen * 0.25],
    [L.rBag * 1.03, bagTopY - L.bagLen * 0.58],
    [L.rBag * 1.05, bagTopY - L.bagLen * 0.82],
    [L.rBag * 0.94, bagBotY + 0.055 * S],
    [L.rBag * 0.62, bagBotY + 0.014 * S],
    [0, bagBotY]
  ];
  const bagGeo = makeLatheProfile(bagProfile, 22);
  const bagBodyMesh = markNamedPart(makeMesh('punchbag_leather_body', bagGeo, matLeather));
  bagSwingOffset.add(bagBodyMesh);
  bagGeo.dispose();

  const topCollarGeo = makeLatheProfile([
    [L.rBag * 0.86, bagTopY + 0.012 * S],
    [L.rBag * 1.00, bagTopY - 0.012 * S],
    [L.rBag * 1.02, bagTopY - 0.095 * S],
    [L.rBag * 0.96, bagTopY - 0.105 * S]
  ], 22);
  const topCollar = markNamedPart(makeMesh('punchbag_top_collar', topCollarGeo, matLeatherTrim));
  const midBandY0 = bagTopY - L.bagLen * 0.36;
  const midBandY1 = bagTopY - L.bagLen * 0.58;
  const midBandGeo = makeLatheProfile([
    [L.rBag * 0.99, midBandY0 + 0.008 * S],
    [L.rBag * 1.045, midBandY0],
    [L.rBag * 1.055, (midBandY0 + midBandY1) * 0.5],
    [L.rBag * 1.052, midBandY1],
    [L.rBag * 1.01, midBandY1 - 0.008 * S]
  ], 22);
  const midBand = makeMesh('punchbag_target_band', midBandGeo, matLeatherTrim);
  const botCapGeo = makeLatheProfile([
    [L.rBag * 0.98, bagBotY + 0.085 * S],
    [L.rBag * 0.96, bagBotY + 0.050 * S],
    [L.rBag * 0.64, bagBotY + 0.010 * S],
    [0, bagBotY - 0.006 * S]
  ], 22);
  const botCap = makeMesh('punchbag_bottom_cap', botCapGeo, matLeatherTrim);
  const botRing = makeMesh('punchbag_bottom_tie_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matChrome);
  botRing.position.set(0, bagBotY - 0.022 * S, 0);
  bagSwingOffset.add(topCollar, midBand, botCap, botRing);
  topCollarGeo.dispose(); midBandGeo.dispose(); botCapGeo.dispose();

  mountSurfaceDecal('punchbag_front_crest', bagBodyMesh, matBagDecal, [0.24 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagSwingOffset
  });

  // Rear Laced Closure Seam (Back 3/4 Polish)
  const rearSeam = makeMesh('punchbag_rear_lace_seam', makeRoundedBox(0.044 * S, L.bagLen * 0.72, 0.018 * S, 0.006 * S, 1, 2.4), matLeatherTrim);
  rearSeam.position.set(0, (bagTopY + bagBotY) * 0.5, -(L.rBag * 1.02));
  bagSwingOffset.add(rearSeam);
  const laceTieGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  for (let li = 0; li < 6; li++) {
    const ly = bagTopY - L.bagLen * (0.20 + li * 0.115);
    const lace = makeMesh(`punchbag_rear_lace_${li + 1}`, laceTieGeo, matChrome);
    lace.position.set(0, ly, -(L.rBag * 1.032));
    bagSwingOffset.add(lace);
  }
  laceTieGeo.dispose();

  // 4-Way Suspension Chains, D-Rings & Riveted Leather Straps
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);
  const chainLinkGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 10);
  const strapTabGeo = makeRoundedBox(0.046 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
    const cx = Math.cos(ang) * L.rBag * 0.90;
    const cz = Math.sin(ang) * L.rBag * 0.90;
    const sx = Math.cos(ang) * 0.026 * S;
    const sz = Math.sin(ang) * 0.026 * S;

    makeStrutBetween(
      `bag_chain_${ci + 1}`,
      [sx, -0.102 * S, sz],
      [cx, bagTopY + 0.024 * S, cz],
      0.0075 * S,
      matChrome,
      { parent: bagSwingOffset, embed: 0.008 * S, radialSeg: 8 }
    );

    for (let lk = 1; lk <= 3; lk++) {
      const t = lk / 4;
      const link = makeMesh(`bag_chain_link_${ci + 1}_${lk}`, chainLinkGeo, matChrome);
      link.position.set(sx + (cx - sx) * t, -0.102 * S + (bagTopY + 0.024 * S + 0.102 * S) * t, sz + (cz - sz) * t);
      link.rotation.y = ang + (lk % 2) * (Math.PI * 0.5);
      bagSwingOffset.add(link);
    }

    const dRing = makeMesh(`bag_d_ring_${ci + 1}`, dRingGeo, matChrome);
    dRing.position.set(cx, bagTopY + 0.018 * S, cz);
    dRing.rotation.y = -ang + Math.PI * 0.5;
    bagSwingOffset.add(dRing);

    const strap = makeMesh(`bag_strap_tab_${ci + 1}`, strapTabGeo, matLeatherTrim);
    strap.position.set(Math.cos(ang) * L.rBag * 0.98, bagTopY - 0.042 * S, Math.sin(ang) * L.rBag * 0.98);
    strap.rotation.y = -ang + Math.PI * 0.5;
    bagSwingOffset.add(strap);

    const strapRivet = makeMesh(`bag_strap_rivet_${ci + 1}`, boltGeo, matChrome);
    strapRivet.position.set(Math.cos(ang) * (L.rBag * 1.02 + 0.006 * S), bagTopY - 0.055 * S, Math.sin(ang) * (L.rBag * 1.02 + 0.006 * S));
    bagSwingOffset.add(strapRivet);
  }
  dRingGeo.dispose(); chainLinkGeo.dispose(); strapTabGeo.dispose(); boltGeo.dispose();

  // --- Standard Sockets & Colliders ---
  addSocket('bag_impact_zone', bagSwingOffset, [0, bagTopY - L.bagLen * 0.48, L.rBag * 1.05], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.36 * S, L.baseFootH + 0.02 * S, 0.34 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.standTopY + 0.015 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(standParts, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bagBodyMesh, {
    name: 'col_punchbag_body',
    type: 'capsule',
    parentNode: bagSwingOffset,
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