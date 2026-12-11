// Asset: giant_rubber_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi inflatable arcade/playground giant rubber ball with meridian seam ribs,
// recessed inflation valve, optional bumper studs, twin molded grab handles, and floor launch cradle.

export const meta = {
  id: 'giant_rubber_ball',
  name: 'Giant Rubber Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.90,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'physics_bounce_obstacle', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['minigame', 'arcade', 'playground', 'rubber', 'ball', 'obstacle', 'bouncy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top pole of the giant rubber ball for stacking small props, crowns, or status VFX',
    front_entry: 'Ground-level front contact point for bounce impact VFX or launch triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'cobalt_striker', 'citrus_bounce']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.00,
      max: 2.20,
      step: 0.10
    },
    bumperStudCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 0,
      max: 12,
      step: 2
    },
    hasGripHandles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Bouncer',
      values: {
        colorway: 'arcade_coral',
        accentColor: '',
        ballDiameter: 1.50,
        bumperStudCount: 8,
        hasGripHandles: true,
        hasBaseRing: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Classic Dodge Sphere',
      values: {
        colorway: 'cobalt_striker',
        accentColor: '',
        ballDiameter: 1.00,
        bumperStudCount: 0,
        hasGripHandles: false,
        hasBaseRing: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Mega Arena Wrecking Ball',
      values: {
        colorway: 'citrus_bounce',
        accentColor: '',
        ballDiameter: 2.20,
        bumperStudCount: 12,
        hasGripHandles: true,
        hasBaseRing: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Midnight Bumper',
      values: {
        colorway: 'cobalt_striker',
        accentColor: '#00E5FF',
        ballDiameter: 1.60,
        bumperStudCount: 8,
        hasGripHandles: true,
        hasBaseRing: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Cradled Hopper Orb',
      values: {
        colorway: 'citrus_bounce',
        accentColor: '#FF9E2C',
        ballDiameter: 1.40,
        bumperStudCount: 6,
        hasGripHandles: false,
        hasBaseRing: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'bouncy_bumper_pad',
    'arcade_pendulum_hammer',
    'inflatable_obstacle_arch',
    'spring_launch_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'cobalt_striker', 'citrus_bounce'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 1.00, 2.20, 1.50);
  const bumperStudCount = clampInt(options.bumperStudCount, 0, 12, 8);
  const hasGripHandles = options.hasGripHandles !== undefined ? Boolean(options.hasGripHandles) : true;
  const hasBaseRing = options.hasBaseRing !== undefined ? Boolean(options.hasBaseRing) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, bumperStudCount, hasGripHandles, hasBaseRing, nightMode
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
    arcade_coral:   { primary: '#E84855', stripe: '#FFF4E0', matte: '#2E3543', metal: '#B8C4D0', glow: '#FF9E2C' },
    cobalt_striker: { primary: '#2F6FD6', stripe: '#F4F8FF', matte: '#262E3D', metal: '#C4D0DC', glow: '#00E5FF' },
    citrus_bounce:  { primary: '#F59E0B', stripe: '#FFF8E6', matte: '#343A46', metal: '#D4A24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = ballDiameter / 1.50;
  const rBall = ballDiameter * 0.5;
  const rBallY = rBall * 0.96;
  const rEquatorBelt = rBall + 0.022 * S;
  const beltHalfH = 0.055 * S;
  const rPolarCap = rBall * 0.24;
  const rCradleOuter = rBall * 0.68;
  const rCradleInner = rBall * 0.44;
  const cradleH = Math.max(0.15 * S, 0.19 * rBallY);
  const seatDropY = Math.sqrt(Math.max(0.01, 1 - 0.44 * 0.44)) * rBallY;
  const ballCenterY = hasBaseRing ? (cradleH * 0.80 + seatDropY - 0.012 * S) : rBallY;
  const rStud = 0.068 * S;
  const studDepth = 0.044 * S;
  const rValveBoss = 0.088 * S;
  const rHandleTube = 0.036 * S;

  const L = strictLayout({
    S,
    rBall,
    rBallY,
    rEquatorBelt,
    beltHalfH,
    rPolarCap,
    rCradleOuter,
    rCradleInner,
    cradleH,
    ballCenterY,
    rStud,
    studDepth,
    rValveBoss,
    rHandleTube,
    bumperStudCount,
    hasGripHandles,
    hasBaseRing
  });

  const matBallRubber = makeMat('mat_ball_rubber', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.28,
    hdrClearcoat: 0.48,
    hdrClearcoatRoughness: 0.20,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.22,
    aoMode: 'warm',
    aoAxis: 'y',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });

  const matBallStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.48,
    metalness: 0.03,
    clearcoat: 0.14,
    hdrClearcoat: 0.34,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.18,
    aoMode: 'warm'
  });

  const matRubberMatte = makeMat('mat_rubber_matte', 'secondary_trim', {
    color: pal.matte,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.35,
    aoMode: 'cool'
  });

  const matHardware = makeMat('mat_hardware_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });

  const matEmissive = makeMat('mat_emissive_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_rubber) matByName.mat_ball_rubber.color.set(p.primary);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_rubber_matte) matByName.mat_rubber_matte.color.set(p.matte);
    if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
    if (matByName.mat_emissive_core) {
      matByName.mat_emissive_core.color.set(gHex);
      setDayEmissive(matByName.mat_emissive_core, gHex, 0.16);
      setNightEmissive(matByName.mat_emissive_core, gHex, 1.45);
    }
  });

  const evalBallSurface = (azRad, elRad, normalOffset = 0) => {
    const cosEl = Math.cos(elRad);
    const sinEl = Math.sin(elRad);
    const nx = Math.sin(azRad) * cosEl;
    const ny = sinEl;
    const nz = Math.cos(azRad) * cosEl;
    return [
      nx * (L.rBall + normalOffset),
      ny * (L.rBallY + normalOffset),
      nz * (L.rBall + normalOffset)
    ];
  };

  const orientToNormal = (obj, azRad, elRad) => {
    const cosEl = Math.cos(elRad);
    const normal = new THREE.Vector3(
      Math.sin(azRad) * cosEl,
      Math.sin(elRad),
      Math.cos(azRad) * cosEl
    ).normalize();
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
  };

  const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const latSteps = lodSeg(22, 14);
  const ballPairs = [[0, -L.rBallY]];
  for (let i = 1; i < latSteps; i++) {
    const theta = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const px = Math.cos(theta) * L.rBall;
    let py = Math.sin(theta) * L.rBallY;
    if (!L.hasBaseRing && theta < -1.28) {
      const tFlat = (-1.28 - theta) / (Math.PI * 0.5 - 1.28);
      py = py * (1 - 0.02 * tFlat) - L.rBallY * 0.02 * tFlat;
    }
    ballPairs.push([px, py]);
  }
  ballPairs.push([0, L.rBallY]);

  const ballGeo = makeLatheProfile(ballPairs, lodSeg(32, 18), null, 60);
  const ballMesh = markNamedPart(makeMesh('ball_core_shell', ballGeo, matBallRubber));
  ballPivot.add(ballMesh);
  ballGeo.dispose();

  const beltPairs = [
    [L.rBall * 0.96, -L.beltHalfH * 1.15],
    [L.rBall * 1.005, -L.beltHalfH],
    [L.rEquatorBelt, -L.beltHalfH * 0.55],
    [L.rEquatorBelt + 0.008 * S, 0],
    [L.rEquatorBelt, L.beltHalfH * 0.55],
    [L.rBall * 1.005, L.beltHalfH],
    [L.rBall * 0.96, L.beltHalfH * 1.15]
  ];
  const beltGeo = bakeConvexEdgeHighlight(makeLatheProfile(beltPairs, lodSeg(32, 18), null, 45));
  const beltMesh = markNamedPart(makeMesh('ball_equator_seam_band', beltGeo, matBallStripe));
  ballPivot.add(beltMesh);
  beltGeo.dispose();

  const polarCapPairs = [
    [0, 0.024 * S],
    [L.rPolarCap * 0.72, 0.020 * S],
    [L.rPolarCap * 0.94, 0.006 * S],
    [L.rPolarCap, -0.018 * S],
    [L.rPolarCap * 0.80, -0.032 * S],
    [0, -0.032 * S]
  ];
  const polarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(polarCapPairs, lodSeg(20, 12), null, 42));
  const accentRingGeo = new THREE.TorusGeometry(L.rPolarCap * 0.78, 0.013 * S, 8, lodSeg(24, 14));

  for (const [tag, sy] of [['top', 1], ['bot', -1]]) {
    const cap = markNamedPart(makeMesh(`ball_polar_cap_${tag}`, polarCapGeo, matBallStripe));
    cap.position.set(0, sy * (L.rBallY - 0.006 * S), 0);
    if (sy < 0) cap.rotation.x = Math.PI;
    ballPivot.add(cap);

    const ring = makeMesh(`ball_polar_accent_ring_${tag}`, accentRingGeo, matEmissive, false);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, sy * (L.rBallY + 0.008 * S), 0);
    ballPivot.add(ring);
  }
  polarCapGeo.dispose();
  accentRingGeo.dispose();

  const tropicLat = 0.62;
  const rTropic = Math.cos(tropicLat) * L.rBall;
  const yTropic = Math.sin(tropicLat) * L.rBallY;
  const tropicGeo = new THREE.TorusGeometry(rTropic + 0.006 * S, 0.016 * S, 8, lodSeg(32, 18));
  for (const [tag, sy] of [['upper', 1], ['lower', -1]]) {
    const tRing = makeMesh(`ball_tropic_ring_${tag}`, tropicGeo, matBallStripe);
    tRing.rotation.x = Math.PI * 0.5;
    tRing.position.set(0, sy * yTropic, 0);
    ballPivot.add(tRing);
  }
  tropicGeo.dispose();

  const ribAzimuths = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
  for (let i = 0; i < ribAzimuths.length; i++) {
    const az = ribAzimuths[i];
    const ribPts = [];
    const ribSteps = 14;
    for (let s = 0; s <= ribSteps; s++) {
      const el = -Math.PI * 0.44 + (s / ribSteps) * Math.PI * 0.88;
      ribPts.push(evalBallSurface(az, el, 0.005 * S));
    }
    const ribGeo = makeTaperedTube(ribPts, 0.015 * S, lodSeg(16, 10), 6, {
      profile: 'd_trim',
      aspect: 0.72,
      capEnds: true
    });
    const ribMesh = makeMesh(`ball_meridian_rib_${i + 1}`, ribGeo, matRubberMatte);
    ballPivot.add(ribMesh);
    ribGeo.dispose();
  }

  const valveAz = 0.48;
  const valveEl = 1.08;
  const valveGroup = makeGroup('ball_valve_assembly');
  valveGroup.position.set(...evalBallSurface(valveAz, valveEl, -0.006 * S));
  orientToNormal(valveGroup, valveAz, valveEl);
  ballPivot.add(valveGroup);

  const valvePatchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018 * S],
    [L.rValveBoss, -0.018 * S],
    [L.rValveBoss * 0.96, 0.012 * S],
    [L.rValveBoss * 0.56, 0.018 * S],
    [L.rValveBoss * 0.44, 0.002 * S],
    [0, 0.002 * S]
  ], lodSeg(18, 12), null, 40));
  const valvePatch = markNamedPart(makeMesh('ball_valve_patch', valvePatchGeo, matRubberMatte));
  valveGroup.add(valvePatch);
  valvePatchGeo.dispose();

  const valveCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.0],
    [L.rValveBoss * 0.48, 0.0],
    [L.rValveBoss * 0.48, 0.022 * S],
    [L.rValveBoss * 0.34, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(14, 10), null, 35));
  const valveCollar = makeMesh('ball_valve_collar', valveCollarGeo, matHardware);
  valveGroup.add(valveCollar);
  valveCollarGeo.dispose();

  const valvePlugGeo = makeLatheProfile([
    [0, 0.012 * S],
    [L.rValveBoss * 0.30, 0.012 * S],
    [L.rValveBoss * 0.32, 0.032 * S],
    [L.rValveBoss * 0.22, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(14, 10), null, 45);
  const valvePlug = markNamedPart(makeMesh('ball_valve_plug', valvePlugGeo, matBallStripe));
  valveGroup.add(valvePlug);
  valvePlugGeo.dispose();

  const tetherGeo = makeTaperedTube([
    [L.rValveBoss * 0.24, 0.028 * S, 0],
    [L.rValveBoss * 0.62, 0.038 * S, 0.012 * S],
    [L.rValveBoss * 0.84, 0.010 * S, 0.016 * S]
  ], 0.009 * S, 10, 6, { profile: 'strap', aspect: 0.65, capEnds: true });
  const valveTether = makeMesh('ball_valve_tether', tetherGeo, matRubberMatte);
  valveGroup.add(valveTether);
  tetherGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_ball_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2533';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF4E0';
    ctx2d.lineWidth = w * 0.06;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.46;
    const spikes = 5;
    for (let i = 0; i < spikes * 2; i++) {
      const rad = i % 2 === 0 ? w * 0.24 : w * 0.11;
      const ang = -Math.PI * 0.5 + (i * Math.PI) / spikes;
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = `900 ${Math.round(w * 0.11)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE', w * 0.5, h * 0.76, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

  const emblemSize = L.rBall * 0.46;
  mountSurfaceDecal('ball_emblem_front', ballMesh, matEmblemDecal, [emblemSize, emblemSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.24 * L.rBall],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballPivot
  });
  mountSurfaceDecal('ball_emblem_back', ballMesh, matEmblemDecal, [emblemSize, emblemSize], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.24 * L.rBall],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballPivot
  });

  const matSpecDecal = makeCanvasDecal('mat_ball_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C38';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.05;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F4F8FF';
    ctx2d.font = `800 ${Math.round(w * 0.15)}px sans-serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12 PSI', w * 0.5, h * 0.44, w * 0.68);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = `700 ${Math.round(w * 0.10)}px sans-serif`;
    ctx2d.fillText('HEAVY DUTY', w * 0.5, h * 0.65, w * 0.66);
  }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.10 });

  const specSize = L.rBall * 0.30;
  mountSurfaceDecal('ball_spec_stamp', ballMesh, matSpecDecal, [specSize, specSize], {
    face: '-x',
    shape: 'circle',
    offsetUV: [0, -0.22 * L.rBall],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: ballPivot
  });

  if (L.bumperStudCount > 0) {
    const studCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.020 * S],
      [L.rStud * 1.16, -0.020 * S],
      [L.rStud * 1.10, 0.012 * S],
      [L.rStud * 0.88, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(14, 10), null, 38));

    const studDomeGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rStud * 0.86, 0.008 * S],
      [L.rStud * 0.82, L.studDepth * 0.58],
      [L.rStud * 0.56, L.studDepth * 0.94],
      [0, L.studDepth]
    ], lodSeg(14, 10), null, 48);

    for (let i = 0; i < L.bumperStudCount; i++) {
      const az = (i / L.bumperStudCount) * Math.PI * 2 + Math.PI / L.bumperStudCount;
      const studHost = makeGroup(`ball_bumper_stud_${i + 1}`);
      studHost.position.set(...evalBallSurface(az, 0, 0.014 * S));
      orientToNormal(studHost, az, 0);
      ballPivot.add(studHost);

      const collar = makeMesh(`ball_stud_collar_${i + 1}`, studCollarGeo, matRubberMatte);
      studHost.add(collar);

      const domeMat = (i % 2 === 0) ? matBallRubber : matEmissive;
      const dome = makeMesh(`ball_stud_dome_${i + 1}`, studDomeGeo, domeMat, i % 2 === 0);
      studHost.add(dome);
    }
    studCollarGeo.dispose();
    studDomeGeo.dispose();
  }

  if (L.hasGripHandles) {
    const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [0.072 * S, -0.022 * S],
      [0.068 * S, 0.014 * S],
      [0.048 * S, 0.028 * S],
      [0, 0.028 * S]
    ], lodSeg(14, 10), null, 38));

    const collarGeo = new THREE.TorusGeometry(L.rHandleTube * 1.14, 0.010 * S, 8, 14);

    for (const [tag, az] of [['l', Math.PI * 0.5], ['r', -Math.PI * 0.5]]) {
      const elLow = 0.82;
      const elHigh = 1.24;
      const elMid = (elLow + elHigh) * 0.5;

      const pStart = evalBallSurface(az, elLow, -0.014 * S);
      const pEnd = evalBallSurface(az, elHigh, -0.014 * S);
      const pMid1 = evalBallSurface(az, elLow + 0.09, 0.14 * S);
      const pMid2 = evalBallSurface(az, elMid, 0.175 * S);
      const pMid3 = evalBallSurface(az, elHigh - 0.09, 0.14 * S);

      const archGeo = makeTaperedTube([pStart, pMid1, pMid2, pMid3, pEnd], L.rHandleTube, lodSeg(16, 10), 10, {
        profile: 'round',
        capEnds: true
      });
      const archMesh = markNamedPart(makeMesh(`ball_grip_handle_${tag}`, archGeo, matBallStripe));
      ballPivot.add(archMesh);
      archGeo.dispose();

      const sleeveGeo = makeTaperedTube([pMid1, pMid2, pMid3], L.rHandleTube * 1.24, 10, 10, {
        profile: 'round',
        capEnds: true
      });
      const sleeveMesh = makeMesh(`ball_grip_sleeve_${tag}`, sleeveGeo, matRubberMatte);
      ballPivot.add(sleeveMesh);
      sleeveGeo.dispose();

      for (const [mTag, mEl] of [['low', elLow], ['high', elHigh]]) {
        const flange = makeMesh(`ball_handle_flange_${tag}_${mTag}`, flangeGeo, matRubberMatte);
        flange.position.set(...evalBallSurface(az, mEl, -0.004 * S));
        orientToNormal(flange, az, mEl);
        ballPivot.add(flange);

        const hCollar = makeMesh(`ball_handle_collar_${tag}_${mTag}`, collarGeo, matHardware);
        hCollar.position.set(...evalBallSurface(az, mEl, 0.024 * S));
        orientToNormal(hCollar, az, mEl);
        hCollar.rotateX(Math.PI * 0.5);
        ballPivot.add(hCollar);
      }
    }
    flangeGeo.dispose();
    collarGeo.dispose();
  }

  let cradleGroup = null;
  if (L.hasBaseRing) {
    cradleGroup = makeGroup('ball_cradle_group');
    animGroup.add(cradleGroup);

    const cradlePairs = [
      [L.rCradleInner * 0.92, 0.0],
      [L.rCradleOuter, 0.0],
      [L.rCradleOuter * 1.02, L.cradleH * 0.35],
      [L.rCradleOuter * 0.94, L.cradleH * 0.92],
      [L.rCradleOuter * 0.84, L.cradleH],
      [L.rCradleInner * 1.04, L.cradleH * 0.88],
      [L.rCradleInner * 0.92, L.cradleH * 0.42],
      [L.rCradleInner * 0.92, 0.0]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(cradlePairs, lodSeg(32, 18), null, 40));
    const cradleMesh = markNamedPart(makeMesh('ball_base_cradle', cradleGeo, matRubberMatte));
    cradleGroup.add(cradleMesh);
    cradleGeo.dispose();

    const cradleGlowGeo = new THREE.TorusGeometry(L.rCradleOuter * 0.90, 0.015 * S, 8, lodSeg(32, 18));
    const cradleGlow = makeMesh('ball_cradle_glow_ring', cradleGlowGeo, matEmissive, false);
    cradleGlow.rotation.x = Math.PI * 0.5;
    cradleGlow.position.set(0, L.cradleH * 0.96, 0);
    cradleGroup.add(cradleGlow);
    cradleGlowGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.068 * S, 0.19 * S, 0.016 * S, 2, 2.4));
    const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.018 * S, 8);
    for (let f = 0; f < 4; f++) {
      const fAz = Math.PI * 0.25 + f * Math.PI * 0.5;
      const rFoot = L.rCradleOuter * 0.96;
      const fx = Math.sin(fAz) * rFoot;
      const fz = Math.cos(fAz) * rFoot;

      const foot = makeMesh(`ball_cradle_foot_${f + 1}`, footGeo, matBallStripe);
      foot.position.set(fx, 0.034 * S, fz);
      foot.rotation.y = fAz;
      cradleGroup.add(foot);

      const bolt = makeMesh(`ball_cradle_bolt_${f + 1}`, boltGeo, matHardware);
      bolt.position.set(fx * 1.02, 0.072 * S, fz * 1.02);
      cradleGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();
  }

  addSocket('top_stack', ballPivot, [0, L.rBallY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rBall + 0.03 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addCollider({
    name: 'col_ball_sphere',
    type: 'sphere',
    parentNode: ballPivot,
    center: [0, 0, 0],
    radius: L.rBall,
    layer: 'prop'
  });

  if (cradleGroup) {
    addAutoCollider(cradleGroup, {
      name: 'col_base_cradle',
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