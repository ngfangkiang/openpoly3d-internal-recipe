// Asset: cocktail_shaker_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// 5-piece stylized vinyl_chibi mixology tray kit: cobbler shaker, coupe glass, jigger, muddler, strainer & bar spoon.

export const meta = {
  id: 'cocktail_shaker_set',
  name: 'Cocktail Shaker Set',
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
  affordances: ['collectible_pickup', 'culinary_beverage_kit', 'customizable_colorway'],
  sceneTags: ['cocktail', 'shaker', 'barware', 'drink', 'tray', 'food', 'lounge', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the cocktail shaker tray set'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'rose_copper', 'midnight_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shakerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.34,
      step: 0.02
    },
    hasBarTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCocktailGlass: {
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
      label: 'Classic Silver Mixology Set',
      values: { colorway: 'brushed_steel', accentColor: '', shakerHeight: 0.28, hasBarTools: true, hasCocktailGlass: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Shaker Tray',
      values: { colorway: 'brushed_steel', accentColor: '', shakerHeight: 0.22, hasBarTools: false, hasCocktailGlass: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Lounge Kit',
      values: { colorway: 'rose_copper', accentColor: '', shakerHeight: 0.34, hasBarTools: true, hasCocktailGlass: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Speakeasy',
      values: { colorway: 'midnight_gold', accentColor: '#00E5FF', shakerHeight: 0.28, hasBarTools: true, hasCocktailGlass: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Rose Aperitif Duo',
      values: { colorway: 'rose_copper', accentColor: '#FF9E2C', shakerHeight: 0.30, hasBarTools: false, hasCocktailGlass: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ice_bucket_tongs',
    'crystal_whiskey_decanter',
    'espresso_martini_trio',
    'wooden_bar_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'rose_copper', 'midnight_gold'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shakerHeight = clamp(options.shakerHeight, 0.22, 0.34, 0.28);
  const hasBarTools = options.hasBarTools !== undefined ? Boolean(options.hasBarTools) : true;
  const hasCocktailGlass = options.hasCocktailGlass !== undefined ? Boolean(options.hasCocktailGlass) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shakerHeight, hasBarTools, hasCocktailGlass, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'midnight_gold' ? 'legendary' : colorway === 'rose_copper' ? 'epic' : 'rare'
  });

  const PALETTES = {
    brushed_steel: {
      metal: '#C4CFD9',
      trim: '#D4A24C',
      grip: '#4B5563',
      wood: '#7A4E2D',
      liner: '#34424E',
      drink: '#FF5E5B',
      foam: '#FFF5E4'
    },
    rose_copper: {
      metal: '#D98B6C',
      trim: '#E8C27A',
      grip: '#6B4236',
      wood: '#5E3822',
      liner: '#3E2D32',
      drink: '#FF9E2C',
      foam: '#FFF3DF'
    },
    midnight_gold: {
      metal: '#3A414A',
      trim: '#E6B84C',
      grip: '#252B33',
      wood: '#453227',
      liner: '#232B38',
      drink: '#00E5FF',
      foam: '#E6FAFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const drinkHex = resolveHex(accentColor, pal.drink);

  const S = scaleVal;
  const trayW = 0.54 * S;
  const trayD = 0.34 * S;
  const trayH = 0.036 * S;
  const trayRim = 0.022 * S;
  const trayRecess = 0.018 * S;
  const footH = 0.012 * S;
  const innerW = trayW - trayRim * 2;
  const innerD = trayD - trayRim * 2;
  const cavityY = footH + (trayH - trayRecess);
  const linerH = 0.005 * S;
  const deckY = cavityY + linerH;

  const shakerTotalH = shakerHeight * S;
  const shakerBodyH = shakerTotalH * 0.64;
  const shakerShoulderH = shakerTotalH * 0.20;
  const shakerCapH = shakerTotalH * 0.16;
  const rShakerBase = 0.038 * S;
  const rShakerBelly = 0.054 * S;
  const rShakerCap = 0.024 * S;
  const shakerX = -0.145 * S;
  const shakerZ = -0.022 * S;

  const coupeX = 0.145 * S;
  const coupeZ = 0.020 * S;
  const rCoupeFoot = 0.036 * S;
  const rCoupeBowl = 0.056 * S;
  const coupeStemH = 0.088 * S;
  const coupeBowlH = 0.056 * S;
  const rCoaster = 0.048 * S;

  const jiggerX = 0.005 * S;
  const jiggerZ = -0.068 * S;
  const jiggerH = 0.095 * S;
  const rJigger = 0.026 * S;

  const muddlerX = 0.088 * S;
  const muddlerZ = -0.082 * S;
  const muddlerH = 0.185 * S;
  const rMuddler = 0.017 * S;

  const strainerX = -0.025 * S;
  const strainerZ = 0.016 * S;
  const rStrainer = 0.032 * S;

  const spoonX = -0.035 * S;
  const spoonZ = 0.106 * S;
  const spoonLen = 0.175 * S;

  const L = strictLayout({
    S, trayW, trayD, trayH, trayRim, trayRecess, footH, innerW, innerD,
    cavityY, linerH, deckY,
    shakerTotalH, shakerBodyH, shakerShoulderH, shakerCapH,
    rShakerBase, rShakerBelly, rShakerCap, shakerX, shakerZ,
    coupeX, coupeZ, rCoupeFoot, rCoupeBowl, coupeStemH, coupeBowlH, rCoaster,
    jiggerX, jiggerZ, jiggerH, rJigger,
    muddlerX, muddlerZ, muddlerH, rMuddler,
    strainerX, strainerZ, rStrainer,
    spoonX, spoonZ, spoonLen
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matMetal = makeMat('mat_shaker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matTrim = makeMat('mat_bar_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_shaker_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_coupe_glass', 'glass_clear', {
    color: '#E6F7FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matDrink = makeMat('mat_cocktail_liquid', 'emissive_core', {
    color: drinkHex, roughness: 0.14, metalness: 0.04,
    emissive: drinkHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: drinkHex, dayEmissiveIntensity: 0.16,
    nightEmissive: drinkHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });
  const matFoam = makeMat('mat_cocktail_foam', 'primary_surface', {
    color: pal.foam, roughness: 0.66, metalness: 0.0
  });
  const matLime = makeMat('mat_garnish_lime', 'organic_skin', {
    color: '#56A846', roughness: 0.46, metalness: 0.02
  });
  const matCherry = makeMat('mat_garnish_cherry', 'organic_skin', {
    color: '#C93B4B', roughness: 0.24, metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const dHex = rHex(applied.accentColor, p.drink);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
    if (matByName.mat_shaker_metal) matByName.mat_shaker_metal.color.set(p.metal);
    if (matByName.mat_bar_trim) matByName.mat_bar_trim.color.set(p.trim);
    if (matByName.mat_shaker_grip) matByName.mat_shaker_grip.color.set(p.grip);
    if (matByName.mat_cocktail_foam) matByName.mat_cocktail_foam.color.set(p.foam);
    if (matByName.mat_cocktail_liquid) {
      matByName.mat_cocktail_liquid.color.set(dHex);
      setDayEmissive(matByName.mat_cocktail_liquid, dHex, 0.16);
      setNightEmissive(matByName.mat_cocktail_liquid, dHex, 1.25);
    }
  });

  // --- 1. Serving Tray, Feet, Handles, Liner & Front Badge ---
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayRim, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const linerGeo = makeRoundedBox(L.innerW - 0.010 * S, L.linerH, L.innerD - 0.010 * S, 0.003 * S, 1, 2.5);
  const linerMesh = markNamedPart(makeMesh('tray_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityY + L.linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.trayW * 0.5 - 0.045 * S), 0, sz * (L.trayD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const collarGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xBase = sx * (L.trayW * 0.5 - 0.005 * S);
    const xOut = sx * (L.trayW * 0.5 + 0.026 * S);
    const yMid = L.footH + L.trayH * 0.62;
    const handlePts = [
      [xBase, yMid, -0.058 * S],
      [xOut, yMid + 0.004 * S, -0.044 * S],
      [xOut, yMid + 0.006 * S, 0],
      [xOut, yMid + 0.004 * S, 0.044 * S],
      [xBase, yMid, 0.058 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${tag}`, handleGeo, matTrim)));
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const collar = makeMesh(`tray_handle_collar_${tag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matTrim);
      collar.position.set(sx * (L.trayW * 0.5 + 0.002 * S), yMid, sz * 0.058 * S);
      animGroup.add(collar);
    }
  }
  collarGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('tray_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.footH + L.trayH * 0.50, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RESERVE BAR', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('tray_plaque_decal', plaqueMesh, matPlaqueDecal, [0.102 * S, 0.017 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- 2. Coaster Pad (Always Present for Coupe Zone & Visual Anchor) ---
  const coasterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCoaster, 0], [L.rCoaster * 1.02, 0.006 * S], [L.rCoaster * 0.90, 0.008 * S], [0, 0.008 * S]
  ], 18));
  const coasterMesh = markNamedPart(makeMesh('tray_coaster_pad', coasterGeo, matTrim));
  coasterMesh.position.set(L.coupeX, L.deckY - 0.001 * S, L.coupeZ);
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  // --- 3. Hero 3-Piece Cobbler Cocktail Shaker ---
  const shakerBaseY = L.deckY - 0.002 * S;
  const tinGeo = makeLatheProfile([
    [0, 0],
    [L.rShakerBase, 0],
    [L.rShakerBase * 1.04, L.shakerBodyH * 0.08],
    [L.rShakerBelly * 0.88, L.shakerBodyH * 0.42],
    [L.rShakerBelly, L.shakerBodyH * 0.86],
    [L.rShakerBelly * 0.98, L.shakerBodyH],
    [0, L.shakerBodyH]
  ], 22);
  const tinMesh = markNamedPart(makeMesh('shaker_tin_body', tinGeo, matMetal));
  tinMesh.position.set(L.shakerX, shakerBaseY, L.shakerZ);
  animGroup.add(tinMesh);
  tinGeo.dispose();

  const shakerFootRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShakerBase * 1.07, 0], [L.rShakerBase * 1.09, 0.012 * S], [L.rShakerBase * 1.02, 0.014 * S], [0, 0.014 * S]
  ], 18));
  const shakerFootRing = makeMesh('shaker_base_ring', shakerFootRingGeo, matTrim);
  shakerFootRing.position.set(L.shakerX, shakerBaseY, L.shakerZ);
  animGroup.add(shakerFootRing);
  shakerFootRingGeo.dispose();

  const gripY0 = L.shakerBodyH * 0.42;
  const gripY1 = L.shakerBodyH * 0.56;
  const gripBandGeo = makeLatheProfile([
    [L.rShakerBelly * 0.86, gripY0],
    [L.rShakerBelly * 0.94, gripY0 + 0.004 * S],
    [L.rShakerBelly * 0.98, gripY1 - 0.004 * S],
    [L.rShakerBelly * 0.90, gripY1]
  ], 20);
  const gripBand = markNamedPart(makeMesh('shaker_grip_band', gripBandGeo, matGrip));
  gripBand.position.set(L.shakerX, shakerBaseY, L.shakerZ);
  animGroup.add(gripBand);
  gripBandGeo.dispose();

  const shoulderGeo = makeLatheProfile([
    [0, L.shakerBodyH - 0.004 * S],
    [L.rShakerBelly * 1.02, L.shakerBodyH - 0.004 * S],
    [L.rShakerBelly * 1.03, L.shakerBodyH + 0.010 * S],
    [L.rShakerBelly * 0.84, L.shakerBodyH + L.shakerShoulderH * 0.55],
    [L.rShakerCap * 1.08, L.shakerBodyH + L.shakerShoulderH],
    [0, L.shakerBodyH + L.shakerShoulderH]
  ], 20);
  const shoulderMesh = markNamedPart(makeMesh('shaker_strainer_shoulder', shoulderGeo, matTrim));
  shoulderMesh.position.set(L.shakerX, shakerBaseY, L.shakerZ);
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  // Articulated removable shaker cap (prismatic vertical lift)
  const capAnchorY = shakerBaseY + L.shakerBodyH + L.shakerShoulderH - 0.003 * S;
  const capPivot = markNamedPart(mountPivotAtLocal('shaker_cap_pivot', animGroup, [L.shakerX, capAnchorY, L.shakerZ], {
    role: 'lid_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.065 * S] },
    defaultOpenRatio: 0
  }));
  const capOffset = makeOffsetGroup(capPivot, 'shaker_cap_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rShakerCap * 1.12, 0],
    [L.rShakerCap * 1.04, L.shakerCapH * 0.78],
    [L.rShakerCap * 0.82, L.shakerCapH],
    [0, L.shakerCapH]
  ], 18);
  capOffset.add(markNamedPart(makeMesh('shaker_cap_body', capGeo, matMetal)));
  capGeo.dispose();

  const capFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.shakerCapH - 0.002 * S],
    [L.rShakerCap * 0.52, L.shakerCapH - 0.002 * S],
    [L.rShakerCap * 0.42, L.shakerCapH + 0.010 * S],
    [0, L.shakerCapH + 0.012 * S]
  ], 14));
  capOffset.add(makeMesh('shaker_cap_finial', capFinialGeo, matTrim));
  capFinialGeo.dispose();

  // --- 4. Coupe Cocktail Glass + Opaque Luminous Drink + Garnish ---
  if (hasCocktailGlass) {
    const glassBaseY = L.deckY + 0.006 * S;
    const coupeGeo = makeLatheProfile([
      [0, 0],
      [L.rCoupeFoot, 0],
      [L.rCoupeFoot * 0.92, 0.008 * S],
      [0.007 * S, 0.018 * S],
      [0.006 * S, L.coupeStemH],
      [L.rCoupeBowl * 0.52, L.coupeStemH + L.coupeBowlH * 0.12],
      [L.rCoupeBowl * 0.98, L.coupeStemH + L.coupeBowlH * 0.58],
      [L.rCoupeBowl, L.coupeStemH + L.coupeBowlH],
      [L.rCoupeBowl * 0.92, L.coupeStemH + L.coupeBowlH],
      [L.rCoupeBowl * 0.88, L.coupeStemH + L.coupeBowlH * 0.55],
      [L.rCoupeBowl * 0.42, L.coupeStemH + L.coupeBowlH * 0.16],
      [0, L.coupeStemH + L.coupeBowlH * 0.12]
    ], 22);
    const coupeMesh = markNamedPart(makeMesh('coupe_glass_outer', coupeGeo, matGlass, false));
    coupeMesh.position.set(L.coupeX, glassBaseY, L.coupeZ);
    animGroup.add(coupeMesh);
    coupeGeo.dispose();

    const liqBotY = L.coupeStemH + L.coupeBowlH * 0.18;
    const liqTopY = L.coupeStemH + L.coupeBowlH * 0.78;
    const drinkGeo = makeLatheProfile([
      [0, liqBotY],
      [L.rCoupeBowl * 0.42, liqBotY + 0.003 * S],
      [L.rCoupeBowl * 0.84, liqBotY + (liqTopY - liqBotY) * 0.55],
      [L.rCoupeBowl * 0.86, liqTopY],
      [0, liqTopY]
    ], 20);
    const drinkMesh = markNamedPart(makeMesh('coupe_liquid_core', drinkGeo, matDrink, false));
    drinkMesh.position.set(L.coupeX, glassBaseY, L.coupeZ);
    animGroup.add(drinkMesh);
    drinkGeo.dispose();

    const foamGeo = makeSmoothBlob(L.rCoupeBowl * 0.42, {
      wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.55, scaleY: 0.18, scaleZ: 1.55, seed: 11
    });
    const foamMesh = makeMesh('coupe_foam_top', foamGeo, matFoam, false);
    foamMesh.position.set(L.coupeX, glassBaseY + liqTopY + 0.002 * S, L.coupeZ);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const pickPts = [
      [L.coupeX - 0.022 * S, glassBaseY + liqTopY - 0.004 * S, L.coupeZ - 0.012 * S],
      [L.coupeX + 0.044 * S, glassBaseY + liqTopY + 0.032 * S, L.coupeZ + 0.022 * S]
    ];
    const pickGeo = makeTaperedTube(pickPts, [0.0022 * S, 0.0025 * S], 6, 6, { profile: 'round' });
    animGroup.add(makeMesh('coupe_garnish_pick', pickGeo, matTrim));
    pickGeo.dispose();

    const cherryMesh = makeMesh('coupe_garnish_cherry', new THREE.SphereGeometry(0.012 * S, 10, 8), matCherry);
    cherryMesh.position.set(L.coupeX + 0.008 * S, glassBaseY + liqTopY + 0.010 * S, L.coupeZ + 0.004 * S);
    animGroup.add(cherryMesh);

    const limeGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.021 * S, 0.006 * S], [0, 0.006 * S]
    ], 14);
    const limeMesh = makeMesh('coupe_garnish_lime', limeGeo, matLime);
    limeMesh.position.set(L.coupeX - L.rCoupeBowl * 0.88, glassBaseY + L.coupeStemH + L.coupeBowlH * 0.94, L.coupeZ + 0.012 * S);
    limeMesh.rotation.set(0.32, 0.45, 1.18);
    animGroup.add(limeMesh);
    limeGeo.dispose();
  }

  // --- 5. Bar Tools: Double Jigger, Walnut Muddler, Hawthorne Strainer & Spiral Bar Spoon ---
  if (hasBarTools) {
    const toolBaseY = L.deckY - 0.002 * S;

    // Double-sided hourglass jigger
    const jiggerGeo = makeLatheProfile([
      [0, 0],
      [L.rJigger * 0.90, 0],
      [L.rJigger * 0.84, L.jiggerH * 0.14],
      [L.rJigger * 0.34, L.jiggerH * 0.42],
      [L.rJigger * 0.34, L.jiggerH * 0.50],
      [L.rJigger * 1.00, L.jiggerH * 0.94],
      [L.rJigger * 0.94, L.jiggerH],
      [L.rJigger * 0.86, L.jiggerH],
      [L.rJigger * 0.40, L.jiggerH * 0.52],
      [0, L.jiggerH * 0.50]
    ], 18);
    const jiggerMesh = markNamedPart(makeMesh('jigger_body', jiggerGeo, matMetal));
    jiggerMesh.position.set(L.jiggerX, toolBaseY, L.jiggerZ);
    animGroup.add(jiggerMesh);
    jiggerGeo.dispose();

    const jiggerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rJigger * 0.32, L.jiggerH * 0.41],
      [L.rJigger * 0.46, L.jiggerH * 0.43],
      [L.rJigger * 0.46, L.jiggerH * 0.49],
      [L.rJigger * 0.32, L.jiggerH * 0.51]
    ], 14));
    const jiggerRing = makeMesh('jigger_waist_ring', jiggerRingGeo, matTrim);
    jiggerRing.position.set(L.jiggerX, toolBaseY, L.jiggerZ);
    animGroup.add(jiggerRing);
    jiggerRingGeo.dispose();

    // Standing walnut muddler
    const muddlerGeo = makeLatheProfile([
      [0, 0],
      [L.rMuddler, 0],
      [L.rMuddler * 0.96, L.muddlerH * 0.18],
      [L.rMuddler * 0.68, L.muddlerH * 0.52],
      [L.rMuddler * 0.84, L.muddlerH * 0.86],
      [L.rMuddler * 0.62, L.muddlerH],
      [0, L.muddlerH]
    ], 16);
    const muddlerMesh = markNamedPart(makeMesh('muddler_body', muddlerGeo, matWood));
    muddlerMesh.position.set(L.muddlerX, toolBaseY, L.muddlerZ);
    animGroup.add(muddlerMesh);
    muddlerGeo.dispose();

    const muddlerCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rMuddler * 0.86, L.muddlerH * 0.16],
      [L.rMuddler * 1.04, L.muddlerH * 0.18],
      [L.rMuddler * 1.04, L.muddlerH * 0.25],
      [L.rMuddler * 0.84, L.muddlerH * 0.27]
    ], 14));
    const muddlerCollar = makeMesh('muddler_collar', muddlerCollarGeo, matTrim);
    muddlerCollar.position.set(L.muddlerX, toolBaseY, L.muddlerZ);
    animGroup.add(muddlerCollar);
    muddlerCollarGeo.dispose();

    // Hawthorne cocktail strainer resting flat on tray
    const strainerPlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rStrainer, 0], [L.rStrainer * 0.94, 0.008 * S], [0, 0.011 * S]
    ], 18));
    const strainerPlate = markNamedPart(makeMesh('strainer_plate', strainerPlateGeo, matMetal));
    strainerPlate.position.set(L.strainerX, L.deckY + 0.004 * S, L.strainerZ);
    animGroup.add(strainerPlate);
    strainerPlateGeo.dispose();

    const strainerCoil = makeMesh('strainer_spring_coil', new THREE.TorusGeometry(L.rStrainer * 0.82, 0.005 * S, 8, 18), matTrim);
    strainerCoil.rotation.x = Math.PI * 0.5;
    strainerCoil.position.set(L.strainerX, L.deckY + 0.005 * S, L.strainerZ);
    animGroup.add(strainerCoil);

    const strainerHandleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.008 * S], [0.048 * S, -0.006 * S], [0.052 * S, 0], [0.048 * S, 0.006 * S], [0, 0.008 * S]
    ], 0.005 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
    const strainerHandle = makeMesh('strainer_handle', strainerHandleGeo, matMetal);
    strainerHandle.position.set(L.strainerX + L.rStrainer * 0.78, L.deckY + 0.008 * S, L.strainerZ);
    animGroup.add(strainerHandle);
    strainerHandleGeo.dispose();

    // Spiral bar spoon resting flat along front zone
    const spoonY = L.deckY + 0.006 * S;
    const spoonPts = [
      [L.spoonX - L.spoonLen * 0.45, spoonY, L.spoonZ],
      [L.spoonX - L.spoonLen * 0.15, spoonY + 0.002 * S, L.spoonZ + 0.003 * S],
      [L.spoonX + L.spoonLen * 0.18, spoonY + 0.002 * S, L.spoonZ - 0.002 * S],
      [L.spoonX + L.spoonLen * 0.48, spoonY + 0.001 * S, L.spoonZ]
    ];
    const spoonStemGeo = makeTaperedTube(spoonPts, 0.0032 * S, 16, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bar_spoon_stem', spoonStemGeo, matTrim)));
    spoonStemGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.012 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.45, scaleY: 0.35, scaleZ: 0.85, seed: 3
    });
    const spoonBowl = makeMesh('bar_spoon_bowl', spoonBowlGeo, matMetal);
    spoonBowl.position.set(L.spoonX - L.spoonLen * 0.47, spoonY - 0.001 * S, L.spoonZ);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const spoonFinial = makeMesh('bar_spoon_finial', new THREE.SphereGeometry(0.0065 * S, 8, 6), matTrim);
    spoonFinial.position.set(L.spoonX + L.spoonLen * 0.49, spoonY + 0.001 * S, L.spoonZ);
    animGroup.add(spoonFinial);
  }

  addSocket('pickup_center', animGroup, [0, L.deckY + 0.06 * S, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_cocktail_tray_set',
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