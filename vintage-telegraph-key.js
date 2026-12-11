// Asset: vintage_telegraph_key | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Straight Morse telegraph key with hinged brass lever, tension spring, binding posts, and optional twin sounder coils.
// Rig: hinge_mechanism (lever_pivot -> lever_press_offset) | Align: bottom-only | Faces: +Z

export const meta = {
  id: 'vintage_telegraph_key',
  name: 'Vintage Telegraph Key',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'interactive_trigger', 'morse_transmitter', 'customizable_colorway'],
  sceneTags: ['retro', 'telegraph', 'morse', 'brass', 'vintage', 'communication', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the moving finger knob for tap VFX or hand interaction',
    interior_socket: 'Brass contact anvil gap for electrical spark or signal VFX',
    slot_1: 'Rear left binding post terminal for telegraph lead wires',
    slot_2: 'Rear right binding post terminal for telegraph lead wires'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_mahogany',
      options: ['brass_mahogany', 'field_olive', 'bakelite_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.44,
      step: 0.02
    },
    hasSounderCoil: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    keyPress: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass & Mahogany Station Key',
      values: { colorway: 'brass_mahogany', accentColor: '', baseLength: 0.36, hasSounderCoil: true, keyPress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Straight Key',
      values: { colorway: 'field_olive', accentColor: '', baseLength: 0.28, hasSounderCoil: false, keyPress: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Dispatch Telegraph Set',
      values: { colorway: 'brass_mahogany', accentColor: '', baseLength: 0.44, hasSounderCoil: true, keyPress: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Watch Transmitting Key',
      values: { colorway: 'bakelite_noir', accentColor: '#FF9E2C', baseLength: 0.38, hasSounderCoil: true, keyPress: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bakelite Desk Key (No Sounder)',
      values: { colorway: 'bakelite_noir', accentColor: '#00E5FF', baseLength: 0.34, hasSounderCoil: false, keyPress: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'morse_code_sounder',
    'vintage_rotary_telephone',
    'vacuum_tube_radio',
    'brass_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_mahogany', 'field_olive', 'bakelite_noir'], 'brass_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseLength = clamp(options.baseLength, 0.28, 0.44, 0.36);
  const hasSounderCoil = options.hasSounderCoil !== undefined ? Boolean(options.hasSounderCoil) : true;
  const keyPress = clamp(options.keyPress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseLength, hasSounderCoil, keyPress, nightMode, scale: scaleVal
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
    brass_mahogany: {
      wood: '#6E3B23',
      bakelite: '#282321',
      brass: '#D4A24C',
      iron: '#3A414A',
      copper: '#B86234',
      signal: '#FF9E2C',
      plateBg: '#2B1B12',
      plateInk: '#E6B84C'
    },
    field_olive: {
      wood: '#4B5740',
      bakelite: '#252826',
      brass: '#C49A52',
      iron: '#32383D',
      copper: '#A85C32',
      signal: '#3FB950',
      plateBg: '#252C22',
      plateInk: '#D8D4B8'
    },
    bakelite_noir: {
      wood: '#332E30',
      bakelite: '#1E1F24',
      brass: '#C8CFD8',
      iron: '#454C56',
      copper: '#C26A3B',
      signal: '#00E5FF',
      plateBg: '#191C22',
      plateInk: '#D6E2F0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_mahogany;
  const signalHex = resolveHex(accentColor, pal.signal);

  const S = scaleVal;
  const baseL = baseLength * S;
  const baseW = (hasSounderCoil ? 0.24 : 0.21) * S;
  const footH = 0.014 * S;
  const lowerH = 0.028 * S;
  const upperH = 0.018 * S;
  const deckTopY = footH + lowerH + upperH - 0.005 * S;
  const subW = baseW * 0.66;
  const subL = baseL * (hasSounderCoil ? 0.56 : 0.72);
  const subH = 0.011 * S;
  const subZ = hasSounderCoil ? baseL * 0.14 : baseL * 0.03;
  const subTopY = deckTopY + subH - 0.003 * S;

  const fulcrumZ = subZ - subL * 0.12;
  const fulcrumY = subTopY + 0.044 * S;
  const trunnionHalfX = 0.028 * S;
  const contactZ = fulcrumZ + 0.068 * S;
  const springZ = fulcrumZ + 0.032 * S;
  const rearScrewZ = fulcrumZ - 0.048 * S;
  const knobZ = fulcrumZ + 0.118 * S;
  const knobRelZ = knobZ - fulcrumZ;
  const knobTopRelY = 0.042 * S;

  const postX = baseW * 0.30;
  const postZ = -baseL * 0.41;
  const postTopY = deckTopY + 0.044 * S;
  const coilZ = -baseL * 0.24;
  const coilHalfX = 0.038 * S;
  const coilH = 0.068 * S;
  const leverMaxRad = 0.135;

  const L = strictLayout({
    S, baseL, baseW, footH, lowerH, upperH, deckTopY,
    subW, subL, subH, subZ, subTopY,
    fulcrumZ, fulcrumY, trunnionHalfX, contactZ, springZ, rearScrewZ,
    knobZ, knobRelZ, knobTopRelY,
    postX, postZ, postTopY, coilZ, coilHalfX, coilH, leverMaxRad
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matWood = makeMat('mat_tk_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBakelite = makeMat('mat_tk_bakelite', 'primary_surface', {
    color: pal.bakelite, roughness: 0.38, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_tk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_tk_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matCopper = makeMat('mat_tk_copper', 'secondary_trim', {
    color: pal.copper, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_tk_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matSignal = makeMat('mat_tk_signal', 'emissive_core', {
    color: signalHex, roughness: 0.14, metalness: 0.10,
    emissive: signalHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: signalHex, dayEmissiveIntensity: 0.20,
    nightEmissive: signalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_mahogany;
    const sHex = rHex(applied.accentColor, p.signal);
    if (matByName.mat_tk_wood) matByName.mat_tk_wood.color.set(p.wood);
    if (matByName.mat_tk_bakelite) matByName.mat_tk_bakelite.color.set(p.bakelite);
    if (matByName.mat_tk_brass) matByName.mat_tk_brass.color.set(p.brass);
    if (matByName.mat_tk_iron) matByName.mat_tk_iron.color.set(p.iron);
    if (matByName.mat_tk_copper) matByName.mat_tk_copper.color.set(p.copper);
    if (matByName.mat_tk_signal) {
      matByName.mat_tk_signal.color.set(sHex);
      setDayEmissive(matByName.mat_tk_signal, sHex, 0.20);
      setNightEmissive(matByName.mat_tk_signal, sHex, 1.45);
    }
  });

  // --- 1. Stepped Plinth Base & Rubber Feet ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.017 * S, 0.005 * S], [0.013 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], lodSeg(14, 10));
  for (const [fxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const foot = makeMesh(`tk_foot_${fxTag}_${fzTag}`, footGeo, matBakelite);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), 0, sz * (L.baseL * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW, L.lowerH, L.baseL, 0.009 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 }
  ));
  const lowerPlinth = markNamedPart(makeMesh('tk_plinth_lower', lowerPlinthGeo, matWood));
  lowerPlinth.position.set(0, L.footH + L.lowerH * 0.5, 0);
  animGroup.add(lowerPlinth);
  lowerPlinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW - 0.022 * S, L.upperH, L.baseL - 0.022 * S, 0.007 * S, { segments: 2, smoothness: smoothVal, taper: 0.97 }
  ));
  const upperPlinth = markNamedPart(makeMesh('tk_plinth_upper', upperPlinthGeo, matWood));
  upperPlinth.position.set(0, L.footH + L.lowerH + L.upperH * 0.5 - 0.005 * S, 0);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  const cornerScrewGeo = makeLatheProfile([
    [0, -0.004 * S], [0.005 * S, -0.004 * S], [0.0065 * S, 0.002 * S], [0.0055 * S, 0.0045 * S], [0, 0.0052 * S]
  ], lodSeg(12, 8));
  for (const [sxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [szTag, sz] of [['f', 1], ['b', -1]]) {
      const screw = makeMesh(`tk_deck_screw_${sxTag}_${szTag}`, cornerScrewGeo, matBrass);
      screw.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.deckTopY, sz * (L.baseL * 0.5 - 0.028 * S));
      animGroup.add(screw);
    }
  }
  cornerScrewGeo.dispose();

  const subPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.subW, L.subH, L.subL, 0.004 * S, { segments: 2, smoothness: 2.5 }
  ));
  const subPlate = markNamedPart(makeMesh('tk_brass_subplate', subPlateGeo, matIron));
  subPlate.position.set(0, L.deckTopY + L.subH * 0.5 - 0.003 * S, L.subZ);
  animGroup.add(subPlate);
  subPlateGeo.dispose();

  // --- 2. Fulcrum Trunnion Bridge, Contact Anvil & Tension Spring ---
  const trunnionPts = [
    [-0.020 * S, -0.004 * S],
    [0.020 * S, -0.004 * S],
    [0.011 * S, 0.054 * S],
    [0, 0.060 * S],
    [-0.011 * S, 0.054 * S]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    trunnionPts, 0.012 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }
  ));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const trun = markNamedPart(makeMesh(`tk_trunnion_${tag}`, trunnionGeo, matBrass));
    trun.position.set(sx * L.trunnionHalfX, L.subTopY, L.fulcrumZ);
    animGroup.add(trun);
  }
  trunnionGeo.dispose();

  const axleHalf = L.trunnionHalfX + 0.018 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalf], [0.0055 * S, -axleHalf], [0.0055 * S, axleHalf], [0, axleHalf]
  ], lodSeg(14, 10));
  const axleMesh = makeMesh('tk_fulcrum_axle', axleGeo, matIron);
  axleMesh.rotation.z = Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumY, L.fulcrumZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  const knurlNutGeo = makeLatheProfile([
    [0, -0.005 * S], [0.010 * S, -0.005 * S], [0.0115 * S, -0.002 * S],
    [0.0115 * S, 0.003 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(14, 10));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const nut = makeMesh(`tk_trunnion_nut_${tag}`, knurlNutGeo, matBrass);
    nut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    nut.position.set(sx * (L.trunnionHalfX + 0.013 * S), L.fulcrumY, L.fulcrumZ);
    animGroup.add(nut);
  }
  knurlNutGeo.dispose();

  const anvilWasherGeo = makeLatheProfile([
    [0, -0.003 * S], [0.015 * S, -0.003 * S], [0.015 * S, 0.005 * S], [0.013 * S, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(14, 10));
  const anvilWasher = makeMesh('tk_anvil_insulator', anvilWasherGeo, matBakelite);
  anvilWasher.position.set(0, L.subTopY, L.contactZ);
  animGroup.add(anvilWasher);
  anvilWasherGeo.dispose();

  const anvilH = 0.022 * S;
  const anvilGeo = makeLatheProfile([
    [0, 0.002 * S], [0.010 * S, 0.002 * S], [0.0085 * S, anvilH * 0.72],
    [0.011 * S, anvilH * 0.82], [0.010 * S, anvilH], [0, anvilH]
  ], lodSeg(16, 10));
  const anvilMesh = markNamedPart(makeMesh('tk_contact_anvil', anvilGeo, matBrass));
  anvilMesh.position.set(0, L.subTopY, L.contactZ);
  animGroup.add(anvilMesh);
  anvilGeo.dispose();

  const contactJewelGeo = makeLatheProfile([
    [0, 0], [0.0055 * S, 0], [0.0055 * S, 0.003 * S], [0.004 * S, 0.0042 * S], [0, 0.0045 * S]
  ], lodSeg(12, 8));
  const contactJewel = makeMesh('tk_contact_tip', contactJewelGeo, matSignal, false);
  contactJewel.position.set(0, L.subTopY + anvilH - 0.001 * S, L.contactZ);
  animGroup.add(contactJewel);
  contactJewelGeo.dispose();

  // Rear stop pad under the gap-adjustment screw
  const stopPadGeo = makeLatheProfile([
    [0, -0.003 * S], [0.009 * S, -0.003 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]
  ], lodSeg(12, 8));
  const stopPad = makeMesh('tk_rear_stop_pad', stopPadGeo, matBrass);
  stopPad.position.set(0, L.subTopY, L.rearScrewZ);
  animGroup.add(stopPad);
  stopPadGeo.dispose();

  // Helical return spring between subplate and lever arm
  const springBotY = L.subTopY - 0.002 * S;
  const springTopY = L.fulcrumY - 0.005 * S - keyPress * 0.004 * S;
  const springPts = [];
  const springTurns = 4.5;
  const springSamples = 36;
  const rSpring = 0.0095 * S;
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    springPts.push([
      Math.cos(ang) * rSpring,
      springBotY + (springTopY - springBotY) * t,
      L.springZ + Math.sin(ang) * rSpring
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0020 * S, lodSeg(36, 20), lodSeg(7, 6), { capEnds: true });
  const springMesh = markNamedPart(makeMesh('tk_return_spring', springGeo, matIron));
  animGroup.add(springMesh);
  springGeo.dispose();

  // Side knife-switch circuit closer on right flank (-X)
  const closerX = -L.subW * 0.36;
  const closerPostGeo = makeLatheProfile([
    [0, -0.003 * S], [0.008 * S, -0.003 * S], [0.0065 * S, 0.018 * S], [0.008 * S, 0.022 * S], [0, 0.023 * S]
  ], lodSeg(12, 8));
  const closerPost = makeMesh('tk_closer_post', closerPostGeo, matBrass);
  closerPost.position.set(closerX, L.subTopY, L.fulcrumZ + 0.008 * S);
  animGroup.add(closerPost);
  closerPostGeo.dispose();

  const closerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.007 * S, 0.005 * S, 0.068 * S, 0.0018 * S, { segments: 1, smoothness: 2.5 }
  ));
  const closerBar = markNamedPart(makeMesh('tk_circuit_closer', closerBarGeo, matBrass));
  closerBar.position.set(closerX, L.subTopY + 0.015 * S, L.fulcrumZ + 0.042 * S);
  closerBar.rotation.y = 0.12;
  animGroup.add(closerBar);
  closerBarGeo.dispose();

  const closerTabGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.008 * S, 0.008 * S], [0.007 * S, 0.015 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  const closerTab = makeMesh('tk_closer_tab', closerTabGeo, matBakelite);
  closerTab.position.set(closerX + 0.004 * S, L.subTopY + 0.015 * S, L.fulcrumZ + 0.072 * S);
  animGroup.add(closerTab);
  closerTabGeo.dispose();

  // --- 3. Hinged Telegraph Lever Mechanism (Zeroed Rest Pose + Offset Sink) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, L.fulcrumZ], {
    role: 'key_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-4, 10] },
    defaultOpenRatio: keyPress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [keyPress * L.leverMaxRad, 0, 0] });

  const rearRelZ = L.rearScrewZ - L.fulcrumZ - 0.014 * S;
  const frontRelZ = L.knobRelZ + 0.010 * S;
  const leverPts = [
    [rearRelZ, -0.006 * S],
    [0.015 * S, -0.008 * S],
    [frontRelZ, -0.005 * S],
    [frontRelZ, 0.006 * S],
    [0.015 * S, 0.010 * S],
    [-0.014 * S, 0.010 * S],
    [rearRelZ, 0.007 * S]
  ];
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    leverPts, 0.016 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }
  ));
  const leverArm = markNamedPart(makeMesh('tk_lever_arm', leverArmGeo, matBrass));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverHubGeo = makeLatheProfile([
    [0, -0.018 * S], [0.0125 * S, -0.018 * S], [0.0135 * S, -0.014 * S],
    [0.0135 * S, 0.014 * S], [0.0125 * S, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(16, 10));
  const leverHub = makeMesh('tk_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  // Upper brass contact stud aligned over anvil tip (rest gap ~0.0095*S, kisses anvil at keyPress=1.0)
  const upperStudLen = 0.0115 * S;
  const upperStudGeo = makeLatheProfile([
    [0, -upperStudLen], [0.005 * S, -upperStudLen], [0.006 * S, -upperStudLen + 0.003 * S],
    [0.006 * S, 0.003 * S], [0, 0.003 * S]
  ], lodSeg(12, 8));
  const upperStud = makeMesh('tk_upper_contact_stud', upperStudGeo, matBrass);
  upperStud.position.set(0, 0, L.contactZ - L.fulcrumZ);
  leverOffset.add(upperStud);
  upperStudGeo.dispose();

  // Knurled adjustment thumbscrews on lever (rear gap screw + mid spring tension screw)
  const thumbScrewGeo = makeLatheProfile([
    [0, -0.022 * S], [0.004 * S, -0.022 * S], [0.0045 * S, 0.014 * S],
    [0.0115 * S, 0.015 * S], [0.0125 * S, 0.020 * S], [0.0115 * S, 0.026 * S],
    [0.008 * S, 0.029 * S], [0, 0.030 * S]
  ], lodSeg(16, 10));
  const rearScrew = markNamedPart(makeMesh('tk_gap_adjust_screw', thumbScrewGeo, matBrass));
  rearScrew.position.set(0, 0.004 * S, L.rearScrewZ - L.fulcrumZ);
  leverOffset.add(rearScrew);

  const tensionScrew = markNamedPart(makeMesh('tk_tension_screw', thumbScrewGeo, matBrass));
  tensionScrew.position.set(0, 0.005 * S, L.springZ - L.fulcrumZ);
  tensionScrew.scale.set(0.88, 0.85, 0.88);
  leverOffset.add(tensionScrew);
  thumbScrewGeo.dispose();

  // Iconic Bakelite finger knob + Navy comfort skirt + brass stem
  const knobStemGeo = makeLatheProfile([
    [0, -0.003 * S], [0.0065 * S, -0.003 * S], [0.0055 * S, 0.016 * S], [0.008 * S, 0.019 * S], [0, 0.019 * S]
  ], lodSeg(14, 10));
  const knobStem = makeMesh('tk_knob_stem', knobStemGeo, matBrass);
  knobStem.position.set(0, 0.004 * S, L.knobRelZ);
  leverOffset.add(knobStem);
  knobStemGeo.dispose();

  const skirtGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0.001 * S], [0.036 * S, 0.0035 * S],
    [0.033 * S, 0.006 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(24, 14));
  const knobSkirt = markNamedPart(makeMesh('tk_finger_skirt', skirtGeo, matBakelite));
  knobSkirt.position.set(0, 0.015 * S, L.knobRelZ);
  leverOffset.add(knobSkirt);
  skirtGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.023 * S, 0.006 * S], [0.025 * S, 0.014 * S],
    [0.022 * S, 0.021 * S], [0.014 * S, 0.023 * S], [0.006 * S, 0.020 * S], [0, 0.019 * S]
  ], lodSeg(24, 14));
  const fingerKnob = markNamedPart(makeMesh('tk_finger_knob', knobGeo, matBakelite));
  fingerKnob.position.set(0, 0.020 * S, L.knobRelZ);
  leverOffset.add(fingerKnob);
  knobGeo.dispose();

  // --- 4. Rear Knurled Binding Posts & Copper Bus Leads ---
  const postBaseGeo = makeLatheProfile([
    [0, -0.004 * S], [0.014 * S, -0.004 * S], [0.014 * S, 0.006 * S], [0.011 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(14, 10));
  const postBodyGeo = makeLatheProfile([
    [0, 0.004 * S], [0.0075 * S, 0.004 * S], [0.0075 * S, 0.024 * S],
    [0.0125 * S, 0.026 * S], [0.0135 * S, 0.033 * S], [0.0125 * S, 0.040 * S],
    [0.008 * S, 0.043 * S], [0, 0.044 * S]
  ], lodSeg(16, 10));

  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const pBase = makeMesh(`tk_post_insulator_${tag}`, postBaseGeo, matBakelite);
    pBase.position.set(sx * L.postX, L.deckTopY, L.postZ);
    animGroup.add(pBase);

    const pBody = markNamedPart(makeMesh(`tk_binding_post_${tag}`, postBodyGeo, matBrass));
    pBody.position.set(sx * L.postX, L.deckTopY, L.postZ);
    animGroup.add(pBody);

    const leadPts = [
      [sx * L.postX, L.deckTopY + 0.009 * S, L.postZ],
      [sx * L.postX * 0.82, L.deckTopY + 0.006 * S, hasSounderCoil ? L.coilZ : L.fulcrumZ - 0.02 * S],
      [sx * (hasSounderCoil ? L.coilHalfX : L.subW * 0.25), L.deckTopY + 0.005 * S, hasSounderCoil ? L.coilZ + 0.01 * S : L.subZ]
    ];
    const leadGeo = makeTaperedTube(leadPts, 0.0032 * S, lodSeg(14, 8), lodSeg(8, 6), { profile: 'strap', aspect: 0.45, capEnds: true });
    const leadMesh = makeMesh(`tk_bus_lead_${tag}`, leadGeo, matCopper);
    animGroup.add(leadMesh);
    leadGeo.dispose();
  }
  postBaseGeo.dispose();
  postBodyGeo.dispose();

  // --- 5. Optional Twin Electromagnetic Sounder Coils & Signal Lamp ---
  if (hasSounderCoil) {
    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.coilHalfX * 2 + 0.048 * S, 0.012 * S, 0.056 * S, 0.004 * S, { segments: 2, smoothness: 2.5 }
    ));
    const yoke = markNamedPart(makeMesh('tk_sounder_yoke', yokeGeo, matIron));
    yoke.position.set(0, L.deckTopY + 0.004 * S, L.coilZ);
    animGroup.add(yoke);
    yokeGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.025 * S, 0.003 * S], [0.024 * S, 0.006 * S], [0, 0.006 * S]
    ], lodSeg(18, 12));
    const coilGeo = makeLatheProfile([
      [0, 0.004 * S], [0.020 * S, 0.004 * S], [0.0215 * S, L.coilH * 0.25],
      [0.0205 * S, L.coilH * 0.50], [0.0215 * S, L.coilH * 0.75],
      [0.020 * S, L.coilH - 0.004 * S], [0, L.coilH - 0.004 * S]
    ], lodSeg(18, 12));

    const coilBaseY = L.deckTopY + 0.008 * S;
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const fBot = makeMesh(`tk_coil_flange_bot_${tag}`, flangeGeo, matBrass);
      fBot.position.set(sx * L.coilHalfX, coilBaseY, L.coilZ);
      animGroup.add(fBot);

      const coil = markNamedPart(makeMesh(`tk_sounder_coil_${tag}`, coilGeo, matCopper));
      coil.position.set(sx * L.coilHalfX, coilBaseY, L.coilZ);
      animGroup.add(coil);

      const fTop = makeMesh(`tk_coil_flange_top_${tag}`, flangeGeo, matBrass);
      fTop.position.set(sx * L.coilHalfX, coilBaseY + L.coilH - 0.006 * S, L.coilZ);
      animGroup.add(fTop);
    }
    flangeGeo.dispose();
    coilGeo.dispose();

    // Brass sounder resonator bridge arching over both coils
    const bridgeY = coilBaseY + L.coilH + 0.016 * S;
    const pillarGeo = makeLatheProfile([
      [0, -0.003 * S], [0.007 * S, -0.003 * S], [0.0055 * S, L.coilH + 0.018 * S], [0.0075 * S, L.coilH + 0.022 * S], [0, L.coilH + 0.022 * S]
    ], lodSeg(12, 8));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const pil = makeMesh(`tk_bridge_pillar_${tag}`, pillarGeo, matBrass);
      pil.position.set(sx * (L.coilHalfX + 0.032 * S), L.deckTopY + 0.006 * S, L.coilZ);
      animGroup.add(pil);
    }
    pillarGeo.dispose();

    const bridgeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      (L.coilHalfX + 0.042 * S) * 2, 0.010 * S, 0.024 * S, 0.003 * S, { segments: 2, smoothness: 2.5 }
    ));
    const bridgeBar = markNamedPart(makeMesh('tk_sounder_bridge', bridgeBarGeo, matBrass));
    bridgeBar.position.set(0, bridgeY, L.coilZ);
    animGroup.add(bridgeBar);
    bridgeBarGeo.dispose();

    // Vintage signal indicator lamp mounted cleanly atop bridge center
    const lampBezelGeo = makeLatheProfile([
      [0, -0.003 * S], [0.015 * S, -0.003 * S], [0.016 * S, 0.005 * S], [0.013 * S, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(16, 10));
    const lampBezel = markNamedPart(makeMesh('tk_signal_bezel', lampBezelGeo, matBrass));
    lampBezel.position.set(0, bridgeY + 0.004 * S, L.coilZ);
    animGroup.add(lampBezel);
    lampBezelGeo.dispose();

    const lampCoreGeo = makeLatheProfile([
      [0, 0.004 * S], [0.0065 * S, 0.005 * S], [0.0075 * S, 0.014 * S], [0.005 * S, 0.021 * S], [0, 0.023 * S]
    ], lodSeg(14, 10));
    const lampCore = markNamedPart(makeMesh('tk_signal_core', lampCoreGeo, matSignal, false));
    lampCore.position.set(0, bridgeY + 0.004 * S, L.coilZ);
    animGroup.add(lampCore);
    lampCoreGeo.dispose();

    const lampDomeGeo = makeLatheProfile([
      [0, 0.006 * S], [0.0115 * S, 0.006 * S], [0.012 * S, 0.017 * S],
      [0.0095 * S, 0.025 * S], [0.0045 * S, 0.029 * S], [0, 0.030 * S]
    ], lodSeg(18, 12));
    const lampDome = markNamedPart(makeMesh('tk_signal_dome', lampDomeGeo, matGlass, false));
    lampDome.position.set(0, bridgeY + 0.004 * S, L.coilZ);
    animGroup.add(lampDome);
    lampDomeGeo.dispose();
  }

  // --- 6. Engraved Vintage Nameplate & Rear Terminal Legend Decals ---
  const matNameplate = makeCanvasDecal('mat_tk_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.plateInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = pal.plateInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('MODEL J-38', w * 0.5, h * 0.38, w - 96);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('• —  MORSE KEY  — •', w * 0.5, h * 0.70, w - 96);
  }, { width: 512, height: 192, roughness: 0.30, metalness: 0.35, transparent: false });
  mountSurfaceDecal('tk_front_nameplate', lowerPlinth, matNameplate, [L.baseW * 0.56, L.lowerH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const matLegend = makeCanvasDecal('mat_tk_legend', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plateBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.plateInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.plateInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('+   LINE   —', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25, transparent: false });
  mountSurfaceDecal('tk_rear_legend', upperPlinth, matLegend, [L.baseW * 0.38, 0.024 * S], {
    face: '+y',
    offsetUV: [0, L.baseL * 0.41],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('top_stack', leverOffset, [0, L.knobTopRelY, L.knobRelZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.subTopY + anvilH + 0.005 * S, L.contactZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.postX, L.postTopY, L.postZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.postX, L.postTopY, L.postZ], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_telegraph_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_telegraph_lever',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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