// Asset: rotary_pizza_wheel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan culinary rotary pizza cutter with spinning beveled steel blade, safety thumb guard & optional wood cradle.
// Rig: handheld_showcase + blade_wheel_pivot (X-axis continuous spin) | Sockets: pickup_center, grip.

export const meta = {
  id: 'rotary_pizza_wheel',
  name: 'Rotary Pizza Wheel',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'kitchen_utensil', 'rotary_cutter', 'customizable_colorway'],
  sceneTags: ['pizza', 'cutter', 'wheel', 'kitchen', 'culinary', 'utensil', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for pickup interaction and inventory display',
    grip: 'Ergonomic handle grip anchor for chef hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'pizzeria_rosso', 'pro_stainless']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.08,
      max: 0.14,
      step: 0.01
    },
    hasBladeGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayStand: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Cutter',
      values: { colorway: 'artisan_walnut', accentColor: '', wheelDiameter: 0.11, hasBladeGuard: true, hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Stainless',
      values: { colorway: 'pro_stainless', accentColor: '', wheelDiameter: 0.08, hasBladeGuard: false, hasDisplayStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pizzeria Rosso',
      values: { colorway: 'pizzeria_rosso', accentColor: '', wheelDiameter: 0.14, hasBladeGuard: true, hasDisplayStand: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Oven-Ready Night Edition',
      values: { colorway: 'pizzeria_rosso', accentColor: '#FF9E2C', wheelDiameter: 0.12, hasBladeGuard: true, hasDisplayStand: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Countertop Guarded Wheel',
      values: { colorway: 'artisan_walnut', accentColor: '#3FB950', wheelDiameter: 0.13, hasBladeGuard: true, hasDisplayStand: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_wood_pizza_peel',
    'brick_oven_margherita_pizza',
    'parmesan_grater_mill',
    'olive_oil_cruet_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'pizzeria_rosso', 'pro_stainless'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.08, 0.14, 0.11);
  const hasBladeGuard = options.hasBladeGuard !== undefined ? Boolean(options.hasBladeGuard) : true;
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, hasBladeGuard, hasDisplayStand, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: { handle: '#8B5A32', handleRough: 0.72, grip: '#2D323A', guard: '#3B424D', brass: '#D4A24C', stand: '#9C6B3F', gem: '#FF9E2C' },
    pizzeria_rosso: { handle: '#C93B4B', handleRough: 0.44, grip: '#262B33', guard: '#B32E3D', brass: '#E2B454', stand: '#8C5B34', gem: '#3FB950' },
    pro_stainless:  { handle: '#4E5866', handleRough: 0.36, grip: '#22262E', guard: '#3A414A', brass: '#B8C4D0', stand: '#525964', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const accentHex = resolveHex(accentColor, pal.gem);

  const rBlade = wheelDiameter * 0.95 * S;
  const bladeThick = 0.011 * S;
  const rHub = rBlade * 0.30;
  const axleHalfW = bladeThick * 0.5 + 0.015 * S;
  const standBaseH = 0.038 * S;
  const standSlotFloorY = 0.020 * S;
  const bladeCenterY = (hasDisplayStand ? standSlotFloorY : 0) + rBlade;
  const bladeCenterZ = 0.115 * S;
  const neckZ = bladeCenterZ - rBlade * 1.18;
  const neckY = bladeCenterY + rBlade * 0.22;
  const handleLen = 0.225 * S;
  const rHandleMax = 0.032 * S;
  const handleAngle = hasDisplayStand
    ? 0.14
    : Math.asin(Math.max(-0.52, Math.min(0.52, (rHandleMax * 0.96 - neckY) / handleLen)));
  const cosH = Math.cos(handleAngle);
  const sinH = Math.sin(handleAngle);
  const pommelZ = neckZ - cosH * handleLen;
  const pommelY = neckY + sinH * handleLen;
  const handleCenterZ = neckZ - cosH * (handleLen * 0.5);
  const handleCenterY = neckY + sinH * (handleLen * 0.5);
  const cradleZ = neckZ - cosH * (handleLen * 0.42);
  const cradleY = neckY + sinH * (handleLen * 0.42) - rHandleMax * 0.90;

  const L = strictLayout({
    S, rBlade, bladeThick, rHub, axleHalfW, standBaseH, standSlotFloorY,
    bladeCenterY, bladeCenterZ, neckZ, neckY, handleLen, rHandleMax,
    handleAngle, cosH, sinH, pommelZ, pommelY, handleCenterZ, handleCenterY,
    cradleZ, cradleY, hasBladeGuard, hasDisplayStand
  });

  const matBlade = makeMat('mat_pizza_blade', 'metal_hardware', {
    color: '#D4DEE8', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
  });
  const matYoke = makeMat('mat_pizza_yoke', 'metal_hardware', {
    color: '#A2AEBC', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pizza_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_pizza_handle', 'wood_natural', {
    color: pal.handle, roughness: pal.handleRough, metalness: 0.03,
    microKind: colorway === 'artisan_walnut' ? 'wood' : 'leather'
  });
  const matGrip = makeMat('mat_pizza_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGuard = makeMat('mat_pizza_guard', 'primary_surface', {
    color: pal.guard, roughness: 0.46, metalness: 0.14
  });
  const matStand = makeMat('mat_pizza_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matAccentGem = makeMat('mat_pizza_accent_gem', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pizza_handle) {
      matByName.mat_pizza_handle.color.set(p.handle);
      setBasePbr(matByName.mat_pizza_handle, { roughness: p.handleRough });
    }
    if (matByName.mat_pizza_grip) matByName.mat_pizza_grip.color.set(p.grip);
    if (matByName.mat_pizza_guard) matByName.mat_pizza_guard.color.set(p.guard);
    if (matByName.mat_pizza_brass) matByName.mat_pizza_brass.color.set(p.brass);
    if (matByName.mat_pizza_stand) matByName.mat_pizza_stand.color.set(p.stand);
    if (matByName.mat_pizza_accent_gem) {
      matByName.mat_pizza_accent_gem.color.set(gHex);
      setDayEmissive(matByName.mat_pizza_accent_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_pizza_accent_gem, gHex, 1.35);
    }
  });

  // 1. Rotary Circular Blade Assembly (Zeroed Rest Pose X-Axis Spinner)
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_wheel_pivot', animGroup, [0, L.bladeCenterY, L.bladeCenterZ], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: roleProfile.idleMotion?.spinRpm || 32, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const halfT = L.bladeThick * 0.5;
  const bladeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfT * 1.45],
    [L.rHub, -halfT * 1.45],
    [L.rHub * 1.12, -halfT * 0.85],
    [L.rBlade * 0.80, -halfT * 0.72],
    [L.rBlade * 0.94, -halfT * 0.28],
    [L.rBlade, 0],
    [L.rBlade * 0.94, halfT * 0.28],
    [L.rBlade * 0.80, halfT * 0.72],
    [L.rHub * 1.12, halfT * 0.85],
    [L.rHub, halfT * 1.45],
    [0, halfT * 1.45]
  ], 28));
  const bladeMesh = markNamedPart(makeMesh('blade_wheel_disc', bladeGeo, matBlade));
  bladeMesh.rotation.z = Math.PI * 0.5;
  bladePivot.add(bladeMesh);
  bladeGeo.dispose();

  const bevelRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rBlade * 0.80, 0.0032 * S, 6, 24));
  for (const sx of [-1, 1]) {
    const bevelRing = makeMesh(`blade_bevel_groove_${sx > 0 ? 'l' : 'r'}`, bevelRingGeo, matYoke);
    bevelRing.rotation.y = Math.PI * 0.5;
    bevelRing.position.set(sx * (halfT * 0.68), 0, 0);
    bladePivot.add(bevelRing);
  }
  bevelRingGeo.dispose();

  const spokeRivGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, L.bladeThick * 1.25, 8);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sr = makeMesh(`blade_spoke_rivet_${i + 1}`, spokeRivGeo, matBrass);
    sr.rotation.z = Math.PI * 0.5;
    sr.position.set(0, Math.cos(a) * L.rBlade * 0.52, Math.sin(a) * L.rBlade * 0.52);
    bladePivot.add(sr);
  }
  spokeRivGeo.dispose();

  const axleBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.axleHalfW - 0.007 * S],
    [L.rHub * 0.56, -L.axleHalfW - 0.007 * S],
    [L.rHub * 0.68, -L.axleHalfW],
    [L.rHub * 0.68, L.axleHalfW],
    [L.rHub * 0.56, L.axleHalfW + 0.007 * S],
    [0, L.axleHalfW + 0.007 * S]
  ], 16));
  const axleBoss = markNamedPart(makeMesh('blade_axle_hub', axleBossGeo, matBrass));
  axleBoss.rotation.z = Math.PI * 0.5;
  bladePivot.add(axleBoss);
  axleBossGeo.dispose();

  // 2. Sculpted Twin Fork Yoke & Bolster Collar
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const yokePts = [
      [sx * 0.012 * S, L.neckY, L.neckZ + 0.008 * S],
      [sx * (L.axleHalfW + 0.006 * S), L.neckY - 0.006 * S, L.neckZ + (L.bladeCenterZ - L.neckZ) * 0.42],
      [sx * (L.axleHalfW + 0.005 * S), L.bladeCenterY + 0.012 * S, L.bladeCenterZ - 0.028 * S],
      [sx * (L.axleHalfW + 0.002 * S), L.bladeCenterY, L.bladeCenterZ]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      yokePts,
      [0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S],
      14, 8, { profile: 'strap', aspect: 0.62, widthHint: [0, 1, 0] }
    ));
    animGroup.add(markNamedPart(makeMesh(`yoke_arm_${sideTag}`, yokeGeo, matYoke)));
    yokeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.015 * S, 0.016 * S, 0.008 * S, 12));
    const cap = makeMesh(`yoke_axle_cap_${sideTag}`, capGeo, matYoke);
    cap.rotation.z = Math.PI * 0.5;
    cap.position.set(sx * (L.axleHalfW + 0.005 * S), L.bladeCenterY, L.bladeCenterZ);
    animGroup.add(cap);
    capGeo.dispose();
  }

  // 3. Ergonomic Handle Assembly (Bolster + Sculpted Palm Body + Grip Ribs + Hanging Loop)
  const handleGroup = new THREE.Group();
  handleGroup.name = 'handle_assembly';
  handleGroup.position.set(0, L.neckY, L.neckZ);
  handleGroup.rotation.x = L.handleAngle;
  animGroup.add(handleGroup);

  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S],
    [0.022 * S, -0.016 * S],
    [0.032 * S, -0.004 * S],
    [0.036 * S, 0.014 * S],
    [0.026 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 18, [1.0, 1.0, 1.12]));
  const bolsterMesh = markNamedPart(makeMesh('neck_bolster', bolsterGeo, matYoke));
  bolsterMesh.rotation.x = -Math.PI * 0.5;
  handleGroup.add(bolsterMesh);
  bolsterGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.018 * S],
    [0.027 * S, 0.018 * S],
    [0.029 * S, 0.030 * S],
    [0.026 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 18, [1.0, 1.0, 1.12]));
  const ferruleMesh = makeMesh('neck_brass_ferrule', ferruleGeo, matBrass);
  ferruleMesh.rotation.x = -Math.PI * 0.5;
  handleGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0.026 * S],
    [0.024 * S, 0.028 * S],
    [0.028 * S, L.handleLen * 0.24],
    [L.rHandleMax, L.handleLen * 0.54],
    [L.rHandleMax * 0.96, L.handleLen * 0.78],
    [0.023 * S, L.handleLen * 0.95],
    [0, L.handleLen * 0.98]
  ], 20, [0.94, 1.0, 1.10]);
  const handleMesh = markNamedPart(makeMesh('handle_body', handleGeo, matHandle));
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleGroup.add(handleMesh);
  handleGeo.dispose();

  const gripSleeveGeo = makeLatheProfile([
    [0.026 * S, L.handleLen * 0.20],
    [0.030 * S, L.handleLen * 0.25],
    [L.rHandleMax + 0.0035 * S, L.handleLen * 0.52],
    [L.rHandleMax + 0.0020 * S, L.handleLen * 0.72],
    [0.028 * S, L.handleLen * 0.76]
  ], 20, [0.95, 1.0, 1.11]);
  const gripSleeve = markNamedPart(makeMesh('handle_grip_sleeve', gripSleeveGeo, matGrip));
  gripSleeve.rotation.x = -Math.PI * 0.5;
  handleGroup.add(gripSleeve);
  gripSleeveGeo.dispose();

  const ribTorusGeo = new THREE.TorusGeometry(L.rHandleMax + 0.003 * S, 0.0038 * S, 8, 18);
  for (const [ri, zFrac] of [[1, 0.34], [2, 0.48], [3, 0.62]]) {
    const rib = makeMesh(`handle_grip_rib_${ri}`, ribTorusGeo, matBrass);
    rib.scale.set(0.95, 1.11, 1.0);
    rib.position.set(0, 0, -L.handleLen * zFrac);
    handleGroup.add(rib);
  }
  ribTorusGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideRiv = makeMesh(`handle_side_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    sideRiv.position.set(sx * (L.rHandleMax * 0.92), 0.004 * S, -L.handleLen * 0.84);
    handleGroup.add(sideRiv);
  }
  rivetGeo.dispose();

  const bolsterGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const bolsterGem = makeMesh('handle_bolster_gem', bolsterGemGeo, matAccentGem, false);
  bolsterGem.position.set(0, 0.034 * S, -0.004 * S);
  handleGroup.add(bolsterGem);
  bolsterGemGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleLen * 0.90],
    [0.025 * S, L.handleLen * 0.90],
    [0.024 * S, L.handleLen * 1.01],
    [0.016 * S, L.handleLen * 1.04],
    [0, L.handleLen * 1.04]
  ], 16, [0.95, 1.0, 1.10]));
  const pommelMesh = markNamedPart(makeMesh('handle_pommel_cap', pommelGeo, matYoke));
  pommelMesh.rotation.x = -Math.PI * 0.5;
  handleGroup.add(pommelMesh);
  pommelGeo.dispose();

  const hangLoopGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.019 * S, 0.0048 * S, 8, 16));
  const hangLoop = markNamedPart(makeMesh('handle_hang_loop', hangLoopGeo, matBrass));
  hangLoop.rotation.x = Math.PI * 0.5;
  hangLoop.position.set(0, 0, -L.handleLen * 1.04 - 0.015 * S);
  handleGroup.add(hangLoop);
  hangLoopGeo.dispose();

  // 4. Optional Protective Blade Guard & Ergonomic Thumb Rest
  if (L.hasBladeGuard) {
    const rGuard = L.rBlade + 0.016 * S;
    const guardPts = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const ang = (16 + u * 138) * (Math.PI / 180);
      guardPts.push([0, L.bladeCenterY + Math.sin(ang) * rGuard, L.bladeCenterZ + Math.cos(ang) * rGuard]);
    }
    const guardArchGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      guardPts,
      0.017 * S, 16, 8, { profile: 'd_trim', aspect: 0.72, widthHint: [1, 0, 0] }
    ));
    animGroup.add(markNamedPart(makeMesh('blade_guard_arch', guardArchGeo, matGuard)));
    guardArchGeo.dispose();

    const cheekPts2D = [
      [-L.rBlade * 0.72, 0.018 * S],
      [L.rBlade * 0.62, 0.018 * S],
      [L.rBlade * 0.76, 0.056 * S],
      [0, L.rBlade * 0.96],
      [-L.rBlade * 0.86, L.rBlade * 0.58]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts2D, 0.007 * S, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`blade_guard_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matGuard);
      cheek.position.set(sx * (L.bladeThick * 0.5 + 0.012 * S), L.bladeCenterY, L.bladeCenterZ);
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const thumbPadGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.068 * S, 0.006 * S, 2, 2.4);
    const thumbPad = markNamedPart(makeMesh('blade_guard_thumb_pad', thumbPadGeo, matGrip));
    thumbPad.position.set(0, L.bladeCenterY + rGuard + 0.008 * S, L.bladeCenterZ - 0.010 * S);
    thumbPad.rotation.x = 0.14;
    animGroup.add(thumbPad);
    thumbPadGeo.dispose();

    const ridgeGeo = makeRoundedBox(0.028 * S, 0.005 * S, 0.007 * S, 0.002 * S, 1, 2.4);
    for (const [ri, rz] of [[1, -0.020], [2, 0], [3, 0.020]]) {
      const ridge = makeMesh(`blade_guard_ridge_${ri}`, ridgeGeo, matBrass);
      ridge.position.set(0, L.bladeCenterY + rGuard + 0.015 * S - rz * 0.14 * S, L.bladeCenterZ - 0.010 * S + rz * S);
      ridge.rotation.x = 0.14;
      animGroup.add(ridge);
    }
    ridgeGeo.dispose();
  }

  // 5. Optional Butcher-Block Wood & Brass Display Cradle
  if (L.hasDisplayStand) {
    const standFrontZ = L.bladeCenterZ + L.rBlade * 0.85;
    const standRearZ = L.cradleZ - 0.068 * S;
    const standD = standFrontZ - standRearZ;
    const standCenterZ = (standFrontZ + standRearZ) * 0.5;
    const standW = 0.145 * S;

    const standBaseGeo = makeRoundedBox(standW, L.standBaseH, standD, 0.010 * S, 2, 2.4);
    const standBase = markNamedPart(makeMesh('stand_base_block', standBaseGeo, matStand));
    standBase.position.set(0, L.standBaseH * 0.5, standCenterZ);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const lipLen = L.rBlade * 1.42;
    const lipGeo = makeRoundedBox(0.024 * S, 0.022 * S, lipLen, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const lip = makeMesh(`stand_slot_lip_${sx > 0 ? 'l' : 'r'}`, lipGeo, matStand);
      lip.position.set(sx * (L.bladeThick * 0.5 + 0.016 * S), L.standBaseH + 0.006 * S, L.bladeCenterZ);
      animGroup.add(lip);
    }
    lipGeo.dispose();

    const postH = Math.max(0.03 * S, L.cradleY - L.standBaseH * 0.6 + 0.012 * S);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, postH, 0.034 * S, 0.007 * S, 2, 2.4));
    const rearPost = markNamedPart(makeMesh('stand_rear_cradle_post', postGeo, matStand));
    rearPost.position.set(0, L.standBaseH * 0.6 + postH * 0.5, L.cradleZ);
    animGroup.add(rearPost);
    postGeo.dispose();

    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.042 * S, 0.032 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const fork = makeMesh(`stand_rear_cradle_fork_${sx > 0 ? 'l' : 'r'}`, forkGeo, matBrass);
      fork.position.set(sx * (L.rHandleMax + 0.006 * S), L.cradleY + 0.016 * S, L.cradleZ);
      fork.rotation.z = -sx * 0.22;
      animGroup.add(fork);
    }
    forkGeo.dispose();

    const footGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
        foot.position.set(sx * (standW * 0.36), 0.004 * S, standCenterZ + sz * (standD * 0.40));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.026 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('stand_brass_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, standBase, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_pizza_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#241912';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PIZZERIA PRO', w * 0.5, h * 0.52, w - 40);
    }, {
      width: 256, height: 80, roughness: 0.32, metalness: 0.20,
      dayEmissive: '#D4A24C', dayEmissiveIntensity: 0.12,
      nightEmissive: accentHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_decal', plaqueBezel, matPlaqueDecal, [0.090 * S, 0.019 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const standGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.007 * S, 0)));
    const standGem = makeMesh('stand_accent_gem', standGemGeo, matAccentGem, false);
    standGem.position.set(0, L.standBaseH + 0.005 * S, standFrontZ - 0.016 * S);
    animGroup.add(standGem);
    standGemGeo.dispose();
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.handleCenterY, L.handleCenterZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleCenterY, L.handleCenterZ], [Math.PI * 0.5 + L.handleAngle, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_rotary_pizza_wheel',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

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