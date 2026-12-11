// Asset: ceramic_vase_cluster | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted ceramic vase cluster on a recessed wooden plinth tray with optional botanicals and votive candle.

export const meta = {
  id: 'ceramic_vase_cluster',
  name: 'Ceramic Vase Cluster',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'decorative_cluster', 'customizable_colorway'],
  sceneTags: ['interior', 'ceramic', 'vase', 'pottery', 'decor', 'botanical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tall amphora vase mouth anchor for custom floral arrangements or stems',
    tabletop_center: 'Tray center accent anchor for small candles, coasters, or trinkets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_terracotta',
      options: ['celadon_terracotta', 'cobalt_porcelain', 'nordic_stoneware']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clusterSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    vaseCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBotanicals: {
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
      label: 'Celadon Trio & Pampas',
      values: { colorway: 'celadon_terracotta', accentColor: '', clusterSpread: 1.0, vaseCount: 3, hasBotanicals: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Stoneware Pair',
      values: { colorway: 'nordic_stoneware', accentColor: '', clusterSpread: 0.80, vaseCount: 2, hasBotanicals: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt Quartet',
      values: { colorway: 'cobalt_porcelain', accentColor: '', clusterSpread: 1.25, vaseCount: 4, hasBotanicals: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Evening Centerpiece',
      values: { colorway: 'celadon_terracotta', accentColor: '#FF9E2C', clusterSpread: 1.05, vaseCount: 3, hasBotanicals: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Porcelain Gallery Set',
      values: { colorway: 'cobalt_porcelain', accentColor: '#00E5FF', clusterSpread: 1.15, vaseCount: 4, hasBotanicals: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'artisan_walnut_sideboard',
    'woven_rattan_pouf',
    'brass_table_lamp',
    'framed_botanical_print'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_terracotta', 'cobalt_porcelain', 'nordic_stoneware'], 'celadon_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clusterSpread = clamp(options.clusterSpread, 0.80, 1.25, 1.0);
  const vaseCount = clampInt(options.vaseCount, 2, 4, 3);
  const hasBotanicals = options.hasBotanicals !== undefined ? Boolean(options.hasBotanicals) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clusterSpread, vaseCount, hasBotanicals, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    celadon_terracotta: {
      wood: '#7E5130',
      glazePrimary: '#8FB5A3',
      glazeSecondary: '#C87654',
      glazeTertiary: '#E7DCC8',
      clay: '#B89B7C',
      brass: '#D4A24C',
      foliage: '#BFA782',
      foliageTip: '#E8DCC4',
      wax: '#FFF6E5',
      flame: '#FF9E2C',
      decalInk: '#3E5E52'
    },
    cobalt_porcelain: {
      wood: '#5E3B24',
      glazePrimary: '#EEF3F7',
      glazeSecondary: '#2B5496',
      glazeTertiary: '#9AB5D6',
      clay: '#9E968E',
      brass: '#E0B458',
      foliage: '#6C8B6E',
      foliageTip: '#A4BE9C',
      wax: '#FAF5EB',
      flame: '#FFB347',
      decalInk: '#21427A'
    },
    nordic_stoneware: {
      wood: '#C7A67B',
      glazePrimary: '#DED6C8',
      glazeSecondary: '#6F7B78',
      glazeTertiary: '#A68E78',
      clay: '#8F8478',
      brass: '#C59A4B',
      foliage: '#9B896D',
      foliageTip: '#D8CBB4',
      wax: '#FFF8EC',
      flame: '#FFA43B',
      decalInk: '#4F5956'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_terracotta;
  const flameHex = resolveHex(accentColor, pal.flame);

  const trayFootH = 0.018 * S;
  const trayH = 0.042 * S;
  const trayRecess = 0.016 * S;
  const trayW = 0.62 * clusterSpread * S;
  const trayD = 0.42 * clusterSpread * S;
  const deckY = trayFootH + trayH - trayRecess;
  const L = strictLayout({
    S,
    spread: clusterSpread,
    vaseCount,
    trayFootH,
    trayH,
    trayRecess,
    trayBorder: 0.024 * S,
    trayW,
    trayD,
    deckY,
    rTall: 0.076 * S,
    hTall: 0.36 * S,
    xTall: -0.100 * clusterSpread * S,
    zTall: -0.052 * clusterSpread * S,
    rSquat: 0.070 * S,
    hSquat: 0.205 * S,
    xSquat: 0.125 * clusterSpread * S,
    zSquat: 0.050 * clusterSpread * S,
    rBud: 0.042 * S,
    hBud: 0.245 * S,
    xBud: 0.070 * clusterSpread * S,
    zBud: -0.115 * clusterSpread * S,
    rPitcher: 0.048 * S,
    hPitcher: 0.175 * S,
    xPitcher: -0.192 * clusterSpread * S,
    zPitcher: 0.102 * clusterSpread * S,
    rVotive: 0.028 * S,
    hVotive: 0.054 * S,
    xVotive: -0.020 * clusterSpread * S,
    zVotive: 0.110 * clusterSpread * S
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matGlazePri = makeMat('mat_ceramic_glaze_primary', 'primary_surface', {
    color: pal.glazePrimary, roughness: 0.22, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.16, aoMode: 'warm'
  });
  const matGlazeSec = makeMat('mat_ceramic_glaze_secondary', 'secondary_trim', {
    color: pal.glazeSecondary, roughness: 0.46, metalness: 0.03,
    clearcoat: 0.20, clearcoatRoughness: 0.34, aoMode: 'warm'
  });
  const matGlazeTer = makeMat('mat_ceramic_glaze_tertiary', 'primary_surface', {
    color: pal.glazeTertiary, roughness: 0.34, metalness: 0.03,
    clearcoat: 0.32, clearcoatRoughness: 0.24, aoMode: 'warm'
  });
  const matClay = makeMat('mat_stoneware_clay', 'stone_mineral', {
    color: pal.clay, roughness: 0.88, metalness: 0.02, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoliage = makeMat('mat_botanical_stem', 'cloth_accent', {
    color: pal.foliage, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matPlume = makeMat('mat_botanical_plume', 'cloth_accent', {
    color: pal.foliageTip, roughness: 0.88, metalness: 0.0
  });
  const matWax = makeMat('mat_votive_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.62, metalness: 0.0
  });
  const matFlame = makeMat('mat_votive_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.20,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_terracotta;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_ceramic_glaze_primary) matByName.mat_ceramic_glaze_primary.color.set(p.glazePrimary);
    if (matByName.mat_ceramic_glaze_secondary) matByName.mat_ceramic_glaze_secondary.color.set(p.glazeSecondary);
    if (matByName.mat_ceramic_glaze_tertiary) matByName.mat_ceramic_glaze_tertiary.color.set(p.glazeTertiary);
    if (matByName.mat_stoneware_clay) matByName.mat_stoneware_clay.color.set(p.clay);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_botanical_stem) matByName.mat_botanical_stem.color.set(p.foliage);
    if (matByName.mat_botanical_plume) matByName.mat_botanical_plume.color.set(p.foliageTip);
    if (matByName.mat_votive_wax) matByName.mat_votive_wax.color.set(p.wax);
    if (matByName.mat_votive_flame) {
      matByName.mat_votive_flame.color.set(fHex);
      setDayEmissive(matByName.mat_votive_flame, fHex, 0.20);
      setNightEmissive(matByName.mat_votive_flame, fHex, 1.55);
    }
  });

  const latheSeg = lodSeg(20, 12);
  const minorSeg = lodSeg(14, 10);

  // 1. Artisan Wooden Tray Plinth (Primary Anchor + 4 Turned Feet + Brass Handles + Front/Back Inlays)
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('tray_plinth_base', trayGeo, matWood));
  trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.006 * S], [0.018 * S, L.trayFootH + 0.006 * S], [0, L.trayFootH + 0.006 * S]
  ], minorSeg);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.trayW * 0.5 - 0.055 * S), 0, sz * (L.trayD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH * 0.54, -0.055 * S],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.58, -0.044 * S],
      [sx * (L.trayW * 0.5 + 0.028 * S), L.trayFootH + L.trayH * 0.60, 0],
      [sx * (L.trayW * 0.5 + 0.022 * S), L.trayFootH + L.trayH * 0.58, 0.044 * S],
      [sx * (L.trayW * 0.5 - 0.012 * S), L.trayFootH + L.trayH * 0.54, 0.055 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0065 * S, 12, 8);
    const handle = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.52, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.6));
  for (const [sideTag, sz] of [['front', 1], ['back', -1]]) {
    const inlay = makeMesh(`tray_brass_inlay_${sideTag}`, inlayGeo, matBrass);
    inlay.position.set(0, L.trayFootH + L.trayH * 0.52, sz * (L.trayD * 0.5 + 0.002 * S));
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  // 2. Hero Vessel 1: Tall Ceramic Amphora Vase (Hollow Mouth, Foot Ring, Brass Collar, Twin Ears, Glaze Medallion)
  const tallY0 = L.deckY - 0.002 * S;
  const tallProfile = [
    [0, 0],
    [L.rTall * 0.56, 0],
    [L.rTall * 0.62, 0.018 * S],
    [L.rTall * 0.94, L.hTall * 0.30],
    [L.rTall, L.hTall * 0.48],
    [L.rTall * 0.86, L.hTall * 0.66],
    [L.rTall * 0.42, L.hTall * 0.80],
    [L.rTall * 0.36, L.hTall * 0.90],
    [L.rTall * 0.48, L.hTall * 0.975],
    [L.rTall * 0.46, L.hTall],
    [L.rTall * 0.35, L.hTall],
    [L.rTall * 0.28, L.hTall * 0.90],
    [L.rTall * 0.25, L.hTall * 0.72],
    [0, L.hTall * 0.72]
  ];
  const tallGeo = makeLatheProfile(tallProfile, latheSeg);
  const tallVase = markNamedPart(makeMesh('vase_tall_amphora', tallGeo, matGlazePri));
  tallVase.position.set(L.xTall, tallY0, L.zTall);
  animGroup.add(tallVase);
  tallGeo.dispose();

  const tallFootGeo = makeLatheProfile([
    [0, 0], [L.rTall * 0.60, 0], [L.rTall * 0.64, 0.016 * S], [L.rTall * 0.58, 0.022 * S], [0, 0.022 * S]
  ], latheSeg);
  const tallFoot = makeMesh('vase_tall_foot_ring', tallFootGeo, matClay);
  tallFoot.position.set(L.xTall, tallY0, L.zTall);
  animGroup.add(tallFoot);
  tallFootGeo.dispose();

  const tallCollarGeo = makeLatheProfile([
    [L.rTall * 0.36, L.hTall * 0.82],
    [L.rTall * 0.45, L.hTall * 0.835],
    [L.rTall * 0.45, L.hTall * 0.875],
    [L.rTall * 0.36, L.hTall * 0.89]
  ], minorSeg);
  const tallCollar = makeMesh('vase_tall_brass_collar', tallCollarGeo, matBrass);
  tallCollar.position.set(L.xTall, tallY0, L.zTall);
  animGroup.add(tallCollar);
  tallCollarGeo.dispose();

  for (const sx of [-1, 1]) {
    const earPts = [
      [L.xTall + sx * L.rTall * 0.34, tallY0 + L.hTall * 0.84, L.zTall],
      [L.xTall + sx * (L.rTall * 0.88 + 0.014 * S), tallY0 + L.hTall * 0.82, L.zTall],
      [L.xTall + sx * (L.rTall * 0.96 + 0.018 * S), tallY0 + L.hTall * 0.70, L.zTall],
      [L.xTall + sx * L.rTall * 0.78, tallY0 + L.hTall * 0.58, L.zTall]
    ];
    const earGeo = makeTaperedTube(earPts, [0.009 * S, 0.011 * S, 0.010 * S, 0.008 * S], 12, 8);
    const ear = makeMesh(`vase_tall_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matGlazePri);
    animGroup.add(ear);
    earGeo.dispose();
  }

  const matMedallion = makeCanvasDecal('mat_vase_glaze_medallion', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.decalInk;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * r * 0.36, cy + Math.sin(a) * r * 0.36, r * 0.22, r * 0.10, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.12 });

  mountSurfaceDecal('vase_tall_glaze_medallion', tallVase, matMedallion, [L.rTall * 0.92, L.rTall * 0.92], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Hero Vessel 2: Squat Terracotta / Cobalt Moon Jar (Hollow Mouth, Foot Ring, Cord Belt, Brass Rim)
  const squatProfile = [
    [0, 0],
    [L.rSquat * 0.54, 0],
    [L.rSquat * 0.64, 0.018 * S],
    [L.rSquat * 0.98, L.hSquat * 0.38],
    [L.rSquat, L.hSquat * 0.54],
    [L.rSquat * 0.84, L.hSquat * 0.78],
    [L.rSquat * 0.52, L.hSquat * 0.90],
    [L.rSquat * 0.56, L.hSquat * 0.98],
    [L.rSquat * 0.50, L.hSquat],
    [L.rSquat * 0.42, L.hSquat * 0.98],
    [L.rSquat * 0.38, L.hSquat * 0.86],
    [L.rSquat * 0.36, L.hSquat * 0.62],
    [0, L.hSquat * 0.62]
  ];
  const squatGeo = makeLatheProfile(squatProfile, latheSeg);
  const squatVase = markNamedPart(makeMesh('vase_squat_moonjar', squatGeo, matGlazeSec));
  squatVase.position.set(L.xSquat, tallY0, L.zSquat);
  animGroup.add(squatVase);
  squatGeo.dispose();

  const squatFootGeo = makeLatheProfile([
    [0, 0], [L.rSquat * 0.58, 0], [L.rSquat * 0.64, 0.015 * S], [L.rSquat * 0.56, 0.020 * S], [0, 0.020 * S]
  ], latheSeg);
  const squatFoot = makeMesh('vase_squat_foot_ring', squatFootGeo, matClay);
  squatFoot.position.set(L.xSquat, tallY0, L.zSquat);
  animGroup.add(squatFoot);
  squatFootGeo.dispose();

  const squatRimGeo = makeLatheProfile([
    [L.rSquat * 0.46, L.hSquat * 0.96],
    [L.rSquat * 0.58, L.hSquat * 0.975],
    [L.rSquat * 0.56, L.hSquat * 1.005],
    [L.rSquat * 0.44, L.hSquat * 0.99]
  ], minorSeg);
  const squatRim = makeMesh('vase_squat_rim_trim', squatRimGeo, matBrass);
  squatRim.position.set(L.xSquat, tallY0, L.zSquat);
  animGroup.add(squatRim);
  squatRimGeo.dispose();

  const cordPts = [];
  const cordSteps = 18;
  for (let i = 0; i < cordSteps; i++) {
    const a = (i / cordSteps) * Math.PI * 2;
    cordPts.push([
      L.xSquat + Math.cos(a) * (L.rSquat + 0.002 * S),
      tallY0 + L.hSquat * 0.52,
      L.zSquat + Math.sin(a) * (L.rSquat + 0.002 * S)
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, cordSteps, 6, { closed: true });
  const squatBand = makeMesh('vase_squat_waist_cord', cordGeo, matClay);
  animGroup.add(squatBand);
  cordGeo.dispose();

  // 4. Vessel 3 (Conditional): Slender Gourd Bud Vase (vaseCount >= 3)
  if (L.vaseCount >= 3) {
    const budProfile = [
      [0, 0],
      [L.rBud * 0.62, 0],
      [L.rBud * 0.98, L.hBud * 0.24],
      [L.rBud * 0.82, L.hBud * 0.48],
      [L.rBud * 0.66, L.hBud * 0.62],
      [L.rBud * 0.34, L.hBud * 0.80],
      [L.rBud * 0.38, L.hBud * 0.96],
      [L.rBud * 0.34, L.hBud],
      [L.rBud * 0.24, L.hBud],
      [L.rBud * 0.20, L.hBud * 0.72],
      [0, L.hBud * 0.72]
    ];
    const budGeo = makeLatheProfile(budProfile, minorSeg);
    const budVase = markNamedPart(makeMesh('vase_slender_bud', budGeo, matGlazeTer));
    budVase.position.set(L.xBud, tallY0, L.zBud);
    animGroup.add(budVase);
    budGeo.dispose();

    const budFootGeo = makeLatheProfile([
      [0, 0], [L.rBud * 0.66, 0], [L.rBud * 0.72, 0.014 * S], [L.rBud * 0.62, 0.018 * S], [0, 0.018 * S]
    ], minorSeg);
    const budFoot = makeMesh('vase_bud_foot_ring', budFootGeo, matClay);
    budFoot.position.set(L.xBud, tallY0, L.zBud);
    animGroup.add(budFoot);
    budFootGeo.dispose();

    const budCollarGeo = makeLatheProfile([
      [L.rBud * 0.34, L.hBud * 0.78],
      [L.rBud * 0.42, L.hBud * 0.795],
      [L.rBud * 0.42, L.hBud * 0.835],
      [L.rBud * 0.34, L.hBud * 0.85]
    ], minorSeg);
    const budCollar = makeMesh('vase_bud_brass_collar', budCollarGeo, matBrass);
    budCollar.position.set(L.xBud, tallY0, L.zBud);
    animGroup.add(budCollar);
    budCollarGeo.dispose();
  }

  // 5. Vessel 4 (Conditional): Ceramic Pouring Pitcher (vaseCount >= 4)
  if (L.vaseCount >= 4) {
    const pitcherProfile = [
      [0, 0],
      [L.rPitcher * 0.68, 0],
      [L.rPitcher, L.hPitcher * 0.34],
      [L.rPitcher * 0.90, L.hPitcher * 0.66],
      [L.rPitcher * 0.62, L.hPitcher * 0.86],
      [L.rPitcher * 0.68, L.hPitcher * 0.98],
      [L.rPitcher * 0.60, L.hPitcher],
      [L.rPitcher * 0.50, L.hPitcher * 0.96],
      [L.rPitcher * 0.44, L.hPitcher * 0.70],
      [0, L.hPitcher * 0.70]
    ];
    const pitcherGeo = makeLatheProfile(pitcherProfile, minorSeg);
    const pitcher = markNamedPart(makeMesh('vase_ceramic_pitcher', pitcherGeo, matGlazeSec));
    pitcher.position.set(L.xPitcher, tallY0, L.zPitcher);
    animGroup.add(pitcher);
    pitcherGeo.dispose();

    const pitcherFootGeo = makeLatheProfile([
      [0, 0], [L.rPitcher * 0.72, 0], [L.rPitcher * 0.76, 0.013 * S], [L.rPitcher * 0.68, 0.017 * S], [0, 0.017 * S]
    ], minorSeg);
    const pitcherFoot = makeMesh('vase_pitcher_foot_ring', pitcherFootGeo, matClay);
    pitcherFoot.position.set(L.xPitcher, tallY0, L.zPitcher);
    animGroup.add(pitcherFoot);
    pitcherFootGeo.dispose();

    const pHandlePts = [
      [L.xPitcher + L.rPitcher * 0.54, tallY0 + L.hPitcher * 0.88, L.zPitcher],
      [L.xPitcher + L.rPitcher * 1.18, tallY0 + L.hPitcher * 0.84, L.zPitcher],
      [L.xPitcher + L.rPitcher * 1.24, tallY0 + L.hPitcher * 0.54, L.zPitcher],
      [L.xPitcher + L.rPitcher * 0.86, tallY0 + L.hPitcher * 0.34, L.zPitcher]
    ];
    const pHandleGeo = makeTaperedTube(pHandlePts, 0.007 * S, 12, 7);
    const pHandle = makeMesh('vase_pitcher_handle', pHandleGeo, matGlazeSec);
    animGroup.add(pHandle);
    pHandleGeo.dispose();

    const pSpoutPts = [
      [L.xPitcher - L.rPitcher * 0.52, tallY0 + L.hPitcher * 0.90, L.zPitcher],
      [L.xPitcher - L.rPitcher * 0.88, tallY0 + L.hPitcher * 0.98, L.zPitcher],
      [L.xPitcher - L.rPitcher * 1.04, tallY0 + L.hPitcher * 1.01, L.zPitcher]
    ];
    const pSpoutGeo = makeTaperedTube(pSpoutPts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6);
    const pSpout = makeMesh('vase_pitcher_spout', pSpoutGeo, matGlazeSec);
    animGroup.add(pSpout);
    pSpoutGeo.dispose();
  }

  // 6. Votive Tea-Light Cup (Always Present for Night Mode Accent Glow <= 10%)
  const votiveProfile = [
    [0, 0],
    [L.rVotive * 0.82, 0],
    [L.rVotive, L.hVotive * 0.45],
    [L.rVotive * 0.96, L.hVotive],
    [L.rVotive * 0.82, L.hVotive],
    [L.rVotive * 0.78, L.hVotive * 0.58],
    [0, L.hVotive * 0.58]
  ];
  const votiveGeo = makeLatheProfile(votiveProfile, minorSeg);
  const votiveCup = markNamedPart(makeMesh('votive_candle_cup', votiveGeo, matGlazeTer));
  votiveCup.position.set(L.xVotive, tallY0, L.zVotive);
  animGroup.add(votiveCup);
  votiveGeo.dispose();

  const votiveRimGeo = makeLatheProfile([
    [L.rVotive * 0.82, L.hVotive * 0.92],
    [L.rVotive * 1.02, L.hVotive * 0.95],
    [L.rVotive * 1.00, L.hVotive * 1.02],
    [L.rVotive * 0.80, L.hVotive * 1.00]
  ], minorSeg);
  const votiveRim = makeMesh('votive_brass_rim', votiveRimGeo, matBrass);
  votiveRim.position.set(L.xVotive, tallY0, L.zVotive);
  animGroup.add(votiveRim);
  votiveRimGeo.dispose();

  const waxGeo = makeLatheProfile([
    [0, L.hVotive * 0.55], [L.rVotive * 0.78, L.hVotive * 0.55], [L.rVotive * 0.78, L.hVotive * 0.76], [0, L.hVotive * 0.76]
  ], minorSeg);
  const waxMesh = makeMesh('votive_wax_pool', waxGeo, matWax);
  waxMesh.position.set(L.xVotive, tallY0, L.zVotive);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0], [0.008 * S, 0.007 * S], [0.006 * S, 0.017 * S], [0, 0.028 * S]
  ], 10);
  const flameMesh = markNamedPart(makeMesh('votive_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(L.xVotive, tallY0 + L.hVotive * 0.74, L.zVotive);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // 7. Optional Dried Botanical Arrangement & Tray River Pebbles
  if (hasBotanicals) {
    const stemSpecs = [
      { id: 1, dx: -0.055, dz: -0.025, h: 0.22, plumeScale: 1.0 },
      { id: 2, dx: 0.048, dz: -0.032, h: 0.19, plumeScale: 0.88 },
      { id: 3, dx: 0.012, dz: 0.042, h: 0.16, plumeScale: 0.80 }
    ];
    for (const st of stemSpecs) {
      const yBase = tallY0 + L.hTall * 0.78;
      const yTop = tallY0 + L.hTall + st.h * S;
      const tipX = L.xTall + st.dx * S;
      const tipZ = L.zTall + st.dz * S;
      const stemPts = [
        [L.xTall, yBase, L.zTall],
        [L.xTall + st.dx * 0.25 * S, tallY0 + L.hTall + st.h * 0.28 * S, L.zTall + st.dz * 0.25 * S],
        [L.xTall + st.dx * 0.72 * S, tallY0 + L.hTall + st.h * 0.68 * S, L.zTall + st.dz * 0.72 * S],
        [tipX, yTop, tipZ]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.0045 * S, 0.0038 * S, 0.0030 * S, 0.0022 * S], 10, 6);
      const stemMesh = makeMesh(`botanical_stem_${st.id}`, stemGeo, matFoliage);
      animGroup.add(stemMesh);
      stemGeo.dispose();

      const plumeGeo = makeSmoothBlob(0.026 * st.plumeScale * S, {
        wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 0.72, scaleY: 1.85, scaleZ: 0.72, seed: 10 + st.id * 7
      });
      const plume = markNamedPart(makeMesh(`botanical_plume_${st.id}`, plumeGeo, matPlume));
      plume.position.set(tipX, yTop - 0.012 * S, tipZ);
      plume.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI, (rand() - 0.5) * 0.16);
      animGroup.add(plume);
      plumeGeo.dispose();
    }

    const sprigBaseX = L.vaseCount >= 3 ? L.xBud : L.xSquat;
    const sprigBaseZ = L.vaseCount >= 3 ? L.zBud : L.zSquat;
    const sprigMouthY = tallY0 + (L.vaseCount >= 3 ? L.hBud : L.hSquat);
    const sprigPts = [
      [sprigBaseX, sprigMouthY - 0.045 * S, sprigBaseZ],
      [sprigBaseX + 0.018 * S, sprigMouthY + 0.055 * S, sprigBaseZ - 0.010 * S],
      [sprigBaseX + 0.042 * S, sprigMouthY + 0.125 * S, sprigBaseZ - 0.018 * S]
    ];
    const sprigGeo = makeTaperedTube(sprigPts, [0.0036 * S, 0.0028 * S, 0.0020 * S], 8, 6);
    const sprigStem = makeMesh('botanical_accent_sprig', sprigGeo, matFoliage);
    animGroup.add(sprigStem);
    sprigGeo.dispose();

    const budBerryGeo = makeSmoothBlob(0.013 * S, {
      wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.5, scaleX: 1.0, scaleY: 1.1, scaleZ: 0.85, seed: 31
    });
    for (const [bi, bx, by, bz] of [
      [1, 0.042, 0.125, -0.018],
      [2, 0.025, 0.088, -0.022],
      [3, 0.032, 0.068, 0.004]
    ]) {
      const berry = makeMesh(`botanical_sprig_bud_${bi}`, budBerryGeo, matPlume);
      berry.position.set(sprigBaseX + bx * S, sprigMouthY + by * S, sprigBaseZ + bz * S);
      animGroup.add(berry);
    }
    budBerryGeo.dispose();

    const pebbleCoords = [
      [1, 0.038 * L.spread * S, 0.118 * L.spread * S, 0.017 * S],
      [2, 0.062 * L.spread * S, 0.132 * L.spread * S, 0.013 * S],
      [3, -0.072 * L.spread * S, 0.126 * L.spread * S, 0.015 * S]
    ];
    for (const [pi, px, pz, pr] of pebbleCoords) {
      const pebGeo = makeSmoothBlob(pr, {
        wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.25, scaleY: 0.56, scaleZ: 0.95, seed: 40 + pi * 5
      });
      const peb = makeMesh(`tray_river_pebble_${pi}`, pebGeo, matClay);
      peb.position.set(px, L.deckY + pr * 0.44, pz);
      peb.rotation.y = rand() * Math.PI * 2;
      animGroup.add(peb);
      pebGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [L.xTall, tallY0 + L.hTall, L.zTall], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ceramic_vase_cluster',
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