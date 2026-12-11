// Asset: urban_street_cart | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban street vendor cart with striped awning canopy, spoked carriage wheels,
// hinged warming lid, rear sliding cash drawer, espresso urn, and night-lit menu signage.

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
  affordances: ['placeable_floor', 'openable_drawer', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['urban', 'street', 'cart', 'vendor', 'food', 'coffee', 'retail', 'shop', 'market', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the serving counter for placing orders, trays, or small props',
    interior_socket: 'Inside the rear sliding vendor supply and cash drawer',
    slot_1: 'Inside the recessed countertop warming tray for food items',
    top_stack: 'Top crown of the awning ridge or counter for signs or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_bistro',
      options: ['classic_bistro', 'metro_espresso', 'neon_nightmarket']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.18,
      max: 1.78,
      step: 0.10
    },
    hasAwningCanopy: {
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
      label: 'Classic Bistro Cart',
      values: { colorway: 'classic_bistro', accentColor: '', cartWidth: 1.48, hasAwningCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Espresso Cart',
      values: { colorway: 'metro_espresso', accentColor: '', cartWidth: 1.18, hasAwningCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Street Food Stall',
      values: { colorway: 'classic_bistro', accentColor: '', cartWidth: 1.78, hasAwningCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Nightmarket Cart',
      values: { colorway: 'neon_nightmarket', accentColor: '#00E5FF', cartWidth: 1.58, hasAwningCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Canopy-Free Espresso Bar',
      values: { colorway: 'metro_espresso', accentColor: '#FF9E2C', cartWidth: 1.38, hasAwningCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_bistro_stool',
    'sidewalk_menu_chalkboard',
    'urban_trash_bin',
    'corner_cafe_lamppost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_bistro', 'metro_espresso', 'neon_nightmarket'], 'classic_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 1.18, 1.78, 1.48);
  const hasAwningCanopy = options.hasAwningCanopy !== undefined ? Boolean(options.hasAwningCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasAwningCanopy, openAmount, nightMode, scale: S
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
    classic_bistro: {
      wood: '#946239',
      awning: '#C93B4B',
      cream: '#FFF4E0',
      steel: '#B8C4D0',
      brass: '#D4A24C',
      iron: '#363C46',
      glow: '#FF9E2C'
    },
    metro_espresso: {
      wood: '#6A4428',
      awning: '#2F6F4E',
      cream: '#F5EBD6',
      steel: '#A9B6C4',
      brass: '#C98A4B',
      iron: '#2B3038',
      glow: '#FFD166'
    },
    neon_nightmarket: {
      wood: '#4B5563',
      awning: '#2F6FD6',
      cream: '#F2C94C',
      steel: '#C4D0DC',
      brass: '#E0B24C',
      iron: '#242933',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_bistro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cartW = cartWidth * S;
  const cartD = 0.78 * S;
  const counterY = 0.82 * S;
  const counterThick = 0.052 * S;
  const chassisBotY = 0.28 * S;
  const chassisFrameH = 0.048 * S;
  const bodyBotY = chassisBotY + chassisFrameH;
  const bodyH = counterY - counterThick - bodyBotY;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const rWheel = 0.24 * S;
  const wheelX = cartW * 0.28;
  const wheelZ = cartD * 0.5 + 0.044 * S;
  const legX = -cartW * 0.36;
  const legZ = cartD * 0.5 - 0.085 * S;
  const trayW = Math.min(0.48 * S, cartW * 0.34);
  const trayD = 0.38 * S;
  const trayX = -cartW * 0.14;
  const trayZ = 0.02 * S;
  const drawerW = Math.min(0.46 * S, cartW * 0.34);
  const drawerH = 0.14 * S;
  const drawerD = 0.42 * S;
  const drawerStroke = 0.26 * S;
  const canopyY = 2.02 * S;
  const canopyRidgeH = 0.24 * S;

  const L = strictLayout({
    S, cartW, cartD, counterY, counterThick, chassisBotY, chassisFrameH,
    bodyBotY, bodyH, bodyCenterY, rWheel, wheelX, wheelZ, legX, legZ,
    trayW, trayD, trayX, trayZ, drawerW, drawerH, drawerD, drawerStroke,
    canopyY, canopyRidgeH, hasAwningCanopy
  });

  const smooth = roleProfile ? roleProfile.smoothness : 2.45;
  const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matAwning = makeMat('mat_cart_awning', 'cloth_accent', { color: pal.awning, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matCream = makeMat('mat_cart_cream', 'cloth_accent', { color: pal.cream, roughness: 0.85, metalness: 0.0, microKind: 'cloth_fold' });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', { color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', { color: '#262A30', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matFood = makeMat('mat_cart_food', 'primary_surface', { color: '#E09F4B', roughness: 0.62, metalness: 0.02 });
  const matRedBottle = makeMat('mat_cart_ketchup', 'secondary_trim', { color: '#D63A3A', roughness: 0.38, metalness: 0.04 });
  const matYellowBottle = makeMat('mat_cart_mustard', 'secondary_trim', { color: '#E8B838', roughness: 0.38, metalness: 0.04 });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_bistro;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_awning) matByName.mat_cart_awning.color.set(p.awning);
    if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(g);
      setDayEmissive(matByName.mat_cart_glow, g, 0.22);
      setNightEmissive(matByName.mat_cart_glow, g, 1.55);
    }
  });

  // ---- Primary Chassis & Cabinet Body ----
  const bodyGroup = makeGroup('cart_body_group');
  animGroup.add(bodyGroup);

  const subFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.03 * S, L.chassisFrameH, L.cartD + 0.03 * S, 0.012 * S, 2, smooth));
  const subFrame = markNamedPart(makeMesh('cart_subframe', subFrameGeo, matIron));
  subFrame.position.set(0, L.chassisBotY + L.chassisFrameH * 0.5, 0);
  bodyGroup.add(subFrame);
  subFrameGeo.dispose();

  const cabinetGeo = makeRoundedBox(L.cartW, L.bodyH, L.cartD, 0.018 * S, 2, smooth);
  const cabinetMesh = markNamedPart(makeMesh('cart_cabinet', cabinetGeo, matWood));
  cabinetMesh.position.set(0, L.bodyCenterY, 0);
  bodyGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Front recessed wainscoting panel (+Z)
  const frontWainscotGeo = makeRecessedPanel(L.cartW - 0.14 * S, L.bodyH - 0.07 * S, 0.028 * S, 0.038 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const frontWainscot = makeMesh('cart_front_wainscot', frontWainscotGeo, matWood);
  frontWainscot.position.set(0, L.bodyCenterY, L.cartD * 0.5 + 0.008 * S);
  bodyGroup.add(frontWainscot);
  frontWainscotGeo.dispose();

  // Corner brass guards & 1.5x domed rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH + 0.01 * S, 0.042 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`cart_corner_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.cartW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.cartD * 0.5 - 0.012 * S));
      bodyGroup.add(guard);

      for (const ry of [L.bodyBotY + 0.06 * S, L.bodyBotY + L.bodyH - 0.06 * S]) {
        const riv = makeMesh(`cart_rivet_${tag}_${ry > L.bodyCenterY ? 'top' : 'bot'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 - 0.010 * S), ry, sz * (L.cartD * 0.5 + 0.010 * S));
        bodyGroup.add(riv);
      }
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Countertop slab + under-lip LED accent bar
  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.07 * S, L.counterThick, L.cartD + 0.07 * S, 0.016 * S, 2, smooth));
  const counterMesh = markNamedPart(makeMesh('cart_countertop', counterGeo, matSteel));
  counterMesh.position.set(0, L.counterY - L.counterThick * 0.5, 0);
  bodyGroup.add(counterMesh);
  counterGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.cartW * 0.72, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const ledBar = makeMesh('cart_underlip_led', ledBarGeo, matGlow, false);
  ledBar.position.set(0, L.counterY - L.counterThick - 0.008 * S, L.cartD * 0.5 + 0.016 * S);
  bodyGroup.add(ledBar);
  ledBarGeo.dispose();

  // Front menu signboard mounted cleanly in front of wainscoting (+Z)
  const signW = Math.min(0.68 * S, L.cartW * 0.48);
  const signH = L.bodyH * 0.68;
  const signFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.026 * S, 0.008 * S, 2, 2.6));
  const signFrame = markNamedPart(makeMesh('cart_front_signboard', signFrameGeo, matIron));
  signFrame.position.set(-L.cartW * 0.04, L.bodyCenterY, L.cartD * 0.5 + 0.036 * S);
  bodyGroup.add(signFrame);
  signFrameGeo.dispose();

  const matMenuDecal = makeCanvasDecal('mat_cart_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STREET BISTRO', w * 0.5, 72, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(48, 88, w - 96, 4);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ESPRESSO & LATTE', 44, 134, w * 0.64);
    ctx2d.fillText('HOT BUNS & BITES', 44, 178, w * 0.64);
    ctx2d.fillText('FRESH COLD BREW', 44, 222, w * 0.64);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('$4', w - 44, 134, 80);
    ctx2d.fillText('$6', w - 44, 178, 80);
    ctx2d.fillText('$5', w - 44, 222, 80);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.08, transparent: false });
  mountSurfaceDecal('cart_front_menu_decal', signFrame, matMenuDecal, [signW - 0.03 * S, signH - 0.03 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  // ---- Rear Vendor Side (-Z): Louvered Utility Bay & Sliding Supply Drawer ----
  const louverW = Math.min(0.42 * S, L.cartW * 0.30);
  const louverH = L.bodyH * 0.64;
  const louverBayGeo = makeRecessedPanel(louverW, louverH, 0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const louverBay = markNamedPart(makeMesh('cart_rear_utility_bay', louverBayGeo, matIron));
  louverBay.position.set(L.cartW * 0.24, L.bodyCenterY, -L.cartD * 0.5 - 0.006 * S);
  bodyGroup.add(louverBay);
  louverBayGeo.dispose();

  const slatGeo = makeRoundedBox(louverW - 0.06 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const sy = L.bodyCenterY - louverH * 0.28 + i * (louverH * 0.185);
    const slat = makeMesh(`cart_rear_louver_${i + 1}`, slatGeo, matSteel);
    slat.position.set(L.cartW * 0.24, sy, -L.cartD * 0.5 - 0.014 * S);
    slat.rotation.x = 0.28;
    bodyGroup.add(slat);
  }
  slatGeo.dispose();

  const drawerX = -L.cartW * 0.18;
  const drawerY = L.bodyBotY + L.bodyH - L.drawerH * 0.5 - 0.04 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [drawerX, drawerY, -L.cartD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('cart_supply_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, smooth));
  const drawerFace = makeMesh('cart_supply_drawer_face', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, -0.012 * S);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerPull = makeMesh('cart_supply_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.032 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose();
  drawerFaceGeo.dispose();
  drawerPullGeo.dispose();

  // ---- Undercarriage: Spoked Main Wheels (+X end) + Support Legs & Push Handle (-X end) ----
  makeStrutBetween('cart_main_axle', [L.wheelX, L.rWheel, -L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.018 * S, matIron, {
    parent: bodyGroup, embed: 0.01 * S
  });

  const tireGeo = new THREE.TorusGeometry(L.rWheel - 0.022 * S, 0.022 * S, 10, 22);
  const rimGeo = new THREE.TorusGeometry(L.rWheel - 0.042 * S, 0.011 * S, 8, 22);
  const hubGeo = makeLatheProfile([[0, -0.028 * S], [0.036 * S, -0.028 * S], [0.042 * S, 0], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 12);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const wz = sz * L.wheelZ;
    makeStrutBetween(`cart_axle_hanger_${tag}`, [L.wheelX, L.chassisBotY + 0.025 * S, sz * (L.cartD * 0.5 - 0.06 * S)], [L.wheelX, L.rWheel, sz * (L.cartD * 0.5 - 0.02 * S)], 0.016 * S, matIron, {
      parent: bodyGroup, embed: 0.015 * S
    });

    const wGroup = makeGroup(`cart_wheel_${tag}`);
    wGroup.position.set(L.wheelX, L.rWheel, wz);
    bodyGroup.add(wGroup);

    const tire = markNamedPart(makeMesh(`cart_tire_${tag}`, tireGeo, matRubber));
    const rim = makeMesh(`cart_rim_${tag}`, rimGeo, matBrass);
    const hub = makeMesh(`cart_hub_${tag}`, hubGeo, matBrass);
    hub.rotation.x = Math.PI / 2;
    wGroup.add(tire, rim, hub);

    const rSpokeEnd = L.rWheel - 0.044 * S;
    for (let k = 0; k < 8; k++) {
      const ang = (k / 8) * Math.PI * 2;
      makeStrutBetween(`cart_spoke_${tag}_${k + 1}`, [0, 0, 0], [Math.cos(ang) * rSpokeEnd, Math.sin(ang) * rSpokeEnd, 0], 0.006 * S, matSteel, {
        parent: wGroup, embed: 0.008 * S
      });
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();

  // Support legs + rubber feet on -X side (grounded cleanly at y = 0)
  const footPadGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.042 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]], 12);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const lz = sz * L.legZ;
    makeStrutBetween(`cart_support_leg_${tag}`, [L.legX, 0.042 * S, lz], [L.legX, L.chassisBotY + 0.03 * S, lz], 0.020 * S, matIron, {
      parent: bodyGroup, embed: 0.012 * S
    });
    const footPad = markNamedPart(makeMesh(`cart_support_foot_${tag}`, footPadGeo, matRubber));
    footPad.position.set(L.legX, 0, lz);
    bodyGroup.add(footPad);
  }
  footPadGeo.dispose();

  makeStrutBetween('cart_leg_crossbrace', [L.legX, 0.14 * S, -L.legZ], [L.legX, 0.14 * S, L.legZ], 0.014 * S, matIron, {
    parent: bodyGroup, embed: 0.012 * S
  });

  // Push handle bar on -X side (hero asymmetry)
  const handleOutX = -L.cartW * 0.5 - 0.18 * S;
  const handleY = L.counterY + 0.06 * S;
  const handleZSpan = L.cartD * 0.34;
  for (const sz of [-1, 1]) {
    makeStrutBetween(`cart_push_arm_${sz > 0 ? 'f' : 'b'}`, [-L.cartW * 0.5 + 0.015 * S, L.counterY - 0.06 * S, sz * handleZSpan], [handleOutX, handleY, sz * handleZSpan], 0.014 * S, matIron, {
      parent: bodyGroup, embed: 0.014 * S
    });
  }
  const gripLen = handleZSpan * 2 + 0.05 * S;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5], [0.018 * S, -gripLen * 0.5], [0.022 * S, -gripLen * 0.38],
    [0.022 * S, gripLen * 0.38], [0.018 * S, gripLen * 0.5], [0, gripLen * 0.5]
  ], 12);
  const pushGrip = markNamedPart(makeMesh('cart_push_handle', gripGeo, matWood));
  pushGrip.rotation.x = Math.PI / 2;
  pushGrip.position.set(handleOutX, handleY, 0);
  bodyGroup.add(pushGrip);
  gripGeo.dispose();

  // ---- Countertop: Recessed Warming Tray + Articulated Sneeze-Guard Lid (lid_pivot) ----
  const trayGeo = makeRecessedPanel(L.trayW, 0.072 * S, L.trayD, 0.024 * S, 0.054 * S, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('cart_warming_tray', trayGeo, matSteel));
  trayMesh.position.set(L.trayX, L.counterY + 0.030 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Stylized warm buns inside the recessed tray
  const bunGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.45, scaleY: 0.68, scaleZ: 0.92, seed: 11 });
  for (const [bi, bx, bz] of [[1, -0.10, -0.05], [2, 0.06, -0.04], [3, -0.08, 0.07], [4, 0.08, 0.06]]) {
    const bun = makeMesh(`cart_food_bun_${bi}`, bunGeo, matFood);
    bun.position.set(L.trayX + bx * S, L.counterY + 0.036 * S, L.trayZ + bz * S);
    bun.rotation.y = 0.14 * (bi - 2.5);
    animGroup.add(bun);
  }
  bunGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.trayX, L.counterY + 0.068 * S, L.trayZ - L.trayD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGlassH = 0.095 * S;
  const lidGlassGeo = makeRoundedBox(L.trayW - 0.024 * S, lidGlassH, L.trayD - 0.024 * S, 0.014 * S, 2, 2.5);
  const lidGlass = markNamedPart(makeMesh('cart_lid_glass', lidGlassGeo, matGlass, false));
  lidGlass.position.set(0, lidGlassH * 0.5, L.trayD * 0.5);
  const lidRimGeo = makeRecessedPanel(L.trayW + 0.012 * S, 0.026 * S, L.trayD + 0.012 * S, 0.022 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' });
  const lidRim = makeMesh('cart_lid_frame', lidRimGeo, matBrass);
  lidRim.position.set(0, 0.012 * S, L.trayD * 0.5);
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const lidHandle = makeMesh('cart_lid_handle', lidHandleGeo, matBrass);
  lidHandle.position.set(0, 0.035 * S, L.trayD + 0.014 * S);
  lidOff.add(lidGlass, lidRim, lidHandle);
  lidGlassGeo.dispose();
  lidRimGeo.dispose();
  lidHandleGeo.dispose();

  // ---- Countertop Right: Brass Espresso Boiler, Pressure Gauge, Condiments & Cups ----
  const urnX = L.cartW * 0.25;
  const urnZ = -0.05 * S;
  const urnBaseGeo = makeRoundedBox(0.24 * S, 0.042 * S, 0.24 * S, 0.010 * S, 2, smooth);
  const urnBase = makeMesh('cart_espresso_base', urnBaseGeo, matIron);
  urnBase.position.set(urnX, L.counterY + 0.020 * S, urnZ);
  animGroup.add(urnBase);
  urnBaseGeo.dispose();

  const boilerGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.105 * S, 0.03 * S], [0.105 * S, 0.24 * S],
    [0.092 * S, 0.28 * S], [0.042 * S, 0.31 * S], [0.024 * S, 0.34 * S], [0, 0.34 * S]
  ], 16);
  const boilerMesh = markNamedPart(makeMesh('cart_espresso_boiler', boilerGeo, matBrass));
  boilerMesh.position.set(urnX, L.counterY + 0.038 * S, urnZ);
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  // Circular pressure gauge dial on front of boiler
  const rGauge = 0.034 * S;
  const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.016 * S], [0, 0.016 * S]], 14);
  const gaugeBezel = makeMesh('cart_pressure_gauge', gaugeBezelGeo, matSteel);
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(urnX, L.counterY + 0.21 * S, urnZ + 0.098 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_cart_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.55, cy - r * 0.45);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.2);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });
  mountSurfaceDecal('cart_gauge_dial_decal', gaugeBezel, matGaugeDecal, [rGauge * 1.72, rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Steam wand
  const wandGeo = makeTaperedTube([
    [urnX - 0.085 * S, L.counterY + 0.22 * S, urnZ + 0.03 * S],
    [urnX - 0.135 * S, L.counterY + 0.18 * S, urnZ + 0.08 * S],
    [urnX - 0.145 * S, L.counterY + 0.10 * S, urnZ + 0.10 * S]
  ], [0.009 * S, 0.007 * S, 0.006 * S], 10, 8);
  const steamWand = makeMesh('cart_steam_wand', wandGeo, matSteel);
  animGroup.add(steamWand);
  wandGeo.dispose();

  // Condiment squeeze bottles & stacked paper cups
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.11 * S], [0.016 * S, 0.135 * S],
    [0.006 * S, 0.175 * S], [0, 0.175 * S]
  ], 10);
  const ketchup = makeMesh('cart_condiment_red', bottleGeo, matRedBottle);
  ketchup.position.set(urnX + 0.15 * S, L.counterY - 0.002 * S, 0.17 * S);
  ketchup.rotation.z = 0.03;
  const mustard = makeMesh('cart_condiment_yellow', bottleGeo, matYellowBottle);
  mustard.position.set(urnX + 0.08 * S, L.counterY - 0.002 * S, 0.21 * S);
  mustard.rotation.z = -0.035;
  animGroup.add(ketchup, mustard);
  bottleGeo.dispose();

  const cupGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.042 * S, 0.105 * S], [0.045 * S, 0.115 * S], [0, 0.115 * S]], 12);
  for (let c = 0; c < 2; c++) {
    const cup = makeMesh(`cart_cup_stack_${c + 1}`, cupGeo, matCream);
    cup.position.set(-L.cartW * 0.42, L.counterY - 0.002 * S + c * 0.035 * S, 0.18 * S);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  // ---- Optional Overhead Striped Awning Canopy, Marquee & Hanging Lanterns ----
  let canopyGroup = null;
  if (L.hasAwningCanopy) {
    canopyGroup = makeGroup('cart_canopy_group');
    animGroup.add(canopyGroup);

    const postX = L.cartW * 0.5 - 0.045 * S;
    const postZ = L.cartD * 0.5 - 0.045 * S;
    const flangeGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.026 * S, 0.035 * S], [0, 0.035 * S]], 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * postX;
        const pz = sz * postZ;
        makeStrutBetween(`cart_canopy_post_${tag}`, [px, L.counterY - 0.015 * S, pz], [px, L.canopyY + 0.02 * S, pz], 0.016 * S, matIron, {
          parent: canopyGroup, embed: 0.012 * S
        });
        const flange = makeMesh(`cart_post_flange_${tag}`, flangeGeo, matBrass);
        flange.position.set(px, L.counterY - 0.002 * S, pz);
        canopyGroup.add(flange);
      }
      makeStrutBetween(`cart_eave_side_${sx > 0 ? 'l' : 'r'}`, [sx * postX, L.canopyY, -postZ], [sx * postX, L.canopyY, postZ], 0.014 * S, matIron, {
        parent: canopyGroup, embed: 0.012 * S
      });
    }
    flangeGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`cart_eave_rail_${sz > 0 ? 'f' : 'b'}`, [-postX, L.canopyY, sz * postZ], [postX, L.canopyY, sz * postZ], 0.014 * S, matIron, {
        parent: canopyGroup, embed: 0.012 * S
      });
    }

    // Striped pitched awning panels (7 alternating stripes across full width)
    const canopyW = L.cartW + 0.24 * S;
    const canopyHalfD = L.cartD * 0.5 + 0.16 * S;
    const slopeLen = Math.hypot(canopyHalfD, L.canopyRidgeH);
    const slopeAng = Math.atan2(L.canopyRidgeH, canopyHalfD);
    const stripeCount = 7;
    const stripeW = canopyW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.032 * S, slopeLen + 0.02 * S, 0.008 * S, 1, 2.4);
    const valanceGeo = makeRoundedBox(stripeW - 0.006 * S, 0.13 * S, 0.022 * S, 0.008 * S, 1, 2.2);

    for (let i = 0; i < stripeCount; i++) {
      const sx = -canopyW * 0.5 + stripeW * (i + 0.5);
      const sMat = i % 2 === 0 ? matAwning : matCream;
      for (const sz of [-1, 1]) {
        const slope = makeMesh(`cart_awning_stripe_${i + 1}_${sz > 0 ? 'f' : 'b'}`, stripeGeo, sMat);
        slope.position.set(sx, L.canopyY + L.canopyRidgeH * 0.5, sz * canopyHalfD * 0.5);
        slope.rotation.x = sz * slopeAng;
        canopyGroup.add(slope);

        const val = makeMesh(`cart_valance_${i + 1}_${sz > 0 ? 'f' : 'b'}`, valanceGeo, sMat);
        val.position.set(sx, L.canopyY - 0.055 * S, sz * (canopyHalfD - 0.005 * S));
        canopyGroup.add(val);
      }
    }
    stripeGeo.dispose();
    valanceGeo.dispose();

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW + 0.02 * S, 0.038 * S, 0.056 * S, 0.012 * S, 2, 2.6));
    const ridgeCap = markNamedPart(makeMesh('cart_canopy_ridge', ridgeCapGeo, matBrass));
    ridgeCap.position.set(0, L.canopyY + L.canopyRidgeH + 0.012 * S, 0);
    canopyGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    // Top marquee signboard on front eave
    const marqW = Math.min(0.76 * S, L.cartW * 0.52);
    const marqH = 0.17 * S;
    const marqGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqW, marqH, 0.036 * S, 0.010 * S, 2, 2.6));
    const marqMesh = markNamedPart(makeMesh('cart_canopy_marquee', marqGeo, matIron));
    marqMesh.position.set(0, L.canopyY + L.canopyRidgeH + 0.095 * S, 0.06 * S);
    canopyGroup.add(marqMesh);
    marqGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_cart_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#221B18';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFCA3A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FRESH & HOT', w * 0.5, h * 0.66, w - 48);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.05, transparent: false,
      dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.10,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('cart_marquee_text_decal', marqMesh, matMarqueeDecal, [marqW - 0.03 * S, marqH - 0.03 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: canopyGroup
    });

    // 3 hanging cafe lanterns under front eave
    const rLantern = 0.044 * S;
    const lanternCapGeo = makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.72, 0.032 * S], [0, 0.032 * S]], 10);
    const lanternBulbGeo = new THREE.SphereGeometry(rLantern, 10, 8);
    for (const [li, lx] of [[1, -L.cartW * 0.30], [2, 0], [3, L.cartW * 0.30]]) {
      const lz = postZ + 0.04 * S;
      makeStrutBetween(`cart_lantern_cord_${li}`, [lx, L.canopyY, lz], [lx, L.canopyY - 0.14 * S, lz], 0.005 * S, matIron, {
        parent: canopyGroup, embed: 0.008 * S
      });
      const cap = makeMesh(`cart_lantern_cap_${li}`, lanternCapGeo, matBrass);
      cap.position.set(lx, L.canopyY - 0.145 * S, lz);
      const bulb = makeMesh(`cart_lantern_bulb_${li}`, lanternBulbGeo, matGlow, false);
      bulb.position.set(lx, L.canopyY - 0.175 * S, lz);
      canopyGroup.add(cap, bulb);
    }
    lanternCapGeo.dispose();
    lanternBulbGeo.dispose();
  }

  // ---- Sockets & Analytical Colliders ----
  addSocket('tabletop_center', animGroup, [0, L.counterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.counterY + 0.02 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.hasAwningCanopy ? L.canopyY + L.canopyRidgeH + 0.03 * S : L.counterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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