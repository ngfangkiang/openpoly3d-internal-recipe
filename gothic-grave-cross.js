// Asset: gothic_grave_cross | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Gothic stone grave cross on a stepped diorama plinth with trefoil finials, nimbus ring,
// wrought-iron border fence, hanging night-glow lantern, vigil candles, and optional moss/ivy.

export const meta = {
  id: 'gothic_grave_cross',
  name: 'Gothic Grave Cross',
  pack: 'victorian_gothic',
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
  affordances: ['placeable_floor', 'landmark_marker', 'night_glow', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'grave', 'cross', 'cemetery', 'monument', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stone offering ledger for candles, flowers, or ritual props',
    top_stack: 'Plinth ledge anchor for small props or pickups',
    roof_mount: 'Top trefoil crown of the cross for spectral wisps or perched birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_slate',
      options: ['weathered_slate', 'obsidian_crypt', 'mossy_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crossHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.1
    },
    hasFenceAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMossAndVines: {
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
      label: 'Weathered Slate Monument',
      values: { colorway: 'weathered_slate', accentColor: '', crossHeight: 1.85, hasFenceAndLantern: true, hasMossAndVines: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Limestone Marker',
      values: { colorway: 'mossy_limestone', accentColor: '', crossHeight: 1.45, hasFenceAndLantern: false, hasMossAndVines: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Cenotaph',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', crossHeight: 2.35, hasFenceAndLantern: true, hasMossAndVines: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Moonlit Vigil Cross',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', crossHeight: 1.95, hasFenceAndLantern: true, hasMossAndVines: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Overgrown Sanctuary Cross',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', crossHeight: 1.75, hasFenceAndLantern: false, hasMossAndVines: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_fence_gate',
    'cemetery_stone_crypt',
    'victorian_street_lantern',
    'weathered_tombstone_slab'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeStrutBetween, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_slate', 'obsidian_crypt', 'mossy_limestone'], 'weathered_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crossHeight = clamp(options.crossHeight, 1.45, 2.35, 1.85);
  const hasFenceAndLantern = options.hasFenceAndLantern !== undefined ? Boolean(options.hasFenceAndLantern) : true;
  const hasMossAndVines = options.hasMossAndVines !== undefined ? Boolean(options.hasMossAndVines) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crossHeight, hasFenceAndLantern, hasMossAndVines, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_slate: {
      stone: '#737B87', stoneTrim: '#575F6B', earth: '#4E463F',
      moss: '#467D4B', iron: '#343A44', brass: '#C89B4B', wax: '#EDE3CF', glow: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#484E5A', stoneTrim: '#343944', earth: '#3C383A',
      moss: '#3A6B52', iron: '#2A2F38', brass: '#B88940', wax: '#E5DFD5', glow: '#00E5FF'
    },
    mossy_limestone: {
      stone: '#A49F92', stoneTrim: '#827D71', earth: '#5A4F42',
      moss: '#569448', iron: '#3D424A', brass: '#D4A24C', wax: '#F2E9D8', glow: '#FFAE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundW = 1.56 * S;
  const moundH = 0.14 * S;
  const moundD = 1.38 * S;
  const tier1W = 1.12 * S;
  const tier1H = 0.18 * S;
  const tier1D = 0.92 * S;
  const tier2W = 0.82 * S;
  const tier2H = 0.22 * S;
  const tier2D = 0.66 * S;
  const collarW = 0.56 * S;
  const collarH = 0.11 * S;
  const collarD = 0.46 * S;
  const plinthTopY = moundH + tier1H + tier2H + collarH - 0.05 * S;
  const shaftH = crossHeight * S;
  const shaftW = 0.28 * S;
  const shaftD = 0.22 * S;
  const armY = plinthTopY + shaftH * 0.68;
  const armSpan = (0.76 + (crossHeight - 1.45) * 0.24) * S;
  const armH = 0.24 * S;
  const armD = 0.20 * S;
  const rNimbus = armSpan * 0.30;

  const L = strictLayout({
    S, moundW, moundH, moundD,
    tier1W, tier1H, tier1D,
    tier2W, tier2H, tier2D,
    collarW, collarH, collarD,
    plinthTopY, shaftH, shaftW, shaftD,
    armY, armSpan, armH, armD, rNimbus,
    hasFenceAndLantern, hasMossAndVines
  });

  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_gothic_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matEarth = makeMat('mat_gothic_earth', 'primary_surface', {
    color: pal.earth, roughness: 0.91, metalness: 0.0
  });
  const matMoss = makeMat('mat_gothic_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_gothic_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matGlass = makeMat('mat_gothic_lantern_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_gothic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_gothic_stone_trim) matByName.mat_gothic_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gothic_earth) matByName.mat_gothic_earth.color.set(p.earth);
    if (matByName.mat_gothic_moss) matByName.mat_gothic_moss.color.set(p.moss);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_gothic_wax) matByName.mat_gothic_wax.color.set(p.wax);
    if (matByName.mat_gothic_glow) {
      matByName.mat_gothic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gothic_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_gothic_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Diorama Mound & Carved Stone Plinth
  const moundMesh = markNamedPart(makeMesh(
    'grave_earth_mound',
    makeRoundedBox(L.moundW, L.moundH, L.moundD, 0.065 * S, 2, 2.3, 0.92),
    matEarth
  ));
  moundMesh.position.set(0, L.moundH * 0.5, 0);
  animGroup.add(moundMesh);

  const tier1Y = L.moundH - 0.02 * S;
  const tier1Mesh = markNamedPart(makeMesh(
    'plinth_tier_1',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tier1W, L.tier1H, L.tier1D, 0.032 * S, 2, 2.45, 0.94)),
    matStoneTrim
  ));
  tier1Mesh.position.set(0, tier1Y + L.tier1H * 0.5, -0.06 * S);
  animGroup.add(tier1Mesh);

  const tier2Y = tier1Y + L.tier1H - 0.015 * S;
  const tier2Mesh = markNamedPart(makeMesh(
    'plinth_tier_2',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.028 * S, 2, 2.45, 0.92)),
    matStone
  ));
  tier2Mesh.position.set(0, tier2Y + L.tier2H * 0.5, -0.06 * S);
  animGroup.add(tier2Mesh);

  const collarY = tier2Y + L.tier2H - 0.015 * S;
  const collarMesh = markNamedPart(makeMesh(
    'plinth_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.024 * S, 2, 2.5, 0.86)),
    matStoneTrim
  ));
  collarMesh.position.set(0, collarY + L.collarH * 0.5, -0.06 * S);
  animGroup.add(collarMesh);

  const ledgerW = 0.78 * S;
  const ledgerH = 0.11 * S;
  const ledgerD = 0.34 * S;
  const ledgerMesh = markNamedPart(makeMesh(
    'grave_ledger_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(ledgerW, ledgerH, ledgerD, 0.022 * S, 2, 2.45, 0.95)),
    matStone
  ));
  ledgerMesh.position.set(0, L.moundH + ledgerH * 0.5 - 0.02 * S, 0.44 * S);
  animGroup.add(ledgerMesh);

  // 2. Hero Gothic Cross Shaft, Crossbar, Nimbus Halo & Trefoil Finials
  const crossZ = -0.06 * S;
  const shaftMesh = markNamedPart(makeMesh(
    'cross_vertical_shaft',
    bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.030 * S, 2, 2.35, 0.86)),
    matStone
  ));
  shaftMesh.position.set(0, L.plinthTopY + L.shaftH * 0.5 - 0.02 * S, crossZ);
  animGroup.add(shaftMesh);

  const fluteH = L.shaftH * 0.46;
  const fluteGeo = makeRecessedPanel(L.shaftW * 0.54, fluteH, 0.036 * S, 0.024 * S, 0.018 * S, 0.008 * S);
  for (const [tag, sz, ry] of [['front', 1, 0], ['back', -1, Math.PI]]) {
    const flute = makeMesh(`cross_shaft_flute_${tag}`, fluteGeo, matStoneTrim);
    flute.position.set(0, L.plinthTopY + fluteH * 0.5 + 0.08 * S, crossZ + sz * (L.shaftD * 0.46));
    flute.rotation.y = ry;
    animGroup.add(flute);
  }
  fluteGeo.dispose();

  const armMesh = markNamedPart(makeMesh(
    'cross_horizontal_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(L.armSpan, L.armH, L.armD, 0.028 * S, 2, 2.35, 0.96)),
    matStone
  ));
  armMesh.position.set(0, L.armY, crossZ);
  animGroup.add(armMesh);

  const nimbusGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rNimbus, 0.042 * S, 10, 28));
  const nimbusMesh = markNamedPart(makeMesh('cross_nimbus_ring', nimbusGeo, matStoneTrim));
  nimbusMesh.position.set(0, L.armY, crossZ);
  animGroup.add(nimbusMesh);
  nimbusGeo.dispose();

  // Trefoil Gothic Finials at Left, Right, and Top tips
  const finialPts = [
    [-0.085 * S, 0], [0.085 * S, 0],
    [0.125 * S, 0.075 * S], [0.068 * S, 0.135 * S],
    [0.092 * S, 0.195 * S], [0, 0.255 * S],
    [-0.092 * S, 0.195 * S], [-0.068 * S, 0.135 * S],
    [-0.125 * S, 0.075 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, L.armD * 0.90, 0.018 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const topFinial = markNamedPart(makeMesh('cross_finial_top', finialGeo, matStoneTrim));
  topFinial.position.set(0, L.plinthTopY + L.shaftH - 0.045 * S, crossZ);
  animGroup.add(topFinial);

  for (const [tag, sgn, rz] of [['l', 1, -Math.PI * 0.5], ['r', -1, Math.PI * 0.5]]) {
    const fMesh = markNamedPart(makeMesh(`cross_finial_${tag}`, finialGeo, matStoneTrim));
    fMesh.position.set(sgn * (L.armSpan * 0.5 - 0.025 * S), L.armY, crossZ);
    fMesh.rotation.z = rz;
    animGroup.add(fMesh);
  }
  finialGeo.dispose();

  // Central Medallion Bosses (Front & Back) + 512px Gothic Rose Decal
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [0.115 * S, 0], [0.128 * S, 0.018 * S], [0.112 * S, 0.042 * S], [0, 0.046 * S]],
    16
  ));
  let frontMedallion = null;
  for (const [tag, sz, rx] of [['front', 1, Math.PI * 0.5], ['back', -1, -Math.PI * 0.5]]) {
    const med = markNamedPart(makeMesh(`cross_medallion_${tag}`, medGeo, matStoneTrim));
    med.position.set(0, L.armY, crossZ + sz * (L.armD * 0.5 - 0.008 * S));
    med.rotation.x = rx;
    animGroup.add(med);
    if (tag === 'front') frontMedallion = med;
  }
  medGeo.dispose();

  const matRoseDecal = makeCanvasDecal('mat_gothic_rose_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.stoneTrim, primaryColor: pal.brass, accentColor: '#EAE4D8'
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, clipCircle: true });
  if (frontMedallion) {
    mountSurfaceDecal('cross_center_rose_decal', frontMedallion, matRoseDecal, [0.195 * S, 0.195 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // Front Plinth Engraved Epitaph Plaque Decal
  const matEpitaphDecal = makeCanvasDecal('mat_gothic_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363C46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8A93A2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#E8DFCF';
    ctx2d.font = 'bold 44px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMORIA AETERNA', w * 0.5, h * 0.38, w - 84);
    ctx2d.fillStyle = '#C89B4B';
    ctx2d.font = 'bold 30px serif';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.68, w - 96);
  }, { width: 512, height: 192, roughness: 0.48, metalness: 0.18 });
  mountSurfaceDecal('plinth_epitaph_decal', tier2Mesh, matEpitaphDecal, [L.tier2W * 0.72, L.tier2H * 0.74], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Stepped Gothic Side & Rear Buttresses (Strong 4-View & Back-3/4 Polish)
  const buttPts = [
    [0, 0], [0.16 * S, 0], [0.14 * S, 0.16 * S],
    [0.08 * S, 0.34 * S], [0.02 * S, 0.52 * S], [0, 0.52 * S]
  ];
  const buttGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttPts, 0.11 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const [tag, sgn, ry] of [['l', 1, 0], ['r', -1, Math.PI]]) {
    const bMesh = makeMesh(`cross_buttress_${tag}`, buttGeo, matStoneTrim);
    bMesh.position.set(sgn * (L.shaftW * 0.44), L.plinthTopY - 0.02 * S, crossZ);
    bMesh.rotation.y = ry;
    animGroup.add(bMesh);
  }
  const backButt = makeMesh('cross_buttress_back', buttGeo, matStoneTrim);
  backButt.position.set(0, L.plinthTopY - 0.02 * S, crossZ - L.shaftD * 0.42);
  backButt.rotation.y = Math.PI * 0.5;
  animGroup.add(backButt);
  buttGeo.dispose();

  // 4. Optional Wrought-Iron Border Fence, Hanging Gothic Lantern & Vigil Candles
  if (hasFenceAndLantern) {
    const fenceX = L.moundW * 0.43;
    const fenceBackZ = -L.moundD * 0.41;
    const fenceFrontZ = L.moundD * 0.39;
    const postH = 0.46 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.032 * S, 0.06 * S],
      [0.020 * S, 0.08 * S], [0.020 * S, postH - 0.09 * S],
      [0.034 * S, postH - 0.06 * S], [0.018 * S, postH - 0.035 * S],
      [0.028 * S, postH - 0.02 * S], [0, postH]
    ], 10);
    const postCoords = [
      ['bl', fenceX, fenceBackZ],
      ['br', -fenceX, fenceBackZ],
      ['fl', fenceX, fenceFrontZ],
      ['fr', -fenceX, fenceFrontZ]
    ];
    for (const [tag, px, pz] of postCoords) {
      const post = makeMesh(`fence_post_${tag}`, postGeo, matIron);
      post.position.set(px, L.moundH - 0.02 * S, pz);
      animGroup.add(post);
    }
    postGeo.dispose();

    const railY1 = L.moundH + 0.14 * S;
    const railY2 = L.moundH + 0.34 * S;
    const rRail = 0.012 * S;
    for (const [ryIdx, ryVal] of [[1, railY1], [2, railY2]]) {
      makeStrutBetween(`fence_rail_back_${ryIdx}`, [-fenceX, ryVal, fenceBackZ], [fenceX, ryVal, fenceBackZ], rRail, matIron, { parent: animGroup, embed: 0.015 * S });
      makeStrutBetween(`fence_rail_left_${ryIdx}`, [fenceX, ryVal, fenceBackZ], [fenceX, ryVal, fenceFrontZ], rRail, matIron, { parent: animGroup, embed: 0.015 * S });
      makeStrutBetween(`fence_rail_right_${ryIdx}`, [-fenceX, ryVal, fenceBackZ], [-fenceX, ryVal, fenceFrontZ], rRail, matIron, { parent: animGroup, embed: 0.015 * S });
    }

    // Asymmetric Hero Accent: Forged Iron Lantern Bracket & Hanging Lantern on Left (+X)
    const hookStart = [L.shaftW * 0.42, L.armY - 0.24 * S, crossZ + 0.02 * S];
    const hookTip = [L.shaftW * 0.42 + 0.36 * S, L.armY - 0.14 * S, crossZ + 0.08 * S];
    const bracketGeo = makeTaperedTube(
      [
        hookStart,
        [L.shaftW * 0.42 + 0.14 * S, L.armY - 0.16 * S, crossZ + 0.04 * S],
        [L.shaftW * 0.42 + 0.28 * S, L.armY - 0.11 * S, crossZ + 0.07 * S],
        hookTip
      ],
      [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S],
      12, 8
    );
    const bracketMesh = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    const lantTopY = hookTip[1] - 0.11 * S;
    makeStrutBetween('lantern_hang_chain', hookTip, [hookTip[0], lantTopY, hookTip[2]], 0.009 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const lantCapGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.068 * S, 0.055 * S], [0.022 * S, 0.095 * S], [0, 0.11 * S]
    ], 8);
    const lantCap = markNamedPart(makeMesh('gothic_lantern_cap', lantCapGeo, matIron));
    lantCap.position.set(hookTip[0], lantTopY - 0.095 * S, hookTip[2]);
    animGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantBodyH = 0.17 * S;
    const lantCenterY = lantTopY - 0.095 * S - lantBodyH * 0.5;
    const lantGlass = makeMesh(
      'gothic_lantern_glass',
      makeRoundedBox(0.135 * S, lantBodyH, 0.135 * S, 0.014 * S, 1, 2.5, 0.88),
      matGlass,
      false
    );
    lantGlass.position.set(hookTip[0], lantCenterY, hookTip[2]);
    animGroup.add(lantGlass);

    const lantFlame = markNamedPart(makeMesh(
      'gothic_lantern_flame',
      makeLatheProfile([[0, 0], [0.028 * S, 0.012 * S], [0.032 * S, 0.045 * S], [0.014 * S, 0.082 * S], [0, 0.098 * S]], 10),
      matGlow,
      false
    ));
    lantFlame.position.set(hookTip[0], lantCenterY - 0.048 * S, hookTip[2]);
    animGroup.add(lantFlame);

    const lantBase = makeMesh(
      'gothic_lantern_base',
      bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.036 * S, 0.145 * S, 0.010 * S, 1, 2.6)),
      matBrass
    );
    lantBase.position.set(hookTip[0], lantCenterY - lantBodyH * 0.5 - 0.012 * S, hookTip[2]);
    animGroup.add(lantBase);

    // Asymmetric Vigil Candles on Front-Right of Ledger Slab
    const ledgerTopY = L.moundH + ledgerH - 0.022 * S;
    const candleSpecs = [
      ['1', -0.22 * S, 0.44 * S, 0.034 * S, 0.15 * S],
      ['2', -0.13 * S, 0.49 * S, 0.028 * S, 0.10 * S]
    ];
    for (const [ci, cx, cz, rCand, hCand] of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [rCand * 1.08, 0], [rCand, hCand * 0.15],
        [rCand * 0.96, hCand * 0.88], [rCand * 1.04, hCand], [0, hCand * 0.95]
      ], 10);
      const cMesh = makeMesh(`vigil_candle_${ci}`, cGeo, matWax);
      cMesh.position.set(cx, ledgerTopY - 0.008 * S, cz);
      animGroup.add(cMesh);
      cGeo.dispose();

      const wickFlame = makeMesh(
        `vigil_flame_${ci}`,
        makeLatheProfile([[0, 0], [0.014 * S, 0.014 * S], [0.009 * S, 0.038 * S], [0, 0.052 * S]], 8),
        matGlow,
        false
      );
      wickFlame.position.set(cx, ledgerTopY + hCand - 0.012 * S, cz);
      animGroup.add(wickFlame);
    }
  }

  // 5. Optional Moss Cushions, Creeping Ivy Vine & Ground Foliage
  if (hasMossAndVines) {
    const mossSpots = [
      ['plinth_l', L.tier1W * 0.36, tier1Y + L.tier1H - 0.01 * S, 0.24 * S, 0.14 * S, 1.35, 0.55, 1.1],
      ['plinth_r', -L.tier2W * 0.38, tier2Y + L.tier2H - 0.01 * S, -0.22 * S, 0.12 * S, 1.2, 0.52, 1.15],
      ['arm_shoulder', -L.armSpan * 0.26, L.armY + L.armH * 0.46, crossZ + 0.01 * S, 0.095 * S, 1.45, 0.48, 0.95]
    ];
    for (const [mTag, mx, my, mz, rM, sx, sy, sz] of mossSpots) {
      const mGeo = makeSmoothBlob(rM, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 });
      const mMesh = makeMesh(`gothic_moss_${mTag}`, mGeo, matMoss);
      mMesh.position.set(mx, my, mz);
      mMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    // Creeping Ivy Vine hugging outer shaft surface (Zero interior clipping)
    const vinePts = [];
    const vineSegs = 12;
    const vineY0 = L.plinthTopY + 0.04 * S;
    const vineY1 = L.armY - L.armH * 0.45;
    for (let i = 0; i <= vineSegs; i++) {
      const t = i / vineSegs;
      const vy = vineY0 + t * (vineY1 - vineY0);
      const taperAtY = 1 - 0.14 * ((vy - L.plinthTopY) / L.shaftH);
      const ang = -0.35 + t * Math.PI * 1.65;
      const rx = L.shaftW * 0.5 * taperAtY + 0.012 * S;
      const rz = L.shaftD * 0.5 * taperAtY + 0.012 * S;
      vinePts.push([Math.cos(ang) * rx, vy, crossZ + Math.sin(ang) * rz]);
    }
    const vineGeo = makeTaperedTube(vinePts, [0.022 * S, 0.018 * S, 0.012 * S], 18, 6);
    const vineMesh = markNamedPart(makeMesh('gothic_ivy_vine', vineGeo, matMoss));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    // Ground grass clumps & weathered stones (strictly inside mound footprint, bottom y >= 0)
    for (const [gi, gx, gz] of [[1, 0.46 * S, 0.42 * S], [2, -0.50 * S, 0.36 * S], [3, 0.42 * S, -0.46 * S]]) {
      const clump = makeGroundFoliageClump(`grave_grass_clump_${gi}`, matMoss, {
        blades: 6, width: 0.18 * S, height: 0.19 * S, tiltDeg: 22
      });
      clump.position.set(gx, L.moundH - 0.025 * S, gz);
      clump.rotation.y = rand() * Math.PI * 2;
      animGroup.add(clump);
    }

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
      wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.05, seed: 23
    })));
    for (const [pi, px, pz, sc] of [[1, 0.52 * S, 0.22 * S, 1.0], [2, -0.46 * S, 0.50 * S, 0.78]]) {
      const pebble = makeMesh(`grave_stone_pebble_${pi}`, pebbleGeo, matStoneTrim);
      pebble.position.set(px, L.moundH + 0.018 * S * sc, pz);
      pebble.scale.setScalar(sc);
      pebble.rotation.y = pi * 1.2;
      animGroup.add(pebble);
    }
    pebbleGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.moundH + ledgerH - 0.02 * S, 0.44 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0.22 * S, L.moundH + ledgerH - 0.02 * S, 0.44 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.plinthTopY + L.shaftH + 0.21 * S, crossZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([moundMesh, tier1Mesh, tier2Mesh, ledgerMesh], {
    name: 'col_grave_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([shaftMesh, armMesh, topFinial], {
    name: 'col_grave_cross',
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