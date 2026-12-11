// Asset: urban_food_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_food_cart',
  name: 'Urban Food Cart',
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
  affordances: ['placeable_floor', 'openable_container', 'workstation_desk', 'customizable_colorway'],
  sceneTags: ['urban', 'food_cart', 'street_food', 'kiosk', 'retail', 'vendor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop serving zone for plates, drink cups, or POS terminal',
    interior_socket: 'Inside rear sliding cash and utensil drawer',
    top_stack: 'Top of hinged stainless steamer lid for small condiments or tongs',
    slot_1: 'Inside rear storage cabinet bay for supply crates or stock'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_bistro',
      options: ['classic_bistro', 'neon_night_market', 'artisan_coffee']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.25,
      max: 1.75,
      step: 0.05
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Bistro Cart',
      values: { colorway: 'classic_bistro', accentColor: '', widthSpan: 1.50, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Pushcart',
      values: { colorway: 'artisan_coffee', accentColor: '', widthSpan: 1.25, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Street Grill',
      values: { colorway: 'neon_night_market', accentColor: '', widthSpan: 1.75, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Open Service',
      values: { colorway: 'neon_night_market', accentColor: '#FF9E2C', widthSpan: 1.55, hasCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Bistro Counter',
      values: { colorway: 'classic_bistro', accentColor: '#00E5FF', widthSpan: 1.60, hasCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_menu_a_frame',
    'outdoor_bistro_stool',
    'neon_ramen_signboard',
    'portable_espresso_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_bistro', 'neon_night_market', 'artisan_coffee'], 'classic_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.25, 1.75, 1.50);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasCanopy, openAmount, nightMode, scale: scaleVal });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_bistro: {
      body: '#C93B4B', wood: '#9C6B3F', steel: '#B8C4D0', frame: '#343B46',
      brass: '#D4A24C', canopyA: '#C93B4B', canopyB: '#FFF6E5', glow: '#FF9E2C',
      signBg: '#2A2F38', signTitle: 'STREET BITES', signSub: 'FRESH GRILL & TACOS'
    },
    neon_night_market: {
      body: '#2F6FD6', wood: '#7C5130', steel: '#C2CEDB', frame: '#252B36',
      brass: '#E2B14C', canopyA: '#2F6FD6', canopyB: '#FFF2CC', glow: '#00E5FF',
      signBg: '#1D2230', signTitle: 'NIGHT WOK', signSub: 'NOODLES & SKEWERS'
    },
    artisan_coffee: {
      body: '#3B8C5A', wood: '#A87849', steel: '#C8D2DC', frame: '#2E343D',
      brass: '#D8A64E', canopyA: '#3B8C5A', canopyB: '#FAF0DC', glow: '#FFB84D',
      signBg: '#2B241E', signTitle: 'ROAST CART', signSub: 'ESPRESSO & PASTRY'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_bistro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = widthSpan * S;
  const cartD = 0.78 * S;
  const counterY = 0.82 * S;
  const topThick = 0.052 * S;
  const rWheel = 0.22 * S;
  const bodyBotY = 0.28 * S;
  const bodyH = counterY - topThick - bodyBotY;
  const wheelX = -cartW * 0.5 + 0.26 * S;
  const legX = cartW * 0.5 - 0.14 * S;
  const steamerW = cartW * 0.42;
  const steamerD = 0.42 * S;
  const steamerX = -cartW * 0.20;
  const steamerZ = 0.02 * S;
  const lidH = 0.088 * S;
  const drawerW = cartW * 0.36;
  const drawerH = 0.125 * S;
  const drawerD = 0.34 * S;
  const drawerStroke = 0.26 * S;
  const doorW = cartW * 0.36;
  const doorH = bodyH * 0.72;
  const canopyY = counterY + 1.12 * S;
  const canopyH = 0.22 * S;
  const rPost = 0.022 * S;

  const L = strictLayout({
    S, cartW, cartD, counterY, topThick, rWheel, bodyBotY, bodyH,
    wheelX, legX, steamerW, steamerD, steamerX, steamerZ, lidH,
    drawerW, drawerH, drawerD, drawerStroke, doorW, doorH,
    canopyY, canopyH, rPost, hasCanopy
  });

  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFrame = makeMat('mat_cart_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCanopyA = makeMat('mat_cart_canopy_a', 'cloth_accent', {
    color: pal.canopyA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_cart_canopy_b', 'cloth_accent', {
    color: pal.canopyB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#B8E8FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matCondimentRed = makeMat('mat_cart_bottle_red', 'primary_surface', {
    color: '#D93B3B', roughness: 0.42, metalness: 0.04
  });
  const matCondimentGold = makeMat('mat_cart_bottle_gold', 'cloth_accent', {
    color: '#F2B83B', roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_bistro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_frame) matByName.mat_cart_frame.color.set(p.frame);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_canopy_a) matByName.mat_cart_canopy_a.color.set(p.canopyA);
    if (matByName.mat_cart_canopy_b) matByName.mat_cart_canopy_b.color.set(p.canopyB);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(g);
      setDayEmissive(matByName.mat_cart_glow, g, 0.18);
      setNightEmissive(matByName.mat_cart_glow, g, 1.45);
    }
  });

  // 1. Undercarriage Frame, Spoked Wheels (-X) & Support Legs (+X)
  const chassisFrame = markNamedPart(makeMesh(
    'cart_chassis_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW - 0.04 * S, 0.062 * S, L.cartD - 0.06 * S, 0.012 * S, 2, 2.5)),
    matFrame
  ));
  chassisFrame.position.set(0, L.bodyBotY, 0);
  animGroup.add(chassisFrame);

  const axleZ = L.cartD * 0.5 + 0.046 * S;
  makeStrutBetween('cart_wheel_axle', [L.wheelX, L.rWheel, -axleZ], [L.wheelX, L.rWheel, axleZ], 0.020 * S, matFrame, { parent: animGroup, embed: 0.015 * S });

  const hubGeo = makeLatheProfile([
    [0, -0.026 * S], [0.044 * S, -0.026 * S], [0.050 * S, 0], [0.044 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  hubGeo.rotateX(Math.PI * 0.5);
  const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.028 * S, 0.028 * S, 10, 22);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.052 * S, 0.012 * S, 8, 20);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const wz = sz * axleZ;
    const bracket = makeMesh(`cart_axle_bracket_${tag}`, makeRoundedBox(0.068 * S, L.bodyBotY - L.rWheel + 0.05 * S, 0.048 * S, 0.008 * S, 1, 2.5), matFrame);
    bracket.position.set(L.wheelX, (L.bodyBotY + L.rWheel) * 0.5, sz * (L.cartD * 0.5 - 0.06 * S));
    animGroup.add(bracket);

    const tire = markNamedPart(makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matRubber));
    tire.position.set(L.wheelX, L.rWheel, wz);
    const rim = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matBrass);
    rim.position.set(L.wheelX, L.rWheel, wz);
    const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hub.position.set(L.wheelX, L.rWheel, wz);
    animGroup.add(tire, rim, hub);

    for (let si = 0; si < 6; si++) {
      const ang = (si / 6) * Math.PI * 2;
      const sx = L.wheelX + Math.cos(ang) * (L.rWheel - 0.052 * S);
      const sy = L.rWheel + Math.sin(ang) * (L.rWheel - 0.052 * S);
      makeStrutBetween(`cart_spoke_${tag}_${si}`, [L.wheelX, L.rWheel, wz], [sx, sy, wz], 0.008 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    }
  }
  hubGeo.dispose(); tireGeo.dispose(); rimGeo.dispose();

  const legGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.034 * S], [0.022 * S, 0.052 * S],
    [0.028 * S, L.bodyBotY + 0.02 * S], [0, L.bodyBotY + 0.02 * S]
  ], 10);
  const footGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.033 * S, 0.026 * S], [0, 0.026 * S]], 10);
  const legZOff = L.cartD * 0.5 - 0.12 * S;
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const leg = markNamedPart(makeMesh(`cart_support_leg_${tag}`, legGeo, matFrame));
    leg.position.set(L.legX, 0, sz * legZOff);
    const foot = makeMesh(`cart_support_foot_${tag}`, footGeo, matRubber);
    foot.position.set(L.legX, 0, sz * legZOff);
    animGroup.add(leg, foot);
  }
  makeStrutBetween('cart_leg_stretcher', [L.legX, 0.11 * S, -legZOff], [L.legX, 0.11 * S, legZOff], 0.015 * S, matFrame, { parent: animGroup, embed: 0.014 * S });
  legGeo.dispose(); footGeo.dispose();

  // 2. Main Cart Cabinet Body, Customer Front (+Z) & Menu Signage
  const bodyCenterY = L.bodyBotY + L.bodyH * 0.5 + 0.015 * S;
  const cartBody = markNamedPart(makeMesh(
    'cart_main_body',
    makeRoundedBox(L.cartW - 0.06 * S, L.bodyH, L.cartD - 0.08 * S, 0.022 * S, 2, 2.4),
    matBody
  ));
  cartBody.position.set(0, bodyCenterY, 0);
  animGroup.add(cartBody);

  const frontWainscot = markNamedPart(makeMesh(
    'cart_front_wainscot',
    makeRecessedPanel(L.cartW - 0.18 * S, L.bodyH - 0.09 * S, 0.032 * S, 0.036 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matWood
  ));
  frontWainscot.position.set(0, bodyCenterY - 0.01 * S, (L.cartD - 0.08 * S) * 0.5 + 0.010 * S);
  animGroup.add(frontWainscot);

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.01 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const trim = makeMesh(`cart_corner_trim_${tag}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * ((L.cartW - 0.06 * S) * 0.5 - 0.010 * S), bodyCenterY, sz * ((L.cartD - 0.08 * S) * 0.5 - 0.010 * S));
      animGroup.add(trim);
      const rivet = makeMesh(`cart_corner_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * ((L.cartW - 0.06 * S) * 0.5 - 0.006 * S), bodyCenterY + L.bodyH * 0.36, sz * ((L.cartD - 0.08 * S) * 0.5 + 0.014 * S));
      animGroup.add(rivet);
    }
  }
  cornerTrimGeo.dispose(); rivetGeo.dispose();

  const menuFrame = markNamedPart(makeMesh(
    'cart_front_menu_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.46, L.bodyH * 0.54, 0.022 * S, 0.008 * S, 2, 2.5)),
    matFrame
  ));
  mountOnBounds(menuFrame, frontWainscot, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);

  const matMenuDecal = makeCanvasDecal('mat_cart_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(pal.signTitle, w * 0.5, 86, w - 56);
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(48, 108, w - 96, 5);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.signSub, w * 0.5, 158, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HOT & FRESH  •  OPEN DAILY', w * 0.5, 210, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.10,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35
  });
  mountSurfaceDecal('cart_front_menu_sign', menuFrame, matMenuDecal, [L.cartW * 0.42, L.bodyH * 0.46], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Customer condiment ledge on +Z
  const frontLedge = makeMesh('cart_condiment_ledge', makeRoundedBox(L.cartW * 0.62, 0.026 * S, 0.11 * S, 0.008 * S, 1, 2.5), matWood);
  frontLedge.position.set(0, L.counterY - L.topThick - 0.03 * S, L.cartD * 0.5 + 0.038 * S);
  animGroup.add(frontLedge);

  // Side push handle (+X) & propane canister bracket (-X)
  const handlePts = [
    [L.cartW * 0.5 - 0.04 * S, L.counterY - 0.06 * S, -0.22 * S],
    [L.cartW * 0.5 + 0.14 * S, L.counterY + 0.02 * S, -0.20 * S],
    [L.cartW * 0.5 + 0.16 * S, L.counterY + 0.03 * S, 0],
    [L.cartW * 0.5 + 0.14 * S, L.counterY + 0.02 * S, 0.20 * S],
    [L.cartW * 0.5 - 0.04 * S, L.counterY - 0.06 * S, 0.22 * S]
  ];
  const pushHandle = markNamedPart(makeMesh('cart_push_handle', makeTaperedTube(handlePts, 0.018 * S, 20, 10), matSteel));
  animGroup.add(pushHandle);

  const canisterGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.088 * S, 0.028 * S], [0.088 * S, 0.22 * S],
    [0.066 * S, 0.26 * S], [0.028 * S, 0.275 * S], [0.028 * S, 0.305 * S], [0, 0.305 * S]
  ], 14);
  const canister = markNamedPart(makeMesh('cart_fuel_canister', canisterGeo, matSteel));
  canister.position.set(-L.cartW * 0.5 - 0.085 * S, L.bodyBotY + 0.04 * S, -0.06 * S);
  const canisterTray = makeMesh('cart_canister_tray', makeRoundedBox(0.20 * S, 0.026 * S, 0.22 * S, 0.008 * S, 1, 2.5), matFrame);
  canisterTray.position.set(-L.cartW * 0.5 - 0.085 * S, L.bodyBotY + 0.035 * S, -0.06 * S);
  const canisterStrap = makeMesh('cart_canister_strap', new THREE.TorusGeometry(0.092 * S, 0.010 * S, 6, 16), matFrame);
  canisterStrap.rotation.x = Math.PI * 0.5;
  canisterStrap.position.set(-L.cartW * 0.5 - 0.085 * S, L.bodyBotY + 0.20 * S, -0.06 * S);
  animGroup.add(canister, canisterTray, canisterStrap);
  canisterGeo.dispose();

  // 3. Rear Vendor Face (-Z): Recessed Cabinet + Outward Door + Sliding Cash Drawer + Louvers
  const rearFaceZ = -(L.cartD - 0.08 * S) * 0.5;
  const rearBayX = L.cartW * 0.20;
  const rearBay = markNamedPart(makeMesh(
    'cart_rear_storage_bay',
    makeRecessedPanel(L.doorW + 0.04 * S, L.doorH + 0.04 * S, 0.14 * S, 0.028 * S, 0.11 * S, 0.008 * S, { upAxis: '-z' }),
    matFrame
  ));
  rearBay.position.set(rearBayX, bodyCenterY - 0.02 * S, rearFaceZ + 0.055 * S);
  animGroup.add(rearBay);

  // Outward-swinging rear door hinged at +X edge on -Z face (+Y opens outward toward -Z)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [rearBayX + L.doorW * 0.5, bodyCenterY - 0.02 * S, rearFaceZ - 0.018 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.45, 0] });
  const doorPanel = markNamedPart(makeMesh(
    'cart_rear_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.026 * S, 0.008 * S, 2, 2.5)),
    matWood
  ));
  doorPanel.position.set(-L.doorW * 0.5, 0, -0.008 * S);
  const doorHandle = makeMesh('cart_rear_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.10 * S, 0.028 * S, 0.006 * S, 1, 2.6)), matBrass);
  doorHandle.position.set(-L.doorW + 0.045 * S, 0.02 * S, -0.028 * S);
  doorOff.add(doorPanel, doorHandle);

  // Rear sliding cash/utensil drawer (-X side, slides outward along -Z)
  const drawerX = -L.cartW * 0.21;
  const drawerY = bodyCenterY + L.bodyH * 0.24;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, rearFaceZ - 0.010 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'cart_cash_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }),
    matWood
  ));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFace = makeMesh('cart_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matSteel);
  drawerFace.position.set(0, 0, -0.008 * S);
  const drawerPull = makeMesh('cart_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);

  // Rear cooling louvers beneath cash drawer
  const louverGeo = makeRoundedBox(L.drawerW * 0.86, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cart_rear_louver_${li + 1}`, louverGeo, matFrame);
    louver.position.set(drawerX, bodyCenterY - 0.04 * S - li * 0.044 * S, rearFaceZ - 0.008 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 4. Countertop, Recessed Steamer Well, Hinged Steamer Lid & Street-Food Props
  const counterTop = markNamedPart(makeMesh(
    'cart_countertop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.04 * S, L.topThick, L.cartD + 0.04 * S, 0.016 * S, 2, 2.5)),
    matSteel
  ));
  counterTop.position.set(0, L.counterY - L.topThick * 0.5, 0);
  animGroup.add(counterTop);

  const steamerWell = markNamedPart(makeMesh(
    'cart_steamer_well',
    makeRecessedPanel(L.steamerW, 0.044 * S, L.steamerD, 0.032 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  steamerWell.position.set(L.steamerX, L.counterY + 0.014 * S, L.steamerZ);
  animGroup.add(steamerWell);

  const emberStrip = makeMesh('cart_grill_ember_strip', makeRoundedBox(L.steamerW - 0.09 * S, 0.012 * S, L.steamerD - 0.09 * S, 0.005 * S, 1, 2.5), matGlow, false);
  emberStrip.position.set(L.steamerX, L.counterY + 0.012 * S, L.steamerZ);
  animGroup.add(emberStrip);

  const grillBarGeo = makeRoundedBox(L.steamerW - 0.08 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let gi = -2; gi <= 2; gi++) {
    const bar = makeMesh(`cart_grill_bar_${gi + 3}`, grillBarGeo, matSteel);
    bar.position.set(L.steamerX, L.counterY + 0.025 * S, L.steamerZ + gi * 0.058 * S);
    animGroup.add(bar);
  }
  grillBarGeo.dispose();

  // Hinged steamer lid (hinged at rear edge of well, clears canopy posts completely)
  const lidHingeZ = L.steamerZ - L.steamerD * 0.5 + 0.015 * S;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.steamerX, L.counterY + 0.034 * S, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const lidShell = markNamedPart(makeMesh(
    'cart_steamer_lid',
    bakeConvexEdgeHighlight(makeRoundedBox(L.steamerW - 0.016 * S, L.lidH, L.steamerD - 0.016 * S, 0.022 * S, 2, 2.4, 0.92)),
    matSteel
  ));
  lidShell.position.set(0, L.lidH * 0.5, L.steamerD * 0.5 - 0.015 * S);
  const lidHandle = makeMesh('cart_steamer_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.026 * S, 0.008 * S, 1, 2.6)), matBrass);
  lidHandle.position.set(0, L.lidH * 0.55, L.steamerD - 0.008 * S);
  lidOff.add(lidShell, lidHandle);

  // Prep board, sneeze guard & condiment bottles
  const prepBoard = markNamedPart(makeMesh('cart_prep_board', makeRoundedBox(0.32 * S, 0.024 * S, 0.26 * S, 0.008 * S, 2, 2.5), matWood));
  prepBoard.position.set(L.cartW * 0.22, L.counterY + 0.008 * S, -0.02 * S);
  prepBoard.rotation.y = (rand() - 0.5) * 0.06;
  animGroup.add(prepBoard);

  const sneezeGuard = makeMesh('cart_sneeze_guard', makeRoundedBox(L.steamerW + 0.06 * S, 0.22 * S, 0.014 * S, 0.005 * S, 1, 2.6), matGlass, false);
  sneezeGuard.position.set(L.steamerX, L.counterY + 0.115 * S, L.cartD * 0.5 - 0.04 * S);
  sneezeGuard.rotation.x = -0.18;
  animGroup.add(sneezeGuard);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cart_guard_post_${sx > 0 ? 'l' : 'r'}`,
      [L.steamerX + sx * (L.steamerW * 0.46), L.counterY - 0.01 * S, L.cartD * 0.5 - 0.025 * S],
      [L.steamerX + sx * (L.steamerW * 0.46), L.counterY + 0.20 * S, L.cartD * 0.5 - 0.055 * S],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
    );
  }

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.027 * S, 0.10 * S], [0.016 * S, 0.13 * S], [0.007 * S, 0.16 * S], [0, 0.168 * S]
  ], 10);
  const bottleRed = makeMesh('cart_bottle_ketchup', bottleGeo, matCondimentRed);
  bottleRed.position.set(L.cartW * 0.16, L.counterY - 0.004 * S, L.cartD * 0.5 - 0.09 * S);
  const bottleGold = makeMesh('cart_bottle_mustard', bottleGeo, matCondimentGold);
  bottleGold.position.set(L.cartW * 0.24, L.counterY - 0.004 * S, L.cartD * 0.5 - 0.11 * S);
  const napkinBox = makeMesh('cart_napkin_dispenser', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.08 * S, 0.010 * S, 1, 2.5)), matSteel);
  napkinBox.position.set(L.cartW * 0.35, L.counterY + 0.060 * S, L.cartD * 0.5 - 0.10 * S);
  animGroup.add(bottleRed, bottleGold, napkinBox);
  bottleGeo.dispose();

  // 5. Optional Overhead Striped Awning Canopy, Fascia Sign & Warm Bistro Bulbs
  let canopyGroup = null;
  if (L.hasCanopy) {
    canopyGroup = makeGroup('cart_canopy_group');
    animGroup.add(canopyGroup);

    const postX = L.cartW * 0.5 - 0.055 * S;
    const postZ = L.cartD * 0.5 - 0.055 * S;
    const postGeo = makeLatheProfile([[0, 0], [L.rPost, 0], [L.rPost, L.canopyY - L.counterY + 0.06 * S], [0, L.canopyY - L.counterY + 0.06 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const post = markNamedPart(makeMesh(`cart_canopy_post_${tag}`, postGeo, matFrame));
        post.position.set(sx * postX, L.counterY - 0.02 * S, sz * postZ);
        canopyGroup.add(post);
      }
      makeStrutBetween(`cart_canopy_rail_${sx > 0 ? 'l' : 'r'}`, [sx * postX, L.canopyY, -postZ], [sx * postX, L.canopyY, postZ], 0.016 * S, matFrame, { parent: canopyGroup, embed: 0.014 * S });
    }
    postGeo.dispose();

    const roofW = L.cartW + 0.24 * S;
    const roofD = L.cartD + 0.28 * S;
    const stripeCount = 7;
    const stripeW = roofW / stripeCount;
    const halfSlopeD = roofD * 0.54;

    for (let i = 0; i < stripeCount; i++) {
      const matStripe = i % 2 === 0 ? matCanopyA : matCanopyB;
      const sx = -roofW * 0.5 + (i + 0.5) * stripeW;
      const panelGeo = makeRoundedBox(stripeW - 0.003 * S, 0.036 * S, halfSlopeD, 0.009 * S, 1, 2.4);
      const frontSlope = makeMesh(`cart_awning_f_${i + 1}`, panelGeo, matStripe);
      frontSlope.position.set(sx, L.canopyY + L.canopyH * 0.45, roofD * 0.24);
      frontSlope.rotation.x = 0.34;
      const rearSlope = makeMesh(`cart_awning_b_${i + 1}`, panelGeo, matStripe);
      rearSlope.position.set(sx, L.canopyY + L.canopyH * 0.45, -roofD * 0.24);
      rearSlope.rotation.x = -0.34;
      canopyGroup.add(frontSlope, rearSlope);
      panelGeo.dispose();

      const scallopGeo = makeRoundedBox(stripeW - 0.008 * S, 0.11 * S, 0.022 * S, 0.008 * S, 1, 2.3);
      const valF = makeMesh(`cart_valance_f_${i + 1}`, scallopGeo, matStripe);
      valF.position.set(sx, L.canopyY - 0.04 * S, roofD * 0.49);
      const valB = makeMesh(`cart_valance_b_${i + 1}`, scallopGeo, matStripe);
      valB.position.set(sx, L.canopyY - 0.04 * S, -roofD * 0.49);
      canopyGroup.add(valF, valB);
      scallopGeo.dispose();
    }

    const ridgeCap = markNamedPart(makeMesh('cart_awning_ridge', bakeConvexEdgeHighlight(makeRoundedBox(roofW + 0.02 * S, 0.044 * S, 0.072 * S, 0.014 * S, 2, 2.5)), matBrass));
    ridgeCap.position.set(0, L.canopyY + L.canopyH * 0.88, 0);
    canopyGroup.add(ridgeCap);

    // Top fascia signboard above front awning edge
    const fasciaBoard = markNamedPart(makeMesh('cart_fascia_board', bakeConvexEdgeHighlight(makeRoundedBox(L.cartW * 0.68, 0.16 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matFrame));
    fasciaBoard.position.set(0, L.canopyY + L.canopyH * 0.96 + 0.06 * S, 0.05 * S);
    canopyGroup.add(fasciaBoard);

    const matFasciaDecal = makeCanvasDecal('mat_cart_fascia_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pal.signTitle, w * 0.5, 84, w - 48);
    }, {
      width: 512, height: 128, roughness: 0.30, metalness: 0.08,
      dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });
    mountSurfaceDecal('cart_fascia_sign_decal', fasciaBoard, matFasciaDecal, [L.cartW * 0.62, 0.125 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: canopyGroup
    });

    // Warm bistro string bulbs under front awning rim
    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    const bulbCapGeo = new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.020 * S, 8);
    const bulbCount = 5;
    for (let bi = 0; bi < bulbCount; bi++) {
      const bx = -L.cartW * 0.42 + (bi / (bulbCount - 1)) * (L.cartW * 0.84);
      const bz = roofD * 0.44;
      const cap = makeMesh(`cart_bulb_cap_${bi + 1}`, bulbCapGeo, matBrass);
      cap.position.set(bx, L.canopyY - 0.03 * S, bz);
      const bulb = makeMesh(`cart_bistro_bulb_${bi + 1}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, L.canopyY - 0.058 * S, bz);
      canopyGroup.add(cap, bulb);
    }
    bulbGeo.dispose(); bulbCapGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [L.cartW * 0.22, L.counterY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02 * S, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOff, [0, L.lidH, L.steamerD * 0.5 - 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [rearBayX, L.bodyBotY + 0.10 * S, rearFaceZ + 0.08 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([chassisFrame, cartBody, counterTop], {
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