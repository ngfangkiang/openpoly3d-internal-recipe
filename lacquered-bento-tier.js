// Asset: lacquered_bento_tier | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Multi-tiered Japanese urushi jubako bento with recessed culinary feast, silk tie-cord, and hinged maki-e lid.

export const meta = {
  id: 'lacquered_bento_tier',
  name: 'Lacquered Bento Tier',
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
  affordances: ['collectible_pickup', 'consumable_food', 'openable_container', 'customizable_colorway'],
  sceneTags: ['bento', 'jubako', 'food', 'japanese', 'lacquer', 'pickup', 'culinary', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp anchor for character pickup or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_gold',
      options: ['vermilion_gold', 'obsidian_sakura', 'matcha_hinoki']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasChopsticksAndCord: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Festival Vermilion Jubako',
      values: { colorway: 'vermilion_gold', accentColor: '', tierCount: 3, hasChopsticksAndCord: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matcha Twin-Tier',
      values: { colorway: 'matcha_hinoki', accentColor: '', tierCount: 2, hasChopsticksAndCord: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Feast Tier',
      values: { colorway: 'vermilion_gold', accentColor: '#FF9E2C', tierCount: 3, hasChopsticksAndCord: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Obsidian Bento',
      values: { colorway: 'obsidian_sakura', accentColor: '#FF3B6B', tierCount: 3, hasChopsticksAndCord: false, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sakura Two-Tier Picnic',
      values: { colorway: 'obsidian_sakura', accentColor: '#00E5FF', tierCount: 2, hasChopsticksAndCord: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_tea_set',
    'bamboo_steamer_dumplings',
    'wooden_sushi_geta_platter',
    'lacquered_ramen_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeSmoothBlob, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_gold', 'obsidian_sakura', 'matcha_hinoki'], 'vermilion_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 3, 3);
  const hasChopsticksAndCord = options.hasChopsticksAndCord !== undefined ? Boolean(options.hasChopsticksAndCord) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasChopsticksAndCord, openAmount, nightMode, scale: S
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
    vermilion_gold:  { outer: '#B82925', inner: '#241B19', plinth: '#2A1E1B', brass: '#D8A64A', cord: '#C93B4B', wood: '#D9B684', glow: '#FF9E2C' },
    obsidian_sakura: { outer: '#22242A', inner: '#A62825', plinth: '#1A1C21', brass: '#E2B45A', cord: '#E06C88', wood: '#CCA574', glow: '#FF3B6B' },
    matcha_hinoki:   { outer: '#3D5E3C', inner: '#281F1A', plinth: '#4A3624', brass: '#D4A24C', cord: '#C8783A', wood: '#E0C292', glow: '#FFAD42' }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_gold;
  const cordHex = resolveHex(accentColor, pal.cord);
  const glowHex = resolveHex(accentColor, pal.glow);

  const tierW = 0.28 * S;
  const tierD = 0.28 * S;
  const tierH = 0.088 * S;
  const lipH = 0.010 * S;
  const wallT = 0.020 * S;
  const footH = 0.016 * S;
  const plinthH = 0.022 * S;
  const plinthW = (hasChopsticksAndCord ? 0.39 : 0.33) * S;
  const plinthD = 0.33 * S;
  const boxCenterX = hasChopsticksAndCord ? -0.026 * S : 0;
  const stackBaseY = footH + plinthH;
  const tierStepY = tierH + lipH;
  const topTierBotY = stackBaseY + (tierCount - 1) * tierStepY;
  const topTierTopY = topTierBotY + tierH;
  const lidH = 0.032 * S;
  const lidHingeZ = -tierD * 0.5;
  const innerW = tierW - wallT * 2;
  const innerD = tierD - wallT * 2;
  const cavityDepth = tierH * 0.78;
  const cavityFloorY = topTierTopY - cavityDepth;

  const L = strictLayout({
    S, tierCount, hasChopsticksAndCord,
    tierW, tierD, tierH, lipH, wallT,
    footH, plinthH, plinthW, plinthD, boxCenterX,
    stackBaseY, tierStepY, topTierBotY, topTierTopY,
    lidH, lidHingeZ, innerW, innerD, cavityDepth, cavityFloorY
  });

  const matLacquer = makeMat('mat_bento_lacquer', 'primary_surface', {
    color: pal.outer, roughness: 0.16, metalness: 0.08, clearcoat: 0.85, clearcoatRoughness: 0.12
  });
  const matInner = makeMat('mat_bento_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.22, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.16
  });
  const matPlinth = makeMat('mat_bento_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.64, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHinoki = makeMat('mat_bento_hinoki', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_bento_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_bento_cord', 'cloth_accent', {
    color: cordHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_bento_rice', 'organic_skin', {
    color: '#F7F2E6', roughness: 0.80, metalness: 0.0, aoMode: 'warm'
  });
  const matNori = makeMat('mat_bento_nori', 'secondary_trim', {
    color: '#1F2A22', roughness: 0.86, metalness: 0.0
  });
  const matTamago = makeMat('mat_bento_tamago', 'organic_skin', {
    color: '#F4B83A', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });
  const matSalmon = makeMat('mat_bento_salmon', 'organic_skin', {
    color: '#DF6438', roughness: 0.18, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matGreens = makeMat('mat_bento_greens', 'organic_skin', {
    color: '#4F9C42', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
  });
  const matPlum = makeMat('mat_bento_plum', 'organic_skin', {
    color: '#C63144', roughness: 0.20, metalness: 0.04, aoMode: 'warm'
  });
  const matCharmGlow = makeMat('mat_bento_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_gold;
    const cHex = rHex(applied.accentColor, p.cord);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bento_lacquer) matByName.mat_bento_lacquer.color.set(p.outer);
    if (matByName.mat_bento_inner) matByName.mat_bento_inner.color.set(p.inner);
    if (matByName.mat_bento_plinth) matByName.mat_bento_plinth.color.set(p.plinth);
    if (matByName.mat_bento_hinoki) matByName.mat_bento_hinoki.color.set(p.wood);
    if (matByName.mat_bento_brass) matByName.mat_bento_brass.color.set(p.brass);
    if (matByName.mat_bento_cord) matByName.mat_bento_cord.color.set(cHex);
    if (matByName.mat_bento_charm_glow) {
      matByName.mat_bento_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bento_charm_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_bento_charm_glow, gHex, 1.30);
    }
  });

  // 1. Presentation Plinth & Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.009 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('bento_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH + 0.006 * S, 0.044 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bento_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), (L.footH + 0.006 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Stacked Lower Lacquered Tiers + Recessed Stepped Lip Collars + Brass Corner Clasps
  const lowerTierGeo = makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.016 * S, 2, 2.4);
  const lipCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW - 0.012 * S, L.lipH + 0.008 * S, L.tierD - 0.012 * S, 0.008 * S, 1, 2.6));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 3.0));
  let bottomTierMesh = null;

  for (let t = 0; t < L.tierCount - 1; t++) {
    const tierY = L.stackBaseY + t * L.tierStepY;
    const tierMesh = markNamedPart(makeMesh(`bento_tier_${t + 1}`, lowerTierGeo, matLacquer));
    tierMesh.position.set(L.boxCenterX, tierY + L.tierH * 0.5, 0);
    animGroup.add(tierMesh);
    if (t === 0) bottomTierMesh = tierMesh;

    const lipMesh = makeMesh(`bento_lip_collar_${t + 1}`, lipCollarGeo, matInner);
    lipMesh.position.set(L.boxCenterX, tierY + L.tierH + L.lipH * 0.5, 0);
    animGroup.add(lipMesh);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clasp = makeMesh(`bento_clasp_t${t + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        clasp.position.set(
          L.boxCenterX + sx * (L.tierW * 0.5 - 0.008 * S),
          tierY + L.tierH * 0.5,
          sz * (L.tierD * 0.5 - 0.008 * S)
        );
        animGroup.add(clasp);
      }
    }
  }
  lowerTierGeo.dispose();
  lipCollarGeo.dispose();

  // 3. Top Openable Tier (True Hollow Recessed Cavity) + Hinoki Cross Dividers
  const topTierGeo = makeRecessedPanel(L.tierW, L.tierH, L.tierD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const topTierMesh = markNamedPart(makeMesh('bento_top_tier', topTierGeo, matLacquer));
  topTierMesh.position.set(L.boxCenterX, L.topTierBotY + L.tierH * 0.5, 0);
  animGroup.add(topTierMesh);
  topTierGeo.dispose();

  const innerFloorGeo = makeRoundedBox(L.innerW - 0.006 * S, 0.008 * S, L.innerD - 0.006 * S, 0.002 * S, 1, 2.8);
  const innerFloor = makeMesh('bento_cavity_liner', innerFloorGeo, matInner);
  innerFloor.position.set(L.boxCenterX, L.cavityFloorY + 0.003 * S, 0);
  animGroup.add(innerFloor);
  innerFloorGeo.dispose();

  const divXGeo = makeRoundedBox(L.innerW - 0.006 * S, L.cavityDepth * 0.82, 0.009 * S, 0.002 * S, 1, 2.6);
  const divX = markNamedPart(makeMesh('bento_divider_x', divXGeo, matHinoki));
  divX.position.set(L.boxCenterX, L.cavityFloorY + L.cavityDepth * 0.41, 0);
  animGroup.add(divX);
  divXGeo.dispose();

  const divZGeo = makeRoundedBox(0.009 * S, L.cavityDepth * 0.82 - 0.006 * S, L.innerD - 0.006 * S, 0.002 * S, 1, 2.6);
  const divZ = makeMesh('bento_divider_z', divZGeo, matHinoki);
  divZ.position.set(L.boxCenterX, L.cavityFloorY + L.cavityDepth * 0.41 - 0.003 * S, 0);
  animGroup.add(divZ);
  divZGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clasp = makeMesh(`bento_clasp_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(
        L.boxCenterX + sx * (L.tierW * 0.5 - 0.008 * S),
        L.topTierBotY + L.tierH * 0.5,
        sz * (L.tierD * 0.5 - 0.008 * S)
      );
      animGroup.add(clasp);
    }
  }
  claspGeo.dispose();

  // 4. Four-Quadrant Culinary Bento Feast (Zero Wall Overflow, Gloss-vs-Matte Contrast)
  const foodY = L.cavityFloorY + 0.007 * S;
  const qOffX = L.innerW * 0.255;
  const qOffZ = L.innerD * 0.255;

  // Q1 (Front-Left): Steamed Rice Bed + Pair of Sculpted Onigiri + Nori Wraps + Umeboshi
  const onigiriGeo = makeBeveledExtrude(
    [[-0.028 * S, -0.020 * S], [0.028 * S, -0.020 * S], [0, 0.030 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  );
  const noriBandGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.028 * S, 0.003 * S, 1, 2.5);
  for (const [idx, ox, oz, ry] of [[1, -0.020, 0.012, 0.22], [2, 0.022, -0.012, -0.28]]) {
    const oni = markNamedPart(makeMesh(`bento_onigiri_${idx}`, onigiriGeo, matRice));
    oni.position.set(L.boxCenterX + qOffX + ox * S, foodY + 0.024 * S, qOffZ + oz * S);
    oni.rotation.set(0.05 * (rand() - 0.5), ry, 0.06 * (rand() - 0.5));
    animGroup.add(oni);

    const nori = makeMesh(`bento_nori_${idx}`, noriBandGeo, matNori);
    nori.position.set(L.boxCenterX + qOffX + ox * S, foodY + 0.014 * S, qOffZ + oz * S);
    nori.rotation.y = ry;
    animGroup.add(nori);
  }
  onigiriGeo.dispose();
  noriBandGeo.dispose();

  const plumGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.5, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 11 });
  const umeboshi = makeMesh('bento_umeboshi', plumGeo, matPlum);
  umeboshi.position.set(L.boxCenterX + qOffX - 0.020 * S, foodY + 0.036 * S, qOffZ + 0.022 * S);
  animGroup.add(umeboshi);
  plumGeo.dispose();

  // Q2 (Front-Right): Layered Tamagoyaki Rolled Omelette Slices
  const tamagoGeo = makeRoundedBox(0.026 * S, 0.030 * S, 0.044 * S, 0.007 * S, 2, 2.3);
  for (const [idx, tx, tz, rz] of [[1, -0.028, 0.004, 0.06], [2, 0.0, -0.004, -0.05], [3, 0.028, 0.006, 0.04]]) {
    const slice = markNamedPart(makeMesh(`bento_tamago_${idx}`, tamagoGeo, matTamago));
    slice.position.set(L.boxCenterX - qOffX + tx * S, foodY + 0.018 * S, qOffZ + tz * S);
    slice.rotation.set(0.04 * (rand() - 0.5), 0.14 * (idx - 2), rz);
    animGroup.add(slice);
  }
  tamagoGeo.dispose();

  // Q3 (Back-Left): Glossy Teriyaki Glazed Salmon Fillet + Edamame Pods
  const salmonGeo = makeSmoothBlob(0.038 * S, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 1.15, scaleY: 0.56, scaleZ: 0.82, seed: 19 });
  const salmon = markNamedPart(makeMesh('bento_teriyaki_salmon', salmonGeo, matSalmon));
  salmon.position.set(L.boxCenterX + qOffX, foodY + 0.022 * S, -qOffZ - 0.004 * S);
  salmon.rotation.set(0.03, -0.25, 0.04);
  animGroup.add(salmon);
  salmonGeo.dispose();

  const edamameGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.07, freq: 3.0, scaleX: 1.55, scaleY: 0.72, scaleZ: 0.78, seed: 23 });
  for (const [idx, ex, ez, ey] of [[1, -0.022, 0.026, 0.45], [2, 0.018, 0.028, -0.35]]) {
    const pod = makeMesh(`bento_edamame_${idx}`, edamameGeo, matGreens);
    pod.position.set(L.boxCenterX + qOffX + ex * S, foodY + 0.012 * S, -qOffZ + ez * S);
    pod.rotation.y = ey;
    animGroup.add(pod);
  }
  edamameGeo.dispose();

  // Q4 (Back-Right): Steamed Broccoli Florets + Carved Carrot Blossom + Glowing Soy-Charm Ampoule
  const floretGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.2, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 31 });
  for (const [idx, bx, bz] of [[1, -0.022, -0.016], [2, 0.018, -0.018]]) {
    const floret = makeMesh(`bento_broccoli_${idx}`, floretGeo, matGreens);
    floret.position.set(L.boxCenterX - qOffX + bx * S, foodY + 0.020 * S, -qOffZ + bz * S);
    animGroup.add(floret);
  }
  floretGeo.dispose();

  const carrotGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.020 * S, 0.006 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  const carrotFlower = makeMesh('bento_carrot_blossom', carrotGeo, matSalmon);
  carrotFlower.position.set(L.boxCenterX - qOffX - 0.016 * S, foodY + 0.006 * S, -qOffZ + 0.022 * S);
  carrotFlower.rotation.set(0.14, 0.4, -0.10);
  animGroup.add(carrotFlower);
  carrotGeo.dispose();

  const charmGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0.004 * S], [0.013 * S, 0.018 * S], [0.007 * S, 0.032 * S], [0.008 * S, 0.038 * S], [0, 0.039 * S]
  ], 10);
  const soyCharm = markNamedPart(makeMesh('bento_sauce_charm', charmGeo, matCharmGlow, false));
  soyCharm.position.set(L.boxCenterX - qOffX + 0.024 * S, foodY + 0.002 * S, -qOffZ + 0.022 * S);
  animGroup.add(soyCharm);
  charmGeo.dispose();

  // 5. Hinged Lacquered Lid (Zeroed Rest Pose + Hollow Underside + Maki-e Crest Decal)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.boxCenterX, L.topTierTopY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeRecessedPanel(L.tierW + 0.008 * S, L.lidH, L.tierD + 0.008 * S, 0.018 * S, L.lidH * 0.55, 0.010 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('bento_lid', lidGeo, matLacquer));
  lidMesh.position.set(0, L.lidH * 0.5, L.tierD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW - 0.042 * S, 0.010 * S, L.tierD - 0.042 * S, 0.004 * S, 1, 2.8));
  const lidCrown = makeMesh('bento_lid_crown', lidCrownGeo, matBrass);
  lidCrown.position.set(0, L.lidH + 0.003 * S, L.tierD * 0.5);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const [hi, hx] of [[1, -L.tierW * 0.28], [2, L.tierW * 0.28]]) {
    const knuckle = makeMesh(`bento_rear_hinge_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(L.boxCenterX + hx, L.topTierTopY - 0.004 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 6. Optional Braided Silk Tie-Cord, Tassels & Lacquered Chopstick Set
  if (L.hasChopsticksAndCord) {
    const cordY = L.stackBaseY + L.tierH * 0.52;
    const hw = L.tierW * 0.5 + 0.007 * S;
    const hd = L.tierD * 0.5 + 0.007 * S;
    const cordGeo = makeTaperedTube([
      [L.boxCenterX - hw, cordY, hd],
      [L.boxCenterX + hw, cordY, hd],
      [L.boxCenterX + hw, cordY, -hd],
      [L.boxCenterX - hw, cordY, -hd]
    ], 0.008 * S, 24, 6, { closed: true, profile: 'strap', aspect: 0.7 });
    animGroup.add(markNamedPart(makeMesh('bento_silk_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const knotGeo = makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.25, scaleY: 0.88, scaleZ: 0.72, seed: 41 });
    const knot = markNamedPart(makeMesh('bento_cord_knot', knotGeo, matCord));
    knot.position.set(L.boxCenterX, cordY, hd + 0.008 * S);
    animGroup.add(knot);
    knotGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tasselPts = [
        [L.boxCenterX + sgn * 0.008 * S, cordY - 0.004 * S, hd + 0.010 * S],
        [L.boxCenterX + sgn * 0.024 * S, cordY - 0.022 * S, hd + 0.014 * S],
        [L.boxCenterX + sgn * 0.032 * S, Math.max(L.stackBaseY + 0.006 * S, cordY - 0.040 * S), hd + 0.012 * S]
      ];
      const tasselGeo = makeTaperedTube(tasselPts, [0.006 * S, 0.007 * S, 0.009 * S], 8, 6);
      animGroup.add(makeMesh(`bento_cord_tassel_${sgn > 0 ? 'l' : 'r'}`, tasselGeo, matCord));
      tasselGeo.dispose();
    }

    const chopX = L.boxCenterX + L.tierW * 0.5 + 0.044 * S;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    const hashioki = markNamedPart(makeMesh('bento_chopstick_rest', restGeo, matBrass));
    hashioki.position.set(chopX, L.stackBaseY + 0.005 * S, 0.048 * S);
    animGroup.add(hashioki);
    restGeo.dispose();

    for (const [ci, dx] of [[1, -0.010 * S], [2, 0.010 * S]]) {
      const stickGeo = makeTaperedTube([
        [chopX + dx, L.stackBaseY + 0.005 * S, -0.115 * S],
        [chopX + dx, L.stackBaseY + 0.015 * S, 0.048 * S],
        [chopX + dx, L.stackBaseY + 0.019 * S, 0.125 * S]
      ], [0.0052 * S, 0.0038 * S, 0.0022 * S], 10, 6);
      animGroup.add(makeMesh(`bento_chopstick_${ci}`, stickGeo, matLacquer));
      stickGeo.dispose();
    }
  }

  // 7. Maki-e Gold Blossom Decals (Lid Top + Back Artisan Hanko Seal)
  const matLidDecal = makeCanvasDecal('mat_bento_makie_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8C164';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2C96B';
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let i = 0; i < 5; i++) {
      const ang = (i * Math.PI * 2) / 5 - Math.PI * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(ang) * 34, cy + Math.sin(ang) * 34);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#B82925';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF2C6';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('JUBAKO', cx, h - 24, w - 48);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.45 });

  mountSurfaceDecal('bento_lid_makie_crest', lidCrown, matLidDecal, [L.tierW * 0.66, L.tierD * 0.66], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  if (bottomTierMesh) {
    const matSealDecal = makeCanvasDecal('mat_bento_hanko_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = '#F5DFB0';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('MI', w * 0.5, h * 0.63, w - 44);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('bento_back_hanko_seal', bottomTierMesh, matSealDecal, [0.056 * S, 0.056 * S], {
      face: '-z',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Standard Pickup Socket & Analytical Physics Collider
  addSocket('pickup_center', animGroup, [L.boxCenterX, L.stackBaseY + L.tierH * 0.9, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_bento_main',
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