// Asset: glass_door_drink_cooler | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Commercial glass-door beverage merchandiser with recessed chilled cavity, wire shelves, stocked drinks, and hinged glass door.
// Rig: hinge_mechanism (door_l_pivot) | Align: bottom-only | PBR: vinyl_chibi / clinical_lab_pro

export const meta = {
  id: 'glass_door_drink_cooler',
  name: 'Glass Door Drink Cooler',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'display_storage', 'customizable_colorway'],
  sceneTags: ['retail', 'cooler', 'fridge', 'drinks', 'beverage', 'shop', 'display', 'appliance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center interior chilled bay for beverage bottles or cold pickups',
    top_stack: 'Top roof deck of the cooler for promo signs or small crates',
    slot_1: 'Lower shelf front-center slot for interactive drink pickup',
    slot_2: 'Mid-lower shelf front-center slot for interactive drink pickup',
    slot_3: 'Mid-upper shelf front-center slot for interactive drink pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_black',
      options: ['metro_black', 'arctic_white', 'retro_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coolerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 1.06,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasStockedDrinks: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Convenience Cooler',
      values: { colorway: 'metro_black', accentColor: '', coolerWidth: 0.78, shelfTiers: 4, hasStockedDrinks: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty White Cooler',
      values: { colorway: 'arctic_white', accentColor: '', coolerWidth: 0.64, shelfTiers: 3, hasStockedDrinks: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Retro Soda Merchandiser',
      values: { colorway: 'retro_crimson', accentColor: '', coolerWidth: 1.06, shelfTiers: 5, hasStockedDrinks: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Cooler',
      values: { colorway: 'metro_black', accentColor: '#00E5FF', coolerWidth: 0.82, shelfTiers: 4, hasStockedDrinks: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide 3-Tier Open Display',
      values: { colorway: 'arctic_white', accentColor: '#FF9E2C', coolerWidth: 0.94, shelfTiers: 3, hasStockedDrinks: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'checkout_pos_counter',
    'retail_snack_gondola',
    'bakery_display_case',
    'self_serve_coffee_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_black', 'arctic_white', 'retro_crimson'], 'metro_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coolerWidth = clamp(options.coolerWidth, 0.64, 1.06, 0.78);
  const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
  const hasStockedDrinks = options.hasStockedDrinks !== undefined ? Boolean(options.hasStockedDrinks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, coolerWidth, shelfTiers, hasStockedDrinks, openAmount, nightMode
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
    metro_black:   { body: '#2C323B', trim: '#B8C4D0', headerBg: '#16283D', glow: '#6BE4FF', brand: '#2F6FD6' },
    arctic_white:  { body: '#E8EEF4', trim: '#9DAAB8', headerBg: '#1F5FA8', glow: '#8AF0FF', brand: '#00A8E8' },
    retro_crimson: { body: '#B8323E', trim: '#D8DFE6', headerBg: '#7A1922', glow: '#FFE599', brand: '#F2B83B' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = coolerWidth;
  const cabH = 1.92;
  const cabD = 0.68;
  const footH = 0.055;
  const baseUnitH = 0.28;
  const headerH = 0.22;
  const bayH = cabH - footH - baseUnitH - headerH;
  const wallThick = 0.052;
  const innerW = cabW - wallThick * 2;
  const innerD = cabD - wallThick - 0.04;
  const bayBotY = footH + baseUnitH;
  const bayTopY = bayBotY + bayH;
  const doorW = cabW - 0.024;
  const doorH = bayH - 0.012;
  const doorThick = 0.046;
  const doorRailW = 0.048;
  const doorHingeX = -doorW * 0.5 + 0.016;
  const L = strictLayout({
    cabW, cabH, cabD, footH, baseUnitH, headerH, bayH, wallThick,
    innerW, innerD, bayBotY, bayTopY, doorW, doorH, doorThick, doorRailW, doorHingeX
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matBody = makeMat('mat_cooler_body', 'primary_surface', { color: pal.body, roughness: 0.42, metalness: 0.10 });
  const matLiner = makeMat('mat_cooler_liner', 'primary_surface', { color: '#EDF3F8', roughness: 0.48, metalness: 0.02 });
  const matMetal = makeMat('mat_cooler_metal', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matDarkIron = makeMat('mat_cooler_iron', 'metal_hardware', { color: '#323842', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
  const matRubber = makeMat('mat_cooler_rubber', 'secondary_trim', { color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
  const matGlass = makeMat('mat_cooler_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cooler_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matDrinkRed = makeMat('mat_drink_cola', 'cloth_accent', { color: '#C93B4B', roughness: 0.16, metalness: 0.14 });
  const matDrinkBlue = makeMat('mat_drink_berry', 'cloth_accent', { color: '#2F6FD6', roughness: 0.16, metalness: 0.14 });
  const matDrinkGreen = makeMat('mat_drink_citrus', 'cloth_accent', { color: '#3B8C5A', roughness: 0.16, metalness: 0.14 });
  const matDrinkAmber = makeMat('mat_drink_orange', 'cloth_accent', { color: '#FF9E2C', roughness: 0.16, metalness: 0.14 });
  const matCapWhite = makeMat('mat_drink_cap', 'secondary_trim', { color: '#F5F7FA', roughness: 0.38, metalness: 0.04 });

  const matMarqueeDecal = makeCanvasDecal('mat_cooler_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, pal.headerBg);
    grad.addColorStop(1, pal.brand);
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255,255,255,0.14)';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.quadraticCurveTo(w * 0.35, h * 0.42, w * 0.72, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.88, h * 0.84, w, h * 0.64);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COLD DRINKS', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#D8F6FF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ICE CHILLED BEVERAGES', w * 0.5, h * 0.76, w - 72);
  }, {
    width: 512, height: 192, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#B8ECFF', dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matTempDecal = makeCanvasDecal('mat_cooler_temp_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4854';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3.5 C', w * 0.5, h * 0.52, w - 28);
  }, {
    width: 256, height: 96, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.20
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cooler_body) matByName.mat_cooler_body.color.set(p.body);
    if (matByName.mat_cooler_metal) matByName.mat_cooler_metal.color.set(p.trim);
    if (matByName.mat_cooler_led) {
      matByName.mat_cooler_led.color.set(gHex);
      setDayEmissive(matByName.mat_cooler_led, gHex, 0.24);
      setNightEmissive(matByName.mat_cooler_led, gHex, 1.45);
    }
    if (matByName.mat_cooler_marquee_decal) {
      setDayEmissive(matByName.mat_cooler_marquee_decal, '#B8ECFF', 0.28);
      setNightEmissive(matByName.mat_cooler_marquee_decal, gHex, 1.25);
    }
  });

  // 1. Leveling Feet & Bottom Compressor Plinth
  const rFoot = 0.036;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.45],
    [rFoot * 0.62, L.footH * 0.55], [rFoot * 0.58, L.footH + 0.014], [0, L.footH + 0.014]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooler_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085), 0, sz * (L.cabD * 0.5 - 0.085));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.cabW, L.baseUnitH, L.cabD, 0.018, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('cooler_compressor_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.baseUnitH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ventW = L.cabW * 0.64;
  const ventH = L.baseUnitH * 0.58;
  const ventFrameGeo = makeRecessedPanel(ventW, ventH, 0.024, 0.014, 0.014, 0.005, { upAxis: '+z' });
  const ventFrame = markNamedPart(makeMesh('cooler_front_vent_frame', ventFrameGeo, matDarkIron));
  ventFrame.position.set(-L.cabW * 0.11, L.footH + L.baseUnitH * 0.5, L.cabD * 0.5 + 0.004);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(ventW - 0.036, 0.012, 0.016, 0.003, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const sy = L.footH + L.baseUnitH * 0.5 - ventH * 0.30 + i * (ventH * 0.20);
    const slat = makeMesh(`cooler_vent_slat_${i + 1}`, slatGeo, matRubber);
    slat.position.set(-L.cabW * 0.11, sy, L.cabD * 0.5 + 0.011);
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const tempBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.056, 0.018, 0.006, 1, 2.8));
  const tempBezel = markNamedPart(makeMesh('cooler_temp_display_bezel', tempBezelGeo, matDarkIron));
  tempBezel.position.set(L.cabW * 0.34, L.footH + L.baseUnitH * 0.52, L.cabD * 0.5 + 0.006);
  animGroup.add(tempBezel);
  tempBezelGeo.dispose();

  mountSurfaceDecal('cooler_temp_screen', tempBezel, matTempDecal, [0.092, 0.036], {
    face: '+z', surfaceOffset: 0.004, parent: animGroup
  });

  // 2. Main Chilled Cabinet Cavity (True Recessed Hollow Bay)
  const cabGeo = makeRecessedPanel(L.cabW, L.bayH, L.cabD, L.wallThick, L.innerD, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('cooler_main_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.bayBotY + L.bayH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const backLinerZ = L.cabD * 0.5 - L.innerD + 0.010;
  const backLinerGeo = makeRoundedBox(L.innerW - 0.016, L.bayH - L.wallThick * 2 - 0.016, 0.016, 0.005, 1, 2.6);
  const backLiner = makeMesh('cooler_inner_back_liner', backLinerGeo, matLiner);
  backLiner.position.set(0, L.bayBotY + L.bayH * 0.5, backLinerZ);
  animGroup.add(backLiner);
  backLinerGeo.dispose();

  const ledGeo = makeRoundedBox(0.018, L.bayH - L.wallThick * 2 - 0.05, 0.016, 0.005, 1, 2.5);
  for (const sx of [-1, 1]) {
    const ledStrip = makeMesh(`cooler_led_strip_${sx > 0 ? 'l' : 'r'}`, ledGeo, matLed, false);
    ledStrip.position.set(sx * (L.innerW * 0.5 - 0.014), L.bayBotY + L.bayH * 0.5, L.cabD * 0.5 - 0.036);
    animGroup.add(ledStrip);
  }
  ledGeo.dispose();

  // 3. Top Illuminated Marquee Header & Roof Mechanical Cap
  const headerGeo = makeRoundedBox(L.cabW + 0.008, L.headerH, L.cabD + 0.008, 0.022, 2, smoothVal);
  const headerMesh = markNamedPart(makeMesh('cooler_marquee_header', headerGeo, matBody));
  headerMesh.position.set(0, L.bayTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const marqueeW = L.cabW - 0.068;
  const marqueeH = L.headerH - 0.052;
  const marqueeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW + 0.022, marqueeH + 0.022, 0.020, 0.008, 1, 2.8));
  const marqueeBezel = markNamedPart(makeMesh('cooler_marquee_bezel', marqueeBezelGeo, matMetal));
  marqueeBezel.position.set(0, L.bayTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.008);
  animGroup.add(marqueeBezel);
  marqueeBezelGeo.dispose();

  mountSurfaceDecal('cooler_marquee_sign', marqueeBezel, matMarqueeDecal, [marqueeW, marqueeH], {
    face: '+z', surfaceOffset: 0.0045, parent: animGroup
  });

  const roofCapGeo = makeRoundedBox(L.cabW * 0.62, 0.024, L.cabD * 0.54, 0.008, 1, 2.6);
  const roofCap = makeMesh('cooler_roof_service_cap', roofCapGeo, matDarkIron);
  roofCap.position.set(0, L.cabH + 0.008, -0.04);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  // 4. Rear Service Panel, Condenser Coil & Wall Bumpers (back_34 Polish)
  const rearGrilleW = L.cabW * 0.74;
  const rearGrilleH = L.bayH * 0.62;
  const rearGrilleGeo = makeRecessedPanel(rearGrilleW, rearGrilleH, 0.022, 0.024, 0.014, 0.005, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('cooler_rear_service_panel', rearGrilleGeo, matDarkIron));
  rearGrille.position.set(0, L.bayBotY + L.bayH * 0.42, -L.cabD * 0.5 - 0.006);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const rCoil = 0.0085;
  const coilPts = [];
  const coilW = rearGrilleW * 0.40;
  const coilY0 = L.bayBotY + 0.16;
  const coilStepY = 0.085;
  for (let i = 0; i < 6; i++) {
    const dir = i % 2 === 0 ? -1 : 1;
    const yA = coilY0 + i * coilStepY;
    coilPts.push([dir * coilW, yA, -L.cabD * 0.5 - 0.012]);
    coilPts.push([-dir * coilW, yA + coilStepY * 0.45, -L.cabD * 0.5 - 0.012]);
  }
  const coilGeo = makeTaperedTube(coilPts, rCoil, 28, 6);
  const coilMesh = makeMesh('cooler_rear_condenser_coil', coilGeo, matRubber);
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const bumperGeo = makeLatheProfile([[0, 0], [0.022, 0], [0.020, 0.032], [0, 0.032]], 8);
  for (const sx of [-1, 1]) {
    for (const by of [L.footH + 0.16, L.bayTopY - 0.12]) {
      const bumper = makeMesh(`cooler_rear_bumper_${sx > 0 ? 'l' : 'r'}_${by > 1 ? 'top' : 'bot'}`, bumperGeo, matRubber);
      bumper.rotation.x = -Math.PI * 0.5;
      bumper.position.set(sx * (L.cabW * 0.5 - 0.075), by, -L.cabD * 0.5 + 0.004);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 5. Interior Wire Shelves & Stocked Beverage Rows
  const shelfW = L.innerW - 0.028;
  const shelfD = L.innerD - 0.075;
  const shelfZ = L.cabD * 0.5 - L.innerD * 0.5 - 0.018;
  const shelfFrameGeo = makeRoundedBox(shelfW, 0.016, shelfD, 0.005, 1, 2.6);
  const priceRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.026, 0.014, 0.004, 1, 2.8));
  const shelfBracketGeo = makeRoundedBox(0.018, 0.028, 0.065, 0.004, 1, 2.6);

  const rBottle = 0.033;
  const bottleGeo = makeLatheProfile([
    [0, 0], [rBottle, 0], [rBottle, 0.125], [rBottle * 0.92, 0.155],
    [rBottle * 0.42, 0.195], [rBottle * 0.38, 0.222], [0, 0.222]
  ], 8);
  const capGeo = makeLatheProfile([
    [0, 0], [rBottle * 0.44, 0], [rBottle * 0.44, 0.018], [0, 0.018]
  ], 8);
  const rCan = 0.031;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.012], [rCan, 0.112],
    [rCan * 0.84, 0.124], [0, 0.124]
  ], 8);

  const drinkMats = [matDrinkRed, matDrinkBlue, matDrinkGreen, matDrinkAmber];
  const shelfMinY = L.bayBotY + 0.11;
  const shelfMaxY = L.bayTopY - 0.28;
  const shelfYs = [];
  for (let t = 0; t < shelfTiers; t++) {
    const frac = shelfTiers === 1 ? 0.5 : t / (shelfTiers - 1);
    const sy = shelfMinY + frac * (shelfMaxY - shelfMinY);
    shelfYs.push(sy);

    const shelfMesh = markNamedPart(makeMesh(`cooler_shelf_${t + 1}`, shelfFrameGeo, matMetal));
    shelfMesh.position.set(0, sy, shelfZ);
    const railMesh = makeMesh(`cooler_price_rail_${t + 1}`, priceRailGeo, matLiner);
    railMesh.position.set(0, sy, shelfZ + shelfD * 0.5 + 0.004);
    animGroup.add(shelfMesh, railMesh);

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`cooler_shelf_brk_${t + 1}_${sx > 0 ? 'l' : 'r'}`, shelfBracketGeo, matDarkIron);
      brk.position.set(sx * (L.innerW * 0.5 - 0.010), sy - 0.016, shelfZ);
      animGroup.add(brk);
    }

    if (hasStockedDrinks) {
      const cols = Math.max(3, Math.floor((shelfW - 0.06) / 0.112));
      const colSpan = shelfW - 0.10;
      const isCanTier = t === 0;
      const tierMat = drinkMats[t % drinkMats.length];
      const altMat = drinkMats[(t + 1) % drinkMats.length];
      for (const [rIdx, dz] of [[0, shelfD * 0.24], [1, -shelfD * 0.20]]) {
        for (let c = 0; c < cols; c++) {
          const cf = cols === 1 ? 0.5 : c / (cols - 1);
          const dx = -colSpan * 0.5 + cf * colSpan;
          const dMat = c < Math.ceil(cols * 0.5) ? tierMat : altMat;
          if (isCanTier) {
            const can = makeMesh(`cooler_can_${t + 1}_${rIdx}_${c}`, canGeo, dMat);
            can.position.set(dx, sy + 0.008, shelfZ + dz);
            animGroup.add(can);
          } else {
            const btl = makeMesh(`cooler_bottle_${t + 1}_${rIdx}_${c}`, bottleGeo, dMat);
            btl.position.set(dx, sy + 0.008, shelfZ + dz);
            const cap = makeMesh(`cooler_cap_${t + 1}_${rIdx}_${c}`, capGeo, matCapWhite);
            cap.position.set(dx, sy + 0.008 + 0.218, shelfZ + dz);
            animGroup.add(btl, cap);
          }
        }
      }
    }
  }
  shelfFrameGeo.dispose(); priceRailGeo.dispose(); shelfBracketGeo.dispose();
  bottleGeo.dispose(); capGeo.dispose(); canGeo.dispose();

  // 6. Hinged Glass Door (door_l_pivot on viewer-left -X, swings outward +Z via -Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.bayBotY + L.bayH * 0.5, L.cabD * 0.5 + 0.006], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const rHinge = 0.014;
  const hingeGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.044], [0, 0.044]], 8);
  for (const [hTag, hy] of [['top', L.bayTopY - 0.036], ['bot', L.bayBotY + 0.036]]) {
    const hPin = makeMesh(`cooler_hinge_${hTag}`, hingeGeo, matDarkIron);
    hPin.position.set(L.doorHingeX, hy - 0.022, L.cabD * 0.5 + 0.006);
    animGroup.add(hPin);
  }
  hingeGeo.dispose();

  const doorCenterX = L.doorW * 0.5 - 0.016;
  const doorMidZ = L.doorThick * 0.5;
  const glassW = L.doorW - L.doorRailW * 2;
  const glassH = L.doorH - L.doorRailW * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorRailW, L.doorH, L.doorThick, 0.009, 2, smoothVal));
  const leftStile = markNamedPart(makeMesh('cooler_door_stile_l', stileGeo, matMetal));
  leftStile.position.set(doorCenterX - L.doorW * 0.5 + L.doorRailW * 0.5, 0, doorMidZ);
  const rightStile = markNamedPart(makeMesh('cooler_door_stile_r', stileGeo, matMetal));
  rightStile.position.set(doorCenterX + L.doorW * 0.5 - L.doorRailW * 0.5, 0, doorMidZ);
  stileGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.008, L.doorRailW, L.doorThick, 0.009, 2, smoothVal));
  const topRail = makeMesh('cooler_door_rail_top', railGeo, matMetal);
  topRail.position.set(doorCenterX, L.doorH * 0.5 - L.doorRailW * 0.5, doorMidZ);
  const botRail = makeMesh('cooler_door_rail_bot', railGeo, matMetal);
  botRail.position.set(doorCenterX, -L.doorH * 0.5 + L.doorRailW * 0.5, doorMidZ);
  railGeo.dispose();

  const gasketStileGeo = makeRoundedBox(0.018, L.doorH - 0.024, 0.012, 0.004, 1, 2.5);
  const gasketRailGeo = makeRoundedBox(L.doorW - 0.056, 0.018, 0.012, 0.004, 1, 2.5);
  for (const sx of [-1, 1]) {
    const gs = makeMesh(`cooler_door_gasket_v_${sx > 0 ? 'r' : 'l'}`, gasketStileGeo, matRubber);
    gs.position.set(doorCenterX + sx * (L.doorW * 0.5 - 0.022), 0, -0.002);
    doorOff.add(gs);
  }
  for (const sy of [-1, 1]) {
    const gr = makeMesh(`cooler_door_gasket_h_${sy > 0 ? 't' : 'b'}`, gasketRailGeo, matRubber);
    gr.position.set(doorCenterX, sy * (L.doorH * 0.5 - 0.022), -0.002);
    doorOff.add(gr);
  }
  gasketStileGeo.dispose(); gasketRailGeo.dispose();

  const glassGeo = makeRoundedBox(glassW + 0.012, glassH + 0.012, 0.010, 0.003, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('cooler_door_glass', glassGeo, matGlass, false));
  glassPane.position.set(doorCenterX, 0, doorMidZ);
  doorOff.add(leftStile, rightStile, topRail, botRail, glassPane);
  glassGeo.dispose();

  const handleX = doorCenterX + L.doorW * 0.5 - L.doorRailW * 0.5;
  const handleH = 0.42;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, handleH, 0.024, 0.008, 2, 2.6));
  const handleBar = markNamedPart(makeMesh('cooler_door_handle', handleBarGeo, matMetal));
  handleBar.position.set(handleX, 0.04, L.doorThick + 0.036);
  doorOff.add(handleBar);
  handleBarGeo.dispose();

  for (const [sTag, hy] of [['top', 0.04 + handleH * 0.36], ['bot', 0.04 - handleH * 0.36]]) {
    makeStrutBetween(
      `cooler_handle_post_${sTag}`,
      [handleX, hy, L.doorThick - 0.008],
      [handleX, hy, L.doorThick + 0.034],
      0.010, matDarkIron, { parent: doorOff, embed: 0.006 }
    );
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayBotY + L.bayH * 0.5, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.cabH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < Math.min(3, shelfYs.length); i++) {
    addSocket(`slot_${i + 1}`, animGroup, [0, shelfYs[i] + 0.010, shelfZ + shelfD * 0.24], [0, 0, 0], {
      accepts: ['pickup', 'prop_small']
    });
  }

  addCollider({
    name: 'col_cooler_body',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.cabH * 0.5, 0],
    halfExtents: [L.cabW * 0.5, L.cabH * 0.5, L.cabD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_cooler_door',
    type: 'box',
    parentNode: doorOff,
    center: [doorCenterX, 0, doorMidZ],
    halfExtents: [L.doorW * 0.5, L.doorH * 0.5, L.doorThick * 0.5],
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