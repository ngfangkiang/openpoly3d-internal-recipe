// Asset: wooden_toy_train | Pack: holiday | OpenPoly3D V1.0 Recipe
// Chunky vinyl-wood holiday toy steam locomotive with hinged cab roof, rolling axles,
// brass hardware, night-lit headlamp, and optional coupled gift wagon.

export const meta = {
  id: 'wooden_toy_train',
  name: 'Wooden Holiday Toy Train',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rolling_toy', 'customizable_colorway'],
  sceneTags: ['holiday', 'toy', 'train', 'wooden', 'locomotive', 'gift', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside locomotive cab for a mini toy engineer or holiday figurine',
    top_stack: 'Top center of the hinged cab roof for stacking small holiday ornaments',
    slot_1: 'Top of the flared smokestack for stylized steam puff VFX or ornaments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'nordic_pine', 'pastel_nursery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boilerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasGiftWagon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Holiday Express',
      values: { colorway: 'classic_crimson', accentColor: '', boilerLength: 0.44, hasGiftWagon: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Solo Switcher',
      values: { colorway: 'pastel_nursery', accentColor: '', boilerLength: 0.34, hasGiftWagon: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Nordic Gift Train',
      values: { colorway: 'nordic_pine', accentColor: '', boilerLength: 0.56, hasGiftWagon: true, openAmount: 0.4, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Starlight Midnight Express',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', boilerLength: 0.46, hasGiftWagon: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Boiler Solo Engine',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', boilerLength: 0.50, hasGiftWagon: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_train_track_curve',
    'holiday_wrapped_gift_box',
    'toy_nutcracker_soldier',
    'cozy_winter_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'nordic_pine', 'pastel_nursery'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boilerLength = clamp(options.boilerLength, 0.34, 0.56, 0.44);
  const hasGiftWagon = options.hasGiftWagon !== undefined ? Boolean(options.hasGiftWagon) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boilerLength, hasGiftWagon, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_crimson: {
      paint: '#C93B4B', trim: '#2E6F40', wood: '#B9844E', iron: '#3A414A',
      brass: '#D4A24C', giftA: '#2F6FD6', giftB: '#3B8C5A', glow: '#FF9E2C'
    },
    nordic_pine: {
      paint: '#2E6F40', trim: '#C93B4B', wood: '#C89862', iron: '#353C45',
      brass: '#DFB054', giftA: '#C93B4B', giftB: '#E2C285', glow: '#FFB84D'
    },
    pastel_nursery: {
      paint: '#4D96C9', trim: '#E88B6E', wood: '#D9B282', iron: '#4B5563',
      brass: '#E2BA68', giftA: '#F29CB0', giftB: '#7EC8A4', glow: '#FFE082'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheelRear = 0.105 * S;
  const rWheelFront = 0.075 * S;
  const wheelThick = 0.036 * S;
  const chassisW = 0.28 * S;
  const chassisH = 0.068 * S;
  const chassisBotY = 0.095 * S;
  const chassisTopY = chassisBotY + chassisH;
  const cabW = 0.275 * S;
  const cabH = 0.255 * S;
  const cabD = 0.27 * S;
  const boilerL = boilerLength * S;
  const rBoiler = 0.102 * S;
  const boilerCenterY = chassisTopY + rBoiler + 0.014 * S;
  const zCabCenter = hasGiftWagon ? 0.06 * S : -0.15 * S;
  const zCabRear = zCabCenter - cabD * 0.5;
  const zCabFront = zCabCenter + cabD * 0.5;
  const zBoilerStart = zCabFront - 0.018 * S;
  const zBoilerEnd = zBoilerStart + boilerL;
  const zSmokeboxEnd = zBoilerEnd + 0.058 * S;
  const zChassisRear = zCabRear - 0.045 * S;
  const zChassisFront = zSmokeboxEnd + 0.055 * S;
  const chassisL = zChassisFront - zChassisRear;
  const zChassisCenter = (zChassisRear + zChassisFront) * 0.5;
  const zRearAxle = zCabCenter + 0.015 * S;
  const zFrontAxle = zBoilerEnd - 0.085 * S;
  const wheelX = chassisW * 0.5 + wheelThick * 0.5 + 0.014 * S;
  const cabTopY = chassisTopY + cabH;
  const zFunnel = zBoilerEnd - 0.045 * S;
  const funnelTopY = boilerCenterY + rBoiler + 0.155 * S;
  const wagonW = 0.26 * S;
  const wagonH = 0.155 * S;
  const wagonL = 0.34 * S;
  const hitchGap = 0.075 * S;
  const zWagonFront = zChassisRear - hitchGap;
  const zWagonCenter = zWagonFront - wagonL * 0.5;
  const zWagonAxleF = zWagonCenter + wagonL * 0.26;
  const zWagonAxleR = zWagonCenter - wagonL * 0.26;

  const L = strictLayout({
    S, rWheelRear, rWheelFront, wheelThick,
    chassisW, chassisH, chassisBotY, chassisTopY,
    cabW, cabH, cabD, cabTopY,
    boilerL, rBoiler, boilerCenterY,
    zCabCenter, zCabRear, zCabFront,
    zBoilerStart, zBoilerEnd, zSmokeboxEnd,
    zChassisRear, zChassisFront, chassisL, zChassisCenter,
    zRearAxle, zFrontAxle, wheelX,
    zFunnel, funnelTopY,
    wagonW, wagonH, wagonL, hitchGap,
    zWagonFront, zWagonCenter, zWagonAxleF, zWagonAxleR,
    hasGiftWagon
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const matWood = makeMat('mat_train_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matPaint = makeMat('mat_train_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.36
  });
  const matTrim = makeMat('mat_train_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.38
  });
  const matWheelWood = makeMat('mat_train_wheel', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04, aoAxis: 'radial_y'
  });
  const matIron = makeMat('mat_train_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_train_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_train_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_train_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGiftA = makeMat('mat_train_gift_a', 'cloth_accent', {
    color: pal.giftA, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGiftB = makeMat('mat_train_gift_b', 'cloth_accent', {
    color: pal.giftB, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_train_wood) matByName.mat_train_wood.color.set(p.wood);
    if (matByName.mat_train_paint) matByName.mat_train_paint.color.set(p.paint);
    if (matByName.mat_train_trim) matByName.mat_train_trim.color.set(p.trim);
    if (matByName.mat_train_wheel) matByName.mat_train_wheel.color.set(p.trim);
    if (matByName.mat_train_iron) matByName.mat_train_iron.color.set(p.iron);
    if (matByName.mat_train_brass) matByName.mat_train_brass.color.set(p.brass);
    if (matByName.mat_train_gift_a) matByName.mat_train_gift_a.color.set(p.giftA);
    if (matByName.mat_train_gift_b) matByName.mat_train_gift_b.color.set(p.giftB);
    if (matByName.mat_train_glow) {
      matByName.mat_train_glow.color.set(gHex);
      setDayEmissive(matByName.mat_train_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_train_glow, gHex, 1.55);
    }
  });

  // 1. Locomotive Chassis, Buffer Beam & Cowcatcher
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisL, 0.016 * S, 2, smooth));
  const chassisMesh = markNamedPart(makeMesh('loco_chassis', chassisGeo, matWood));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, L.zChassisCenter);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW + 0.032 * S, L.chassisH * 0.86, 0.044 * S, 0.010 * S, 2, smooth));
  const frontBeam = markNamedPart(makeMesh('loco_front_buffer_beam', beamGeo, matTrim));
  frontBeam.position.set(0, L.chassisBotY + L.chassisH * 0.5, L.zChassisFront + 0.012 * S);
  animGroup.add(frontBeam);
  beamGeo.dispose();

  const bufferGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.011 * S, 0.020 * S],
    [0.011 * S, 0.042 * S], [0.026 * S, 0.048 * S], [0.026 * S, 0.056 * S], [0, 0.058 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const buf = makeMesh(`loco_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matBrass);
    buf.rotation.x = Math.PI / 2;
    buf.position.set(sx * L.chassisW * 0.34, L.chassisBotY + L.chassisH * 0.52, L.zChassisFront + 0.028 * S);
    animGroup.add(buf);
  }
  bufferGeo.dispose();

  const cowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.115 * S, 0], [0.018 * S, 0.095 * S], [0, 0.095 * S]],
    L.chassisW * 0.86, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const cowcatcher = markNamedPart(makeMesh('loco_cowcatcher', cowGeo, matPaint));
  cowcatcher.position.set(0, 0.022 * S, L.zChassisFront + 0.014 * S);
  animGroup.add(cowcatcher);
  cowGeo.dispose();

  // Axle journal housings under chassis
  const journalGeo = makeRoundedBox(L.chassisW * 0.84, 0.052 * S, 0.058 * S, 0.010 * S, 1, 2.4);
  for (const [jName, jz, jy] of [
    ['loco_journal_rear', L.zRearAxle, L.rWheelRear],
    ['loco_journal_front', L.zFrontAxle, L.rWheelFront]
  ]) {
    const jMesh = makeMesh(jName, journalGeo, matIron);
    jMesh.position.set(0, Math.min(L.chassisBotY + 0.012 * S, jy + 0.014 * S), jz);
    animGroup.add(jMesh);
  }
  journalGeo.dispose();

  // 2. Cylindrical Boiler, Brass Bands, Smokebox, Headlamp, Smokestack & Asymmetric Bell
  const boilerGeo = makeLatheProfile([
    [0, 0], [L.rBoiler * 0.94, 0], [L.rBoiler, 0.014 * S],
    [L.rBoiler, L.boilerL - 0.012 * S], [L.rBoiler * 0.94, L.boilerL], [0, L.boilerL]
  ], 24);
  const boilerMesh = markNamedPart(makeMesh('loco_boiler', boilerGeo, matPaint));
  boilerMesh.rotation.x = Math.PI / 2;
  boilerMesh.position.set(0, L.boilerCenterY, L.zBoilerStart);
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  const cradleGeo = makeRoundedBox(L.rBoiler * 1.42, 0.048 * S, L.boilerL * 0.88, 0.010 * S, 1, 2.4);
  const cradle = makeMesh('loco_boiler_cradle', cradleGeo, matWood);
  cradle.position.set(0, L.chassisTopY + 0.016 * S, (L.zBoilerStart + L.zBoilerEnd) * 0.5);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const bandGeo = makeLatheProfile([
    [L.rBoiler - 0.004 * S, -0.014 * S], [L.rBoiler + 0.010 * S, -0.012 * S],
    [L.rBoiler + 0.010 * S, 0.012 * S], [L.rBoiler - 0.004 * S, 0.014 * S]
  ], 24);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [bIdx, bFrac] of [[1, 0.30], [2, 0.68]]) {
    const bz = L.zBoilerStart + L.boilerL * bFrac;
    const band = makeMesh(`loco_boiler_band_${bIdx}`, bandGeo, matBrass);
    band.rotation.x = Math.PI / 2;
    band.position.set(0, L.boilerCenterY, bz);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`loco_band_rivet_${bIdx}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rBoiler + 0.010 * S), L.boilerCenterY, bz);
      animGroup.add(riv);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  const smokeboxGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rBoiler + 0.012 * S, -0.014 * S], [L.rBoiler + 0.014 * S, 0.046 * S],
    [L.rBoiler * 0.96, 0.058 * S], [0, 0.060 * S]
  ], 24);
  const smokeboxMesh = markNamedPart(makeMesh('loco_smokebox', smokeboxGeo, matIron));
  smokeboxMesh.rotation.x = Math.PI / 2;
  smokeboxMesh.position.set(0, L.boilerCenterY, L.zBoilerEnd);
  animGroup.add(smokeboxMesh);
  smokeboxGeo.dispose();

  const matNumPlate = makeCanvasDecal('mat_train_numplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('25', w * 0.5, h * 0.54, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('loco_smokebox_plate', smokeboxMesh, matNumPlate, [L.rBoiler * 1.15, L.rBoiler * 1.15], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Headlamp on top of smokebox
  const lampY = L.boilerCenterY + L.rBoiler + 0.038 * S;
  const lampZ = L.zBoilerEnd + 0.026 * S;
  const lampBracket = makeMesh('loco_lamp_bracket', makeRoundedBox(0.036 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
  lampBracket.position.set(0, L.boilerCenterY + L.rBoiler + 0.010 * S, lampZ);
  animGroup.add(lampBracket);

  const lampGeo = makeLatheProfile([
    [0, -0.028 * S], [0.026 * S, -0.026 * S], [0.034 * S, -0.008 * S],
    [0.038 * S, 0.022 * S], [0.042 * S, 0.028 * S], [0.032 * S, 0.032 * S], [0, 0.026 * S]
  ], 18);
  const lampMesh = markNamedPart(makeMesh('loco_headlamp', lampGeo, matBrass));
  lampMesh.rotation.x = Math.PI / 2;
  lampMesh.position.set(0, lampY, lampZ);
  animGroup.add(lampMesh);
  lampGeo.dispose();

  const lampBulb = makeMesh('loco_headlamp_bulb', new THREE.SphereGeometry(0.022 * S, 12, 10), matGlow, false);
  lampBulb.position.set(0, lampY, lampZ + 0.020 * S);
  animGroup.add(lampBulb);

  const lampLens = makeMesh('loco_headlamp_lens', new THREE.SphereGeometry(0.031 * S, 14, 10), matGlass, false);
  lampLens.scale.set(1, 1, 0.45);
  lampLens.position.set(0, lampY, lampZ + 0.028 * S);
  animGroup.add(lampLens);

  // Flared Smokestack (Funnel)
  const funnelGeo = makeLatheProfile([
    [0, -0.025 * S], [0.036 * S, -0.025 * S], [0.036 * S, 0.012 * S],
    [0.028 * S, 0.032 * S], [0.034 * S, 0.088 * S], [0.056 * S, 0.132 * S],
    [0.058 * S, 0.148 * S], [0.046 * S, 0.155 * S], [0.032 * S, 0.155 * S],
    [0.026 * S, 0.118 * S], [0, 0.116 * S]
  ], 20);
  const funnelMesh = markNamedPart(makeMesh('loco_smokestack', funnelGeo, matIron));
  funnelMesh.position.set(0, L.boilerCenterY + L.rBoiler, L.zFunnel);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  const funnelCollarGeo = makeLatheProfile([
    [0.034 * S, 0], [0.045 * S, 0.004 * S], [0.045 * S, 0.020 * S], [0.032 * S, 0.024 * S]
  ], 20);
  const funnelCollar = makeMesh('loco_funnel_collar', funnelCollarGeo, matBrass);
  funnelCollar.position.set(0, L.boilerCenterY + L.rBoiler - 0.004 * S, L.zFunnel);
  animGroup.add(funnelCollar);
  funnelCollarGeo.dispose();

  // Brass Steam Dome
  const domeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.048 * S, -0.022 * S], [0.048 * S, 0.026 * S],
    [0.044 * S, 0.050 * S], [0.032 * S, 0.068 * S], [0.014 * S, 0.076 * S], [0, 0.078 * S]
  ], 18);
  const domeMesh = markNamedPart(makeMesh('loco_steam_dome', domeGeo, matBrass));
  domeMesh.position.set(0, L.boilerCenterY + L.rBoiler, L.zBoilerStart + L.boilerL * 0.44);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Asymmetric Side Brass Bell (Hero Asymmetry on +X left flank of boiler)
  const bellZ = L.zBoilerStart + L.boilerL * 0.68;
  const bellBasePos = [L.rBoiler * 0.66, L.boilerCenterY + L.rBoiler * 0.72, bellZ];
  makeStrutBetween('loco_bell_arm', [L.rBoiler * 0.35, L.boilerCenterY + L.rBoiler * 0.45, bellZ], [bellBasePos[0], bellBasePos[1] + 0.038 * S, bellZ], 0.008 * S, matIron, { parent: animGroup });
  const bellGeo = makeLatheProfile([
    [0, 0.032 * S], [0.012 * S, 0.030 * S], [0.017 * S, 0.014 * S],
    [0.025 * S, 0.002 * S], [0.027 * S, -0.004 * S], [0, -0.004 * S]
  ], 16);
  const bellMesh = markNamedPart(makeMesh('loco_brass_bell', bellGeo, matBrass));
  bellMesh.position.set(bellBasePos[0], bellBasePos[1], bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // 3. Open-Sided Cozy Engineer's Cab + Interactive Throttle Lever + Hinged Roof (lid_pivot)
  const cabWallH = L.cabH * 0.48;
  const cabLowerGeo = makeRecessedPanel(L.cabW, cabWallH, L.cabD, 0.026 * S, cabWallH * 0.78, 0.010 * S, { upAxis: '+y' });
  const cabLower = markNamedPart(makeMesh('loco_cab_lower', cabLowerGeo, matPaint));
  cabLower.position.set(0, L.chassisTopY + cabWallH * 0.5 - 0.006 * S, L.zCabCenter);
  animGroup.add(cabLower);
  cabLowerGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.cabH, 0.028 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`loco_cab_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
      post.position.set(
        sx * (L.cabW * 0.5 - 0.016 * S),
        L.chassisTopY + L.cabH * 0.5 - 0.006 * S,
        L.zCabCenter + sz * (L.cabD * 0.5 - 0.016 * S)
      );
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const cabBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, L.cabH * 0.54, 0.024 * S, 0.006 * S, 1, 2.4));
  const cabBackUpper = makeMesh('loco_cab_back_upper', cabBackGeo, matPaint);
  cabBackUpper.position.set(0, L.chassisTopY + cabWallH + L.cabH * 0.25, L.zCabRear + 0.016 * S);
  animGroup.add(cabBackUpper);
  cabBackGeo.dispose();

  const cabFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, L.cabH * 0.54, 0.024 * S, 0.006 * S, 1, 2.4));
  const cabFrontUpper = makeMesh('loco_cab_front_upper', cabFrontGeo, matPaint);
  cabFrontUpper.position.set(0, L.chassisTopY + cabWallH + L.cabH * 0.25, L.zCabFront - 0.016 * S);
  animGroup.add(cabFrontUpper);
  cabFrontGeo.dispose();

  // Rear cab brass handrails (back_34 detail)
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `loco_rear_handrail_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.36), L.chassisTopY + 0.04 * S, L.zCabRear - 0.014 * S],
      [sx * (L.cabW * 0.36), L.cabTopY - 0.03 * S, L.zCabRear - 0.014 * S],
      0.0065 * S, matBrass, { parent: animGroup }
    );
    makeStrutBetween(
      `loco_rear_rail_top_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.36), L.cabTopY - 0.03 * S, L.zCabRear - 0.014 * S],
      [sx * (L.cabW * 0.36), L.cabTopY - 0.03 * S, L.zCabRear + 0.014 * S],
      0.006 * S, matBrass, { parent: animGroup }
    );
    makeStrutBetween(
      `loco_rear_rail_bot_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cabW * 0.36), L.chassisTopY + 0.04 * S, L.zCabRear - 0.014 * S],
      [sx * (L.cabW * 0.36), L.chassisTopY + 0.04 * S, L.zCabRear + 0.014 * S],
      0.006 * S, matBrass, { parent: animGroup }
    );
  }

  // Cab interior firebox + pressure gauge + interactive throttle lever
  const fireboxGeo = makeRoundedBox(0.115 * S, 0.11 * S, 0.052 * S, 0.010 * S, 1, 2.4);
  const firebox = makeMesh('loco_cab_firebox', fireboxGeo, matIron);
  firebox.position.set(0, L.chassisTopY + 0.072 * S, L.zCabFront - 0.042 * S);
  animGroup.add(firebox);
  fireboxGeo.dispose();

  const fireboxGlow = makeMesh('loco_firebox_glow', makeRoundedBox(0.056 * S, 0.038 * S, 0.014 * S, 0.005 * S, 1, 2.4), matGlow, false);
  fireboxGlow.position.set(0, L.chassisTopY + 0.062 * S, L.zCabFront - 0.066 * S);
  animGroup.add(fireboxGlow);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-0.048 * S, L.chassisTopY + 0.10 * S, L.zCabFront - 0.058 * S], {
    role: 'throttle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  makeStrutBetween('loco_throttle_shaft', [0, 0, 0], [0, 0.075 * S, -0.025 * S], 0.0065 * S, matBrass, { parent: leverPivot });
  const leverKnob = makeMesh('loco_throttle_knob', new THREE.SphereGeometry(0.014 * S, 10, 8), matTrim);
  leverKnob.position.set(0, 0.078 * S, -0.026 * S);
  leverPivot.add(leverKnob);

  // Hinged Vaulted Cab Roof (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cabTopY, L.zCabRear], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const roofW = L.cabW + 0.052 * S;
  const roofD = L.cabD + 0.064 * S;
  const roofBaseH = 0.028 * S;
  const roofArchH = 0.048 * S;
  const roofGeo = makeVaultedChestBox(roofW, roofW * 1.02, roofBaseH, roofD, roofD * 1.02, roofArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const roofMesh = markNamedPart(makeMesh('loco_cab_roof', roofGeo, matTrim));
  roofMesh.position.set(0, roofBaseH * 0.5, L.cabD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const roofFinial = makeMesh('loco_roof_ridge', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, roofD * 0.86, 0.006 * S, 1, 2.4)), matBrass);
  roofFinial.position.set(0, roofBaseH + roofArchH + 0.004 * S, L.cabD * 0.5);
  lidOffset.add(roofFinial);

  // 4. Rolling Wooden Wheels, Axles & Side Coupling Rods
  const buildWheelGeo = (rWheel) => makeLatheProfile([
    [0, -L.wheelThick * 0.5], [rWheel * 0.92, -L.wheelThick * 0.5],
    [rWheel, -L.wheelThick * 0.36], [rWheel, L.wheelThick * 0.36],
    [rWheel * 0.92, L.wheelThick * 0.5], [rWheel * 0.62, L.wheelThick * 0.5],
    [rWheel * 0.56, L.wheelThick * 0.34], [rWheel * 0.30, L.wheelThick * 0.34],
    [rWheel * 0.24, L.wheelThick * 0.54], [0, L.wheelThick * 0.54]
  ], 22);
  const wheelRearGeo = buildWheelGeo(L.rWheelRear);
  const wheelFrontGeo = buildWheelGeo(L.rWheelFront);
  const hubCapGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);

  const locoWheels = [
    ['wheel_rl_pivot', 1, L.zRearAxle, L.rWheelRear, wheelRearGeo],
    ['wheel_rr_pivot', -1, L.zRearAxle, L.rWheelRear, wheelRearGeo],
    ['wheel_fl_pivot', 1, L.zFrontAxle, L.rWheelFront, wheelFrontGeo],
    ['wheel_fr_pivot', -1, L.zFrontAxle, L.rWheelFront, wheelFrontGeo]
  ];
  for (const [pName, sx, wz, rW, wGeo] of locoWheels) {
    const wPivot = markNamedPart(mountPivotAtLocal(pName, animGroup, [sx * L.wheelX, rW, wz], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const wMesh = makeMesh(`${pName}_disc`, wGeo, matWheelWood);
    wMesh.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    wPivot.add(wMesh);
    const cap = makeMesh(`${pName}_hub`, hubCapGeo, matBrass);
    cap.scale.set(0.55, 1, 1);
    cap.position.set(sx * (L.wheelThick * 0.52), 0, 0);
    wPivot.add(cap);
  }
  wheelRearGeo.dispose();

  // Solid axles bridging left & right wheels through journal blocks
  makeStrutBetween('loco_axle_rear', [-L.wheelX, L.rWheelRear, L.zRearAxle], [L.wheelX, L.rWheelRear, L.zRearAxle], 0.015 * S, matIron, { parent: animGroup });
  makeStrutBetween('loco_axle_front', [-L.wheelX, L.rWheelFront, L.zFrontAxle], [L.wheelX, L.rWheelFront, L.zFrontAxle], 0.014 * S, matIron, { parent: animGroup });

  // Sculpted side tie bars connecting front & rear wheel hubs
  for (const sx of [-1, 1]) {
    const rodX = sx * (L.wheelX + L.wheelThick * 0.54);
    makeStrutBetween(
      `loco_side_rod_${sx > 0 ? 'l' : 'r'}`,
      [rodX, L.rWheelRear - 0.022 * S, L.zRearAxle],
      [rodX, L.rWheelFront - 0.012 * S, L.zFrontAxle],
      0.0085 * S, matBrass, { parent: animGroup }
    );
  }

  // 5. Optional Coupled Wooden Gift Wagon (hasGiftWagon)
  if (hasGiftWagon) {
    makeStrutBetween(
      'wagon_hitch_bar',
      [0, L.chassisBotY + L.chassisH * 0.45, L.zChassisRear + 0.02 * S],
      [0, L.chassisBotY + L.chassisH * 0.45, L.zWagonFront - 0.02 * S],
      0.013 * S, matBrass, { parent: animGroup }
    );
    const hitchPin = makeMesh('wagon_hitch_pin', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 10), matIron);
    hitchPin.position.set(0, L.chassisBotY + L.chassisH * 0.56, L.zChassisRear - L.hitchGap * 0.5);
    animGroup.add(hitchPin);

    const wagonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wagonW, 0.052 * S, L.wagonL, 0.012 * S, 2, smooth));
    const wagonBase = markNamedPart(makeMesh('wagon_chassis', wagonBaseGeo, matWood));
    wagonBase.position.set(0, L.chassisBotY + 0.026 * S, L.zWagonCenter);
    animGroup.add(wagonBase);
    wagonBaseGeo.dispose();

    const wagonBedGeo = makeRecessedPanel(L.wagonW, L.wagonH, L.wagonL, 0.024 * S, L.wagonH * 0.78, 0.009 * S, { upAxis: '+y' });
    const wagonBed = markNamedPart(makeMesh('wagon_cargo_box', wagonBedGeo, matTrim));
    wagonBed.position.set(0, L.chassisBotY + 0.052 * S + L.wagonH * 0.5 - 0.006 * S, L.zWagonCenter);
    animGroup.add(wagonBed);
    wagonBedGeo.dispose();

    const wagonFloorY = L.chassisBotY + 0.052 * S + L.wagonH * 0.22;
    const giftSpecs = [
      ['wagon_gift_1', -0.042 * S, 0.055 * S, 0.095 * S, 0.115 * S, 0.105 * S, matGiftA, 0.05],
      ['wagon_gift_2', 0.048 * S, -0.058 * S, 0.092 * S, 0.098 * S, 0.112 * S, matGiftB, -0.06],
      ['wagon_gift_3', -0.026 * S, -0.072 * S, 0.082 * S, 0.084 * S, 0.086 * S, matPaint, 0.04]
    ];
    for (const [gName, gx, gz, gw, gh, gd, gMat, gYaw] of giftSpecs) {
      const gGeo = bakeConvexEdgeHighlight(makeRoundedBox(gw, gh, gd, 0.010 * S, 1, 2.5));
      const gMesh = makeMesh(gName, gGeo, gMat);
      gMesh.position.set(gx, wagonFloorY + gh * 0.5, L.zWagonCenter + gz);
      gMesh.rotation.y = gYaw;
      animGroup.add(gMesh);
      gGeo.dispose();

      const ribX = makeMesh(`${gName}_ribbon_x`, makeRoundedBox(gw + 0.008 * S, gh + 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.4), matBrass);
      ribX.position.copy(gMesh.position);
      ribX.rotation.y = gYaw;
      animGroup.add(ribX);

      const ribZ = makeMesh(`${gName}_ribbon_z`, makeRoundedBox(0.018 * S, gh + 0.008 * S, gd + 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
      ribZ.position.copy(gMesh.position);
      ribZ.rotation.y = gYaw;
      animGroup.add(ribZ);
    }

    const wagonWheelX = L.wagonW * 0.5 + L.wheelThick * 0.5 + 0.014 * S;
    for (const [wIdx, wz] of [['f', L.zWagonAxleF], ['r', L.zWagonAxleR]]) {
      makeStrutBetween(`wagon_axle_${wIdx}`, [-wagonWheelX, L.rWheelFront, wz], [wagonWheelX, L.rWheelFront, wz], 0.013 * S, matIron, { parent: animGroup });
      for (const sx of [-1, 1]) {
        const wpName = `wagon_wheel_${wIdx}${sx > 0 ? 'l' : 'r'}_pivot`;
        const wPivot = mountPivotAtLocal(wpName, animGroup, [sx * wagonWheelX, L.rWheelFront, wz], {
          role: 'wheel_roll',
          kind: 'rigid_pivot',
          order: 'XYZ',
          axes: ['x'],
          limitsDeg: { x: [-360, 360] }
        });
        const wMesh = makeMesh(`${wpName}_disc`, wheelFrontGeo, matWheelWood);
        wMesh.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
        wPivot.add(wMesh);
        const cap = makeMesh(`${wpName}_hub`, hubCapGeo, matBrass);
        cap.scale.set(0.55, 1, 1);
        cap.position.set(sx * (L.wheelThick * 0.52), 0, 0);
        wPivot.add(cap);
      }
    }
  }

  wheelFrontGeo.dispose();
  hubCapGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chassisTopY + 0.03 * S, L.zCabCenter], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, roofBaseH + roofArchH + 0.014 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.funnelTopY, L.zFunnel], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_toy_train_body',
    type: 'box',
    parentNode: animGroup,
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