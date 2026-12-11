// Asset: woven_loaf_basket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Cozy artisan woven willow loaf basket with scored sourdough loaves, draped linen, and bakery tag.

export const meta = {
  id: 'woven_loaf_basket',
  name: 'Woven Loaf Basket',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['bakery', 'bread', 'loaf', 'basket', 'wicker', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for picking up or carrying the woven loaf basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_sourdough',
      options: ['golden_sourdough', 'rustic_rye', 'brioche_honey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.36,
      max: 0.56,
      step: 0.04
    },
    loafCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasLinenAndGarnish: {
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
      label: 'Golden Sourdough Basket',
      values: { colorway: 'golden_sourdough', accentColor: '', basketWidth: 0.46, loafCount: 2, hasLinenAndGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Hearth Loaf',
      values: { colorway: 'rustic_rye', accentColor: '', basketWidth: 0.36, loafCount: 1, hasLinenAndGarnish: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Bakery Feast',
      values: { colorway: 'brioche_honey', accentColor: '', basketWidth: 0.56, loafCount: 3, hasLinenAndGarnish: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Hearth Basket',
      values: { colorway: 'golden_sourdough', accentColor: '#FF9E2C', basketWidth: 0.48, loafCount: 2, hasLinenAndGarnish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rustic Unlined Trio',
      values: { colorway: 'rustic_rye', accentColor: '#C93B4B', basketWidth: 0.52, loafCount: 3, hasLinenAndGarnish: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'artisan_cheese_board',
    'warm_butter_crock',
    'berry_jam_jar',
    'french_baguette_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_sourdough', 'rustic_rye', 'brioche_honey'], 'golden_sourdough');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.36, 0.56, 0.46);
  const loafCount = clampInt(options.loafCount, 1, 3, 2);
  const hasLinenAndGarnish = options.hasLinenAndGarnish !== undefined ? Boolean(options.hasLinenAndGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, loafCount, hasLinenAndGarnish, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_sourdough: {
      wicker: '#B9844E',
      wickerTrim: '#8A5B30',
      crust: '#C67B36',
      glaze: '#DC8E3A',
      crumb: '#F6E7C8',
      linen: '#FFF6E5',
      ribbon: '#C93B4B',
      herb: '#3B8C5A',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    rustic_rye: {
      wicker: '#9C6B3F',
      wickerTrim: '#6E4726',
      crust: '#8C522B',
      glaze: '#A86432',
      crumb: '#E7D5B5',
      linen: '#F2E7D3',
      ribbon: '#3B6E5C',
      herb: '#2E6F40',
      brass: '#C49648',
      glow: '#FFB347'
    },
    brioche_honey: {
      wicker: '#CFA064',
      wickerTrim: '#9C6C3A',
      crust: '#D98B2B',
      glaze: '#F0A838',
      crumb: '#FFF2CC',
      linen: '#FFFBF0',
      ribbon: '#2F6FD6',
      herb: '#4E9A54',
      brass: '#E2B454',
      glow: '#FFAE34'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_sourdough;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basketW = basketWidth * S;
  const aspectZ = 0.70;
  const basketD = basketW * aspectZ;
  const basketH = 0.148 * S;
  const footH = 0.016 * S;
  const rimY = footH + basketH;
  const wallT = 0.019 * S;
  const innerFloorY = footH + 0.014 * S;
  const rBot = basketW * 0.37;
  const rMid = basketW * 0.46;
  const rTop = basketW * 0.50;
  const rInnerTop = rTop - wallT;

  const L = strictLayout({
    S,
    basketW,
    basketD,
    aspectZ,
    basketH,
    footH,
    rimY,
    wallT,
    innerFloorY,
    rBot,
    rMid,
    rTop,
    rInnerTop,
    loafCount,
    hasLinenAndGarnish
  });

  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker,
    roughness: 0.78,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matWickerTrim = makeMat('mat_basket_trim', 'secondary_trim', {
    color: pal.wickerTrim,
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'woven_basket'
  });
  const matCrust = makeMat('mat_loaf_crust', 'organic_skin', {
    color: pal.crust,
    roughness: 0.70,
    metalness: 0.02,
    aoMode: 'warm',
    microKind: 'cork'
  });
  const matGlaze = makeMat('mat_loaf_glaze', 'organic_skin', {
    color: pal.glaze,
    roughness: 0.16,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.18,
    aoMode: 'warm'
  });
  const matCrumb = makeMat('mat_loaf_crumb', 'primary_surface', {
    color: pal.crumb,
    roughness: 0.88,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matLinen = makeMat('mat_linen_cloth', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matRibbon = makeMat('mat_bakery_ribbon', 'cloth_accent', {
    color: ribbonHex,
    roughness: 0.62,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHerb = makeMat('mat_herb_garnish', 'organic_skin', {
    color: pal.herb,
    roughness: 0.36,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matCharmGlow = makeMat('mat_hearth_charm', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_sourdough;
    const rib = rHex(applied.accentColor, p.ribbon);
    const glw = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_trim) matByName.mat_basket_trim.color.set(p.wickerTrim);
    if (matByName.mat_loaf_crust) matByName.mat_loaf_crust.color.set(p.crust);
    if (matByName.mat_loaf_glaze) matByName.mat_loaf_glaze.color.set(p.glaze);
    if (matByName.mat_loaf_crumb) matByName.mat_loaf_crumb.color.set(p.crumb);
    if (matByName.mat_linen_cloth) matByName.mat_linen_cloth.color.set(p.linen);
    if (matByName.mat_bakery_ribbon) matByName.mat_bakery_ribbon.color.set(rib);
    if (matByName.mat_herb_garnish) matByName.mat_herb_garnish.color.set(p.herb);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_hearth_charm) {
      matByName.mat_hearth_charm.color.set(glw);
      setDayEmissive(matByName.mat_hearth_charm, glw, 0.14);
      setNightEmissive(matByName.mat_hearth_charm, glw, 1.35);
    }
  });

  const evalOuterX = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.footH) / L.basketH));
    return L.rBot + (L.rTop - L.rBot) * Math.pow(u, 0.72);
  };

  const basketGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot, L.footH],
    [L.rMid, L.footH + L.basketH * 0.45],
    [L.rTop, L.rimY],
    [L.rTop - L.wallT * 0.45, L.rimY + 0.008 * S],
    [L.rInnerTop, L.rimY],
    [L.rBot - L.wallT * 0.92, L.innerFloorY],
    [0, L.innerFloorY]
  ], 24, [1, 1, L.aspectZ]);
  const basketMesh = markNamedPart(makeMesh('woven_basket_shell', basketGeo, matWicker));
  basketMesh.userData._isConcave = true;
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const footPts = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    footPts.push([Math.cos(a) * (L.rBot + 0.003 * S), L.footH * 0.55, Math.sin(a) * (L.rBot + 0.003 * S) * L.aspectZ]);
  }
  const footRingGeo = makeTaperedTube(footPts, 0.011 * S, 24, 6, { closed: true });
  animGroup.add(markNamedPart(makeMesh('basket_foot_ring', footRingGeo, matWickerTrim)));
  footRingGeo.dispose();

  for (let strand = 0; strand < 2; strand++) {
    const braidPts = [];
    const phase = strand * Math.PI;
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const wave = Math.sin(a * 12 + phase);
      const rOff = L.rTop - L.wallT * 0.35 + wave * 0.005 * S;
      const yOff = L.rimY + 0.007 * S + Math.cos(a * 12 + phase) * 0.004 * S;
      braidPts.push([Math.cos(a) * rOff, yOff, Math.sin(a) * rOff * L.aspectZ]);
    }
    const braidGeo = makeTaperedTube(braidPts, 0.0125 * S, 32, 6, { closed: true });
    animGroup.add(markNamedPart(makeMesh(`basket_braided_rim_${strand + 1}`, braidGeo, strand === 0 ? matWickerTrim : matWicker)));
    braidGeo.dispose();
  }

  for (const [bIdx, frac] of [[1, 0.36], [2, 0.70]]) {
    const yBand = L.footH + L.basketH * frac;
    const rBand = evalOuterX(yBand) + 0.0045 * S;
    const bandPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      bandPts.push([Math.cos(a) * rBand, yBand, Math.sin(a) * rBand * L.aspectZ]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.0068 * S, 24, 6, { closed: true, profile: 'strap' });
    animGroup.add(makeMesh(`basket_weave_band_${bIdx}`, bandGeo, matWickerTrim));
    bandGeo.dispose();
  }

  for (let i = 0; i < 8; i++) {
    const ang = ((i + 0.5) / 8) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const stavePts = [];
    for (let k = 0; k <= 5; k++) {
      const y = L.footH + (k / 5) * L.basketH;
      const rx = evalOuterX(y) + 0.004 * S;
      stavePts.push([c * rx, y, s * rx * L.aspectZ]);
    }
    const staveGeo = makeTaperedTube(stavePts, 0.0055 * S, 8, 6, { profile: 'd_trim' });
    animGroup.add(makeMesh(`basket_stave_${i + 1}`, staveGeo, matWickerTrim));
    staveGeo.dispose();
  }

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hPts = [
      [sx * (L.rTop - 0.008 * S), L.rimY - 0.006 * S, -0.056 * S],
      [sx * (L.rTop + 0.032 * S), L.rimY + 0.036 * S, -0.036 * S],
      [sx * (L.rTop + 0.044 * S), L.rimY + 0.050 * S, 0],
      [sx * (L.rTop + 0.032 * S), L.rimY + 0.036 * S, 0.036 * S],
      [sx * (L.rTop - 0.008 * S), L.rimY - 0.006 * S, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(hPts, [0.009 * S, 0.011 * S, 0.0125 * S, 0.011 * S, 0.009 * S], 14, 7);
    animGroup.add(markNamedPart(makeMesh(`basket_handle_${sideTag}`, handleGeo, matWickerTrim)));
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4));
      const collar = makeMesh(`basket_handle_wrap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matWicker);
      collar.position.set(sx * (L.rTop - 0.003 * S), L.rimY - 0.004 * S, sz * 0.055 * S);
      animGroup.add(collar);
      collarGeo.dispose();

      const rivet = makeMesh(`basket_handle_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.rTop + 0.008 * S), L.rimY - 0.004 * S, sz * 0.055 * S);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const linerLift = L.hasLinenAndGarnish ? 0.008 * S : 0.0;
  if (L.hasLinenAndGarnish) {
    const linerGeo = makeLatheProfile([
      [0, L.innerFloorY + 0.005 * S],
      [L.rBot - L.wallT * 1.15, L.innerFloorY + 0.005 * S],
      [L.rInnerTop - 0.006 * S, L.rimY - 0.006 * S],
      [L.rInnerTop - 0.010 * S, L.rimY - 0.006 * S],
      [L.rBot - L.wallT * 1.25, L.innerFloorY + 0.010 * S],
      [0, L.innerFloorY + 0.010 * S]
    ], 20, [1, 1, L.aspectZ]);
    animGroup.add(markNamedPart(makeMesh('basket_linen_liner', linerGeo, matLinen)));
    linerGeo.dispose();

    const drapeFrontGeo = makeSubdividedSheet(0.155 * S, 0.105 * S, 0.006 * S, {
      segX: 8, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 1.14, curveZ: 0.018 * S, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const drapeFront = markNamedPart(makeMesh('linen_drape_front', drapeFrontGeo, matLinen));
    drapeFront.position.set(-0.075 * S, L.rimY + 0.014 * S, L.rTop * L.aspectZ + 0.008 * S);
    drapeFront.rotation.set(-0.18, -0.24, 0.06);
    animGroup.add(drapeFront);
    drapeFrontGeo.dispose();

    const drapeBackGeo = makeSubdividedSheet(0.145 * S, 0.095 * S, 0.006 * S, {
      segX: 8, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 1.12, curveZ: 0.016 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const drapeBack = makeMesh('linen_drape_back', drapeBackGeo, matLinen);
    drapeBack.position.set(0.072 * S, L.rimY + 0.014 * S, -(L.rTop * L.aspectZ + 0.008 * S));
    drapeBack.rotation.set(-0.16, Math.PI - 0.22, -0.05);
    animGroup.add(drapeBack);
    drapeBackGeo.dispose();
  }

  const loafBaseY = L.innerFloorY + linerLift + 0.058 * S;
  const rHero = Math.min(L.rInnerTop * 0.44, 0.088 * S);
  const heroX = L.loafCount === 1 ? 0 : -L.rInnerTop * 0.20;
  const heroZ = L.loafCount === 1 ? 0 : 0.010 * S;
  const heroYaw = L.loafCount === 1 ? 0.08 : 0.16 + (rand() - 0.5) * 0.06;

  const heroLoafGeo = makeSmoothBlob(rHero, {
    wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.6, scaleX: 1.56, scaleY: 0.84, scaleZ: 0.96, seed: 11
  });
  const heroLoaf = markNamedPart(makeMesh('artisan_hero_loaf', heroLoafGeo, matCrust));
  heroLoaf.position.set(heroX, loafBaseY + 0.022 * S, heroZ);
  heroLoaf.rotation.set(0.04, heroYaw, -0.04);
  animGroup.add(heroLoaf);
  heroLoafGeo.dispose();

  const glazeGeo = makeSmoothBlob(rHero * 0.84, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.4, scaleX: 1.44, scaleY: 0.44, scaleZ: 0.78, seed: 19
  });
  const heroGlaze = makeMesh('hero_loaf_glaze_crown', glazeGeo, matGlaze);
  heroGlaze.position.set(heroX, loafBaseY + 0.022 * S + rHero * 0.48, heroZ);
  heroGlaze.rotation.set(0.04, heroYaw, -0.04);
  animGroup.add(heroGlaze);
  glazeGeo.dispose();

  for (let si = -1; si <= 1; si++) {
    const sx = si * rHero * 0.56;
    const scorePts = [
      [sx - rHero * 0.16, rHero * 0.64, -rHero * 0.34],
      [sx, rHero * 0.76, 0],
      [sx + rHero * 0.16, rHero * 0.64, rHero * 0.34]
    ];
    const scoreGeo = makeTaperedTube(scorePts, [0.004 * S, 0.010 * S, 0.004 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
    const scoreMesh = makeMesh(`hero_loaf_score_${si + 2}`, scoreGeo, matCrumb);
    scoreMesh.position.copy(heroLoaf.position);
    scoreMesh.rotation.copy(heroLoaf.rotation);
    animGroup.add(scoreMesh);
    scoreGeo.dispose();
  }

  const seedGeo = new THREE.SphereGeometry(0.0042 * S, 6, 4);
  for (const [si, sx, sy, sz] of [
    [1, -0.045, 0.74, 0.024],
    [2, 0.015, 0.78, -0.022],
    [3, 0.056, 0.72, 0.016],
    [4, -0.018, 0.77, -0.014],
    [5, 0.034, 0.75, 0.028]
  ]) {
    const seed = makeMesh(`loaf_sesame_seed_${si}`, seedGeo, matCrumb, false);
    seed.position.set(heroX + sx * S, loafBaseY + 0.022 * S + rHero * sy, heroZ + sz * S);
    seed.scale.set(1.3, 0.55, 0.85);
    animGroup.add(seed);
  }
  seedGeo.dispose();

  if (L.loafCount >= 2) {
    const rBoule = Math.min(L.rInnerTop * 0.34, 0.068 * S);
    const bouleX = L.rInnerTop * 0.36;
    const bouleZ = -0.018 * S;
    const bouleY = loafBaseY + 0.018 * S;
    const bouleGeo = makeSmoothBlob(rBoule, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.8, scaleX: 1.08, scaleY: 0.86, scaleZ: 1.02, seed: 23
    });
    const bouleMesh = markNamedPart(makeMesh('artisan_round_boule', bouleGeo, matCrust));
    bouleMesh.position.set(bouleX, bouleY, bouleZ);
    bouleMesh.rotation.set(-0.08, -0.26, 0.14);
    animGroup.add(bouleMesh);
    bouleGeo.dispose();

    const bouleGlazeGeo = makeSmoothBlob(rBoule * 0.80, {
      wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.5, scaleX: 0.96, scaleY: 0.42, scaleZ: 0.90, seed: 29
    });
    const bouleGlaze = makeMesh('boule_glaze_crown', bouleGlazeGeo, matGlaze);
    bouleGlaze.position.set(bouleX, bouleY + rBoule * 0.48, bouleZ);
    bouleGlaze.rotation.copy(bouleMesh.rotation);
    animGroup.add(bouleGlaze);
    bouleGlazeGeo.dispose();

    for (const [ci, rotY] of [[1, 0.45], [2, 2.02]]) {
      const cPts = [
        [-rBoule * 0.44, rBoule * 0.66, 0],
        [0, rBoule * 0.78, 0],
        [rBoule * 0.44, rBoule * 0.66, 0]
      ];
      const cGeo = makeTaperedTube(cPts, [0.0035 * S, 0.0085 * S, 0.0035 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
      const cMesh = makeMesh(`boule_cross_score_${ci}`, cGeo, matCrumb);
      cMesh.position.copy(bouleMesh.position);
      cMesh.rotation.set(-0.08, rotY, 0.14);
      animGroup.add(cMesh);
      cGeo.dispose();
    }
  }

  if (L.loafCount >= 3) {
    const rollPts = [
      [-0.068 * S, 0.0, 0.018 * S],
      [-0.034 * S, 0.010 * S, -0.012 * S],
      [0.0, 0.016 * S, -0.020 * S],
      [0.034 * S, 0.010 * S, -0.012 * S],
      [0.068 * S, 0.0, 0.018 * S]
    ];
    const rollGeo = makeTaperedTube(rollPts, [0.014 * S, 0.026 * S, 0.033 * S, 0.026 * S, 0.014 * S], 14, 8);
    const rollMesh = markNamedPart(makeMesh('brioche_crescent_roll', rollGeo, matGlaze));
    rollMesh.position.set(L.rInnerTop * 0.18, loafBaseY + 0.056 * S, L.rInnerTop * L.aspectZ * 0.34);
    rollMesh.rotation.set(0.24, -0.32, -0.10);
    animGroup.add(rollMesh);
    rollGeo.dispose();
  }

  if (L.hasLinenAndGarnish) {
    const maxFrontZ = L.rTop * L.aspectZ;
    const tagZ = maxFrontZ + 0.014 * S;
    const tagY = L.rimY - 0.044 * S;

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5));
    const tagMesh = markNamedPart(makeMesh('bakery_front_tag', tagGeo, matCrumb));
    tagMesh.position.set(0.036 * S, tagY, tagZ);
    tagMesh.rotation.set(-0.08, 0.08, -0.05);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_bakery_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8A5B30';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#6E4726';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH LOAF', w * 0.5, h * 0.44, w - 36);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('ARTISAN BAKERY', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('bakery_tag_label', tagMesh, matTagDecal, [0.086 * S, 0.046 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const tiePts = [
      [0.036 * S, L.rimY + 0.012 * S, maxFrontZ - 0.008 * S],
      [0.036 * S, L.rimY + 0.002 * S, tagZ - 0.002 * S],
      [0.036 * S, tagY + 0.024 * S, tagZ]
    ];
    const tieGeo = makeTaperedTube(tiePts, 0.005 * S, 8, 6);
    animGroup.add(makeMesh('bakery_tag_twine', tieGeo, matRibbon));
    tieGeo.dispose();

    for (const sx of [-1, 1]) {
      const bowPts = [
        [0.036 * S, L.rimY + 0.006 * S, tagZ - 0.002 * S],
        [0.036 * S + sx * 0.028 * S, L.rimY + 0.022 * S, tagZ + 0.008 * S],
        [0.036 * S + sx * 0.036 * S, L.rimY - 0.004 * S, tagZ + 0.010 * S],
        [0.036 * S, L.rimY + 0.004 * S, tagZ - 0.002 * S]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.006 * S, 10, 6, { profile: 'ribbon', aspect: 0.55 });
      animGroup.add(makeMesh(`bakery_ribbon_bow_${sx > 0 ? 'l' : 'r'}`, bowGeo, matRibbon));
      bowGeo.dispose();
    }

    const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
    const charmMesh = markNamedPart(makeMesh('bakery_hearth_charm', charmGeo, matCharmGlow, false));
    charmMesh.position.set(0.036 * S, L.rimY + 0.005 * S, tagZ + 0.006 * S);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    const stemPts = [
      [heroX + rHero * 0.65, loafBaseY + 0.055 * S, heroZ + 0.030 * S],
      [heroX + rHero * 0.82, loafBaseY + 0.088 * S, heroZ + 0.048 * S],
      [heroX + rHero * 0.98, loafBaseY + 0.112 * S, heroZ + 0.062 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0035 * S, 0.003 * S, 0.002 * S], 8, 5);
    animGroup.add(markNamedPart(makeMesh('rosemary_stem', stemGeo, matHerb)));
    stemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.011 * S, { wSeg: 6, hSeg: 5, amp: 0.04, freq: 2.0, scaleX: 0.45, scaleY: 1.55, scaleZ: 0.35, seed: 31 });
    for (let li = 0; li < 4; li++) {
      const t = 0.28 + li * 0.20;
      const side = li % 2 === 0 ? 1 : -1;
      const leaf = makeMesh(`rosemary_leaf_${li + 1}`, leafGeo, matHerb);
      leaf.position.set(
        heroX + rHero * (0.65 + 0.33 * t),
        loafBaseY + (0.055 + 0.057 * t) * S,
        heroZ + (0.030 + 0.032 * t) * S
      );
      leaf.rotation.set(0.45 * side, 0.35 * side, -0.65 + 0.35 * side);
      animGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.rimY * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_loaf_basket',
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