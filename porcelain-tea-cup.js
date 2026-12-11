// Asset: porcelain_tea_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi
// Glazed porcelain tea cup with gilded rim, saucer, spoon, artisan biscuit, and draped tea tag

export const meta = {
  id: 'porcelain_tea_cup',
  name: 'Porcelain Tea Cup',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_drink', 'customizable_colorway'],
  sceneTags: ['tea', 'cup', 'porcelain', 'food', 'drink', 'cafe', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the tea cup for pickup attachment or character hand holding'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_porcelain',
      options: ['royal_porcelain', 'matcha_ceramic', 'rose_gold_tea']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.40,
      max: 0.90,
      step: 0.05
    },
    hasSaucerAndSpoon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTeaBagTag: {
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
      label: 'Royal Earl Grey Set',
      values: { colorway: 'royal_porcelain', accentColor: '', fillRatio: 0.78, hasSaucerAndSpoon: true, hasTeaBagTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Matcha Mug',
      values: { colorway: 'matcha_ceramic', accentColor: '', fillRatio: 0.45, hasSaucerAndSpoon: false, hasTeaBagTag: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Rose Tea Service',
      values: { colorway: 'rose_gold_tea', accentColor: '', fillRatio: 0.90, hasSaucerAndSpoon: true, hasTeaBagTag: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Warm Amber Night Brew',
      values: { colorway: 'royal_porcelain', accentColor: '#FF9E2C', fillRatio: 0.80, hasSaucerAndSpoon: true, hasTeaBagTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Zen Matcha Saucer Set',
      values: { colorway: 'matcha_ceramic', accentColor: '#56A846', fillRatio: 0.65, hasSaucerAndSpoon: true, hasTeaBagTag: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_teapot',
    'butter_croissant_plate',
    'tiered_pastry_stand',
    'sugar_and_creamer_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_porcelain', 'matcha_ceramic', 'rose_gold_tea'], 'royal_porcelain');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.78);
  const hasSaucerAndSpoon = options.hasSaucerAndSpoon !== undefined ? Boolean(options.hasSaucerAndSpoon) : true;
  const hasTeaBagTag = options.hasTeaBagTag !== undefined ? Boolean(options.hasTeaBagTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fillRatio, hasSaucerAndSpoon, hasTeaBagTag, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    royal_porcelain: {
      porcelain: '#FFF6E8',
      trim: '#D4A24C',
      tea: '#B85D19',
      crema: '#E8A85A',
      crest: '#2F6FD6',
      biscuit: '#C99357',
      jam: '#C93B4B',
      herb: '#3B8C5A',
      tag: '#F4E7CE'
    },
    matcha_ceramic: {
      porcelain: '#E9EFE4',
      trim: '#B88944',
      tea: '#569E42',
      crema: '#9FD17B',
      crest: '#2E6F40',
      biscuit: '#C48F52',
      jam: '#D4A24C',
      herb: '#2E6F40',
      tag: '#EFE5CE'
    },
    rose_gold_tea: {
      porcelain: '#FCE8EC',
      trim: '#E09F87',
      tea: '#C94B59',
      crema: '#F29CA3',
      crest: '#C93B4B',
      biscuit: '#D49E66',
      jam: '#FF6B81',
      herb: '#499966',
      tag: '#FFF2E6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_porcelain;
  const teaHex = resolveHex(accentColor, pal.tea);

  const S = scaleVal;
  const saucerH = hasSaucerAndSpoon ? 0.036 * S : 0;
  const cupBaseY = hasSaucerAndSpoon ? 0.018 * S : 0;
  const cupH = 0.195 * S;
  const rSaucer = 0.215 * S;
  const rCupFoot = 0.074 * S;
  const rCupBelly = 0.132 * S;
  const rCupRim = 0.146 * S;
  const wallT = 0.015 * S;
  const liqY = cupBaseY + 0.024 * S + (cupH - 0.048 * S) * fillRatio;

  const L = strictLayout({
    S, saucerH, cupBaseY, cupH, rSaucer, rCupFoot, rCupBelly, rCupRim, wallT, liqY,
    hasSaucerAndSpoon, hasTeaBagTag
  });

  const evalCupOuterR = (y) => {
    const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
    if (u <= 0.10) return L.rCupFoot + (L.rCupFoot * 0.96 - L.rCupFoot) * (u / 0.10);
    if (u <= 0.45) {
      const k = (u - 0.10) / 0.35;
      return L.rCupFoot * 0.96 + (L.rCupBelly - L.rCupFoot * 0.96) * Math.sin(k * Math.PI * 0.5);
    }
    const k = (u - 0.45) / 0.55;
    return L.rCupBelly + (L.rCupRim - L.rCupBelly) * (k * k);
  };

  const matPorcelain = makeMat('mat_cup_porcelain', 'primary_surface', {
    color: pal.porcelain,
    roughness: 0.30,
    metalness: 0.04,
    clearcoat: 0.45,
    clearcoatRoughness: 0.14,
    aoMode: 'warm'
  });
  const matGold = makeMat('mat_cup_gold', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matTea = makeMat('mat_tea_liquid', 'emissive_core', {
    color: teaHex,
    roughness: 0.10,
    metalness: 0.08,
    emissive: teaHex,
    emissiveIntensity: nightMode ? 1.05 : 0.08,
    dayEmissive: teaHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: teaHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matCrema = makeMat('mat_tea_crema', 'organic_skin', {
    color: pal.crema,
    roughness: 0.52,
    metalness: 0.0,
    aoMode: 'warm'
  });
  const matBiscuit = makeMat('mat_tea_biscuit', 'organic_skin', {
    color: pal.biscuit,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset,
    aoMode: 'warm'
  });
  const matJam = makeMat('mat_biscuit_jam', 'organic_skin', {
    color: pal.jam,
    roughness: 0.18,
    metalness: 0.04
  });
  const matSugar = makeMat('mat_sugar_cube', 'stone_mineral', {
    color: '#FFFDF8',
    roughness: 0.78,
    metalness: 0.0
  });
  const matHerb = makeMat('mat_mint_herb', 'organic_skin', {
    color: pal.herb,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matPaper = makeMat('mat_tea_tag_paper', 'cloth_accent', {
    color: pal.tag,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matSteam = makeMat('mat_tea_steam', 'glass_clear', {
    color: '#FFFFFF',
    roughness: 0.40,
    metalness: 0.0,
    transparent: true,
    opacity: nightMode ? 0.36 : 0.24,
    side: THREE.FrontSide,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_porcelain;
    const tHex = rHex(applied.accentColor, p.tea);
    if (matByName.mat_cup_porcelain) matByName.mat_cup_porcelain.color.set(p.porcelain);
    if (matByName.mat_cup_gold) matByName.mat_cup_gold.color.set(p.trim);
    if (matByName.mat_tea_crema) matByName.mat_tea_crema.color.set(p.crema);
    if (matByName.mat_tea_biscuit) matByName.mat_tea_biscuit.color.set(p.biscuit);
    if (matByName.mat_biscuit_jam) matByName.mat_biscuit_jam.color.set(p.jam);
    if (matByName.mat_mint_herb) matByName.mat_mint_herb.color.set(p.herb);
    if (matByName.mat_tea_tag_paper) matByName.mat_tea_tag_paper.color.set(p.tag);
    if (matByName.mat_tea_steam) matByName.mat_tea_steam.opacity = applied.nightMode ? 0.36 : 0.24;
    if (matByName.mat_tea_liquid) {
      matByName.mat_tea_liquid.color.set(tHex);
      setDayEmissive(matByName.mat_tea_liquid, tHex, 0.08);
      setNightEmissive(matByName.mat_tea_liquid, tHex, 1.05);
    }
  });

  // 1. Primary Porcelain Tea Cup Body (Watertight double-walled lathe profile)
  const cupProfile = [
    [0, L.cupBaseY],
    [L.rCupFoot, L.cupBaseY],
    [L.rCupFoot * 0.96, L.cupBaseY + L.cupH * 0.10],
    [L.rCupBelly * 0.88, L.cupBaseY + L.cupH * 0.25],
    [L.rCupBelly, L.cupBaseY + L.cupH * 0.45],
    [L.rCupBelly * 1.04, L.cupBaseY + L.cupH * 0.72],
    [L.rCupRim, L.cupBaseY + L.cupH * 0.96],
    [L.rCupRim - L.wallT * 0.45, L.cupBaseY + L.cupH],
    [L.rCupRim - L.wallT, L.cupBaseY + L.cupH * 0.96],
    [L.rCupBelly * 1.04 - L.wallT, L.cupBaseY + L.cupH * 0.72],
    [L.rCupBelly - L.wallT, L.cupBaseY + L.cupH * 0.44],
    [L.rCupFoot * 0.76, L.cupBaseY + 0.024 * S],
    [0, L.cupBaseY + 0.020 * S]
  ];
  const cupGeo = makeLatheProfile(cupProfile, 24);
  const cupMesh = markNamedPart(makeMesh('tea_cup_body', cupGeo, matPorcelain));
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // Gilded Lip Rim & Foot Collar
  const rimGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCupRim - L.wallT - 0.001 * S, L.cupBaseY + L.cupH * 0.955],
    [L.rCupRim - L.wallT * 0.45, L.cupBaseY + L.cupH + 0.0025 * S],
    [L.rCupRim + 0.0025 * S, L.cupBaseY + L.cupH * 0.955],
    [L.rCupRim + 0.0015 * S, L.cupBaseY + L.cupH * 0.915],
    [L.rCupRim - 0.003 * S, L.cupBaseY + L.cupH * 0.915]
  ], 24));
  animGroup.add(markNamedPart(makeMesh('tea_cup_rim_gold', rimGoldGeo, matGold)));
  rimGoldGeo.dispose();

  const footGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCupFoot * 0.95, L.cupBaseY + L.cupH * 0.06],
    [L.rCupFoot * 1.04, L.cupBaseY + L.cupH * 0.08],
    [L.rCupFoot * 1.04, L.cupBaseY + L.cupH * 0.13],
    [L.rCupFoot * 0.95, L.cupBaseY + L.cupH * 0.14]
  ], 20));
  animGroup.add(makeMesh('tea_cup_foot_gold', footGoldGeo, matGold));
  footGoldGeo.dispose();

  // 2. Sculpted Ear Handle (+X side) with Gold Mount Ferrules & Thumb Finial
  const handlePts = [
    [evalCupOuterR(L.cupBaseY + L.cupH * 0.78) - 0.016 * S, L.cupBaseY + L.cupH * 0.78, 0],
    [L.rCupRim + 0.042 * S, L.cupBaseY + L.cupH * 0.85, 0],
    [L.rCupRim + 0.072 * S, L.cupBaseY + L.cupH * 0.64, 0],
    [L.rCupRim + 0.056 * S, L.cupBaseY + L.cupH * 0.36, 0],
    [evalCupOuterR(L.cupBaseY + L.cupH * 0.28) - 0.014 * S, L.cupBaseY + L.cupH * 0.28, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.014 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.013 * S], 18, 10, {
    profile: 'strap', aspect: 0.72, normalHint: [0, 0, 1]
  });
  animGroup.add(markNamedPart(makeMesh('tea_cup_handle', handleGeo, matPorcelain)));
  handleGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const fTop = makeMesh('tea_cup_handle_ferrule_top', ferruleGeo, matGold);
  fTop.position.set(evalCupOuterR(L.cupBaseY + L.cupH * 0.78) + 0.002 * S, L.cupBaseY + L.cupH * 0.78, 0);
  animGroup.add(fTop);

  const fBot = makeMesh('tea_cup_handle_ferrule_bot', ferruleGeo, matGold);
  fBot.position.set(evalCupOuterR(L.cupBaseY + L.cupH * 0.28) + 0.002 * S, L.cupBaseY + L.cupH * 0.28, 0);
  animGroup.add(fBot);
  ferruleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.3));
  const thumbRest = makeMesh('tea_cup_handle_crest', thumbRestGeo, matGold);
  thumbRest.position.set(L.rCupRim + 0.046 * S, L.cupBaseY + L.cupH * 0.87, 0);
  thumbRest.rotation.z = -0.35;
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  // 3. Botanical Royal Crest Decals (Front +Z & Back -Z for 4-view polish)
  const matCrestDecal = makeCanvasDecal('mat_cup_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.crest;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.15, cy + Math.sin(a) * w * 0.15, w * 0.075, w * 0.04, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.trim;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.075, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.18, clipCircle: true });

  mountSurfaceDecal('tea_cup_front_crest', cupMesh, matCrestDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('tea_cup_back_crest', cupMesh, matCrestDecal, [0.078 * S, 0.078 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Opaque Glossy Tea Liquid, Crema Ring, Micro-Bubbles & Mint Leaves
  const rLiq = evalCupOuterR(L.liqY) - L.wallT + 0.003 * S;
  const teaGeo = makeLatheProfile([
    [0, L.cupBaseY + 0.022 * S],
    [rLiq * 0.72, L.cupBaseY + 0.022 * S],
    [rLiq, L.liqY - 0.004 * S],
    [rLiq, L.liqY + 0.003 * S],
    [rLiq * 0.90, L.liqY],
    [0, L.liqY]
  ], 22);
  animGroup.add(markNamedPart(makeMesh('tea_liquid_surface', teaGeo, matTea, false)));
  teaGeo.dispose();

  const cremaGeo = new THREE.TorusGeometry(rLiq * 0.84, 0.007 * S, 8, 22, Math.PI * 1.35);
  const cremaMesh = makeMesh('tea_crema_ring', cremaGeo, matCrema, false);
  cremaMesh.rotation.x = Math.PI * 0.5;
  cremaMesh.rotation.z = 0.6;
  cremaMesh.position.set(0, L.liqY + 0.0015 * S, 0);
  animGroup.add(cremaMesh);
  cremaGeo.dispose();

  const bubGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [bi, bx, bz, bs] of [
    [1, 0.036, 0.028, 1.0],
    [2, -0.024, 0.044, 0.8],
    [3, 0.018, -0.038, 0.7]
  ]) {
    const bub = makeMesh(`tea_bubble_${bi}`, bubGeo, matCrema, false);
    bub.position.set(bx * S, L.liqY + 0.001 * S, bz * S);
    bub.scale.set(bs, bs * 0.55, bs);
    animGroup.add(bub);
  }
  bubGeo.dispose();

  const leafGeo = makeCurvedPatch(0.026 * S, 0.046 * S, 0.0045 * S, 1.8, 1.2, { segX: 4, segY: 6, oval: 0.92 });
  for (const [li, lx, lz, ry, rx] of [
    [1, -0.024, -0.014, 0.45, -Math.PI * 0.5 + 0.14],
    [2, -0.002, -0.032, -0.82, -Math.PI * 0.5 - 0.10]
  ]) {
    const leaf = makeMesh(`tea_mint_leaf_${li}`, leafGeo, matHerb);
    leaf.position.set(lx * S, L.liqY + 0.003 * S, lz * S);
    leaf.rotation.set(rx + (rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  // 5. Stylized Rising Steam Wisps (Marked allowFloat for intentional air suspension)
  for (const [si, sx, sz, hOff, rotY] of [
    [1, -0.022, 0.010, 0.0, 0.3],
    [2, 0.028, -0.016, 0.024, 2.4]
  ]) {
    const baseSteamY = L.cupBaseY + L.cupH + (0.025 + hOff) * S;
    const steamPts = [
      [sx * S, baseSteamY, sz * S],
      [(sx + 0.014) * S, baseSteamY + 0.042 * S, (sz - 0.008) * S],
      [(sx - 0.012) * S, baseSteamY + 0.088 * S, (sz + 0.010) * S],
      [(sx + 0.008) * S, baseSteamY + 0.132 * S, (sz - 0.004) * S]
    ];
    const steamGeo = makeTaperedTube(steamPts, [0.003 * S, 0.011 * S, 0.009 * S, 0.002 * S], 14, 8, {
      profile: 'ribbon', aspect: 0.45, normalHint: [Math.cos(rotY), 0, Math.sin(rotY)]
    });
    const steamMesh = makeMesh(`tea_steam_wisp_${si}`, steamGeo, matSteam, false);
    steamMesh.userData.allowFloat = true;
    animGroup.add(steamMesh);
    steamGeo.dispose();
  }

  // 6. Optional Saucer, Gilded Spoon, Artisan Biscuit & Sugar Cubes
  if (hasSaucerAndSpoon) {
    const rWell = L.rCupFoot + 0.012 * S;
    const saucerProfile = [
      [0, 0],
      [L.rCupFoot * 1.18, 0],
      [L.rCupFoot * 1.28, 0.010 * S],
      [L.rSaucer * 0.84, 0.020 * S],
      [L.rSaucer, L.saucerH],
      [L.rSaucer - 0.008 * S, L.saucerH + 0.004 * S],
      [L.rSaucer * 0.80, 0.028 * S],
      [rWell + 0.010 * S, 0.024 * S],
      [rWell, 0.016 * S],
      [0, 0.016 * S]
    ];
    const saucerGeo = makeLatheProfile(saucerProfile, 26);
    animGroup.add(markNamedPart(makeMesh('tea_saucer_body', saucerGeo, matPorcelain)));
    saucerGeo.dispose();

    const saucerGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rSaucer - 0.012 * S, L.saucerH + 0.0045 * S],
      [L.rSaucer + 0.0025 * S, L.saucerH + 0.0015 * S],
      [L.rSaucer + 0.001 * S, L.saucerH - 0.005 * S],
      [L.rSaucer - 0.010 * S, L.saucerH - 0.002 * S]
    ], 26));
    animGroup.add(makeMesh('tea_saucer_rim_gold', saucerGoldGeo, matGold));
    saucerGoldGeo.dispose();

    const wellGoldGeo = new THREE.TorusGeometry(rWell + 0.008 * S, 0.0032 * S, 6, 24);
    const wellGold = makeMesh('tea_saucer_well_gold', wellGoldGeo, matGold);
    wellGold.rotation.x = Math.PI * 0.5;
    wellGold.position.set(0, 0.026 * S, 0);
    animGroup.add(wellGold);
    wellGoldGeo.dispose();

    // Gilded Teaspoon resting along front-left saucer rim (-X, +Z)
    const spoonGroup = new THREE.Group();
    spoonGroup.name = 'tea_spoon_group';
    spoonGroup.position.set(-0.088 * S, 0.032 * S, 0.132 * S);
    spoonGroup.rotation.set(0.06, -0.62, -0.05);
    animGroup.add(spoonGroup);

    const spoonStemGeo = makeTaperedTube([
      [-0.082 * S, 0.006 * S, 0],
      [-0.020 * S, 0.002 * S, 0],
      [0.048 * S, 0.001 * S, 0]
    ], [0.007 * S, 0.005 * S, 0.006 * S], 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
    spoonGroup.add(markNamedPart(makeMesh('tea_spoon_handle', spoonStemGeo, matGold)));
    spoonStemGeo.dispose();

    const spoonBowlGeo = makeCurvedPatch(0.038 * S, 0.056 * S, 0.005 * S, -2.4, -1.6, { segX: 6, segY: 8, oval: 0.95 });
    const spoonBowl = makeMesh('tea_spoon_bowl', spoonBowlGeo, matGold);
    spoonBowl.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    spoonBowl.position.set(0.072 * S, 0.003 * S, 0);
    spoonGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const finial = makeMesh('tea_spoon_finial', finialGeo, matGold);
    finial.position.set(-0.088 * S, 0.007 * S, 0);
    finial.scale.set(1.2, 0.55, 0.9);
    spoonGroup.add(finial);
    finialGeo.dispose();

    // Artisan Jam-Filled Butter Biscuit & Chunky Sugar Cubes on rear-left saucer (-X, -Z)
    const biscuitGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.008 * S, 2, 2.3);
    const biscuit = markNamedPart(makeMesh('tea_biscuit_1', biscuitGeo, matBiscuit));
    biscuit.position.set(-0.128 * S, 0.036 * S, -0.078 * S);
    biscuit.rotation.set(0.08, 0.35 + (rand() - 0.5) * 0.12, -0.10);
    animGroup.add(biscuit);
    biscuitGeo.dispose();

    const jamGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const jamDot = makeMesh('tea_biscuit_jam', jamGeo, matJam);
    jamDot.position.set(-0.128 * S, 0.044 * S, -0.078 * S);
    jamDot.scale.set(1.0, 0.42, 1.0);
    animGroup.add(jamDot);
    jamGeo.dispose();

    const sugarGeo = makeRoundedBox(0.026 * S, 0.024 * S, 0.026 * S, 0.005 * S, 1, 2.6);
    for (const [qi, qx, qy, qz, qry] of [
      [1, -0.056, 0.038, -0.132, 0.28],
      [2, -0.024, 0.039, -0.146, -0.42]
    ]) {
      const cube = makeMesh(`tea_sugar_cube_${qi}`, sugarGeo, matSugar);
      cube.position.set(qx * S, qy * S, qz * S);
      cube.rotation.set(0.06, qry + (rand() - 0.5) * 0.08, 0.04);
      animGroup.add(cube);
    }
    sugarGeo.dispose();
  }

  // 7. Optional Draped Tea Bag String & Printed Hanging Tag (Full-Height evalCupOuterR Clearance)
  if (hasTeaBagTag) {
    const tagAz = -0.68;
    const c = Math.cos(tagAz);
    const s = Math.sin(tagAz);
    const maxRimR = L.rCupRim + 0.012 * S;
    const tagY = L.cupBaseY + L.cupH * 0.46;
    const tagR = Math.max(evalCupOuterR(tagY), L.rCupRim) + 0.016 * S;

    const strPts = [
      [c * (rLiq * 0.52), L.liqY - 0.006 * S, s * (rLiq * 0.52)],
      [c * (L.rCupRim - L.wallT * 0.5), L.cupBaseY + L.cupH + 0.010 * S, s * (L.rCupRim - L.wallT * 0.5)],
      [c * maxRimR, L.cupBaseY + L.cupH * 0.94, s * maxRimR],
      [c * tagR, L.cupBaseY + L.cupH * 0.72, s * tagR],
      [c * tagR, tagY + 0.018 * S, s * tagR]
    ];
    const strGeo = makeTaperedTube(strPts, 0.0032 * S, 14, 6);
    animGroup.add(markNamedPart(makeMesh('tea_bag_string', strGeo, matPaper)));
    strGeo.dispose();

    const tagGeo = makeRoundedBox(0.042 * S, 0.052 * S, 0.006 * S, 0.003 * S, 1, 2.6);
    const tagMesh = markNamedPart(makeMesh('tea_bag_tag', tagGeo, matPaper));
    tagMesh.position.set(c * tagR, tagY, s * tagR);
    tagMesh.rotation.y = Math.atan2(c, s);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 12);
    const eyelet = makeMesh('tea_tag_eyelet', eyeletGeo, matGold);
    eyelet.position.set(c * (tagR + 0.002 * S), tagY + 0.018 * S, s * (tagR + 0.002 * S));
    eyelet.rotation.y = Math.atan2(c, s);
    animGroup.add(eyelet);
    eyeletGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_tea_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.tag;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.herb;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.38, w * 0.18, h * 0.10, -0.4, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#4A3623';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('TEA', w * 0.5, h * 0.72, w - 28);
    }, { width: 128, height: 160, roughness: 0.82, metalness: 0.0 });

    mountSurfaceDecal('tea_tag_label', tagMesh, matTagDecal, [0.036 * S, 0.044 * S], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_tea_cup_main',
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