// Asset: park_birdhouse | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Cozy Artisan Wood Sanctuary Birdhouse
// Hinged gabled roof reveals hollow nesting cabin, woven twig nest, speckled eggs & optional feeder/lantern.

export const meta = {
  id: 'park_birdhouse',
  name: 'Park Birdhouse',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['park', 'birdhouse', 'garden', 'outdoor', 'cozy', 'wood', 'nature', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow birdhouse cabin above the twig nest for small pickups or ambient VFX',
    top_stack: 'Top peak of the hinged cottage roof for perched birds or small decorative props',
    slot_1: 'Front wooden landing perch outside the circular entry portal for songbirds or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_cottage',
      options: ['cedar_cottage', 'birch_meadow', 'autumn_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 1.05,
      max: 1.65,
      step: 0.05
    },
    hasFeederAndLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Cedar Park Sanctuary',
      values: { colorway: 'cedar_cottage', accentColor: '', postHeight: 1.30, hasFeederAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Meadow Post',
      values: { colorway: 'birch_meadow', accentColor: '', postHeight: 1.05, hasFeederAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Autumn Aviary',
      values: { colorway: 'autumn_pine', accentColor: '', postHeight: 1.65, hasFeederAndLantern: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Dusk Perch',
      values: { colorway: 'cedar_cottage', accentColor: '#FF9E2C', postHeight: 1.35, hasFeederAndLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nest Inspection',
      values: { colorway: 'birch_meadow', accentColor: '#00E5FF', postHeight: 1.20, hasFeederAndLantern: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'park_wooden_bench',
    'park_trail_signpost',
    'park_iron_lantern_post',
    'park_picnic_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_cottage', 'birch_meadow', 'autumn_pine'], 'cedar_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 1.05, 1.65, 1.30);
  const hasFeederAndLantern = options.hasFeederAndLantern !== undefined ? Boolean(options.hasFeederAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasFeederAndLantern, openAmount, nightMode, scale: scaleVal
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
    cedar_cottage: {
      wood: '#9C6B3F',
      post: '#6E4726',
      roof: '#3B8C5A',
      trim: '#E8D5B7',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      nest: '#8C6A42',
      egg: '#A8D8EA',
      moss: '#4E9A44',
      seed: '#E2C285',
      glow: '#FF9E2C'
    },
    birch_meadow: {
      wood: '#E8DEC8',
      post: '#8A5E38',
      roof: '#2F6FD6',
      trim: '#FFF6E5',
      stone: '#868E98',
      iron: '#38404B',
      brass: '#D8A84E',
      nest: '#9A774B',
      egg: '#F2E5C6',
      moss: '#56A846',
      seed: '#E6C98C',
      glow: '#FFAE3B'
    },
    autumn_pine: {
      wood: '#B84048',
      post: '#5E3D24',
      roof: '#4B5460',
      trim: '#F0DFC2',
      stone: '#737A84',
      iron: '#2F353E',
      brass: '#D4954A',
      nest: '#84623C',
      egg: '#CBE6D8',
      moss: '#628B3E',
      seed: '#DFBC74',
      glow: '#FF8C24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_cottage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthH = 0.14 * S;
  const rPlinth = 0.22 * S;
  const postW = 0.115 * S;
  const postTopY = postHeight * S;
  const deckW = 0.44 * S;
  const deckH = 0.044 * S;
  const deckD = 0.46 * S;
  const deckCenterZ = 0.032 * S;
  const houseW = 0.34 * S;
  const houseH = 0.30 * S;
  const houseD = 0.32 * S;
  const wallT = 0.034 * S;
  const cabinBotY = postTopY + deckH;
  const eaveY = cabinBotY + houseH;
  const roofW = houseW + 0.16 * S;
  const roofD = houseD + 0.16 * S;
  const roofPitchH = 0.21 * S;
  const roofThick = 0.032 * S;
  const roofSag = 0.022 * S;
  const rEntry = 0.048 * S;
  const rPerch = 0.013 * S;
  const perchLen = 0.105 * S;
  const lanternOffsetX = 0.26 * S;
  const feederOffsetX = 0.22 * S;

  const L = strictLayout({
    S, smooth, plinthH, rPlinth, postW, postTopY,
    deckW, deckH, deckD, deckCenterZ,
    houseW, houseH, houseD, wallT, cabinBotY, eaveY,
    roofW, roofD, roofPitchH, roofThick, roofSag,
    rEntry, rPerch, perchLen, lanternOffsetX, feederOffsetX,
    hasFeederAndLantern: hasFeederAndLantern ? 1 : 0
  });

  const matWood = makeMat('mat_bh_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matPost = makeMat('mat_bh_post', 'wood_natural', {
    color: pal.post, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_bh_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.62, metalness: 0.04, microTexture: true, microKind: 'roof_tiles', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_bh_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matStone = makeMat('mat_bh_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bh_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_bh_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matNest = makeMat('mat_bh_nest', 'cloth_accent', {
    color: pal.nest, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matEgg = makeMat('mat_bh_egg', 'organic_skin', {
    color: pal.egg, roughness: 0.42, metalness: 0.02
  });
  const matMoss = makeMat('mat_bh_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matSeed = makeMat('mat_bh_seed', 'wood_natural', {
    color: pal.seed, roughness: 0.82, metalness: 0.0
  });
  const matDarkVoid = makeMat('mat_bh_void', 'secondary_trim', {
    color: '#231A15', roughness: 0.92, metalness: 0.0
  });
  const matGlass = makeMat('mat_bh_glass', 'glass_clear', {
    color: '#CFEAF7', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_bh_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_bh_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C6';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK SANCTUARY', w * 0.5, h * 0.40, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('BIRD HAVEN · NO. 04', w * 0.5, h * 0.72, w - 42);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_cottage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bh_wood) matByName.mat_bh_wood.color.set(p.wood);
    if (matByName.mat_bh_post) matByName.mat_bh_post.color.set(p.post);
    if (matByName.mat_bh_roof) matByName.mat_bh_roof.color.set(p.roof);
    if (matByName.mat_bh_trim) matByName.mat_bh_trim.color.set(p.trim);
    if (matByName.mat_bh_stone) matByName.mat_bh_stone.color.set(p.stone);
    if (matByName.mat_bh_iron) matByName.mat_bh_iron.color.set(p.iron);
    if (matByName.mat_bh_brass) matByName.mat_bh_brass.color.set(p.brass);
    if (matByName.mat_bh_egg) matByName.mat_bh_egg.color.set(p.egg);
    if (matByName.mat_bh_moss) matByName.mat_bh_moss.color.set(p.moss);
    if (matByName.mat_bh_lantern_core) {
      matByName.mat_bh_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_bh_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_bh_lantern_core, gHex, 1.45);
    }
  });

  // 1. Stone Plinth, Post Collar & Ground Landscaping
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.55],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('birdhouse_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.064 * S, 0.056 * S, L.postW + 0.064 * S, 0.012 * S, 2, 2.5));
  const collarMesh = markNamedPart(makeMesh('post_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.postW * 0.5 + 0.018 * S), L.plinthH + 0.044 * S, sz * (L.postW * 0.5 + 0.018 * S));
      animGroup.add(bolt);
    }
  }

  const pebblePositions = [
    [1, L.rPlinth * 0.72, 0.028 * S, L.rPlinth * 0.42, 0.048 * S],
    [2, -L.rPlinth * 0.68, 0.024 * S, -L.rPlinth * 0.46, 0.042 * S],
    [3, L.rPlinth * 0.52, 0.022 * S, -L.rPlinth * 0.62, 0.038 * S]
  ];
  for (const [pi, px, py, pz, rPeb] of pebblePositions) {
    const pGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rPeb, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 10 + pi
    }));
    const pebble = makeMesh(`base_pebble_${pi}`, pGeo, matStone);
    pebble.position.set(px, py, pz);
    pebble.rotation.y = rand() * Math.PI;
    animGroup.add(pebble);
    pGeo.dispose();
  }

  for (const [ti, tx, tz, rotY] of [[1, -L.rPlinth * 0.76, L.rPlinth * 0.34, 0.4], [2, L.rPlinth * 0.66, -L.rPlinth * 0.30, 2.1]]) {
    const tuft = makeGroundFoliageClump(`base_grass_tuft_${ti}`, matMoss, {
      blades: 5, width: 0.032 * S, height: 0.095 * S, tiltDeg: 24
    });
    tuft.position.set(tx, 0.010 * S, tz);
    tuft.rotation.y = rotY;
    animGroup.add(tuft);
  }

  // 2. Tapered Timber Post, Mid-Band & 4 Corbel Braces
  const postLen = L.postTopY - L.plinthH + 0.045 * S;
  const postGeo = makeRoundedBox(L.postW, postLen, L.postW, 0.016 * S, 2, L.smooth, 0.92);
  const postMesh = markNamedPart(makeMesh('birdhouse_main_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH - 0.022 * S + postLen * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.042 * S, L.postW + 0.018 * S, 0.008 * S, 1, 2.8));
  const midBand = makeMesh('post_iron_band', bandGeo, matIron);
  midBand.position.set(0, L.plinthH + postLen * 0.52, 0);
  animGroup.add(midBand);
  bandGeo.dispose();

  for (const [bi, bx, bz] of [[1, 0, L.postW * 0.5 + 0.009 * S], [2, 0, -(L.postW * 0.5 + 0.009 * S)], [3, L.postW * 0.5 + 0.009 * S, 0], [4, -(L.postW * 0.5 + 0.009 * S), 0]]) {
    const bRivet = makeMesh(`band_rivet_${bi}`, boltGeo, matBrass);
    bRivet.position.set(bx, L.plinthH + postLen * 0.52, bz);
    animGroup.add(bRivet);
  }

  const braceStartY = L.postTopY - 0.19 * S;
  const braceEndY = L.postTopY + 0.012 * S;
  const braceDefs = [
    ['l', [L.postW * 0.36, braceStartY, 0], [L.deckW * 0.38, braceEndY, 0]],
    ['r', [-L.postW * 0.36, braceStartY, 0], [-L.deckW * 0.38, braceEndY, 0]],
    ['f', [0, braceStartY, L.postW * 0.36], [0, braceEndY, L.deckCenterZ + L.deckD * 0.36]],
    ['b', [0, braceStartY, -L.postW * 0.36], [0, braceEndY, L.deckCenterZ - L.deckD * 0.34]]
  ];
  for (const [tag, pA, pB] of braceDefs) {
    const brace = makeStrutBetween(`post_corbel_${tag}`, pA, pB, [0.020 * S, 0.018 * S], matPost, {
      embed: 0.018 * S, radialSeg: 6, parent: animGroup
    });
    brace.rotation.z += (rand() - 0.5) * 0.02;
  }

  // 3. Porch Deck Platform & Plaque Board
  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, L.smooth);
  const deckMesh = markNamedPart(makeMesh('birdhouse_porch_deck', deckGeo, matPost));
  deckMesh.position.set(0, L.postTopY + L.deckH * 0.5, L.deckCenterZ);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const apronGeo = makeRoundedBox(L.deckW + 0.016 * S, L.deckH * 0.42, L.deckD + 0.016 * S, 0.008 * S, 1, 2.5);
  const apronMesh = makeMesh('porch_deck_trim', apronGeo, matTrim);
  apronMesh.position.set(0, L.postTopY + L.deckH * 0.28, L.deckCenterZ);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const plaqueBoardGeo = makeRoundedBox(0.18 * S, 0.088 * S, 0.020 * S, 0.006 * S, 1, 2.5);
  const plaqueBoard = markNamedPart(makeMesh('park_plaque_board', plaqueBoardGeo, matPost));
  plaqueBoard.position.set(0, L.postTopY - 0.062 * S, L.postW * 0.5 + 0.008 * S);
  animGroup.add(plaqueBoard);
  plaqueBoardGeo.dispose();

  mountSurfaceDecal('park_plaque_decal', plaqueBoard, matPlaqueDecal, [0.162 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hollow Birdhouse Cabin, Entry Portal, Perch, Side Windows & Rear Louvers
  const cabinGeo = makeRecessedPanel(L.houseW, L.houseH, L.houseD, L.wallT, L.houseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const cabinMesh = markNamedPart(makeMesh('birdhouse_cabin', cabinGeo, matWood));
  cabinMesh.position.set(0, L.cabinBotY + L.houseH * 0.5, 0);
  animGroup.add(cabinMesh);
  cabinGeo.dispose();

  const cornerTrimGeo = makeRoundedBox(0.036 * S, L.houseH + 0.008 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTrim = makeMesh(`cabin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matTrim);
      cTrim.position.set(sx * (L.houseW * 0.5 - 0.008 * S), L.cabinBotY + L.houseH * 0.5, sz * (L.houseD * 0.5 - 0.008 * S));
      animGroup.add(cTrim);
    }
  }
  cornerTrimGeo.dispose();

  const entryY = L.cabinBotY + L.houseH * 0.58;
  const entryZ = L.houseD * 0.5;
  const voidGeo = new THREE.CylinderGeometry(L.rEntry, L.rEntry, 0.014 * S, 16);
  const voidMesh = makeMesh('cabin_entry_void', voidGeo, matDarkVoid, false);
  voidMesh.rotation.x = Math.PI * 0.5;
  voidMesh.position.set(0, entryY, entryZ + 0.002 * S);
  animGroup.add(voidMesh);
  voidGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rEntry + 0.008 * S, 0.015 * S, 10, 18);
  const bezelMesh = markNamedPart(makeMesh('cabin_entry_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, entryY, entryZ + 0.010 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, 0],
    [L.rPerch * 1.15, 0],
    [L.rPerch, L.perchLen * 0.82],
    [L.rPerch * 1.28, L.perchLen * 0.92],
    [L.rPerch * 0.72, L.perchLen],
    [0, L.perchLen]
  ], 10);
  const perchMesh = markNamedPart(makeMesh('cabin_landing_perch', perchGeo, matPost));
  perchMesh.rotation.x = Math.PI * 0.5;
  perchMesh.position.set(0, entryY - L.rEntry - 0.036 * S, entryZ - 0.016 * S);
  animGroup.add(perchMesh);
  perchGeo.dispose();

  const perchCollarGeo = new THREE.TorusGeometry(L.rPerch * 1.32, 0.006 * S, 8, 12);
  const perchCollar = makeMesh('perch_brass_collar', perchCollarGeo, matBrass);
  perchCollar.position.set(0, entryY - L.rEntry - 0.036 * S, entryZ + 0.006 * S);
  animGroup.add(perchCollar);
  perchCollarGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchCatch = makeMesh('cabin_latch_catch', catchGeo, matBrass);
  latchCatch.position.set(0, L.eaveY - 0.024 * S, entryZ + 0.009 * S);
  animGroup.add(latchCatch);
  catchGeo.dispose();

  // Side Miniature Windows (+X and -X)
  const winFrameGeo = makeRoundedBox(0.018 * S, 0.092 * S, 0.092 * S, 0.006 * S, 1, 2.5);
  const winPaneGeo = makeRoundedBox(0.010 * S, 0.064 * S, 0.064 * S, 0.003 * S, 1, 2.5);
  const winSillGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.112 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wFrame = makeMesh(`cabin_window_frame_${sideTag}`, winFrameGeo, matTrim);
    wFrame.position.set(sx * (L.houseW * 0.5 + 0.006 * S), L.cabinBotY + L.houseH * 0.56, 0.012 * S);
    animGroup.add(wFrame);

    const wPane = makeMesh(`cabin_window_pane_${sideTag}`, winPaneGeo, matDarkVoid, false);
    wPane.position.set(sx * (L.houseW * 0.5 + 0.014 * S), L.cabinBotY + L.houseH * 0.56, 0.012 * S);
    animGroup.add(wPane);

    const wSill = makeMesh(`cabin_window_sill_${sideTag}`, winSillGeo, matPost);
    wSill.position.set(sx * (L.houseW * 0.5 + 0.016 * S), L.cabinBotY + L.houseH * 0.56 - 0.048 * S, 0.012 * S);
    animGroup.add(wSill);
  }
  winFrameGeo.dispose(); winPaneGeo.dispose(); winSillGeo.dispose();

  // Rear Wall Batten, Ventilation Louvers & Twin Strap Hinges (Back-3/4 Polish)
  const battenGeo = makeRoundedBox(L.houseW - 0.056 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const rearBatten = makeMesh('cabin_rear_batten', battenGeo, matTrim);
  rearBatten.position.set(0, L.cabinBotY + L.houseH * 0.30, -(L.houseD * 0.5 + 0.006 * S));
  animGroup.add(rearBatten);
  battenGeo.dispose();

  const louverGeo = makeRoundedBox(0.14 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (const [li, ly] of [[1, 0.54], [2, 0.62], [3, 0.70]]) {
    const slat = makeMesh(`rear_louver_slat_${li}`, louverGeo, matPost);
    slat.position.set(0, L.cabinBotY + L.houseH * ly, -(L.houseD * 0.5 + 0.008 * S));
    slat.rotation.x = 0.38;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.042 * S, 8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`rear_hinge_strap_${tag}`, hingeStrapGeo, matIron);
    strap.position.set(sx * L.houseW * 0.28, L.eaveY - 0.032 * S, -(L.houseD * 0.5 + 0.007 * S));
    animGroup.add(strap);

    const pin = makeMesh(`rear_hinge_pin_${tag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.houseW * 0.28, L.eaveY, -(L.houseD * 0.5 + 0.009 * S));
    animGroup.add(pin);
  }
  hingeStrapGeo.dispose(); hingePinGeo.dispose();

  // 5. Interior Cozy Twig Nest & 3 Speckled Eggs (Seated Inside Hollow Cabin)
  const nestFloorY = L.cabinBotY + L.houseH * 0.22;
  const nestGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.118 * S, 0.034 * S],
    [0.112 * S, 0.068 * S],
    [0.088 * S, 0.072 * S],
    [0.070 * S, 0.032 * S],
    [0, 0.026 * S]
  ], 14);
  const nestMesh = markNamedPart(makeMesh('interior_twig_nest', nestGeo, matNest));
  nestMesh.position.set(0, nestFloorY, 0);
  animGroup.add(nestMesh);
  nestGeo.dispose();

  const eggGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  eggGeo.scale(0.82, 1.12, 0.82);
  const eggCoords = [
    [1, -0.026 * S, 0.048 * S, 0.018 * S, 0.28, 0.4, -0.22],
    [2, 0.028 * S, 0.048 * S, 0.014 * S, -0.22, 1.1, 0.30],
    [3, 0.002 * S, 0.050 * S, -0.026 * S, 0.34, 2.2, 0.14]
  ];
  for (const [ei, ex, ey, ez, rx, ry, rz] of eggCoords) {
    const egg = makeMesh(`interior_nest_egg_${ei}`, eggGeo, matEgg);
    egg.position.set(ex, nestFloorY + ey, ez);
    egg.rotation.set(rx, ry, rz);
    animGroup.add(egg);
  }
  eggGeo.dispose();

  // 6. Hinged Gabled Cottage Roof (Zeroed Rest Pose `lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.eaveY, -L.houseD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('birdhouse_gabled_roof', roofGeo, matRoof));
  roofMesh.position.set(0, 0, L.houseD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  const gableGeo = makeBeveledExtrude([
    [-L.houseW * 0.48, 0],
    [L.houseW * 0.48, 0],
    [0, L.roofPitchH - 0.012 * S]
  ], L.wallT * 0.82, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  for (const [gTag, gz] of [['f', L.houseD - L.wallT * 0.46], ['b', L.wallT * 0.46]]) {
    const gable = makeMesh(`roof_gable_${gTag}`, gableGeo, matWood);
    gable.position.set(0, 0.004 * S, gz);
    lidOffset.add(gable);
  }
  gableGeo.dispose();

  const ridgeBeamGeo = makeRoundedBox(0.048 * S, 0.042 * S, L.roofD + 0.024 * S, 0.012 * S, 2, 2.4);
  const ridgeBeam = markNamedPart(makeMesh('roof_ridge_cap', ridgeBeamGeo, matTrim));
  ridgeBeam.position.set(0, L.roofPitchH + L.roofThick * 0.42, L.houseD * 0.5);
  lidOffset.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.014 * S, 0.018 * S],
    [0.026 * S, 0.042 * S],
    [0.016 * S, 0.072 * S],
    [0.005 * S, 0.095 * S],
    [0, 0.102 * S]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('roof_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.roofPitchH + L.roofThick * 0.85, L.houseD * 0.5 + L.roofD * 0.42);
  lidOffset.add(finialMesh);
  finialGeo.dispose();

  const atticVentGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 14);
  const atticVent = makeMesh('gable_front_medallion', atticVentGeo, matBrass);
  atticVent.position.set(0, L.roofPitchH * 0.44, L.houseD + 0.004 * S);
  lidOffset.add(atticVent);
  atticVentGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.046 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const lidHasp = makeMesh('roof_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.014 * S, L.houseD + 0.012 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // 7. Structure Knob `hasFeederAndLantern`: Asymmetric Chimney, Side Seed Feeder & Hanging Park Lantern
  if (hasFeederAndLantern) {
    // Asymmetric Stone Chimney on +X Roof Slope (mounted on lidOffset so it swings cleanly with roof)
    const chimX = L.houseW * 0.30;
    const chimZLocal = L.houseD * 0.36;
    const chimRoofY = evalFlaredRoofY(chimX, chimZLocal - L.houseD * 0.5, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
    const chimH = 0.13 * S;
    const chimBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, chimH, 0.072 * S, 0.008 * S, 1, 2.6));
    const chimBody = markNamedPart(makeMesh('roof_mini_chimney', chimBodyGeo, matStone));
    chimBody.position.set(chimX, chimRoofY + chimH * 0.34, chimZLocal);
    lidOffset.add(chimBody);
    chimBodyGeo.dispose();

    const chimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.024 * S, 0.092 * S, 0.006 * S, 1, 2.6));
    const chimCap = makeMesh('roof_chimney_cap', chimCapGeo, matTrim);
    chimCap.position.set(chimX, chimRoofY + chimH * 0.84, chimZLocal);
    lidOffset.add(chimCap);
    chimCapGeo.dispose();

    // Side Seed-Feeder Tray on +X Post
    const feederY = L.postTopY - 0.34 * S;
    const feederGeo = makeRecessedPanel(0.18 * S, 0.048 * S, 0.15 * S, 0.018 * S, 0.032 * S, 0.008 * S, { upAxis: '+y' });
    const feederMesh = markNamedPart(makeMesh('side_seed_feeder_tray', feederGeo, matPost));
    feederMesh.position.set(L.feederOffsetX, feederY, 0);
    animGroup.add(feederMesh);
    feederGeo.dispose();

    makeStrutBetween(
      'feeder_support_strut',
      [L.postW * 0.35, feederY - 0.14 * S, 0],
      [L.feederOffsetX + 0.03 * S, feederY - 0.012 * S, 0],
      [0.016 * S, 0.014 * S],
      matPost,
      { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );

    const seedMoundGeo = makeSmoothBlob(0.056 * S, {
      wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.2, scaleX: 1.15, scaleY: 0.38, scaleZ: 0.92, seed: 29
    });
    const seedMound = makeMesh('feeder_seed_mound', seedMoundGeo, matSeed);
    seedMound.position.set(L.feederOffsetX, feederY + 0.014 * S, 0);
    animGroup.add(seedMound);
    seedMoundGeo.dispose();

    // Wrought-Iron Hanging Park Lantern on -X Post
    const armRootY = L.postTopY - 0.14 * S;
    const armHookY = armRootY + 0.025 * S;
    const armPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.11 * S, 0.056 * S, 0.005 * S, 1, 2.8));
    const armPlate = makeMesh('lantern_bracket_plate', armPlateGeo, matIron);
    armPlate.position.set(-(L.postW * 0.5 + 0.004 * S), armRootY, 0);
    animGroup.add(armPlate);
    armPlateGeo.dispose();

    const armCurveGeo = makeTaperedTube([
      [-(L.postW * 0.42), armRootY - 0.018 * S, 0],
      [-(L.postW * 0.5 + 0.08 * S), armRootY + 0.042 * S, 0],
      [-L.lanternOffsetX + 0.035 * S, armHookY + 0.036 * S, 0],
      [-L.lanternOffsetX, armHookY, 0]
    ], [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_iron_bracket', armCurveGeo, matIron));
    animGroup.add(armMesh);
    armCurveGeo.dispose();

    const lanternTopY = armHookY - 0.052 * S;
    const lanternH = 0.145 * S;
    const rLantern = 0.052 * S;

    makeStrutBetween(
      'lantern_chain_link',
      [-L.lanternOffsetX, armHookY + 0.004 * S, 0],
      [-L.lanternOffsetX, lanternTopY - 0.006 * S, 0],
      [0.006 * S, 0.006 * S],
      matIron,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 1.18, 0],
      [rLantern * 0.92, 0.026 * S],
      [rLantern * 0.42, 0.052 * S],
      [0, 0.062 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('park_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(-L.lanternOffsetX, lanternTopY - 0.054 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBotY = lanternTopY - 0.054 * S - lanternH;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 0.58, 0],
      [rLantern * 1.05, 0.028 * S],
      [0, 0.028 * S]
    ], 8));
    const lanternBase = makeMesh('park_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(-L.lanternOffsetX, lanternBotY - 0.026 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLantern * 0.86, rLantern * 0.78, lanternH, 8);
    const glassMesh = markNamedPart(makeMesh('park_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(-L.lanternOffsetX, lanternBotY + lanternH * 0.5, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = new THREE.CylinderGeometry(rLantern * 0.34, rLantern * 0.38, lanternH * 0.56, 8);
    const coreMesh = markNamedPart(makeMesh('park_lantern_core', coreGeo, matLanternCore, false));
    coreMesh.position.set(-L.lanternOffsetX, lanternBotY + lanternH * 0.46, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci + 0.5) * Math.PI * 0.5;
      const cx = -L.lanternOffsetX + Math.cos(ang) * rLantern * 0.94;
      const cz = Math.sin(ang) * rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_rib_${ci + 1}`,
        [cx, lanternBotY, cz],
        [cx, lanternTopY - 0.052 * S, cz],
        [0.005 * S, 0.005 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }
  boltGeo.dispose();

  // 8. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('interior_socket', animGroup, [0, nestFloorY + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.roofPitchH + L.roofThick * 0.95, L.houseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, entryY - L.rEntry - 0.022 * S, entryZ + L.perchLen * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_birdhouse_post',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([deckMesh, cabinMesh, roofMesh], {
    name: 'col_birdhouse_cabin',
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