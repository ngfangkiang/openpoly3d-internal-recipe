// Asset: helium_balloon_cart | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festive carnival pushcart with hollow storage bay, hinged lid, helium tank & swaying balloon bouquet.
// Rig: hinge_mechanism (lid_pivot, wheel_l/r_pivot, balloon_bouquet_pivot) | Align: bottom-only

export const meta = {
  id: 'helium_balloon_cart',
  name: 'Helium Balloon Cart',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'carnival_vendor', 'customizable_colorway'],
  sceneTags: ['holiday', 'carnival', 'festival', 'balloon', 'cart', 'vendor', 'party', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow cart storage bay for extra ribbon spools, balloon packs, or pickups',
    top_stack: 'Top center of hinged countertop lid for cashbox, small props, or treats',
    slot_1: 'Rear vendor side shelf for small carnival accessories or ticket rolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'pastel_fair', 'mint_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    balloonCount: {
      type: 'integer',
      group: 'structure',
      default: 8,
      min: 5,
      max: 11,
      step: 1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Carnival Cart',
      values: { colorway: 'carnival_red', accentColor: '', balloonCount: 8, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Cart',
      values: { colorway: 'mint_vintage', accentColor: '', balloonCount: 5, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Festival Pavilion Cart',
      values: { colorway: 'pastel_fair', accentColor: '', balloonCount: 11, hasCanopy: true, openAmount: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Carnival Glow',
      values: { colorway: 'carnival_red', accentColor: '#FF9E2C', balloonCount: 9, hasCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Street Vendor Open Deck',
      values: { colorway: 'pastel_fair', accentColor: '#FF3B6B', balloonCount: 7, hasCanopy: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'carnival_popcorn_cart',
    'festival_ticket_booth',
    'wooden_prize_wheel',
    'festive_lantern_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'pastel_fair', 'mint_vintage'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const balloonCount = clampInt(options.balloonCount, 5, 11, 8);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, balloonCount, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    carnival_red: {
      body: '#C93B4B',
      cream: '#FFF6E5',
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      brass: '#D4A24C',
      iron: '#3A414A',
      tank: '#2F6FD6',
      stripeA: '#C93B4B',
      stripeB: '#FFF6E5',
      bulb: '#FF9E2C',
      balloons: ['#E83F5B', '#FFD147', '#35A7FF', '#45C486', '#FF7A3D']
    },
    pastel_fair: {
      body: '#E883A4',
      cream: '#FFF7EC',
      wood: '#A9784E',
      darkWood: '#775132',
      brass: '#E0B45A',
      iron: '#454C59',
      tank: '#52B2CF',
      stripeA: '#E883A4',
      stripeB: '#FFF7EC',
      bulb: '#FFB347',
      balloons: ['#FF85A1', '#FFE066', '#70D6FF', '#95D5B2', '#C77DFF']
    },
    mint_vintage: {
      body: '#3B9C86',
      cream: '#F8F1DE',
      wood: '#8F5E38',
      darkWood: '#5E3B20',
      brass: '#D9A84E',
      iron: '#363D47',
      tank: '#D66853',
      stripeA: '#3B9C86',
      stripeB: '#F8F1DE',
      bulb: '#FF9E2C',
      balloons: ['#FF5E5B', '#FFCB47', '#38B6FF', '#58C996', '#FF8C42']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const bulbHex = resolveHex(accentColor, pal.bulb);
  const heroBalloonHex = resolveHex(accentColor, pal.balloons[0]);

  const S = scaleVal;
  const rWheel = 0.255 * S;
  const wheelTireW = 0.048 * S;
  const cartW = 1.04 * S;
  const cartD = 0.64 * S;
  const cartH = 0.48 * S;
  const chassisThick = 0.056 * S;
  const axleZ = -0.02 * S;
  const chassisY = rWheel + 0.052 * S;
  const bodyCenterY = chassisY + chassisThick * 0.5 + cartH * 0.5;
  const deckY = chassisY + chassisThick * 0.5 + cartH;
  const wheelX = cartW * 0.5 + wheelTireW * 0.5 + 0.036 * S;
  const postInsetX = 0.036 * S;
  const postInsetZ = 0.036 * S;
  const rPost = 0.018 * S;
  const lidW = cartW - 0.165 * S;
  const lidD = cartD - 0.145 * S;
  const lidThick = 0.036 * S;
  const lidHingeY = deckY + 0.008 * S;
  const lidHingeZ = -lidD * 0.5;
  const canopyEaveY = deckY + 0.88 * S;
  const canopyRidgeY = canopyEaveY + 0.23 * S;
  const canopyW = cartW + 0.22 * S;
  const canopyD = cartD + 0.20 * S;
  const rTank = 0.088 * S;
  const tankH = 0.54 * S;
  const tankX = -(cartW * 0.5 + rTank + 0.038 * S);
  const tankBaseY = chassisY + 0.01 * S;
  const tankZ = -0.06 * S;
  const rGauge = 0.026 * S;
  const tetherX = cartW * 0.5 - postInsetX;
  const tetherY = hasCanopy ? canopyEaveY - 0.10 * S : deckY + 0.56 * S;
  const tetherZ = cartD * 0.5 - postInsetZ;
  const bouquetBaseY = hasCanopy ? canopyRidgeY + 0.34 * S : deckY + 1.02 * S;
  const rBalloon = 0.145 * S;

  const L = strictLayout({
    S, rWheel, wheelTireW, cartW, cartD, cartH, chassisThick, axleZ,
    chassisY, bodyCenterY, deckY, wheelX, postInsetX, postInsetZ, rPost,
    lidW, lidD, lidThick, lidHingeY, lidHingeZ,
    canopyEaveY, canopyRidgeY, canopyW, canopyD,
    rTank, tankH, tankX, tankBaseY, tankZ, rGauge,
    tetherX, tetherY, tetherZ, bouquetBaseY, rBalloon,
    balloonCount, hasCanopy
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, weathering: 'subtle'
  });
  const matCream = makeMat('mat_cart_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.48, metalness: 0.02
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_cart_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matTank = makeMat('mat_helium_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.72
  });
  const matStripeA = makeMat('mat_canopy_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripeB = makeMat('mat_canopy_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRibbon = makeMat('mat_balloon_ribbon', 'cloth_accent', {
    color: '#FFF4E0', roughness: 0.62, metalness: 0.02
  });
  const matBulb = makeMat('mat_carnival_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.08,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.15,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const balloonMats = pal.balloons.map((hex, i) => makeMat(`mat_balloon_${i}`, 'cloth_accent', {
    color: i === 0 ? heroBalloonHex : hex,
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    surfaceFinish: 'glossy'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const bHex = rHex(applied.accentColor, p.bulb);
    const hHex = rHex(applied.accentColor, p.balloons[0]);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_dark_wood) matByName.mat_cart_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_helium_tank) matByName.mat_helium_tank.color.set(p.tank);
    if (matByName.mat_canopy_stripe_a) matByName.mat_canopy_stripe_a.color.set(p.stripeA);
    if (matByName.mat_canopy_stripe_b) matByName.mat_canopy_stripe_b.color.set(p.stripeB);
    p.balloons.forEach((hex, idx) => {
      const m = matByName[`mat_balloon_${idx}`];
      if (m) m.color.set(idx === 0 ? hHex : hex);
    });
    if (matByName.mat_carnival_bulb) {
      matByName.mat_carnival_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_carnival_bulb, bHex, 0.15);
      setNightEmissive(matByName.mat_carnival_bulb, bHex, 1.45);
    }
  });

  // --- 1. Chassis Frame, Undercarriage, Front Legs & Spoked Wheels ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.05 * S, L.chassisThick, L.cartD + 0.05 * S, 0.014 * S, 2, smooth));
  const chassisMesh = markNamedPart(makeMesh('cart_chassis', chassisGeo, matDarkWood));
  chassisMesh.position.set(0, L.chassisY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.cartW, L.cartH, L.cartD, 0.052 * S, L.cartH * 0.70, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cart_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.032 * S, 0.044 * S, L.cartD + 0.032 * S, 0.010 * S, 2, smooth));
  const deckTrim = makeMesh('cart_deck_trim', trimBandGeo, matCream);
  deckTrim.position.set(0, L.deckY - 0.016 * S, 0);
  animGroup.add(deckTrim);
  trimBandGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cartH + 0.016 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`cart_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matCream);
      cPost.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.cartD * 0.5 - 0.012 * S));
      animGroup.add(cPost);

      const rv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.cartW * 0.5 - 0.010 * S), L.bodyCenterY + L.cartH * 0.36, sz * (L.cartD * 0.5 + 0.012 * S));
      animGroup.add(rv);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front Support Legs (grounded at y = 0)
  const legH = L.chassisY;
  const legProfile = [
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.04 * S],
    [0.020 * S, 0.07 * S], [0.025 * S, legH * 0.55],
    [0.022 * S, legH - 0.03 * S], [0.030 * S, legH + 0.015 * S], [0, legH + 0.015 * S]
  ];
  const legGeo = makeLatheProfile(legProfile, lodSeg(12, 8));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.042 * S], [0, 0.042 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.cartW * 0.36);
    const lz = L.cartD * 0.36;
    const leg = makeMesh(`cart_front_leg_${sx > 0 ? 'l' : 'r'}`, legGeo, matWood);
    leg.position.set(lx, 0, lz);
    animGroup.add(leg);
    const ferrule = makeMesh(`cart_leg_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.position.set(lx, 0, lz);
    animGroup.add(ferrule);
  }
  legGeo.dispose();
  ferruleGeo.dispose();

  // Axle Shaft & Undercarriage Brackets
  const axleShaft = markNamedPart(makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX - 0.02 * S, L.rWheel, L.axleZ],
    [L.wheelX + 0.02 * S, L.rWheel, L.axleZ],
    0.016 * S,
    matIron,
    { radialSeg: 10, parent: animGroup }
  ));
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_axle_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.cartW * 0.40), L.rWheel, L.axleZ],
      [sx * (L.cartW * 0.36), L.chassisY + 0.01 * S, L.axleZ],
      0.018 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Twin Spoked Carnival Wheels (Zeroed Rest Pose pivots)
  const tireGeo = new THREE.TorusGeometry(L.rWheel - L.wheelTireW * 0.45, L.wheelTireW * 0.45, lodSeg(10, 6), lodSeg(24, 14));
  tireGeo.rotateY(Math.PI / 2);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - L.wheelTireW * 0.92, 0.014 * S, lodSeg(8, 6), lodSeg(24, 14));
  rimGeo.rotateY(Math.PI / 2);
  const hubGeo = makeLatheProfile([
    [0, -0.040 * S], [0.036 * S, -0.038 * S], [0.044 * S, -0.018 * S],
    [0.044 * S, 0.018 * S], [0.036 * S, 0.038 * S], [0, 0.040 * S]
  ], lodSeg(12, 8));
  hubGeo.rotateZ(Math.PI / 2);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    wPivot.add(makeMesh(`wheel_${side}_tire`, tireGeo, matRubber));
    wPivot.add(makeMesh(`wheel_${side}_rim`, rimGeo, matBrass));
    wPivot.add(makeMesh(`wheel_${side}_hub`, hubGeo, matBrass));

    const spokeCount = 8;
    const rRimInner = L.rWheel - L.wheelTireW * 0.94;
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2;
      makeStrutBetween(
        `wheel_${side}_spoke_${k}`,
        [0, 0, 0],
        [0, Math.sin(ang) * rRimInner, Math.cos(ang) * rRimInner],
        [0.011 * S, 0.008 * S],
        matWood,
        { embedA: 0.01 * S, embedB: 0.012 * S, radialSeg: 6, parent: wPivot }
      );
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();

  // --- 2. Front Vintage Signboard Decal, Rear Push-Handles & Vendor Shelf ---
  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 58px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HELIUM BALLOONS', w * 0.5, h * 0.40, w - 84);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('★ CARNIVAL EXPRESS ★', w * 0.5, h * 0.70, w - 96);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('cart_front_sign', bodyMesh, matSignDecal, [L.cartW * 0.66, L.cartH * 0.54], {
    face: '+z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Rear Push Handles (-Z) & Rear Vendor Shelf
  const handleY = L.deckY - 0.05 * S;
  const handleBackZ = -(L.cartD * 0.5 + 0.24 * S);
  for (const sx of [-1, 1]) {
    const hx = sx * (L.cartW * 0.30);
    makeStrutBetween(
      `cart_push_arm_${sx > 0 ? 'l' : 'r'}`,
      [hx, handleY - 0.05 * S, -(L.cartD * 0.5 - 0.02 * S)],
      [hx, handleY + 0.02 * S, handleBackZ],
      0.015 * S,
      matBrass,
      { embedA: 0.02 * S, embedB: 0.01 * S, radialSeg: 8, parent: animGroup }
    );
  }
  const pushBar = markNamedPart(makeStrutBetween(
    'cart_push_bar',
    [-L.cartW * 0.33, handleY + 0.02 * S, handleBackZ],
    [L.cartW * 0.33, handleY + 0.02 * S, handleBackZ],
    0.018 * S,
    matWood,
    { radialSeg: 10, parent: animGroup }
  ));

  const rearShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.42, 0.028 * S, 0.14 * S, 0.008 * S, 1, 2.6));
  const rearShelf = makeMesh('cart_rear_shelf', rearShelfGeo, matWood);
  rearShelf.position.set(0, L.bodyCenterY - 0.04 * S, -(L.cartD * 0.5 + 0.068 * S));
  animGroup.add(rearShelf);
  rearShelfGeo.dispose();

  // --- 3. Interior Ribbon Spools & Hinged Countertop Lid (`lid_pivot`) ---
  const spoolGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.012 * S],
    [0.028 * S, 0.014 * S], [0.028 * S, 0.076 * S],
    [0.052 * S, 0.078 * S], [0.052 * S, 0.090 * S], [0, 0.090 * S]
  ], lodSeg(12, 8));
  const spoolY = L.bodyCenterY - L.cartH * 0.18;
  for (const [idx, sxOff, szOff, matIdx] of [[1, -0.22, 0.04, 0], [2, -0.06, -0.05, 1], [3, 0.12, 0.03, 2]]) {
    const sp = makeMesh(`cart_ribbon_spool_${idx}`, spoolGeo, balloonMats[matIdx % balloonMats.length]);
    sp.position.set(sxOff * S, spoolY, szOff * S);
    sp.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(sp);
  }
  spoolGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.012 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('cart_counter_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidInsetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.08 * S, 0.012 * S, L.lidD - 0.08 * S, 0.005 * S, 1, 2.5));
  const lidInset = makeMesh('cart_lid_inlay', lidInsetGeo, matCream);
  lidInset.position.set(0, L.lidThick + 0.004 * S, L.lidD * 0.5);
  lidOffset.add(lidInset);
  lidInsetGeo.dispose();

  // Lid Front Brass Pull Handle & Hinges
  const handleLoopGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12, Math.PI);
  const lidHandle = makeMesh('cart_lid_handle', handleLoopGeo, matBrass);
  lidHandle.position.set(0, L.lidThick * 0.5, L.lidD + 0.006 * S);
  lidHandle.rotation.x = Math.PI * 0.5;
  lidOffset.add(lidHandle);
  handleLoopGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.064 * S, 8);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const hb = makeMesh(`cart_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matBrass);
    hb.position.set(sx * (L.lidW * 0.32), 0.006 * S, 0.002 * S);
    lidOffset.add(hb);
  }
  hingeBarrelGeo.dispose();

  // --- 4. Side-Mounted Pressurized Helium Tank (-X Asymmetric Hero Focal) ---
  const tankCylH = L.tankH * 0.72;
  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.94, 0],
    [L.rTank, 0.016 * S],
    [L.rTank, tankCylH],
    [L.rTank * 0.92, tankCylH + 0.055 * S],
    [L.rTank * 0.68, tankCylH + 0.105 * S],
    [L.rTank * 0.34, L.tankH - 0.025 * S],
    [L.rTank * 0.24, L.tankH],
    [0, L.tankH]
  ], lodSeg(18, 10));
  const tankMesh = markNamedPart(makeMesh('helium_tank_cylinder', tankGeo, matTank));
  tankMesh.position.set(L.tankX, L.tankBaseY, L.tankZ);
  animGroup.add(tankMesh);
  tankGeo.dispose();

  // Tank Cradle Floor & Twin Cinch Straps bridging to Cart Body
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.1, 0.032 * S, L.rTank * 2.1, 0.008 * S, 1, 2.5));
  const tankCradle = makeMesh('helium_tank_cradle', cradleGeo, matIron);
  tankCradle.position.set(L.tankX + 0.02 * S, L.tankBaseY - 0.010 * S, L.tankZ);
  animGroup.add(tankCradle);
  cradleGeo.dispose();

  const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.009 * S, 6, lodSeg(18, 12));
  strapGeo.rotateX(Math.PI / 2);
  for (const [si, sy] of [[1, 0.14 * S], [2, 0.34 * S]]) {
    const strap = makeMesh(`helium_tank_strap_${si}`, strapGeo, matBrass);
    strap.position.set(L.tankX, L.tankBaseY + sy, L.tankZ);
    animGroup.add(strap);
    makeStrutBetween(
      `helium_tank_brace_${si}`,
      [L.tankX + L.rTank * 0.8, L.tankBaseY + sy, L.tankZ],
      [-(L.cartW * 0.5 - 0.018 * S), L.tankBaseY + sy, L.tankZ],
      0.012 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );
  }
  strapGeo.dispose();

  // Tank Brass Valve, Wheel, Pressure Gauge & Coiled Nozzle Hose
  const valveY = L.tankBaseY + L.tankH;
  const valveStem = makeMesh('helium_valve_stem', new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.075 * S, 10), matBrass);
  valveStem.position.set(L.tankX, valveY + 0.032 * S, L.tankZ);
  animGroup.add(valveStem);

  const valveWheel = makeMesh('helium_valve_wheel', new THREE.TorusGeometry(0.034 * S, 0.007 * S, 8, 14), matIron);
  valveWheel.rotation.x = Math.PI / 2;
  valveWheel.position.set(L.tankX, valveY + 0.072 * S, L.tankZ);
  animGroup.add(valveWheel);

  const gaugeBezelGeo = makeLatheProfile([
    [0, -0.010 * S], [L.rGauge, -0.010 * S], [L.rGauge, 0.010 * S], [0, 0.010 * S]
  ], lodSeg(14, 10));
  gaugeBezelGeo.rotateX(Math.PI / 2);
  const gaugeBezel = markNamedPart(makeMesh('helium_pressure_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.position.set(L.tankX, valveY + 0.035 * S, L.tankZ + 0.034 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E83F5B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.05 });

  mountSurfaceDecal('helium_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hosePts = [
    [L.tankX + 0.015 * S, valveY + 0.032 * S, L.tankZ],
    [L.tankX + 0.08 * S, valveY - 0.04 * S, L.tankZ + 0.08 * S],
    [-(L.cartW * 0.44), L.deckY + 0.08 * S, L.tankZ + 0.14 * S],
    [-(L.cartW * 0.42), L.deckY + 0.03 * S, L.tankZ + 0.18 * S]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.008 * S, lodSeg(14, 10), 6, { capEnds: true });
  const hoseMesh = makeMesh('helium_filler_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // --- 5. Canopy Structure OR Open-Top Stanchion Rail (`hasCanopy`) ---
  if (L.hasCanopy) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * (L.cartW * 0.5 - L.postInsetX);
        const pz = sz * (L.cartD * 0.5 - L.postInsetZ);
        makeStrutBetween(
          `canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, L.deckY - 0.02 * S, pz],
          [px, L.canopyEaveY + 0.02 * S, pz],
          L.rPost,
          matBrass,
          { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
        );
      }
    }

    // Striped Gabled Awning Panels (6 alternating stripes along X)
    const stripeCount = 6;
    const stripeW = L.canopyW / stripeCount;
    const slopeHalfD = L.canopyD * 0.5;
    const roofRise = L.canopyRidgeY - L.canopyEaveY;
    const slopeLen = Math.hypot(slopeHalfD, roofRise) + 0.02 * S;
    const slopeAng = Math.atan2(roofRise, slopeHalfD);

    const roofPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripeW + 0.004 * S, 0.028 * S, slopeLen, 0.006 * S, 1, 2.4));
    const valanceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-stripeW * 0.49, 0.06 * S], [stripeW * 0.49, 0.06 * S], [stripeW * 0.44, -0.02 * S], [0, -0.065 * S], [-stripeW * 0.44, -0.02 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));

    for (let i = 0; i < stripeCount; i++) {
      const sxCenter = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
      const sMat = i % 2 === 0 ? matStripeA : matStripeB;
      for (const sz of [-1, 1]) {
        const panel = makeMesh(`canopy_roof_${i}_${sz > 0 ? 'f' : 'b'}`, roofPanelGeo, sMat);
        panel.position.set(sxCenter, (L.canopyEaveY + L.canopyRidgeY) * 0.5, sz * (slopeHalfD * 0.5));
        panel.rotation.x = sz * slopeAng;
        animGroup.add(panel);

        const val = makeMesh(`canopy_valance_${i}_${sz > 0 ? 'f' : 'b'}`, valanceGeo, sMat);
        val.position.set(sxCenter, L.canopyEaveY - 0.048 * S, sz * (L.canopyD * 0.5 - 0.010 * S));
        animGroup.add(val);
      }
    }
    roofPanelGeo.dispose();
    valanceGeo.dispose();

    // Ridge Beam & Brass Finials
    const ridgeBeam = markNamedPart(makeStrutBetween(
      'canopy_ridge_beam',
      [-L.canopyW * 0.5, L.canopyRidgeY, 0],
      [L.canopyW * 0.5, L.canopyRidgeY, 0],
      0.020 * S,
      matBrass,
      { radialSeg: 10, parent: animGroup }
    ));
    const finialGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.012 * S, 0.025 * S], [0.026 * S, 0.055 * S], [0.010 * S, 0.095 * S], [0, 0.115 * S]
    ], lodSeg(10, 8));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`canopy_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * (L.canopyW * 0.48), L.canopyRidgeY + 0.008 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();

    // Warm Carnival String Bulbs tucked under Front & Rear Eaves
    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const sz of [-1, 1]) {
      for (let b = 0; b < 4; b++) {
        const bx = -L.canopyW * 0.34 + b * (L.canopyW * 0.68 / 3);
        const bulb = makeMesh(`carnival_bulb_${sz > 0 ? 'f' : 'b'}_${b}`, bulbGeo, matBulb, false);
        bulb.position.set(bx, L.canopyEaveY - 0.032 * S, sz * (L.canopyD * 0.5 - 0.045 * S));
        animGroup.add(bulb);
      }
    }
    bulbGeo.dispose();
  } else {
    // Open-Top Brass Tether Stanchion & Corner Lanterns
    makeStrutBetween(
      'tether_stanchion_post',
      [L.tetherX, L.deckY - 0.02 * S, L.tetherZ],
      [L.tetherX, L.tetherY + 0.06 * S, L.tetherZ],
      L.rPost,
      matBrass,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );
    const openBulbGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const postX = sx * (L.cartW * 0.5 - L.postInsetX);
      const postZ = L.cartD * 0.5 - L.postInsetZ;
      if (sx < 0) {
        makeStrutBetween(
          'front_lantern_post',
          [postX, L.deckY - 0.02 * S, postZ],
          [postX, L.deckY + 0.24 * S, postZ],
          0.015 * S,
          matBrass,
          { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
      }
      const lanternBulb = makeMesh(`open_cart_bulb_${sx > 0 ? 'l' : 'r'}`, openBulbGeo, matBulb, false);
      lanternBulb.position.set(postX, sx > 0 ? L.tetherY + 0.078 * S : L.deckY + 0.258 * S, postZ);
      animGroup.add(lanternBulb);
    }
    openBulbGeo.dispose();
  }

  // Brass Tie-Off Ring at Tether Anchor
  const tieRing = makeMesh('balloon_tie_ring', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12), matBrass);
  tieRing.position.set(L.tetherX, L.tetherY, L.tetherZ);
  animGroup.add(tieRing);

  // --- 6. Swaying Helium Balloon Bouquet (`balloon_bouquet_pivot`) ---
  const balloonPivot = markNamedPart(mountPivotAtLocal('balloon_bouquet_pivot', animGroup, [L.tetherX, L.tetherY, L.tetherZ], {
    role: 'idle_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
  }));

  const balloonH = L.rBalloon * 2.38;
  const balloonGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.006 * S],
    [0.009 * S, 0.024 * S],
    [L.rBalloon * 0.42, balloonH * 0.16],
    [L.rBalloon * 0.84, balloonH * 0.38],
    [L.rBalloon, balloonH * 0.58],
    [L.rBalloon * 0.94, balloonH * 0.76],
    [L.rBalloon * 0.66, balloonH * 0.91],
    [L.rBalloon * 0.28, balloonH * 0.985],
    [0, balloonH]
  ], lodSeg(16, 10));

  const goldenAngle = 2.3999632;
  const baseRelY = L.bouquetBaseY - L.tetherY;
  const placedCenters = [];

  for (let i = 0; i < L.balloonCount; i++) {
    const tierFrac = L.balloonCount > 1 ? i / (L.balloonCount - 1) : 0.5;
    const isApex = i === 0;
    const ang = i * goldenAngle + 0.4;
    let ringR = isApex ? 0.02 * S : (0.19 + 0.20 * Math.sqrt(tierFrac)) * S;
    let bx = Math.cos(ang) * ringR - (L.hasCanopy ? 0.12 * S : 0.08 * S);
    let bz = Math.sin(ang) * ringR - 0.08 * S;
    let by = baseRelY + (isApex ? 0.36 * S : (0.28 - tierFrac * 0.24) * S);

    // Analytical non-overlapping spacing check against already placed balloons
    const minDist = L.rBalloon * 2.12;
    for (let pass = 0; pass < 3; pass++) {
      for (const prev of placedCenters) {
        const dx = bx - prev[0];
        const dy = by - prev[1];
        const dz = bz - prev[2];
        const dist = Math.hypot(dx, dy, dz) || 0.001;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.65;
          bx += (dx / dist) * push;
          by += (dy / dist) * push + 0.02 * S;
          bz += (dz / dist) * push;
        }
      }
    }
    placedCenters.push([bx, by, bz]);

    const bMesh = makeMesh(`helium_balloon_${i + 1}`, balloonGeo, balloonMats[i % balloonMats.length]);
    bMesh.position.set(bx, by, bz);
    bMesh.rotation.set(-bz * 0.35, (rand() - 0.5) * 0.6, bx * 0.35);
    balloonPivot.add(bMesh);

    const ribbonPts = [
      [0, 0, 0],
      [bx * 0.32, by * 0.36, bz * 0.32],
      [bx * 0.72, by * 0.72, bz * 0.72],
      [bx, by + 0.012 * S, bz]
    ];
    const rGeo = makeTaperedTube(ribbonPts, 0.0045 * S, lodSeg(10, 6), 5, { capEnds: true });
    const rMesh = makeMesh(`helium_ribbon_${i + 1}`, rGeo, matRibbon, false);
    balloonPivot.add(rMesh);
    rGeo.dispose();
  }
  balloonGeo.dispose();

  // --- 7. Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bodyCenterY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.010 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.bodyCenterY - 0.026 * S, -(L.cartD * 0.5 + 0.068 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, bodyMesh, tankMesh, pushBar, axleShaft], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (L.hasCanopy) {
    addCollider({
      name: 'col_cart_canopy',
      type: 'box',
      parentNode: animGroup,
      center: [0, (L.canopyEaveY + L.canopyRidgeY) * 0.5, 0],
      halfExtents: [L.canopyW * 0.5, (L.canopyRidgeY - L.canopyEaveY) * 0.5 + 0.06 * S, L.canopyD * 0.5],
      layer: 'prop'
    });
  }

  addCollider({
    name: 'col_balloon_bouquet',
    type: 'sphere',
    parentNode: balloonPivot,
    center: [-0.10 * S, baseRelY + 0.24 * S, -0.06 * S],
    radius: 0.44 * S,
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