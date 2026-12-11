// Asset: porcelain_tea_set | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Carved wooden serving tray with woven runner, glowing tea-warmer stand, glazed porcelain teapot, 1-3 teacups & saucers, and optional wagashi pastry plate.

export const meta = {
  id: 'porcelain_tea_set',
  name: 'Porcelain Tea Set',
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
  affordances: ['collectible_pickup', 'culinary_service', 'customizable_colorway'],
  sceneTags: ['tea', 'porcelain', 'teapot', 'teacup', 'tray', 'food', 'culinary', 'ceramic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the porcelain tea tray for carrying or tabletop placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'qinghua_cobalt',
      options: ['qinghua_cobalt', 'celadon_jade', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasPastryPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.66,
      step: 0.02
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
      label: 'Qinghua Cobalt Service',
      values: { colorway: 'qinghua_cobalt', accentColor: '', cupCount: 2, hasPastryPlate: true, trayWidth: 0.56, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Celadon Service',
      values: { colorway: 'celadon_jade', accentColor: '', cupCount: 1, hasPastryPlate: false, trayWidth: 0.48, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Banquet',
      values: { colorway: 'imperial_gold', accentColor: '', cupCount: 3, hasPastryPlate: true, trayWidth: 0.66, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Candlelit Tea Warmer',
      values: { colorway: 'qinghua_cobalt', accentColor: '#FF9E2C', cupCount: 2, hasPastryPlate: true, trayWidth: 0.58, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimalist Trio Set',
      values: { colorway: 'celadon_jade', accentColor: '#56A846', cupCount: 3, hasPastryPlate: false, trayWidth: 0.60, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bamboo_matcha_whisk_kit',
    'lacquered_dim_sum_steamer',
    'glazed_mooncake_platter',
    'ceramic_tea_caddy_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['qinghua_cobalt', 'celadon_jade', 'imperial_gold'], 'qinghua_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupCount = clampInt(options.cupCount, 1, 3, 2);
  const hasPastryPlate = options.hasPastryPlate !== undefined ? Boolean(options.hasPastryPlate) : true;
  const trayWidth = clamp(options.trayWidth, 0.48, 0.66, 0.56);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupCount, hasPastryPlate, trayWidth, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    qinghua_cobalt: {
      porcelain: '#F6F5F0',
      trim: '#2653A8',
      wood: '#6E4726',
      cloth: '#E3D5B8',
      brass: '#D4A24C',
      tea: '#C97B24',
      pastry: '#E6BC7B',
      pastryTop: '#D96B78',
      glow: '#FF9E2C'
    },
    celadon_jade: {
      porcelain: '#CFE3D4',
      trim: '#4A7C64',
      wood: '#8C6239',
      cloth: '#DDD4C0',
      brass: '#C9A45C',
      tea: '#8FA83E',
      pastry: '#D8C39E',
      pastryTop: '#6B9954',
      glow: '#FFB84D'
    },
    imperial_gold: {
      porcelain: '#FFF6E5',
      trim: '#B8333F',
      wood: '#4E2A1E',
      cloth: '#8F2D36',
      brass: '#E6B84C',
      tea: '#B85A1E',
      pastry: '#F0C778',
      pastryTop: '#E6B84C',
      glow: '#FFAE33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.qinghua_cobalt;
  const glowHex = resolveHex(accentColor, pal.glow);

  const trayW = trayWidth * S;
  const trayD = trayW * 0.68;
  const trayH = 0.042 * S;
  const footH = 0.014 * S;
  const wallThick = 0.024 * S;
  const recessDepth = 0.022 * S;
  const innerW = trayW - 2 * wallThick;
  const innerD = trayD - 2 * wallThick;
  const cavityY = footH + trayH - recessDepth;
  const matH = 0.005 * S;
  const matTopY = cavityY + matH;

  const rWarmer = 0.060 * S;
  const warmerH = 0.032 * S;
  const rPot = 0.074 * S;
  const potH = 0.118 * S;
  const potBaseY = matTopY + warmerH - 0.004 * S;
  const potX = -innerW * 0.23;
  const potZ = -innerD * 0.08;

  const rSaucer = Math.min(0.048 * S, innerW * 0.095);
  const rCup = rSaucer * 0.68;
  const cupH = 0.048 * S;
  const rDish = Math.min(0.048 * S, innerD * 0.15);
  const dishX = innerW * 0.03;
  const dishZ = -innerD * 0.25;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, wallThick, recessDepth, innerW, innerD,
    cavityY, matH, matTopY, rWarmer, warmerH, rPot, potH, potBaseY, potX, potZ,
    rSaucer, rCup, cupH, rDish, dishX, dishZ, cupCount, hasPastryPlate
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCloth = makeMat('mat_tray_runner', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPorcelain = makeMat('mat_porcelain_body', 'primary_surface', {
    color: pal.porcelain, roughness: 0.16, metalness: 0.04,
    clearcoat: 0.85, clearcoatRoughness: 0.10, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_porcelain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.05,
    clearcoat: 0.70, clearcoatRoughness: 0.14
  });
  const matBrass = makeMat('mat_tea_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTea = makeMat('mat_tea_liquid', 'organic_skin', {
    color: pal.tea, roughness: 0.12, metalness: 0.08, aoMode: 'warm'
  });
  const matPastry = makeMat('mat_tea_pastry', 'organic_skin', {
    color: pal.pastry, roughness: 0.78, metalness: 0.0, aoMode: 'warm'
  });
  const matPastryTop = makeMat('mat_tea_pastry_top', 'organic_skin', {
    color: pal.pastryTop, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
  });
  const matWarmerGlow = makeMat('mat_tea_warmer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.qinghua_cobalt;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_runner) matByName.mat_tray_runner.color.set(p.cloth);
    if (matByName.mat_porcelain_body) matByName.mat_porcelain_body.color.set(p.porcelain);
    if (matByName.mat_porcelain_trim) matByName.mat_porcelain_trim.color.set(p.trim);
    if (matByName.mat_tea_brass) matByName.mat_tea_brass.color.set(p.brass);
    if (matByName.mat_tea_liquid) matByName.mat_tea_liquid.color.set(p.tea);
    if (matByName.mat_tea_pastry) matByName.mat_tea_pastry.color.set(p.pastry);
    if (matByName.mat_tea_pastry_top) matByName.mat_tea_pastry_top.color.set(p.pastryTop);
    if (matByName.mat_tea_warmer_glow) {
      matByName.mat_tea_warmer_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tea_warmer_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_tea_warmer_glow, gHex, 1.45);
    }
  });

  // 1. Serving Tray, Corner Clasps, Feet, Handles & Runner Mat
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tea_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.4));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.006 * S, 0.036 * S, 0.007 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), L.footH * 0.5 + 0.002 * S, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const clasp = makeMesh(`tray_clasp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
      clasp.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.008 * S));
      animGroup.add(clasp);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.62, -0.068 * S],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.footH + L.trayH * 0.78, -0.050 * S],
      [sx * (L.trayW * 0.5 + 0.030 * S), L.footH + L.trayH * 0.84, 0],
      [sx * (L.trayW * 0.5 + 0.026 * S), L.footH + L.trayH * 0.78, 0.050 * S],
      [sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.62, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 12, 8);
    animGroup.add(markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass)));
    handleGeo.dispose();
  }
  footGeo.dispose();
  claspGeo.dispose();

  const matGeo = makeRoundedBox(L.innerW * 0.94, L.matH, L.innerD * 0.90, 0.003 * S, 1, 2.2);
  const runnerMesh = markNamedPart(makeMesh('tray_runner_mat', matGeo, matCloth));
  runnerMesh.position.set(0, L.cavityY + L.matH * 0.5, 0);
  animGroup.add(runnerMesh);
  matGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IMPERIAL TEA', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('tray_front_plaque', trayMesh, matPlaqueDecal, [0.14 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matCrestDecal = makeCanvasDecal('mat_runner_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.porcelain;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.trim;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * w * 0.16, h * 0.5 + Math.sin(a) * h * 0.16, w * 0.10, h * 0.055, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });
  mountSurfaceDecal('tray_runner_medallion', runnerMesh, matCrestDecal, [0.072 * S, 0.072 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0.015 * S, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Ceramic Tea-Warmer Stand & Glowing Tea-Light Core
  const warmerGroup = makeGroup('tea_warmer_assembly');
  warmerGroup.position.set(L.potX, L.matTopY, L.potZ);
  animGroup.add(warmerGroup);

  const warmerBaseGeo = makeLatheProfile([
    [0, 0], [L.rWarmer * 0.96, 0], [L.rWarmer, 0.008 * S], [L.rWarmer * 0.84, 0.011 * S], [0, 0.011 * S]
  ], 18);
  warmerGroup.add(markNamedPart(makeMesh('warmer_base_ring', warmerBaseGeo, matPorcelain)));
  warmerBaseGeo.dispose();

  const warmerTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWarmer * 0.62, L.warmerH - 0.008 * S], [L.rWarmer * 0.96, L.warmerH - 0.008 * S],
    [L.rWarmer * 0.98, L.warmerH], [L.rWarmer * 0.62, L.warmerH], [L.rWarmer * 0.62, L.warmerH - 0.008 * S]
  ], 18));
  warmerGroup.add(makeMesh('warmer_top_ring', warmerTopGeo, matBrass));
  warmerTopGeo.dispose();

  const pillarGeo = makeRoundedBox(0.013 * S, L.warmerH - 0.006 * S, 0.013 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const pillar = makeMesh(`warmer_pillar_${i + 1}`, pillarGeo, matTrim);
    pillar.position.set(Math.cos(a) * L.rWarmer * 0.80, L.warmerH * 0.5, Math.sin(a) * L.rWarmer * 0.80);
    pillar.rotation.y = -a;
    warmerGroup.add(pillar);
  }
  pillarGeo.dispose();

  const candleCupGeo = makeLatheProfile([
    [0, 0.009 * S], [0.022 * S, 0.009 * S], [0.024 * S, 0.020 * S], [0.018 * S, 0.020 * S], [0, 0.018 * S]
  ], 12);
  warmerGroup.add(makeMesh('warmer_candle_cup', candleCupGeo, matBrass));
  candleCupGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0.016 * S], [0.011 * S, 0.021 * S], [0.007 * S, 0.028 * S], [0, 0.033 * S]
  ], 10);
  warmerGroup.add(markNamedPart(makeMesh('warmer_candle_glow', flameGeo, matWarmerGlow, false)));
  flameGeo.dispose();

  // 3. Glazed Porcelain Teapot (Belly, Bands, Swan Spout, Ear Handle & Domed Finial Lid)
  const potGroup = makeGroup('teapot_assembly');
  potGroup.position.set(L.potX, L.potBaseY, L.potZ);
  potGroup.rotation.y = -0.32;
  animGroup.add(potGroup);

  const potBodyGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.64, 0], [L.rPot * 0.72, 0.014 * S],
    [L.rPot * 0.96, L.potH * 0.34], [L.rPot, L.potH * 0.52],
    [L.rPot * 0.88, L.potH * 0.74], [L.rPot * 0.58, L.potH * 0.90],
    [L.rPot * 0.66, L.potH], [L.rPot * 0.48, L.potH],
    [L.rPot * 0.48, L.potH * 0.88], [0, L.potH * 0.88]
  ], 22);
  potGroup.add(markNamedPart(makeMesh('teapot_body', potBodyGeo, matPorcelain)));
  potBodyGeo.dispose();

  const potFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rPot * 0.60, 0], [L.rPot * 0.70, 0], [L.rPot * 0.72, 0.011 * S],
    [L.rPot * 0.60, 0.011 * S], [L.rPot * 0.60, 0]
  ], 18));
  potGroup.add(makeMesh('teapot_foot_ring', potFootGeo, matBrass));
  potFootGeo.dispose();

  const bellyBandGeo = makeLatheProfile([
    [L.rPot * 0.97, L.potH * 0.44], [L.rPot * 1.035, L.potH * 0.47],
    [L.rPot * 1.035, L.potH * 0.57], [L.rPot * 0.97, L.potH * 0.60]
  ], 22);
  potGroup.add(markNamedPart(makeMesh('teapot_belly_band', bellyBandGeo, matTrim)));
  bellyBandGeo.dispose();

  const shoulderBandGeo = makeLatheProfile([
    [L.rPot * 0.62, L.potH * 0.86], [L.rPot * 0.70, L.potH * 0.89],
    [L.rPot * 0.70, L.potH * 0.96], [L.rPot * 0.62, L.potH * 0.99]
  ], 20);
  potGroup.add(makeMesh('teapot_shoulder_band', shoulderBandGeo, matBrass));
  shoulderBandGeo.dispose();

  const spoutPts = [
    [L.rPot * 0.72, L.potH * 0.34, 0],
    [L.rPot * 1.12, L.potH * 0.44, 0],
    [L.rPot * 1.32, L.potH * 0.72, 0],
    [L.rPot * 1.54, L.potH * 0.96, 0]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.022 * S, 0.016 * S, 0.012 * S, 0.0095 * S], 14, 10);
  potGroup.add(markNamedPart(makeMesh('teapot_spout', spoutGeo, matPorcelain)));
  spoutGeo.dispose();

  const spoutTipGeo = makeLatheProfile([
    [0.008 * S, 0], [0.0125 * S, 0], [0.0125 * S, 0.009 * S], [0.008 * S, 0.009 * S], [0.008 * S, 0]
  ], 12);
  const spoutTip = makeMesh('teapot_spout_tip', spoutTipGeo, matBrass);
  spoutTip.position.set(L.rPot * 1.51, L.potH * 0.94, 0);
  spoutTip.rotation.z = -0.65;
  potGroup.add(spoutTip);
  spoutTipGeo.dispose();

  const handlePts = [
    [-L.rPot * 0.56, L.potH * 0.82, 0],
    [-L.rPot * 1.24, L.potH * 0.88, 0],
    [-L.rPot * 1.38, L.potH * 0.58, 0],
    [-L.rPot * 1.16, L.potH * 0.28, 0],
    [-L.rPot * 0.74, L.potH * 0.24, 0]
  ];
  const potHandleGeo = makeTaperedTube(handlePts, [0.011 * S, 0.010 * S, 0.0095 * S, 0.0095 * S, 0.011 * S], 16, 8);
  potGroup.add(markNamedPart(makeMesh('teapot_handle', potHandleGeo, matPorcelain)));
  potHandleGeo.dispose();

  const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const thumbRest = makeMesh('teapot_handle_accent', thumbRestGeo, matBrass);
  thumbRest.position.set(-L.rPot * 1.18, L.potH * 0.89, 0);
  potGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, L.potH * 0.90], [L.rPot * 0.44, L.potH * 0.90], [L.rPot * 0.56, L.potH * 1.00],
    [L.rPot * 0.48, L.potH * 1.12], [L.rPot * 0.24, L.potH * 1.20], [0, L.potH * 1.22]
  ], 18);
  potGroup.add(markNamedPart(makeMesh('teapot_lid', lidGeo, matPorcelain)));
  lidGeo.dispose();

  const lidBandGeo = makeLatheProfile([
    [L.rPot * 0.46, L.potH * 1.07], [L.rPot * 0.52, L.potH * 1.10],
    [L.rPot * 0.42, L.potH * 1.15], [L.rPot * 0.36, L.potH * 1.14]
  ], 18);
  potGroup.add(makeMesh('teapot_lid_band', lidBandGeo, matTrim));
  lidBandGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.potH * 1.19], [0.009 * S, L.potH * 1.21], [0.018 * S, L.potH * 1.29],
    [0.013 * S, L.potH * 1.37], [0, L.potH * 1.40]
  ], 14);
  potGroup.add(markNamedPart(makeMesh('teapot_lid_finial', finialGeo, matBrass)));
  finialGeo.dispose();

  // 4. Porcelain Teacups, Saucers & Steeped Tea (1..3 dynamic count)
  const cupCoordsMap = {
    1: [[L.innerW * 0.22, L.innerD * 0.08, 0.4]],
    2: [
      [L.innerW * 0.16, L.innerD * 0.20, 0.35],
      [L.innerW * 0.30, -L.innerD * 0.16, -0.55]
    ],
    3: [
      [L.innerW * 0.13, L.innerD * 0.22, 0.30],
      [L.innerW * 0.34, L.innerD * 0.10, -0.25],
      [L.innerW * 0.27, -L.innerD * 0.21, -0.75]
    ]
  };
  const cupCoords = cupCoordsMap[L.cupCount] || cupCoordsMap[2];

  const saucerGeo = makeLatheProfile([
    [0, 0], [L.rSaucer * 0.54, 0], [L.rSaucer * 0.94, 0.009 * S],
    [L.rSaucer, 0.013 * S], [L.rSaucer * 0.88, 0.013 * S],
    [L.rSaucer * 0.52, 0.005 * S], [0, 0.005 * S]
  ], 18);
  const cupBodyGeo = makeLatheProfile([
    [0, 0.005 * S], [L.rCup * 0.54, 0.005 * S], [L.rCup * 0.86, L.cupH * 0.42],
    [L.rCup, L.cupH], [L.rCup * 0.86, L.cupH],
    [L.rCup * 0.72, L.cupH * 0.44], [L.rCup * 0.44, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const cupRimGeo = makeLatheProfile([
    [L.rCup * 0.85, L.cupH - 0.003 * S], [L.rCup * 1.03, L.cupH - 0.003 * S],
    [L.rCup * 1.03, L.cupH + 0.002 * S], [L.rCup * 0.85, L.cupH + 0.002 * S], [L.rCup * 0.85, L.cupH - 0.003 * S]
  ], 18);
  const cupTeaGeo = makeLatheProfile([
    [0, L.cupH * 0.68], [L.rCup * 0.78, L.cupH * 0.68],
    [L.rCup * 0.82, L.cupH * 0.78], [0, L.cupH * 0.78]
  ], 16);
  const cupHandlePts = [
    [L.rCup * 0.84, L.cupH * 0.76, 0],
    [L.rCup * 1.34, L.cupH * 0.76, 0],
    [L.rCup * 1.38, L.cupH * 0.48, 0],
    [L.rCup * 1.16, L.cupH * 0.28, 0],
    [L.rCup * 0.68, L.cupH * 0.26, 0]
  ];
  const cupHandleGeo = makeTaperedTube(cupHandlePts, 0.0048 * S, 12, 6);

  for (let i = 0; i < cupCoords.length; i++) {
    const [cx, cz, cyaw] = cupCoords[i];
    const cGroup = makeGroup(`teacup_unit_${i + 1}`);
    cGroup.position.set(cx, L.matTopY, cz);
    cGroup.rotation.y = cyaw;
    animGroup.add(cGroup);

    cGroup.add(makeMesh(`saucer_${i + 1}`, saucerGeo, matPorcelain));
    cGroup.add(markNamedPart(makeMesh(`teacup_${i + 1}`, cupBodyGeo, matPorcelain)));
    cGroup.add(makeMesh(`teacup_rim_${i + 1}`, cupRimGeo, matBrass));
    cGroup.add(makeMesh(`teacup_handle_${i + 1}`, cupHandleGeo, matTrim));
    cGroup.add(makeMesh(`teacup_tea_${i + 1}`, cupTeaGeo, matTea));
  }
  saucerGeo.dispose();
  cupBodyGeo.dispose();
  cupRimGeo.dispose();
  cupTeaGeo.dispose();
  cupHandleGeo.dispose();

  // 5. Optional Wagashi Pastry Dish & Brass Tasting Spoon
  if (L.hasPastryPlate) {
    const dishGroup = makeGroup('pastry_plate_assembly');
    dishGroup.position.set(L.dishX, L.matTopY, L.dishZ);
    animGroup.add(dishGroup);

    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.62, 0], [L.rDish * 0.96, 0.008 * S],
      [L.rDish, 0.012 * S], [L.rDish * 0.88, 0.012 * S],
      [L.rDish * 0.56, 0.006 * S], [0, 0.006 * S]
    ], 18);
    dishGroup.add(markNamedPart(makeMesh('pastry_dish', dishGeo, matPorcelain)));
    dishGeo.dispose();

    const dishRimGeo = makeLatheProfile([
      [L.rDish * 0.88, 0.010 * S], [L.rDish * 1.02, 0.010 * S],
      [L.rDish * 1.02, 0.014 * S], [L.rDish * 0.88, 0.014 * S], [L.rDish * 0.88, 0.010 * S]
    ], 18);
    dishGroup.add(makeMesh('pastry_dish_rim', dishRimGeo, matTrim));
    dishRimGeo.dispose();

    const pastryGeo = makeSmoothBlob(0.017 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.2, scaleX: 1.08, scaleY: 0.68, scaleZ: 1.08, seed: 19
    });
    const topGeo = makeSmoothBlob(0.007 * S, {
      wSeg: 8, hSeg: 6, amp: 0.08, freq: 4.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 23
    });
    for (const [pi, px, pz] of [[1, -0.016 * S, 0.006 * S], [2, 0.015 * S, -0.008 * S]]) {
      const pastry = makeMesh(`tea_pastry_${pi}`, pastryGeo, matPastry);
      pastry.position.set(px, 0.015 * S, pz);
      pastry.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      dishGroup.add(pastry);

      const topper = makeMesh(`tea_pastry_topper_${pi}`, topGeo, matPastryTop);
      topper.position.set(px, 0.026 * S, pz);
      dishGroup.add(topper);
    }
    pastryGeo.dispose();
    topGeo.dispose();

    const spoonPts = [
      [-L.innerW * 0.34, L.matTopY + 0.005 * S, L.innerD * 0.34],
      [-L.innerW * 0.24, L.matTopY + 0.007 * S, L.innerD * 0.34],
      [-L.innerW * 0.14, L.matTopY + 0.006 * S, L.innerD * 0.34]
    ];
    const spoonStemGeo = makeTaperedTube(spoonPts, [0.0038 * S, 0.0032 * S, 0.0065 * S], 10, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('tea_tasting_spoon', spoonStemGeo, matBrass)));
    spoonStemGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.footH + L.trayH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_porcelain_tea_set',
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