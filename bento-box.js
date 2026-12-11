// Asset: bento_box | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Japanese lacquer bento box with compartmentalized onigiri, tamagoyaki, teriyaki salmon,
// broccoli florets, garnish cluster, propped crest lid, and bamboo chopstick set.

export const meta = {
  id: 'bento_box',
  name: 'Stylized Lacquer Bento Box',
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
  sceneTags: ['bento', 'food', 'japanese', 'lunchbox', 'sushi', 'pickup', 'culinary', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for handheld pickup or table placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urushi_crimson',
      options: ['urushi_crimson', 'cedar_magewappa', 'midnight_sakura']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasChopsticksAndLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGarnishCluster: {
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
      label: 'Urushi Lacquer Bento',
      values: {
        colorway: 'urushi_crimson',
        accentColor: '',
        boxWidth: 0.44,
        hasChopsticksAndLid: true,
        hasGarnishCluster: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Cedar Snack Box',
      values: {
        colorway: 'cedar_magewappa',
        accentColor: '',
        boxWidth: 0.34,
        hasChopsticksAndLid: false,
        hasGarnishCluster: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sakura Feast Bento',
      values: {
        colorway: 'midnight_sakura',
        accentColor: '',
        boxWidth: 0.56,
        hasChopsticksAndLid: true,
        hasGarnishCluster: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern Night Bento',
      values: {
        colorway: 'midnight_sakura',
        accentColor: '#FF9E2C',
        boxWidth: 0.46,
        hasChopsticksAndLid: true,
        hasGarnishCluster: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Cedar Picnic Tray',
      values: {
        colorway: 'cedar_magewappa',
        accentColor: '#C93B4B',
        boxWidth: 0.48,
        hasChopsticksAndLid: false,
        hasGarnishCluster: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'salmon_nigiri_plate',
    'matcha_tea_cup',
    'ramen_noodle_bowl',
    'bamboo_chopstick_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urushi_crimson', 'cedar_magewappa', 'midnight_sakura'], 'urushi_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.34, 0.56, 0.44);
  const hasChopsticksAndLid = options.hasChopsticksAndLid !== undefined ? Boolean(options.hasChopsticksAndLid) : true;
  const hasGarnishCluster = options.hasGarnishCluster !== undefined ? Boolean(options.hasGarnishCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasChopsticksAndLid, hasGarnishCluster, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    urushi_crimson: {
      outer: '#231D22',
      inner: '#B52B2B',
      gold: '#D8A648',
      band: '#C93B4B',
      crest: '#FF9E2C',
      rest: '#F2E8D5',
      outerRough: 0.26
    },
    cedar_magewappa: {
      outer: '#C4925E',
      inner: '#D8AE7E',
      gold: '#C9963E',
      band: '#3B6E52',
      crest: '#FF9E2C',
      rest: '#5A7D64',
      outerRough: 0.72
    },
    midnight_sakura: {
      outer: '#1E2538',
      inner: '#9E2A42',
      gold: '#E6B85C',
      band: '#E07A9A',
      crest: '#FF8AB8',
      rest: '#F6DCE4',
      outerRough: 0.24
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urushi_crimson;
  const bandHex = resolveHex(accentColor, pal.band);
  const crestHex = resolveHex(accentColor, pal.crest);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxD = 0.31 * S;
  const boxH = 0.106 * S;
  const footH = 0.014 * S;
  const wallT = 0.018 * S;
  const recessDepth = boxH * 0.76;
  const cavityFloorY = footH + boxH - recessDepth;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const divX = -innerW * 0.04;
  const subDivZ = -innerD * 0.04;
  const leftZoneW = (divX + innerW * 0.5) - 0.010 * S;
  const leftCenterX = (-innerW * 0.5 + divX) * 0.5;
  const rightZoneW = (innerW * 0.5 - divX) - 0.010 * S;
  const rightCenterX = (divX + innerW * 0.5) * 0.5;
  const rightFrontD = (innerD * 0.5 - subDivZ) - 0.008 * S;
  const rightFrontZ = (subDivZ + innerD * 0.5) * 0.5;
  const rightBackD = (subDivZ + innerD * 0.5) - 0.008 * S;
  const rightBackZ = (-innerD * 0.5 + subDivZ) * 0.5;
  const lidW = boxW * 1.02;
  const lidSpan = boxD * 1.02;
  const lidThick = 0.022 * S;
  const lidTiltRad = 1.16;

  const L = strictLayout({
    S, boxW, boxD, boxH, footH, wallT, recessDepth, cavityFloorY,
    innerW, innerD, divX, subDivZ,
    leftZoneW, leftCenterX, rightZoneW, rightCenterX,
    rightFrontD, rightFrontZ, rightBackD, rightBackZ,
    lidW, lidSpan, lidThick, lidTiltRad
  });

  const matOuter = makeMat('mat_bento_outer', colorway === 'cedar_magewappa' ? 'wood_natural' : 'primary_surface', {
    color: pal.outer,
    roughness: pal.outerRough,
    metalness: 0.04,
    clearcoat: colorway === 'cedar_magewappa' ? 0.0 : 0.45,
    clearcoatRoughness: 0.22
  });
  const matInner = makeMat('mat_bento_inner', 'secondary_trim', {
    color: pal.inner,
    roughness: colorway === 'cedar_magewappa' ? 0.68 : 0.28,
    metalness: 0.03
  });
  const matGold = makeMat('mat_bento_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBand = makeMat('mat_bento_band', 'cloth_accent', {
    color: bandHex,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_bento_rice', 'organic_skin', {
    color: '#FFF8EA',
    roughness: 0.85,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matNori = makeMat('mat_bento_nori', 'cloth_accent', {
    color: '#1E2C21',
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matSalmon = makeMat('mat_bento_salmon', 'organic_skin', {
    color: '#E66843',
    roughness: 0.18,
    metalness: 0.04,
    clearcoat: 0.50,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matEgg = makeMat('mat_bento_egg', 'organic_skin', {
    color: '#F4C344',
    roughness: 0.58,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matEggSear = makeMat('mat_bento_egg_sear', 'wood_natural', {
    color: '#B8742A',
    roughness: 0.72,
    metalness: 0.0
  });
  const matGreens = makeMat('mat_bento_greens', 'organic_skin', {
    color: '#46963E',
    roughness: 0.68,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matTomato = makeMat('mat_bento_tomato', 'organic_skin', {
    color: '#DC3434',
    roughness: 0.14,
    metalness: 0.05,
    clearcoat: 0.65,
    clearcoatRoughness: 0.12,
    aoMode: 'warm'
  });
  const matBamboo = makeMat('mat_bento_bamboo', 'wood_natural', {
    color: '#C99B5E',
    roughness: 0.70,
    metalness: 0.02
  });
  const matRest = makeMat('mat_bento_rest', 'stone_mineral', {
    color: pal.rest,
    roughness: 0.30,
    metalness: 0.04
  });
  const matCup = makeMat('mat_bento_cup', 'cloth_accent', {
    color: '#F5E4C8',
    roughness: 0.78,
    metalness: 0.0
  });
  const matEmblem = makeMat('mat_bento_emblem', 'emissive_core', {
    color: crestHex,
    roughness: 0.16,
    metalness: 0.20,
    emissive: crestHex,
    emissiveIntensity: nightMode ? 1.32 : 0.14,
    dayEmissive: crestHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: crestHex,
    nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urushi_crimson;
    const bHex = rHex(applied.accentColor, p.band);
    const cHex = rHex(applied.accentColor, p.crest);
    if (matByName.mat_bento_outer) {
      matByName.mat_bento_outer.color.set(p.outer);
      setBasePbr(matByName.mat_bento_outer, { roughness: p.outerRough });
    }
    if (matByName.mat_bento_inner) matByName.mat_bento_inner.color.set(p.inner);
    if (matByName.mat_bento_gold) matByName.mat_bento_gold.color.set(p.gold);
    if (matByName.mat_bento_band) matByName.mat_bento_band.color.set(bHex);
    if (matByName.mat_bento_rest) matByName.mat_bento_rest.color.set(p.rest);
    if (matByName.mat_bento_emblem) {
      matByName.mat_bento_emblem.color.set(cHex);
      setDayEmissive(matByName.mat_bento_emblem, cHex, 0.14);
      setNightEmissive(matByName.mat_bento_emblem, cHex, 1.32);
    }
  });

  // 1. Primary Bento Box Shell (Recessed Hollow Cavity + Plinth Feet + Gold Rim)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.92, L.footH, L.boxD * 0.90, 0.008 * S, 2, 2.35));
  const plinthMesh = markNamedPart(makeMesh('bento_base_plinth', plinthGeo, matOuter));
  plinthMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const shellGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.recessDepth, 0.010 * S, { upAxis: '+y' });
  const shellMesh = markNamedPart(makeMesh('bento_box_shell', shellGeo, matOuter));
  shellMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW * 0.99, 0.008 * S, L.innerD * 0.99, 0.003 * S, 1, 2.2);
  const linerMesh = makeMesh('bento_interior_liner', linerGeo, matInner);
  linerMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // Gold lip trim strips along outer top perimeter (stepped 0.005*S proud to prevent Z-fighting)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.009 * S, L.boxD - 0.006 * S, 0.003 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`bento_rim_${sz > 0 ? 'front' : 'back'}`, rimFBGeo, matGold);
    rimFB.position.set(0, L.footH + L.boxH - 0.006 * S, sz * (L.boxD * 0.5 + 0.002 * S));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`bento_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matGold);
    rimLR.position.set(sx * (L.boxW * 0.5 + 0.002 * S), L.footH + L.boxH - 0.006 * S, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // Woven elastic bento strap wrapping the waist + front gold sakura clasp
  const bandPts = [
    [-L.boxW * 0.5 - 0.006 * S, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.006 * S],
    [L.boxW * 0.5 + 0.006 * S, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.006 * S],
    [L.boxW * 0.5 + 0.006 * S, L.footH + L.boxH * 0.48, L.boxD * 0.5 + 0.006 * S],
    [-L.boxW * 0.5 - 0.006 * S, L.footH + L.boxH * 0.48, L.boxD * 0.5 + 0.006 * S]
  ];
  const bandGeo = makeTaperedTube(bandPts, 0.007 * S, 24, 6, {
    closed: true,
    profile: 'strap',
    aspect: 2.8,
    normalHint: [0, 1, 0]
  });
  const bandMesh = markNamedPart(makeMesh('bento_elastic_band', bandGeo, matBand));
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const claspBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.020 * S, 0.012 * S], [0, 0.012 * S]
  ], 14));
  const claspBezel = markNamedPart(makeMesh('bento_front_clasp', claspBezelGeo, matGold));
  claspBezel.rotation.x = Math.PI * 0.5;
  claspBezel.position.set(0, L.footH + L.boxH * 0.48, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(claspBezel);
  claspBezelGeo.dispose();

  const claspGemGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.014 * S, 0.007 * S], [0.007 * S, 0.011 * S], [0, 0.012 * S]
  ], 12);
  const claspGem = makeMesh('bento_clasp_emblem', claspGemGeo, matEmblem, false);
  claspGem.rotation.x = Math.PI * 0.5;
  claspGem.position.set(0, L.footH + L.boxH * 0.48, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(claspGem);
  claspGemGeo.dispose();

  // Internal compartment dividers
  const divH = L.recessDepth * 0.84;
  const mainDivGeo = makeRoundedBox(0.009 * S, divH, L.innerD * 0.98, 0.003 * S, 1, 2.2);
  const mainDiv = markNamedPart(makeMesh('bento_divider_main', mainDivGeo, matInner));
  mainDiv.position.set(L.divX, L.cavityFloorY + divH * 0.5, 0);
  animGroup.add(mainDiv);
  mainDivGeo.dispose();

  const subDivGeo = makeRoundedBox(L.rightZoneW * 0.98, divH * 0.88, 0.008 * S, 0.003 * S, 1, 2.2);
  const subDiv = makeMesh('bento_divider_sub', subDivGeo, matInner);
  subDiv.position.set(L.rightCenterX, L.cavityFloorY + divH * 0.44, L.subDivZ);
  animGroup.add(subDiv);
  subDivGeo.dispose();

  // 2. Left Compartment: Steamed Rice Bed + Twin Chibi Onigiri + Umeboshi Plum
  const riceBedH = L.recessDepth * 0.56;
  const riceBedGeo = makeRoundedBox(L.leftZoneW * 0.94, riceBedH, L.innerD * 0.92, 0.018 * S, 2, 2.2);
  const riceBed = markNamedPart(makeMesh('bento_rice_bed', riceBedGeo, matRice));
  riceBed.position.set(L.leftCenterX, L.cavityFloorY + riceBedH * 0.5 + 0.004 * S, 0);
  animGroup.add(riceBed);
  riceBedGeo.dispose();

  const riceTopY = L.cavityFloorY + riceBedH + 0.004 * S;
  const rOnigiri = Math.min(L.leftZoneW * 0.38, L.innerD * 0.21);
  const onigiriThick = Math.min(L.leftZoneW * 0.48, 0.056 * S);
  const onigiriPts = [
    [0, rOnigiri * 1.05],
    [rOnigiri * 1.02, -rOnigiri * 0.68],
    [-rOnigiri * 1.02, -rOnigiri * 0.68]
  ];
  const onigiriGeo = makeBeveledExtrude(onigiriPts, onigiriThick, 0.012 * S, {
    axis: 'x',
    cornerRadius: rOnigiri * 0.36,
    cornerSegments: 4,
    bevelSegments: 2
  });
  const noriBandGeo = makeRoundedBox(onigiriThick + 0.008 * S, rOnigiri * 0.72, rOnigiri * 0.92, 0.004 * S, 1, 2.2);

  for (const [oi, oz, tiltZ] of [[1, -L.innerD * 0.20, 0.14], [2, L.innerD * 0.18, -0.10]]) {
    const oniGroup = makeGroup(`onigiri_group_${oi}`);
    oniGroup.position.set(L.leftCenterX + (oi === 1 ? -0.006 * S : 0.006 * S), riceTopY + rOnigiri * 0.24, oz);
    oniGroup.rotation.set((rand() - 0.5) * 0.08, (oi === 1 ? 0.18 : -0.16), tiltZ);
    const oniMesh = markNamedPart(makeMesh(`bento_onigiri_${oi}`, onigiriGeo, matRice));
    oniGroup.add(oniMesh);
    const noriMesh = makeMesh(`bento_onigiri_nori_${oi}`, noriBandGeo, matNori);
    noriMesh.position.set(0, -rOnigiri * 0.40, 0);
    oniGroup.add(noriMesh);
    animGroup.add(oniGroup);
  }
  onigiriGeo.dispose();
  noriBandGeo.dispose();

  const rPlum = Math.min(L.leftZoneW * 0.14, 0.022 * S);
  const plumGeo = makeSmoothBlob(rPlum, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.5, scaleX: 1.05, scaleY: 0.78, scaleZ: 1.0, seed: 11 });
  const plumMesh = makeMesh('bento_umeboshi_plum', plumGeo, matTomato);
  plumMesh.position.set(L.leftCenterX + L.leftZoneW * 0.22, riceTopY + rPlum * 0.55, -0.004 * S);
  animGroup.add(plumMesh);
  plumGeo.dispose();

  // 3. Right-Front Compartment: Rolled Tamagoyaki Slices + Glazed Teriyaki Salmon Fillet
  const eggW = L.rightZoneW * 0.38;
  const eggH = L.recessDepth * 0.58;
  const eggD = L.rightFrontD * 0.34;
  const eggGeo = makeRoundedBox(eggW, eggH, eggD, 0.011 * S, 2, 2.3);
  const eggSearGeo = makeRoundedBox(eggW * 0.86, 0.006 * S, eggD * 0.78, 0.002 * S, 1, 2.2);

  for (const [ei, ez, rotY] of [
    [1, L.rightFrontZ - eggD * 0.56, 0.06],
    [2, L.rightFrontZ + eggD * 0.56, -0.05]
  ]) {
    const eggGroup = makeGroup(`tamagoyaki_group_${ei}`);
    eggGroup.position.set(L.rightCenterX - L.rightZoneW * 0.24, L.cavityFloorY + eggH * 0.52 + 0.004 * S, ez);
    eggGroup.rotation.set(0, rotY, (rand() - 0.5) * 0.06);
    eggGroup.add(markNamedPart(makeMesh(`bento_tamagoyaki_${ei}`, eggGeo, matEgg)));
    const sear = makeMesh(`bento_tamagoyaki_sear_${ei}`, eggSearGeo, matEggSear);
    sear.position.set(0, eggH * 0.5 + 0.001 * S, 0);
    eggGroup.add(sear);
    animGroup.add(eggGroup);
  }
  eggGeo.dispose();
  eggSearGeo.dispose();

  const salmonW = L.rightZoneW * 0.44;
  const salmonH = L.recessDepth * 0.56;
  const salmonD = L.rightFrontD * 0.78;
  const salmonGeo = makeRoundedBox(salmonW, salmonH, salmonD, 0.014 * S, 2, 2.25, 0.88);
  const salmonMesh = markNamedPart(makeMesh('bento_teriyaki_salmon', salmonGeo, matSalmon));
  salmonMesh.position.set(L.rightCenterX + L.rightZoneW * 0.22, L.cavityFloorY + salmonH * 0.52 + 0.004 * S, L.rightFrontZ);
  salmonMesh.rotation.set(0.04, -0.08, 0.05);
  animGroup.add(salmonMesh);
  salmonGeo.dispose();

  // Grill sear strips atop the salmon fillet
  const grillGeo = makeRoundedBox(salmonW * 0.74, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let gi = -1; gi <= 1; gi++) {
    const gBar = makeMesh(`bento_salmon_grill_${gi + 2}`, grillGeo, matEggSear);
    gBar.position.set(
      L.rightCenterX + L.rightZoneW * 0.22,
      L.cavityFloorY + salmonH + 0.005 * S,
      L.rightFrontZ + gi * salmonD * 0.24
    );
    gBar.rotation.y = 0.22;
    animGroup.add(gBar);
  }
  grillGeo.dispose();

  // 4. Right-Back Compartment: Silicone Cup + Broccoli Florets + Optional Garnish Cluster
  const rCup = Math.min(L.rightZoneW * 0.22, L.rightBackD * 0.42);
  const cupH = L.recessDepth * 0.62;
  const cupGeo = makeLatheProfile([
    [0, 0], [rCup * 0.72, 0], [rCup, cupH], [rCup * 0.88, cupH], [rCup * 0.64, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const cupMesh = markNamedPart(makeMesh('bento_veggie_cup', cupGeo, matCup));
  cupMesh.position.set(L.rightCenterX - L.rightZoneW * 0.22, L.cavityFloorY + 0.005 * S, L.rightBackZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const rBroccoli = Math.min(rCup * 0.76, 0.032 * S);
  const stemGeo = makeLatheProfile([
    [0, 0], [rBroccoli * 0.34, 0], [rBroccoli * 0.46, cupH * 0.56], [0, cupH * 0.56]
  ], 8);
  const crownGeo = makeSmoothBlob(rBroccoli, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 4.2, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.0, seed: 23 });
  for (const [bi, bxOff, bzOff, rotZ] of [
    [1, -rCup * 0.24, -rCup * 0.12, 0.18],
    [2, rCup * 0.26, rCup * 0.14, -0.22]
  ]) {
    const brocGroup = makeGroup(`broccoli_group_${bi}`);
    brocGroup.position.set(L.rightCenterX - L.rightZoneW * 0.22 + bxOff, L.cavityFloorY + 0.012 * S, L.rightBackZ + bzOff);
    brocGroup.rotation.set((rand() - 0.5) * 0.12, bi * 1.1, rotZ);
    brocGroup.add(makeMesh(`bento_broccoli_stem_${bi}`, stemGeo, matGreens));
    const crown = markNamedPart(makeMesh(`bento_broccoli_crown_${bi}`, crownGeo, matGreens));
    crown.position.set(0, cupH * 0.68, 0);
    brocGroup.add(crown);
    animGroup.add(brocGroup);
  }
  stemGeo.dispose();
  crownGeo.dispose();

  if (hasGarnishCluster) {
    // Glossy cherry tomato + calyx stem in right-back corner
    const rTomato = Math.min(L.rightZoneW * 0.16, L.rightBackD * 0.30, 0.028 * S);
    const tomatoGeo = makeSmoothBlob(rTomato, { wSeg: 12, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 5 });
    const tomatoMesh = markNamedPart(makeMesh('bento_cherry_tomato', tomatoGeo, matTomato));
    tomatoMesh.position.set(L.rightCenterX + L.rightZoneW * 0.24, L.cavityFloorY + rTomato * 0.92 + 0.008 * S, L.rightBackZ - L.rightBackD * 0.10);
    animGroup.add(tomatoMesh);
    tomatoGeo.dispose();

    // Twin edamame pods tucked beside the tomato
    const podGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.018 * S, 0.006 * S, 2, 2.2);
    for (const [pi, pzOff, rotY] of [[1, 0.022 * S, 0.28], [2, 0.038 * S, -0.18]]) {
      const pod = makeMesh(`bento_edamame_pod_${pi}`, podGeo, matGreens);
      pod.position.set(
        L.rightCenterX + L.rightZoneW * 0.20,
        L.cavityFloorY + 0.016 * S,
        L.rightBackZ + Math.min(L.rightBackD * 0.28, pzOff)
      );
      pod.rotation.set(0.08, rotY, (rand() - 0.5) * 0.10);
      animGroup.add(pod);
    }
    podGeo.dispose();

    // Decorative green baran leaf standing along the main divider
    const baranGeo = makeBeveledExtrude([
      [-L.innerD * 0.34, 0],
      [L.innerD * 0.34, 0],
      [L.innerD * 0.32, L.recessDepth * 0.78],
      [L.innerD * 0.16, L.recessDepth * 0.90],
      [0, L.recessDepth * 0.78],
      [-L.innerD * 0.16, L.recessDepth * 0.90],
      [-L.innerD * 0.32, L.recessDepth * 0.78]
    ], 0.003 * S, 0.001 * S, { axis: 'x', bevelSegments: 1 });
    const baranMesh = markNamedPart(makeMesh('bento_baran_leaf', baranGeo, matGreens));
    baranMesh.position.set(L.divX + 0.008 * S, L.cavityFloorY + 0.006 * S, 0);
    animGroup.add(baranMesh);
    baranGeo.dispose();
  }

  // 5. Optional Propped Lacquer Lid with Gold Sakura Crest Decal + Bamboo Chopsticks
  if (hasChopsticksAndLid) {
    const lidGroup = makeGroup('bento_propped_lid_group');
    const lidMinYDrop = L.lidThick * 0.5 * Math.cos(L.lidTiltRad) + L.lidSpan * 0.5 * Math.sin(L.lidTiltRad);
    const lidFrontExtZ = L.lidThick * 0.5 * Math.sin(L.lidTiltRad) + L.lidSpan * 0.5 * Math.cos(L.lidTiltRad);
    lidGroup.position.set(0, lidMinYDrop + 0.002 * S, -L.boxD * 0.5 - lidFrontExtZ - 0.014 * S);
    lidGroup.rotation.x = L.lidTiltRad;
    animGroup.add(lidGroup);

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidSpan, 0.009 * S, 2, 2.35));
    const lidMesh = markNamedPart(makeMesh('bento_lacquer_lid', lidGeo, matOuter));
    lidGroup.add(lidMesh);
    lidGeo.dispose();

    const lidInnerRimGeo = makeRecessedPanel(L.lidW * 0.92, 0.010 * S, L.lidSpan * 0.90, 0.012 * S, 0.006 * S, 0.002 * S, { upAxis: '-y' });
    const lidInnerRim = makeMesh('bento_lid_inner_rim', lidInnerRimGeo, matInner);
    lidInnerRim.position.set(0, -L.lidThick * 0.5 - 0.003 * S, 0);
    lidGroup.add(lidInnerRim);
    lidInnerRimGeo.dispose();

    const matLidCrest = makeCanvasDecal('mat_bento_lid_crest', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B85C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(30, 30, w - 60, h - 60);

      // Stylized 5-petal gold sakura emblem
      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.48);
      for (let i = 0; i < 5; i++) {
        ctx2d.save();
        ctx2d.rotate((i * Math.PI * 2) / 5);
        ctx2d.fillStyle = '#F2C96B';
        ctx2d.beginPath();
        ctx2d.ellipse(0, -34, 15, 26, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 11, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();

      ctx2d.fillStyle = '#F2C96B';
      ctx2d.font = 'bold 26px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BENTO', w * 0.5, h - 42, w - 96);
    }, {
      width: 512,
      height: 256,
      roughness: 0.24,
      metalness: 0.45,
      transparent: true
    });

    mountSurfaceDecal('bento_lid_sakura_decal', lidMesh, matLidCrest, [L.lidW * 0.84, L.lidSpan * 0.78], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: lidGroup
    });

    // Ceramic chopstick rest + twin tapered bamboo chopsticks in front of box
    const restZ = L.boxD * 0.5 + 0.056 * S;
    const restH = 0.016 * S;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, restH, 0.036 * S, 0.006 * S, 2, 2.3));
    const restMesh = markNamedPart(makeMesh('bento_chopstick_rest', restGeo, matRest));
    restMesh.position.set(L.boxW * 0.22, restH * 0.5, restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const chopLen = L.boxW * 0.86;
    const rChopBase = 0.0055 * S;
    const rChopTip = 0.0024 * S;
    const chopGeo = makeLatheProfile([
      [0, -chopLen * 0.5],
      [rChopTip, -chopLen * 0.5],
      [rChopBase * 0.78, chopLen * 0.15],
      [rChopBase, chopLen * 0.5],
      [0, chopLen * 0.5]
    ], 10);
    const chopWrapGeo = makeLatheProfile([
      [0, chopLen * 0.24],
      [rChopBase * 1.12, chopLen * 0.24],
      [rChopBase * 1.14, chopLen * 0.48],
      [0, chopLen * 0.48]
    ], 10);

    for (const [ci, czOff, yaw] of [[1, -0.009 * S, 0.025], [2, 0.009 * S, -0.018]]) {
      const stickGroup = makeGroup(`chopstick_group_${ci}`);
      stickGroup.position.set(0, restH + rChopBase * 0.85, restZ + czOff);
      stickGroup.rotation.y = yaw;
      const stickMesh = markNamedPart(makeMesh(`bento_chopstick_${ci}`, chopGeo, matBamboo));
      stickMesh.rotation.z = -Math.PI * 0.5;
      stickGroup.add(stickMesh);
      const wrapMesh = makeMesh(`bento_chopstick_wrap_${ci}`, chopWrapGeo, matBand);
      wrapMesh.rotation.z = -Math.PI * 0.5;
      stickGroup.add(wrapMesh);
      animGroup.add(stickGroup);
    }
    chopGeo.dispose();
    chopWrapGeo.dispose();
  }

  // Standard Pickup Socket & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.boxH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bento_box',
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
    rigMetrics: {},
    roleTrack: roleProfile.roleTrack
  });
}