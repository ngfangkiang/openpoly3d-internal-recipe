// Asset: celebration_birthday_cake | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'celebration_birthday_cake',
  name: 'Celebration Birthday Cake',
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
  affordances: ['collectible_pickup', 'consumable_food', 'festive_prop', 'customizable_colorway'],
  sceneTags: ['birthday', 'cake', 'dessert', 'food', 'party', 'celebration', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying, serving, or table placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'strawberry_cream',
      options: ['strawberry_cream', 'dark_chocolate', 'matcha_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    layerCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    candleCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 2
    },
    hasFestiveTopper: {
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
      label: 'Strawberry Cream Tiered Cake',
      values: { colorway: 'strawberry_cream', accentColor: '', layerCount: 2, candleCount: 5, hasFestiveTopper: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Matcha Single Tier',
      values: { colorway: 'matcha_berry', accentColor: '', layerCount: 1, candleCount: 3, hasFestiveTopper: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chocolate Celebration',
      values: { colorway: 'dark_chocolate', accentColor: '', layerCount: 2, candleCount: 7, hasFestiveTopper: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Midnight Wish',
      values: { colorway: 'dark_chocolate', accentColor: '#FF9E2C', layerCount: 2, candleCount: 5, hasFestiveTopper: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Festive Matcha Party Cake',
      values: { colorway: 'matcha_berry', accentColor: '#FF3B6B', layerCount: 1, candleCount: 7, hasFestiveTopper: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'strawberry_cupcake_trio',
    'festive_party_gift_box',
    'ceramic_teapot_set',
    'layered_berry_pie'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferPropVfxRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['strawberry_cream', 'dark_chocolate', 'matcha_berry'], 'strawberry_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const layerCount = clampInt(options.layerCount, 1, 2, 2);
  const candleCount = clampInt(options.candleCount, 3, 7, 5);
  const hasFestiveTopper = options.hasFestiveTopper !== undefined ? Boolean(options.hasFestiveTopper) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, layerCount, candleCount, hasFestiveTopper, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: 'rare'
  });

  const PALETTES = {
    strawberry_cream: {
      sponge: '#F3CFA0',
      cream: '#FFF7EB',
      glaze: '#F06B8A',
      filling: '#FF9BB3',
      stand: '#F7F3EC',
      gold: '#D4A24C',
      berry: '#D62839',
      leaf: '#3E8E4B',
      candleA: '#56B4E9',
      candleB: '#FF8A80',
      bunting: '#E84A6F',
      flame: '#FFAE34',
      plaque: '#5C3420',
      macaron: '#FF9EBB'
    },
    dark_chocolate: {
      sponge: '#5E3824',
      cream: '#F5E4CA',
      glaze: '#381E14',
      filling: '#C68B59',
      stand: '#EFE8DC',
      gold: '#E2B44C',
      berry: '#C92A3E',
      leaf: '#3A7D44',
      candleA: '#E6B84C',
      candleB: '#D94F5C',
      bunting: '#D4A24C',
      flame: '#FF9E2C',
      plaque: '#F2DFC4',
      macaron: '#D98A4E'
    },
    matcha_berry: {
      sponge: '#7EA85B',
      cream: '#FBF7EA',
      glaze: '#4E7D38',
      filling: '#D8E8B8',
      stand: '#F4F2EC',
      gold: '#D4A24C',
      berry: '#D6324B',
      leaf: '#2E6F40',
      candleA: '#F29CB0',
      candleB: '#FFD166',
      bunting: '#FF6B8A',
      flame: '#FFB636',
      plaque: '#473022',
      macaron: '#A4CC78'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.strawberry_cream;
  const flameHex = resolveHex(accentColor, pal.flame);

  const standH = 0.088 * S;
  const rStandBase = 0.118 * S;
  const rStandStem = 0.036 * S;
  const rPlatter = 0.228 * S;
  const platterTopY = standH;
  const rTier1 = 0.168 * S;
  const tier1H = 0.112 * S;
  const tier1TopY = platterTopY + tier1H;
  const rTier2 = 0.112 * S;
  const tier2H = 0.092 * S;
  const tier2TopY = tier1TopY + tier2H;
  const rTopTier = layerCount === 2 ? rTier2 : rTier1;
  const topSurfaceY = (layerCount === 2 ? tier2TopY : tier1TopY) + 0.012 * S;
  const rCandle = 0.011 * S;
  const candleH = 0.082 * S;
  const rBerry = 0.022 * S;

  const L = strictLayout({
    S, standH, rStandBase, rStandStem, rPlatter, platterTopY,
    rTier1, tier1H, tier1TopY, rTier2, tier2H, tier2TopY,
    rTopTier, topSurfaceY, rCandle, candleH, rBerry,
    layerCount, candleCount, hasFestiveTopper
  });

  const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.84, metalness: 0.0, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
  });
  const matCream = makeMat('mat_cake_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.56, metalness: 0.0, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.0
  });
  const matFilling = makeMat('mat_cake_filling', 'organic_skin', {
    color: pal.filling, roughness: 0.46, metalness: 0.0, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_cake_glaze', 'primary_surface', {
    color: pal.glaze, roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matStand = makeMat('mat_cake_stand', 'secondary_trim', {
    color: pal.stand, roughness: 0.28, metalness: 0.10
  });
  const matGold = makeMat('mat_cake_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBerry = makeMat('mat_cake_berry', 'organic_skin', {
    color: pal.berry, roughness: 0.20, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_cake_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.68, metalness: 0.0
  });
  const matCandleA = makeMat('mat_cake_candle_a', 'secondary_trim', {
    color: pal.candleA, roughness: 0.42, metalness: 0.02
  });
  const matCandleB = makeMat('mat_cake_candle_b', 'secondary_trim', {
    color: pal.candleB, roughness: 0.42, metalness: 0.02
  });
  const matWick = makeMat('mat_cake_wick', 'wood_natural', {
    color: '#2B2420', roughness: 0.88, metalness: 0.0
  });
  const matBunting = makeMat('mat_cake_bunting', 'cloth_accent', {
    color: pal.bunting, roughness: 0.64, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlaque = makeMat('mat_cake_plaque', 'wood_natural', {
    color: pal.plaque, roughness: 0.34, metalness: 0.04
  });
  const matMacaron = makeMat('mat_cake_macaron', 'organic_skin', {
    color: pal.macaron, roughness: 0.48, metalness: 0.0, aoMode: 'warm'
  });
  const matFlame = makeMat('mat_cake_flame', 'emissive_core', {
    color: flameHex, roughness: 0.10, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matFlame, {
    pulseHz: roleProfile.materialEffects.pulseHz || 2.1,
    pulseAmpRange: [0.84, 1.16]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.strawberry_cream;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
    if (matByName.mat_cake_cream) matByName.mat_cake_cream.color.set(p.cream);
    if (matByName.mat_cake_filling) matByName.mat_cake_filling.color.set(p.filling);
    if (matByName.mat_cake_glaze) matByName.mat_cake_glaze.color.set(p.glaze);
    if (matByName.mat_cake_stand) matByName.mat_cake_stand.color.set(p.stand);
    if (matByName.mat_cake_gold) matByName.mat_cake_gold.color.set(p.gold);
    if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(p.berry);
    if (matByName.mat_cake_leaf) matByName.mat_cake_leaf.color.set(p.leaf);
    if (matByName.mat_cake_candle_a) matByName.mat_cake_candle_a.color.set(p.candleA);
    if (matByName.mat_cake_candle_b) matByName.mat_cake_candle_b.color.set(p.candleB);
    if (matByName.mat_cake_bunting) matByName.mat_cake_bunting.color.set(p.bunting);
    if (matByName.mat_cake_plaque) matByName.mat_cake_plaque.color.set(p.plaque);
    if (matByName.mat_cake_macaron) matByName.mat_cake_macaron.color.set(p.macaron);
    if (matByName.mat_cake_flame) {
      matByName.mat_cake_flame.color.set(fHex);
      setDayEmissive(matByName.mat_cake_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_cake_flame, fHex, 1.55);
    }
  });

  // 1. Pedestal Cake Stand
  const standGeo = makeLatheProfile([
    [0, 0],
    [L.rStandBase, 0],
    [L.rStandBase * 0.96, 0.014 * S],
    [L.rStandBase * 0.62, 0.026 * S],
    [L.rStandStem, 0.044 * S],
    [L.rStandStem * 1.15, 0.060 * S],
    [L.rPlatter * 0.88, L.standH - 0.014 * S],
    [L.rPlatter, L.standH + 0.008 * S],
    [L.rPlatter * 0.93, L.standH + 0.012 * S],
    [L.rPlatter * 0.86, L.platterTopY],
    [0, L.platterTopY]
  ], 24);
  animGroup.add(markNamedPart(makeMesh('cake_pedestal_stand', standGeo, matStand)));
  standGeo.dispose();

  const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rStandBase * 0.92, 0.004 * S],
    [L.rStandBase * 1.02, 0.006 * S],
    [L.rStandBase * 1.00, 0.016 * S],
    [L.rStandBase * 0.90, 0.016 * S]
  ], 20));
  animGroup.add(makeMesh('stand_gold_foot_rim', baseRingGeo, matGold));
  baseRingGeo.dispose();

  const platterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPlatter * 0.96, L.standH + 0.002 * S],
    [L.rPlatter * 1.02, L.standH + 0.008 * S],
    [L.rPlatter * 0.99, L.standH + 0.015 * S],
    [L.rPlatter * 0.93, L.standH + 0.013 * S]
  ], 24));
  animGroup.add(makeMesh('stand_gold_platter_rim', platterRimGeo, matGold));
  platterRimGeo.dispose();

  // Reusable small garnish geometries
  const rosetteGeo = makeSmoothBlob(0.020 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 11
  });
  const berryGeo = makeLatheProfile([
    [0, 0],
    [L.rBerry * 0.72, 0.004 * S],
    [L.rBerry, 0.016 * S],
    [L.rBerry * 0.82, 0.032 * S],
    [L.rBerry * 0.36, 0.044 * S],
    [0, 0.048 * S]
  ], 12);
  const calyxPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const rad = i % 2 === 0 ? L.rBerry * 0.86 : L.rBerry * 0.36;
    calyxPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const calyxGeo = makeBeveledExtrude(calyxPts, 0.005 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });

  const buildTier = (tierIdx, rBase, yBot, hTier, dripCount, baseRosettes, topRosettes) => {
    const yTop = yBot + hTier;
    const spongeGeo = makeLatheProfile([
      [0, yBot - 0.006 * S],
      [rBase * 0.96, yBot - 0.006 * S],
      [rBase, yBot + 0.012 * S],
      [rBase * 1.01, yBot + hTier * 0.52],
      [rBase * 0.99, yTop - 0.010 * S],
      [rBase * 0.90, yTop],
      [0, yTop]
    ], 22);
    animGroup.add(markNamedPart(makeMesh(`cake_tier_${tierIdx}_sponge`, spongeGeo, matSponge)));
    spongeGeo.dispose();

    const fillY0 = yBot + hTier * 0.42;
    const fillY1 = yBot + hTier * 0.58;
    const fillGeo = makeLatheProfile([
      [rBase * 0.98, fillY0],
      [rBase + 0.005 * S, fillY0 + 0.003 * S],
      [rBase + 0.006 * S, fillY1 - 0.003 * S],
      [rBase * 0.98, fillY1]
    ], 22);
    animGroup.add(makeMesh(`cake_tier_${tierIdx}_filling`, fillGeo, matFilling));
    fillGeo.dispose();

    const glazeGeo = makeLatheProfile([
      [rBase * 0.98, yTop - 0.018 * S],
      [rBase + 0.008 * S, yTop - 0.014 * S],
      [rBase + 0.009 * S, yTop + 0.004 * S],
      [rBase * 0.94, yTop + 0.012 * S],
      [0, yTop + 0.012 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh(`cake_tier_${tierIdx}_glaze`, glazeGeo, matGlaze)));
    glazeGeo.dispose();

    for (let i = 0; i < dripCount; i++) {
      const ang = (i / dripCount) * Math.PI * 2 + (tierIdx * 0.28);
      const dropLen = (0.024 + (i % 3) * 0.015 + rand() * 0.010) * S;
      const rDrip = (0.0085 + (i % 2) * 0.002) * S;
      const rEdge = rBase + 0.0055 * S;
      const cx = Math.cos(ang) * rEdge;
      const cz = Math.sin(ang) * rEdge;
      const dripPts = [
        [cx, yTop - 0.002 * S, cz],
        [cx * 1.01, yTop - dropLen * 0.55, cz * 1.01],
        [cx * 1.015, yTop - dropLen, cz * 1.015]
      ];
      const dripGeo = makeTaperedTube(dripPts, [rDrip * 1.05, rDrip * 0.78, rDrip * 1.18], 6, 6, { capEnds: true });
      animGroup.add(makeMesh(`cake_tier_${tierIdx}_drip_${i + 1}`, dripGeo, matGlaze));
      dripGeo.dispose();
    }

    for (let i = 0; i < baseRosettes; i++) {
      const ang = (i / baseRosettes) * Math.PI * 2;
      const ros = makeMesh(`cake_tier_${tierIdx}_base_rosette_${i + 1}`, rosetteGeo, matCream);
      ros.position.set(
        Math.cos(ang) * (rBase + 0.006 * S),
        yBot + 0.010 * S,
        Math.sin(ang) * (rBase + 0.006 * S)
      );
      ros.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
      animGroup.add(ros);
    }

    for (let i = 0; i < topRosettes; i++) {
      const ang = (i / topRosettes) * Math.PI * 2 + 0.22;
      const rRing = rBase - 0.024 * S;
      const rx = Math.cos(ang) * rRing;
      const rz = Math.sin(ang) * rRing;
      const ros = makeMesh(`cake_tier_${tierIdx}_top_rosette_${i + 1}`, rosetteGeo, matCream);
      ros.position.set(rx, yTop + 0.018 * S, rz);
      ros.scale.setScalar(0.88);
      ros.rotation.y = ang;
      animGroup.add(ros);

      const berryGroup = makeGroup(`cake_tier_${tierIdx}_berry_${i + 1}_grp`);
      berryGroup.position.set(rx, yTop + 0.026 * S, rz);
      berryGroup.rotation.set((rand() - 0.5) * 0.20, ang, (rand() - 0.5) * 0.20);
      const bMesh = makeMesh(`cake_tier_${tierIdx}_berry_${i + 1}`, berryGeo, matBerry);
      berryGroup.add(bMesh);
      const cMesh = makeMesh(`cake_tier_${tierIdx}_calyx_${i + 1}`, calyxGeo, matLeaf);
      cMesh.position.set(0, 0.004 * S, 0);
      berryGroup.add(cMesh);
      animGroup.add(berryGroup);
    }
  };

  buildTier(1, L.rTier1, L.platterTopY, L.tier1H, 12, 12, layerCount === 2 ? 6 : 6);
  if (layerCount === 2) {
    buildTier(2, L.rTier2, L.tier1TopY + 0.006 * S, L.tier2H, 8, 8, 5);
  }
  rosetteGeo.dispose();
  berryGeo.dispose();
  calyxGeo.dispose();

  // 2. Birthday Candles, Wicks & Core Energy Flame Pivot
  const candleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCandle, -0.014 * S],
    [L.rCandle * 0.96, L.candleH * 0.84],
    [L.rCandle * 1.14, L.candleH * 0.92],
    [L.rCandle * 0.88, L.candleH],
    [0, L.candleH]
  ], 10);
  const wickGeo = makeLatheProfile([
    [0, L.candleH - 0.003 * S],
    [0.0024 * S, L.candleH - 0.003 * S],
    [0.0018 * S, L.candleH + 0.012 * S],
    [0, L.candleH + 0.012 * S]
  ], 6);
  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.009 * S, 0.008 * S],
    [0.011 * S, 0.018 * S],
    [0.006 * S, 0.032 * S],
    [0, 0.044 * S]
  ], 10);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topSurfaceY + L.candleH + 0.008 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-8, 8], z: [-8, 8] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 1.8 }
  }));

  const rCandleRing = L.rTopTier * 0.44;
  for (let i = 0; i < candleCount; i++) {
    const isCenter = i === 0;
    const ang = isCenter ? 0 : ((i - 1) / (candleCount - 1)) * Math.PI * 2 + 0.35;
    const cx = isCenter ? 0 : Math.cos(ang) * rCandleRing;
    const cz = isCenter ? 0 : Math.sin(ang) * rCandleRing;
    const hShift = isCenter ? 0.010 * S : ((i % 2 === 0 ? -0.005 : 0.003) * S);
    const matC = i % 2 === 0 ? matCandleA : matCandleB;

    const cMesh = makeMesh(`cake_candle_${i + 1}`, candleGeo, matC);
    cMesh.position.set(cx, L.topSurfaceY + hShift, cz);
    animGroup.add(cMesh);

    const wMesh = makeMesh(`cake_candle_wick_${i + 1}`, wickGeo, matWick);
    wMesh.position.set(cx, L.topSurfaceY + hShift, cz);
    animGroup.add(wMesh);

    const fMesh = makeMesh(`cake_candle_flame_${i + 1}`, flameGeo, matFlame, false);
    if (isCenter) {
      fMesh.position.set(0, hShift, 0);
      corePivot.add(fMesh);
    } else {
      fMesh.position.set(cx, L.topSurfaceY + L.candleH + hShift + 0.008 * S, cz);
      animGroup.add(fMesh);
    }
  }
  candleGeo.dispose();
  wickGeo.dispose();
  flameGeo.dispose();

  // 3. Festive Topper: Bunting Arch, Front B-Day Plaque & Asymmetric Macaron
  if (hasFestiveTopper) {
    const postX = L.rTopTier * 0.66;
    const postZ = -L.rTopTier * 0.18;
    const postTopY = L.topSurfaceY + L.candleH + 0.088 * S;
    for (const [si, sx] of [[-1, -1], [1, 1]]) {
      const pName = sx < 0 ? 'bunting_skewer_r' : 'bunting_skewer_l';
      makeStrutBetween(
        pName,
        [sx * postX, L.topSurfaceY - 0.022 * S, postZ],
        [sx * (postX + 0.012 * S), postTopY, postZ],
        0.004 * S,
        matGold,
        { radialSeg: 6, parent: animGroup }
      );
      const finial = makeMesh(`bunting_finial_${si > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.008 * S, 8, 6), matGold);
      finial.position.set(sx * (postX + 0.012 * S), postTopY + 0.002 * S, postZ);
      animGroup.add(finial);
    }

    const stringPts = [];
    const flagAnchors = [];
    const segs = 12;
    for (let k = 0; k <= segs; k++) {
      const u = k / segs;
      const sx = THREE.MathUtils.lerp(-(postX + 0.012 * S), postX + 0.012 * S, u);
      const sag = Math.sin(u * Math.PI) * 0.028 * S;
      const sy = postTopY - 0.006 * S - sag;
      stringPts.push([sx, sy, postZ]);
      if (k === 2 || k === 4 || k === 6 || k === 8 || k === 10) {
        flagAnchors.push([sx, sy, postZ, (u - 0.5) * 0.32]);
      }
    }
    const stringGeo = makeTaperedTube(stringPts, 0.0024 * S, 12, 6);
    animGroup.add(markNamedPart(makeMesh('bunting_arch_string', stringGeo, matGold)));
    stringGeo.dispose();

    const flagGeo = makeBeveledExtrude(
      [[-0.014 * S, 0], [0.014 * S, 0], [0, -0.028 * S]],
      0.004 * S, 0.0012 * S, { axis: 'z', bevelSegments: 1 }
    );
    flagAnchors.forEach(([fx, fy, fz, roll], idx) => {
      const fMat = idx % 2 === 0 ? matBunting : matCandleA;
      const flag = makeMesh(`bunting_flag_${idx + 1}`, flagGeo, fMat);
      flag.position.set(fx, fy, fz);
      flag.rotation.z = roll;
      animGroup.add(flag);
    });
    flagGeo.dispose();

    // Front Happy B-Day Chocolate Plaque + Crisp Canvas Decal
    const plaqueGrp = makeGroup('cake_bday_plaque_grp');
    const plaqueW = 0.118 * S;
    const plaqueH = 0.052 * S;
    const plaqueD = 0.010 * S;
    plaqueGrp.position.set(0, L.platterTopY + 0.032 * S, L.rTier1 + 0.026 * S);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.005 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('cake_bday_plaque', plaqueGeo, matPlaque));
    plaqueGrp.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_cake_plaque_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F2C96B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HAPPY B-DAY!', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.12 });

    mountSurfaceDecal('cake_bday_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: plaqueGrp
    });
    plaqueGrp.rotation.x = -0.24;
    animGroup.add(plaqueGrp);

    // Macro Asymmetry: Side French Macaron tucked on platter right-front
    const macGrp = makeGroup('cake_side_macaron_grp');
    macGrp.position.set(L.rTier1 * 0.78 + 0.034 * S, L.platterTopY + 0.018 * S, L.rTier1 * 0.56 + 0.020 * S);
    macGrp.rotation.set(0.12, -0.55, 0.28);
    const macShellGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.025 * S, 0.006 * S], [0.018 * S, 0.012 * S], [0, 0.014 * S]
    ], 12);
    const macBot = makeMesh('cake_macaron_shell_bot', macShellGeo, matMacaron);
    macBot.rotation.x = Math.PI;
    macBot.position.y = -0.003 * S;
    macGrp.add(macBot);
    const macFillGeo = makeLatheProfile([
      [0, -0.004 * S], [0.023 * S, -0.004 * S], [0.023 * S, 0.004 * S], [0, 0.004 * S]
    ], 12);
    macGrp.add(makeMesh('cake_macaron_cream', macFillGeo, matCream));
    const macTop = makeMesh('cake_macaron_shell_top', macShellGeo, matMacaron);
    macTop.position.y = 0.003 * S;
    macGrp.add(macTop);
    macShellGeo.dispose();
    macFillGeo.dispose();
    animGroup.add(macGrp);
  }

  addSocket('pickup_center', animGroup, [0, L.topSurfaceY * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_cake_main',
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