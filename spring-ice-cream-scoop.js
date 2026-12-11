// Asset: spring_ice_cream_scoop | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Spring-loaded disher ice cream scoop with hollow bowl, rack-and-pinion wiper, coil spring & optional swirled scoop

export const meta = {
  id: 'spring_ice_cream_scoop',
  name: 'Spring Ice Cream Scoop',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_utensil', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['ice_cream', 'scoop', 'disher', 'kitchen', 'dessert', 'food', 'parlor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip balance point for pickup or handheld attachment',
    interior_socket: 'Concave scoop bowl cavity for ice cream balls or dessert garnishes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parlor_mint',
      options: ['parlor_mint', 'strawberry_cream', 'retro_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasIceCreamBall: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    squeezeAmount: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Parlor Disher',
      values: { colorway: 'parlor_mint', accentColor: '', bowlSize: 1.0, hasIceCreamBall: true, squeezeAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare #20 Kitchen Scoop',
      values: { colorway: 'retro_chrome', accentColor: '', bowlSize: 0.80, hasIceCreamBall: false, squeezeAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Berry Sundae Scoop',
      values: { colorway: 'strawberry_cream', accentColor: '', bowlSize: 1.25, hasIceCreamBall: true, squeezeAmount: 0.3, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Gelato Trigger',
      values: { colorway: 'parlor_mint', accentColor: '#FF3B6B', bowlSize: 1.05, hasIceCreamBall: true, squeezeAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Squeeze Bare Disher',
      values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', bowlSize: 1.15, hasIceCreamBall: false, squeezeAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'waffle_cone_sundae',
    'gelato_display_tub',
    'wooden_ice_cream_spoon',
    'chocolate_syrup_bottle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parlor_mint', 'strawberry_cream', 'retro_chrome'], 'parlor_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlSize = clamp(options.bowlSize, 0.80, 1.25, 1.0);
  const hasIceCreamBall = options.hasIceCreamBall !== undefined ? Boolean(options.hasIceCreamBall) : true;
  const squeezeAmount = clamp(options.squeezeAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlSize, hasIceCreamBall, squeezeAmount, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    parlor_mint:      { steel: '#CBD5DF', brass: '#D4A24C', grip: '#45B7A0', cream: '#B8F0D6', syrup: '#5C331D', cherry: '#E83A59' },
    strawberry_cream: { steel: '#D3DCE4', brass: '#DFAA54', grip: '#E06C88', cream: '#FFC2D1', syrup: '#7B2C3B', cherry: '#FF4F7B' },
    retro_chrome:     { steel: '#D8E0E8', brass: '#B6C0CC', grip: '#3A414A', cream: '#FFF4DC', syrup: '#6E3F24', cherry: '#D93B4E' }
  };
  const pal = PALETTES[colorway] || PALETTES.parlor_mint;
  const cherryHex = resolveHex(accentColor, pal.cherry);

  const rBowl = 0.070 * bowlSize * S;
  const wallThick = 0.008 * S;
  const rInner = rBowl - wallThick;
  const bowlRimY = rBowl + 0.008 * S;
  const bowlZ = 0.138 * S;
  const neckFrontZ = bowlZ - rBowl + 0.012 * S;
  const neckRearZ = neckFrontZ - 0.068 * S;
  const handleLen = 0.215 * S;
  const handleEndZ = neckRearZ - handleLen;
  const rHandle = 0.023 * S;
  const handleY = bowlRimY - 0.014 * S;
  const leverPivotX = 0.024 * S;
  const leverPivotY = handleY - 0.002 * S;
  const leverPivotZ = neckRearZ - 0.014 * S;
  const leverAngle = squeezeAmount * 0.34;
  const rPinion = 0.015 * S;
  const rScoop = rInner * 0.94;
  const L = strictLayout({
    S, rBowl, wallThick, rInner, bowlRimY, bowlZ,
    neckFrontZ, neckRearZ, handleLen, handleEndZ, rHandle, handleY,
    leverPivotX, leverPivotY, leverPivotZ, leverAngle, rPinion, rScoop
  });

  const matSteel = makeMat('mat_scoop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_scoop_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matGrip = makeMat('mat_scoop_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.80, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matCream = makeMat('mat_scoop_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.66, metalness: 0.0, aoMode: 'warm'
  });
  const matSyrup = makeMat('mat_scoop_syrup', 'primary_surface', {
    color: pal.syrup, roughness: 0.14, metalness: 0.04, clearcoat: 0.75
  });
  const matCherry = makeMat('mat_scoop_cherry', 'emissive_core', {
    color: cherryHex, roughness: 0.12, metalness: 0.08,
    emissive: cherryHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: cherryHex, dayEmissiveIntensity: 0.14,
    nightEmissive: cherryHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matSprinkleA = makeMat('mat_scoop_sprinkle_a', 'cloth_accent', { color: '#FFD166', roughness: 0.34, metalness: 0.02 });
  const matSprinkleB = makeMat('mat_scoop_sprinkle_b', 'cloth_accent', { color: '#56CFE1', roughness: 0.34, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parlor_mint;
    const cHex = rHex(applied.accentColor, p.cherry);
    if (matByName.mat_scoop_steel) matByName.mat_scoop_steel.color.set(p.steel);
    if (matByName.mat_scoop_brass) matByName.mat_scoop_brass.color.set(p.brass);
    if (matByName.mat_scoop_grip) matByName.mat_scoop_grip.color.set(p.grip);
    if (matByName.mat_scoop_cream) matByName.mat_scoop_cream.color.set(p.cream);
    if (matByName.mat_scoop_syrup) matByName.mat_scoop_syrup.color.set(p.syrup);
    if (matByName.mat_scoop_cherry) {
      matByName.mat_scoop_cherry.color.set(cHex);
      setDayEmissive(matByName.mat_scoop_cherry, cHex, 0.14);
      setNightEmissive(matByName.mat_scoop_cherry, cHex, 1.25);
    }
  });

  // 1. Hollow Double-Walled Hemispherical Scoop Bowl
  const bowlPts = [[0, L.bowlRimY - L.rBowl]];
  const bowlSteps = 10;
  for (let i = 1; i <= bowlSteps; i++) {
    const a = (i / bowlSteps) * (Math.PI * 0.5);
    bowlPts.push([Math.sin(a) * L.rBowl, L.bowlRimY - Math.cos(a) * L.rBowl]);
  }
  bowlPts.push(
    [L.rBowl + 0.0045 * S, L.bowlRimY + 0.003 * S],
    [L.rBowl - 0.002 * S, L.bowlRimY + 0.006 * S],
    [L.rInner, L.bowlRimY]
  );
  for (let i = bowlSteps - 1; i >= 1; i--) {
    const a = (i / bowlSteps) * (Math.PI * 0.5);
    bowlPts.push([Math.sin(a) * L.rInner, L.bowlRimY - Math.cos(a) * L.rInner]);
  }
  bowlPts.push([0, L.bowlRimY - L.rInner]);

  const bowlGeo = makeLatheProfile(bowlPts, 24);
  const bowlMesh = markNamedPart(makeMesh('scoop_bowl_shell', bowlGeo, matSteel));
  bowlMesh.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const rimPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    rimPts.push([Math.cos(a) * (L.rBowl + 0.002 * S), L.bowlRimY + 0.0035 * S, L.bowlZ + Math.sin(a) * (L.rBowl + 0.002 * S)]);
  }
  const rimGeo = makeTaperedTube(rimPts, 0.0042 * S, 24, 8, { closed: true });
  animGroup.add(makeMesh('scoop_bowl_rim', rimGeo, matBrass));
  rimGeo.dispose();

  const bowlFootCapGeo = makeLatheProfile([
    [0, L.bowlRimY - L.rBowl - 0.005 * S],
    [L.rBowl * 0.34, L.bowlRimY - L.rBowl - 0.005 * S],
    [L.rBowl * 0.38, L.bowlRimY - L.rBowl + 0.008 * S],
    [0, L.bowlRimY - L.rBowl + 0.008 * S]
  ], 14);
  const bowlFootCap = makeMesh('scoop_bowl_base_cap', bowlFootCapGeo, matBrass);
  bowlFootCap.position.set(0, 0, L.bowlZ);
  animGroup.add(bowlFootCap);
  bowlFootCapGeo.dispose();

  // 2. Neck Shroud, Gear Housing & Rivets
  const neckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, (L.neckFrontZ - L.neckRearZ) + 0.026 * S, 0.008 * S, 2, 2.5));
  const neckMesh = markNamedPart(makeMesh('scoop_neck_bridge', neckGeo, matSteel));
  neckMesh.position.set(0, L.handleY + 0.002 * S, (L.neckFrontZ + L.neckRearZ) * 0.5);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const gearHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.030 * S, 0.036 * S, 0.009 * S, 2, 2.6));
  const gearHousing = markNamedPart(makeMesh('scoop_gear_housing', gearHousingGeo, matBrass));
  gearHousing.position.set(0, L.bowlRimY - 0.004 * S, L.bowlZ - L.rBowl - 0.010 * S);
  animGroup.add(gearHousing);
  gearHousingGeo.dispose();

  const guardPts = [
    [-0.020 * S, L.bowlRimY - 0.012 * S, L.bowlZ - L.rBowl - 0.014 * S],
    [-0.018 * S, L.bowlRimY + 0.016 * S, L.bowlZ - L.rBowl - 0.014 * S],
    [0,          L.bowlRimY + 0.022 * S, L.bowlZ - L.rBowl - 0.014 * S],
    [0.018 * S,  L.bowlRimY + 0.016 * S, L.bowlZ - L.rBowl - 0.014 * S],
    [0.020 * S,  L.bowlRimY - 0.012 * S, L.bowlZ - L.rBowl - 0.014 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0045 * S, 12, 6, { profile: 'strap', aspect: 1.4 });
  animGroup.add(makeMesh('scoop_gear_guard', guardGeo, matSteel));
  guardGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`scoop_neck_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rv.position.set(sx * 0.018 * S, L.handleY + 0.008 * S, L.neckRearZ + 0.020 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Ergonomic Main Handle, Grip Sleeve, Bolster, Pommel & Hang Loop
  const bolsterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHandle * 0.92, 0], [L.rHandle * 1.16, 0.012 * S],
    [L.rHandle * 1.12, 0.028 * S], [0, 0.028 * S]
  ], 16, [1.0, 1.0, 0.80]));
  const bolster = makeMesh('scoop_handle_bolster', bolsterGeo, matBrass);
  bolster.rotation.x = -Math.PI * 0.5;
  bolster.position.set(0, L.handleY, L.neckRearZ + 0.006 * S);
  animGroup.add(bolster);
  bolsterGeo.dispose();

  const handleCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.94, 0.004 * S],
    [L.rHandle * 1.06, L.handleLen * 0.30],
    [L.rHandle * 1.24, L.handleLen * 0.68],
    [L.rHandle * 1.12, L.handleLen * 0.92],
    [L.rHandle * 0.72, L.handleLen],
    [0, L.handleLen + 0.005 * S]
  ], 18, [1.0, 1.0, 0.78]);
  const handleCore = markNamedPart(makeMesh('scoop_handle_core', handleCoreGeo, matSteel));
  handleCore.rotation.x = -Math.PI * 0.5;
  handleCore.position.set(0, L.handleY, L.neckRearZ - 0.010 * S);
  animGroup.add(handleCore);
  handleCoreGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, L.handleLen * 0.14],
    [L.rHandle * 1.08, L.handleLen * 0.16],
    [L.rHandle * 1.22, L.handleLen * 0.42],
    [L.rHandle * 1.34, L.handleLen * 0.70],
    [L.rHandle * 1.22, L.handleLen * 0.88],
    [0, L.handleLen * 0.90]
  ], 18, [1.05, 1.0, 0.82]);
  const gripMesh = markNamedPart(makeMesh('scoop_handle_grip', gripGeo, matGrip));
  gripMesh.rotation.x = -Math.PI * 0.5;
  gripMesh.position.set(0, L.handleY, L.neckRearZ - 0.010 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rHandle * 1.16, 0], [L.rHandle * 1.02, 0.018 * S],
    [L.rHandle * 0.58, 0.028 * S], [0, 0.030 * S]
  ], 16, [1.0, 1.0, 0.80]));
  const pommel = makeMesh('scoop_handle_pommel', pommelGeo, matBrass);
  pommel.rotation.x = -Math.PI * 0.5;
  pommel.position.set(0, L.handleY, L.handleEndZ + 0.014 * S);
  animGroup.add(pommel);
  pommelGeo.dispose();

  const loopPts = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    loopPts.push([Math.cos(a) * 0.018 * S, L.handleY, L.handleEndZ - 0.022 * S + Math.sin(a) * 0.016 * S]);
  }
  const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, 18, 6, { closed: true });
  animGroup.add(makeMesh('scoop_hang_loop', loopGeo, matSteel));
  loopGeo.dispose();

  // Handle Spine Gauge Badge + Crisp Decal
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.056 * S, 0.004 * S, 2, 2.5));
  const badgeMesh = makeMesh('scoop_handle_badge', badgeGeo, matBrass);
  badgeMesh.position.set(0, L.handleY + L.rHandle * 1.06, L.neckRearZ - L.handleLen * 0.52);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const disherNumber = bowlSize >= 1.15 ? '#10' : bowlSize <= 0.88 ? '#20' : '#16';
  const matBadgeDecal = makeCanvasDecal('mat_scoop_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(disherNumber, w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = cherryHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('DISHER', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 160, height: 256, roughness: 0.24, metalness: 0.15,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: cherryHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
  });
  mountSurfaceDecal('scoop_handle_badge_decal', badgeMesh, matBadgeDecal, [0.020 * S, 0.046 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Articulated Squeeze Trigger Lever & Curved Rack Arc (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 24] },
    defaultOpenRatio: squeezeAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_squeeze_offset', { rot: [0, L.leverAngle, 0] });

  const leverPinGeo = makeLatheProfile([
    [0, -0.018 * S], [0.0065 * S, -0.018 * S], [0.0065 * S, 0.018 * S], [0, 0.018 * S]
  ], 10);
  leverPivot.add(makeMesh('scoop_lever_pin', leverPinGeo, matBrass));
  leverPinGeo.dispose();

  const leverArmPts = [
    [0, 0, 0.004 * S],
    [0.022 * S, 0, -0.026 * S],
    [0.046 * S, 0, -0.068 * S],
    [0.056 * S, 0, -0.118 * S],
    [0.048 * S, 0, -0.154 * S]
  ];
  const leverArmGeo = makeTaperedTube(leverArmPts, [0.008 * S, 0.0085 * S, 0.008 * S, 0.0075 * S, 0.007 * S], 16, 8, {
    profile: 'strap', aspect: 1.5, widthHint: [0, 1, 0]
  });
  leverOffset.add(markNamedPart(makeMesh('scoop_lever_arm', leverArmGeo, matSteel)));
  leverArmGeo.dispose();

  const thumbPadGeo = makeRoundedBox(0.022 * S, 0.024 * S, 0.058 * S, 0.008 * S, 2, 2.5);
  const thumbPad = markNamedPart(makeMesh('scoop_lever_thumb_pad', thumbPadGeo, matGrip));
  thumbPad.position.set(0.052 * S, 0, -0.132 * S);
  thumbPad.rotation.y = -0.14;
  leverOffset.add(thumbPad);
  thumbPadGeo.dispose();

  // Curved toothed rack arc bridging from lever_pivot into the pinion gear
  const rackPts = [
    [-0.006 * S, 0.002 * S],
    [0.004 * S, 0.030 * S],
    [-0.012 * S, 0.048 * S],
    [-0.036 * S, 0.052 * S],
    [-0.040 * S, 0.040 * S],
    [-0.018 * S, 0.036 * S],
    [-0.008 * S, 0.020 * S],
    [-0.014 * S, 0.002 * S]
  ];
  const rackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rackPts, 0.010 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const rackMesh = makeMesh('scoop_lever_rack', rackGeo, matBrass);
  rackMesh.position.set(0, 0.002 * S, 0.004 * S);
  leverOffset.add(rackMesh);
  rackGeo.dispose();

  // 5. Helical Return Spring Coupled Between Main Handle & Lever Arm
  const springMainPos = [0.018 * S, L.handleY - 0.002 * S, L.neckRearZ - 0.072 * S];
  const leverLocalSpring = [0.042 * S, 0, -0.058 * S];
  const cosA = Math.cos(L.leverAngle);
  const sinA = Math.sin(L.leverAngle);
  const springLeverPos = [
    L.leverPivotX + leverLocalSpring[0] * cosA + leverLocalSpring[2] * sinA,
    L.leverPivotY,
    L.leverPivotZ - leverLocalSpring[0] * sinA + leverLocalSpring[2] * cosA
  ];

  const anchorGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const anchorMain = makeMesh('scoop_spring_anchor_main', anchorGeo, matBrass);
  anchorMain.position.set(springMainPos[0], springMainPos[1], springMainPos[2]);
  const anchorLever = makeMesh('scoop_spring_anchor_lever', anchorGeo, matBrass);
  anchorLever.position.set(leverLocalSpring[0], leverLocalSpring[1], leverLocalSpring[2]);
  animGroup.add(anchorMain);
  leverOffset.add(anchorLever);
  anchorGeo.dispose();

  const coilPts = [];
  const coilSamples = 28;
  const coilTurns = 4.5;
  const rSpring = 0.0075 * S;
  const dxS = springLeverPos[0] - springMainPos[0];
  const dyS = springLeverPos[1] - springMainPos[1];
  const dzS = springLeverPos[2] - springMainPos[2];
  const lenS = Math.hypot(dxS, dyS, dzS) || 0.01;
  const ux = dxS / lenS, uz = dzS / lenS;
  const px = -uz, pz = ux;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const env = Math.sin(t * Math.PI);
    const rad = rSpring * Math.min(1, env * 4.0);
    const theta = t * coilTurns * Math.PI * 2;
    coilPts.push([
      springMainPos[0] + dxS * t + px * Math.cos(theta) * rad,
      springMainPos[1] + dyS * t + Math.sin(theta) * rad,
      springMainPos[2] + dzS * t + pz * Math.cos(theta) * rad
    ]);
  }
  const springGeo = makeTaperedTube(coilPts, 0.0024 * S, 32, 6);
  animGroup.add(markNamedPart(makeMesh('scoop_return_spring', springGeo, matSteel)));
  springGeo.dispose();

  // 6. Articulated Pinion Gear & Curved Wiper Sweeper Blade (Zeroed Rest Pose)
  const wiperPivot = markNamedPart(mountPivotAtLocal('wiper_pivot', animGroup, [0, L.bowlRimY, L.bowlZ], {
    role: 'wiper_sweep',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-150, 0] },
    defaultOpenRatio: squeezeAmount
  }));
  const wiperSweepAngle = (0.42 - squeezeAmount * 0.84) * Math.PI;
  const wiperOffset = makeOffsetGroup(wiperPivot, 'wiper_sweep_offset', { rot: [0, 0, wiperSweepAngle] });

  const cogPts = makeCogPoints(10, L.rPinion, L.rPinion * 0.72, 0.45);
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.014 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
  const pinionMesh = markNamedPart(makeMesh('scoop_wiper_pinion', pinionGeo, matBrass));
  pinionMesh.position.set(0, -0.002 * S, -L.rBowl - 0.012 * S);
  wiperOffset.add(pinionMesh);
  pinionGeo.dispose();

  const shaftMesh = makeStrutBetween(
    'scoop_wiper_shaft',
    [0, -0.002 * S, -L.rBowl - 0.018 * S],
    [0, -0.002 * S, -L.rInner + 0.004 * S],
    0.0048 * S,
    matSteel,
    { embed: 0.006 * S, radialSeg: 8, parent: wiperOffset }
  );
  markNamedPart(shaftMesh);

  const rWiper = L.rInner - 0.0045 * S;
  const bladePts = [];
  for (let i = 0; i <= 14; i++) {
    const a = (i / 14) * Math.PI;
    bladePts.push([0, -Math.sin(a) * rWiper, -Math.cos(a) * rWiper]);
  }
  const bladeGeo = makeTaperedTube(bladePts, 0.0038 * S, 18, 6, {
    profile: 'strap', aspect: 2.2, widthHint: [1, 0, 0]
  });
  wiperOffset.add(markNamedPart(makeMesh('scoop_wiper_blade', bladeGeo, matSteel)));
  bladeGeo.dispose();

  const frontPinGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  const frontPin = makeMesh('scoop_wiper_front_pin', frontPinGeo, matBrass);
  frontPin.position.set(0, -0.001 * S, L.rBowl + 0.002 * S);
  wiperPivot.add(frontPin);
  frontPinGeo.dispose();

  // 7. Optional Sculpted Ice Cream Scoop Ball, Ruffled Skirt, Syrup Drizzle, Sprinkles & Cherry
  if (hasIceCreamBall) {
    const ballY = L.bowlRimY + 0.010 * S + squeezeAmount * 0.016 * S;
    const creamBallGeo = makeSmoothBlob(L.rScoop, {
      wSeg: 18, hSeg: 14, amp: 0.065, freq: 3.4, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 19
    });
    const creamBall = markNamedPart(makeMesh('scoop_ice_cream_ball', creamBallGeo, matCream));
    creamBall.position.set(0, ballY, L.bowlZ);
    animGroup.add(creamBall);
    creamBallGeo.dispose();

    const curlGeo = makeSmoothBlob(L.rScoop * 0.30, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.15, seed: 31
    });
    const curlCount = 7;
    for (let i = 0; i < curlCount; i++) {
      const a = (i / curlCount) * Math.PI * 2 + 0.2;
      const rCurl = L.rScoop * 0.86;
      const curl = makeMesh(`scoop_cream_curl_${i + 1}`, curlGeo, matCream);
      curl.position.set(
        Math.cos(a) * rCurl,
        ballY - L.rScoop * 0.10 + (rand() - 0.5) * 0.005 * S,
        L.bowlZ + Math.sin(a) * rCurl
      );
      curl.rotation.set((rand() - 0.5) * 0.14, a, (rand() - 0.5) * 0.14);
      animGroup.add(curl);
    }
    curlGeo.dispose();

    // Glossy Syrup Drizzle Ribbons
    const drizzlePts = [];
    for (let i = 0; i <= 18; i++) {
      const t = i / 18;
      const elev = Math.PI * 0.46 - t * Math.PI * 0.44;
      const az = t * Math.PI * 3.2;
      const rSurf = L.rScoop * 1.015;
      drizzlePts.push([
        Math.cos(az) * Math.cos(elev) * rSurf,
        ballY + Math.sin(elev) * rSurf * 0.94,
        L.bowlZ + Math.sin(az) * Math.cos(elev) * rSurf
      ]);
    }
    const drizzleGeo = makeTaperedTube(drizzlePts, [0.0035 * S, 0.0065 * S, 0.0055 * S, 0.0040 * S], 22, 6);
    animGroup.add(markNamedPart(makeMesh('scoop_syrup_drizzle', drizzleGeo, matSyrup)));
    drizzleGeo.dispose();

    // Colorful Sprinkles
    const sprGeo = makeRoundedBox(0.011 * S, 0.0042 * S, 0.0042 * S, 0.0018 * S, 1, 2.2);
    const sprinkleAngles = [
      [0.4, 0.55], [1.4, 0.48], [2.4, 0.62], [3.5, 0.52], [4.6, 0.58], [5.5, 0.46]
    ];
    for (let i = 0; i < sprinkleAngles.length; i++) {
      const [az, el] = sprinkleAngles[i];
      const rSp = L.rScoop * 0.99;
      const sp = makeMesh(`scoop_sprinkle_${i + 1}`, sprGeo, i % 2 === 0 ? matSprinkleA : matSprinkleB);
      sp.position.set(
        Math.cos(az) * Math.cos(el) * rSp,
        ballY + Math.sin(el) * rSp * 0.94,
        L.bowlZ + Math.sin(az) * Math.cos(el) * rSp
      );
      sp.rotation.set(rand() * 1.2, az + 0.5, rand() * 1.2);
      animGroup.add(sp);
    }
    sprGeo.dispose();

    // Glossy Parlor Cherry & Stem Focal Accent
    const rCherry = 0.016 * S;
    const cherryGeo = makeSmoothBlob(rCherry, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.04, scaleY: 0.92, scaleZ: 1.04, seed: 5 });
    const cherryMesh = markNamedPart(makeMesh('scoop_top_cherry', cherryGeo, matCherry, false));
    cherryMesh.position.set(0.006 * S, ballY + L.rScoop * 0.92, L.bowlZ + 0.005 * S);
    animGroup.add(cherryMesh);
    cherryGeo.dispose();

    const stemPts = [
      [0.006 * S, ballY + L.rScoop * 0.92 + rCherry * 0.72, L.bowlZ + 0.005 * S],
      [0.014 * S, ballY + L.rScoop * 0.92 + rCherry * 1.85, L.bowlZ + 0.002 * S],
      [0.026 * S, ballY + L.rScoop * 0.92 + rCherry * 2.25, L.bowlZ - 0.004 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0022 * S, 0.0018 * S, 0.0026 * S], 10, 6);
    animGroup.add(makeMesh('scoop_cherry_stem', stemGeo, matSyrup));
    stemGeo.dispose();
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('pickup_center', animGroup, [0, L.handleY, L.neckRearZ - L.handleLen * 0.42], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('interior_socket', animGroup, [0, L.bowlRimY, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_scoop_main',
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