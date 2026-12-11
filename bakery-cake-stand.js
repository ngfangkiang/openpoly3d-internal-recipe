// Asset: bakery_cake_stand | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted porcelain pedestal cake stand with multi-tier frosted patisserie cake, berries, glass cloche dome, menu easel & cake server.

export const meta = {
  id: 'bakery_cake_stand',
  name: 'Bakery Cake Stand',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_display', 'customizable_colorway'],
  sceneTags: ['bakery', 'cake', 'pastry', 'dessert', 'patisserie', 'food', 'cloche', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the bakery cake stand',
    top_stack: 'Top crown anchor above the cake topper or glass cloche finial for small signs or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_cream',
      options: ['strawberry_cream', 'chocolate_ganache', 'matcha_yuzu']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cakeTiers: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasGlassDome: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Strawberry Patisserie Stand',
      values: { colorway: 'strawberry_cream', accentColor: '', cakeTiers: 2, hasGlassDome: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Tart Cloche',
      values: { colorway: 'matcha_yuzu', accentColor: '', cakeTiers: 1, hasGlassDome: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Three-Tier Showpiece',
      values: { colorway: 'chocolate_ganache', accentColor: '', cakeTiers: 3, hasGlassDome: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Evening Patisserie',
      values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', cakeTiers: 2, hasGlassDome: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Air Display Cake',
      values: { colorway: 'matcha_yuzu', accentColor: '#FF3B6B', cakeTiers: 2, hasGlassDome: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_croissant_basket',
    'patisserie_macaron_tower',
    'vintage_espresso_cup_set',
    'wooden_bakery_bread_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_cream', 'chocolate_ganache', 'matcha_yuzu'], 'strawberry_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cakeTiers = clampInt(options.cakeTiers, 1, 3, 2);
  const hasGlassDome = options.hasGlassDome !== undefined ? Boolean(options.hasGlassDome) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, cakeTiers, hasGlassDome, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    strawberry_cream: {
      ceramic: '#FFF6E5',
      brass: '#D4A24C',
      sponge: '#E8B878',
      frosting: '#FFF3E8',
      glaze: '#E64B6B',
      berry: '#C92A42',
      curl: '#6B3E26',
      flame: '#FF9E2C',
      cardBg: '#3D2B24',
      cardInk: '#FFF6E5'
    },
    chocolate_ganache: {
      ceramic: '#F4EAE0',
      brass: '#E0AF54',
      sponge: '#6E4229',
      frosting: '#E5C6A8',
      glaze: '#3B2014',
      berry: '#D93B52',
      curl: '#F5DEB3',
      flame: '#FFAE38',
      cardBg: '#2B1F1A',
      cardInk: '#F7E7CE'
    },
    matcha_yuzu: {
      ceramic: '#EEF3EC',
      brass: '#C9A458',
      sponge: '#82A656',
      frosting: '#F8F5E4',
      glaze: '#5E8A38',
      berry: '#F2B830',
      curl: '#3E5E24',
      flame: '#FFB732',
      cardBg: '#2A3628',
      cardInk: '#F4F1E0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
  const flameHex = resolveHex(accentColor, pal.flame);

  const rFoot = 0.102 * S;
  const rStemMin = 0.025 * S;
  const rStemBulge = 0.044 * S;
  const rPlatter = 0.192 * S;
  const platterDeckY = 0.128 * S;
  const platterRimH = 0.014 * S;
  const rDoily = rPlatter * 0.85;
  const doilyTopY = platterDeckY + 0.006 * S;
  const tierBaseH = 0.068 * S;
  const tierGapStep = 0.004 * S;
  const rTierBase = rPlatter * 0.67;
  const cakeTotalH = cakeTiers === 1
    ? tierBaseH * 1.15
    : cakeTiers === 2
      ? tierBaseH * 1.0 + tierBaseH * 0.84
      : tierBaseH * 0.94 + tierBaseH * 0.78 + tierBaseH * 0.66;
  const cakeTopY = doilyTopY + cakeTotalH - tierGapStep;
  const candleH = 0.044 * S;
  const topperMaxY = cakeTopY + candleH + 0.028 * S;
  const rDome = rPlatter * 0.90;
  const domeTopY = Math.max(platterDeckY + 0.195 * S, topperMaxY + 0.036 * S);
  const finialTopY = domeTopY + 0.042 * S;
  const topSocketY = hasGlassDome ? finialTopY : topperMaxY;

  const L = strictLayout({
    S,
    rFoot,
    rStemMin,
    rStemBulge,
    rPlatter,
    platterDeckY,
    platterRimH,
    rDoily,
    doilyTopY,
    tierBaseH,
    tierGapStep,
    rTierBase,
    cakeTotalH,
    cakeTopY,
    candleH,
    topperMaxY,
    rDome,
    domeTopY,
    finialTopY,
    topSocketY
  });

  const matCeramic = makeMat('mat_stand_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.30, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDoily = makeMat('mat_cake_doily', 'cloth_accent', {
    color: '#FFFDF7', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.80, metalness: 0.0, aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_cake_frosting', 'secondary_trim', {
    color: pal.frosting, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_cake_glaze', 'cloth_accent', {
    color: pal.glaze, roughness: 0.14, metalness: 0.05, clearcoat: 0.55, clearcoatRoughness: 0.14
  });
  const matBerry = makeMat('mat_cake_berry', 'organic_skin', {
    color: pal.berry, roughness: 0.18, metalness: 0.04, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_cake_leaf', 'organic_skin', {
    color: '#468C46', roughness: 0.62, metalness: 0.02
  });
  const matCurl = makeMat('mat_cake_curl', 'wood_natural', {
    color: pal.curl, roughness: 0.38, metalness: 0.04
  });
  const matSteel = makeMat('mat_server_steel', 'metal_hardware', {
    color: '#C2CDD8', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_server_wood', 'wood_natural', {
    color: '#8E5C34', roughness: 0.72, metalness: 0.02
  });
  const matCard = makeMat('mat_menu_card', 'stone_mineral', {
    color: pal.cardBg, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_cloche_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_stand_ceramic) matByName.mat_stand_ceramic.color.set(p.ceramic);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
    if (matByName.mat_cake_frosting) matByName.mat_cake_frosting.color.set(p.frosting);
    if (matByName.mat_cake_glaze) matByName.mat_cake_glaze.color.set(p.glaze);
    if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(p.berry);
    if (matByName.mat_cake_curl) matByName.mat_cake_curl.color.set(p.curl);
    if (matByName.mat_menu_card) matByName.mat_menu_card.color.set(p.cardBg);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.28);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.45);
    }
  });

  // 1. Sculpted Porcelain Pedestal Stand
  const pedestalGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.02, 0.012 * S],
    [L.rFoot * 0.88, 0.024 * S],
    [L.rFoot * 0.62, 0.036 * S],
    [L.rStemMin * 1.15, 0.048 * S],
    [L.rStemBulge, 0.068 * S],
    [L.rStemMin, 0.094 * S],
    [L.rStemMin * 1.65, 0.106 * S],
    [L.rPlatter * 0.94, L.platterDeckY - 0.012 * S],
    [L.rPlatter, L.platterDeckY - 0.002 * S],
    [L.rPlatter * 1.02, L.platterDeckY + L.platterRimH],
    [L.rPlatter * 0.96, L.platterDeckY + L.platterRimH],
    [L.rPlatter * 0.93, L.platterDeckY],
    [0, L.platterDeckY]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('stand_pedestal', pedestalGeo, matCeramic)));
  pedestalGeo.dispose();

  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.96, 0.004 * S],
    [L.rFoot * 1.05, 0.006 * S],
    [L.rFoot * 1.05, 0.017 * S],
    [L.rFoot * 0.92, 0.019 * S],
    [L.rFoot * 0.96, 0.004 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('stand_foot_brass_ring', footRingGeo, matBrass)));
  footRingGeo.dispose();

  const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStemMin * 0.95, 0.088 * S],
    [L.rStemMin * 1.38, 0.091 * S],
    [L.rStemMin * 1.38, 0.101 * S],
    [L.rStemMin * 0.95, 0.104 * S],
    [L.rStemMin * 0.95, 0.088 * S]
  ], 18));
  animGroup.add(makeMesh('stand_stem_collar', stemCollarGeo, matBrass));
  stemCollarGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const bead = makeMesh(`stand_rim_bead_${i + 1}`, beadGeo, matBrass);
    bead.position.set(
      Math.cos(a) * (L.rPlatter * 1.015),
      L.platterDeckY + L.platterRimH * 0.55,
      Math.sin(a) * (L.rPlatter * 1.015)
    );
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // 2. Scalloped Paper Lace Doily
  const doilyGeo = makeLatheProfile([
    [0, L.platterDeckY - 0.002 * S],
    [L.rDoily, L.platterDeckY - 0.002 * S],
    [L.rDoily * 1.01, L.doilyTopY],
    [0, L.doilyTopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cake_lace_doily', doilyGeo, matDoily)));
  doilyGeo.dispose();

  // 3. Multi-Tier Patisserie Cake (Sponge + Cream Filling + Glossy Glaze Drips + Rosettes + Berries)
  const tierSpecs = cakeTiers === 1
    ? [{ r: L.rTierBase * 1.04, h: L.tierBaseH * 1.15, drips: 8, rosettes: 8 }]
    : cakeTiers === 2
      ? [
          { r: L.rTierBase, h: L.tierBaseH * 1.0, drips: 8, rosettes: 8 },
          { r: L.rTierBase * 0.72, h: L.tierBaseH * 0.84, drips: 6, rosettes: 6 }
        ]
      : [
          { r: L.rTierBase * 1.02, h: L.tierBaseH * 0.94, drips: 8, rosettes: 8 },
          { r: L.rTierBase * 0.76, h: L.tierBaseH * 0.78, drips: 6, rosettes: 6 },
          { r: L.rTierBase * 0.52, h: L.tierBaseH * 0.66, drips: 5, rosettes: 5 }
        ];

  const berryGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.004 * S],
    [0.013 * S, 0.012 * S],
    [0.009 * S, 0.022 * S],
    [0.003 * S, 0.027 * S],
    [0, 0.028 * S]
  ], 10);
  const rosetteGeo = makeSmoothBlob(0.014 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.6, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.05, seed: 11
  });
  const dripGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0.005 * S],
    [0.0068 * S, 0.018 * S],
    [0.0055 * S, 0.030 * S],
    [0, 0.032 * S]
  ], 8);
  const leafGeo = makeRoundedBox(0.014 * S, 0.003 * S, 0.009 * S, 0.0015 * S, 1, 2.2);

  let curY = L.doilyTopY - L.tierGapStep;
  let lastTierR = tierSpecs[0].r;

  for (let t = 0; t < tierSpecs.length; t++) {
    const spec = tierSpecs[t];
    const y0 = curY;
    const y1 = y0 + spec.h;
    const rT = spec.r;
    lastTierR = rT;

    const spongeGeo = makeLatheProfile([
      [0, y0],
      [rT * 0.97, y0],
      [rT, y0 + 0.006 * S],
      [rT, y1 - 0.010 * S],
      [rT * 0.94, y1],
      [0, y1]
    ], 22);
    animGroup.add(markNamedPart(makeMesh(`cake_tier_${t + 1}_sponge`, spongeGeo, matSponge)));
    spongeGeo.dispose();

    const midY = y0 + spec.h * 0.46;
    const fillBandGeo = makeLatheProfile([
      [rT * 0.95, midY - 0.007 * S],
      [rT + 0.004 * S, midY - 0.005 * S],
      [rT + 0.005 * S, midY + 0.005 * S],
      [rT * 0.95, midY + 0.007 * S],
      [rT * 0.95, midY - 0.007 * S]
    ], 20);
    animGroup.add(makeMesh(`cake_tier_${t + 1}_cream_band`, fillBandGeo, matFrosting));
    fillBandGeo.dispose();

    const glazeCapGeo = makeLatheProfile([
      [0, y1 - 0.008 * S],
      [rT + 0.0045 * S, y1 - 0.008 * S],
      [rT + 0.005 * S, y1 + 0.003 * S],
      [rT * 0.94, y1 + 0.008 * S],
      [0, y1 + 0.009 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh(`cake_tier_${t + 1}_glaze_cap`, glazeCapGeo, matGlaze)));
    glazeCapGeo.dispose();

    for (let d = 0; d < spec.drips; d++) {
      const a = (d / spec.drips) * Math.PI * 2 + t * 0.4;
      const dropLen = (0.72 + (d % 3) * 0.22);
      const drip = makeMesh(`cake_tier_${t + 1}_drip_${d + 1}`, dripGeo, matGlaze);
      drip.scale.set(1.0, dropLen, 1.0);
      drip.position.set(
        Math.cos(a) * (rT + 0.002 * S),
        y1 - 0.028 * S * dropLen,
        Math.sin(a) * (rT + 0.002 * S)
      );
      animGroup.add(drip);
    }

    const rRing = t < tierSpecs.length - 1
      ? Math.min(rT - 0.015 * S, (rT + tierSpecs[t + 1].r) * 0.5 + 0.006 * S)
      : rT - 0.018 * S;

    for (let p = 0; p < spec.rosettes; p++) {
      const a = (p / spec.rosettes) * Math.PI * 2 + 0.2 * t;
      const rx = Math.cos(a) * rRing;
      const rz = Math.sin(a) * rRing;
      const ros = makeMesh(`cake_tier_${t + 1}_rosette_${p + 1}`, rosetteGeo, matFrosting);
      ros.position.set(rx, y1 + 0.012 * S, rz);
      ros.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
      animGroup.add(ros);

      if (p % 2 === 0 && (t === tierSpecs.length - 1 || rT - tierSpecs[t + 1].r > 0.026 * S)) {
        const ber = makeMesh(`cake_tier_${t + 1}_berry_${p + 1}`, berryGeo, matBerry);
        ber.position.set(rx, y1 + 0.018 * S, rz);
        ber.rotation.set((rand() - 0.5) * 0.28, a, (rand() - 0.5) * 0.28);
        animGroup.add(ber);
      }
    }

    curY = y1;
  }

  // 4. Hero Topper Cluster (Asymmetric Berries, Chocolate Curls & Warm Bakery Candle)
  const topY = curY + 0.006 * S;
  const heroBerryOffsets = [
    [0.018 * S, 0, 0.014 * S, 0.16, -0.18],
    [-0.019 * S, 0, 0.012 * S, -0.14, 0.22],
    [0.002 * S, 0, -0.020 * S, -0.20, 0.10]
  ];
  for (let i = 0; i < heroBerryOffsets.length; i++) {
    const [bx, by, bz, rx, rz] = heroBerryOffsets[i];
    const hb = makeMesh(`cake_topper_berry_${i + 1}`, berryGeo, matBerry);
    hb.scale.setScalar(1.18);
    hb.position.set(bx, topY + by, bz);
    hb.rotation.set(rx, i * 1.1, rz);
    animGroup.add(hb);

    const lf = makeMesh(`cake_topper_leaf_${i + 1}`, leafGeo, matLeaf);
    lf.position.set(bx * 1.25, topY + 0.004 * S, bz * 1.25);
    lf.rotation.set(0.18, i * 2.1 + 0.4, 0.12);
    animGroup.add(lf);
  }

  const curlGeo = makeRoundedBox(0.026 * S, 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.4);
  for (const [ci, cx, cz, ry, rz] of [[1, -0.024, -0.012, 0.45, 0.28], [2, 0.026, -0.014, -0.52, -0.24]]) {
    const curl = makeMesh(`cake_topper_curl_${ci}`, curlGeo, matCurl);
    curl.position.set(cx * S, topY + 0.014 * S, cz * S);
    curl.rotation.set(0.14, ry, rz);
    animGroup.add(curl);
  }
  curlGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, topY - 0.006 * S],
    [0.007 * S, topY - 0.006 * S],
    [0.0065 * S, topY + L.candleH],
    [0, topY + L.candleH]
  ], 10);
  animGroup.add(markNamedPart(makeMesh('cake_topper_candle', candleGeo, matFrosting)));
  candleGeo.dispose();

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
  const flameMesh = markNamedPart(makeMesh('cake_candle_flame', flameGeo, matFlame, false));
  flameMesh.scale.set(0.75, 1.45, 0.75);
  flameMesh.position.set(0, topY + L.candleH + 0.012 * S, 0);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  berryGeo.dispose();
  rosetteGeo.dispose();
  dripGeo.dispose();
  leafGeo.dispose();

  // 5. Blown-Glass Cloche Dome & Brass Finial (Structural Toggle)
  if (hasGlassDome) {
    const domeBodyH = L.domeTopY - L.platterDeckY;
    const domePts = [];
    const domeSteps = 12;
    for (let k = 0; k <= domeSteps; k++) {
      const u = k / domeSteps;
      let r, y;
      if (u < 0.42) {
        const tWall = u / 0.42;
        r = L.rDome * (1.0 - 0.02 * tWall);
        y = L.platterDeckY + 0.004 * S + domeBodyH * 0.56 * tWall;
      } else {
        const tArc = (u - 0.42) / 0.58;
        const ang = tArc * Math.PI * 0.5;
        r = L.rDome * 0.98 * Math.cos(ang);
        y = L.platterDeckY + 0.004 * S + domeBodyH * 0.56 + domeBodyH * 0.44 * Math.sin(ang);
      }
      domePts.push([Math.max(0, r), y]);
    }
    domePts[domePts.length - 1] = [0, L.domeTopY];

    const domeGeo = makeLatheProfile(domePts, 24);
    animGroup.add(markNamedPart(makeMesh('cloche_glass_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const domeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDome * 0.96, L.platterDeckY + 0.001 * S],
      [L.rDome * 1.02, L.platterDeckY + 0.001 * S],
      [L.rDome * 1.02, L.platterDeckY + 0.011 * S],
      [L.rDome * 0.96, L.platterDeckY + 0.011 * S],
      [L.rDome * 0.96, L.platterDeckY + 0.001 * S]
    ], 22));
    animGroup.add(makeMesh('cloche_base_rim', domeRimGeo, matBrass));
    domeRimGeo.dispose();

    const finialCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.domeTopY - 0.006 * S],
      [0.022 * S, L.domeTopY - 0.006 * S],
      [0.024 * S, L.domeTopY + 0.004 * S],
      [0.012 * S, L.domeTopY + 0.012 * S],
      [0, L.domeTopY + 0.012 * S]
    ], 14));
    animGroup.add(makeMesh('cloche_finial_collar', finialCollarGeo, matBrass));
    finialCollarGeo.dispose();

    const finialKnobGeo = makeLatheProfile([
      [0, L.domeTopY + 0.009 * S],
      [0.010 * S, L.domeTopY + 0.012 * S],
      [0.020 * S, L.domeTopY + 0.026 * S],
      [0.014 * S, L.domeTopY + 0.039 * S],
      [0, L.finialTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('cloche_finial_knob', finialKnobGeo, matCeramic)));
    finialKnobGeo.dispose();
  }

  // 6. Front-Right Patisserie Menu Card Easel (Asymmetric Counter Storytelling)
  const easelGroup = makeGroup('bakery_menu_easel');
  easelGroup.position.set(L.rFoot + 0.056 * S, 0, L.rFoot + 0.032 * S);
  easelGroup.rotation.y = -0.38;
  animGroup.add(easelGroup);

  const easelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.4));
  const easelBase = makeMesh('menu_easel_base', easelBaseGeo, matBrass);
  easelBase.position.set(0, 0.005 * S, 0);
  easelGroup.add(easelBase);
  easelBaseGeo.dispose();

  const easelTilt = makeGroup('menu_easel_tilt');
  easelTilt.position.set(0, 0.038 * S, 0.004 * S);
  easelTilt.rotation.x = -0.22;
  easelGroup.add(easelTilt);

  const cardW = 0.084 * S;
  const cardH = 0.056 * S;
  const cardBoardGeo = makeRoundedBox(cardW, cardH, 0.009 * S, 0.0025 * S, 1, 2.2);
  const cardBoard = markNamedPart(makeMesh('menu_card_board', cardBoardGeo, matCard));
  easelTilt.add(cardBoard);
  cardBoardGeo.dispose();

  const easelProp = makeStrutBetween('menu_easel_prop', [0, 0.046 * S, -0.002 * S], [0, 0.006 * S, -0.018 * S], 0.0035 * S, matBrass, {
    embed: 0.003 * S, radialSeg: 6, parent: easelGroup
  });
  easelProp.castShadow = true;

  const matMenuDecal = makeCanvasDecal('mat_bakery_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.cardInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FRESH DAILY', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.76, metalness: 0.05 });

  mountSurfaceDecal('menu_card_label', cardBoard, matMenuDecal, [cardW * 0.88, cardH * 0.84], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: easelTilt
  });

  // 7. Back-Left Cake Server Spatula (Back-3/4 & Top-Down Detail)
  const serverGroup = makeGroup('bakery_cake_server');
  serverGroup.position.set(-(L.rFoot + 0.052 * S), 0.007 * S, -(L.rFoot * 0.65));
  serverGroup.rotation.y = 0.58;
  animGroup.add(serverGroup);

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.058 * S], [0.028 * S, -0.036 * S], [-0.028 * S, -0.036 * S]],
    0.004 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const bladeMesh = markNamedPart(makeMesh('cake_server_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, 0, 0.026 * S);
  serverGroup.add(bladeMesh);
  bladeGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0.002 * S],
    [0.0085 * S, 0.042 * S],
    [0.0075 * S, 0.082 * S],
    [0, 0.086 * S]
  ], 10);
  const handleMesh = makeMesh('cake_server_handle', handleGeo, matWood);
  handleMesh.rotation.x = -Math.PI * 0.5;
  handleMesh.position.set(0, 0.005 * S, -0.012 * S);
  serverGroup.add(handleMesh);
  handleGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0],
    [0.0075 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 10);
  const ferruleMesh = makeMesh('cake_server_ferrule', ferruleGeo, matBrass);
  ferruleMesh.rotation.x = -Math.PI * 0.5;
  ferruleMesh.position.set(0, 0.005 * S, -0.006 * S);
  serverGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.platterDeckY + 0.04 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_cake_stand_main',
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