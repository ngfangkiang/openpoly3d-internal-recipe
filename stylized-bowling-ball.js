// Asset: stylized_bowling_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Pro-grade stylized bowling ball with recessed rubber finger grips, weight medallion & optional display cradle.

export const meta = {
  id: 'stylized_bowling_ball',
  name: 'Stylized Bowling Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rollable_prop', 'collectible_sports', 'customizable_colorway'],
  sceneTags: ['bowling', 'sports', 'arcade', 'minigame', 'ball', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    grip_center: 'Center of bowling ball for hand carry, lane launcher, or trail VFX',
    top_stack: 'Crown apex of bowling ball for status icons or spotlight VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_cobalt',
      options: ['cosmic_cobalt', 'crimson_strike', 'emerald_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.18,
      min: 0.14,
      max: 0.24,
      step: 0.02
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRacingStripe: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cosmic Cobalt Pro',
      values: { colorway: 'cosmic_cobalt', accentColor: '', ballRadius: 0.18, hasDisplayCradle: true, hasRacingStripe: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Junior Practice Ball',
      values: { colorway: 'emerald_marble', accentColor: '', ballRadius: 0.14, hasDisplayCradle: false, hasRacingStripe: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Championship Heavyweight',
      values: { colorway: 'crimson_strike', accentColor: '', ballRadius: 0.24, hasDisplayCradle: true, hasRacingStripe: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Neon Cosmic Bowl',
      values: { colorway: 'cosmic_cobalt', accentColor: '#FF3B6B', ballRadius: 0.19, hasDisplayCradle: true, hasRacingStripe: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Lane-Ready Striker',
      values: { colorway: 'crimson_strike', accentColor: '#FF9E2C', ballRadius: 0.20, hasDisplayCradle: false, hasRacingStripe: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stylized_bowling_pin',
    'bowling_ball_rack',
    'bowling_lane_segment',
    'arcade_bowling_scoreboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_cobalt', 'crimson_strike', 'emerald_marble'], 'cosmic_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballRadius = clamp(options.ballRadius, 0.14, 0.24, 0.18);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hasRacingStripe = options.hasRacingStripe !== undefined ? Boolean(options.hasRacingStripe) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballRadius, hasDisplayCradle, hasRacingStripe, nightMode, scale: scaleVal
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
    cosmic_cobalt:  { shell: '#1F4E9E', stripe: '#D4A24C', grip: '#2C3442', wood: '#8B5A32', glow: '#00E5FF', brass: '#D4A24C' },
    crimson_strike: { shell: '#B8293D', stripe: '#E8ECF2', grip: '#2A262B', wood: '#6E4726', glow: '#FF9E2C', brass: '#E2B455' },
    emerald_marble: { shell: '#1E7A52', stripe: '#D4A24C', grip: '#24302B', wood: '#9C6B3F', glow: '#38F29A', brass: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballRadius * S;
  const cradleH = rBall * 0.42;
  const rCradleOuter = rBall * 0.78;
  const rCradleInner = rBall * 0.54;
  const ballCenterY = hasDisplayCradle ? rBall * 1.08 : rBall;
  const rThumb = rBall * 0.115;
  const rFinger = rBall * 0.092;
  const rBezel = rBall * 0.21;
  const rPin = rBall * 0.042;
  const weightLb = Math.round(8 + ((ballRadius - 0.14) / 0.10) * 8);

  const L = strictLayout({
    S, rBall, cradleH, rCradleOuter, rCradleInner, ballCenterY,
    rThumb, rFinger, rBezel, rPin, weightLb,
    hasDisplayCradle, hasRacingStripe
  });

  const matShell = makeMat('mat_ball_shell', 'primary_surface', {
    color: pal.shell,
    roughness: 0.14,
    metalness: 0.08,
    hdrClearcoat: 0.92,
    hdrClearcoatRoughness: 0.08,
    surfaceFinish: 'glossy',
    aoMode: 'warm'
  });
  const matStripe = makeMat('mat_ball_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matGripRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHoleBore = makeMat('mat_hole_bore', 'stone_mineral', {
    color: '#15181F',
    roughness: 0.90,
    metalness: 0.0
  });
  const matBrass = makeMat('mat_ball_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCradleWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGlow = makeMat('mat_ball_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ball_shell) matByName.mat_ball_shell.color.set(p.shell);
    if (matByName.mat_ball_stripe) matByName.mat_ball_stripe.color.set(p.stripe);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_ball_brass) matByName.mat_ball_brass.color.set(p.brass);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.wood);
    if (matByName.mat_ball_glow) {
      matByName.mat_ball_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ball_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_ball_glow, gHex, 1.35);
    }
  });

  const placeOnSphere = (obj, azDeg, elDeg, radiusOffset = 0) => {
    const az = THREE.MathUtils.degToRad(azDeg);
    const el = THREE.MathUtils.degToRad(elDeg);
    const nx = Math.cos(el) * Math.sin(az);
    const ny = Math.sin(el);
    const nz = Math.cos(el) * Math.cos(az);
    const dist = L.rBall + radiusOffset;
    obj.position.set(nx * dist, ny * dist, nz * dist);
    obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, ny, nz));
  };

  const ballPivot = markNamedPart(mountPivotAtLocal('ball_pivot', animGroup, [0, L.ballCenterY, 0], {
    role: 'ball_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-360, 360], y: [-360, 360], z: [-360, 360] }
  }));

  const sphereSegY = lodSeg(18, 12);
  const sphereSegR = lodSeg(28, 18);
  const ballProfile = [];
  for (let i = 0; i <= sphereSegY; i++) {
    const t = i / sphereSegY;
    const phi = -Math.PI * 0.5 + t * Math.PI;
    const r = i === 0 || i === sphereSegY ? 0 : Math.cos(phi) * L.rBall;
    const y = Math.sin(phi) * L.rBall;
    ballProfile.push([r, y]);
  }
  const ballGeo = makeLatheProfile(ballProfile, sphereSegR);
  const ballShell = markNamedPart(makeMesh('ball_shell', ballGeo, matShell));
  ballPivot.add(ballShell);
  ballGeo.dispose();

  const buildFingerHole = (tag, azDeg, elDeg, rHole) => {
    const rOuter = rHole * 1.34;
    const rLip = rHole * 1.06;
    const rInner = rHole * 0.86;
    const collarGeo = makeLatheProfile([
      [rInner, -0.055 * L.rBall],
      [rOuter, -0.055 * L.rBall],
      [rOuter, 0.008 * L.rBall],
      [rLip, 0.024 * L.rBall],
      [rInner, 0.018 * L.rBall],
      [rInner, -0.055 * L.rBall]
    ], lodSeg(16, 10));
    const collar = markNamedPart(makeMesh(`ball_grip_collar_${tag}`, collarGeo, matGripRubber));
    placeOnSphere(collar, azDeg, elDeg, 0);
    ballPivot.add(collar);
    collarGeo.dispose();

    const boreGeo = makeLatheProfile([
      [0, -0.095 * L.rBall],
      [rInner * 0.96, -0.095 * L.rBall],
      [rInner * 0.96, 0.006 * L.rBall],
      [0, 0.006 * L.rBall]
    ], lodSeg(14, 10));
    const bore = markNamedPart(makeMesh(`ball_hole_bore_${tag}`, boreGeo, matHoleBore));
    placeOnSphere(bore, azDeg, elDeg, 0);
    ballPivot.add(bore);
    boreGeo.dispose();
  };

  buildFingerHole('thumb', 0, 22, L.rThumb);
  buildFingerHole('middle', -15, 48, L.rFinger);
  buildFingerHole('ring', 15, 48, L.rFinger);

  if (L.hasRacingStripe) {
    const stripeGroup = new THREE.Group();
    stripeGroup.name = 'ball_stripe_group';
    stripeGroup.rotation.set(0.28, 0, -0.22);
    ballPivot.add(stripeGroup);

    const bandHalfH = L.rBall * 0.135;
    const rOuterBand = L.rBall + 0.006 * S;
    const rInnerBand = L.rBall - 0.012 * S;
    const mainBandGeo = makeLatheProfile([
      [rInnerBand, -bandHalfH],
      [rOuterBand * 0.992, -bandHalfH],
      [rOuterBand, -bandHalfH * 0.72],
      [rOuterBand, bandHalfH * 0.72],
      [rOuterBand * 0.992, bandHalfH],
      [rInnerBand, bandHalfH],
      [rInnerBand, -bandHalfH]
    ], sphereSegR);
    const mainBand = markNamedPart(makeMesh('ball_racing_stripe', mainBandGeo, matStripe));
    stripeGroup.add(mainBand);
    mainBandGeo.dispose();

    const trimH = L.rBall * 0.028;
    const trimY = bandHalfH + L.rBall * 0.036;
    const rTrimOuter = Math.sqrt(Math.max(0.001, L.rBall * L.rBall - trimY * trimY)) + 0.008 * S;
    const rTrimInner = rTrimOuter - 0.018 * S;
    const trimGeo = makeLatheProfile([
      [rTrimInner, -trimH * 0.5],
      [rTrimOuter, -trimH * 0.35],
      [rTrimOuter, trimH * 0.35],
      [rTrimInner, trimH * 0.5],
      [rTrimInner, -trimH * 0.5]
    ], sphereSegR);
    for (const [tTag, sy] of [['top', 1], ['bot', -1]]) {
      const trimRing = markNamedPart(makeMesh(`ball_stripe_trim_${tTag}`, trimGeo, matGlow));
      trimRing.position.y = sy * trimY;
      stripeGroup.add(trimRing);
    }
    trimGeo.dispose();
  }

  const bezelGeo = makeLatheProfile([
    [0, -0.045 * L.rBall],
    [L.rBezel, -0.045 * L.rBall],
    [L.rBezel, 0.012 * L.rBall],
    [L.rBezel * 0.90, 0.026 * L.rBall],
    [0, 0.026 * L.rBall]
  ], lodSeg(18, 12));
  const emblemBezel = markNamedPart(makeMesh('ball_emblem_bezel', bezelGeo, matBrass));
  placeOnSphere(emblemBezel, 48, 18, 0);
  ballPivot.add(emblemBezel);
  bezelGeo.dispose();

  const matWeightDecal = makeCanvasDecal('mat_ball_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1B2230';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.weightLb}`, cx, cy - 16, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('PRO LB', cx, cy + 44, w * 0.58);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22
  });
  mountSurfaceDecal('ball_weight_decal', emblemBezel, matWeightDecal, [L.rBezel * 1.62, L.rBezel * 1.62], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: emblemBezel
  });

  const pinGeo = makeLatheProfile([
    [0, -0.04 * L.rBall],
    [L.rPin * 1.32, -0.04 * L.rBall],
    [L.rPin * 1.32, 0.014 * L.rBall],
    [L.rPin * 0.92, 0.024 * L.rBall],
    [0, 0.024 * L.rBall]
  ], lodSeg(12, 8));
  const corePin = markNamedPart(makeMesh('ball_core_pin', pinGeo, matGlow));
  placeOnSphere(corePin, 180, 72, 0);
  ballPivot.add(corePin);

  const massBias = markNamedPart(makeMesh('ball_mass_bias_dot', pinGeo, matBrass));
  placeOnSphere(massBias, -56, 48, 0);
  ballPivot.add(massBias);
  pinGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.03 * L.rBall],
    [L.rPin * 0.85, -0.03 * L.rBall],
    [L.rPin * 0.85, 0.012 * L.rBall],
    [L.rPin * 0.55, 0.022 * L.rBall],
    [0, 0.022 * L.rBall]
  ], 10));
  for (const [idx, az, el] of [[1, -48, 16], [2, 118, 42], [3, -118, 42], [4, 180, 38]]) {
    const stud = makeMesh(`ball_star_inlay_${idx}`, studGeo, matBrass);
    placeOnSphere(stud, az, el, 0);
    ballPivot.add(stud);
  }
  studGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rBall * 0.44, 0.026 * L.rBall, L.rBall * 0.22,
    0.008 * L.rBall, 1, roleProfile.smoothness
  ));
  const backPlate = markNamedPart(makeMesh('ball_back_plate', backPlateGeo, matBrass));
  placeOnSphere(backPlate, 180, -14, -0.006 * L.rBall);
  ballPivot.add(backPlate);
  backPlateGeo.dispose();

  const microRivetGeo = new THREE.SphereGeometry(L.rBall * 0.026, 8, 6);
  for (const [rTag, rx] of [['l', -L.rBall * 0.16], ['r', L.rBall * 0.16]]) {
    const rv = makeMesh(`ball_back_rivet_${rTag}`, microRivetGeo, matStripe);
    rv.position.set(rx, 0.014 * L.rBall, 0);
    backPlate.add(rv);
  }
  microRivetGeo.dispose();

  let cradleBaseMesh = null;
  if (L.hasDisplayCradle) {
    const cradleGeo = makeLatheProfile([
      [L.rCradleInner * 0.86, 0],
      [L.rCradleOuter, 0],
      [L.rCradleOuter, L.cradleH * 0.42],
      [L.rCradleOuter * 0.92, L.cradleH * 0.72],
      [L.rCradleInner * 1.12, L.cradleH * 0.84],
      [L.rCradleInner * 0.86, L.cradleH * 0.56],
      [L.rCradleInner * 0.86, 0]
    ], lodSeg(24, 16));
    cradleBaseMesh = markNamedPart(makeMesh('ball_cradle_base', cradleGeo, matCradleWood));
    animGroup.add(cradleBaseMesh);
    cradleGeo.dispose();

    const brassTrimGeo = makeLatheProfile([
      [L.rCradleOuter - 0.012 * S, L.cradleH * 0.12],
      [L.rCradleOuter + 0.005 * S, L.cradleH * 0.15],
      [L.rCradleOuter + 0.005 * S, L.cradleH * 0.34],
      [L.rCradleOuter - 0.012 * S, L.cradleH * 0.37],
      [L.rCradleOuter - 0.012 * S, L.cradleH * 0.12]
    ], lodSeg(24, 16));
    const cradleTrim = markNamedPart(makeMesh('ball_cradle_trim', brassTrimGeo, matBrass));
    animGroup.add(cradleTrim);
    brassTrimGeo.dispose();

    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rBall * 0.24, L.cradleH * 0.42, L.rBall * 0.16,
      L.rBall * 0.032, 1, 2.4
    ));
    const cradleRivetGeo = new THREE.SphereGeometry(L.rBall * 0.034, 8, 6);
    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const pad = markNamedPart(makeMesh(`ball_cradle_pad_${i + 1}`, padGeo, matGripRubber));
      pad.position.set(
        Math.sin(ang) * L.rCradleInner * 1.06,
        L.cradleH * 0.72,
        Math.cos(ang) * L.rCradleInner * 1.06
      );
      pad.rotation.y = ang;
      animGroup.add(pad);

      const cRivet = makeMesh(`ball_cradle_rivet_${i + 1}`, cradleRivetGeo, matBrass);
      cRivet.position.set(
        Math.sin(ang) * (L.rCradleOuter + 0.004 * S),
        L.cradleH * 0.24,
        Math.cos(ang) * (L.rCradleOuter + 0.004 * S)
      );
      animGroup.add(cRivet);
    }
    padGeo.dispose();
    cradleRivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.rBall * 0.22, -L.cradleH * 0.24],
        [L.rBall * 0.22, -L.cradleH * 0.24],
        [L.rBall * 0.18, L.cradleH * 0.24],
        [-L.rBall * 0.18, L.cradleH * 0.24]
      ],
      0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const plaque = markNamedPart(makeMesh('ball_cradle_plaque', plaqueGeo, matBrass));
    plaque.position.set(0, L.cradleH * 0.36, L.rCradleOuter + 0.006 * S);
    plaque.rotation.x = -0.18;
    animGroup.add(plaque);
    plaqueGeo.dispose();
  }

  addSocket('grip_center', ballPivot, [0, 0, 0], [0, 0, 0], {
    provides: 'pickup',
    accepts: ['vfx_trail']
  });
  addSocket('top_stack', ballPivot, [0, L.rBall, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_bowling_ball',
    type: 'sphere',
    parentNode: ballPivot,
    center: [0, 0, 0],
    radius: L.rBall,
    layer: 'prop'
  });
  if (cradleBaseMesh) {
    addAutoCollider(cradleBaseMesh, {
      name: 'col_ball_cradle',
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