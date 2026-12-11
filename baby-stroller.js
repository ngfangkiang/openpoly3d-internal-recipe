// Asset: baby_stroller | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ergonomic baby stroller with articulated folding sun canopy, 4 spoked rolling wheels,
// hollow quilted bassinet seat, under-seat basket, suspension forks, stitched leatherette handlebar & parent organizer.

export const meta = {
  id: 'baby_stroller',
  name: 'Baby Stroller',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_nursery', 'foldable_canopy', 'push_mobility', 'customizable_colorway'],
  sceneTags: ['stroller', 'baby', 'nursery', 'interior', 'pram', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Cushioned bassinet seat center for a baby plush, blanket, or small prop',
    interior_socket: 'Under-seat storage basket cavity for diaper bags or small pickups',
    top_stack: 'Top crown of the sun canopy for attaching small decorative props',
    cup_slot: 'Side-mounted parent cup holder on the right handlebar upright'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sage_linen',
      options: ['sage_linen', 'midnight_velvet', 'blush_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strollerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.46,
      max: 0.62,
      step: 0.04
    },
    hasParentOrganizer: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    canopyFold: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Sage Linen Stroller',
      values: { colorway: 'sage_linen', accentColor: '', strollerWidth: 0.54, hasParentOrganizer: true, canopyFold: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Pram',
      values: { colorway: 'blush_cream', accentColor: '', strollerWidth: 0.46, hasParentOrganizer: false, canopyFold: 0.8, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Midnight Cruiser',
      values: { colorway: 'midnight_velvet', accentColor: '', strollerWidth: 0.62, hasParentOrganizer: true, canopyFold: 0.2, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Safety Walk',
      values: { colorway: 'midnight_velvet', accentColor: '#FF9E2C', strollerWidth: 0.54, hasParentOrganizer: true, canopyFold: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Canopy Blush Pram',
      values: { colorway: 'blush_cream', accentColor: '#00E5FF', strollerWidth: 0.58, hasParentOrganizer: false, canopyFold: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'nursery_wooden_crib',
    'baby_high_chair',
    'nursery_diaper_bag',
    'plush_teddy_bear'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sage_linen', 'midnight_velvet', 'blush_cream'], 'sage_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strollerWidth = clamp(options.strollerWidth, 0.46, 0.62, 0.54);
  const hasParentOrganizer = options.hasParentOrganizer !== undefined ? Boolean(options.hasParentOrganizer) : true;
  const canopyFold = clamp(options.canopyFold, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, strollerWidth, hasParentOrganizer, canopyFold, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sage_linen:      { fabric: '#6F8F7B', lining: '#F4EDE1', leather: '#8C5835', frame: '#C8CFD6', trim: '#D4A24C', rubber: '#2C3138', glow: '#FF9E2C' },
    midnight_velvet: { fabric: '#2E3B55', lining: '#E8EDF5', leather: '#523422', frame: '#3C434E', trim: '#D8B26A', rubber: '#22262C', glow: '#00E5FF' },
    blush_cream:     { fabric: '#D89A9E', lining: '#FFF6EC', leather: '#A67252', frame: '#E0D6CC', trim: '#E0B46C', rubber: '#383C44', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sage_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rWheelF = 0.082 * S;
  const rWheelR = 0.112 * S;
  const frameW = strollerWidth * S;
  const trackHalfF = frameW * 0.47;
  const trackHalfR = frameW * 0.52;
  const frontAxleZ = 0.30 * S;
  const rearAxleZ = -0.28 * S;
  const tubW = frameW * 0.82;
  const tubH = 0.21 * S;
  const tubD = 0.60 * S;
  const tubBaseY = 0.43 * S;
  const tubCenterZ = 0.02 * S;
  const seatTopY = tubBaseY + 0.055 * S;
  const canopyHingeY = tubBaseY + tubH - 0.008 * S;
  const canopyHingeZ = tubCenterZ - tubD * 0.24;
  const canopyW = tubW + 0.016 * S;
  const canopyD = tubD * 0.62;
  const canopyH = 0.095 * S;
  const canopyArchH = 0.21 * S;
  const handleY = 0.96 * S;
  const handleZ = -0.50 * S;
  const basketY = 0.22 * S;
  const basketW = frameW * 0.72;
  const basketH = 0.12 * S;
  const basketD = 0.40 * S;

  const L = strictLayout({
    S, rWheelF, rWheelR, frameW, trackHalfF, trackHalfR,
    frontAxleZ, rearAxleZ, tubW, tubH, tubD, tubBaseY, tubCenterZ, seatTopY,
    canopyHingeY, canopyHingeZ, canopyW, canopyD, canopyH, canopyArchH,
    handleY, handleZ, basketY, basketW, basketH, basketD,
    smooth: roleProfile.smoothness || 2.4
  });

  const matFabric = makeMat('mat_stroller_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.85, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLining = makeMat('mat_stroller_lining', 'primary_surface', {
    color: pal.lining, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_stroller_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matFrame = makeMat('mat_stroller_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_stroller_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_stroller_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBrake = makeMat('mat_stroller_brake', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.46, metalness: 0.05
  });
  const matGlass = makeMat('mat_stroller_window', 'glass_clear', {
    color: '#A8DDF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_stroller_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sage_linen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stroller_fabric) matByName.mat_stroller_fabric.color.set(p.fabric);
    if (matByName.mat_stroller_lining) matByName.mat_stroller_lining.color.set(p.lining);
    if (matByName.mat_stroller_leather) matByName.mat_stroller_leather.color.set(p.leather);
    if (matByName.mat_stroller_frame) matByName.mat_stroller_frame.color.set(p.frame);
    if (matByName.mat_stroller_trim) matByName.mat_stroller_trim.color.set(p.trim);
    if (matByName.mat_stroller_rubber) matByName.mat_stroller_rubber.color.set(p.rubber);
    if (matByName.mat_stroller_led) {
      matByName.mat_stroller_led.color.set(gHex);
      setDayEmissive(matByName.mat_stroller_led, gHex, 0.12);
      setNightEmissive(matByName.mat_stroller_led, gHex, 1.45);
    }
  });

  const buildSpokedWheel = (pivotName, pos, rOuter, tireW) => {
    const wPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, pos, {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const rRim = rOuter * 0.66;
    const halfW = tireW * 0.5;
    const tireGeo = makeLatheProfile([
      [0, -halfW * 0.72], [rRim * 0.96, -halfW * 0.72], [rOuter * 0.96, -halfW],
      [rOuter, -halfW * 0.55], [rOuter, halfW * 0.55], [rOuter * 0.96, halfW],
      [rRim * 0.96, halfW * 0.72], [0, halfW * 0.72]
    ], 18);
    const tireMesh = makeMesh(`${pivotName}_tire`, tireGeo, matRubber);
    tireMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(tireMesh);
    tireGeo.dispose();

    const rimGeo = makeLatheProfile([
      [0, -halfW * 0.82], [rRim, -halfW * 0.82], [rRim, halfW * 0.82], [0, halfW * 0.82]
    ], 16);
    const rimMesh = makeMesh(`${pivotName}_rim`, rimGeo, matFrame);
    rimMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -halfW * 1.05], [rOuter * 0.24, -halfW * 1.05], [rOuter * 0.22, halfW * 1.05], [0, halfW * 1.05]
    ], 12);
    const hubMesh = makeMesh(`${pivotName}_hub`, hubGeo, matTrim);
    hubMesh.rotation.z = Math.PI * 0.5;
    wPivot.add(hubMesh);
    hubGeo.dispose();

    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      makeStrutBetween(
        `${pivotName}_spoke_${i}`,
        [0, Math.cos(a) * rOuter * 0.16, Math.sin(a) * rOuter * 0.16],
        [0, Math.cos(a) * rRim * 0.94, Math.sin(a) * rRim * 0.94],
        0.006 * S, matTrim, { parent: wPivot, embed: 0.006 * S, radialSeg: 6 }
      );
    }
    return wPivot;
  };

  buildSpokedWheel('wheel_fl_pivot', [L.trackHalfF, L.rWheelF, L.frontAxleZ], L.rWheelF, 0.038 * S);
  buildSpokedWheel('wheel_fr_pivot', [-L.trackHalfF, L.rWheelF, L.frontAxleZ], L.rWheelF, 0.038 * S);
  buildSpokedWheel('wheel_rl_pivot', [L.trackHalfR, L.rWheelR, L.rearAxleZ], L.rWheelR, 0.046 * S);
  buildSpokedWheel('wheel_rr_pivot', [-L.trackHalfR, L.rWheelR, L.rearAxleZ], L.rWheelR, 0.046 * S);

  const rearAxle = markNamedPart(makeStrutBetween(
    'stroller_rear_axle',
    [-L.trackHalfR, L.rWheelR, L.rearAxleZ],
    [L.trackHalfR, L.rWheelR, L.rearAxleZ],
    0.013 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
  ));
  void rearAxle;

  const brakePedal = markNamedPart(makeMesh(
    'stroller_brake_pedal',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.024 * S, 0.056 * S, 0.008 * S, 2, 2.5)),
    matBrake
  ));
  brakePedal.position.set(L.trackHalfR * 0.42, L.rWheelR + 0.014 * S, L.rearAxleZ - 0.026 * S);
  brakePedal.rotation.x = 0.25;
  animGroup.add(brakePedal);

  const rearLed = makeMesh(
    'stroller_rear_led_bar',
    makeRoundedBox(L.frameW * 0.34, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6),
    matGlow, false
  );
  rearLed.position.set(-L.trackHalfR * 0.22, L.rWheelR + 0.008 * S, L.rearAxleZ - 0.014 * S);
  animGroup.add(rearLed);

  const frontCrossbar = makeStrutBetween(
    'stroller_front_crossbar',
    [-L.trackHalfF, L.rWheelF + 0.105 * S, L.frontAxleZ - 0.02 * S],
    [L.trackHalfF, L.rWheelF + 0.105 * S, L.frontAxleZ - 0.02 * S],
    0.012 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 10 }
  );
  void frontCrossbar;

  const frontLed = makeMesh(
    'stroller_front_led_bar',
    makeRoundedBox(L.frameW * 0.32, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6),
    matGlow, false
  );
  frontLed.position.set(0, L.rWheelF + 0.105 * S, L.frontAxleZ - 0.005 * S);
  animGroup.add(frontLed);

  const hubGeo = makeLatheProfile([[0, -0.022 * S], [0.036 * S, -0.022 * S], [0.038 * S, 0], [0.036 * S, 0.022 * S], [0, 0.022 * S]], 14);
  const shockGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.016 * S], [0.015 * S, 0.024 * S],
    [0.022 * S, 0.036 * S], [0.015 * S, 0.048 * S], [0.022 * S, 0.060 * S],
    [0.015 * S, 0.072 * S], [0.022 * S, 0.088 * S], [0, 0.088 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const fx = sgn * L.trackHalfF;
    const rx = sgn * L.trackHalfR;
    const midX = sgn * (L.frameW * 0.47);
    const hubPos = [midX, 0.50 * S, -0.04 * S];
    const forkTopF = [fx, L.rWheelF + 0.11 * S, L.frontAxleZ - 0.02 * S];
    const rearKnee = [rx, L.rWheelR + 0.13 * S, L.rearAxleZ + 0.02 * S];
    const handleShoulder = [midX, L.handleY - 0.03 * S, L.handleZ + 0.06 * S];

    makeStrutBetween(`stroller_fork_f_${tag}`, [fx, L.rWheelF, L.frontAxleZ], forkTopF, [0.014 * S, 0.012 * S], matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`stroller_arm_f_${tag}`, forkTopF, hubPos, 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween(`stroller_fork_r_${tag}`, [rx, L.rWheelR, L.rearAxleZ], rearKnee, [0.015 * S, 0.013 * S], matFrame, { parent: animGroup, embed: 0.012 * S });
    makeStrutBetween(`stroller_arm_r_${tag}`, rearKnee, hubPos, 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween(`stroller_lower_tie_${tag}`, forkTopF, rearKnee, 0.010 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween(`stroller_handle_upright_${tag}`, hubPos, handleShoulder, 0.013 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    const hub = markNamedPart(makeMesh(`stroller_fold_hub_${tag}`, hubGeo, matTrim));
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(hubPos[0], hubPos[1], hubPos[2]);
    animGroup.add(hub);

    const shock = makeMesh(`stroller_rear_shock_${tag}`, shockGeo, matTrim);
    shock.position.set(rx, L.rWheelR + 0.035 * S, L.rearAxleZ + 0.008 * S);
    shock.rotation.x = 0.14;
    animGroup.add(shock);
  }
  hubGeo.dispose();
  shockGeo.dispose();

  const handlePts = [
    [-L.frameW * 0.47, L.handleY - 0.035 * S, L.handleZ + 0.065 * S],
    [-L.frameW * 0.45, L.handleY, L.handleZ + 0.008 * S],
    [-L.frameW * 0.32, L.handleY + 0.016 * S, L.handleZ],
    [0, L.handleY + 0.020 * S, L.handleZ - 0.006 * S],
    [L.frameW * 0.32, L.handleY + 0.016 * S, L.handleZ],
    [L.frameW * 0.45, L.handleY, L.handleZ + 0.008 * S],
    [L.frameW * 0.47, L.handleY - 0.035 * S, L.handleZ + 0.065 * S]
  ];
  const handleBarGeo = makeTaperedTube(handlePts, 0.014 * S, 24, 10);
  const handleBar = markNamedPart(makeMesh('stroller_handlebar_tube', handleBarGeo, matFrame));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripPts = [
    [-L.frameW * 0.34, L.handleY + 0.015 * S, L.handleZ + 0.001 * S],
    [-L.frameW * 0.18, L.handleY + 0.019 * S, L.handleZ - 0.004 * S],
    [0, L.handleY + 0.020 * S, L.handleZ - 0.006 * S],
    [L.frameW * 0.18, L.handleY + 0.019 * S, L.handleZ - 0.004 * S],
    [L.frameW * 0.34, L.handleY + 0.015 * S, L.handleZ + 0.001 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, 0.020 * S, 18, 12);
  const gripMesh = markNamedPart(makeMesh('stroller_handle_grip', gripGeo, matLeather));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const basketGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.026 * S, L.basketH * 0.78, 0.014 * S, { upAxis: '+y' });
  const basketMesh = markNamedPart(makeMesh('stroller_storage_basket', basketGeo, matFabric));
  basketMesh.position.set(0, L.basketY, 0.0 * S);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const tubGeo = makeRecessedPanel(L.tubW, L.tubH, L.tubD, 0.044 * S, L.tubH * 0.74, 0.024 * S, { upAxis: '+y' });
  const tubMesh = markNamedPart(makeMesh('stroller_bassinet_tub', tubGeo, matFabric));
  tubMesh.position.set(0, L.tubBaseY + L.tubH * 0.5, L.tubCenterZ);
  animGroup.add(tubMesh);
  tubGeo.dispose();

  const tubRimPts = [
    [-L.tubW * 0.46, L.tubBaseY + L.tubH + 0.004 * S, L.tubCenterZ + L.tubD * 0.46],
    [L.tubW * 0.46, L.tubBaseY + L.tubH + 0.004 * S, L.tubCenterZ + L.tubD * 0.46],
    [L.tubW * 0.46, L.tubBaseY + L.tubH + 0.004 * S, L.tubCenterZ - L.tubD * 0.46],
    [-L.tubW * 0.46, L.tubBaseY + L.tubH + 0.004 * S, L.tubCenterZ - L.tubD * 0.46]
  ];
  const tubRimGeo = makeTaperedTube(tubRimPts, 0.016 * S, 28, 8, { closed: true });
  const tubRim = makeMesh('stroller_bassinet_rim', tubRimGeo, matLeather);
  animGroup.add(tubRim);
  tubRimGeo.dispose();

  const seatCushion = markNamedPart(makeMesh(
    'stroller_seat_cushion',
    makeRoundedBox(L.tubW - 0.10 * S, 0.048 * S, L.tubD - 0.12 * S, 0.022 * S, 2, L.smooth),
    matLining
  ));
  seatCushion.position.set(0, L.seatTopY - 0.022 * S, L.tubCenterZ);
  animGroup.add(seatCushion);

  const pillowMesh = makeMesh(
    'stroller_baby_pillow',
    makeRoundedBox(L.tubW * 0.56, 0.052 * S, 0.14 * S, 0.024 * S, 2, 2.2),
    matLining
  );
  pillowMesh.position.set(0, L.seatTopY + 0.026 * S, L.tubCenterZ - L.tubD * 0.25);
  pillowMesh.rotation.x = 0.34;
  animGroup.add(pillowMesh);

  const blanketMesh = makeMesh(
    'stroller_front_apron',
    makeRoundedBox(L.tubW * 0.88, 0.046 * S, L.tubD * 0.42, 0.020 * S, 2, 2.3),
    matFabric
  );
  blanketMesh.position.set(0, L.tubBaseY + L.tubH - 0.012 * S, L.tubCenterZ + L.tubD * 0.26);
  animGroup.add(blanketMesh);

  const bumperPts = [
    [-L.tubW * 0.47, L.tubBaseY + L.tubH + 0.012 * S, L.tubCenterZ + L.tubD * 0.22],
    [-L.tubW * 0.44, L.tubBaseY + L.tubH + 0.095 * S, L.tubCenterZ + L.tubD * 0.38],
    [0, L.tubBaseY + L.tubH + 0.108 * S, L.tubCenterZ + L.tubD * 0.44],
    [L.tubW * 0.44, L.tubBaseY + L.tubH + 0.095 * S, L.tubCenterZ + L.tubD * 0.38],
    [L.tubW * 0.47, L.tubBaseY + L.tubH + 0.012 * S, L.tubCenterZ + L.tubD * 0.22]
  ];
  const bumperGeo = makeTaperedTube(bumperPts, 0.016 * S, 20, 10);
  const bumperMesh = markNamedPart(makeMesh('stroller_bumper_bar', bumperGeo, matLeather));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const footrestMesh = markNamedPart(makeMesh(
    'stroller_footrest_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tubW * 0.72, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.5)),
    matRubber
  ));
  footrestMesh.position.set(0, L.tubBaseY - 0.065 * S, L.tubCenterZ + L.tubD * 0.52);
  footrestMesh.rotation.x = 0.48;
  animGroup.add(footrestMesh);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `stroller_tub_mount_${tag}`,
      [sgn * (L.frameW * 0.47), 0.50 * S, -0.04 * S],
      [sgn * (L.tubW * 0.46), L.tubBaseY + 0.04 * S, L.tubCenterZ - 0.02 * S],
      0.012 * S, matTrim, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `stroller_footrest_stay_${tag}`,
      [sgn * (L.tubW * 0.32), L.tubBaseY + 0.02 * S, L.tubCenterZ + L.tubD * 0.42],
      [sgn * (L.tubW * 0.30), L.tubBaseY - 0.062 * S, L.tubCenterZ + L.tubD * 0.51],
      0.009 * S, matFrame, { parent: animGroup, embed: 0.010 * S }
    );
  }

  const matBadgeDecal = makeCanvasDecal('mat_stroller_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LULLA', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('stroller_front_badge', tubMesh, matBadgeDecal, [0.11 * S, 0.055 * S], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.canopyHingeY, L.canopyHingeZ], {
    role: 'canopy_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: canopyFold
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-canopyFold * 1.15, 0, 0] });

  const canopyGeo = makeVaultedChestBox(L.canopyW, L.canopyW * 0.96, L.canopyH, L.canopyD, L.canopyD * 0.96, L.canopyArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const canopyMesh = markNamedPart(makeMesh('stroller_sun_canopy', canopyGeo, matFabric));
  canopyMesh.position.set(0, L.canopyH * 0.5, L.canopyD * 0.44);
  lidOffset.add(canopyMesh);
  canopyGeo.dispose();

  for (const [rIdx, zOff] of [[1, L.canopyD * 0.18], [2, L.canopyD * 0.88]]) {
    const ribPts = [
      [-L.canopyW * 0.50, 0.01 * S, zOff],
      [-L.canopyW * 0.46, L.canopyH + L.canopyArchH * 0.62, zOff],
      [0, L.canopyH + L.canopyArchH + 0.008 * S, zOff],
      [L.canopyW * 0.46, L.canopyH + L.canopyArchH * 0.62, zOff],
      [L.canopyW * 0.50, 0.01 * S, zOff]
    ];
    const ribGeo = makeTaperedTube(ribPts, 0.011 * S, 18, 8);
    const ribMesh = makeMesh(`stroller_canopy_rib_${rIdx}`, ribGeo, matTrim);
    lidOffset.add(ribMesh);
    ribGeo.dispose();
  }

  const visorGeo = makeRoundedBox(L.canopyW * 0.90, 0.016 * S, 0.072 * S, 0.006 * S, 2, 2.4);
  const visorMesh = makeMesh('stroller_canopy_visor', visorGeo, matLeather);
  visorMesh.position.set(0, L.canopyH + L.canopyArchH * 0.42, L.canopyD * 0.94);
  visorMesh.rotation.x = 0.28;
  lidOffset.add(visorMesh);
  visorGeo.dispose();

  const peekWindow = makeMesh(
    'stroller_canopy_peek_window',
    makeRoundedBox(L.canopyW * 0.42, 0.012 * S, 0.11 * S, 0.005 * S, 1, 2.4),
    matGlass, false
  );
  peekWindow.position.set(0, L.canopyH + L.canopyArchH + 0.006 * S, L.canopyD * 0.42);
  lidOffset.add(peekWindow);

  if (hasParentOrganizer) {
    const orgW = L.frameW * 0.68;
    const orgH = 0.15 * S;
    const orgD = 0.11 * S;
    const orgY = L.handleY - 0.18 * S;
    const orgZ = L.handleZ + 0.14 * S;

    const orgMesh = markNamedPart(makeMesh(
      'stroller_parent_organizer',
      makeRoundedBox(orgW, orgH, orgD, 0.022 * S, 2, 2.3),
      matFabric
    ));
    orgMesh.position.set(0, orgY, orgZ);
    orgMesh.rotation.x = -0.35;
    animGroup.add(orgMesh);

    const orgFlap = makeMesh(
      'stroller_organizer_flap',
      makeRoundedBox(orgW * 0.92, 0.048 * S, 0.022 * S, 0.010 * S, 2, 2.4),
      matLeather
    );
    orgFlap.position.set(0, orgY + 0.036 * S, orgZ - orgD * 0.48);
    orgFlap.rotation.x = -0.35;
    animGroup.add(orgFlap);

    const orgClasp = makeMesh(
      'stroller_organizer_clasp',
      bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.8)),
      matTrim
    );
    orgClasp.position.set(0, orgY + 0.018 * S, orgZ - orgD * 0.56);
    animGroup.add(orgClasp);

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `stroller_org_strap_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (orgW * 0.46), orgY + 0.04 * S, orgZ],
        [sgn * (L.frameW * 0.47), orgY + 0.06 * S, orgZ + 0.03 * S],
        0.009 * S, matLeather, { parent: animGroup, embed: 0.010 * S }
      );
    }

    const cupX = -L.frameW * 0.54;
    const cupY = L.handleY - 0.14 * S;
    const cupZ = L.handleZ + 0.16 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.044 * S, 0.095 * S],
      [0.036 * S, 0.095 * S], [0.031 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const cupHolder = markNamedPart(makeMesh('stroller_cup_holder', cupGeo, matRubber));
    cupHolder.position.set(cupX, cupY - 0.045 * S, cupZ);
    animGroup.add(cupHolder);
    cupGeo.dispose();

    makeStrutBetween(
      'stroller_cup_clamp',
      [-L.frameW * 0.47, cupY, cupZ],
      [cupX + 0.025 * S, cupY, cupZ],
      0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
    );

    const toyColors = [matTrim, matLining, matBrake];
    for (const [idx, ox] of [[-0.08 * S, 0], [0, 1], [0.08 * S, 2]].map((p, i) => [i, p[0]])) {
      const bead = makeMesh(`stroller_toy_charm_${idx + 1}`, new THREE.SphereGeometry(0.022 * S, 10, 8), toyColors[idx]);
      bead.position.set(ox, L.tubBaseY + L.tubH + 0.072 * S, L.tubCenterZ + L.tubD * 0.42);
      animGroup.add(bead);
    }
  }

  addSocket('seat_point', animGroup, [0, L.seatTopY, L.tubCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.basketY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.canopyH + L.canopyArchH + 0.012 * S, L.canopyD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasParentOrganizer) {
    addSocket('cup_slot', animGroup, [-L.frameW * 0.54, L.handleY - 0.14 * S, L.handleZ + 0.16 * S], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, { name: 'col_stroller_chassis', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(lidOffset, { name: 'col_stroller_canopy', type: 'box', parentNode: lidOffset, layer: 'prop' });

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