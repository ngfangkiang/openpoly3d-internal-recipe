// Asset: school_lunch_tray | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Compartmentalized cafeteria lunch tray with pizza entrée, tater tots, milk carton, veggies, apple, cookie & cutlery.
// Strict vinyl_chibi G2 rounded massing, non-overlapping compartment layout, and 5-tier culinary PBR roughness ladder.

export const meta = {
  id: 'school_lunch_tray',
  name: 'School Lunch Tray',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_meal', 'customizable_colorway'],
  sceneTags: ['school', 'lunch', 'tray', 'cafeteria', 'food', 'meal', 'milk', 'pizza', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab anchor for carrying or collecting the school lunch tray'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_mint',
      options: ['classic_mint', 'cafeteria_blue', 'sunshine_yellow', 'stainless_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.54,
      step: 0.04
    },
    hasMilkCarton: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDessertAndFruit: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Mint Lunch',
      values: { colorway: 'classic_mint', accentColor: '', trayWidth: 0.46, hasMilkCarton: true, hasDessertAndFruit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Snack Tray',
      values: { colorway: 'cafeteria_blue', accentColor: '', trayWidth: 0.38, hasMilkCarton: false, hasDessertAndFruit: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full Cafeteria Feast',
      values: { colorway: 'sunshine_yellow', accentColor: '', trayWidth: 0.54, hasMilkCarton: true, hasDessertAndFruit: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Study Tray',
      values: { colorway: 'stainless_steel', accentColor: '#00E5FF', trayWidth: 0.46, hasMilkCarton: true, hasDessertAndFruit: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fruit & Cookie Tray',
      values: { colorway: 'cafeteria_blue', accentColor: '#FF3B6B', trayWidth: 0.50, hasMilkCarton: false, hasDessertAndFruit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'school_milk_carton',
    'cafeteria_bento_box',
    'glazed_apple_snack',
    'chocolate_chip_cookie_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_mint', 'cafeteria_blue', 'sunshine_yellow', 'stainless_steel'], 'classic_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.38, 0.54, 0.46);
  const hasMilkCarton = options.hasMilkCarton !== undefined ? Boolean(options.hasMilkCarton) : true;
  const hasDessertAndFruit = options.hasDessertAndFruit !== undefined ? Boolean(options.hasDessertAndFruit) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, hasMilkCarton, hasDessertAndFruit, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_mint:    { tray: '#6EC5B8', trim: '#4CA598', accent: '#2F6FD6', foot: '#3A414A', rough: 0.42, metal: 0.04, hdrMetal: 0.06 },
    cafeteria_blue:  { tray: '#4A8FE2', trim: '#326DB8', accent: '#FF9E2C', foot: '#2E333B', rough: 0.40, metal: 0.04, hdrMetal: 0.06 },
    sunshine_yellow: { tray: '#F4C542', trim: '#D69E24', accent: '#C93B4B', foot: '#4A3A2E', rough: 0.42, metal: 0.04, hdrMetal: 0.06 },
    stainless_steel: { tray: '#B8C4D0', trim: '#8E99A8', accent: '#00E5FF', foot: '#3A414A', rough: 0.26, metal: 0.56, hdrMetal: 0.90 }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_mint;
  const accentHex = resolveHex(accentColor, pal.accent);

  const trayW = trayWidth * S;
  const trayD = 0.34 * S;
  const trayH = 0.032 * S;
  const footH = 0.005 * S;
  const wallThick = 0.018 * S;
  const recessDepth = 0.020 * S;
  const innerW = trayW - 2 * wallThick;
  const innerD = trayD - 2 * wallThick;
  const cavityFloorY = footH + trayH - recessDepth;
  const divH = recessDepth - 0.002 * S;
  const divThick = 0.010 * S;
  const zDiv = -0.022 * S;
  const xDivFront = innerW * 0.14;
  const xDivBackL = -innerW * 0.17;
  const xDivBackR = innerW * 0.17;

  const frontZMin = zDiv + divThick * 0.5;
  const frontZMax = innerD * 0.5;
  const frontZ = (frontZMin + frontZMax) * 0.5;
  const frontD = frontZMax - frontZMin;

  const backZMin = -innerD * 0.5;
  const backZMax = zDiv - divThick * 0.5;
  const backZ = (backZMin + backZMax) * 0.5;
  const backD = backZMax - backZMin;

  const entreeXMin = -innerW * 0.5;
  const entreeXMax = xDivFront - divThick * 0.5;
  const entreeW = entreeXMax - entreeXMin;
  const entreeX = (entreeXMin + entreeXMax) * 0.5;

  const drinkXMin = xDivFront + divThick * 0.5;
  const drinkXMax = innerW * 0.5;
  const drinkW = drinkXMax - drinkXMin;
  const drinkX = (drinkXMin + drinkXMax) * 0.5;

  const vegX = (-innerW * 0.5 + xDivBackL - divThick * 0.5) * 0.5;
  const fruitX = 0;
  const dessertX = (xDivBackR + divThick * 0.5 + innerW * 0.5) * 0.5;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth,
    innerW, innerD, cavityFloorY, divH, divThick,
    zDiv, xDivFront, xDivBackL, xDivBackR,
    frontZ, frontD, backZ, backD,
    entreeW, entreeX, drinkW, drinkX,
    vegX, fruitX, dessertX
  });

  const matTray = makeMat('mat_tray_body', 'primary_surface', {
    color: pal.tray, roughness: pal.rough, metalness: pal.metal, hdrMetalness: pal.hdrMetal, aoMode: 'warm'
  });
  const matTrayTrim = makeMat('mat_tray_trim', 'secondary_trim', {
    color: pal.trim, roughness: pal.rough + 0.04, metalness: pal.metal, hdrMetalness: pal.hdrMetal
  });
  const matFoot = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.foot, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cutlery_steel', 'metal_hardware', {
    color: '#C6D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matNapkin = makeMat('mat_paper_napkin', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCrust = makeMat('mat_pizza_crust', 'organic_skin', {
    color: '#D89E54', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matCheese = makeMat('mat_pizza_cheese', 'organic_skin', {
    color: '#F5C443', roughness: 0.18, metalness: 0.02, aoMode: 'warm'
  });
  const matPepperoni = makeMat('mat_pepperoni', 'organic_skin', {
    color: '#B8322A', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
  });
  const matTot = makeMat('mat_tater_tot', 'organic_skin', {
    color: '#C98A3A', roughness: 0.72, metalness: 0.0, aoMode: 'warm'
  });
  const matBroccoli = makeMat('mat_broccoli', 'organic_skin', {
    color: '#3B8C5A', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
  });
  const matCarrot = makeMat('mat_carrot', 'organic_skin', {
    color: '#E87A24', roughness: 0.26, metalness: 0.02, aoMode: 'warm'
  });
  const matApple = makeMat('mat_apple_skin', 'organic_skin', {
    color: '#C93B4B', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
  });
  const matStem = makeMat('mat_apple_stem', 'wood_natural', {
    color: '#6E4726', roughness: 0.78, metalness: 0.02
  });
  const matCookie = makeMat('mat_cookie_dough', 'organic_skin', {
    color: '#C48A4D', roughness: 0.80, metalness: 0.0, aoMode: 'warm'
  });
  const matChoco = makeMat('mat_chocolate_chip', 'organic_skin', {
    color: '#422518', roughness: 0.22, metalness: 0.04
  });
  const matCarton = makeMat('mat_milk_carton', 'primary_surface', {
    color: '#EEF5FB', roughness: 0.46, metalness: 0.02
  });
  const matCartonAccent = makeMat('mat_milk_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.04
  });
  const matBadgeGlow = makeMat('mat_tray_badge', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_mint;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_tray_body) {
      matByName.mat_tray_body.color.set(p.tray);
      setBasePbr(matByName.mat_tray_body, { roughness: p.rough, metalness: p.metal, hdrMetalness: p.hdrMetal });
    }
    if (matByName.mat_tray_trim) {
      matByName.mat_tray_trim.color.set(p.trim);
      setBasePbr(matByName.mat_tray_trim, { roughness: p.rough + 0.04, metalness: p.metal, hdrMetalness: p.hdrMetal });
    }
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.foot);
    if (matByName.mat_milk_accent) matByName.mat_milk_accent.color.set(aHex);
    if (matByName.mat_tray_badge) {
      matByName.mat_tray_badge.color.set(aHex);
      setDayEmissive(matByName.mat_tray_badge, aHex, 0.12);
      setNightEmissive(matByName.mat_tray_badge, aHex, 1.25);
    }
  });

  // 1. Primary Molded Cafeteria Tray Shell & Compartments
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('lunch_tray_shell', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.002 * S, 0.036 * S, 0.004 * S, 1, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoot);
      foot.position.set(sx * (L.trayW * 0.5 - 0.038 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.038 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, 0.105 * S, 0.004 * S, 1, 2.3));
  for (const sx of [-1, 1]) {
    const handle = makeMesh(`tray_grip_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrayTrim);
    handle.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.footH + L.trayH - 0.009 * S, 0);
    animGroup.add(handle);
  }
  handleGeo.dispose();

  const mainDivGeo = makeRoundedBox(L.innerW - 0.004 * S, L.divH, L.divThick, 0.0035 * S, 1, 2.3);
  const mainDiv = markNamedPart(makeMesh('tray_divider_main', mainDivGeo, matTrayTrim));
  mainDiv.position.set(0, L.cavityFloorY + L.divH * 0.5 - 0.001 * S, L.zDiv);
  animGroup.add(mainDiv);
  mainDivGeo.dispose();

  const frontDivGeo = makeRoundedBox(L.divThick, L.divH - 0.002 * S, L.frontD - 0.004 * S, 0.003 * S, 1, 2.3);
  const frontDiv = makeMesh('tray_divider_front', frontDivGeo, matTrayTrim);
  frontDiv.position.set(L.xDivFront, L.cavityFloorY + (L.divH - 0.002 * S) * 0.5 - 0.001 * S, L.frontZ);
  animGroup.add(frontDiv);
  frontDivGeo.dispose();

  const backDivGeo = makeRoundedBox(L.divThick, L.divH - 0.002 * S, L.backD - 0.004 * S, 0.003 * S, 1, 2.3);
  for (const [bi, bx] of [[1, L.xDivBackL], [2, L.xDivBackR]]) {
    const bDiv = makeMesh(`tray_divider_back_${bi}`, backDivGeo, matTrayTrim);
    bDiv.position.set(bx, L.cavityFloorY + (L.divH - 0.002 * S) * 0.5 - 0.001 * S, L.backZ);
    animGroup.add(bDiv);
  }
  backDivGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.012 * S, 0.006 * S, 0.003 * S, 1, 2.3));
  const badgeMesh = markNamedPart(makeMesh('tray_front_badge', badgeGeo, matBadgeGlow, false));
  badgeMesh.position.set(0, L.footH + L.trayH * 0.52, L.trayD * 0.5 + 0.002 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // 2. Front-Left Entrée Well: Cafeteria Pizza Slice + Golden Tater Tots
  const pizzaGroup = new THREE.Group();
  pizzaGroup.name = 'entree_pizza_group';
  const pW = Math.min(0.112 * S, L.entreeW * 0.50);
  const pL = 0.122 * S;
  const pizzaX = L.entreeX - L.entreeW * 0.16;
  pizzaGroup.position.set(pizzaX, L.cavityFloorY - 0.001 * S, L.frontZ + 0.004 * S);
  pizzaGroup.rotation.y = -0.14;
  animGroup.add(pizzaGroup);

  const doughPts = [
    [-pW * 0.48, -pL * 0.45],
    [pW * 0.48, -pL * 0.45],
    [0, pL * 0.50]
  ];
  const doughGeo = makeBeveledExtrude(doughPts, 0.010 * S, 0.0025 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const doughMesh = markNamedPart(makeMesh('pizza_slice_base', doughGeo, matCrust));
  doughMesh.position.set(0, 0.005 * S, 0);
  pizzaGroup.add(doughMesh);
  doughGeo.dispose();

  const crustGeo = makeTaperedTube(
    [[-pW * 0.48, 0.012 * S, -pL * 0.44], [0, 0.0135 * S, -pL * 0.47], [pW * 0.48, 0.012 * S, -pL * 0.44]],
    [0.009 * S, 0.0115 * S, 0.009 * S],
    10, 8
  );
  const crustMesh = markNamedPart(makeMesh('pizza_crust_roll', crustGeo, matCrust));
  pizzaGroup.add(crustMesh);
  crustGeo.dispose();

  const cheesePts = [
    [-pW * 0.40, -pL * 0.36],
    [pW * 0.40, -pL * 0.36],
    [0, pL * 0.42]
  ];
  const cheeseGeo = makeBeveledExtrude(cheesePts, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const cheeseMesh = markNamedPart(makeMesh('pizza_melted_cheese', cheeseGeo, matCheese));
  cheeseMesh.position.set(0, 0.0125 * S, 0);
  pizzaGroup.add(cheeseMesh);
  cheeseGeo.dispose();

  const rPepp = 0.012 * S;
  const peppGeo = makeLatheProfile([
    [0, 0], [rPepp, 0], [rPepp, 0.004 * S], [rPepp * 0.85, 0.005 * S], [0, 0.005 * S]
  ], 10);
  for (const [pi, px, pz] of [
    [1, -pW * 0.16, -pL * 0.20],
    [2, pW * 0.16, -pL * 0.18],
    [3, -pW * 0.04, pL * 0.04],
    [4, pW * 0.06, pL * 0.21]
  ]) {
    const pepp = makeMesh(`pizza_pepperoni_${pi}`, peppGeo, matPepperoni);
    pepp.position.set(px, 0.0155 * S, pz);
    pepp.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
    pizzaGroup.add(pepp);
  }
  peppGeo.dispose();

  const rTot = 0.0135 * S;
  const totGeo = makeSmoothBlob(rTot, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.4, scaleX: 1.0, scaleY: 0.82, scaleZ: 1.38, seed: 11
  });
  const totBaseX = L.entreeX + L.entreeW * 0.28;
  for (const [ti, dx, dz, ry] of [
    [1, -0.012 * S, -0.032 * S, 0.35],
    [2, 0.012 * S, 0.002 * S, -0.45],
    [3, -0.006 * S, 0.036 * S, 0.22]
  ]) {
    const tot = makeMesh(`entree_tater_tot_${ti}`, totGeo, matTot);
    tot.position.set(totBaseX + dx, L.cavityFloorY + rTot * 0.72, L.frontZ + dz);
    tot.rotation.set((rand() - 0.5) * 0.10, ry, (rand() - 0.5) * 0.10);
    animGroup.add(tot);
  }
  totGeo.dispose();

  // 3. Front-Right Well: Paper Napkin, Stainless Cutlery & Optional School Milk Carton
  const napkinX = hasMilkCarton ? L.drinkX - L.drinkW * 0.25 : L.drinkX;
  const napkinZ = hasMilkCarton ? L.frontZ + 0.018 * S : L.frontZ;
  const napkinGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.106 * S, 0.002 * S, 1, 2.4);
  const napkinMesh = markNamedPart(makeMesh('tray_paper_napkin', napkinGeo, matNapkin));
  napkinMesh.position.set(napkinX, L.cavityFloorY + 0.0025 * S, napkinZ);
  napkinMesh.rotation.y = 0.05;
  animGroup.add(napkinMesh);
  napkinGeo.dispose();

  const forkPts = [
    [-0.003 * S, 0.054 * S], [0.003 * S, 0.054 * S],
    [0.004 * S, -0.020 * S], [0.009 * S, -0.028 * S],
    [0.009 * S, -0.052 * S], [0.004 * S, -0.052 * S],
    [0.004 * S, -0.036 * S], [0.0015 * S, -0.036 * S],
    [0.0015 * S, -0.052 * S], [-0.0015 * S, -0.052 * S],
    [-0.0015 * S, -0.036 * S], [-0.004 * S, -0.036 * S],
    [-0.004 * S, -0.052 * S], [-0.009 * S, -0.052 * S],
    [-0.009 * S, -0.028 * S], [-0.004 * S, -0.020 * S]
  ];
  const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1 }));
  const forkMesh = markNamedPart(makeMesh('cutlery_fork', forkGeo, matSteel));
  forkMesh.position.set(napkinX - 0.010 * S, L.cavityFloorY + 0.0075 * S, napkinZ);
  forkMesh.rotation.y = 0.07;
  animGroup.add(forkMesh);
  forkGeo.dispose();

  const spoonPts = [
    [-0.003 * S, 0.054 * S], [0.003 * S, 0.054 * S],
    [0.0035 * S, -0.018 * S], [0.010 * S, -0.032 * S],
    [0.008 * S, -0.050 * S], [0, -0.055 * S],
    [-0.008 * S, -0.050 * S], [-0.010 * S, -0.032 * S],
    [-0.0035 * S, -0.018 * S]
  ];
  const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoonPts, 0.0035 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }));
  const spoonMesh = markNamedPart(makeMesh('cutlery_spoon', spoonGeo, matSteel));
  spoonMesh.position.set(napkinX + 0.010 * S, L.cavityFloorY + 0.0078 * S, napkinZ + 0.002 * S);
  spoonMesh.rotation.y = 0.02;
  animGroup.add(spoonMesh);
  spoonGeo.dispose();

  if (hasMilkCarton) {
    const cW = 0.058 * S;
    const cH = 0.088 * S;
    const cD = 0.058 * S;
    const cX = L.drinkX + L.drinkW * 0.21;
    const cZ = L.frontZ - 0.034 * S;

    const cartonBodyGeo = makeRoundedBox(cW, cH, cD, 0.005 * S, 2, 2.5);
    const cartonBody = markNamedPart(makeMesh('milk_carton_body', cartonBodyGeo, matCarton));
    cartonBody.position.set(cX, L.cavityFloorY + cH * 0.5 - 0.001 * S, cZ);
    animGroup.add(cartonBody);
    cartonBodyGeo.dispose();

    const gablePts = [
      [-cD * 0.48, 0],
      [cD * 0.48, 0],
      [0.005 * S, 0.028 * S],
      [-0.005 * S, 0.028 * S]
    ];
    const gableGeo = makeBeveledExtrude(gablePts, cW * 0.96, 0.0025 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const gableMesh = markNamedPart(makeMesh('milk_carton_gable', gableGeo, matCartonAccent));
    gableMesh.position.set(cX, L.cavityFloorY + cH - 0.002 * S, cZ);
    animGroup.add(gableMesh);
    gableGeo.dispose();

    const finGeo = makeRoundedBox(cW * 0.96, 0.011 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const finMesh = makeMesh('milk_carton_fin', finGeo, matCarton);
    finMesh.position.set(cX, L.cavityFloorY + cH + 0.030 * S, cZ);
    animGroup.add(finMesh);
    finGeo.dispose();

    const matMilkDecal = makeCanvasDecal('mat_milk_label_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = accentHex;
      ctx2d.fillRect(0, 0, w, h * 0.28);
      ctx2d.fillRect(0, h * 0.84, w, h * 0.16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH', w * 0.5, h * 0.14, w - 24);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 68px sans-serif';
      ctx2d.fillText('MILK', w * 0.5, h * 0.56, w - 28);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal('milk_carton_label', cartonBody, matMilkDecal, [cW * 0.84, cH * 0.78], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const strawGeo = makeTaperedTube([
      [cX + 0.008 * S, L.cavityFloorY + cH + 0.012 * S, cZ + 0.010 * S],
      [cX + 0.010 * S, L.cavityFloorY + cH + 0.048 * S, cZ + 0.014 * S],
      [cX + 0.022 * S, L.cavityFloorY + cH + 0.062 * S, cZ + 0.028 * S]
    ], 0.0035 * S, 12, 8);
    const strawMesh = markNamedPart(makeMesh('milk_carton_straw', strawGeo, matCartonAccent));
    animGroup.add(strawMesh);
    strawGeo.dispose();
  }

  // 4. Back-Left Well: Steamed Broccoli Florets & Glazed Carrot Coins
  const brocCrownGeo = makeSmoothBlob(0.020 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 23
  });
  const brocStemGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 8);
  for (const [bi, dx, dz, rz] of [
    [1, -0.018 * S, -0.012 * S, 0.18],
    [2, 0.016 * S, -0.018 * S, -0.22]
  ]) {
    const stem = makeMesh(`veggie_broccoli_stem_${bi}`, brocStemGeo, matBroccoli);
    stem.position.set(L.vegX + dx, L.cavityFloorY - 0.001 * S, L.backZ + dz);
    stem.rotation.z = rz;
    animGroup.add(stem);

    const crown = markNamedPart(makeMesh(`veggie_broccoli_crown_${bi}`, brocCrownGeo, matBroccoli));
    crown.position.set(L.vegX + dx - Math.sin(rz) * 0.016 * S, L.cavityFloorY + 0.022 * S, L.backZ + dz);
    crown.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, rz);
    animGroup.add(crown);
  }
  brocCrownGeo.dispose();
  brocStemGeo.dispose();

  const rCarrot = 0.013 * S;
  const carrotGeo = makeLatheProfile([
    [0, 0], [rCarrot, 0], [rCarrot, 0.0065 * S], [rCarrot * 0.88, 0.0075 * S], [0, 0.0075 * S]
  ], 10);
  for (const [ci, dx, dz] of [
    [1, -0.022 * S, 0.026 * S],
    [2, 0.004 * S, 0.032 * S],
    [3, 0.024 * S, 0.016 * S]
  ]) {
    const coin = makeMesh(`veggie_carrot_coin_${ci}`, carrotGeo, matCarrot);
    coin.position.set(L.vegX + dx, L.cavityFloorY - 0.0005 * S, L.backZ + dz);
    coin.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(coin);
  }
  carrotGeo.dispose();

  // 5. Back-Center Fruit Well & Back-Right Dessert Well (Toggleable Structure)
  if (hasDessertAndFruit) {
    const rApple = 0.033 * S;
    const hApple = 0.062 * S;
    const appleGeo = makeLatheProfile([
      [0, 0.004 * S], [rApple * 0.55, 0], [rApple * 0.96, hApple * 0.34],
      [rApple, hApple * 0.62], [rApple * 0.78, hApple * 0.92],
      [rApple * 0.32, hApple], [0, hApple * 0.86]
    ], 16);
    const appleMesh = markNamedPart(makeMesh('fruit_red_apple', appleGeo, matApple));
    appleMesh.position.set(L.fruitX, L.cavityFloorY - 0.001 * S, L.backZ);
    appleMesh.rotation.z = 0.06;
    animGroup.add(appleMesh);
    appleGeo.dispose();

    const stemGeo = makeTaperedTube([
      [L.fruitX - 0.002 * S, L.cavityFloorY + hApple * 0.82, L.backZ],
      [L.fruitX - 0.004 * S, L.cavityFloorY + hApple * 1.06, L.backZ - 0.002 * S],
      [L.fruitX + 0.002 * S, L.cavityFloorY + hApple * 1.18, L.backZ - 0.004 * S]
    ], [0.003 * S, 0.0024 * S, 0.0018 * S], 8, 6);
    animGroup.add(makeMesh('fruit_apple_stem', stemGeo, matStem));
    stemGeo.dispose();

    const leafPts = [[0, 0], [0.011 * S, 0.007 * S], [0.024 * S, 0.004 * S], [0.012 * S, -0.006 * S]];
    const leafGeo = makeBeveledExtrude(leafPts, 0.0025 * S, 0.0008 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 });
    const leafMesh = makeMesh('fruit_apple_leaf', leafGeo, matBroccoli);
    leafMesh.position.set(L.fruitX + 0.001 * S, L.cavityFloorY + hApple * 1.08, L.backZ - 0.002 * S);
    leafMesh.rotation.set(0.25, -0.35, 0.32);
    animGroup.add(leafMesh);
    leafGeo.dispose();

    const rCookie = 0.036 * S;
    const hCookie = 0.013 * S;
    const cookieGeo = makeLatheProfile([
      [0, 0], [rCookie * 0.96, 0], [rCookie, hCookie * 0.42],
      [rCookie * 0.88, hCookie * 0.88], [rCookie * 0.45, hCookie], [0, hCookie]
    ], 16);
    const cookieMesh = markNamedPart(makeMesh('dessert_cookie', cookieGeo, matCookie));
    cookieMesh.position.set(L.dessertX, L.cavityFloorY - 0.001 * S, L.backZ);
    animGroup.add(cookieMesh);
    cookieGeo.dispose();

    const rChip = 0.0052 * S;
    const chipGeo = makeSmoothBlob(rChip, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 3.0, scaleY: 0.65, seed: 31 });
    for (const [ci, cx, cz] of [
      [1, -0.015 * S, -0.012 * S],
      [2, 0.014 * S, -0.014 * S],
      [3, -0.002 * S, 0.002 * S],
      [4, -0.014 * S, 0.016 * S],
      [5, 0.016 * S, 0.012 * S]
    ]) {
      const chip = makeMesh(`dessert_cookie_chip_${ci}`, chipGeo, matChoco);
      chip.position.set(L.dessertX + cx, L.cavityFloorY + hCookie - 0.0025 * S, L.backZ + cz);
      animGroup.add(chip);
    }
    chipGeo.dispose();
  }

  // 6. Standard Pickup Socket & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.8, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_school_lunch_tray',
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