// Asset: hanging_leather_sandbag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Heavy tubular-steel boxing stand with articulated leather punching sandbag, 4-chain swivel, LED round timer, and rear counterweight plates.

export const meta = {
  id: 'hanging_leather_sandbag',
  name: 'Hanging Leather Sandbag',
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
  affordances: ['placeable_floor', 'swinging_pendulum', 'training_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'sandbag', 'punching_bag', 'leather', 'training'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front strike-zone anchor on the leather sandbag for impact VFX or target tags',
    slot_1: 'Rear mast gear hook for hanging boxing gloves, towels, or jump ropes',
    top_stack: 'Top cap of the steel mast for gym beacons or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_oxblood',
      options: ['vintage_oxblood', 'championship_tan', 'midnight_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.32,
      step: 0.04
    },
    hasCounterweightPlates: {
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
      step: 0.2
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
      label: 'Vintage Oxblood Heavy Bag',
      values: { colorway: 'vintage_oxblood', accentColor: '', bagHeight: 1.12, hasCounterweightPlates: true, swingAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Speed Sandbag',
      values: { colorway: 'championship_tan', accentColor: '', bagHeight: 0.88, hasCounterweightPlates: false, swingAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Muay Thai Heavy Rig',
      values: { colorway: 'midnight_iron', accentColor: '', bagHeight: 1.32, hasCounterweightPlates: true, swingAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late-Night Gym Session',
      values: { colorway: 'midnight_iron', accentColor: '#00E5FF', bagHeight: 1.16, hasCounterweightPlates: true, swingAmount: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Tan Ring Trainer',
      values: { colorway: 'championship_tan', accentColor: '#FF9E2C', bagHeight: 1.00, hasCounterweightPlates: false, swingAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'boxing_gloves_rack',
    'adjustable_weight_bench',
    'steel_dumbbell_stand',
    'gym_rubber_floor_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_oxblood', 'championship_tan', 'midnight_iron'], 'vintage_oxblood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.88, 1.32, 1.12);
  const hasCounterweightPlates = options.hasCounterweightPlates !== undefined ? Boolean(options.hasCounterweightPlates) : true;
  const swingAmount = clamp(options.swingAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasCounterweightPlates, swingAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vintage_oxblood:  { leather: '#6E2623', trim: '#461A18', steel: '#2E343D', chrome: '#C2CCD6', brass: '#D4A24C', rubber: '#22262C', glow: '#FF9E2C' },
    championship_tan: { leather: '#9E6234', trim: '#633B1E', steel: '#363E4A', chrome: '#C8D2DC', brass: '#DEB052', rubber: '#252930', glow: '#FF5252' },
    midnight_iron:    { leather: '#2B3038', trim: '#A82E38', steel: '#1F242C', chrome: '#B8C4D0', brass: '#CFA049', rubber: '#181B20', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_oxblood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standH = 2.26 * S;
  const mastZ = -0.66 * S;
  const mastW = 0.095 * S;
  const boomZ = 0.06 * S;
  const pivotY = standH - 0.16 * S;
  const chainLen = 0.34 * S;
  const bagH = bagHeight * S;
  const rBag = 0.185 * S;
  const bagTopLocalY = -chainLen;
  const bagBotLocalY = bagTopLocalY - bagH;
  const bagCenterYLocal = (bagTopLocalY + bagBotLocalY) * 0.5;
  const baseBeamY = 0.056 * S;
  const footH = 0.032 * S;
  const rPlate = 0.175 * S;

  const L = strictLayout({
    S, standH, mastZ, mastW, boomZ, pivotY, chainLen, bagH, rBag,
    bagTopLocalY, bagBotLocalY, bagCenterYLocal, baseBeamY, footH, rPlate,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matLeather = makeMat('mat_bag_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microKind: 'leather', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bag_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microKind: 'leather', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_chain_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
    color: '#A9D6EC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_timer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_oxblood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
    if (matByName.mat_bag_trim) matByName.mat_bag_trim.color.set(p.trim);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_chain_chrome) matByName.mat_chain_chrome.color.set(p.chrome);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_timer_glow) {
      matByName.mat_timer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_timer_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_timer_glow, gHex, 1.45);
    }
  });

  // ---- Primary Structural Frame: Floor Base, Upright Mast, Boom & Braces ----
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, L.standH - L.baseBeamY, L.mastW, 0.014 * S, 2, L.smoothness));
  const mastMesh = markNamedPart(makeMesh('stand_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.baseBeamY + (L.standH - L.baseBeamY) * 0.5, L.mastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const mastCap = makeMesh('stand_mast_cap', makeRoundedBox(L.mastW + 0.016 * S, 0.024 * S, L.mastW + 0.016 * S, 0.008 * S, 1, 2.5), matRubber);
  mastCap.position.set(0, L.standH + 0.008 * S, L.mastZ);
  animGroup.add(mastCap);

  const boomLen = (L.boomZ - L.mastZ) + 0.14 * S;
  const boomGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW * 0.88, 0.088 * S, boomLen, 0.012 * S, 2, L.smoothness));
  const boomMesh = markNamedPart(makeMesh('stand_boom_arm', boomGeo, matSteel));
  boomMesh.position.set(0, L.standH - 0.056 * S, (L.mastZ + L.boomZ) * 0.5 + 0.03 * S);
  animGroup.add(boomMesh);
  boomGeo.dispose();

  const boomCap = makeMesh('stand_boom_endcap', makeRoundedBox(L.mastW * 0.94, 0.094 * S, 0.022 * S, 0.006 * S, 1, 2.5), matRubber);
  boomCap.position.set(0, L.standH - 0.056 * S, L.boomZ + 0.105 * S);
  animGroup.add(boomCap);

  // Heavy welded knee gusset under boom-mast junction
  const gussetPts = [
    [0, 0],
    [0.34 * S, 0],
    [0.34 * S, -0.04 * S],
    [0.04 * S, -0.34 * S],
    [0, -0.34 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const gussetMesh = markNamedPart(makeMesh('stand_boom_gusset', gussetGeo, matSteel));
  gussetMesh.position.set(0, L.standH - 0.092 * S, L.mastZ + L.mastW * 0.42);
  animGroup.add(gussetMesh);
  gussetGeo.dispose();

  // Floor base spine + rear crossbar + twin splayed forward outrigger legs
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.066 * S, 0.78 * S, 0.010 * S, 2, L.smoothness));
  const spineMesh = markNamedPart(makeMesh('stand_base_spine', spineGeo, matSteel));
  spineMesh.position.set(0, L.baseBeamY, L.mastZ + 0.34 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.066 * S, 0.082 * S, 0.010 * S, 2, L.smoothness));
  const rearBar = markNamedPart(makeMesh('stand_rear_crossbar', rearBarGeo, matSteel));
  rearBar.position.set(0, L.baseBeamY, L.mastZ - 0.02 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  const footPadGeo = makeRoundedBox(0.135 * S, L.footH, 0.135 * S, 0.010 * S, 1, 2.5);
  const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.018 * S, 0.112 * S, 0.004 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const frontFootX = sgn * 0.56 * S;
    const frontFootZ = 0.40 * S;
    const rearFootX = sgn * 0.45 * S;
    const rearFootZ = L.mastZ - 0.02 * S;

    // Outrigger angled floor leg from mast junction to front foot
    makeStrutBetween(`stand_outrigger_${tag}`, [sgn * 0.04 * S, L.baseBeamY, L.mastZ + 0.06 * S], [frontFootX, L.baseBeamY, frontFootZ], 0.036 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });
    // Side diagonal buttress strut from mast down to outrigger leg
    makeStrutBetween(`stand_side_brace_${tag}`, [sgn * 0.035 * S, 0.72 * S, L.mastZ], [sgn * 0.34 * S, L.baseBeamY + 0.01 * S, L.mastZ + 0.54 * S], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });

    const fPad = makeMesh(`stand_foot_front_${tag}`, footPadGeo, matRubber);
    fPad.position.set(frontFootX, L.footH * 0.5, frontFootZ);
    const fPlate = makeMesh(`stand_foot_plate_front_${tag}`, footPlateGeo, matSteel);
    fPlate.position.set(frontFootX, L.footH + 0.008 * S, frontFootZ);

    const rPad = makeMesh(`stand_foot_rear_${tag}`, footPadGeo, matRubber);
    rPad.position.set(rearFootX, L.footH * 0.5, rearFootZ);
    const rPlate = makeMesh(`stand_foot_plate_rear_${tag}`, footPlateGeo, matSteel);
    rPlate.position.set(rearFootX, L.footH + 0.008 * S, rearFootZ);

    animGroup.add(fPad, fPlate, rPad, rPlate);

    // Chunky 1.5x gusset bolts on upper boom junction
    for (const [bi, by, bz] of [[1, L.standH - 0.14 * S, L.mastZ + 0.08 * S], [2, L.standH - 0.24 * S, L.mastZ + 0.08 * S], [3, L.standH - 0.13 * S, L.mastZ + 0.24 * S]]) {
      const bolt = makeMesh(`stand_gusset_bolt_${tag}_${bi}`, boltGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sgn * 0.020 * S, by, bz);
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  footPlateGeo.dispose();
  boltGeo.dispose();

  // Front center brace strut from mast to base spine
  makeStrutBetween('stand_center_brace', [0, 0.88 * S, L.mastZ + 0.03 * S], [0, L.baseBeamY + 0.015 * S, L.mastZ + 0.64 * S], 0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S, radialSeg: 10 });

  // Rear mast gear hook (back_34 detail + slot_1 socket host)
  const hookBracket = makeMesh('stand_rear_hook_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matChrome);
  hookBracket.position.set(0, 1.66 * S, L.mastZ - L.mastW * 0.5 - 0.008 * S);
  animGroup.add(hookBracket);
  makeStrutBetween('stand_rear_hook_stem', [0, 1.65 * S, L.mastZ - L.mastW * 0.5 - 0.01 * S], [0, 1.64 * S, L.mastZ - L.mastW * 0.5 - 0.085 * S], 0.011 * S, matChrome, { parent: animGroup });
  makeStrutBetween('stand_rear_hook_tip', [0, 1.64 * S, L.mastZ - L.mastW * 0.5 - 0.085 * S], [0, 1.70 * S, L.mastZ - L.mastW * 0.5 - 0.105 * S], 0.010 * S, matBrass, { parent: animGroup });

  // ---- Boxing Round Timer Console on Front of Mast ----
  const timerY = 1.50 * S;
  const timerZ = L.mastZ + L.mastW * 0.5 + 0.026 * S;
  const timerW = 0.21 * S;
  const timerH = 0.135 * S;
  const timerD = 0.056 * S;
  const timerBody = markNamedPart(makeMesh('stand_timer_housing', makeRecessedPanel(timerW, timerH, timerD, 0.018 * S, 0.016 * S, 0.006 * S, { face: '+z' }), matSteel));
  timerBody.position.set(0, timerY, timerZ);
  animGroup.add(timerBody);

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F141A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4654';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RD 03', 32, 74, w * 0.42);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('WORK', w - 32, 74, w * 0.36);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 118px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('02:45', w * 0.5, 206, w - 64);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.26, metalness: 0.05,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('stand_timer_screen', timerBody, matTimerDecal, [timerW - 0.040 * S, timerH - 0.040 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const timerGlass = makeMesh('stand_timer_glass', makeRoundedBox(timerW - 0.036 * S, timerH - 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.5), matGlass, false);
  timerGlass.position.set(0, timerY, timerZ + timerD * 0.5 - 0.004 * S);
  const timerLedBar = makeMesh('stand_timer_led_bar', makeRoundedBox(timerW * 0.56, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
  timerLedBar.position.set(0, timerY + timerH * 0.5 + 0.006 * S, timerZ + 0.006 * S);
  animGroup.add(timerGlass, timerLedBar);

  // ---- Structure Knob: Rear Counterweight Plates on Stabilizer Bar ----
  if (hasCounterweightPlates) {
    const plateGeo = makeLatheProfile([
      [0.026 * S, 0],
      [L.rPlate - 0.018 * S, 0],
      [L.rPlate, 0.008 * S],
      [L.rPlate, 0.036 * S],
      [L.rPlate - 0.018 * S, 0.044 * S],
      [0.026 * S, 0.044 * S],
      [0.026 * S, 0]
    ], 18);
    const rimGeo = makeLatheProfile([
      [L.rPlate - 0.012 * S, 0.004 * S],
      [L.rPlate + 0.008 * S, 0.010 * S],
      [L.rPlate + 0.008 * S, 0.034 * S],
      [L.rPlate - 0.012 * S, 0.040 * S]
    ], 18);
    const collarGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.042 * S, 0.010 * S], [0.042 * S, 0.034 * S], [0.034 * S, 0.042 * S], [0, 0.042 * S]
    ], 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pegX = sgn * 0.30 * S;
      const pegZ = L.mastZ - 0.02 * S;
      const pegH = 0.24 * S;

      makeStrutBetween(`stand_weight_peg_${tag}`, [pegX, L.baseBeamY + 0.02 * S, pegZ], [pegX, L.baseBeamY + pegH, pegZ], 0.022 * S, matChrome, { parent: animGroup, embed: 0.015 * S, radialSeg: 10 });

      for (const [pi, py] of [[1, L.baseBeamY + 0.038 * S], [2, L.baseBeamY + 0.090 * S]]) {
        const plate = markNamedPart(makeMesh(`stand_weight_plate_${tag}_${pi}`, plateGeo, matSteel));
        plate.position.set(pegX, py, pegZ);
        const rim = makeMesh(`stand_weight_rim_${tag}_${pi}`, rimGeo, matRubber);
        rim.position.set(pegX, py, pegZ);
        animGroup.add(plate, rim);
      }

      const collar = makeMesh(`stand_weight_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(pegX, L.baseBeamY + 0.142 * S, pegZ);
      animGroup.add(collar);
    }
    plateGeo.dispose();
    rimGeo.dispose();
    collarGeo.dispose();
  }

  // ---- Overhead Swivel Bracket & Zeroed Pendulum Hinge Pivot ----
  const hangerPlate = markNamedPart(makeMesh('stand_hanger_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.12 * S, 0.008 * S, 1, 2.5)), matChrome));
  hangerPlate.position.set(0, L.standH - 0.105 * S, L.boomZ);
  const eyeStem = makeMesh('stand_swivel_stem', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.055 * S, 10), matChrome);
  eyeStem.position.set(0, L.standH - 0.135 * S, L.boomZ);
  animGroup.add(hangerPlate, eyeStem);

  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.pivotY, L.boomZ], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-34, 34], z: [-26, 26] },
    defaultOpenRatio: swingAmount
  }));
  const bagSwingOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [swingAmount * 0.42, 0, swingAmount * 0.14]
  });

  // Heavy forged swivel ring
  const topRing = makeMesh('bag_swivel_ring', new THREE.TorusGeometry(0.034 * S, 0.010 * S, 8, 16), matChrome);
  topRing.position.set(0, -0.022 * S, 0);
  bagSwingOffset.add(topRing);

  // ---- 4-Chain Suspension Harness & Brass D-Rings ----
  const rChainAttach = L.rBag * 0.84;
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12);
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const chainBeadGeo = new THREE.TorusGeometry(0.012 * S, 0.0045 * S, 6, 10);

  for (const [ci, angDeg] of [[1, 45], [2, 135], [3, -135], [4, -45]]) {
    const rad = (angDeg * Math.PI) / 180;
    const ax = Math.sin(rad) * rChainAttach;
    const az = Math.cos(rad) * rChainAttach;
    const topAnchor = [Math.sin(rad) * 0.022 * S, -0.032 * S, Math.cos(rad) * 0.022 * S];
    const botAnchor = [ax, L.bagTopLocalY + 0.012 * S, az];

    makeStrutBetween(`bag_chain_core_${ci}`, topAnchor, botAnchor, 0.007 * S, matChrome, { parent: bagSwingOffset, embed: 0.008 * S, radialSeg: 8 });

    // Sculpted chain link rings along each harness leg
    for (const u of [0.24, 0.50, 0.76]) {
      const link = makeMesh(`bag_chain_link_${ci}_${Math.round(u * 10)}`, chainBeadGeo, matChrome);
      link.position.set(
        topAnchor[0] + (botAnchor[0] - topAnchor[0]) * u,
        topAnchor[1] + (botAnchor[1] - topAnchor[1]) * u,
        topAnchor[2] + (botAnchor[2] - topAnchor[2]) * u
      );
      link.rotation.set(0.25, rad + (u === 0.50 ? Math.PI * 0.5 : 0), 0.15);
      bagSwingOffset.add(link);
    }

    const dRing = makeMesh(`bag_dring_${ci}`, dRingGeo, matBrass);
    dRing.position.set(ax, L.bagTopLocalY + 0.006 * S, az);
    dRing.rotation.y = rad;

    const strapTab = makeMesh(`bag_strap_tab_${ci}`, tabGeo, matTrim);
    strapTab.position.set(Math.sin(rad) * (L.rBag * 0.94), L.bagTopLocalY - 0.042 * S, Math.cos(rad) * (L.rBag * 0.94));
    strapTab.rotation.y = rad;

    bagSwingOffset.add(dRing, strapTab);
  }
  dRingGeo.dispose();
  tabGeo.dispose();
  chainBeadGeo.dispose();

  // ---- Hero Sculpted Leather Sandbag Body (Gravity-Settled Organic Lathe) ----
  const bagProfile = [
    [0, L.bagBotLocalY],
    [L.rBag * 0.52, L.bagBotLocalY + 0.012 * S],
    [L.rBag * 0.88, L.bagBotLocalY + 0.045 * S],
    [L.rBag * 1.03, L.bagBotLocalY + L.bagH * 0.16],
    [L.rBag * 1.05, L.bagBotLocalY + L.bagH * 0.34],
    [L.rBag * 1.00, L.bagBotLocalY + L.bagH * 0.58],
    [L.rBag * 0.96, L.bagBotLocalY + L.bagH * 0.84],
    [L.rBag * 0.88, L.bagTopLocalY - 0.032 * S],
    [L.rBag * 0.54, L.bagTopLocalY - 0.008 * S],
    [0, L.bagTopLocalY]
  ];
  const bagGeo = makeLatheProfile(bagProfile, 24);
  const bagMesh = markNamedPart(makeMesh('sandbag_leather_body', bagGeo, matLeather));
  bagSwingOffset.add(bagMesh);
  bagGeo.dispose();

  // Stitched top & bottom reinforcement collars (stepped >= 8mm proud to prevent Z-fighting)
  const topCollarGeo = makeLatheProfile([
    [L.rBag * 0.92, L.bagTopLocalY - 0.135 * S],
    [L.rBag * 1.00, L.bagTopLocalY - 0.125 * S],
    [L.rBag * 1.00, L.bagTopLocalY - 0.052 * S],
    [L.rBag * 0.92, L.bagTopLocalY - 0.042 * S]
  ], 24);
  const topCollar = markNamedPart(makeMesh('sandbag_top_collar', topCollarGeo, matTrim));

  const botCollarGeo = makeLatheProfile([
    [L.rBag * 0.96, L.bagBotLocalY + 0.055 * S],
    [L.rBag * 1.06, L.bagBotLocalY + 0.068 * S],
    [L.rBag * 1.06, L.bagBotLocalY + 0.135 * S],
    [L.rBag * 0.98, L.bagBotLocalY + 0.148 * S]
  ], 24);
  const botCollar = markNamedPart(makeMesh('sandbag_bottom_collar', botCollarGeo, matTrim));

  // Center strike-zone leather cinch belt
  const beltY = L.bagCenterYLocal - 0.04 * S;
  const beltGeo = makeLatheProfile([
    [L.rBag * 0.98, beltY - 0.065 * S],
    [L.rBag * 1.065, beltY - 0.055 * S],
    [L.rBag * 1.065, beltY + 0.055 * S],
    [L.rBag * 0.98, beltY + 0.065 * S]
  ], 24);
  const beltMesh = markNamedPart(makeMesh('sandbag_strike_belt', beltGeo, matTrim));
  bagSwingOffset.add(topCollar, botCollar, beltMesh);
  topCollarGeo.dispose();
  botCollarGeo.dispose();
  beltGeo.dispose();

  // Chunky 1.5x brass rivets around top collar + front brass belt buckle
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let ri = 0; ri < 8; ri++) {
    const a = (ri * Math.PI * 2) / 8;
    const rv = makeMesh(`sandbag_collar_rivet_${ri + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.sin(a) * (L.rBag * 1.005), L.bagTopLocalY - 0.088 * S, Math.cos(a) * (L.rBag * 1.005));
    bagSwingOffset.add(rv);
  }
  rivetGeo.dispose();

  const buckleFrame = makeMesh('sandbag_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matBrass);
  buckleFrame.position.set(0, beltY, L.rBag * 1.065);
  bagSwingOffset.add(buckleFrame);

  // Side & rear vertical leather seam welts (adds tactile 360-deg silhouette detail)
  const seamGeo = makeRoundedBox(0.018 * S, L.bagH * 0.72, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const [si, sx, sz] of [[1, L.rBag * 0.99, 0], [2, -L.rBag * 0.99, 0], [3, 0, -L.rBag * 0.99]]) {
    const seam = makeMesh(`sandbag_seam_welt_${si}`, seamGeo, matTrim);
    seam.position.set(sx, L.bagCenterYLocal, sz);
    bagSwingOffset.add(seam);
  }
  seamGeo.dispose();

  // Bottom leather anchor loop & steel D-ring
  const botLoop = makeMesh('sandbag_bottom_loop', makeRoundedBox(0.048 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.4), matTrim);
  botLoop.position.set(0, L.bagBotLocalY - 0.012 * S, 0);
  const botRing = makeMesh('sandbag_bottom_dring', new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 12), matChrome);
  botRing.position.set(0, L.bagBotLocalY - 0.036 * S, 0);
  bagSwingOffset.add(botLoop, botRing);

  // Circular Boxing Gym Crest Decal on Upper Front Strike Zone
  const matCrestDecal = makeCanvasDecal('mat_bag_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#261914';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IRON', cx, cy - 10, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('GYM 100LB', cx, cy + 36, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.58, metalness: 0.12 });

  mountSurfaceDecal('sandbag_front_crest', bagMesh, matCrestDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.bagH * 0.16],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bagSwingOffset
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', bagSwingOffset, [0, L.bagCenterYLocal + 0.08 * S, L.rBag + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 1.66 * S, L.mastZ - L.mastW * 0.5 - 0.105 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.standH + 0.02 * S, L.mastZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([mastMesh, boomMesh, spineMesh, rearBar], {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bagMesh, {
    name: 'col_sandbag_body',
    type: 'capsule',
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