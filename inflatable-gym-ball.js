// Asset: inflatable_gym_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'inflatable_gym_ball',
  name: 'Inflatable Gym Ball',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_lounge', 'fitness_equipment', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'ball', 'exercise', 'stability', 'seating', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top crown of the inflatable gym ball for seated workouts or active sitting',
    top_stack: 'Top center surface anchor for resting towels, water bottles, or small gym props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_pro',
      options: ['cobalt_pro', 'coral_studio', 'sage_wellness']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.62,
      step: 0.03
    },
    hasStabilityRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasResistanceBands: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.90,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Pro Studio Kit',
      values: { colorway: 'cobalt_pro', accentColor: '', ballDiameter: 0.52, hasStabilityRing: true, hasResistanceBands: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Ball',
      values: { colorway: 'sage_wellness', accentColor: '', ballDiameter: 0.44, hasStabilityRing: false, hasResistanceBands: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Coral Training Set',
      values: { colorway: 'coral_studio', accentColor: '', ballDiameter: 0.62, hasStabilityRing: true, hasResistanceBands: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Studio Smart Ball',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', ballDiameter: 0.55, hasStabilityRing: true, hasResistanceBands: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Resistance Ball',
      values: { colorway: 'coral_studio', accentColor: '#FF9E2C', ballDiameter: 0.52, hasStabilityRing: false, hasResistanceBands: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_yoga_mat_roll',
    'adjustable_dumbbell_rack',
    'kettlebell_set_stand',
    'foam_balance_roller'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_pro', 'coral_studio', 'sage_wellness'], 'cobalt_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.44, 0.62, 0.52);
  const hasStabilityRing = options.hasStabilityRing !== undefined ? Boolean(options.hasStabilityRing) : true;
  const hasResistanceBands = options.hasResistanceBands !== undefined ? Boolean(options.hasResistanceBands) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.90, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasStabilityRing, hasResistanceBands, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cobalt_pro:    { ball: '#2F6FD6', ribs: '#1E4E9E', rubber: '#2C323B', band: '#FF9E2C', metal: '#B8C4D0', glow: '#00E5FF', badgeBg: '#1A3461' },
    coral_studio:  { ball: '#E0565B', ribs: '#B53844', rubber: '#33363F', band: '#2F6FD6', metal: '#C4CCD4', glow: '#FF9E2C', badgeBg: '#6E222B' },
    sage_wellness: { ball: '#4E9A76', ribs: '#327354', rubber: '#3B4248', band: '#D4A24C', metal: '#BCC6CE', glow: '#5CE1A6', badgeBg: '#234D3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const squashY = 0.94;
  const ballH = rBall * 2.0 * squashY;
  const ballBottomY = hasStabilityRing ? 0.018 * S : 0.0;
  const ballTopY = ballBottomY + ballH;
  const rRingTube = 0.046 * S;
  const sinCradle = clamp((rRingTube * 1.45 - ballBottomY) / (rBall * squashY) - 1.0, -0.94, -0.25, -0.72);
  const rBallCradle = rBall * Math.sqrt(Math.max(0.06, 1.0 - sinCradle * sinCradle));
  const rRingMajor = rBallCradle + rRingTube - 0.012 * S;
  const rOuterBound = hasStabilityRing ? rRingMajor + rRingTube : rBall;

  const L = strictLayout({
    S, rBall, squashY, ballH, ballBottomY, ballTopY,
    rRingTube, rRingMajor, rOuterBound,
    rHandle: 0.018 * S, handleLen: 0.125 * S, rCord: 0.008 * S,
    rPump: 0.056 * S, pumpH: 0.072 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const evalBallRY = (latRad) => {
    const c = Math.cos(latRad);
    const s = Math.sin(latRad);
    const r = L.rBall * c * (1.0 + 0.022 * c * c);
    const yLocal = L.rBall * L.squashY * (1.0 + s);
    return { r, yLocal };
  };

  const makeSurfaceFrame = (name, azDeg, elDeg, embed) => {
    const az = (azDeg * Math.PI) / 180;
    const el = (elDeg * Math.PI) / 180;
    const pt = evalBallRY(el);
    const nVec = new THREE.Vector3(
      Math.sin(az) * Math.cos(el),
      Math.sin(el) / L.squashY,
      Math.cos(az) * Math.cos(el)
    ).normalize();
    const g = makeGroup(name);
    g.position.set(
      pt.r * Math.sin(az) - nVec.x * embed,
      L.ballBottomY + pt.yLocal - nVec.y * embed,
      pt.r * Math.cos(az) - nVec.z * embed
    );
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), nVec);
    return g;
  };

  const matBall = makeMat('mat_ball_vinyl', 'primary_surface', {
    color: pal.ball, roughness: 0.44, metalness: 0.04,
    clearcoat: 0.16, clearcoatRoughness: 0.36, microKind: 'rubber',
    aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
  });
  const matRibs = makeMat('mat_ball_ribs', 'secondary_trim', {
    color: pal.ribs, roughness: 0.62, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_gym_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBand = makeMat('mat_resistance_band', 'cloth_accent', {
    color: pal.band, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_gym_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_studio_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_vinyl) matByName.mat_ball_vinyl.color.set(p.ball);
    if (matByName.mat_ball_ribs) matByName.mat_ball_ribs.color.set(p.ribs);
    if (matByName.mat_gym_rubber) matByName.mat_gym_rubber.color.set(p.rubber);
    if (matByName.mat_resistance_band) matByName.mat_resistance_band.color.set(p.band);
    if (matByName.mat_gym_metal) matByName.mat_gym_metal.color.set(p.metal);
    if (matByName.mat_studio_led) {
      matByName.mat_studio_led.color.set(gHex);
      setDayEmissive(matByName.mat_studio_led, gHex, 0.22);
      setNightEmissive(matByName.mat_studio_led, gHex, 1.45);
    }
  });

  // 1. Primary Inflatable Ball Shell (watertight LatheProfile with gentle floor squash)
  const ballProfile = [[0, 0]];
  const latSteps = 18;
  for (let i = 1; i < latSteps; i++) {
    const u = i / latSteps;
    const lat = (u - 0.5) * Math.PI;
    const pt = evalBallRY(lat);
    ballProfile.push([pt.r, pt.yLocal]);
  }
  ballProfile.push([0, L.ballH]);

  const ballGeo = makeLatheProfile(ballProfile, 28);
  const ballMesh = markNamedPart(makeMesh('gym_ball_body', ballGeo, matBall));
  ballMesh.position.set(0, L.ballBottomY, 0);
  animGroup.add(ballMesh);
  ballGeo.dispose();

  // 2. Equatorial Seam & 10 Concentric Anti-Burst Grip Ribs
  const eqPt = evalBallRY(0);
  const eqGeo = new THREE.TorusGeometry(eqPt.r - 0.0012 * S, 0.0048 * S, 6, 26);
  const eqMesh = markNamedPart(makeMesh('gym_ball_equator_seam', eqGeo, matRibs));
  eqMesh.rotation.x = Math.PI * 0.5;
  eqMesh.position.set(0, L.ballBottomY + eqPt.yLocal, 0);
  animGroup.add(eqMesh);
  eqGeo.dispose();

  const ribLatitudes = [14, 26, 38, 50, 62];
  for (let idx = 0; idx < ribLatitudes.length; idx++) {
    const deg = ribLatitudes[idx];
    for (const sgn of [1, -1]) {
      const pt = evalBallRY((sgn * deg * Math.PI) / 180);
      const ribGeo = new THREE.TorusGeometry(Math.max(0.02 * S, pt.r - 0.0015 * S), 0.0038 * S, 6, 24);
      const ribMesh = makeMesh(`gym_ball_rib_${sgn > 0 ? 'u' : 'd'}${idx + 1}`, ribGeo, matRibs);
      ribMesh.rotation.x = Math.PI * 0.5;
      ribMesh.position.set(0, L.ballBottomY + pt.yLocal, 0);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 3. Polar Crown Rosette & Bottom Anti-Slip Pad
  const crownGeo = makeLatheProfile([
    [0, -0.008 * S], [0.056 * S, -0.006 * S], [0.052 * S, 0.004 * S], [0.032 * S, 0.007 * S], [0, 0.008 * S]
  ], 18);
  const crownCap = markNamedPart(makeMesh('gym_ball_crown_cap', crownGeo, matRibs));
  crownCap.position.set(0, L.ballTopY - 0.003 * S, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const crownRingGeo = new THREE.TorusGeometry(0.054 * S, 0.0045 * S, 6, 20);
  const crownRing = makeMesh('gym_ball_crown_ring', crownRingGeo, matRubber);
  crownRing.rotation.x = Math.PI * 0.5;
  crownRing.position.set(0, L.ballTopY - 0.004 * S, 0);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const botPadGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.076 * S, 0.008 * S], [0.064 * S, 0.014 * S], [0, 0.015 * S]
  ], 18);
  const botPad = makeMesh('gym_ball_bottom_pad', botPadGeo, matRubber);
  botPad.position.set(0, L.ballBottomY, 0);
  animGroup.add(botPad);
  botPadGeo.dispose();

  // 4. Recessed Air Valve & Stopper Plug (Rear-Right Upper Shoulder for Back-3/4 & Top-Down Detail)
  const valveGroup = makeSurfaceFrame('gym_ball_valve_group', -138, 36, 0.004 * S);
  const valveCollarGeo = makeLatheProfile([
    [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.003 * S], [0.018 * S, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const valveCollar = markNamedPart(makeMesh('gym_ball_valve_collar', valveCollarGeo, matRubber));
  const valvePlugGeo = makeLatheProfile([
    [0, 0.002 * S], [0.011 * S, 0.002 * S], [0.013 * S, 0.010 * S], [0.009 * S, 0.013 * S], [0, 0.014 * S]
  ], 12);
  const valvePlug = makeMesh('gym_ball_valve_plug', valvePlugGeo, matMetal);
  const valveTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  const valveTab = makeMesh('gym_ball_valve_tab', valveTabGeo, matRubber);
  valveTab.position.set(0.008 * S, 0.013 * S, 0);
  valveGroup.add(valveCollar, valvePlug, valveTab);
  animGroup.add(valveGroup);
  valveCollarGeo.dispose(); valvePlugGeo.dispose(); valveTabGeo.dispose();

  // 5. Smart Pressure Sensor Pod (Rear-Left Upper Shoulder with Localized Night LED)
  const sensorGroup = makeSurfaceFrame('gym_ball_sensor_group', 142, 32, 0.006 * S);
  const sensorBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.030 * S, 0.005 * S, 2, 2.5));
  const sensorBezel = markNamedPart(makeMesh('gym_ball_sensor_bezel', sensorBezelGeo, matMetal));
  sensorBezel.position.set(0, 0.004 * S, 0);
  const sensorLedGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.009 * S, 0.002 * S, 1, 2.4);
  const sensorLed = makeMesh('gym_ball_sensor_led', sensorLedGeo, matGlow, false);
  sensorLed.position.set(0, 0.011 * S, 0);
  sensorGroup.add(sensorBezel, sensorLed);
  animGroup.add(sensorGroup);
  sensorBezelGeo.dispose(); sensorLedGeo.dispose();

  // 6. Four Molded Tactile Grip Traction Pads (Side & Rear-Side Accents)
  const gripPadGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.026 * S, 0.005 * S, 2, 2.4);
  const gripAngles = [56, -56, 124, -124];
  for (let i = 0; i < gripAngles.length; i++) {
    const padFrame = makeSurfaceFrame(`gym_ball_grip_frame_${i + 1}`, gripAngles[i], -10, 0.005 * S);
    const padMesh = makeMesh(`gym_ball_grip_pad_${i + 1}`, gripPadGeo, matRubber);
    padMesh.position.set(0, 0.002 * S, 0);
    padFrame.add(padMesh);
    animGroup.add(padFrame);
  }
  gripPadGeo.dispose();

  // 7. Front Brand Crest Decal & Rear Inflation Spec Decal
  const sizeCm = Math.round(ballDiameter * 100);
  const matFrontBadge = makeCanvasDecal('mat_ball_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.band;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText(`${sizeCm}CM`, w * 0.5, h * 0.44, w * 0.62);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#D8E8FF';
    ctx2d.fillText('ANTI-BURST', w * 0.5, h * 0.66, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('gym_ball_front_badge', ballMesh, matFrontBadge, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_ball_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MAX LOAD 300KG', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#A8C4E0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('STUDIO CORE PRO', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.04 });

  mountSurfaceDecal('gym_ball_rear_spec', ballMesh, matRearSpec, [0.11 * S, 0.055 * S], {
    face: '-z',
    shape: 'rect',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Optional Molded Stability Base Ring + Anti-Slip Feet + LED Readiness Dock
  if (hasStabilityRing) {
    const ringGeo = new THREE.TorusGeometry(L.rRingMajor, L.rRingTube, 10, 28);
    const ringMesh = markNamedPart(makeMesh('stability_ring_base', ringGeo, matRubber));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, L.rRingTube, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const footGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.042 * S, 0.006 * S, 2, 2.4);
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 + Math.PI / 6;
      const foot = makeMesh(`stability_ring_foot_${i + 1}`, footGeo, matRibs);
      foot.position.set(Math.cos(ang) * L.rRingMajor, 0.009 * S, Math.sin(ang) * L.rRingMajor);
      foot.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const frontDockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.042 * S, 0.036 * S, 0.008 * S, 2, 2.5));
    const frontDock = markNamedPart(makeMesh('stability_ring_front_dock', frontDockGeo, matMetal));
    frontDock.position.set(0, L.rRingTube, L.rRingMajor + L.rRingTube * 0.82);
    animGroup.add(frontDock);
    frontDockGeo.dispose();

    const ledBarGeo = makeRoundedBox(0.058 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const ledBar = makeMesh('stability_ring_led_strip', ledBarGeo, matGlow, false);
    ledBar.position.set(0, L.rRingTube, L.rRingMajor + L.rRingTube * 0.82 + 0.015 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    const rearDockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.038 * S, 0.032 * S, 0.008 * S, 2, 2.5));
    const rearDock = makeMesh('stability_ring_rear_dock', rearDockGeo, matMetal);
    rearDock.position.set(0, L.rRingTube, -(L.rRingMajor + L.rRingTube * 0.82));
    animGroup.add(rearDock);
    rearDockGeo.dispose();
  }

  // 9. Optional Dual Resistance Bands, Foam Handles & Asymmetric Studio Foot Pump
  if (hasResistanceBands) {
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.036 * S, 0.036 * S, 0.007 * S, 2, 2.5));
    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 6, 14);
    const gripProfile = [
      [0, -L.handleLen * 0.5], [L.rHandle * 0.88, -L.handleLen * 0.5],
      [L.rHandle, -L.handleLen * 0.36], [L.rHandle * 0.94, 0],
      [L.rHandle, L.handleLen * 0.36], [L.rHandle * 0.88, L.handleLen * 0.5], [0, L.handleLen * 0.5]
    ];
    const gripGeo = makeLatheProfile(gripProfile, 14);
    const capGeo = new THREE.CylinderGeometry(L.rHandle * 0.92, L.rHandle * 0.92, 0.012 * S, 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      let ax, ay, az;
      if (hasStabilityRing) {
        ax = sgn * (L.rRingMajor + L.rRingTube * 0.86);
        ay = L.rRingTube;
        az = 0;
      } else {
        const sidePt = evalBallRY((-26 * Math.PI) / 180);
        ax = sgn * (sidePt.r - 0.008 * S);
        ay = L.ballBottomY + sidePt.yLocal;
        az = 0;
      }

      const anchor = makeMesh(`band_anchor_${tag}`, anchorGeo, matRubber);
      anchor.position.set(ax, ay, az);
      animGroup.add(anchor);

      const dRing = makeMesh(`band_dring_${tag}`, dRingGeo, matMetal);
      dRing.position.set(ax + sgn * 0.018 * S, ay, az);
      dRing.rotation.y = Math.PI * 0.5;
      animGroup.add(dRing);

      const hx = sgn * (L.rOuterBound + 0.145 * S);
      const hy = L.rHandle;
      const hz = 0.135 * S;
      const clipPos = [hx - sgn * 0.055 * S, hy + 0.004 * S, hz - 0.032 * S];

      const cordPts = [
        [ax + sgn * 0.024 * S, ay, az],
        [ax + sgn * 0.085 * S, Math.max(L.rCord * 1.4, ay * 0.55), az + 0.03 * S],
        [hx - sgn * 0.095 * S, L.rCord * 1.2, hz - 0.055 * S],
        clipPos
      ];
      const cordGeo = makeTaperedTube(cordPts, L.rCord, 16, 8);
      const cordMesh = markNamedPart(makeMesh(`band_cord_${tag}`, cordGeo, matBand));
      animGroup.add(cordMesh);
      cordGeo.dispose();

      const clipRing = makeMesh(`band_clip_${tag}`, dRingGeo, matMetal);
      clipRing.position.set(clipPos[0], clipPos[1], clipPos[2]);
      clipRing.rotation.x = Math.PI * 0.5;
      animGroup.add(clipRing);

      const handleGroup = makeGroup(`band_handle_${tag}_group`);
      handleGroup.position.set(hx, hy, hz);
      handleGroup.rotation.y = sgn * -0.45;
      const grip = markNamedPart(makeMesh(`band_handle_grip_${tag}`, gripGeo, matRubber));
      grip.rotation.x = Math.PI * 0.5;
      const capF = makeMesh(`band_handle_cap_${tag}_f`, capGeo, matBand);
      capF.rotation.x = Math.PI * 0.5;
      capF.position.set(0, 0, L.handleLen * 0.46);
      const capB = makeMesh(`band_handle_cap_${tag}_b`, capGeo, matBand);
      capB.rotation.x = Math.PI * 0.5;
      capB.position.set(0, 0, -L.handleLen * 0.46);
      handleGroup.add(grip, capF, capB);
      animGroup.add(handleGroup);

      const hCos = Math.cos(sgn * -0.45);
      const hSin = Math.sin(sgn * -0.45);
      const endA = [hx + hSin * (L.handleLen * 0.46), hy, hz + hCos * (L.handleLen * 0.46)];
      const endB = [hx - hSin * (L.handleLen * 0.46), hy, hz - hCos * (L.handleLen * 0.46)];
      makeStrutBetween(`band_yoke_${tag}_a`, clipPos, endA, 0.0055 * S, matBand, { parent: animGroup, embed: 0.006 * S });
      makeStrutBetween(`band_yoke_${tag}_b`, clipPos, endB, 0.0055 * S, matBand, { parent: animGroup, embed: 0.006 * S });
    }
    anchorGeo.dispose(); dRingGeo.dispose(); gripGeo.dispose(); capGeo.dispose();

    // Asymmetric Studio Bellows Foot Pump (Rear-Right, Sum-of-Radii Clearance)
    const pumpX = -(L.rOuterBound + L.rPump + 0.075 * S);
    const pumpZ = -(L.rOuterBound * 0.48 + 0.06 * S);
    const pumpProfile = [
      [0, 0], [L.rPump, 0], [L.rPump, 0.012 * S],
      [L.rPump * 0.84, 0.022 * S], [L.rPump * 0.96, 0.032 * S],
      [L.rPump * 0.84, 0.044 * S], [L.rPump * 0.96, 0.056 * S],
      [L.rPump * 0.92, L.pumpH], [0, L.pumpH]
    ];
    const pumpBodyGeo = makeLatheProfile(pumpProfile, 16);
    const pumpBody = markNamedPart(makeMesh('foot_pump_bellows', pumpBodyGeo, matBand));
    pumpBody.position.set(pumpX, 0, pumpZ);
    animGroup.add(pumpBody);
    pumpBodyGeo.dispose();

    const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPump * 1.85, 0.018 * S, L.rPump * 2.05, 0.006 * S, 2, 2.5));
    const pedal = makeMesh('foot_pump_pedal', pedalGeo, matRubber);
    pedal.position.set(pumpX, L.pumpH + 0.006 * S, pumpZ);
    pedal.rotation.set(-0.08, 0.35, 0);
    animGroup.add(pedal);
    pedalGeo.dispose();

    const nozzleGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.009 * S, 0.026 * S], [0, 0.026 * S]], 10);
    const nozzle = makeMesh('foot_pump_nozzle', nozzleGeo, matMetal);
    nozzle.position.set(pumpX + L.rPump * 0.85, 0.014 * S, pumpZ + 0.015 * S);
    nozzle.rotation.z = -Math.PI * 0.5;
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const hosePts = [
      [pumpX + L.rPump * 1.05, 0.014 * S, pumpZ + 0.015 * S],
      [pumpX + L.rPump * 1.55, 0.010 * S, pumpZ - 0.045 * S],
      [pumpX + L.rPump * 2.05, 0.010 * S, pumpZ - 0.095 * S],
      [pumpX + L.rPump * 1.55, 0.010 * S, pumpZ - 0.145 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.0065 * S, 14, 8);
    const hoseMesh = makeMesh('foot_pump_hose', hoseGeo, matRubber);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Colliders
  addSocket('seat_point', animGroup, [0, L.ballTopY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.ballTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_gym_ball_sphere',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.ballBottomY + L.ballH * 0.5, 0],
    radius: L.rBall,
    layer: 'prop'
  });
  if (hasStabilityRing) {
    addCollider({
      name: 'col_stability_ring_base',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.rRingTube, 0],
      halfExtents: [L.rRingMajor + L.rRingTube, L.rRingTube, L.rRingMajor + L.rRingTube],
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