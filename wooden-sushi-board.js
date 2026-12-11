// Asset: wooden_sushi_board | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese hinoki sushi geta board with sculpted nigiri/maki assortment,
// sasa bamboo leaf, ceramic soy sauce dish, wasabi, pickled ginger, and chopsticks.

export const meta = {
  id: 'wooden_sushi_board',
  name: 'Wooden Sushi Board',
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
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['sushi', 'board', 'geta', 'japanese', 'food', 'wood', 'culinary', 'pickup', 'vinyl_chibi'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grasp point for picking up or serving the wooden sushi board'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_cypress',
      options: ['hinoki_cypress', 'smoked_cedar', 'lacquered_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    sushiCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasGarnishSet: {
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
      label: 'Hinoki Omakase Board',
      values: { colorway: 'hinoki_cypress', accentColor: '', boardWidth: 0.50, sushiCount: 4, hasGarnishSet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cedar Tasting',
      values: { colorway: 'smoked_cedar', accentColor: '', boardWidth: 0.38, sushiCount: 3, hasGarnishSet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Platter',
      values: { colorway: 'lacquered_ebony', accentColor: '', boardWidth: 0.62, sushiCount: 6, hasGarnishSet: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Midnight Course',
      values: { colorway: 'lacquered_ebony', accentColor: '#FF9E2C', boardWidth: 0.54, sushiCount: 5, hasGarnishSet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pure Nigiri Flight',
      values: { colorway: 'hinoki_cypress', accentColor: '#3B8C5A', boardWidth: 0.46, sushiCount: 5, hasGarnishSet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_teacup',
    'bamboo_ramen_bowl',
    'lacquered_bento_box',
    'porcelain_sake_carafe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_cypress', 'smoked_cedar', 'lacquered_ebony'], 'hinoki_cypress');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.38, 0.62, 0.50);
  const sushiCount = clampInt(options.sushiCount, 3, 6, 4);
  const hasGarnishSet = options.hasGarnishSet !== undefined ? Boolean(options.hasGarnishSet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, sushiCount, hasGarnishSet, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    hinoki_cypress:  { plank: '#D8B282', foot: '#A67848', ceramic: '#F4EFE6', trim: '#D4A24C', stick: '#8B5A32', glow: '#FF9E2C' },
    smoked_cedar:    { plank: '#9C6B3F', foot: '#6E4726', ceramic: '#3A4A5A', trim: '#D4A24C', stick: '#5A3A22', glow: '#FFB84D' },
    lacquered_ebony: { plank: '#352B26', foot: '#221C19', ceramic: '#C93B4B', trim: '#E6B84C', stick: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_cypress;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = 0.30 * S;
  const footH = 0.036 * S;
  const plankH = 0.028 * S;
  const deckY = footH + plankH;
  const footW = 0.044 * S;
  const footD = boardD * 0.86;
  const footOffsetX = boardW * 0.34;
  const rDish = Math.min(0.052 * S, boardW * 0.104);
  const dishX = boardW * 0.335;
  const dishZ = -boardD * 0.14;
  const L = strictLayout({
    S, boardW, boardD, footH, plankH, deckY, footW, footD, footOffsetX,
    rDish, dishX, dishZ, sushiCount
  });

  const matPlank = makeMat('mat_board_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matFoot = makeMat('mat_board_foot', 'wood_natural', {
    color: pal.foot, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.62, metalness: 0.02, aoMode: 'warm'
  });
  const matNori = makeMat('mat_sushi_nori', 'cloth_accent', {
    color: '#1E2C22', roughness: 0.86, metalness: 0.0
  });
  const matSalmon = makeMat('mat_sushi_salmon', 'organic_skin', {
    color: '#F47A4C', roughness: 0.22, metalness: 0.04, aoMode: 'warm'
  });
  const matTuna = makeMat('mat_sushi_tuna', 'organic_skin', {
    color: '#C93B4B', roughness: 0.20, metalness: 0.04, aoMode: 'warm'
  });
  const matTamago = makeMat('mat_sushi_tamago', 'organic_skin', {
    color: '#F2C249', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
  });
  const matLeaf = makeMat('mat_sasa_leaf', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.46, metalness: 0.02
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.08
  });
  const matSoy = makeMat('mat_soy_sauce', 'secondary_trim', {
    color: '#24120A', roughness: 0.08, metalness: 0.14
  });
  const matWasabi = makeMat('mat_wasabi', 'organic_skin', {
    color: '#6BBF4E', roughness: 0.72, metalness: 0.0, aoMode: 'warm'
  });
  const matGinger = makeMat('mat_ginger', 'organic_skin', {
    color: '#F4A5AE', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
  });
  const matStick = makeMat('mat_chopstick_wood', 'wood_natural', {
    color: pal.stick, roughness: 0.52, metalness: 0.04, microKind: 'wood'
  });
  const matGlowRim = makeMat('mat_izakaya_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.25,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_cypress;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_plank) matByName.mat_board_plank.color.set(p.plank);
    if (matByName.mat_board_foot) matByName.mat_board_foot.color.set(p.foot);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.trim);
    if (matByName.mat_chopstick_wood) matByName.mat_chopstick_wood.color.set(p.stick);
    if (matByName.mat_izakaya_glow) {
      matByName.mat_izakaya_glow.color.set(gHex);
      setDayEmissive(matByName.mat_izakaya_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_izakaya_glow, gHex, 1.25);
    }
  });

  // Primary: Geta board plank + twin tapered cleats
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.plankH, L.boardD, 0.011 * S, 2, 2.35));
  const plankMesh = markNamedPart(makeMesh('sushi_board_plank', plankGeo, matPlank));
  plankMesh.position.set(0, L.footH + L.plankH * 0.5, 0);
  animGroup.add(plankMesh);
  plankGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH + 0.008 * S, L.footD, 0.008 * S, 2, 2.4, 1.12));
  const pinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.012 * S, 8);
  for (const [sideIdx, sx] of [[-1, -1], [1, 1]]) {
    const tag = sx < 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`board_geta_foot_${tag}`, footGeo, matFoot));
    foot.position.set(sx * L.footOffsetX, (L.footH + 0.008 * S) * 0.5, 0);
    animGroup.add(foot);

    for (const [pIdx, pz] of [[1, -L.boardD * 0.28], [2, L.boardD * 0.28]]) {
      const pin = makeMesh(`board_brass_dowel_${tag}_${pIdx}`, pinGeo, matBrass);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(sx * (L.boardW * 0.5 + 0.001 * S), L.footH + L.plankH * 0.5, pz);
      animGroup.add(pin);
    }
  }
  footGeo.dispose();
  pinGeo.dispose();

  // Underside cross-brace rail for back-3/4 and underside craftsmanship
  const braceGeo = makeRoundedBox(L.footOffsetX * 2 - L.footW * 0.6, 0.012 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  for (const [bIdx, bz] of [[1, -L.boardD * 0.28], [2, L.boardD * 0.28]]) {
    const brace = makeMesh(`board_under_brace_${bIdx}`, braceGeo, matFoot);
    brace.position.set(0, L.footH - 0.002 * S, bz);
    animGroup.add(brace);
  }
  braceGeo.dispose();

  // Decorative brass corner emblem inlaid on front-right edge
  const cornerSealGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.004 * S], [0.007 * S, 0.006 * S], [0, 0.006 * S]
  ], 12);
  const cornerSeal = makeMesh('board_glow_seal', cornerSealGeo, matGlowRim, false);
  cornerSeal.position.set(L.boardW * 0.435, L.deckY - 0.002 * S, L.boardD * 0.39);
  animGroup.add(cornerSeal);
  cornerSealGeo.dispose();

  // Branded craftsman wood-burn crest decal on front-left corner
  const matBrandDecal = makeCanvasDecal('mat_board_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5E3818';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5E3818';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SUSHI', w * 0.5, h * 0.52, w - 34);
  }, { width: 128, height: 128, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('board_brand_stamp', plankMesh, matBrandDecal, [0.044 * S, 0.044 * S], {
    face: '+y',
    offsetUV: [-L.boardW * 0.40, -L.boardD * 0.37],
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  // Secondary: Sasa bamboo leaf bed under sushi zone
  const sushiLeft = -L.boardW * 0.41;
  const sushiRight = hasGarnishSet ? (L.dishX - L.rDish - 0.044 * S) : (L.boardW * 0.41);
  const sushiCenterX = (sushiLeft + sushiRight) * 0.5;
  const sushiSpanW = Math.max(0.16 * S, sushiRight - sushiLeft);

  const leafW = sushiSpanW * 0.52;
  const leafD = 0.088 * S;
  const leafGeo = makeBeveledExtrude([
    [-leafW, 0], [-leafW * 0.55, leafD * 0.85], [0, leafD], [leafW * 0.62, leafD * 0.78],
    [leafW, 0.008 * S], [leafW * 0.55, -leafD * 0.82], [0, -leafD * 0.96], [-leafW * 0.60, -leafD * 0.76]
  ], 0.004 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 });
  const leafMesh = markNamedPart(makeMesh('sasa_bamboo_leaf', leafGeo, matLeaf));
  leafMesh.position.set(sushiCenterX, L.deckY + 0.001 * S, -0.016 * S);
  leafMesh.rotation.y = 0.04;
  animGroup.add(leafMesh);
  leafGeo.dispose();

  // Sushi pieces layout (1 row for 3-4, 2 clean rows for 5-6)
  const useTwoRows = sushiCount >= 5;
  const backCount = useTwoRows ? Math.ceil(sushiCount / 2) : sushiCount;
  const frontCount = useTwoRows ? (sushiCount - backCount) : 0;
  const placements = [];
  for (let i = 0; i < backCount; i++) {
    const t = backCount === 1 ? 0.5 : i / (backCount - 1);
    const x = sushiLeft + 0.028 * S + t * Math.max(0.06 * S, sushiSpanW - 0.056 * S);
    placements.push({ x, z: useTwoRows ? -0.064 * S : -0.014 * S, kind: i % 3 });
  }
  for (let i = 0; i < frontCount; i++) {
    const t = frontCount === 1 ? 0.5 : i / (frontCount - 1);
    const x = sushiLeft + 0.036 * S + t * Math.max(0.05 * S, sushiSpanW - 0.072 * S);
    placements.push({ x, z: 0.034 * S, kind: (i + 1) % 3 });
  }

  const riceGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 3.4, scaleX: 0.92, scaleY: 0.72, scaleZ: 1.48, seed: 11
  });
  const toppingGeo = makeCurvedPatch(0.044 * S, 0.072 * S, 0.009 * S, 0.009 * S, 0.012 * S, { segX: 8, segY: 8, oval: 0.55 });
  const obiGeo = makeRoundedBox(0.047 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.3);
  const tamagoGeo = makeRoundedBox(0.042 * S, 0.016 * S, 0.066 * S, 0.005 * S, 2, 2.3);
  const rRoll = 0.024 * S;
  const rollH = 0.036 * S;
  const makiNoriGeo = makeLatheProfile([
    [0, 0], [rRoll, 0], [rRoll * 1.03, rollH * 0.5], [rRoll, rollH], [0, rollH]
  ], 14);
  const makiRiceGeo = makeLatheProfile([
    [0, rollH - 0.003 * S], [rRoll * 0.86, rollH - 0.003 * S], [rRoll * 0.86, rollH + 0.003 * S], [0, rollH + 0.003 * S]
  ], 12);
  const makiCoreGeo = makeLatheProfile([
    [0, rollH], [rRoll * 0.38, rollH], [rRoll * 0.34, rollH + 0.007 * S], [0, rollH + 0.007 * S]
  ], 10);

  placements.forEach((p, idx) => {
    const yaw = (rand() - 0.5) * 0.14;
    const baseY = L.deckY + 0.002 * S;
    if (p.kind === 2) {
      // Futomaki roll
      const nori = markNamedPart(makeMesh(`sushi_maki_nori_${idx + 1}`, makiNoriGeo, matNori));
      nori.position.set(p.x, baseY, p.z);
      nori.rotation.y = yaw;
      animGroup.add(nori);

      const riceCap = makeMesh(`sushi_maki_rice_${idx + 1}`, makiRiceGeo, matRice);
      riceCap.position.set(p.x, baseY, p.z);
      animGroup.add(riceCap);

      const core = makeMesh(`sushi_maki_core_${idx + 1}`, makiCoreGeo, idx % 2 === 0 ? matSalmon : matTuna);
      core.position.set(p.x, baseY, p.z);
      animGroup.add(core);
    } else {
      // Nigiri (salmon, tuna, or tamago)
      const rice = markNamedPart(makeMesh(`sushi_nigiri_rice_${idx + 1}`, riceGeo, matRice));
      rice.position.set(p.x, baseY + 0.013 * S, p.z);
      rice.rotation.y = yaw;
      animGroup.add(rice);

      if (idx === 3) {
        const egg = makeMesh(`sushi_nigiri_tamago_${idx + 1}`, tamagoGeo, matTamago);
        egg.position.set(p.x, baseY + 0.030 * S, p.z);
        egg.rotation.y = yaw;
        animGroup.add(egg);

        const obi = makeMesh(`sushi_nigiri_obi_${idx + 1}`, obiGeo, matNori);
        obi.position.set(p.x, baseY + 0.021 * S, p.z);
        obi.rotation.y = yaw;
        animGroup.add(obi);
      } else {
        const fishMat = p.kind === 0 ? matSalmon : matTuna;
        const fish = makeMesh(`sushi_nigiri_fish_${idx + 1}`, toppingGeo, fishMat);
        fish.rotation.set(-Math.PI * 0.5, yaw, 0);
        fish.position.set(p.x, baseY + 0.031 * S, p.z);
        animGroup.add(fish);

        const dot = makeMesh(`sushi_nigiri_garnish_${idx + 1}`, new THREE.SphereGeometry(0.005 * S, 8, 6), p.kind === 0 ? matWasabi : matTamago);
        dot.position.set(p.x, baseY + 0.037 * S, p.z);
        animGroup.add(dot);
      }
    }
  });
  riceGeo.dispose(); toppingGeo.dispose(); obiGeo.dispose(); tamagoGeo.dispose();
  makiNoriGeo.dispose(); makiRiceGeo.dispose(); makiCoreGeo.dispose();

  // Tertiary: Soy sauce dish, wasabi mound, pickled ginger, and chopsticks on rest
  if (hasGarnishSet) {
    const dishH = 0.024 * S;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.70, 0], [L.rDish, dishH * 0.85], [L.rDish * 0.96, dishH],
      [L.rDish * 0.82, dishH], [L.rDish * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('ceramic_soy_dish', dishGeo, matCeramic));
    dishMesh.position.set(L.dishX, L.deckY - 0.002 * S, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.009 * S], [L.rDish * 0.76, 0.009 * S], [L.rDish * 0.76, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const soyMesh = makeMesh('soy_sauce_pool', soyGeo, matSoy);
    soyMesh.position.set(L.dishX, L.deckY - 0.002 * S, L.dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    const dishRimGeo = makeLatheProfile([
      [L.rDish * 0.83, dishH - 0.001 * S], [L.rDish * 0.97, dishH - 0.001 * S],
      [L.rDish * 0.95, dishH + 0.003 * S], [L.rDish * 0.84, dishH + 0.003 * S]
    ], 18);
    const dishRim = makeMesh('soy_dish_glow_rim', dishRimGeo, matGlowRim, false);
    dishRim.position.set(L.dishX, L.deckY - 0.002 * S, L.dishZ);
    animGroup.add(dishRim);
    dishRimGeo.dispose();

    // Wasabi mound
    const wasabiGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, scaleX: 1.0, scaleY: 1.15, scaleZ: 0.95, seed: 23
    });
    const wasabiMesh = markNamedPart(makeMesh('wasabi_mound', wasabiGeo, matWasabi));
    wasabiMesh.position.set(L.dishX - L.rDish * 0.38, L.deckY + 0.012 * S, 0.048 * S);
    animGroup.add(wasabiMesh);
    wasabiGeo.dispose();

    // Pickled ginger (gari) petals
    const gingerGeo = makeCurvedPatch(0.028 * S, 0.036 * S, 0.004 * S, 0.007 * S, 0.008 * S, { segX: 6, segY: 6, oval: 0.7 });
    for (const [gi, gx, gy, gz, ry] of [
      [1, 0.016, 0.012, 0.044, 0.35],
      [2, 0.028, 0.018, 0.056, -0.25],
      [3, 0.020, 0.024, 0.064, 0.72]
    ]) {
      const petal = makeMesh(`pickled_ginger_${gi}`, gingerGeo, matGinger);
      petal.position.set(L.dishX + gx * S, L.deckY + gy * S, gz * S);
      petal.rotation.set(-0.55, ry, 0.22);
      animGroup.add(petal);
    }
    gingerGeo.dispose();

    // Ceramic chopstick rest (hashioki) + twin tapered wooden chopsticks
    const stickLen = Math.min(0.24 * S, L.boardW * 0.58);
    const stickCenterX = -L.boardW * 0.04;
    const stickZ = L.boardD * 0.39;
    const restX = stickCenterX + stickLen * 0.28;

    const restGeo = makeRoundedBox(0.024 * S, 0.015 * S, 0.046 * S, 0.006 * S, 2, 2.3);
    const restMesh = markNamedPart(makeMesh('chopstick_rest_hashioki', restGeo, matCeramic));
    restMesh.position.set(restX, L.deckY + 0.006 * S, stickZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    for (const [ci, dz] of [[1, -0.010 * S], [2, 0.010 * S]]) {
      const stickGeo = makeTaperedTube([
        [stickCenterX - stickLen * 0.5, L.deckY + 0.005 * S, stickZ + dz * 0.72],
        [restX, L.deckY + 0.016 * S, stickZ + dz],
        [stickCenterX + stickLen * 0.5, L.deckY + 0.021 * S, stickZ + dz * 1.15]
      ], [0.0026 * S, 0.0042 * S, 0.0052 * S], 10, 6);
      const stick = markNamedPart(makeMesh(`wooden_chopstick_${ci}`, stickGeo, matStick));
      animGroup.add(stick);
      stickGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.deckY * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_wooden_sushi_board',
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