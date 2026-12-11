// Asset: urban_street_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban artisan street vendor pushcart with recessed rear cabinet, outward service doors, sliding cash drawer, and optional striped canopy.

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
  affordances: ['placeable_floor', 'retail_kiosk', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
  sceneTags: ['urban', 'street', 'cart', 'kiosk', 'coffee', 'retail', 'vendor', 'market', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Customer-facing counter center for trays, menus, or food pickups',
    interior_socket: 'Inside vendor cash drawer for coins, tools, or small pickups',
    top_stack: 'Upper canopy ridge or counter crown for signage or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_crimson',
      options: ['bistro_crimson', 'espresso_emerald', 'citrus_market']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.10,
      max: 1.66,
      step: 0.08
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
      label: 'Bistro Crimson Cart',
      values: { colorway: 'bistro_crimson', accentColor: '', cartWidth: 1.36, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Cart',
      values: { colorway: 'citrus_market', accentColor: '', cartWidth: 1.10, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Espresso Stall',
      values: { colorway: 'espresso_emerald', accentColor: '', cartWidth: 1.66, hasCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Market Bistro',
      values: { colorway: 'bistro_crimson', accentColor: '#FF9E2C', cartWidth: 1.44, hasCanopy: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Canopy-Free Bar',
      values: { colorway: 'espresso_emerald', accentColor: '#00E5FF', cartWidth: 1.50, hasCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sidewalk_chalkboard_easel',
    'artisan_espresso_cup_set',
    'urban_bistro_stool',
    'street_lamp_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_crimson', 'espresso_emerald', 'citrus_market'], 'bistro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.10, 1.66, 1.36);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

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
    bistro_crimson:   { body: '#8C333B', wood: '#9C6B3F', iron: '#343B44', brass: '#D4A24C', stripeA: '#C93B4B', stripeB: '#FFF6E5', ceramic: '#F4EDE1', pastry: '#D99346', glow: '#FF9E2C' },
    espresso_emerald: { body: '#2D5A47', wood: '#7E5331', iron: '#2B313A', brass: '#DFB158', stripeA: '#2E6F4E', stripeB: '#F7EFE0', ceramic: '#EAE4D8', pastry: '#C9833C', glow: '#FFBD4A' },
    citrus_market:    { body: '#2F6396', wood: '#B37F4C', iron: '#3A414A', brass: '#E0AC46', stripeA: '#E07A2E', stripeB: '#FFF8EB', ceramic: '#FFFFFF', pastry: '#E3A44B', glow: '#FFE066' }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cartW = cartWidth * S;
  const cartD = 0.68 * S;
  const chassisY = 0.24 * S;
  const bodyH = 0.53 * S;
  const counterThick = 0.052 * S;
  const counterY = chassisY + bodyH + counterThick;
  const counterW = cartW + 0.08 * S;
  const counterD = cartD + 0.08 * S;
  const rWheel = 0.22 * S;
  const rTireTube = 0.028 * S;
  const axleX = -cartW * 0.30;
  const legX = cartW * 0.36;
  const canopyY = 1.92 * S;
  const roofPitchH = 0.26 * S;
  const roofW = counterW + 0.16 * S;
  const roofD = counterD + 0.24 * S;
  const drawerW = cartW * 0.40;
  const drawerH = 0.115 * S;
  const drawerD = cartD * 0.46;
  const drawerStroke = 0.26 * S;
  const doorH = bodyH - 0.18 * S;
  const doorW = (cartW - 0.16 * S) * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, cartW, cartD, chassisY, bodyH, counterThick, counterY, counterW, counterD,
    rWheel, rTireTube, axleX, legX, canopyY, roofPitchH, roofW, roofD,
    drawerW, drawerH, drawerD, drawerStroke, doorH, doorW, hasCanopy
  });

  const smooth = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_cart_body', 'wood_natural', { color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'wood' });
  const matWood = makeMat('mat_cart_wood', 'primary_surface', { color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood' });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', { color: '#2B2F36', roughness: 0.88, metalness: 0.01, microKind: 'rubber' });
  const matAwningA = makeMat('mat_cart_awning_a', 'cloth_accent', { color: pal.stripeA, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
  const matAwningB = makeMat('mat_cart_awning_b', 'cloth_accent', { color: pal.stripeB, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
  const matCeramic = makeMat('mat_cart_ceramic', 'secondary_trim', { color: pal.ceramic, roughness: 0.42, metalness: 0.04 });
  const matPastry = makeMat('mat_cart_pastry', 'organic_skin', { color: pal.pastry, roughness: 0.66, metalness: 0.01 });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_awning_a) matByName.mat_cart_awning_a.color.set(p.stripeA);
    if (matByName.mat_cart_awning_b) matByName.mat_cart_awning_b.color.set(p.stripeB);
    if (matByName.mat_cart_ceramic) matByName.mat_cart_ceramic.color.set(p.ceramic);
    if (matByName.mat_cart_pastry) matByName.mat_cart_pastry.color.set(p.pastry);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.55);
    }
  });

  // 1. Primary Cart Hull (Hollow Rear Service Cavity) & Countertop
  const hullGeo = makeRecessedPanel(L.cartW, L.bodyH, L.cartD, 0.058 * S, L.cartD * 0.56, 0.016 * S, { upAxis: '-z' });
  const hullMesh = markNamedPart(makeMesh('cart_main_hull', hullGeo, matBody));
  hullMesh.position.set(0, L.chassisY + L.bodyH * 0.5, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const innerShelf = makeMesh('cart_interior_shelf', makeRoundedBox(L.cartW - 0.14 * S, 0.022 * S, L.cartD * 0.44, 0.006 * S, 1, smooth), matWood);
  innerShelf.position.set(0, L.chassisY + L.doorH * 0.52, -L.cartD * 0.20);
  animGroup.add(innerShelf);

  const canisterGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.058 * S, 0.13 * S], [0.048 * S, 0.145 * S], [0, 0.145 * S]], 10);
  for (const [ci, cx] of [[1, -L.cartW * 0.18], [2, L.cartW * 0.14]]) {
    const can = makeMesh(`cart_supply_canister_${ci}`, canisterGeo, matBrass);
    can.position.set(cx, L.chassisY + L.doorH * 0.52 + 0.011 * S, -L.cartD * 0.22);
    animGroup.add(can);
  }
  canisterGeo.dispose();

  const counterMesh = markNamedPart(makeMesh('cart_countertop', makeRoundedBox(L.counterW, L.counterThick, L.counterD, 0.018 * S, 2, smooth), matWood));
  counterMesh.position.set(0, L.counterY - L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);

  const counterTrim = makeMesh('cart_counter_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.012 * S, 0.018 * S, L.counterD + 0.012 * S, 0.006 * S, 1, 2.8)), matBrass);
  counterTrim.position.set(0, L.counterY - L.counterThick + 0.012 * S, 0);
  animGroup.add(counterTrim);

  // Front Wainscoting, Plaque & 512px Signage Decal
  const frontWainscot = markNamedPart(makeMesh('cart_front_wainscot', makeRecessedPanel(L.cartW - 0.12 * S, L.bodyH - 0.10 * S, 0.032 * S, 0.036 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }), matWood));
  frontWainscot.position.set(0, L.chassisY + L.bodyH * 0.5, L.cartD * 0.5 + 0.008 * S);
  animGroup.add(frontWainscot);

  const signW = Math.min(L.cartW * 0.56, 0.72 * S);
  const signH = 0.26 * S;
  const signFrame = markNamedPart(makeMesh('cart_front_sign_frame', bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.024 * S, 0.008 * S, 1, 2.8)), matBrass));
  mountOnBounds(signFrame, frontWainscot, '+z', 0.003 * S, [0, 0.01 * S, 0], animGroup);

  const matSignDecal = makeCanvasDecal('mat_cart_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STREET BREW', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#F2C15A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('COFFEE & PASTRIES', w * 0.5, h * 0.70, w - 84);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06, transparent: false });
  mountSurfaceDecal('cart_front_sign_decal', signFrame, matSignDecal, [signW - 0.028 * S, signH - 0.028 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Corner Brass Guards & Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bodyH + 0.01 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`cart_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(sx * (L.cartW * 0.5 - 0.014 * S), L.chassisY + L.bodyH * 0.5, sz * (L.cartD * 0.5 - 0.014 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.chassisY + L.bodyH - 0.05 * S, sz * (L.cartD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 2. Undercarriage Frame, Spoked Wheels (-X) & Support Legs + Push Handle (+X)
  const chassisRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.04 * S, 0.042 * S, L.cartD - 0.06 * S, 0.008 * S, 1, 2.8));
  const chassisRail = markNamedPart(makeMesh('cart_chassis_frame', chassisRailGeo, matIron));
  chassisRail.position.set(0, L.chassisY - 0.018 * S, 0);
  animGroup.add(chassisRail);
  chassisRailGeo.dispose();

  const wheelZOff = L.cartD * 0.5 + 0.046 * S;
  makeStrutBetween('cart_wheel_axle', [L.axleX, L.rWheel, -wheelZOff - 0.02 * S], [L.axleX, L.rWheel, wheelZOff + 0.02 * S], 0.018 * S, matIron, { parent: animGroup });

  const tireGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube, L.rTireTube, 10, 20);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - L.rTireTube * 1.85, 0.014 * S, 8, 20);
  const hubGeo = makeLatheProfile([[0, -0.032 * S], [0.036 * S, -0.032 * S], [0.042 * S, 0], [0.036 * S, 0.032 * S], [0, 0.032 * S]], 12);
  hubGeo.rotateX(Math.PI * 0.5);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const wz = sz * wheelZOff;
    makeStrutBetween(`cart_axle_drop_${tag}`, [L.axleX, L.chassisY - 0.01 * S, sz * (L.cartD * 0.5 - 0.08 * S)], [L.axleX, L.rWheel, sz * (L.cartD * 0.5 - 0.02 * S)], 0.018 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    const tire = markNamedPart(makeMesh(`cart_wheel_tire_${tag}`, tireGeo, matRubber));
    tire.position.set(L.axleX, L.rWheel, wz);
    const rim = makeMesh(`cart_wheel_rim_${tag}`, rimGeo, matBrass);
    rim.position.set(L.axleX, L.rWheel, wz);
    const hub = makeMesh(`cart_wheel_hub_${tag}`, hubGeo, matBrass);
    hub.position.set(L.axleX, L.rWheel, wz);
    animGroup.add(tire, rim, hub);

    const rInnerRim = L.rWheel - L.rTireTube * 1.85;
    for (let si = 0; si < 8; si++) {
      const ang = (si / 8) * Math.PI * 2;
      const sx = L.axleX + Math.cos(ang) * rInnerRim;
      const sy = L.rWheel + Math.sin(ang) * rInnerRim;
      makeStrutBetween(`cart_wheel_spoke_${tag}_${si}`, [L.axleX, L.rWheel, wz], [sx, sy, wz], 0.008 * S, matIron, { parent: animGroup, embed: 0.010 * S });
    }
  }
  tireGeo.dispose(); rimGeo.dispose(); hubGeo.dispose();

  const legGeo = makeLatheProfile([[0, 0.028 * S], [0.022 * S, 0.028 * S], [0.026 * S, L.chassisY - 0.01 * S], [0, L.chassisY - 0.01 * S]], 10);
  const footPadGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.034 * S], [0, 0.034 * S]], 10);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const lz = sz * (L.cartD * 0.5 - 0.075 * S);
    const leg = markNamedPart(makeMesh(`cart_support_leg_${tag}`, legGeo, matIron));
    leg.position.set(L.legX, 0, lz);
    const pad = makeMesh(`cart_foot_pad_${tag}`, footPadGeo, matRubber);
    pad.position.set(L.legX, 0, lz);
    animGroup.add(leg, pad);
    makeStrutBetween(`cart_under_brace_${tag}`, [L.axleX, L.rWheel, lz], [L.legX, 0.12 * S, lz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  }
  makeStrutBetween('cart_leg_stretcher', [L.legX, 0.11 * S, -(L.cartD * 0.5 - 0.075 * S)], [L.legX, 0.11 * S, L.cartD * 0.5 - 0.075 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  legGeo.dispose(); footPadGeo.dispose();

  // Push Handle on +X Side
  const handleX = L.counterW * 0.5 + 0.11 * S;
  const handleY = L.counterY + 0.025 * S;
  const handleSpanZ = L.cartD * 0.34;
  for (const sz of [-1, 1]) {
    const armGeo = makeTaperedTube([
      [L.cartW * 0.5 - 0.02 * S, L.counterY - 0.07 * S, sz * handleSpanZ],
      [L.counterW * 0.5 + 0.05 * S, L.counterY - 0.03 * S, sz * handleSpanZ],
      [handleX, handleY, sz * handleSpanZ]
    ], 0.014 * S, 10, 8);
    animGroup.add(makeMesh(`cart_push_arm_${sz > 0 ? 'f' : 'b'}`, armGeo, matBrass));
    armGeo.dispose();
  }
  const gripGeo = makeLatheProfile([[0, -handleSpanZ - 0.02 * S], [0.020 * S, -handleSpanZ - 0.02 * S], [0.022 * S, 0], [0.020 * S, handleSpanZ + 0.02 * S], [0, handleSpanZ + 0.02 * S]], 12);
  gripGeo.rotateX(Math.PI * 0.5);
  const pushGrip = markNamedPart(makeMesh('cart_push_handle', gripGeo, matWood));
  pushGrip.position.set(handleX, handleY, 0);
  animGroup.add(pushGrip);
  gripGeo.dispose();

  // 3. Articulated Rear Service Doors (-Z Outward Swing) & Sliding Cash Drawer (-Z Prismatic)
  const drawerY = L.chassisY + L.bodyH - 0.085 * S;
  const drawerX = L.cartW * 0.22;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [drawerX, drawerY, -L.cartD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFront = makeMesh('cart_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.006 * S, 1, 2.8)), matBody);
  drawerFront.position.set(0, 0, -0.008 * S);
  const drawerPull = makeMesh('cart_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.8)), matBrass);
  drawerPull.position.set(0, 0, -0.026 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);
  drawerBoxGeo.dispose();

  const doorCenterY = L.chassisY + 0.032 * S + L.doorH * 0.5;
  const doorHingeX = L.cartW * 0.5 - 0.072 * S;
  const doorHingeZ = -L.cartD * 0.5 - 0.008 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, doorCenterY, doorHingeZ], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, openAmount * 1.48, 0] });
  const doorLPanel = makeMesh('cart_rear_door_l', makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.028 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }), matBody);
  doorLPanel.position.set(-L.doorW * 0.5, 0, 0);
  const doorLHandle = makeMesh('cart_door_handle_l', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.022 * S, 0.005 * S, 1, 2.8)), matBrass);
  doorLHandle.position.set(-L.doorW + 0.042 * S, 0.02 * S, -0.020 * S);
  doorLOff.add(doorLPanel, doorLHandle);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-doorHingeX, doorCenterY, doorHingeZ], {
    role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, -openAmount * 1.48, 0] });
  const doorRPanel = makeMesh('cart_rear_door_r', makeRecessedPanel(L.doorW, L.doorH, 0.024 * S, 0.028 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }), matBody);
  doorRPanel.position.set(L.doorW * 0.5, 0, 0);
  const doorRHandle = makeMesh('cart_door_handle_r', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.022 * S, 0.005 * S, 1, 2.8)), matBrass);
  doorRHandle.position.set(L.doorW - 0.042 * S, 0.02 * S, -0.020 * S);
  doorROff.add(doorRPanel, doorRHandle);

  // 4. Countertop Hero Props: Glass Pastry Vitrine (-X) & Brass Brewer (+X)
  const vitX = -L.cartW * 0.22;
  const vitZ = 0.02 * S;
  const vitW = 0.44 * S;
  const vitH = 0.30 * S;
  const vitD = 0.34 * S;
  const vitBase = markNamedPart(makeMesh('cart_vitrine_base', makeRoundedBox(vitW, 0.026 * S, vitD, 0.008 * S, 1, smooth), matIron));
  vitBase.position.set(vitX, L.counterY + 0.013 * S, vitZ);
  const vitTop = makeMesh('cart_vitrine_top', makeRoundedBox(vitW, 0.022 * S, vitD, 0.008 * S, 1, smooth), matIron);
  vitTop.position.set(vitX, L.counterY + vitH - 0.011 * S, vitZ);
  animGroup.add(vitBase, vitTop);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      makeStrutBetween(`cart_vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [vitX + sx * (vitW * 0.5 - 0.014 * S), L.counterY + 0.02 * S, vitZ + sz * (vitD * 0.5 - 0.014 * S)],
        [vitX + sx * (vitW * 0.5 - 0.014 * S), L.counterY + vitH - 0.016 * S, vitZ + sz * (vitD * 0.5 - 0.014 * S)],
        0.009 * S, matBrass, { parent: animGroup });
    }
  }
  const vitGlass = makeMesh('cart_vitrine_glass', makeRoundedBox(vitW - 0.026 * S, vitH - 0.046 * S, vitD - 0.026 * S, 0.006 * S, 1, 3.0), matGlass, false);
  vitGlass.position.set(vitX, L.counterY + vitH * 0.5, vitZ);
  animGroup.add(vitGlass);

  const pastryTray = makeMesh('cart_pastry_tray', makeRoundedBox(vitW - 0.08 * S, 0.014 * S, vitD - 0.08 * S, 0.004 * S, 1, 2.8), matCeramic);
  pastryTray.position.set(vitX, L.counterY + 0.034 * S, vitZ);
  animGroup.add(pastryTray);

  const bunGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.5, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 11 });
  for (const [pi, px, pz] of [[1, -0.09, -0.04], [2, 0.08, -0.03], [3, -0.06, 0.06], [4, 0.09, 0.06]]) {
    const bun = makeMesh(`cart_pastry_${pi}`, bunGeo, matPastry);
    bun.position.set(vitX + px * S, L.counterY + 0.068 * S, vitZ + pz * S);
    bun.rotation.y = (rand() - 0.5) * 0.5;
    animGroup.add(bun);
  }
  bunGeo.dispose();

  // Artisan Brass Espresso Brewer (+X)
  const brewX = L.cartW * 0.24;
  const brewZ = -0.05 * S;
  const brewBase = markNamedPart(makeMesh('cart_brewer_base', makeRoundedBox(0.26 * S, 0.08 * S, 0.24 * S, 0.014 * S, 2, smooth), matIron));
  brewBase.position.set(brewX, L.counterY + 0.04 * S, brewZ);
  const boilerGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.086 * S, 0.20 * S], [0.078 * S, 0.24 * S],
    [0.045 * S, 0.275 * S], [0.018 * S, 0.295 * S], [0.022 * S, 0.315 * S], [0, 0.325 * S]
  ], 14);
  const boiler = markNamedPart(makeMesh('cart_brewer_boiler', boilerGeo, matBrass));
  boiler.position.set(brewX, L.counterY + 0.075 * S, brewZ - 0.01 * S);
  animGroup.add(brewBase, boiler);
  boilerGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.018 * S], [0, 0.018 * S]], 12);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = makeMesh('cart_brewer_gauge', gaugeBezelGeo, matIron);
  gaugeBezel.position.set(brewX, L.counterY + 0.21 * S, brewZ + 0.078 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_cart_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
    ctx2d.fillStyle = '#FFF8EB';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#2E343E'; ctx2d.lineWidth = 5;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 4, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B'; ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.55, cy - r * 0.45); ctx2d.stroke();
    ctx2d.fillStyle = '#2E343E';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 6, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('cart_gauge_face', gaugeBezel, matGaugeDecal, [0.056 * S, 0.056 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const wandGeo = makeTaperedTube([
    [brewX - 0.075 * S, L.counterY + 0.22 * S, brewZ + 0.02 * S],
    [brewX - 0.115 * S, L.counterY + 0.17 * S, brewZ + 0.05 * S],
    [brewX - 0.118 * S, L.counterY + 0.10 * S, brewZ + 0.06 * S]
  ], 0.008 * S, 8, 6);
  animGroup.add(makeMesh('cart_steam_wand', wandGeo, matBrass));
  wandGeo.dispose();

  // Stacked Ceramic Cups
  const cupGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.038 * S, 0.075 * S], [0.032 * S, 0.075 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]], 10);
  for (const [ci, cx, cy, cz] of [[1, 0.06, 0, 0.14], [2, 0.06, 0.042, 0.14], [3, 0.15, 0, 0.15]]) {
    const cup = makeMesh(`cart_ceramic_cup_${ci}`, cupGeo, matCeramic);
    cup.position.set(cx * S, L.counterY + cy * S, cz * S);
    cup.rotation.z = (rand() - 0.5) * 0.04;
    animGroup.add(cup);
  }
  cupGeo.dispose();

  // 5. Optional Overhead Striped Canopy, Scalloped Valances & Night Edison Bulbs
  const postX = L.cartW * 0.5 - 0.045 * S;
  const postZ = L.cartD * 0.5 - 0.045 * S;
  if (L.hasCanopy) {
    const postH = L.canopyY - L.counterY + 0.02 * S;
    const postGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, postH], [0, postH]], 10);
    const collarGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * postX, pz = sz * postZ;
        const post = markNamedPart(makeMesh(`cart_canopy_post_${tag}`, postGeo, matIron));
        post.position.set(px, L.counterY - 0.01 * S, pz);
        const col = makeMesh(`cart_post_collar_${tag}`, collarGeo, matBrass);
        col.position.set(px, L.counterY, pz);
        animGroup.add(post, col);
      }
    }
    postGeo.dispose(); collarGeo.dispose();

    // Canopy Perimeter Header Frame
    for (const sz of [-1, 1]) {
      makeStrutBetween(`cart_canopy_beam_x_${sz > 0 ? 'f' : 'b'}`, [-postX, L.canopyY, sz * postZ], [postX, L.canopyY, sz * postZ], 0.016 * S, matIron, { parent: animGroup });
    }
    for (const sx of [-1, 1]) {
      makeStrutBetween(`cart_canopy_beam_z_${sx > 0 ? 'l' : 'r'}`, [sx * postX, L.canopyY, -postZ], [sx * postX, L.canopyY, postZ], 0.016 * S, matIron, { parent: animGroup });
    }

    // Flared Awning Base + Raised Alternating Fabric Stripes
    const roofSag = 0.035 * S;
    const roofBaseGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.026 * S, roofSag, { ridgeAxis: 'x' });
    const roofBase = markNamedPart(makeMesh('cart_canopy_roof', roofBaseGeo, matAwningB));
    roofBase.position.set(0, L.canopyY, 0);
    animGroup.add(roofBase);
    roofBaseGeo.dispose();

    const stripeCount = 7;
    const stripeW = L.roofW / stripeCount;
    for (let i = 0; i < stripeCount; i++) {
      const xCenter = -L.roofW * 0.5 + (i + 0.5) * stripeW;
      const isPrimary = i % 2 === 0;
      if (isPrimary) {
        const pts = [];
        for (let s = 0; s <= 6; s++) {
          const tz = -L.roofD * 0.48 + (s / 6) * L.roofD * 0.96;
          const ry = L.canopyY + evalFlaredRoofY(xCenter, tz, L.roofW, L.roofPitchH, L.roofD, roofSag, 'x') + 0.018 * S;
          pts.push([xCenter, ry, tz]);
        }
        const stripeGeo = makeTaperedTube(pts, stripeW * 0.46, 12, 6, { profile: 'strap', aspect: 0.14, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`cart_awning_stripe_${i}`, stripeGeo, matAwningA));
        stripeGeo.dispose();
      }

      // Scalloped Front & Rear Valance Tabs
      for (const sz of [-1, 1]) {
        const valTab = makeMesh(`cart_valance_${sz > 0 ? 'f' : 'b'}_${i}`, makeRoundedBox(stripeW * 0.92, 0.11 * S, 0.016 * S, 0.008 * S, 1, 2.2), isPrimary ? matAwningA : matAwningB);
        valTab.position.set(xCenter, L.canopyY - 0.045 * S, sz * (L.roofD * 0.5 - 0.012 * S));
        animGroup.add(valTab);
      }
    }

    const ridgeCap = makeMesh('cart_canopy_ridge', makeRoundedBox(L.roofW + 0.02 * S, 0.032 * S, 0.044 * S, 0.012 * S, 1, 2.6), matBrass);
    ridgeCap.position.set(0, L.canopyY + L.roofPitchH + 0.022 * S, 0);
    animGroup.add(ridgeCap);

    // Warm Edison Pendant Bulbs (Front & Rear Eaves)
    const bulbGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    const socketGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.022 * S, 8);
    const bulbCount = 5;
    for (let bi = 0; bi < bulbCount; bi++) {
      const bx = -postX * 0.84 + (bi / (bulbCount - 1)) * (postX * 1.68);
      for (const sz of [-1, 1]) {
        if (sz < 0 && bi % 2 === 1) continue;
        const bz = sz * (postZ + 0.035 * S);
        const sock = makeMesh(`cart_bulb_sock_${sz > 0 ? 'f' : 'b'}_${bi}`, socketGeo, matBrass);
        sock.position.set(bx, L.canopyY - 0.026 * S, bz);
        const bulb = makeMesh(`cart_bulb_glow_${sz > 0 ? 'f' : 'b'}_${bi}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, L.canopyY - 0.052 * S, bz);
        animGroup.add(sock, bulb);
      }
    }
    bulbGeo.dispose(); socketGeo.dispose();

    // Asymmetric Hanging Side Menu Tag (+X Post)
    const sideSignBracket = makeStrutBetween('cart_side_sign_arm', [postX, L.canopyY - 0.22 * S, 0], [postX + 0.24 * S, L.canopyY - 0.22 * S, 0], 0.010 * S, matIron, { parent: animGroup });
    const sideSignBoard = markNamedPart(makeMesh('cart_side_menu_tag', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.018 * S, 0.006 * S, 1, 2.8)), matBrass));
    sideSignBoard.position.set(postX + 0.13 * S, L.canopyY - 0.31 * S, 0);
    animGroup.add(sideSignBracket, sideSignBoard);
  } else {
    // Open-Air Brass Corner Finials when Canopy is Off
    const finialGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.018 * S, 0.032 * S], [0.024 * S, 0.056 * S], [0, 0.072 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const fin = makeMesh(`cart_corner_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
        fin.position.set(sx * postX, L.counterY, sz * postZ);
        animGroup.add(fin);
      }
    }
    finialGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY, 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasCanopy ? L.canopyY + L.roofPitchH + 0.04 * S : L.counterY + 0.32 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([hullMesh, counterMesh, chassisRail], {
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
      center: [0, L.canopyY + L.roofPitchH * 0.5, 0],
      halfExtents: [L.roofW * 0.5, L.roofPitchH * 0.65, L.roofD * 0.5],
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