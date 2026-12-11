// Asset: medicine_ball | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Sculpted pro weighted medicine ball with vulcanized 8-panel grip pads, dual-grip handles, and gym cradle stand.
export const meta = {
  id: 'medicine_ball',
  name: 'Medicine Ball',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_equipment', 'weighted_ball', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'medicine_ball', 'exercise', 'training', 'rubber', 'sport', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top polar crown of the medicine ball for small status indicators or gym tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_crimson',
      options: ['pro_crimson', 'studio_cobalt', 'heritage_leather']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasCradleStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDualHandles: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Dual-Grip Medicine Ball',
      values: { colorway: 'pro_crimson', accentColor: '', ballDiameter: 0.36, hasCradleStand: true, hasDualHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4kg Slam Ball',
      values: { colorway: 'studio_cobalt', accentColor: '', ballDiameter: 0.26, hasCradleStand: false, hasDualHandles: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 12kg Pro Ball & Stand',
      values: { colorway: 'heritage_leather', accentColor: '', ballDiameter: 0.44, hasCradleStand: true, hasDualHandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Studio Night Ball',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', ballDiameter: 0.38, hasCradleStand: true, hasDualHandles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Vintage Leather Ball',
      values: { colorway: 'heritage_leather', accentColor: '#FF9E2C', ballDiameter: 0.34, hasCradleStand: true, hasDualHandles: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kettlebell_rack',
    'adjustable_weight_bench',
    'plyometric_jump_box',
    'hex_dumbbell_pair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_crimson', 'studio_cobalt', 'heritage_leather'], 'pro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.26, 0.44, 0.36);
  const hasCradleStand = options.hasCradleStand !== undefined ? Boolean(options.hasCradleStand) : true;
  const hasDualHandles = options.hasDualHandles !== undefined ? Boolean(options.hasDualHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, hasCradleStand, hasDualHandles, nightMode, scale: scaleVal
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
    pro_crimson:      { body: '#C93B4B', grip: '#2B3038', steel: '#3A414A', accent: '#D4A24C', glow: '#FF5E3A', badgeBg: '#232830', badgeFg: '#FFF6E5' },
    studio_cobalt:    { body: '#2F6FD6', grip: '#252B34', steel: '#454E5A', accent: '#B8C4D0', glow: '#00E5FF', badgeBg: '#1E2530', badgeFg: '#EEF5FB' },
    heritage_leather: { body: '#8C532C', grip: '#4A2E1B', steel: '#363C45', accent: '#D4A24C', glow: '#FF9E2C', badgeBg: '#3D2414', badgeFg: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const standH = hasCradleStand ? 0.056 * S : 0;
  const rStandRing = rBall * 0.62;
  const standRingTube = 0.018 * S;
  const seatDrop = hasCradleStand ? Math.sqrt(Math.max(0.0001, rBall * rBall - rStandRing * rStandRing)) : rBall;
  const ballCenterY = hasCradleStand ? (standH + standRingTube * 0.75 + seatDrop - 0.006 * S) : rBall;
  const rBadge = rBall * 0.34;
  const badgeOffsetZ = Math.sqrt(Math.max(0.0001, rBall * rBall - rBadge * rBadge)) - 0.004 * S;
  const rCap = rBall * 0.24;
  const rHandleTube = 0.015 * S;
  const rCollar = 0.026 * S;
  const weightKg = Math.round(clamp(((ballDiameter - 0.26) / 0.18) * 8 + 4, 4, 12, 8));

  const L = strictLayout({
    S, rBall, standH, rStandRing, standRingTube, ballCenterY,
    rBadge, badgeOffsetZ, rCap, rHandleTube, rCollar, weightKg,
    smoothness: roleProfile.smoothness || 2.45
  });

  const bodyMicro = colorway === 'heritage_leather' ? 'leather' : 'rubber';
  const matBody = makeMat('mat_medball_body', 'primary_surface', {
    color: pal.body, roughness: 0.76, metalness: 0.02, microKind: bodyMicro, weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_medball_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_medball_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matAccent = makeMat('mat_medball_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_medball_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_medball_body) matByName.mat_medball_body.color.set(p.body);
    if (matByName.mat_medball_grip) matByName.mat_medball_grip.color.set(p.grip);
    if (matByName.mat_medball_steel) matByName.mat_medball_steel.color.set(p.steel);
    if (matByName.mat_medball_accent) matByName.mat_medball_accent.color.set(p.accent);
    if (matByName.mat_medball_glow) {
      matByName.mat_medball_glow.color.set(gHex);
      setDayEmissive(matByName.mat_medball_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_medball_glow, gHex, 1.45);
    }
  });

  // 1. Primary sculpted medicine ball shell (watertight lathe sphere with subtle tactile equator contour)
  const bodyPts = [];
  const latSteps = 16;
  for (let i = 0; i <= latSteps; i++) {
    const phi = -Math.PI * 0.5 + (i / latSteps) * Math.PI;
    const r = i === 0 || i === latSteps ? 0 : Math.cos(phi) * L.rBall;
    const y = Math.sin(phi) * L.rBall;
    bodyPts.push([r, y]);
  }
  const ballGeo = makeLatheProfile(bodyPts, 28);
  const ballMesh = markNamedPart(makeMesh('medball_core_body', ballGeo, matBody));
  ballMesh.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballMesh);
  ballGeo.dispose();

  // 2. Equatorial molded traction belt (secondary silhouette break)
  const eqH = L.rBall * 0.16;
  const eqROut = L.rBall + 0.0065 * S;
  const eqRIn = L.rBall * 0.96;
  const eqGeo = makeLatheProfile([
    [eqRIn, -eqH], [eqROut - 0.004 * S, -eqH], [eqROut, -eqH * 0.65],
    [eqROut, eqH * 0.65], [eqROut - 0.004 * S, eqH], [eqRIn, eqH], [eqRIn, -eqH]
  ], 28);
  const eqMesh = markNamedPart(makeMesh('medball_equator_band', eqGeo, matGrip));
  eqMesh.position.set(0, L.ballCenterY, 0);
  animGroup.add(eqMesh);
  eqGeo.dispose();

  // 3. Orthogonal vulcanized meridian seam ribs (wraps front, back, top, bottom)
  const seamPtsXY = [];
  const seamPtsYZ = [];
  const seamSteps = 24;
  const rSeam = L.rBall + 0.0015 * S;
  for (let i = 0; i < seamSteps; i++) {
    const a = (i / seamSteps) * Math.PI * 2;
    seamPtsXY.push([Math.cos(a) * rSeam, Math.sin(a) * rSeam, 0]);
    seamPtsYZ.push([0, Math.sin(a) * rSeam, Math.cos(a) * rSeam]);
  }
  const seamXYGeo = makeTaperedTube(seamPtsXY, 0.0065 * S, 28, 6, { closed: true, profile: 'round' });
  const seamXY = markNamedPart(makeMesh('medball_meridian_seam_xy', seamXYGeo, matGrip));
  seamXY.position.set(0, L.ballCenterY, 0);
  const seamYZGeo = makeTaperedTube(seamPtsYZ, 0.0065 * S, 28, 6, { closed: true, profile: 'round' });
  const seamYZ = markNamedPart(makeMesh('medball_meridian_seam_yz', seamYZGeo, matGrip));
  seamYZ.position.set(0, L.ballCenterY, 0);
  animGroup.add(seamXY, seamYZ);
  seamXYGeo.dispose();
  seamYZGeo.dispose();

  // 4. 8-panel contoured traction grip pads (4 upper, 4 lower across all 4 quadrants)
  const padGeo = makeRoundedBox(L.rBall * 0.42, L.rBall * 0.26, 0.018 * S, 0.007 * S, 1, L.smoothness);
  const padCenter = new THREE.Vector3(0, L.ballCenterY, 0);
  const padAzimuths = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  const padElevs = [
    { tag: 'u', el: 0.56 },
    { tag: 'l', el: -0.56 }
  ];
  for (const row of padElevs) {
    for (const [idx, az] of padAzimuths.entries()) {
      const rSurf = L.rBall - 0.002 * S;
      const px = Math.cos(row.el) * Math.sin(az) * rSurf;
      const py = L.ballCenterY + Math.sin(row.el) * rSurf;
      const pz = Math.cos(row.el) * Math.cos(az) * rSurf;
      const pad = makeMesh(`medball_grip_pad_${row.tag}${idx + 1}`, padGeo, matGrip);
      pad.position.set(px, py, pz);
      pad.lookAt(px * 2, L.ballCenterY + (py - L.ballCenterY) * 2, pz * 2);
      animGroup.add(pad);
    }
  }
  padGeo.dispose();

  // 5. Polar reinforcement caps & top inflation valve (top-down & underside polish)
  const polarCapY = Math.sqrt(Math.max(0.0001, L.rBall * L.rBall - L.rCap * L.rCap));
  const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCap * 0.58, -0.008 * S], [L.rCap, -0.008 * S],
    [L.rCap, 0.006 * S], [L.rCap * 0.68, 0.010 * S],
    [L.rCap * 0.58, 0.006 * S], [L.rCap * 0.58, -0.008 * S]
  ], 18));
  const topCapRing = markNamedPart(makeMesh('medball_top_cap_ring', capRingGeo, matAccent));
  topCapRing.position.set(0, L.ballCenterY + polarCapY, 0);
  const botCapRing = makeMesh('medball_bot_cap_ring', capRingGeo, matSteel);
  botCapRing.position.set(0, L.ballCenterY - polarCapY, 0);
  botCapRing.rotation.x = Math.PI;
  animGroup.add(topCapRing, botCapRing);
  capRingGeo.dispose();

  const valveGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rCap * 0.56, -0.010 * S],
    [L.rCap * 0.56, 0.006 * S], [L.rCap * 0.34, 0.009 * S],
    [L.rCap * 0.16, 0.004 * S], [0, 0.004 * S]
  ], 14);
  const topValve = markNamedPart(makeMesh('medball_top_valve_boss', valveGeo, matGrip));
  topValve.position.set(0, L.ballCenterY + polarCapY + 0.002 * S, 0);
  animGroup.add(topValve);
  valveGeo.dispose();

  // 6. Front (+Z) & Back (-Z) weight medallion bezels, flat discs, circular decals, and LED pips
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBadge * 0.86, -0.012 * S], [L.rBadge * 1.12, -0.012 * S],
    [L.rBadge * 1.12, 0.008 * S], [L.rBadge * 0.96, 0.014 * S],
    [L.rBadge * 0.86, 0.011 * S], [L.rBadge * 0.86, -0.012 * S]
  ], 20));
  const discGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rBadge * 0.90, -0.010 * S],
    [L.rBadge * 0.90, 0.010 * S], [0, 0.010 * S]
  ], 20);

  const badgeBezelF = markNamedPart(makeMesh('medball_badge_bezel_f', bezelGeo, matAccent));
  badgeBezelF.rotation.x = Math.PI * 0.5;
  badgeBezelF.position.set(0, L.ballCenterY, L.badgeOffsetZ);
  const badgeDiscF = makeMesh('medball_badge_disc_f', discGeo, matSteel);
  badgeDiscF.rotation.x = Math.PI * 0.5;
  badgeDiscF.position.set(0, L.ballCenterY, L.badgeOffsetZ);

  const badgeBezelB = markNamedPart(makeMesh('medball_badge_bezel_b', bezelGeo, matAccent));
  badgeBezelB.rotation.x = -Math.PI * 0.5;
  badgeBezelB.position.set(0, L.ballCenterY, -L.badgeOffsetZ);
  const badgeDiscB = makeMesh('medball_badge_disc_b', discGeo, matSteel);
  badgeDiscB.rotation.x = -Math.PI * 0.5;
  badgeDiscB.position.set(0, L.ballCenterY, -L.badgeOffsetZ);

  animGroup.add(badgeBezelF, badgeDiscF, badgeBezelB, badgeDiscB);
  bezelGeo.dispose();
  discGeo.dispose();

  const matWeightDecal = makeCanvasDecal('mat_medball_weight_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 12, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 28, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 84px sans-serif';
    ctx2d.fillText(`${L.weightKg}KG`, cx, cy - 10, w * 0.68);

    ctx2d.fillStyle = pal.accent;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PRO GYM', cx, cy + 54, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });

  const decalDiam = L.rBadge * 1.66;
  mountSurfaceDecal('medball_weight_decal_f', badgeDiscF, matWeightDecal, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('medball_weight_decal_b', badgeDiscB, matWeightDecal, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4 localized smart-gym LED indicator pips around front/back bezels
  const pipGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.009 * S, 0.003 * S, 1, 2.4);
  for (const [pi, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const pip = makeMesh(`medball_led_pip_${pi}`, pipGeo, matGlow, false);
    pip.position.set(sx * (L.rBadge * 1.02), L.ballCenterY, sz * (L.badgeOffsetZ + 0.010 * S));
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // 7. Optional ergonomic dual-grip side handles (structure knob)
  if (hasDualHandles) {
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.016 * S], [L.rCollar, -0.016 * S],
      [L.rCollar, 0.008 * S], [L.rCollar * 0.72, 0.016 * S],
      [0, 0.016 * S]
    ], 12));
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.8));

    const mountEl = 0.44;
    const xMount = Math.cos(mountEl) * (L.rBall - 0.004 * S);
    const ySpan = Math.sin(mountEl) * (L.rBall - 0.004 * S);
    const xOut = L.rBall + 0.036 * S;

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const handlePts = [
        [sgn * (xMount - 0.006 * S), L.ballCenterY - ySpan, 0],
        [sgn * (xOut - 0.004 * S), L.ballCenterY - ySpan * 0.62, 0],
        [sgn * xOut, L.ballCenterY, 0],
        [sgn * (xOut - 0.004 * S), L.ballCenterY + ySpan * 0.62, 0],
        [sgn * (xMount - 0.006 * S), L.ballCenterY + ySpan, 0]
      ];
      const handleRadii = [L.rHandleTube * 0.92, L.rHandleTube * 1.05, L.rHandleTube * 1.20, L.rHandleTube * 1.05, L.rHandleTube * 0.92];
      const handleGeo = makeTaperedTube(handlePts, handleRadii, 16, 10, { profile: 'round', capEnds: true });
      const handleBar = markNamedPart(makeMesh(`medball_handle_bar_${sideTag}`, handleGeo, matGrip));
      animGroup.add(handleBar);
      handleGeo.dispose();

      for (const [vTag, sy] of [['t', 1], ['b', -1]]) {
        const cx = sgn * xMount;
        const cy = L.ballCenterY + sy * ySpan;
        const collar = makeMesh(`medball_handle_collar_${sideTag}_${vTag}`, collarGeo, matSteel);
        collar.position.set(cx, cy, 0);
        collar.rotation.z = -sgn * (Math.PI * 0.5 - sy * mountEl);
        animGroup.add(collar);

        const bolt = makeMesh(`medball_handle_bolt_${sideTag}_${vTag}`, boltGeo, matAccent);
        bolt.position.set(cx + sgn * 0.006 * S, cy + sy * 0.005 * S, 0.018 * S);
        animGroup.add(bolt);
      }
    }
    collarGeo.dispose();
    boltGeo.dispose();
  }

  // 8. Optional heavy-duty floor cradle ring stand (structure knob)
  if (hasCradleStand) {
    const rIn = L.rStandRing - L.standRingTube;
    const rOut = L.rStandRing + L.standRingTube;
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rIn, L.standH - L.standRingTube * 0.65],
      [rOut, L.standH - L.standRingTube * 0.65],
      [rOut + 0.004 * S, L.standH],
      [rOut, L.standH + L.standRingTube * 0.65],
      [rIn, L.standH + L.standRingTube * 0.65],
      [rIn - 0.004 * S, L.standH],
      [rIn, L.standH - L.standRingTube * 0.65]
    ], 26));
    const cradleRing = markNamedPart(makeMesh('stand_cradle_ring', ringGeo, matSteel));
    animGroup.add(cradleRing);
    ringGeo.dispose();

    const linerGeo = makeLatheProfile([
      [rIn + 0.003 * S, L.standH + L.standRingTube * 0.55],
      [rOut - 0.003 * S, L.standH + L.standRingTube * 0.55],
      [rOut - 0.005 * S, L.standH + L.standRingTube * 0.92],
      [rIn + 0.005 * S, L.standH + L.standRingTube * 0.92],
      [rIn + 0.003 * S, L.standH + L.standRingTube * 0.55]
    ], 26);
    const linerMesh = makeMesh('stand_rubber_liner', linerGeo, matGrip);
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.078 * S, 0.007 * S, 1, L.smoothness));
    const padFootGeo = makeRoundedBox(0.062 * S, 0.010 * S, 0.084 * S, 0.004 * S, 1, 2.6);
    const standBoltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.8));
    const footR = L.rStandRing + 0.036 * S;

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const fx = Math.cos(ang) * footR;
      const fz = Math.sin(ang) * footR;
      const rx = Math.cos(ang) * L.rStandRing;
      const rz = Math.sin(ang) * L.rStandRing;

      const foot = markNamedPart(makeMesh(`stand_foot_${i + 1}`, footGeo, matSteel));
      foot.position.set(fx, 0.018 * S, fz);
      foot.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(foot);

      const padFoot = makeMesh(`stand_pad_${i + 1}`, padFootGeo, matGrip);
      padFoot.position.set(fx, 0.005 * S, fz);
      padFoot.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(padFoot);

      const sBolt = makeMesh(`stand_bolt_${i + 1}`, standBoltGeo, matAccent);
      sBolt.position.set(fx, 0.030 * S, fz);
      sBolt.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(sBolt);

      makeStrutBetween(
        `stand_strut_${i + 1}`,
        [fx, 0.020 * S, fz],
        [rx, L.standH, rz],
        [0.014 * S, 0.012 * S],
        matSteel,
        { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
      );
    }
    footGeo.dispose();
    padFootGeo.dispose();
    standBoltGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.ballCenterY + L.rBall + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_medball_sphere',
    type: 'sphere',
    parentNode: animGroup,
    center: [0, L.ballCenterY, 0],
    radius: L.rBall + (hasDualHandles ? 0.042 * S : 0.008 * S),
    layer: 'prop'
  });

  if (hasCradleStand) {
    const standHalf = L.rStandRing + 0.068 * S;
    addCollider({
      name: 'col_medball_stand',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.standH * 0.5, 0],
      halfExtents: [standHalf, L.standH * 0.55, standHalf],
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}