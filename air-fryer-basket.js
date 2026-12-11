// Asset: air_fryer_basket | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial product showcase: Stylized Air Fryer Basket with articulated crisper tray & safety latch.
export const meta = {
  id: 'air_fryer_basket',
  name: 'Air Fryer Basket',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'removable_tray', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'air_fryer', 'basket', 'cookware', 'product', 'ecommerce'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating callout anchor above basket rim for product specs or UI badges',
    interior_socket: 'Center of removable crisper plate for placing fries, wings, or food props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_steel',
      options: ['obsidian_steel', 'cream_brass', 'sage_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasViewWindow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trayLift: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian ClearView Basket',
      values: { colorway: 'obsidian_steel', accentColor: '', basketWidth: 0.68, hasViewWindow: true, trayLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Solid Basket',
      values: { colorway: 'sage_copper', accentColor: '', basketWidth: 0.56, hasViewWindow: false, trayLift: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Family Size Cream Brass',
      values: { colorway: 'cream_brass', accentColor: '', basketWidth: 0.84, hasViewWindow: true, trayLift: 0.55, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Heating Glow',
      values: { colorway: 'obsidian_steel', accentColor: '#FF9E2C', basketWidth: 0.72, hasViewWindow: true, trayLift: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Solid Elevated Tray',
      values: { colorway: 'cream_brass', accentColor: '#00E5FF', basketWidth: 0.76, hasViewWindow: false, trayLift: 0.80, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'countertop_air_fryer_unit',
    'silicone_air_fryer_trivet',
    'crispy_french_fries_portion',
    'stainless_kitchen_tongs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_steel', 'cream_brass', 'sage_copper'], 'obsidian_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.56, 0.84, 0.68);
  const hasViewWindow = options.hasViewWindow !== undefined ? Boolean(options.hasViewWindow) : true;
  const trayLift = clamp(options.trayLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasViewWindow, trayLift, nightMode, scale: scaleVal
  });

  const PALETTES = {
    obsidian_steel: { body: '#2B3038', fascia: '#1E232B', metal: '#B8C4D0', grip: '#22262D', crisper: '#383E48', glow: '#00E5FF' },
    cream_brass:    { body: '#3A3836', fascia: '#F2E8D8', metal: '#D4A24C', grip: '#3A322C', crisper: '#423E3B', glow: '#FF9E2C' },
    sage_copper:    { body: '#2F3633', fascia: '#6E8F7B', metal: '#C87D55', grip: '#252B28', crisper: '#3A403E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const footH = 0.032 * S;
  const bodyW = basketWidth * S;
  const bodyH = 0.44 * S;
  const bodyD = Math.max(0.56, basketWidth * 0.96) * S;
  const wallT = 0.046 * S;
  const cavityDepth = bodyH * 0.78;
  const innerW = bodyW - wallT * 2;
  const innerD = bodyD - wallT * 2;
  const fasciaW = bodyW + 0.056 * S;
  const fasciaH = bodyH + 0.026 * S;
  const fasciaD = 0.064 * S;
  const fasciaCenterY = footH + bodyH * 0.5 + 0.008 * S;
  const fasciaCenterZ = bodyD * 0.5 + fasciaD * 0.5 - 0.016 * S;
  const fasciaFrontZ = fasciaCenterZ + fasciaD * 0.5;
  const headerH = 0.062 * S;
  const headerY = fasciaCenterY + fasciaH * 0.5 - headerH * 0.42;
  const handleTopY = fasciaCenterY + fasciaH * 0.24;
  const handleBotY = fasciaCenterY - fasciaH * 0.24;
  const trayRestY = footH + (bodyH - cavityDepth) + 0.032 * S;
  const trayMaxLift = bodyH * 0.72;
  const winW = Math.min(fasciaW * 0.62, 0.42 * S);
  const winH = fasciaH * 0.44;
  const winY = fasciaCenterY - fasciaH * 0.14;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, wallT, cavityDepth, innerW, innerD,
    fasciaW, fasciaH, fasciaD, fasciaCenterY, fasciaCenterZ, fasciaFrontZ,
    headerH, headerY, handleTopY, handleBotY, trayRestY, trayMaxLift,
    winW, winH, winY
  });

  const smooth = roleProfile.smoothness || 2.55;

  const matBody = makeMat('mat_basket_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.32, microKind: 'panel_lines'
  });
  const matFascia = makeMat('mat_basket_fascia', 'primary_surface', {
    color: pal.fascia, roughness: 0.28, metalness: 0.10, hdrClearcoat: 0.68
  });
  const matMetal = makeMat('mat_basket_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_basket_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matCrisper = makeMat('mat_basket_crisper', 'metal_hardware', {
    color: pal.crisper, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_basket_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_basket_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_body) matByName.mat_basket_body.color.set(p.body);
    if (matByName.mat_basket_fascia) matByName.mat_basket_fascia.color.set(p.fascia);
    if (matByName.mat_basket_metal) matByName.mat_basket_metal.color.set(p.metal);
    if (matByName.mat_basket_grip) matByName.mat_basket_grip.color.set(p.grip);
    if (matByName.mat_basket_crisper) matByName.mat_basket_crisper.color.set(p.crisper);
    if (matByName.mat_basket_glow) {
      matByName.mat_basket_glow.color.set(gHex);
      setDayEmissive(matByName.mat_basket_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_basket_glow, gHex, 1.45);
    }
  });

  // 1. Hollow Outer Basket Pan & Non-Slip Silicone Feet
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.cavityDepth, 0.022 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('basket_outer_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.012 * S, 0.088 * S, 0.014 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`basket_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.075 * S), (L.footH + 0.012 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rolled Metallic Top Rim Collar (stepped proud to avoid coplanar overlap)
  const rimY = L.footH + L.bodyH + 0.008 * S;
  const rimThick = 0.024 * S;
  const rimBarXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.020 * S, rimThick, 0.036 * S, 0.009 * S, 2, smooth));
  const rimBarZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, rimThick - 0.004 * S, L.bodyD - 0.020 * S, 0.009 * S, 2, smooth));
  const rimCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, rimThick + 0.006 * S, 0.052 * S, 0.012 * S, 2, smooth));

  for (const sz of [-1, 1]) {
    const railX = makeMesh(`basket_rim_${sz > 0 ? 'front' : 'rear'}`, rimBarXGeo, matMetal);
    railX.position.set(0, rimY, sz * (L.bodyD * 0.5 - 0.006 * S));
    animGroup.add(railX);
  }
  for (const sx of [-1, 1]) {
    const railZ = makeMesh(`basket_rim_${sx > 0 ? 'left' : 'right'}`, rimBarZGeo, matMetal);
    railZ.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), rimY, 0);
    animGroup.add(railZ);
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`basket_rim_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rimCornerGeo, matMetal);
      cap.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), rimY, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(cap);
    }
  }
  rimBarXGeo.dispose();
  rimBarZGeo.dispose();
  rimCornerGeo.dispose();

  // 2. Sculpted Front Appliance Fascia, Header Badge & Optional ClearView Window
  const fasciaGeo = makeRoundedBox(L.fasciaW, L.fasciaH, L.fasciaD, 0.026 * S, 3, 2.6);
  const fasciaMesh = markNamedPart(makeMesh('basket_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.fasciaCenterY, L.fasciaCenterZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW * 0.86, L.headerH, 0.028 * S, 0.010 * S, 2, smooth));
  const headerBar = markNamedPart(makeMesh('fascia_header_bar', headerGeo, matMetal));
  headerBar.position.set(0, L.headerY, L.fasciaFrontZ + 0.004 * S);
  animGroup.add(headerBar);
  headerGeo.dispose();

  const ledGeo = makeRoundedBox(L.fasciaW * 0.42, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('fascia_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.headerY - L.headerH * 0.56, L.fasciaFrontZ + 0.005 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_basket_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO CRISP 5.8L', w * 0.5, h * 0.40, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('200°C · 360° RAPID AIR', w * 0.5, h * 0.74, w - 48);
  }, { width: 512, height: 144, roughness: 0.26, metalness: 0.18, transparent: false });
  mountSurfaceDecal('fascia_brand_decal', headerBar, matBrandDecal, [L.fasciaW * 0.76, L.headerH * 0.74], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasViewWindow) {
    const winFrameDepth = 0.044 * S;
    const winRecessDepth = 0.022 * S;
    const winFrameGeo = makeRecessedPanel(L.winW, L.winH, winFrameDepth, 0.026 * S, winRecessDepth, 0.008 * S, { upAxis: '+z' });
    const winFrame = markNamedPart(makeMesh('window_recess_frame', winFrameGeo, matMetal));
    winFrame.position.set(0, L.winY, L.fasciaFrontZ + 0.008 * S);
    animGroup.add(winFrame);
    winFrameGeo.dispose();

    const winBackGeo = makeRoundedBox(L.winW - 0.056 * S, L.winH - 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const winBack = makeMesh('window_inner_grate', winBackGeo, matGrip);
    winBack.position.set(0, L.winY, L.fasciaFrontZ + 0.012 * S);
    animGroup.add(winBack);
    winBackGeo.dispose();

    const winGlowGeo = makeRoundedBox(L.winW - 0.080 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const winGlow = makeMesh('window_glow_bar', winGlowGeo, matGlow, false);
    winGlow.position.set(0, L.winY + (L.winH - 0.072 * S) * 0.5, L.fasciaFrontZ + 0.016 * S);
    animGroup.add(winGlow);
    winGlowGeo.dispose();

    const glassGeo = makeRoundedBox(L.winW - 0.052 * S, L.winH - 0.052 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const glassPane = markNamedPart(makeMesh('window_glass_pane', glassGeo, matGlass, false));
    glassPane.position.set(0, L.winY, L.fasciaFrontZ + 0.024 * S);
    animGroup.add(glassPane);
    glassGeo.dispose();
  } else {
    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fasciaW * 0.72, 0.028 * S, 0.022 * S, 0.008 * S, 2, smooth));
    const trimBand = makeMesh('fascia_lower_trim', trimGeo, matMetal);
    trimBand.position.set(0, L.fasciaCenterY - L.fasciaH * 0.34, L.fasciaFrontZ + 0.004 * S);
    animGroup.add(trimBand);
    trimGeo.dispose();
  }

  // 3. Cantilevered Ergonomic Cool-Touch Handle & Articulated Safety Latch Guard
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, smooth));
  const handleCollar = markNamedPart(makeMesh('handle_mount_collar', collarGeo, matMetal));
  handleCollar.position.set(0, L.handleTopY, L.fasciaFrontZ + 0.012 * S);
  animGroup.add(handleCollar);
  collarGeo.dispose();

  const handlePts = [
    [0, L.handleTopY, L.fasciaFrontZ - 0.005 * S],
    [0, L.handleTopY + 0.006 * S, L.fasciaFrontZ + 0.095 * S],
    [0, L.handleTopY - 0.028 * S, L.fasciaFrontZ + 0.175 * S],
    [0, L.fasciaCenterY, L.fasciaFrontZ + 0.195 * S],
    [0, L.handleBotY + 0.030 * S, L.fasciaFrontZ + 0.182 * S],
    [0, L.handleBotY, L.fasciaFrontZ + 0.155 * S]
  ];
  const handleRadii = [0.032 * S, 0.030 * S, 0.031 * S, 0.033 * S, 0.030 * S, 0.026 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 22, 12, {
    profile: 'strap', aspect: 0.72, widthHint: [1, 0, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('basket_handle_arch', handleGeo, matGrip));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const spinePts = [
    [0, L.handleTopY + 0.018 * S, L.fasciaFrontZ + 0.115 * S],
    [0, L.handleTopY - 0.024 * S, L.fasciaFrontZ + 0.192 * S],
    [0, L.fasciaCenterY, L.fasciaFrontZ + 0.214 * S],
    [0, L.handleBotY + 0.024 * S, L.fasciaFrontZ + 0.198 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, 0.013 * S, 16, 10, {
    profile: 'strap', aspect: 0.55, widthHint: [1, 0, 0], capEnds: true
  });
  const spineMesh = makeMesh('handle_spine_trim', spineGeo, matMetal);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.056 * S, 0.012 * S, 2, smooth));
  const endCap = makeMesh('handle_end_cap', endCapGeo, matMetal);
  endCap.position.set(0, L.handleBotY - 0.004 * S, L.fasciaFrontZ + 0.155 * S);
  animGroup.add(endCap);
  endCapGeo.dispose();

  const releaseBtnGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.042 * S, 0.006 * S, 2, 2.4);
  const releaseBtn = markNamedPart(makeMesh('handle_release_btn', releaseBtnGeo, matGlow, false));
  releaseBtn.position.set(0, L.handleTopY + 0.028 * S, L.fasciaFrontZ + 0.068 * S);
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  const latchPivot = markNamedPart(mountPivotAtLocal('latch_cover_pivot', animGroup, [0, L.handleTopY + 0.034 * S, L.fasciaFrontZ + 0.068 * S], {
    role: 'latch_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.038 * S] },
    defaultOpenRatio: trayLift
  }));
  const latchOffset = makeOffsetGroup(latchPivot, 'latch_cover_offset', [0, 0, 0], [0, 0, trayLift * 0.038 * S]);
  const latchGeo = makeRoundedBox(0.054 * S, 0.022 * S, 0.064 * S, 0.008 * S, 2, 2.5);
  const latchMesh = makeMesh('latch_guard_cover', latchGeo, matGlass, false);
  latchOffset.add(latchMesh);
  latchGeo.dispose();

  // 4. Removable Perforated Crisper Plate (Prismatic Slide Pivot)
  const trayPivot = markNamedPart(mountPivotAtLocal('crisper_tray_pivot', animGroup, [0, L.trayRestY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.trayMaxLift] },
    defaultOpenRatio: trayLift
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'crisper_tray_offset', [0, 0, 0], [0, trayLift * L.trayMaxLift, 0]);

  const plateW = L.innerW - 0.026 * S;
  const plateD = L.innerD - 0.026 * S;
  const plateGeo = makeRoundedBox(plateW, 0.022 * S, plateD, 0.022 * S, 2, smooth);
  const plateMesh = markNamedPart(makeMesh('crisper_plate_base', plateGeo, matCrisper));
  trayOffset.add(plateMesh);
  plateGeo.dispose();

  const matCrisperDecal = makeCanvasDecal('mat_crisper_airflow_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#14171D';
    ctx2d.lineWidth = 18;
    for (const rFrac of [0.18, 0.30, 0.41]) {
      const rad = w * rFrac;
      for (let i = 0; i < 6; i++) {
        const a0 = (i / 6) * Math.PI * 2 + 0.14;
        const a1 = a0 + 0.68;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, a0, a1);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#14171D';
    for (let gx = -2; gx <= 2; gx++) {
      for (let gz = -2; gz <= 2; gz++) {
        if (Math.abs(gx) <= 1 && Math.abs(gz) <= 1) continue;
        ctx2d.beginPath();
        ctx2d.arc(cx + gx * w * 0.17, cy + gz * h * 0.17, 11, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.05 });
  mountSurfaceDecal('crisper_airflow_decal', plateMesh, matCrisperDecal, [plateW * 0.88, plateD * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: trayOffset
  });

  const ribGeo = makeRoundedBox(plateW * 0.32, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [rIdx, rx, rz] of [[1, -plateW * 0.24, -plateD * 0.24], [2, plateW * 0.24, -plateD * 0.24], [3, -plateW * 0.24, plateD * 0.24], [4, plateW * 0.24, plateD * 0.24]]) {
    const rib = makeMesh(`crisper_grill_rib_${rIdx}`, ribGeo, matMetal);
    rib.position.set(rx, 0.014 * S, rz);
    trayOffset.add(rib);
  }
  ribGeo.dispose();

  const bumperGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`crisper_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matGrip);
      bumper.position.set(sx * (plateW * 0.5 - 0.004 * S), 0.002 * S, sz * (plateD * 0.5 - 0.004 * S));
      trayOffset.add(bumper);
    }
  }
  bumperGeo.dispose();

  const pullPts = [
    [-0.048 * S, 0.006 * S, 0],
    [-0.038 * S, 0.056 * S, 0],
    [0, 0.072 * S, 0],
    [0.038 * S, 0.056 * S, 0],
    [0.048 * S, 0.006 * S, 0]
  ];
  const pullGeo = makeTaperedTube(pullPts, 0.011 * S, 14, 8, {
    profile: 'strap', aspect: 0.7, widthHint: [0, 0, 1], capEnds: true
  });
  const pullMesh = markNamedPart(makeMesh('crisper_center_handle', pullGeo, matMetal));
  trayOffset.add(pullMesh);
  pullGeo.dispose();

  // 5. Side Drawer Guide Rails, Rivets & Rear Exhaust Louvers (4-View Detail)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, L.bodyD * 0.78, 0.006 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`basket_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bodyH * 0.48, -0.01 * S);
    animGroup.add(rail);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`basket_rail_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.bodyW * 0.5 + 0.016 * S), L.footH + L.bodyH * 0.48, sz * (L.bodyD * 0.30));
      animGroup.add(rivet);
    }
  }
  railGeo.dispose();
  rivetGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.58, L.bodyH * 0.36, 0.036 * S, 0.024 * S, 0.018 * S, 0.007 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_exhaust_vent', rearVentGeo, matGrip));
  rearVent.position.set(0, L.footH + L.bodyH * 0.56, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`rear_louver_slat_${i + 1}`, louverGeo, matMetal);
    slat.position.set(0, L.footH + L.bodyH * (0.48 + i * 0.08), -L.bodyD * 0.5 - 0.016 * S);
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.032 * S, 0.008 * S, 2, smooth));
  const rearCatch = makeMesh('rear_detent_catch', catchGeo, matMetal);
  rearCatch.position.set(0, L.footH + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearCatch);
  catchGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.footH + L.bodyH + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', trayOffset, [0, 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_air_fryer_basket',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}