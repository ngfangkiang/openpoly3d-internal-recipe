// Asset: folding_walk_frame | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic folding medical walk frame with hinged side frames, release paddle, optional front wheels & carry caddy.
export const meta = {
  id: 'folding_walk_frame',
  name: 'Folding Walk Frame',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'foldable_frame', 'assistive_mobility', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'walker', 'walk_frame', 'mobility', 'rehab', 'ergonomic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of front crossbar or caddy rim for small medical accessories',
    interior_socket: 'Inside front carry caddy cavity for bottles, pouches, or pill cases'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_silver',
      options: ['clinical_silver', 'rehab_cobalt', 'warm_champagne']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.74,
      max: 0.96,
      step: 0.02
    },
    hasFrontWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFrontBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Rollator Walker',
      values: { colorway: 'clinical_silver', accentColor: '', frameHeight: 0.84, hasFrontWheels: true, hasFrontBasket: true, foldAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Standard 4-Point Frame',
      values: { colorway: 'clinical_silver', accentColor: '', frameHeight: 0.74, hasFrontWheels: false, hasFrontBasket: false, foldAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Rehab Folded Walker',
      values: { colorway: 'rehab_cobalt', accentColor: '', frameHeight: 0.96, hasFrontWheels: true, hasFrontBasket: true, foldAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ward Beacon Walker',
      values: { colorway: 'rehab_cobalt', accentColor: '#00E5FF', frameHeight: 0.86, hasFrontWheels: true, hasFrontBasket: false, foldAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Champagne Caddy Walker',
      values: { colorway: 'warm_champagne', accentColor: '#FF9E2C', frameHeight: 0.82, hasFrontWheels: false, hasFrontBasket: true, foldAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'hospital_iv_stand',
    'clinical_wheelchair',
    'medical_supply_cart',
    'adjustable_hospital_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_silver', 'rehab_cobalt', 'warm_champagne'], 'clinical_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 0.74, 0.96, 0.84);
  const hasFrontWheels = options.hasFrontWheels !== undefined ? Boolean(options.hasFrontWheels) : true;
  const hasFrontBasket = options.hasFrontBasket !== undefined ? Boolean(options.hasFrontBasket) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasFrontWheels, hasFrontBasket, foldAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_silver: { tube: '#C4CFD9', polymer: '#EEF3F7', grip: '#343B44', hardware: '#9AA7B4', basket: '#3B6E8C', glow: '#00E5FF' },
    rehab_cobalt:    { tube: '#2E62A8', polymer: '#E8EFF6', grip: '#2B313A', hardware: '#B8C4D0', basket: '#26496E', glow: '#00E5FF' },
    warm_champagne:  { tube: '#C8B294', polymer: '#F4EFE6', grip: '#4A3F35', hardware: '#B8A894', basket: '#6E5A47', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_silver;
  const glowHex = resolveHex(accentColor, pal.glow);
  const gripHex = resolveHex(accentColor, pal.grip);

  const S = 1.0;
  const handleY = frameHeight * S;
  const frontW = 0.52 * S;
  const frontHalfW = frontW * 0.5;
  const sideD = 0.42 * S;
  const frontZ = sideD * 0.5;
  const upperBarY = handleY - 0.095 * S;
  const lowerBarY = handleY - 0.34 * S;
  const telescopeY = 0.28 * S;
  const rTube = 0.0145 * S;
  const rInnerTube = 0.0115 * S;
  const rGrip = 0.0225 * S;
  const rFerrule = 0.024 * S;
  const ferruleH = 0.052 * S;
  const rWheel = 0.056 * S;
  const wheelW = 0.028 * S;
  const maxFoldRad = 0.52;
  const foldRad = foldAmount * maxFoldRad;

  const L = strictLayout({
    S, handleY, frontW, frontHalfW, sideD, frontZ, upperBarY, lowerBarY,
    telescopeY, rTube, rInnerTube, rGrip, rFerrule, ferruleH, rWheel, wheelW,
    maxFoldRad, foldRad,
    basketW: 0.34 * S, basketH: 0.19 * S, basketD: 0.15 * S
  });

  const matTube = makeMat('mat_walker_tube', 'primary_surface', {
    color: pal.tube, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_walker_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPolymer = makeMat('mat_walker_polymer', 'secondary_trim', {
    color: pal.polymer, roughness: 0.44, metalness: 0.04
  });
  const matGrip = makeMat('mat_walker_grip', 'secondary_trim', {
    color: gripHex, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBasket = makeMat('mat_walker_basket', 'cloth_accent', {
    color: pal.basket, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_walker_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    const grHex = rHex(applied.accentColor, p.grip);
    if (matByName.mat_walker_tube) matByName.mat_walker_tube.color.set(p.tube);
    if (matByName.mat_walker_hardware) matByName.mat_walker_hardware.color.set(p.hardware);
    if (matByName.mat_walker_polymer) matByName.mat_walker_polymer.color.set(p.polymer);
    if (matByName.mat_walker_grip) matByName.mat_walker_grip.color.set(grHex);
    if (matByName.mat_walker_basket) matByName.mat_walker_basket.color.set(p.basket);
    if (matByName.mat_walker_glow) {
      matByName.mat_walker_glow.color.set(gHex);
      setDayEmissive(matByName.mat_walker_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_walker_glow, gHex, 1.35);
    }
  });

  const upperBarGeo = makeTaperedTube(
    [[-L.frontHalfW, L.upperBarY, L.frontZ], [0, L.upperBarY, L.frontZ + 0.012 * S], [L.frontHalfW, L.upperBarY, L.frontZ]],
    L.rTube, 14, 10
  );
  const upperBar = markNamedPart(makeMesh('walker_front_bar_upper', upperBarGeo, matTube));
  animGroup.add(upperBar);
  upperBarGeo.dispose();

  const lowerBarGeo = makeTaperedTube(
    [[-L.frontHalfW, L.lowerBarY, L.frontZ], [0, L.lowerBarY, L.frontZ + 0.008 * S], [L.frontHalfW, L.lowerBarY, L.frontZ]],
    L.rTube * 0.92, 12, 10
  );
  const lowerBar = markNamedPart(makeMesh('walker_front_bar_lower', lowerBarGeo, matTube));
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  const centerSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.042 * S, 0.010 * S, 2, roleProfile.smoothness));
  const upperSleeve = markNamedPart(makeMesh('walker_release_housing', centerSleeveGeo, matPolymer));
  upperSleeve.position.set(0, L.upperBarY, L.frontZ + 0.012 * S);
  const lowerSleeve = makeMesh('walker_lower_gusset', centerSleeveGeo, matPolymer);
  lowerSleeve.position.set(0, L.lowerBarY, L.frontZ + 0.008 * S);
  animGroup.add(upperSleeve, lowerSleeve);
  centerSleeveGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const badgePlate = makeMesh('walker_spec_badge_plate', badgePlateGeo, matPolymer);
  mountOnBounds(badgePlate, lowerSleeve, '+z', 0.002 * S, [0, 0, 0], animGroup);
  badgePlateGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_walker_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E62A8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2E62A8';
    ctx2d.fillRect(14, 18, 34, h - 36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(27, 26, 8, h - 52);
    ctx2d.fillRect(19, h * 0.5 - 4, 24, 8);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MED-WALK', 58, 52, w - 72);
    ctx2d.fillStyle = '#475569';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX 135 KG', 58, 86, w - 72);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('walker_spec_badge_decal', badgePlate, matBadgeDecal, [0.086 * S, 0.030 * S], {
    face: '+z', surfaceOffset: 0.0025 * S, parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.upperBarY + 0.016 * S, L.frontZ + 0.012 * S], {
    role: 'release_paddle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 0] },
    defaultOpenRatio: foldAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_release_offset', { rot: [-foldAmount * 0.58, 0, 0] });
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.048 * S, 0.007 * S, 2, 2.4));
  const paddleMesh = markNamedPart(makeMesh('walker_release_paddle', paddleGeo, matGrip));
  paddleMesh.position.set(0, 0.010 * S, -0.008 * S);
  const paddleLed = makeMesh('walker_release_indicator', makeRoundedBox(0.046 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6), matGlow, false);
  paddleLed.position.set(0, 0.020 * S, 0.008 * S);
  leverOff.add(paddleMesh, paddleLed);
  paddleGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.046 * S, 0.010 * S, 2, roleProfile.smoothness));
  const pinGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.062 * S, 8);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const kx = sgn * L.frontHalfW;
    for (const [tier, ky] of [['up', L.upperBarY], ['low', L.lowerBarY]]) {
      const kn = makeMesh(`walker_hinge_knuckle_${tag}_${tier}`, knuckleGeo, matPolymer);
      kn.position.set(kx, ky, L.frontZ);
      const pin = makeMesh(`walker_hinge_pin_${tag}_${tier}`, pinGeo, matHardware);
      pin.position.set(kx, ky, L.frontZ);
      animGroup.add(kn, pin);
    }
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  if (hasFrontBasket) {
    const caddyY = L.lowerBarY + (L.upperBarY - L.lowerBarY) * 0.52;
    const caddyZ = L.frontZ + L.basketD * 0.5 + 0.028 * S;
    const caddyGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.018 * S, L.basketH * 0.80, 0.010 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('walker_front_caddy', caddyGeo, matBasket));
    caddyMesh.position.set(0, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basketW + 0.012 * S, 0.018 * S, L.basketD + 0.012 * S, 0.006 * S, 1, 2.5));
    const rimMesh = makeMesh('walker_caddy_trim_base', rimGeo, matPolymer);
    rimMesh.position.set(0, caddyY - L.basketH * 0.5 + 0.006 * S, caddyZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    for (const sgn of [-1, 1]) {
      const cx = sgn * (L.basketW * 0.34);
      makeStrutBetween(`walker_caddy_clip_up_${sgn > 0 ? 'l' : 'r'}`, [cx, L.upperBarY, L.frontZ + 0.006 * S], [cx, caddyY + L.basketH * 0.36, caddyZ - L.basketD * 0.42], 0.009 * S, matPolymer, { parent: animGroup, embed: 0.012 * S });
      makeStrutBetween(`walker_caddy_clip_low_${sgn > 0 ? 'l' : 'r'}`, [cx, L.lowerBarY, L.frontZ + 0.004 * S], [cx, caddyY - L.basketH * 0.30, caddyZ - L.basketD * 0.42], 0.008 * S, matPolymer, { parent: animGroup, embed: 0.012 * S });
    }

    const bottleGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.032 * S, 0.015 * S], [0.032 * S, 0.135 * S],
      [0.022 * S, 0.155 * S], [0.016 * S, 0.165 * S], [0.016 * S, 0.195 * S], [0, 0.195 * S]
    ], 12);
    const bottleMesh = makeMesh('walker_caddy_bottle', bottleGeo, matPolymer);
    bottleMesh.position.set(L.basketW * 0.24, caddyY - L.basketH * 0.30, caddyZ);
    const capGeo = makeLatheProfile([[0, 0], [0.019 * S, 0], [0.019 * S, 0.024 * S], [0, 0.024 * S]], 10);
    const capMesh = makeMesh('walker_caddy_bottle_cap', capGeo, matGlow, false);
    capMesh.position.set(L.basketW * 0.24, caddyY - L.basketH * 0.30 + 0.188 * S, caddyZ);
    animGroup.add(bottleMesh, capMesh);
    bottleGeo.dispose();
    capGeo.dispose();
  }

  const sideArchPts = [
    [0, L.telescopeY, 0],
    [0, L.handleY - 0.065 * S, 0],
    [0, L.handleY - 0.014 * S, -0.022 * S],
    [0, L.handleY, -0.070 * S],
    [0, L.handleY, -L.sideD + 0.070 * S],
    [0, L.handleY - 0.014 * S, -L.sideD + 0.022 * S],
    [0, L.handleY - 0.065 * S, -L.sideD],
    [0, L.telescopeY, -L.sideD]
  ];
  const sideArchGeo = makeTaperedTube(sideArchPts, L.rTube, 22, 10);

  const gripLen = L.sideD * 0.56;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rGrip * 1.12, -gripLen * 0.5],
    [L.rGrip * 1.12, -gripLen * 0.44],
    [L.rGrip * 0.96, -gripLen * 0.38],
    [L.rGrip * 1.04, -gripLen * 0.14],
    [L.rGrip * 1.06, 0],
    [L.rGrip * 1.04, gripLen * 0.14],
    [L.rGrip * 0.96, gripLen * 0.38],
    [L.rGrip * 1.12, gripLen * 0.44],
    [L.rGrip * 1.12, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 12);

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.38, 0], [L.rTube * 1.44, 0.014 * S],
    [L.rTube * 1.44, 0.042 * S], [L.rTube * 1.25, 0.052 * S], [0, 0.052 * S]
  ], 10);

  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rFerrule, 0], [L.rFerrule * 0.96, 0.012 * S],
    [L.rFerrule * 0.78, 0.024 * S], [L.rInnerTube * 1.35, L.ferruleH], [0, L.ferruleH]
  ], 12);

  const rearLegLen = L.telescopeY - L.ferruleH + 0.020 * S;
  const rearLowerLegGeo = makeLatheProfile([
    [0, 0], [L.rInnerTube, 0], [L.rInnerTube, rearLegLen], [0, rearLegLen]
  ], 10);

  const frontLegBotY = hasFrontWheels ? L.rWheel + 0.036 * S : L.ferruleH;
  const frontLegLen = L.telescopeY - frontLegBotY + 0.022 * S;
  const frontLowerLegGeo = makeLatheProfile([
    [0, 0], [L.rInnerTube, 0], [L.rInnerTube, frontLegLen], [0, frontLegLen]
  ], 10);

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.84, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32], [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.84, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54], [L.rWheel * 0.52, -L.wheelW * 0.54],
    [L.rWheel * 0.56, 0], [L.rWheel * 0.52, L.wheelW * 0.54], [0, L.wheelW * 0.54]
  ], 12);
  const forkCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.024 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  const forkBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.rWheel * 1.15, 0.024 * S, 0.003 * S, 1, 2.6));
  const detentBtnGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [0, 32] : [-32, 0];
    const sidePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.frontHalfW, 0, L.frontZ], {
      role: 'folding_side_frame',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: foldAmount
    }));
    const sideOff = makeOffsetGroup(sidePivot, `side_${tag}_fold_offset`, {
      rot: [0, sgn * L.foldRad, 0]
    });

    const archMesh = markNamedPart(makeMesh(`walker_side_arch_${tag}`, sideArchGeo, matTube));
    sideOff.add(archMesh);

    const gripMesh = markNamedPart(makeMesh(`walker_handgrip_${tag}`, gripGeo, matGrip));
    gripMesh.rotation.x = Math.PI * 0.5;
    gripMesh.position.set(0, L.handleY, -L.sideD * 0.5);
    sideOff.add(gripMesh);

    makeStrutBetween(
      `walker_side_brace_${tag}`,
      [0, L.lowerBarY, 0],
      [0, L.lowerBarY, -L.sideD],
      L.rTube * 0.82,
      matTube,
      { parent: sideOff, embed: 0.010 * S }
    );
    makeStrutBetween(
      `walker_gusset_brace_${tag}`,
      [0, L.upperBarY - 0.05 * S, 0],
      [0, L.handleY - 0.005 * S, -0.105 * S],
      L.rTube * 0.65,
      matHardware,
      { parent: sideOff, embed: 0.012 * S }
    );

    const reflector = makeMesh(`walker_rear_beacon_${tag}`, reflectorGeo, matGlow, false);
    reflector.position.set(0, L.lowerBarY + 0.08 * S, -L.sideD - L.rTube * 0.85);
    sideOff.add(reflector);

    const collarF = makeMesh(`walker_collar_f_${tag}`, collarGeo, matPolymer);
    collarF.position.set(0, L.telescopeY - 0.012 * S, 0);
    const collarB = makeMesh(`walker_collar_b_${tag}`, collarGeo, matPolymer);
    collarB.position.set(0, L.telescopeY - 0.012 * S, -L.sideD);
    sideOff.add(collarF, collarB);

    const legF = markNamedPart(makeMesh(`walker_lower_leg_f_${tag}`, frontLowerLegGeo, matHardware));
    legF.position.set(0, frontLegBotY - 0.008 * S, 0);
    const legB = markNamedPart(makeMesh(`walker_lower_leg_b_${tag}`, rearLowerLegGeo, matHardware));
    legB.position.set(0, L.ferruleH - 0.008 * S, -L.sideD);
    sideOff.add(legF, legB);

    for (const [di, dy] of [[1, 0.14], [2, 0.19], [3, 0.24]]) {
      const btnF = makeMesh(`walker_detent_f_${tag}_${di}`, detentBtnGeo, matPolymer, false);
      btnF.position.set(sgn * (L.rInnerTube + 0.002 * S), dy * S, 0);
      const btnB = makeMesh(`walker_detent_b_${tag}_${di}`, detentBtnGeo, matPolymer, false);
      btnB.position.set(sgn * (L.rInnerTube + 0.002 * S), dy * S, -L.sideD);
      sideOff.add(btnF, btnB);
    }

    const rearFerrule = markNamedPart(makeMesh(`walker_ferrule_b_${tag}`, ferruleGeo, matGrip));
    rearFerrule.position.set(0, 0, -L.sideD);
    sideOff.add(rearFerrule);

    if (hasFrontWheels) {
      const crown = makeMesh(`walker_wheel_crown_${tag}`, forkCrownGeo, matPolymer);
      crown.position.set(0, L.rWheel + 0.036 * S, 0);
      sideOff.add(crown);
      for (const fx of [-1, 1]) {
        const blade = makeMesh(`walker_wheel_fork_${tag}_${fx > 0 ? 'l' : 'r'}`, forkBladeGeo, matHardware);
        blade.position.set(fx * (L.wheelW * 0.5 + 0.008 * S), L.rWheel + 0.008 * S, 0);
        sideOff.add(blade);
      }
      const tire = markNamedPart(makeMesh(`walker_front_wheel_${tag}`, tireGeo, matGrip));
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(0, L.rWheel, 0);
      const hub = makeMesh(`walker_front_hub_${tag}`, hubGeo, matPolymer);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(0, L.rWheel, 0);
      sideOff.add(tire, hub);
    } else {
      const frontFerrule = markNamedPart(makeMesh(`walker_ferrule_f_${tag}`, ferruleGeo, matGrip));
      frontFerrule.position.set(0, 0, 0);
      sideOff.add(frontFerrule);
    }
  }

  sideArchGeo.dispose();
  gripGeo.dispose();
  collarGeo.dispose();
  ferruleGeo.dispose();
  rearLowerLegGeo.dispose();
  frontLowerLegGeo.dispose();
  tireGeo.dispose();
  hubGeo.dispose();
  forkCrownGeo.dispose();
  forkBladeGeo.dispose();
  detentBtnGeo.dispose();
  reflectorGeo.dispose();

  addSocket('tabletop_center', animGroup, [0, L.upperBarY + 0.032 * S, L.frontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'interior_socket',
    animGroup,
    [0, hasFrontBasket ? L.lowerBarY + (L.upperBarY - L.lowerBarY) * 0.52 - L.basketH * 0.25 : L.lowerBarY + 0.04 * S, hasFrontBasket ? L.frontZ + L.basketD * 0.5 + 0.028 * S : L.frontZ],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_walk_frame_main',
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