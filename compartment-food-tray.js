// Asset: compartment_food_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// 5-compartment cafeteria & bento food tray with sculpted meal portions, translucent tumbler, cutlery, and warm-tray status LED.

export const meta = {
  id: 'compartment_food_tray',
  name: 'Compartment Food Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_meal', 'customizable_colorway'],
  sceneTags: ['food', 'tray', 'cafeteria', 'bento', 'meal', 'lunch', 'pickup', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center carry anchor for holding or picking up the compartment food tray',
    cup_slot: 'Rear-right coaster well sized for beverage tumblers, soup cups, or cartons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'stainless_canteen',
      options: ['stainless_canteen', 'bento_lacquer', 'pastel_school']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.58,
      step: 0.03
    },
    mealStyle: {
      type: 'select',
      group: 'structure',
      default: 'full_meal',
      options: ['full_meal', 'light_snack', 'empty_tray']
    },
    hasDrinkAndCutlery: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cafeteria Combo Tray',
      values: { colorway: 'stainless_canteen', accentColor: '', trayWidth: 0.48, mealStyle: 'full_meal', hasDrinkAndCutlery: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Prep Tray',
      values: { colorway: 'stainless_canteen', accentColor: '', trayWidth: 0.40, mealStyle: 'empty_tray', hasDrinkAndCutlery: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deluxe Bento Feast',
      values: { colorway: 'bento_lacquer', accentColor: '', trayWidth: 0.58, mealStyle: 'full_meal', hasDrinkAndCutlery: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Shift Warm Tray',
      values: { colorway: 'pastel_school', accentColor: '#FF9E2C', trayWidth: 0.50, mealStyle: 'full_meal', hasDrinkAndCutlery: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Light Snack Bento',
      values: { colorway: 'bento_lacquer', accentColor: '#3FB950', trayWidth: 0.44, mealStyle: 'light_snack', hasDrinkAndCutlery: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cafeteria_milk_carton',
    'bento_chopsticks_set',
    'stainless_soup_bowl',
    'cafeteria_dining_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['stainless_canteen', 'bento_lacquer', 'pastel_school'], 'stainless_canteen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.40, 0.58, 0.48);
  const mealStyle = pick(options.mealStyle, ['full_meal', 'light_snack', 'empty_tray'], 'full_meal');
  const hasDrinkAndCutlery = options.hasDrinkAndCutlery !== undefined ? Boolean(options.hasDrinkAndCutlery) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, mealStyle, hasDrinkAndCutlery, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    stainless_canteen: {
      tray: '#B8C4D0', trayRough: 0.28, trayMetal: 0.56, trayHdrMetal: 0.88,
      bumper: '#3E4652', napkin: '#FFF6E5', drink: '#FF9E2C', led: '#00E5FF', badgeBg: '#2E333B'
    },
    bento_lacquer: {
      tray: '#2A252A', trayRough: 0.30, trayMetal: 0.08, trayHdrMetal: 0.14,
      bumper: '#C93B4B', napkin: '#F4E8D4', drink: '#56A846', led: '#FF9E2C', badgeBg: '#7A232D'
    },
    pastel_school: {
      tray: '#7EB8DA', trayRough: 0.36, trayMetal: 0.04, trayHdrMetal: 0.08,
      bumper: '#FFF6E5', napkin: '#FFD166', drink: '#FF6B6B', led: '#FF9E2C', badgeBg: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.stainless_canteen;
  const drinkHex = resolveHex(accentColor, pal.drink);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const trayW = trayWidth * S;
  const trayD = trayWidth * 0.72 * S;
  const trayH = 0.042 * S;
  const footH = 0.008 * S;
  const wallThick = 0.018 * S;
  const recessDepth = 0.028 * S;
  const floorY = footH + trayH - recessDepth;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const divThick = 0.012 * S;
  const divH = recessDepth - 0.005 * S;
  const divZ = -innerD * 0.04;
  const rearDivX1 = -innerW * 0.16;
  const rearDivX2 = innerW * 0.18;
  const frontDivX = innerW * 0.16;

  const rearMinZ = -innerD * 0.5;
  const rearMaxZ = divZ - divThick * 0.5;
  const frontMinZ = divZ + divThick * 0.5;
  const frontMaxZ = innerD * 0.5;
  const rearCenterZ = (rearMinZ + rearMaxZ) * 0.5;
  const frontCenterZ = (frontMinZ + frontMaxZ) * 0.5;
  const rearWellD = rearMaxZ - rearMinZ;
  const frontWellD = frontMaxZ - frontMinZ;

  const wellRLX = (-innerW * 0.5 + (rearDivX1 - divThick * 0.5)) * 0.5;
  const wellRLW = (rearDivX1 - divThick * 0.5) - (-innerW * 0.5);
  const wellRCX = ((rearDivX1 + divThick * 0.5) + (rearDivX2 - divThick * 0.5)) * 0.5;
  const wellRCW = (rearDivX2 - divThick * 0.5) - (rearDivX1 + divThick * 0.5);
  const cupX = ((rearDivX2 + divThick * 0.5) + innerW * 0.5) * 0.5;
  const cupWellW = innerW * 0.5 - (rearDivX2 + divThick * 0.5);
  const cupZ = rearCenterZ;

  const wellFLX = (-innerW * 0.5 + (frontDivX - divThick * 0.5)) * 0.5;
  const wellFLW = (frontDivX - divThick * 0.5) - (-innerW * 0.5);
  const wellFRX = ((frontDivX + divThick * 0.5) + innerW * 0.5) * 0.5;
  const wellFRW = innerW * 0.5 - (frontDivX + divThick * 0.5);

  const rCupMax = Math.min(cupWellW, rearWellD) * 0.38;
  const rCupBot = rCupMax * 0.80;
  const rCupTop = rCupMax * 1.00;
  const cupH = 0.108 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth, floorY,
    innerW, innerD, divThick, divH, divZ, rearDivX1, rearDivX2, frontDivX,
    rearMinZ, rearMaxZ, frontMinZ, frontMaxZ, rearCenterZ, frontCenterZ,
    rearWellD, frontWellD, wellRLX, wellRLW, wellRCX, wellRCW,
    cupX, cupWellW, cupZ, wellFLX, wellFLW, wellFRX, wellFRW,
    rCupMax, rCupBot, rCupTop, cupH
  });

  const matTray = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.tray,
    roughness: pal.trayRough,
    metalness: pal.trayMetal,
    hdrMetalness: pal.trayHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matBumper = makeMat('mat_tray_bumper', 'secondary_trim', {
    color: pal.bumper,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCutlery = makeMat('mat_cutlery_steel', 'metal_hardware', {
    color: '#CBD5E1',
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRice = makeMat('mat_food_rice', 'organic_skin', {
    color: '#FFF9EE',
    roughness: 0.84,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matEntree = makeMat('mat_food_entree', 'organic_skin', {
    color: '#C97B36',
    roughness: 0.64,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_food_glaze', 'organic_skin', {
    color: '#6E2E14',
    roughness: 0.14,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matGreens = makeMat('mat_food_greens', 'organic_skin', {
    color: '#46993D',
    roughness: 0.72,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matTomato = makeMat('mat_food_tomato', 'organic_skin', {
    color: '#E63946',
    roughness: 0.16,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matFruit = makeMat('mat_food_fruit', 'organic_skin', {
    color: '#FFA726',
    roughness: 0.26,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matRoll = makeMat('mat_food_roll', 'organic_skin', {
    color: '#D89E52',
    roughness: 0.76,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matNapkin = makeMat('mat_napkin_cloth', 'cloth_accent', {
    color: pal.napkin,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cup_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matDrink = makeMat('mat_drink_liquid', 'organic_skin', {
    color: drinkHex,
    roughness: 0.12,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matStraw = makeMat('mat_drink_straw', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.36,
    metalness: 0.02
  });
  const matStatusLed = makeMat('mat_tray_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.stainless_canteen;
    const dHex = rHex(applied.accentColor, p.drink);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.tray);
      setBasePbr(matByName.mat_tray_body, { roughness: p.trayRough, metalness: p.trayMetal, hdrMetalness: p.trayHdrMetal });
    }
    if (matByName.mat_tray_bumper) matByName.mat_tray_bumper.color.set(p.bumper);
    if (matByName.mat_napkin_cloth) matByName.mat_napkin_cloth.color.set(p.napkin);
    if (matByName.mat_drink_liquid) matByName.mat_drink_liquid.color.set(dHex);
    if (matByName.mat_tray_status_led) {
      matByName.mat_tray_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_tray_status_led, lHex, 0.16);
      setNightEmissive(matByName.mat_tray_status_led, lHex, 1.45);
    }
  });

  // 1. Primary Recessed Tray Shell
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_body', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Bottom non-slip feet & corner silicone bumpers
  const footGeo = makeRoundedBox(0.044 * S, L.footH + 0.004 * S, 0.044 * S, 0.004 * S, 1, 2.4);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.trayH * 0.72, 0.026 * S, 0.006 * S, 1, 2.4));
  let cornerIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${cornerIdx}`, footGeo, matBumper);
      foot.position.set(sx * (L.trayW * 0.5 - 0.048 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.trayD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`tray_corner_bumper_${cornerIdx}`, bumperGeo, matBumper);
      bumper.position.set(sx * (L.trayW * 0.5 - 0.004 * S), L.footH + L.trayH * 0.50, sz * (L.trayD * 0.5 - 0.004 * S));
      animGroup.add(bumper);
      cornerIdx++;
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Side ergonomic carry handles (+X / -X) & rear grip ribs (-Z for back_34 polish)
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.015 * S, L.trayD * 0.36, 0.005 * S, 2, 2.3));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const hMesh = markNamedPart(makeMesh(`tray_handle_${side}`, handleGeo, matBumper));
    hMesh.position.set(sx * (L.trayW * 0.5 + 0.006 * S), L.footH + L.trayH - 0.011 * S, 0);
    animGroup.add(hMesh);
  }
  handleGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.trayW * 0.24, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [ri, rx] of [[1, -L.trayW * 0.22], [2, L.trayW * 0.22]]) {
    const rib = makeMesh(`tray_rear_grip_rib_${ri}`, rearRibGeo, matBumper);
    rib.position.set(rx, L.footH + L.trayH * 0.52, -L.trayD * 0.5 - 0.002 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // 2. Internal Compartment Dividers (stepped below outer rim & crossing joints to avoid coplanar Z-fighting)
  const mainDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.006 * S, L.divH, L.divThick, 0.004 * S, 1, 2.3));
  const mainDiv = markNamedPart(makeMesh('tray_div_main_x', mainDivGeo, matTray));
  mainDiv.position.set(0, L.floorY + L.divH * 0.5 - 0.002 * S, L.divZ);
  animGroup.add(mainDiv);
  mainDivGeo.dispose();

  const rearDivLen = L.rearWellD + 0.004 * S;
  const rearDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divThick, L.divH - 0.002 * S, rearDivLen, 0.004 * S, 1, 2.3));
  for (const [di, dx] of [[1, L.rearDivX1], [2, L.rearDivX2]]) {
    const rDiv = makeMesh(`tray_div_rear_${di}`, rearDivGeo, matTray);
    rDiv.position.set(dx, L.floorY + (L.divH - 0.002 * S) * 0.5 - 0.002 * S, L.rearCenterZ);
    animGroup.add(rDiv);
  }
  rearDivGeo.dispose();

  const frontDivLen = L.frontWellD + 0.004 * S;
  const frontDivGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.divThick, L.divH - 0.002 * S, frontDivLen, 0.004 * S, 1, 2.3));
  const frontDiv = makeMesh('tray_div_front_1', frontDivGeo, matTray);
  frontDiv.position.set(L.frontDivX, L.floorY + (L.divH - 0.002 * S) * 0.5 - 0.002 * S, L.frontCenterZ);
  animGroup.add(frontDiv);
  frontDivGeo.dispose();

  // Coaster ring in rear-right cup well
  const coasterGeo = makeLatheProfile([
    [0, 0], [L.rCupMax * 1.12, 0], [L.rCupMax * 1.12, 0.004 * S],
    [L.rCupMax * 0.94, 0.004 * S], [L.rCupMax * 0.94, 0.002 * S], [0, 0.002 * S]
  ], 18);
  const coasterMesh = markNamedPart(makeMesh('tray_cup_coaster', coasterGeo, matBumper));
  coasterMesh.position.set(L.cupX, L.floorY - 0.001 * S, L.cupZ);
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  // Front thermal status bezel + localized nightMode LED
  const ledBezelGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const ledBezel = makeMesh('tray_status_bezel', ledBezelGeo, matBumper);
  ledBezel.position.set(L.trayW * 0.30, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = makeRoundedBox(0.020 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledMesh = markNamedPart(makeMesh('tray_status_led', ledGeo, matStatusLed, false));
  ledMesh.position.set(L.trayW * 0.30, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.006 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front cafeteria brand plaque decal
  const matPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CANTEEN #04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.12 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matPlaque, [0.115 * S, 0.024 * S], {
    face: '+z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Meal Portions (controlled by mealStyle structure knob)
  if (mealStyle === 'full_meal' || mealStyle === 'light_snack') {
    // Front-Left Main Well: Steamed rice dome + crispy glazed cutlet slices (full_meal) or club sandwich halves (light_snack)
    if (mealStyle === 'full_meal') {
      const rRice = Math.min(L.wellFLW * 0.24, L.frontWellD * 0.38);
      const riceGeo = makeSmoothBlob(rRice, {
        wSeg: 14, hSeg: 10, amp: 0.06, freq: 4.5, scaleX: 1.08, scaleY: 0.62, scaleZ: 0.96, seed: 11
      });
      const riceMesh = markNamedPart(makeMesh('food_rice_mound', riceGeo, matRice));
      riceMesh.position.set(L.wellFLX - L.wellFLW * 0.22, L.floorY + rRice * 0.36, L.frontCenterZ);
      animGroup.add(riceMesh);
      riceGeo.dispose();

      // Herb garnish sprig on top of rice
      const herbGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.2, scaleX: 1.4, scaleY: 0.4, scaleZ: 1.1, seed: 3 });
      const herb = makeMesh('food_rice_garnish', herbGeo, matGreens);
      herb.position.set(L.wellFLX - L.wellFLW * 0.22, L.floorY + rRice * 0.68, L.frontCenterZ);
      herb.rotation.y = 0.4;
      animGroup.add(herb);
      herbGeo.dispose();

      // Sliced golden katsu/cutlet strips with glossy glaze
      const sliceW = Math.min(L.wellFLW * 0.38, 0.095 * S);
      const sliceH = 0.022 * S;
      const sliceD = 0.024 * S;
      const sliceGeo = makeRoundedBox(sliceW, sliceH, sliceD, 0.007 * S, 2, 2.3);
      const glazeGeo = makeRoundedBox(sliceW * 0.84, 0.005 * S, sliceD * 0.46, 0.002 * S, 1, 2.2);
      for (let i = 0; i < 3; i++) {
        const zOff = (i - 1) * (sliceD + 0.005 * S);
        const tilt = (rand() - 0.5) * 0.08;
        const sl = makeMesh(`food_cutlet_slice_${i + 1}`, sliceGeo, matEntree);
        sl.position.set(L.wellFLX + L.wellFLW * 0.19, L.floorY + sliceH * 0.48, L.frontCenterZ + zOff);
        sl.rotation.set(0.08, tilt, -0.05);
        animGroup.add(sl);

        const gl = makeMesh(`food_cutlet_glaze_${i + 1}`, glazeGeo, matGlaze);
        gl.position.set(L.wellFLX + L.wellFLW * 0.19, L.floorY + sliceH * 0.94, L.frontCenterZ + zOff);
        gl.rotation.set(0.08, tilt, -0.05);
        animGroup.add(gl);
      }
      sliceGeo.dispose();
      glazeGeo.dispose();
    } else {
      // Light snack: Twin toasted triangular sandwiches
      const swLen = Math.min(L.wellFLW * 0.36, L.frontWellD * 0.62);
      const triPts = [[-swLen * 0.5, -swLen * 0.36], [swLen * 0.5, -swLen * 0.36], [-swLen * 0.5, swLen * 0.44]];
      const breadGeo = makeBeveledExtrude(triPts, 0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 });
      const fillingGeo = makeBeveledExtrude(triPts, 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
      for (const [si, sx, ry] of [[1, -L.wellFLW * 0.18, 0.12], [2, L.wellFLW * 0.18, Math.PI + 0.18]]) {
        const botB = makeMesh(`food_sandwich_bot_${si}`, breadGeo, matRoll);
        botB.position.set(L.wellFLX + sx, L.floorY + 0.008 * S, L.frontCenterZ);
        botB.rotation.y = ry;
        animGroup.add(botB);

        const fill = makeMesh(`food_sandwich_fill_${si}`, fillingGeo, matGreens);
        fill.position.set(L.wellFLX + sx, L.floorY + 0.019 * S, L.frontCenterZ);
        fill.rotation.y = ry;
        animGroup.add(fill);

        const topB = makeMesh(`food_sandwich_top_${si}`, breadGeo, matRoll);
        topB.position.set(L.wellFLX + sx, L.floorY + 0.030 * S, L.frontCenterZ);
        topB.rotation.y = ry;
        animGroup.add(topB);
      }
      breadGeo.dispose();
      fillingGeo.dispose();
    }

    // Rear-Left Well: Fresh steamed broccoli florets & glossy cherry tomatoes
    const rFloret = Math.min(L.wellRLW, L.rearWellD) * 0.18;
    const floretGeo = makeSmoothBlob(rFloret, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 5.0, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 21 });
    for (const [fi, fx, fz] of [
      [1, -0.22, -0.16], [2, 0.18, -0.14], [3, -0.06, 0.18]
    ]) {
      const fl = makeMesh(`food_greens_floret_${fi}`, floretGeo, matGreens);
      fl.position.set(L.wellRLX + fx * L.wellRLW, L.floorY + rFloret * 0.72, L.rearCenterZ + fz * L.rearWellD);
      fl.rotation.set((rand() - 0.5) * 0.12, fi * 1.1, (rand() - 0.5) * 0.12);
      animGroup.add(fl);
    }
    floretGeo.dispose();

    const rTomato = 0.012 * S;
    const tomatoGeo = new THREE.SphereGeometry(rTomato, 10, 8);
    for (const [ti, tx, tz] of [[1, 0.22, 0.18], [2, -0.24, 0.16]]) {
      const tom = makeMesh(`food_cherry_tomato_${ti}`, tomatoGeo, matTomato);
      tom.position.set(L.wellRLX + tx * L.wellRLW, L.floorY + rTomato * 0.90, L.rearCenterZ + tz * L.rearWellD);
      animGroup.add(tom);
    }
    tomatoGeo.dispose();

    // Rear-Center Well: Golden dinner roll (full_meal) + citrus wedges
    if (mealStyle === 'full_meal') {
      const rRoll = Math.min(L.wellRCW, L.rearWellD) * 0.28;
      const rollGeo = makeSmoothBlob(rRoll, { wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.8, scaleX: 1.12, scaleY: 0.72, scaleZ: 0.96, seed: 5 });
      const rollMesh = markNamedPart(makeMesh('food_dinner_roll', rollGeo, matRoll));
      rollMesh.position.set(L.wellRCX - L.wellRCW * 0.06, L.floorY + rRoll * 0.55, L.rearCenterZ - L.rearWellD * 0.08);
      rollMesh.rotation.y = 0.22;
      animGroup.add(rollMesh);
      rollGeo.dispose();
    }

    const wedgeLen = Math.min(L.wellRCW * 0.34, 0.042 * S);
    const wedgeGeo = makeRoundedBox(wedgeLen, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.2);
    for (const [wi, wx, wz, ry] of [
      [1, 0.14, 0.24, 0.28],
      [2, -0.14, 0.22, -0.35]
    ]) {
      const wMesh = makeMesh(`food_citrus_wedge_${wi}`, wedgeGeo, matFruit);
      wMesh.position.set(L.wellRCX + wx * L.wellRCW, L.floorY + 0.007 * S, L.rearCenterZ + wz * L.rearWellD);
      wMesh.rotation.y = ry;
      animGroup.add(wMesh);
    }
    wedgeGeo.dispose();
  }

  // 4. Drink Tumbler + Folded Napkin + Fork & Spoon (controlled by hasDrinkAndCutlery structure knob)
  if (hasDrinkAndCutlery) {
    // Translucent tumbler outer glass + opaque glossy inner liquid (glTF 2.0 zero-flicker parity)
    const cupBaseY = L.floorY + 0.002 * S;
    const glassGeo = makeLatheProfile([
      [0, 0], [L.rCupBot, 0], [L.rCupTop, L.cupH],
      [L.rCupTop * 0.91, L.cupH], [L.rCupBot * 0.89, 0.010 * S], [0, 0.010 * S]
    ], 18);
    const cupGlass = markNamedPart(makeMesh('drink_tumbler_glass', glassGeo, matGlass, false));
    cupGlass.position.set(L.cupX, cupBaseY, L.cupZ);
    animGroup.add(cupGlass);
    glassGeo.dispose();

    const liqBotY = 0.014 * S;
    const liqTopY = L.cupH * 0.78;
    const rLiqBot = L.rCupBot * 0.85;
    const rLiqTop = (L.rCupBot + (L.rCupTop - L.rCupBot) * 0.78) * 0.86;
    const liqGeo = makeLatheProfile([
      [0, liqBotY], [rLiqBot, liqBotY], [rLiqTop, liqTopY], [0, liqTopY]
    ], 16);
    const cupLiquid = markNamedPart(makeMesh('drink_tumbler_liquid', liqGeo, matDrink, false));
    cupLiquid.position.set(L.cupX, cupBaseY, L.cupZ);
    animGroup.add(cupLiquid);
    liqGeo.dispose();

    // Angled drinking straw inside tumbler
    const rStraw = 0.0042 * S;
    const strawGeo = makeTaperedTube([
      [-L.rCupBot * 0.35, 0.018 * S, 0.004 * S],
      [L.rCupTop * 0.28, L.cupH + 0.022 * S, -0.004 * S],
      [L.rCupTop * 0.56, L.cupH + 0.036 * S, -0.006 * S]
    ], rStraw, 10, 8);
    const strawMesh = makeMesh('drink_straw', strawGeo, matStraw);
    strawMesh.position.set(L.cupX, cupBaseY, L.cupZ);
    animGroup.add(strawMesh);
    strawGeo.dispose();

    // Front-Right Well: Folded cloth napkin + stainless fork & spoon (strictly inside well bounds)
    const napW = L.wellFRW * 0.78;
    const napD = L.frontWellD * 0.80;
    const napH = 0.009 * S;
    const napGeo = makeRoundedBox(napW, napH, napD, 0.003 * S, 1, 2.3);
    const napkin = markNamedPart(makeMesh('tray_cloth_napkin', napGeo, matNapkin));
    napkin.position.set(L.wellFRX, L.floorY + napH * 0.5, L.frontCenterZ);
    animGroup.add(napkin);
    napGeo.dispose();

    const utLen = Math.min(napD * 0.84, 0.118 * S);
    const utY = L.floorY + napH + 0.004 * S;

    // Spoon (left of napkin center)
    const spoonX = L.wellFRX - napW * 0.22;
    const spoonHandleGeo = makeRoundedBox(0.008 * S, 0.004 * S, utLen * 0.66, 0.002 * S, 1, 2.3);
    const spoonHandle = markNamedPart(makeMesh('cutlery_spoon_handle', spoonHandleGeo, matCutlery));
    spoonHandle.position.set(spoonX, utY, L.frontCenterZ + utLen * 0.16);
    animGroup.add(spoonHandle);
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.86, scaleY: 0.34, scaleZ: 1.38, seed: 2 });
    const spoonBowl = makeMesh('cutlery_spoon_bowl', spoonBowlGeo, matCutlery);
    spoonBowl.position.set(spoonX, utY + 0.001 * S, L.frontCenterZ - utLen * 0.26);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    // Fork (right of napkin center)
    const forkX = L.wellFRX + napW * 0.22;
    const forkHandleGeo = makeRoundedBox(0.008 * S, 0.004 * S, utLen * 0.64, 0.002 * S, 1, 2.3);
    const forkHandle = markNamedPart(makeMesh('cutlery_fork_handle', forkHandleGeo, matCutlery));
    forkHandle.position.set(forkX, utY, L.frontCenterZ + utLen * 0.16);
    animGroup.add(forkHandle);
    forkHandleGeo.dispose();

    const forkHeadGeo = makeRoundedBox(0.017 * S, 0.004 * S, 0.012 * S, 0.002 * S, 1, 2.3);
    const forkHead = makeMesh('cutlery_fork_head', forkHeadGeo, matCutlery);
    forkHead.position.set(forkX, utY, L.frontCenterZ - utLen * 0.17);
    animGroup.add(forkHead);
    forkHeadGeo.dispose();

    const tineGeo = makeRoundedBox(0.0026 * S, 0.0034 * S, 0.020 * S, 0.001 * S, 1, 2.2);
    for (let t = 0; t < 3; t++) {
      const tine = makeMesh(`cutlery_fork_tine_${t + 1}`, tineGeo, matCutlery);
      tine.position.set(forkX + (t - 1) * 0.0058 * S, utY, L.frontCenterZ - utLen * 0.17 - 0.013 * S);
      animGroup.add(tine);
    }
    tineGeo.dispose();
  }

  // 5. Sockets & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('cup_slot', animGroup, [L.cupX, L.floorY + 0.004 * S, L.cupZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_food_tray_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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