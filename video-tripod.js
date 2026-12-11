// Asset: video_tripod | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Blueprint: Cinema 75mm fluid-head video tripod with twin-tube telescoping legs, optional mid-spreader & rolling dolly.
// Rig: hinge_mechanism (pan_head_pivot -> tilt_head_pivot -> lever_pivot) with zeroed rest pose.

export const meta = {
  id: 'video_tripod',
  name: 'Cinema Video Tripod',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'camera_mount', 'pan_tilt_head', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['tripod', 'video', 'camera', 'studio', 'creator', 'cinema', 'rig', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Quick-release fluid head mounting plate for cinema cameras, monitors, or studio lights',
    slot_1: 'Right-side 3/8-inch accessory rosette thread for magic arms or field monitors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_pro',
      options: ['carbon_pro', 'broadcast_silver', 'studio_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.05,
      max: 1.80,
      step: 0.05
    },
    hasMidSpreader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDollyWheels: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.5,
      max: 0.5,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Carbon Cinema Tripod',
      values: { colorway: 'carbon_pro', accentColor: '', tripodHeight: 1.45, hasMidSpreader: true, hasDollyWheels: false, tiltAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low-Angle Field Tripod',
      values: { colorway: 'broadcast_silver', accentColor: '', tripodHeight: 1.05, hasMidSpreader: false, hasDollyWheels: false, tiltAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Studio Dolly Rig',
      values: { colorway: 'studio_orange', accentColor: '', tripodHeight: 1.80, hasMidSpreader: true, hasDollyWheels: true, tiltAmount: 0.2, nightMode: false }
    },
    night_or_state: {
      label: 'Darkroom Broadcast Rig',
      values: { colorway: 'carbon_pro', accentColor: '#00E5FF', tripodHeight: 1.50, hasMidSpreader: true, hasDollyWheels: false, tiltAmount: -0.2, nightMode: true }
    },
    alt_silhouette: {
      label: 'Silver Rolling Dolly',
      values: { colorway: 'broadcast_silver', accentColor: '#FF9E2C', tripodHeight: 1.35, hasMidSpreader: false, hasDollyWheels: true, tiltAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'cinema_video_camera',
    'studio_ring_light',
    'boom_mic_stand',
    'field_director_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_pro', 'broadcast_silver', 'studio_orange'], 'carbon_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.05, 1.80, 1.45);
  const hasMidSpreader = options.hasMidSpreader !== undefined ? Boolean(options.hasMidSpreader) : true;
  const hasDollyWheels = Boolean(options.hasDollyWheels);
  const tiltAmount = clamp(options.tiltAmount, -0.5, 0.5, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasMidSpreader, hasDollyWheels, tiltAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carbon_pro:       { tube: '#2E333B', metal: '#3B424D', accent: '#C93B4B', rubber: '#22262C', brass: '#D4A24C', led: '#39FF88' },
    broadcast_silver: { tube: '#8D99A8', metal: '#B8C4D0', accent: '#2F6FD6', rubber: '#282D34', brass: '#D4A24C', led: '#00E5FF' },
    studio_orange:    { tube: '#343A42', metal: '#4A525E', accent: '#E86A24', rubber: '#23272D', brass: '#E0AE54', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_pro;
  const accentHex = resolveHex(accentColor, pal.accent);
  const ledHex = resolveHex(accentColor, pal.led);

  const heightNorm = (tripodHeight - 1.05) / 0.75;
  const footBaseY = hasDollyWheels ? 0.088 : 0.0;
  const headTotalH = 0.215;
  const bowlY = tripodHeight - headTotalH;
  const panY = bowlY + 0.052;
  const tiltLocalY = 0.082;
  const plateTopLocalY = 0.081;
  const rTop = 0.072;
  const rFoot = 0.34 + 0.14 * heightNorm;
  const rBowl = 0.068;
  const rTubeUp = 0.0115;
  const rTubeLow = 0.0135;
  const rWheel = 0.036;
  const rDial = 0.032;
  const rGrip = 0.0185;
  const headW = 0.108;
  const headH = 0.082;
  const headD = 0.126;

  const L = strictLayout({
    tripodHeight, heightNorm, footBaseY, headTotalH, bowlY, panY,
    tiltLocalY, plateTopLocalY, rTop, rFoot, rBowl, rTubeUp, rTubeLow,
    rWheel, rDial, rGrip, headW, headH, headD,
    smooth: roleProfile.smoothness || 2.45
  });

  const matTube = makeMat('mat_tripod_carbon', 'primary_surface', {
    color: pal.tube, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.45, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_tripod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_tripod_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_tripod_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_tripod_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_tripod_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_pro;
    const aHex = rHex(applied.accentColor, p.accent);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tripod_carbon) matByName.mat_tripod_carbon.color.set(p.tube);
    if (matByName.mat_tripod_metal) matByName.mat_tripod_metal.color.set(p.metal);
    if (matByName.mat_tripod_accent) matByName.mat_tripod_accent.color.set(aHex);
    if (matByName.mat_tripod_rubber) matByName.mat_tripod_rubber.color.set(p.rubber);
    if (matByName.mat_tripod_brass) matByName.mat_tripod_brass.color.set(p.brass);
    if (matByName.mat_tripod_led) {
      matByName.mat_tripod_led.color.set(lHex);
      setDayEmissive(matByName.mat_tripod_led, lHex, 0.22);
      setNightEmissive(matByName.mat_tripod_led, lHex, 1.45);
    }
  });

  const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
  const legTags = ['fl', 'rear', 'fr'];

  // ---- 1. Optional 3-Arm Rolling Studio Dolly Base ----
  if (hasDollyWheels) {
    const dollyHubGeo = makeLatheProfile([
      [0, 0.046], [0.056, 0.046], [0.062, 0.058], [0.062, 0.092], [0.048, 0.104], [0, 0.104]
    ], 16);
    const dollyHub = markNamedPart(makeMesh('tripod_dolly_hub', dollyHubGeo, matMetal));
    animGroup.add(dollyHub);
    dollyHubGeo.dispose();

    const dollyLockDialGeo = makeLatheProfile([
      [0, 0.102], [0.028, 0.102], [0.032, 0.124], [0.024, 0.132], [0, 0.132]
    ], 14);
    const dollyLockDial = makeMesh('tripod_dolly_center_dial', dollyLockDialGeo, matAccent);
    animGroup.add(dollyLockDial);
    dollyLockDialGeo.dispose();

    const wheelGeo = makeLatheProfile([
      [0, -0.015], [L.rWheel * 0.85, -0.015], [L.rWheel, -0.011], [L.rWheel, 0.011], [L.rWheel * 0.85, 0.015], [0, 0.015]
    ], 16);
    const wheelHubGeo = makeLatheProfile([
      [0, -0.017], [L.rWheel * 0.46, -0.017], [L.rWheel * 0.46, 0.017], [0, 0.017]
    ], 12);
    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.054, 0.056, 0.008, 2, 2.4));
    const cupGeo = makeLatheProfile([
      [0, 0], [0.036, 0], [0.040, 0.026], [0.032, 0.026], [0.030, 0.008], [0, 0.008]
    ], 14);
    const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.012, 0.042, 0.004, 1, 2.5));

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const tag = legTags[i];
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);
      const wx = sx * (L.rFoot + 0.022);
      const wz = sz * (L.rFoot + 0.022);
      const fx = sx * L.rFoot;
      const fz = sz * L.rFoot;

      makeStrutBetween(
        `tripod_dolly_arm_${tag}`,
        [sx * 0.042, 0.072, sz * 0.042],
        [wx, 0.074, wz],
        [0.019, 0.017],
        matMetal,
        { parent: animGroup, embed: 0.014, radialSeg: 8 }
      );

      const fork = makeMesh(`tripod_dolly_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(wx, 0.054, wz);
      fork.rotation.y = ang;
      animGroup.add(fork);

      const wheel = markNamedPart(makeMesh(`tripod_dolly_wheel_${tag}`, wheelGeo, matRubber));
      wheel.position.set(wx, L.rWheel, wz);
      wheel.rotation.set(0, ang, Math.PI * 0.5);
      animGroup.add(wheel);

      const hub = makeMesh(`tripod_dolly_wheel_hub_${tag}`, wheelHubGeo, matAccent);
      hub.position.set(wx, L.rWheel, wz);
      hub.rotation.set(0, ang, Math.PI * 0.5);
      animGroup.add(hub);

      const brake = makeMesh(`tripod_dolly_brake_${tag}`, brakeGeo, matAccent);
      brake.position.set(wx + sx * 0.024, 0.068, wz + sz * 0.024);
      brake.rotation.set(0.22, ang, 0);
      animGroup.add(brake);

      const cup = makeMesh(`tripod_dolly_cup_${tag}`, cupGeo, matMetal);
      cup.position.set(fx, 0.082, fz);
      animGroup.add(cup);
    }
    wheelGeo.dispose(); wheelHubGeo.dispose(); forkGeo.dispose(); cupGeo.dispose(); brakeGeo.dispose();
  }

  // ---- 2. Twin-Tube Telescoping Cinema Legs & Rubber/Spiked Feet ----
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.034, 0.012], [0.028, 0.024], [0.022, 0.034], [0, 0.034]
  ], 14);
  const ankleGeo = makeLatheProfile([
    [0, 0.028], [0.020, 0.028], [0.023, 0.056], [0.017, 0.072], [0, 0.072]
  ], 12);
  const lockCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074, 0.048, 0.042, 0.010, 2, L.smooth));
  const flipLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.052, 0.026, 0.006, 2, 2.4));
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.046, 0.046, 0.010, 2, L.smooth));
  const spikeGeo = makeLatheProfile([[0, 0.002], [0.008, 0.028], [0, 0.028]], 8);

  const spreaderT = 0.56;
  const spreaderAnchors = [];
  const legTopY = L.bowlY - 0.012;
  const legBotY = L.footBaseY + 0.056;

  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const tag = legTags[i];
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const tx = Math.cos(ang);
    const tz = -Math.sin(ang);

    const topCenter = [sx * L.rTop, legTopY, sz * L.rTop];
    const botCenter = [sx * L.rFoot, legBotY, sz * L.rFoot];
    const midT = 0.54;
    const midCenter = [
      topCenter[0] + (botCenter[0] - topCenter[0]) * midT,
      topCenter[1] + (botCenter[1] - topCenter[1]) * midT,
      topCenter[2] + (botCenter[2] - topCenter[2]) * midT
    ];

    const dx = botCenter[0] - topCenter[0];
    const dy = botCenter[1] - topCenter[1];
    const dz = botCenter[2] - topCenter[2];
    const radialDist = Math.hypot(dx, dz);
    const legPitch = Math.atan2(radialDist, -dy);

    // Foot pad + ankle + hidden metal spike
    const footPad = markNamedPart(makeMesh(`tripod_foot_${tag}`, footPadGeo, matRubber));
    footPad.position.set(sx * L.rFoot, L.footBaseY, sz * L.rFoot);
    const ankle = makeMesh(`tripod_ankle_${tag}`, ankleGeo, matMetal);
    ankle.position.set(sx * L.rFoot, L.footBaseY, sz * L.rFoot);
    animGroup.add(footPad, ankle);

    if (!hasDollyWheels) {
      const spike = makeMesh(`tripod_spike_${tag}`, spikeGeo, matBrass);
      spike.position.set(sx * L.rFoot, L.footBaseY, sz * L.rFoot);
      animGroup.add(spike);
    }

    // Top hinge knuckle connecting leg to central spider bowl
    const knuckle = makeMesh(`tripod_hinge_knuckle_${tag}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(topCenter[0], topCenter[1], topCenter[2]);
    knuckle.rotation.set(0, ang, 0);
    animGroup.add(knuckle);

    // Twin parallel upper carbon tubes (Stage 1)
    for (const [sideTag, sgn] of [['a', -1], ['b', 1]]) {
      const off = sgn * 0.022;
      makeStrutBetween(
        `tripod_leg_upper_${tag}_${sideTag}`,
        [topCenter[0] + tx * off, topCenter[1], topCenter[2] + tz * off],
        [midCenter[0] + tx * (off * 0.88), midCenter[1], midCenter[2] + tz * (off * 0.88)],
        L.rTubeUp,
        matTube,
        { parent: animGroup, embed: 0.016, radialSeg: 10 }
      );
    }

    // Mid-stage flip-lock collar & lever
    const collar = markNamedPart(makeMesh(`tripod_leg_collar_${tag}`, lockCollarGeo, matMetal));
    collar.position.set(midCenter[0], midCenter[1], midCenter[2]);
    collar.rotation.order = 'YXZ';
    collar.rotation.set(-legPitch, ang, 0);
    animGroup.add(collar);

    const lever = makeMesh(`tripod_leg_lever_${tag}`, flipLeverGeo, matAccent);
    lever.position.set(midCenter[0] + sx * 0.024, midCenter[1] - 0.008, midCenter[2] + sz * 0.024);
    lever.rotation.order = 'YXZ';
    lever.rotation.set(-legPitch, ang, 0);
    animGroup.add(lever);

    // Single chunky lower telescoping carbon tube (Stage 2)
    makeStrutBetween(
      `tripod_leg_lower_${tag}`,
      midCenter,
      botCenter,
      [L.rTubeLow, L.rTubeLow * 0.90],
      matTube,
      { parent: animGroup, embed: 0.018, radialSeg: 10 }
    );

    spreaderAnchors.push([
      topCenter[0] + (botCenter[0] - topCenter[0]) * spreaderT,
      topCenter[1] + (botCenter[1] - topCenter[1]) * spreaderT,
      topCenter[2] + (botCenter[2] - topCenter[2]) * spreaderT
    ]);
  }
  footPadGeo.dispose(); ankleGeo.dispose(); lockCollarGeo.dispose();
  flipLeverGeo.dispose(); hingeKnuckleGeo.dispose(); spikeGeo.dispose();

  // ---- 3. Optional Mid-Level Telescopic Spreader ----
  if (hasMidSpreader) {
    const spY = spreaderAnchors[0][1];
    const spHubGeo = makeLatheProfile([
      [0, spY - 0.022], [0.042, spY - 0.022], [0.048, spY - 0.012],
      [0.048, spY + 0.012], [0.040, spY + 0.022], [0, spY + 0.022]
    ], 16);
    const spHub = markNamedPart(makeMesh('tripod_spreader_hub', spHubGeo, matMetal));
    animGroup.add(spHub);
    spHubGeo.dispose();

    const spDialGeo = makeLatheProfile([
      [0, spY + 0.020], [0.026, spY + 0.020], [0.030, spY + 0.038], [0.022, spY + 0.044], [0, spY + 0.044]
    ], 14);
    const spDial = makeMesh('tripod_spreader_dial', spDialGeo, matAccent);
    animGroup.add(spDial);
    spDialGeo.dispose();

    const spRingGeo = makeLatheProfile([[0, -0.012], [0.016, -0.012], [0.016, 0.012], [0, 0.012]], 10);
    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const tag = legTags[i];
      const anchor = spreaderAnchors[i];
      const sx = Math.sin(ang);
      const sz = Math.cos(ang);

      makeStrutBetween(
        `tripod_spreader_arm_${tag}`,
        [sx * 0.034, spY, sz * 0.034],
        anchor,
        [0.011, 0.0095],
        matMetal,
        { parent: animGroup, embed: 0.015, radialSeg: 8 }
      );

      const midX = sx * 0.034 + (anchor[0] - sx * 0.034) * 0.55;
      const midZ = sz * 0.034 + (anchor[2] - sz * 0.034) * 0.55;
      const spRing = makeMesh(`tripod_spreader_lock_${tag}`, spRingGeo, matAccent);
      spRing.position.set(midX, spY, midZ);
      spRing.rotation.set(Math.PI * 0.5, 0, -ang);
      animGroup.add(spRing);
    }
    spRingGeo.dispose();
  }

  // ---- 4. Central 75mm Spider Bowl & Underslung Tie-Down Handle ----
  const bowlGeo = makeLatheProfile([
    [0, L.bowlY - 0.046], [0.046, L.bowlY - 0.046], [0.064, L.bowlY - 0.032],
    [L.rBowl, L.bowlY - 0.010], [L.rBowl, L.bowlY + 0.022], [0.056, L.bowlY + 0.030], [0, L.bowlY + 0.030]
  ], 18);
  const bowlMesh = markNamedPart(makeMesh('tripod_spider_bowl', bowlGeo, matMetal));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const halfBallGeo = makeLatheProfile([
    [0, L.bowlY + 0.024], [0.052, L.bowlY + 0.024], [0.055, L.bowlY + 0.048], [0.046, L.bowlY + 0.056], [0, L.bowlY + 0.056]
  ], 16);
  const halfBall = makeMesh('tripod_leveling_ball', halfBallGeo, matTube);
  animGroup.add(halfBall);
  halfBallGeo.dispose();

  const tieDownGeo = makeLatheProfile([
    [0, L.bowlY - 0.165], [0.024, L.bowlY - 0.165], [0.028, L.bowlY - 0.145],
    [0.018, L.bowlY - 0.125], [0.012, L.bowlY - 0.042], [0, L.bowlY - 0.042]
  ], 14);
  const tieDown = markNamedPart(makeMesh('tripod_tiedown_handle', tieDownGeo, matRubber));
  animGroup.add(tieDown);
  tieDownGeo.dispose();

  const tieWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.020, 0.022, 0.006, 1, 2.5));
  const tieWing = makeMesh('tripod_tiedown_wings', tieWingGeo, matAccent);
  tieWing.position.set(0, L.bowlY - 0.152, 0);
  animGroup.add(tieWing);
  tieWingGeo.dispose();

  // ---- 5. Articulated Fluid Pan/Tilt Head (Zeroed Pivots) ----
  const panHeadPivot = markNamedPart(mountPivotAtLocal('pan_head_pivot', animGroup, [0, L.panY, 0], {
    role: 'pan_turntable',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const panBaseGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.056, 0.012], [0.056, 0.032], [0.048, 0.040], [0, 0.040]
  ], 18);
  const panBase = markNamedPart(makeMesh('tripod_pan_base', panBaseGeo, matMetal));
  panHeadPivot.add(panBase);
  panBaseGeo.dispose();

  const panScaleRingGeo = makeLatheProfile([
    [0, 0.012], [0.058, 0.012], [0.058, 0.024], [0, 0.024]
  ], 18);
  const panScaleRing = makeMesh('tripod_pan_scale_ring', panScaleRingGeo, matAccent);
  panHeadPivot.add(panScaleRing);
  panScaleRingGeo.dispose();

  // Fluid Head Lower Yoke Body
  const headBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.014, 2, L.smooth));
  const headBody = markNamedPart(makeMesh('tripod_fluid_head_body', headBodyGeo, matMetal));
  headBody.position.set(0, 0.036 + L.headH * 0.5, 0);
  panHeadPivot.add(headBody);
  headBodyGeo.dispose();

  // Rear spec plate decal + illuminated bubble spirit level on -Z (back_34 polish)
  const matRearSpecDecal = makeCanvasDecal('mat_tripod_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLUID PRO-75', w * 0.5, 50, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX LOAD 12 KG', w * 0.5, 92, w - 28);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('tripod_rear_spec_decal', headBody, matRearSpecDecal, [0.072, 0.036], {
    face: '-z',
    offsetUV: [0, 0.012],
    surfaceOffset: 0.004,
    parent: panHeadPivot
  });

  const bubbleBezelGeo = makeLatheProfile([
    [0, -0.010], [0.015, -0.010], [0.016, 0.006], [0.012, 0.008], [0, 0.008]
  ], 14);
  const bubbleBezel = makeMesh('tripod_bubble_bezel', bubbleBezelGeo, matTube);
  bubbleBezel.position.set(-0.028, 0.048, -L.headD * 0.5 - 0.004);
  bubbleBezel.rotation.x = -Math.PI * 0.5;
  panHeadPivot.add(bubbleBezel);
  bubbleBezelGeo.dispose();

  const bubbleVial = makeMesh('tripod_bubble_level_led', new THREE.SphereGeometry(0.010, 10, 8), matLed, false);
  bubbleVial.scale.set(1.0, 1.0, 0.55);
  bubbleVial.position.set(-0.028, 0.048, -L.headD * 0.5 - 0.010);
  panHeadPivot.add(bubbleVial);

  // Pan Lock Knob (rear-right)
  const panLockKnobGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.016, 0.024], [0.012, 0.030], [0, 0.030]
  ], 12);
  const panLockKnob = makeMesh('tripod_pan_lock_knob', panLockKnobGeo, matRubber);
  panLockKnob.position.set(0.026, 0.048, -L.headD * 0.5 - 0.002);
  panLockKnob.rotation.x = -Math.PI * 0.5;
  panHeadPivot.add(panLockKnob);
  panLockKnobGeo.dispose();

  // Left-side (+X) Tilt Drag Dial + Circular Decal
  const dragDialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.026], [L.rDial * 0.88, 0.030], [0, 0.030]
  ], 16);
  const dragDial = markNamedPart(makeMesh('tripod_tilt_drag_dial', dragDialGeo, matRubber));
  dragDial.position.set(L.headW * 0.5 - 0.004, L.tiltLocalY, 0);
  dragDial.rotation.z = -Math.PI * 0.5;
  panHeadPivot.add(dragDial);
  dragDialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_tripod_drag_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DRAG', cx, cy - 10, w * 0.58);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('0 · 3 · 5', cx, cy + 40, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('tripod_drag_dial_decal', dragDial, matDialDecal, [L.rDial * 1.68, L.rDial * 1.68], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: panHeadPivot
  });

  // Right-side (-X) Accessory Rosette + Tilt Lock Lever
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.022, 0], [0.022, 0.014], [0.016, 0.018], [0, 0.018]
  ], 14);
  const rosetteL = makeMesh('tripod_rosette_r', rosetteGeo, matBrass);
  rosetteL.position.set(-L.headW * 0.5 + 0.002, L.tiltLocalY, 0.018);
  rosetteL.rotation.z = Math.PI * 0.5;
  panHeadPivot.add(rosetteL);
  rosetteGeo.dispose();

  const tiltLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.018, 0.068, 0.005, 1, 2.5));
  const tiltLock = makeMesh('tripod_tilt_lock_handle', tiltLockGeo, matAccent);
  tiltLock.position.set(-L.headW * 0.5 - 0.014, L.tiltLocalY - 0.014, -0.024);
  tiltLock.rotation.x = 0.28;
  panHeadPivot.add(tiltLock);
  tiltLockGeo.dispose();

  // ---- 6. Tilting Fluid Head Cradle, Quick-Release Plate & Pan Handle ----
  const tiltHeadPivot = markNamedPart(mountPivotAtLocal('tilt_head_pivot', panHeadPivot, [0, L.tiltLocalY, 0], {
    role: 'tilt_cradle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] },
    defaultOpenRatio: tiltAmount
  }));
  const tiltOffset = makeOffsetGroup(tiltHeadPivot, 'tilt_head_offset', { rot: [tiltAmount * 0.9, 0, 0] });

  const cradleGeo = makeRecessedPanel(0.118, 0.044, 0.148, 0.014, 0.018, 0.006, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('tripod_tilt_cradle', cradleGeo, matMetal));
  cradleMesh.position.set(0, 0.036, 0);
  tiltOffset.add(cradleMesh);
  cradleGeo.dispose();

  // Quick-Release Dovetail Camera Plate
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.022, 0.132, 0.006, 2, 2.5));
  const plateMesh = markNamedPart(makeMesh('tripod_qr_plate', plateGeo, matTube));
  plateMesh.position.set(0, 0.064, 0);
  tiltOffset.add(plateMesh);
  plateGeo.dispose();

  const rubberStripGeo = makeRoundedBox(0.018, 0.005, 0.112, 0.002, 1, 2.4);
  for (const [sTag, sx] of [['l', 0.028], ['r', -0.028]]) {
    const strip = makeMesh(`tripod_plate_pad_${sTag}`, rubberStripGeo, matRubber);
    strip.position.set(sx, 0.076, 0);
    tiltOffset.add(strip);
  }
  rubberStripGeo.dispose();

  const screwGeo = makeLatheProfile([[0, 0], [0.007, 0], [0.007, 0.012], [0.005, 0.014], [0, 0.014]], 10);
  for (const [sIdx, sz] of [[1, 0.026], [2, -0.024]]) {
    const screw = makeMesh(`tripod_mount_screw_${sIdx}`, screwGeo, matBrass);
    screw.position.set(0, 0.074, sz);
    tiltOffset.add(screw);
  }
  screwGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_tripod_plate_top', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 16);
    ctx2d.lineTo(w * 0.5, h - 16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LENS ▲', w * 0.5, 58, w - 24);
  }, { width: 128, height: 192, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('tripod_plate_decal', plateMesh, matPlateDecal, [0.036, 0.056], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.004,
    parent: tiltOffset
  });

  // Quick-Release Safety Lever (hinge_mechanism lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', tiltOffset, [-0.056, 0.052, 0.024], {
    role: 'quick_release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-45, 0] }
  }));
  const qrLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.016, 0.054, 0.005, 1, 2.4));
  const qrLever = makeMesh('tripod_qr_lock_lever', qrLeverGeo, matAccent);
  qrLever.position.set(-0.010, 0, -0.022);
  leverPivot.add(qrLever);
  qrLeverGeo.dispose();

  // Asymmetric Cinema Pan Handle (extends backward -Z & right -X from tilting cradle)
  const panKnuckleGeo = makeLatheProfile([[0, 0], [0.020, 0], [0.020, 0.024], [0.016, 0.028], [0, 0.028]], 12);
  const panKnuckle = makeMesh('tripod_pan_bar_knuckle', panKnuckleGeo, matAccent);
  panKnuckle.position.set(-0.058, 0.030, -0.044);
  panKnuckle.rotation.z = Math.PI * 0.5;
  tiltOffset.add(panKnuckle);
  panKnuckleGeo.dispose();

  const panBarPts = [
    [-0.072, 0.030, -0.044],
    [-0.092, 0.016, -0.145],
    [-0.104, -0.042, -0.340],
    [-0.108, -0.078, -0.445]
  ];
  const panBarGeo = makeTaperedTube(panBarPts, [0.0095, 0.0095, 0.009, 0.0085], 16, 10);
  const panBar = markNamedPart(makeMesh('tripod_pan_bar_shaft', panBarGeo, matMetal));
  tiltOffset.add(panBar);
  panBarGeo.dispose();

  const panGripPts = [
    [-0.101, -0.028, -0.295],
    [-0.105, -0.056, -0.375],
    [-0.109, -0.082, -0.455]
  ];
  const panGripGeo = makeTaperedTube(panGripPts, [L.rGrip * 0.88, L.rGrip, L.rGrip * 0.96], 12, 12);
  const panGrip = markNamedPart(makeMesh('tripod_pan_bar_grip', panGripGeo, matRubber));
  tiltOffset.add(panGrip);
  panGripGeo.dispose();

  const panCap = makeMesh('tripod_pan_bar_endcap', new THREE.SphereGeometry(L.rGrip * 0.92, 10, 8), matAccent);
  panCap.position.set(-0.109, -0.082, -0.456);
  tiltOffset.add(panCap);

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('top_stack', tiltOffset, [0, L.plateTopLocalY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', panHeadPivot, [-L.headW * 0.5 - 0.018, L.tiltLocalY, 0.018], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panHeadPivot, {
    name: 'col_tripod_head',
    type: 'box',
    parentNode: panHeadPivot,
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