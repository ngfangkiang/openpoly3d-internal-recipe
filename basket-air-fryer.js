// Asset: basket_air_fryer | Pack: interior | OpenPoly3D V1.0 Recipe
// Countertop Basket Air Fryer with prismatic pull-out crisper basket, angled OLED touch panel, viewing window & rear exhaust.

export const meta = {
  id: 'basket_air_fryer',
  name: 'Basket Air Fryer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_drawer', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'air_fryer', 'cooking', 'interior', 'countertop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pull-out fry basket crisper plate for food items or snacks',
    top_stack: 'Top crown of the air fryer housing',
    vfx_exhaust: 'Rear hot-air exhaust grille for steam or heat-shimmer VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_obsidian',
      options: ['matte_obsidian', 'cream_retro', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasViewingWindow: {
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
      min: 0.80,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Matte Obsidian Pro',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyWidth: 0.30, hasViewingWindow: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Mini',
      values: { colorway: 'cream_retro', accentColor: '', bodyWidth: 0.24, hasViewingWindow: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'XL Family Open Basket',
      values: { colorway: 'matte_obsidian', accentColor: '', bodyWidth: 0.38, hasViewingWindow: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Cooking Glow',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', bodyWidth: 0.32, hasViewingWindow: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sage Ceramic Solid Front',
      values: { colorway: 'sage_ceramic', accentColor: '#00E5FF', bodyWidth: 0.34, hasViewingWindow: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'countertop_espresso_machine',
    'retro_two_slice_toaster',
    'kitchen_island_cart',
    'stainless_electric_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_obsidian', 'cream_retro', 'sage_ceramic'], 'matte_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.38, 0.30);
  const hasViewingWindow = options.hasViewingWindow !== undefined ? Boolean(options.hasViewingWindow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasViewingWindow, openAmount, nightMode, scale: S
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
    matte_obsidian: { body: '#2E333B', metal: '#C4CDD8', rubber: '#1F2329', basket: '#373D46', bezel: '#181B20', food: '#E5A33B', glow: '#FF9E2C' },
    cream_retro:    { body: '#F2E7D3', metal: '#D4A24C', rubber: '#4E443A', basket: '#3A3E45', bezel: '#25211E', food: '#E8A83E', glow: '#FF9E2C' },
    sage_ceramic:   { body: '#7C9B87', metal: '#C8D1DA', rubber: '#333B36', basket: '#353B42', bezel: '#1D2220', food: '#E2A036', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const W = bodyWidth * S;
  const H = 0.35 * S;
  const D = 0.31 * S;
  const footH = 0.014 * S;
  const basePlinthH = 0.020 * S;
  const bodyBotY = footH + basePlinthH;
  const basketH = 0.146 * S;
  const upperH = H - bodyBotY - basketH;
  const wallT = 0.022 * S;
  const rearWallT = 0.032 * S;
  const innerBasketW = W - wallT * 2 - 0.012 * S;
  const innerBasketH = basketH - 0.026 * S;
  const innerBasketD = D - rearWallT - 0.016 * S;
  const basketCenterY = bodyBotY + basketH * 0.5;
  const upperCenterY = bodyBotY + basketH + upperH * 0.5;
  const drawerStroke = innerBasketD * 0.78;
  const rFoot = 0.018 * S;
  const rCoil = Math.min(innerBasketW, innerBasketD) * 0.28;
  const rGrip = 0.014 * S;

  const L = strictLayout({
    S, W, H, D, footH, basePlinthH, bodyBotY, basketH, upperH,
    wallT, rearWallT, innerBasketW, innerBasketH, innerBasketD,
    basketCenterY, upperCenterY, drawerStroke, rFoot, rCoil, rGrip
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matBody = makeMat('mat_fryer_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.35
  });
  const matMetal = makeMat('mat_fryer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fryer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matBasket = makeMat('mat_fryer_basket', 'metal_hardware', {
    color: pal.basket, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78, microKind: 'metal'
  });
  const matBezel = makeMat('mat_fryer_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.14, metalness: 0.12
  });
  const matGlass = makeMat('mat_fryer_glass', 'glass_clear', {
    color: '#A8D8EA', roughness: 0.09, metalness: 0.10,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matFood = makeMat('mat_fryer_food', 'organic_skin', {
    color: pal.food, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_fryer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_fryer_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1217';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3440';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200°C', w * 0.34, h * 0.38, w * 0.44);

    ctx2d.fillStyle = '#8FB8FF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('15:00', w * 0.72, h * 0.38, w * 0.38);

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.16, h * 0.74, 24, 0.3, Math.PI * 2 - 0.3);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.74 - 28);
    ctx2d.lineTo(w * 0.16, h * 0.74 - 6);
    ctx2d.stroke();

    const labels = ['FRIES', 'CHICKEN', 'BAKE', 'ROAST'];
    ctx2d.font = 'bold 20px sans-serif';
    for (let i = 0; i < labels.length; i++) {
      const bx = w * (0.36 + i * 0.17);
      ctx2d.fillStyle = i === 0 ? '#FF9E2C' : '#252E3A';
      ctx2d.fillRect(bx - 36, h * 0.64, 72, 46);
      ctx2d.fillStyle = i === 0 ? '#11151B' : '#CBD6E2';
      ctx2d.fillText(labels[i], bx, h * 0.74, 64);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matBadge = makeCanvasDecal('mat_fryer_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AIR', w * 0.5, h * 0.42, w * 0.62);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PRO', w * 0.5, h * 0.66, w * 0.62);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fryer_body) matByName.mat_fryer_body.color.set(p.body);
    if (matByName.mat_fryer_metal) matByName.mat_fryer_metal.color.set(p.metal);
    if (matByName.mat_fryer_rubber) matByName.mat_fryer_rubber.color.set(p.rubber);
    if (matByName.mat_fryer_basket) matByName.mat_fryer_basket.color.set(p.basket);
    if (matByName.mat_fryer_bezel) matByName.mat_fryer_bezel.color.set(p.bezel);
    if (matByName.mat_fryer_food) matByName.mat_fryer_food.color.set(p.food);
    if (matByName.mat_fryer_glow) {
      matByName.mat_fryer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fryer_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_fryer_glow, gHex, 1.45);
    }
    if (matByName.mat_fryer_display) {
      setDayEmissive(matByName.mat_fryer_display, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_fryer_display, '#FFFFFF', 0.92);
    }
  });

  // 1. Non-slip rubber feet & lower base plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.92, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`fryer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.W * 0.36), 0, sz * (L.D * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.W * 0.94, L.basePlinthH + 0.008 * S, L.D * 0.94, 0.012 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('fryer_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.footH + L.basePlinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower hollow housing bay (true +Z cavity for pull-out basket)
  const lowerBayGeo = makeRecessedPanel(L.W, L.basketH, L.D, L.wallT, L.D - L.rearWallT, 0.014 * S, { upAxis: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('fryer_lower_bay', lowerBayGeo, matBody));
  lowerBayMesh.position.set(0, L.basketCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  // Interior overhead heating coil & metallic reflector (visible when basket slides out)
  const reflectorGeo = makeLatheProfile([
    [0, 0], [L.rCoil * 1.32, 0], [L.rCoil * 1.24, 0.010 * S], [0, 0.010 * S]
  ], 16);
  const reflector = makeMesh('fryer_heat_reflector', reflectorGeo, matMetal);
  reflector.position.set(0, L.bodyBotY + L.basketH - 0.018 * S, 0.006 * S);
  animGroup.add(reflector);
  reflectorGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.006 * S, 8, 20);
  const heatCoil = makeMesh('fryer_heating_coil', coilGeo, matBasket);
  heatCoil.rotation.x = Math.PI * 0.5;
  heatCoil.position.set(0, L.bodyBotY + L.basketH - 0.022 * S, 0.006 * S);
  animGroup.add(heatCoil);
  coilGeo.dispose();

  // Waist metallic divider trim band
  const waistTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.012 * S, 0.014 * S, L.D + 0.012 * S, 0.006 * S, 2, 2.5));
  const waistTrim = markNamedPart(makeMesh('fryer_waist_trim', waistTrimGeo, matMetal));
  waistTrim.position.set(0, L.bodyBotY + L.basketH, 0);
  animGroup.add(waistTrim);
  waistTrimGeo.dispose();

  // 3. Upper motor/heater dome housing + top intake crown
  const upperGeo = makeRoundedBox(L.W, L.upperH, L.D, 0.036 * S, 3, smooth, 0.93);
  const upperMesh = markNamedPart(makeMesh('fryer_upper_housing', upperGeo, matBody));
  upperMesh.position.set(0, L.upperCenterY, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const crownW = L.W * 0.72;
  const crownD = L.D * 0.70;
  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW, 0.014 * S, crownD, 0.010 * S, 2, 2.5));
  const crownCap = markNamedPart(makeMesh('fryer_top_crown', crownCapGeo, matBezel));
  crownCap.position.set(0, L.H + 0.003 * S, -0.010 * S);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const crownRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(crownW + 0.014 * S, 0.008 * S, crownD + 0.014 * S, 0.006 * S, 1, 2.5));
  const crownRing = makeMesh('fryer_top_crown_ring', crownRingGeo, matMetal);
  crownRing.position.set(0, L.H - 0.002 * S, -0.010 * S);
  animGroup.add(crownRing);
  crownRingGeo.dispose();

  const badgeDiam = Math.min(crownW, crownD) * 0.36;
  mountSurfaceDecal('fryer_top_badge', crownCap, matBadge, [badgeDiam, badgeDiam], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Angled front digital OLED control fascia
  const fasciaW = L.W * 0.78;
  const fasciaH = L.upperH * 0.62;
  const fasciaD = 0.030 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.010 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('fryer_control_fascia', fasciaGeo, matBezel));
  fasciaMesh.position.set(0, L.upperCenterY + 0.006 * S, L.D * 0.5 - 0.002 * S);
  fasciaMesh.rotation.x = -0.22;
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const fasciaTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW + 0.014 * S, fasciaH + 0.014 * S, 0.012 * S, 0.006 * S, 1, 2.5));
  const fasciaTrim = makeMesh('fryer_control_trim', fasciaTrimGeo, matMetal);
  fasciaTrim.position.set(0, 0, -0.008 * S);
  fasciaMesh.add(fasciaTrim);
  fasciaTrimGeo.dispose();

  mountSurfaceDecal('fryer_oled_screen', fasciaMesh, matDisplay, [fasciaW * 0.86, fasciaH * 0.78], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: fasciaMesh
  });

  const statusBarGeo = makeRoundedBox(fasciaW * 0.42, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const statusBar = makeMesh('fryer_status_led', statusBarGeo, matGlow, false);
  statusBar.position.set(0, -fasciaH * 0.5 - 0.008 * S, 0.004 * S);
  fasciaMesh.add(statusBar);
  statusBarGeo.dispose();

  // 5. Rear hot-air exhaust shroud, louver slats & cord wrap (BACK 3/4 detail)
  const exhW = L.W * 0.58;
  const exhH = L.upperH * 0.52;
  const exhD = 0.026 * S;
  const exhGeo = makeRecessedPanel(exhW, exhH, exhD, 0.014 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const exhMesh = markNamedPart(makeMesh('fryer_rear_exhaust', exhGeo, matRubber));
  exhMesh.position.set(0, L.upperCenterY - 0.008 * S, -L.D * 0.5 - 0.006 * S);
  animGroup.add(exhMesh);
  exhGeo.dispose();

  const slatGeo = makeRoundedBox(exhW - 0.036 * S, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const sy = -exhH * 0.28 + i * (exhH * 0.185);
    const slat = makeMesh(`fryer_exhaust_slat_${i + 1}`, slatGeo, matMetal);
    slat.position.set(0, sy, -0.006 * S);
    slat.rotation.x = 0.25;
    exhMesh.add(slat);
  }
  slatGeo.dispose();

  const cleatGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.5);
  const cordCleat = makeMesh('fryer_rear_cord_cleat', cleatGeo, matRubber);
  cordCleat.position.set(0, L.bodyBotY + 0.045 * S, -L.D * 0.5 - 0.008 * S);
  animGroup.add(cordCleat);
  cleatGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.bodyBotY + 0.038 * S, -L.D * 0.5],
    [0.042 * S, L.bodyBotY + 0.048 * S, -L.D * 0.5 - 0.022 * S],
    [0.036 * S, L.bodyBotY + 0.012 * S, -L.D * 0.5 - 0.026 * S],
    [-0.038 * S, L.bodyBotY + 0.016 * S, -L.D * 0.5 - 0.024 * S],
    [-0.042 * S, L.bodyBotY + 0.046 * S, -L.D * 0.5 - 0.018 * S]
  ], 0.005 * S, 16, 6);
  const powerCord = makeMesh('fryer_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 6. Prismatic Pull-Out Fry Basket Assembly (Zeroed Rest Pose)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_basket_pivot', animGroup, [0, L.basketCenterY, L.D * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_basket_offset', {
    pos: [0, 0, openAmount * L.drawerStroke]
  });

  // Hollow non-stick basket pan (+Y open cavity)
  const panGeo = makeRecessedPanel(L.innerBasketW, L.innerBasketH, L.innerBasketD, 0.014 * S, L.innerBasketH * 0.80, 0.008 * S, { upAxis: '+y' });
  const panMesh = markNamedPart(makeMesh('drawer_basket_pan', panGeo, matBasket));
  panMesh.position.set(0, -0.004 * S, -L.innerBasketD * 0.5 - 0.008 * S);
  drawerOff.add(panMesh);
  panGeo.dispose();

  // Crisper grill plate & center lift tab inside basket
  const plateW = L.innerBasketW - 0.034 * S;
  const plateD = L.innerBasketD - 0.034 * S;
  const plateGeo = makeRoundedBox(plateW, 0.008 * S, plateD, 0.003 * S, 1, 2.5);
  const crisperPlate = makeMesh('drawer_crisper_plate', plateGeo, matRubber);
  crisperPlate.position.set(0, -L.innerBasketH * 0.24, -L.innerBasketD * 0.5 - 0.008 * S);
  drawerOff.add(crisperPlate);
  plateGeo.dispose();

  const ribGeo = makeRoundedBox(plateW * 0.86, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (let r = -2; r <= 2; r++) {
    const rib = makeMesh(`drawer_crisper_rib_${r + 3}`, ribGeo, matMetal);
    rib.position.set(0, -L.innerBasketH * 0.20, -L.innerBasketD * 0.5 - 0.008 * S + r * (plateD * 0.17));
    drawerOff.add(rib);
  }
  ribGeo.dispose();

  // Stylized crispy golden fries nestled inside the hollow basket
  const fryGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.068 * S, 0.003 * S, 1, 2.3);
  for (let fi = 0; fi < 9; fi++) {
    const row = Math.floor(fi / 3) - 1;
    const col = (fi % 3) - 1;
    const fry = makeMesh(`drawer_crispy_fry_${fi + 1}`, fryGeo, matFood);
    fry.position.set(
      col * plateW * 0.24 + (rand() - 0.5) * 0.014 * S,
      -L.innerBasketH * 0.11 + (fi % 2) * 0.009 * S,
      -L.innerBasketD * 0.5 - 0.008 * S + row * plateD * 0.22 + (rand() - 0.5) * 0.012 * S
    );
    fry.rotation.set((rand() - 0.5) * 0.28, (rand() - 0.5) * 1.1, (rand() - 0.5) * 0.24);
    drawerOff.add(fry);
  }
  fryGeo.dispose();

  // Front basket faceplate
  const faceW = L.W * 0.96;
  const faceH = L.basketH * 0.94;
  const faceD = 0.024 * S;
  const faceGeo = makeRoundedBox(faceW, faceH, faceD, 0.016 * S, 2, smooth);
  const faceMesh = markNamedPart(makeMesh('drawer_basket_front', faceGeo, matBody));
  faceMesh.position.set(0, 0, 0.006 * S);
  drawerOff.add(faceMesh);
  faceGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW * 0.86, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const frontLip = makeMesh('drawer_front_accent_lip', frontLipGeo, matMetal);
  frontLip.position.set(0, -faceH * 0.42, 0.016 * S);
  drawerOff.add(frontLip);
  frontLipGeo.dispose();

  // Optional front tempered viewing window + warm cavity lamp
  if (hasViewingWindow) {
    const winW = faceW * 0.58;
    const winH = faceH * 0.44;
    const bezelGeo = makeRecessedPanel(winW, winH, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
    const winBezel = markNamedPart(makeMesh('fryer_window_bezel', bezelGeo, matMetal));
    winBezel.position.set(0, -0.006 * S, 0.015 * S);
    drawerOff.add(winBezel);
    bezelGeo.dispose();

    const glassGeo = makeRoundedBox(winW - 0.020 * S, winH - 0.020 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const winGlass = markNamedPart(makeMesh('fryer_window_glass', glassGeo, matGlass, false));
    winGlass.position.set(0, -0.006 * S, 0.019 * S);
    drawerOff.add(winGlass);
    glassGeo.dispose();

    const lampGeo = makeRoundedBox(winW * 0.62, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const cavityLamp = makeMesh('fryer_cavity_lamp', lampGeo, matGlow, false);
    cavityLamp.position.set(0, L.innerBasketH * 0.30, -0.020 * S);
    drawerOff.add(cavityLamp);
    lampGeo.dispose();
  }

  // Ergonomic C-arch pull handle + collar mounts + thumb release button
  const handleTopY = hasViewingWindow ? faceH * 0.30 : faceH * 0.24;
  const handleBotY = hasViewingWindow ? -faceH * 0.30 : -faceH * 0.24;
  const handleOutZ = 0.068 * S;
  const handleGeo = makeTaperedTube([
    [0, handleTopY, 0.010 * S],
    [0, handleTopY, handleOutZ * 0.86],
    [0, handleTopY * 0.45, handleOutZ],
    [0, handleBotY * 0.45, handleOutZ],
    [0, handleBotY, handleOutZ * 0.86],
    [0, handleBotY, 0.010 * S]
  ], [L.rGrip * 0.92, L.rGrip, L.rGrip * 1.08, L.rGrip * 1.08, L.rGrip, L.rGrip * 0.92], 18, 10, {
    profile: 'strap', aspect: 1.55, widthHint: [1, 0, 0]
  });
  const handleMesh = markNamedPart(makeMesh('drawer_pull_handle', handleGeo, matRubber));
  drawerOff.add(handleMesh);
  handleGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const collarTop = makeMesh('drawer_handle_collar_top', collarGeo, matMetal);
  collarTop.position.set(0, handleTopY, 0.018 * S);
  const collarBot = makeMesh('drawer_handle_collar_bot', collarGeo, matMetal);
  collarBot.position.set(0, handleBotY, 0.018 * S);
  drawerOff.add(collarTop, collarBot);
  collarGeo.dispose();

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.5));
  const releaseBtn = makeMesh('drawer_release_button', releaseBtnGeo, matMetal);
  releaseBtn.position.set(0, handleTopY + 0.014 * S, handleOutZ * 0.56);
  drawerOff.add(releaseBtn);
  releaseBtnGeo.dispose();

  // Sockets & analytical collider
  addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.innerBasketD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.H + 0.010 * S, -0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.upperCenterY - 0.008 * S, -L.D * 0.5 - 0.022 * S], [0, Math.PI, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_air_fryer_body',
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