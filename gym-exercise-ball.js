// Asset: gym_exercise_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'gym_exercise_ball',
  name: 'Gym Exercise Ball',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ergonomic_seating', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'exercise_ball', 'yoga', 'stability', 'seating', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Ergonomic compressed seating anchor on top of the stability ball',
    top_stack: 'Crown apex anchor for resting small gym towels or accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_pro',
      options: ['cobalt_pro', 'coral_studio', 'emerald_zen', 'obsidian_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.65,
      min: 0.55,
      max: 0.75,
      step: 0.05
    },
    hasStabilityRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    accessorySet: {
      type: 'select',
      group: 'structure',
      default: 'resistance_bands',
      options: ['none', 'resistance_bands', 'pump_and_bands']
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
      label: 'Cobalt Pro Stability Kit',
      values: { colorway: 'cobalt_pro', accentColor: '', ballDiameter: 0.65, hasStabilityRing: true, accessorySet: 'resistance_bands', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Coral Yoga Ball',
      values: { colorway: 'coral_studio', accentColor: '', ballDiameter: 0.55, hasStabilityRing: false, accessorySet: 'none', nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Obsidian Full Trainer Station',
      values: { colorway: 'obsidian_iron', accentColor: '', ballDiameter: 0.75, hasStabilityRing: true, accessorySet: 'pump_and_bands', nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Studio Smart Ball',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', ballDiameter: 0.65, hasStabilityRing: true, accessorySet: 'pump_and_bands', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Emerald Free-Roll Band Kit',
      values: { colorway: 'emerald_zen', accentColor: '#FF9E2C', ballDiameter: 0.70, hasStabilityRing: false, accessorySet: 'resistance_bands', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'hex_dumbbell_rack',
    'rolled_yoga_mat',
    'kettlebell_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_pro', 'coral_studio', 'emerald_zen', 'obsidian_iron'], 'cobalt_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.55, 0.75, 0.65);
  const hasStabilityRing = options.hasStabilityRing !== undefined ? Boolean(options.hasStabilityRing) : true;
  const accessorySet = pick(options.accessorySet, ['none', 'resistance_bands', 'pump_and_bands'], 'resistance_bands');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasStabilityRing, accessorySet, nightMode, scale: S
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
    cobalt_pro:    { ball: '#2F6FD6', grip: '#253248', stripe: '#E8F0FA', band: '#FF6B4A', hardware: '#B8C4D0', glow: '#00E5FF' },
    coral_studio:  { ball: '#E05A64', grip: '#4A343B', stripe: '#FFF6E5', band: '#3B8C5A', hardware: '#D4A24C', glow: '#FF9E2C' },
    emerald_zen:   { ball: '#3B8C5A', grip: '#263830', stripe: '#F0F5EC', band: '#D4A24C', hardware: '#B8C4D0', glow: '#7CFF6B' },
    obsidian_iron: { ball: '#3A414A', grip: '#1F242B', stripe: '#C93B4B', band: '#FF9E2C', hardware: '#B8C4D0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBall = (ballDiameter * 0.5) * S;
  const ringH = 0.095 * S;
  const rRingInner = rBall * 0.62;
  const rRingOuter = rBall * 0.94;
  const ballCenterY = hasStabilityRing
    ? (ringH * 0.85 + rBall * 0.785 - 0.015 * S)
    : (rBall * 0.96);
  const ballTopY = ballCenterY + rBall * 0.98;
  const seatPointY = clamp(ballCenterY + rBall * 0.48, 0.40, 0.52, 0.48);
  const L = strictLayout({
    S,
    rBall,
    ringH,
    rRingInner,
    rRingOuter,
    ballCenterY,
    ballTopY,
    seatPointY,
    rBandTube: 0.0085 * S,
    rHandle: 0.021 * S,
    handleLen: 0.13 * S,
    rPump: 0.027 * S,
    pumpH: 0.30 * S,
    hasStabilityRing,
    hasBands: accessorySet === 'resistance_bands' || accessorySet === 'pump_and_bands',
    hasPump: accessorySet === 'pump_and_bands'
  });

  const matBall = makeMat('mat_ball_vinyl', 'primary_surface', {
    color: pal.ball,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_ball_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.50,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matBand = makeMat('mat_band_latex', 'cloth_accent', {
    color: pal.band,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matFoam = makeMat('mat_handle_foam', 'cloth_accent', {
    color: '#262B33',
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'knurled_grip'
  });
  const matHardware = makeMat('mat_gym_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_smart_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_vinyl) matByName.mat_ball_vinyl.color.set(p.ball);
    if (matByName.mat_ball_grip) matByName.mat_ball_grip.color.set(p.grip);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_band_latex) matByName.mat_band_latex.color.set(p.band);
    if (matByName.mat_gym_hardware) matByName.mat_gym_hardware.color.set(p.hardware);
    if (matByName.mat_smart_glow) {
      matByName.mat_smart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_smart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_smart_glow, gHex, 1.45);
    }
  });

  // 1. Primary sculpted anti-burst ball shell (slightly settled bottom contact patch)
  const ballPairs = [];
  const profileSteps = 22;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const phi = -Math.PI * 0.5 + t * Math.PI;
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    const r = i === 0 || i === profileSteps ? 0 : L.rBall * cosP;
    const yScale = sinP < 0 ? 0.96 : 0.98;
    const y = L.ballCenterY + L.rBall * sinP * yScale;
    ballPairs.push([r, y]);
  }
  const ballGeo = makeLatheProfile(ballPairs, 28);
  const ballMesh = markNamedPart(makeMesh('ball_core_shell', ballGeo, matBall));
  animGroup.add(ballMesh);
  ballGeo.dispose();

  // 2. Sculpted anti-slip concentric grip ribs (8 latitude bands clear of equatorial decals)
  const ribLatitudes = [-42, -30, -18, 18, 30, 42, 54, 66];
  for (const [idx, latDeg] of ribLatitudes.entries()) {
    const latRad = (latDeg * Math.PI) / 180;
    const rLat = L.rBall * Math.cos(latRad) - 0.0015 * S;
    const yScale = latDeg < 0 ? 0.96 : 0.98;
    const yLat = L.ballCenterY + L.rBall * Math.sin(latRad) * yScale;
    const ribGeo = new THREE.TorusGeometry(rLat, 0.0062 * S, 8, 28);
    const ribMesh = makeMesh(`ball_grip_rib_${idx + 1}`, ribGeo, matGrip);
    ribMesh.rotation.x = Math.PI * 0.5;
    ribMesh.position.set(0, yLat, 0);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 3. Equatorial contrast band + twin raised piping rings
  const eqBandGeo = makeLatheProfile([
    [L.rBall * 0.985, L.ballCenterY - 0.022 * S],
    [L.rBall * 1.005, L.ballCenterY - 0.018 * S],
    [L.rBall * 1.007, L.ballCenterY],
    [L.rBall * 1.005, L.ballCenterY + 0.018 * S],
    [L.rBall * 0.985, L.ballCenterY + 0.022 * S]
  ], 28);
  const eqBand = markNamedPart(makeMesh('ball_equator_band', eqBandGeo, matStripe));
  animGroup.add(eqBand);
  eqBandGeo.dispose();

  for (const [tag, dy] of [['top', 0.022 * S], ['bot', -0.022 * S]]) {
    const pipGeo = new THREE.TorusGeometry(L.rBall * 0.998, 0.0052 * S, 8, 28);
    const pip = makeMesh(`ball_equator_piping_${tag}`, pipGeo, matGrip);
    pip.rotation.x = Math.PI * 0.5;
    pip.position.set(0, L.ballCenterY + dy, 0);
    animGroup.add(pip);
    pipGeo.dispose();
  }

  // 4. Molded top & bottom pole medallions + side anchor tabs
  const capTopGeo = makeLatheProfile([
    [0, L.ballTopY - 0.014 * S],
    [0.056 * S, L.ballTopY - 0.010 * S],
    [0.058 * S, L.ballTopY + 0.002 * S],
    [0.044 * S, L.ballTopY + 0.006 * S],
    [0, L.ballTopY + 0.006 * S]
  ], 16);
  const capTop = markNamedPart(makeMesh('ball_pole_cap_top', capTopGeo, matGrip));
  animGroup.add(capTop);
  capTopGeo.dispose();

  const ballBotY = L.ballCenterY - L.rBall * 0.96;
  const capBotGeo = makeLatheProfile([
    [0, ballBotY],
    [0.064 * S, ballBotY],
    [0.068 * S, ballBotY + 0.014 * S],
    [0, ballBotY + 0.018 * S]
  ], 16);
  const capBot = makeMesh('ball_pole_cap_bot', capBotGeo, matGrip);
  animGroup.add(capBot);
  capBotGeo.dispose();

  // Molded side grip lugs (also anchor bands when ring is hidden)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.012 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const lug = makeMesh(`ball_side_tab_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matGrip);
    lug.position.set(sgn * (L.rBall * 0.91), L.ballCenterY - L.rBall * 0.34, 0.02 * S);
    lug.rotation.z = sgn * 0.38;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 5. Recessed air-valve plug assembly on upper-front-left shoulder
  const valveElev = 0.72;
  const valveAz = 0.52;
  const vx = L.rBall * Math.cos(valveElev) * Math.sin(valveAz);
  const vy = L.ballCenterY + L.rBall * Math.sin(valveElev) * 0.98;
  const vz = L.rBall * Math.cos(valveElev) * Math.cos(valveAz);
  const valveGroup = new THREE.Group();
  valveGroup.name = 'ball_valve_assembly';
  valveGroup.position.set(vx, vy, vz);
  valveGroup.lookAt(vx * 2, vy + (vy - L.ballCenterY), vz * 2);
  animGroup.add(valveGroup);

  const valveHousingGeo = makeLatheProfile([
    [0, -0.012 * S], [0.026 * S, -0.012 * S], [0.028 * S, 0.004 * S],
    [0.022 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const valveHousing = markNamedPart(makeMesh('ball_valve_housing', valveHousingGeo, matHardware));
  valveHousing.rotation.x = Math.PI * 0.5;
  valveGroup.add(valveHousing);
  valveHousingGeo.dispose();

  const valvePlugGeo = makeLatheProfile([
    [0, -0.004 * S], [0.016 * S, -0.004 * S], [0.017 * S, 0.011 * S],
    [0.013 * S, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const valvePlug = makeMesh('ball_valve_plug', valvePlugGeo, matStripe);
  valvePlug.rotation.x = Math.PI * 0.5;
  valveGroup.add(valvePlug);
  valvePlugGeo.dispose();

  const pullTabGeo = makeRoundedBox(0.010 * S, 0.006 * S, 0.024 * S, 0.002 * S, 1, 2.4);
  const pullTab = makeMesh('ball_valve_pull_tab', pullTabGeo, matStripe);
  pullTab.position.set(0, 0.010 * S, 0.012 * S);
  valveGroup.add(pullTab);
  pullTabGeo.dispose();

  // 6. Localized Smart Posture / Pressure Sensor Puck (front collar or ring badge)
  const sensorY = L.hasStabilityRing ? L.ringH * 0.52 : (L.ballCenterY - L.rBall * 0.36);
  const sensorZ = L.hasStabilityRing ? (L.rRingOuter - 0.006 * S) : (L.rBall * 0.90);
  const sensorTiltX = L.hasStabilityRing ? -0.18 : 0.36;
  const sensorGroup = new THREE.Group();
  sensorGroup.name = 'smart_sensor_hub';
  sensorGroup.position.set(0, sensorY, sensorZ);
  sensorGroup.rotation.x = sensorTiltX;
  animGroup.add(sensorGroup);

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.022 * S, 0.010 * S, 2, 2.5));
  const sensorBezel = markNamedPart(makeMesh('ball_smart_sensor_bezel', bezelGeo, matHardware));
  sensorGroup.add(sensorBezel);
  bezelGeo.dispose();

  const sensorFaceGeo = makeRoundedBox(0.076 * S, 0.028 * S, 0.010 * S, 0.006 * S, 1, 2.5);
  const sensorFace = makeMesh('ball_smart_sensor_ring', sensorFaceGeo, matGrip);
  sensorFace.position.set(0, 0, 0.009 * S);
  sensorGroup.add(sensorFace);
  sensorFaceGeo.dispose();

  const ledCoreGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const ledCore = makeMesh('ball_smart_led_core', ledCoreGeo, matGlow, false);
  ledCore.position.set(0, 0, 0.013 * S);
  sensorGroup.add(ledCore);
  ledCoreGeo.dispose();

  // 7. Front & Rear High-Res Brand / Posture Guide Decals
  const sizeLabel = `${Math.round(ballDiameter * 100)} CM`;
  const matFrontDecal = makeCanvasDecal('mat_ball_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 36, 0.88)';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTI-BURST PRO', w * 0.5, h * 0.38, w - 76);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText(`${sizeLabel}  ·  CORE FIT`, w * 0.5, h * 0.68, w - 76);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('ball_front_logo_decal', ballMesh, matFrontDecal, [L.rBall * 0.76, L.rBall * 0.32], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.008 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_ball_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(20, 26, 36, 0.82)';
    ctx2d.fillRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 300 KG', w * 0.5, h * 0.38, w - 84);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('INFLATE TO FIRM · NON-SLIP', w * 0.5, h * 0.68, w - 84);
  }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

  mountSurfaceDecal('ball_rear_guide_decal', ballMesh, matRearDecal, [L.rBall * 0.68, L.rBall * 0.28], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.008 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional Inflatable Stability Base Ring (Structure Knob)
  if (L.hasStabilityRing) {
    const rMid = (L.rRingInner + L.rRingOuter) * 0.5;
    const rTubeX = (L.rRingOuter - L.rRingInner) * 0.5;
    const rTubeY = L.ringH * 0.5;
    const ringPts = [];
    const ringSegs = 16;
    for (let i = 0; i <= ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      const rx = rMid + rTubeX * Math.cos(a);
      const ry = Math.max(0, rTubeY + rTubeY * Math.sin(a));
      ringPts.push([rx, ry]);
    }
    const ringGeo = makeLatheProfile(ringPts, 28);
    const ringMesh = markNamedPart(makeMesh('stability_ring_body', ringGeo, matGrip));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.055 * S, 0.006 * S, 1, 2.6));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
      const foot = makeMesh(`stability_ring_foot_${fi + 1}`, footGeo, matFoam);
      foot.position.set(Math.sin(ang) * rMid, 0.009 * S, Math.cos(ang) * rMid);
      foot.rotation.y = ang;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 8, 14);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const anchorPad = makeMesh(`stability_ring_anchor_${tag}`, makeRoundedBox(0.028 * S, 0.040 * S, 0.052 * S, 0.008 * S, 1, 2.5), matStripe);
      anchorPad.position.set(sgn * (L.rRingOuter - 0.008 * S), L.ringH * 0.52, 0.02 * S);
      animGroup.add(anchorPad);

      const dRing = makeMesh(`stability_ring_dloop_${tag}`, dRingGeo, matHardware);
      dRing.position.set(sgn * (L.rRingOuter + 0.014 * S), L.ringH * 0.52, 0.02 * S);
      dRing.rotation.y = Math.PI * 0.5;
      animGroup.add(dRing);
    }
    dRingGeo.dispose();
  }

  // 9. Optional Dual Resistance Band Handles (Structure Knob)
  if (L.hasBands) {
    const gripGeo = makeLatheProfile([
      [0, -L.handleLen * 0.5],
      [L.rHandle * 0.92, -L.handleLen * 0.5],
      [L.rHandle, -L.handleLen * 0.38],
      [L.rHandle * 0.88, 0],
      [L.rHandle, L.handleLen * 0.38],
      [L.rHandle * 0.92, L.handleLen * 0.5],
      [0, L.handleLen * 0.5]
    ], 14);
    const carabinerGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 12);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = L.hasStabilityRing ? sgn * (L.rRingOuter + 0.016 * S) : sgn * (L.rBall * 0.93);
      const ay = L.hasStabilityRing ? L.ringH * 0.52 : (L.ballCenterY - L.rBall * 0.34);
      const az = 0.02 * S;

      const carabiner = makeMesh(`band_carabiner_${tag}`, carabinerGeo, matHardware);
      carabiner.position.set(ax, ay, az);
      carabiner.rotation.x = Math.PI * 0.5;
      animGroup.add(carabiner);

      const hx = sgn * (L.rBall + 0.19 * S);
      const hy = L.rHandle + 0.003 * S;
      const hz = 0.21 * S;

      const tubePts = [
        [ax, ay, az],
        [ax + sgn * 0.08 * S, Math.max(0.045 * S, ay * 0.72), az + 0.06 * S],
        [hx - sgn * 0.03 * S, 0.028 * S, hz - 0.11 * S],
        [hx, 0.024 * S, hz - 0.055 * S]
      ];
      const tubeGeo = makeTaperedTube(tubePts, L.rBandTube, 18, 8);
      const tubeMesh = markNamedPart(makeMesh(`band_tube_${tag}`, tubeGeo, matBand));
      animGroup.add(tubeMesh);
      tubeGeo.dispose();

      const clipNode = [hx, 0.024 * S, hz - 0.055 * S];
      const clipRing = makeMesh(`band_clip_${tag}`, carabinerGeo, matHardware);
      clipRing.position.set(clipNode[0], clipNode[1], clipNode[2]);
      clipRing.rotation.x = Math.PI * 0.5;
      animGroup.add(clipRing);

      const yaw = sgn * 0.38;
      const dx = Math.cos(yaw) * (L.handleLen * 0.44);
      const dz = -Math.sin(yaw) * (L.handleLen * 0.44);
      const endA = [hx - dx, hy, hz - dz];
      const endB = [hx + dx, hy, hz + dz];
      makeStrutBetween(`band_strap_${tag}_a`, clipNode, endA, 0.0055 * S, matGrip, { parent: animGroup, embed: 0.008 * S });
      makeStrutBetween(`band_strap_${tag}_b`, clipNode, endB, 0.0055 * S, matGrip, { parent: animGroup, embed: 0.008 * S });

      const gripMesh = markNamedPart(makeMesh(`band_handle_grip_${tag}`, gripGeo, matFoam));
      gripMesh.position.set(hx, hy, hz);
      gripMesh.rotation.set(0, yaw, Math.PI * 0.5);
      animGroup.add(gripMesh);
    }
    gripGeo.dispose();
    carabinerGeo.dispose();
  }

  // 10. Optional Dual-Action Hand Air Pump + Pressure Gauge (Structure Knob)
  if (L.hasPump) {
    const px = -(L.rBall + 0.18 * S);
    const pz = -0.18 * S;
    const pumpGroup = new THREE.Group();
    pumpGroup.name = 'air_pump_assembly';
    pumpGroup.position.set(px, 0, pz);
    pumpGroup.rotation.y = 0.42;
    animGroup.add(pumpGroup);

    const basePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.022 * S, 0.088 * S, 0.008 * S, 2, 2.5));
    const basePad = markNamedPart(makeMesh('pump_base_foot', basePadGeo, matGrip));
    basePad.position.set(0, 0.011 * S, 0);
    pumpGroup.add(basePad);
    basePadGeo.dispose();

    const barrelGeo = makeLatheProfile([
      [0, 0.018 * S],
      [L.rPump * 1.15, 0.018 * S],
      [L.rPump * 1.05, 0.042 * S],
      [L.rPump, 0.048 * S],
      [L.rPump, L.pumpH],
      [L.rPump * 1.12, L.pumpH + 0.014 * S],
      [0, L.pumpH + 0.014 * S]
    ], 16);
    const barrelMesh = markNamedPart(makeMesh('pump_barrel', barrelGeo, matBand));
    pumpGroup.add(barrelMesh);
    barrelGeo.dispose();

    makeStrutBetween('pump_plunger_rod', [0, L.pumpH, 0], [0, L.pumpH + 0.085 * S, 0], 0.008 * S, matHardware, { parent: pumpGroup, embed: 0.012 * S });

    const tHandleGeo = makeLatheProfile([
      [0, -0.075 * S], [0.014 * S, -0.075 * S], [0.016 * S, -0.055 * S],
      [0.018 * S, 0], [0.016 * S, 0.055 * S], [0.014 * S, 0.075 * S], [0, 0.075 * S]
    ], 12);
    const tHandle = markNamedPart(makeMesh('pump_handle_bar', tHandleGeo, matFoam));
    tHandle.rotation.z = Math.PI * 0.5;
    tHandle.position.set(0, L.pumpH + 0.085 * S, 0);
    pumpGroup.add(tHandle);
    tHandleGeo.dispose();

    // Circular analog PSI gauge mounted at base front
    const gaugeGeo = makeLatheProfile([
      [0, -0.010 * S], [0.028 * S, -0.010 * S], [0.030 * S, 0.006 * S],
      [0.026 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const gaugeMesh = makeMesh('pump_gauge_bezel', gaugeGeo, matHardware);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(0, 0.052 * S, L.rPump + 0.014 * S);
    pumpGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.44;
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#253248';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.58, cy - r * 0.42);
      ctx2d.stroke();
      ctx2d.fillStyle = '#253248';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', cx, cy + r * 0.52, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.05 });

    mountSurfaceDecal('pump_gauge_dial', gaugeMesh, matGaugeDecal, [0.044 * S, 0.044 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: pumpGroup
    });

    // Flexible rubber hose curving cleanly from pump outlet to base clip
    const hosePts = [
      [L.rPump * 0.9, 0.036 * S, 0],
      [L.rPump + 0.055 * S, 0.038 * S, 0.045 * S],
      [L.rPump + 0.068 * S, 0.125 * S, 0.020 * S],
      [L.rPump + 0.025 * S, 0.210 * S, -0.008 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0062 * S, 16, 8);
    const hoseMesh = makeMesh('pump_hose', hoseGeo, matGrip);
    pumpGroup.add(hoseMesh);
    hoseGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.007 * S, 0.026 * S], [0.0035 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const nozzleMesh = makeMesh('pump_nozzle', nozzleGeo, matHardware);
    nozzleMesh.position.set(L.rPump + 0.025 * S, 0.205 * S, -0.008 * S);
    nozzleMesh.rotation.z = 0.22;
    pumpGroup.add(nozzleMesh);
    nozzleGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.seatPointY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.ballTopY + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(ballMesh, {
    name: 'col_exercise_ball',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (L.hasStabilityRing) {
    addAutoCollider(animGroup, {
      name: 'col_stability_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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