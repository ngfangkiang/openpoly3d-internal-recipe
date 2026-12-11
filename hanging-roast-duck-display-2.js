// Asset: hanging_roast_duck_display | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Stylized Cantonese / Southeast Asian hanging roast duck glass display cabinet with sliding rear service doors, pull-out rear utensil drawer, warm heat lamps, and glazed roast ducks.
export const meta = {
  id: 'hanging_roast_duck_display',
  name: 'Hanging Roast Duck Display',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['retail_display_case', 'food_warmer', 'openable_sliding_doors', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['retail', 'shop', 'display', 'food', 'roast_duck', 'cantonese', 'hawker', 'cabinet', 'vinyl_chibi'],
  region: ['southeast_asia', 'east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Countertop drip-tray deck inside the vitrine for platters or sauces',
    interior_socket: 'Interior display zone beneath the hanging roast ducks for garnishes or warmers',
    top_stack: 'Top stainless canopy deck for takeaway boxes, menus, or lantern accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cantonese_crimson',
      options: ['cantonese_crimson', 'kopitiam_jade', 'modern_stainless']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.56,
      step: 0.12
    },
    duckCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTopSignboard: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cantonese Crimson Showcase',
      values: { colorway: 'cantonese_crimson', accentColor: '', widthSpan: 1.24, duckCount: 4, hasTopSignboard: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Kopitiam Warmer',
      values: { colorway: 'kopitiam_jade', accentColor: '', widthSpan: 0.96, duckCount: 2, hasTopSignboard: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Banquet Roast Case',
      values: { colorway: 'cantonese_crimson', accentColor: '', widthSpan: 1.56, duckCount: 6, hasTopSignboard: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Market Heat-Lamp Glow',
      values: { colorway: 'kopitiam_jade', accentColor: '#FF9E2C', widthSpan: 1.32, duckCount: 5, hasTopSignboard: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Modern Open-Service Case',
      values: { colorway: 'modern_stainless', accentColor: '#FFB84D', widthSpan: 1.08, duckCount: 3, hasTopSignboard: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'roast_meat_chopping_block',
    'cantonese_char_siew_platter',
    'hawker_stall_menu_board',
    'traditional_red_shop_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cantonese_crimson', 'kopitiam_jade', 'modern_stainless'], 'cantonese_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.96, 1.56, 1.24);
  const duckCount = clampInt(options.duckCount, 2, 6, 4);
  const hasTopSignboard = options.hasTopSignboard !== undefined ? Boolean(options.hasTopSignboard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, widthSpan, duckCount, hasTopSignboard, openAmount, nightMode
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
    cantonese_crimson: {
      body: '#A8262E',
      trim: '#D4A24C',
      steel: '#C4CFD8',
      dark: '#333942',
      wood: '#8C5B32',
      duck: '#9B3F14',
      duckChar: '#5A220C',
      glow: '#FF9E2C',
      signBg: '#8E1D24'
    },
    kopitiam_jade: {
      body: '#2E6F5E',
      trim: '#D8AD56',
      steel: '#C8D1D8',
      dark: '#2F363B',
      wood: '#9A6B3E',
      duck: '#A34316',
      duckChar: '#5E250E',
      glow: '#FFB240',
      signBg: '#235749'
    },
    modern_stainless: {
      body: '#48515C',
      trim: '#D0D8E0',
      steel: '#CFD8E0',
      dark: '#252A32',
      wood: '#7E5432',
      duck: '#963C12',
      duckChar: '#521E0A',
      glow: '#FFAA3B',
      signBg: '#2C333D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cantonese_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan;
  const cabD = 0.64;
  const footH = 0.065;
  const baseBodyH = 0.655;
  const deckH = 0.04;
  const counterH = footH + baseBodyH + deckH;
  const caseW = cabW - 0.05;
  const caseD = cabD - 0.06;
  const caseH = 0.68;
  const mullionW = 0.036;
  const canopyH = 0.068;
  const canopyTopY = counterH + caseH + canopyH;
  const railY = counterH + caseH - 0.065;
  const doorInnerW = caseW - mullionW * 2;
  const doorLeafW = doorInnerW * 0.52;
  const doorLeafH = caseH - 0.036;
  const doorSlideMax = doorInnerW * 0.42;
  const drawerW = Math.min(0.46, cabW * 0.44);
  const drawerH = 0.14;
  const drawerD = 0.40;
  const drawerStroke = 0.24;

  const L = strictLayout({
    cabW, cabD, footH, baseBodyH, deckH, counterH,
    caseW, caseD, caseH, mullionW, canopyH, canopyTopY, railY,
    doorInnerW, doorLeafW, doorLeafH, doorSlideMax,
    drawerW, drawerH, drawerD, drawerStroke,
    duckCount, hasTopSignboard,
    smooth: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, aoMode: 'warm'
  });
  const matSteel = makeMat('mat_cab_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_cab_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matWood = makeMat('mat_cab_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matDuck = makeMat('mat_roast_duck_glaze', 'organic_skin', {
    color: pal.duck, roughness: 0.26, metalness: 0.04,
    clearcoat: 0.65, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matDuckChar = makeMat('mat_roast_duck_char', 'organic_skin', {
    color: pal.duckChar, roughness: 0.48, metalness: 0.02, aoMode: 'warm'
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_heat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cantonese_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_steel) matByName.mat_cab_steel.color.set(p.steel);
    if (matByName.mat_cab_dark) matByName.mat_cab_dark.color.set(p.dark);
    if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
    if (matByName.mat_roast_duck_glaze) matByName.mat_roast_duck_glaze.color.set(p.duck);
    if (matByName.mat_roast_duck_char) matByName.mat_roast_duck_char.color.set(p.duckChar);
    if (matByName.mat_heat_lamp_glow) {
      matByName.mat_heat_lamp_glow.color.set(g);
      setDayEmissive(matByName.mat_heat_lamp_glow, g, 0.28);
      setNightEmissive(matByName.mat_heat_lamp_glow, g, 1.45);
    }
  });

  // --- 1. Lower Counter Base, Feet & Wainscoting ---
  const baseBoxGeo = makeRoundedBox(L.cabW, L.baseBodyH, L.cabD, 0.022, 2, L.smooth);
  const baseBody = markNamedPart(makeMesh('cabinet_base_body', baseBoxGeo, matBody));
  baseBody.position.set(0, L.footH + L.baseBodyH * 0.5, 0);
  animGroup.add(baseBody);
  baseBoxGeo.dispose();

  const kickGeo = makeRoundedBox(L.cabW - 0.08, L.footH * 0.72, L.cabD - 0.08, 0.012, 1, 2.5);
  const kickPlate = makeMesh('cabinet_toe_kick', kickGeo, matDark);
  kickPlate.position.set(0, L.footH * 0.58, 0);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.018], [0.024, 0.024], [0.024, L.footH + 0.014], [0, L.footH + 0.014]
  ], 10);
  const footCollarGeo = makeLatheProfile([
    [0, 0.022], [0.032, 0.022], [0.032, 0.044], [0, 0.044]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.cabW * 0.5 - 0.085);
      const fz = sz * (L.cabD * 0.5 - 0.085);
      const foot = makeMesh(`cabinet_foot_${tag}`, footGeo, matDark);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`cabinet_foot_collar_${tag}`, footCollarGeo, matTrim);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const frontWainscotGeo = makeRecessedPanel(L.cabW - 0.14, L.baseBodyH - 0.14, 0.032, 0.048, 0.018, 0.008, { upAxis: '+z' });
  const frontWainscot = markNamedPart(makeMesh('cabinet_front_wainscot', frontWainscotGeo, matBody));
  frontWainscot.position.set(0, L.footH + L.baseBodyH * 0.5, L.cabD * 0.5 + 0.004);
  animGroup.add(frontWainscot);
  frontWainscotGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016, 0.028, L.cabD + 0.016, 0.008, 1, 2.8));
  const trimBandTop = makeMesh('cabinet_trim_band_top', trimBandGeo, matTrim);
  trimBandTop.position.set(0, L.footH + L.baseBodyH - 0.018, 0);
  const trimBandBot = makeMesh('cabinet_trim_band_bot', trimBandGeo, matTrim);
  trimBandBot.position.set(0, L.footH + 0.024, 0);
  animGroup.add(trimBandTop, trimBandBot);
  trimBandGeo.dispose();

  // Front menu plaque strictly proud of wainscoting
  const plaqueW = Math.min(0.56, L.cabW * 0.50);
  const plaqueH = 0.24;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024, 0.008, 2, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('cabinet_front_plaque', plaqueFrameGeo, matTrim));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.004, [0, 0.02, 0], animGroup);
  plaqueFrameGeo.dispose();

  const matMenuDecal = makeCanvasDecal('mat_roast_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8292F';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#9E1F24';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROAST DUCK', w * 0.5, h * 0.44, w - 64);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH CHARCOAL ROAST', w * 0.5, h * 0.72, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(54, h * 0.5, 9, 0, Math.PI * 2);
    ctx2d.arc(w - 54, h * 0.5, 9, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 224, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('cabinet_front_menu_decal', plaqueFrame, matMenuDecal, [plaqueW - 0.032, plaqueH - 0.032], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Countertop stainless deck
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032, L.deckH, L.cabD + 0.032, 0.012, 2, 2.5));
  const counterDeck = markNamedPart(makeMesh('cabinet_counter_deck', deckGeo, matSteel));
  counterDeck.position.set(0, L.counterH - L.deckH * 0.5, 0);
  animGroup.add(counterDeck);
  deckGeo.dispose();

  // --- 2. Rear Lower Service Panel, Vent Louvers, Temp Gauge & Pull-Out Drawer (-Z) ---
  const rearVentX = L.cabW * 0.25;
  const rearVentGeo = makeRecessedPanel(L.cabW * 0.36, 0.32, 0.03, 0.026, 0.018, 0.006, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('cabinet_rear_vent_panel', rearVentGeo, matDark));
  rearVent.position.set(rearVentX, L.footH + 0.24, -L.cabD * 0.5 - 0.004);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.28, 0.014, 0.016, 0.004, 1, 2.5);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`cabinet_rear_louver_${i + 1}`, louverGeo, matSteel);
    slat.position.set(rearVentX, L.footH + 0.14 + i * 0.048, -L.cabD * 0.5 - 0.014);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  // Rear circular temperature gauge + heat switch
  const rGauge = 0.046;
  const gaugeBezelGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.024], [0, 0.024]], 14);
  const gaugeBezel = markNamedPart(makeMesh('cabinet_rear_temp_gauge', gaugeBezelGeo, matTrim));
  gaugeBezel.rotation.x = -Math.PI * 0.5;
  gaugeBezel.position.set(rearVentX - 0.06, L.footH + 0.52, -L.cabD * 0.5 - 0.004);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_temp_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93829';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.25, metalness: 0.10 });
  mountSurfaceDecal('cabinet_rear_temp_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.76, rGauge * 1.76], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const rearLed = makeMesh('cabinet_rear_status_led', new THREE.SphereGeometry(0.014, 8, 6), matGlow, false);
  rearLed.position.set(rearVentX + 0.06, L.footH + 0.52, -L.cabD * 0.5 - 0.008);
  animGroup.add(rearLed);

  // Rear pull-out utensil/cleaver drawer (prismatic_slide along -Z)
  const drawerX = -L.cabW * 0.23;
  const drawerY = L.footH + L.baseBodyH - 0.14;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_rear_pivot', animGroup, [drawerX, drawerY, -L.cabD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.drawerStroke, 0] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_rear_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.02, L.drawerH * 0.76, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_utensil_box', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, L.drawerD * 0.5 + 0.008);
  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018, L.drawerH + 0.016, 0.024, 0.007, 2, 2.5));
  const drawerFront = makeMesh('drawer_utensil_front', drawerFrontGeo, matSteel);
  drawerFront.position.set(0, 0, -0.008);
  const drawerHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.02, 0.026, 0.006, 1, 2.6));
  const drawerHandle = makeMesh('drawer_utensil_handle', drawerHandleGeo, matTrim);
  drawerHandle.position.set(0, 0, -0.028);
  drawerOff.add(drawerBox, drawerFront, drawerHandle);
  drawerBoxGeo.dispose(); drawerFrontGeo.dispose(); drawerHandleGeo.dispose();

  // --- 3. Upper Glass Vitrine Frame, Drip Tray & Interior Platter ---
  const dripTrayGeo = makeRecessedPanel(L.caseW - 0.06, 0.044, L.caseD - 0.06, 0.028, 0.032, 0.006, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('vitrine_drip_tray', dripTrayGeo, matSteel));
  dripTray.position.set(0, L.counterH + 0.022, 0);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  // Interior wooden roast pork platter & sauce bowl resting in drip tray
  const platterGeo = makeRoundedBox(L.caseW * 0.34, 0.024, 0.22, 0.010, 2, 2.4);
  const platter = markNamedPart(makeMesh('vitrine_roast_platter', platterGeo, matWood));
  platter.position.set(-L.caseW * 0.18, L.counterH + 0.024, 0.04);
  platter.rotation.y = 0.04;
  animGroup.add(platter);
  platterGeo.dispose();

  const roastBellyGeo = makeRoundedBox(L.caseW * 0.24, 0.046, 0.11, 0.018, 2, 2.2);
  const roastBelly = makeMesh('vitrine_char_siew_strip', roastBellyGeo, matDuck);
  roastBelly.position.set(-L.caseW * 0.18, L.counterH + 0.056, 0.04);
  roastBelly.rotation.y = 0.04;
  animGroup.add(roastBelly);
  roastBellyGeo.dispose();

  const bowlGeo = makeLatheProfile([
    [0, 0], [0.048, 0], [0.068, 0.036], [0.062, 0.044], [0.048, 0.018], [0, 0.018]
  ], 12);
  const sauceBowl = makeMesh('vitrine_sauce_bowl', bowlGeo, matTrim);
  sauceBowl.position.set(L.caseW * 0.22, L.counterH + 0.012, 0.06);
  animGroup.add(sauceBowl);
  bowlGeo.dispose();

  // 4 Vertical stainless corner mullions
  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mullionW, L.caseH + 0.016, L.mullionW, 0.008, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const mx = sx * (L.caseW * 0.5 - L.mullionW * 0.5);
      const mz = sz * (L.caseD * 0.5 - L.mullionW * 0.5);
      const post = markNamedPart(makeMesh(`vitrine_mullion_${tag}`, mullionGeo, matSteel));
      post.position.set(mx, L.counterH + L.caseH * 0.5, mz);
      animGroup.add(post);

      const capRivet = makeMesh(`vitrine_rivet_${tag}`, rivetGeo, matTrim);
      capRivet.position.set(mx, L.counterH + L.caseH + L.canopyH * 0.5, mz + sz * 0.022);
      animGroup.add(capRivet);
    }
  }
  mullionGeo.dispose();
  rivetGeo.dispose();

  // Top canopy hood
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.04, L.canopyH, L.caseD + 0.04, 0.014, 2, 2.5));
  const canopy = markNamedPart(makeMesh('vitrine_top_canopy', canopyGeo, matBody));
  canopy.position.set(0, L.counterH + L.caseH + L.canopyH * 0.5, 0);
  animGroup.add(canopy);
  canopyGeo.dispose();

  const canopyTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.056, 0.018, L.caseD + 0.056, 0.006, 1, 2.8));
  const canopyTrim = makeMesh('vitrine_canopy_trim', canopyTrimGeo, matTrim);
  canopyTrim.position.set(0, L.counterH + L.caseH + 0.008, 0);
  animGroup.add(canopyTrim);
  canopyTrimGeo.dispose();

  // Front & side glass panes (FrontSide, depthWrite: false)
  const frontGlassGeo = new THREE.BoxGeometry(L.caseW - L.mullionW * 1.9, L.caseH - 0.018, 0.008);
  const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', frontGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.counterH + L.caseH * 0.5, L.caseD * 0.5 - 0.018);
  animGroup.add(frontGlass);
  frontGlassGeo.dispose();

  const sideGlassGeo = new THREE.BoxGeometry(0.008, L.caseH - 0.018, L.caseD - L.mullionW * 1.9);
  for (const sx of [-1, 1]) {
    const sGlass = makeMesh(`vitrine_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * (L.caseW * 0.5 - 0.018), L.counterH + L.caseH * 0.5, 0);
    animGroup.add(sGlass);
  }
  sideGlassGeo.dispose();

  // --- 4. Hanging Rail, Warm Heat Lamps & Sculpted Roast Ducks ---
  makeStrutBetween(
    'vitrine_hanging_rail',
    [-(L.caseW * 0.5 - 0.012), L.railY, 0.02],
    [+(L.caseW * 0.5 - 0.012), L.railY, 0.02],
    0.013, matSteel, { parent: animGroup, embed: 0.016, radialSeg: 10 }
  );

  // Twin overhead heat-lamp reflectors + warm amber bulbs
  const rLamp = 0.068;
  const rBulb = 0.028;
  const lampShadeGeo = makeLatheProfile([
    [0, 0.075], [0.024, 0.075], [rLamp, 0], [rLamp - 0.008, 0], [0.018, 0.064], [0, 0.064]
  ], 12);
  const lampBulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
  for (const [idx, lx] of [[1, -L.caseW * 0.25], [2, L.caseW * 0.25]]) {
    const shade = markNamedPart(makeMesh(`vitrine_heat_lamp_${idx}`, lampShadeGeo, matTrim));
    shade.position.set(lx, L.counterH + L.caseH - 0.068, -0.07);
    shade.rotation.x = 0.22;
    const bulb = makeMesh(`vitrine_heat_bulb_${idx}`, lampBulbGeo, matGlow, false);
    bulb.position.set(lx, L.counterH + L.caseH - 0.048, -0.064);
    animGroup.add(shade, bulb);
  }
  lampShadeGeo.dispose();
  lampBulbGeo.dispose();

  // Shared duck geometries (closed watertight lathe bodies, wings, drumsticks, S-hooks)
  const hookGeo = makeTaperedTube([
    [0, 0.016, -0.018], [0, 0.024, 0], [0, 0.014, 0.016], [0, -0.036, 0.004], [0, -0.072, -0.004]
  ], 0.0045, 10, 6);

  const duckBodyGeo = makeLatheProfile([
    [0, -0.175],
    [0.034, -0.168],
    [0.072, -0.132],
    [0.088, -0.068],
    [0.084, 0.012],
    [0.064, 0.088],
    [0.036, 0.138],
    [0.018, 0.165],
    [0, 0.172]
  ], 12, [0.92, 1.0, 1.14]);

  const duckWingGeo = makeSmoothBlob(0.048, {
    wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.4, scaleX: 0.42, scaleY: 1.55, scaleZ: 0.72, seed: 11
  });

  const drumstickGeo = makeLatheProfile([
    [0, -0.095],
    [0.011, -0.092],
    [0.014, -0.058],
    [0.032, -0.018],
    [0.036, 0.026],
    [0.024, 0.056],
    [0, 0.062]
  ], 8);

  const duckNeckGeo = makeTaperedTube([
    [0, 0.155, 0.006], [0, 0.198, 0.018], [0, 0.236, 0.008], [0, 0.252, -0.010]
  ], [0.020, 0.017, 0.019, 0.012], 8, 6);

  const duckSpan = L.caseW - 0.26;
  for (let i = 0; i < L.duckCount; i++) {
    const t = L.duckCount === 1 ? 0.5 : i / (L.duckCount - 1);
    const dx = (t - 0.5) * duckSpan;
    const duckGroup = makeGroup(`roast_duck_unit_${i + 1}`);
    duckGroup.position.set(dx, L.railY, 0.02);
    duckGroup.rotation.y = (rand() - 0.5) * 0.22;

    const hook = makeMesh(`roast_duck_hook_${i + 1}`, hookGeo, matSteel);
    duckGroup.add(hook);

    const body = markNamedPart(makeMesh(`roast_duck_body_${i + 1}`, duckBodyGeo, matDuck));
    body.position.set(0, -0.245, 0);
    duckGroup.add(body);

    const neck = makeMesh(`roast_duck_neck_${i + 1}`, duckNeckGeo, matDuck);
    neck.position.set(0, -0.245, 0);
    duckGroup.add(neck);

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const wing = makeMesh(`roast_duck_wing_${i + 1}_${sideTag}`, duckWingGeo, matDuckChar);
      wing.position.set(sgn * 0.072, -0.235, 0.012);
      wing.rotation.z = sgn * 0.18;
      duckGroup.add(wing);

      const leg = makeMesh(`roast_duck_leg_${i + 1}_${sideTag}`, drumstickGeo, matDuckChar);
      leg.position.set(sgn * 0.044, -0.378, 0.028);
      leg.rotation.set(0.24, 0, sgn * 0.14);
      duckGroup.add(leg);
    }

    animGroup.add(duckGroup);
  }
  hookGeo.dispose(); duckBodyGeo.dispose(); duckWingGeo.dispose(); drumstickGeo.dispose(); duckNeckGeo.dispose();

  // --- 5. Rear Dual Sliding Glass Service Doors (-Z, prismatic_slide along X) ---
  const trackGeo = makeRoundedBox(L.caseW - L.mullionW * 1.6, 0.018, 0.036, 0.004, 1, 2.5);
  const trackBot = makeMesh('vitrine_door_track_bot', trackGeo, matDark);
  trackBot.position.set(0, L.counterH + 0.009, -L.caseD * 0.5 + 0.020);
  const trackTop = makeMesh('vitrine_door_track_top', trackGeo, matDark);
  trackTop.position.set(0, L.counterH + L.caseH - 0.009, -L.caseD * 0.5 + 0.020);
  animGroup.add(trackBot, trackTop);
  trackGeo.dispose();

  const doorGlassGeo = new THREE.BoxGeometry(L.doorLeafW, L.doorLeafH, 0.008);
  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.12, 0.022, 0.005, 1, 2.6));
  const doorEdgeGeo = makeRoundedBox(0.014, L.doorLeafH, 0.014, 0.003, 1, 2.6);

  const doorSlideLPivot = markNamedPart(mountPivotAtLocal('door_slide_l_pivot', animGroup, [L.doorInnerW * 0.25, L.counterH + L.caseH * 0.5, -L.caseD * 0.5 + 0.012], {
    role: 'sliding_door',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.doorSlideMax, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorSlideLOff = makeOffsetGroup(doorSlideLPivot, 'door_slide_l_offset', { pos: [-openAmount * L.doorSlideMax, 0, 0] });
  const doorLGlass = markNamedPart(makeMesh('vitrine_door_l_glass', doorGlassGeo, matGlass, false));
  const doorLEdge = makeMesh('vitrine_door_l_edge', doorEdgeGeo, matSteel);
  doorLEdge.position.set(L.doorLeafW * 0.5 - 0.007, 0, 0);
  const doorLHandle = makeMesh('vitrine_door_l_handle', doorHandleGeo, matTrim);
  doorLHandle.position.set(L.doorLeafW * 0.5 - 0.036, -0.02, -0.012);
  doorSlideLOff.add(doorLGlass, doorLEdge, doorLHandle);

  const doorSlideRPivot = markNamedPart(mountPivotAtLocal('door_slide_r_pivot', animGroup, [-L.doorInnerW * 0.25, L.counterH + L.caseH * 0.5, -L.caseD * 0.5 + 0.028], {
    role: 'sliding_door',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [0, L.doorSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const doorSlideROff = makeOffsetGroup(doorSlideRPivot, 'door_slide_r_offset', { pos: [openAmount * L.doorSlideMax, 0, 0] });
  const doorRGlass = markNamedPart(makeMesh('vitrine_door_r_glass', doorGlassGeo, matGlass, false));
  const doorREdge = makeMesh('vitrine_door_r_edge', doorEdgeGeo, matSteel);
  doorREdge.position.set(-L.doorLeafW * 0.5 + 0.007, 0, 0);
  const doorRHandle = makeMesh('vitrine_door_r_handle', doorHandleGeo, matTrim);
  doorRHandle.position.set(-L.doorLeafW * 0.5 + 0.036, -0.02, -0.012);
  doorSlideROff.add(doorRGlass, doorREdge, doorRHandle);

  doorGlassGeo.dispose(); doorHandleGeo.dispose(); doorEdgeGeo.dispose();

  // --- 6. Optional Traditional Illuminated Top Signboard Marquee ---
  if (L.hasTopSignboard) {
    const signW = L.caseW * 0.84;
    const signH = 0.22;
    const signBaseY = L.canopyTopY + 0.05;
    const postGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.014, 0.068], [0, 0.068]], 10);
    for (const sx of [-1, 1]) {
      const post = makeMesh(`signboard_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matTrim);
      post.position.set(sx * (signW * 0.36), L.canopyTopY - 0.01, 0.02);
      animGroup.add(post);
    }
    postGeo.dispose();

    const hw = signW * 0.5;
    const hh = signH * 0.5;
    const signGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-hw + 0.04, hh], [hw - 0.04, hh], [hw, hh - 0.04],
      [hw, -hh + 0.04], [hw - 0.04, -hh], [-hw + 0.04, -hh],
      [-hw, -hh + 0.04], [-hw, hh - 0.04]
    ], 0.046, 0.008, { axis: 'z', cornerRadius: 0.008, bevelSegments: 2 }));
    const signBoard = markNamedPart(makeMesh('vitrine_top_signboard', signGeo, matBody));
    signBoard.position.set(0, signBaseY + hh, 0.02);
    animGroup.add(signBoard);
    signGeo.dispose();

    const signLightStrip = makeMesh('signboard_glow_strip', makeRoundedBox(signW * 0.78, 0.014, 0.020, 0.004, 1, 2.5), matGlow, false);
    signLightStrip.position.set(0, signBaseY - 0.004, 0.044);
    animGroup.add(signLightStrip);

    const matSignDecal = makeCanvasDecal('mat_top_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C14E';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFE8A3';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('GOLDEN ROAST', w * 0.5, h * 0.46, w - 64);
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('DUCK · CHAR SIEW · CRISPY PORK', w * 0.5, h * 0.78, w - 64);
    }, {
      width: 512, height: 192, roughness: 0.30, metalness: 0.12,
      dayEmissive: '#FFE8A3', dayEmissiveIntensity: 0.10,
      nightEmissive: '#FFB240', nightEmissiveIntensity: 0.85,
      nightUseAccent: true
    });
    mountSurfaceDecal('signboard_front_decal', signBoard, matSignDecal, [signW - 0.08, signH - 0.05], {
      face: '+z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
    mountSurfaceDecal('signboard_back_decal', signBoard, matSignDecal, [signW - 0.08, signH - 0.05], {
      face: '-z',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.counterH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.counterH + 0.06, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_roast_duck_display',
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