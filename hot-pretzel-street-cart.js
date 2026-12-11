// Asset: hot_pretzel_street_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged glass pretzel warmer lid, sliding vendor cash drawer, spoked pushcart wheels & striped market umbrella.

export const meta = {
  id: 'hot_pretzel_street_cart',
  name: 'Hot Pretzel Street Cart',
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
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['pretzel', 'street_cart', 'food_cart', 'retail', 'vendor', 'street_food', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop serving deck next to the warmer for pretzel bags, cups, or condiments',
    interior_socket: 'Inside the heated glass display case for extra pretzel batches or food pickups',
    top_stack: 'Top center of the hinged glass warmer lid for lightweight menu cards or props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_nyc',
      options: ['classic_nyc', 'bavarian_oak', 'mint_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.08,
      max: 1.58,
      step: 0.05
    },
    hasUmbrella: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic NYC Pretzel Cart',
      values: { colorway: 'classic_nyc', accentColor: '', cartWidth: 1.32, hasUmbrella: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Indoor Kiosk',
      values: { colorway: 'bavarian_oak', accentColor: '', cartWidth: 1.08, hasUmbrella: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Street Vendor Open',
      values: { colorway: 'mint_bistro', accentColor: '', cartWidth: 1.58, hasUmbrella: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Glowing Cart',
      values: { colorway: 'classic_nyc', accentColor: '#FF9E2C', cartWidth: 1.36, hasUmbrella: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Bavarian Counter',
      values: { colorway: 'bavarian_oak', accentColor: '#FFB347', cartWidth: 1.44, hasUmbrella: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pretzel_condiment_caddy',
    'street_vendor_chalkboard_sign',
    'warm_soft_pretzel_basket',
    'park_sidewalk_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_nyc', 'bavarian_oak', 'mint_bistro'], 'classic_nyc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.08, 1.58, 1.32);
  const hasUmbrella = options.hasUmbrella !== undefined ? Boolean(options.hasUmbrella) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasUmbrella, openAmount, nightMode, scale: scaleVal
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
    classic_nyc:  { body: '#C93B4B', canopy: '#2F6FD6', stripe: '#FFF6E5', steel: '#C2CEDB', brass: '#D4A24C', iron: '#353C46', rubber: '#262A30', glow: '#FF9E2C' },
    bavarian_oak: { body: '#8B5A32', canopy: '#2E6F40', stripe: '#FFF6E5', steel: '#B8C4D0', brass: '#E0AF4F', iron: '#3E352D', rubber: '#282522', glow: '#FFB347' },
    mint_bistro:  { body: '#46A686', canopy: '#DF6452', stripe: '#FFF6E5', steel: '#CCD6E0', brass: '#D9A84E', iron: '#323A44', rubber: '#252A30', glow: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_nyc;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.68 * S;
  const rWheel = 0.23 * S;
  const wheelTireW = 0.055 * S;
  const wheelAxleX = cartW * 0.25;
  const legX = -cartW * 0.35;
  const chassisBotY = 0.22 * S;
  const chassisH = 0.055 * S;
  const bodyBotY = chassisBotY + chassisH - 0.008 * S;
  const counterY = 0.82 * S;
  const counterThick = 0.048 * S;
  const bodyH = counterY - counterThick - bodyBotY + 0.010 * S;
  const warmerW = cartW * 0.52;
  const warmerH = 0.40 * S;
  const warmerD = cartD * 0.64;
  const warmerX = -cartW * 0.12;
  const warmerZ = 0.02 * S;
  const lidHingeY = counterY + warmerH;
  const lidHingeZ = warmerZ - warmerD * 0.5;
  const signW = cartW * 0.62;
  const signH = bodyH * 0.50;
  const drawerW = cartW * 0.36;
  const drawerH = 0.13 * S;
  const drawerD = 0.36 * S;
  const drawerStroke = 0.24 * S;
  const poleX = cartW * 0.40;
  const poleZ = -cartD * 0.32;
  const poleTopY = 2.04 * S;
  const rUmbrella = Math.max(0.76 * S, cartW * 0.62);

  const L = strictLayout({
    S, cartW, cartD, rWheel, wheelTireW, wheelAxleX, legX,
    chassisBotY, chassisH, bodyBotY, counterY, counterThick, bodyH,
    warmerW, warmerH, warmerD, warmerX, warmerZ, lidHingeY, lidHingeZ,
    signW, signH, drawerW, drawerH, drawerD, drawerStroke,
    poleX, poleZ, poleTopY, rUmbrella
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microKind: colorway === 'bavarian_oak' ? 'wood' : 'panel_lines'
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCanopyA = makeMat('mat_cart_canopy_a', 'cloth_accent', {
    color: pal.canopy, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_cart_canopy_b', 'cloth_accent', {
    color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPretzel = makeMat('mat_pretzel_crust', 'wood_natural', {
    color: '#B56624', roughness: 0.68, metalness: 0.02, microKind: 'cork'
  });
  const matSalt = makeMat('mat_pretzel_salt', 'stone_mineral', {
    color: '#F8FAFC', roughness: 0.50, metalness: 0.02
  });
  const matMustard = makeMat('mat_condiment_mustard', 'secondary_trim', {
    color: '#EAB308', roughness: 0.36, metalness: 0.04
  });
  const matKetchup = makeMat('mat_condiment_ketchup', 'secondary_trim', {
    color: '#DC2626', roughness: 0.36, metalness: 0.04
  });
  const matGlass = makeMat('mat_warmer_glass', 'glass_clear', {
    color: '#CBEBFB', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_warmer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_pretzel_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.strokeStyle = '#B56624';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.17, h * 0.50, 32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.13, h * 0.42);
    ctx2d.lineTo(w * 0.21, h * 0.58);
    ctx2d.moveTo(w * 0.21, h * 0.42);
    ctx2d.lineTo(w * 0.13, h * 0.58);
    ctx2d.stroke();

    ctx2d.fillStyle = '#B91C1C';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT PRETZELS', w * 0.58, h * 0.39, w * 0.64);

    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('FRESH BAKED  ·  WARM & SALTED', w * 0.58, h * 0.69, w * 0.64);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.06,
    dayEmissive: '#221810', dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_nyc;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_canopy_a) matByName.mat_cart_canopy_a.color.set(p.canopy);
    if (matByName.mat_cart_canopy_b) matByName.mat_cart_canopy_b.color.set(p.stripe);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_warmer_glow) {
      matByName.mat_warmer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_warmer_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_warmer_glow, gHex, 1.55);
    }
    if (matByName.mat_pretzel_sign_decal) {
      setDayEmissive(matByName.mat_pretzel_sign_decal, '#221810', 0.05);
      setNightEmissive(matByName.mat_pretzel_sign_decal, gHex, 0.65);
    }
  });

  // 1. Undercarriage chassis, spoked wheels, support legs & push handle
  const chassisMesh = markNamedPart(makeMesh(
    'cart_chassis_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.04 * S, L.chassisH, L.cartD - 0.04 * S, 0.014 * S, 2, smooth)),
    matIron
  ));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);

  makeStrutBetween(
    'cart_wheel_axle',
    [L.wheelAxleX, L.rWheel, -(L.cartD * 0.5 + 0.055 * S)],
    [L.wheelAxleX, L.rWheel, L.cartD * 0.5 + 0.055 * S],
    0.018 * S, matIron, { parent: animGroup, embed: 0.015 * S }
  );

  const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.026 * S, 0.026 * S, 10, 22);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.046 * S, 0.011 * S, 8, 20);
  const hubGeo = makeLatheProfile([
    [0, -0.028 * S], [0.036 * S, -0.028 * S], [0.040 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const wz = sz * (L.cartD * 0.5 + 0.048 * S);
    const wheelGroup = makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matRubber);
    wheelGroup.position.set(L.wheelAxleX, L.rWheel, wz);
    animGroup.add(wheelGroup);

    const rim = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matSteel);
    rim.position.set(L.wheelAxleX, L.rWheel, wz);
    animGroup.add(rim);

    const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hub.rotation.x = Math.PI * 0.5;
    hub.position.set(L.wheelAxleX, L.rWheel, wz);
    animGroup.add(hub);

    const spokeCount = 6;
    for (let k = 0; k < spokeCount; k++) {
      const ang = (k / spokeCount) * Math.PI * 2;
      const sx = L.wheelAxleX + Math.cos(ang) * (L.rWheel - 0.048 * S);
      const sy = L.rWheel + Math.sin(ang) * (L.rWheel - 0.048 * S);
      makeStrutBetween(`cart_wheel_spoke_${tag}_${k}`, [L.wheelAxleX, L.rWheel, wz], [sx, sy, wz], 0.006 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    }
  }
  tireGeo.dispose(); rimGeo.dispose(); hubGeo.dispose();

  const legGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.045 * S], [0.026 * S, L.chassisBotY + 0.025 * S], [0, L.chassisBotY + 0.025 * S]
  ], 10);
  const footPadGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const lz = sz * (L.cartD * 0.34);
    const leg = markNamedPart(makeMesh(`cart_support_leg_${tag}`, legGeo, matIron));
    leg.position.set(L.legX, 0, lz);
    const footPad = makeMesh(`cart_foot_pad_${tag}`, footPadGeo, matRubber);
    footPad.position.set(L.legX, 0, lz);
    animGroup.add(leg, footPad);
  }
  makeStrutBetween('cart_leg_crossbar', [L.legX, 0.10 * S, -L.cartD * 0.34], [L.legX, 0.10 * S, L.cartD * 0.34], 0.012 * S, matIron, { parent: animGroup, embed: 0.012 * S });
  legGeo.dispose(); footPadGeo.dispose();

  // Push handle bar on -X end
  const handleOutX = -L.cartW * 0.5 - 0.15 * S;
  const handleY = L.counterY + 0.06 * S;
  for (const sz of [-1, 1]) {
    const hz = sz * (L.cartD * 0.34);
    makeStrutBetween(
      `cart_handle_arm_${sz > 0 ? 'f' : 'b'}`,
      [-L.cartW * 0.5 + 0.02 * S, L.counterY - 0.04 * S, hz],
      [handleOutX, handleY, hz],
      0.014 * S, matSteel, { parent: animGroup, embed: 0.016 * S }
    );
  }
  makeStrutBetween('cart_handle_bar', [handleOutX, handleY, -L.cartD * 0.36], [handleOutX, handleY, L.cartD * 0.36], 0.016 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
  const gripGeo = makeLatheProfile([
    [0, -L.cartD * 0.24], [0.022 * S, -L.cartD * 0.24], [0.023 * S, L.cartD * 0.24], [0, L.cartD * 0.24]
  ], 12);
  const handleGrip = markNamedPart(makeMesh('cart_push_grip', gripGeo, matRubber));
  handleGrip.rotation.x = Math.PI * 0.5;
  handleGrip.position.set(handleOutX, handleY, 0);
  animGroup.add(handleGrip);
  gripGeo.dispose();

  // 2. Cart main cabinet body, front wainscoting, signboard plaque & rear service bay
  const bodyCenterY = L.bodyBotY + L.bodyH * 0.5;
  const bodyMesh = markNamedPart(makeMesh(
    'cart_cabinet_body',
    makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.022 * S, 2, smooth),
    matBody
  ));
  bodyMesh.position.set(0, bodyCenterY, 0);
  animGroup.add(bodyMesh);

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.012 * S, 0.042 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`cart_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.cartW * 0.5 - 0.012 * S), bodyCenterY, sz * (L.cartD * 0.5 - 0.012 * S));
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const frontWainscot = makeMesh(
    'cart_front_wainscot',
    makeRecessedPanel(L.cartW - 0.14 * S, L.bodyH - 0.10 * S, 0.026 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }),
    matBody
  );
  frontWainscot.position.set(0, bodyCenterY, L.cartD * 0.5 + 0.004 * S);
  animGroup.add(frontWainscot);

  const signFrame = markNamedPart(makeMesh(
    'cart_front_sign_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.022 * S, 0.008 * S, 2, 2.6)),
    matBrass
  ));
  mountOnBounds(signFrame, frontWainscot, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
  mountSurfaceDecal('cart_sign_decal', signFrame, matSignDecal, [L.signW * 0.92, L.signH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const signLightBar = makeMesh(
    'cart_sign_light_bar',
    makeRoundedBox(L.signW * 0.84, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6),
    matGlow,
    false
  );
  signLightBar.position.set(0, bodyCenterY + L.signH * 0.5 + 0.036 * S, L.cartD * 0.5 + 0.028 * S);
  animGroup.add(signLightBar);

  // Rear (-Z) vendor service face: louvered heater vent + recessed drawer bay
  const rearVentFrame = markNamedPart(makeMesh(
    'cart_rear_vent_panel',
    makeRecessedPanel(L.cartW * 0.36, L.bodyH * 0.58, 0.028 * S, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }),
    matSteel
  ));
  rearVentFrame.position.set(-L.cartW * 0.22, bodyCenterY - 0.02 * S, -L.cartD * 0.5 - 0.004 * S);
  animGroup.add(rearVentFrame);

  const slatGeo = makeRoundedBox(L.cartW * 0.28, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`cart_vent_slat_${i + 1}`, slatGeo, matIron);
    slat.position.set(-L.cartW * 0.22, bodyCenterY + (0.08 - i * 0.055) * S, -L.cartD * 0.5 - 0.012 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Sliding vendor cash/supply drawer on -Z face (prismatic_slide)
  const drawerX = L.cartW * 0.22;
  const drawerY = bodyCenterY + 0.08 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, -L.cartD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'cart_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }),
    matSteel
  ));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFront = makeMesh(
    'cart_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, 2.6)),
    matBody
  );
  drawerFront.position.set(0, 0, -0.010 * S);
  const drawerPull = makeMesh(
    'cart_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6)),
    matBrass
  );
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // 3. Brushed stainless steel countertop
  const counterTop = markNamedPart(makeMesh(
    'cart_countertop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.06 * S, L.counterThick, L.cartD + 0.06 * S, 0.016 * S, 2, smooth)),
    matSteel
  ));
  counterTop.position.set(0, L.counterY - L.counterThick * 0.5, 0);
  animGroup.add(counterTop);

  // 4. Heated Glass Pretzel Warmer Case + Twisted Pretzels + Hinged Lid
  const warmerBaseTray = markNamedPart(makeMesh(
    'warmer_base_tray',
    makeRecessedPanel(L.warmerW, 0.042 * S, L.warmerD, 0.026 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }),
    matSteel
  ));
  warmerBaseTray.position.set(L.warmerX, L.counterY + 0.021 * S, L.warmerZ);
  animGroup.add(warmerBaseTray);

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.warmerH, 0.024 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`warmer_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
      post.position.set(L.warmerX + sx * (L.warmerW * 0.5 - 0.012 * S), L.counterY + L.warmerH * 0.5, L.warmerZ + sz * (L.warmerD * 0.5 - 0.012 * S));
      animGroup.add(post);
    }
  }
  postGeo.dispose();

  const frontGlass = makeMesh('warmer_glass_front', makeRoundedBox(L.warmerW - 0.044 * S, L.warmerH - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.6), matGlass, false);
  frontGlass.position.set(L.warmerX, L.counterY + L.warmerH * 0.5 + 0.010 * S, L.warmerZ + L.warmerD * 0.5 - 0.012 * S);
  const backGlass = makeMesh('warmer_glass_back', makeRoundedBox(L.warmerW - 0.044 * S, L.warmerH - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.6), matGlass, false);
  backGlass.position.set(L.warmerX, L.counterY + L.warmerH * 0.5 + 0.010 * S, L.warmerZ - L.warmerD * 0.5 + 0.012 * S);
  const sideGlassGeo = makeRoundedBox(0.008 * S, L.warmerH - 0.048 * S, L.warmerD - 0.044 * S, 0.002 * S, 1, 2.6);
  const leftGlass = makeMesh('warmer_glass_left', sideGlassGeo, matGlass, false);
  leftGlass.position.set(L.warmerX + L.warmerW * 0.5 - 0.012 * S, L.counterY + L.warmerH * 0.5 + 0.010 * S, L.warmerZ);
  const rightGlass = makeMesh('warmer_glass_right', sideGlassGeo, matGlass, false);
  rightGlass.position.set(L.warmerX - L.warmerW * 0.5 + 0.012 * S, L.counterY + L.warmerH * 0.5 + 0.010 * S, L.warmerZ);
  animGroup.add(frontGlass, backGlass, leftGlass, rightGlass);
  sideGlassGeo.dispose();

  // Interior warmer heat lamp & glowing bulb
  const lampMount = makeMesh('warmer_lamp_hood', makeLatheProfile([[0, 0.032 * S], [0.036 * S, 0.032 * S], [0.056 * S, 0], [0, 0]], 12), matBrass);
  lampMount.position.set(L.warmerX, L.counterY + L.warmerH - 0.046 * S, L.warmerZ - L.warmerD * 0.16);
  const lampBulb = makeMesh('warmer_heat_bulb', new THREE.SphereGeometry(0.028 * S, 10, 8), matGlow, false);
  lampBulb.position.set(L.warmerX, L.counterY + L.warmerH - 0.062 * S, L.warmerZ - L.warmerD * 0.16);
  animGroup.add(lampMount, lampBulb);

  // Two brass pretzel display rods + 6 sculpted twisted pretzels + salt crystals
  const pretzelPts = [
    [-0.030 * S, -0.020 * S,  0.005 * S],
    [-0.052 * S,  0.006 * S,  0.002 * S],
    [-0.044 * S,  0.040 * S,  0.000 * S],
    [-0.016 * S,  0.048 * S,  0.000 * S],
    [ 0.000 * S,  0.032 * S,  0.000 * S],
    [ 0.016 * S,  0.048 * S,  0.000 * S],
    [ 0.044 * S,  0.040 * S,  0.000 * S],
    [ 0.052 * S,  0.006 * S, -0.002 * S],
    [ 0.030 * S, -0.034 * S, -0.004 * S],
    [ 0.000 * S, -0.044 * S, -0.004 * S],
    [-0.030 * S, -0.034 * S, -0.002 * S],
    [ 0.000 * S, -0.004 * S,  0.006 * S],
    [ 0.032 * S,  0.020 * S,  0.006 * S]
  ];
  const pretzelGeo = makeTaperedTube(pretzelPts, 0.0115 * S, 18, 6);
  const saltGeo = new THREE.BoxGeometry(0.008 * S, 0.008 * S, 0.008 * S);

  for (const [rIdx, rxOff] of [[-1, -L.warmerW * 0.22], [1, L.warmerW * 0.22]]) {
    const rodX = L.warmerX + rxOff;
    makeStrutBetween(
      `pretzel_rod_${rIdx < 0 ? 'r' : 'l'}`,
      [rodX, L.counterY + 0.02 * S, L.warmerZ + 0.02 * S],
      [rodX, L.counterY + L.warmerH - 0.06 * S, L.warmerZ + 0.02 * S],
      0.009 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
    );
    for (let k = 0; k < 3; k++) {
      const py = L.counterY + 0.11 * S + k * 0.072 * S;
      const pz = L.warmerZ + 0.02 * S + (k - 1) * 0.018 * S;
      const pretzel = makeMesh(`warm_pretzel_${rIdx < 0 ? 'r' : 'l'}_${k + 1}`, pretzelGeo, matPretzel);
      pretzel.position.set(rodX, py, pz);
      pretzel.rotation.set(0.14 * (k - 1), (rIdx * 0.18) + k * 0.12, 0.08 * rIdx);
      animGroup.add(pretzel);

      const salt = makeMesh(`pretzel_salt_${rIdx < 0 ? 'r' : 'l'}_${k + 1}`, saltGeo, matSalt, false);
      salt.position.set(rodX + 0.022 * S * rIdx, py + 0.028 * S, pz + 0.012 * S);
      salt.rotation.set(0.4, 0.6, 0.2);
      animGroup.add(salt);
    }
  }
  pretzelGeo.dispose(); saltGeo.dispose();

  // Hinged warmer top lid (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.warmerX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidFrame = markNamedPart(makeMesh(
    'warmer_lid_frame',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.warmerW + 0.016 * S, 0.028 * S, L.warmerD + 0.016 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' })),
    matBrass
  ));
  lidFrame.position.set(0, 0.014 * S, L.warmerD * 0.5);
  const lidGlass = makeMesh(
    'warmer_lid_glass',
    makeRoundedBox(L.warmerW - 0.056 * S, 0.008 * S, L.warmerD - 0.056 * S, 0.002 * S, 1, 2.6),
    matGlass,
    false
  );
  lidGlass.position.set(0, 0.014 * S, L.warmerD * 0.5);
  const lidHandle = makeMesh(
    'warmer_lid_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)),
    matSteel
  );
  lidHandle.position.set(0, 0.022 * S, L.warmerD + 0.018 * S);
  lidOff.add(lidFrame, lidGlass, lidHandle);

  // 5. Condiment caddy, mustard & ketchup squeeze bottles & napkin dispenser (+X countertop)
  const caddyX = L.cartW * 0.28;
  const caddyZ = L.cartD * 0.14;
  const caddyMesh = markNamedPart(makeMesh(
    'cart_condiment_caddy',
    makeRecessedPanel(0.24 * S, 0.044 * S, 0.20 * S, 0.016 * S, 0.032 * S, 0.005 * S, { upAxis: '+y' }),
    matBrass
  ));
  caddyMesh.position.set(caddyX, L.counterY + 0.022 * S, caddyZ);
  animGroup.add(caddyMesh);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.028 * S, 0.110 * S],
    [0.018 * S, 0.128 * S], [0.014 * S, 0.142 * S], [0.005 * S, 0.172 * S], [0, 0.172 * S]
  ], 12);
  const mustardBottle = markNamedPart(makeMesh('bottle_mustard', bottleGeo, matMustard));
  mustardBottle.position.set(caddyX - 0.048 * S, L.counterY + 0.012 * S, caddyZ - 0.020 * S);
  mustardBottle.rotation.z = 0.04;
  const ketchupBottle = markNamedPart(makeMesh('bottle_ketchup', bottleGeo, matKetchup));
  ketchupBottle.position.set(caddyX + 0.044 * S, L.counterY + 0.012 * S, caddyZ + 0.024 * S);
  ketchupBottle.rotation.z = -0.03;
  animGroup.add(mustardBottle, ketchupBottle);
  bottleGeo.dispose();

  const napkinBox = makeMesh(
    'cart_napkin_dispenser',
    bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.095 * S, 0.010 * S, 2, 2.5)),
    matSteel
  );
  napkinBox.position.set(caddyX + 0.02 * S, L.counterY + 0.070 * S, -L.cartD * 0.24);
  animGroup.add(napkinBox);

  // 6. Optional Striped Market Umbrella (structure knob, mounted clear of lid_pivot sweep arc)
  if (hasUmbrella) {
    const collarGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.042 * S, 0.032 * S], [0.028 * S, 0.068 * S], [0, 0.068 * S]
    ], 12);
    const poleCollar = makeMesh('umbrella_pole_collar', collarGeo, matBrass);
    poleCollar.position.set(L.poleX, L.counterY - 0.006 * S, L.poleZ);
    animGroup.add(poleCollar);
    collarGeo.dispose();

    makeStrutBetween(
      'umbrella_center_pole',
      [L.poleX, L.counterY - 0.02 * S, L.poleZ],
      [L.poleX, L.poleTopY, L.poleZ],
      0.019 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
    );

    const goreCount = 8;
    const canopyApexY = L.poleTopY + 0.18 * S;
    const canopyRimY = L.poleTopY - 0.14 * S;
    const valanceBotY = canopyRimY - 0.11 * S;
    const sectorAngle = (Math.PI * 2) / goreCount;
    const halfChord = L.rUmbrella * Math.sin(sectorAngle * 0.5) * 1.03;
    const slopeLen = Math.hypot(L.rUmbrella, canopyApexY - canopyRimY);
    const slopeTilt = Math.atan2(canopyApexY - canopyRimY, L.rUmbrella);

    const goreShape = [
      [0, 0],
      [-halfChord, -slopeLen],
      [halfChord, -slopeLen]
    ];
    const goreGeo = makeBeveledExtrude(goreShape, 0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const valanceGeo = makeRoundedBox(halfChord * 2.02, 0.11 * S, 0.016 * S, 0.005 * S, 1, 2.6);

    for (let g = 0; g < goreCount; g++) {
      const ang = g * sectorAngle;
      const gMat = g % 2 === 0 ? matCanopyA : matCanopyB;

      const goreHolder = new THREE.Group();
      goreHolder.position.set(L.poleX, canopyApexY, L.poleZ);
      goreHolder.rotation.y = ang;

      const goreMesh = makeMesh(`umbrella_gore_${g + 1}`, goreGeo, gMat);
      goreMesh.rotation.x = -(Math.PI * 0.5 - slopeTilt);
      goreHolder.add(goreMesh);

      const valMesh = makeMesh(`umbrella_valance_${g + 1}`, valanceGeo, gMat);
      valMesh.position.set(0, -(canopyApexY - valanceBotY) + 0.055 * S, L.rUmbrella * Math.cos(sectorAngle * 0.5));
      goreHolder.add(valMesh);

      animGroup.add(goreHolder);
    }
    goreGeo.dispose(); valanceGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.024 * S, 0.035 * S], [0.034 * S, 0.068 * S], [0.014 * S, 0.105 * S], [0, 0.115 * S]
    ], 12);
    const finial = markNamedPart(makeMesh('umbrella_finial', finialGeo, matBrass));
    finial.position.set(L.poleX, canopyApexY - 0.01 * S, L.poleZ);
    animGroup.add(finial);
    finialGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [L.cartW * 0.24, L.counterY, -L.cartD * 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.warmerX, L.counterY + 0.06 * S, L.warmerZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOff, [0, 0.032 * S, L.warmerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([chassisMesh, bodyMesh, counterTop, warmerBaseTray], {
    name: 'col_cart_main',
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