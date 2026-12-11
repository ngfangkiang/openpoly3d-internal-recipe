// Asset: amusement_park_cotton_candy_cart | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'amusement_park_cotton_candy_cart',
  name: 'Amusement Park Cotton Candy Cart',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'vendor_kiosk', 'customizable_colorway'],
  sceneTags: ['amusement_park', 'carnival', 'cotton_candy', 'cart', 'vendor', 'festival', 'holiday', 'food_stall'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless steel floss pan for spawning cotton candy clouds or sugar VFX',
    top_stack: 'Right-side countertop serving zone for placing trays, cups, or payment props',
    slot_1: 'Top of the side cone rack for attaching a hero cotton candy pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_carnival',
      options: ['classic_carnival', 'pastel_fairyland', 'midnight_circus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.94,
      max: 1.40,
      step: 0.04
    },
    hasCanopy: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Cart',
      values: { colorway: 'classic_carnival', accentColor: '', cartWidth: 1.16, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Cart',
      values: { colorway: 'pastel_fairyland', accentColor: '', cartWidth: 0.94, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Festival Pavilion Cart',
      values: { colorway: 'classic_carnival', accentColor: '', cartWidth: 1.40, hasCanopy: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Circus Glow',
      values: { colorway: 'midnight_circus', accentColor: '#FF3B6B', cartWidth: 1.20, hasCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pastel Counter Cart',
      values: { colorway: 'pastel_fairyland', accentColor: '#00E5FF', cartWidth: 1.28, hasCanopy: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'amusement_park_popcorn_cart',
    'carnival_ticket_booth',
    'festival_balloon_stand',
    'amusement_park_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_carnival', 'pastel_fairyland', 'midnight_circus'], 'classic_carnival');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.94, 1.40, 1.16);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    classic_carnival: {
      body: '#E85D75',
      cream: '#FFF5E6',
      stripeA: '#D93B52',
      stripeB: '#FFF5E6',
      brass: '#D9A74A',
      steel: '#C4CFD9',
      iron: '#3B424D',
      wood: '#9C6B3F',
      flossA: '#FF8FB8',
      flossB: '#7FD4FF',
      flossC: '#FFE08A',
      bulb: '#FFB347',
      indicator: '#FF3B6B'
    },
    pastel_fairyland: {
      body: '#88C9F2',
      cream: '#FFF8F0',
      stripeA: '#F59BB8',
      stripeB: '#FFF8F0',
      brass: '#E2B866',
      steel: '#CFD9E3',
      iron: '#4C5361',
      wood: '#B58458',
      flossA: '#FFA6CE',
      flossB: '#95E3D2',
      flossC: '#D4B3FF',
      bulb: '#FFD27D',
      indicator: '#00E5FF'
    },
    midnight_circus: {
      body: '#2C3D6B',
      cream: '#F4E8D1',
      stripeA: '#8E2448',
      stripeB: '#F4E8D1',
      brass: '#E0AE48',
      steel: '#B6C2CF',
      iron: '#2A303A',
      wood: '#6E4726',
      flossA: '#FF66A3',
      flossB: '#5CE1E6',
      flossC: '#FFD166',
      bulb: '#FF9E2C',
      indicator: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_carnival;
  const indicatorHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.64 * S;
  const rWheel = 0.27 * S;
  const wheelTireTube = 0.020 * S;
  const chassisBottomY = 0.28 * S;
  const cabinetH = 0.62 * S;
  const counterY = chassisBottomY + cabinetH;
  const counterThick = 0.044 * S;
  const counterTopY = counterY + counterThick;
  const counterW = cartW + 0.08 * S;
  const counterD = cartD + 0.08 * S;
  const axleZ = -0.04 * S;
  const wheelOffsetX = cartW * 0.5 + 0.068 * S;
  const legZ = cartD * 0.5 - 0.095 * S;
  const legX = cartW * 0.5 - 0.11 * S;
  const bowlX = -cartW * 0.13;
  const bowlZ = 0.01 * S;
  const rMotor = 0.145 * S;
  const motorH = 0.105 * S;
  const rPan = 0.215 * S;
  const panH = 0.138 * S;
  const panBaseY = counterTopY + motorH - 0.010 * S;
  const panRimY = panBaseY + panH;
  const lidHingeZ = bowlZ - rPan;
  const rackX = cartW * 0.27;
  const rackZ = 0.05 * S;
  const postInset = 0.044 * S;
  const postX = cartW * 0.5 - postInset;
  const postZ = cartD * 0.5 - postInset;
  const canopyBaseY = counterTopY + 0.94 * S;
  const canopyW = cartW + 0.24 * S;
  const canopyD = cartD + 0.26 * S;
  const canopyPeakH = 0.25 * S;

  const L = strictLayout({
    S, cartW, cartD, rWheel, wheelTireTube, chassisBottomY, cabinetH,
    counterY, counterThick, counterTopY, counterW, counterD, axleZ,
    wheelOffsetX, legZ, legX, bowlX, bowlZ, rMotor, motorH, rPan, panH,
    panBaseY, panRimY, lidHingeZ, rackX, rackZ, postInset, postX, postZ,
    canopyBaseY, canopyW, canopyD, canopyPeakH, hasCanopy
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, clearcoat: 0.25, clearcoatRoughness: 0.35
  });
  const matCream = makeMat('mat_cart_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.48, metalness: 0.04
  });
  const matStripeA = makeMat('mat_awning_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, aoAxis: 'uniform', microTexture: true, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_cart_leather', 'wood_natural', {
    color: '#5A3A22', roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_cart_dome_glass', 'glass_clear', {
    color: '#DFF4FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
    depthWrite: false, side: THREE.FrontSide
  });
  const matFlossA = makeMat('mat_floss_pink', 'organic_skin', {
    color: pal.flossA, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matFlossB = makeMat('mat_floss_blue', 'organic_skin', {
    color: pal.flossB, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matFlossC = makeMat('mat_floss_lemon', 'organic_skin', {
    color: pal.flossC, roughness: 0.90, metalness: 0.0, aoMode: 'warm'
  });
  const matPaper = makeMat('mat_cone_paper', 'secondary_trim', {
    color: '#FFF9F0', roughness: 0.84, metalness: 0.0
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: '#FFF3D6', roughness: 0.14, metalness: 0.05,
    emissive: pal.bulb, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: pal.bulb, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.bulb, nightEmissiveIntensity: 1.65
  });
  const matIndicator = makeMat('mat_heat_indicator', 'emissive_core', {
    color: indicatorHex, roughness: 0.14, metalness: 0.10,
    emissive: indicatorHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: indicatorHex, dayEmissiveIntensity: 0.25,
    nightEmissive: indicatorHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_carnival;
    const iHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
    if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
    if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_floss_pink) matByName.mat_floss_pink.color.set(p.flossA);
    if (matByName.mat_floss_blue) matByName.mat_floss_blue.color.set(p.flossB);
    if (matByName.mat_floss_lemon) matByName.mat_floss_lemon.color.set(p.flossC);
    if (matByName.mat_marquee_bulb) {
      setDayEmissive(matByName.mat_marquee_bulb, p.bulb, 0.16);
      setNightEmissive(matByName.mat_marquee_bulb, p.bulb, 1.65);
    }
    if (matByName.mat_heat_indicator) {
      matByName.mat_heat_indicator.color.set(iHex);
      setDayEmissive(matByName.mat_heat_indicator, iHex, 0.25);
      setNightEmissive(matByName.mat_heat_indicator, iHex, 1.45);
    }
  });

  const bodyGroup = makeGroup('cart_body_group');
  animGroup.add(bodyGroup);

  const cabinetGeo = makeRoundedBox(L.cartW, L.cabinetH, L.cartD, 0.026 * S, {
    segments: 2, smoothness: smooth, taper: 1.03, taperAnchor: 'bottom'
  });
  const cabinetMesh = markNamedPart(makeMesh('cart_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.chassisBottomY + L.cabinetH * 0.5, 0);
  bodyGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.036 * S, 0.056 * S, L.cartD + 0.036 * S, 0.014 * S, 2, smooth));
  const plinthMesh = makeMesh('cart_base_plinth', plinthGeo, matCream);
  plinthMesh.position.set(0, L.chassisBottomY + 0.022 * S, 0);
  bodyGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.044 * S, 0.030 * S, L.cartD + 0.044 * S, 0.009 * S, 1, 2.8));
  const trimBandTop = makeMesh('cart_trim_upper', trimBandGeo, matBrass);
  trimBandTop.position.set(0, L.counterY - 0.022 * S, 0);
  bodyGroup.add(trimBandTop);
  trimBandGeo.dispose();

  const cornerPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.cabinetH - 0.04 * S, 0.046 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`cart_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPilasterGeo, matCream);
      pilaster.position.set(sx * (L.cartW * 0.5 - 0.010 * S), L.chassisBottomY + L.cabinetH * 0.5, sz * (L.cartD * 0.5 - 0.010 * S));
      bodyGroup.add(pilaster);

      const rivet = makeMesh(`cart_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cartW * 0.5 + 0.010 * S), L.counterY - 0.022 * S, sz * (L.cartD * 0.5 + 0.016 * S));
      bodyGroup.add(rivet);
    }
  }
  cornerPilasterGeo.dispose();
  rivetGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.016 * S, 2, smooth));
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matCream));
  counterMesh.position.set(0, L.counterY + L.counterThick * 0.5, 0);
  bodyGroup.add(counterMesh);
  counterGeo.dispose();

  const counterRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.016 * S, 0.018 * S, L.counterD + 0.016 * S, 0.006 * S, 1, 2.8));
  const counterRim = makeMesh('cart_counter_brass_rim', counterRimGeo, matBrass);
  counterRim.position.set(0, L.counterY + L.counterThick * 0.5, 0);
  bodyGroup.add(counterRim);
  counterRimGeo.dispose();

  const signFrameW = Math.min(L.cartW * 0.68, 0.78 * S);
  const signFrameH = 0.28 * S;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signFrameW + 0.036 * S, signFrameH + 0.036 * S, 0.024 * S, 0.010 * S, 1, 2.8));
  const signFrame = markNamedPart(makeMesh('cart_front_sign_frame', signFrameGeo, matBrass));
  signFrame.position.set(0, L.chassisBottomY + L.cabinetH * 0.54, L.cartD * 0.5 + 0.010 * S);
  bodyGroup.add(signFrame);
  signFrameGeo.dispose();

  const signBoardGeo = makeRoundedBox(signFrameW, signFrameH, 0.018 * S, 0.006 * S, 1, 2.6);
  const signBoard = makeMesh('cart_front_sign_board', signBoardGeo, matCream);
  signBoard.position.set(0, L.chassisBottomY + L.cabinetH * 0.54, L.cartD * 0.5 + 0.017 * S);
  bodyGroup.add(signBoard);
  signBoardGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93B52';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#D93B52';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COTTON CANDY', w * 0.5, h * 0.44, w - 84);
    ctx2d.fillStyle = '#B87D28';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FRESH SPUN SUGAR  •  SWEET TREATS', w * 0.5, h * 0.72, w - 96);
  }, {
    width: 512, height: 224, roughness: 0.36, metalness: 0.08,
    dayEmissive: '#FFF3D6', dayEmissiveIntensity: 0.02,
    nightEmissive: '#FFF3D6', nightEmissiveIntensity: 0.22
  });
  mountSurfaceDecal('cart_front_marquee_decal', signBoard, matSignDecal, [signFrameW * 0.94, signFrameH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  const drawerBayW = L.cartW * 0.46;
  const drawerBayH = 0.22 * S;
  const drawerBayD = 0.055 * S;
  const drawerCenterX = L.cartW * 0.14;
  const drawerCenterY = L.chassisBottomY + L.cabinetH * 0.62;
  const drawerBayGeo = makeRecessedPanel(drawerBayW, drawerBayH, drawerBayD, 0.022 * S, 0.036 * S, 0.008 * S, { face: '-z' });
  const drawerBay = markNamedPart(makeMesh('cart_rear_drawer_bay', drawerBayGeo, matBrass));
  drawerBay.position.set(drawerCenterX, drawerCenterY, -L.cartD * 0.5 - drawerBayD * 0.5 + 0.008 * S);
  bodyGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [drawerCenterX, drawerCenterY, -L.cartD * 0.5 - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.20 * S, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', { pos: [0, 0, -openAmount * 0.16 * S] });

  const drawerBoxGeo = makeRoundedBox(drawerBayW - 0.048 * S, drawerBayH - 0.048 * S, 0.18 * S, 0.008 * S, 1, 2.6);
  const drawerBox = makeMesh('cart_vendor_drawer', drawerBoxGeo, matWood);
  drawerBox.position.set(0, 0, 0.068 * S);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(drawerBayW - 0.036 * S, drawerBayH - 0.036 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const drawerFront = makeMesh('cart_vendor_drawer_front', drawerFrontGeo, matCream);
  drawerFront.position.set(0, 0, -0.022 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerPullGeo = makeTaperedTube(
    [[-0.055 * S, 0, -0.026 * S], [-0.045 * S, 0, -0.056 * S], [0.045 * S, 0, -0.056 * S], [0.055 * S, 0, -0.026 * S]],
    0.009 * S, 12, 8
  );
  const drawerPull = makeMesh('cart_drawer_handle', drawerPullGeo, matBrass);
  drawerOffset.add(drawerPull);
  drawerPullGeo.dispose();

  const handleBarW = L.cartW * 0.56;
  const handlePts = [
    [-handleBarW * 0.5, L.counterY - 0.01 * S, -L.cartD * 0.5 + 0.015 * S],
    [-handleBarW * 0.5, L.counterY + 0.02 * S, -L.cartD * 0.5 - 0.145 * S],
    [handleBarW * 0.5, L.counterY + 0.02 * S, -L.cartD * 0.5 - 0.145 * S],
    [handleBarW * 0.5, L.counterY - 0.01 * S, -L.cartD * 0.5 + 0.015 * S]
  ];
  const pushBarGeo = makeTaperedTube(handlePts, 0.015 * S, 20, 10);
  const pushBar = markNamedPart(makeMesh('cart_push_handlebar', pushBarGeo, matBrass));
  bodyGroup.add(pushBar);
  pushBarGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -handleBarW * 0.34],
    [0.021 * S, -handleBarW * 0.34],
    [0.022 * S, 0],
    [0.021 * S, handleBarW * 0.34],
    [0, handleBarW * 0.34]
  ], 12);
  const gripMesh = makeMesh('cart_push_grip', gripGeo, matLeather);
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.counterY + 0.02 * S, -L.cartD * 0.5 - 0.145 * S);
  bodyGroup.add(gripMesh);
  gripGeo.dispose();

  makeStrutBetween('cart_axle_shaft', [-L.wheelOffsetX, L.rWheel, L.axleZ], [L.wheelOffsetX, L.rWheel, L.axleZ], 0.018 * S, matIron, {
    embed: 0.01 * S, radialSeg: 10, parent: bodyGroup
  });
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_axle_hanger_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cartW * 0.5 - 0.06 * S), L.rWheel, L.axleZ],
      [sx * (L.cartW * 0.5 - 0.06 * S), L.chassisBottomY + 0.03 * S, L.axleZ],
      0.020 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: bodyGroup }
    );
  }

  const footPadGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.016 * S], [0.024 * S, 0.030 * S], [0, 0.030 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const footPad = makeMesh(`cart_foot_pad_${tag}`, footPadGeo, matRubber);
    footPad.position.set(sx * L.legX, 0, L.legZ);
    bodyGroup.add(footPad);

    makeStrutBetween(
      `cart_front_leg_${tag}`,
      [sx * L.legX, 0.024 * S, L.legZ],
      [sx * L.legX, L.chassisBottomY + 0.025 * S, L.legZ],
      [0.016 * S, 0.022 * S], matIron, { embed: 0.012 * S, radialSeg: 10, parent: bodyGroup }
    );
  }
  footPadGeo.dispose();

  const buildSpokedWheel = (side) => {
    const sgn = side === 'l' ? 1 : -1;
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sgn * L.wheelOffsetX, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tireMajor = L.rWheel - L.wheelTireTube;
    const tireGeo = new THREE.TorusGeometry(tireMajor, L.wheelTireTube, 10, 26);
    const tireMesh = makeMesh(`wheel_${side}_tire`, tireGeo, matRubber);
    tireMesh.rotation.y = Math.PI * 0.5;
    wPivot.add(tireMesh);
    tireGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(tireMajor - 0.022 * S, 0.015 * S, 8, 24);
    const rimMesh = makeMesh(`wheel_${side}_rim`, rimGeo, matCream);
    rimMesh.rotation.y = Math.PI * 0.5;
    wPivot.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.032 * S], [0.044 * S, -0.028 * S], [0.048 * S, 0],
      [0.042 * S, 0.026 * S], [0.024 * S, 0.038 * S], [0, 0.040 * S]
    ], 14);
    const hubMesh = makeMesh(`wheel_${side}_hub`, hubGeo, matBrass);
    hubMesh.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    wPivot.add(hubMesh);
    hubGeo.dispose();

    const spokeCount = 8;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i / spokeCount) * Math.PI * 2;
      const py = Math.cos(ang) * (tireMajor - 0.020 * S);
      const pz = Math.sin(ang) * (tireMajor - 0.020 * S);
      makeStrutBetween(`wheel_${side}_spoke_${i + 1}`, [0, 0, 0], [0, py, pz], 0.008 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: wPivot
      });
    }
  };
  buildSpokedWheel('l');
  buildSpokedWheel('r');

  const motorGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 1.06, 0],
    [L.rMotor * 1.04, 0.018 * S],
    [L.rMotor, 0.024 * S],
    [L.rMotor * 0.96, L.motorH],
    [0, L.motorH]
  ], 20);
  const motorMesh = markNamedPart(makeMesh('cotton_candy_motor_base', motorGeo, matBody));
  motorMesh.position.set(L.bowlX, L.counterTopY - 0.008 * S, L.bowlZ);
  bodyGroup.add(motorMesh);
  motorGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.012 * S], [0.026 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const dialBezel = makeMesh('machine_temp_dial_bezel', dialBezelGeo, matBrass);
  dialBezel.rotation.x = -Math.PI * 0.5;
  dialBezel.position.set(L.bowlX - 0.035 * S, L.counterTopY + L.motorH * 0.48, L.bowlZ - L.rMotor - 0.004 * S);
  bodyGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_machine_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B424D';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B52';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B424D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.05 });
  mountSurfaceDecal('machine_temp_dial_face', dialBezel, matDialDecal, [0.048 * S, 0.048 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: bodyGroup
  });

  const indLampGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const indLamp = markNamedPart(makeMesh('machine_heat_lamp', indLampGeo, matIndicator, false));
  indLamp.position.set(L.bowlX + 0.055 * S, L.counterTopY + L.motorH * 0.52, L.bowlZ + L.rMotor - 0.004 * S);
  bodyGroup.add(indLamp);
  indLampGeo.dispose();

  const wallT = 0.016 * S;
  const panGeo = makeLatheProfile([
    [0, 0],
    [L.rPan * 0.80, 0],
    [L.rPan * 0.96, L.panH * 0.34],
    [L.rPan, L.panH * 0.88],
    [L.rPan + 0.012 * S, L.panH],
    [L.rPan - wallT, L.panH],
    [L.rPan - wallT - 0.006 * S, L.panH * 0.36],
    [L.rPan * 0.74, wallT],
    [0, wallT]
  ], 28);
  const panMesh = markNamedPart(makeMesh('cotton_candy_pan', panGeo, matSteel));
  panMesh.position.set(L.bowlX, L.panBaseY, L.bowlZ);
  bodyGroup.add(panMesh);
  panGeo.dispose();

  const spinnerPivot = markNamedPart(mountPivotAtLocal('spinner_pivot', animGroup, [L.bowlX, L.panBaseY + wallT + 0.004 * S, L.bowlZ], {
    role: 'floss_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 120, spinAxis: 'y' }
  }));

  const spinnerHeadGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.056 * S, 0.036 * S], [0.044 * S, 0.068 * S], [0.018 * S, 0.074 * S], [0, 0.074 * S]
  ], 16);
  const spinnerHead = makeMesh('floss_spinner_head', spinnerHeadGeo, matBrass);
  spinnerPivot.add(spinnerHead);
  spinnerHeadGeo.dispose();

  const panFlossGeo = makeSmoothBlob(L.rPan * 0.56, {
    wSeg: 14, hSeg: 10, amp: 0.12, freq: 3.2, scaleX: 1.08, scaleY: 0.56, scaleZ: 1.05, seed: 19
  });
  const panFloss = markNamedPart(makeMesh('pan_spun_sugar_cloud', panFlossGeo, matFlossA));
  panFloss.position.set(0, 0.064 * S, 0);
  spinnerPivot.add(panFloss);
  panFlossGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bowlX, L.panRimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * (72 * Math.PI / 180), 0, 0] });

  const hingeKnuckleGeo = makeRoundedBox(0.058 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6);
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0.002 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const domeR = L.rPan * 0.99;
  const domeRimGeo = new THREE.TorusGeometry(domeR, 0.010 * S, 8, 28);
  const domeRim = makeMesh('dome_brass_rim', domeRimGeo, matBrass);
  domeRim.rotation.x = Math.PI * 0.5;
  domeRim.position.set(0, 0.006 * S, L.rPan);
  lidOffset.add(domeRim);
  domeRimGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(domeR, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.46);
  const domeMesh = markNamedPart(makeMesh('acrylic_bubble_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0.008 * S, L.rPan);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const lidHandleGeo = makeTaperedTube(
    [[-0.036 * S, domeR * 0.34, L.rPan + domeR * 0.92], [0, domeR * 0.40, L.rPan + domeR * 1.03], [0.036 * S, domeR * 0.34, L.rPan + domeR * 0.92]],
    0.008 * S, 10, 8
  );
  const lidHandle = makeMesh('dome_lift_handle', lidHandleGeo, matBrass);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const rackBaseGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.022 * S, 0.026 * S],
    [0.014 * S, 0.15 * S], [0, 0.15 * S]
  ], 14);
  const rackBase = markNamedPart(makeMesh('cone_display_stand', rackBaseGeo, matBrass));
  rackBase.position.set(L.rackX, L.counterTopY - 0.006 * S, L.rackZ);
  bodyGroup.add(rackBase);
  rackBaseGeo.dispose();

  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.020 * S, 0.066 * S, 0.007 * S, 1, 2.6));
  const rackBar = makeMesh('cone_display_bar', rackBarGeo, matCream);
  rackBar.position.set(L.rackX, L.counterTopY + 0.145 * S, L.rackZ);
  bodyGroup.add(rackBar);
  rackBarGeo.dispose();

  const coneStickGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.016 * S, 0.16 * S], [0, 0.16 * S]
  ], 10);
  const flossMats = [matFlossA, matFlossB, matFlossC];
  for (let i = 0; i < 3; i++) {
    const cx = L.rackX + (i - 1) * 0.088 * S;
    const cz = L.rackZ;
    const tiltX = (rand() - 0.5) * 0.06;
    const tiltZ = (i - 1) * -0.07 + (rand() - 0.5) * 0.04;

    const coneGrp = makeGroup(`cotton_candy_cone_${i + 1}`);
    coneGrp.position.set(cx, L.counterTopY + 0.065 * S, cz);
    coneGrp.rotation.set(tiltX, i * 0.8, tiltZ);
    bodyGroup.add(coneGrp);

    const stick = makeMesh(`cone_paper_${i + 1}`, coneStickGeo, matPaper);
    coneGrp.add(stick);

    const puffGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.4, scaleX: 0.96, scaleY: 1.24, scaleZ: 0.96, seed: 31 + i * 11
    });
    const puff = markNamedPart(makeMesh(`cotton_candy_puff_${i + 1}`, puffGeo, flossMats[i]));
    puff.position.set(0, 0.195 * S, 0);
    coneGrp.add(puff);
    puffGeo.dispose();
  }
  coneStickGeo.dispose();

  const jarGlassGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.018 * S], [0.040 * S, 0.095 * S],
    [0.028 * S, 0.112 * S], [0.028 * S, 0.122 * S], [0, 0.122 * S]
  ], 14);
  const jarFillGeo = makeLatheProfile([
    [0, 0.008 * S], [0.031 * S, 0.008 * S], [0.031 * S, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const jarLidGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.018 * S], [0.026 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  for (let j = 0; j < 3; j++) {
    const jx = L.rackX + (j - 1) * 0.092 * S;
    const jz = -L.cartD * 0.5 + 0.095 * S;
    const fill = makeMesh(`sugar_jar_fill_${j + 1}`, jarFillGeo, flossMats[j]);
    fill.position.set(jx, L.counterTopY - 0.004 * S, jz);
    bodyGroup.add(fill);

    const jar = makeMesh(`sugar_jar_glass_${j + 1}`, jarGlassGeo, matGlass, false);
    jar.position.set(jx, L.counterTopY - 0.004 * S, jz);
    bodyGroup.add(jar);

    const jLid = makeMesh(`sugar_jar_lid_${j + 1}`, jarLidGeo, matBrass);
    jLid.position.set(jx, L.counterTopY + 0.114 * S, jz);
    bodyGroup.add(jLid);
  }
  jarGlassGeo.dispose();
  jarFillGeo.dispose();
  jarLidGeo.dispose();

  let canopyGroup = null;
  if (hasCanopy) {
    canopyGroup = makeGroup('cart_canopy_group');
    animGroup.add(canopyGroup);

    const postH = L.canopyBaseY - L.counterTopY + 0.03 * S;
    const postGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.026 * S, 0.036 * S],
      [0.016 * S, 0.056 * S],
      [0.015 * S, postH * 0.50],
      [0.022 * S, postH * 0.52],
      [0.015 * S, postH * 0.54],
      [0.015 * S, postH - 0.04 * S],
      [0.024 * S, postH - 0.02 * S],
      [0.024 * S, postH],
      [0, postH]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * L.postX, L.counterTopY - 0.010 * S, sz * L.postZ);
        canopyGroup.add(post);
      }
    }
    postGeo.dispose();

    const frameBarXGeo = makeRoundedBox(L.postX * 2 + 0.03 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.6);
    const frameBarZGeo = makeRoundedBox(0.026 * S, 0.026 * S, L.postZ * 2 - 0.01 * S, 0.006 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
      const fbX = makeMesh(`canopy_rail_x_${sz > 0 ? 'f' : 'b'}`, frameBarXGeo, matBrass);
      fbX.position.set(0, L.canopyBaseY, sz * L.postZ);
      canopyGroup.add(fbX);
    }
    for (const sx of [-1, 1]) {
      const fbZ = makeMesh(`canopy_rail_z_${sx > 0 ? 'l' : 'r'}`, frameBarZGeo, matBrass);
      fbZ.position.set(sx * L.postX, L.canopyBaseY + 0.010 * S, 0);
      canopyGroup.add(fbZ);
    }
    frameBarXGeo.dispose();
    frameBarZGeo.dispose();

    const stripeCount = 7;
    const stripeW = L.canopyW / stripeCount;
    const halfD = L.canopyD * 0.5;
    const slopeProfile = [
      [-halfD, 0],
      [0, L.canopyPeakH],
      [halfD, 0],
      [halfD, -0.024 * S],
      [0, L.canopyPeakH - 0.026 * S],
      [-halfD, -0.024 * S]
    ];
    const stripeGeo = makeBeveledExtrude(slopeProfile, stripeW - 0.002 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    });
    for (let sIdx = 0; sIdx < stripeCount; sIdx++) {
      const sx = -L.canopyW * 0.5 + stripeW * (sIdx + 0.5);
      const sMesh = makeMesh(`canopy_stripe_${sIdx + 1}`, stripeGeo, sIdx % 2 === 0 ? matStripeA : matStripeB);
      sMesh.position.set(sx, L.canopyBaseY + 0.016 * S, 0);
      canopyGroup.add(sMesh);
    }
    stripeGeo.dispose();

    const gablePts = [[-halfD + 0.01 * S, 0], [0, L.canopyPeakH - 0.01 * S], [halfD - 0.01 * S, 0]];
    const gableGeo = makeBeveledExtrude(gablePts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`canopy_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCream);
      gable.position.set(sx * (L.canopyW * 0.5 - 0.016 * S), L.canopyBaseY + 0.012 * S, 0);
      canopyGroup.add(gable);
    }
    gableGeo.dispose();

    const valanceH = 0.11 * S;
    const scallopGeo = makeLatheProfile([
      [0, 0], [stripeW * 0.46, 0.008 * S], [stripeW * 0.48, valanceH], [0, valanceH]
    ], 10);
    for (const sz of [-1, 1]) {
      for (let vIdx = 0; vIdx < stripeCount; vIdx++) {
        const vx = -L.canopyW * 0.5 + stripeW * (vIdx + 0.5);
        const tab = makeMesh(`canopy_valance_${sz > 0 ? 'f' : 'b'}_${vIdx + 1}`, scallopGeo, vIdx % 2 === 0 ? matStripeA : matStripeB);
        tab.scale.set(1.0, 1.0, 0.24);
        tab.position.set(vx, L.canopyBaseY - valanceH + 0.010 * S, sz * (halfD - 0.012 * S));
        canopyGroup.add(tab);
      }
    }
    scallopGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.03 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const ridgeMesh = markNamedPart(makeMesh('canopy_ridge_bar', ridgeGeo, matBrass));
    ridgeMesh.position.set(0, L.canopyBaseY + L.canopyPeakH + 0.016 * S, 0);
    canopyGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.012 * S, 0.022 * S], [0.032 * S, 0.052 * S],
      [0.024 * S, 0.078 * S], [0.008 * S, 0.092 * S], [0, 0.098 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.position.set(sx * (L.canopyW * 0.5 - 0.02 * S), L.canopyBaseY + L.canopyPeakH + 0.022 * S, 0);
      canopyGroup.add(finial);
    }
    finialGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
    const bulbSocketGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.016 * S, 8);
    const bulbCountFront = 5;
    for (let b = 0; b < bulbCountFront; b++) {
      const bx = -L.canopyW * 0.42 + (b / (bulbCountFront - 1)) * (L.canopyW * 0.84);
      const bSock = makeMesh(`marquee_bulb_socket_f_${b + 1}`, bulbSocketGeo, matIron);
      bSock.position.set(bx, L.canopyBaseY - 0.010 * S, halfD + 0.004 * S);
      canopyGroup.add(bSock);

      const bulb = makeMesh(`marquee_bulb_f_${b + 1}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, L.canopyBaseY - 0.028 * S, halfD + 0.004 * S);
      canopyGroup.add(bulb);
    }
    for (const sx of [-1, 1]) {
      for (const sz of [-0.18, 0.18]) {
        const bSock = makeMesh(`marquee_bulb_socket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bulbSocketGeo, matIron);
        bSock.position.set(sx * (L.canopyW * 0.5 + 0.004 * S), L.canopyBaseY - 0.010 * S, sz * S);
        canopyGroup.add(bSock);

        const bulb = makeMesh(`marquee_bulb_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bulbGeo, matBulb, false);
        bulb.position.set(sx * (L.canopyW * 0.5 + 0.004 * S), L.canopyBaseY - 0.028 * S, sz * S);
        canopyGroup.add(bulb);
      }
    }
    bulbGeo.dispose();
    bulbSocketGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.bowlX, L.panBaseY + 0.075 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.rackX, L.counterTopY + 0.015 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rackX, L.counterTopY + 0.25 * S, L.rackZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(bodyGroup, {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (canopyGroup) {
    addAutoCollider(canopyGroup, {
      name: 'col_cart_canopy',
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