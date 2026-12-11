// Asset: bakery_bread_basket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | RigClass: handheld_showcase
// Woven oval wicker basket with draped linen liner, artisan sourdough boule, scored baguettes, glazed croissants, and bakery tag.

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
  sceneTags: ['bakery', 'bread', 'basket', 'pastry', 'croissant', 'baguette', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center pickup anchor for carrying or placing the bakery bread basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_artisan',
      options: ['golden_artisan', 'french_bistro', 'rustic_rye']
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
      max: 0.58,
      step: 0.04
    },
    hasHandleAndTag: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pastryTier: {
      type: 'select',
      group: 'structure',
      default: 'full_feast',
      options: ['minimal_loaves', 'full_feast']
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
      label: 'Golden Artisan Basket',
      values: { colorway: 'golden_artisan', accentColor: '', basketWidth: 0.46, hasHandleAndTag: true, pastryTier: 'full_feast', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Table Loaves',
      values: { colorway: 'rustic_rye', accentColor: '', basketWidth: 0.36, hasHandleAndTag: false, pastryTier: 'minimal_loaves', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boulangerie Feast',
      values: { colorway: 'french_bistro', accentColor: '', basketWidth: 0.58, hasHandleAndTag: true, pastryTier: 'full_feast', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Hearth Glow Basket',
      values: { colorway: 'golden_artisan', accentColor: '#FF9E2C', basketWidth: 0.48, hasHandleAndTag: true, pastryTier: 'full_feast', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Bistro Serving Tray',
      values: { colorway: 'french_bistro', accentColor: '#C93B4B', basketWidth: 0.52, hasHandleAndTag: false, pastryTier: 'full_feast', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'butter_croissant_plate',
    'artisan_sourdough_loaf',
    'ceramic_coffee_mug',
    'bakery_wooden_breadboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeLoftSurface,
    makeRoundedBox, makeSmoothBlob, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_artisan', 'french_bistro', 'rustic_rye'], 'golden_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.36, 0.58, 0.46);
  const hasHandleAndTag = options.hasHandleAndTag !== undefined ? Boolean(options.hasHandleAndTag) : true;
  const pastryTier = pick(options.pastryTier, ['minimal_loaves', 'full_feast'], 'full_feast');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasHandleAndTag, pastryTier, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_artisan: {
      wicker: '#B5834B', rim: '#9C6B3F', cloth: '#FFF6E5', clothAccent: '#C93B4B',
      crust: '#C67D3B', score: '#F6E8CC', glaze: '#DF953A', seed: '#EED9AE',
      brass: '#D4A24C', plaque: '#6E4726', seal: '#FF9E2C'
    },
    french_bistro: {
      wicker: '#A67542', rim: '#7E542D', cloth: '#F4F7FB', clothAccent: '#2F6FD6',
      crust: '#C9823E', score: '#FAF0DA', glaze: '#E59B3E', seed: '#F2E0B8',
      brass: '#E2B45A', plaque: '#5A3A22', seal: '#FF6B4A'
    },
    rustic_rye: {
      wicker: '#8C6239', rim: '#694524', cloth: '#EFE5D1', clothAccent: '#3B8C5A',
      crust: '#8E5329', score: '#E8D9BE', glaze: '#C27834', seed: '#DFC798',
      brass: '#C49547', plaque: '#4D321D', seal: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_artisan;
  const accentHex = resolveHex(accentColor, pal.clothAccent);
  const sealHex = resolveHex(accentColor, pal.seal);

  const aspectZ = 0.72;
  const rTop = basketWidth * 0.5 * S;
  const rBot = rTop * 0.72;
  const basketH = 0.145 * S;
  const wallT = 0.018 * S;
  const floorT = 0.018 * S;
  const rimH = 0.016 * S;
  const handleH = 0.195 * S;
  const innerRx = rTop - wallT - 0.014 * S;
  const innerRz = innerRx * aspectZ;
  const nestY = floorT + 0.032 * S;

  const L = strictLayout({
    S, aspectZ, rTop, rBot, basketH, wallT, floorT, rimH, handleH,
    innerRx, innerRz, nestY, hasHandleAndTag,
    isFullFeast: pastryTier === 'full_feast'
  });

  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.84, metalness: 0.02,
    microKind: 'woven_basket', aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRim = makeMat('mat_basket_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.78, metalness: 0.02,
    microKind: 'woven_basket', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_basket_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold', aoMode: 'warm', aoBottom: 0.80, aoTop: 1.0
  });
  const matClothTrim = makeMat('mat_basket_cloth_trim', 'cloth_accent', {
    color: accentHex, roughness: 0.82, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.74, metalness: 0.02,
    aoMode: 'warm', aoBottom: 0.74, aoTop: 1.0
  });
  const matScore = makeMat('mat_bread_score', 'organic_skin', {
    color: pal.score, roughness: 0.86, metalness: 0.0,
    aoMode: 'warm', aoBottom: 0.84, aoTop: 1.0
  });
  const matGlaze = makeMat('mat_bread_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.18, metalness: 0.06,
    aoMode: 'warm', aoBottom: 0.76, aoTop: 1.0
  });
  const matSeed = makeMat('mat_bread_seed', 'primary_surface', {
    color: pal.seed, roughness: 0.54, metalness: 0.02
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlaque = makeMat('mat_bakery_plaque', 'wood_natural', {
    color: pal.plaque, roughness: 0.72, metalness: 0.02
  });
  const matSealGlow = makeMat('mat_bakery_seal_glow', 'emissive_core', {
    color: sealHex, roughness: 0.16, metalness: 0.10,
    emissive: sealHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: sealHex, dayEmissiveIntensity: 0.10,
    nightEmissive: sealHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_artisan;
    const aHex = rHex(applied.accentColor, p.clothAccent);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_rim) matByName.mat_basket_rim.color.set(p.rim);
    if (matByName.mat_basket_cloth) matByName.mat_basket_cloth.color.set(p.cloth);
    if (matByName.mat_basket_cloth_trim) matByName.mat_basket_cloth_trim.color.set(aHex);
    if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
    if (matByName.mat_bread_score) matByName.mat_bread_score.color.set(p.score);
    if (matByName.mat_bread_glaze) matByName.mat_bread_glaze.color.set(p.glaze);
    if (matByName.mat_bread_seed) matByName.mat_bread_seed.color.set(p.seed);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_bakery_plaque) matByName.mat_bakery_plaque.color.set(p.plaque);
    if (matByName.mat_bakery_seal_glow) {
      matByName.mat_bakery_seal_glow.color.set(sHex);
      setDayEmissive(matByName.mat_bakery_seal_glow, sHex, 0.10);
      setNightEmissive(matByName.mat_bakery_seal_glow, sHex, 1.25);
    }
  });

  // 1. Primary Hollow Oval Wicker Basket Shell
  const basketGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot, 0.012 * S],
    [L.rBot + (L.rTop - L.rBot) * 0.42, L.basketH * 0.42],
    [L.rBot + (L.rTop - L.rBot) * 0.84, L.basketH * 0.82],
    [L.rTop, L.basketH],
    [L.rTop - L.wallT * 0.35, L.basketH + L.rimH * 0.45],
    [L.rTop - L.wallT, L.basketH],
    [L.rBot - L.wallT * 0.85, L.floorT + 0.008 * S],
    [L.rBot - L.wallT, L.floorT],
    [0, L.floorT]
  ], 26, [1.0, 1.0, L.aspectZ]);
  const basketMesh = markNamedPart(makeMesh('basket_wicker_bowl', basketGeo, matWicker));
  animGroup.add(basketMesh);
  basketGeo.dispose();

  // Base foot ring & twin woven exterior hoops
  const evalOvalRingPts = (radX, yVal, segs, waveAmp) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const w = waveAmp ? Math.sin(a * 12) * waveAmp : 0;
      pts.push([Math.cos(a) * (radX + w), yVal + w * 0.5, Math.sin(a) * (radX * L.aspectZ + w)]);
    }
    return pts;
  };

  const rimPts = evalOvalRingPts(L.rTop - L.wallT * 0.40, L.basketH + L.rimH * 0.55, 28, 0.003 * S);
  const rimGeo = makeTaperedTube(rimPts, 0.0145 * S, 28, 8, { closed: true, profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('basket_braided_rim', rimGeo, matRim)));
  rimGeo.dispose();

  for (const [hIdx, frac] of [[1, 0.34], [2, 0.70]]) {
    const rHoop = L.rBot + (L.rTop - L.rBot) * (frac * 0.96) + 0.006 * S;
    const hoopPts = evalOvalRingPts(rHoop, L.basketH * frac, 24, 0.0018 * S);
    const hoopGeo = makeTaperedTube(hoopPts, 0.0068 * S, 24, 6, { closed: true, profile: 'd_trim' });
    animGroup.add(makeMesh(`basket_willow_hoop_${hIdx}`, hoopGeo, matRim));
    hoopGeo.dispose();
  }

  const footRingPts = evalOvalRingPts(L.rBot * 0.96, 0.009 * S, 22, 0);
  const footRingGeo = makeTaperedTube(footRingPts, 0.0085 * S, 22, 6, { closed: true, profile: 'round' });
  animGroup.add(makeMesh('basket_foot_ring', footRingGeo, matRim));
  footRingGeo.dispose();

  // 2. Draped Linen Liner & Overhanging Napkin Flaps (4 corners for 360-degree detail)
  const linerBedGeo = makeSmoothBlob(L.innerRx * 0.76, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.24, scaleY: 0.24, scaleZ: L.aspectZ * 1.22, seed: 11
  });
  const linerBed = markNamedPart(makeMesh('basket_linen_bed', linerBedGeo, matCloth));
  linerBed.position.set(0, L.floorT + 0.022 * S, 0);
  animGroup.add(linerBed);
  linerBedGeo.dispose();

  const flapGeo = makeSubdividedSheet(0.115 * S, 0.095 * S, 0.006 * S, {
    segX: 8, segY: 6, topWidthRatio: 0.72, bottomWidthRatio: 1.05,
    curveZ: 0.018 * S, slopeZ: 0.020 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
  });
  const flapTrimGeo = makeRoundedBox(0.105 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  for (const [fIdx, azDeg] of [[1, 38], [2, 142], [3, -38], [4, -142]]) {
    const az = (azDeg * Math.PI) / 180;
    const fx = Math.cos(az) * (L.rTop + 0.006 * S);
    const fz = Math.sin(az) * (L.rTop * L.aspectZ + 0.006 * S);
    const flapGrp = new THREE.Group();
    flapGrp.position.set(fx, L.basketH + L.rimH * 0.55, fz);
    flapGrp.rotation.y = Math.atan2(fx, fz);

    const flapMesh = makeMesh(`basket_napkin_flap_${fIdx}`, flapGeo, matCloth);
    flapMesh.rotation.x = 0.14;
    flapGrp.add(flapMesh);

    const trimBand = makeMesh(`basket_napkin_trim_${fIdx}`, flapTrimGeo, matClothTrim);
    trimBand.position.set(0, -0.072 * S, 0.024 * S);
    flapGrp.add(trimBand);
    animGroup.add(flapGrp);
  }
  flapGeo.dispose();
  flapTrimGeo.dispose();

  // Rear decorative twine clasp & bow (back_34 polish)
  const rearBowGeo = makeTaperedTube([
    [-0.036 * S, -0.012 * S, 0],
    [-0.014 * S, 0.008 * S, 0.008 * S],
    [0, 0, 0.010 * S],
    [0.014 * S, 0.008 * S, 0.008 * S],
    [0.036 * S, -0.012 * S, 0]
  ], [0.005 * S, 0.008 * S, 0.006 * S, 0.008 * S, 0.005 * S], 12, 6, { profile: 'ribbon', aspect: 1.4 });
  const rearBow = makeMesh('basket_rear_twine_bow', rearBowGeo, matClothTrim);
  rearBow.position.set(0, L.basketH * 0.72, -(L.rTop * L.aspectZ + 0.006 * S));
  rearBow.rotation.y = Math.PI;
  animGroup.add(rearBow);
  rearBowGeo.dispose();

  // 3. Hero Baked Goods: Sourdough Boule + Twin Scored French Baguettes
  const rBoule = Math.min(L.innerRx * 0.44, 0.095 * S);
  const bouleGeo = makeSmoothBlob(rBoule, {
    wSeg: 14, hSeg: 10, amp: 0.055, freq: 2.8, scaleX: 1.14, scaleY: 0.72, scaleZ: 1.04, seed: 23
  });
  const bouleGrp = new THREE.Group();
  bouleGrp.position.set(-L.innerRx * 0.30, L.nestY + rBoule * 0.56, L.innerRz * 0.08);
  bouleGrp.rotation.set((rand() - 0.5) * 0.08, 0.28, 0.06);
  bouleGrp.add(markNamedPart(makeMesh('bread_sourdough_boule', bouleGeo, matCrust)));
  bouleGeo.dispose();

  for (const [sIdx, szOff] of [[1, -0.022 * S], [2, 0.022 * S]]) {
    const scorePts = [];
    for (let k = 0; k <= 6; k++) {
      const u = (k / 6) * 2 - 1;
      const sx = u * rBoule * 0.72;
      const sy = Math.sqrt(Math.max(0.05, 1 - u * u * 0.68)) * rBoule * 0.71;
      scorePts.push([sx, sy, szOff + Math.sin(u * 2.1) * 0.008 * S]);
    }
    const scoreGeo = makeTaperedTube(scorePts, [0.003 * S, 0.009 * S, 0.011 * S, 0.009 * S, 0.003 * S], 10, 6, { profile: 'ribbon', aspect: 0.45 });
    bouleGrp.add(makeMesh(`bread_boule_score_${sIdx}`, scoreGeo, matScore));
    scoreGeo.dispose();
  }
  animGroup.add(bouleGrp);

  // Twin Crusty French Baguettes leaning out over rear-right rim
  const buildBaguette = (idx, pos, rotXYZ, len) => {
    const bagGrp = new THREE.Group();
    bagGrp.position.set(pos[0], pos[1], pos[2]);
    bagGrp.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);

    const rBag = 0.036 * S;
    const bagPath = [
      [0, 0, 0],
      [0, len * 0.25, 0.006 * S],
      [0, len * 0.55, 0.008 * S],
      [0, len * 0.82, 0.004 * S],
      [0, len, -0.004 * S]
    ];
    const bagGeo = makeLoftSurface(bagPath, [
      { t: 0.00, profile: 'circle', scaleX: rBag * 0.12, scaleY: rBag * 0.10 },
      { t: 0.12, profile: 'circle', scaleX: rBag * 0.92, scaleY: rBag * 0.78 },
      { t: 0.50, profile: 'circle', scaleX: rBag * 1.05, scaleY: rBag * 0.86 },
      { t: 0.88, profile: 'circle', scaleX: rBag * 0.88, scaleY: rBag * 0.74 },
      { t: 1.00, profile: 'circle', scaleX: rBag * 0.10, scaleY: rBag * 0.08 }
    ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    bagGrp.add(markNamedPart(makeMesh(`bread_baguette_${idx}`, bagGeo, matCrust)));
    bagGeo.dispose();

    const slashGeo = makeRoundedBox(0.038 * S, 0.011 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    for (let s = 0; s < 4; s++) {
      const sy = len * (0.24 + s * 0.17);
      const slash = makeMesh(`bread_baguette_${idx}_score_${s + 1}`, slashGeo, matScore);
      slash.position.set(0, sy, rBag * 0.82);
      slash.rotation.z = 0.42;
      bagGrp.add(slash);
    }
    slashGeo.dispose();
    return bagGrp;
  };

  animGroup.add(buildBaguette(
    1,
    [L.innerRx * 0.16, L.nestY + 0.012 * S, -L.innerRz * 0.10],
    [-0.64, -0.32, -0.46],
    0.31 * S
  ));
  animGroup.add(buildBaguette(
    2,
    [L.innerRx * 0.34, L.nestY + 0.016 * S, -L.innerRz * 0.24],
    [-0.58, -0.48, -0.60],
    0.27 * S
  ));

  // 4. Full Feast Pastries (Glazed Butter Croissants, Brioche Bun & Sesame Braid)
  if (L.isFullFeast) {
    const buildCroissant = (idx, pos, rotY, tiltX, scaleC) => {
      const cGrp = new THREE.Group();
      cGrp.position.set(pos[0], pos[1], pos[2]);
      cGrp.rotation.set(tiltX, rotY, (rand() - 0.5) * 0.08);
      const rC = 0.052 * S * scaleC;
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const ang = -Math.PI * 0.62 + t * Math.PI * 1.24;
        pts.push([Math.sin(ang) * rC * 1.15, Math.sin(t * Math.PI) * 0.010 * S * scaleC, Math.cos(ang) * rC * 0.72 - rC * 0.35]);
      }
      const radii = [0.008, 0.018, 0.027, 0.034, 0.036, 0.034, 0.027, 0.018, 0.008].map((v) => v * S * scaleC);
      const bodyGeo = makeTaperedTube(pts, radii, 14, 10, { profile: 'round' });
      cGrp.add(markNamedPart(makeMesh(`pastry_croissant_${idx}`, bodyGeo, matGlaze)));
      bodyGeo.dispose();

      for (const [rIdx, segPos] of [[1, -0.022], [2, 0], [3, 0.022]]) {
        const ribR = (rIdx === 2 ? 0.037 : 0.030) * S * scaleC;
        const ribGeo = makeTaperedTube([
          [segPos * S * scaleC, -ribR * 0.25, ribR * 0.55],
          [segPos * S * scaleC, ribR * 0.92, ribR * 0.38],
          [segPos * S * scaleC, ribR * 0.20, -ribR * 0.45]
        ], [0.004 * S * scaleC, 0.0065 * S * scaleC, 0.004 * S * scaleC], 6, 6, { profile: 'ribbon' });
        cGrp.add(makeMesh(`pastry_croissant_${idx}_fold_${rIdx}`, ribGeo, matCrust));
        ribGeo.dispose();
      }
      return cGrp;
    };

    animGroup.add(buildCroissant(1, [L.innerRx * 0.32, L.nestY + 0.068 * S, L.innerRz * 0.34], -0.45, 0.16, 1.0));
    animGroup.add(buildCroissant(2, [L.innerRx * 0.04, L.nestY + 0.082 * S, L.innerRz * 0.46], 0.22, 0.12, 0.88));

    // Glazed Brioche à Tête with toasted sesame seeds
    const rBrioche = 0.044 * S;
    const briocheGeo = makeLatheProfile([
      [0, 0], [rBrioche * 0.72, 0], [rBrioche, 0.032 * S],
      [rBrioche * 0.86, 0.054 * S], [rBrioche * 0.46, 0.060 * S],
      [rBrioche * 0.54, 0.078 * S], [rBrioche * 0.32, 0.092 * S], [0, 0.095 * S]
    ], 14);
    const briocheGrp = new THREE.Group();
    briocheGrp.position.set(-L.innerRx * 0.46, L.nestY + 0.042 * S, -L.innerRz * 0.30);
    briocheGrp.rotation.set(0.10, 0.4, -0.14);
    briocheGrp.add(markNamedPart(makeMesh('pastry_brioche_bun', briocheGeo, matGlaze)));
    briocheGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(0.0045 * S, 6, 4);
    for (let si = 0; si < 5; si++) {
      const sa = (si / 5) * Math.PI * 2;
      const seed = makeMesh(`pastry_brioche_seed_${si + 1}`, seedGeo, matSeed, false);
      seed.position.set(Math.cos(sa) * rBrioche * 0.36, 0.086 * S, Math.sin(sa) * rBrioche * 0.36);
      seed.scale.set(1.4, 0.65, 0.8);
      briocheGrp.add(seed);
    }
    seedGeo.dispose();
    animGroup.add(briocheGrp);
  }

  // 5. Overhead Braided Handle, Brass Rivet Brackets & Front Bakery Tag Plaque
  if (L.hasHandleAndTag) {
    const handlePts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      const ang = t * Math.PI;
      const hx = -Math.cos(ang) * (L.rTop - 0.008 * S);
      const hy = L.basketH + L.rimH * 0.35 + Math.sin(ang) * L.handleH;
      const hz = Math.sin(ang * 2) * 0.004 * S;
      handlePts.push([hx, hy, hz]);
    }
    const handleGeo = makeTaperedTube(handlePts, 0.0135 * S, 20, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('basket_wicker_handle', handleGeo, matRim)));
    handleGeo.dispose();

    // Central cloth handle wrap for grip comfort & color contrast
    const wrapPts = handlePts.slice(5, 10);
    const wrapGeo = makeTaperedTube(wrapPts, 0.0175 * S, 10, 8, { profile: 'round' });
    animGroup.add(makeMesh('basket_handle_wrap', wrapGeo, matClothTrim));
    wrapGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const br = makeMesh(`basket_handle_bracket_${tag}`, bracketGeo, matBrass);
      br.position.set(sx * (L.rTop - 0.006 * S), L.basketH + 0.006 * S, 0);
      animGroup.add(br);

      const rv = makeMesh(`basket_handle_rivet_${tag}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.rTop + 0.008 * S), L.basketH + 0.006 * S, 0);
      animGroup.add(rv);
    }
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Front wooden bakery plaque + 256x128 canvas decal + localized warm wax seal
    const plaqueZ = L.rTop * L.aspectZ + 0.016 * S;
    const plaqueY = L.basketH * 0.62;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('bakery_front_plaque', plaqueGeo, matPlaque));
    plaqueMesh.position.set(0, plaqueY, plaqueZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const hangerGeo = new THREE.TorusGeometry(0.016 * S, 0.0038 * S, 6, 12);
    const hanger = makeMesh('bakery_plaque_hanger', hangerGeo, matBrass);
    hanger.position.set(0, plaqueY + 0.040 * S, plaqueZ - 0.004 * S);
    animGroup.add(hanger);
    hangerGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_bakery_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C6B3F';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.42, w - 36);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('ARTISAN LOAVES', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });
    mountSurfaceDecal('bakery_plaque_sign_decal', plaqueMesh, matPlaqueDecal, [0.124 * S, 0.054 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const sealGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const sealMesh = makeMesh('bakery_hearth_seal', sealGeo, matSealGlow, false);
    sealMesh.position.set(0.058 * S, plaqueY + 0.026 * S, plaqueZ + 0.012 * S);
    sealMesh.scale.set(1.0, 1.0, 0.55);
    animGroup.add(sealMesh);
    sealGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.basketH + (L.hasHandleAndTag ? L.handleH * 0.55 : 0.04 * S), 0], [0, 0, 0], {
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