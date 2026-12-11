// Asset: gym_pull_up_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Multi-grip commercial pull-up power tower with hinged fold-up dip arms, optional Olympic plate storage, and gymnastic rings.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center | Forward: +Z

export const meta = {
  id: 'gym_pull_up_rack',
  name: 'Gym Pull-Up Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pull_up_station', 'dip_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'pull_up_rack', 'power_tower', 'calisthenics', 'equipment', 'steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center overhead pull-up bar anchor for resistance bands, towels, or suspension straps',
    slot_2: 'Left articulated dip handle grip mount moving with the left dip arm',
    slot_3: 'Right articulated dip handle grip mount moving with the right dip arm',
    top_stack: 'Top center of the overhead header beam for gym timers or station signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_obsidian',
      options: ['pro_obsidian', 'iron_crimson', 'titanium_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.96,
      max: 1.36,
      step: 0.05
    },
    hasWeightStorage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGymnasticRings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Pro Obsidian Power Tower',
      values: { colorway: 'pro_obsidian', accentColor: '', rackWidth: 1.16, hasWeightStorage: true, hasGymnasticRings: true, openAmount: 1.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stowed Frame',
      values: { colorway: 'titanium_cobalt', accentColor: '', rackWidth: 0.96, hasWeightStorage: false, hasGymnasticRings: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Pro Cross-Training Rig',
      values: { colorway: 'iron_crimson', accentColor: '', rackWidth: 1.36, hasWeightStorage: true, hasGymnasticRings: true, openAmount: 1.0, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Neon Studio',
      values: { colorway: 'pro_obsidian', accentColor: '#00E5FF', rackWidth: 1.20, hasWeightStorage: true, hasGymnasticRings: false, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Calisthenics Ring Station',
      values: { colorway: 'titanium_cobalt', accentColor: '#FF9E2C', rackWidth: 1.06, hasWeightStorage: false, hasGymnasticRings: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'olympic_barbell_rack',
    'dumbbell_storage_tree',
    'kettlebell_set_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_obsidian', 'iron_crimson', 'titanium_cobalt'], 'pro_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.36, 1.16);
  const hasWeightStorage = options.hasWeightStorage !== undefined ? Boolean(options.hasWeightStorage) : true;
  const hasGymnasticRings = options.hasGymnasticRings !== undefined ? Boolean(options.hasGymnasticRings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasWeightStorage, hasGymnasticRings, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_obsidian:    { frame: '#2E343D', accent: '#E5A93B', chrome: '#B8C4D0', rubber: '#22262C', wood: '#B88450', strap: '#353B45', led: '#00E5FF' },
    iron_crimson:    { frame: '#343A44', accent: '#C93B4B', chrome: '#C2CDD8', rubber: '#1F2329', wood: '#A97442', strap: '#2D323A', led: '#FF5E5B' },
    titanium_cobalt: { frame: '#525B68', accent: '#2F6FD6', chrome: '#CED8E3', rubber: '#262B33', wood: '#C49460', strap: '#343D4B', led: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const halfSpan = rackWidth * 0.5 * S;
  const baseD = 1.18 * S;
  const footH = 0.032 * S;
  const railW = 0.078 * S;
  const railH = 0.068 * S;
  const uprightW = 0.076 * S;
  const uprightD = 0.076 * S;
  const uprightZ = -0.06 * S;
  const rackH = 2.16 * S;
  const barY = 2.08 * S;
  const headerY = 1.94 * S;
  const dipY = 1.24 * S;
  const dipArmLen = 0.44 * S;
  const rBar = 0.020 * S;
  const rGrip = 0.024 * S;
  const rHorn = 0.024 * S;
  const rPlateBig = 0.215 * S;
  const rPlateSmall = 0.165 * S;
  const rRing = 0.115 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, rackWidth, halfSpan, baseD, footH, railW, railH,
    uprightW, uprightD, uprightZ, rackH, barY, headerY,
    dipY, dipArmLen, rBar, rGrip, rHorn, rPlateBig, rPlateSmall, rRing, rBolt,
    hasWeightStorage, hasGymnasticRings
  });

  const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'metal', weathering: 'subtle'
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.48, hdrMetalness: 0.82
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matStrap = makeMat('mat_rack_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(aHex);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_strap) matByName.mat_rack_strap.color.set(p.strap);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.22);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.40);
    }
  });

  const baseRailY = L.footH + L.railH * 0.5 - 0.004 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.baseD, 0.012 * S, 2, smooth));
  const footGeo = makeRoundedBox(L.railW + 0.036 * S, L.footH, 0.16 * S, 0.010 * S, 2, 2.4);
  const uprightH = L.rackH - L.footH - L.railH * 0.5;
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, L.uprightD, 0.012 * S, 2, smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.012 * S, 0.022 * S, L.uprightD + 0.012 * S, 0.006 * S, 1, 2.6));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0.22 * S, 0.042 * S], [0.042 * S, 0.22 * S], [0, 0.22 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024 * S, 6);
  boltGeo.rotateZ(Math.PI * 0.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.halfSpan;

    const rail = markNamedPart(makeMesh(`rack_base_rail_${tag}`, railGeo, matFrame));
    rail.position.set(ux, baseRailY, 0);
    animGroup.add(rail);

    for (const [fTag, fz] of [['f', L.baseD * 0.5 - 0.075 * S], ['b', -L.baseD * 0.5 + 0.075 * S]]) {
      const foot = makeMesh(`rack_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(ux, L.footH * 0.5, fz);
      animGroup.add(foot);
    }

    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matFrame));
    upright.position.set(ux, L.footH + L.railH * 0.5 + uprightH * 0.5, L.uprightZ);
    animGroup.add(upright);

    const cap = makeMesh(`rack_upright_cap_${tag}`, capGeo, matRubber);
    cap.position.set(ux, L.rackH + 0.008 * S, L.uprightZ);
    animGroup.add(cap);

    const gussetF = makeMesh(`rack_gusset_f_${tag}`, gussetGeo, matAccent);
    gussetF.position.set(ux, L.footH + L.railH - 0.006 * S, L.uprightZ + L.uprightD * 0.5 - 0.008 * S);
    animGroup.add(gussetF);

    const gussetB = makeMesh(`rack_gusset_b_${tag}`, gussetGeo, matAccent);
    gussetB.rotation.y = Math.PI;
    gussetB.position.set(ux, L.footH + L.railH - 0.006 * S, L.uprightZ - L.uprightD * 0.5 + 0.008 * S);
    animGroup.add(gussetB);

    for (const [bIdx, by, bz] of [
      [1, L.footH + L.railH + 0.06 * S, L.uprightZ + L.uprightD * 0.5 + 0.06 * S],
      [2, L.footH + L.railH + 0.14 * S, L.uprightZ + L.uprightD * 0.5 + 0.02 * S],
      [3, L.footH + L.railH + 0.06 * S, L.uprightZ - L.uprightD * 0.5 - 0.06 * S]
    ]) {
      const bolt = makeMesh(`rack_bolt_${tag}_${bIdx}`, boltGeo, matChrome);
      bolt.position.set(ux, by, bz);
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `rack_rear_brace_${tag}`,
      [ux, L.footH + L.railH * 0.65, -L.baseD * 0.5 + 0.14 * S],
      [ux, 0.72 * S, L.uprightZ - L.uprightD * 0.35],
      0.024 * S, matFrame, { parent: animGroup, embed: 0.022 * S }
    );
  }
  railGeo.dispose(); footGeo.dispose(); uprightGeo.dispose(); capGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  const innerSpan = L.rackWidth - L.uprightW + 0.02 * S;
  const rearBaseBeam = markNamedPart(makeMesh(
    'rack_rear_base_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, L.railH * 0.88, L.railW * 0.90, 0.010 * S, 2, smooth)),
    matFrame
  ));
  rearBaseBeam.position.set(0, baseRailY, -L.baseD * 0.5 + 0.15 * S);

  const rearMidBeam = markNamedPart(makeMesh(
    'rack_rear_mid_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(innerSpan, 0.064 * S, 0.052 * S, 0.010 * S, 2, smooth)),
    matFrame
  ));
  rearMidBeam.position.set(0, 0.72 * S, L.uprightZ);

  const rearStepBar = makeMesh(
    'rack_rear_step_pad',
    makeRoundedBox(innerSpan * 0.76, 0.016 * S, 0.072 * S, 0.005 * S, 1, 2.5),
    matRubber
  );
  rearStepBar.position.set(0, baseRailY + L.railH * 0.44 + 0.006 * S, -L.baseD * 0.5 + 0.15 * S);
  animGroup.add(rearBaseBeam, rearMidBeam, rearStepBar);

  const headerW = L.rackWidth - L.uprightW + 0.024 * S;
  const headerH = 0.135 * S;
  const headerD = 0.056 * S;
  const headerBeam = markNamedPart(makeMesh(
    'rack_header_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, headerD, 0.012 * S, 2, smooth)),
    matFrame
  ));
  headerBeam.position.set(0, L.headerY, L.uprightZ);
  animGroup.add(headerBeam);

  const timerBayW = 0.24 * S;
  const timerBayH = 0.068 * S;
  const timerBay = markNamedPart(makeMesh(
    'rack_timer_bezel',
    makeRecessedPanel(timerBayW, timerBayH, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
    matRubber
  ));
  timerBay.position.set(0, L.headerY, L.uprightZ + headerD * 0.5 + 0.008 * S);
  const timerLed = makeMesh(
    'rack_timer_led_bar',
    makeRoundedBox(timerBayW - 0.036 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.6),
    matLed, false
  );
  timerLed.position.set(0, L.headerY, L.uprightZ + headerD * 0.5 + 0.011 * S);
  animGroup.add(timerBay, timerLed);

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(0, 0, w, 10);
    ctx2d.fillRect(0, h - 10, w, 10);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX PULL-UP RIG', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.20, transparent: false });

  mountSurfaceDecal('rack_header_brand_decal', headerBeam, matBrandDecal, [headerW * 0.30, 0.068 * S], {
    face: '+z',
    offsetUV: [-headerW * 0.31, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matSpecDecal = makeCanvasDecal('mat_rack_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.52, w - 32);
  }, { width: 384, height: 96, roughness: 0.42, metalness: 0.15, transparent: false });

  mountSurfaceDecal('rack_rear_spec_decal', headerBeam, matSpecDecal, [0.34 * S, 0.072 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const mainBarLen = L.rackWidth + 0.04 * S;
  const mainBarGeo = makeLatheProfile([
    [0, -mainBarLen * 0.5], [L.rBar, -mainBarLen * 0.5],
    [L.rBar, mainBarLen * 0.5], [0, mainBarLen * 0.5]
  ], 14);
  mainBarGeo.rotateZ(Math.PI * 0.5);
  const mainBar = markNamedPart(makeMesh('pullup_main_bar', mainBarGeo, matChrome));
  mainBar.position.set(0, L.barY, L.uprightZ + 0.06 * S);
  animGroup.add(mainBar);
  mainBarGeo.dispose();

  const barCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.088 * S, 0.14 * S, 0.010 * S, 2, smooth));
  const gripEndCapGeo = makeLatheProfile([[0, 0], [L.rGrip * 1.04, 0], [L.rGrip * 1.04, 0.018 * S], [L.rGrip * 0.85, 0.026 * S], [0, 0.026 * S]], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.halfSpan;

    const collar = makeMesh(`pullup_bar_collar_${tag}`, barCollarGeo, matAccent);
    collar.position.set(ux, L.barY, L.uprightZ + 0.03 * S);
    animGroup.add(collar);

    const wingPts = [
      [ux - sgn * 0.015 * S, L.barY, L.uprightZ + 0.06 * S],
      [ux + sgn * 0.095 * S, L.barY + 0.012 * S, L.uprightZ + 0.085 * S],
      [ux + sgn * 0.24 * S, L.barY - 0.032 * S, L.uprightZ + 0.125 * S]
    ];
    const wingTube = markNamedPart(makeMesh(`pullup_wing_${tag}`, makeTaperedTube(wingPts, L.rBar, 14, 10), matChrome));
    animGroup.add(wingTube);

    const wingGripPts = [
      [ux + sgn * 0.105 * S, L.barY + 0.008 * S, L.uprightZ + 0.088 * S],
      [ux + sgn * 0.232 * S, L.barY - 0.030 * S, L.uprightZ + 0.123 * S]
    ];
    const wingGrip = makeMesh(`pullup_wing_grip_${tag}`, makeTaperedTube(wingGripPts, L.rGrip, 8, 10), matRubber);
    animGroup.add(wingGrip);

    const nx = sgn * 0.24 * S;
    const neutralPts = [
      [nx, L.barY, L.uprightZ + 0.048 * S],
      [nx, L.barY, L.uprightZ + 0.26 * S]
    ];
    const neutralBar = markNamedPart(makeMesh(`pullup_neutral_handle_${tag}`, makeTaperedTube(neutralPts, L.rBar * 0.92, 8, 10), matChrome));
    const neutralGrip = makeMesh(
      `pullup_neutral_grip_${tag}`,
      makeTaperedTube([[nx, L.barY, L.uprightZ + 0.11 * S], [nx, L.barY, L.uprightZ + 0.25 * S]], L.rGrip, 8, 10),
      matRubber
    );
    const neutralCap = makeMesh(`pullup_neutral_cap_${tag}`, gripEndCapGeo, matAccent);
    neutralCap.rotation.x = Math.PI * 0.5;
    neutralCap.position.set(nx, L.barY, L.uprightZ + 0.252 * S);
    animGroup.add(neutralBar, neutralGrip, neutralCap);
  }
  barCollarGeo.dispose(); gripEndCapGeo.dispose();

  const dipFoldRad = (1.0 - openAmount) * 1.38;
  const dipBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.024 * S, 0.14 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const dipTubeGeo = makeLatheProfile([[0, 0], [L.rBar, 0], [L.rBar, L.dipArmLen], [0, L.dipArmLen]], 12);
  dipTubeGeo.rotateX(Math.PI * 0.5);
  const dipGripGeo = makeLatheProfile([[0, 0.12 * S], [L.rGrip, 0.12 * S], [L.rGrip, L.dipArmLen - 0.02 * S], [0, L.dipArmLen - 0.02 * S]], 12);
  dipGripGeo.rotateX(Math.PI * 0.5);
  const dipCapGeo = makeLatheProfile([[0, 0], [L.rGrip * 1.05, 0], [L.rGrip * 1.05, 0.018 * S], [0, 0.024 * S]], 12);
  dipCapGeo.rotateX(Math.PI * 0.5);

  let dipOffsetL = animGroup;
  let dipOffsetR = animGroup;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.halfSpan;
    const hingeZ = L.uprightZ + L.uprightD * 0.5 + 0.022 * S;

    const bracket = makeMesh(`dip_bracket_${tag}`, dipBracketGeo, matAccent);
    bracket.position.set(ux, L.dipY, L.uprightZ + L.uprightD * 0.5 + 0.006 * S);
    animGroup.add(bracket);

    const dipPivot = markNamedPart(mountPivotAtLocal(`dip_arm_${tag}_pivot`, animGroup, [ux, L.dipY, hingeZ], {
      role: 'dip_arm_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: openAmount
    }));
    const dipOffset = makeOffsetGroup(dipPivot, `dip_arm_${tag}_offset`, { rot: [-dipFoldRad, 0, 0] });
    if (sgn > 0) dipOffsetL = dipOffset;
    else dipOffsetR = dipOffset;

    const dipTube = markNamedPart(makeMesh(`dip_arm_tube_${tag}`, dipTubeGeo, matFrame));
    const dipGrip = makeMesh(`dip_arm_grip_${tag}`, dipGripGeo, matRubber);
    const dipCap = makeMesh(`dip_arm_cap_${tag}`, dipCapGeo, matAccent);
    dipCap.position.set(0, 0, L.dipArmLen - 0.018 * S);
    dipOffset.add(dipTube, dipGrip, dipCap);
  }
  dipBracketGeo.dispose(); dipTubeGeo.dispose(); dipGripGeo.dispose(); dipCapGeo.dispose();

  if (L.hasWeightStorage) {
    const hornLen = 0.24 * S;
    const hornGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S],
      [L.rHorn, 0.028 * S], [L.rHorn, hornLen], [0, hornLen]
    ], 12);
    const bigPlateGeo = makeLatheProfile([
      [0, 0], [L.rPlateBig - 0.012 * S, 0], [L.rPlateBig, 0.010 * S],
      [L.rPlateBig, 0.042 * S], [L.rPlateBig - 0.012 * S, 0.052 * S], [0, 0.052 * S]
    ], 20);
    const smallPlateGeo = makeLatheProfile([
      [0, 0], [L.rPlateSmall - 0.010 * S, 0], [L.rPlateSmall, 0.008 * S],
      [L.rPlateSmall, 0.034 * S], [L.rPlateSmall - 0.010 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const collarGeo = makeLatheProfile([[0, 0], [L.rHorn * 1.48, 0], [L.rHorn * 1.48, 0.032 * S], [0, 0.032 * S]], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const hx = sgn * (L.halfSpan + L.uprightW * 0.5 - 0.008 * S);
      const hy = 0.44 * S;
      const rotZ = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;

      const horn = markNamedPart(makeMesh(`weight_horn_${tag}`, hornGeo, matChrome));
      horn.position.set(hx, hy, L.uprightZ);
      horn.rotation.z = rotZ;

      const plateBig = markNamedPart(makeMesh(`weight_plate_20kg_${tag}`, bigPlateGeo, matRubber));
      plateBig.position.set(hx + sgn * 0.032 * S, hy, L.uprightZ);
      plateBig.rotation.z = rotZ;

      const plateSmall = makeMesh(`weight_plate_10kg_${tag}`, smallPlateGeo, matAccent);
      plateSmall.position.set(hx + sgn * 0.092 * S, hy, L.uprightZ);
      plateSmall.rotation.z = rotZ;

      const clip = makeMesh(`weight_collar_${tag}`, collarGeo, matChrome);
      clip.position.set(hx + sgn * 0.144 * S, hy, L.uprightZ);
      clip.rotation.z = rotZ;

      animGroup.add(horn, plateBig, plateSmall, clip);
    }
    hornGeo.dispose(); bigPlateGeo.dispose(); smallPlateGeo.dispose(); collarGeo.dispose();
  }

  if (L.hasGymnasticRings) {
    const ringDrop = 0.54 * S;
    const strapGeo = makeRoundedBox(0.032 * S, ringDrop, 0.008 * S, 0.002 * S, 1, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.018 * S, 0.004 * S, 1, 2.6));
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 10, 22);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * (L.halfSpan * 0.58);
      const rz = L.uprightZ + 0.06 * S;

      const strap = makeMesh(`gym_ring_strap_${tag}`, strapGeo, matStrap);
      strap.position.set(rx, L.barY - ringDrop * 0.5 + 0.012 * S, rz);

      const buckle = makeMesh(`gym_ring_buckle_${tag}`, buckleGeo, matChrome);
      buckle.position.set(rx, L.barY - 0.18 * S, rz);

      const ring = markNamedPart(makeMesh(`gym_ring_${tag}`, ringGeo, matWood));
      ring.position.set(rx, L.barY - ringDrop - L.rRing + 0.022 * S, rz);
      ring.rotation.y = sgn * 0.18;

      animGroup.add(strap, buckle, ring);
    }
    strapGeo.dispose(); buckleGeo.dispose(); ringGeo.dispose();
  }

  addSocket('slot_1', animGroup, [0, L.barY, L.uprightZ + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', dipOffsetL, [0, 0.025 * S, L.dipArmLen * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', dipOffsetR, [0, 0.025 * S, L.dipArmLen * 0.65], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.rackH + 0.02 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_rack_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.railH) * 0.5, 0],
    halfExtents: [L.halfSpan + L.railW * 0.6, (L.footH + L.railH) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_upright_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.rackH * 0.5, L.uprightZ],
    halfExtents: [L.uprightW * 0.6, L.rackH * 0.5, L.uprightD * 0.6],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_upright_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.rackH * 0.5, L.uprightZ],
    halfExtents: [L.uprightW * 0.6, L.rackH * 0.5, L.uprightD * 0.6],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_top_bar',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.barY - 0.04 * S, L.uprightZ + 0.08 * S],
    halfExtents: [L.halfSpan + 0.25 * S, 0.14 * S, 0.20 * S],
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