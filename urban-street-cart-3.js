// Asset: urban_street_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Stylized urban street vendor cart with striped canopy, hinged stainless steamer well, sliding cash drawer, and spoked wheels.
// Zeroed hinge/prismatic rig with day/night lantern and marquee lighting.

export const meta = {
  id: 'urban_street_cart',
  name: 'Urban Street Cart',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_container', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'cart', 'vendor', 'food_stall', 'retail', 'shop', 'awning', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Main wooden prep counter surface for placing food trays, drinks, or cash registers',
    interior_socket: 'Inside the recessed stainless steamer well for hot food pans or pickup items',
    top_stack: 'Top of the hinged steamer lid for lightweight trays or order tickets',
    slot_1: 'Inside the rear sliding vendor supply and cash drawer'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_bistro',
      options: ['metro_bistro', 'night_market_red', 'artisan_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.44,
      min: 1.18,
      max: 1.70,
      step: 0.06
    },
    hasCanopyAwning: {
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
      label: 'Metro Bistro Cart',
      values: { colorway: 'metro_bistro', accentColor: '', widthSpan: 1.44, hasCanopyAwning: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Express Cart',
      values: { colorway: 'artisan_mint', accentColor: '', widthSpan: 1.18, hasCanopyAwning: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Street Market Cart',
      values: { colorway: 'night_market_red', accentColor: '', widthSpan: 1.70, hasCanopyAwning: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Late Night Street Stall',
      values: { colorway: 'night_market_red', accentColor: '#FF9E2C', widthSpan: 1.50, hasCanopyAwning: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Coffee Bar',
      values: { colorway: 'artisan_mint', accentColor: '#00E5FF', widthSpan: 1.36, hasCanopyAwning: false, openAmount: 0.3, nightMode: false, scale: 1.02 }
    }
  },
  relatedAssets: [
    'sidewalk_bistro_table',
    'street_neon_menu_board',
    'urban_trash_receptacle',
    'takeaway_coffee_cup_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_bistro', 'night_market_red', 'artisan_mint'], 'metro_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.18, 1.70, 1.44);
  const hasCanopyAwning = options.hasCanopyAwning !== undefined ? Boolean(options.hasCanopyAwning) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, hasCanopyAwning, openAmount, nightMode, scale: scaleVal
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
    metro_bistro: {
      body: '#E8DFD1',
      awningA: '#2B4C7E',
      awningB: '#FFF6E5',
      wood: '#9C6B3F',
      frame: '#353C45',
      steel: '#BCC8D4',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    night_market_red: {
      body: '#C93B4B',
      awningA: '#A82A38',
      awningB: '#F4C95D',
      wood: '#6E4726',
      frame: '#2B3038',
      steel: '#B2BECB',
      brass: '#E2B14B',
      glow: '#FF9E2C'
    },
    artisan_mint: {
      body: '#7AB8A2',
      awningA: '#D46A4C',
      awningB: '#FFF6E5',
      wood: '#C2925B',
      frame: '#3B444E',
      steel: '#C4D0DC',
      brass: '#D9AE5B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_bistro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = widthSpan * S;
  const cartD = 0.72 * S;
  const rWheel = 0.22 * S;
  const tireW = 0.052 * S;
  const wheelX = cartW * 0.24;
  const wheelZ = cartD * 0.5 + 0.044 * S;
  const legX = -cartW * 0.36;
  const legZ = cartD * 0.34;
  const chassisBotY = 0.24 * S;
  const chassisH = 0.052 * S;
  const bodyBotY = 0.285 * S;
  const bodyH = 0.48 * S;
  const counterThick = 0.055 * S;
  const counterY = 0.82 * S;
  const wellW = Math.min(0.46 * S, cartW * 0.34);
  const wellD = 0.42 * S;
  const wellH = 0.11 * S;
  const wellX = cartW * 0.20;
  const wellZ = -0.02 * S;
  const wellBotY = counterY - 0.01 * S;
  const wellTopY = wellBotY + wellH;
  const lidH = 0.045 * S;
  const lidArchH = 0.065 * S;
  const lidHingeZ = wellZ - wellD * 0.5;
  const drawerW = Math.min(0.42 * S, cartW * 0.32);
  const drawerH = 0.12 * S;
  const drawerD = 0.34 * S;
  const drawerStroke = 0.26 * S;
  const drawerX = -cartW * 0.20;
  const drawerY = bodyBotY + bodyH * 0.72;
  const canopyTopY = 1.98 * S;
  const postInsetX = cartW * 0.5 - 0.032 * S;
  const postInsetZ = cartD * 0.5 - 0.032 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, cartW, cartD, rWheel, tireW, wheelX, wheelZ, legX, legZ,
    chassisBotY, chassisH, bodyBotY, bodyH, counterThick, counterY,
    wellW, wellD, wellH, wellX, wellZ, wellBotY, wellTopY,
    lidH, lidArchH, lidHingeZ,
    drawerW, drawerH, drawerD, drawerStroke, drawerX, drawerY,
    canopyTopY, postInsetX, postInsetZ, smoothness
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_cart_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_z'
  });
  const matAwningA = makeMat('mat_cart_awning_a', 'cloth_accent', {
    color: pal.awningA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_cart_awning_b', 'cloth_accent', {
    color: pal.awningB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matFoodWarm = makeMat('mat_cart_food_warm', 'secondary_trim', {
    color: '#E69F45', roughness: 0.56, metalness: 0.02
  });
  const matCondRed = makeMat('mat_cart_cond_red', 'cloth_accent', {
    color: '#D63D44', roughness: 0.42, metalness: 0.04
  });
  const matCondYel = makeMat('mat_cart_cond_yel', 'cloth_accent', {
    color: '#F2BE38', roughness: 0.42, metalness: 0.04
  });
  const matCupPaper = makeMat('mat_cart_cup_paper', 'cloth_accent', {
    color: '#F5EFE2', roughness: 0.78, metalness: 0.0
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matMenuDecal = makeCanvasDecal('mat_cart_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STREET BITES', w * 0.5, 68, w - 56);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(48, 86);
    ctx2d.lineTo(w - 48, 86);
    ctx2d.stroke();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = '#F4DFC0';
    ctx2d.fillText('HOT BUNS ......... $4', 44, 134, w - 88);
    ctx2d.fillText('SPICY SKEWER ..... $5', 44, 174, w - 88);
    ctx2d.fillText('ICED BREW ........ $3', 44, 214, w - 88);
  }, { width: 512, height: 256, roughness: 0.65, metalness: 0.02, transparent: false });

  const matMarqueeDecal = makeCanvasDecal('mat_cart_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 52px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('URBAN CART', w * 0.5, 82, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.34, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_bistro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_awning_a) matByName.mat_cart_awning_a.color.set(p.awningA);
    if (matByName.mat_cart_awning_b) matByName.mat_cart_awning_b.color.set(p.awningB);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(g);
      setDayEmissive(matByName.mat_cart_glow, g, 0.22);
      setNightEmissive(matByName.mat_cart_glow, g, 1.55);
    }
    if (matByName.mat_cart_marquee_decal) {
      setDayEmissive(matByName.mat_cart_marquee_decal, g, 0.10);
      setNightEmissive(matByName.mat_cart_marquee_decal, g, 1.05);
    }
  });

  // 1. Undercarriage Chassis, Spoked Wheels (+X side), Support Legs (-X side) & Push Handle
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.04 * S, L.chassisH, L.cartD + 0.04 * S, 0.014 * S, 2, L.smoothness));
  const chassisMesh = markNamedPart(makeMesh('cart_chassis_frame', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  makeStrutBetween('cart_wheel_axle', [L.wheelX, L.rWheel, -L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.01 * S });
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`cart_axle_bracket_${zTag}`, [L.wheelX, L.rWheel, sz * (L.cartD * 0.36)], [L.wheelX, L.chassisBotY + 0.02 * S, sz * (L.cartD * 0.36)], 0.022 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

    const wheelGroup = makeGroup(`cart_wheel_${zTag}`);
    wheelGroup.position.set(L.wheelX, L.rWheel, sz * L.wheelZ);
    animGroup.add(wheelGroup);

    const tireGeo = new THREE.TorusGeometry(L.rWheel - L.tireW * 0.45, L.tireW * 0.45, 10, 24);
    const tireMesh = markNamedPart(makeMesh(`cart_tire_${zTag}`, tireGeo, matRubber));
    wheelGroup.add(tireMesh);
    tireGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rWheel - L.tireW * 0.92, 0.014 * S, 8, 20);
    const rimMesh = makeMesh(`cart_wheel_rim_${zTag}`, rimGeo, matBrass);
    wheelGroup.add(rimMesh);
    rimGeo.dispose();

    const hubGeo = makeLatheProfile([
      [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.042 * S, -0.012 * S],
      [0.042 * S, 0.012 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
    ], 12);
    const hubMesh = makeMesh(`cart_wheel_hub_${zTag}`, hubGeo, matSteel);
    hubMesh.rotation.x = Math.PI * 0.5;
    wheelGroup.add(hubMesh);
    hubGeo.dispose();

    const spokeCount = 8;
    const rSpokeEnd = L.rWheel - L.tireW * 0.92;
    for (let i = 0; i < spokeCount; i++) {
      const ang = (i / spokeCount) * Math.PI * 2;
      makeStrutBetween(
        `cart_spoke_${zTag}_${i + 1}`,
        [0, 0, 0],
        [Math.cos(ang) * rSpokeEnd, Math.sin(ang) * rSpokeEnd, 0],
        0.007 * S, matBrass, { parent: wheelGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }
  }

  const legGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.026 * S], [0.022 * S, 0.04 * S],
    [0.024 * S, L.chassisBotY + 0.016 * S], [0, L.chassisBotY + 0.016 * S]
  ], 10);
  const footPadGeo = makeLatheProfile([[0, 0], [0.040 * S, 0], [0.040 * S, 0.024 * S], [0, 0.024 * S]], 10);
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const legMesh = markNamedPart(makeMesh(`cart_support_leg_${zTag}`, legGeo, matFrame));
    legMesh.position.set(L.legX, 0, sz * L.legZ);
    const footMesh = makeMesh(`cart_support_foot_${zTag}`, footPadGeo, matRubber);
    footMesh.position.set(L.legX, 0, sz * L.legZ);
    animGroup.add(legMesh, footMesh);
  }
  legGeo.dispose();
  footPadGeo.dispose();
  makeStrutBetween('cart_leg_stretcher', [L.legX, 0.13 * S, -L.legZ], [L.legX, 0.13 * S, L.legZ], 0.015 * S, matFrame, { parent: animGroup, embed: 0.012 * S });

  const handleX = -L.cartW * 0.5;
  const handleOutX = handleX - 0.15 * S;
  const handleY = L.counterY - 0.02 * S;
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    makeStrutBetween(`cart_push_arm_${zTag}`, [handleX + 0.02 * S, handleY - 0.08 * S, sz * (L.cartD * 0.34)], [handleOutX, handleY, sz * (L.cartD * 0.34)], 0.015 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
  }
  const gripGeo = makeTaperedTube([[handleOutX, handleY, -L.cartD * 0.36], [handleOutX, handleY, L.cartD * 0.36]], 0.021 * S, 8, 10, { capEnds: true });
  const pushGrip = markNamedPart(makeMesh('cart_push_grip', gripGeo, matWood));
  animGroup.add(pushGrip);
  gripGeo.dispose();

  // 2. Main Cabinet Body, Front Customer Wainscoting & Rear Vendor Service Bay
  const bodyGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.018 * S, 2, L.smoothness);
  const bodyMesh = markNamedPart(makeMesh('cart_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const frontWainscotGeo = makeRecessedPanel(L.cartW - 0.12 * S, L.bodyH - 0.08 * S, 0.032 * S, 0.036 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const frontWainscot = markNamedPart(makeMesh('cart_front_wainscot', frontWainscotGeo, matBody));
  frontWainscot.position.set(0, L.bodyBotY + L.bodyH * 0.5, L.cartD * 0.5 + 0.010 * S);
  animGroup.add(frontWainscot);
  frontWainscotGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.cartW * 0.44, L.bodyH * 0.66, 0.08 * S, 0.028 * S, 0.062 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('cart_rear_service_bay', rearBayGeo, matFrame));
  rearBay.position.set(L.cartW * 0.21, L.bodyBotY + L.bodyH * 0.44, -L.cartD * 0.5 + 0.025 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const thermosGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.18 * S], [0.044 * S, 0.22 * S],
    [0.046 * S, 0.25 * S], [0, 0.25 * S]
  ], 12);
  const thermos = makeMesh('cart_rear_thermos', thermosGeo, matSteel);
  thermos.position.set(L.cartW * 0.14, L.bodyBotY + L.bodyH * 0.16, -L.cartD * 0.5 + 0.038 * S);
  animGroup.add(thermos);
  thermosGeo.dispose();

  const louverGeo = makeRoundedBox(L.cartW * 0.34, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const slat = makeMesh(`cart_rear_louver_${li + 1}`, louverGeo, matFrame);
    slat.position.set(L.drawerX, L.bodyBotY + 0.075 * S + li * 0.036 * S, -L.cartD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.012 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`cart_corner_guard_${cTag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.cartW * 0.5 - 0.010 * S), L.bodyBotY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.010 * S));
      animGroup.add(guard);

      for (const ry of [0.16, 0.84]) {
        const riv = makeMesh(`cart_corner_rivet_${cTag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 - 0.006 * S), L.bodyBotY + L.bodyH * ry, sz * (L.cartD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Front Menu Plaque mounted strictly in front of wainscoting + 512px Canvas Decal
  const menuW = Math.min(0.56 * S, L.cartW * 0.42);
  const menuH = 0.28 * S;
  const menuFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(menuW, menuH, 0.024 * S, 0.008 * S, 2, 2.6));
  const menuFrame = markNamedPart(makeMesh('cart_front_menu_board', menuFrameGeo, matWood));
  mountOnBounds(menuFrame, frontWainscot, '+z', 0.002 * S, [-L.cartW * 0.14, 0.0, 0], animGroup);
  menuFrameGeo.dispose();

  mountSurfaceDecal('cart_front_menu_decal', menuFrame, matMenuDecal, [menuW * 0.90, menuH * 0.88], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Front Customer Serving Ledge
  const ledgeW = L.cartW * 0.72;
  const ledgeGeo = makeRoundedBox(ledgeW, 0.030 * S, 0.11 * S, 0.009 * S, 2, 2.4);
  const frontLedge = markNamedPart(makeMesh('cart_customer_ledge', ledgeGeo, matWood));
  frontLedge.position.set(-L.cartW * 0.06, L.counterY - 0.045 * S, L.cartD * 0.5 + 0.058 * S);
  animGroup.add(frontLedge);
  ledgeGeo.dispose();
  for (const bx of [-ledgeW * 0.34, ledgeW * 0.34]) {
    makeStrutBetween(
      `cart_ledge_bracket_${bx > 0 ? 'l' : 'r'}`,
      [-L.cartW * 0.06 + bx, L.counterY - 0.14 * S, L.cartD * 0.5 - 0.008 * S],
      [-L.cartW * 0.06 + bx, L.counterY - 0.056 * S, L.cartD * 0.5 + 0.092 * S],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
    );
  }

  // 3. Rear Sliding Cash & Supply Drawer (Prismatic Slide along -Z)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.drawerX, L.drawerY, -L.cartD * 0.5 - 0.004 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5));
  const drawerFace = makeMesh('cart_drawer_front', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, -0.008 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('cart_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose();
  drawerFaceGeo.dispose();
  drawerPullGeo.dispose();

  // 4. Butcher-Block Countertop, Hollow Stainless Steamer Well, Hinged Lid & Countertop Props
  const counterGeo = makeRoundedBox(L.cartW + 0.06 * S, L.counterThick, L.cartD + 0.06 * S, 0.016 * S, 2, L.smoothness);
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matWood));
  counterMesh.position.set(0, L.counterY - L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const wellGeo = makeRecessedPanel(L.wellW, L.wellH, L.wellD, 0.028 * S, L.wellH * 0.76, 0.010 * S, { upAxis: '+y' });
  const wellMesh = markNamedPart(makeMesh('cart_steamer_well', wellGeo, matSteel));
  wellMesh.position.set(L.wellX, L.wellBotY + L.wellH * 0.5, L.wellZ);
  animGroup.add(wellMesh);
  wellGeo.dispose();

  const bunGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.022 * S], [0.032 * S, 0.044 * S], [0, 0.048 * S]], 10);
  for (const [bi, bx, bz] of [[1, -0.08, -0.05], [2, 0.06, -0.04], [3, -0.05, 0.07], [4, 0.08, 0.06]]) {
    const bun = makeMesh(`cart_steamer_bun_${bi}`, bunGeo, matFoodWarm);
    bun.position.set(L.wellX + bx * S, L.wellBotY + 0.026 * S, L.wellZ + bz * S);
    bun.rotation.y = (rand() - 0.5) * 0.8;
    animGroup.add(bun);
  }
  bunGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.wellX, L.wellTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.wellW + 0.012 * S, L.wellW + 0.016 * S, L.lidH, L.wellD + 0.012 * S, L.wellD + 0.016 * S, L.lidArchH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('cart_steamer_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidH * 0.5, L.wellD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  const lidHandle = makeMesh('cart_steamer_lid_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, L.lidH + L.lidArchH + 0.014 * S, L.wellD * 0.5);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // Countertop Condiment Caddy & Stacked Paper Cups (Left Prep Zone)
  const caddyX = -L.cartW * 0.34;
  const caddyZ = -0.14 * S;
  const caddyGeo = makeRecessedPanel(0.20 * S, 0.055 * S, 0.14 * S, 0.014 * S, 0.042 * S, 0.005 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('cart_condiment_caddy', caddyGeo, matWood));
  caddyMesh.position.set(caddyX, L.counterY + 0.026 * S, caddyZ);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.11 * S], [0.016 * S, 0.135 * S],
    [0.006 * S, 0.175 * S], [0, 0.175 * S]
  ], 10);
  const bottleRed = makeMesh('cart_bottle_ketchup', bottleGeo, matCondRed);
  bottleRed.position.set(caddyX - 0.042 * S, L.counterY + 0.014 * S, caddyZ);
  bottleRed.rotation.z = 0.03;
  const bottleYel = makeMesh('cart_bottle_mustard', bottleGeo, matCondYel);
  bottleYel.position.set(caddyX + 0.042 * S, L.counterY + 0.014 * S, caddyZ + 0.008 * S);
  bottleYel.rotation.z = -0.03;
  animGroup.add(bottleRed, bottleYel);
  bottleGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.042 * S, 0.115 * S], [0.045 * S, 0.122 * S], [0, 0.122 * S]
  ], 10);
  const cupX = -L.cartW * 0.32;
  const cupZ = 0.14 * S;
  for (let ci = 0; ci < 3; ci++) {
    const cup = makeMesh(`cart_paper_cup_${ci + 1}`, cupGeo, matCupPaper);
    cup.position.set(cupX + (ci === 2 ? 0.004 * S : 0), L.counterY - 0.004 * S + ci * 0.024 * S, cupZ);
    cup.rotation.y = (rand() - 0.5) * 0.6;
    animGroup.add(cup);
  }
  cupGeo.dispose();

  // 5. Overhead Canopy Awning, Marquee Sign & Asymmetric Hanging Lantern (Structure Knob)
  let canopyGroup = null;
  if (hasCanopyAwning) {
    canopyGroup = makeGroup('cart_canopy_assembly');
    animGroup.add(canopyGroup);

    const postGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.035 * S], [0.016 * S, L.canopyTopY - L.counterY + 0.02 * S],
      [0, L.canopyTopY - L.counterY + 0.02 * S]
    ], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const post = markNamedPart(makeMesh(`cart_canopy_post_${pTag}`, postGeo, matFrame));
        post.position.set(sx * L.postInsetX, L.counterY - 0.015 * S, sz * L.postInsetZ);
        canopyGroup.add(post);
      }
    }
    postGeo.dispose();

    const beamY = L.canopyTopY - 0.03 * S;
    makeStrutBetween('cart_canopy_beam_f', [-L.postInsetX, beamY, L.postInsetZ], [L.postInsetX, beamY, L.postInsetZ], 0.015 * S, matFrame, { parent: canopyGroup, embed: 0.012 * S });
    makeStrutBetween('cart_canopy_beam_b', [-L.postInsetX, beamY, -L.postInsetZ], [L.postInsetX, beamY, -L.postInsetZ], 0.015 * S, matFrame, { parent: canopyGroup, embed: 0.012 * S });
    makeStrutBetween('cart_canopy_beam_l', [L.postInsetX, beamY, -L.postInsetZ], [L.postInsetX, beamY, L.postInsetZ], 0.015 * S, matFrame, { parent: canopyGroup, embed: 0.012 * S });
    makeStrutBetween('cart_canopy_beam_r', [-L.postInsetX, beamY, -L.postInsetZ], [-L.postInsetX, beamY, L.postInsetZ], 0.015 * S, matFrame, { parent: canopyGroup, embed: 0.012 * S });

    // Striped Awning Roof Panels (alternating cloth stripes with clean non-overlapping widths)
    const awningW = L.cartW + 0.28 * S;
    const awningSlopeD = L.cartD * 0.64;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;
    const roofPitch = 0.24;
    const ridgeY = L.canopyTopY + 0.14 * S;

    const roofStripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.032 * S, awningSlopeD, 0.010 * S, 1, 2.3);
    const valanceGeo = makeRoundedBox(stripeW - 0.004 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.3);
    for (let si = 0; si < stripeCount; si++) {
      const sx = -awningW * 0.5 + stripeW * (si + 0.5);
      const sMat = si % 2 === 0 ? matAwningA : matAwningB;

      for (const side of [-1, 1]) {
        const sTag = side > 0 ? 'f' : 'b';
        const slopePanel = makeMesh(`cart_awning_stripe_${sTag}_${si + 1}`, roofStripeGeo, sMat);
        slopePanel.position.set(sx, ridgeY - Math.sin(roofPitch) * awningSlopeD * 0.48, side * Math.cos(roofPitch) * awningSlopeD * 0.48);
        slopePanel.rotation.x = side * roofPitch;
        canopyGroup.add(slopePanel);

        const valance = makeMesh(`cart_awning_valance_${sTag}_${si + 1}`, valanceGeo, sMat);
        valance.position.set(sx, ridgeY - Math.sin(roofPitch) * awningSlopeD - 0.042 * S, side * (Math.cos(roofPitch) * awningSlopeD + 0.008 * S));
        canopyGroup.add(valance);
      }
    }
    roofStripeGeo.dispose();
    valanceGeo.dispose();

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(awningW + 0.02 * S, 0.036 * S, 0.064 * S, 0.012 * S, 2, 2.5));
    const ridgeCap = markNamedPart(makeMesh('cart_awning_ridge', ridgeCapGeo, matBrass));
    ridgeCap.position.set(0, ridgeY + 0.016 * S, 0);
    canopyGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    // Top Front Marquee Signboard
    const marqW = Math.min(0.76 * S, L.cartW * 0.56);
    const marqH = 0.19 * S;
    const marqGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqW, marqH, 0.038 * S, 0.010 * S, 2, 2.6));
    const marqMesh = markNamedPart(makeMesh('cart_marquee_sign', marqGeo, matFrame));
    marqMesh.position.set(0, ridgeY + 0.115 * S, 0.02 * S);
    canopyGroup.add(marqMesh);
    marqGeo.dispose();

    mountSurfaceDecal('cart_marquee_decal', marqMesh, matMarqueeDecal, [marqW * 0.92, marqH * 0.84], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: canopyGroup
    });

    // Under-canopy warm accent light bar
    const lightBarGeo = makeRoundedBox(L.cartW * 0.64, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const lightBar = makeMesh('cart_canopy_light_bar', lightBarGeo, matGlow, false);
    lightBar.position.set(0, beamY - 0.020 * S, L.postInsetZ - 0.018 * S);
    canopyGroup.add(lightBar);
    lightBarGeo.dispose();

    // Asymmetric Hanging Brass Lantern on Front-Left (+X, +Z) Corner Post
    const lantX = L.postInsetX + 0.13 * S;
    const lantY = L.canopyTopY - 0.24 * S;
    const lantZ = L.postInsetZ;
    makeStrutBetween('cart_lantern_bracket', [L.postInsetX - 0.01 * S, lantY + 0.12 * S, lantZ], [lantX + 0.015 * S, lantY + 0.12 * S, lantZ], 0.010 * S, matBrass, { parent: canopyGroup, embed: 0.01 * S });
    makeStrutBetween('cart_lantern_chain', [lantX, lantY + 0.12 * S, lantZ], [lantX, lantY + 0.045 * S, lantZ], 0.006 * S, matBrass, { parent: canopyGroup, embed: 0.008 * S });

    const lantCapGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.052 * S, 0.032 * S], [0.018 * S, 0.050 * S], [0, 0.050 * S]], 12);
    const lantCap = makeMesh('cart_lantern_cap', lantCapGeo, matBrass);
    lantCap.position.set(lantX, lantY + 0.028 * S, lantZ);
    const lantBaseGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.054 * S, 0.020 * S], [0, 0.020 * S]], 12);
    const lantBase = makeMesh('cart_lantern_base', lantBaseGeo, matBrass);
    lantBase.position.set(lantX, lantY - 0.088 * S, lantZ);
    const lantCore = makeMesh('cart_lantern_core', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
    lantCore.position.set(lantX, lantY - 0.026 * S, lantZ);
    const lantGlobeGeo = makeLatheProfile([
      [0, -0.064 * S], [0.046 * S, -0.064 * S], [0.058 * S, -0.024 * S],
      [0.052 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const lantGlobe = markNamedPart(makeMesh('cart_lantern_globe', lantGlobeGeo, matGlass, false));
    lantGlobe.position.set(lantX, lantY, lantZ);
    canopyGroup.add(lantCap, lantBase, lantCore, lantGlobe);
    lantCapGeo.dispose();
    lantBaseGeo.dispose();
    lantGlobeGeo.dispose();
  }

  // 6. Strongly-Bound Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [-L.cartW * 0.16, L.counterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.wellX, L.wellBotY + 0.04 * S, L.wellZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.wellD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOff, [0, 0, L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([chassisMesh, bodyMesh, counterMesh], {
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