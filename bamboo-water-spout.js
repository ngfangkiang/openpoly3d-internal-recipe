// Asset: bamboo_water_spout | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Zen garden shishi-odoshi bamboo water spout with carved stone basin, articulated rocker, and lantern.

export const meta = {
  id: 'bamboo_water_spout',
  name: 'Bamboo Water Spout',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'water_source', 'garden_feature', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'zen_garden', 'bamboo', 'water_spout', 'shishi_odoshi', 'fountain', 'stone_basin', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    basin_center: 'Center of the stone water basin for floating lotus blossoms, ladles, or ripple VFX',
    spout_outlet: 'Tip of the upper bamboo feed spout where water stream or mist VFX emit',
    lantern_top: 'Top surface of the garden lantern or plinth corner for small moss or talisman props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_jade',
      options: ['mossy_jade', 'autumn_gold', 'weathered_ink']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.06
    },
    hasLanternAndFlora: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tipAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Mossy Jade Shishi-Odoshi',
      values: { colorway: 'mossy_jade', accentColor: '', spoutHeight: 0.78, hasLanternAndFlora: true, tipAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Spout',
      values: { colorway: 'weathered_ink', accentColor: '', spoutHeight: 0.62, hasLanternAndFlora: false, tipAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Autumn Courtyard',
      values: { colorway: 'autumn_gold', accentColor: '', spoutHeight: 0.98, hasLanternAndFlora: true, tipAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Twilight Garden',
      values: { colorway: 'mossy_jade', accentColor: '#FF9E2C', spoutHeight: 0.84, hasLanternAndFlora: true, tipAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Tipped Minimalist Spout',
      values: { colorway: 'autumn_gold', accentColor: '#00E5FF', spoutHeight: 0.92, hasLanternAndFlora: false, tipAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_stone_lantern',
    'zen_garden_bridge',
    'wooden_tea_pavilion',
    'koi_pond_rock_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeGroundFoliageClump, makeFoliageAlphaTexture,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_jade', 'autumn_gold', 'weathered_ink'], 'mossy_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutHeight = clamp(options.spoutHeight, 0.62, 0.98, 0.78);
  const hasLanternAndFlora = options.hasLanternAndFlora !== undefined ? Boolean(options.hasLanternAndFlora) : true;
  const tipAmount = clamp(options.tipAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoutHeight, hasLanternAndFlora, tipAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    mossy_jade:    { bamboo: '#639E47', node: '#A4C76C', stone: '#7C838B', stoneDark: '#545B63', moss: '#4E8F43', water: '#38B6C8', rope: '#2F2A26', glow: '#FF9E2C' },
    autumn_gold:   { bamboo: '#B79344', node: '#D8BC6E', stone: '#867E75', stoneDark: '#5B544D', moss: '#7E8F3A', water: '#46B5BD', rope: '#3B2D22', glow: '#FFB13B' },
    weathered_ink: { bamboo: '#7C875C', node: '#A8B08A', stone: '#68707A', stoneDark: '#444A52', moss: '#3E7346', water: '#4FA4B8', rope: '#262528', glow: '#FF8C32' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.18 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.12 * S;
  const feedH = spoutHeight * S;
  const feedZ = -0.34 * S;
  const rFeed = 0.044 * S;
  const rockerZ = -0.04 * S;
  const rockerPivotY = plinthH + feedH * 0.44;
  const rockerRearLen = 0.24 * S;
  const rockerFrontLen = 0.28 * S;
  const rRocker = 0.036 * S;
  const postHalfW = 0.095 * S;
  const rPost = 0.028 * S;
  const feedSpoutY = plinthH + feedH * 0.84;
  const feedSpoutLen = (rockerZ + rockerFrontLen * 0.56) - feedZ;
  const feedTiltRad = 0.16;
  const spoutTipY = feedSpoutY - Math.sin(feedTiltRad) * feedSpoutLen;
  const spoutTipZ = feedZ + Math.cos(feedTiltRad) * feedSpoutLen;
  const basinZ = 0.29 * S;
  const rBasin = 0.21 * S;
  const basinH = 0.21 * S;
  const basinBaseY = plinthH - 0.015 * S;
  const waterY = basinBaseY + basinH * 0.78;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    feedH, feedZ, rFeed,
    rockerZ, rockerPivotY, rockerRearLen, rockerFrontLen, rRocker,
    postHalfW, rPost,
    feedSpoutY, feedSpoutLen, feedTiltRad, spoutTipY, spoutTipZ,
    basinZ, rBasin, basinH, basinBaseY, waterY
  });

  const matBamboo = makeMat('mat_bamboo_stalk', 'wood_natural', {
    color: pal.bamboo, roughness: 0.56, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matBambooNode = makeMat('mat_bamboo_node', 'secondary_trim', {
    color: pal.node, roughness: 0.66, metalness: 0.02
  });
  const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_garden_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matRope = makeMat('mat_shuro_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_bamboo_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_basin_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.14,
    emissive: pal.water, emissiveIntensity: nightMode ? 0.28 : 0.06,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.water, nightEmissiveIntensity: 0.28
  });
  const matStream = makeMat('mat_water_stream', 'glass_clear', {
    color: '#B8F2FA', roughness: 0.08, metalness: 0.12,
    emissive: '#7CE8F8', emissiveIntensity: nightMode ? 0.42 : 0.10,
    dayEmissive: '#7CE8F8', dayEmissiveIntensity: 0.10,
    nightEmissive: '#7CE8F8', nightEmissiveIntensity: 0.42
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_jade;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bamboo_stalk) matByName.mat_bamboo_stalk.color.set(p.bamboo);
    if (matByName.mat_bamboo_node) matByName.mat_bamboo_node.color.set(p.node);
    if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
    if (matByName.mat_garden_stone_dark) matByName.mat_garden_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
    if (matByName.mat_shuro_rope) matByName.mat_shuro_rope.color.set(p.rope);
    if (matByName.mat_basin_water) {
      matByName.mat_basin_water.color.set(p.water);
      setDayEmissive(matByName.mat_basin_water, p.water, 0.06);
      setNightEmissive(matByName.mat_basin_water, p.water, 0.28);
    }
    if (matByName.mat_water_stream) {
      setDayEmissive(matByName.mat_water_stream, '#7CE8F8', 0.10);
      setNightEmissive(matByName.mat_water_stream, '#7CE8F8', 0.42);
    }
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  // --- 1. Stepped Zen Garden Stone Plinth & Pebble Bed ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.075 * S, 2, 2.35, 0.94));
  const plinthMesh = markNamedPart(makeMesh('garden_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bedGeo = makeRoundedBox(L.plinthW * 0.84, 0.026 * S, L.plinthD * 0.82, 0.02 * S, 2, 2.4);
  const bedMesh = makeMesh('plinth_gravel_bed', bedGeo, matStoneDark);
  bedMesh.position.set(0, L.plinthH - 0.005 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.04 * S, 0.012 * S, 1, 2.6));
  const plaqueMesh = makeMesh('plinth_front_plaque', plaqueGeo, matStoneDark);
  plaqueMesh.position.set(-0.28 * S, L.plinthH * 0.52, L.plinthD * 0.5 - 0.01 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const motifMat = makeCanvasDecal('mat_zen_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.stoneDark, primaryColor: '#E2C285', accentColor: pal.bamboo
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.14, clipCircle: true });
  mountSurfaceDecal('plinth_zen_medallion', plaqueMesh, motifMat, [0.082 * S, 0.082 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Smooth river pebbles embedded in the gravel bed
  const pebbleGeo = makeSmoothBlob(0.042 * S, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.5, scaleX: 1.25, scaleY: 0.52, scaleZ: 0.95, seed: 11 });
  const pebbleCoords = [
    [-0.24, 0.34], [0.28, 0.36], [0.32, 0.08],
    [-0.30, 0.10], [0.24, -0.22], [-0.18, -0.18]
  ];
  for (const [idx, [px, pz]] of pebbleCoords.entries()) {
    const peb = makeMesh(`river_pebble_${idx + 1}`, pebbleGeo, idx % 2 === 0 ? matStone : matStoneDark);
    const sc = 0.78 + rand() * 0.45;
    peb.scale.set(sc, sc * 0.85, sc);
    peb.position.set(px * S, L.plinthH + 0.012 * S, pz * S);
    peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Knocking stone (taki-ishi) beneath rear tail of bamboo rocker
  const knockStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.082 * S, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: 1.18, scaleY: 0.78, scaleZ: 1.02, seed: 23
  })));
  const knockStone = markNamedPart(makeMesh('knocking_stone', knockStoneGeo, matStoneDark));
  knockStone.position.set(0, L.plinthH + 0.042 * S, L.rockerZ - L.rockerRearLen * 0.74);
  animGroup.add(knockStone);
  knockStoneGeo.dispose();

  // Asymmetric flanking garden rock on +X, -Z
  const sideRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.145 * S, {
    wSeg: 11, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.12, scaleY: 1.24, scaleZ: 0.92, seed: 31
  })));
  const sideRock = makeMesh('garden_boulder_r', sideRockGeo, matStone);
  sideRock.position.set(0.36 * S, L.plinthH + 0.11 * S, -0.22 * S);
  sideRock.rotation.y = 0.42;
  animGroup.add(sideRock);
  sideRockGeo.dispose();

  // --- 2. Carved Hollow Tsukubai Stone Water Basin & Bamboo Ladle ---
  const rB = L.rBasin;
  const bH = L.basinH;
  const basinProfile = [
    [0, 0],
    [rB * 0.76, 0],
    [rB * 0.96, bH * 0.24],
    [rB * 1.04, bH * 0.62],
    [rB * 0.98, bH * 0.94],
    [rB * 0.90, bH],
    [rB * 0.76, bH],
    [rB * 0.72, bH * 0.88],
    [rB * 0.68, bH * 0.42],
    [rB * 0.45, bH * 0.34],
    [0, bH * 0.32]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 18, [1.06, 1.0, 0.96], 42));
  const basinMesh = markNamedPart(makeMesh('stone_water_basin', basinGeo, matStone));
  basinMesh.position.set(0.02 * S, L.basinBaseY, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const waterGeo = makeLatheProfile([
    [0, 0], [rB * 0.72, 0], [rB * 0.72, 0.018 * S], [0, 0.018 * S]
  ], 18, [1.04, 1.0, 0.95]);
  const waterMesh = markNamedPart(makeMesh('basin_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0.02 * S, L.waterY - 0.012 * S, L.basinZ);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rippleGeo = new THREE.TorusGeometry(rB * 0.34, 0.005 * S, 6, 18);
  const rippleMesh = makeMesh('water_ripple_ring', rippleGeo, matStream, false);
  rippleMesh.rotation.x = Math.PI * 0.5;
  rippleMesh.position.set(0.01 * S, L.waterY + 0.008 * S, L.basinZ - 0.02 * S);
  animGroup.add(rippleMesh);
  rippleGeo.dispose();

  // Bamboo ladle (hishaku) resting asymmetrically across basin rim
  const ladleGroup = makeGroup('bamboo_ladle_grp');
  ladleGroup.position.set(0.02 * S + rB * 0.46, L.basinBaseY + bH + 0.018 * S, L.basinZ + 0.04 * S);
  ladleGroup.rotation.set(0.04, -0.52, -0.05);
  animGroup.add(ladleGroup);

  const cupGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.056 * S], [0.031 * S, 0.056 * S], [0.029 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const ladleCup = markNamedPart(makeMesh('ladle_cup', cupGeo, matBambooNode));
  ladleCup.position.set(0, -0.018 * S, 0);
  ladleGroup.add(ladleCup);
  cupGeo.dispose();

  const ladleHandleGeo = makeTaperedTube(
    [[0.028 * S, 0.016 * S, 0], [0.14 * S, 0.018 * S, 0], [0.27 * S, 0.014 * S, 0]],
    [0.008 * S, 0.0075 * S, 0.0065 * S],
    8, 8
  );
  const ladleHandle = makeMesh('ladle_handle', ladleHandleGeo, matBamboo);
  ladleGroup.add(ladleHandle);
  ladleHandleGeo.dispose();

  // --- 3. Vertical Bamboo Feed Stalk & Angled Upper Spout (Kakehi) ---
  const makeBambooProfile = (len, rBot, rTop, nodes) => {
    const pts = [[0, 0], [rBot, 0]];
    for (let i = 1; i <= nodes; i++) {
      const t = i / (nodes + 1);
      const y = len * t;
      const r = rBot + (rTop - rBot) * t;
      pts.push([r, y - 0.014 * S]);
      pts.push([r * 1.15, y]);
      pts.push([r, y + 0.014 * S]);
    }
    pts.push([rTop, len], [0, len]);
    return pts;
  };

  const feedStalkGeo = makeLatheProfile(makeBambooProfile(L.feedH, L.rFeed * 1.10, L.rFeed * 0.94, 3), 14, null, 38);
  const feedStalk = markNamedPart(makeMesh('bamboo_feed_post', feedStalkGeo, matBamboo));
  feedStalk.position.set(0, L.plinthH - 0.02 * S, L.feedZ);
  animGroup.add(feedStalk);
  feedStalkGeo.dispose();

  const feedCapGeo = makeLatheProfile([
    [0, 0], [L.rFeed * 1.02, 0], [L.rFeed * 0.96, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const feedCap = makeMesh('bamboo_feed_cap', feedCapGeo, matBambooNode);
  feedCap.position.set(0, L.plinthH - 0.02 * S + L.feedH - 0.004 * S, L.feedZ);
  animGroup.add(feedCap);
  feedCapGeo.dispose();

  const spoutGeo = makeLatheProfile(makeBambooProfile(L.feedSpoutLen, L.rFeed * 0.72, L.rFeed * 0.62, 2), 14, null, 38);
  const spoutMesh = markNamedPart(makeMesh('bamboo_upper_spout', spoutGeo, matBamboo));
  spoutMesh.position.set(0, L.feedSpoutY, L.feedZ);
  spoutMesh.rotation.x = Math.PI * 0.5 + L.feedTiltRad;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutLipGeo = makeLatheProfile([
    [0, 0], [L.rFeed * 0.66, 0], [L.rFeed * 0.64, 0.022 * S], [L.rFeed * 0.44, 0.022 * S], [L.rFeed * 0.42, 0.006 * S], [0, 0.006 * S]
  ], 14);
  const spoutLip = makeMesh('bamboo_spout_lip', spoutLipGeo, matBambooNode);
  spoutLip.position.set(0, L.spoutTipY, L.spoutTipZ);
  spoutLip.rotation.x = Math.PI * 0.5 + L.feedTiltRad;
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  // Black palm-fiber rope lashing around feed stalk & upper spout junction
  const ropeRingGeo = new THREE.TorusGeometry(L.rFeed * 1.16, 0.012 * S, 8, 14);
  for (const [ri, dy, rx, rz] of [
    [1, -0.022 * S, Math.PI * 0.5, 0],
    [2, 0.024 * S, Math.PI * 0.5, 0],
    [3, 0, Math.PI * 0.34, 0.52],
    [4, 0, Math.PI * 0.34, -0.52]
  ]) {
    const knot = makeMesh(`feed_rope_lash_${ri}`, ropeRingGeo, matRope);
    knot.position.set(0, L.feedSpoutY + dy, L.feedZ + (ri > 2 ? 0.022 * S : 0));
    knot.rotation.set(rx, 0, rz);
    animGroup.add(knot);
  }
  ropeRingGeo.dispose();

  // Sculpted pouring water stream arc from upper spout into rocker mouth
  const streamDropY = L.rockerPivotY + 0.03 * S;
  const streamGeo = makeTaperedTube(
    [
      [0, L.spoutTipY - 0.006 * S, L.spoutTipZ - 0.005 * S],
      [0, L.spoutTipY - 0.04 * S, L.spoutTipZ + 0.028 * S],
      [0, (L.spoutTipY + streamDropY) * 0.5, L.spoutTipZ + 0.044 * S],
      [0, streamDropY, L.spoutTipZ + 0.048 * S]
    ],
    [0.013 * S, 0.011 * S, 0.010 * S, 0.014 * S],
    12, 8
  );
  const streamMesh = markNamedPart(makeMesh('water_pour_stream', streamGeo, matStream, false));
  animGroup.add(streamMesh);
  streamGeo.dispose();

  // --- 4. Twin Bamboo Support Posts & Articulated Shishi-Odoshi Rocker ---
  const supportH = (L.rockerPivotY - L.plinthH) + 0.065 * S;
  const supportGeo = makeLatheProfile(makeBambooProfile(supportH, L.rPost * 1.08, L.rPost * 0.96, 2), 12, null, 38);
  const collarGeo = new THREE.TorusGeometry(L.rPost * 1.18, 0.009 * S, 7, 12);
  const pinCapGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.016 * S, 10);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`rocker_support_post_${sideTag}`, supportGeo, matBamboo));
    post.position.set(sgn * L.postHalfW, L.plinthH - 0.018 * S, L.rockerZ);
    animGroup.add(post);

    const collar = makeMesh(`rocker_post_lash_${sideTag}`, collarGeo, matRope);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(sgn * L.postHalfW, L.rockerPivotY - 0.024 * S, L.rockerZ);
    animGroup.add(collar);

    const pinCap = makeMesh(`axle_brass_cap_${sideTag}`, pinCapGeo, matBrass);
    pinCap.rotation.z = Math.PI * 0.5;
    pinCap.position.set(sgn * (L.postHalfW + L.rPost + 0.006 * S), L.rockerPivotY, L.rockerZ);
    animGroup.add(pinCap);
  }
  supportGeo.dispose(); collarGeo.dispose(); pinCapGeo.dispose();

  makeStrutBetween(
    'rocker_axle_pin',
    [-L.postHalfW, L.rockerPivotY, L.rockerZ],
    [L.postHalfW, L.rockerPivotY, L.rockerZ],
    0.011 * S, matBambooNode, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 }
  );

  const rockerPivot = markNamedPart(mountPivotAtLocal('rocker_pivot', animGroup, [0, L.rockerPivotY, L.rockerZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 32] },
    defaultOpenRatio: tipAmount
  }));
  const rockerOffset = makeOffsetGroup(rockerPivot, 'rocker_tilt_offset', { rot: [tipAmount * 0.45, 0, 0] });

  const totalRockerLen = L.rockerRearLen + L.rockerFrontLen;
  const rockerRestTilt = -0.17;
  const rockerTubeGeo = makeLatheProfile(makeBambooProfile(totalRockerLen, L.rRocker * 1.06, L.rRocker * 0.94, 2), 14, null, 38);
  rockerTubeGeo.translate(0, -L.rockerRearLen, 0);
  const rockerTube = markNamedPart(makeMesh('bamboo_rocker_tube', rockerTubeGeo, matBamboo));
  rockerTube.rotation.x = Math.PI * 0.5 + rockerRestTilt;
  rockerOffset.add(rockerTube);
  rockerTubeGeo.dispose();

  // Hollow carved front scoop rim & rear counterweight band on the rocker
  const scoopRimGeo = makeLatheProfile([
    [0, 0], [L.rRocker * 0.96, 0], [L.rRocker * 0.94, 0.032 * S], [L.rRocker * 0.68, 0.032 * S], [L.rRocker * 0.65, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const scoopRim = makeMesh('rocker_front_scoop', scoopRimGeo, matBambooNode);
  scoopRim.position.set(0, -Math.sin(rockerRestTilt) * L.rockerFrontLen, Math.cos(rockerRestTilt) * L.rockerFrontLen);
  scoopRim.rotation.x = Math.PI * 0.5 + rockerRestTilt;
  rockerOffset.add(scoopRim);
  scoopRimGeo.dispose();

  const rockerBandGeo = new THREE.TorusGeometry(L.rRocker * 1.08, 0.010 * S, 8, 14);
  for (const [bi, dist] of [[1, 0], [2, -L.rockerRearLen * 0.68]]) {
    const band = makeMesh(`rocker_rope_band_${bi}`, rockerBandGeo, matRope);
    band.position.set(0, -Math.sin(rockerRestTilt) * dist, Math.cos(rockerRestTilt) * dist);
    band.rotation.x = rockerRestTilt;
    rockerOffset.add(band);
  }
  rockerBandGeo.dispose();

  // --- 5. Optional Hero Asymmetric Garden Lantern, Bamboo Screen & Flora ---
  let lanternTopPos = [-0.36 * S, L.plinthH + 0.02 * S, -0.32 * S];
  if (hasLanternAndFlora) {
    // Low bamboo takegaki fence screen along rear edge (-Z) for rich 4-view silhouette
    const fenceZ = -L.plinthD * 0.42;
    const fenceH = L.feedH * 0.74;
    const fencePostGeo = makeLatheProfile(makeBambooProfile(fenceH, 0.022 * S, 0.020 * S, 2), 10);
    for (const [fi, fx] of [[1, -0.44 * S], [2, 0.16 * S], [3, 0.44 * S]]) {
      const fp = makeMesh(`bamboo_fence_post_${fi}`, fencePostGeo, matBamboo);
      fp.position.set(fx, L.plinthH - 0.015 * S, fenceZ);
      animGroup.add(fp);
    }
    fencePostGeo.dispose();

    for (const [ri, ry] of [[1, L.plinthH + fenceH * 0.34], [2, L.plinthH + fenceH * 0.80]]) {
      makeStrutBetween(`bamboo_fence_rail_${ri}`, [-0.46 * S, ry, fenceZ], [0.46 * S, ry, fenceZ], 0.016 * S, matBambooNode, {
        parent: animGroup, embed: 0.01 * S, radialSeg: 10
      });
    }

    // Miniature Yukimi-Doro Stone Garden Lantern on -X, -Z corner (clamped strictly inside plinth)
    const lanX = -0.36 * S;
    const lanZ = -0.18 * S;
    const lanBaseY = L.plinthH - 0.01 * S;
    const lanPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.115 * S, 0], [0.105 * S, 0.042 * S], [0.062 * S, 0.072 * S],
      [0.056 * S, 0.175 * S], [0.105 * S, 0.215 * S], [0, 0.215 * S]
    ], 6, null, 28));
    const lanPed = markNamedPart(makeMesh('stone_lantern_pedestal', lanPedGeo, matStone));
    lanPed.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanPed);
    lanPedGeo.dispose();

    const fireBoxY = lanBaseY + 0.215 * S;
    const fireBoxH = 0.105 * S;
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, fireBoxH * 0.84, 0.088 * S, 0.016 * S, 1, 2.5));
    const fireCore = markNamedPart(makeMesh('stone_lantern_core', coreGeo, matLanternGlow, false));
    fireCore.position.set(lanX, fireBoxY + fireBoxH * 0.5, lanZ);
    animGroup.add(fireCore);
    coreGeo.dispose();

    const pillarGeo = makeRoundedBox(0.024 * S, fireBoxH + 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pil = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStoneDark);
        pil.position.set(lanX + sx * 0.058 * S, fireBoxY + fireBoxH * 0.5, lanZ + sz * 0.058 * S);
        animGroup.add(pil);
      }
    }
    pillarGeo.dispose();

    const roofY = fireBoxY + fireBoxH;
    const lanRoofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.165 * S, 0], [0.155 * S, 0.026 * S], [0.095 * S, 0.078 * S],
      [0.036 * S, 0.118 * S], [0.024 * S, 0.148 * S], [0, 0.158 * S]
    ], 6, null, 25)));
    const lanRoof = markNamedPart(makeMesh('stone_lantern_roof', lanRoofGeo, matStone));
    lanRoof.position.set(lanX, roofY - 0.008 * S, lanZ);
    animGroup.add(lanRoof);
    lanRoofGeo.dispose();
    lanternTopPos = [lanX, roofY + 0.152 * S, lanZ];

    // Plump vinyl moss pillows & grounded fern clumps
    const mossGeo = makeSmoothBlob(0.092 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.6, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.05, seed: 41 });
    for (const [mi, mx, mz, sc] of [
      [1, -0.26 * S, 0.14 * S, 0.95],
      [2, 0.28 * S, 0.16 * S, 0.85],
      [3, -0.34 * S, -0.02 * S, 0.78]
    ]) {
      const moss = makeMesh(`zen_moss_cushion_${mi}`, mossGeo, matMoss);
      moss.scale.set(sc, sc, sc);
      moss.position.set(mx, L.plinthH + 0.022 * S, mz);
      moss.rotation.y = mi * 1.1;
      animGroup.add(moss);
    }
    mossGeo.dispose();

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 19, baseColor: '#3B7A38', tipColor: '#8BC452' });
    const matFern = makeMat('mat_garden_fern', 'primary_surface', {
      map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02
    });
    for (const [gi, gx, gz, h] of [[1, 0.36 * S, -0.04 * S, 0.20 * S], [2, -0.22 * S, -0.32 * S, 0.18 * S]]) {
      const clump = makeGroundFoliageClump(`garden_fern_clump_${gi}`, matFern, {
        blades: 6, width: 0.095 * S, height: h, tiltDeg: 32
      });
      clump.position.set(gx, L.plinthH - 0.005 * S, gz);
      animGroup.add(clump);
    }
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('basin_center', animGroup, [0.02 * S, L.waterY + 0.01 * S, L.basinZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('spout_outlet', animGroup, [0, L.spoutTipY, L.spoutTipZ + 0.01 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('lantern_top', animGroup, lanternTopPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, basinMesh, feedStalk], {
    name: 'col_spout_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(rockerTube, {
    name: 'col_bamboo_rocker',
    type: 'box',
    parentNode: rockerPivot,
    layer: 'mechanism'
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