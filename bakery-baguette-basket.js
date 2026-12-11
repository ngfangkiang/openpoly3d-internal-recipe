// Asset: bakery_baguette_basket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'bakery_baguette_basket',
  name: 'Bakery Baguette Basket',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['bakery', 'baguette', 'bread', 'basket', 'food', 'culinary', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for picking up or placing the bakery baguette basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paris_boulangerie',
      options: ['paris_boulangerie', 'rustic_sourdough', 'golden_brioche']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    baguetteCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasClothAndTag: {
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
      label: 'Paris Boulangerie Basket',
      values: { colorway: 'paris_boulangerie', accentColor: '', basketHeight: 0.30, baguetteCount: 5, hasClothAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Bread Basket',
      values: { colorway: 'rustic_sourdough', accentColor: '', basketHeight: 0.24, baguetteCount: 3, hasClothAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Artisan Harvest',
      values: { colorway: 'golden_brioche', accentColor: '', basketHeight: 0.38, baguetteCount: 6, hasClothAndTag: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Warm Evening Bakery Glow',
      values: { colorway: 'paris_boulangerie', accentColor: '#FF9E2C', basketHeight: 0.32, baguetteCount: 5, hasClothAndTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low Rustic Sourdough Bin',
      values: { colorway: 'rustic_sourdough', accentColor: '#3B8C5A', basketHeight: 0.26, baguetteCount: 4, hasClothAndTag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_croissant_tray',
    'artisan_sourdough_loaf',
    'cafe_espresso_cup',
    'bakery_butter_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paris_boulangerie', 'rustic_sourdough', 'golden_brioche'], 'paris_boulangerie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketHeight = clamp(options.basketHeight, 0.24, 0.38, 0.30);
  const baguetteCount = clampInt(options.baguetteCount, 3, 6, 5);
  const hasClothAndTag = options.hasClothAndTag !== undefined ? Boolean(options.hasClothAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketHeight, baguetteCount, hasClothAndTag, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    paris_boulangerie: {
      wicker: '#B8864B',
      rim: '#8C5E30',
      cloth: '#C93B4B',
      clothTrim: '#FFF6E5',
      crust: '#D6933E',
      glaze: '#C47728',
      crumb: '#F6E2B3',
      tagWood: '#6E4726',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    rustic_sourdough: {
      wicker: '#8E6338',
      rim: '#5E3E22',
      cloth: '#3B8C5A',
      clothTrim: '#F5EEDC',
      crust: '#A8622E',
      glaze: '#8E4B1E',
      crumb: '#EAD09B',
      tagWood: '#4E341E',
      brass: '#C49548',
      glow: '#FFB347'
    },
    golden_brioche: {
      wicker: '#CFA362',
      rim: '#9C6B3F',
      cloth: '#2F6FD6',
      clothTrim: '#FFF6E5',
      crust: '#E09D38',
      glaze: '#CC7E22',
      crumb: '#FBE6A6',
      tagWood: '#7A4E2A',
      brass: '#E6B84C',
      glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paris_boulangerie;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const basketH = basketHeight * S;
  const rBot = 0.126 * S;
  const rMid = 0.152 * S;
  const rTop = 0.168 * S;
  const wallT = 0.018 * S;
  const bottomFloorY = 0.022 * S;
  const rInnerTop = rTop - wallT - 0.006 * S;
  const rLoaf = 0.033 * S;
  const rRing = 0.068 * S;
  const loafLenBase = (basketHeight + 0.18) * S;

  const L = strictLayout({
    S, basketH, rBot, rMid, rTop, wallT, bottomFloorY, rInnerTop, rLoaf, rRing, loafLenBase
  });

  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket', aoMode: 'warm'
  });
  const matRim = makeMat('mat_basket_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
  });
  const matCloth = makeMat('mat_bakery_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matClothTrim = makeMat('mat_bakery_cloth_trim', 'cloth_accent', {
    color: pal.clothTrim, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_baguette_crust', 'organic_skin', {
    color: pal.crust, roughness: 0.68, metalness: 0.02, aoMode: 'warm'
  });
  const matGlaze = makeMat('mat_baguette_glaze', 'organic_skin', {
    color: pal.glaze, roughness: 0.18, metalness: 0.04, aoMode: 'warm'
  });
  const matCrumb = makeMat('mat_baguette_crumb', 'primary_surface', {
    color: pal.crumb, roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matTagWood = makeMat('mat_tag_wood', 'wood_natural', {
    color: pal.tagWood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_bakery_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paris_boulangerie;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_basket_rim) matByName.mat_basket_rim.color.set(p.rim);
    if (matByName.mat_bakery_cloth) matByName.mat_bakery_cloth.color.set(cHex);
    if (matByName.mat_bakery_cloth_trim) matByName.mat_bakery_cloth_trim.color.set(p.clothTrim);
    if (matByName.mat_baguette_crust) matByName.mat_baguette_crust.color.set(p.crust);
    if (matByName.mat_baguette_glaze) matByName.mat_baguette_glaze.color.set(p.glaze);
    if (matByName.mat_baguette_crumb) matByName.mat_baguette_crumb.color.set(p.crumb);
    if (matByName.mat_tag_wood) matByName.mat_tag_wood.color.set(p.tagWood);
    if (matByName.mat_bakery_brass) matByName.mat_bakery_brass.color.set(p.brass);
    if (matByName.mat_bakery_glow) {
      matByName.mat_bakery_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bakery_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_bakery_glow, gHex, 1.35);
    }
  });

  const evalBasketOuterR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.basketH));
    return L.rBot + (L.rTop - L.rBot) * u + Math.sin(u * Math.PI) * 0.012 * S;
  };

  const basketGeo = makeLatheProfile([
    [0, 0],
    [L.rBot * 0.94, 0],
    [L.rBot, 0.016 * S],
    [evalBasketOuterR(L.basketH * 0.30), L.basketH * 0.30],
    [evalBasketOuterR(L.basketH * 0.62), L.basketH * 0.62],
    [L.rTop, L.basketH],
    [L.rTop - L.wallT * 0.35, L.basketH + 0.012 * S],
    [L.rTop - L.wallT, L.basketH],
    [evalBasketOuterR(L.basketH * 0.55) - L.wallT, L.basketH * 0.55],
    [L.rBot - L.wallT, L.bottomFloorY],
    [0, L.bottomFloorY]
  ], 20);
  const basketMesh = markNamedPart(makeMesh('basket_wicker_shell', basketGeo, matWicker));
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const makeRingPts = (radius, y, count = 20) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, y, Math.sin(a) * radius]);
    }
    return pts;
  };

  const rimGeo = makeTaperedTube(makeRingPts(L.rTop - 0.002 * S, L.basketH + 0.008 * S, 20), 0.014 * S, 24, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('basket_rim_braid', rimGeo, matRim)));
  rimGeo.dispose();

  const midBandY = L.basketH * 0.48;
  const midBandGeo = makeTaperedTube(makeRingPts(evalBasketOuterR(midBandY) + 0.003 * S, midBandY, 20), 0.008 * S, 20, 6, { closed: true, profile: 'strap' });
  animGroup.add(makeMesh('basket_mid_band', midBandGeo, matRim));
  midBandGeo.dispose();

  const baseHoopGeo = makeTaperedTube(makeRingPts(L.rBot + 0.003 * S, 0.014 * S, 18), 0.010 * S, 20, 6, { closed: true });
  animGroup.add(makeMesh('basket_base_hoop', baseHoopGeo, matRim));
  baseHoopGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.013 * S, 0.005 * S, 6, 10));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const yLo = L.basketH * 0.72;
    const yHi = L.basketH * 0.90;
    const rLo = evalBasketOuterR(yLo);
    const rHi = evalBasketOuterR(yHi);
    const handlePts = [
      [sx * (rLo - 0.012 * S), yLo, -0.022 * S],
      [sx * (rLo + 0.036 * S), yLo + 0.018 * S, -0.014 * S],
      [sx * (rHi + 0.044 * S), (yLo + yHi) * 0.52, 0],
      [sx * (rHi + 0.032 * S), yHi + 0.010 * S, 0.014 * S],
      [sx * (rHi - 0.012 * S), yHi, 0.022 * S]
    ];
    const hGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 7);
    animGroup.add(markNamedPart(makeMesh(`basket_handle_${tag}`, hGeo, matRim)));
    hGeo.dispose();

    for (const [ci, cy, cz] of [[1, yLo, -0.020 * S], [2, yHi, 0.020 * S]]) {
      const col = makeMesh(`handle_collar_${tag}_${ci}`, collarGeo, matBrass);
      col.position.set(sx * (evalBasketOuterR(cy) + 0.003 * S), cy, cz);
      col.rotation.y = Math.PI * 0.5;
      animGroup.add(col);
    }
  }
  collarGeo.dispose();

  if (hasClothAndTag) {
    const clothTopY = L.basketH + 0.022 * S;
    const clothBotY = L.basketH - 0.068 * S;
    const rClothTop = L.rTop + 0.014 * S;
    const rClothBot = evalBasketOuterR(clothBotY) + 0.012 * S;
    const clothCollarGeo = makeLatheProfile([
      [L.rTop - L.wallT + 0.002 * S, L.basketH - 0.045 * S],
      [L.rTop - L.wallT * 0.35, clothTopY],
      [rClothTop, clothTopY - 0.008 * S],
      [rClothBot, clothBotY],
      [rClothBot - 0.006 * S, clothBotY],
      [rClothTop - 0.007 * S, clothTopY - 0.014 * S],
      [L.rTop - L.wallT + 0.007 * S, L.basketH - 0.045 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('basket_linen_collar', clothCollarGeo, matCloth)));
    clothCollarGeo.dispose();

    const trimPts = makeRingPts(rClothBot + 0.002 * S, clothBotY + 0.010 * S, 20);
    const trimGeo = makeTaperedTube(trimPts, 0.0045 * S, 20, 6, { closed: true, profile: 'strap' });
    animGroup.add(makeMesh('basket_linen_hem_trim', trimGeo, matClothTrim));
    trimGeo.dispose();

    const flapGeo = makeSubdividedSheet(0.115 * S, 0.110 * S, 0.007 * S, {
      segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.72, wrapCurvX: 1.8, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const flapMesh = makeMesh('basket_linen_drape_flap', flapGeo, matCloth);
    const flapAng = 0.58;
    const rFlap = rClothTop + 0.002 * S;
    flapMesh.position.set(Math.sin(flapAng) * rFlap, L.basketH + 0.008 * S, Math.cos(flapAng) * rFlap);
    flapMesh.rotation.y = flapAng;
    animGroup.add(flapMesh);
    flapGeo.dispose();

    const tagW = 0.125 * S;
    const tagH = 0.072 * S;
    const tagD = 0.012 * S;
    const tagY = L.basketH * 0.56;
    const tagZ = Math.max(evalBasketOuterR(tagY + tagH * 0.5), evalBasketOuterR(tagY - tagH * 0.5)) + 0.016 * S;

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.008 * S, 1, 2.4));
    const tagMesh = markNamedPart(makeMesh('bakery_price_tag', tagGeo, matTagWood));
    tagMesh.position.set(0, tagY, tagZ);
    tagMesh.rotation.z = -0.05;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const grommet = makeMesh('bakery_tag_grommet', new THREE.TorusGeometry(0.007 * S, 0.0028 * S, 6, 10), matBrass);
    grommet.position.set(0, tagY + tagH * 0.36, tagZ + tagD * 0.35);
    animGroup.add(grommet);

    const cordPts = [
      [-0.016 * S, L.basketH + 0.012 * S, L.rTop - 0.004 * S],
      [-0.008 * S, L.basketH + 0.018 * S, rClothTop + 0.006 * S],
      [0, tagY + tagH * 0.38, tagZ + 0.002 * S],
      [0.008 * S, L.basketH + 0.018 * S, rClothTop + 0.006 * S],
      [0.016 * S, L.basketH + 0.012 * S, L.rTop - 0.004 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6);
    animGroup.add(makeMesh('bakery_tag_cord', cordGeo, matClothTrim));
    cordGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_bakery_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B241E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('BAGUETTES', w * 0.5, h * 0.40, w - 36);
      ctx2d.fillStyle = '#F7C95B';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('FRESH BAKED', w * 0.5, h * 0.72, w - 44);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });
    mountSurfaceDecal('bakery_tag_signage', tagMesh, matSignDecal, [tagW * 0.86, tagH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const dyRim = Math.max(0.18 * S, L.basketH - L.bottomFloorY);
  const maxSafeTilt = Math.max(0.06, Math.min(0.16, (L.rInnerTop - L.rRing - L.rLoaf - 0.004 * S) / dyRim));

  const buildBaguette = (idx, baseX, baseZ, loafLen, tiltX, tiltZ, yawY) => {
    const loafGroup = new THREE.Group();
    loafGroup.name = `baguette_group_${idx}`;
    loafGroup.position.set(baseX, L.bottomFloorY + 0.004 * S, baseZ);
    loafGroup.rotation.set(tiltX, yawY, tiltZ);
    animGroup.add(loafGroup);

    const loafGeo = makeLatheProfile([
      [0, 0],
      [L.rLoaf * 0.58, 0.018 * S],
      [L.rLoaf * 0.96, 0.068 * S],
      [L.rLoaf * 1.05, loafLen * 0.46],
      [L.rLoaf * 1.02, loafLen * 0.76],
      [L.rLoaf * 0.82, loafLen - 0.048 * S],
      [L.rLoaf * 0.44, loafLen - 0.016 * S],
      [0, loafLen]
    ], 12, [1.0, 1.0, 0.86]);
    const loafMesh = markNamedPart(makeMesh(`baguette_loaf_${idx}`, loafGeo, matCrust));
    loafGroup.add(loafMesh);
    loafGeo.dispose();

    const slashCount = 4;
    for (let s = 0; s < slashCount; s++) {
      const sy = loafLen * (0.48 + s * 0.115);
      const earGeo = makeRoundedBox(L.rLoaf * 1.15, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
      const ear = makeMesh(`baguette_${idx}_score_${s + 1}`, earGeo, s % 2 === 0 ? matCrumb : matGlaze);
      ear.position.set(0, sy, L.rLoaf * 0.78);
      ear.rotation.set(0.12, 0, 0.42);
      loafGroup.add(ear);
      earGeo.dispose();
    }
  };

  buildBaguette(
    1,
    0,
    0,
    L.loafLenBase * 1.06,
    (rand() - 0.5) * 0.06,
    (rand() - 0.5) * 0.06,
    0.25
  );

  const outerCount = baguetteCount - 1;
  for (let i = 0; i < outerCount; i++) {
    const ang = (i / outerCount) * Math.PI * 2 + 0.42;
    const bx = Math.cos(ang) * L.rRing;
    const bz = Math.sin(ang) * L.rRing;
    const tilt = maxSafeTilt * (0.86 + rand() * 0.14);
    const tiltX = Math.sin(ang) * tilt;
    const tiltZ = -Math.cos(ang) * tilt;
    const lenVar = L.loafLenBase * (0.90 + (i % 3) * 0.055);
    buildBaguette(i + 2, bx, bz, lenVar, tiltX, tiltZ, -ang + Math.PI * 0.5);
  }

  const lampAng = -0.62;
  const rLampRim = L.rTop + 0.008 * S;
  const lampX = Math.sin(lampAng) * rLampRim;
  const lampZ = Math.cos(lampAng) * rLampRim;
  const lampY = L.basketH + 0.018 * S;

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const clipMesh = makeMesh('bakery_lamp_clip', clipGeo, matBrass);
  clipMesh.position.set(lampX, lampY - 0.008 * S, lampZ);
  clipMesh.rotation.y = lampAng;
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.016 * S, 0.014 * S], [0, 0.018 * S]
  ], 10));
  const capMesh = makeMesh('bakery_lamp_cap', capGeo, matBrass);
  capMesh.position.set(lampX + Math.sin(lampAng) * 0.014 * S, lampY + 0.006 * S, lampZ + Math.cos(lampAng) * 0.014 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const bulbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 1)));
  const bulbMesh = markNamedPart(makeMesh('bakery_fairy_bulb', bulbGeo, matGlow, false));
  bulbMesh.position.set(lampX + Math.sin(lampAng) * 0.014 * S, lampY + 0.026 * S, lampZ + Math.cos(lampAng) * 0.014 * S);
  animGroup.add(bulbMesh);
  bulbGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.basketH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_baguette_basket',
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