// Asset: coilover_suspension_spring | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Parametric helical coil spring, rotary preload collar, prismatic piston slide & piggyback nitrogen reservoir

export const meta = {
  id: 'coilover_suspension_spring',
  name: 'Coilover Suspension Spring',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'prismatic_compression', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['suspension', 'spring', 'coilover', 'shock_absorber', 'factory', 'machinery', 'automotive', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower clevis mounting eye for chassis or axle linkage attachment',
    port_b: 'Upper camber top-hat mount port for strut tower or fixture connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'racing_red',
      options: ['racing_red', 'ohlins_gold', 'cobalt_track']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'proportion',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasReservoir: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compressionAmount: {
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
      min: 0.85,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Racing Red Coilover',
      values: { colorway: 'racing_red', accentColor: '', coilTurns: 7, hasReservoir: true, compressionAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Strut',
      values: { colorway: 'cobalt_track', accentColor: '', coilTurns: 5, hasReservoir: false, compressionAmount: 0.2, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Track Coilover',
      values: { colorway: 'ohlins_gold', accentColor: '', coilTurns: 9, hasReservoir: true, compressionAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Compressed Telemetry Unit',
      values: { colorway: 'cobalt_track', accentColor: '#00E5FF', coilTurns: 7, hasReservoir: true, compressionAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Mono-Tube Damper',
      values: { colorway: 'ohlins_gold', accentColor: '#FF9E2C', coilTurns: 6, hasReservoir: false, compressionAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hydraulic_brake_caliper',
    'ventilated_brake_rotor',
    'double_wishbone_control_arm',
    'pneumatic_pit_jack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['racing_red', 'ohlins_gold', 'cobalt_track'], 'racing_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 5, 9, 7);
  const hasReservoir = options.hasReservoir !== undefined ? Boolean(options.hasReservoir) : true;
  const compressionAmount = clamp(options.compressionAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasReservoir, compressionAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    racing_red:   { spring: '#D6323B', billet: '#D4A24C', body: '#343B44', base: '#242930', glow: '#FF9E2C' },
    ohlins_gold:  { spring: '#E5B22A', billet: '#3A74C9', body: '#3B424D', base: '#252A32', glow: '#00E5FF' },
    cobalt_track: { spring: '#2B6AD9', billet: '#D94B3D', body: '#303742', base: '#20252C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.racing_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 0.42 * S;
  const baseH = 0.052 * S;
  const baseD = 0.40 * S;
  const rEye = 0.056 * S;
  const yEyeCenter = baseH + 0.088 * S;
  const yTubeBot = yEyeCenter + rEye * 0.72;
  const tubeLen = 0.46 * S;
  const yTubeTop = yTubeBot + tubeLen;
  const rTube = 0.068 * S;
  const rRod = 0.028 * S;
  const rCoil = 0.138 * S;
  const rWire = 0.021 * S;
  const yPreloadCollar = yTubeBot + 0.145 * S;
  const yLowerPerch = yPreloadCollar + 0.044 * S;
  const freeSpringH = 0.58 * S;
  const maxCompression = 0.14 * S;
  const compressionDrop = compressionAmount * maxCompression;
  const yUpperPerch = yLowerPerch + freeSpringH;
  const rCollar = rCoil + rWire + 0.016 * S;
  const rPlate = 0.185 * S;
  const resOffsetX = rCoil + rWire + 0.118 * S;
  const rRes = 0.064 * S;
  const resH = 0.34 * S;
  const yResBot = yTubeBot + 0.055 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, rEye, yEyeCenter, yTubeBot, tubeLen, yTubeTop,
    rTube, rRod, rCoil, rWire, yPreloadCollar, yLowerPerch, freeSpringH,
    maxCompression, compressionDrop, yUpperPerch, rCollar, rPlate,
    resOffsetX, rRes, resH, yResBot, coilTurns, hasReservoir
  });

  const matSpring = makeMat('mat_susp_spring', 'primary_surface', {
    color: pal.spring,
    roughness: 0.34,
    metalness: 0.18,
    hdrMetalness: 0.34,
    clearcoat: 0.35,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset
  });
  const matBillet = makeMat('mat_susp_billet', 'secondary_trim', {
    color: pal.billet,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'knurled_grip'
  });
  const matCollarSpin = makeMat('mat_susp_collar_spin', 'secondary_trim', {
    color: pal.billet,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matBody = makeMat('mat_susp_body', 'metal_hardware', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.48,
    hdrMetalness: 0.80,
    microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_susp_chrome', 'metal_hardware', {
    color: '#D8E2EC',
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matBase = makeMat('mat_susp_base', 'metal_hardware', {
    color: pal.base,
    roughness: 0.50,
    metalness: 0.38,
    hdrMetalness: 0.68
  });
  const matRubber = makeMat('mat_susp_rubber', 'stone_mineral', {
    color: '#1E2228',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_susp_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.racing_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_susp_spring) matByName.mat_susp_spring.color.set(p.spring);
    if (matByName.mat_susp_billet) matByName.mat_susp_billet.color.set(p.billet);
    if (matByName.mat_susp_collar_spin) matByName.mat_susp_collar_spin.color.set(p.billet);
    if (matByName.mat_susp_body) matByName.mat_susp_body.color.set(p.body);
    if (matByName.mat_susp_base) matByName.mat_susp_base.color.set(p.base);
    if (matByName.mat_susp_glow) {
      matByName.mat_susp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_susp_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_susp_glow, gHex, 1.50);
    }
  });

  // 1. Grounded Mounting Plinth & Lower Clevis Assembly
  const padGeo = makeRoundedBox(L.baseW * 1.04, 0.016 * S, L.baseD * 1.04, 0.006 * S, 1, 2.5);
  const basePad = makeMesh('susp_rubber_pad', padGeo, matRubber);
  basePad.position.set(0, 0.008 * S, 0);
  animGroup.add(basePad);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, 2.55));
  const plinthMesh = markNamedPart(makeMesh('susp_mount_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, 0.012 * S + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.018 * S, 0.022 * S], [0, 0.022 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`susp_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.37), 0.010 * S + L.baseH, sz * (L.baseD * 0.36));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.125 * S, 0.115 * S, 0.010 * S, 2, 2.5));
  for (const sgn of [-1, 1]) {
    const ear = makeMesh(`susp_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matBase);
    ear.position.set(sgn * 0.068 * S, L.baseH + 0.058 * S, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const eyeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.048 * S], [L.rEye, -0.048 * S], [L.rEye, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(18, 12)));
  eyeGeo.rotateZ(-Math.PI * 0.5);
  const lowerEye = markNamedPart(makeMesh('susp_lower_eye', eyeGeo, matBody));
  lowerEye.position.set(0, L.yEyeCenter, 0);
  animGroup.add(lowerEye);
  eyeGeo.dispose();

  const bushGeo = makeLatheProfile([
    [0, -0.056 * S], [L.rEye * 0.64, -0.056 * S], [L.rEye * 0.64, 0.056 * S], [0, 0.056 * S]
  ], lodSeg(14, 10));
  bushGeo.rotateZ(-Math.PI * 0.5);
  const lowerBush = makeMesh('susp_lower_bushing', bushGeo, matRubber);
  lowerBush.position.set(0, L.yEyeCenter, 0);
  animGroup.add(lowerBush);
  bushGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.102 * S], [0.022 * S, -0.102 * S], [0.022 * S, -0.086 * S],
    [0.015 * S, -0.086 * S], [0.015 * S, 0.086 * S],
    [0.024 * S, 0.086 * S], [0.024 * S, 0.104 * S], [0, 0.104 * S]
  ], 6);
  pinGeo.rotateZ(-Math.PI * 0.5);
  const clevisPin = makeMesh('susp_clevis_pin', pinGeo, matChrome);
  clevisPin.position.set(0, L.yEyeCenter, 0);
  animGroup.add(clevisPin);
  pinGeo.dispose();

  // 2. Central Threaded Damper Body, Seal Cap, Bump Stop & Chrome Piston Rod
  const tubePairs = [
    [0, 0], [L.rTube * 0.82, 0], [L.rTube * 0.96, 0.025 * S], [L.rTube * 0.96, 0.115 * S]
  ];
  const threadRings = 8;
  const threadStart = 0.125 * S;
  const threadStep = 0.036 * S;
  for (let i = 0; i < threadRings; i++) {
    const y0 = threadStart + i * threadStep;
    tubePairs.push([L.rTube * 1.03, y0 + threadStep * 0.18]);
    tubePairs.push([L.rTube * 1.03, y0 + threadStep * 0.55]);
    tubePairs.push([L.rTube * 0.93, y0 + threadStep * 0.78]);
  }
  tubePairs.push([L.rTube * 0.96, L.tubeLen - 0.02 * S], [L.rTube * 0.86, L.tubeLen], [0, L.tubeLen]);
  const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile(tubePairs, lodSeg(20, 12)));
  const damperTube = markNamedPart(makeMesh('susp_damper_body', tubeGeo, matBody));
  damperTube.position.set(0, L.yTubeBot - 0.015 * S, 0);
  animGroup.add(damperTube);
  tubeGeo.dispose();

  const sealCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTube * 0.90, 0], [L.rTube * 0.90, 0.024 * S],
    [L.rTube * 0.72, 0.038 * S], [L.rTube * 0.56, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(16, 10)));
  const sealCap = makeMesh('susp_seal_cap', sealCapGeo, matBillet);
  sealCap.position.set(0, L.yTubeTop - 0.022 * S, 0);
  animGroup.add(sealCap);
  sealCapGeo.dispose();

  const bumpGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.052 * S, 0.016 * S], [0.040 * S, 0.032 * S],
    [0.050 * S, 0.048 * S], [0.038 * S, 0.064 * S], [0.046 * S, 0.080 * S],
    [0.036 * S, 0.095 * S], [0, 0.095 * S]
  ], lodSeg(14, 10));
  const bumpStop = markNamedPart(makeMesh('susp_bump_stop', bumpGeo, matRubber));
  bumpStop.position.set(0, L.yTubeTop + 0.010 * S, 0);
  animGroup.add(bumpStop);
  bumpGeo.dispose();

  const rodLen = (L.yUpperPerch - L.compressionDrop) - (L.yTubeTop - 0.06 * S) + 0.04 * S;
  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, rodLen], [0, rodLen]
  ], lodSeg(14, 10));
  const pistonRod = markNamedPart(makeMesh('susp_piston_rod', rodGeo, matChrome));
  pistonRod.position.set(0, L.yTubeTop - 0.06 * S, 0);
  animGroup.add(pistonRod);
  rodGeo.dispose();

  // 3. Rotary Preload Adjuster Collar (Mandatory rotary_mechanism joint: rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yPreloadCollar, 0], {
    role: 'preload_collar',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rCollar * 0.72, L.rCollar * 0.62, 0.44),
    0.026 * S, 0.005 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const preloadRing = markNamedPart(makeMesh('susp_preload_collar', cogRingGeo, matCollarSpin));
  preloadRing.position.set(0, 0, 0);
  rotorPivot.add(preloadRing);
  cogRingGeo.dispose();

  const lockRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rCollar * 0.66, L.rCollar * 0.58, 0.42),
    0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const lockRing = makeMesh('susp_lock_ring', lockRingGeo, matBody);
  lockRing.position.set(0, -0.024 * S, 0);
  rotorPivot.add(lockRing);
  lockRingGeo.dispose();

  const perchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.010 * S], [L.rCollar * 0.68, 0.010 * S], [L.rCollar, 0.028 * S],
    [L.rCollar, 0.052 * S], [L.rCoil - L.rWire * 0.9, 0.052 * S],
    [L.rCoil - L.rWire * 0.9, 0.068 * S], [0, 0.068 * S]
  ], lodSeg(20, 12)));
  const lowerPerch = markNamedPart(makeMesh('susp_lower_perch', perchGeo, matCollarSpin));
  lowerPerch.position.set(0, 0, 0);
  rotorPivot.add(lowerPerch);
  perchGeo.dispose();

  // 4. Parametric Helical Coil Spring & Rubber Isolator Rings
  const yCoilStart = L.yLowerPerch + L.rWire * 0.55;
  const yCoilEnd = (L.yUpperPerch - L.compressionDrop) - L.rWire * 0.55;
  const coilSpanY = Math.max(0.18 * S, yCoilEnd - yCoilStart);
  const nCoilPts = L.coilTurns * 14 + 1;
  const coilPts = [];
  for (let i = 0; i < nCoilPts; i++) {
    const t = i / (nCoilPts - 1);
    const theta = t * L.coilTurns * Math.PI * 2;
    const easeT = t < 0.08
      ? (t / 0.08) * (t / 0.08) * 0.05
      : t > 0.92
        ? 1.0 - ((1.0 - t) / 0.08) * ((1.0 - t) / 0.08) * 0.05
        : 0.05 + ((t - 0.08) / 0.84) * 0.90;
    coilPts.push([
      Math.cos(theta) * L.rCoil,
      yCoilStart + easeT * coilSpanY,
      Math.sin(theta) * L.rCoil
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rWire, {
    tubularSeg: lodSeg(L.coilTurns * 12, 48),
    radialSeg: lodSeg(10, 6),
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('susp_coil_spring', coilGeo, matSpring));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const isoGeo = new THREE.TorusGeometry(L.rCoil, L.rWire * 0.42, 8, lodSeg(20, 12));
  isoGeo.rotateX(Math.PI * 0.5);
  const botIso = makeMesh('susp_isolator_bot', isoGeo, matRubber);
  botIso.position.set(0, L.yLowerPerch + 0.008 * S, 0);
  animGroup.add(botIso);

  // 5. Prismatic Upper Strut Mount & Camber Top-Hat (piston_slide_pivot)
  const pistonSlidePivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [0, L.yUpperPerch, 0], {
    role: 'suspension_stroke',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.maxCompression, 0] },
    defaultOpenRatio: compressionAmount
  }));
  const pistonSlideOffset = makeOffsetGroup(pistonSlidePivot, 'piston_slide_offset', {
    pos: [0, -L.compressionDrop, 0]
  });

  const topIso = makeMesh('susp_isolator_top', isoGeo, matRubber);
  topIso.position.set(0, -0.008 * S, 0);
  pistonSlideOffset.add(topIso);
  isoGeo.dispose();

  const upperHatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S], [L.rCoil - L.rWire * 0.85, -0.022 * S],
    [L.rCoil - L.rWire * 0.85, -0.004 * S], [L.rCollar, -0.004 * S],
    [L.rCollar, 0.026 * S], [L.rCollar * 0.70, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(20, 12)));
  const upperHat = markNamedPart(makeMesh('susp_upper_hat', upperHatGeo, matBillet));
  pistonSlideOffset.add(upperHat);
  upperHatGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.036 * S], [L.rPlate, 0.036 * S], [L.rPlate, 0.068 * S],
    [L.rPlate * 0.90, 0.078 * S], [L.rPlate * 0.48, 0.078 * S],
    [L.rPlate * 0.44, 0.098 * S], [0, 0.098 * S]
  ], lodSeg(18, 12)));
  const topPlate = markNamedPart(makeMesh('susp_camber_plate', topPlateGeo, matBody));
  pistonSlideOffset.add(topPlate);
  topPlateGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.040 * S], [0.011 * S, 0.046 * S], [0, 0.046 * S]
  ], 6));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const stud = makeMesh(`susp_top_stud_${i + 1}`, studGeo, matChrome);
    stud.position.set(Math.cos(ang) * (L.rPlate * 0.70), 0.070 * S, Math.sin(ang) * (L.rPlate * 0.70));
    pistonSlideOffset.add(stud);
  }
  studGeo.dispose();

  const centerNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.090 * S], [0.042 * S, 0.090 * S], [0.042 * S, 0.118 * S],
    [0.028 * S, 0.124 * S], [0, 0.124 * S]
  ], 6));
  const centerNut = makeMesh('susp_top_locknut', centerNutGeo, matChrome);
  pistonSlideOffset.add(centerNut);
  centerNutGeo.dispose();

  const clickerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, 0.032 * S, 0.025 * S, 0.45),
    0.024 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const clickerKnob = markNamedPart(makeMesh('susp_damping_clicker', clickerGeo, matBillet));
  clickerKnob.position.set(0, 0.132 * S, 0);
  pistonSlideOffset.add(clickerKnob);
  clickerGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rPlate * 0.48, 0.009 * S, 8, lodSeg(18, 12));
  glowRingGeo.rotateX(Math.PI * 0.5);
  const glowRing = markNamedPart(makeMesh('susp_telemetry_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, 0.088 * S, 0);
  pistonSlideOffset.add(glowRing);
  glowRingGeo.dispose();

  // 6. Asymmetric Piggyback Nitrogen Reservoir (Structure Toggle: hasReservoir)
  let resMesh = null;
  if (L.hasReservoir) {
    const bridgeW = L.resOffsetX - L.rTube * 0.45;
    const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bridgeW, 0.064 * S, 0.072 * S, 0.012 * S, 2, 2.5));
    const bridge = markNamedPart(makeMesh('susp_res_bridge', bridgeGeo, matBody));
    bridge.position.set(L.rTube * 0.45 + bridgeW * 0.48, L.yResBot + 0.052 * S, 0);
    animGroup.add(bridge);
    bridgeGeo.dispose();

    const banjoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.044 * S], [0.020 * S, -0.044 * S], [0.020 * S, 0.044 * S], [0, 0.044 * S]
    ], 6));
    banjoGeo.rotateX(Math.PI * 0.5);
    for (const [idx, bx] of [[1, L.rTube + 0.048 * S], [2, L.resOffsetX - 0.056 * S]]) {
      const banjo = makeMesh(`susp_banjo_bolt_${idx}`, banjoGeo, matChrome);
      banjo.position.set(bx, L.yResBot + 0.052 * S, 0);
      animGroup.add(banjo);
    }
    banjoGeo.dispose();

    const hoseGeo = makeTaperedTube([
      [L.rTube * 0.85, L.yResBot + 0.095 * S, -0.024 * S],
      [L.rTube + 0.075 * S, L.yResBot + 0.145 * S, -0.055 * S],
      [L.resOffsetX - 0.045 * S, L.yResBot + 0.175 * S, -0.048 * S],
      [L.resOffsetX, L.yResBot + 0.165 * S, -0.015 * S]
    ], 0.013 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    const hose = makeMesh('susp_braided_hose', hoseGeo, matChrome);
    animGroup.add(hose);
    hoseGeo.dispose();

    const resGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRes * 0.82, 0], [L.rRes, 0.018 * S],
      [L.rRes, L.resH - 0.018 * S], [L.rRes * 0.88, L.resH], [0, L.resH]
    ], lodSeg(20, 12)));
    resMesh = markNamedPart(makeMesh('susp_nitrogen_reservoir', resGeo, matBillet));
    resMesh.position.set(L.resOffsetX, L.yResBot, 0);
    animGroup.add(resMesh);
    resGeo.dispose();

    const finGeo = new THREE.TorusGeometry(L.rRes + 0.008 * S, 0.007 * S, 6, lodSeg(18, 10));
    finGeo.rotateX(Math.PI * 0.5);
    for (let f = 0; f < 4; f++) {
      const fin = makeMesh(`susp_res_fin_${f + 1}`, finGeo, matBody);
      fin.position.set(L.resOffsetX, L.yResBot + 0.105 * S + f * 0.032 * S, 0);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rRes * 0.96, 0], [L.rRes * 0.96, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(18, 10)));
    const resCap = markNamedPart(makeMesh('susp_res_gauge_cap', capGeo, matBody));
    resCap.position.set(L.resOffsetX, L.yResBot + L.resH - 0.008 * S, 0);
    animGroup.add(resCap);
    capGeo.dispose();

    const botCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S], [L.rRes * 0.72, -0.022 * S], [L.rRes * 0.86, 0.006 * S], [0, 0.006 * S]
    ], 12));
    const botCap = makeMesh('susp_res_bot_cap', botCapGeo, matBody);
    botCap.position.set(L.resOffsetX, L.yResBot, 0);
    animGroup.add(botCap);
    botCapGeo.dispose();

    const matGauge = makeCanvasDecal('mat_susp_pressure_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151921';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.22);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('N2 PSI', w * 0.5, h * 0.74, w * 0.55);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.74, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#DCE4EC';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.16,
      metalness: 0.12,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.20,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.15
    });
    const gaugeDiam = L.rRes * 0.96 * 2 * 0.86;
    mountSurfaceDecal('susp_res_gauge_face', resCap, matGauge, [gaugeDiam, gaugeDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matSpecTag = makeCanvasDecal('mat_susp_spec_tag', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1B2028';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('COIL-PRO', w * 0.5, h * 0.44, w - 28);
      ctx2d.fillStyle = '#FF9E2C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('240 BAR N2', w * 0.5, h * 0.78, w - 28);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.24 });
    mountSurfaceDecal('susp_res_spec_decal', resMesh, matSpecTag, [0.095 * S, 0.048 * S], {
      face: '+z',
      offsetUV: [0, 0.095 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0, L.yEyeCenter, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', pistonSlideOffset, [0, 0.145 * S, 0], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_suspension_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (resMesh) {
    addAutoCollider(resMesh, {
      name: 'col_nitrogen_reservoir',
      type: 'capsule',
      axis: 'y',
      parentNode: animGroup,
      layer: 'mechanism'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}