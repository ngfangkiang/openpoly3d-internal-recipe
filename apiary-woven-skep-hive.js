// Asset: apiary_woven_skep_hive | Pack: farm | OpenPoly3D V1.0 Recipe
// Traditional coiled-straw woven skep beehive on a timber bench with optional rain shelter, honey jar & bee smoker.
// 2.000 x 2.000 m grid-locked farm diorama tile (static_diorama) with day/night brass apiary lantern.

export const meta = {
  id: 'apiary_woven_skep_hive',
  name: 'Apiary Woven Skep Hive',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'farm_production', 'night_lantern', 'equippable_sockets'],
  sceneTags: ['farm', 'apiary', 'beehive', 'skep', 'honey', 'meadow', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stepping-stone approach for beekeeper interaction or harvest crates',
    roof_mount: 'Top center of shelter ridge or hero skep crown for weathervane or bee swarm VFX',
    tile_center: 'Center of the 2m farm apiary tile for ambient pollen or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_meadow',
      options: ['golden_meadow', 'heather_orchard', 'autumn_clover']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hiveHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.76,
      step: 0.04
    },
    skepCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasTimberShelter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Meadow Apiary',
      values: { colorway: 'golden_meadow', accentColor: '', hiveHeight: 0.64, skepCount: 2, hasTimberShelter: true, nightMode: false }
    },
    compact_min: {
      label: 'Single Open-Air Skep',
      values: { colorway: 'golden_meadow', accentColor: '', hiveHeight: 0.52, skepCount: 1, hasTimberShelter: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Heather Double Apiary',
      values: { colorway: 'heather_orchard', accentColor: '', hiveHeight: 0.76, skepCount: 2, hasTimberShelter: true, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Lit Autumn Apiary',
      values: { colorway: 'autumn_clover', accentColor: '#FF9E2C', hiveHeight: 0.68, skepCount: 2, hasTimberShelter: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Sheltered Single Skep',
      values: { colorway: 'heather_orchard', accentColor: '#FFBE42', hiveHeight: 0.60, skepCount: 1, hasTimberShelter: true, nightMode: false }
    }
  },
  relatedAssets: [
    'farm_wooden_honey_press',
    'farm_wildflower_planter_bed',
    'farm_rustic_apple_cart',
    'farm_timber_garden_shed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_meadow', 'heather_orchard', 'autumn_clover'], 'golden_meadow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hiveHeight = clamp(options.hiveHeight, 0.52, 0.76, 0.64);
  const skepCount = clampInt(options.skepCount, 1, 2, 2);
  const hasTimberShelter = options.hasTimberShelter !== undefined ? Boolean(options.hasTimberShelter) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, hiveHeight, skepCount, hasTimberShelter, nightMode });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    golden_meadow: {
      turf: '#59A647', soil: '#7A593B', straw: '#DFB662', strawBind: '#A47738',
      timber: '#875A34', shingle: '#664831', stone: '#818A94', cloth: '#C93B4B',
      blossom: '#FFE066', honey: '#E89B25', glow: '#FF9E2C'
    },
    heather_orchard: {
      turf: '#4C9448', soil: '#6C5038', straw: '#D6AE60', strawBind: '#936B36',
      timber: '#734C2E', shingle: '#3F5D4E', stone: '#76808B', cloth: '#8B5EA8',
      blossom: '#D28CE8', honey: '#DF8E22', glow: '#FFBE42'
    },
    autumn_clover: {
      turf: '#7C963E', soil: '#724E32', straw: '#D49E48', strawBind: '#8E5F2A',
      timber: '#694226', shingle: '#7E412C', stone: '#7D7A74', cloth: '#D46E2A',
      blossom: '#FF9852', honey: '#D97B1E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_meadow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    tileSize: 2.0,
    baseH: 0.10,
    benchW: 1.18,
    benchD: 0.56,
    benchZ: -0.06,
    benchTopY: 0.50,
    benchDeckH: 0.065,
    hiveH: hiveHeight,
    rHero: 0.245,
    rComp: 0.185,
    postX: 0.69,
    postZ: -0.06,
    roofW: 1.72,
    roofD: 1.10,
    pitchH: 0.42,
    roofThick: 0.064,
    roofSag: 0.032,
    roofBaseY: 0.50 + hiveHeight + 0.15,
    roofTopY: 0.50 + hiveHeight + 0.15 + 0.42 + 0.08,
    smooth: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
  });

  const matTurf = makeMat('mat_apiary_turf', 'primary_surface', {
    color: pal.turf, roughness: 0.88, metalness: 0.02, aoBottom: 0.72, aoTop: 1.04
  });
  const matSoil = makeMat('mat_apiary_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02
  });
  const matStraw = makeMat('mat_skep_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket',
    aoBottom: 0.70, aoTop: 1.05
  });
  const matStrawBind = makeMat('mat_skep_binding', 'secondary_trim', {
    color: pal.strawBind, roughness: 0.80, metalness: 0.02, microKind: 'woven_basket'
  });
  const matTimber = makeMat('mat_apiary_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matShingle = makeMat('mat_apiary_shingle', 'secondary_trim', {
    color: pal.shingle, roughness: 0.68, metalness: 0.04, microKind: 'roof_tiles'
  });
  const matStone = makeMat('mat_apiary_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02
  });
  const matCloth = makeMat('mat_apiary_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBlossom = makeMat('mat_apiary_blossom', 'cloth_accent', {
    color: pal.blossom, roughness: 0.56, metalness: 0.02
  });
  const matBrass = makeMat('mat_apiary_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_apiary_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVoid = makeMat('mat_skep_void', 'secondary_trim', {
    color: '#23170D', roughness: 0.92, metalness: 0.0
  });
  const matHoney = makeMat('mat_apiary_honey', 'primary_surface', {
    color: pal.honey, roughness: 0.12, metalness: 0.06,
    emissive: pal.honey, emissiveIntensity: nightMode ? 0.22 : 0.04,
    dayEmissive: pal.honey, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.honey, nightEmissiveIntensity: 0.22
  });
  const matGlass = makeMat('mat_apiary_glass', 'glass_clear', {
    color: '#FFF5DC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_apiary_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_meadow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_apiary_turf) matByName.mat_apiary_turf.color.set(p.turf);
    if (matByName.mat_apiary_soil) matByName.mat_apiary_soil.color.set(p.soil);
    if (matByName.mat_skep_straw) matByName.mat_skep_straw.color.set(p.straw);
    if (matByName.mat_skep_binding) matByName.mat_skep_binding.color.set(p.strawBind);
    if (matByName.mat_apiary_timber) matByName.mat_apiary_timber.color.set(p.timber);
    if (matByName.mat_apiary_shingle) matByName.mat_apiary_shingle.color.set(p.shingle);
    if (matByName.mat_apiary_stone) matByName.mat_apiary_stone.color.set(p.stone);
    if (matByName.mat_apiary_cloth) matByName.mat_apiary_cloth.color.set(p.cloth);
    if (matByName.mat_apiary_blossom) matByName.mat_apiary_blossom.color.set(p.blossom);
    if (matByName.mat_apiary_honey) {
      matByName.mat_apiary_honey.color.set(p.honey);
      setDayEmissive(matByName.mat_apiary_honey, p.honey, 0.04);
      setNightEmissive(matByName.mat_apiary_honey, p.honey, 0.22);
    }
    if (matByName.mat_apiary_lantern_glow) {
      matByName.mat_apiary_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_apiary_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_apiary_lantern_glow, gHex, 1.45);
    }
  });

  // 1. 2.000 x 2.000 m Grid-Locked Farm Turf Plinth + Soil Edge
  const plinthGeo = makeRoundedBox(L.tileSize, L.baseH, L.tileSize, 0.016, {
    segments: 2, smoothness: L.smooth, flatAxes: ['x', 'z']
  });
  const plinthMesh = markNamedPart(makeMesh('apiary_turf_plinth', plinthGeo, matTurf));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const soilBandGeo = makeRoundedBox(L.tileSize - 0.024, L.baseH * 0.48, L.tileSize - 0.024, 0.012, {
    segments: 1, smoothness: 2.5, flatAxes: ['x', 'z']
  });
  const soilBand = makeMesh('apiary_soil_rim', soilBandGeo, matSoil);
  soilBand.position.set(0, L.baseH * 0.24, 0);
  animGroup.add(soilBand);
  soilBandGeo.dispose();

  // Stepping stones leading to bench
  const stoneSpecs = [
    [1, -0.10, 0.44, 0.16, 0.12, 0.18],
    [2, 0.14, 0.62, 0.14, 0.11, -0.25],
    [3, -0.06, 0.78, 0.15, 0.12, 0.12]
  ];
  for (const [si, sx, sz, rx, rz, ry] of stoneSpecs) {
    const sGeo = makeSmoothBlob(rx, {
      wSeg: 10, hSeg: 6, amp: 0.08, freq: 2.4, scaleX: 1.0, scaleY: 0.24, scaleZ: rz / rx, seed: 10 + si
    });
    const st = makeMesh(`stepping_stone_${si}`, sGeo, matStone);
    st.position.set(sx, L.baseH + 0.008, sz);
    st.rotation.y = ry;
    animGroup.add(st);
    sGeo.dispose();
  }

  // 2. Rustic Split-Rail Back Fence (Frames back_34 view, strictly inside ±0.86 m)
  const fenceGroup = makeGroup('apiary_back_fence');
  animGroup.add(fenceGroup);
  const fPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.54, 0.085, 0.016, 2, L.smooth, 0.88));
  for (const [fi, fx] of [[1, -0.76], [2, 0.0], [3, 0.76]]) {
    const fp = makeMesh(`fence_post_${fi}`, fPostGeo, matTimber);
    fp.position.set(fx, L.baseH + 0.25, -0.78);
    fp.rotation.z = (rand() - 0.5) * 0.05;
    fenceGroup.add(fp);
  }
  fPostGeo.dispose();
  makeStrutBetween('fence_rail_top', [-0.82, L.baseH + 0.42, -0.755], [0.82, L.baseH + 0.41, -0.755], 0.028, matTimber, { parent: fenceGroup, embed: 0.01 });
  makeStrutBetween('fence_rail_bot', [-0.82, L.baseH + 0.23, -0.765], [0.82, L.baseH + 0.24, -0.765], 0.026, matTimber, { parent: fenceGroup, embed: 0.01 });

  // 3. Timber Skep Bench (Hacking Stand)
  const benchGroup = markNamedPart(makeGroup('apiary_skep_bench'));
  animGroup.add(benchGroup);

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.benchDeckH, L.benchD, 0.016, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('bench_deck', deckGeo, matTimber));
  deckMesh.position.set(0, L.benchTopY - L.benchDeckH * 0.5, L.benchZ);
  benchGroup.add(deckMesh);
  deckGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.14, 0.082, 0.036, 0.008, 1, 2.5));
  const apronMesh = makeMesh('bench_front_apron', apronGeo, matTimber);
  apronMesh.position.set(0, L.benchTopY - L.benchDeckH - 0.034, L.benchZ + L.benchD * 0.5 - 0.048);
  benchGroup.add(apronMesh);
  apronGeo.dispose();

  const legH = L.benchTopY - L.benchDeckH - L.baseH + 0.04;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, legH, 0.088, 0.014, 2, L.smooth, 0.90));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const leg = makeMesh(`bench_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legGeo, matTimber);
      leg.position.set(sx * (L.benchW * 0.5 - 0.11), L.baseH + legH * 0.5 - 0.02, L.benchZ + sz * (L.benchD * 0.5 - 0.095));
      benchGroup.add(leg);
    }
    makeStrutBetween(
      `bench_side_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.benchW * 0.5 - 0.11), L.baseH + 0.14, L.benchZ - L.benchD * 0.5 + 0.095],
      [sx * (L.benchW * 0.5 - 0.11), L.baseH + 0.14, L.benchZ + L.benchD * 0.5 - 0.095],
      0.028, matTimber, { parent: benchGroup, embed: 0.02 }
    );
  }
  legGeo.dispose();
  makeStrutBetween(
    'bench_long_stretcher',
    [-(L.benchW * 0.5 - 0.11), L.baseH + 0.16, L.benchZ],
    [L.benchW * 0.5 - 0.11, L.baseH + 0.16, L.benchZ],
    0.030, matTimber, { parent: benchGroup, embed: 0.02 }
  );

  // 512px Apiary Honeycomb Crest Plaque mounted on front bench apron
  const matPlaqueDecal = makeCanvasDecal('mat_apiary_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2B83B';
    const drawHex = (cx, cy, r) => {
      ctx2d.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const px = cx + Math.cos(a) * r;
        const py = cy + Math.sin(a) * r;
        if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
      }
      ctx2d.closePath();
      ctx2d.fill();
    };
    drawHex(72, h * 0.5, 22);
    drawHex(w - 72, h * 0.5, 22);
    ctx2d.fillStyle = '#FFF4D6';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APIARY', w * 0.5, h * 0.52, w - 190);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('apiary_bench_plaque', apronMesh, matPlaqueDecal, [0.34, 0.068], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: benchGroup
  });

  // 4. Coiled Woven Straw Skep Builder
  const buildSkep = (idx, cx, cz, rSkep, hSkep) => {
    const skepGroup = markNamedPart(makeGroup(`woven_skep_${idx}`));
    skepGroup.position.set(cx, L.benchTopY - 0.010, cz);
    animGroup.add(skepGroup);

    const coils = 8;
    const steps = coils * 4;
    const profilePts = [[0, 0], [rSkep * 0.90, 0]];
    const evalSkepRadius = (u) => {
      const dome = Math.pow(Math.max(0.0, Math.cos(u * Math.PI * 0.485)), 0.62);
      const belly = 1.0 + 0.06 * Math.sin(u * Math.PI);
      return Math.max(0.022, rSkep * dome * belly);
    };
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const y = u * (hSkep * 0.95);
      const baseR = evalSkepRadius(u);
      const coilWave = Math.sin(u * coils * Math.PI * 2) * (0.014 * (1 - u * 0.45));
      profilePts.push([Math.max(0.018, baseR + coilWave), y]);
    }
    profilePts.push([0, hSkep]);

    const bodyGeo = makeLatheProfile(profilePts, 24);
    const bodyMesh = markNamedPart(makeMesh(`skep_${idx}_body`, bodyGeo, matStraw));
    skepGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Crown braided top knot
    const knotPts = [
      [0, 0], [rSkep * 0.24, 0.004], [rSkep * 0.26, 0.028],
      [rSkep * 0.16, 0.052], [rSkep * 0.08, 0.072], [0, 0.076]
    ];
    const knotGeo = makeLatheProfile(knotPts, 14);
    const knotMesh = makeMesh(`skep_${idx}_crown_knot`, knotGeo, matStrawBind);
    knotMesh.position.set(0, hSkep - 0.022, 0);
    skepGroup.add(knotMesh);
    knotGeo.dispose();

    // Braided willow binding belt around lower-mid waist
    const beltU = 0.28;
    const beltR = evalSkepRadius(beltU) + 0.010;
    const beltPts = [];
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      beltPts.push([Math.cos(a) * beltR, beltU * hSkep * 0.95, Math.sin(a) * beltR]);
    }
    const beltGeo = makeTaperedTube(beltPts, 0.013, 24, 8, { closed: true, profile: 'round' });
    const beltMesh = makeMesh(`skep_${idx}_belt`, beltGeo, matStrawBind);
    skepGroup.add(beltMesh);
    beltGeo.dispose();

    // Wooden alighting (landing) board at front +Z
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(rSkep * 0.92, 0.022, 0.14, 0.006, 1, 2.5));
    const boardMesh = makeMesh(`skep_${idx}_landing_board`, boardGeo, matTimber);
    boardMesh.position.set(0, 0.016, rSkep * 0.88 + 0.032);
    skepGroup.add(boardMesh);
    boardGeo.dispose();

    // Recessed dark bee entrance arch + braided straw brow
    const archW = rSkep * 0.26;
    const archH = rSkep * 0.30;
    const voidPts = [[-archW, 0], [-archW, archH * 0.55], [-archW * 0.65, archH * 0.92], [0, archH], [archW * 0.65, archH * 0.92], [archW, archH * 0.55], [archW, 0]];
    const voidGeo = makeBeveledExtrude(voidPts, 0.045, 0.004, { axis: 'z', cornerRadius: 0.006 });
    const voidMesh = makeMesh(`skep_${idx}_entrance_void`, voidGeo, matVoid, false);
    voidMesh.position.set(0, 0.022, rSkep * 0.92);
    skepGroup.add(voidMesh);
    voidGeo.dispose();

    const browPts = [];
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI * (1 - k / 8);
      browPts.push([Math.cos(a) * (archW + 0.014), 0.024 + Math.sin(a) * (archH + 0.012), rSkep * 0.965]);
    }
    const browGeo = makeTaperedTube(browPts, 0.014, 12, 8, { profile: 'round' });
    const browMesh = makeMesh(`skep_${idx}_entrance_brow`, browGeo, matStrawBind);
    skepGroup.add(browMesh);
    browGeo.dispose();

    // Stylized resting honeybee perched on landing board (embedded cleanly)
    const beeBodyGeo = makeSmoothBlob(0.018, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.78, scaleZ: 1.35, seed: 30 + idx });
    const beeBody = makeMesh(`skep_${idx}_bee_body`, beeBodyGeo, matHoney, false);
    beeBody.position.set(idx === 1 ? 0.042 : -0.032, 0.034, rSkep * 0.88 + 0.056);
    beeBody.rotation.y = idx === 1 ? -0.35 : 0.42;
    skepGroup.add(beeBody);
    beeBodyGeo.dispose();

    const beeBandGeo = new THREE.TorusGeometry(0.014, 0.004, 6, 10);
    const beeBand = makeMesh(`skep_${idx}_bee_stripe`, beeBandGeo, matIron, false);
    beeBand.position.copy(beeBody.position);
    beeBand.rotation.y = beeBody.rotation.y;
    skepGroup.add(beeBand);
    beeBandGeo.dispose();
  };

  if (skepCount === 1) {
    buildSkep(1, 0, L.benchZ, L.rHero, L.hiveH);
  } else {
    buildSkep(1, -0.27, L.benchZ, L.rHero, L.hiveH);
    buildSkep(2, 0.29, L.benchZ + 0.01, L.rComp, L.hiveH * 0.80);
  }

  // 5. Optional Timber Rain-Shelter Canopy + Hanging Brass Apiary Lantern
  if (hasTimberShelter) {
    const shelterGroup = markNamedPart(makeGroup('apiary_timber_shelter'));
    animGroup.add(shelterGroup);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.12, 0.18, 0.022, 2, L.smooth, 0.86));
    const postH = L.roofBaseY - L.baseH + 0.06;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, postH, 0.105, 0.018, 2, L.smooth));
    for (const sgn of [-1, 1]) {
      const px = sgn * L.postX;
      const foot = makeMesh(`shelter_footing_${sgn > 0 ? 'l' : 'r'}`, footingGeo, matStone);
      foot.position.set(px, L.baseH + 0.04, L.postZ);
      shelterGroup.add(foot);

      const post = makeMesh(`shelter_post_${sgn > 0 ? 'l' : 'r'}`, postGeo, matTimber);
      post.position.set(px, L.baseH + postH * 0.5, L.postZ);
      shelterGroup.add(post);

      makeStrutBetween(
        `shelter_knee_brace_${sgn > 0 ? 'l' : 'r'}`,
        [px, L.roofBaseY - 0.28, L.postZ],
        [px - sgn * 0.24, L.roofBaseY - 0.02, L.postZ],
        0.032, matTimber, { parent: shelterGroup, embed: 0.025 }
      );
    }
    footingGeo.dispose();
    postGeo.dispose();

    const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.18, 0.095, 0.095, 0.016, 2, L.smooth));
    const tieBeam = makeMesh('shelter_tie_beam', tieBeamGeo, matTimber);
    tieBeam.position.set(0, L.roofBaseY - 0.02, L.postZ);
    shelterGroup.add(tieBeam);
    tieBeamGeo.dispose();

    const roofGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('shelter_flared_roof', roofGeo, matShingle));
    roofMesh.position.set(0, L.roofBaseY, L.postZ);
    shelterGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08, 0.085, 0.095, 0.016, 2, L.smooth));
    const ridgeMesh = makeMesh('shelter_ridge_beam', ridgeGeo, matTimber);
    ridgeMesh.position.set(0, L.roofBaseY + L.pitchH + 0.025, L.postZ);
    shelterGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const gHalfD = L.roofD * 0.40;
    const gablePts = [[-gHalfD, -0.02]];
    for (let k = 0; k <= 8; k++) {
      const gz = -gHalfD + (k / 8) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.02;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.055, 0.008, { axis: 'x', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
      const g = makeMesh(`shelter_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
      g.position.set(sgn * L.postX, L.roofBaseY, L.postZ);
      shelterGroup.add(g);
    }
    gableGeo.dispose();

    // Hanging Brass Apiary Lantern on front-right eave (Hero Asymmetric Focal Accent)
    const lanX = L.postX - 0.04;
    const lanZ = L.postZ + 0.34;
    const lanHookY = L.roofBaseY - 0.01;
    const lanCenterY = lanHookY - 0.165;
    makeStrutBetween('lantern_arm', [L.postX, lanHookY, L.postZ], [lanX, lanHookY, lanZ], 0.014, matIron, { parent: shelterGroup, embed: 0.02 });
    makeStrutBetween('lantern_chain', [lanX, lanHookY, lanZ], [lanX, lanCenterY + 0.075, lanZ], 0.009, matIron, { parent: shelterGroup, embed: 0.015 });

    const lanCapGeo = makeLatheProfile([[0, 0], [0.068, 0.006], [0.052, 0.032], [0.022, 0.052], [0, 0.056]], 12);
    const lanCap = markNamedPart(makeMesh('apiary_lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(lanX, lanCenterY + 0.045, lanZ);
    shelterGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([[0, 0], [0.020, 0.006], [0.058, 0.026], [0.062, 0.036], [0, 0.036]], 12);
    const lanBase = makeMesh('apiary_lantern_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanCenterY - 0.075, lanZ);
    shelterGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([[0, 0], [0.042, 0.006], [0.046, 0.045], [0.040, 0.082], [0, 0.088]], 12);
    const lanCore = markNamedPart(makeMesh('apiary_lantern_core', lanCoreGeo, matLanternGlow, false));
    lanCore.position.set(lanX, lanCenterY - 0.042, lanZ);
    shelterGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = lanX + Math.cos(a) * 0.052;
      const sz = lanZ + Math.sin(a) * 0.052;
      makeStrutBetween(`lantern_bar_${k + 1}`, [sx, lanCenterY - 0.046, sz], [sx, lanCenterY + 0.052, sz], 0.006, matIron, { parent: shelterGroup, embed: 0.008 });
    }
  }

  // 6. Apiary Tools & Harvest Props (Glass Honey Jar + Brass Bee Smoker)
  const buildHoneyJar = (jx, jy, jz) => {
    const jarGroup = markNamedPart(makeGroup('apiary_honey_jar'));
    jarGroup.position.set(jx, jy - 0.006, jz);
    animGroup.add(jarGroup);

    const honeyPts = [[0, 0.008], [0.058, 0.010], [0.068, 0.055], [0.064, 0.115], [0.046, 0.138], [0, 0.140]];
    const honeyGeo = makeLatheProfile(honeyPts, 16);
    const honeyMesh = makeMesh('honey_jar_core', honeyGeo, matHoney, false);
    jarGroup.add(honeyMesh);
    honeyGeo.dispose();

    const glassPts = [[0, 0], [0.066, 0.004], [0.076, 0.058], [0.072, 0.125], [0.054, 0.152], [0.056, 0.172], [0, 0.172]];
    const glassGeo = makeLatheProfile(glassPts, 16);
    const glassMesh = makeMesh('honey_jar_glass', glassGeo, matGlass, false);
    jarGroup.add(glassMesh);
    glassGeo.dispose();

    const capPts = [[0, 0], [0.064, 0.004], [0.066, 0.024], [0.056, 0.036], [0, 0.038]];
    const capGeo = makeLatheProfile(capPts, 14);
    const capMesh = makeMesh('honey_jar_cloth_cap', capGeo, matCloth);
    capMesh.position.set(0, 0.154, 0);
    jarGroup.add(capMesh);
    capGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(0.060, 0.007, 6, 14);
    const tieMesh = makeMesh('honey_jar_ribbon', tieGeo, matStrawBind);
    tieMesh.rotation.x = Math.PI * 0.5;
    tieMesh.position.set(0, 0.158, 0);
    jarGroup.add(tieMesh);
    tieGeo.dispose();
  };

  const buildBeeSmoker = (sx, sy, sz) => {
    const smokerGroup = markNamedPart(makeGroup('apiary_bee_smoker'));
    smokerGroup.position.set(sx, sy - 0.006, sz);
    smokerGroup.rotation.y = 0.42;
    animGroup.add(smokerGroup);

    const canPts = [
      [0, 0], [0.064, 0.002], [0.068, 0.015], [0.066, 0.145],
      [0.072, 0.156], [0.052, 0.210], [0.022, 0.256], [0, 0.258]
    ];
    const canGeo = makeLatheProfile(canPts, 16);
    const canMesh = makeMesh('smoker_canister', canGeo, matBrass);
    smokerGroup.add(canMesh);
    canGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(0.068, 0.008, 6, 16);
    const bandMesh = makeMesh('smoker_iron_band', bandGeo, matIron);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, 0.085, 0);
    smokerGroup.add(bandMesh);
    bandGeo.dispose();

    const bellowsGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.135, 0.044, 0.010, 1, 2.5));
    const bellows = makeMesh('smoker_bellows', bellowsGeo, matTimber);
    bellows.position.set(0, 0.075, -0.078);
    bellows.rotation.x = -0.18;
    smokerGroup.add(bellows);
    bellowsGeo.dispose();

    makeStrutBetween('smoker_bracket', [0, 0.082, -0.042], [0, 0.082, -0.076], 0.012, matIron, { parent: smokerGroup, embed: 0.012 });
  };

  if (skepCount === 1) {
    buildHoneyJar(0.39, L.benchTopY, L.benchZ + 0.04);
    buildBeeSmoker(-0.40, L.benchTopY, L.benchZ + 0.05);
  } else {
    const stumpPts = [[0, 0], [0.165, 0.004], [0.152, 0.065], [0.146, 0.215], [0.156, 0.245], [0, 0.248]];
    const stumpGeo = makeLatheProfile(stumpPts, 16);
    const stumpL = makeMesh('smoker_stump', stumpGeo, matTimber);
    stumpL.position.set(-0.56, L.baseH - 0.012, 0.46);
    animGroup.add(stumpL);
    buildBeeSmoker(-0.56, L.baseH + 0.236, 0.46);

    const stumpR = makeMesh('honey_stump', stumpGeo, matTimber);
    stumpR.position.set(0.58, L.baseH - 0.012, 0.44);
    stumpR.scale.set(0.86, 0.78, 0.86);
    animGroup.add(stumpR);
    stumpGeo.dispose();
    buildHoneyJar(0.58, L.baseH + 0.182, 0.44);
  }

  // 7. Wildflower & Clover Meadow Clumps (All strictly inside ±0.88 m)
  const bushCoords = [
    [1, -0.74, -0.56, 0.17],
    [2, 0.74, -0.54, 0.16],
    [3, -0.74, 0.72, 0.15],
    [4, 0.72, 0.70, 0.16]
  ];
  const blossomGeo = new THREE.SphereGeometry(0.026, 8, 6);
  for (const [bi, bx, bz, rBush] of bushCoords) {
    const bGeo = makeSmoothBlob(rBush, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.18, scaleY: 0.72, scaleZ: 1.08, seed: 40 + bi
    });
    const bush = makeMesh(`meadow_clover_${bi}`, bGeo, matTurf);
    bush.position.set(bx, L.baseH + rBush * 0.42, bz);
    animGroup.add(bush);
    bGeo.dispose();

    for (let k = 0; k < 2; k++) {
      const a = bi * 1.4 + k * 2.4;
      const fl = makeMesh(`meadow_blossom_${bi}_${k + 1}`, blossomGeo, matBlossom, false);
      fl.position.set(bx + Math.cos(a) * rBush * 0.56, L.baseH + rBush * 0.88, bz + Math.sin(a) * rBush * 0.52);
      animGroup.add(fl);
    }
  }
  blossomGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.baseH, 0.82], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, hasTimberShelter ? L.roofTopY : L.benchTopY + L.hiveH + 0.04, L.benchZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, L.baseH, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_apiary_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(benchGroup, {
    name: 'col_apiary_bench',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}