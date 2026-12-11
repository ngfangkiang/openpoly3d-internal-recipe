// Asset: spotting_scope_tripod | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Field spotting scope on 3-stage telescoping tripod with fluid pan-tilt head,
// 45-degree angled eyepiece, optical glass lenses, and optional finder/sunshade/pouch kit.

export const meta = {
  id: 'spotting_scope_tripod',
  name: 'Spotting Scope Tripod',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.54,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'observation_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'spotting_scope', 'tripod', 'optics', 'birdwatching', 'ranger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    optic_rail: 'Top accessory shoe on the spotting scope for a finder sight, compass, or mini rangefinder',
    slot_1: 'Counterweight hook beneath the tripod center column for hanging a field pack or lantern',
    top_stack: 'Top crown of the scope housing for mounting small status props or trail markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ranger_olive',
      options: ['ranger_olive', 'alpine_slate', 'expedition_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasFieldAccessoryKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Field Scope',
      values: { colorway: 'ranger_olive', accentColor: '', tripodHeight: 1.28, hasFieldAccessoryKit: true, tiltAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Hideout Tripod',
      values: { colorway: 'alpine_slate', accentColor: '', tripodHeight: 0.95, hasFieldAccessoryKit: false, tiltAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Summit Observation Rig',
      values: { colorway: 'expedition_tan', accentColor: '', tripodHeight: 1.55, hasFieldAccessoryKit: true, tiltAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Optics',
      values: { colorway: 'alpine_slate', accentColor: '#00E5FF', tripodHeight: 1.32, hasFieldAccessoryKit: true, tiltAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Trail Scope',
      values: { colorway: 'expedition_tan', accentColor: '#FF9E2C', tripodHeight: 1.15, hasFieldAccessoryKit: false, tiltAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'trail_ranger_backpack',
    'field_binoculars_case',
    'camping_folding_stool',
    'brass_compass_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ranger_olive', 'alpine_slate', 'expedition_tan'], 'ranger_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.95, 1.55, 1.28);
  const hasFieldAccessoryKit = options.hasFieldAccessoryKit !== undefined ? Boolean(options.hasFieldAccessoryKit) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasFieldAccessoryKit, tiltAmount, nightMode, scale: scaleVal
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
    ranger_olive:   { body: '#3B5E47', alloy: '#363E47', brass: '#D4A24C', grip: '#252A30', pouch: '#7B5836', glass: '#64C8E8', glow: '#39E68B' },
    alpine_slate:   { body: '#495869', alloy: '#2E343D', brass: '#C2CDD9', grip: '#20242B', pouch: '#4F5A66', glass: '#7CCBF2', glow: '#00E5FF' },
    expedition_tan: { body: '#9E7B52', alloy: '#3B3733', brass: '#DCAA4B', grip: '#2C2622', pouch: '#6A472B', glass: '#74D2C4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.ranger_olive;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tripodH = tripodHeight * S;
  const apexY = tripodH * 0.80;
  const spreaderY = tripodH * 0.44;
  const colBotY = spreaderY - 0.07 * S;
  const footSpreadR = tripodH * 0.33;
  const rFoot = 0.024 * S;
  const footH = 0.026 * S;
  const rHub = 0.068 * S;
  const hubH = 0.056 * S;
  const rCol = 0.023 * S;
  const rLegUpper = 0.0185 * S;
  const rLegMid = 0.015 * S;
  const rLegLower = 0.0118 * S;
  const rPan = 0.050 * S;
  const panH = 0.044 * S;
  const tiltAxisY = panH + 0.054 * S;
  const scopeCenterY = 0.092 * S;
  const rObj = 0.062 * S;
  const rCollar = 0.052 * S;
  const scopeLen = 0.42 * S;
  const tiltRad = tiltAmount * 0.44;

  const L = strictLayout({
    S, tripodH, apexY, spreaderY, colBotY, footSpreadR,
    rFoot, footH, rHub, hubH, rCol, rLegUpper, rLegMid, rLegLower,
    rPan, panH, tiltAxisY, scopeCenterY, rObj, rCollar, scopeLen, tiltRad,
    hasFieldAccessoryKit: hasFieldAccessoryKit ? 1 : 0
  });

  const matBody = makeMat('mat_scope_body', 'primary_surface', {
    color: pal.body, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matAlloy = makeMat('mat_tripod_alloy', 'secondary_trim', {
    color: pal.alloy, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_scope_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_scope_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matPouch = makeMat('mat_field_pouch', 'cloth_accent', {
    color: pal.pouch, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_optic_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.16,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_scope_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scope_body) matByName.mat_scope_body.color.set(p.body);
    if (matByName.mat_tripod_alloy) matByName.mat_tripod_alloy.color.set(p.alloy);
    if (matByName.mat_scope_brass) matByName.mat_scope_brass.color.set(p.brass);
    if (matByName.mat_scope_grip) matByName.mat_scope_grip.color.set(p.grip);
    if (matByName.mat_field_pouch) matByName.mat_field_pouch.color.set(p.pouch);
    if (matByName.mat_optic_glass) matByName.mat_optic_glass.color.set(p.glass);
    if (matByName.mat_scope_glow) {
      matByName.mat_scope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scope_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_scope_glow, gHex, 1.35);
    }
  });

  const tripodGroup = makeGroup('tripod_legs_group');
  animGroup.add(tripodGroup);

  // Spider apex hub & center column
  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.hubH * 0.5],
    [L.rHub * 0.86, -L.hubH * 0.5],
    [L.rHub, -L.hubH * 0.18],
    [L.rHub, L.hubH * 0.22],
    [L.rHub * 0.82, L.hubH * 0.5],
    [0, L.hubH * 0.5]
  ], lodSeg(18, 12)));
  const hubMesh = markNamedPart(makeMesh('tripod_spider_hub', hubGeo, matAlloy));
  hubMesh.position.set(0, L.apexY, 0);
  tripodGroup.add(hubMesh);
  hubGeo.dispose();

  const colGeo = makeLatheProfile([
    [0, L.colBotY],
    [L.rCol * 1.15, L.colBotY],
    [L.rCol * 1.15, L.colBotY + 0.022 * S],
    [L.rCol, L.colBotY + 0.026 * S],
    [L.rCol, L.tripodH + 0.008 * S],
    [0, L.tripodH + 0.008 * S]
  ], lodSeg(14, 10));
  const colMesh = markNamedPart(makeMesh('tripod_center_column', colGeo, matAlloy));
  tripodGroup.add(colMesh);
  colGeo.dispose();

  const elevCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCol * 1.65, 0],
    [L.rCol * 1.72, 0.016 * S],
    [L.rCol * 1.62, 0.038 * S],
    [0, 0.038 * S]
  ], lodSeg(14, 10)));
  const elevCollar = makeMesh('column_lock_collar', elevCollarGeo, matGrip);
  elevCollar.position.set(0, L.apexY + L.hubH * 0.45, 0);
  tripodGroup.add(elevCollar);
  elevCollarGeo.dispose();

  const spreaderCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.020 * S],
    [L.rCol * 1.75, -0.020 * S],
    [L.rCol * 1.85, 0],
    [L.rCol * 1.75, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10)));
  const spreaderCollar = makeMesh('tripod_spreader_hub', spreaderCollarGeo, matAlloy);
  spreaderCollar.position.set(0, L.spreaderY, 0);
  tripodGroup.add(spreaderCollar);
  spreaderCollarGeo.dispose();

  // Counterweight J-hook beneath center column
  const hookPts = [
    [0, L.colBotY + 0.006 * S, 0],
    [0, L.colBotY - 0.028 * S, 0],
    [0.018 * S, L.colBotY - 0.044 * S, 0],
    [0.024 * S, L.colBotY - 0.024 * S, 0]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0055 * S, 10, 6, { capEnds: true });
  const hookMesh = makeMesh('column_counterweight_hook', hookGeo, matBrass);
  tripodGroup.add(hookMesh);
  hookGeo.dispose();

  // 3 telescoping tripod legs (1 forward +Z, 2 splayed back-left / back-right)
  const legAngles = [0, (2 * Math.PI) / 3, (4 * Math.PI) / 3];
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.96, L.footH * 0.55],
    [L.rFoot * 0.65, L.footH],
    [0, L.footH]
  ], lodSeg(12, 8));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.044 * S, 0.046 * S, 0.008 * S, 1, 2.4));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.4));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.030 * S, 0.014 * S, 0.004 * S, 1, 2.4));

  const lerp3 = (a, b, t) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const pTop = [sx * L.rHub * 0.92, L.apexY - 0.008 * S, sz * L.rHub * 0.92];
    const pBot = [sx * L.footSpreadR, L.footH * 0.62, sz * L.footSpreadR];
    const pJoint1 = lerp3(pTop, pBot, 0.38);
    const pJoint2 = lerp3(pTop, pBot, 0.72);
    const pGripA = lerp3(pTop, pBot, 0.07);
    const pGripB = lerp3(pTop, pBot, 0.28);
    const pSpreadLeg = lerp3(pTop, pBot, 0.46);

    const clevis = makeMesh(`tripod_clevis_${i + 1}`, clevisGeo, matAlloy);
    clevis.position.set(sx * L.rHub * 0.88, L.apexY - 0.006 * S, sz * L.rHub * 0.88);
    clevis.rotation.y = ang;
    tripodGroup.add(clevis);

    const bolt = makeMesh(`tripod_clevis_bolt_${i + 1}`, new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.048 * S, 8), matBrass);
    bolt.position.set(pTop[0], pTop[1], pTop[2]);
    bolt.rotation.set(0, ang, Math.PI / 2);
    tripodGroup.add(bolt);

    makeStrutBetween(`tripod_leg_${i + 1}_upper`, pTop, pJoint1, [L.rLegUpper, L.rLegUpper * 0.96], matAlloy, {
      embed: 0.018 * S, radialSeg: 10, parent: tripodGroup
    });
    makeStrutBetween(`tripod_leg_${i + 1}_grip`, pGripA, pGripB, L.rLegUpper * 1.24, matGrip, {
      embed: 0.004 * S, radialSeg: 10, parent: tripodGroup
    });
    makeStrutBetween(`tripod_leg_${i + 1}_mid`, pJoint1, pJoint2, [L.rLegMid, L.rLegMid * 0.95], matBody, {
      embed: 0.018 * S, radialSeg: 10, parent: tripodGroup
    });
    makeStrutBetween(`tripod_leg_${i + 1}_lower`, pJoint2, pBot, [L.rLegLower, L.rLegLower * 0.92], matAlloy, {
      embed: 0.018 * S, radialSeg: 10, parent: tripodGroup
    });

    for (const [ci, pt] of [[1, pJoint1], [2, pJoint2]]) {
      const clampMesh = makeMesh(`tripod_leg_${i + 1}_clamp_${ci}`, clampGeo, matGrip);
      clampMesh.position.set(pt[0], pt[1], pt[2]);
      clampMesh.rotation.y = ang;
      tripodGroup.add(clampMesh);

      const latchMesh = makeMesh(`tripod_leg_${i + 1}_latch_${ci}`, latchGeo, matBrass);
      latchMesh.position.set(pt[0] + sx * 0.024 * S, pt[1], pt[2] + sz * 0.024 * S);
      latchMesh.rotation.y = ang;
      tripodGroup.add(latchMesh);
    }

    makeStrutBetween(
      `tripod_spreader_${i + 1}`,
      [sx * L.rCol * 1.45, L.spreaderY, sz * L.rCol * 1.45],
      pSpreadLeg,
      0.0085 * S,
      matAlloy,
      { embed: 0.014 * S, radialSeg: 8, parent: tripodGroup }
    );

    const footMesh = makeMesh(`tripod_foot_${i + 1}`, footGeo, matGrip);
    footMesh.position.set(sx * L.footSpreadR, 0, sz * L.footSpreadR);
    tripodGroup.add(footMesh);
  }
  footGeo.dispose(); clevisGeo.dispose(); clampGeo.dispose(); latchGeo.dispose();

  // Optional hanging counterweight field pouch
  if (hasFieldAccessoryKit) {
    const pouchTopY = L.colBotY - 0.032 * S;
    const strapGeo = makeTaperedTube([
      [0, pouchTopY + 0.004 * S, 0],
      [0, pouchTopY - 0.055 * S, 0]
    ], 0.008 * S, 6, 6, { profile: 'strap', capEnds: true });
    const strapMesh = makeMesh('counterweight_pouch_strap', strapGeo, matGrip);
    tripodGroup.add(strapMesh);
    strapGeo.dispose();

    const pouchBodyGeo = makeRoundedBox(0.14 * S, 0.16 * S, 0.095 * S, 0.022 * S, 2, 2.35, 0.92);
    const pouchBody = markNamedPart(makeMesh('counterweight_field_pouch', pouchBodyGeo, matPouch));
    pouchBody.position.set(0, pouchTopY - 0.125 * S, 0);
    tripodGroup.add(pouchBody);
    pouchBodyGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.146 * S, 0.055 * S, 0.102 * S, 0.014 * S, 2, 2.4);
    const pouchFlap = makeMesh('counterweight_pouch_flap', pouchFlapGeo, matPouch);
    pouchFlap.position.set(0, pouchTopY - 0.068 * S, 0.004 * S);
    tripodGroup.add(pouchFlap);
    pouchFlapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.012 * S, 0.004 * S, 1, 2.8));
    const buckle = makeMesh('counterweight_pouch_buckle', buckleGeo, matBrass);
    buckle.position.set(0, pouchTopY - 0.092 * S, 0.054 * S);
    tripodGroup.add(buckle);
    buckleGeo.dispose();
  }

  // Fluid Pan-Tilt Head (Y-Yaw pan_head_pivot -> X-Pitch lever_pivot)
  const panHeadPivot = markNamedPart(mountPivotAtLocal('pan_head_pivot', animGroup, [0, L.tripodH, 0], {
    role: 'pan_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const panDrumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPan, 0],
    [L.rPan * 1.04, L.panH * 0.25],
    [L.rPan * 0.96, L.panH * 0.80],
    [L.rPan * 0.88, L.panH],
    [0, L.panH]
  ], lodSeg(18, 12)));
  const panDrum = markNamedPart(makeMesh('fluid_head_pan_base', panDrumGeo, matAlloy));
  panHeadPivot.add(panDrum);
  panDrumGeo.dispose();

  const panKnobGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.016 * S, 0.018 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 10);
  const panKnob = makeMesh('pan_lock_knob', panKnobGeo, matBrass);
  panKnob.rotation.z = -Math.PI / 2;
  panKnob.position.set(L.rPan * 0.90, L.panH * 0.50, 0);
  panHeadPivot.add(panKnob);
  panKnobGeo.dispose();

  // Spirit level bezel on left side of pan head
  const levelBezelGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.5);
  const levelBezel = makeMesh('spirit_level_bezel', levelBezelGeo, matGrip);
  levelBezel.position.set(-L.rPan * 0.96, L.panH * 0.65, 0);
  panHeadPivot.add(levelBezel);
  levelBezelGeo.dispose();

  const levelBubble = makeMesh('spirit_level_bubble', new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.024 * S, 8), matGlow, false);
  levelBubble.rotation.x = Math.PI / 2;
  levelBubble.position.set(-L.rPan * 0.96, L.panH * 0.72, 0);
  panHeadPivot.add(levelBubble);

  // Twin U-cradle trunnion cheeks
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.034 * S, 0],
    [0.034 * S, 0],
    [0.026 * S, 0.068 * S],
    [-0.026 * S, 0.068 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`head_trunnion_cheek_${sideTag}`, cheekGeo, matAlloy);
    cheek.position.set(sx * 0.038 * S, L.panH - 0.006 * S, 0);
    panHeadPivot.add(cheek);
  }
  cheekGeo.dispose();

  const tensionCapGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.012 * S],
    [0.018 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 12);
  const tensionCap = makeMesh('tilt_tension_dial', tensionCapGeo, matBrass);
  tensionCap.rotation.z = -Math.PI / 2;
  tensionCap.position.set(0.044 * S, L.tiltAxisY, 0);
  panHeadPivot.add(tensionCap);
  tensionCapGeo.dispose();

  // Tilt Cradle + Pan-Handle Lever Pivot (Zeroed Rest Pose; preview tilt in leverOffset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', panHeadPivot, [0, L.tiltAxisY, 0], {
    role: 'tilt_cradle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 30] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  // Quick-release dovetail cradle + safety latch
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.034 * S, 0.11 * S, 0.008 * S, 1, 2.6));
  const cradleMesh = markNamedPart(makeMesh('head_tilt_cradle', cradleGeo, matAlloy));
  cradleMesh.position.set(0, 0.006 * S, 0);
  leverOffset.add(cradleMesh);
  cradleGeo.dispose();

  const qrPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.095 * S, 0.004 * S, 1, 2.8));
  const qrPlate = makeMesh('quick_release_plate', qrPlateGeo, matBrass);
  qrPlate.position.set(0, 0.028 * S, 0);
  leverOffset.add(qrPlate);
  qrPlateGeo.dispose();

  // Ergonomic pan-tilt handle arm & ribbed rubber grip
  const handleStart = [-0.036 * S, -0.004 * S, -0.022 * S];
  const handleMid = [-0.058 * S, -0.055 * S, -0.145 * S];
  const handleEnd = [-0.068 * S, -0.105 * S, -0.255 * S];
  makeStrutBetween('pan_handle_arm', handleStart, handleMid, 0.0085 * S, matAlloy, {
    embed: 0.012 * S, radialSeg: 8, parent: leverOffset
  });
  makeStrutBetween('pan_handle_grip', handleMid, handleEnd, [0.0145 * S, 0.0165 * S], matGrip, {
    embed: 0.014 * S, radialSeg: 10, parent: leverOffset
  });

  // Scope tripod mounting foot & rotating tripod collar
  const scopeFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.5));
  const scopeFoot = makeMesh('scope_mounting_foot', scopeFootGeo, matAlloy);
  scopeFoot.position.set(0, 0.054 * S, 0);
  leverOffset.add(scopeFoot);
  scopeFootGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S],
    [L.rCollar, -0.026 * S],
    [L.rCollar * 1.04, 0],
    [L.rCollar, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(18, 12)));
  const collarMesh = markNamedPart(makeMesh('scope_tripod_collar', collarGeo, matAlloy));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.scopeCenterY, 0);
  leverOffset.add(collarMesh);
  collarGeo.dispose();

  // Main Spotting Scope Optical Tube (Lathe +Y rotated +90 deg X -> +Z forward)
  const tubeProfile = [
    [0, -0.165 * S],
    [0.038 * S, -0.165 * S],
    [0.044 * S, -0.145 * S],
    [0.045 * S, -0.045 * S],
    [0.047 * S, -0.035 * S],
    [0.047 * S, 0.052 * S],
    [0.054 * S, 0.088 * S],
    [L.rObj, 0.165 * S],
    [L.rObj * 1.02, 0.228 * S],
    [L.rObj * 0.94, 0.238 * S],
    [L.rObj * 0.84, 0.238 * S],
    [L.rObj * 0.84, 0.212 * S],
    [0, 0.212 * S]
  ];
  const scopeTubeGeo = makeLatheProfile(tubeProfile, lodSeg(22, 14));
  const scopeTube = markNamedPart(makeMesh('spotting_scope_barrel', scopeTubeGeo, matBody));
  scopeTube.rotation.x = Math.PI / 2;
  scopeTube.position.set(0, L.scopeCenterY, 0);
  leverOffset.add(scopeTube);
  scopeTubeGeo.dispose();

  // Tactile dual-speed focus ring & brass accent band
  const focusRingGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.0525 * S, -0.022 * S],
    [0.054 * S, 0],
    [0.0525 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(20, 12));
  const focusRing = markNamedPart(makeMesh('scope_focus_ring', focusRingGeo, matGrip));
  focusRing.rotation.x = Math.PI / 2;
  focusRing.position.set(0, L.scopeCenterY, 0.048 * S);
  leverOffset.add(focusRing);
  focusRingGeo.dispose();

  const accentBandGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rObj * 1.035, -0.008 * S],
    [L.rObj * 1.035, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(20, 12));
  const accentBand = makeMesh('scope_objective_brass_ring', accentBandGeo, matBrass);
  accentBand.rotation.x = Math.PI / 2;
  accentBand.position.set(0, L.scopeCenterY, 0.198 * S);
  leverOffset.add(accentBand);
  accentBandGeo.dispose();

  // Convex Multi-Coated Objective Glass Lens
  const objLensGeo = makeLatheProfile([
    [0, 0],
    [L.rObj * 0.83, 0],
    [L.rObj * 0.83, 0.006 * S],
    [L.rObj * 0.56, 0.015 * S],
    [0, 0.019 * S]
  ], lodSeg(18, 12));
  const objLens = markNamedPart(makeMesh('scope_objective_lens', objLensGeo, matGlass, false));
  objLens.rotation.x = Math.PI / 2;
  objLens.position.set(0, L.scopeCenterY, 0.214 * S);
  leverOffset.add(objLens);
  objLensGeo.dispose();

  // 45-Degree Angled Eyepiece Assembly (Iconic Spotting Scope Rear)
  const eyepieceGroup = makeGroup('angled_eyepiece_group');
  eyepieceGroup.position.set(0, L.scopeCenterY + 0.012 * S, -0.145 * S);
  eyepieceGroup.rotation.x = -Math.PI * 0.25;
  leverOffset.add(eyepieceGroup);

  const prismShoulderGeo = makeRoundedBox(0.068 * S, 0.068 * S, 0.072 * S, 0.014 * S, 2, 2.3);
  const prismShoulder = makeMesh('eyepiece_prism_housing', prismShoulderGeo, matBody);
  prismShoulder.position.set(0, 0.010 * S, -0.012 * S);
  eyepieceGroup.add(prismShoulder);
  prismShoulderGeo.dispose();

  const eyeBarrelGeo = makeLatheProfile([
    [0, 0],
    [0.029 * S, 0],
    [0.032 * S, 0.025 * S],
    [0.028 * S, 0.062 * S],
    [0.031 * S, 0.088 * S],
    [0.024 * S, 0.095 * S],
    [0.019 * S, 0.095 * S],
    [0.019 * S, 0.082 * S],
    [0, 0.082 * S]
  ], lodSeg(16, 10));
  const eyeBarrel = markNamedPart(makeMesh('scope_eyepiece_barrel', eyeBarrelGeo, matGrip));
  eyeBarrel.rotation.x = -Math.PI / 2;
  eyeBarrel.position.set(0, 0.010 * S, -0.036 * S);
  eyepieceGroup.add(eyeBarrel);
  eyeBarrelGeo.dispose();

  const zoomBandGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.0335 * S, -0.010 * S],
    [0.0335 * S, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(16, 10));
  const zoomBand = makeMesh('eyepiece_zoom_ring', zoomBandGeo, matBrass);
  zoomBand.rotation.x = -Math.PI / 2;
  zoomBand.position.set(0, 0.010 * S, -0.068 * S);
  eyepieceGroup.add(zoomBand);
  zoomBandGeo.dispose();

  const eyeLensGeo = makeLatheProfile([
    [0, 0],
    [0.0185 * S, 0],
    [0.012 * S, 0.005 * S],
    [0, 0.007 * S]
  ], 12);
  const eyeLens = makeMesh('scope_ocular_lens', eyeLensGeo, matGlass, false);
  eyeLens.rotation.x = -Math.PI / 2;
  eyeLens.position.set(0, 0.010 * S, -0.120 * S);
  eyepieceGroup.add(eyeLens);
  eyeLensGeo.dispose();

  // Side fine-focus knob (+X) & spec plate (-X) for hero asymmetry
  const fineKnobGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.018 * S, 0.014 * S],
    [0.014 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const fineKnob = makeMesh('scope_fine_focus_knob', fineKnobGeo, matBrass);
  fineKnob.rotation.z = -Math.PI / 2;
  fineKnob.position.set(0.044 * S, L.scopeCenterY + 0.004 * S, -0.092 * S);
  leverOffset.add(fineKnob);
  fineKnobGeo.dispose();

  const badgeHostGeo = makeRoundedBox(0.014 * S, 0.038 * S, 0.084 * S, 0.004 * S, 1, 2.6);
  const badgeHost = makeMesh('scope_spec_plate_host', badgeHostGeo, matAlloy);
  badgeHost.position.set(-0.044 * S, L.scopeCenterY + 0.004 * S, -0.088 * S);
  leverOffset.add(badgeHost);
  badgeHostGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_scope_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('20-60x85 ED', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#8FB9A8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FIELD OPTICS', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('scope_spec_decal', badgeHost, matSpecDecal, [0.072 * S, 0.030 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: leverOffset
  });

  // Compact illuminated telemetry module on +X prism flank (night_or_state accent)
  const oledHostGeo = makeRoundedBox(0.014 * S, 0.030 * S, 0.048 * S, 0.004 * S, 1, 2.6);
  const oledHost = makeMesh('scope_rangefinder_module', oledHostGeo, matGrip);
  oledHost.position.set(0.044 * S, L.scopeCenterY + 0.020 * S, -0.042 * S);
  leverOffset.add(oledHost);
  oledHostGeo.dispose();

  const oledLed = makeMesh('scope_rangefinder_led', new THREE.BoxGeometry(0.004 * S, 0.014 * S, 0.028 * S), matGlow, false);
  oledLed.position.set(0.051 * S, L.scopeCenterY + 0.020 * S, -0.042 * S);
  leverOffset.add(oledLed);

  // Conditional Structure Knob: Extended Sunshade Hood + Flip Cap + Red-Dot Finder Sight
  if (hasFieldAccessoryKit) {
    const sunshadeGeo = makeLatheProfile([
      [0, 0],
      [L.rObj * 1.07, 0],
      [L.rObj * 1.07, 0.078 * S],
      [L.rObj * 0.98, 0.082 * S],
      [L.rObj * 0.94, 0.082 * S],
      [L.rObj * 0.94, 0.012 * S],
      [0, 0.012 * S]
    ], lodSeg(20, 12));
    const sunshade = markNamedPart(makeMesh('scope_retractable_sunshade', sunshadeGeo, matGrip));
    sunshade.rotation.x = Math.PI / 2;
    sunshade.position.set(0, L.scopeCenterY, 0.214 * S);
    leverOffset.add(sunshade);
    sunshadeGeo.dispose();

    const flipCapGeo = makeLatheProfile([
      [0, 0],
      [L.rObj * 0.92, 0],
      [L.rObj * 0.92, 0.014 * S],
      [L.rObj * 0.78, 0.018 * S],
      [0, 0.018 * S]
    ], lodSeg(16, 10));
    const flipCap = makeMesh('scope_flipped_lens_cap', flipCapGeo, matGrip);
    flipCap.position.set(0, L.scopeCenterY + L.rObj * 1.10, 0.242 * S);
    flipCap.rotation.x = -0.18;
    leverOffset.add(flipCap);
    flipCapGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.086 * S, 0.003 * S, 1, 2.8));
    const rail = makeMesh('scope_finder_rail', railGeo, matAlloy);
    rail.position.set(0, L.scopeCenterY + 0.052 * S, 0.010 * S);
    leverOffset.add(rail);
    railGeo.dispose();

    const finderBodyGeo = makeLatheProfile([
      [0, -0.048 * S],
      [0.018 * S, -0.048 * S],
      [0.020 * S, -0.020 * S],
      [0.020 * S, 0.032 * S],
      [0.022 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 14);
    const finderBody = markNamedPart(makeMesh('scope_finder_sight', finderBodyGeo, matAlloy));
    finderBody.rotation.x = Math.PI / 2;
    finderBody.position.set(0, L.scopeCenterY + 0.076 * S, 0.012 * S);
    leverOffset.add(finderBody);
    finderBodyGeo.dispose();

    const finderLens = makeMesh('scope_finder_lens', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.006 * S, 12), matGlass, false);
    finderLens.rotation.x = Math.PI / 2;
    finderLens.position.set(0, L.scopeCenterY + 0.076 * S, 0.060 * S);
    leverOffset.add(finderLens);

    const finderDot = makeMesh('scope_finder_reticle_dot', new THREE.SphereGeometry(0.0055 * S, 8, 6), matGlow, false);
    finderDot.position.set(0, L.scopeCenterY + 0.076 * S, -0.044 * S);
    leverOffset.add(finderDot);
  }

  // Strongly-Bound Sockets
  addSocket('optic_rail', leverOffset, [0, L.scopeCenterY + (hasFieldAccessoryKit ? 0.098 : 0.056) * S, 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.colBotY - 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', leverOffset, [0, L.scopeCenterY + L.rObj * 1.15, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  // Low-Poly Analytical Colliders
  addAutoCollider(tripodGroup, {
    name: 'col_tripod_legs',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_spotting_scope',
    type: 'box',
    parentNode: leverOffset,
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