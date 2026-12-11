// Asset: egg_collection_basket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Flared woven wicker/wire farm basket with hollow cavity, golden straw nest, ovoid farm eggs, draped gingham liner, hinged bail handle, harvest tag & brass charm lantern.

export const meta = {
  id: 'egg_collection_basket',
  name: 'Egg Collection Basket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.38,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_container', 'farm_harvest', 'customizable_colorway'],
  sceneTags: ['farm', 'basket', 'eggs', 'wicker', 'cozy', 'harvest', 'prop', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the straw nest cavity for placing eggs or harvest pickups',
    slot_1: 'Left nest pocket inside the egg basket',
    slot_2: 'Right nest pocket inside the egg basket',
    top_stack: 'Apex of the wooden bail handle grip for hanging or carry attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'honey_wicker',
      options: ['honey_wicker', 'farmhouse_wire', 'meadow_birch']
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
      max: 0.62,
      step: 0.02
    },
    eggFill: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['full', 'half', 'empty']
    },
    hasClothLiner: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Honey Wicker Full Harvest',
      values: { colorway: 'honey_wicker', accentColor: '', basketWidth: 0.48, eggFill: 'full', hasClothLiner: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Empty Birch Basket',
      values: { colorway: 'meadow_birch', accentColor: '', basketWidth: 0.36, eggFill: 'empty', hasClothLiner: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Farmstead Egg Basket',
      values: { colorway: 'honey_wicker', accentColor: '', basketWidth: 0.62, eggFill: 'full', hasClothLiner: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Golden Harvest',
      values: { colorway: 'farmhouse_wire', accentColor: '#FF9E2C', basketWidth: 0.50, eggFill: 'full', hasClothLiner: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlined Wire Half-Batch',
      values: { colorway: 'farmhouse_wire', accentColor: '#3B8C5A', basketWidth: 0.54, eggFill: 'half', hasClothLiner: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chicken_coop',
    'milk_can_jug',
    'woven_harvest_crate',
    'farmhouse_straw_bale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['honey_wicker', 'farmhouse_wire', 'meadow_birch'], 'honey_wicker');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.36, 0.62, 0.48);
  const eggFill = pick(options.eggFill, ['full', 'half', 'empty'], 'full');
  const hasClothLiner = options.hasClothLiner !== undefined ? Boolean(options.hasClothLiner) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, basketWidth, eggFill, hasClothLiner, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    honey_wicker:   { wicker: '#B07B46', trim: '#7A4E28', metal: '#D4A24C', cloth: '#C93B4B', straw: '#DFB65A', glow: '#FF9E2C' },
    farmhouse_wire: { wicker: '#5B6470', trim: '#3A414A', metal: '#C89E52', cloth: '#2F6FD6', straw: '#E2BE68', glow: '#FF9E2C' },
    meadow_birch:   { wicker: '#CFA574', trim: '#8F643A', metal: '#B8C4D0', cloth: '#3B8C5A', straw: '#E5C675', glow: '#FFBA49' }
  };
  const pal = PALETTES[colorway] || PALETTES.honey_wicker;
  const glowHex = resolveHex(accentColor, pal.glow);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const rTop = basketWidth * 0.5 * S;
  const rBot = rTop * 0.68;
  const basketH = 0.25 * S;
  const footH = 0.022 * S;
  const wallT = 0.020 * S;
  const rimY = footH + basketH;
  const innerFloorY = footH + 0.032 * S;
  const nestY = footH + basketH * 0.44;
  const nestTopY = nestY + rTop * 0.19;
  const handleH = 0.22 * S;
  const rEgg = Math.min(0.036 * S, rTop * 0.185);
  const eggH = rEgg * 2.55;
  const rRing = rTop * 0.44;
  const rUpper = rEgg * 1.15;

  const L = strictLayout({
    S, rTop, rBot, basketH, footH, wallT, rimY, innerFloorY,
    nestY, nestTopY, handleH, rEgg, eggH, rRing, rUpper,
    hasClothLiner
  });

  const isWire = colorway === 'farmhouse_wire';
  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker,
    roughness: isWire ? 0.36 : 0.78,
    metalness: isWire ? 0.50 : 0.02,
    hdrMetalness: isWire ? 0.84 : 0.04,
    microKind: 'woven_basket',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_basket_trim', 'wood_natural', {
    color: pal.trim,
    roughness: isWire ? 0.32 : 0.72,
    metalness: isWire ? 0.54 : 0.03,
    hdrMetalness: isWire ? 0.86 : 0.05
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_basket_cloth', 'cloth_accent', {
    color: clothHex,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_basket_straw', 'secondary_trim', {
    color: pal.straw,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matEggCream = makeMat('mat_egg_cream', 'primary_surface', {
    color: '#FFF6E5',
    roughness: 0.40,
    metalness: 0.02,
    clearcoat: 0.14,
    clearcoatRoughness: 0.36
  });
  const matEggBrown = makeMat('mat_egg_brown', 'primary_surface', {
    color: '#D89B6E',
    roughness: 0.42,
    metalness: 0.02,
    clearcoat: 0.12,
    clearcoatRoughness: 0.38
  });
  const matEggBlue = makeMat('mat_egg_blue', 'primary_surface', {
    color: '#A7D7D8',
    roughness: 0.38,
    metalness: 0.02,
    clearcoat: 0.16,
    clearcoatRoughness: 0.34
  });
  const matEggGold = makeMat('mat_egg_gold', 'emissive_core', {
    color: '#F2B83B',
    roughness: 0.22,
    metalness: 0.50,
    hdrMetalness: 0.88,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.06,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: '#FFF2CC',
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: '#FF9E2C',
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.honey_wicker;
    const wire = applied.colorway === 'farmhouse_wire';
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_basket_wicker) {
      matByName.mat_basket_wicker.color.set(p.wicker);
      setBasePbr(matByName.mat_basket_wicker, {
        roughness: wire ? 0.36 : 0.78,
        metalness: wire ? 0.50 : 0.02,
        hdrMetalness: wire ? 0.84 : 0.04
      });
    }
    if (matByName.mat_basket_trim) {
      matByName.mat_basket_trim.color.set(p.trim);
      setBasePbr(matByName.mat_basket_trim, {
        roughness: wire ? 0.32 : 0.72,
        metalness: wire ? 0.54 : 0.03,
        hdrMetalness: wire ? 0.86 : 0.05
      });
    }
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.metal);
    if (matByName.mat_basket_cloth) matByName.mat_basket_cloth.color.set(cHex);
    if (matByName.mat_basket_straw) matByName.mat_basket_straw.color.set(p.straw);
    if (matByName.mat_egg_gold) {
      setDayEmissive(matByName.mat_egg_gold, '#FF9E2C', 0.06);
      setNightEmissive(matByName.mat_egg_gold, gHex, 1.05);
    }
    if (matByName.mat_lantern_glow) {
      setDayEmissive(matByName.mat_lantern_glow, '#FF9E2C', 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Primary Double-Walled Hollow Basket Shell
  const basketPts = [
    [0, L.footH],
    [L.rBot * 0.92, L.footH],
    [L.rBot, L.footH + 0.014 * S],
    [L.rBot * 1.12, L.footH + L.basketH * 0.34],
    [L.rTop * 0.97, L.footH + L.basketH * 0.72],
    [L.rTop, L.rimY - 0.012 * S],
    [L.rTop + 0.006 * S, L.rimY],
    [L.rTop - L.wallT, L.rimY],
    [L.rTop - L.wallT - 0.008 * S, L.footH + L.basketH * 0.68],
    [L.rBot - L.wallT * 0.65, L.innerFloorY + 0.008 * S],
    [0, L.innerFloorY]
  ];
  const basketGeo = makeLatheProfile(basketPts, lodSeg(24, 16));
  const basketMesh = markNamedPart(makeMesh('basket_body', basketGeo, matWicker));
  animGroup.add(basketMesh);
  basketGeo.dispose();

  // 2. Stepped Woven Foot Ring
  const footPts = [
    [0, 0],
    [L.rBot * 0.96, 0],
    [L.rBot * 1.01, L.footH * 0.45],
    [L.rBot * 0.97, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ];
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile(footPts, lodSeg(20, 14)));
  const footMesh = markNamedPart(makeMesh('basket_foot_ring', footGeo, matTrim));
  animGroup.add(footMesh);
  footGeo.dispose();

  // 3. Chunky Braided Rim Collar & Mid Structural Hoops
  const makeCirclePts = (rad, yVal, count) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * rad, yVal, Math.sin(a) * rad]);
    }
    return pts;
  };
  const rimPts = makeCirclePts(L.rTop + 0.004 * S, L.rimY + 0.005 * S, lodSeg(24, 16));
  const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.017 * S, lodSeg(24, 16), 8, { closed: true }));
  const rimMesh = markNamedPart(makeMesh('basket_rim_braid', rimGeo, matTrim));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const hoopSpecs = [
    ['basket_hoop_low', L.rBot * 1.13 + 0.004 * S, L.footH + L.basketH * 0.34],
    ['basket_hoop_high', L.rTop * 0.975 + 0.004 * S, L.footH + L.basketH * 0.72]
  ];
  for (const [hName, hRad, hY] of hoopSpecs) {
    const hGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      makeCirclePts(hRad, hY, lodSeg(22, 14)),
      0.010 * S,
      lodSeg(22, 14),
      6,
      { closed: true, profile: 'strap', aspect: 0.65, normalHint: [0, 1, 0] }
    ));
    animGroup.add(makeMesh(hName, hGeo, matTrim));
    hGeo.dispose();
  }

  // 8 Sculpted Vertical Contour Ribs
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * (L.rBot * 0.99), L.footH + 0.008 * S, sa * (L.rBot * 0.99)],
      [ca * (L.rBot * 1.13), L.footH + L.basketH * 0.34, sa * (L.rBot * 1.13)],
      [ca * (L.rTop * 0.985), L.footH + L.basketH * 0.72, sa * (L.rTop * 0.985)],
      [ca * (L.rTop + 0.004 * S), L.rimY - 0.002 * S, sa * (L.rTop + 0.004 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.0085 * S, 0.0085 * S, 0.008 * S], 8, 6);
    animGroup.add(makeMesh(`basket_rib_${i + 1}`, ribGeo, matTrim));
    ribGeo.dispose();
  }

  // 4. Optional Draped Gingham Cloth Liner + Asymmetric Side Bow
  if (L.hasClothLiner) {
    const linerPts = [
      [L.rTop - L.wallT - 0.006 * S, L.nestY + 0.012 * S],
      [L.rTop - L.wallT - 0.003 * S, L.rimY + 0.012 * S],
      [L.rTop + 0.006 * S, L.rimY + 0.026 * S],
      [L.rTop + 0.028 * S, L.rimY + 0.010 * S],
      [L.rTop + 0.032 * S, L.rimY - 0.044 * S],
      [L.rTop + 0.025 * S, L.rimY - 0.068 * S],
      [L.rTop + 0.016 * S, L.rimY - 0.066 * S],
      [L.rTop + 0.022 * S, L.rimY + 0.004 * S],
      [L.rTop + 0.004 * S, L.rimY + 0.019 * S],
      [L.rTop - L.wallT + 0.002 * S, L.rimY + 0.008 * S],
      [L.rTop - L.wallT - 0.001 * S, L.nestY + 0.012 * S]
    ];
    const linerGeo = makeLatheProfile(linerPts, lodSeg(24, 16));
    const linerMesh = markNamedPart(makeMesh('basket_cloth_liner', linerGeo, matCloth));
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const bowAng = 0.68;
    const bowR = L.rTop + 0.034 * S;
    const bowX = Math.sin(bowAng) * bowR;
    const bowZ = Math.cos(bowAng) * bowR;
    const bowY = L.rimY - 0.024 * S;
    const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.9, seed: 3 });
    const bowKnot = markNamedPart(makeMesh('liner_bow_knot', knotGeo, matCloth));
    bowKnot.position.set(bowX, bowY, bowZ);
    bowKnot.rotation.y = bowAng;
    animGroup.add(bowKnot);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const loopPts = [
        [0, 0, 0],
        [sgn * 0.024 * S, 0.014 * S, 0.012 * S],
        [sgn * 0.044 * S, 0.002 * S, 0.008 * S],
        [sgn * 0.022 * S, -0.012 * S, 0.004 * S],
        [0, 0, 0]
      ];
      const loopGeo = makeTaperedTube(loopPts, 0.009 * S, 10, 6, { profile: 'ribbon', aspect: 0.5 });
      const loopMesh = makeMesh(`liner_bow_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matCloth);
      loopMesh.position.set(bowX, bowY, bowZ);
      loopMesh.rotation.y = bowAng;
      animGroup.add(loopMesh);
      loopGeo.dispose();

      const tailPts = [
        [0, -0.004 * S, 0.002 * S],
        [sgn * 0.016 * S, -0.028 * S, 0.010 * S],
        [sgn * 0.026 * S, -0.056 * S, 0.006 * S]
      ];
      const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.011 * S, 0.007 * S], 6, 5, { profile: 'ribbon', aspect: 0.45 });
      const tailMesh = makeMesh(`liner_bow_tail_${sgn > 0 ? 'l' : 'r'}`, tailGeo, matCloth);
      tailMesh.position.set(bowX, bowY, bowZ);
      tailMesh.rotation.y = bowAng;
      animGroup.add(tailMesh);
      tailGeo.dispose();
    }
  }

  // 5. Golden Straw Nest Bed & Organic Straw Wisps
  const nestRadius = L.rTop - L.wallT - 0.012 * S;
  const nestGeo = makeSmoothBlob(nestRadius, {
    wSeg: lodSeg(16, 12),
    hSeg: lodSeg(10, 8),
    amp: 0.08,
    freq: 3.6,
    scaleX: 1.0,
    scaleY: 0.30,
    scaleZ: 1.0,
    seed: 19
  });
  const nestMesh = markNamedPart(makeMesh('straw_nest_bed', nestGeo, matStraw));
  nestMesh.position.set(0, L.nestY, 0);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  for (let w = 0; w < 8; w++) {
    const wa = (w / 8) * Math.PI * 2 + (rand() - 0.5) * 0.25;
    const ca = Math.cos(wa);
    const sa = Math.sin(wa);
    const rStart = nestRadius * 0.32;
    const rMid = nestRadius * 0.78;
    const rTip = nestRadius * 1.04;
    const wispPts = [
      [ca * rStart, L.nestY + 0.008 * S, sa * rStart],
      [ca * rMid - sa * 0.024 * S, L.nestTopY + 0.004 * S, sa * rMid + ca * 0.024 * S],
      [ca * rTip - sa * 0.036 * S, L.rimY + 0.012 * S + (w % 2) * 0.010 * S, sa * rTip + ca * 0.036 * S]
    ];
    const wispGeo = makeTaperedTube(wispPts, [0.005 * S, 0.0042 * S, 0.0022 * S], 6, 5);
    animGroup.add(makeMesh(`straw_wisp_${w + 1}`, wispGeo, matStraw));
    wispGeo.dispose();
  }

  // 6. Sculpted Ovoid Farm Eggs (Analytical Zero-Overlap Packing)
  if (eggFill !== 'empty') {
    const eggProfile = [
      [0, 0],
      [L.rEgg * 0.55, L.eggH * 0.06],
      [L.rEgg * 0.94, L.eggH * 0.22],
      [L.rEgg * 1.00, L.eggH * 0.40],
      [L.rEgg * 0.90, L.eggH * 0.62],
      [L.rEgg * 0.66, L.eggH * 0.82],
      [L.rEgg * 0.32, L.eggH * 0.95],
      [0, L.eggH]
    ];
    const eggGeo = makeLatheProfile(eggProfile, lodSeg(14, 10));
    const eggMats = [matEggCream, matEggBrown, matEggBlue];
    const baseEggY = L.nestTopY - 0.014 * S;

    if (eggFill === 'half') {
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.35;
        const rSlot = L.rTop * 0.35;
        const egg = makeMesh(`farm_egg_${i + 1}`, eggGeo, eggMats[i % eggMats.length]);
        egg.position.set(Math.cos(a) * rSlot, baseEggY, Math.sin(a) * rSlot);
        egg.rotation.set(0.32 + (rand() - 0.5) * 0.16, a + 0.5, 0.28 + (rand() - 0.5) * 0.16);
        animGroup.add(egg);
      }
      const centerEgg = markNamedPart(makeMesh('farm_egg_golden', eggGeo, matEggGold));
      centerEgg.position.set(0, baseEggY + 0.006 * S, 0.010 * S);
      centerEgg.rotation.set(0.22, 0.4, -0.18);
      animGroup.add(centerEgg);
    } else {
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.20;
        const egg = makeMesh(`farm_egg_lower_${i + 1}`, eggGeo, eggMats[i % eggMats.length]);
        egg.position.set(Math.cos(a) * L.rRing, baseEggY, Math.sin(a) * L.rRing);
        egg.rotation.set(0.40 + (rand() - 0.5) * 0.14, a + 0.6, 0.24 + (rand() - 0.5) * 0.14);
        animGroup.add(egg);
      }
      const upperEggY = baseEggY + L.rEgg * 0.92;
      for (let j = 0; j < 2; j++) {
        const a = (j === 0 ? 2.15 : 4.15);
        const egg = makeMesh(`farm_egg_upper_${j + 1}`, eggGeo, eggMats[(j + 1) % eggMats.length]);
        egg.position.set(Math.cos(a) * L.rUpper, upperEggY, Math.sin(a) * L.rUpper);
        egg.rotation.set(-0.28 + (rand() - 0.5) * 0.12, a, 0.25);
        animGroup.add(egg);
      }
      const heroEgg = markNamedPart(makeMesh('farm_egg_golden', eggGeo, matEggGold));
      heroEgg.position.set(0.008 * S, upperEggY + 0.006 * S, L.rUpper * 0.78);
      heroEgg.rotation.set(0.24, 0.18, -0.16);
      animGroup.add(heroEgg);
    }
    eggGeo.dispose();
  }

  // 7. Twin Brass Ear Lugs & Hinged Arched Bail Handle (Zeroed Rest Pose)
  const lugPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.048 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const lugRingGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lugX = sx * (L.rTop + 0.011 * S);
    const lugPlate = makeMesh(`handle_lug_${side}`, lugPlateGeo, matBrass);
    lugPlate.position.set(lugX, L.rimY - 0.010 * S, 0);
    animGroup.add(lugPlate);

    const lugRing = makeMesh(`handle_eyelet_${side}`, lugRingGeo, matBrass);
    lugRing.rotation.y = Math.PI / 2;
    lugRing.position.set(sx * (L.rTop + 0.022 * S), L.rimY + 0.012 * S, 0);
    animGroup.add(lugRing);

    for (const rz of [-0.010 * S, 0.010 * S]) {
      const riv = makeMesh(`handle_rivet_${side}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rTop + 0.022 * S), L.rimY - 0.016 * S, rz);
      animGroup.add(riv);
    }
  }
  lugPlateGeo.dispose();
  lugRingGeo.dispose();
  rivetGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.rimY + 0.012 * S, 0], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 80] }
  }));

  const archPts = [];
  const archSpanX = L.rTop + 0.022 * S;
  const archSamples = 14;
  for (let k = 0; k <= archSamples; k++) {
    const t = k / archSamples;
    const theta = Math.PI * (1 - t);
    archPts.push([Math.cos(theta) * archSpanX, Math.sin(theta) * L.handleH, 0]);
  }
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, 0.010 * S, lodSeg(22, 14), 8));
  const archMesh = markNamedPart(makeMesh('basket_handle_arch', archGeo, matBrass));
  handlePivot.add(archMesh);
  archGeo.dispose();

  const gripLen = 0.13 * S;
  const gripProfile = [
    [0, -gripLen * 0.5],
    [0.016 * S, -gripLen * 0.5],
    [0.020 * S, -gripLen * 0.34],
    [0.023 * S, 0],
    [0.020 * S, gripLen * 0.34],
    [0.016 * S, gripLen * 0.5],
    [0, gripLen * 0.5]
  ];
  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile(gripProfile, lodSeg(16, 12)));
  const gripMesh = markNamedPart(makeMesh('basket_handle_grip', gripGeo, matTrim));
  gripMesh.rotation.z = Math.PI / 2;
  gripMesh.position.set(0, L.handleH, 0);
  handlePivot.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = new THREE.CylinderGeometry(0.0175 * S, 0.0175 * S, 0.014 * S, 12);
  for (const sx of [-1, 1]) {
    const ferrule = makeMesh(`handle_ferrule_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matBrass);
    ferrule.rotation.z = Math.PI / 2;
    ferrule.position.set(sx * (gripLen * 0.5 - 0.004 * S), L.handleH, 0);
    handlePivot.add(ferrule);
  }
  ferruleGeo.dispose();

  // 8. Front Wooden Harvest Tag & Crisp 256px Decal
  const tagZ = L.rTop + (L.hasClothLiner ? 0.044 * S : 0.022 * S);
  const tagY = L.rimY - 0.056 * S;
  const tagBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.062 * S, 0.014 * S, 0.005 * S, 2, 2.4));
  const tagBoard = markNamedPart(makeMesh('basket_harvest_tag', tagBoardGeo, matTrim));
  tagBoard.position.set(0, tagY, tagZ);
  tagBoard.rotation.x = -0.10;
  animGroup.add(tagBoard);
  tagBoardGeo.dispose();

  makeStrutBetween(
    'harvest_tag_hanger',
    [0, L.rimY + 0.004 * S, L.rTop + 0.006 * S],
    [0, tagY + 0.028 * S, tagZ],
    0.0045 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const matTagDecal = makeCanvasDecal('mat_harvest_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7E7C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A4E28';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#5A3A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH EGGS', w * 0.5, h * 0.44, w - 34);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FARM CO-OP', w * 0.5, h * 0.76, w - 38);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.02 });

  mountSurfaceDecal('harvest_tag_label', tagBoard, matTagDecal, [0.098 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Asymmetric Clip-On Brass Barn Charm Lantern (-X Side Lug)
  const lantX = -(L.rTop + 0.046 * S);
  const lantY = L.rimY - 0.056 * S;
  const lantZ = 0.026 * S;
  makeStrutBetween(
    'charm_lantern_hook',
    [-(L.rTop + 0.020 * S), L.rimY + 0.008 * S, 0.004 * S],
    [lantX, lantY + 0.036 * S, lantZ],
    0.0042 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );

  const lantCapPts = [
    [0, 0.036 * S],
    [0.012 * S, 0.034 * S],
    [0.024 * S, 0.022 * S],
    [0.020 * S, 0.018 * S],
    [0, 0.018 * S]
  ];
  const lantCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(lantCapPts, 14));
  const lantCap = markNamedPart(makeMesh('charm_lantern_cap', lantCapGeo, matBrass));
  lantCap.position.set(lantX, lantY, lantZ);
  animGroup.add(lantCap);
  lantCapGeo.dispose();

  const lantCoreGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.016 * S, -0.018 * S],
    [0.019 * S, 0],
    [0.016 * S, 0.020 * S],
    [0, 0.020 * S]
  ], 14);
  const lantCore = markNamedPart(makeMesh('charm_lantern_glow', lantCoreGeo, matLanternGlow, false));
  lantCore.position.set(lantX, lantY, lantZ);
  animGroup.add(lantCore);
  lantCoreGeo.dispose();

  const lantBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [0.018 * S, -0.028 * S],
    [0.022 * S, -0.016 * S],
    [0, -0.016 * S]
  ], 14));
  const lantBase = makeMesh('charm_lantern_base', lantBaseGeo, matBrass);
  lantBase.position.set(lantX, lantY, lantZ);
  animGroup.add(lantBase);
  lantBaseGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.nestTopY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rRing * 0.72, L.nestTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.rRing * 0.72, L.nestTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', handlePivot, [0, L.handleH + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_egg_basket',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}