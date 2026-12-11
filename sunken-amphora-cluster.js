// Asset: sunken_amphora_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Diorama cluster of sunken Greco-Roman amphorae with porous reef rock, coiled rope, barnacles, coral, kelp & spilled treasure.
// All dimensions derived in strictLayout(L); zeroed static_diorama rig with day/night bioluminescent accents.

export const meta = {
  id: 'sunken_amphora_cluster',
  name: 'Sunken Amphora Cluster',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'loot_landmark', 'night_bioluminescence', 'customizable_colorway'],
  sceneTags: ['underwater', 'amphora', 'sunken', 'ruins', 'reef', 'coral', 'treasure', 'greco_roman', 'scatter', 'vinyl_chibi'],
  region: ['mediterranean'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front seabed approach anchor for placing diver props or companion scatter',
    top_stack: 'Crown of the hero amphora rim for attaching bubble emitters or status VFX',
    interior_socket: 'Spill mouth of the fallen amphora for spawning extra coins or glowing relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aegean_terracotta',
      options: ['aegean_terracotta', 'abyssal_jade', 'coral_gilded']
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    amphoraCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasCoralAndLoot: {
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
      label: 'Aegean Reef Cluster',
      values: { colorway: 'aegean_terracotta', accentColor: '', clusterSpread: 1.0, amphoraCount: 3, hasCoralAndLoot: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pair of Jars',
      values: { colorway: 'abyssal_jade', accentColor: '', clusterSpread: 0.8, amphoraCount: 2, hasCoralAndLoot: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Sunken Hoard',
      values: { colorway: 'coral_gilded', accentColor: '', clusterSpread: 1.25, amphoraCount: 4, hasCoralAndLoot: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Abyss',
      values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', clusterSpread: 1.05, amphoraCount: 3, hasCoralAndLoot: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Shipwreck Shards',
      values: { colorway: 'coral_gilded', accentColor: '#FF9E2C', clusterSpread: 1.15, amphoraCount: 4, hasCoralAndLoot: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'sunken_galley_anchor',
    'bioluminescent_coral_arch',
    'barnacle_treasure_coffer',
    'marble_column_ruin_fragment'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCurvedPatch, makeBeveledExtrude,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aegean_terracotta', 'abyssal_jade', 'coral_gilded'], 'aegean_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clusterSpread = clamp(options.clusterSpread, 0.8, 1.25, 1.0);
  const amphoraCount = clampInt(options.amphoraCount, 2, 4, 3);
  const hasCoralAndLoot = options.hasCoralAndLoot !== undefined ? Boolean(options.hasCoralAndLoot) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, clusterSpread, amphoraCount, hasCoralAndLoot, nightMode, scale: scaleVal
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
    aegean_terracotta: {
      clay: '#B86A4B', trim: '#8F4830', sand: '#DEC492', rock: '#6F7B82',
      coral: '#EB6B56', kelp: '#2F7D65', barnacle: '#E8E0CE', rope: '#9A805A',
      gold: '#E5B44A', glow: '#00E5FF'
    },
    abyssal_jade: {
      clay: '#5E8A82', trim: '#3D625E', sand: '#A6B5AE', rock: '#4B5A66',
      coral: '#C95B8B', kelp: '#266962', barnacle: '#D5DDD8', rope: '#766E59',
      gold: '#D8A94E', glow: '#00E5FF'
    },
    coral_gilded: {
      clay: '#C98356', trim: '#6B4236', sand: '#E6CC9B', rock: '#7A7974',
      coral: '#F07D4F', kelp: '#3D8C63', barnacle: '#F0E8D8', rope: '#A68960',
      gold: '#F2C04B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aegean_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sp = clusterSpread;
  const rSand = 0.74 * sp * S;
  const sandH = 0.13 * S;
  const rHeroBelly = 0.205 * S;
  const heroH = 0.86 * S;
  const heroX = -0.05 * sp * S;
  const heroZ = -0.04 * sp * S;
  const rFallenBelly = 0.175 * S;
  const fallenH = 0.64 * S;
  const fallenX = 0.28 * sp * S;
  const fallenZ = 0.17 * sp * S;
  const rMidBelly = 0.155 * S;
  const midH = 0.58 * S;
  const midX = 0.24 * sp * S;
  const midZ = -0.25 * sp * S;
  const rBrokenBelly = 0.155 * S;
  const brokenX = -0.31 * sp * S;
  const brokenZ = 0.23 * sp * S;
  const rockX = -0.34 * sp * S;
  const rockZ = -0.24 * sp * S;

  const L = strictLayout({
    S, sp, rSand, sandH,
    rHeroBelly, heroH, heroX, heroZ, heroTopY: sandH * 0.45 + heroH * 0.96,
    rFallenBelly, fallenH, fallenX, fallenZ,
    fallenMouthX: fallenX + 0.24 * S, fallenMouthY: sandH + 0.12 * S, fallenMouthZ: fallenZ + 0.22 * S,
    rMidBelly, midH, midX, midZ,
    rBrokenBelly, brokenX, brokenZ,
    rockX, rockZ,
    amphoraCount, hasCoralAndLoot
  });

  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matRock = makeMat('mat_reef_limestone', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matClay = makeMat('mat_amphora_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.72, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matClayTrim = makeMat('mat_amphora_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.04
  });
  const matRope = makeMat('mat_sunken_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.78, metalness: 0.02
  });
  const matCoral = makeMat('mat_reef_coral', 'organic_skin', {
    color: pal.coral, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
  });
  const matKelp = makeMat('mat_sea_kelp', 'organic_skin', {
    color: pal.kelp, roughness: 0.42, metalness: 0.04
  });
  const matGold = makeMat('mat_sunken_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_abyssal_pearl_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aegean_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_reef_limestone) matByName.mat_reef_limestone.color.set(p.rock);
    if (matByName.mat_amphora_clay) matByName.mat_amphora_clay.color.set(p.clay);
    if (matByName.mat_amphora_trim) matByName.mat_amphora_trim.color.set(p.trim);
    if (matByName.mat_sunken_rope) matByName.mat_sunken_rope.color.set(p.rope);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_reef_coral) matByName.mat_reef_coral.color.set(p.coral);
    if (matByName.mat_sea_kelp) matByName.mat_sea_kelp.color.set(p.kelp);
    if (matByName.mat_sunken_gold) matByName.mat_sunken_gold.color.set(p.gold);
    if (matByName.mat_abyssal_pearl_glow) {
      matByName.mat_abyssal_pearl_glow.color.set(gHex);
      setDayEmissive(matByName.mat_abyssal_pearl_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_abyssal_pearl_glow, gHex, 1.45);
    }
  });

  // 1. Seabed Sand Mound & Porous Limestone Reef Boulder
  const sandGeo = makeLatheProfile([
    [0, 0],
    [L.rSand, 0],
    [L.rSand * 0.96, L.sandH * 0.35],
    [L.rSand * 0.80, L.sandH * 0.72],
    [L.rSand * 0.52, L.sandH * 0.94],
    [L.rSand * 0.22, L.sandH],
    [0, L.sandH * 0.98]
  ], lodSeg(24, 16), [1.06, 1.0, 0.94]);
  const sandMesh = markNamedPart(makeMesh('seabed_sand_mound', sandGeo, matSand));
  animGroup.add(sandMesh);
  sandGeo.dispose();

  const reefRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { op: 'add', pos: [0, 0.14 * S, 0], r: [0.24 * S, 0.20 * S, 0.22 * S] },
    { op: 'add', pos: [-0.10 * S, 0.26 * S, -0.05 * S], r: [0.16 * S, 0.18 * S, 0.15 * S] },
    { op: 'add', pos: [0.12 * S, 0.10 * S, -0.08 * S], r: [0.15 * S, 0.12 * S, 0.14 * S] },
    { op: 'sub', pos: [0.06 * S, 0.22 * S, 0.12 * S], r: 0.085 * S },
    { op: 'sub', pos: [-0.14 * S, 0.18 * S, 0.08 * S], r: 0.072 * S }
  ], { resolution: 22, blend: 0.09 * S, noiseAmp: 0.025 * S, noiseFreq: 4.5, seed: 19 })));
  const reefRock = markNamedPart(makeMesh('reef_limestone_boulder', reefRockGeo, matRock));
  reefRock.position.set(L.rockX, L.sandH * 0.45, L.rockZ);
  reefRock.rotation.set(0.05, 0.42, -0.06);
  animGroup.add(reefRock);
  reefRockGeo.dispose();

  const cobbleGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 31 });
  for (const [ci, cx, cz, sc] of [
    [1, -0.44 * sp * S, 0.02 * sp * S, 1.05],
    [2, 0.05 * sp * S, 0.44 * sp * S, 0.85],
    [3, 0.46 * sp * S, -0.08 * sp * S, 0.92]
  ]) {
    const cob = makeMesh(`seabed_cobble_${ci}`, cobbleGeo, matRock);
    cob.position.set(cx, L.sandH * 0.55, cz);
    cob.scale.setScalar(sc);
    cob.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
    animGroup.add(cob);
  }
  cobbleGeo.dispose();

  // 2. Hero Tall Greco-Roman Amphora (Leaning Heroically Against Reef Rock)
  const heroGroup = makeGroup('amphora_hero_group');
  heroGroup.position.set(L.heroX, L.sandH * 0.48, L.heroZ);
  heroGroup.rotation.set(0.09, 0.34, -0.13);
  animGroup.add(heroGroup);

  const rHB = L.rHeroBelly;
  const hH = L.heroH;
  const heroBodyGeo = makeLatheProfile([
    [0, 0],
    [rHB * 0.24, 0],
    [rHB * 0.30, hH * 0.08],
    [rHB * 0.58, hH * 0.24],
    [rHB * 0.90, hH * 0.42],
    [rHB * 1.00, hH * 0.54],
    [rHB * 0.94, hH * 0.65],
    [rHB * 0.64, hH * 0.74],
    [rHB * 0.36, hH * 0.80],
    [rHB * 0.33, hH * 0.89],
    [rHB * 0.44, hH * 0.94],
    [rHB * 0.52, hH * 0.98],
    [rHB * 0.46, hH * 1.00],
    [rHB * 0.31, hH * 0.99],
    [rHB * 0.26, hH * 0.90],
    [0, hH * 0.88]
  ], lodSeg(22, 14));
  const heroBody = markNamedPart(makeMesh('amphora_hero_body', heroBodyGeo, matClay));
  heroGroup.add(heroBody);
  heroBodyGeo.dispose();

  const heroBandGeo = makeLatheProfile([
    [rHB * 0.92, hH * 0.46],
    [rHB * 1.035, hH * 0.48],
    [rHB * 1.045, hH * 0.55],
    [rHB * 1.025, hH * 0.60],
    [rHB * 0.91, hH * 0.62]
  ], lodSeg(22, 14));
  const heroBand = makeMesh('amphora_hero_glaze_band', heroBandGeo, matClayTrim);
  heroGroup.add(heroBand);
  heroBandGeo.dispose();

  const heroCollar = makeMesh('amphora_hero_neck_ring', new THREE.TorusGeometry(rHB * 0.36, 0.015 * S, 8, 18), matClayTrim);
  heroCollar.rotation.x = Math.PI * 0.5;
  heroCollar.position.set(0, hH * 0.79, 0);
  heroGroup.add(heroCollar);

  for (const sgn of [-1, 1]) {
    const hPts = [
      [sgn * rHB * 0.74, hH * 0.66, 0],
      [sgn * rHB * 1.06, hH * 0.74, 0],
      [sgn * rHB * 1.04, hH * 0.88, 0],
      [sgn * rHB * 0.72, hH * 0.94, 0],
      [sgn * rHB * 0.30, hH * 0.91, 0]
    ];
    const hGeo = makeTaperedTube(hPts, [0.022 * S, 0.025 * S, 0.023 * S, 0.021 * S, 0.020 * S], 14, 8, {
      profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1]
    });
    const handle = makeMesh(`amphora_hero_handle_${sgn > 0 ? 'l' : 'r'}`, hGeo, matClayTrim);
    heroGroup.add(handle);
    hGeo.dispose();
  }

  const ropeGeo = wrapRibbonOnSurface((y) => {
    const t = (y - hH * 0.74) / (hH * 0.14);
    return rHB * (0.62 - 0.27 * Math.max(0, Math.min(1, t)));
  }, hH * 0.74, hH * 0.87, {
    turns: 3.2, samples: 40, thickness: 0.016 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round'
  });
  const ropeMesh = markNamedPart(makeMesh('amphora_hero_rope_wrap', ropeGeo, matRope));
  heroGroup.add(ropeMesh);
  ropeGeo.dispose();

  const matMedallion = makeCanvasDecal('mat_amphora_motif_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: pal.trim, primaryColor: '#F2E5C6', accentColor: pal.gold
    });
  }, { width: 512, height: 512, roughness: 0.50, metalness: 0.10, clipCircle: true });
  mountSurfaceDecal('amphora_hero_motif', heroBody, matMedallion, [rHB * 0.72, rHB * 0.72], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, hH * 0.04],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: heroGroup
  });

  // 3. Fallen Wine Amphora (Spilling Out Onto Seabed)
  const fallenGroup = makeGroup('amphora_fallen_group');
  fallenGroup.position.set(L.fallenX, L.sandH + L.rFallenBelly * 0.56, L.fallenZ);
  fallenGroup.rotation.set(1.36, 0.72, 0.18);
  animGroup.add(fallenGroup);

  const rFB = L.rFallenBelly;
  const fH = L.fallenH;
  const fallenBodyGeo = makeLatheProfile([
    [0, -fH * 0.45],
    [rFB * 0.28, -fH * 0.45],
    [rFB * 0.74, -fH * 0.26],
    [rFB * 1.00, -fH * 0.04],
    [rFB * 0.92, fH * 0.16],
    [rFB * 0.52, fH * 0.30],
    [rFB * 0.36, fH * 0.42],
    [rFB * 0.50, fH * 0.52],
    [rFB * 0.44, fH * 0.55],
    [rFB * 0.30, fH * 0.53],
    [rFB * 0.25, fH * 0.40],
    [0, fH * 0.36]
  ], lodSeg(20, 12));
  const fallenBody = markNamedPart(makeMesh('amphora_fallen_body', fallenBodyGeo, matClay));
  fallenGroup.add(fallenBody);
  fallenBodyGeo.dispose();

  for (const sgn of [-1, 1]) {
    const fPts = [
      [sgn * rFB * 0.72, fH * 0.16, 0],
      [sgn * rFB * 1.02, fH * 0.28, 0],
      [sgn * rFB * 0.92, fH * 0.44, 0],
      [sgn * rFB * 0.32, fH * 0.46, 0]
    ];
    const fhGeo = makeTaperedTube(fPts, 0.019 * S, 12, 8, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, 1] });
    fallenGroup.add(makeMesh(`amphora_fallen_handle_${sgn > 0 ? 'l' : 'r'}`, fhGeo, matClayTrim));
    fhGeo.dispose();
  }

  // 4. Optional Third Corked Oil Amphora (amphoraCount >= 3)
  if (L.amphoraCount >= 3) {
    const midGroup = makeGroup('amphora_corked_group');
    midGroup.position.set(L.midX, L.sandH * 0.52, L.midZ);
    midGroup.rotation.set(-0.16, -0.55, 0.15);
    animGroup.add(midGroup);

    const rMB = L.rMidBelly;
    const mH = L.midH;
    const midGeo = makeLatheProfile([
      [0, 0],
      [rMB * 0.32, 0],
      [rMB * 0.78, mH * 0.22],
      [rMB * 1.00, mH * 0.46],
      [rMB * 0.84, mH * 0.68],
      [rMB * 0.42, mH * 0.80],
      [rMB * 0.38, mH * 0.90],
      [rMB * 0.52, mH * 0.97],
      [rMB * 0.42, mH * 1.00],
      [rMB * 0.28, mH * 0.96],
      [0, mH * 0.90]
    ], lodSeg(18, 12));
    midGroup.add(markNamedPart(makeMesh('amphora_corked_body', midGeo, matClayTrim)));
    midGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, mH * 0.88],
      [rMB * 0.28, mH * 0.88],
      [rMB * 0.33, mH * 1.04],
      [rMB * 0.26, mH * 1.07],
      [0, mH * 1.08]
    ], 12);
    midGroup.add(makeMesh('amphora_wax_stopper', corkGeo, matRope));
    corkGeo.dispose();

    for (const sgn of [-1, 1]) {
      const mPts = [
        [sgn * rMB * 0.72, mH * 0.66, 0],
        [sgn * rMB * 1.04, mH * 0.78, 0],
        [sgn * rMB * 0.88, mH * 0.92, 0],
        [sgn * rMB * 0.34, mH * 0.91, 0]
      ];
      const mhGeo = makeTaperedTube(mPts, 0.017 * S, 10, 7, { profile: 'round' });
      midGroup.add(makeMesh(`amphora_corked_handle_${sgn > 0 ? 'l' : 'r'}`, mhGeo, matClay));
      mhGeo.dispose();
    }
  }

  // 5. Optional Fourth Shattered Amphora & Potsherds (amphoraCount >= 4)
  if (L.amphoraCount >= 4) {
    const brkGroup = makeGroup('amphora_shattered_group');
    brkGroup.position.set(L.brokenX, L.sandH * 0.42, L.brokenZ);
    brkGroup.rotation.set(0.32, -0.88, 0.26);
    animGroup.add(brkGroup);

    const rBB = L.rBrokenBelly;
    const brkGeo = makeLatheProfile([
      [0, 0],
      [rBB * 0.28, 0],
      [rBB * 0.72, 0.14 * S],
      [rBB * 0.98, 0.30 * S],
      [rBB * 0.94, 0.39 * S],
      [rBB * 0.80, 0.39 * S],
      [rBB * 0.82, 0.28 * S],
      [rBB * 0.56, 0.14 * S],
      [0, 0.06 * S]
    ], lodSeg(18, 12));
    brkGroup.add(markNamedPart(makeMesh('amphora_shattered_base', brkGeo, matClay)));
    brkGeo.dispose();

    const shardGeo = makeCurvedPatch(0.16 * S, 0.13 * S, 0.018 * S, 3.2 / S, 1.4 / S, { segX: 8, segY: 6, oval: 0.55 });
    for (const [si, sx, sz, ry, rz] of [
      [1, L.brokenX - 0.12 * S, L.brokenZ + 0.16 * S, 0.8, 0.45],
      [2, L.brokenX + 0.14 * S, L.brokenZ + 0.19 * S, -1.1, -0.35]
    ]) {
      const shard = makeMesh(`terracotta_potsherd_${si}`, shardGeo, matClayTrim);
      shard.position.set(sx, L.sandH * 0.78, sz);
      shard.rotation.set(1.25, ry, rz);
      animGroup.add(shard);
    }
    shardGeo.dispose();
  }

  // 6. Calcareous Barnacle Clusters (Always Present for Underwater Storytelling)
  const barnacleGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.018 * S],
    [0.018 * S, 0.030 * S],
    [0.011 * S, 0.028 * S],
    [0.008 * S, 0.014 * S],
    [0, 0.012 * S]
  ], 9);
  for (const [bi, host, bx, by, bz, rx, rz, sc] of [
    [1, heroGroup, -rHB * 0.88, hH * 0.58, 0.05 * S, 0.3, 1.15, 1.15],
    [2, heroGroup, -rHB * 0.76, hH * 0.65, 0.11 * S, 0.4, 0.95, 0.85],
    [3, heroGroup, rHB * 0.66, hH * 0.34, -0.11 * S, -0.35, -1.10, 0.95],
    [4, animGroup, L.rockX + 0.14 * S, L.sandH + 0.18 * S, L.rockZ + 0.13 * S, 0.45, -0.4, 1.20],
    [5, animGroup, L.rockX + 0.06 * S, L.sandH + 0.25 * S, L.rockZ + 0.11 * S, 0.32, -0.25, 0.88]
  ]) {
    const barn = makeMesh(`barnacle_cluster_${bi}`, barnacleGeo, matBarnacle);
    barn.position.set(bx, by, bz);
    barn.rotation.set(rx, 0.4 * bi, rz);
    barn.scale.setScalar(sc);
    host.add(barn);
  }
  barnacleGeo.dispose();

  // 7. Optional Staghorn Coral, Kelp Fronds, Giant Pearl Clam & Spilled Gold Hoard
  if (L.hasCoralAndLoot) {
    const coralGeo = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [-0.04 * S, 0.20 * S, -0.02 * S], r: [0.048 * S, 0.036 * S] },
      { op: 'add', a: [-0.03 * S, 0.14 * S, -0.01 * S], b: [-0.17 * S, 0.32 * S, 0.04 * S], r: [0.034 * S, 0.024 * S] },
      { op: 'add', a: [-0.03 * S, 0.17 * S, -0.02 * S], b: [0.11 * S, 0.35 * S, -0.06 * S], r: [0.032 * S, 0.022 * S] },
      { op: 'add', a: [-0.11 * S, 0.24 * S, 0.02 * S], b: [-0.09 * S, 0.40 * S, -0.05 * S], r: [0.026 * S, 0.018 * S] }
    ], { resolution: 20, blend: 0.032 * S, noiseAmp: 0.008 * S, seed: 47 });
    const coralMesh = markNamedPart(makeMesh('staghorn_coral_branch', coralGeo, matCoral));
    coralMesh.position.set(L.rockX - 0.08 * S, L.sandH + 0.24 * S, L.rockZ - 0.02 * S);
    coralMesh.rotation.set(0.08, 0.35, 0.10);
    animGroup.add(coralMesh);
    coralGeo.dispose();

    const polypGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const [pi, px, py, pz] of [
      [1, -0.17 * S, 0.32 * S, 0.04 * S],
      [2, 0.11 * S, 0.35 * S, -0.06 * S],
      [3, -0.09 * S, 0.40 * S, -0.05 * S]
    ]) {
      const polyp = makeMesh(`coral_biolum_tip_${pi}`, polypGeo, matGlow, false);
      polyp.position.set(px, py, pz);
      coralMesh.add(polyp);
    }
    polypGeo.dispose();

    const kelpSpecs = [
      { id: 1, x: L.rockX + 0.10 * S, z: L.rockZ - 0.18 * S, h: 0.72 * S, leanX: -0.08 * S, leanZ: -0.06 * S },
      { id: 2, x: L.rockX + 0.22 * S, z: L.rockZ - 0.14 * S, h: 0.56 * S, leanX: 0.09 * S, leanZ: -0.04 * S },
      { id: 3, x: L.heroX - 0.22 * S, z: L.heroZ - 0.18 * S, h: 0.64 * S, leanX: -0.06 * S, leanZ: 0.05 * S }
    ];
    for (const k of kelpSpecs) {
      const kPts = [
        [0, 0, 0],
        [k.leanX * 0.4, k.h * 0.33, k.leanZ * 0.4 + 0.03 * S],
        [-k.leanX * 0.3, k.h * 0.68, k.leanZ * 0.8 - 0.03 * S],
        [k.leanX, k.h, k.leanZ]
      ];
      const kGeo = makeTaperedTube(kPts, [0.018 * S, 0.028 * S, 0.024 * S, 0.008 * S], 14, 6, {
        profile: 'ribbon', aspect: 2.5, normalHint: [0, 0, 1]
      });
      const kelp = makeMesh(`sea_kelp_frond_${k.id}`, kGeo, matKelp);
      kelp.position.set(k.x, L.sandH * 0.72, k.z);
      animGroup.add(kelp);
      kGeo.dispose();
    }

    // Spilled Gold Coins Pouring from Fallen Amphora
    const coinMoundGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.10, seed: 53
    });
    const coinMound = markNamedPart(makeMesh('spilled_gold_hoard', coinMoundGeo, matGold));
    coinMound.position.set(L.fallenMouthX, L.sandH * 0.86, L.fallenMouthZ);
    animGroup.add(coinMound);
    coinMoundGeo.dispose();

    const coinGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.008 * S, 10);
    for (const [gi, dx, dz] of [[1, 0.08 * S, 0.09 * S], [2, -0.09 * S, 0.10 * S], [3, 0.13 * S, -0.02 * S]]) {
      const coin = makeMesh(`sunken_gold_coin_${gi}`, coinGeo, matGold);
      coin.position.set(L.fallenMouthX + dx, L.sandH * 0.84, L.fallenMouthZ + dz);
      coin.rotation.set(0.12 * gi, 0.7 * gi, -0.08 * gi);
      animGroup.add(coin);
    }
    coinGeo.dispose();

    // Giant Pearl Clam Nestled at Front-Center
    const clamGroup = makeGroup('giant_pearl_clam_group');
    clamGroup.position.set(-0.04 * sp * S, L.sandH * 0.90, 0.34 * sp * S);
    clamGroup.rotation.set(0.06, -0.22, 0.04);
    animGroup.add(clamGroup);

    const shellGeo = makeCurvedPatch(0.20 * S, 0.16 * S, 0.022 * S, 4.0 / S, 3.6 / S, { segX: 10, segY: 8, oval: 0.88 });
    const botShell = markNamedPart(makeMesh('clam_shell_lower', shellGeo, matBarnacle));
    botShell.rotation.x = Math.PI * 0.52;
    botShell.position.set(0, 0.025 * S, 0);
    const topShell = makeMesh('clam_shell_upper', shellGeo, matBarnacle);
    topShell.rotation.x = -0.32;
    topShell.position.set(0, 0.095 * S, -0.055 * S);
    clamGroup.add(botShell, topShell);
    shellGeo.dispose();

    const pearlMesh = markNamedPart(makeMesh('bioluminescent_pearl', new THREE.SphereGeometry(0.036 * S, 14, 12), matGlow, false));
    pearlMesh.position.set(0, 0.052 * S, 0.008 * S);
    clamGroup.add(pearlMesh);

    // Chunky 5-Arm Vinyl Starfish on Limestone Boulder
    const starPts = [];
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const r = (i % 2 === 0 ? 0.085 : 0.036) * S;
      starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.024 * S, 0.009 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const starfish = markNamedPart(makeMesh('vinyl_starfish', starGeo, matCoral));
    starfish.position.set(L.rockX + 0.02 * S, L.sandH + 0.32 * S, L.rockZ + 0.06 * S);
    starfish.rotation.set(0.45, 0.3, -0.35);
    animGroup.add(starfish);
    starGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Colliders
  addSocket('front_entry', animGroup, [0, L.sandH * 0.65, L.rSand * 0.85], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.heroX, L.heroTopY, L.heroZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.fallenMouthX, L.fallenMouthY, L.fallenMouthZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(sandMesh, {
    name: 'col_seabed_mound',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(animGroup, {
    name: 'col_amphora_cluster_bounds',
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