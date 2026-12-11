// Asset: carved_wood_post | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi trailhead carved timber post with stone plinth, forged iron straps,
// relief carvings, trail plaque decal, and optional cantilevered brass lantern arm.

export const meta = {
  id: 'carved_wood_post',
  name: 'Carved Wood Post',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_marker', 'light_source', 'customizable_colorway'],
  sceneTags: ['wood', 'carved', 'post', 'trailhead', 'camping', 'outdoor', 'lantern', 'artisan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of carved finial cap for perching small birds, candles, or trail markers',
    wall_mount: 'Front trail plaque face for mounting badges, maps, or notice cards',
    slot_1: 'Side forged arm hook or upper shaft anchor for hanging lanterns, ropes, or satchels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_artisan',
      options: ['cedar_artisan', 'weathered_pine', 'charred_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.50,
      max: 3.00,
      step: 0.10
    },
    hasLanternArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    carvingTier: {
      type: 'select',
      group: 'structure',
      default: 'ornate',
      options: ['simple', 'ornate']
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
      label: 'Artisan Cedar Lantern Post',
      values: { colorway: 'cedar_artisan', accentColor: '', postHeight: 2.20, hasLanternArm: true, carvingTier: 'ornate', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Pine Boundary Post',
      values: { colorway: 'weathered_pine', accentColor: '', postHeight: 1.50, hasLanternArm: false, carvingTier: 'simple', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Charred Oak Beacon',
      values: { colorway: 'charred_oak', accentColor: '', postHeight: 2.90, hasLanternArm: true, carvingTier: 'ornate', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Campfire Trail Night Post',
      values: { colorway: 'cedar_artisan', accentColor: '#FF9E2C', postHeight: 2.30, hasLanternArm: true, carvingTier: 'ornate', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Carved Totem Marker Post',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', postHeight: 2.00, hasLanternArm: false, carvingTier: 'ornate', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_trail_signpost',
    'campground_brass_lantern',
    'carved_timber_fence_rail',
    'stacked_campfire_logs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_artisan', 'weathered_pine', 'charred_oak'], 'cedar_artisan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.50, 3.00, 2.20);
  const hasLanternArm = options.hasLanternArm !== undefined ? Boolean(options.hasLanternArm) : true;
  const carvingTier = pick(options.carvingTier, ['simple', 'ornate'], 'ornate');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasLanternArm, carvingTier, nightMode, scale: scaleVal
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
    cedar_artisan:  { wood: '#9C6B3F', woodDark: '#6B4423', stone: '#7C848E', leather: '#5E3A21', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    weathered_pine: { wood: '#B0895E', woodDark: '#7A5B3A', stone: '#8B929A', leather: '#6C4B32', iron: '#454C55', brass: '#C79B4B', glow: '#00E5FF' },
    charred_oak:    { wood: '#5C4332', woodDark: '#3B291E', stone: '#68707A', leather: '#472B1A', iron: '#2E343D', brass: '#E0AC48', glow: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_artisan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthH = 0.22 * S;
  const collarH = 0.085 * S;
  const rPlinthBot = 0.25 * S;
  const rPlinthTop = 0.20 * S;
  const shaftW = 0.20 * S;
  const shaftHalfW = shaftW * 0.5;
  const shaftStartY = plinthH + collarH - 0.015 * S;
  const capH = 0.13 * S;
  const finialH = 0.26 * S;
  const capStartY = Math.max(shaftStartY + 0.65 * S, totalH - capH - finialH);
  const shaftSpan = capStartY - shaftStartY;
  const lowerH = shaftSpan * 0.42;
  const midH = shaftSpan * 0.24;
  const upperH = shaftSpan - lowerH - midH;
  const midBandY = shaftStartY + lowerH;
  const upperBandY = midBandY + midH;
  const plaqueY = shaftStartY + lowerH * 0.62;
  const medallionY = upperBandY + upperH * 0.52;
  const armY = upperBandY + upperH * 0.66;
  const armReachX = shaftHalfW + 0.44 * S;
  const armHookY = armY + 0.06 * S;
  const rLantern = 0.092 * S;
  const lanternH = 0.22 * S;
  const finialTopY = capStartY + capH + finialH;
  const isOrnate = carvingTier === 'ornate';

  const L = strictLayout({
    S, totalH, plinthH, collarH, rPlinthBot, rPlinthTop,
    shaftW, shaftHalfW, shaftStartY, capH, finialH, capStartY,
    shaftSpan, lowerH, midH, upperH, midBandY, upperBandY,
    plaqueY, medallionY, armY, armReachX, armHookY, rLantern, lanternH, finialTopY,
    hasLanternArm, isOrnate
  });

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_post_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_post_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_post_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_post_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, renderOrder: 2
  });
  const matGlow = makeMat('mat_post_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_artisan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_post_wood_dark) matByName.mat_post_wood_dark.color.set(p.woodDark);
    if (matByName.mat_post_stone) matByName.mat_post_stone.color.set(p.stone);
    if (matByName.mat_post_leather) matByName.mat_post_leather.color.set(p.leather);
    if (matByName.mat_post_iron) matByName.mat_post_iron.color.set(p.iron);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.brass);
    if (matByName.mat_post_glow) {
      matByName.mat_post_glow.color.set(gHex);
      setDayEmissive(matByName.mat_post_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_post_glow, gHex, 1.65);
    }
  });

  // 1. Stone Plinth & Grounding Cobbles
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot * 0.96, L.plinthH * 0.35],
    [L.rPlinthTop, L.plinthH], [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('post_stone_plinth', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthH - 0.014 * S],
    [L.rPlinthTop * 0.86, L.plinthH - 0.014 * S],
    [L.rPlinthTop * 0.82, L.plinthH + L.collarH * 0.72],
    [L.rPlinthTop * 0.72, L.plinthH + L.collarH],
    [0, L.plinthH + L.collarH]
  ], 8)));
  const collarMesh = markNamedPart(makeMesh('post_stone_collar', collarGeo, matStone));
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const cobbleConfigs = [
    [1, -0.19, 0.046, 0.14, 0.064, 1.25, 0.65, 0.95],
    [2,  0.18, 0.040, 0.13, 0.056, 1.15, 0.60, 0.90],
    [3, -0.05, 0.038, -0.20, 0.058, 1.20, 0.58, 0.92]
  ];
  for (const [ci, cx, cy, cz, cr, sx, sy, sz] of cobbleConfigs) {
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cr * S, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: ci * 13
    })));
    const cob = makeMesh(`post_cobble_${ci}`, cobGeo, matStone);
    cob.position.set(cx * S, cy * S, cz * S);
    cob.rotation.set(0, ci * 1.1, 0);
    animGroup.add(cob);
    cobGeo.dispose();
  }

  // 2. Forged Iron Base Shoe & Bolts
  const shoeH = 0.11 * S;
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.034 * S, shoeH, L.shaftW + 0.034 * S, 0.014 * S, 2, 2.5));
  const shoeMesh = markNamedPart(makeMesh('post_base_iron_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.shaftStartY + shoeH * 0.5, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const boltOffset = L.shaftHalfW + 0.019 * S;
  const boltPos = [
    ['f', 0, boltOffset],
    ['b', 0, -boltOffset],
    ['l', boltOffset, 0],
    ['r', -boltOffset, 0]
  ];
  for (const [tag, bx, bz] of boltPos) {
    const bolt = makeMesh(`post_base_bolt_${tag}`, boltGeo, matBrass);
    bolt.position.set(bx, L.shaftStartY + shoeH * 0.54, bz);
    animGroup.add(bolt);
  }

  // 3. Sculpted Three-Tier Carved Timber Shaft
  const lowerGeo = makeRoundedBox(L.shaftW, L.lowerH + 0.02 * S, L.shaftW, 0.028 * S, {
    segments: 2, smoothness: 2.4, taper: 0.94, taperAnchor: 'bottom'
  });
  const lowerMesh = markNamedPart(makeMesh('post_shaft_lower', lowerGeo, matWood));
  lowerMesh.position.set(0, L.shaftStartY + L.lowerH * 0.5, 0);
  lowerMesh.rotation.y = (rand() - 0.5) * 0.025;
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const rMidMax = L.shaftHalfW * 1.06;
  const rMidWaist = L.shaftHalfW * 0.78;
  const midGeo = makeLatheProfile([
    [0, 0],
    [rMidMax, 0],
    [rMidMax * 1.04, L.midH * 0.14],
    [rMidWaist * 1.08, L.midH * 0.30],
    [rMidWaist, L.midH * 0.50],
    [rMidWaist * 1.08, L.midH * 0.70],
    [rMidMax * 1.04, L.midH * 0.86],
    [rMidMax, L.midH],
    [0, L.midH]
  ], 8);
  const midMesh = markNamedPart(makeMesh('post_shaft_mid', midGeo, matWoodDark));
  midMesh.position.set(0, L.midBandY - 0.008 * S, 0);
  midMesh.rotation.y = Math.PI / 8;
  animGroup.add(midMesh);
  midGeo.dispose();

  const upperGeo = makeRoundedBox(L.shaftW * 0.96, L.upperH + 0.02 * S, L.shaftW * 0.96, 0.026 * S, {
    segments: 2, smoothness: 2.35, taper: 1.05, taperAnchor: 'bottom'
  });
  const upperMesh = markNamedPart(makeMesh('post_shaft_upper', upperGeo, matWood));
  upperMesh.position.set(0, L.upperBandY + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // 4. Forged Iron Collar Bands & Rivets
  const bandH = 0.048 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.032 * S, bandH, L.shaftW + 0.032 * S, 0.011 * S, 1, 2.8));
  for (const [bName, by] of [['lower', L.midBandY], ['upper', L.upperBandY]]) {
    const band = markNamedPart(makeMesh(`post_iron_band_${bName}`, bandGeo, matIron));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      for (const sx of [-1, 1]) {
        const riv = makeMesh(`post_band_rivet_${bName}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        riv.scale.setScalar(0.75);
        riv.position.set(sx * (L.shaftHalfW * 0.56), by, sz * (L.shaftHalfW + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  bandGeo.dispose();

  // 5. Front & Back Carved Medallions + Glowing Trail Rune
  const medPts = [
    [-0.062 * S,  0.075 * S],
    [ 0.062 * S,  0.075 * S],
    [ 0.074 * S,  0.000 * S],
    [ 0.000 * S, -0.088 * S],
    [-0.074 * S,  0.000 * S]
  ];
  const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, 0.024 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const frontMed = markNamedPart(makeMesh('post_front_medallion', medGeo, matWoodDark));
  frontMed.position.set(0, L.medallionY, L.shaftHalfW + 0.006 * S);
  animGroup.add(frontMed);

  const backMed = makeMesh('post_back_medallion', medGeo, matWoodDark);
  backMed.position.set(0, L.medallionY, -(L.shaftHalfW + 0.006 * S));
  animGroup.add(backMed);
  medGeo.dispose();

  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const frontRune = markNamedPart(makeMesh('post_rune_inlay', runeGeo, matGlow, false));
  frontRune.scale.set(0.85, 1.25, 0.58);
  frontRune.position.set(0, L.medallionY + 0.004 * S, L.shaftHalfW + 0.024 * S);
  animGroup.add(frontRune);

  const backStud = makeMesh('post_back_stud', boltGeo, matBrass);
  backStud.scale.setScalar(1.15);
  backStud.position.set(0, L.medallionY, -(L.shaftHalfW + 0.020 * S));
  animGroup.add(backStud);
  runeGeo.dispose();

  // 6. Front Trail Plaque & Carved Canvas Decal
  const plaqueW = 0.165 * S;
  const plaqueH = 0.135 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('post_trail_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.plaqueY, L.shaftHalfW + 0.005 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_post_trail_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#4B2F18';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2D08A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.72, 108);
    ctx2d.lineTo(w * 0.58, 108);
    ctx2d.lineTo(w * 0.76, 158);
    ctx2d.lineTo(w * 0.24, 158);
    ctx2d.lineTo(w * 0.42, 108);
    ctx2d.lineTo(w * 0.28, 108);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.45, 156, w * 0.10, 26);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL 01', w * 0.5, 224, w - 44);
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('post_trail_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Carved Capital Overhang & Sculpted Acorn Finial
  const capTrimH = 0.044 * S;
  const capTrimGeo = makeRoundedBox(L.shaftW + 0.054 * S, capTrimH, L.shaftW + 0.054 * S, 0.012 * S, 2, 2.5);
  const capTrim = makeMesh('post_capital_trim', capTrimGeo, matWoodDark);
  capTrim.position.set(0, L.capStartY + capTrimH * 0.45, 0);
  animGroup.add(capTrim);
  capTrimGeo.dispose();

  const capLedgeH = L.capH - capTrimH * 0.65;
  const capLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.115 * S, capLedgeH, L.shaftW + 0.115 * S, 0.018 * S, {
    segments: 2, smoothness: 2.35, taper: 1.08, taperAnchor: 'bottom'
  }));
  const capLedge = markNamedPart(makeMesh('post_capital_ledge', capLedgeGeo, matWood));
  capLedge.position.set(0, L.capStartY + capTrimH * 0.72 + capLedgeH * 0.5, 0);
  animGroup.add(capLedge);
  capLedgeGeo.dispose();

  const finialBaseY = L.capStartY + L.capH - 0.008 * S;
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.032 * S], [0.068 * S, 0.052 * S], [0, 0.052 * S]
  ], 12);
  const ferrule = markNamedPart(makeMesh('post_finial_ferrule', ferruleGeo, matBrass));
  ferrule.position.set(0, finialBaseY, 0);
  animGroup.add(ferrule);
  ferruleGeo.dispose();

  const acornGeo = makeLatheProfile([
    [0, 0.040 * S],
    [0.064 * S, 0.050 * S],
    [0.092 * S, 0.105 * S],
    [0.086 * S, 0.165 * S],
    [0.052 * S, 0.215 * S],
    [0.016 * S, 0.245 * S],
    [0, 0.256 * S]
  ], 14);
  const acorn = markNamedPart(makeMesh('post_finial_acorn', acornGeo, matWood));
  acorn.position.set(0, finialBaseY, 0);
  animGroup.add(acorn);
  acornGeo.dispose();

  const acornCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.044 * S],
    [0.084 * S, 0.050 * S],
    [0.102 * S, 0.088 * S],
    [0.092 * S, 0.120 * S],
    [0, 0.120 * S]
  ], 10));
  const acornCap = makeMesh('post_finial_cap', acornCapGeo, matWoodDark);
  acornCap.position.set(0, finialBaseY, 0);
  animGroup.add(acornCap);
  acornCapGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, 0.236 * S], [0.022 * S, 0.246 * S], [0.012 * S, 0.268 * S], [0, 0.274 * S]
  ], 10);
  const tipMesh = makeMesh('post_finial_tip', tipGeo, matBrass);
  tipMesh.position.set(0, finialBaseY, 0);
  animGroup.add(tipMesh);
  tipGeo.dispose();

  // 8. Ornate Carving Tier Details (Corbels, Corner Flutes, Leather Lashing)
  if (L.isOrnate) {
    const corbelPts = [
      [0, 0], [0.072 * S, 0], [0.068 * S, -0.032 * S],
      [0.036 * S, -0.078 * S], [0, -0.105 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.036 * S, 0.006 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const corbelDirs = [
      ['l',  L.shaftHalfW - 0.008 * S, 0, 0],
      ['r', -(L.shaftHalfW - 0.008 * S), 0, Math.PI],
      ['f', 0,  L.shaftHalfW - 0.008 * S, -Math.PI * 0.5],
      ['b', 0, -(L.shaftHalfW - 0.008 * S),  Math.PI * 0.5]
    ];
    for (const [cTag, cx, cz, ry] of corbelDirs) {
      const corb = makeMesh(`post_scroll_corbel_${cTag}`, corbelGeo, matWoodDark);
      corb.position.set(cx, L.capStartY + 0.008 * S, cz);
      corb.rotation.y = ry;
      animGroup.add(corb);
    }
    corbelGeo.dispose();

    const fluteOff = L.shaftHalfW * 0.88;
    for (const [fi, fx, fz] of [
      ['fl',  fluteOff,  fluteOff],
      ['fr', -fluteOff,  fluteOff],
      ['bl',  fluteOff, -fluteOff],
      ['br', -fluteOff, -fluteOff]
    ]) {
      const fluteGeo = makeTaperedTube([
        [fx, L.upperBandY + 0.04 * S, fz],
        [fx * 1.03, L.upperBandY + L.upperH * 0.5, fz * 1.03],
        [fx, L.capStartY - 0.03 * S, fz]
      ], [0.011 * S, 0.016 * S, 0.011 * S], 10, 6);
      animGroup.add(makeMesh(`post_carved_flute_${fi}`, fluteGeo, matWoodDark));
      fluteGeo.dispose();
    }

    const wrapY0 = L.shaftStartY + L.lowerH * 0.18;
    const wrapY1 = L.shaftStartY + L.lowerH * 0.36;
    const wrapGeo = wrapRibbonOnSurface(L.shaftHalfW * 1.06, wrapY0, wrapY1, {
      turns: 3.5, samples: 44, thickness: 0.012 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap'
    });
    const wrapMesh = markNamedPart(makeMesh('post_leather_lashing', wrapGeo, matLeather));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, 2.8));
    const clasp = makeMesh('post_lashing_clasp', claspGeo, matBrass);
    clasp.position.set(0, (wrapY0 + wrapY1) * 0.5, L.shaftHalfW + 0.012 * S);
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  // 9. Optional Cantilevered Forged Iron Arm & Warm Trail Lantern
  if (L.hasLanternArm) {
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.24 * S, 0.088 * S, 0.008 * S, 1, 2.8));
    const mountPlate = markNamedPart(makeMesh('lantern_mount_plate', plateGeo, matIron));
    mountPlate.position.set(L.shaftHalfW + 0.004 * S, L.armY - 0.045 * S, 0);
    animGroup.add(mountPlate);
    plateGeo.dispose();

    const armPts = [
      [L.shaftHalfW - 0.01 * S, L.armY, 0],
      [L.shaftHalfW + 0.16 * S, L.armY + 0.035 * S, 0],
      [L.shaftHalfW + 0.34 * S, L.armY + 0.055 * S, 0],
      [L.armReachX, L.armHookY, 0],
      [L.armReachX + 0.042 * S, L.armHookY + 0.038 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.013 * S, 0.009 * S], 16, 8);
    const armMesh = markNamedPart(makeMesh('lantern_arm_beam', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const braceMesh = makeStrutBetween(
      'lantern_arm_brace',
      [L.shaftHalfW - 0.005 * S, L.armY - 0.14 * S, 0],
      [L.shaftHalfW + 0.24 * S, L.armY + 0.042 * S, 0],
      [0.013 * S, 0.011 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(braceMesh);

    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.0065 * S, 8, 14);
    const hookRing = makeMesh('lantern_hook_ring', ringGeo, matBrass);
    hookRing.position.set(L.armReachX, L.armHookY - 0.022 * S, 0);
    animGroup.add(hookRing);
    ringGeo.dispose();

    const lanTopY = L.armHookY - 0.072 * S;
    const lanBotY = lanTopY - L.lanternH;
    makeStrutBetween(
      'lantern_chain_link',
      [L.armReachX, L.armHookY - 0.036 * S, 0],
      [L.armReachX, lanTopY + 0.014 * S, 0],
      0.007 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.24, 0],
      [L.rLantern * 1.10, 0.024 * S],
      [L.rLantern * 0.52, 0.056 * S],
      [L.rLantern * 0.34, 0.076 * S],
      [0, 0.080 * S]
    ], 10));
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.armReachX, lanTopY - 0.058 * S, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 1.05, 0.024 * S],
      [L.rLantern * 0.96, 0.044 * S],
      [0, 0.044 * S]
    ], 10));
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(L.armReachX, lanBotY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const glassH = (lanTopY - 0.058 * S) - (lanBotY + 0.036 * S);
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.80, 0.004 * S],
      [L.rLantern * 0.86, glassH * 0.50],
      [L.rLantern * 0.82, glassH - 0.004 * S],
      [0, glassH]
    ], 14);
    const lanGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
    lanGlass.position.set(L.armReachX, lanBotY + 0.036 * S, 0);
    animGroup.add(lanGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.36, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 21
    });
    const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameCore.position.set(L.armReachX, lanBotY + 0.036 * S + glassH * 0.48, 0);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = L.armReachX + Math.cos(ang) * L.rLantern * 0.94;
      const gz = Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [gx, lanBotY + 0.032 * S, gz],
        [gx, lanTopY - 0.054 * S, gz],
        0.006 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  boltGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.plaqueY, L.shaftHalfW + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasLanternArm ? [L.armReachX, L.armHookY - 0.035 * S, 0] : [L.shaftHalfW + 0.024 * S, L.armY, 0],
    [0, Math.PI * 0.5, 0],
    { accepts: ['prop_small', 'pickup', 'vfx_status'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_carved_wood_post',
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