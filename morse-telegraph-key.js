// Asset: morse_telegraph_key | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tabletop brass straight Morse telegraph key with hinged lever, knurled binding posts, and optional twin sounder coils.

export const meta = {
  id: 'morse_telegraph_key',
  name: 'Morse Telegraph Key',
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
  affordances: ['placeable_surface', 'interactive_trigger', 'hinged_lever', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'telegraph', 'morse', 'brass', 'vintage', 'communication', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the hinged bakelite finger knob for small status markers or pickups',
    interior_socket: 'Rear brass terminal bay for line accessories or telemetry props',
    slot_1: 'Electrical anvil contact gap for spark or signal VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_walnut',
      options: ['brass_walnut', 'navy_nickel', 'military_bakelite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasSounderCoil: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Walnut Telegraph Key',
      values: { colorway: 'brass_walnut', accentColor: '', baseLength: 0.34, hasSounderCoil: true, keyPressed: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Key',
      values: { colorway: 'military_bakelite', accentColor: '', baseLength: 0.26, hasSounderCoil: false, keyPressed: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Station Relay Key',
      values: { colorway: 'brass_walnut', accentColor: '', baseLength: 0.44, hasSounderCoil: true, keyPressed: 0.4, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Signal Transmission',
      values: { colorway: 'navy_nickel', accentColor: '#FF9E2C', baseLength: 0.36, hasSounderCoil: true, keyPressed: 0.9, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Naval Straight Key',
      values: { colorway: 'navy_nickel', accentColor: '#00E5FF', baseLength: 0.38, hasSounderCoil: false, keyPressed: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_vacuum_radio',
    'telegraph_paper_tape_reel',
    'brass_desk_banker_lamp',
    'rotary_dial_telephone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_walnut', 'navy_nickel', 'military_bakelite'], 'brass_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseLength = clamp(options.baseLength, 0.26, 0.44, 0.34);
  const hasSounderCoil = options.hasSounderCoil !== undefined ? Boolean(options.hasSounderCoil) : true;
  const keyPressed = clamp(options.keyPressed, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseLength, hasSounderCoil, keyPressed, nightMode, scale: scaleVal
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
    brass_walnut:      { wood: '#6E4726', metal: '#D4A24C', steel: '#4A525E', copper: '#B86438', knob: '#232024', rubber: '#2C2E33', wire: '#8C382B', glow: '#FF9E2C' },
    navy_nickel:       { wood: '#2B3544', metal: '#B8C4D0', steel: '#3A4350', copper: '#C27442', knob: '#1D222B', rubber: '#252A32', wire: '#2F6FD6', glow: '#00E5FF' },
    military_bakelite: { wood: '#3E4637', metal: '#9E8C5A', steel: '#383E42', copper: '#A85D34', knob: '#3D261C', rubber: '#242726', wire: '#5A4A2E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseD = baseLength * S;
  const baseW = Math.max(0.185, baseLength * 0.58) * S;
  const footH = 0.014 * S;
  const plinthH = 0.032 * S;
  const capH = 0.012 * S;
  const plateH = 0.010 * S;
  const deckY = footH + plinthH + capH + plateH;
  const pivotZ = hasSounderCoil ? 0.010 * S : -0.025 * S;
  const pivotY = deckY + 0.044 * S;
  const leverFwdLen = baseD * 0.36;
  const leverRearLen = baseD * 0.14;
  const contactZ = pivotZ + leverFwdLen * 0.56;
  const anvilH = 0.022 * S;
  const anvilTopY = deckY + anvilH;
  const maxPressRad = 0.135;
  const contactGap = Math.max(0.008 * S, (contactZ - pivotZ) * Math.sin(maxPressRad));
  const rFoot = 0.018 * S;
  const rKnob = 0.032 * S;
  const rPost = 0.013 * S;
  const rCoil = 0.022 * S;
  const rLamp = 0.015 * S;
  const rScrew = 0.007 * S;
  const rWire = 0.0045 * S;
  const coilZ = -baseD * 0.26;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, capH, plateH, deckY,
    pivotZ, pivotY, leverFwdLen, leverRearLen, contactZ, anvilH, anvilTopY,
    maxPressRad, contactGap, rFoot, rKnob, rPost, rCoil, rLamp, rScrew, rWire,
    coilZ, smoothness
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_brass_body', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCopper = makeMat('mat_copper_coil', 'metal_hardware', {
    color: pal.copper, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88, microTexture: true, microKind: 'knurled_grip'
  });
  const matKnob = makeMat('mat_bakelite_knob', 'primary_surface', {
    color: pal.knob, roughness: 0.38, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.32
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matWire = makeMat('mat_cloth_wire', 'cloth_accent', {
    color: pal.wire, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_signal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_brass_body) matByName.mat_brass_body.color.set(p.metal);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_copper_coil) matByName.mat_copper_coil.color.set(p.copper);
    if (matByName.mat_bakelite_knob) matByName.mat_bakelite_knob.color.set(p.knob);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_cloth_wire) matByName.mat_cloth_wire.color.set(p.wire);
    if (matByName.mat_signal_glow) {
      matByName.mat_signal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_signal_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_signal_glow, gHex, 1.45);
    }
  });

  // 1. Primary Base: Rubber Feet + Stepped Hardwood Plinth + Brass Deck Plate
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.84, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`telegraph_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.010 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.95
  });
  const plinthMesh = markNamedPart(makeMesh('telegraph_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capW = L.baseW - 0.022 * S;
  const capD = L.baseD - 0.022 * S;
  const capGeo = makeRoundedBox(capW, L.capH + 0.006 * S, capD, 0.006 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.97
  });
  const capMesh = markNamedPart(makeMesh('telegraph_plinth_cap', capGeo, matWood));
  capMesh.position.set(0, L.footH + L.plinthH + L.capH * 0.5 - 0.003 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const plateW = capW - 0.022 * S;
  const plateD = capD - 0.024 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, L.plateH + 0.005 * S, plateD, 0.004 * S, {
    segments: 2, smoothness: 2.5
  }));
  const plateMesh = markNamedPart(makeMesh('telegraph_brass_plate', plateGeo, matMetal));
  plateMesh.position.set(0, L.footH + L.plinthH + L.capH + L.plateH * 0.5 - 0.0025 * S, 0);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0],
    [L.rScrew, 0],
    [L.rScrew, 0.004 * S],
    [L.rScrew * 0.72, 0.0065 * S],
    [0, 0.007 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const screw = makeMesh(`deck_screw_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, screwGeo, matSteel);
      screw.position.set(sx * (plateW * 0.5 - 0.015 * S), L.deckY - 0.001 * S, sz * (plateD * 0.5 - 0.016 * S));
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // Front Brass Nameplate Decal & Rear Spec Plate Decal
  const matFrontBadge = makeCanvasDecal('mat_telegraph_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MORSE MK-IV', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('• —  • — •  • • •', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('telegraph_front_plate_decal', plinthMesh, matFrontBadge, [0.105 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearBadge = makeCanvasDecal('mat_telegraph_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24201B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B89548';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#E0C070';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LINE 24V • NO. 042', w * 0.5, h * 0.5, w - 30);
  }, { width: 256, height: 80, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('telegraph_rear_plate_decal', plinthMesh, matRearBadge, [0.100 * S, 0.020 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Secondary Mechanics: Trunnion Saddle, Axle, Lower Anvil Contact, Binding Posts, Circuit Switch
  const trunnionHalfX = 0.024 * S;
  const trunnionH = (L.pivotY - L.deckY) + 0.012 * S;
  const trunnionProfile = [
    [-0.016 * S, 0],
    [0.016 * S, 0],
    [0.011 * S, trunnionH],
    [-0.011 * S, trunnionH]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionProfile, 0.013 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const knurlNutGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.011 * S, 0.003 * S],
    [0.011 * S, 0.009 * S],
    [0.008 * S, 0.011 * S],
    [0, 0.011 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const post = markNamedPart(makeMesh(`trunnion_post_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matMetal));
    post.position.set(sx * trunnionHalfX, L.deckY - 0.004 * S, L.pivotZ);
    animGroup.add(post);

    const lockNut = makeMesh(`trunnion_nut_${sx > 0 ? 'l' : 'r'}`, knurlNutGeo, matMetal);
    lockNut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    lockNut.position.set(sx * (trunnionHalfX + 0.006 * S), L.pivotY, L.pivotZ);
    animGroup.add(lockNut);
  }
  trunnionGeo.dispose();
  knurlNutGeo.dispose();

  makeStrutBetween(
    'trunnion_axle',
    [-trunnionHalfX - 0.004 * S, L.pivotY, L.pivotZ],
    [trunnionHalfX + 0.004 * S, L.pivotY, L.pivotZ],
    0.005 * S,
    matSteel,
    { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
  );

  // Lower Anvil Contact + Insulating Washer + Spark Core
  const anvilWasherGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.016 * S, 0.006 * S],
    [0.013 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const anvilWasher = makeMesh('anvil_insulator', anvilWasherGeo, matRubber);
  anvilWasher.position.set(0, L.deckY - 0.002 * S, L.contactZ);
  animGroup.add(anvilWasher);
  anvilWasherGeo.dispose();

  const anvilStudGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0],
    [0.009 * S, L.anvilH * 0.72],
    [0.012 * S, L.anvilH * 0.76],
    [0.011 * S, L.anvilH],
    [0, L.anvilH]
  ], 14);
  const anvilStud = markNamedPart(makeMesh('telegraph_anvil', anvilStudGeo, matMetal));
  anvilStud.position.set(0, L.deckY, L.contactZ);
  animGroup.add(anvilStud);
  anvilStudGeo.dispose();

  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const sparkCore = markNamedPart(makeMesh('telegraph_spark_core', sparkGeo, matGlow, false));
  sparkCore.position.set(0, L.anvilTopY + L.contactGap * 0.35, L.contactZ);
  animGroup.add(sparkCore);
  sparkGeo.dispose();

  // Coiled Return Spring under Lever
  const springPts = [];
  const springZ = L.pivotZ + 0.030 * S;
  const springY0 = L.deckY - 0.002 * S;
  const springY1 = L.pivotY - 0.006 * S;
  const springR = 0.009 * S;
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const ang = t * Math.PI * 2 * 4.5;
    springPts.push([Math.cos(ang) * springR, springY0 + (springY1 - springY0) * t, springZ + Math.sin(ang) * springR]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0022 * S, 28, 6);
  const springMesh = markNamedPart(makeMesh('return_coil_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  // Asymmetric Side Circuit-Closing Knife Switch (Right / -X side)
  const switchPivotX = -plateW * 0.33;
  const switchPivotZ = L.contactZ - 0.012 * S;
  const switchPostGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const switchPost = makeMesh('shorting_switch_post', switchPostGeo, matMetal);
  switchPost.position.set(switchPivotX, L.deckY - 0.002 * S, switchPivotZ);
  animGroup.add(switchPost);
  switchPostGeo.dispose();

  const switchArmPts = [
    [switchPivotX, L.deckY + 0.013 * S, switchPivotZ],
    [switchPivotX + 0.010 * S, L.deckY + 0.014 * S, switchPivotZ + 0.026 * S],
    [switchPivotX + 0.018 * S, L.deckY + 0.015 * S, switchPivotZ + 0.052 * S]
  ];
  const switchArmGeo = makeTaperedTube(switchArmPts, [0.0042 * S, 0.0038 * S, 0.0032 * S], 10, 8, { profile: 'strap', aspect: 0.45 });
  const switchArm = markNamedPart(makeMesh('shorting_switch_arm', switchArmGeo, matMetal));
  animGroup.add(switchArm);
  switchArmGeo.dispose();

  const switchBeadGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.003 * S], [0.010 * S, 0.009 * S], [0.007 * S, 0.015 * S], [0, 0.017 * S]
  ], 12);
  const switchBead = makeMesh('shorting_switch_knob', switchBeadGeo, matKnob);
  switchBead.position.set(switchPivotX + 0.018 * S, L.deckY + 0.010 * S, switchPivotZ + 0.052 * S);
  animGroup.add(switchBead);
  switchBeadGeo.dispose();

  // Twin Knurled Brass Binding Posts + Braided Cloth Lead Wires
  const bindingGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.05, 0],
    [L.rPost * 1.05, 0.006 * S],
    [L.rPost * 0.65, 0.008 * S],
    [L.rPost * 0.65, 0.016 * S],
    [L.rPost * 0.96, 0.018 * S],
    [L.rPost * 0.96, 0.030 * S],
    [L.rPost * 0.68, 0.033 * S],
    [0, 0.034 * S]
  ], 14);
  const bindZ = hasSounderCoil ? L.pivotZ - 0.030 * S : -plateD * 0.34;
  for (const sx of [-1, 1]) {
    const bx = sx * (plateW * 0.36);
    const post = markNamedPart(makeMesh(`binding_post_${sx > 0 ? 'l' : 'r'}`, bindingGeo, matMetal));
    post.position.set(bx, L.deckY - 0.002 * S, bindZ);
    animGroup.add(post);

    const wirePts = [
      [bx, L.deckY + 0.012 * S, bindZ],
      [bx * 0.92, L.deckY + 0.008 * S, bindZ - 0.032 * S],
      [sx * (plateW * 0.24), L.deckY + 0.005 * S, -plateD * 0.44],
      [sx * (plateW * 0.24), L.deckY - 0.006 * S, -plateD * 0.46]
    ];
    const wireGeo = makeTaperedTube(wirePts, L.rWire, 14, 8);
    const wireMesh = makeMesh(`lead_wire_${sx > 0 ? 'l' : 'r'}`, wireGeo, matWire);
    animGroup.add(wireMesh);
    wireGeo.dispose();
  }
  bindingGeo.dispose();

  // 3. Hinged Telegraph Lever Hierarchy (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pivotY, L.pivotZ], {
    role: 'key_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-6, 10] },
    defaultOpenRatio: keyPressed
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', {
    rot: [keyPressed * L.maxPressRad, 0, 0]
  });

  // Main Sculpted Brass Lever Bar (local Z spans -leverRearLen to +leverFwdLen)
  const leverProfile = [
    [-L.leverRearLen, -0.006 * S],
    [L.leverFwdLen * 0.12, -0.009 * S],
    [L.leverFwdLen * 0.72, -0.006 * S],
    [L.leverFwdLen + 0.010 * S, -0.004 * S],
    [L.leverFwdLen + 0.010 * S, 0.006 * S],
    [L.leverFwdLen * 0.68, 0.008 * S],
    [0.014 * S, 0.012 * S],
    [-0.014 * S, 0.012 * S],
    [-L.leverRearLen, 0.007 * S]
  ];
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leverProfile, 0.016 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.0025 * S, bevelSegments: 1
  }));
  const leverArm = markNamedPart(makeMesh('telegraph_lever_arm', leverArmGeo, matMetal));
  leverArm.position.set(0, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // Upper Contact Hammer under Lever
  const contactLocalZ = L.contactZ - L.pivotZ;
  const upperContactH = Math.max(0.010 * S, (L.pivotY - L.anvilTopY - L.contactGap));
  const upperContactGeo = makeLatheProfile([
    [0, -upperContactH],
    [0.006 * S, -upperContactH],
    [0.0075 * S, -upperContactH * 0.4],
    [0.008 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 12);
  const upperContact = makeMesh('lever_upper_contact', upperContactGeo, matSteel);
  upperContact.position.set(0, 0, contactLocalZ);
  leverOffset.add(upperContact);
  upperContactGeo.dispose();

  // Rear Tension Adjustment Thumbscrew on Lever Tail
  const adjScrewGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.0045 * S, -0.018 * S],
    [0.0045 * S, 0.018 * S],
    [0.011 * S, 0.020 * S],
    [0.011 * S, 0.028 * S],
    [0.008 * S, 0.031 * S],
    [0, 0.031 * S]
  ], 12);
  const adjScrew = markNamedPart(makeMesh('lever_tension_screw', adjScrewGeo, matMetal));
  adjScrew.position.set(0, 0, -L.leverRearLen * 0.72);
  leverOffset.add(adjScrew);
  adjScrewGeo.dispose();

  // Classic Bakelite Morse Finger Knob + Insulating Skirt + Top Cap Screw
  const knobStemY = 0.005 * S;
  const knobTopLocalY = knobStemY + 0.028 * S;
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.16, 0],
    [L.rKnob * 1.18, 0.004 * S],
    [L.rKnob * 0.65, 0.007 * S],
    [0, 0.007 * S]
  ], 20);
  const knobSkirt = makeMesh('telegraph_knob_skirt', skirtGeo, matRubber);
  knobSkirt.position.set(0, knobStemY - 0.002 * S, L.leverFwdLen);
  leverOffset.add(knobSkirt);
  skirtGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.42, 0],
    [L.rKnob * 0.46, 0.009 * S],
    [L.rKnob * 0.98, 0.014 * S],
    [L.rKnob, 0.022 * S],
    [L.rKnob * 0.88, 0.027 * S],
    [L.rKnob * 0.30, 0.028 * S],
    [0, 0.028 * S]
  ], 22);
  const fingerKnob = markNamedPart(makeMesh('telegraph_finger_knob', knobGeo, matKnob));
  fingerKnob.position.set(0, knobStemY, L.leverFwdLen);
  leverOffset.add(fingerKnob);
  knobGeo.dispose();

  const capNutGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0], [0.008 * S, 0.003 * S], [0.005 * S, 0.005 * S], [0, 0.005 * S]
  ], 12);
  const knobCapNut = makeMesh('telegraph_knob_cap', capNutGeo, matMetal);
  knobCapNut.position.set(0, knobTopLocalY - 0.001 * S, L.leverFwdLen);
  leverOffset.add(knobCapNut);
  capNutGeo.dispose();

  // 4. Optional Structure: Twin Copper Electromagnetic Sounder Coils + Yoke + Pilot Signal Lamp
  if (hasSounderCoil) {
    const coilSpanX = 0.030 * S;
    const coilH = 0.056 * S;
    const coilBaseY = L.deckY;
    const bobbinGeo = makeLatheProfile([
      [0, 0],
      [L.rCoil * 1.12, 0],
      [L.rCoil * 1.12, 0.006 * S],
      [L.rCoil * 0.96, 0.008 * S],
      [L.rCoil * 1.00, 0.016 * S],
      [L.rCoil * 0.96, 0.024 * S],
      [L.rCoil * 1.00, 0.032 * S],
      [L.rCoil * 0.96, 0.040 * S],
      [L.rCoil * 1.00, 0.048 * S],
      [L.rCoil * 1.12, 0.050 * S],
      [L.rCoil * 1.12, coilH],
      [0, coilH]
    ], 18);
    const flangeGeo = makeLatheProfile([
      [0, 0], [L.rCoil * 1.16, 0], [L.rCoil * 1.16, 0.006 * S], [0, 0.006 * S]
    ], 18);

    for (const sx of [-1, 1]) {
      const cx = sx * coilSpanX;
      const coil = markNamedPart(makeMesh(`sounder_coil_${sx > 0 ? 'l' : 'r'}`, bobbinGeo, matCopper));
      coil.position.set(cx, coilBaseY - 0.002 * S, L.coilZ);
      animGroup.add(coil);

      const topFlange = makeMesh(`sounder_flange_top_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
      topFlange.position.set(cx, coilBaseY + coilH - 0.006 * S, L.coilZ);
      animGroup.add(topFlange);

      const botFlange = makeMesh(`sounder_flange_bot_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
      botFlange.position.set(cx, coilBaseY - 0.002 * S, L.coilZ);
      animGroup.add(botFlange);
    }
    bobbinGeo.dispose();
    flangeGeo.dispose();

    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(coilSpanX * 2 + L.rCoil * 2.2, 0.012 * S, 0.024 * S, 0.003 * S, {
      segments: 2, smoothness: 2.4
    }));
    const sounderBridge = markNamedPart(makeMesh('sounder_bridge', bridgeGeo, matSteel));
    sounderBridge.position.set(0, coilBaseY + coilH + 0.004 * S, L.coilZ);
    animGroup.add(sounderBridge);
    bridgeGeo.dispose();

    const bridgeScrewGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0], [0.006 * S, 0.012 * S], [0.012 * S, 0.014 * S], [0.012 * S, 0.022 * S], [0, 0.024 * S]
    ], 12);
    const bridgeScrew = makeMesh('sounder_center_screw', bridgeScrewGeo, matMetal);
    bridgeScrew.position.set(0, coilBaseY + coilH + 0.008 * S, L.coilZ);
    animGroup.add(bridgeScrew);
    bridgeScrewGeo.dispose();

    // Asymmetric Vintage Signal Pilot Lamp on Rear-Left (+X) Corner
    const lampX = coilSpanX + L.rCoil * 1.45;
    const lampZ = L.coilZ - 0.010 * S;
    const lampBaseGeo = makeLatheProfile([
      [0, 0],
      [L.rLamp * 1.18, 0],
      [L.rLamp * 1.12, 0.010 * S],
      [L.rLamp * 0.92, 0.022 * S],
      [L.rLamp * 1.05, 0.026 * S],
      [L.rLamp * 1.05, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    const lampHousing = markNamedPart(makeMesh('signal_lamp_housing', lampBaseGeo, matMetal));
    lampHousing.position.set(lampX, L.deckY - 0.002 * S, lampZ);
    animGroup.add(lampHousing);
    lampBaseGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0],
      [L.rLamp * 0.84, 0],
      [L.rLamp * 0.88, 0.008 * S],
      [L.rLamp * 0.72, 0.018 * S],
      [L.rLamp * 0.36, 0.024 * S],
      [0, 0.026 * S]
    ], 16);
    const lampBulb = markNamedPart(makeMesh('signal_lamp_bulb', bulbGeo, matGlow, false));
    lampBulb.position.set(lampX, L.deckY + 0.028 * S, lampZ);
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  // 5. Strongly-Bound Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, knobTopLocalY + 0.004 * S, L.leverFwdLen], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.012 * S, -plateD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.anvilTopY + L.contactGap * 0.5, L.contactZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_telegraph_body',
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