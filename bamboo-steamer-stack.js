// Asset: bamboo_steamer_stack | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Multi-tier woven dim sum bamboo steamer with articulated lid states, steamed bao/dumplings, and ceramic dipping tray.

export const meta = {
  id: 'bamboo_steamer_stack',
  name: 'Bamboo Steamer Stack',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['food', 'dim_sum', 'bamboo', 'steamer', 'dumpling', 'bao', 'asian', 'culinary', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab point for holding or carrying the bamboo steamer stack',
    top_stack: 'Top crown of the lid or upper basket for stacking small culinary props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_cedar', 'imperial_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    lidState: {
      type: 'select',
      group: 'structure',
      default: 'tilted_open',
      options: ['closed', 'tilted_open', 'resting_side']
    },
    hasGarnish: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Dim Sum Stack',
      values: { colorway: 'natural_bamboo', accentColor: '', tierCount: 3, lidState: 'tilted_open', hasGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Closed Basket',
      values: { colorway: 'smoked_cedar', accentColor: '', tierCount: 1, lidState: 'closed', hasGarnish: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Imperial Banquet Tower',
      values: { colorway: 'imperial_lacquer', accentColor: '', tierCount: 4, lidState: 'tilted_open', hasGarnish: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Market Lantern Feast',
      values: { colorway: 'imperial_lacquer', accentColor: '#FF9E2C', tierCount: 3, lidState: 'resting_side', hasGarnish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Double Cedar Stack',
      values: { colorway: 'smoked_cedar', accentColor: '#C93B4B', tierCount: 2, lidState: 'resting_side', hasGarnish: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_teapot_set',
    'ramen_noodle_bowl',
    'lacquered_bento_box',
    'street_baozi_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeGroup,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_cedar', 'imperial_lacquer'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 1, 4, 3);
  const lidState = pick(options.lidState, ['closed', 'tilted_open', 'resting_side'], 'tilted_open');
  const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, lidState, hasGarnish, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'imperial_lacquer' ? 'epic' : 'rare'
  });

  const PALETTES = {
    natural_bamboo: {
      bamboo: '#D9AE6C',
      rattan: '#A8763E',
      tray: '#3B2820',
      lacquer: '#A93226',
      brass: '#D4A24C',
      porcelain: '#F4F7FA',
      sauce: '#8C2318',
      glow: '#FF9E2C'
    },
    smoked_cedar: {
      bamboo: '#A9794A',
      rattan: '#744D28',
      tray: '#2A2523',
      lacquer: '#8F3A2B',
      brass: '#C99848',
      porcelain: '#EFECE6',
      sauce: '#7A1E14',
      glow: '#FFB347'
    },
    imperial_lacquer: {
      bamboo: '#C99654',
      rattan: '#8A2824',
      tray: '#261717',
      lacquer: '#C93B4B',
      brass: '#E6B84C',
      porcelain: '#FAF6EE',
      sauce: '#A6221B',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBasket = 0.132 * S;
  const wallT = 0.012 * S;
  const rInner = rBasket - wallT;
  const tierH = 0.082 * S;
  const seatStep = 0.009 * S;
  const trayH = 0.022 * S;
  const trayTopY = trayH - 0.006 * S;
  const rTray = hasGarnish ? (rBasket + 0.088 * S) : (rBasket + 0.024 * S);
  const stackBaseY = trayTopY - 0.002 * S;
  const stackTopY = stackBaseY + tierCount * (tierH - seatStep) + seatStep;
  const rLid = rBasket + 0.007 * S;
  const lidRimH = 0.036 * S;
  const lidDomeH = 0.044 * S;
  const rDish = 0.038 * S;

  const L = strictLayout({
    S, tierCount, hasGarnish, rBasket, wallT, rInner, tierH, seatStep,
    trayH, trayTopY, rTray, stackBaseY, stackTopY, rLid, lidRimH, lidDomeH, rDish
  });

  const matBamboo = makeMat('mat_steamer_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRattan = makeMat('mat_steamer_rattan', 'wood_natural', {
    color: pal.rattan, roughness: 0.84, metalness: 0.02, microKind: 'woven_basket'
  });
  const matTray = makeMat('mat_steamer_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.28, metalness: 0.08
  });
  const matLacquer = makeMat('mat_steamer_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.22, metalness: 0.06
  });
  const matBrass = makeMat('mat_steamer_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPorcelain = makeMat('mat_steamer_porcelain', 'secondary_trim', {
    color: pal.porcelain, roughness: 0.14, metalness: 0.06
  });
  const matSauce = makeMat('mat_steamer_sauce', 'glass_clear', {
    color: pal.sauce, roughness: 0.10, metalness: 0.08
  });
  const matLeaf = makeMat('mat_steamer_leaf', 'cloth_accent', {
    color: '#3B8C5A', roughness: 0.54, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBao = makeMat('mat_steamer_bao', 'organic_skin', {
    color: '#FFF6E5', roughness: 0.62, metalness: 0.0, aoMode: 'warm'
  });
  const matDumpling = makeMat('mat_steamer_dumpling', 'organic_skin', {
    color: '#F6C88B', roughness: 0.26, metalness: 0.04, aoMode: 'warm'
  });
  const matRoe = makeMat('mat_steamer_roe', 'emissive_core', {
    color: '#FF6B35', roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matHearthGlow = makeMat('mat_steamer_hearth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matSteam = makeMat('mat_steamer_steam', 'cloth_accent', {
    color: '#FFFDF8', roughness: 0.36, metalness: 0.0,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steamer_bamboo) matByName.mat_steamer_bamboo.color.set(p.bamboo);
    if (matByName.mat_steamer_rattan) matByName.mat_steamer_rattan.color.set(p.rattan);
    if (matByName.mat_steamer_tray) matByName.mat_steamer_tray.color.set(p.tray);
    if (matByName.mat_steamer_lacquer) matByName.mat_steamer_lacquer.color.set(p.lacquer);
    if (matByName.mat_steamer_brass) matByName.mat_steamer_brass.color.set(p.brass);
    if (matByName.mat_steamer_porcelain) matByName.mat_steamer_porcelain.color.set(p.porcelain);
    if (matByName.mat_steamer_sauce) matByName.mat_steamer_sauce.color.set(p.sauce);
    if (matByName.mat_steamer_hearth_glow) {
      matByName.mat_steamer_hearth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_steamer_hearth_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_steamer_hearth_glow, gHex, 1.35);
    }
    if (matByName.mat_steamer_roe) {
      setDayEmissive(matByName.mat_steamer_roe, gHex, 0.04);
      setNightEmissive(matByName.mat_steamer_roe, gHex, 0.55);
    }
    if (matByName.mat_steamer_steam) {
      setDayEmissive(matByName.mat_steamer_steam, '#000000', 0.0);
      setNightEmissive(matByName.mat_steamer_steam, gHex, 0.42);
    }
  });

  // Base serving platter / trivet
  const trayGeo = makeLatheProfile([
    [0, 0],
    [L.rTray * 0.88, 0],
    [L.rTray * 0.96, L.trayH * 0.45],
    [L.rTray, L.trayH],
    [L.rTray - 0.012 * S, L.trayH + 0.004 * S],
    [L.rTray - 0.018 * S, L.trayTopY],
    [0, L.trayTopY]
  ], 24);
  const trayMesh = markNamedPart(makeMesh('steamer_serving_tray', trayGeo, matTray));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTray - 0.004 * S, L.trayH * 0.58],
    [L.rTray + 0.005 * S, L.trayH * 0.62],
    [L.rTray + 0.005 * S, L.trayH * 0.96],
    [L.rTray - 0.004 * S, L.trayH * 0.98]
  ], 24));
  animGroup.add(makeMesh('steamer_tray_brass_rim', trayRimGeo, matBrass));
  trayRimGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const stud = makeMesh(`steamer_hearth_stud_${i + 1}`, studGeo, matHearthGlow, false);
    stud.position.set(Math.cos(a) * (L.rTray + 0.003 * S), L.trayH * 0.78, Math.sin(a) * (L.rTray + 0.003 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Bamboo steamer tiers
  const tierWallGeo = makeLatheProfile([
    [L.rBasket - 0.007 * S, 0],
    [L.rBasket - 0.004 * S, L.seatStep * 0.95],
    [L.rBasket, L.seatStep],
    [L.rBasket, L.tierH - 0.004 * S],
    [L.rBasket - 0.003 * S, L.tierH],
    [L.rInner + 0.002 * S, L.tierH],
    [L.rInner, L.tierH - 0.005 * S],
    [L.rInner, L.seatStep + 0.006 * S],
    [L.rInner - 0.004 * S, L.seatStep],
    [L.rBasket - 0.007 * S, 0]
  ], 22);

  const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBasket - 0.001 * S, 0],
    [L.rBasket + 0.0055 * S, 0.002 * S],
    [L.rBasket + 0.0055 * S, 0.013 * S],
    [L.rBasket - 0.001 * S, 0.015 * S]
  ], 22));

  const stitchGeo = makeRoundedBox(0.009 * S, 0.017 * S, 0.008 * S, 0.0025 * S, 1, 2.5);
  let bottomTierMesh = null;

  for (let t = 0; t < tierCount; t++) {
    const tierY = L.stackBaseY + t * (L.tierH - L.seatStep);
    const tierGroup = makeGroup(`steamer_tier_${t + 1}`);
    tierGroup.position.set(0, tierY, 0);
    tierGroup.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(tierGroup);

    const wallMesh = markNamedPart(makeMesh(`steamer_tier_wall_${t + 1}`, tierWallGeo, matBamboo));
    tierGroup.add(wallMesh);
    if (t === 0) bottomTierMesh = wallMesh;

    const botHoop = makeMesh(`steamer_tier_hoop_bot_${t + 1}`, hoopGeo, matRattan);
    botHoop.position.y = L.seatStep + 0.006 * S;
    tierGroup.add(botHoop);

    const topHoop = makeMesh(`steamer_tier_hoop_top_${t + 1}`, hoopGeo, matRattan);
    topHoop.position.y = L.tierH - 0.020 * S;
    tierGroup.add(topHoop);

    for (let k = 0; k < 4; k++) {
      const ang = (k * 0.5 + 0.25) * Math.PI;
      const stitch = makeMesh(`steamer_tier_stitch_${t + 1}_${k + 1}`, stitchGeo, matRattan);
      stitch.position.set(Math.cos(ang) * (L.rBasket + 0.004 * S), L.tierH * 0.56, Math.sin(ang) * (L.rBasket + 0.004 * S));
      stitch.rotation.y = -ang + Math.PI * 0.5;
      tierGroup.add(stitch);
    }
  }
  tierWallGeo.dispose();
  hoopGeo.dispose();
  stitchGeo.dispose();

  // Culinary seal decal on front of bottom tier
  if (bottomTierMesh) {
    const matSealDecal = makeCanvasDecal('mat_steamer_seal_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#9E2A2B';
      ctx2d.fillRect(14, 10, w - 28, h - 20);
      ctx2d.strokeStyle = '#F5D69B';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(22, 18, w - 44, h - 36);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DIM SUM', w * 0.5, h * 0.52, w - 64);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });
    mountSurfaceDecal('steamer_front_seal', bottomTierMesh, matSealDecal, [0.068 * S, 0.034 * S], {
      face: '+z',
      offsetUV: [0, 0.006 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: bottomTierMesh.parent || animGroup
    });
  }

  // Top tier interior slats, banana leaf liner, and dim sum feast
  const topTierFloorY = L.stackTopY - L.tierH + L.seatStep + 0.018 * S;
  const slatGeo = makeRoundedBox(L.rInner * 1.82, 0.008 * S, 0.018 * S, 0.0025 * S, 1, 2.4);
  for (const [si, sz] of [[1, -0.056], [2, -0.019], [3, 0.019], [4, 0.056]]) {
    const slat = makeMesh(`steamer_bamboo_slat_${si}`, slatGeo, matBamboo);
    const spanScale = Math.sqrt(Math.max(0.25, 1 - Math.pow((sz * S) / L.rInner, 2)));
    slat.scale.set(spanScale * 0.94, 1, 1);
    slat.position.set(0, topTierFloorY, sz * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const leafGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.84, 0.002 * S],
    [L.rInner * 0.92, 0.010 * S],
    [L.rInner * 0.88, 0.014 * S],
    [0, 0.004 * S]
  ], 16);
  const leafMesh = markNamedPart(makeMesh('steamer_banana_leaf', leafGeo, matLeaf));
  leafMesh.position.y = topTierFloorY + 0.003 * S;
  animGroup.add(leafMesh);
  leafGeo.dispose();

  // 3 plump steamed baozi buns
  const baoGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.039 * S, 0.014 * S],
    [0.036 * S, 0.030 * S],
    [0.022 * S, 0.042 * S],
    [0.009 * S, 0.046 * S],
    [0.011 * S, 0.050 * S],
    [0, 0.048 * S]
  ], 14);
  const baoDotGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const baoPositions = [
    [1, -0.044 * S, 0.034 * S, 0.05],
    [2, 0.046 * S, 0.030 * S, -0.04],
    [3, -0.002 * S, -0.048 * S, 0.03]
  ];
  for (const [bi, bx, bz, tilt] of baoPositions) {
    const bao = markNamedPart(makeMesh(`steamer_bao_bun_${bi}`, baoGeo, matBao));
    bao.position.set(bx, topTierFloorY + 0.007 * S, bz);
    bao.rotation.set(tilt, rand() * Math.PI * 2, -tilt * 0.7);
    animGroup.add(bao);

    const dot = makeMesh(`steamer_bao_stamp_${bi}`, baoDotGeo, matLacquer);
    dot.position.set(bx, topTierFloorY + 0.053 * S, bz);
    animGroup.add(dot);
  }
  baoGeo.dispose();
  baoDotGeo.dispose();

  // 2 glossy shumai / har gow dumplings with roe garnish
  const dumpGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.025 * S, 0.018 * S],
    [0.020 * S, 0.034 * S],
    [0.023 * S, 0.040 * S],
    [0.016 * S, 0.042 * S],
    [0, 0.036 * S]
  ], 12);
  const roeGeo = makeSmoothBlob(0.0075 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleY: 0.75, seed: 11 });
  for (const [di, dx, dz] of [[1, 0.048 * S, -0.036 * S], [2, -0.050 * S, -0.034 * S]]) {
    const dump = makeMesh(`steamer_dumpling_${di}`, dumpGeo, matDumpling);
    dump.position.set(dx, topTierFloorY + 0.007 * S, dz);
    dump.rotation.y = di * 1.1;
    animGroup.add(dump);

    const roe = makeMesh(`steamer_dumpling_roe_${di}`, roeGeo, matRoe, false);
    roe.position.set(dx, topTierFloorY + 0.046 * S, dz);
    animGroup.add(roe);
  }
  dumpGeo.dispose();
  roeGeo.dispose();

  // Stylized rising steam curls when lid is open
  if (lidState !== 'closed') {
    const steamPts1 = [
      [0.010 * S, L.stackTopY + 0.005 * S, 0.015 * S],
      [0.026 * S, L.stackTopY + 0.036 * S, 0.022 * S],
      [0.006 * S, L.stackTopY + 0.070 * S, 0.010 * S],
      [0.018 * S, L.stackTopY + 0.102 * S, 0.016 * S]
    ];
    const steamGeo1 = makeTaperedTube(steamPts1, [0.005 * S, 0.011 * S, 0.008 * S, 0.002 * S], 12, 8);
    const steam1 = makeMesh('steamer_steam_wisp_1', steamGeo1, matSteam, false);
    steam1.userData.allowFloat = true;
    animGroup.add(steam1);
    steamGeo1.dispose();

    const steamPts2 = [
      [-0.028 * S, L.stackTopY + 0.002 * S, -0.012 * S],
      [-0.042 * S, L.stackTopY + 0.030 * S, -0.020 * S],
      [-0.022 * S, L.stackTopY + 0.062 * S, -0.008 * S],
      [-0.034 * S, L.stackTopY + 0.088 * S, -0.015 * S]
    ];
    const steamGeo2 = makeTaperedTube(steamPts2, [0.004 * S, 0.009 * S, 0.006 * S, 0.002 * S], 12, 8);
    const steam2 = makeMesh('steamer_steam_wisp_2', steamGeo2, matSteam, false);
    steam2.userData.allowFloat = true;
    animGroup.add(steam2);
    steamGeo2.dispose();
  }

  // Woven hollow dome bamboo lid
  const lidGroup = markNamedPart(makeGroup('steamer_lid_assembly'));
  const lidRimGeo = makeLatheProfile([
    [L.rLid - 0.012 * S, 0],
    [L.rLid, 0],
    [L.rLid, L.lidRimH],
    [L.rLid - 0.005 * S, L.lidRimH + 0.004 * S],
    [L.rLid - 0.013 * S, L.lidRimH],
    [L.rLid - 0.013 * S, 0.004 * S],
    [L.rLid - 0.012 * S, 0]
  ], 22);
  lidGroup.add(makeMesh('steamer_lid_rim', lidRimGeo, matBamboo));
  lidRimGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid - 0.001 * S, 0.006 * S],
    [L.rLid + 0.0055 * S, 0.008 * S],
    [L.rLid + 0.0055 * S, 0.022 * S],
    [L.rLid - 0.001 * S, 0.024 * S]
  ], 22));
  lidGroup.add(makeMesh('steamer_lid_band', lidBandGeo, matRattan));
  lidBandGeo.dispose();

  const lidDomeGeo = makeLatheProfile([
    [L.rLid - 0.012 * S, L.lidRimH - 0.004 * S],
    [L.rLid * 0.82, L.lidRimH + L.lidDomeH * 0.45],
    [L.rLid * 0.48, L.lidRimH + L.lidDomeH * 0.85],
    [0, L.lidRimH + L.lidDomeH],
    [0, L.lidRimH + L.lidDomeH - 0.010 * S],
    [L.rLid * 0.48, L.lidRimH + L.lidDomeH * 0.75 - 0.008 * S],
    [L.rLid - 0.014 * S, L.lidRimH - 0.008 * S]
  ], 22);
  lidGroup.add(markNamedPart(makeMesh('steamer_lid_dome', lidDomeGeo, matRattan)));
  lidDomeGeo.dispose();

  const handlePts = [
    [-0.044 * S, L.lidRimH + L.lidDomeH - 0.010 * S, 0],
    [-0.036 * S, L.lidRimH + L.lidDomeH + 0.022 * S, 0],
    [0, L.lidRimH + L.lidDomeH + 0.030 * S, 0],
    [0.036 * S, L.lidRimH + L.lidDomeH + 0.022 * S, 0],
    [0.044 * S, L.lidRimH + L.lidDomeH - 0.010 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.0085 * S, 0.0095 * S, 0.010 * S, 0.0095 * S, 0.0085 * S], 14, 8, { profile: 'strap', aspect: 1.3 });
  lidGroup.add(markNamedPart(makeMesh('steamer_lid_handle', handleGeo, matRattan)));
  handleGeo.dispose();

  const collarGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5);
  for (const [ci, cx] of [[1, -0.041 * S], [2, 0.041 * S]]) {
    const col = makeMesh(`steamer_lid_handle_collar_${ci}`, collarGeo, matBrass);
    col.position.set(cx, L.lidRimH + L.lidDomeH - 0.001 * S, 0);
    lidGroup.add(col);
  }
  collarGeo.dispose();

  // Position lid according to lidState (zero floating, zero floor lift)
  if (lidState === 'closed') {
    lidGroup.position.set(0, L.stackTopY - 0.006 * S, 0);
  } else if (lidState === 'tilted_open') {
    lidGroup.position.set(-0.048 * S, L.stackTopY + 0.034 * S, -0.056 * S);
    lidGroup.rotation.set(-0.56, 0.35, 0.36);
  } else {
    const restTilt = 1.08;
    const contactY = L.trayTopY + L.rLid * Math.sin(restTilt) + 0.004 * S;
    lidGroup.position.set(-L.rBasket - 0.042 * S, contactY, -0.015 * S);
    lidGroup.rotation.set(0.06, 0.24, restTilt);
  }
  animGroup.add(lidGroup);

  // Garnish: ceramic dipping sauce dish + chopsticks on rest
  if (hasGarnish) {
    const dishX = L.rBasket + L.rDish + 0.010 * S;
    const dishZ = 0.066 * S;
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.68, 0],
      [L.rDish, 0.016 * S],
      [L.rDish * 0.92, 0.019 * S],
      [L.rDish * 0.78, 0.007 * S],
      [0, 0.006 * S]
    ], 16);
    const dishMesh = markNamedPart(makeMesh('steamer_sauce_dish', dishGeo, matPorcelain));
    dishMesh.position.set(dishX, L.trayTopY - 0.001 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const sauceGeo = makeLatheProfile([
      [0, 0.006 * S],
      [L.rDish * 0.74, 0.006 * S],
      [L.rDish * 0.80, 0.013 * S],
      [0, 0.013 * S]
    ], 14);
    const sauceMesh = makeMesh('steamer_chili_sauce', sauceGeo, matSauce);
    sauceMesh.position.set(dishX, L.trayTopY - 0.001 * S, dishZ);
    animGroup.add(sauceMesh);
    sauceGeo.dispose();

    // Ceramic chopstick rest + pair of lacquered chopsticks
    const restX = -0.025 * S;
    const restZ = L.rBasket + 0.036 * S;
    const restGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5);
    const restMesh = makeMesh('steamer_chopstick_rest', restGeo, matPorcelain);
    restMesh.position.set(restX, L.trayTopY + 0.006 * S, restZ);
    restMesh.rotation.y = 0.16;
    animGroup.add(restMesh);
    restGeo.dispose();

    const stickLen = 0.21 * S;
    const stickGeo = makeLatheProfile([
      [0, 0],
      [0.0022 * S, 0.002 * S],
      [0.0042 * S, stickLen - 0.018 * S],
      [0.0042 * S, stickLen],
      [0, stickLen]
    ], 8);
    const ferruleGeo = makeLatheProfile([
      [0, stickLen - 0.018 * S],
      [0.0046 * S, stickLen - 0.018 * S],
      [0.0046 * S, stickLen + 0.001 * S],
      [0, stickLen + 0.001 * S]
    ], 8);

    for (const [si, zOff, yawOff] of [[1, -0.006 * S, 0.02], [2, 0.007 * S, -0.03]]) {
      const stickGroup = makeGroup(`steamer_chopstick_${si}`);
      stickGroup.position.set(restX - 0.10 * S, L.trayTopY + 0.015 * S, restZ + zOff);
      stickGroup.rotation.set(0, 0.14 + yawOff, -Math.PI * 0.5);
      stickGroup.add(makeMesh(`steamer_chopstick_body_${si}`, stickGeo, matLacquer));
      stickGroup.add(makeMesh(`steamer_chopstick_tip_${si}`, ferruleGeo, matBrass));
      animGroup.add(stickGroup);
    }
    stickGeo.dispose();
    ferruleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.stackBaseY + (L.stackTopY - L.stackBaseY) * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.stackTopY + (lidState === 'closed' ? (L.lidRimH + L.lidDomeH) : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_steamer_stack',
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