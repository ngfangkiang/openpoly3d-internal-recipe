// Asset: telegraph_morse_key | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted brass-and-walnut straight telegraph Morse key with hinged lever,
// helical return spring, binding posts, side circuit closer, and optional twin-coil sounder.

export const meta = {
  id: 'telegraph_morse_key',
  name: 'Telegraph Morse Key',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'interactive_switch', 'signal_transmitter', 'customizable_colorway'],
  sceneTags: ['retro', 'telegraph', 'morse', 'brass', 'vintage', 'communication', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the ebonite tapping knob for hand-IK or signal status VFX',
    slot_1: 'Rear left brass binding post terminal for telegraph wire hookup',
    slot_2: 'Rear right brass binding post terminal for telegraph wire hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'naval_slate', 'bakelite_field']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseLength: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasSounderModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    keyPressed: {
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
      min: 0.6,
      max: 1.6,
      step: 0.1
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Brass Desk Key',
      values: { colorway: 'victorian_brass', accentColor: '', baseLength: 0.38, hasSounderModule: true, keyPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bakelite Field Key',
      values: { colorway: 'bakelite_field', accentColor: '', baseLength: 0.30, hasSounderModule: false, keyPressed: 0.0, nightMode: false, scale: 0.7 }
    },
    grand_max: {
      label: 'Grand Naval Station Key',
      values: { colorway: 'naval_slate', accentColor: '', baseLength: 0.48, hasSounderModule: true, keyPressed: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Dispatch Transmitting',
      values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', baseLength: 0.40, hasSounderModule: true, keyPressed: 1.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Naval Straight Key',
      values: { colorway: 'naval_slate', accentColor: '#00E5FF', baseLength: 0.44, hasSounderModule: false, keyPressed: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_telegraph_sounder',
    'vintage_vacuum_tube_radio',
    'rotary_dial_telephone',
    'analog_signal_oscilloscope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'naval_slate', 'bakelite_field'], 'victorian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseLength = clamp(options.baseLength, 0.30, 0.48, 0.38);
  const hasSounderModule = options.hasSounderModule !== undefined ? Boolean(options.hasSounderModule) : true;
  const keyPressed = clamp(options.keyPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.6, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseLength, hasSounderModule, keyPressed, nightMode, scale: scaleVal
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
    victorian_brass: { plinth: '#6E4726', brass: '#D4A24C', iron: '#3A414A', knob: '#23262C', copper: '#B86A3A', lamp: '#FF9E2C' },
    naval_slate:     { plinth: '#46505C', brass: '#C8A55C', iron: '#2B313B', knob: '#1D2128', copper: '#A8623B', lamp: '#00E5FF' },
    bakelite_field:  { plinth: '#4B3628', brass: '#B69A64', iron: '#3E463B', knob: '#1F1B18', copper: '#A65C32', lamp: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const plinthD = baseLength * S;
  const plinthW = (hasSounderModule ? 0.24 : 0.21) * S;
  const footH = 0.014 * S;
  const plinthLowH = 0.024 * S;
  const plinthTopH = 0.020 * S;
  const deckY = footH + plinthLowH + plinthTopH;
  const subPlateH = 0.010 * S;
  const subPlateY = deckY + subPlateH;
  const subPlateW = plinthW * 0.54;
  const subPlateD = plinthD * (hasSounderModule ? 0.56 : 0.72);
  const subPlateZ = hasSounderModule ? plinthD * 0.14 : plinthD * 0.04;
  const fulcrumZ = subPlateZ - subPlateD * 0.12;
  const fulcrumH = 0.048 * S;
  const fulcrumY = subPlateY + fulcrumH;
  const leverFwdLen = subPlateD * 0.54;
  const leverBackLen = subPlateD * 0.34;
  const knobZ = leverFwdLen * 0.92;
  const anvilZ = fulcrumZ + leverFwdLen * 0.52;
  const springZ = fulcrumZ + leverFwdLen * 0.24;
  const rearDeckZ = -plinthD * 0.28;
  const rKnob = 0.032 * S;
  const rCoil = 0.024 * S;
  const rPost = 0.011 * S;
  const rLamp = 0.016 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, plinthD, plinthW, footH, plinthLowH, plinthTopH, deckY,
    subPlateH, subPlateY, subPlateW, subPlateD, subPlateZ,
    fulcrumZ, fulcrumH, fulcrumY, leverFwdLen, leverBackLen,
    knobZ, anvilZ, springZ, rearDeckZ,
    rKnob, rCoil, rPost, rLamp, smoothness
  });

  const matPlinth = makeMat('mat_key_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: colorway === 'naval_slate' ? 'stone' : 'wood'
  });
  const matBrass = makeMat('mat_key_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_key_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matKnob = makeMat('mat_key_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.18, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.16,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matCopper = makeMat('mat_key_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_key_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const dayGlow = keyPressed > 0.4 ? 0.55 : 0.18;
  const matLamp = makeMat('mat_key_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : dayGlow,
    dayEmissive: lampHex, dayEmissiveIntensity: dayGlow,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    const lHex = rHex(applied.accentColor, p.lamp);
    const dGlow = Number(applied.keyPressed) > 0.4 ? 0.55 : 0.18;
    if (matByName.mat_key_plinth) matByName.mat_key_plinth.color.set(p.plinth);
    if (matByName.mat_key_brass) matByName.mat_key_brass.color.set(p.brass);
    if (matByName.mat_key_iron) matByName.mat_key_iron.color.set(p.iron);
    if (matByName.mat_key_knob) matByName.mat_key_knob.color.set(p.knob);
    if (matByName.mat_key_copper) matByName.mat_key_copper.color.set(p.copper);
    if (matByName.mat_key_lamp) {
      matByName.mat_key_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_key_lamp, lHex, dGlow);
      setNightEmissive(matByName.mat_key_lamp, lHex, 1.45);
    }
  });

  const segLathe = lodSeg(16, 10);

  // --- Primary Base: 4 Rubber-Brass Feet + Two-Tier Beveled Plinth ---
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.017 * S, L.footH * 0.45],
    [0.013 * S, L.footH + 0.004 * S],
    [0, L.footH + 0.004 * S]
  ], segLathe);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matKnob);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), 0, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthLowH, L.plinthD, 0.008 * S, 2, L.smoothness, 0.96
  ));
  const plinthLow = markNamedPart(makeMesh('plinth_lower', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.footH + L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.020 * S, L.plinthTopH + 0.004 * S, L.plinthD - 0.022 * S, 0.007 * S, 2, L.smoothness, 0.95
  ));
  const plinthTop = markNamedPart(makeMesh('plinth_upper', plinthTopGeo, matPlinth));
  plinthTop.position.set(0, L.footH + L.plinthLowH + L.plinthTopH * 0.5 - 0.002 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // --- Brass Sub-Plate & Mounting Bolts ---
  const subPlatePts = [
    [-L.subPlateW * 0.5, -L.subPlateD * 0.5],
    [ L.subPlateW * 0.5, -L.subPlateD * 0.5],
    [ L.subPlateW * 0.44, L.subPlateD * 0.5],
    [-L.subPlateW * 0.44, L.subPlateD * 0.5]
  ];
  const subPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(subPlatePts, L.subPlateH + 0.004 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const subPlate = markNamedPart(makeMesh('key_subplate', subPlateGeo, matBrass));
  subPlate.position.set(0, L.deckY + L.subPlateH * 0.5 - 0.002 * S, L.subPlateZ);
  animGroup.add(subPlate);
  subPlateGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.004 * S], [0.004 * S, 0.006 * S], [0, 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`subplate_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(sx * (L.subPlateW * 0.34), L.subPlateY - 0.001 * S, L.subPlateZ + sz * (L.subPlateD * 0.38));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // --- Trunnion Fulcrum Pedestals & Cross-Axle ---
  const trunnionPts = [
    [-0.022 * S, 0],
    [ 0.022 * S, 0],
    [ 0.014 * S, L.fulcrumH + 0.008 * S],
    [-0.014 * S, L.fulcrumH + 0.008 * S]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, 0.014 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const trunnionSpanX = 0.028 * S;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const trunnion = markNamedPart(makeMesh(`trunnion_${side}`, trunnionGeo, matBrass));
    trunnion.position.set(sx * trunnionSpanX, L.subPlateY - 0.004 * S, L.fulcrumZ);
    animGroup.add(trunnion);
  }
  trunnionGeo.dispose();

  const axleSpan = trunnionSpanX + 0.016 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleSpan], [0.007 * S, -axleSpan], [0.007 * S, -axleSpan + 0.008 * S],
    [0.0045 * S, -axleSpan + 0.008 * S], [0.0045 * S, axleSpan - 0.008 * S],
    [0.007 * S, axleSpan - 0.008 * S], [0.007 * S, axleSpan], [0, axleSpan]
  ], 12);
  const axleMesh = markNamedPart(makeMesh('fulcrum_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // --- Front Contact Anvil & Insulating Bushing ---
  const anvilGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.007 * S],
    [0.008 * S, 0.007 * S], [0.008 * S, 0.020 * S],
    [0.010 * S, 0.023 * S], [0.006 * S, 0.026 * S], [0, 0.026 * S]
  ], segLathe);
  const anvilMesh = markNamedPart(makeMesh('front_contact_anvil', anvilGeo, matBrass));
  anvilMesh.position.set(0, L.subPlateY - 0.003 * S, L.anvilZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const insulatorGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.006 * S], [0, 0.006 * S]
  ], segLathe);
  const insulatorMesh = makeMesh('anvil_insulator', insulatorGeo, matKnob);
  insulatorMesh.position.set(0, L.subPlateY - 0.002 * S, L.anvilZ);
  animGroup.add(insulatorMesh);
  insulatorGeo.dispose();

  // --- Helical Return Spring (Sub-Plate to Lever Underside) ---
  const springPts = [];
  const springTurns = 4;
  const springSteps = 28;
  const rSpring = 0.009 * S;
  const springH = (L.fulcrumY - L.subPlateY) - 0.004 * S - keyPressed * 0.006 * S;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * springTurns * Math.PI * 2;
    springPts.push([
      Math.cos(ang) * rSpring,
      L.subPlateY - 0.003 * S + t * springH,
      L.springZ + Math.sin(ang) * rSpring
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0024 * S, 28, 6, { profile: 'round', capEnds: true });
  const springMesh = markNamedPart(makeMesh('return_spring', springGeo, matIron));
  animGroup.add(springMesh);
  springGeo.dispose();

  // --- Articulated Hinged Lever Assembly (Zeroed Rest Pose) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, L.fulcrumZ], {
    role: 'key_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-4, 10] },
    defaultOpenRatio: keyPressed
  }));
  const pressAng = keyPressed * 0.145;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAng, 0, 0] });

  const armProfile = [
    [-L.leverBackLen, -0.007 * S],
    [ L.leverFwdLen * 0.65, -0.006 * S],
    [ L.leverFwdLen, -0.004 * S],
    [ L.leverFwdLen,  0.005 * S],
    [ L.leverFwdLen * 0.55, 0.008 * S],
    [ 0.012 * S, 0.013 * S],
    [-0.012 * S, 0.013 * S],
    [-L.leverBackLen, 0.009 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, 0.018 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2
  }));
  const armMesh = markNamedPart(makeMesh('lever_arm', armGeo, matBrass));
  leverOffset.add(armMesh);
  armGeo.dispose();

  // Upper contact stud directly above front anvil
  const contactStudGeo = makeLatheProfile([
    [0, -0.014 * S], [0.0045 * S, -0.014 * S], [0.006 * S, -0.008 * S],
    [0.006 * S, 0.002 * S], [0, 0.002 * S]
  ], 10);
  const contactStud = makeMesh('lever_contact_pin', contactStudGeo, matIron);
  contactStud.position.set(0, -0.004 * S, L.anvilZ - L.fulcrumZ);
  leverOffset.add(contactStud);
  contactStudGeo.dispose();

  // Rear gap & spring tension adjustment thumbscrews
  const screwGeo = makeLatheProfile([
    [0, -0.022 * S], [0.0035 * S, -0.022 * S], [0.0035 * S, 0.014 * S],
    [0.010 * S, 0.015 * S], [0.010 * S, 0.022 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
  ], segLathe);
  const gapScrew = markNamedPart(makeMesh('lever_gap_screw', screwGeo, matBrass));
  gapScrew.position.set(0, 0.006 * S, -L.leverBackLen * 0.72);
  leverOffset.add(gapScrew);

  const tensionScrew = makeMesh('lever_tension_screw', screwGeo, matBrass);
  tensionScrew.position.set(0, 0.004 * S, L.springZ - L.fulcrumZ);
  leverOffset.add(tensionScrew);
  screwGeo.dispose();

  // Ebonite finger guard skirt & mushroom tapping knob
  const skirtGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.18, 0], [L.rKnob * 1.14, 0.005 * S],
    [L.rKnob * 0.55, 0.009 * S], [0, 0.009 * S]
  ], segLathe);
  const skirtMesh = markNamedPart(makeMesh('lever_finger_skirt', skirtGeo, matKnob));
  skirtMesh.position.set(0, 0.003 * S, L.knobZ);
  leverOffset.add(skirtMesh);
  skirtGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0.006 * S], [L.rKnob * 0.36, 0.006 * S], [L.rKnob * 0.36, 0.016 * S],
    [L.rKnob * 0.96, 0.020 * S], [L.rKnob, 0.027 * S],
    [L.rKnob * 0.88, 0.033 * S], [L.rKnob * 0.42, 0.035 * S], [0, 0.036 * S]
  ], segLathe);
  const knobMesh = markNamedPart(makeMesh('lever_finger_knob', knobGeo, matKnob));
  knobMesh.position.set(0, 0.003 * S, L.knobZ);
  leverOffset.add(knobMesh);
  knobGeo.dispose();

  // Brass center cap inlay on knob
  const capGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.006 * S, 0.003 * S], [0, 0.0035 * S]
  ], 12);
  const knobCap = makeMesh('lever_knob_cap', capGeo, matBrass);
  knobCap.position.set(0, 0.037 * S, L.knobZ);
  leverOffset.add(knobCap);
  capGeo.dispose();

  // --- Hero Asymmetric Detail (+X side): Brass Circuit-Closer Knife Switch ---
  const closerX = L.subPlateW * 0.5 + 0.022 * S;
  const closerBaseGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0.006 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const closerPost = makeMesh('circuit_closer_post', closerBaseGeo, matBrass);
  closerPost.position.set(closerX, L.deckY - 0.003 * S, L.fulcrumZ + 0.018 * S);
  animGroup.add(closerPost);
  closerBaseGeo.dispose();

  const closerArm = makeStrutBetween(
    'circuit_closer_arm',
    [closerX, L.deckY + 0.012 * S, L.fulcrumZ + 0.018 * S],
    [closerX + 0.008 * S, L.deckY + 0.018 * S, L.anvilZ + 0.018 * S],
    [0.004 * S, 0.0032 * S],
    matBrass,
    { embed: 0.004 * S, parent: animGroup }
  );
  markNamedPart(closerArm);

  const closerKnobGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.003 * S], [0.009 * S, 0.012 * S], [0.006 * S, 0.018 * S], [0, 0.019 * S]
  ], 12);
  const closerKnob = makeMesh('circuit_closer_knob', closerKnobGeo, matKnob);
  closerKnob.position.set(closerX + 0.008 * S, L.deckY + 0.015 * S, L.anvilZ + 0.018 * S);
  animGroup.add(closerKnob);
  closerKnobGeo.dispose();

  // --- Rear Brass Binding Posts & Copper Jumper Leads (Back-3/4 Polish) ---
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.35, 0], [L.rPost * 1.35, 0.006 * S],
    [L.rPost * 0.72, 0.006 * S], [L.rPost * 0.72, 0.022 * S],
    [L.rPost * 1.25, 0.023 * S], [L.rPost * 1.25, 0.034 * S],
    [L.rPost * 0.85, 0.038 * S], [0, 0.039 * S]
  ], segLathe);
  const postX = L.plinthW * 0.34;
  const postZ = -L.plinthD * 0.40;
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const post = markNamedPart(makeMesh(`binding_post_${side}`, postGeo, matBrass));
    post.position.set(sx * postX, L.deckY - 0.003 * S, postZ);
    animGroup.add(post);

    const leadPts = [
      [sx * postX, L.deckY + 0.012 * S, postZ],
      [sx * (postX * 0.85), L.deckY + 0.006 * S, postZ + 0.035 * S],
      [sx * (L.subPlateW * 0.36), L.deckY + 0.004 * S, L.subPlateZ - L.subPlateD * 0.38]
    ];
    const leadGeo = makeTaperedTube(leadPts, 0.0032 * S, 12, 6, { profile: 'round', capEnds: true });
    animGroup.add(makeMesh(`copper_lead_${side}`, leadGeo, matCopper));
    leadGeo.dispose();
  }
  postGeo.dispose();

  // --- Optional Structure Knob: Twin-Coil Electromagnetic Sounder Module ---
  const lampPos = hasSounderModule
    ? [-L.plinthW * 0.30, L.deckY - 0.002 * S, L.fulcrumZ + 0.024 * S]
    : [-L.plinthW * 0.28, L.deckY - 0.002 * S, L.rearDeckZ + 0.015 * S];

  if (hasSounderModule) {
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rCoil * 5.2, 0.012 * S, L.rCoil * 2.5, 0.004 * S, 2, L.smoothness
    ));
    const yoke = markNamedPart(makeMesh('sounder_yoke', yokeGeo, matIron));
    yoke.position.set(0, L.deckY + 0.004 * S, L.rearDeckZ);
    animGroup.add(yoke);
    yokeGeo.dispose();

    const coilH = 0.056 * S;
    const coilGeo = makeLatheProfile([
      [0, 0], [L.rCoil * 1.12, 0], [L.rCoil * 1.12, 0.005 * S],
      [L.rCoil * 0.96, 0.006 * S], [L.rCoil * 0.96, coilH - 0.006 * S],
      [L.rCoil * 1.12, coilH - 0.005 * S], [L.rCoil * 1.12, coilH], [0, coilH]
    ], segLathe);
    const coilCapGeo = makeLatheProfile([
      [0, 0], [L.rCoil * 0.52, 0], [L.rCoil * 0.52, 0.006 * S], [0, 0.007 * S]
    ], 12);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const cx = sx * (L.rCoil * 1.25);
      const coil = markNamedPart(makeMesh(`sounder_coil_${side}`, coilGeo, matCopper));
      coil.position.set(cx, L.deckY + 0.008 * S, L.rearDeckZ);
      animGroup.add(coil);

      const coreCap = makeMesh(`sounder_core_${side}`, coilCapGeo, matIron);
      coreCap.position.set(cx, L.deckY + 0.008 * S + coilH - 0.001 * S, L.rearDeckZ);
      animGroup.add(coreCap);
    }
    coilGeo.dispose();
    coilCapGeo.dispose();

    // Brass sounder anvil arch bridging the twin coils
    const archH = 0.078 * S;
    const archPts = [
      [-L.rCoil * 2.55, 0],
      [-L.rCoil * 2.15, 0],
      [-L.rCoil * 2.15, archH - 0.010 * S],
      [ L.rCoil * 2.15, archH - 0.010 * S],
      [ L.rCoil * 2.15, 0],
      [ L.rCoil * 2.55, 0],
      [ L.rCoil * 2.55, archH],
      [-L.rCoil * 2.55, archH]
    ];
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.016 * S, 0.0025 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));
    const archMesh = markNamedPart(makeMesh('sounder_bridge', archGeo, matBrass));
    archMesh.position.set(0, L.deckY + 0.006 * S, L.rearDeckZ);
    animGroup.add(archMesh);
    archGeo.dispose();
  }

  // --- Signal Indicator Pilot Lamp (Localized Night Emissive Accent <= 10%) ---
  const lampBezelGeo = makeLatheProfile([
    [0, 0], [L.rLamp * 1.22, 0], [L.rLamp * 1.15, 0.012 * S],
    [L.rLamp * 0.95, 0.016 * S], [0, 0.016 * S]
  ], segLathe);
  const lampBezel = markNamedPart(makeMesh('signal_lamp_bezel', lampBezelGeo, matBrass));
  lampBezel.position.set(lampPos[0], lampPos[1], lampPos[2]);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampCoreGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rLamp * 0.62, 0.012 * S], [L.rLamp * 0.68, 0.022 * S],
    [L.rLamp * 0.45, 0.030 * S], [0, 0.032 * S]
  ], 12);
  const lampCore = markNamedPart(makeMesh('signal_lamp_core', lampCoreGeo, matLamp, false));
  lampCore.position.set(lampPos[0], lampPos[1], lampPos[2]);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampDomeGeo = makeLatheProfile([
    [0, 0.013 * S], [L.rLamp * 0.94, 0.013 * S], [L.rLamp * 0.94, 0.025 * S],
    [L.rLamp * 0.72, 0.035 * S], [L.rLamp * 0.36, 0.039 * S], [0, 0.040 * S]
  ], segLathe);
  const lampDome = makeMesh('signal_lamp_dome', lampDomeGeo, matGlass, false);
  lampDome.position.set(lampPos[0], lampPos[1], lampPos[2]);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  // --- Front Serial & Morse Code Nameplate Decal ---
  const plaqueW = L.plinthW * 0.56;
  const plaqueH = 0.014 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.006 * S, 0.0015 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('serial_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + L.plinthLowH * 0.52, L.plinthD * 0.5 + 0.001 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_morse_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MORSE MK-IV  ... --- ...', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.30, transparent: false });

  mountSurfaceDecal('morse_nameplate_decal', plaqueMesh, matNameplate, [plaqueW * 0.90, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // --- Standard Sockets & Analytical Collider ---
  addSocket('top_stack', leverOffset, [0, 0.040 * S, L.knobZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [postX, L.deckY + 0.036 * S, postZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-postX, L.deckY + 0.036 * S, postZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_telegraph_key',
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