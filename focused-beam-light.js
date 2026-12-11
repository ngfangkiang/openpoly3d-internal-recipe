// Asset: focused_beam_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized theatrical/studio Fresnel spotlight on a 3-leg telescoping tripod, panning yoke, tiltable barrel, and articulated barn doors.
// Rig: hinge_mechanism (yoke_pivot, lamp_head_pivot, lever_pivot, core_pivot, door_l/r/top/bot_pivot) with zeroed rest pose and hot-reloadable night beam.

export const meta = {
  id: 'focused_beam_light',
  name: 'Focused Beam Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'aimable_light', 'toggleable_emitter', 'customizable_colorway'],
  sceneTags: ['lighting', 'spotlight', 'beam', 'lamp', 'fresnel', 'studio', 'stage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    lens_fx: 'Front center of the Fresnel lens for dynamic volumetric beam or flare VFX',
    top_stack: 'Top handle accessory mount for color gel frames or signal beacons',
    interior_socket: 'Rear ballast control bay for power modules or DMX receivers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_matte',
      options: ['studio_matte', 'brass_theater', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 0.85,
      max: 2.15,
      step: 0.10
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Studio Fresnel Hero',
      values: { colorway: 'studio_matte', accentColor: '', standHeight: 1.45, hasBarnDoors: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Brass Spot',
      values: { colorway: 'brass_theater', accentColor: '', standHeight: 0.85, hasBarnDoors: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Hazard Flood',
      values: { colorway: 'industrial_hazard', accentColor: '', standHeight: 2.15, hasBarnDoors: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cyan Beam',
      values: { colorway: 'studio_matte', accentColor: '#00E5FF', standHeight: 1.55, hasBarnDoors: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Theater Amber',
      values: { colorway: 'brass_theater', accentColor: '#FF9E2C', standHeight: 1.25, hasBarnDoors: false, openAmount: 0.20, nightMode: true, scale: 1.10 }
    }
  },
  relatedAssets: [
    'stage_truss_bar',
    'studio_softbox_light',
    'floor_power_distributor',
    'vintage_film_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_matte', 'brass_theater', 'industrial_hazard'], 'studio_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 2.15, 1.45);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBarnDoors, openAmount, nightMode, scale: scaleVal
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
    studio_matte:      { body: '#363D47', trim: '#252A32', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262C', beam: '#FFF1C8', led: '#00E5FF' },
    brass_theater:     { body: '#4A3326', trim: '#2E2018', metal: '#D4A24C', brass: '#E8BC5E', rubber: '#261D18', beam: '#FFB85C', led: '#FF9E2C' },
    industrial_hazard: { body: '#D99B26', trim: '#2B3038', metal: '#A6B2BE', brass: '#E06C28', rubber: '#1F2329', beam: '#E6F7FF', led: '#FF5A36' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_matte;
  const beamHex = resolveHex(accentColor, pal.beam);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalStandH = standHeight * S;
  const rTripodFoot = 0.35 * S;
  const footPadH = 0.032 * S;
  const rFootPad = 0.042 * S;
  const lowerCollarY = 0.11 * S;
  const hubY = 0.28 * S;
  const rMastLow = 0.030 * S;
  const rMastHigh = 0.021 * S;
  const rBarrel = 0.145 * S;
  const rBezel = 0.164 * S;
  const rLens = 0.132 * S;
  const barrelLen = 0.36 * S;
  const barrelHalfL = barrelLen * 0.5;
  const yokeHalfW = rBarrel + 0.048 * S;
  const yokeArmH = rBarrel + 0.088 * S;
  const yokeBaseY = Math.max(hubY + 0.24 * S, totalStandH - yokeArmH);
  const mastMidY = hubY + (yokeBaseY - hubY) * 0.54;
  const ballastW = 0.155 * S;
  const ballastH = 0.195 * S;
  const ballastD = 0.105 * S;
  const ballastY = hubY + 0.14 * S;
  const ballastZ = -(rMastLow + ballastD * 0.5 - 0.012 * S);
  const rDoorRing = rBezel + 0.012 * S;
  const doorLen = 0.185 * S;
  const beamConeLen = 0.42 * S;

  const L = strictLayout({
    S, totalStandH, rTripodFoot, footPadH, rFootPad, lowerCollarY, hubY,
    rMastLow, rMastHigh, rBarrel, rBezel, rLens, barrelLen, barrelHalfL,
    yokeHalfW, yokeArmH, yokeBaseY, mastMidY,
    ballastW, ballastH, ballastD, ballastY, ballastZ,
    rDoorRing, doorLen, beamConeLen
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_spot_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_spot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.10, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_spot_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_spot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_spot_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_spot_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_spot_emitter', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.10,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_spot_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const beamAlphaTex = makeVfxAlphaGradient('vertical_fade', { size: 128, wrap: 'clamp' });
  const matBeam = makeMat('mat_spot_beam', 'emissive_core', {
    color: beamHex, roughness: 0.20, metalness: 0.0,
    map: beamAlphaTex,
    transparent: true, opacity: nightMode ? 0.24 : 0.0,
    depthWrite: false, side: THREE.FrontSide,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.0,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  matBeam.visible = nightMode;

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_matte;
    const bHex = rHex(applied.accentColor, p.beam);
    const lHex = rHex(applied.accentColor, p.led);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_spot_body) matByName.mat_spot_body.color.set(p.body);
    if (matByName.mat_spot_trim) matByName.mat_spot_trim.color.set(p.trim);
    if (matByName.mat_spot_metal) matByName.mat_spot_metal.color.set(p.metal);
    if (matByName.mat_spot_brass) matByName.mat_spot_brass.color.set(p.brass);
    if (matByName.mat_spot_rubber) matByName.mat_spot_rubber.color.set(p.rubber);
    if (matByName.mat_spot_emitter) {
      matByName.mat_spot_emitter.color.set(bHex);
      setDayEmissive(matByName.mat_spot_emitter, bHex, 0.28);
      setNightEmissive(matByName.mat_spot_emitter, bHex, 1.85);
    }
    if (matByName.mat_spot_led) {
      matByName.mat_spot_led.color.set(lHex);
      setDayEmissive(matByName.mat_spot_led, lHex, 0.22);
      setNightEmissive(matByName.mat_spot_led, lHex, 1.45);
    }
    if (matByName.mat_spot_beam) {
      matByName.mat_spot_beam.color.set(bHex);
      matByName.mat_spot_beam.opacity = isNight ? 0.24 : 0.0;
      matByName.mat_spot_beam.visible = isNight;
      setDayEmissive(matByName.mat_spot_beam, bHex, 0.0);
      setNightEmissive(matByName.mat_spot_beam, bHex, 1.15);
    }
  });

  // 1. Tripod Base, Rubber Feet & Spreader Struts
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFootPad, 0],
    [L.rFootPad * 0.96, L.footPadH * 0.45],
    [L.rFootPad * 0.72, L.footPadH],
    [0, L.footPadH]
  ], lodSeg(14, 10));

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [L.rMastLow * 1.45, -0.045 * S],
    [L.rMastLow * 1.95, -0.015 * S],
    [L.rMastLow * 1.95, 0.025 * S],
    [L.rMastLow * 1.40, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(16, 12)));
  const hubMesh = markNamedPart(makeMesh('tripod_spider_hub', hubGeo, matTrim));
  hubMesh.position.set(0, L.hubY, 0);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S],
    [L.rMastLow * 1.55, -0.032 * S],
    [L.rMastLow * 1.75, 0],
    [L.rMastLow * 1.55, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(14, 10)));
  const lowCollar = makeMesh('tripod_lower_collar', lowCollarGeo, matTrim);
  lowCollar.position.set(0, L.lowerCollarY, 0);
  animGroup.add(lowCollar);
  lowCollarGeo.dispose();

  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  for (const [idx, ang] of legAngles.entries()) {
    const fx = Math.sin(ang) * L.rTripodFoot;
    const fz = Math.cos(ang) * L.rTripodFoot;
    const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const legTopX = Math.sin(ang) * (L.rMastLow * 1.45);
    const legTopZ = Math.cos(ang) * (L.rMastLow * 1.45);
    makeStrutBetween(
      `tripod_leg_${idx + 1}`,
      [fx, L.footPadH * 0.72, fz],
      [legTopX, L.hubY, legTopZ],
      [0.016 * S, 0.019 * S],
      matMetal,
      { embed: 0.016 * S, radialSeg: lodSeg(10, 8), parent: animGroup }
    );

    const midX = fx * 0.56 + legTopX * 0.44;
    const midY = (L.footPadH * 0.72) * 0.56 + L.hubY * 0.44;
    const midZ = fz * 0.56 + legTopZ * 0.44;
    makeStrutBetween(
      `tripod_spreader_${idx + 1}`,
      [Math.sin(ang) * L.rMastLow * 1.15, L.lowerCollarY, Math.cos(ang) * L.rMastLow * 1.15],
      [midX, midY, midZ],
      [0.010 * S, 0.010 * S],
      matTrim,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  footGeo.dispose();

  // 2. Telescoping Mast & Locking Collar
  const lowerMastGeo = makeLatheProfile([
    [0, L.lowerCollarY - 0.025 * S],
    [L.rMastLow, L.lowerCollarY - 0.025 * S],
    [L.rMastLow, L.mastMidY],
    [0, L.mastMidY]
  ], lodSeg(16, 10));
  const lowerMast = markNamedPart(makeMesh('mast_lower_tube', lowerMastGeo, matTrim));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const lockCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [L.rMastLow * 1.42, -0.042 * S],
    [L.rMastLow * 1.52, -0.024 * S],
    [L.rMastLow * 1.52, 0.024 * S],
    [L.rMastHigh * 1.48, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(16, 12)));
  const lockCollar = markNamedPart(makeMesh('mast_lock_collar', lockCollarGeo, matBody));
  lockCollar.position.set(0, L.mastMidY, 0);
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const collarKnobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.024 * S],
    [0.024 * S, 0.028 * S],
    [0.026 * S, 0.046 * S],
    [0.018 * S, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(12, 8));
  const collarKnob = makeMesh('mast_lock_knob', collarKnobGeo, matBrass);
  collarKnob.rotation.z = -Math.PI * 0.5;
  collarKnob.position.set(L.rMastLow * 1.28, L.mastMidY, 0);
  animGroup.add(collarKnob);
  collarKnobGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.mastMidY - 0.02 * S],
    [L.rMastHigh, L.mastMidY - 0.02 * S],
    [L.rMastHigh, L.yokeBaseY + 0.018 * S],
    [0, L.yokeBaseY + 0.018 * S]
  ], lodSeg(14, 10));
  const upperMast = markNamedPart(makeMesh('mast_upper_riser', upperMastGeo, matMetal));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  // 3. Rear Ballast Control Box, Decal & Power Cable
  const ballastGeo = makeRecessedPanel(L.ballastW, L.ballastH, L.ballastD, 0.018 * S, 0.016 * S, 0.010 * S, { upAxis: '-z' });
  const ballastMesh = markNamedPart(makeMesh('ballast_control_box', ballastGeo, matBody));
  ballastMesh.position.set(0, L.ballastY, L.ballastZ);
  animGroup.add(ballastMesh);
  ballastGeo.dispose();

  const matBallastDecal = makeCanvasDecal('mat_ballast_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BEAM-PRO', w * 0.5, 44, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('DMX 512', w * 0.5, 78, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 92, w - 44, 8);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('ballast_front_decal', ballastMesh, matBallastDecal, [L.ballastW * 0.72, L.ballastH * 0.36], {
    face: '-z',
    offsetUV: [0, 0.025 * S],
    insideRecess: true,
    recessDepth: 0.016 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ballastLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const ballastLed = makeMesh('ballast_status_led', ballastLedGeo, matLed, false);
  ballastLed.position.set(-L.ballastW * 0.24, L.ballastY - L.ballastH * 0.28, L.ballastZ - L.ballastD * 0.5 + 0.014 * S);
  animGroup.add(ballastLed);
  ballastLedGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const ballastToggle = makeMesh('ballast_power_switch', toggleGeo, matBrass);
  ballastToggle.position.set(L.ballastW * 0.22, L.ballastY - L.ballastH * 0.28, L.ballastZ - L.ballastD * 0.5 + 0.010 * S);
  animGroup.add(ballastToggle);
  toggleGeo.dispose();

  const cablePts = [
    [0, L.ballastY + L.ballastH * 0.44, L.ballastZ],
    [-0.048 * S, L.ballastY + (L.yokeBaseY - L.ballastY) * 0.35, -(L.rMastLow + 0.024 * S)],
    [0.036 * S, L.ballastY + (L.yokeBaseY - L.ballastY) * 0.68, -(L.rMastHigh + 0.022 * S)],
    [0, L.yokeBaseY - 0.012 * S, -(L.rMastHigh + 0.010 * S)]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.0085 * S, lodSeg(18, 12), 8);
  const powerCable = makeMesh('mast_power_cable', cableGeo, matRubber);
  animGroup.add(powerCable);
  cableGeo.dispose();

  // 4. Panning Yoke (yoke_pivot) & Tilt-Lock Lever (lever_pivot)
  const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'pan_yoke',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const yokeBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rMastHigh * 1.75, -0.025 * S],
    [L.rMastHigh * 1.95, 0.018 * S],
    [L.rMastHigh * 1.50, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(16, 10)));
  const yokeBoss = makeMesh('yoke_swivel_boss', yokeBossGeo, matTrim);
  yokePivot.add(yokeBoss);
  yokeBossGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.034 * S, 0.032 * S, 0.046 * S, 0.008 * S, 2, smooth));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matMetal));
  yokeBar.position.set(0, 0.030 * S, 0);
  yokePivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.yokeArmH + 0.022 * S, 0.044 * S, 0.007 * S, 2, smooth));
  const trunnionKnobGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.038 * S, 0.022 * S],
    [0.040 * S, 0.046 * S],
    [0.028 * S, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matMetal);
    arm.position.set(sx * L.yokeHalfW, L.yokeArmH * 0.5 + 0.024 * S, 0);
    yokePivot.add(arm);

    const knob = makeMesh(`yoke_trunnion_knob_${tag}`, trunnionKnobGeo, matBrass);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.008 * S), L.yokeArmH, 0);
    yokePivot.add(knob);
  }
  yokeArmGeo.dispose();
  trunnionKnobGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', yokePivot, [-(L.yokeHalfW + 0.032 * S), L.yokeArmH, 0], {
    role: 'tilt_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.45, 0, 0] });
  const leverStemGeo = makeRoundedBox(0.016 * S, 0.085 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const leverStem = makeMesh('tilt_lock_lever_stem', leverStemGeo, matTrim);
  leverStem.position.set(0, -0.038 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();
  const leverTipGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
  const leverTip = makeMesh('tilt_lock_lever_tip', leverTipGeo, matBrass);
  leverTip.position.set(0, -0.082 * S, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 5. Tiltable Spotlight Head (lamp_head_pivot)
  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', yokePivot, [0, L.yokeArmH, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] }
  }));
  const headOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [-(openAmount * 0.16), 0, 0] });

  const barrelGeo = makeLatheProfile([
    [0, -L.barrelHalfL],
    [L.rBarrel * 0.78, -L.barrelHalfL],
    [L.rBarrel * 0.94, -L.barrelHalfL + 0.032 * S],
    [L.rBarrel, -L.barrelHalfL + 0.060 * S],
    [L.rBarrel, -0.025 * S],
    [L.rBarrel * 1.07, -0.015 * S],
    [L.rBarrel * 1.07, 0.020 * S],
    [L.rBarrel, 0.030 * S],
    [L.rBarrel * 1.03, L.barrelHalfL - 0.048 * S],
    [L.rBezel, L.barrelHalfL - 0.024 * S],
    [L.rBezel, L.barrelHalfL],
    [L.rLens * 1.02, L.barrelHalfL],
    [L.rLens * 0.98, L.barrelHalfL - 0.055 * S],
    [0, L.barrelHalfL - 0.072 * S]
  ], lodSeg(22, 14));
  const barrelMesh = markNamedPart(makeMesh('spotlight_barrel', barrelGeo, matBody));
  barrelMesh.rotation.x = Math.PI * 0.5;
  headOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Side trunnion brackets bridging barrel to yoke arms
  const sideBrkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`barrel_trunnion_mount_${sx > 0 ? 'l' : 'r'}`, sideBrkGeo, matTrim);
    brk.position.set(sx * (L.rBarrel + 0.018 * S), 0, 0);
    headOffset.add(brk);
  }
  sideBrkGeo.dispose();

  // Top cooling vent cowling & louver fins (top_down polish)
  const ventCowlingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.036 * S, 0.19 * S, 0.010 * S, 2, smooth));
  const ventCowling = markNamedPart(makeMesh('barrel_top_vent_hood', ventCowlingGeo, matTrim));
  ventCowling.position.set(0, L.rBarrel + 0.008 * S, -0.015 * S);
  headOffset.add(ventCowling);
  ventCowlingGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`barrel_louver_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.rBarrel + 0.026 * S, -0.075 * S + i * 0.040 * S);
    fin.rotation.x = 0.25;
    headOffset.add(fin);
  }
  finGeo.dispose();

  // Top carry handle
  const handlePts = [
    [0, L.rBarrel + 0.018 * S, -0.105 * S],
    [0, L.rBarrel + 0.072 * S, -0.088 * S],
    [0, L.rBarrel + 0.078 * S, 0.055 * S],
    [0, L.rBarrel + 0.018 * S, 0.072 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, lodSeg(14, 10), 8);
  const carryHandle = markNamedPart(makeMesh('barrel_carry_handle', handleGeo, matBrass));
  headOffset.add(carryHandle);
  handleGeo.dispose();

  // Rear heat-sink fins, focus dial & circular gauge decal (back_34 polish)
  const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBarrel * 0.72, 0],
    [L.rBarrel * 0.72, 0.022 * S],
    [L.rBarrel * 0.64, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(18, 12)));
  const rearCap = markNamedPart(makeMesh('barrel_rear_cap', rearCapGeo, matTrim));
  rearCap.rotation.x = -Math.PI * 0.5;
  rearCap.position.set(0, 0, -L.barrelHalfL + 0.008 * S);
  headOffset.add(rearCap);
  rearCapGeo.dispose();

  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.135 * S, 0.028 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const rf = makeMesh(`rear_heatsink_fin_${i + 1}`, rearFinGeo, matMetal);
    rf.position.set(0, 0, -L.barrelHalfL - 0.006 * S);
    rf.rotation.z = (i * Math.PI) / 4;
    headOffset.add(rf);
  }
  rearFinGeo.dispose();

  const focusKnobGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.034 * S, 0.018 * S],
    [0.034 * S, 0.044 * S],
    [0.024 * S, 0.052 * S],
    [0, 0.052 * S]
  ], lodSeg(14, 10));
  const focusKnob = markNamedPart(makeMesh('barrel_rear_focus_knob', focusKnobGeo, matBrass));
  focusKnob.rotation.x = -Math.PI * 0.5;
  focusKnob.position.set(0, 0, -L.barrelHalfL - 0.012 * S);
  headOffset.add(focusKnob);
  focusKnobGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_rear_focus_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1D222B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SPOT', cx, cy - 10, w * 0.65);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('15°', cx, cy + 28, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.15 });
  mountSurfaceDecal('rear_focus_dial_decal', focusKnob, matDialDecal, [0.042 * S, 0.042 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: headOffset
  });

  // 6. Recessed Emitter Core (core_pivot), Fresnel Lens & Optional Focused Beam Cone
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', headOffset, [0, 0, L.barrelHalfL - 0.056 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const emitterGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rLens * 0.52, -0.012 * S],
    [L.rLens * 0.48, 0.018 * S],
    [L.rLens * 0.30, 0.032 * S],
    [0, 0.036 * S]
  ], lodSeg(16, 10));
  const emitterMesh = markNamedPart(makeMesh('lamp_emitter_core', emitterGeo, matEmitter, false));
  emitterMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(emitterMesh);
  emitterGeo.dispose();

  // Concentric stepped Fresnel glass lens
  const lensGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rLens * 0.34, 0.020 * S],
    [L.rLens * 0.36, 0.012 * S],
    [L.rLens * 0.66, 0.016 * S],
    [L.rLens * 0.68, 0.008 * S],
    [L.rLens * 0.96, 0.011 * S],
    [L.rLens, 0.0],
    [0, 0.0]
  ], lodSeg(20, 12));
  const lensMesh = markNamedPart(makeMesh('fresnel_glass_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI * 0.5;
  lensMesh.position.set(0, 0, L.barrelHalfL - 0.022 * S);
  headOffset.add(lensMesh);
  lensGeo.dispose();

  // Compact optical focused beam cone (toggled cleanly by nightMode via matBeam)
  const beamConeGeo = new THREE.CylinderGeometry(L.rLens * 1.38, L.rLens * 0.82, L.beamConeLen, lodSeg(18, 12), 1, true);
  beamConeGeo.translate(0, L.beamConeLen * 0.5, 0);
  const beamConeMesh = makeMesh('focused_beam_cone', beamConeGeo, matBeam, false);
  beamConeMesh.receiveShadow = false;
  beamConeMesh.userData.allowFloat = true;
  beamConeMesh.rotation.x = Math.PI * 0.5;
  beamConeMesh.position.set(0, 0, L.barrelHalfL - 0.006 * S);
  headOffset.add(beamConeMesh);
  beamConeGeo.dispose();

  // 7. Articulated 4-Leaf Barn Doors (Structure Knob: hasBarnDoors)
  if (hasBarnDoors) {
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBezel * 0.94, 0],
      [L.rDoorRing + 0.010 * S, 0],
      [L.rDoorRing + 0.010 * S, 0.026 * S],
      [L.rBezel * 0.94, 0.026 * S],
      [L.rBezel * 0.94, 0]
    ], lodSeg(20, 12)));
    const doorRing = markNamedPart(makeMesh('barndoor_mount_ring', ringGeo, matTrim));
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(0, 0, L.barrelHalfL - 0.008 * S);
    headOffset.add(doorRing);
    ringGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    for (let ci = 0; ci < 4; ci++) {
      const cAng = (ci * Math.PI) / 2 + Math.PI / 4;
      const clip = makeMesh(`barndoor_clip_${ci + 1}`, clipGeo, matBrass);
      clip.position.set(Math.cos(cAng) * (L.rDoorRing + 0.006 * S), Math.sin(cAng) * (L.rDoorRing + 0.006 * S), L.barrelHalfL + 0.005 * S);
      clip.rotation.z = cAng;
      headOffset.add(clip);
    }
    clipGeo.dispose();

    const sideLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.108 * S], [L.doorLen, -0.145 * S], [L.doorLen, 0.145 * S], [0, 0.108 * S]],
      0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));

    const hingeZ = L.barrelHalfL + 0.014 * S;
    const leafOpenRad = 0.22 + openAmount * 0.85;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', headOffset, [L.rDoorRing, 0, hingeZ], {
      role: 'barndoor_left',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-15, 105] },
      defaultOpenRatio: openAmount
    }));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, leafOpenRad, 0] });
    const leafL = makeMesh('barndoor_leaf_l', sideLeafGeo, matTrim);
    doorLOffset.add(leafL);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', headOffset, [-L.rDoorRing, 0, hingeZ], {
      role: 'barndoor_right',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 15] },
      defaultOpenRatio: openAmount
    }));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -leafOpenRad, 0] });
    const leafR = makeMesh('barndoor_leaf_r', sideLeafGeo, matTrim);
    doorROffset.add(leafR);
    sideLeafGeo.dispose();

    const vertLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.104 * S, 0], [0.104 * S, 0], [0.138 * S, L.doorLen * 0.92], [-0.138 * S, L.doorLen * 0.92]],
      0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const doorTopPivot = markNamedPart(mountPivotAtLocal('door_top_pivot', headOffset, [0, L.rDoorRing, hingeZ], {
      role: 'barndoor_top',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-105, 15] },
      defaultOpenRatio: openAmount
    }));
    const doorTopOffset = makeOffsetGroup(doorTopPivot, 'door_top_offset', { rot: [-leafOpenRad, 0, 0] });
    const leafTop = makeMesh('barndoor_leaf_top', vertLeafGeo, matTrim);
    doorTopOffset.add(leafTop);

    const doorBotPivot = markNamedPart(mountPivotAtLocal('door_bot_pivot', headOffset, [0, -L.rDoorRing, hingeZ], {
      role: 'barndoor_bottom',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-15, 105] },
      defaultOpenRatio: openAmount
    }));
    const doorBotOffset = makeOffsetGroup(doorBotPivot, 'door_bot_offset', { rot: [leafOpenRad, 0, 0] });
    const leafBot = makeMesh('barndoor_leaf_bot', vertLeafGeo, matTrim);
    doorBotOffset.add(leafBot);
    vertLeafGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('lens_fx', headOffset, [0, 0, L.barrelHalfL + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headOffset, [0, L.rBarrel + 0.082 * S, -0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.ballastY, L.ballastZ], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([hubMesh, lowerMast, upperMast, ballastMesh], {
    name: 'col_light_stand',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([barrelMesh, ventCowling, rearCap], {
    name: 'col_lamp_head',
    type: 'box',
    parentNode: headOffset,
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