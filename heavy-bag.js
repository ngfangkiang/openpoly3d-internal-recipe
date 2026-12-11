// Asset: heavy_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'heavy_bag',
  name: 'Heavy Bag',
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
  affordances: ['placeable_floor', 'gym_equipment', 'kinetic_swing', 'customizable_colorway'],
  sceneTags: ['gym', 'boxing', 'heavy_bag', 'fitness', 'punching_bag', 'training'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    bag_strike_target: 'Front strike zone of the heavy bag for hit VFX or training target indicators',
    weight_peg_l: 'Left counterweight peg on the rear base frame for stacking weight plates or gear',
    weight_peg_r: 'Right counterweight peg on the rear base frame for stacking weight plates or gear',
    top_stack: 'Top mounting pad on the overhead cantilever beam for gym timers or sensor pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pro',
      options: ['crimson_pro', 'obsidian_gold', 'cobalt_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.35,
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
      label: 'Crimson Pro Heavy Bag',
      values: { colorway: 'crimson_pro', accentColor: '', bagHeight: 1.15, hasWeightPlates: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Striker Rig',
      values: { colorway: 'cobalt_gym', accentColor: '', bagHeight: 0.90, hasWeightPlates: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavyweight Champion Rig',
      values: { colorway: 'obsidian_gold', accentColor: '', bagHeight: 1.35, hasWeightPlates: true, swingAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Fight Club Session',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', bagHeight: 1.15, hasWeightPlates: true, swingAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Unweighted Stand',
      values: { colorway: 'cobalt_gym', accentColor: '#FF9E2C', bagHeight: 1.25, hasWeightPlates: false, swingAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'speed_bag_platform',
    'boxing_ring_corner',
    'dumbbell_rack_pro',
    'gym_weight_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pro', 'obsidian_gold', 'cobalt_gym'], 'crimson_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.90, 1.35, 1.15);
  const hasWeightPlates = options.hasWeightPlates !== undefined ? Boolean(options.hasWeightPlates) : true;
  const swingAmount = clamp(options.swingAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasWeightPlates, swingAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const sm = roleProfile.smoothness || 2.5;

  const PALETTES = {
    crimson_pro:   { leather: '#B82B3A', trim: '#23272F', frame: '#323842', chrome: '#C4CFD9', rubber: '#1F232A', plate: '#3A404B', glow: '#FF9E2C' },
    obsidian_gold: { leather: '#242730', trim: '#D4A24C', frame: '#292D36', chrome: '#D6B86C', rubber: '#1A1D24', plate: '#2F343E', glow: '#FFB830' },
    cobalt_gym:    { leather: '#275EC2', trim: '#E8EEF5', frame: '#363E4A', chrome: '#BCC7D4', rubber: '#1E232B', plate: '#414A58', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    footH: 0.032 * S,
    beamT: 0.068 * S,
    baseHalfW: 0.56 * S,
    rearZ: -0.56 * S,
    frontZ: 0.44 * S,
    mastZ: -0.50 * S,
    mastW: 0.095 * S,
    mastD: 0.095 * S,
    boomY: 2.18 * S,
    boomTipZ: 0.24 * S,
    pivotY: 2.02 * S,
    pivotZ: 0.16 * S,
    chainDrop: 0.26 * S,
    bagH: bagHeight * S,
    rBag: 0.19 * S,
    rChain: 0.0085 * S,
    rPeg: 0.022 * S,
    rPlate: 0.165 * S,
    hasWeightPlates
  });

  const matLeather = makeMat('mat_bag_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.08, microKind: 'leather'
  });
  const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stand_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPlate = makeMat('mat_weight_plate', 'metal_hardware', {
    color: pal.plate, roughness: 0.52, metalness: 0.48, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matLed = makeMat('mat_console_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E151E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B4257';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('RD 03   02:45', 18, 42, w - 36);
    ctx2d.fillStyle = '#FFB830';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('FORCE 840 PSI', 18, 76, w - 36);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? '#38E58C' : '#FF5A5F';
      ctx2d.fillRect(18 + i * 27, 90, 20, 22);
    }
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.12, transparent: false,
    dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matBagDecal = makeCanvasDecal('mat_bag_graphic', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.92)';
    ctx2d.fillRect(28, 20, w - 56, 12);
    ctx2d.fillRect(28, h - 32, w - 56, 12);
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-100', w * 0.5, 112, w - 64);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.88)';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 178, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 48, 178);
    ctx2d.lineTo(w * 0.5 + 48, 178);
    ctx2d.moveTo(w * 0.5, 130);
    ctx2d.lineTo(w * 0.5, 226);
    ctx2d.stroke();
  }, { width: 384, height: 256, roughness: 0.55, metalness: 0.04, transparent: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_weight_plate) matByName.mat_weight_plate.color.set(p.plate);
    if (matByName.mat_console_led) {
      matByName.mat_console_led.color.set(g);
      setDayEmissive(matByName.mat_console_led, g, 0.22);
      setNightEmissive(matByName.mat_console_led, g, 1.45);
    }
    if (matByName.mat_console_screen) {
      setDayEmissive(matByName.mat_console_screen, '#38B6FF', 0.25);
      setNightEmissive(matByName.mat_console_screen, g, 1.15);
    }
  });

  // 1. Heavy Steel Base & Rubberized Floor Feet
  const baseBeamY = L.footH + L.beamT * 0.5;
  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.010 * S, 2, sm);
  const footPositions = [
    ['l_b', L.baseHalfW - 0.04 * S, L.rearZ],
    ['r_b', -(L.baseHalfW - 0.04 * S), L.rearZ],
    ['l_f', L.baseHalfW, L.frontZ],
    ['r_f', -L.baseHalfW, L.frontZ]
  ];
  for (const [tag, fx, fz] of footPositions) {
    const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, L.footH * 0.5, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const rearBeam = markNamedPart(makeMesh(
    'stand_base_rear_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseHalfW * 2 + 0.06 * S, L.beamT, L.beamT, 0.012 * S, 2, sm)),
    matFrame
  ));
  rearBeam.position.set(0, baseBeamY, L.rearZ);
  animGroup.add(rearBeam);

  const spineLen = 0.36 * S;
  const centerSpine = makeMesh(
    'stand_base_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.04 * S, L.beamT + 0.008 * S, spineLen, 0.012 * S, 2, sm)),
    matFrame
  );
  centerSpine.position.set(0, baseBeamY + 0.004 * S, L.rearZ + spineLen * 0.42);
  animGroup.add(centerSpine);

  const legLen = L.frontZ - L.rearZ + 0.08 * S;
  const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamT, L.beamT - 0.006 * S, legLen, 0.012 * S, 2, sm));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const outrigger = markNamedPart(makeMesh(`stand_outrigger_${tag}`, outriggerGeo, matFrame));
    outrigger.position.set(sgn * (L.baseHalfW - 0.015 * S), baseBeamY, (L.frontZ + L.rearZ) * 0.5);
    outrigger.rotation.y = sgn * 0.04;
    animGroup.add(outrigger);

    makeStrutBetween(
      `stand_corner_brace_${tag}`,
      [sgn * 0.08 * S, baseBeamY, L.rearZ + 0.14 * S],
      [sgn * (L.baseHalfW - 0.02 * S), baseBeamY, L.rearZ + 0.32 * S],
      0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
    );
  }
  outriggerGeo.dispose();

  // 2. Main Upright Mast, Gussets & Overhead Cantilever Boom
  const mastH = L.boomY - L.footH;
  const mast = markNamedPart(makeMesh(
    'stand_upright_mast',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.014 * S, 2, sm)),
    matFrame
  ));
  mast.position.set(0, L.footH + mastH * 0.5, L.mastZ);
  animGroup.add(mast);

  // Back 3/4 recessed structural service plate on rear of upright mast
  const rearPlate = markNamedPart(makeMesh(
    'stand_mast_rear_plate',
    makeRecessedPanel(L.mastW * 0.86, 0.72 * S, 0.026 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matPlate
  ));
  rearPlate.position.set(0, 1.05 * S, L.mastZ - L.mastD * 0.5 - 0.008 * S);
  animGroup.add(rearPlate);

  // Base triangular gusset plates + hex bolts
  const baseGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22 * S, 0], [0, 0.28 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const gusset = makeMesh(`stand_base_gusset_${sgn > 0 ? 'l' : 'r'}`, baseGussetGeo, matPlate);
    gusset.position.set(sgn * (L.mastW * 0.5 + 0.004 * S), L.footH + L.beamT - 0.006 * S, L.mastZ + L.mastD * 0.42);
    animGroup.add(gusset);
  }
  baseGussetGeo.dispose();

  // Overhead cantilever boom
  const boomLen = L.boomTipZ - (L.mastZ - L.mastD * 0.5) + 0.08 * S;
  const boomZCenter = (L.boomTipZ + L.mastZ - L.mastD * 0.5) * 0.5 + 0.02 * S;
  const boom = markNamedPart(makeMesh(
    'stand_cantilever_boom',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.012 * S, L.mastD + 0.012 * S, boomLen, 0.014 * S, 2, sm)),
    matFrame
  ));
  boom.position.set(0, L.boomY, boomZCenter);
  animGroup.add(boom);

  // Diagonal support brace under cantilever boom
  makeStrutBetween(
    'stand_boom_brace',
    [0, L.boomY - 0.54 * S, L.mastZ + L.mastD * 0.35],
    [0, L.boomY - 0.03 * S, L.boomTipZ - 0.26 * S],
    0.034 * S, matFrame, { parent: animGroup, embed: 0.025 * S }
  );

  // Top bolted collar gusset plates
  const topGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, -0.14 * S], [0.16 * S, 0.06 * S], [0.16 * S, -0.05 * S], [-0.08 * S, -0.22 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tg = makeMesh(`stand_top_gusset_${tag}`, topGussetGeo, matPlate);
    tg.position.set(sgn * (L.mastW * 0.5 + 0.010 * S), L.boomY - 0.01 * S, L.mastZ + 0.04 * S);
    animGroup.add(tg);
    for (const [bi, by, bz] of [[1, 0.01, 0.12], [2, -0.14, -0.02]]) {
      const bolt = makeMesh(`stand_bolt_${tag}_${bi}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sgn * (L.mastW * 0.5 + 0.018 * S), L.boomY + by * S, L.mastZ + bz * S);
      animGroup.add(bolt);
    }
  }
  topGussetGeo.dispose();
  boltGeo.dispose();

  // 3. Rear Weight Pegs & Optional Cast-Iron Plates + Asymmetric Side Glove Hook
  const pegLen = 0.24 * S;
  const pegGeo = makeLatheProfile([
    [0, 0], [L.rPeg * 1.35, 0], [L.rPeg * 1.35, 0.025 * S],
    [L.rPeg, 0.028 * S], [L.rPeg, pegLen - 0.012 * S], [L.rPeg * 0.72, pegLen], [0, pegLen]
  ], 12);
  const plateGeo = makeLatheProfile([
    [0, 0], [L.rPlate * 0.24, 0], [L.rPlate * 0.28, 0.008 * S],
    [L.rPlate * 0.78, 0.008 * S], [L.rPlate * 0.84, 0.0], [L.rPlate, 0.004 * S],
    [L.rPlate, 0.036 * S], [L.rPlate * 0.84, 0.040 * S], [L.rPlate * 0.78, 0.032 * S],
    [L.rPlate * 0.28, 0.032 * S], [L.rPlate * 0.24, 0.040 * S], [0, 0.040 * S]
  ], 18);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPeg * 1.55, 0], [L.rPeg * 1.55, 0.028 * S], [0, 0.028 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.baseHalfW - 0.16 * S);
    const pz = L.rearZ;
    const peg = markNamedPart(makeMesh(`stand_weight_peg_${tag}`, pegGeo, matChrome));
    peg.position.set(px, baseBeamY + L.beamT * 0.42, pz);
    animGroup.add(peg);

    if (L.hasWeightPlates) {
      for (let pi = 0; pi < 2; pi++) {
        const plate = makeMesh(`stand_weight_plate_${tag}_${pi + 1}`, plateGeo, matPlate);
        plate.position.set(px, baseBeamY + L.beamT * 0.48 + pi * 0.044 * S, pz);
        animGroup.add(plate);
      }
      const collar = makeMesh(`stand_weight_collar_${tag}`, collarGeo, matChrome);
      collar.position.set(px, baseBeamY + L.beamT * 0.48 + 0.090 * S, pz);
      animGroup.add(collar);
    }
  }
  pegGeo.dispose();
  plateGeo.dispose();
  collarGeo.dispose();

  // Side gear hook on -X side of upright mast (+ hanging boxing gloves when hasWeightPlates is active for hero asymmetry)
  const hookY = 1.44 * S;
  makeStrutBetween(
    'stand_gear_hook',
    [-L.mastW * 0.45, hookY, L.mastZ],
    [-L.mastW * 0.5 - 0.11 * S, hookY + 0.03 * S, L.mastZ],
    0.011 * S, matChrome, { parent: animGroup, embed: 0.012 * S }
  );
  if (L.hasWeightPlates) {
    const gloveGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.095 * S, 0.038 * S, 2, 2.2);
    const cuffGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.072 * S, 0.016 * S, 2, 2.4);
    for (const [gi, gzOff, rotZ] of [[1, 0.055, 0.14], [2, -0.055, -0.10]]) {
      makeStrutBetween(
        `glove_lace_${gi}`,
        [-L.mastW * 0.5 - 0.08 * S, hookY + 0.02 * S, L.mastZ],
        [-L.mastW * 0.5 - 0.10 * S, hookY - 0.14 * S, L.mastZ + gzOff * S],
        0.005 * S, matTrim, { parent: animGroup }
      );
      const cuff = makeMesh(`hanging_glove_cuff_${gi}`, cuffGeo, matTrim);
      cuff.position.set(-L.mastW * 0.5 - 0.10 * S, hookY - 0.16 * S, L.mastZ + gzOff * S);
      cuff.rotation.z = rotZ;
      const glove = markNamedPart(makeMesh(`hanging_glove_${gi}`, gloveGeo, matLeather));
      glove.position.set(-L.mastW * 0.5 - 0.105 * S, hookY - 0.25 * S, L.mastZ + gzOff * S);
      glove.rotation.set(0.08 * gi, 0.25 * gi, rotZ);
      animGroup.add(cuff, glove);
    }
    gloveGeo.dispose();
    cuffGeo.dispose();
  }

  // 4. Digital Force / Round-Timer Console on +X Side of Upright Mast
  const consolePos = [L.mastW * 0.5 + 0.15 * S, 1.48 * S, L.mastZ + 0.06 * S];
  makeStrutBetween(
    'console_mount_arm',
    [L.mastW * 0.4, consolePos[1], L.mastZ],
    [consolePos[0] - 0.04 * S, consolePos[1], consolePos[2] - 0.02 * S],
    0.018 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
  );
  const consoleBody = markNamedPart(makeMesh(
    'gym_timer_console',
    makeRecessedPanel(0.24 * S, 0.145 * S, 0.048 * S, 0.016 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  consoleBody.position.set(consolePos[0], consolePos[1], consolePos[2]);
  consoleBody.rotation.y = -0.18;
  animGroup.add(consoleBody);

  const consoleLedStrip = makeMesh(
    'console_led_strip',
    makeRoundedBox(0.18 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4),
    matLed, false
  );
  consoleLedStrip.position.set(0, 0.062 * S, 0.022 * S);
  consoleBody.add(consoleLedStrip);

  mountSurfaceDecal('console_screen_decal', consoleBody, matScreenDecal, [0.195 * S, 0.098 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: consoleBody
  });

  // 5. Overhead Swivel Hardware & Shock Spring (Stationary on Boom Tip)
  const swivelCollar = makeMesh(
    'boom_swivel_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.032 * S, 0.048 * S, 0.13 * S, 0.010 * S, 2, sm)),
    matPlate
  );
  swivelCollar.position.set(0, L.boomY - L.mastD * 0.5 - 0.014 * S, L.pivotZ);
  animGroup.add(swivelCollar);

  const springGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.015 * S], [0.019 * S, 0.028 * S],
    [0.028 * S, 0.042 * S], [0.019 * S, 0.056 * S], [0.028 * S, 0.070 * S],
    [0.019 * S, 0.084 * S], [0.026 * S, 0.098 * S], [0, 0.098 * S]
  ], 14);
  const shockSpring = markNamedPart(makeMesh('boom_shock_spring', springGeo, matChrome));
  shockSpring.position.set(0, L.pivotY + 0.012 * S, L.pivotZ);
  animGroup.add(shockSpring);
  springGeo.dispose();

  const topShackle = makeMesh('boom_swivel_shackle', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 16), matChrome);
  topShackle.position.set(0, L.pivotY, L.pivotZ);
  animGroup.add(topShackle);

  // 6. Articulated Swinging Heavy Bag Rig (Zeroed Rest Pose)
  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'bag_pendulum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-34, 24], z: [-32, 32] },
    defaultOpenRatio: swingAmount
  }));
  const bagSwingOff = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [-swingAmount * 0.42, 0, swingAmount * 0.14]
  });

  const swivelRing = makeMesh('bag_swivel_ring', new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 16), matChrome);
  swivelRing.rotation.y = Math.PI * 0.5;
  swivelRing.position.set(0, -0.022 * S, 0);
  bagSwingOff.add(swivelRing);

  // Hero Heavy Bag Body (Gravity-Settled Organic Lathe Silhouette)
  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagH;
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.62, bagBotY + 0.012 * S],
    [L.rBag * 0.96, bagBotY + 0.055 * S],
    [L.rBag * 1.045, bagBotY + L.bagH * 0.22],
    [L.rBag * 1.03, bagBotY + L.bagH * 0.46],
    [L.rBag * 0.995, bagBotY + L.bagH * 0.74],
    [L.rBag * 0.955, bagTopY - 0.055 * S],
    [L.rBag * 0.82, bagTopY - 0.016 * S],
    [L.rBag * 0.45, bagTopY - 0.004 * S],
    [0, bagTopY]
  ], 24);
  const bagMesh = markNamedPart(makeMesh('heavy_bag_body', bagGeo, matLeather));
  bagSwingOff.add(bagMesh);
  bagGeo.dispose();

  // Raised Stitched Trim Collars (Stepped +0.008*S Proud of Bag Surface)
  const topBandGeo = makeLatheProfile([
    [L.rBag * 0.93, bagTopY - 0.14 * S],
    [L.rBag * 1.02, bagTopY - 0.135 * S],
    [L.rBag * 1.02, bagTopY - 0.055 * S],
    [L.rBag * 0.91, bagTopY - 0.048 * S]
  ], 24);
  const topBand = markNamedPart(makeMesh('heavy_bag_top_collar', topBandGeo, matTrim));
  bagSwingOff.add(topBand);
  topBandGeo.dispose();

  const botBandGeo = makeLatheProfile([
    [L.rBag * 0.95, bagBotY + 0.045 * S],
    [L.rBag * 1.058, bagBotY + 0.055 * S],
    [L.rBag * 1.072, bagBotY + 0.145 * S],
    [L.rBag * 1.02, bagBotY + 0.155 * S]
  ], 24);
  const botBand = markNamedPart(makeMesh('heavy_bag_bot_collar', botBandGeo, matTrim));
  bagSwingOff.add(botBand);
  botBandGeo.dispose();

  // Front Brand & Target Decal on +Z Face of Heavy Bag
  mountSurfaceDecal('heavy_bag_front_decal', bagMesh, matBagDecal, [0.24 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, L.bagH * 0.05],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagSwingOff
  });

  // 4 Suspension Chains, Stitched Leather Tabs & Forged D-Rings
  const tabGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
  const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 10);
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (let ci = 0; ci < 4; ci++) {
    const ang = (Math.PI * 0.25) + ci * (Math.PI * 0.5);
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const tabR = L.rBag * 0.955;
    const tx = cx * tabR;
    const tz = cz * tabR;

    const tab = makeMesh(`bag_strap_tab_${ci + 1}`, tabGeo, matTrim);
    tab.position.set(tx, bagTopY - 0.058 * S, tz);
    tab.rotation.y = Math.atan2(cx, cz);
    bagSwingOff.add(tab);

    const rivet = makeMesh(`bag_tab_rivet_${ci + 1}`, rivetGeo, matChrome);
    rivet.position.set(cx * (tabR + 0.012 * S), bagTopY - 0.072 * S, cz * (tabR + 0.012 * S));
    bagSwingOff.add(rivet);

    const dRing = makeMesh(`bag_d_ring_${ci + 1}`, dRingGeo, matChrome);
    dRing.position.set(cx * (L.rBag * 0.88), bagTopY + 0.006 * S, cz * (L.rBag * 0.88));
    dRing.rotation.y = Math.atan2(cx, cz);
    bagSwingOff.add(dRing);

    const pTop = [cx * 0.022 * S, -0.026 * S, cz * 0.022 * S];
    const pBot = [cx * (L.rBag * 0.86), bagTopY + 0.010 * S, cz * (L.rBag * 0.86)];
    makeStrutBetween(`bag_chain_${ci + 1}`, pTop, pBot, L.rChain, matChrome, { parent: bagSwingOff, embed: 0.008 * S });

    for (const frac of [0.34, 0.66]) {
      const link = makeMesh(`bag_chain_link_${ci + 1}_${frac < 0.5 ? 'a' : 'b'}`, linkGeo, matChrome);
      link.position.set(
        pTop[0] + (pBot[0] - pTop[0]) * frac,
        pTop[1] + (pBot[1] - pTop[1]) * frac,
        pTop[2] + (pBot[2] - pTop[2]) * frac
      );
      link.rotation.y = Math.atan2(cx, cz) + (frac < 0.5 ? 0 : Math.PI * 0.5);
      bagSwingOff.add(link);
    }
  }
  tabGeo.dispose();
  dRingGeo.dispose();
  linkGeo.dispose();
  rivetGeo.dispose();

  // Bottom Tie-Down Anchor Ring
  const botRing = makeMesh('heavy_bag_bottom_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14), matChrome);
  botRing.position.set(0, bagBotY - 0.018 * S, 0);
  bagSwingOff.add(botRing);

  // 7. Sockets & Analytical Colliders
  addSocket('bag_strike_target', bagSwingOff, [0, bagBotY + L.bagH * 0.54, L.rBag * 1.05], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('weight_peg_l', animGroup, [L.baseHalfW - 0.16 * S, baseBeamY + L.beamT * 0.5 + 0.12 * S, L.rearZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('weight_peg_r', animGroup, [-(L.baseHalfW - 0.16 * S), baseBeamY + L.beamT * 0.5 + 0.12 * S, L.rearZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.boomY + L.mastD * 0.5 + 0.008 * S, L.pivotZ - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, baseBeamY, (L.frontZ + L.rearZ) * 0.5],
    halfExtents: [L.baseHalfW + 0.04 * S, (L.footH + L.beamT) * 0.55, (L.frontZ - L.rearZ) * 0.5 + 0.08 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_upright_frame',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boomY * 0.52, L.mastZ],
    halfExtents: [L.mastW * 0.8, L.boomY * 0.52, L.mastD * 0.8],
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_heavy_bag',
    type: 'capsule',
    parentNode: bagSwingOff,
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