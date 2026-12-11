// Asset: ceramic_coffee_mug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted glazed stoneware coffee mug with latte art foam, optional saucer, teaspoon, biscotti, and rising steam.

export const meta = {
  id: 'ceramic_coffee_mug',
  name: 'Ceramic Coffee Mug',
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
  sceneTags: ['coffee', 'mug', 'ceramic', 'cup', 'drink', 'food', 'cafe', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for handheld pickup or tabletop cafe placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_cream',
      options: ['artisan_cream', 'sage_celadon', 'cobalt_speckle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mugHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasSaucerAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSteamWisps: {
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
      label: 'Artisan Cream Cafe Set',
      values: { colorway: 'artisan_cream', accentColor: '', mugHeight: 0.32, hasSaucerAndSpoon: true, hasSteamWisps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Cup',
      values: { colorway: 'sage_celadon', accentColor: '', mugHeight: 0.26, hasSaucerAndSpoon: false, hasSteamWisps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Barista Mug Set',
      values: { colorway: 'cobalt_speckle', accentColor: '', mugHeight: 0.40, hasSaucerAndSpoon: true, hasSteamWisps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Warm Roast',
      values: { colorway: 'cobalt_speckle', accentColor: '#FF9E2C', mugHeight: 0.34, hasSaucerAndSpoon: true, hasSteamWisps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Steaming Celadon Mug',
      values: { colorway: 'sage_celadon', accentColor: '#D4A24C', mugHeight: 0.30, hasSaucerAndSpoon: false, hasSteamWisps: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_espresso_pot',
    'glazed_croissant_plate',
    'wooden_cafe_serving_tray',
    'artisan_coffee_bean_bag'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_cream', 'sage_celadon', 'cobalt_speckle'], 'artisan_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mugHeight = clamp(options.mugHeight, 0.26, 0.40, 0.32);
  const hasSaucerAndSpoon = options.hasSaucerAndSpoon !== undefined ? Boolean(options.hasSaucerAndSpoon) : true;
  const hasSteamWisps = options.hasSteamWisps !== undefined ? Boolean(options.hasSteamWisps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, mugHeight, hasSaucerAndSpoon, hasSteamWisps, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_cream:  { glaze: '#F4EDE1', rim: '#8B5A32', clay: '#C29B78', coffee: '#3B2314', foam: '#FFF6E5', metal: '#D4A24C', emblem: '#9C6B3F', steam: '#FFF6E5' },
    sage_celadon:   { glaze: '#A8C3B0', rim: '#5A4A3A', clay: '#B89574', coffee: '#3A2112', foam: '#FFF8EC', metal: '#C8A458', emblem: '#4E6E58', steam: '#F5FFF8' },
    cobalt_speckle: { glaze: '#3B5C8A', rim: '#D4A24C', clay: '#A8886A', coffee: '#2F1A0E', foam: '#FFF4E0', metal: '#C4CCD4', emblem: '#D4A24C', steam: '#FFE8C8' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_cream;
  const rimHex = resolveHex(accentColor, pal.rim);
  const steamGlowHex = resolveHex(accentColor, '#FF9E2C');

  const S = scaleVal;
  const mugH = mugHeight * S;
  const rMugBot = 0.095 * S;
  const rMugBelly = 0.128 * S;
  const rMugTop = 0.118 * S;
  const wallThick = 0.016 * S;
  const rMugInner = rMugTop - wallThick;
  const saucerH = hasSaucerAndSpoon ? 0.038 * S : 0;
  const saucerWellY = hasSaucerAndSpoon ? 0.022 * S : 0;
  const mugBaseY = hasSaucerAndSpoon ? saucerWellY - 0.004 * S : 0;
  const rSaucerOuter = 0.228 * S;
  const rSaucerWell = rMugBot + 0.012 * S;
  const coffeeY = mugBaseY + mugH * 0.84;
  const rHandleTube = 0.017 * S;

  const L = strictLayout({
    S, mugH, rMugBot, rMugBelly, rMugTop, wallThick, rMugInner,
    saucerH, saucerWellY, mugBaseY, rSaucerOuter, rSaucerWell, coffeeY, rHandleTube
  });

  const matGlaze = makeMat('mat_mug_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.20, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matClay = makeMat('mat_mug_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
  });
  const matRim = makeMat('mat_mug_rim', 'secondary_trim', {
    color: rimHex, roughness: 0.34, metalness: 0.18, clearcoat: 0.35, clearcoatRoughness: 0.24
  });
  const matCoffee = makeMat('mat_coffee_crema', 'organic_skin', {
    color: pal.coffee, roughness: 0.14, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12, aoMode: 'warm'
  });
  const matFoam = makeMat('mat_latte_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
  });
  const matMetal = makeMat('mat_spoon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBiscuit = makeMat('mat_biscuit', 'wood_natural', {
    color: '#C68B4B', roughness: 0.84, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
  });
  const matChoco = makeMat('mat_biscuit_choco', 'organic_skin', {
    color: '#462617', roughness: 0.28, metalness: 0.04, aoMode: 'warm'
  });
  const matSteam = makeMat('mat_steam_glow', 'emissive_core', {
    color: pal.steam, roughness: 0.46, metalness: 0.0,
    emissive: nightMode ? steamGlowHex : pal.steam,
    emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: pal.steam, dayEmissiveIntensity: 0.12,
    nightEmissive: steamGlowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
    const rCol = rHex(applied.accentColor, p.rim);
    const glowCol = rHex(applied.accentColor, '#FF9E2C');
    if (matByName.mat_mug_glaze) matByName.mat_mug_glaze.color.set(p.glaze);
    if (matByName.mat_mug_clay) matByName.mat_mug_clay.color.set(p.clay);
    if (matByName.mat_mug_rim) matByName.mat_mug_rim.color.set(rCol);
    if (matByName.mat_coffee_crema) matByName.mat_coffee_crema.color.set(p.coffee);
    if (matByName.mat_latte_foam) matByName.mat_latte_foam.color.set(p.foam);
    if (matByName.mat_spoon_metal) matByName.mat_spoon_metal.color.set(p.metal);
    if (matByName.mat_steam_glow) {
      matByName.mat_steam_glow.color.set(p.steam);
      setDayEmissive(matByName.mat_steam_glow, p.steam, 0.12);
      setNightEmissive(matByName.mat_steam_glow, glowCol, 0.95);
    }
  });

  const latheSeg = lodSeg(22, 14);
  const footTopY = L.mugBaseY + 0.022 * S;

  // 1. Unglazed stoneware foot ring
  const footGeo = makeLatheProfile([
    [0, L.mugBaseY + 0.005 * S],
    [L.rMugBot * 0.72, L.mugBaseY + 0.005 * S],
    [L.rMugBot * 0.78, L.mugBaseY],
    [L.rMugBot * 0.96, L.mugBaseY],
    [L.rMugBot * 1.00, footTopY],
    [0, footTopY]
  ], latheSeg);
  animGroup.add(markNamedPart(makeMesh('mug_foot_ring', footGeo, matClay)));
  footGeo.dispose();

  // 2. Main glazed ceramic mug body (thick-walled with recessed interior cavity)
  const mugGeo = makeLatheProfile([
    [0, footTopY - 0.002 * S],
    [L.rMugBot * 0.98, footTopY - 0.002 * S],
    [L.rMugBelly * 0.94, L.mugBaseY + L.mugH * 0.22],
    [L.rMugBelly, L.mugBaseY + L.mugH * 0.48],
    [L.rMugBelly * 0.97, L.mugBaseY + L.mugH * 0.76],
    [L.rMugTop, L.mugBaseY + L.mugH * 0.96],
    [L.rMugTop - 0.005 * S, L.mugBaseY + L.mugH],
    [L.rMugInner + 0.004 * S, L.mugBaseY + L.mugH],
    [L.rMugInner, L.mugBaseY + L.mugH * 0.95],
    [L.rMugInner * 0.96, L.coffeeY - 0.018 * S],
    [0, L.coffeeY - 0.018 * S]
  ], latheSeg);
  const mugBodyMesh = markNamedPart(makeMesh('mug_body_outer', mugGeo, matGlaze));
  animGroup.add(mugBodyMesh);
  mugGeo.dispose();

  // 3. Hand-dipped contrast glaze lip collar
  const lipGeo = makeLatheProfile([
    [L.rMugTop - 0.001 * S, L.mugBaseY + L.mugH * 0.89],
    [L.rMugTop + 0.005 * S, L.mugBaseY + L.mugH * 0.92],
    [L.rMugTop + 0.004 * S, L.mugBaseY + L.mugH * 0.98],
    [L.rMugTop - 0.004 * S, L.mugBaseY + L.mugH + 0.003 * S],
    [L.rMugInner + 0.003 * S, L.mugBaseY + L.mugH + 0.003 * S],
    [L.rMugInner - 0.002 * S, L.mugBaseY + L.mugH * 0.94],
    [L.rMugInner + 0.004 * S, L.mugBaseY + L.mugH * 0.92]
  ], latheSeg);
  animGroup.add(markNamedPart(makeMesh('mug_lip_glaze_band', lipGeo, matRim)));
  lipGeo.dispose();

  // 4 & 5. Wheel-thrown ceramic tactile belly ribs
  for (const [idx, yFrac, rFactor] of [[1, 0.28, 0.97], [2, 0.68, 0.99]]) {
    const yRib = L.mugBaseY + L.mugH * yFrac;
    const rBase = L.rMugBelly * rFactor;
    const ribGeo = makeLatheProfile([
      [rBase - 0.003 * S, yRib - 0.009 * S],
      [rBase + 0.004 * S, yRib],
      [rBase - 0.003 * S, yRib + 0.009 * S]
    ], latheSeg);
    animGroup.add(makeMesh(`mug_belly_rib_${idx}`, ribGeo, matGlaze));
    ribGeo.dispose();
  }

  // 6. Sculpted ergonomic C-ear ceramic handle on +X
  const handlePts = [
    [L.rMugBelly * 0.88, L.mugBaseY + L.mugH * 0.78, 0],
    [L.rMugBelly + 0.048 * S, L.mugBaseY + L.mugH * 0.80, 0],
    [L.rMugBelly + 0.082 * S, L.mugBaseY + L.mugH * 0.64, 0],
    [L.rMugBelly + 0.084 * S, L.mugBaseY + L.mugH * 0.44, 0],
    [L.rMugBelly + 0.052 * S, L.mugBaseY + L.mugH * 0.24, 0],
    [L.rMugBot * 0.90, L.mugBaseY + L.mugH * 0.20, 0]
  ];
  const handleRadii = [
    L.rHandleTube * 1.12,
    L.rHandleTube * 1.04,
    L.rHandleTube * 0.98,
    L.rHandleTube * 0.96,
    L.rHandleTube * 1.02,
    L.rHandleTube * 1.14
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(16, 10), lodSeg(10, 6), {
    profile: 'round', normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('mug_handle_loop', handleGeo, matGlaze)));
  handleGeo.dispose();

  // 7. Thumb rest tab & handle-to-body clay weld fillets
  const thumbGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.3);
  const thumbMesh = makeMesh('mug_handle_thumb_rest', thumbGeo, matRim);
  thumbMesh.position.set(L.rMugBelly + 0.046 * S, L.mugBaseY + L.mugH * 0.80 + 0.013 * S, 0);
  thumbMesh.rotation.z = -0.22;
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  const bossGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.10, seed: 3 });
  const bossTop = makeMesh('mug_handle_boss_top', bossGeo, matGlaze);
  bossTop.position.set(L.rMugBelly * 0.97, L.mugBaseY + L.mugH * 0.78, 0);
  animGroup.add(bossTop);
  const bossBot = makeMesh('mug_handle_boss_bot', bossGeo, matGlaze);
  bossBot.position.set(L.rMugBelly * 0.92, L.mugBaseY + L.mugH * 0.21, 0);
  animGroup.add(bossBot);
  bossGeo.dispose();

  // 8. Opaque glossy coffee crema surface + sculpted 3D latte art foam heart
  const coffeeGeo = makeLatheProfile([
    [0, L.coffeeY - 0.016 * S],
    [L.rMugInner * 0.97, L.coffeeY - 0.016 * S],
    [L.rMugInner * 0.98, L.coffeeY],
    [L.rMugInner * 0.62, L.coffeeY + 0.003 * S],
    [0, L.coffeeY + 0.002 * S]
  ], latheSeg);
  animGroup.add(markNamedPart(makeMesh('coffee_liquid_disc', coffeeGeo, matCoffee)));
  coffeeGeo.dispose();

  const cremaRingGeo = makeLatheProfile([
    [L.rMugInner * 0.76, L.coffeeY + 0.001 * S],
    [L.rMugInner * 0.97, L.coffeeY + 0.001 * S],
    [L.rMugInner * 0.97, L.coffeeY + 0.009 * S],
    [L.rMugInner * 0.84, L.coffeeY + 0.010 * S],
    [L.rMugInner * 0.74, L.coffeeY + 0.003 * S]
  ], latheSeg);
  animGroup.add(makeMesh('latte_foam_ring', cremaRingGeo, matFoam));
  cremaRingGeo.dispose();

  const foamLobeGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.5, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.08, seed: 11 });
  const lobeL = makeMesh('latte_art_heart_l', foamLobeGeo, matFoam);
  lobeL.position.set(-0.017 * S, L.coffeeY + 0.007 * S, -0.008 * S);
  animGroup.add(lobeL);
  const lobeR = makeMesh('latte_art_heart_r', foamLobeGeo, matFoam);
  lobeR.position.set(0.017 * S, L.coffeeY + 0.007 * S, -0.008 * S);
  animGroup.add(lobeR);
  foamLobeGeo.dispose();

  const foamTipGeo = makeSmoothBlob(0.024 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 0.30, scaleZ: 1.32, seed: 17 });
  const heartTip = makeMesh('latte_art_heart_tip', foamTipGeo, matFoam);
  heartTip.position.set(0, L.coffeeY + 0.006 * S, 0.018 * S);
  animGroup.add(heartTip);
  foamTipGeo.dispose();

  // 9. Front ceramic artisan emblem decal (+Z unobstructed belly)
  const matEmblemDecal = makeCanvasDecal('mat_mug_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#3B2314';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 12, 24, 34, 0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B2314';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 6, cy - 42);
    ctx2d.quadraticCurveTo(cx + 8, cy - 12, cx - 4, cy + 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4EDE1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROAST', cx, cy + 62, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });

  const emblemSize = Math.min(L.mugH * 0.42, L.rMugBelly * 0.92);
  mountSurfaceDecal('mug_front_emblem', mugBodyMesh, matEmblemDecal, [emblemSize, emblemSize], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 10. Rear potter's chop seal (intentional back_34 artisan detail on -Z)
  const chopBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const chopBase = makeMesh('mug_back_potter_seal', chopBaseGeo, matClay);
  chopBase.position.set(0, L.mugBaseY + L.mugH * 0.22, -L.rMugBelly * 0.94);
  animGroup.add(chopBase);
  chopBaseGeo.dispose();

  const chopMarkGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const chopMark = makeMesh('mug_back_seal_glyph', chopMarkGeo, matRim);
  chopMark.position.set(0, L.mugBaseY + L.mugH * 0.22, -L.rMugBelly * 0.94 - 0.006 * S);
  animGroup.add(chopMark);
  chopMarkGeo.dispose();

  // 11. Optional ceramic saucer, cafe teaspoon, biscotti & raw sugar cubes
  if (hasSaucerAndSpoon) {
    const saucerGeo = makeLatheProfile([
      [0, 0.009 * S],
      [L.rMugBot * 0.80, 0.009 * S],
      [L.rMugBot * 0.86, 0],
      [L.rMugBot * 1.02, 0],
      [L.rSaucerOuter * 0.72, 0.013 * S],
      [L.rSaucerOuter, L.saucerH],
      [L.rSaucerOuter - 0.008 * S, L.saucerH + 0.004 * S],
      [L.rSaucerWell + 0.024 * S, L.saucerWellY + 0.007 * S],
      [L.rSaucerWell, L.saucerWellY],
      [0, L.saucerWellY]
    ], latheSeg);
    animGroup.add(markNamedPart(makeMesh('mug_saucer_dish', saucerGeo, matGlaze)));
    saucerGeo.dispose();

    const saucerFootGeo = makeLatheProfile([
      [L.rMugBot * 0.82, 0],
      [L.rMugBot * 1.04, 0],
      [L.rMugBot * 1.04, 0.008 * S],
      [L.rMugBot * 0.82, 0.008 * S]
    ], latheSeg);
    animGroup.add(makeMesh('mug_saucer_foot', saucerFootGeo, matClay));
    saucerFootGeo.dispose();

    const saucerRimGeo = makeLatheProfile([
      [L.rSaucerOuter - 0.011 * S, L.saucerH + 0.001 * S],
      [L.rSaucerOuter + 0.003 * S, L.saucerH + 0.002 * S],
      [L.rSaucerOuter + 0.002 * S, L.saucerH + 0.007 * S],
      [L.rSaucerOuter - 0.010 * S, L.saucerH + 0.006 * S]
    ], latheSeg);
    animGroup.add(makeMesh('mug_saucer_rim_band', saucerRimGeo, matRim));
    saucerRimGeo.dispose();

    // Cafe teaspoon resting on -X saucer shelf (clear of mug outer wall)
    const spoonPts = [
      [-0.156 * S, L.saucerWellY + 0.013 * S, 0.058 * S],
      [-0.172 * S, L.saucerWellY + 0.015 * S, 0.005 * S],
      [-0.174 * S, L.saucerWellY + 0.018 * S, -0.058 * S],
      [-0.162 * S, L.saucerH + 0.008 * S, -0.118 * S]
    ];
    const spoonStemGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      spoonPts,
      [0.005 * S, 0.0055 * S, 0.0065 * S, 0.009 * S],
      10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }
    ));
    animGroup.add(markNamedPart(makeMesh('cafe_spoon_handle', spoonStemGeo, matMetal)));
    spoonStemGeo.dispose();

    const spoonBowlGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.022 * S, {
      wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 0.78, scaleY: 0.34, scaleZ: 1.24, seed: 5
    }));
    const spoonBowl = makeMesh('cafe_spoon_bowl', spoonBowlGeo, matMetal);
    spoonBowl.position.set(-0.150 * S, L.saucerWellY + 0.014 * S, 0.076 * S);
    spoonBowl.rotation.set(0.06, -0.24, 0.08);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    // Baked almond biscotti dipped in chocolate on back-right saucer shelf
    const biscuitGeo = makeRoundedBox(0.092 * S, 0.024 * S, 0.036 * S, 0.007 * S, 2, 2.3);
    const biscuit = markNamedPart(makeMesh('cafe_biscuit_body', biscuitGeo, matBiscuit));
    const biscYaw = 0.52 + (rand() - 0.5) * 0.08;
    biscuit.position.set(0.082 * S, L.saucerWellY + 0.020 * S, -0.148 * S);
    biscuit.rotation.set(0.04, biscYaw, -0.06);
    animGroup.add(biscuit);
    biscuitGeo.dispose();

    const dipGeo = makeRoundedBox(0.034 * S, 0.027 * S, 0.039 * S, 0.007 * S, 2, 2.3);
    const dip = makeMesh('cafe_biscuit_dip', dipGeo, matChoco);
    dip.position.set(
      0.082 * S + Math.cos(biscYaw) * 0.031 * S,
      L.saucerWellY + 0.021 * S,
      -0.148 * S - Math.sin(biscYaw) * 0.031 * S
    );
    dip.rotation.set(0.04, biscYaw, -0.06);
    animGroup.add(dip);
    dipGeo.dispose();

    // Two chunky raw sugar cubes on front-left saucer shelf
    const sugarGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5);
    const sugar1 = makeMesh('cafe_sugar_cube_1', sugarGeo, matFoam);
    sugar1.position.set(-0.072 * S, L.saucerWellY + 0.018 * S, 0.154 * S);
    sugar1.rotation.set(0.05, 0.34, 0.02);
    animGroup.add(sugar1);

    const sugar2 = makeMesh('cafe_sugar_cube_2', sugarGeo, matFoam);
    sugar2.position.set(-0.042 * S, L.saucerWellY + 0.017 * S, 0.164 * S);
    sugar2.rotation.set(0.04, -0.28, -0.03);
    animGroup.add(sugar2);
    sugarGeo.dispose();
  }

  // 12. Optional animated stylized rising steam wisps
  if (hasSteamWisps) {
    const steamPivot = markNamedPart(mountPivotAtLocal('steam_pivot', animGroup, [0, L.mugBaseY + L.mugH + 0.024 * S, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
    }));

    const wispDefs = [
      { id: 1, ox: -0.030 * S, oz: 0.012 * S, h: 0.145 * S, sway: 0.022 * S, r: 0.009 * S },
      { id: 2, ox: 0.014 * S,  oz: -0.020 * S, h: 0.175 * S, sway: -0.026 * S, r: 0.010 * S },
      { id: 3, ox: 0.032 * S,  oz: 0.018 * S, h: 0.125 * S, sway: 0.018 * S, r: 0.008 * S }
    ];
    for (const w of wispDefs) {
      const pts = [
        [w.ox, 0, w.oz],
        [w.ox + w.sway * 0.8, w.h * 0.35, w.oz - w.sway * 0.4],
        [w.ox - w.sway * 0.7, w.h * 0.72, w.oz + w.sway * 0.5],
        [w.ox + w.sway * 0.4, w.h, w.oz]
      ];
      const wispGeo = makeTaperedTube(pts, [w.r * 0.55, w.r * 1.15, w.r * 0.90, w.r * 0.25], 12, 6, {
        profile: 'ribbon', aspect: 0.55, normalHint: [0, 0, 1]
      });
      const wispMesh = makeMesh(`mug_steam_wisp_${w.id}`, wispGeo, matSteam, false);
      wispMesh.userData.allowFloat = true;
      steamPivot.add(wispMesh);
      wispGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.mugBaseY + L.mugH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_ceramic_mug',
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