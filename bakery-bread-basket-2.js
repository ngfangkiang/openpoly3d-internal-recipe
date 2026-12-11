// Asset: bakery_bread_basket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Hollow oval woven wicker basket with draped linen liner, braided handle, plaque decal, and artisan breads

export const meta = {
  id: 'bakery_bread_basket',
  name: 'Bakery Bread Basket',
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
  affordances: ['collectible_pickup', 'consumable_food', 'customizable_colorway'],
  sceneTags: ['bakery', 'bread', 'basket', 'food', 'pastry', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or picking up the bakery bread basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'country_honey',
      options: ['country_honey', 'french_bistro', 'rustic_rye']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.60,
      step: 0.04
    },
    breadCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasCarryHandle: {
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
      label: 'Country Bakery Basket',
      values: { colorway: 'country_honey', accentColor: '', basketWidth: 0.48, breadCount: 4, hasCarryHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Table Bread Bowl',
      values: { colorway: 'rustic_rye', accentColor: '', basketWidth: 0.36, breadCount: 2, hasCarryHandle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Harvest',
      values: { colorway: 'french_bistro', accentColor: '', basketWidth: 0.60, breadCount: 5, hasCarryHandle: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Oven-Fresh Display',
      values: { colorway: 'country_honey', accentColor: '#FF9E2C', basketWidth: 0.52, breadCount: 5, hasCarryHandle: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Bistro Pastry Tray',
      values: { colorway: 'french_bistro', accentColor: '#2F6FD6', basketWidth: 0.52, breadCount: 3, hasCarryHandle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'artisan_sourdough_loaf',
    'butter_croissant_plate',
    'wooden_cutting_board_knife',
    'bakery_jam_jar_duo'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['country_honey', 'french_bistro', 'rustic_rye'], 'country_honey');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.36, 0.60, 0.48);
  const breadCount = clampInt(options.breadCount, 2, 5, 4);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, breadCount, hasCarryHandle, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    country_honey: {
      wicker: '#B98249', wickerDark: '#87572B', cloth: '#C93B4B', clothTrim: '#FFF6E5',
      crust: '#C87D3B', crumb: '#F5DFB5', glaze: '#D9822B', pretzel: '#7D421D', brass: '#D4A24C', glow: '#FF9E2C'
    },
    french_bistro: {
      wicker: '#C99B63', wickerDark: '#966A3A', cloth: '#2F6FD6', clothTrim: '#FFF8EC',
      crust: '#D48C42', crumb: '#FAE7C3', glaze: '#E29234', pretzel: '#8A4A22', brass: '#DFB054', glow: '#FFB74D'
    },
    rustic_rye: {
      wicker: '#8E6239', wickerDark: '#634022', cloth: '#3B8C5A', clothTrim: '#F5EAD6',
      crust: '#9E5D2D', crumb: '#EAD2A6', glaze: '#BA6E28', pretzel: '#6B3618', brass: '#C49545', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.country_honey;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRim = basketWidth * 0.5 * S;
  const depthRatio = 0.74;
  const rBot = rRim * 0.74;
  const basketH = 0.165 * S;
  const floorY = 0.030 * S;
  const wallThick = 0.022 * S;
  const handleH = 0.195 * S;
  const rHandle = 0.015 * S;
  const L = strictLayout({
    S, rRim, depthRatio, rBot, basketH, floorY, wallThick, handleH, rHandle,
    innerRx: rRim - wallThick * 1.15,
    innerRz: rRim * depthRatio - wallThick * 1.15,
    bedTopY: floorY + 0.032 * S
  });

  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02,
    microKind: 'woven_basket', aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWickerDark = makeMat('mat_basket_wicker_dark', 'secondary_trim', {
    color: pal.wickerDark, roughness: 0.78, metalness: 0.02,
    microKind: 'woven_basket', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_basket_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matClothTrim = makeMat('mat_basket_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.86, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
  });
  const matCrumb = makeMat('mat_bread_crumb', 'organic_skin', {
    color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_pastry_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.18, metalness: 0.04,
    clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matPretzel = makeMat('mat_pretzel_crust', 'organic_skin', {
    color: pal.pretzel, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.42, clearcoatRoughness: 0.20, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWarmGlow = makeMat('mat_bakery_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.country_honey;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_wicker_dark) matByName.mat_basket_wicker_dark.color.set(p.wickerDark);
    if (matByName.mat_basket_cloth) matByName.mat_basket_cloth.color.set(cHex);
    if (matByName.mat_basket_cloth_trim) matByName.mat_basket_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
    if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(p.crumb);
    if (matByName.mat_pastry_glaze) matByName.mat_pastry_glaze.color.set(p.glaze);
    if (matByName.mat_pretzel_crust) matByName.mat_pretzel_crust.color.set(p.pretzel);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_bakery_charm_glow) {
      matByName.mat_bakery_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bakery_charm_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_bakery_charm_glow, gHex, 1.25);
    }
  });

  const evalOuterRx = (y) => {
    const u = Math.max(0, Math.min(1, y / L.basketH));
    return L.rBot + (L.rRim - L.rBot) * (0.35 * u + 0.65 * Math.sin(u * Math.PI * 0.5));
  };

  // 1. Primary: Hollow Oval Woven Basket Body + Base Foot Ring + Rim Braid
  const basketProfile = [
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot, 0.012 * S],
    [evalOuterRx(L.basketH * 0.32), L.basketH * 0.32],
    [evalOuterRx(L.basketH * 0.68), L.basketH * 0.68],
    [L.rRim, L.basketH - 0.012 * S],
    [L.rRim - 0.004 * S, L.basketH],
    [L.rRim - L.wallThick, L.basketH],
    [evalOuterRx(L.basketH * 0.65) - L.wallThick, L.basketH * 0.65],
    [L.rBot - L.wallThick, L.floorY],
    [0, L.floorY]
  ];
  const basketGeo = makeLatheProfile(basketProfile, 28, [1.0, 1.0, L.depthRatio]);
  const basketMesh = markNamedPart(makeMesh('basket_body', basketGeo, matWicker));
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 1.03, 0],
    [L.rBot * 1.04, 0.018 * S],
    [L.rBot * 0.96, 0.022 * S],
    [0, 0.012 * S]
  ], 24, [1.0, 1.0, L.depthRatio]);
  animGroup.add(markNamedPart(makeMesh('basket_base_ring', footRingGeo, matWickerDark)));
  footRingGeo.dispose();

  const makeOvalLoopPts = (rx, rz, y, segs, waveAmp) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const wy = waveAmp ? Math.sin(a * 12) * waveAmp : 0;
      pts.push([Math.cos(a) * rx, y + wy, Math.sin(a) * rz]);
    }
    return pts;
  };

  const rimPts = makeOvalLoopPts(L.rRim - L.wallThick * 0.42, (L.rRim - L.wallThick * 0.42) * L.depthRatio, L.basketH + 0.004 * S, 28, 0.0025 * S);
  const rimGeo = makeTaperedTube(rimPts, 0.014 * S, 28, 8, { closed: true, profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('basket_rim_braid', rimGeo, matWickerDark)));
  rimGeo.dispose();

  for (const [bIdx, yFrac] of [[1, 0.34], [2, 0.68]]) {
    const yBand = L.basketH * yFrac;
    const rxBand = evalOuterRx(yBand) + 0.005 * S;
    const bandPts = makeOvalLoopPts(rxBand, rxBand * L.depthRatio, yBand, 24, 0);
    const bandGeo = makeTaperedTube(bandPts, 0.0075 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.5 });
    animGroup.add(makeMesh(`basket_weave_band_${bIdx}`, bandGeo, matWickerDark));
    bandGeo.dispose();
  }

  // 2. Secondary: Soft Linen Liner Bed + 4 Draped Rim Cloth Flaps (Front & Back 4-View Polish)
  const bedGeo = makeSmoothBlob(L.innerRx * 0.94, {
    wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.6, scaleX: 1.0, scaleY: 0.22, scaleZ: L.depthRatio, seed: 11
  });
  const bedMesh = markNamedPart(makeMesh('basket_liner_bed', bedGeo, matClothTrim));
  bedMesh.position.set(0, L.floorY + 0.014 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const flapAngles = [0.62, Math.PI - 0.62, Math.PI + 0.62, -0.62];
  for (let i = 0; i < flapAngles.length; i++) {
    const a = flapAngles[i];
    const ca = Math.cos(a), sa = Math.sin(a);
    const rxIn = L.rRim - L.wallThick * 0.95;
    const rxMid = L.rRim + 0.010 * S;
    const rxOut = evalOuterRx(L.basketH * 0.66) + 0.014 * S;
    const flapPts = [
      [ca * (rxIn - 0.014 * S), L.basketH - 0.022 * S, sa * (rxIn - 0.014 * S) * L.depthRatio],
      [ca * (L.rRim - L.wallThick * 0.35), L.basketH + 0.019 * S, sa * (L.rRim - L.wallThick * 0.35) * L.depthRatio],
      [ca * rxMid, L.basketH - 0.014 * S, sa * rxMid * L.depthRatio],
      [ca * rxOut, L.basketH * 0.56, sa * rxOut * L.depthRatio]
    ];
    const flapW = 0.048 * S;
    const flapGeo = makeTaperedTube(flapPts, [flapW * 0.72, flapW, flapW * 0.92, flapW * 0.42], 12, 8, {
      profile: 'ribbon', aspect: 0.16, normalHint: [ca, 0.35, sa]
    });
    animGroup.add(makeMesh(`basket_cloth_flap_${i + 1}`, flapGeo, i % 2 === 0 ? matCloth : matClothTrim));
    flapGeo.dispose();
  }

  // 3. Secondary: Arched Woven Carry Handle + Brass Ferrules + Asymmetric Cloth Bow (Structure Knob)
  if (hasCarryHandle) {
    const anchorX = L.rRim - L.wallThick * 0.45;
    const handlePts = [];
    const hSegs = 16;
    for (let i = 0; i <= hSegs; i++) {
      const t = i / hSegs;
      const theta = Math.PI * (1 - t);
      const hx = Math.cos(theta) * anchorX;
      const hy = L.basketH - 0.010 * S + Math.sin(theta) * L.handleH;
      handlePts.push([hx, hy, 0]);
    }
    const handleGeo = makeTaperedTube(handlePts, L.rHandle, 22, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('basket_handle_arch', handleGeo, matWickerDark)));
    handleGeo.dispose();

    const gripPts = [];
    for (let i = 0; i <= 8; i++) {
      const t = 0.34 + (i / 8) * 0.32;
      const theta = Math.PI * (1 - t);
      gripPts.push([Math.cos(theta) * anchorX, L.basketH - 0.010 * S + Math.sin(theta) * L.handleH, 0]);
    }
    const gripGeo = makeTaperedTube(gripPts, L.rHandle * 1.28, 12, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('basket_handle_grip', gripGeo, matCloth)));
    gripGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const ferrule = makeMesh(`basket_handle_ferrule_${side}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * anchorX, L.basketH + 0.002 * S, 0);
      animGroup.add(ferrule);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`basket_handle_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * anchorX, L.basketH + 0.002 * S, sz * 0.021 * S);
        animGroup.add(riv);
      }
    }
    ferruleGeo.dispose();
    rivetGeo.dispose();

    // Hero Asymmetric Ribbon Bow on Right Handle Shoulder (-X)
    const bowX = -anchorX * 0.78;
    const bowY = L.basketH + L.handleH * 0.60;
    const bowKnotGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1, seed: 23 });
    const bowKnot = makeMesh('basket_ribbon_knot', bowKnotGeo, matCloth);
    bowKnot.position.set(bowX, bowY, 0.016 * S);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const tailGeo1 = makeTaperedTube([
      [bowX, bowY, 0.018 * S],
      [bowX - 0.018 * S, bowY - 0.032 * S, 0.026 * S],
      [bowX - 0.026 * S, bowY - 0.068 * S, 0.020 * S]
    ], [0.010 * S, 0.013 * S, 0.008 * S], 10, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('basket_ribbon_tail_1', tailGeo1, matCloth));
    tailGeo1.dispose();

    const tailGeo2 = makeTaperedTube([
      [bowX, bowY, 0.018 * S],
      [bowX + 0.014 * S, bowY - 0.028 * S, 0.028 * S],
      [bowX + 0.022 * S, bowY - 0.058 * S, 0.024 * S]
    ], [0.010 * S, 0.012 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.22, normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('basket_ribbon_tail_2', tailGeo2, matCloth));
    tailGeo2.dispose();
  }

  // 4. Primary/Secondary: Artisan Breads & Pastries (breadCount Structure Knob: 2..5)
  const addScoredBoule = () => {
    const rBoule = Math.min(0.088 * S, L.innerRx * 0.48);
    const bx = -L.innerRx * 0.26;
    const by = L.bedTopY + rBoule * 0.62;
    const bz = L.innerRz * 0.10;
    const bouleGeo = makeSmoothBlob(rBoule, {
      wSeg: 16, hSeg: 12, amp: 0.045, freq: 2.8, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.04, seed: 31
    });
    const boule = markNamedPart(makeMesh('bread_boule_main', bouleGeo, matCrust));
    boule.position.set(bx, by, bz);
    boule.rotation.set(0.14 + (rand() - 0.5) * 0.06, -0.22, -0.08);
    animGroup.add(boule);
    bouleGeo.dispose();

    for (let i = -1; i <= 1; i++) {
      const offZ = i * rBoule * 0.34;
      const arcPts = [
        [bx - rBoule * 0.55, by + rBoule * 0.56, bz + offZ - 0.012 * S],
        [bx, by + rBoule * 0.78, bz + offZ],
        [bx + rBoule * 0.55, by + rBoule * 0.54, bz + offZ + 0.012 * S]
      ];
      const scoreGeo = makeTaperedTube(arcPts, [0.004 * S, 0.011 * S, 0.004 * S], 10, 6, {
        profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0]
      });
      animGroup.add(makeMesh(`bread_boule_score_${i + 2}`, scoreGeo, matCrumb));
      scoreGeo.dispose();
    }
  };

  const addFrenchBaguette = (tag, startPt, endPt, rMid, matBody) => {
    const midPt = [
      (startPt[0] + endPt[0]) * 0.5,
      (startPt[1] + endPt[1]) * 0.5 + 0.014 * S,
      (startPt[2] + endPt[2]) * 0.5
    ];
    const q1 = [
      startPt[0] * 0.75 + endPt[0] * 0.25,
      startPt[1] * 0.75 + endPt[1] * 0.25 + 0.010 * S,
      startPt[2] * 0.75 + endPt[2] * 0.25
    ];
    const q3 = [
      startPt[0] * 0.25 + endPt[0] * 0.75,
      startPt[1] * 0.25 + endPt[1] * 0.75 + 0.010 * S,
      startPt[2] * 0.25 + endPt[2] * 0.75
    ];
    const bagGeo = makeTaperedTube([startPt, q1, midPt, q3, endPt], [rMid * 0.34, rMid * 0.94, rMid, rMid * 0.92, rMid * 0.30], 18, 10, {
      profile: 'round', aspect: 0.86, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`bread_${tag}`, bagGeo, matBody)));
    bagGeo.dispose();

    for (let k = 1; k <= 3; k++) {
      const t = 0.22 + (k - 1) * 0.26;
      const sx = startPt[0] + (endPt[0] - startPt[0]) * t;
      const sy = startPt[1] + (endPt[1] - startPt[1]) * t + rMid * 0.82;
      const sz = startPt[2] + (endPt[2] - startPt[2]) * t;
      const cutGeo = makeTaperedTube([
        [sx - 0.014 * S, sy - 0.004 * S, sz + 0.012 * S],
        [sx, sy + 0.005 * S, sz],
        [sx + 0.014 * S, sy - 0.004 * S, sz - 0.012 * S]
      ], [0.003 * S, 0.0085 * S, 0.003 * S], 8, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0] });
      animGroup.add(makeMesh(`bread_${tag}_score_${k}`, cutGeo, matCrumb));
      cutGeo.dispose();
    }
  };

  // Item 1 & 2 (Always present, breadCount >= 2)
  addScoredBoule();
  addFrenchBaguette(
    'baguette_1',
    [L.innerRx * 0.14, L.bedTopY + 0.022 * S, -L.innerRz * 0.42],
    [L.innerRx * 0.62, L.basketH + 0.118 * S, -L.innerRz * 0.14],
    0.036 * S,
    matCrust
  );

  // Item 3: Glossy Butter Croissant (breadCount >= 3)
  if (breadCount >= 3) {
    const cx = L.innerRx * 0.34;
    const cy = L.bedTopY + 0.052 * S;
    const cz = L.innerRz * 0.26;
    const rArc = 0.056 * S;
    const cPts = [];
    const cRadii = [];
    for (let i = 0; i <= 8; i++) {
      const u = i / 8;
      const ang = -0.35 + u * (Math.PI * 0.92);
      cPts.push([
        cx + Math.cos(ang) * rArc * 0.82 - rArc * 0.25,
        cy + Math.sin(u * Math.PI) * 0.022 * S,
        cz + Math.sin(ang) * rArc * 0.72 - rArc * 0.22
      ]);
      cRadii.push((0.012 + Math.sin(u * Math.PI) * 0.026) * S);
    }
    const croisGeo = makeTaperedTube(cPts, cRadii, 16, 10, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bread_croissant', croisGeo, matGlaze)));
    croisGeo.dispose();

    for (let rIdx = 2; rIdx <= 6; rIdx += 2) {
      const pt = cPts[rIdx];
      const rad = cRadii[rIdx];
      const bandGeo = makeSmoothBlob(rad * 1.06, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 0.55, scaleY: 1.05, scaleZ: 1.08, seed: 40 + rIdx });
      const band = makeMesh(`bread_croissant_ridge_${rIdx / 2}`, bandGeo, matCrust);
      band.position.set(pt[0], pt[1], pt[2]);
      band.rotation.y = -0.35 + (rIdx / 8) * Math.PI * 0.92;
      animGroup.add(band);
      bandGeo.dispose();
    }
  }

  // Item 4: Second Rustic Batard + Glazed Brioche Roll (breadCount >= 4)
  if (breadCount >= 4) {
    addFrenchBaguette(
      'baguette_2',
      [-L.innerRx * 0.08, L.bedTopY + 0.024 * S, -L.innerRz * 0.44],
      [-L.innerRx * 0.56, L.basketH + 0.098 * S, -L.innerRz * 0.22],
      0.033 * S,
      matCrust
    );

    const briocheGeo = makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.04, seed: 52 });
    const brioche = markNamedPart(makeMesh('bread_brioche', briocheGeo, matGlaze));
    brioche.position.set(L.innerRx * 0.04, L.bedTopY + 0.072 * S, L.innerRz * 0.46);
    brioche.rotation.set(0.18, 0.25, -0.06);
    animGroup.add(brioche);
    briocheGeo.dispose();

    const briocheTopGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 53 });
    const briocheTop = makeMesh('bread_brioche_knob', briocheTopGeo, matGlaze);
    briocheTop.position.set(L.innerRx * 0.04, L.bedTopY + 0.106 * S, L.innerRz * 0.47);
    animGroup.add(briocheTop);
    briocheTopGeo.dispose();
  }

  // Item 5: Twisted Artisan Pretzel + Coarse Salt Crystals (breadCount >= 5)
  if (breadCount >= 5) {
    const px = -L.innerRx * 0.46;
    const py = L.basketH + 0.026 * S;
    const pz = L.innerRz * 0.30;
    const pretzPts = [
      [px - 0.028 * S, py + 0.018 * S, pz + 0.012 * S],
      [px - 0.046 * S, py + 0.046 * S, pz + 0.004 * S],
      [px, py + 0.062 * S, pz - 0.006 * S],
      [px + 0.046 * S, py + 0.044 * S, pz + 0.004 * S],
      [px + 0.028 * S, py + 0.014 * S, pz + 0.012 * S],
      [px, py + 0.026 * S, pz + 0.018 * S],
      [px - 0.026 * S, py + 0.040 * S, pz + 0.012 * S]
    ];
    const pretzGeo = makeTaperedTube(pretzPts, 0.0115 * S, 22, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bread_pretzel', pretzGeo, matPretzel)));
    pretzGeo.dispose();

    const saltGeo = makeFaceted(new THREE.OctahedronGeometry(0.0045 * S, 0));
    for (const [si, sx, sy, sz] of [
      [1, -0.026, 0.052, 0.012],
      [2, 0.012, 0.064, 0.004],
      [3, 0.036, 0.042, 0.012],
      [4, -0.004, 0.030, 0.026]
    ]) {
      const salt = makeMesh(`bread_pretzel_salt_${si}`, saltGeo, matCrumb);
      salt.position.set(px + sx * S, py + sy * S, pz + sz * S);
      animGroup.add(salt);
    }
    saltGeo.dispose();
  }

  // 5. Tertiary: Front Wooden Bakery Nameplate + Canvas Decal + Warm Charm Badge
  const plaqueY = L.basketH * 0.50;
  const plaqueZ = evalOuterRx(plaqueY) * L.depthRatio + 0.008 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.062 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('basket_front_plaque', plaqueGeo, matWickerDark));
  plaqueMesh.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`basket_plaque_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
    stud.position.set(sx * 0.056 * S, plaqueY, plaqueZ + 0.010 * S);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#6E4726';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAKERY', w * 0.5, h * 0.40, w - 40);
    ctx2d.fillStyle = '#C87D3B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FRESH DAILY', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('basket_plaque_decal', plaqueMesh, matPlaqueDecal, [0.106 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Subtle Brass-Framed Bakery Charm Gem (Localized <= 10% Night Accent)
  const charmY = plaqueY - 0.044 * S;
  const charmZ = evalOuterRx(charmY) * L.depthRatio + 0.012 * S;
  const charmFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.009 * S], [0.012 * S, 0.012 * S], [0, 0.012 * S]
  ], 12));
  const charmFrame = makeMesh('basket_charm_frame', charmFrameGeo, matBrass);
  charmFrame.rotation.x = Math.PI * 0.5;
  charmFrame.position.set(0, charmY, charmZ - 0.004 * S);
  animGroup.add(charmFrame);
  charmFrameGeo.dispose();

  const charmGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const charmGem = markNamedPart(makeMesh('basket_charm_gem', charmGemGeo, matWarmGlow, false));
  charmGem.position.set(0, charmY, charmZ + 0.008 * S);
  animGroup.add(charmGem);
  charmGemGeo.dispose();

  // 6. Standard Pickup Socket & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.basketH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bread_basket',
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