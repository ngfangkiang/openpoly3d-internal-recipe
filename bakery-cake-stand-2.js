// Asset: bakery_cake_stand | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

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
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_display', 'customizable_colorway'],
  sceneTags: ['bakery', 'cake', 'stand', 'pastry', 'dessert', 'food', 'cafe', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of cake stand for carrying, cafe counter placement, or tabletop display'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_cream',
      options: ['strawberry_cream', 'matcha_gold', 'chocolate_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platterRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.19,
      min: 0.15,
      max: 0.24,
      step: 0.01
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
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
      label: 'Strawberry Cream Patisserie',
      values: { colorway: 'strawberry_cream', accentColor: '', platterRadius: 0.19, tierCount: 2, hasGlassDome: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Petite Matcha Counter Cake',
      values: { colorway: 'matcha_gold', accentColor: '', platterRadius: 0.15, tierCount: 1, hasGlassDome: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chocolate Celebration',
      values: { colorway: 'chocolate_berry', accentColor: '', platterRadius: 0.24, tierCount: 2, hasGlassDome: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Evening Showcase',
      values: { colorway: 'strawberry_cream', accentColor: '#FF9E2C', platterRadius: 0.20, tierCount: 2, hasGlassDome: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Single-Tier Matcha Cloche',
      values: { colorway: 'matcha_gold', accentColor: '#FF3B6B', platterRadius: 0.22, tierCount: 1, hasGlassDome: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bakery_croissant_basket',
    'artisan_espresso_cup',
    'macaron_gift_tower',
    'cafe_pastry_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_cream', 'matcha_gold', 'chocolate_berry'], 'strawberry_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platterRadius = clamp(options.platterRadius, 0.15, 0.24, 0.19);
  const tierCount = clampInt(options.tierCount, 1, 2, 2);
  const hasGlassDome = options.hasGlassDome !== undefined ? Boolean(options.hasGlassDome) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, platterRadius, tierCount, hasGlassDome, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    strawberry_cream: {
      stand: '#FFF6E5',
      brass: '#D4A24C',
      sponge: '#E8B878',
      frosting: '#FFF1F2',
      glaze: '#D9385A',
      macaron: '#FF9EBB',
      flame: '#FF9E2C'
    },
    matcha_gold: {
      stand: '#F3EFE6',
      brass: '#DFB15B',
      sponge: '#C8D69B',
      frosting: '#EEF4DC',
      glaze: '#4D8B55',
      macaron: '#F2C97D',
      flame: '#FFB74D'
    },
    chocolate_berry: {
      stand: '#E8DFD3',
      brass: '#C99642',
      sponge: '#6E412A',
      frosting: '#F5E4D0',
      glaze: '#4A2518',
      macaron: '#C93B4B',
      flame: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
  const glazeHex = resolveHex(accentColor, pal.glaze);
  const flameHex = resolveHex(accentColor, pal.flame);

  const rPlatter = platterRadius * S;
  const rFoot = rPlatter * 0.62;
  const pedestalH = 0.145 * S;
  const platterDeckY = pedestalH + 0.016 * S;
  const doilyTopY = platterDeckY + 0.007 * S;
  const rCake1 = rPlatter * 0.66;
  const hCake1 = 0.098 * S;
  const tier1TopY = doilyTopY + hCake1;
  const rCake2 = rCake1 * 0.63;
  const hCake2 = 0.072 * S;
  const cakeTopY = tierCount >= 2 ? tier1TopY + hCake2 : tier1TopY;
  const rDome = rPlatter * 0.89;
  const domeTopY = cakeTopY + 0.115 * S;

  const L = strictLayout({
    S, rPlatter, rFoot, pedestalH, platterDeckY, doilyTopY,
    rCake1, hCake1, tier1TopY, rCake2, hCake2, cakeTopY,
    rDome, domeTopY, tierCount, hasGlassDome
  });

  const matStand = makeMat('mat_cake_stand_ceramic', 'primary_surface', {
    color: pal.stand, roughness: 0.42, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matBrass = makeMat('mat_cake_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.82, metalness: 0.0, aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_cake_frosting', 'organic_skin', {
    color: pal.frosting, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_cake_glaze', 'secondary_trim', {
    color: glazeHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12
  });
  const matMacaron = makeMat('mat_cake_macaron', 'organic_skin', {
    color: pal.macaron, roughness: 0.50, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_cake_mint', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.64, metalness: 0.0
  });
  const matDoily = makeMat('mat_cake_doily', 'cloth_accent', {
    color: '#FFFDF7', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_cake_cloche_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_cake_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.04,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.28,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
    const gHex = rHex(applied.accentColor, p.glaze);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_cake_stand_ceramic) matByName.mat_cake_stand_ceramic.color.set(p.stand);
    if (matByName.mat_cake_stand_brass) matByName.mat_cake_stand_brass.color.set(p.brass);
    if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
    if (matByName.mat_cake_frosting) matByName.mat_cake_frosting.color.set(p.frosting);
    if (matByName.mat_cake_glaze) matByName.mat_cake_glaze.color.set(gHex);
    if (matByName.mat_cake_macaron) matByName.mat_cake_macaron.color.set(p.macaron);
    if (matByName.mat_cake_candle_flame) {
      matByName.mat_cake_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_cake_candle_flame, fHex, 0.28);
      setNightEmissive(matByName.mat_cake_candle_flame, fHex, 1.45);
    }
  });

  // --- Primary: Turned Ceramic Pedestal & Scalloped Platter ---
  const pedGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.02, 0.012 * S],
    [L.rFoot * 0.90, 0.028 * S],
    [L.rFoot * 0.56, 0.044 * S],
    [L.rFoot * 0.34, 0.068 * S],
    [L.rFoot * 0.44, 0.088 * S],
    [L.rFoot * 0.30, 0.112 * S],
    [L.rFoot * 0.54, L.pedestalH - 0.012 * S],
    [L.rPlatter * 0.96, L.pedestalH],
    [L.rPlatter * 1.03, L.platterDeckY + 0.008 * S],
    [L.rPlatter * 0.97, L.platterDeckY + 0.012 * S],
    [L.rPlatter * 0.90, L.platterDeckY],
    [0, L.platterDeckY]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('cake_stand_pedestal', pedGeo, matStand)));
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.36, 0.078 * S],
    [L.rFoot * 0.49, 0.082 * S],
    [L.rFoot * 0.49, 0.094 * S],
    [L.rFoot * 0.36, 0.098 * S]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('cake_stand_brass_collar', collarGeo, matBrass)));
  collarGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlatter * 0.97, L.pedestalH + 0.002 * S],
    [L.rPlatter * 1.045, L.platterDeckY + 0.006 * S],
    [L.rPlatter * 1.02, L.platterDeckY + 0.015 * S],
    [L.rPlatter * 0.96, L.platterDeckY + 0.014 * S]
  ], 22));
  animGroup.add(makeMesh('cake_platter_brass_rim', rimBandGeo, matBrass));
  rimBandGeo.dispose();

  const doilyGeo = makeLatheProfile([
    [0, L.platterDeckY + 0.001 * S],
    [L.rCake1 * 1.15, L.platterDeckY + 0.001 * S],
    [L.rCake1 * 1.18, L.doilyTopY],
    [0, L.doilyTopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cake_paper_doily', doilyGeo, matDoily)));
  doilyGeo.dispose();

  // --- Secondary: Tier 1 Frosted Cake + Filling + Glaze Drips + Piping ---
  const tier1Geo = makeLatheProfile([
    [0, L.doilyTopY - 0.003 * S],
    [L.rCake1 * 0.96, L.doilyTopY - 0.003 * S],
    [L.rCake1, L.doilyTopY + 0.012 * S],
    [L.rCake1, L.tier1TopY - 0.012 * S],
    [L.rCake1 * 0.95, L.tier1TopY],
    [0, L.tier1TopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cake_tier1_body', tier1Geo, matSponge)));
  tier1Geo.dispose();

  const fill1Geo = makeLatheProfile([
    [L.rCake1 * 0.98, L.doilyTopY + L.hCake1 * 0.42],
    [L.rCake1 + 0.006 * S, L.doilyTopY + L.hCake1 * 0.48],
    [L.rCake1 + 0.006 * S, L.doilyTopY + L.hCake1 * 0.56],
    [L.rCake1 * 0.98, L.doilyTopY + L.hCake1 * 0.62]
  ], 20);
  animGroup.add(makeMesh('cake_tier1_filling', fill1Geo, matFrosting));
  fill1Geo.dispose();

  const glaze1Geo = makeLatheProfile([
    [0, L.tier1TopY - 0.006 * S],
    [L.rCake1 + 0.006 * S, L.tier1TopY - 0.012 * S],
    [L.rCake1 + 0.007 * S, L.tier1TopY + 0.004 * S],
    [L.rCake1 * 0.94, L.tier1TopY + 0.011 * S],
    [0, L.tier1TopY + 0.011 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('cake_tier1_glaze', glaze1Geo, matGlaze)));
  glaze1Geo.dispose();

  const dripGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.2, scaleX: 0.78, scaleY: 2.35, scaleZ: 0.68, seed: 11 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.18;
    const lenScale = 0.72 + (i % 3) * 0.24;
    const drip = makeMesh(`cake_tier1_drip_${i + 1}`, dripGeo, matGlaze);
    drip.position.set(
      Math.cos(a) * (L.rCake1 + 0.003 * S),
      L.tier1TopY - 0.016 * S * lenScale,
      Math.sin(a) * (L.rCake1 + 0.003 * S)
    );
    drip.rotation.y = -a;
    drip.scale.set(1.0, lenScale, 1.0);
    animGroup.add(drip);
  }

  const rosetteGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.6, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.08, seed: 23 });
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const ros = makeMesh(`cake_base_piping_${i + 1}`, rosetteGeo, matFrosting);
    ros.position.set(
      Math.cos(a) * (L.rCake1 + 0.005 * S),
      L.doilyTopY + 0.009 * S,
      Math.sin(a) * (L.rCake1 + 0.005 * S)
    );
    ros.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
    animGroup.add(ros);
  }

  // --- Secondary: Optional Tier 2 Upper Cake ---
  if (L.tierCount >= 2) {
    const tier2Geo = makeLatheProfile([
      [0, L.tier1TopY + 0.004 * S],
      [L.rCake2 * 0.96, L.tier1TopY + 0.004 * S],
      [L.rCake2, L.tier1TopY + 0.018 * S],
      [L.rCake2, L.cakeTopY - 0.010 * S],
      [L.rCake2 * 0.94, L.cakeTopY],
      [0, L.cakeTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('cake_tier2_body', tier2Geo, matFrosting)));
    tier2Geo.dispose();

    const glaze2Geo = makeLatheProfile([
      [0, L.cakeTopY - 0.005 * S],
      [L.rCake2 + 0.005 * S, L.cakeTopY - 0.010 * S],
      [L.rCake2 + 0.006 * S, L.cakeTopY + 0.004 * S],
      [L.rCake2 * 0.93, L.cakeTopY + 0.010 * S],
      [0, L.cakeTopY + 0.010 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('cake_tier2_glaze', glaze2Geo, matGlaze)));
    glaze2Geo.dispose();

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.35;
      const lenScale = 0.65 + (i % 2) * 0.25;
      const drip = makeMesh(`cake_tier2_drip_${i + 1}`, dripGeo, matGlaze);
      drip.position.set(
        Math.cos(a) * (L.rCake2 + 0.003 * S),
        L.cakeTopY - 0.014 * S * lenScale,
        Math.sin(a) * (L.rCake2 + 0.003 * S)
      );
      drip.rotation.y = -a;
      drip.scale.set(0.85, lenScale * 0.85, 0.85);
      animGroup.add(drip);
    }

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const ros = makeMesh(`cake_tier2_piping_${i + 1}`, rosetteGeo, matFrosting);
      ros.position.set(
        Math.cos(a) * (L.rCake2 + 0.004 * S),
        L.tier1TopY + 0.014 * S,
        Math.sin(a) * (L.rCake2 + 0.004 * S)
      );
      ros.scale.setScalar(0.82);
      animGroup.add(ros);
    }
  }
  dripGeo.dispose();

  // --- Tertiary: Berries, Mint Leaves, Candle Topper & Side Macaron ---
  const berryGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92, seed: 31 });
  const leafGeo = makeBeveledExtrude(
    [[0, 0], [0.012 * S, 0.010 * S], [0.009 * S, 0.026 * S], [0, 0.036 * S], [-0.009 * S, 0.026 * S], [-0.012 * S, 0.010 * S]],
    0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );

  const rRingBerry = L.tierCount >= 2 ? (L.rCake2 + L.rCake1) * 0.52 : L.rCake1 * 0.62;
  const yRingBerry = L.tier1TopY + 0.020 * S;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.25;
    const bx = Math.cos(a) * rRingBerry;
    const bz = Math.sin(a) * rRingBerry;
    const berry = makeMesh(`cake_ring_berry_${i + 1}`, berryGeo, matGlaze);
    berry.position.set(bx, yRingBerry, bz);
    berry.rotation.set(0.18 + (rand() - 0.5) * 0.14, a, (rand() - 0.5) * 0.14);
    animGroup.add(berry);

    if (i % 2 === 0) {
      const leaf = makeMesh(`cake_ring_leaf_${i + 1}`, leafGeo, matLeaf);
      leaf.position.set(bx * 0.94, L.tier1TopY + 0.013 * S, bz * 0.94);
      leaf.rotation.set(-1.12, -a + Math.PI * 0.5, 0.12);
      animGroup.add(leaf);
    }
  }

  const topSwirl = makeMesh('cake_top_swirl', rosetteGeo, matFrosting);
  topSwirl.position.set(0, L.cakeTopY + 0.018 * S, 0);
  topSwirl.scale.set(1.85, 1.35, 1.85);
  animGroup.add(topSwirl);
  rosetteGeo.dispose();

  for (const [bi, bx, bz, rotZ] of [[1, 0.024, 0.012, -0.25], [2, -0.022, 0.016, 0.22], [3, -0.004, -0.025, 0.10]]) {
    const b = makeMesh(`cake_crown_berry_${bi}`, berryGeo, matGlaze);
    b.position.set(bx * S, L.cakeTopY + 0.026 * S, bz * S);
    b.rotation.set(0.15, bi * 1.4, rotZ);
    b.scale.setScalar(0.90);
    animGroup.add(b);
  }
  berryGeo.dispose();

  for (const [li, la] of [[1, 0.6], [2, 3.6]]) {
    const lf = makeMesh(`cake_crown_leaf_${li}`, leafGeo, matLeaf);
    lf.position.set(Math.cos(la) * 0.022 * S, L.cakeTopY + 0.014 * S, Math.sin(la) * 0.022 * S);
    lf.rotation.set(-1.05, -la + Math.PI * 0.5, 0.08);
    animGroup.add(lf);
  }
  leafGeo.dispose();

  // Miniature Celebration Candle Topper (provides warm nightMode focal glow)
  const holderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.cakeTopY + 0.016 * S],
    [0.014 * S, L.cakeTopY + 0.016 * S],
    [0.010 * S, L.cakeTopY + 0.032 * S],
    [0, L.cakeTopY + 0.032 * S]
  ], 12));
  animGroup.add(makeMesh('cake_candle_holder', holderGeo, matBrass));
  holderGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, L.cakeTopY + 0.028 * S],
    [0.0085 * S, L.cakeTopY + 0.028 * S],
    [0.008 * S, L.cakeTopY + 0.068 * S],
    [0, L.cakeTopY + 0.070 * S]
  ], 10);
  animGroup.add(markNamedPart(makeMesh('cake_candle_wax', waxGeo, matFrosting)));
  waxGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, L.cakeTopY + 0.068 * S],
    [0.009 * S, L.cakeTopY + 0.078 * S],
    [0.005 * S, L.cakeTopY + 0.092 * S],
    [0, L.cakeTopY + 0.100 * S]
  ], 10);
  animGroup.add(markNamedPart(makeMesh('cake_candle_flame', flameGeo, matFlame, false)));
  flameGeo.dispose();

  // Asymmetric Focal Accent: Playful Macaron Resting on Front-Right Platter Rim
  const macGroup = makeGroup('cake_side_macaron_group');
  const macShellGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.022 * S, 0.006 * S], [0.016 * S, 0.011 * S], [0, 0.012 * S]
  ], 14);
  const macBot = makeMesh('cake_macaron_bot', macShellGeo, matMacaron);
  macBot.rotation.x = Math.PI;
  macBot.position.y = 0.011 * S;
  macGroup.add(macBot);
  const macFill = makeMesh('cake_macaron_fill', makeLatheProfile([[0, 0.010 * S], [0.020 * S, 0.010 * S], [0.020 * S, 0.017 * S], [0, 0.017 * S]], 14), matFrosting);
  macGroup.add(macFill);
  const macTop = makeMesh('cake_macaron_top', macShellGeo, matMacaron);
  macTop.position.y = 0.016 * S;
  macGroup.add(macTop);
  macShellGeo.dispose();
  macGroup.position.set(L.rCake1 * 0.88, L.platterDeckY + 0.002 * S, L.rCake1 * 0.78);
  macGroup.rotation.set(0.08, -0.45, -0.14);
  animGroup.add(macGroup);

  // --- Optional Glass Cloche Dome + Brass Finial Handle ---
  if (L.hasGlassDome) {
    const domePts = [];
    const domeH = L.domeTopY - L.platterDeckY;
    for (let k = 0; k <= 10; k++) {
      const t = k / 10;
      const y = L.platterDeckY + domeH * (t < 0.55 ? t : 0.55 + 0.45 * Math.sin(((t - 0.55) / 0.45) * Math.PI * 0.5));
      const r = t < 0.55
        ? L.rDome * (1.0 - 0.03 * (t / 0.55))
        : L.rDome * 0.97 * Math.cos(((t - 0.55) / 0.45) * Math.PI * 0.5);
      domePts.push([Math.max(0, r), y]);
    }
    const domeGeo = makeLatheProfile(domePts, 24);
    animGroup.add(markNamedPart(makeMesh('bakery_glass_dome', domeGeo, matGlass, false)));
    domeGeo.dispose();

    const domeRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rDome - 0.004 * S, L.platterDeckY + 0.002 * S],
      [L.rDome + 0.006 * S, L.platterDeckY + 0.002 * S],
      [L.rDome + 0.006 * S, L.platterDeckY + 0.014 * S],
      [L.rDome - 0.004 * S, L.platterDeckY + 0.014 * S]
    ], 22));
    animGroup.add(makeMesh('bakery_dome_brass_rim', domeRimGeo, matBrass));
    domeRimGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.domeTopY - 0.004 * S],
      [0.022 * S, L.domeTopY - 0.004 * S],
      [0.012 * S, L.domeTopY + 0.010 * S],
      [0.024 * S, L.domeTopY + 0.028 * S],
      [0.018 * S, L.domeTopY + 0.044 * S],
      [0, L.domeTopY + 0.048 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('bakery_dome_finial', finialGeo, matBrass)));
    finialGeo.dispose();
  }

  // --- Front Pedestal Bakery Nameplate with Canvas Decal ---
  const plaqueGroup = makeGroup('bakery_plaque_group');
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('bakery_plaque_frame', plaqueGeo, matBrass));
  plaqueGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99642';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PATISSERIE', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bakery_plaque_decal', plaqueMesh, matPlaqueDecal, [0.084 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: plaqueGroup
  });
  plaqueGroup.position.set(0, 0.024 * S, L.rFoot * 0.88);
  plaqueGroup.rotation.x = -0.34;
  animGroup.add(plaqueGroup);

  addSocket('pickup_center', animGroup, [0, L.platterDeckY + 0.04 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bakery_cake_stand',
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