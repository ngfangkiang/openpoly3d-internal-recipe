// Asset: canvas_punching_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Heavy vintage canvas punching bag on a gusseted Y-frame steel stand with swinging chain rig,
// optional cast-iron counterweight plates, rear glove rack, and localized interval-timer LED.

export const meta = {
  id: 'canvas_punching_bag',
  name: 'Canvas Punching Bag',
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
  affordances: ['placeable_floor', 'swinging_heavy_bag', 'gym_training_station', 'customizable_colorway'],
  sceneTags: ['gym', 'boxing', 'punching_bag', 'canvas', 'fitness', 'training', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front strike zone on the swinging canvas bag for impact VFX or hit markers',
    top_stack: 'Top cap of the upright steel mast for mounting overhead gym beacons or signage',
    slot_1: 'Rear mast accessory hook for hanging boxing gloves, towels, or jump ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_canvas',
      options: ['vintage_canvas', 'crimson_ring', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasWeightPlates: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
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
      label: 'Vintage Canvas Heavy Bag',
      values: { colorway: 'vintage_canvas', accentColor: '', bagHeight: 1.10, hasWeightPlates: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unweighted Trainer',
      values: { colorway: 'tactical_olive', accentColor: '', bagHeight: 0.85, hasWeightPlates: false, swingAngle: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Pro Heavyweight Ring Stand',
      values: { colorway: 'crimson_ring', accentColor: '', bagHeight: 1.35, hasWeightPlates: true, swingAngle: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gym Session',
      values: { colorway: 'vintage_canvas', accentColor: '#00E5FF', bagHeight: 1.15, hasWeightPlates: true, swingAngle: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Frame Speed Bag',
      values: { colorway: 'crimson_ring', accentColor: '#FF9E2C', bagHeight: 1.00, hasWeightPlates: false, swingAngle: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boxing_ring_corner_post',
    'dumbbell_storage_rack',
    'wooden_gym_bench',
    'wall_mounted_speed_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_canvas', 'crimson_ring', 'tactical_olive'], 'vintage_canvas');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.85, 1.35, 1.10);
  const hasWeightPlates = options.hasWeightPlates !== undefined ? Boolean(options.hasWeightPlates) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasWeightPlates, swingAngle, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vintage_canvas: {
      canvas: '#C8B08A',
      leather: '#5C3820',
      steel: '#323842',
      hardware: '#D4A24C',
      rubber: '#252930',
      iron: '#3E444E',
      glove: '#B8333E',
      led: '#FF9E2C'
    },
    crimson_ring: {
      canvas: '#9E2B36',
      leather: '#3B2318',
      steel: '#262B33',
      hardware: '#C2CDD8',
      rubber: '#1E2228',
      iron: '#353B45',
      glove: '#E6B84C',
      led: '#FF3B6B'
    },
    tactical_olive: {
      canvas: '#636D54',
      leather: '#6B4426',
      steel: '#2C323B',
      hardware: '#C49A48',
      rubber: '#23272D',
      iron: '#3B414B',
      glove: '#C93B4B',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_canvas;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const padH = 0.036 * S;
  const beamH = 0.072 * S;
  const beamW = 0.078 * S;
  const baseBeamY = padH + beamH * 0.5 - 0.008 * S;
  const rearMastZ = -0.52 * S;
  const legFrontX = 0.54 * S;
  const legFrontZ = 0.42 * S;
  const legRearZ = -0.86 * S;
  const mastW = 0.095 * S;
  const mastD = 0.095 * S;
  const bagH = bagHeight * S;
  const rBag = 0.195 * S;
  const chainDrop = 0.34 * S;
  const bagClearFloor = 0.56 * S;
  const pivotY = bagClearFloor + bagH + chainDrop;
  const armH = 0.082 * S;
  const standTopY = pivotY + 0.052 * S + armH * 0.5;
  const rearRackY = standTopY * 0.62;
  const rPeg = 0.018 * S;
  const pegH = 0.22 * S;
  const rPlate = 0.155 * S;
  const plateH = 0.034 * S;

  const L = strictLayout({
    S, padH, beamH, beamW, baseBeamY, rearMastZ, legFrontX, legFrontZ, legRearZ,
    mastW, mastD, bagH, rBag, chainDrop, bagClearFloor, pivotY, armH, standTopY,
    rearRackY, rPeg, pegH, rPlate, plateH, hasWeightPlates
  });

  const matCanvas = makeMat('mat_bag_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_bag_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_stand_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matIron = makeMat('mat_iron_plate', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82, weathering: 'subtle'
  });
  const matGlove = makeMat('mat_glove_leather', 'cloth_accent', {
    color: pal.glove, roughness: 0.46, metalness: 0.04, microKind: 'leather'
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_canvas;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bag_canvas) matByName.mat_bag_canvas.color.set(p.canvas);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
    if (matByName.mat_stand_steel) matByName.mat_stand_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
    if (matByName.mat_iron_plate) matByName.mat_iron_plate.color.set(p.iron);
    if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.glove);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(gHex);
      setDayEmissive(matByName.mat_led_accent, gHex, 0.20);
      setNightEmissive(matByName.mat_led_accent, gHex, 1.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.55;

  // --- Primary Base Y-Frame & Rubber Foot Pads ---
  const hubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.beamH + 0.024 * S, 0.24 * S, 0.016 * S, 2, smooth));
  const hubMesh = markNamedPart(makeMesh('stand_base_hub', hubGeo, matSteel));
  hubMesh.position.set(0, L.baseBeamY + 0.006 * S, L.rearMastZ);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubFootGeo = makeRoundedBox(0.26 * S, L.padH, 0.26 * S, 0.010 * S, 2, 2.4);
  const hubFoot = makeMesh('stand_hub_rubber_pad', hubFootGeo, matRubber);
  hubFoot.position.set(0, L.padH * 0.5, L.rearMastZ);
  animGroup.add(hubFoot);
  hubFootGeo.dispose();

  const legEnds = [
    { tag: 'fl', x: L.legFrontX, z: L.legFrontZ },
    { tag: 'fr', x: -L.legFrontX, z: L.legFrontZ },
    { tag: 'rear', x: 0, z: L.legRearZ }
  ];

  const padGeo = makeRoundedBox(0.16 * S, L.padH, 0.16 * S, 0.012 * S, 2, 2.4);
  const pegGeo = makeLatheProfile([
    [0, 0], [L.rPeg * 1.45, 0], [L.rPeg * 1.45, 0.018 * S],
    [L.rPeg, 0.022 * S], [L.rPeg, L.pegH - 0.012 * S],
    [L.rPeg * 0.72, L.pegH], [0, L.pegH]
  ], 12);
  const plateGeo = makeLatheProfile([
    [0, 0], [L.rPlate, 0], [L.rPlate, L.plateH],
    [L.rPlate * 0.86, L.plateH], [L.rPlate * 0.82, L.plateH * 0.72],
    [L.rPeg * 1.65, L.plateH * 0.72], [L.rPeg * 1.55, L.plateH],
    [0, L.plateH]
  ], 16);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPeg * 1.65, 0], [L.rPeg * 1.65, 0.024 * S],
    [L.rPeg * 1.45, 0.032 * S], [0, 0.032 * S]
  ], 12);

  for (const leg of legEnds) {
    const pad = markNamedPart(makeMesh(`stand_foot_pad_${leg.tag}`, padGeo, matRubber));
    pad.position.set(leg.x, L.padH * 0.5, leg.z);
    animGroup.add(pad);

    makeStrutBetween(
      `stand_base_beam_${leg.tag}`,
      [0, L.baseBeamY, L.rearMastZ],
      [leg.x, L.baseBeamY, leg.z],
      [L.beamW * 0.52, L.beamW * 0.48],
      matSteel,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );

    const pegBaseY = L.baseBeamY + L.beamH * 0.42;
    const peg = makeMesh(`stand_weight_peg_${leg.tag}`, pegGeo, matHardware);
    peg.position.set(leg.x, pegBaseY, leg.z);
    animGroup.add(peg);

    if (L.hasWeightPlates) {
      const p1 = markNamedPart(makeMesh(`weight_plate_${leg.tag}_1`, plateGeo, matIron));
      p1.position.set(leg.x, pegBaseY + 0.018 * S, leg.z);
      const p2 = makeMesh(`weight_plate_${leg.tag}_2`, plateGeo, matIron);
      p2.scale.set(0.92, 1.0, 0.92);
      p2.position.set(leg.x, pegBaseY + 0.018 * S + L.plateH + 0.004 * S, leg.z);
      const col = makeMesh(`weight_collar_${leg.tag}`, collarGeo, matHardware);
      col.position.set(leg.x, pegBaseY + 0.018 * S + L.plateH * 2 + 0.008 * S, leg.z);
      animGroup.add(p1, p2, col);
    }
  }
  padGeo.dispose();
  pegGeo.dispose();
  plateGeo.dispose();
  collarGeo.dispose();

  // Cross-brace tying front stabilizer legs near rear hub for structural rigidity
  makeStrutBetween(
    'stand_front_crossbrace',
    [L.legFrontX * 0.42, L.baseBeamY, L.rearMastZ + (L.legFrontZ - L.rearMastZ) * 0.42],
    [-L.legFrontX * 0.42, L.baseBeamY, L.rearMastZ + (L.legFrontZ - L.rearMastZ) * 0.42],
    0.024 * S,
    matSteel,
    { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
  );

  // --- Upright Steel Mast, Gussets & Top Cantilever Arm ---
  const mastH = L.standTopY - L.baseBeamY;
  const mastGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.014 * S, 2, smooth));
  const mastMesh = markNamedPart(makeMesh('stand_upright_mast', mastGeo, matSteel));
  mastMesh.position.set(0, L.baseBeamY + mastH * 0.5, L.rearMastZ);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const mastCapGeo = makeRoundedBox(L.mastW + 0.016 * S, 0.028 * S, L.mastD + 0.016 * S, 0.008 * S, 2, 2.4);
  const mastCap = makeMesh('stand_mast_cap', mastCapGeo, matRubber);
  mastCap.position.set(0, L.standTopY + L.armH * 0.5 + 0.010 * S, L.rearMastZ);
  animGroup.add(mastCap);
  mastCapGeo.dispose();

  // Rear lower triangular gusset bracing upright mast to rear stabilizer beam
  const rearGussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.24 * S, 0], [0, 0.30 * S]],
    0.022 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearGusset = makeMesh('stand_rear_gusset', rearGussetGeo, matSteel);
  rearGusset.rotation.y = Math.PI;
  rearGusset.position.set(0, L.baseBeamY + L.beamH * 0.35, L.rearMastZ - L.mastD * 0.42);
  animGroup.add(rearGusset);
  rearGussetGeo.dispose();

  // Top cantilever arm extending forward over Z = 0
  const armLen = Math.abs(L.rearMastZ) + 0.14 * S;
  const armCenterZ = L.rearMastZ + armLen * 0.5 - L.mastD * 0.35;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mastW * 0.92, L.armH, armLen, 0.014 * S, 2, smooth));
  const armMesh = markNamedPart(makeMesh('stand_cantilever_arm', armGeo, matSteel));
  armMesh.position.set(0, L.standTopY, armCenterZ);
  animGroup.add(armMesh);
  armGeo.dispose();

  const armEndCapGeo = makeRoundedBox(L.mastW * 0.96, L.armH + 0.010 * S, 0.026 * S, 0.008 * S, 2, 2.4);
  const armEndCap = makeMesh('stand_arm_endcap', armEndCapGeo, matRubber);
  armEndCap.position.set(0, L.standTopY, armCenterZ + armLen * 0.5 + 0.006 * S);
  animGroup.add(armEndCap);
  armEndCapGeo.dispose();

  // Diagonal knee brace & bolted gusset plates under cantilever arm
  makeStrutBetween(
    'stand_cantilever_brace',
    [0, L.standTopY - 0.44 * S, L.rearMastZ + 0.02 * S],
    [0, L.standTopY - 0.02 * S, -0.14 * S],
    0.026 * S,
    matSteel,
    { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
  );

  const gussetBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.115 * S, 6);
  gussetBoltGeo.rotateZ(Math.PI / 2);
  for (const [bIdx, by, bz] of [
    [1, L.standTopY - 0.02 * S, L.rearMastZ],
    [2, L.standTopY - 0.44 * S, L.rearMastZ],
    [3, L.baseBeamY + 0.06 * S, L.rearMastZ]
  ]) {
    const bolt = makeMesh(`stand_mast_bolt_${bIdx}`, gussetBoltGeo, matHardware);
    bolt.position.set(0, by, bz);
    animGroup.add(bolt);
  }
  gussetBoltGeo.dispose();

  // --- Front Mast Digital Interval Timer Module (Localized Night Emissive) ---
  const timerBoxGeo = makeRecessedPanel(0.11 * S, 0.18 * S, 0.044 * S, 0.014 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const timerBox = markNamedPart(makeMesh('mast_timer_housing', timerBoxGeo, matSteel));
  timerBox.position.set(0, L.rearRackY + 0.18 * S, L.rearMastZ + L.mastD * 0.5 + 0.014 * S);
  animGroup.add(timerBox);
  timerBoxGeo.dispose();

  const timerLedGeo = makeRoundedBox(0.072 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const timerLed = makeMesh('mast_timer_led_bar', timerLedGeo, matLed, false);
  timerLed.position.set(0, L.rearRackY + 0.245 * S, L.rearMastZ + L.mastD * 0.5 + 0.032 * S);
  animGroup.add(timerLed);
  timerLedGeo.dispose();

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4656';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('03:00', w * 0.5, h * 0.48, w - 24);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ROUND 04', w * 0.5, h * 0.78, w - 24);
  }, {
    width: 192, height: 192, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('mast_timer_screen', timerBox, matTimerDecal, [0.078 * S, 0.115 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.003 * S,
    insideRecess: true,
    recessDepth: 0.012 * S,
    parent: animGroup
  });

  // --- Back 3/4 Polish: Rear Mast Service Plate & Glove/Gear Rack ---
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.26 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const rearPlate = makeMesh('mast_rear_service_plate', rearPlateGeo, matIron);
  rearPlate.position.set(0, L.rearRackY, L.rearMastZ - L.mastD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  makeStrutBetween(
    'rear_gear_rack_stem',
    [0, L.rearRackY, L.rearMastZ - L.mastD * 0.5],
    [0, L.rearRackY, L.rearMastZ - L.mastD * 0.5 - 0.095 * S],
    0.014 * S,
    matHardware,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );
  makeStrutBetween(
    'rear_gear_rack_bar',
    [-0.14 * S, L.rearRackY, L.rearMastZ - L.mastD * 0.5 - 0.095 * S],
    [0.14 * S, L.rearRackY, L.rearMastZ - L.mastD * 0.5 - 0.095 * S],
    0.012 * S,
    matHardware,
    { parent: animGroup, embed: 0.010 * S, radialSeg: 8 }
  );

  if (L.hasWeightPlates) {
    const gloveGeo = makeRoundedBox(0.105 * S, 0.155 * S, 0.088 * S, 0.036 * S, 2, 2.2, 0.86);
    const cuffGeo = makeRoundedBox(0.082 * S, 0.068 * S, 0.068 * S, 0.016 * S, 2, 2.4);
    for (const [gIdx, gx] of [[1, -0.078 * S], [2, 0.078 * S]]) {
      const laceZ = L.rearMastZ - L.mastD * 0.5 - 0.095 * S;
      makeStrutBetween(
        `hanging_glove_lace_${gIdx}`,
        [gx, L.rearRackY, laceZ],
        [gx, L.rearRackY - 0.10 * S, laceZ],
        0.005 * S,
        matLeather,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
      const cuff = makeMesh(`hanging_glove_cuff_${gIdx}`, cuffGeo, matLeather);
      cuff.position.set(gx, L.rearRackY - 0.125 * S, laceZ);
      const glove = markNamedPart(makeMesh(`hanging_glove_${gIdx}`, gloveGeo, matGlove));
      glove.position.set(gx, L.rearRackY - 0.22 * S, laceZ);
      glove.rotation.set(0.08, gIdx === 1 ? 0.25 : -0.25, gIdx === 1 ? 0.10 : -0.10);
      animGroup.add(cuff, glove);
    }
    gloveGeo.dispose();
    cuffGeo.dispose();
  }

  // --- Overhead Swivel Bracket (Stationary on Cantilever Arm) ---
  const swivelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.008 * S, 2, 2.6));
  const swivelPlate = makeMesh('stand_swivel_plate', swivelPlateGeo, matHardware);
  swivelPlate.position.set(0, L.standTopY - L.armH * 0.5 - 0.008 * S, 0);
  animGroup.add(swivelPlate);
  swivelPlateGeo.dispose();

  const eyeRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0085 * S, 8, 14);
  const eyeRing = makeMesh('stand_swivel_eyebolt', eyeRingGeo, matHardware);
  eyeRing.position.set(0, L.pivotY + 0.016 * S, 0);
  animGroup.add(eyeRing);
  eyeRingGeo.dispose();

  // --- Hinged Swinging Heavy Canvas Bag Assembly (Zeroed Rest Pose) ---
  const bagPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-30, 30] },
    defaultOpenRatio: swingAngle
  }));
  const bagOffset = makeOffsetGroup(bagPivot, 'bag_swing_offset', { rot: [-swingAngle * 0.42, 0, 0] });

  // Swivel shackle & heavy steel ring at local [0, 0, 0]
  const swivelCollarGeo = makeLatheProfile([
    [0, -0.055 * S], [0.022 * S, -0.055 * S], [0.028 * S, -0.028 * S],
    [0.020 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const swivelCollar = makeMesh('bag_swivel_shackle', swivelCollarGeo, matHardware);
  bagOffset.add(swivelCollar);
  swivelCollarGeo.dispose();

  // 4-Chain Suspension Harness & Forged D-Rings
  const bagTopY = -L.chainDrop;
  const bagBotY = bagTopY - L.bagH;
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.115 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const chainLinkGeo = new THREE.TorusGeometry(0.015 * S, 0.005 * S, 6, 10);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const rAttach = L.rBag * 0.94;
    const ax = cosA * rAttach;
    const az = sinA * rAttach;
    const ringY = bagTopY + 0.026 * S;

    makeStrutBetween(
      `bag_chain_${i + 1}`,
      [0, -0.042 * S, 0],
      [ax, ringY, az],
      0.0075 * S,
      matHardware,
      { parent: bagOffset, embed: 0.012 * S, radialSeg: 6 }
    );

    // Tactile mid-chain link rings
    for (const frac of [0.35, 0.65]) {
      const link = makeMesh(`bag_chain_link_${i + 1}_${frac > 0.5 ? 'b' : 'a'}`, chainLinkGeo, matHardware);
      link.position.set(ax * frac, -0.042 * S + (ringY + 0.042 * S) * frac, az * frac);
      link.rotation.set(0.35, ang, 0.25);
      bagOffset.add(link);
    }

    const dRing = makeMesh(`bag_dring_${i + 1}`, dRingGeo, matHardware);
    dRing.position.set(ax, ringY, az);
    dRing.rotation.y = -ang + Math.PI * 0.5;
    bagOffset.add(dRing);

    const tab = makeMesh(`bag_leather_tab_${i + 1}`, tabGeo, matLeather);
    tab.position.set(cosA * (L.rBag + 0.008 * S), bagTopY - 0.036 * S, sinA * (L.rBag + 0.008 * S));
    tab.rotation.y = -ang + Math.PI * 0.5;
    bagOffset.add(tab);

    const riv = makeMesh(`bag_tab_rivet_${i + 1}`, rivetGeo, matHardware);
    riv.position.set(cosA * (L.rBag + 0.018 * S), bagTopY - 0.056 * S, sinA * (L.rBag + 0.018 * S));
    bagOffset.add(riv);
  }
  tabGeo.dispose();
  dRingGeo.dispose();
  rivetGeo.dispose();
  chainLinkGeo.dispose();

  // Hero Heavy Canvas Bag Body (Slightly bottom-heavy stuffed silhouette, watertight caps)
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.72, bagBotY + 0.010 * S],
    [L.rBag * 0.96, bagBotY + 0.052 * S],
    [L.rBag * 1.04, bagBotY + L.bagH * 0.26],
    [L.rBag * 1.01, bagBotY + L.bagH * 0.54],
    [L.rBag * 0.98, bagTopY - 0.075 * S],
    [L.rBag * 0.92, bagTopY - 0.018 * S],
    [L.rBag * 0.74, bagTopY],
    [0, bagTopY]
  ], 22);
  const bagMesh = markNamedPart(makeMesh('punching_bag_canvas_body', bagGeo, matCanvas));
  bagOffset.add(bagMesh);
  bagGeo.dispose();

  // Top & Bottom Stitched Leather Reinforcement Collars (stepped +0.008*S outside canvas)
  const topCollarGeo = makeLatheProfile([
    [0, bagTopY - 0.115 * S],
    [L.rBag * 1.02, bagTopY - 0.115 * S],
    [L.rBag * 1.02, bagTopY - 0.014 * S],
    [L.rBag * 0.86, bagTopY + 0.006 * S],
    [0, bagTopY + 0.006 * S]
  ], 22);
  const topCollar = markNamedPart(makeMesh('bag_top_leather_collar', topCollarGeo, matLeather));
  bagOffset.add(topCollar);
  topCollarGeo.dispose();

  const botCollarGeo = makeLatheProfile([
    [0, bagBotY - 0.006 * S],
    [L.rBag * 0.84, bagBotY - 0.006 * S],
    [L.rBag * 1.03, bagBotY + 0.044 * S],
    [L.rBag * 1.06, bagBotY + 0.125 * S],
    [0, bagBotY + 0.125 * S]
  ], 22);
  const botCollar = markNamedPart(makeMesh('bag_bottom_leather_cap', botCollarGeo, matLeather));
  bagOffset.add(botCollar);
  botCollarGeo.dispose();

  // Mid-Bag Leather Target Stripe Band
  const midY = bagBotY + L.bagH * 0.56;
  const bandGeo = makeLatheProfile([
    [0, midY - 0.032 * S],
    [L.rBag * 1.045, midY - 0.032 * S],
    [L.rBag * 1.055, midY],
    [L.rBag * 1.045, midY + 0.032 * S],
    [0, midY + 0.032 * S]
  ], 22);
  const midBand = makeMesh('bag_mid_target_band', bandGeo, matLeather);
  bagOffset.add(midBand);
  bandGeo.dispose();

  // Rear Laced Canvas Seam Strip (Back 3/4 Polish)
  const seamGeo = makeRoundedBox(0.036 * S, L.bagH * 0.72, 0.016 * S, 0.005 * S, 1, 2.4);
  const seamStrip = makeMesh('bag_rear_laced_seam', seamGeo, matLeather);
  seamStrip.position.set(0, bagBotY + L.bagH * 0.50, -(L.rBag + 0.006 * S));
  bagOffset.add(seamStrip);
  seamGeo.dispose();

  // Bottom Floor-Tether D-Ring Tab
  const botTabGeo = makeRoundedBox(0.052 * S, 0.045 * S, 0.022 * S, 0.006 * S, 1, 2.4);
  const botTab = makeMesh('bag_bottom_tether_tab', botTabGeo, matLeather);
  botTab.position.set(0, bagBotY - 0.018 * S, 0);
  const botRing = makeMesh('bag_bottom_tether_ring', new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14), matHardware);
  botRing.position.set(0, bagBotY - 0.046 * S, 0);
  bagOffset.add(botTab, botRing);
  botTabGeo.dispose();

  // Vintage Boxing Club Canvas Crest Decal (+Z Front Face)
  const matCrestDecal = makeCanvasDecal('mat_bag_club_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2318';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B8333E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B1E16';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IRON CANVAS', w * 0.5, h * 0.42, w * 0.64);
    ctx2d.fillStyle = '#B8333E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('100 LB', w * 0.5, h * 0.62, w * 0.56);
    ctx2d.fillStyle = '#3B2318';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEAVY BAG', w * 0.5, h * 0.76, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.02, clipCircle: true });

  mountSurfaceDecal('bag_front_club_crest', bagMesh, matCrestDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagOffset
  });

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', bagOffset, [0, bagBotY + L.bagH * 0.56, L.rBag + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.standTopY + L.armH * 0.5 + 0.024 * S, L.rearMastZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.rearRackY, L.rearMastZ - L.mastD * 0.5 - 0.10 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bagOffset, {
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