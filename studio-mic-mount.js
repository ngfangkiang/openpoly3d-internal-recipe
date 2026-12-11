// Asset: studio_mic_mount | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Articulated studio boom microphone mount with C-clamp, dual-rail scissor arm, spider shock mount & pop filter.
// Rig: hinge_mechanism (swivel_pivot -> lever_pivot -> upper_arm_pivot -> mic_head_pivot) | Align: bottom-only

export const meta = {
  id: 'studio_mic_mount',
  name: 'Studio Boom Mic Mount',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'articulated_arm', 'mic_mount', 'customizable_colorway'],
  sceneTags: ['microphone', 'boom_arm', 'studio', 'streaming', 'podcast', 'creator', 'shock_mount'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of spider shock mount cradle for studio condenser or dynamic microphones',
    slot_1: 'Desk clamp base accessory slot for inline preamp or cable clip'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_carbon',
      options: ['matte_carbon', 'broadcast_silver', 'pastel_creator']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.54,
      step: 0.04
    },
    hasPopFilter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.4,
      min: 0.0,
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
      label: 'Carbon Broadcast Boom',
      values: { colorway: 'matte_carbon', accentColor: '', armLength: 0.42, hasPopFilter: true, openAmount: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Mount',
      values: { colorway: 'broadcast_silver', accentColor: '', armLength: 0.32, hasPopFilter: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Extended Pro Studio Arm',
      values: { colorway: 'broadcast_silver', accentColor: '', armLength: 0.54, hasPopFilter: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'On-Air Night Stream',
      values: { colorway: 'matte_carbon', accentColor: '#FF3B6B', armLength: 0.44, hasPopFilter: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Minimal Boom',
      values: { colorway: 'pastel_creator', accentColor: '#00E5FF', armLength: 0.48, hasPopFilter: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'creator_audio_interface',
    'studio_ring_light',
    'acoustic_foam_panel_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_carbon', 'broadcast_silver', 'pastel_creator'], 'matte_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armLength = clamp(options.armLength, 0.32, 0.54, 0.42);
  const hasPopFilter = options.hasPopFilter !== undefined ? Boolean(options.hasPopFilter) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, armLength, hasPopFilter, openAmount, nightMode, scale: scaleVal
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
    matte_carbon:     { body: '#2C313A', metal: '#98A4B2', rubber: '#1F2329', accent: '#D4A24C', cloth: '#252930', led: '#FF3B6B' },
    broadcast_silver: { body: '#B8C4D0', metal: '#DCE4EC', rubber: '#2E343D', accent: '#2F6FD6', cloth: '#323842', led: '#00E5FF' },
    pastel_creator:   { body: '#E8E4EC', metal: '#C6CED8', rubber: '#4E5460', accent: '#FF8A80', cloth: '#3E424C', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_carbon;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const lowerLen = armLength * S;
  const upperLen = armLength * 0.94 * S;
  const clampW = 0.092 * S;
  const clampH = 0.098 * S;
  const turretZ = -0.012 * S;
  const turretBaseY = 0.094 * S;
  const turretH = 0.058 * S;
  const swivelY = turretBaseY + turretH;
  const yokePivotY = 0.058 * S;
  const lowerPreviewRotX = -0.32 + openAmount * 0.58;
  const upperPreviewRotX = 1.78 - openAmount * 0.73;
  const headCounterRotX = -(lowerPreviewRotX + upperPreviewRotX);
  const rShockOuter = 0.056 * S;
  const rShockInner = 0.028 * S;
  const rPopRing = 0.062 * S;
  const smoothVal = roleProfile.smoothness || 2.45;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, lowerLen, upperLen, clampW, clampH, turretZ, turretBaseY, turretH,
    swivelY, yokePivotY, lowerPreviewRotX, upperPreviewRotX, headCounterRotX,
    rShockOuter, rShockInner, rPopRing
  });

  const matBody = makeMat('mat_mic_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.78, weathering: weatherVal
  });
  const matMetal = makeMat('mat_mic_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: weatherVal
  });
  const matRubber = makeMat('mat_mic_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_mic_accent', 'metal_hardware', {
    color: accentHex, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matPopCloth = makeMat('mat_mic_pop_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLed = makeMat('mat_mic_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_mic_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(36, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-ARM', 58, h * 0.5, w - 74);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_carbon;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_mic_body) matByName.mat_mic_body.color.set(p.body);
    if (matByName.mat_mic_metal) matByName.mat_mic_metal.color.set(p.metal);
    if (matByName.mat_mic_rubber) matByName.mat_mic_rubber.color.set(p.rubber);
    if (matByName.mat_mic_accent) matByName.mat_mic_accent.color.set(aHex);
    if (matByName.mat_mic_pop_cloth) matByName.mat_mic_pop_cloth.color.set(p.cloth);
    if (matByName.mat_mic_led) {
      matByName.mat_mic_led.color.set(lHex);
      setDayEmissive(matByName.mat_mic_led, lHex, 0.22);
      setNightEmissive(matByName.mat_mic_led, lHex, 1.45);
    }
  });

  // 1. Desk C-Clamp Base, Screw, Rear XLR Port & Turret Plinth
  const clampPts = [
    [-0.056 * S, 0.008 * S],
    [0.052 * S, 0.008 * S],
    [0.052 * S, 0.028 * S],
    [-0.026 * S, 0.028 * S],
    [-0.026 * S, 0.072 * S],
    [0.054 * S, 0.072 * S],
    [0.054 * S, 0.098 * S],
    [-0.056 * S, 0.098 * S]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, L.clampW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const clampMesh = markNamedPart(makeMesh('clamp_c_frame', clampGeo, matBody));
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const padBot = makeMesh('clamp_rubber_pad_bot', makeRoundedBox(L.clampW + 0.004 * S, 0.010 * S, 0.112 * S, 0.004 * S, 2, smoothVal), matRubber);
  padBot.position.set(0, 0.005 * S, -0.002 * S);
  const padTop = makeMesh('clamp_rubber_pad_top', makeRoundedBox(L.clampW * 0.86, 0.008 * S, 0.074 * S, 0.003 * S, 1, smoothVal), matRubber);
  padTop.position.set(0, 0.069 * S, 0.014 * S);
  animGroup.add(padBot, padTop);

  const screwGeo = makeLatheProfile([
    [0, 0.006 * S], [0.009 * S, 0.006 * S], [0.009 * S, 0.044 * S],
    [0.024 * S, 0.044 * S], [0.024 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const screwMesh = markNamedPart(makeMesh('clamp_screw_puck', screwGeo, matMetal));
  screwMesh.position.set(0, 0, 0.026 * S);
  animGroup.add(screwMesh);
  screwGeo.dispose();

  const thumbBar = makeMesh('clamp_screw_handle', makeRoundedBox(0.064 * S, 0.012 * S, 0.014 * S, 0.005 * S, 2, smoothVal), matAccent);
  thumbBar.position.set(0, 0.014 * S, 0.056 * S);
  animGroup.add(thumbBar);

  const badgePlate = markNamedPart(makeMesh('base_brand_plate', makeRoundedBox(0.068 * S, 0.020 * S, 0.008 * S, 0.003 * S, 1, smoothVal), matRubber));
  badgePlate.position.set(0, 0.085 * S, 0.056 * S);
  animGroup.add(badgePlate);
  mountSurfaceDecal('base_brand_decal', badgePlate, matBadgeDecal, [0.060 * S, 0.016 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const turretGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.016 * S],
    [0.028 * S, 0.024 * S], [0.025 * S, L.turretH], [0, L.turretH]
  ], 16);
  const turretMesh = markNamedPart(makeMesh('base_turret_housing', turretGeo, matBody));
  turretMesh.position.set(0, L.turretBaseY, L.turretZ);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const ledRing = markNamedPart(makeMesh('base_status_led', new THREE.TorusGeometry(0.0265 * S, 0.0034 * S, 8, 22), matLed, false));
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(0, L.turretBaseY + L.turretH * 0.72, L.turretZ);
  animGroup.add(ledRing);

  const xlrGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.018 * S], [0.010 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const xlrPort = makeMesh('base_rear_xlr_port', xlrGeo, matMetal);
  xlrPort.rotation.x = -Math.PI * 0.5;
  xlrPort.position.set(0, 0.054 * S, -0.055 * S);
  animGroup.add(xlrPort);
  xlrGeo.dispose();

  const rearCablePts = [
    [0, 0.054 * S, -0.076 * S],
    [0.008 * S, 0.036 * S, -0.105 * S],
    [0.018 * S, 0.012 * S, -0.118 * S],
    [0.026 * S, 0.008 * S, -0.088 * S]
  ];
  const rearCable = makeMesh('base_rear_xlr_cable', makeTaperedTube(rearCablePts, 0.0045 * S, 10, 7), matRubber);
  animGroup.add(rearCable);

  // 2. Swivel Turret Yoke (swivel_pivot)
  const swivelPivot = markNamedPart(mountPivotAtLocal('swivel_pivot', animGroup, [0, L.swivelY, L.turretZ], {
    role: 'base_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const swivelOff = makeOffsetGroup(swivelPivot, 'swivel_offset', { rot: [0, 0, 0] });

  const stemGeo = makeLatheProfile([
    [0, -0.014 * S], [0.016 * S, -0.014 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const stemMesh = makeMesh('swivel_stem', stemGeo, matMetal);
  swivelOff.add(stemMesh);
  stemGeo.dispose();

  const yokeBase = markNamedPart(makeMesh('swivel_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.020 * S, 0.044 * S, 0.006 * S, 2, smoothVal)), matBody));
  yokeBase.position.set(0, 0.032 * S, 0);
  swivelOff.add(yokeBase);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.048 * S, 0.038 * S, 0.005 * S, 2, smoothVal));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`swivel_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
    cheek.position.set(sgn * 0.023 * S, 0.052 * S, 0);
    swivelOff.add(cheek);
  }
  cheekGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.007 * S, 0.010 * S],
    [0.018 * S, 0.012 * S], [0.019 * S, 0.024 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const swivelKnob = markNamedPart(makeMesh('swivel_tension_knob', knobGeo, matAccent));
  swivelKnob.rotation.z = -Math.PI * 0.5;
  swivelKnob.position.set(0.028 * S, L.yokePivotY, 0);
  swivelOff.add(swivelKnob);

  // 3. Lower Scissor Boom Arm (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', swivelOff, [0, L.yokePivotY, 0], {
    role: 'boom_lower_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [L.lowerPreviewRotX, 0, 0] });

  const hubDrumGeo = makeLatheProfile([
    [0, -0.022 * S], [0.018 * S, -0.022 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const lowerHub = makeMesh('lower_arm_hub', hubDrumGeo, matMetal);
  lowerHub.rotation.z = -Math.PI * 0.5;
  leverOff.add(lowerHub);
  hubDrumGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.lowerLen, 0.011 * S, 0.004 * S, 2, smoothVal));
  const lowerRailFront = markNamedPart(makeMesh('lower_rail_front', lowerRailGeo, matBody));
  lowerRailFront.position.set(0, L.lowerLen * 0.5, 0.016 * S);
  const lowerRailRear = markNamedPart(makeMesh('lower_rail_rear', lowerRailGeo, matBody));
  lowerRailRear.position.set(0, L.lowerLen * 0.5, -0.016 * S);
  leverOff.add(lowerRailFront, lowerRailRear);
  lowerRailGeo.dispose();

  const lowerWeb = makeMesh('lower_channel_web', makeRecessedPanel(0.012 * S, L.lowerLen * 0.72, 0.026 * S, 0.006 * S, 0.004 * S, 0.002 * S, { upAxis: '+x' }), matMetal);
  lowerWeb.position.set(0, L.lowerLen * 0.5, 0);
  leverOff.add(lowerWeb);

  const springPairs = [[0, 0], [0.005 * S, 0]];
  const springH = L.lowerLen * 0.54;
  const coilSteps = 10;
  for (let i = 0; i <= coilSteps; i++) {
    const ty = (i / coilSteps) * springH;
    const rad = i % 2 === 0 ? 0.0068 * S : 0.0046 * S;
    springPairs.push([rad, ty]);
  }
  springPairs.push([0, springH]);
  const springGeo = makeLatheProfile(springPairs, 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const spr = makeMesh(`lower_tension_spring_${tag}`, springGeo, matMetal);
    spr.position.set(sgn * 0.015 * S, 0.048 * S, 0);
    leverOff.add(spr);
    makeStrutBetween(`lower_spring_pin_bot_${tag}`, [0, 0.046 * S, 0], [sgn * 0.016 * S, 0.048 * S, 0], 0.0032 * S, matAccent, { parent: leverOff, embed: 0.004 * S });
    makeStrutBetween(`lower_spring_pin_top_${tag}`, [0, 0.048 * S + springH, 0], [sgn * 0.016 * S, 0.048 * S + springH, 0], 0.0032 * S, matAccent, { parent: leverOff, embed: 0.004 * S });
  }
  springGeo.dispose();

  const clipGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, smoothVal);
  for (const [ci, frac] of [0.34, 0.72].entries()) {
    const clip = makeMesh(`lower_cable_clip_${ci + 1}`, clipGeo, matRubber);
    clip.position.set(0, L.lowerLen * frac, -0.022 * S);
    leverOff.add(clip);
  }
  const lowerCable = makeMesh('lower_xlr_cable', makeTaperedTube([
    [0, 0.02 * S, -0.024 * S],
    [0, L.lowerLen * 0.35, -0.027 * S],
    [0, L.lowerLen * 0.72, -0.027 * S],
    [0, L.lowerLen - 0.01 * S, -0.024 * S]
  ], 0.004 * S, 10, 6), matRubber);
  leverOff.add(lowerCable);

  const elbowHousing = markNamedPart(makeMesh('elbow_knuckle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.046 * S, 0.008 * S, 2, smoothVal)), matBody));
  elbowHousing.position.set(0, L.lowerLen, 0);
  leverOff.add(elbowHousing);

  const elbowKnob = markNamedPart(makeMesh('elbow_lock_knob', knobGeo, matAccent));
  elbowKnob.rotation.z = Math.PI * 0.5;
  elbowKnob.position.set(-0.016 * S, L.lowerLen, 0);
  leverOff.add(elbowKnob);

  const capGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.006 * S], [0, 0.006 * S]], 12);
  const elbowCap = makeMesh('elbow_pivot_cap_l', capGeo, matAccent);
  elbowCap.rotation.z = -Math.PI * 0.5;
  elbowCap.position.set(0.016 * S, L.lowerLen, 0);
  leverOff.add(elbowCap);

  // 4. Upper Boom Arm (upper_arm_pivot)
  const upperPivot = markNamedPart(mountPivotAtLocal('upper_arm_pivot', leverOff, [0, L.lowerLen, 0], {
    role: 'boom_elbow_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 115] },
    defaultOpenRatio: openAmount
  }));
  const upperOff = makeOffsetGroup(upperPivot, 'upper_arm_offset', { rot: [L.upperPreviewRotX, 0, 0] });

  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.upperLen, 0.010 * S, 0.0038 * S, 2, smoothVal));
  const upperRailTop = markNamedPart(makeMesh('upper_rail_top', upperRailGeo, matBody));
  upperRailTop.position.set(0, L.upperLen * 0.5, -0.014 * S);
  const upperRailBot = markNamedPart(makeMesh('upper_rail_bot', upperRailGeo, matBody));
  upperRailBot.position.set(0, L.upperLen * 0.5, 0.014 * S);
  upperOff.add(upperRailTop, upperRailBot);
  upperRailGeo.dispose();

  const upperWeb = makeMesh('upper_brace_web', makeRecessedPanel(0.010 * S, L.upperLen * 0.78, 0.022 * S, 0.005 * S, 0.0035 * S, 0.002 * S, { upAxis: '+x' }), matMetal);
  upperWeb.position.set(0, L.upperLen * 0.5, 0);
  upperOff.add(upperWeb);

  for (const [ci, frac] of [0.32, 0.68].entries()) {
    const clip = makeMesh(`upper_cable_clip_${ci + 1}`, clipGeo, matRubber);
    clip.position.set(0, L.upperLen * frac, -0.020 * S);
    upperOff.add(clip);
  }
  clipGeo.dispose();

  const upperCable = makeMesh('upper_xlr_cable', makeTaperedTube([
    [0, 0.015 * S, -0.022 * S],
    [0, L.upperLen * 0.35, -0.025 * S],
    [0, L.upperLen * 0.70, -0.025 * S],
    [0, L.upperLen - 0.012 * S, -0.020 * S]
  ], 0.0038 * S, 10, 6), matRubber);
  upperOff.add(upperCable);

  const wristHousing = markNamedPart(makeMesh('wrist_knuckle_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.040 * S, 0.007 * S, 2, smoothVal)), matBody));
  wristHousing.position.set(0, L.upperLen, 0);
  upperOff.add(wristHousing);

  const wristKnob = markNamedPart(makeMesh('wrist_lock_knob', knobGeo, matAccent));
  wristKnob.rotation.z = -Math.PI * 0.5;
  wristKnob.position.set(0.014 * S, L.upperLen, 0);
  upperOff.add(wristKnob);
  knobGeo.dispose();

  const wristCap = makeMesh('wrist_pivot_cap_r', capGeo, matAccent);
  wristCap.rotation.z = Math.PI * 0.5;
  wristCap.position.set(-0.014 * S, L.upperLen, 0);
  upperOff.add(wristCap);
  capGeo.dispose();

  const wristLed = makeMesh('wrist_status_dot', new THREE.SphereGeometry(0.005 * S, 8, 6), matLed, false);
  wristLed.position.set(0, L.upperLen + 0.018 * S, -0.010 * S);
  upperOff.add(wristLed);

  // 5. Upright Spider Shock Mount & Optional Pop Filter (mic_head_pivot)
  const micHeadPivot = markNamedPart(mountPivotAtLocal('mic_head_pivot', upperOff, [0, L.upperLen, 0], {
    role: 'mic_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] }
  }));
  const micHeadOff = makeOffsetGroup(micHeadPivot, 'mic_head_offset', { rot: [L.headCounterRotX, 0, 0] });

  const studGeo = makeLatheProfile([
    [0, -0.014 * S], [0.010 * S, -0.014 * S], [0.010 * S, 0.018 * S],
    [0.018 * S, 0.020 * S], [0.018 * S, 0.030 * S], [0.011 * S, 0.032 * S],
    [0.011 * S, 0.044 * S], [0, 0.044 * S]
  ], 14);
  const studMesh = markNamedPart(makeMesh('mic_thread_stud', studGeo, matAccent));
  micHeadOff.add(studMesh);
  studGeo.dispose();

  const shockBotY = 0.068 * S;
  const shockTopY = 0.122 * S;
  const shockMidY = (shockBotY + shockTopY) * 0.5;

  const shockRingGeo = new THREE.TorusGeometry(L.rShockOuter, 0.0055 * S, 8, 22);
  const shockRingBot = markNamedPart(makeMesh('shock_ring_bot', shockRingGeo, matBody));
  shockRingBot.rotation.x = Math.PI * 0.5;
  shockRingBot.position.set(0, shockBotY, 0);
  const shockRingTop = markNamedPart(makeMesh('shock_ring_top', shockRingGeo, matBody));
  shockRingTop.rotation.x = Math.PI * 0.5;
  shockRingTop.position.set(0, shockTopY, 0);
  micHeadOff.add(shockRingBot, shockRingTop);
  shockRingGeo.dispose();

  for (const sgn of [-1, 1]) {
    makeStrutBetween(`shock_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, [0, 0.038 * S, 0], [sgn * L.rShockOuter, shockBotY, 0], 0.0052 * S, matBody, { parent: micHeadOff, embed: 0.006 * S });
  }

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ox = Math.cos(ang) * L.rShockOuter;
    const oz = Math.sin(ang) * L.rShockOuter;
    const ix = Math.cos(ang) * (L.rShockInner + 0.004 * S);
    const iz = Math.sin(ang) * (L.rShockInner + 0.004 * S);
    makeStrutBetween(`shock_outer_post_${i + 1}`, [ox, shockBotY, oz], [ox, shockTopY, oz], 0.0042 * S, matMetal, { parent: micHeadOff, embed: 0.005 * S });
    makeStrutBetween(`shock_elastic_up_${i + 1}`, [ox, shockTopY, oz], [ix, shockMidY - 0.012 * S, iz], 0.0026 * S, matAccent, { parent: micHeadOff, embed: 0.003 * S });
    makeStrutBetween(`shock_elastic_dn_${i + 1}`, [ox, shockBotY, oz], [ix, shockMidY + 0.012 * S, iz], 0.0026 * S, matAccent, { parent: micHeadOff, embed: 0.003 * S });
  }

  const cradleGeo = makeLatheProfile([
    [0, -0.026 * S], [L.rShockInner + 0.005 * S, -0.026 * S], [L.rShockInner + 0.005 * S, -0.018 * S],
    [L.rShockInner, -0.016 * S], [L.rShockInner, 0.016 * S],
    [L.rShockInner + 0.005 * S, 0.018 * S], [L.rShockInner + 0.005 * S, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const cradleMesh = markNamedPart(makeMesh('shock_inner_cradle', cradleGeo, matRubber));
  cradleMesh.position.set(0, shockMidY, 0);
  micHeadOff.add(cradleMesh);
  cradleGeo.dispose();

  const cradleTrimRing = makeMesh('shock_cradle_trim_ring', new THREE.TorusGeometry(L.rShockInner + 0.0035 * S, 0.0030 * S, 8, 20), matMetal);
  cradleTrimRing.rotation.x = Math.PI * 0.5;
  cradleTrimRing.position.set(0, shockMidY, 0);
  micHeadOff.add(cradleTrimRing);

  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, smoothVal));
  for (const sgn of [-1, 1]) {
    const tab = makeMesh(`shock_pinch_tab_${sgn > 0 ? 'l' : 'r'}`, leverTabGeo, matMetal);
    tab.position.set(sgn * 0.010 * S, shockMidY, -(L.rShockInner + 0.014 * S));
    tab.rotation.y = sgn * 0.22;
    micHeadOff.add(tab);
  }
  leverTabGeo.dispose();

  if (hasPopFilter) {
    const popClamp = markNamedPart(makeMesh('pop_filter_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, smoothVal)), matBody));
    popClamp.position.set(0, 0.024 * S, 0);
    micHeadOff.add(popClamp);

    const gooseneckPts = [
      [0.014 * S, 0.024 * S, 0.004 * S],
      [0.056 * S, 0.028 * S, 0.028 * S],
      [0.068 * S, 0.048 * S, 0.088 * S],
      [0.028 * S, 0.054 * S, 0.112 * S],
      [0, 0.064 * S, 0.106 * S]
    ];
    const gooseneck = markNamedPart(makeMesh('pop_filter_gooseneck', makeTaperedTube(gooseneckPts, 0.0046 * S, 16, 8), matMetal));
    micHeadOff.add(gooseneck);

    const popCenterY = 0.124 * S;
    const popCenterZ = 0.106 * S;
    const popRing = markNamedPart(makeMesh('pop_filter_ring', new THREE.TorusGeometry(L.rPopRing, 0.0052 * S, 8, 24), matBody));
    popRing.position.set(0, popCenterY, popCenterZ);
    micHeadOff.add(popRing);

    const popMesh = markNamedPart(makeMesh('pop_filter_screen', new THREE.CylinderGeometry(L.rPopRing - 0.002 * S, L.rPopRing - 0.002 * S, 0.003 * S, 22), matPopCloth));
    popMesh.rotation.x = Math.PI * 0.5;
    popMesh.position.set(0, popCenterY, popCenterZ);
    micHeadOff.add(popMesh);

    const popCollar = makeMesh('pop_filter_collar', makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, smoothVal), matAccent);
    popCollar.position.set(0, popCenterY - L.rPopRing + 0.002 * S, popCenterZ);
    micHeadOff.add(popCollar);
  }

  addSocket('top_stack', micHeadOff, [0, shockMidY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.clampH, 0.026 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mic_mount_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(micHeadOff, {
    name: 'col_mic_shock_cradle',
    type: 'sphere',
    parentNode: micHeadOff,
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