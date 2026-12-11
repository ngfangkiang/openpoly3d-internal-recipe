// Asset: sugar_spun_cart | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted vinyl-chibi carnival spun-sugar pushcart with hinged dome, rotary floss head, spoked wheels & optional striped awning.

export const meta = {
  id: 'sugar_spun_cart',
  name: 'Sugar Spun Cart',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['carnival', 'festival', 'holiday', 'cotton_candy', 'sugar_cart', 'street_food', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the stainless floss basin for spun-sugar clouds or steam VFX',
    top_stack: 'Crown of the hinged sneeze-guard dome for small carnival toppers',
    slot_1: 'Right countertop serving spot for cotton candy cones or sweet jars'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_pink',
      options: ['carnival_pink', 'mint_fairground', 'royal_circus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.90,
      max: 1.36,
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
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Carnival Pink Pushcart',
      values: { colorway: 'carnival_pink', accentColor: '', cartWidth: 1.12, hasCanopy: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Cart',
      values: { colorway: 'mint_fairground', accentColor: '', cartWidth: 0.90, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Circus Cart',
      values: { colorway: 'royal_circus', accentColor: '', cartWidth: 1.36, hasCanopy: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Fairground Glow',
      values: { colorway: 'carnival_pink', accentColor: '#FF9E2C', cartWidth: 1.16, hasCanopy: true, openAmount: 0.50, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Mint Counter Cart',
      values: { colorway: 'mint_fairground', accentColor: '#00E5FF', cartWidth: 1.28, hasCanopy: false, openAmount: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carnival_popcorn_wagon',
    'festive_balloon_bundle',
    'holiday_string_lamp_post',
    'fairground_ticket_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_pink', 'mint_fairground', 'royal_circus'], 'carnival_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.90, 1.36, 1.12);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasCanopy, openAmount, nightMode, scale: scaleVal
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
    carnival_pink: {
      body: '#F26B8A', trim: '#FFF6E5', stripeA: '#F26B8A', stripeB: '#FFF6E5',
      brass: '#D4A24C', steel: '#C4D0DC', wood: '#9C6B3F', rubber: '#323842',
      flossA: '#FF9EBB', flossB: '#8CE6D9', flossC: '#FFE58F', bulb: '#FF9E2C'
    },
    mint_fairground: {
      body: '#4EC2B4', trim: '#FFF6E5', stripeA: '#4EC2B4', stripeB: '#FFF6E5',
      brass: '#D4A24C', steel: '#C4D0DC', wood: '#9C6B3F', rubber: '#323842',
      flossA: '#FF9EBB', flossB: '#9ED8FF', flossC: '#FFF0A5', bulb: '#FFD166'
    },
    royal_circus: {
      body: '#C93B4B', trim: '#FFF6E5', stripeA: '#C93B4B', stripeB: '#FFF6E5',
      brass: '#E6B84C', steel: '#C4D0DC', wood: '#6E4726', rubber: '#2E333B',
      flossA: '#FFA3C4', flossB: '#7EC8F8', flossC: '#FFE07D', bulb: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_pink;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.66 * S;
  const rWheel = 0.27 * S;
  const tireTube = 0.032 * S;
  const wheelZ = 0.08 * S;
  const wheelX = cartW * 0.5 + 0.068 * S;
  const chassisBotY = rWheel + 0.035 * S;
  const bodyH = 0.60 * S;
  const counterThick = 0.042 * S;
  const counterTopY = chassisBotY + bodyH + counterThick;
  const basinX = -cartW * 0.14;
  const basinZ = -0.02 * S;
  const rBasin = Math.min(0.245 * S, cartW * 0.24);
  const basinPedH = 0.075 * S;
  const basinWallH = 0.135 * S;
  const basinRimY = counterTopY + basinPedH + basinWallH;
  const lidHingeZ = basinZ - rBasin;
  const postInsetX = 0.044 * S;
  const postInsetZ = 0.044 * S;
  const canopyPostH = 0.96 * S;
  const canopyEaveY = counterTopY + canopyPostH;
  const canopyPeakH = 0.25 * S;
  const rPost = 0.017 * S;

  const L = strictLayout({
    S, cartW, cartD, rWheel, tireTube, wheelZ, wheelX,
    chassisBotY, bodyH, counterThick, counterTopY,
    basinX, basinZ, rBasin, basinPedH, basinWallH, basinRimY, lidHingeZ,
    postInsetX, postInsetZ, canopyPostH, canopyEaveY, canopyPeakH, rPost,
    hasCanopy: hasCanopy ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
  });
  const matAwningA = makeMat('mat_awning_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_awning_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlossA = makeMat('mat_floss_a', 'organic_skin', {
    color: pal.flossA, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matFlossB = makeMat('mat_floss_b', 'organic_skin', {
    color: pal.flossB, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matFlossC = makeMat('mat_floss_c', 'organic_skin', {
    color: pal.flossC, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matBulb = makeMat('mat_cart_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_pink;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_awning_a) matByName.mat_awning_a.color.set(p.stripeA);
    if (matByName.mat_awning_b) matByName.mat_awning_b.color.set(p.stripeB);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_floss_a) matByName.mat_floss_a.color.set(p.flossA);
    if (matByName.mat_floss_b) matByName.mat_floss_b.color.set(p.flossB);
    if (matByName.mat_floss_c) matByName.mat_floss_c.color.set(p.flossC);
    if (matByName.mat_cart_bulb) {
      matByName.mat_cart_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_cart_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_cart_bulb, bHex, 1.55);
    }
  });

  // ---- 1. Undercarriage, Axle, Support Legs & Spoked Wheels ----
  const axleMesh = makeStrutBetween(
    'cart_axle_shaft',
    [-L.wheelX - 0.015 * S, L.rWheel, L.wheelZ],
    [L.wheelX + 0.015 * S, L.rWheel, L.wheelZ],
    0.018 * S,
    matSteel,
    { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(axleMesh);

  const legGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.024 * S], [0.018 * S, 0.038 * S],
    [0.016 * S, L.chassisBotY + 0.018 * S], [0, L.chassisBotY + 0.018 * S]
  ], 10);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.036 * S, 0.018 * S], [0.028 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const wheelTireGeo = new THREE.TorusGeometry(L.rWheel - L.tireTube * 0.82, L.tireTube * 0.85, 10, 24);
  wheelTireGeo.rotateY(Math.PI * 0.5);
  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel - L.tireTube * 1.55, 0.014 * S, 8, 22);
  wheelRimGeo.rotateY(Math.PI * 0.5);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.042 * S], [0.036 * S, -0.042 * S], [0.048 * S, -0.020 * S],
    [0.048 * S, 0.020 * S], [0.034 * S, 0.044 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  wheelHubGeo.rotateZ(-Math.PI * 0.5);
  const spokeLen = L.rWheel - L.tireTube * 1.55 - 0.028 * S;
  const spokeGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, spokeLen, 6);

  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const bx = sgn * (L.cartW * 0.36);
    makeStrutBetween(
      `cart_axle_bracket_${sideTag}`,
      [bx, L.rWheel, L.wheelZ],
      [bx, L.chassisBotY + 0.02 * S, L.wheelZ],
      0.020 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const legX = sgn * (L.cartW * 0.38);
    const legZ = -L.cartD * 0.34;
    const legMesh = makeMesh(`cart_support_leg_${sideTag}`, legGeo, matBrass);
    legMesh.position.set(legX, 0.018 * S, legZ);
    animGroup.add(legMesh);

    const padMesh = makeMesh(`cart_foot_pad_${sideTag}`, footPadGeo, matRubber);
    padMesh.position.set(legX, 0, legZ);
    animGroup.add(padMesh);

    makeStrutBetween(
      `cart_leg_brace_${sideTag}`,
      [legX, L.rWheel * 0.65, legZ],
      [bx, L.rWheel, L.wheelZ],
      0.011 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sgn * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tireM = makeMesh(`wheel_tire_${sideTag}`, wheelTireGeo, matRubber);
    const rimM = makeMesh(`wheel_rim_${sideTag}`, wheelRimGeo, matBody);
    const hubM = makeMesh(`wheel_hub_${sideTag}`, wheelHubGeo, matBrass);
    if (sgn < 0) hubM.rotation.y = Math.PI;
    wPivot.add(tireM, rimM, hubM);

    for (let si = 0; si < 8; si++) {
      const ang = (si / 8) * Math.PI * 2;
      const spoke = makeMesh(`wheel_spoke_${sideTag}_${si}`, spokeGeo, matBrass);
      const rMid = 0.036 * S + spokeLen * 0.5;
      spoke.position.set(0, Math.cos(ang) * rMid, Math.sin(ang) * rMid);
      spoke.rotation.x = ang;
      wPivot.add(spoke);
    }
  }
  legGeo.dispose(); footPadGeo.dispose(); wheelTireGeo.dispose(); wheelRimGeo.dispose(); wheelHubGeo.dispose(); spokeGeo.dispose();

  // ---- 2. Main Cabinet Body, Trim Rails & Countertop ----
  const bodyGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.026 * S, 2, smoothVal, 1.03);
  const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.chassisBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const frontPanelGeo = makeRecessedPanel(L.cartW * 0.78, L.bodyH * 0.72, 0.026 * S, 0.036 * S, 0.012 * S, 0.008 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('cart_front_wainscot', frontPanelGeo, matTrim));
  frontPanel.position.set(0, L.chassisBotY + L.bodyH * 0.50, L.cartD * 0.5 + 0.010 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const sidePanelGeoL = makeRecessedPanel(0.024 * S, L.bodyH * 0.66, L.cartD * 0.68, 0.032 * S, 0.010 * S, 0.007 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('cart_side_wainscot_l', sidePanelGeoL, matTrim);
  sidePanelL.position.set(L.cartW * 0.5 + 0.009 * S, L.chassisBotY + L.bodyH * 0.52, 0);
  animGroup.add(sidePanelL);
  sidePanelGeoL.dispose();

  const sidePanelGeoR = makeRecessedPanel(0.024 * S, L.bodyH * 0.66, L.cartD * 0.68, 0.032 * S, 0.010 * S, 0.007 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('cart_side_wainscot_r', sidePanelGeoR, matTrim);
  sidePanelR.position.set(-L.cartW * 0.5 - 0.009 * S, L.chassisBotY + L.bodyH * 0.52, 0);
  animGroup.add(sidePanelR);
  sidePanelGeoR.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.036 * S, 0.044 * S, L.cartD + 0.036 * S, 0.012 * S, 1, 2.8));
  const skirtMesh = makeMesh('cart_lower_skirt', skirtGeo, matBrass);
  skirtMesh.position.set(0, L.chassisBotY + 0.024 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const counterGeo = makeRoundedBox(L.cartW + 0.064 * S, L.counterThick, L.cartD + 0.064 * S, 0.014 * S, 2, 2.3);
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matTrim));
  counterMesh.position.set(0, L.chassisBotY + L.bodyH + L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.bodyH - 0.01 * S, 0.038 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTrim = makeMesh(`cart_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      cTrim.position.set(sx * (L.cartW * 0.5 - 0.004 * S), L.chassisBotY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.004 * S));
      animGroup.add(cTrim);

      for (const ry of [0.22, 0.78]) {
        const riv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 + 0.010 * S), L.chassisBotY + L.bodyH * ry, sz * (L.cartD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerTrimGeo.dispose(); rivetGeo.dispose();

  // Front Carnival Medallion Decal (+Z)
  const matFrontDecal = makeCanvasDecal('mat_cart_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    const stripeW = w / 10;
    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? '#F26B8A' : '#FFF6E5';
      ctx2d.fillRect(i * stripeW, 0, stripeW, h);
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.roundRect(26, 22, w - 52, h - 44, 24);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPUN SUGAR', w * 0.5, h * 0.44, w - 96);

    ctx2d.fillStyle = '#8B5A32';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRESH CARNIVAL TREATS', w * 0.5, h * 0.72, w - 110);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('cart_front_sign_decal', frontPanel, matFrontDecal, [L.cartW * 0.62, L.bodyH * 0.48], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.011 * S,
    parent: animGroup
  });

  // ---- 3. Vendor Back Side (-Z): Push Handle, Control Gauge & Sliding Supply Drawer ----
  const handleZ = -L.cartD * 0.5 - 0.19 * S;
  const handleY = L.counterTopY + 0.015 * S;
  const handleHalfW = L.cartW * 0.36;
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const armGeo = makeTaperedTube([
      [sgn * handleHalfW, L.chassisBotY + L.bodyH * 0.84, -L.cartD * 0.5 + 0.018 * S],
      [sgn * handleHalfW, L.counterTopY - 0.01 * S, -L.cartD * 0.5 - 0.09 * S],
      [sgn * handleHalfW, handleY, handleZ]
    ], [0.016 * S, 0.015 * S, 0.014 * S], 12, 8);
    const armM = makeMesh(`cart_handle_arm_${sideTag}`, armGeo, matBrass);
    animGroup.add(armM);
    armGeo.dispose();
  }
  const gripGeo = makeLatheProfile([
    [0, -handleHalfW - 0.015 * S], [0.016 * S, -handleHalfW - 0.015 * S],
    [0.022 * S, -handleHalfW + 0.04 * S], [0.024 * S, 0],
    [0.022 * S, handleHalfW - 0.04 * S], [0.016 * S, handleHalfW + 0.015 * S],
    [0, handleHalfW + 0.015 * S]
  ], 12);
  gripGeo.rotateZ(-Math.PI * 0.5);
  const gripMesh = markNamedPart(makeMesh('cart_push_handle_grip', gripGeo, matWood));
  gripMesh.position.set(0, handleY, handleZ);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Vendor Control Panel (-Z upper right)
  const ctrlPanelGeo = makeRecessedPanel(0.24 * S, 0.15 * S, 0.024 * S, 0.020 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const ctrlPanel = markNamedPart(makeMesh('cart_control_panel', ctrlPanelGeo, matSteel));
  ctrlPanel.position.set(-L.cartW * 0.24, L.chassisBotY + L.bodyH * 0.72, -L.cartD * 0.5 - 0.010 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.016 * S], [0.038 * S, 0.018 * S], [0, 0.018 * S]
  ], 16);
  dialBezelGeo.rotateX(-Math.PI * 0.5);
  const dialBezel = makeMesh('cart_temp_dial_bezel', dialBezelGeo, matBrass);
  dialBezel.position.set(-L.cartW * 0.24 - 0.042 * S, L.chassisBotY + L.bodyH * 0.72, -L.cartD * 0.5 - 0.012 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_temp_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3E4652';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#3E4652';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3E4652';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('cart_temp_dial_face', dialBezel, matDialDecal, [0.068 * S, 0.068 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const powerLedGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const powerLed = makeMesh('cart_power_indicator', powerLedGeo, matBulb, false);
  powerLed.position.set(-L.cartW * 0.24 + 0.048 * S, L.chassisBotY + L.bodyH * 0.72, -L.cartD * 0.5 - 0.022 * S);
  animGroup.add(powerLed);
  powerLedGeo.dispose();

  // Pull-Out Sugar Supply Drawer (-Z lower)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_pivot', animGroup, [L.cartW * 0.14, L.chassisBotY + L.bodyH * 0.34, -L.cartD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.22 * S, 0] },
    defaultOpenRatio: 0
  }));
  const drawerFrontGeo = makeRoundedBox(L.cartW * 0.38, L.bodyH * 0.32, 0.032 * S, 0.009 * S, 1, 2.6);
  const drawerFront = makeMesh('cart_drawer_front', drawerFrontGeo, matTrim);
  drawerFront.position.set(0, 0, -0.014 * S);
  drawerPivot.add(drawerFront);
  drawerFrontGeo.dispose();

  const drawerPullGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12, Math.PI);
  const drawerPull = makeMesh('cart_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.rotation.z = Math.PI;
  drawerPull.position.set(0, 0.010 * S, -0.034 * S);
  drawerPivot.add(drawerPull);
  drawerPullGeo.dispose();

  // ---- 4. Hero Floss Machine Basin, Rotary Spinner Head & Hinged Clear Dome ----
  const pedGeo = makeLatheProfile([
    [0, 0], [L.rBasin * 0.78, 0], [L.rBasin * 0.74, 0.024 * S],
    [L.rBasin * 0.62, L.basinPedH + 0.012 * S], [0, L.basinPedH + 0.012 * S]
  ], 20);
  const pedMesh = markNamedPart(makeMesh('floss_motor_pedestal', pedGeo, matBody));
  pedMesh.position.set(L.basinX, L.counterTopY - 0.008 * S, L.basinZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const basinGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin * 0.66, 0],
    [L.rBasin * 0.96, L.basinWallH * 0.38],
    [L.rBasin * 1.02, L.basinWallH * 0.88],
    [L.rBasin * 0.99, L.basinWallH],
    [L.rBasin * 0.92, L.basinWallH],
    [L.rBasin * 0.90, L.basinWallH * 0.86],
    [L.rBasin * 0.84, L.basinWallH * 0.36],
    [L.rBasin * 0.56, 0.026 * S],
    [0, 0.026 * S]
  ], 26);
  const basinMesh = markNamedPart(makeMesh('floss_spinning_basin', basinGeo, matSteel));
  basinMesh.position.set(L.basinX, L.counterTopY + L.basinPedH, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Rotary Sugar Spinner Head (autonomous rotary joint inside basin)
  const spinnerPivot = markNamedPart(mountPivotAtLocal('spinner_head_pivot', animGroup, [L.basinX, L.counterTopY + L.basinPedH + 0.026 * S, L.basinZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 120, spinAxis: 'y' }
  }));

  const headGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.068 * S, 0.032 * S],
    [0.064 * S, 0.064 * S], [0.044 * S, 0.072 * S], [0, 0.072 * S]
  ], 16);
  const headMesh = makeMesh('floss_spinner_head', headGeo, matBrass);
  spinnerPivot.add(headMesh);
  headGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.064 * S, 0.008 * S, 8, 18);
  coilGeo.rotateX(Math.PI * 0.5);
  const coilMesh = makeMesh('floss_heating_coil', coilGeo, matBulb, false);
  coilMesh.position.set(0, 0.046 * S, 0);
  spinnerPivot.add(coilMesh);
  coilGeo.dispose();

  const activeFlossGeo = makeSmoothBlob(L.rBasin * 0.52, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.02, seed: 19
  });
  const activeFloss = makeMesh('floss_spinning_cloud', activeFlossGeo, matFlossA);
  activeFloss.position.set(0, 0.092 * S, 0);
  spinnerPivot.add(activeFloss);
  activeFlossGeo.dispose();

  // Hinged Clear Sneeze-Guard Dome (lid_pivot at upper-rear rim Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.basinX, L.basinRimY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('dome_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0, 0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const domeRimGeo = new THREE.TorusGeometry(L.rBasin * 0.96, 0.011 * S, 8, 24);
  domeRimGeo.rotateX(Math.PI * 0.5);
  const domeRim = makeMesh('dome_base_rim', domeRimGeo, matBrass);
  domeRim.position.set(0, 0.006 * S, L.rBasin);
  lidOffset.add(domeRim);
  domeRimGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rBasin * 0.95, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.48);
  const domeMesh = markNamedPart(makeMesh('floss_sneeze_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, 0.006 * S, L.rBasin);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const domeKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.010 * S, 0.016 * S], [0.020 * S, 0.028 * S], [0.016 * S, 0.040 * S], [0, 0.042 * S]
  ], 10);
  const domeKnob = makeMesh('dome_lift_knob', domeKnobGeo, matBrass);
  domeKnob.position.set(0, 0.020 * S, L.rBasin * 1.94);
  domeKnob.rotation.x = Math.PI * 0.35;
  lidOffset.add(domeKnob);
  domeKnobGeo.dispose();

  // ---- 5. Right-Side Countertop Display: Cotton Candy Cone Stand & Sugar Jars ----
  const standX = L.cartW * 0.28;
  const standZ = 0.04 * S;
  const standBaseGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.084 * S, 0.018 * S], [0.032 * S, 0.036 * S],
    [0.016 * S, 0.145 * S], [0.095 * S, 0.155 * S], [0.095 * S, 0.175 * S], [0, 0.175 * S]
  ], 16);
  const standBase = markNamedPart(makeMesh('candy_cone_stand', standBaseGeo, matBrass));
  standBase.position.set(standX, L.counterTopY - 0.006 * S, standZ);
  animGroup.add(standBase);
  standBaseGeo.dispose();

  const stickGeo = makeLatheProfile([
    [0, 0], [0.007 * S, 0], [0.013 * S, 0.18 * S], [0, 0.18 * S]
  ], 8);
  const coneSlots = [
    { id: 1, dx: -0.052 * S, dz: 0.032 * S, mat: matFlossA, seed: 31 },
    { id: 2, dx: 0.052 * S, dz: 0.032 * S, mat: matFlossB, seed: 47 },
    { id: 3, dx: 0.0, dz: -0.052 * S, mat: matFlossC, seed: 63 }
  ];
  for (const cs of coneSlots) {
    const tiltX = (rand() - 0.5) * 0.10;
    const tiltZ = (rand() - 0.5) * 0.10;
    const stick = makeMesh(`candy_cone_stick_${cs.id}`, stickGeo, matTrim);
    stick.position.set(standX + cs.dx, L.counterTopY + 0.06 * S, standZ + cs.dz);
    stick.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(stick);

    const puffGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 12, hSeg: 9, amp: 0.16, freq: 3.2, scaleX: 0.94, scaleY: 1.24, scaleZ: 0.94, seed: cs.seed
    });
    const puff = makeMesh(`candy_cone_puff_${cs.id}`, puffGeo, cs.mat);
    puff.position.set(standX + cs.dx + tiltZ * 0.12 * S, L.counterTopY + 0.285 * S, standZ + cs.dz - tiltX * 0.12 * S);
    puff.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    animGroup.add(puff);
    puffGeo.dispose();
  }
  stickGeo.dispose();

  // Two Glass Sugar-Crystal Jars on rear-right counter
  const rJar = 0.048 * S;
  const jarGlassGeo = makeLatheProfile([
    [0, 0], [rJar, 0], [rJar * 1.04, 0.095 * S], [rJar * 0.78, 0.122 * S], [rJar * 0.82, 0.138 * S], [0, 0.138 * S]
  ], 14);
  const jarFillGeo = makeLatheProfile([
    [0, 0.008 * S], [rJar * 0.86, 0.008 * S], [rJar * 0.88, 0.088 * S], [0, 0.088 * S]
  ], 12);
  const jarLidGeo = makeLatheProfile([
    [0, 0], [rJar * 0.88, 0], [rJar * 0.88, 0.022 * S], [0.016 * S, 0.028 * S], [0.018 * S, 0.044 * S], [0, 0.046 * S]
  ], 12);

  for (const [ji, jx, jz, jMat] of [
    [1, L.cartW * 0.22, -L.cartD * 0.28, matFlossA],
    [2, L.cartW * 0.35, -L.cartD * 0.26, matFlossB]
  ]) {
    const jFill = makeMesh(`sugar_jar_fill_${ji}`, jarFillGeo, jMat);
    jFill.position.set(jx, L.counterTopY - 0.004 * S, jz);
    animGroup.add(jFill);

    const jGlass = makeMesh(`sugar_jar_glass_${ji}`, jarGlassGeo, matGlass, false);
    jGlass.position.set(jx, L.counterTopY - 0.004 * S, jz);
    animGroup.add(jGlass);

    const jLid = makeMesh(`sugar_jar_lid_${ji}`, jarLidGeo, matBrass);
    jLid.position.set(jx, L.counterTopY + 0.132 * S, jz);
    animGroup.add(jLid);
  }
  jarGlassGeo.dispose(); jarFillGeo.dispose(); jarLidGeo.dispose();

  // ---- 6. Optional Striped Carnival Canopy, Scalloped Valance, Marquee & Fairy Bulbs ----
  const canopyGroup = hasCanopy ? animGroup : null;
  if (canopyGroup) {
    const postX = L.cartW * 0.5 - L.postInsetX;
    const postZ = L.cartD * 0.5 - L.postInsetZ;
    const postGeo = new THREE.CylinderGeometry(L.rPost * 0.92, L.rPost, L.canopyPostH + 0.024 * S, 10);
    const collarGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.022 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * postX;
        const pz = sz * postZ;
        const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(px, L.counterTopY + L.canopyPostH * 0.5 - 0.006 * S, pz);
        animGroup.add(post);

        const collar = makeMesh(`canopy_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matBrass);
        collar.position.set(px, L.counterTopY - 0.004 * S, pz);
        animGroup.add(collar);
      }
    }
    postGeo.dispose(); collarGeo.dispose();

    // Alternating Striped Gable Awning Roof Slats
    const roofW = L.cartW + 0.16 * S;
    const roofHalfD = L.cartD * 0.5 + 0.10 * S;
    const stripeCount = 7;
    const slatW = roofW / stripeCount;
    const slopeLen = Math.hypot(roofHalfD, L.canopyPeakH);
    const slopeAng = Math.atan2(L.canopyPeakH, roofHalfD);
    const slatGeo = makeRoundedBox(slatW - 0.004 * S, 0.028 * S, slopeLen + 0.016 * S, 0.006 * S, 1, 2.4);

    for (let i = 0; i < stripeCount; i++) {
      const sx = -roofW * 0.5 + slatW * (i + 0.5);
      const sMat = i % 2 === 0 ? matAwningA : matAwningB;

      const frontSlat = makeMesh(`canopy_roof_f_${i}`, slatGeo, sMat);
      frontSlat.position.set(sx, L.canopyEaveY + L.canopyPeakH * 0.5, roofHalfD * 0.5);
      frontSlat.rotation.x = slopeAng;
      animGroup.add(frontSlat);

      const backSlat = makeMesh(`canopy_roof_b_${i}`, slatGeo, sMat);
      backSlat.position.set(sx, L.canopyEaveY + L.canopyPeakH * 0.5, -roofHalfD * 0.5);
      backSlat.rotation.x = -slopeAng;
      animGroup.add(backSlat);
    }
    slatGeo.dispose();

    // Ridge Cap & Brass Finial Spire
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.024 * S, 0.036 * S, 0.048 * S, 0.010 * S, 1, 2.8));
    const ridgeMesh = markNamedPart(makeMesh('canopy_ridge_cap', ridgeGeo, matBrass));
    ridgeMesh.position.set(0, L.canopyEaveY + L.canopyPeakH + 0.014 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.024 * S, 0.026 * S], [0.030 * S, 0.056 * S],
      [0.014 * S, 0.095 * S], [0.004 * S, 0.145 * S], [0, 0.152 * S]
    ], 12);
    const finial = makeMesh('canopy_finial_spire', finialGeo, matBrass);
    finial.position.set(0, L.canopyEaveY + L.canopyPeakH + 0.024 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    // Scalloped Front & Back Valance Flaps
    const scallopCount = 7;
    const flapW = roofW / scallopCount;
    const flapPts = [
      [-flapW * 0.48, 0.012 * S], [flapW * 0.48, 0.012 * S],
      [flapW * 0.46, -0.068 * S], [flapW * 0.26, -0.108 * S],
      [0, -0.118 * S], [-flapW * 0.26, -0.108 * S], [-flapW * 0.46, -0.068 * S]
    ];
    const flapGeo = makeBeveledExtrude(flapPts, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
    for (let i = 0; i < scallopCount; i++) {
      const fx = -roofW * 0.5 + flapW * (i + 0.5);
      const fMat = i % 2 === 0 ? matAwningA : matAwningB;

      const fFront = makeMesh(`canopy_valance_f_${i}`, flapGeo, fMat);
      fFront.position.set(fx, L.canopyEaveY - 0.004 * S, roofHalfD - 0.006 * S);
      animGroup.add(fFront);

      const fBack = makeMesh(`canopy_valance_b_${i}`, flapGeo, fMat);
      fBack.position.set(fx, L.canopyEaveY - 0.004 * S, -roofHalfD + 0.006 * S);
      animGroup.add(fBack);
    }
    flapGeo.dispose();

    // Front Marquee Header Signboard + Fairy Bulbs
    const marqueeW = L.cartW * 0.72;
    const marqueeH = 0.145 * S;
    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.032 * S, 0.010 * S, 1, 2.6));
    const marqueeMesh = markNamedPart(makeMesh('canopy_marquee_board', marqueeGeo, matBrass));
    marqueeMesh.position.set(0, L.canopyEaveY + 0.088 * S, roofHalfD + 0.004 * S);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B1E2A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFD166';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 58px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SUGAR SPUN', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.10 });

    mountSurfaceDecal('canopy_marquee_decal', marqueeMesh, matMarqueeDecal, [marqueeW * 0.90, marqueeH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const bulbGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
    const bulbSocketGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 8);
    for (let bi = 0; bi < 7; bi++) {
      const bx = -roofW * 0.42 + (bi / 6) * (roofW * 0.84);
      const bSock = makeMesh(`canopy_bulb_socket_${bi}`, bulbSocketGeo, matBrass);
      bSock.position.set(bx, L.canopyEaveY - 0.014 * S, roofHalfD + 0.014 * S);
      animGroup.add(bSock);

      const bulb = makeMesh(`canopy_fairy_bulb_${bi}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, L.canopyEaveY - 0.032 * S, roofHalfD + 0.014 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose(); bulbSocketGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [L.basinX, L.counterTopY + L.basinPedH + 0.08 * S, L.basinZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.rBasin * 0.96, L.rBasin], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cartW * 0.28, L.counterTopY + 0.005 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([bodyMesh, counterMesh], {
    name: 'col_cart_body',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04 * S,
    layer: 'prop'
  });
  if (hasCanopy) {
    addAutoCollider(animGroup, {
      name: 'col_cart_full',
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