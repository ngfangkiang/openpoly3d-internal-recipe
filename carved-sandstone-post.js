// Asset: carved_sandstone_post | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted desert sandstone waymarker post with battered shaft, carved hieroglyph reliefs,
// bronze caravan mooring rings, cantilevered brass lantern crown, and wind-swept sand drift.

export const meta = {
  id: 'carved_sandstone_post',
  name: 'Carved Sandstone Post',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'waymarker_post', 'night_lantern', 'equippable_sockets'],
  sceneTags: ['desert', 'sandstone', 'post', 'pillar', 'carved', 'arid', 'ruin', 'waymarker', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground marker spot facing the carved hieroglyph relief',
    top_stack: 'Top center of capstone finial for small offerings, birds, or status VFX',
    snap_left: 'Left bronze mooring ring for caravan ropes, banners, or trail VFX',
    snap_right: 'Right bronze mooring ring for caravan ropes, banners, or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_ochre',
      options: ['sunlit_ochre', 'red_canyon', 'moonlit_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.30,
      step: 0.05
    },
    hasLanternCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDesertDrift: {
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
      label: 'Sunlit Caravan Post',
      values: { colorway: 'sunlit_ochre', accentColor: '', postHeight: 1.85, hasLanternCrown: true, hasDesertDrift: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Bare Bollard',
      values: { colorway: 'moonlit_limestone', accentColor: '', postHeight: 1.45, hasLanternCrown: false, hasDesertDrift: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Canyon Beacon',
      values: { colorway: 'red_canyon', accentColor: '', postHeight: 2.25, hasLanternCrown: true, hasDesertDrift: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Oasis Lantern',
      values: { colorway: 'moonlit_limestone', accentColor: '#00E5FF', postHeight: 1.90, hasLanternCrown: true, hasDesertDrift: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Red Rock Monolith Post',
      values: { colorway: 'red_canyon', accentColor: '#FF9E2C', postHeight: 2.05, hasLanternCrown: false, hasDesertDrift: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sandstone_bazaar_arch',
    'desert_caravan_tent',
    'terracotta_water_amphora',
    'oasis_palm_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, makeStrutBetween, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_ochre', 'red_canyon', 'moonlit_limestone'], 'sunlit_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.40, 2.30, 1.85);
  const hasLanternCrown = options.hasLanternCrown !== undefined ? Boolean(options.hasLanternCrown) : true;
  const hasDesertDrift = options.hasDesertDrift !== undefined ? Boolean(options.hasDesertDrift) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasLanternCrown, hasDesertDrift, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunlit_ochre: {
      stone: '#D8B27C',
      trim: '#B68450',
      sand: '#E6C892',
      bronze: '#C99646',
      iron: '#453D38',
      scrub: '#7A9652',
      glow: '#FF9E2C',
      motifBg: '#8E6238'
    },
    red_canyon: {
      stone: '#C97B59',
      trim: '#9A543A',
      sand: '#DDA67E',
      bronze: '#D4A24C',
      iron: '#3E3634',
      scrub: '#6E8548',
      glow: '#FFAE38',
      motifBg: '#733D29'
    },
    moonlit_limestone: {
      stone: '#CFC7B8',
      trim: '#9B9386',
      sand: '#DDD5C4',
      bronze: '#B8A06A',
      iron: '#3A414A',
      scrub: '#648266',
      glow: '#00E5FF',
      motifBg: '#666058'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_ochre;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = postHeight * S;
  const plinthBaseW = 0.62 * S;
  const plinthBaseH = 0.14 * S;
  const plinthCollarW = 0.50 * S;
  const plinthCollarH = 0.11 * S;
  const shaftBotY = plinthBaseH + plinthCollarH - 0.015 * S;
  const capNeckH = 0.10 * S;
  const capAbacusH = 0.11 * S;
  const finialH = 0.24 * S;
  const shaftH = Math.max(0.75 * S, totalH - shaftBotY - capNeckH - capAbacusH - finialH);
  const shaftBotW = 0.38 * S;
  const shaftTaper = 0.86;
  const shaftTopY = shaftBotY + shaftH;
  const shaftTopW = shaftBotW * shaftTaper;
  const capNeckY = shaftTopY - 0.012 * S;
  const capAbacusY = capNeckY + capNeckH - 0.01 * S;
  const finialBaseY = capAbacusY + capAbacusH - 0.01 * S;
  const rMooringRing = 0.052 * S;
  const ringMountY = shaftBotY + shaftH * 0.56;

  const L = strictLayout({
    S,
    totalH,
    plinthBaseW,
    plinthBaseH,
    plinthCollarW,
    plinthCollarH,
    shaftBotY,
    shaftH,
    shaftBotW,
    shaftTaper,
    shaftTopY,
    shaftTopW,
    capNeckH,
    capNeckY,
    capAbacusH,
    capAbacusY,
    finialH,
    finialBaseY,
    rMooringRing,
    ringMountY,
    smooth: clamp(roleProfile?.smoothness, 2.2, 2.6, 2.38)
  });

  const matStone = makeMat('mat_sandstone_main', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sandstone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matSand = makeMat('mat_sand_drift', 'primary_surface', {
    color: pal.sand,
    roughness: 0.91,
    metalness: 0.01
  });
  const matBronze = makeMat('mat_bronze_hardware', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matScrub = makeMat('mat_desert_scrub', 'primary_surface', {
    color: pal.scrub,
    roughness: 0.82,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFECC2',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.48 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_ochre;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sandstone_main) matByName.mat_sandstone_main.color.set(p.stone);
    if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.trim);
    if (matByName.mat_sand_drift) matByName.mat_sand_drift.color.set(p.sand);
    if (matByName.mat_bronze_hardware) matByName.mat_bronze_hardware.color.set(p.bronze);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_desert_scrub) matByName.mat_desert_scrub.color.set(p.scrub);
    if (matByName.mat_rune_glow) {
      matByName.mat_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rune_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_glow, gHex, 1.48);
    }
  });

  // 1. Primary Stepped Plinth Base
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseW, 0.026 * S, 2, L.smooth, 0.94));
  const plinthBase = markNamedPart(makeMesh('post_plinth_base', plinthBaseGeo, matTrim));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCollarW, L.plinthCollarH, L.plinthCollarW, 0.022 * S, 2, L.smooth, 0.92));
  const plinthCollar = markNamedPart(makeMesh('post_plinth_collar', plinthCollarGeo, matStone));
  plinthCollar.position.set(0, L.plinthBaseH + L.plinthCollarH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  // 2. Primary Battered Sandstone Shaft
  const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotW, 0.032 * S, 2, L.smooth, L.shaftTaper));
  const shaftMesh = markNamedPart(makeMesh('post_shaft_main', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const evalShaftHalfW = (y) => {
    const t = clamp((y - L.shaftBotY) / L.shaftH, 0, 1, 0.5);
    return L.shaftBotW * 0.5 * (1 - (1 - L.shaftTaper) * t);
  };

  // 3. Carved Corner Pilaster Ribs & Horizontal Trim Bands
  const ribH = L.shaftH * 0.88;
  const ribW = 0.056 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, ribH, ribW, 0.012 * S, 2, 2.5, 0.90));
  const shaftSlope = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);
  const ribMidHalf = evalShaftHalfW(L.shaftBotY + L.shaftH * 0.5) - 0.012 * S;
  for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const rib = makeMesh(`post_corner_rib_${ci}`, ribGeo, matTrim);
    rib.position.set(sx * ribMidHalf, L.shaftBotY + L.shaftH * 0.5, sz * ribMidHalf);
    rib.rotation.set(sz * shaftSlope, 0, -sx * shaftSlope);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const bandLowY = L.shaftBotY + L.shaftH * 0.16;
  const bandLowW = evalShaftHalfW(bandLowY) * 2 + 0.036 * S;
  const bandLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandLowW, 0.058 * S, bandLowW, 0.014 * S, 2, 2.45));
  const bandLow = markNamedPart(makeMesh('post_band_lower', bandLowGeo, matTrim));
  bandLow.position.set(0, bandLowY, 0);
  animGroup.add(bandLow);
  bandLowGeo.dispose();

  const bandHighY = L.shaftBotY + L.shaftH * 0.84;
  const bandHighW = evalShaftHalfW(bandHighY) * 2 + 0.038 * S;
  const bandHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandHighW, 0.062 * S, bandHighW, 0.014 * S, 2, 2.45));
  const bandHigh = markNamedPart(makeMesh('post_band_upper', bandHighGeo, matTrim));
  bandHigh.position.set(0, bandHighY, 0);
  animGroup.add(bandHigh);
  bandHighGeo.dispose();

  // 4. Front & Back Recessed Carved Relief Panels + 512px Civilization Motif Decals
  const panelH = Math.min(0.44 * S, L.shaftH * 0.36);
  const panelY = L.shaftBotY + L.shaftH * 0.50;
  const panelW = evalShaftHalfW(panelY) * 1.32;
  const panelD = 0.052 * S;
  const panelRecess = 0.022 * S;
  const zWallAtPanelBot = evalShaftHalfW(panelY - panelH * 0.5);
  const panelCenterZ = zWallAtPanelBot + 0.008 * S + panelRecess - panelD * 0.5 + 0.012 * S;

  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.032 * S, panelRecess, 0.008 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('post_relief_panel_f', panelGeo, matTrim));
  frontPanel.position.set(0, panelY, panelCenterZ);
  frontPanel.rotation.x = -shaftSlope;
  animGroup.add(frontPanel);

  const backPanel = markNamedPart(makeMesh('post_relief_panel_b', panelGeo, matTrim));
  backPanel.position.set(0, panelY, -panelCenterZ);
  backPanel.rotation.set(0, Math.PI, 0);
  backPanel.rotateX(-shaftSlope);
  animGroup.add(backPanel);
  panelGeo.dispose();

  const matHieroglyph = makeCanvasDecal('mat_post_hieroglyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.motifBg,
      primaryColor: '#F2C97D',
      accentColor: glowHex
    });
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08 });

  const matSunburst = makeCanvasDecal('mat_post_sunburst_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.motifBg,
      primaryColor: '#F2C97D',
      accentColor: glowHex
    });
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08 });

  const decalW = panelW - 0.072 * S;
  const decalH = panelH - 0.072 * S;
  mountSurfaceDecal('post_hieroglyph_decal_f', frontPanel, matHieroglyph, [decalW, decalH], {
    face: '+z',
    insideRecess: true,
    recessDepth: panelRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('post_sunburst_decal_b', backPanel, matSunburst, [decalW, decalH], {
    face: '+z',
    insideRecess: true,
    recessDepth: panelRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Localized Glowing Rune Gems (Front & Back)
  const runeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const runeY = L.shaftBotY + L.shaftH * 0.74;
  const runeZ = evalShaftHalfW(runeY) + 0.012 * S;
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const runeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.024 * S, 0.01 * S, 1, 2.5));
    const bezel = makeMesh(`post_rune_bezel_${tag}`, runeBezelGeo, matBronze);
    bezel.position.set(0, runeY, sz * runeZ);
    bezel.rotation.z = Math.PI * 0.25;
    animGroup.add(bezel);
    runeBezelGeo.dispose();

    const gem = makeMesh(`post_rune_inlay_${tag}`, runeGemGeo, matGlow, false);
    gem.position.set(0, runeY, sz * (runeZ + 0.014 * S));
    gem.scale.set(0.85, 1.25, 0.65);
    animGroup.add(gem);
  }
  runeGemGeo.dispose();

  // 6. Side Plaques & Bronze Caravan Mooring Rings
  const sidePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.22 * S, 0.16 * S, 0.008 * S, 1, 2.5));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.068 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  const ringGeo = new THREE.TorusGeometry(L.rMooringRing, 0.012 * S, 8, 16);
  const ringWallX = evalShaftHalfW(L.ringMountY);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const plaque = makeMesh(`post_side_plaque_${side}`, sidePlaqueGeo, matTrim);
    plaque.position.set(sx * (ringWallX + 0.008 * S), L.ringMountY, 0);
    plaque.rotation.z = -sx * shaftSlope;
    animGroup.add(plaque);

    const bracket = makeMesh(`post_ring_bracket_${side}`, bracketGeo, matBronze);
    bracket.position.set(sx * (ringWallX + 0.022 * S), L.ringMountY, 0);
    animGroup.add(bracket);

    const ring = markNamedPart(makeMesh(`post_mooring_ring_${side}`, ringGeo, matIron));
    ring.position.set(sx * (ringWallX + 0.048 * S), L.ringMountY - L.rMooringRing * 0.55, 0);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.x = sx * 0.14;
    animGroup.add(ring);
  }
  sidePlaqueGeo.dispose();
  bracketGeo.dispose();
  ringGeo.dispose();

  // 7. Molded Sandstone Capital & Sculpted Pyramidion/Lotus Finial
  const capNeckW = L.shaftTopW + 0.08 * S;
  const capNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(capNeckW, L.capNeckH, capNeckW, 0.02 * S, 2, 2.4, 1.12));
  const capNeck = markNamedPart(makeMesh('post_capital_neck', capNeckGeo, matTrim));
  capNeck.position.set(0, L.capNeckY + L.capNeckH * 0.5, 0);
  animGroup.add(capNeck);
  capNeckGeo.dispose();

  const capAbacusW = capNeckW * 1.16;
  const capAbacusGeo = bakeConvexEdgeHighlight(makeRoundedBox(capAbacusW, L.capAbacusH, capAbacusW, 0.022 * S, 2, 2.45, 0.94));
  const capAbacus = markNamedPart(makeMesh('post_capital_abacus', capAbacusGeo, matStone));
  capAbacus.position.set(0, L.capAbacusY + L.capAbacusH * 0.5, 0);
  animGroup.add(capAbacus);
  capAbacusGeo.dispose();

  const rFinialBase = capAbacusW * 0.42;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rFinialBase, 0],
    [rFinialBase * 0.96, L.finialH * 0.22],
    [rFinialBase * 0.72, L.finialH * 0.36],
    [rFinialBase * 0.78, L.finialH * 0.50],
    [rFinialBase * 0.44, L.finialH * 0.76],
    [rFinialBase * 0.18, L.finialH * 0.94],
    [0, L.finialH]
  ], 8, null, 38));
  const finialMesh = markNamedPart(makeMesh('post_capstone_finial', finialGeo, matStone));
  finialMesh.position.set(0, L.finialBaseY, 0);
  finialMesh.rotation.y = Math.PI * 0.125;
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.064 * S, 0.028 * S],
    [0.042 * S, 0.062 * S],
    [0, 0.078 * S]
  ], 10));
  const bossMesh = makeMesh('post_capstone_boss', bossGeo, matBronze);
  bossMesh.position.set(0, L.finialBaseY + L.finialH - 0.02 * S, 0);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  // 8. Structure Knob 1: Asymmetric Cantilevered Brass Caravan Lantern
  if (hasLanternCrown) {
    const armY = L.capNeckY + L.capNeckH * 0.35;
    const armStartX = capNeckW * 0.46;
    const armTipX = capAbacusW * 0.5 + 0.26 * S;
    const lanternHangY = armY - 0.08 * S;

    const mountCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.088 * S, 0.088 * S, 0.012 * S, 1, 2.5));
    const mountCollar = makeMesh('lantern_wall_mount', mountCollarGeo, matBronze);
    mountCollar.position.set(armStartX, armY, 0);
    animGroup.add(mountCollar);
    mountCollarGeo.dispose();

    makeStrutBetween('lantern_bracket_arm', [armStartX, armY, 0], [armTipX, armY + 0.03 * S, 0], [0.020 * S, 0.016 * S], matIron, {
      parent: animGroup, embed: 0.02 * S
    });
    makeStrutBetween('lantern_bracket_brace', [evalShaftHalfW(armY - 0.22 * S) - 0.01 * S, armY - 0.22 * S, 0], [armTipX - 0.08 * S, armY + 0.015 * S, 0], 0.014 * S, matIron, {
      parent: animGroup, embed: 0.02 * S
    });
    makeStrutBetween('lantern_hang_chain', [armTipX - 0.015 * S, armY + 0.02 * S, 0], [armTipX - 0.015 * S, lanternHangY - 0.02 * S, 0], 0.010 * S, matBronze, {
      parent: animGroup, embed: 0.012 * S
    });

    const lx = armTipX - 0.015 * S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, 0.032 * S],
      [0.048 * S, 0.075 * S],
      [0.022 * S, 0.098 * S],
      [0, 0.105 * S]
    ], 6));
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBronze));
    lanternCap.position.set(lx, lanternHangY - 0.10 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternGlassH = 0.16 * S;
    const lanternGlassY = lanternHangY - 0.10 * S - lanternGlassH * 0.5;
    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.084 * S, lanternGlassH],
      [0, lanternGlassH]
    ], 6);
    const lanternGlass = makeMesh('lantern_glass_housing', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lx, lanternGlassY - lanternGlassH * 0.5, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameCoreGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11 });
    const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameCoreGeo, matGlow, false));
    flameCore.position.set(lx, lanternGlassY, 0);
    animGroup.add(flameCore);
    flameCoreGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.012 * S],
      [0.076 * S, 0.042 * S],
      [0.084 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 6));
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBronze);
    lanternBase.position.set(lx, lanternGlassY - lanternGlassH * 0.5 - 0.062 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = lx + Math.cos(ang) * 0.082 * S;
      const rz = Math.sin(ang) * 0.082 * S;
      makeStrutBetween(`lantern_cage_rib_${k + 1}`, [rx, lanternGlassY - lanternGlassH * 0.5, rz], [lx + Math.cos(ang) * 0.092 * S, lanternGlassY + lanternGlassH * 0.5, Math.sin(ang) * 0.092 * S], 0.008 * S, matIron, {
        parent: animGroup, embed: 0.01 * S
      });
    }
  }

  // 9. Structure Knob 2: Asymmetric Wind-Swept Sand Drift, Chiseled Rocks & Desert Scrub
  if (hasDesertDrift) {
    const driftGeoA = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.15, seed: 3 });
    const driftA = markNamedPart(makeMesh('post_sand_drift_a', driftGeoA, matSand));
    driftA.position.set(-L.plinthBaseW * 0.42, 0.065 * S, L.plinthBaseW * 0.34);
    driftA.rotation.y = 0.42;
    animGroup.add(driftA);
    driftGeoA.dispose();

    const driftGeoB = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.05, seed: 9 });
    const driftB = makeMesh('post_sand_drift_b', driftGeoB, matSand);
    driftB.position.set(L.plinthBaseW * 0.40, 0.055 * S, -L.plinthBaseW * 0.32);
    driftB.rotation.y = -0.58;
    animGroup.add(driftB);
    driftGeoB.dispose();

    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.0, seed: 17
    })));
    for (const [ri, rx, ry, rz, sc] of [
      [1, -L.plinthBaseW * 0.52, 0.068 * S, L.plinthBaseW * 0.16, 1.0],
      [2, L.plinthBaseW * 0.48, 0.052 * S, L.plinthBaseW * 0.36, 0.78],
      [3, -L.plinthBaseW * 0.24, 0.056 * S, -L.plinthBaseW * 0.50, 0.84]
    ]) {
      const rock = makeMesh(`post_sandstone_rock_${ri}`, rockGeo, matTrim);
      rock.position.set(rx, ry, rz);
      rock.scale.setScalar(sc);
      rock.rotation.set((rand() - 0.5) * 0.10, ri * 1.1, (rand() - 0.5) * 0.10);
      animGroup.add(rock);
    }
    rockGeo.dispose();

    const scrub = markNamedPart(makeGroundFoliageClump('post_desert_scrub', matScrub, {
      blades: 7, width: 0.045 * S, height: 0.22 * S, tiltDeg: 28
    }));
    scrub.position.set(-L.plinthBaseW * 0.46, 0.035 * S, L.plinthBaseW * 0.44);
    animGroup.add(scrub);
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.plinthBaseW * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialBaseY + L.finialH + 0.058 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [ringWallX + 0.055 * S, L.ringMountY - L.rMooringRing * 0.55, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['reins_anchor', 'prop_small', 'vfx_trail']
  });
  addSocket('snap_right', animGroup, [-(ringWallX + 0.055 * S), L.ringMountY - L.rMooringRing * 0.55, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['reins_anchor', 'prop_small', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_sandstone_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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