// Asset: cozy_ceramic_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Cozy glazed stoneware mug with ergonomic handle, embossed medallion decal, optional foam topping, and saucer set.
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'cozy_ceramic_mug',
  name: 'Cozy Ceramic Mug',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_beverage', 'customizable_colorway'],
  sceneTags: ['mug', 'coffee', 'cocoa', 'food', 'beverage', 'ceramic', 'cozy', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for equipping or picking up the mug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_latte',
      options: ['cream_latte', 'berry_cocoa', 'matcha_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    hasSaucerAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFoamTopping: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Latte Mug',
      values: { colorway: 'cream_latte', accentColor: '', mugHeight: 0.30, hasSaucerAndSpoon: true, hasFoamTopping: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Matcha Cup',
      values: { colorway: 'matcha_ceramic', accentColor: '', mugHeight: 0.24, hasSaucerAndSpoon: false, hasFoamTopping: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Berry Cocoa',
      values: { colorway: 'berry_cocoa', accentColor: '', mugHeight: 0.38, hasSaucerAndSpoon: true, hasFoamTopping: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearthglow Cocoa',
      values: { colorway: 'berry_cocoa', accentColor: '#FF9E2C', mugHeight: 0.32, hasSaucerAndSpoon: true, hasFoamTopping: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Matcha Tea Service',
      values: { colorway: 'matcha_ceramic', accentColor: '#FFB74D', mugHeight: 0.28, hasSaucerAndSpoon: true, hasFoamTopping: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'frosted_glazed_donut',
    'artisan_ceramic_teapot',
    'warm_butter_croissant',
    'wooden_cafe_serving_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_latte', 'berry_cocoa', 'matcha_ceramic'], 'cream_latte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.24, 0.38, 0.30);
  const hasSaucerAndSpoon = options.hasSaucerAndSpoon !== undefined ? Boolean(options.hasSaucerAndSpoon) : true;
  const hasFoamTopping = options.hasFoamTopping !== undefined ? Boolean(options.hasFoamTopping) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasSaucerAndSpoon, hasFoamTopping, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    cream_latte: {
      ceramic: '#FFF4E2',
      clay: '#C99B72',
      band: '#E6B98A',
      trim: '#D4A24C',
      drink: '#5B341E',
      foam: '#FFF9F0',
      ember: '#FF9E2C'
    },
    berry_cocoa: {
      ceramic: '#C93B4B',
      clay: '#B88766',
      band: '#F4C6A8',
      trim: '#E2B454',
      drink: '#3F2117',
      foam: '#FFEAF0',
      ember: '#FF9E2C'
    },
    matcha_ceramic: {
      ceramic: '#5E8C61',
      clay: '#B59B7C',
      band: '#DCE8D2',
      trim: '#C9A25B',
      drink: '#4B7A3F',
      foam: '#F6FAEC',
      ember: '#FFB74D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_latte;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const mugBaseY = hasSaucerAndSpoon ? 0.020 * S : 0;
  const bodyH = mugHeight * S;
  const rFoot = 0.106 * S;
  const rBelly = 0.138 * S;
  const rRim = 0.128 * S;
  const wallThick = 0.018 * S;
  const rInner = rRim - wallThick;
  const liquidY = mugBaseY + bodyH * 0.84;
  const rSaucer = 0.215 * S;
  const rSaucerWell = 0.118 * S;
  const L = strictLayout({
    S, mugBaseY, bodyH, rFoot, rBelly, rRim, wallThick, rInner, liquidY, rSaucer, rSaucerWell,
    hasSaucerAndSpoon, hasFoamTopping
  });

  const matCeramic = makeMat('mat_mug_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: 0.28,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matBand = makeMat('mat_mug_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.36,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matClay = makeMat('mat_mug_clay', 'stone_mineral', {
    color: pal.clay,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_mug_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDrink = makeMat('mat_mug_drink', 'organic_skin', {
    color: pal.drink,
    roughness: 0.14,
    metalness: 0.06,
    aoMode: 'warm'
  });
  const matFoam = makeMat('mat_mug_foam', 'organic_skin', {
    color: pal.foam,
    roughness: 0.72,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matCinnamon = makeMat('mat_mug_cinnamon', 'wood_natural', {
    color: '#8C4E27',
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matBiscuit = makeMat('mat_mug_biscuit', 'organic_skin', {
    color: '#D69A56',
    roughness: 0.80,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matChoc = makeMat('mat_mug_choc', 'organic_skin', {
    color: '#3B2316',
    roughness: 0.34,
    metalness: 0.04
  });
  const matEmber = makeMat('mat_mug_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_latte;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_mug_ceramic) matByName.mat_mug_ceramic.color.set(p.ceramic);
    if (matByName.mat_mug_band) matByName.mat_mug_band.color.set(p.band);
    if (matByName.mat_mug_clay) matByName.mat_mug_clay.color.set(p.clay);
    if (matByName.mat_mug_trim) matByName.mat_mug_trim.color.set(p.trim);
    if (matByName.mat_mug_drink) matByName.mat_mug_drink.color.set(p.drink);
    if (matByName.mat_mug_foam) matByName.mat_mug_foam.color.set(p.foam);
    if (matByName.mat_mug_ember) {
      matByName.mat_mug_ember.color.set(eHex);
      setDayEmissive(matByName.mat_mug_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_mug_ember, eHex, 1.35);
    }
  });

  const evalMugOuterR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    const swell = Math.sin(t * Math.PI * 0.92);
    return L.rFoot + (L.rBelly - L.rFoot) * swell + (L.rRim - L.rFoot) * t * 0.65 - (L.rBelly - L.rRim) * Math.pow(t, 2.2) * 0.35;
  };

  // 1. Stoneware unglazed foot base
  const footGeo = makeLatheProfile([
    [0, L.mugBaseY],
    [L.rFoot * 0.94, L.mugBaseY],
    [L.rFoot, L.mugBaseY + 0.012 * S],
    [L.rFoot * 1.04, L.mugBaseY + 0.048 * S],
    [0, L.mugBaseY + 0.048 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('mug_stoneware_foot', footGeo, matClay)));
  footGeo.dispose();

  // 2. Glazed double-walled ceramic mug body (watertight hollow cavity)
  const mugProfile = [
    [0, L.mugBaseY + 0.040 * S],
    [L.rFoot * 1.08, L.mugBaseY + 0.042 * S],
    [L.rBelly * 0.94, L.mugBaseY + L.bodyH * 0.24],
    [L.rBelly, L.mugBaseY + L.bodyH * 0.48],
    [L.rBelly * 0.97, L.mugBaseY + L.bodyH * 0.74],
    [L.rRim, L.mugBaseY + L.bodyH * 0.95],
    [L.rRim - 0.004 * S, L.mugBaseY + L.bodyH],
    [L.rInner + 0.004 * S, L.mugBaseY + L.bodyH],
    [L.rInner, L.mugBaseY + L.bodyH * 0.94],
    [L.rInner * 0.98, L.mugBaseY + L.bodyH * 0.50],
    [L.rFoot * 0.82, L.mugBaseY + 0.056 * S],
    [0, L.mugBaseY + 0.052 * S]
  ];
  const bodyGeo = makeLatheProfile(mugProfile, 28);
  const bodyMesh = markNamedPart(makeMesh('mug_body_ceramic', bodyGeo, matCeramic));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Brushed brass lip rim accent
  const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rInner + 0.003 * S, L.mugBaseY + L.bodyH - 0.002 * S],
    [L.rRim + 0.003 * S, L.mugBaseY + L.bodyH - 0.006 * S],
    [L.rRim + 0.002 * S, L.mugBaseY + L.bodyH + 0.005 * S],
    [L.rInner + 0.001 * S, L.mugBaseY + L.bodyH + 0.005 * S]
  ], 26));
  animGroup.add(markNamedPart(makeMesh('mug_rim_trim', rimGeo, matTrim)));
  rimGeo.dispose();

  // 4. Decorative embossed belly band (360-degree back-3/4 visual detail)
  const bandGeo = makeLatheProfile([
    [L.rBelly * 0.93, L.mugBaseY + L.bodyH * 0.19],
    [L.rBelly * 0.985, L.mugBaseY + L.bodyH * 0.21],
    [L.rBelly * 1.015, L.mugBaseY + L.bodyH * 0.29],
    [L.rBelly * 0.98, L.mugBaseY + L.bodyH * 0.31]
  ], 26);
  animGroup.add(makeMesh('mug_belly_band', bandGeo, matBand));
  bandGeo.dispose();

  // 5. Ergonomic C-handle (+X side) with boss collars, thumb rest, and brass rivets
  const handlePts = [
    [L.rBelly * 0.84, L.mugBaseY + L.bodyH * 0.77, 0],
    [L.rBelly + 0.042 * S, L.mugBaseY + L.bodyH * 0.79, 0],
    [L.rBelly + 0.088 * S, L.mugBaseY + L.bodyH * 0.64, 0],
    [L.rBelly + 0.084 * S, L.mugBaseY + L.bodyH * 0.42, 0],
    [L.rBelly + 0.044 * S, L.mugBaseY + L.bodyH * 0.25, 0],
    [L.rBelly * 0.82, L.mugBaseY + L.bodyH * 0.24, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.019 * S, 0.020 * S, 0.018 * S, 0.017 * S, 0.016 * S], 18, 10, {
    profile: 'strap', aspect: 0.78, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('mug_handle_arc', handleGeo, matCeramic)));
  handleGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, 0.040 * S, 0.010 * S, 2, 2.3));
  const bossTop = makeMesh('mug_handle_collar_top', bossGeo, matBand);
  bossTop.position.set(L.rBelly * 0.95, L.mugBaseY + L.bodyH * 0.77, 0);
  animGroup.add(bossTop);
  const bossBot = makeMesh('mug_handle_collar_bot', bossGeo, matBand);
  bossBot.position.set(L.rBelly * 0.94, L.mugBaseY + L.bodyH * 0.24, 0);
  animGroup.add(bossBot);
  bossGeo.dispose();

  const thumbGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.030 * S, 0.007 * S, 2, 2.3);
  const thumbRest = makeMesh('mug_handle_thumb_rest', thumbGeo, matTrim);
  thumbRest.position.set(L.rBelly + 0.048 * S, L.mugBaseY + L.bodyH * 0.815, 0);
  thumbRest.rotation.z = -0.22;
  animGroup.add(thumbRest);
  thumbGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [rName, ry] of [['mug_handle_rivet_top', 0.77], ['mug_handle_rivet_bot', 0.24]]) {
    const rv = makeMesh(rName, rivetGeo, matTrim);
    rv.position.set(L.rBelly * 0.99, L.mugBaseY + L.bodyH * ry, 0.016 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 6. Front ceramic medallion (+Z) with 256px circular cafe crest decal & hearth charm
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.052 * S, 0.012 * S],
    [0.046 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 20));
  const medMesh = markNamedPart(makeMesh('mug_front_medallion', medGeo, matBand));
  medMesh.rotation.x = Math.PI * 0.5;
  medMesh.position.set(0, L.mugBaseY + L.bodyH * 0.54, L.rBelly - 0.008 * S);
  animGroup.add(medMesh);
  medGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mug_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.fillStyle = '#3A2418';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized coffee bean emblem
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 16, 26, 36, 0.35, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A2418';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 10, cy - 42);
    ctx2d.quadraticCurveTo(cx + 6, cy - 16, cx + 10, cy + 10);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF4E2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROAST', cx, cy + 44, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.15 });

  mountSurfaceDecal('mug_front_decal', medMesh, matCrestDecal, [0.080 * S, 0.080 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('mug_hearth_charm', gemGeo, matEmber, false));
  gemMesh.position.set(0, L.mugBaseY + L.bodyH * 0.37, L.rBelly + 0.008 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // 7. Back-3/4 potter's seal stamp (-Z lower heel)
  const stampGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.024 * S, 0.010 * S], [0, 0.010 * S]
  ], 14);
  const stampMesh = makeMesh('mug_back_potter_stamp', stampGeo, matClay);
  stampMesh.rotation.x = -Math.PI * 0.5;
  stampMesh.position.set(0, L.mugBaseY + L.bodyH * 0.14, -(L.rFoot * 1.05));
  animGroup.add(stampMesh);
  stampGeo.dispose();

  // 8. Opaque glossy hot beverage surface & latte-art crema swirl (top-down detail)
  const drinkGeo = makeLatheProfile([
    [0, L.liquidY - 0.022 * S],
    [L.rInner * 0.97, L.liquidY - 0.022 * S],
    [L.rInner * 0.99, L.liquidY + 0.004 * S],
    [L.rInner * 0.88, L.liquidY],
    [0, L.liquidY - 0.002 * S]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('mug_beverage_surface', drinkGeo, matDrink)));
  drinkGeo.dispose();

  const cremaGeo = makeLatheProfile([
    [L.rInner * 0.54, L.liquidY + 0.002 * S],
    [L.rInner * 0.72, L.liquidY + 0.004 * S],
    [L.rInner * 0.68, L.liquidY + 0.006 * S],
    [L.rInner * 0.52, L.liquidY + 0.004 * S]
  ], 20);
  animGroup.add(makeMesh('mug_latte_crema_ring', cremaGeo, matFoam));
  cremaGeo.dispose();

  const heartGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.95, scaleY: 0.20, scaleZ: 1.25, seed: 3 });
  for (const [hIdx, hx, rotY] of [[1, -0.016, 0.42], [2, 0.016, -0.42]]) {
    const lobe = makeMesh(`mug_latte_heart_${hIdx}`, heartGeo, matFoam);
    lobe.position.set(hx * S, L.liquidY + 0.003 * S, 0.004 * S);
    lobe.rotation.y = rotY;
    animGroup.add(lobe);
  }
  heartGeo.dispose();

  // 9. Optional Whipped Foam Topping, Marshmallows & Cinnamon Stick
  if (L.hasFoamTopping) {
    const mainFoamGeo = makeSmoothBlob(L.rInner * 0.62, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.02, seed: 11
    });
    const mainFoam = markNamedPart(makeMesh('mug_foam_mound', mainFoamGeo, matFoam));
    mainFoam.position.set(0, L.liquidY + 0.024 * S, 0);
    animGroup.add(mainFoam);
    mainFoamGeo.dispose();

    const puffGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 3.0, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 19 });
    for (const [pi, px, py, pz, ps] of [
      [1, -0.044, 0.018, 0.036, 1.05],
      [2, 0.046, 0.020, 0.028, 0.95],
      [3, 0.006, 0.022, -0.046, 1.0]
    ]) {
      const puff = makeMesh(`mug_foam_puff_${pi}`, puffGeo, matFoam);
      puff.position.set(px * S, L.liquidY + py * S, pz * S);
      puff.scale.setScalar(ps);
      puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const mallowGeo = makeRoundedBox(0.036 * S, 0.030 * S, 0.036 * S, 0.011 * S, 2, 2.25);
    for (const [mi, mx, my, mz] of [
      [1, 0.032, 0.050, 0.024],
      [2, -0.028, 0.046, 0.034],
      [3, -0.006, 0.056, -0.024]
    ]) {
      const mallow = makeMesh(`mug_marshmallow_${mi}`, mallowGeo, matFoam);
      mallow.position.set(mx * S, L.liquidY + my * S, mz * S);
      mallow.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
      animGroup.add(mallow);
    }
    mallowGeo.dispose();

    const cinPts = [
      [-0.018 * S, L.liquidY - 0.010 * S, -0.010 * S],
      [-0.056 * S, L.liquidY + 0.055 * S, 0.012 * S],
      [-0.096 * S, L.liquidY + 0.118 * S, 0.034 * S]
    ];
    const cinGeo = makeTaperedTube(cinPts, [0.013 * S, 0.012 * S, 0.011 * S], 10, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('mug_cinnamon_stick', cinGeo, matCinnamon)));
    cinGeo.dispose();

    const curlGeo = makeRoundedBox(0.020 * S, 0.007 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    for (const [ci, cx, cy, cz] of [[1, 0.018, 0.068, 0.004], [2, -0.024, 0.062, -0.006]]) {
      const curl = makeMesh(`mug_choc_shaving_${ci}`, curlGeo, matChoc);
      curl.position.set(cx * S, L.liquidY + cy * S, cz * S);
      curl.rotation.set(0.25 * ci, 0.9 * ci, -0.2);
      animGroup.add(curl);
    }
    curlGeo.dispose();
  }

  // 10. Optional Matching Ceramic Saucer, Resting Brass Spoon & Butter Biscuit
  if (L.hasSaucerAndSpoon) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucerWell * 0.96, 0],
      [L.rSaucerWell * 1.06, 0.008 * S],
      [L.rSaucer * 0.88, 0.028 * S],
      [L.rSaucer, 0.044 * S],
      [L.rSaucer - 0.008 * S, 0.048 * S],
      [L.rSaucer * 0.84, 0.036 * S],
      [L.rSaucerWell, 0.024 * S],
      [0, 0.022 * S]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('mug_saucer_dish', saucerGeo, matCeramic)));
    saucerGeo.dispose();

    const saucerTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSaucer - 0.009 * S, 0.046 * S],
      [L.rSaucer + 0.002 * S, 0.043 * S],
      [L.rSaucer + 0.002 * S, 0.049 * S],
      [L.rSaucer - 0.009 * S, 0.050 * S]
    ], 28));
    animGroup.add(makeMesh('mug_saucer_rim_trim', saucerTrimGeo, matTrim));
    saucerTrimGeo.dispose();

    // Resting brass teaspoon on the -X saucer ledge (balanced opposite the +X mug handle)
    const spoonPts = [
      [-0.162 * S, 0.040 * S, 0.058 * S],
      [-0.168 * S, 0.043 * S, 0.005 * S],
      [-0.158 * S, 0.048 * S, -0.052 * S],
      [-0.146 * S, 0.054 * S, -0.098 * S]
    ];
    const spoonHandleGeo = makeTaperedTube(spoonPts, [0.006 * S, 0.0055 * S, 0.0065 * S, 0.008 * S], 12, 8, {
      profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('mug_spoon_handle', spoonHandleGeo, matTrim)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.82, scaleY: 0.30, scaleZ: 1.25, seed: 5 });
    const spoonBowl = makeMesh('mug_spoon_bowl', spoonBowlGeo, matTrim);
    spoonBowl.position.set(-0.154 * S, 0.041 * S, 0.074 * S);
    spoonBowl.rotation.set(0.10, 0.22, -0.18);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    const finial = makeMesh('mug_spoon_finial', finialGeo, matTrim);
    finial.position.set(-0.144 * S, 0.055 * S, -0.103 * S);
    animGroup.add(finial);
    finialGeo.dispose();

    // Butter biscuit resting on the front-right (+X, +Z) saucer ledge clear of mug belly
    const cookieGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.035 * S, 0.007 * S], [0.031 * S, 0.014 * S], [0, 0.015 * S]
    ], 16);
    const cookie = markNamedPart(makeMesh('mug_saucer_biscuit', cookieGeo, matBiscuit));
    cookie.position.set(0.130 * S, 0.037 * S, 0.128 * S);
    cookie.rotation.set(0.14, 0.4, -0.14);
    animGroup.add(cookie);
    cookieGeo.dispose();

    const chipGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
    for (const [k, kx, kz] of [[1, -0.012, 0.006], [2, 0.010, -0.008], [3, 0.003, 0.014]]) {
      const chip = makeMesh(`mug_biscuit_chip_${k}`, chipGeo, matChoc);
      chip.position.set(kx * S, 0.014 * S, kz * S);
      cookie.add(chip);
    }
    chipGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.mugBaseY + L.bodyH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_mug_main',
    type: 'capsule',
    axis: 'y',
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