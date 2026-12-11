// Asset: sunken_ship_anchor | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Stylized sunken Admiralty anchor embedded in a coral-encrusted seabed plinth with interlocking chain.

export const meta = {
  id: 'sunken_ship_anchor',
  name: 'Sunken Ship Anchor',
  pack: 'underwater',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.10,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_landmark', 'underwater_cover', 'customizable_colorway'],
  sceneTags: ['underwater', 'sunken', 'anchor', 'shipwreck', 'coral', 'maritime', 'seabed', 'reef'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front seabed approach anchor facing the primary fluke and trailing chain',
    roof_mount: 'Upper mooring ring crown mount for buoy lines, seabirds, or underwater beacons',
    chain_end: 'Terminal anchor chain link on the seabed for extending modular chain paths',
    coral_perch: 'Asymmetric reef rock and coral perch for small fish, crabs, or collectible shells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_iron',
      options: ['verdigris_iron', 'deep_abyssal', 'gilded_galleon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anchorHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.60,
      max: 2.80,
      step: 0.10
    },
    chainLinks: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
    },
    hasCoralAndBarnacles: {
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
      label: 'Verdigris Reef Anchor',
      values: { colorway: 'verdigris_iron', accentColor: '', anchorHeight: 2.15, chainLinks: 6, hasCoralAndBarnacles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Abyssal Anchor',
      values: { colorway: 'deep_abyssal', accentColor: '', anchorHeight: 1.60, chainLinks: 3, hasCoralAndBarnacles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Galleon Anchor',
      values: { colorway: 'gilded_galleon', accentColor: '', anchorHeight: 2.80, chainLinks: 9, hasCoralAndBarnacles: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Bioluminescent Trench',
      values: { colorway: 'deep_abyssal', accentColor: '#00E5FF', anchorHeight: 2.25, chainLinks: 7, hasCoralAndBarnacles: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Salvage Anchor',
      values: { colorway: 'gilded_galleon', accentColor: '#FF9E2C', anchorHeight: 2.40, chainLinks: 5, hasCoralAndBarnacles: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'sunken_galleon_hull',
    'coral_reef_arch',
    'barnacle_treasure_chest',
    'deep_sea_diving_bell'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeImplicitBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_iron', 'deep_abyssal', 'gilded_galleon'], 'verdigris_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anchorHeight = clamp(options.anchorHeight, 1.60, 2.80, 2.15);
  const chainLinks = clampInt(options.chainLinks, 3, 9, 6);
  const hasCoralAndBarnacles = options.hasCoralAndBarnacles !== undefined ? Boolean(options.hasCoralAndBarnacles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anchorHeight, chainLinks, hasCoralAndBarnacles, nightMode, scale: scaleVal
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
    verdigris_iron: {
      iron: '#3E5458',
      bronze: '#B89452',
      wood: '#725238',
      sand: '#D9BF8C',
      rock: '#5D6A73',
      coral: '#E8626B',
      barnacle: '#D8D4C5',
      kelp: '#2E7D5B',
      glow: '#00E5FF'
    },
    deep_abyssal: {
      iron: '#2E3A47',
      bronze: '#7C8E9E',
      wood: '#4B3D35',
      sand: '#8D99A6',
      rock: '#3D4854',
      coral: '#9E5CE6',
      barnacle: '#B9C4CC',
      kelp: '#1E6B6B',
      glow: '#00E5FF'
    },
    gilded_galleon: {
      iron: '#433C38',
      bronze: '#D8A648',
      wood: '#8A5A32',
      sand: '#E4C68B',
      rock: '#6D6862',
      coral: '#F07A48',
      barnacle: '#E3DBC8',
      kelp: '#3B8A58',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hTotal = anchorHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.92 * S;
  const shankLen = hTotal * 0.76;
  const shankWBot = 0.22 * S;
  const shankWTop = 0.16 * S;
  const armSpan = hTotal * 0.44;
  const armRise = hTotal * 0.30;
  const stockLen = hTotal * 0.54;
  const stockH = 0.18 * S;
  const stockW = 0.20 * S;
  const rRing = 0.21 * S;
  const rRingTube = 0.044 * S;
  const cantZ = -0.28;
  const cantX = 0.12;
  const anchorOriginY = plinthH * 0.42;

  const L = strictLayout({
    S,
    hTotal,
    plinthH,
    rPlinth,
    shankLen,
    shankWBot,
    shankWTop,
    armSpan,
    armRise,
    stockLen,
    stockH,
    stockW,
    rRing,
    rRingTube,
    cantZ,
    cantX,
    anchorOriginY,
    chainLinks,
    hasCoralAndBarnacles
  });

  const matSand = makeMat('mat_seabed_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, aoBottom: 0.56
  });
  const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_anchor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_bronze_trim', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_stock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matCoral = makeMat('mat_coral_branch', 'organic_skin', {
    color: pal.coral, roughness: 0.46, metalness: 0.04, microKind: 'horn_bone'
  });
  const matBarnacle = makeMat('mat_barnacle_shell', 'stone_mineral', {
    color: pal.barnacle, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone'
  });
  const matKelp = makeMat('mat_kelp_leaf', 'cloth_accent', {
    color: pal.kelp, roughness: 0.56, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seabed_sand) matByName.mat_seabed_sand.color.set(p.sand);
    if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
    if (matByName.mat_anchor_iron) matByName.mat_anchor_iron.color.set(p.iron);
    if (matByName.mat_bronze_trim) matByName.mat_bronze_trim.color.set(p.bronze);
    if (matByName.mat_stock_wood) matByName.mat_stock_wood.color.set(p.wood);
    if (matByName.mat_coral_branch) matByName.mat_coral_branch.color.set(p.coral);
    if (matByName.mat_barnacle_shell) matByName.mat_barnacle_shell.color.set(p.barnacle);
    if (matByName.mat_kelp_leaf) matByName.mat_kelp_leaf.color.set(p.kelp);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.45);
    }
  });

  // 1. Sculpted Seabed Plinth & Reef Boulders
  const plinthGroup = makeGroup('seabed_plinth_group');
  animGroup.add(plinthGroup);

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.28],
    [L.rPlinth * 0.94, L.plinthH * 0.68],
    [L.rPlinth * 0.64, L.plinthH * 0.95],
    [0, L.plinthH]
  ], 24, [1.14, 1.0, 0.96], 40);
  const plinthMesh = markNamedPart(makeMesh('seabed_plinth', plinthGeo, matSand));
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const sandMoundGeo = makeSmoothBlob(0.38 * S, {
    wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6, scaleX: 1.35, scaleY: 0.44, scaleZ: 1.05, seed: 11
  });
  const sandMound = makeMesh('seabed_burial_mound', sandMoundGeo, matSand);
  sandMound.position.set(-0.22 * S, L.plinthH * 0.72, -0.04 * S);
  plinthGroup.add(sandMound);
  sandMoundGeo.dispose();

  const rockConfigs = [
    { name: 'reef_rock_main', pos: [-0.46 * S, L.plinthH * 0.78, -0.22 * S], rot: [0.08, 0.55, -0.10], scale: 1.0, seed: 21 },
    { name: 'reef_rock_rear', pos: [0.36 * S, L.plinthH * 0.72, -0.34 * S], rot: [-0.06, -0.82, 0.09], scale: 0.82, seed: 37 },
    { name: 'reef_rock_front', pos: [-0.52 * S, L.plinthH * 0.58, 0.28 * S], rot: [0.12, 1.15, -0.05], scale: 0.62, seed: 53 }
  ];
  for (const rc of rockConfigs) {
    const rScale = rc.scale * S;
    const rawRock = makeImplicitBlob([
      { op: 'add', pos: [0, 0, 0], r: 0.24 * rScale },
      { op: 'add', pos: [0.14 * rScale, -0.03 * rScale, 0.08 * rScale], r: 0.17 * rScale },
      { op: 'add', pos: [-0.12 * rScale, 0.07 * rScale, -0.06 * rScale], r: 0.15 * rScale },
      { op: 'sub', pos: [0.06 * rScale, 0.12 * rScale, 0.12 * rScale], r: 0.085 * rScale }
    ], { resolution: 18, blend: 0.14 * rScale, noiseAmp: 0.025 * rScale, noiseFreq: 4.0, seed: rc.seed });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
    const rockMesh = markNamedPart(makeMesh(rc.name, rockGeo, matRock));
    rockMesh.position.set(...rc.pos);
    rockMesh.rotation.set(...rc.rot);
    plinthGroup.add(rockMesh);
    rockGeo.dispose();
  }

  // 2. Hero Sunken Anchor Assembly (Canted & Embedded into Seabed)
  const anchorAssembly = makeOffsetGroup(animGroup, 'anchor_cant_offset', {
    rot: [L.cantX, 0.16, L.cantZ],
    pos: [-0.06 * S, L.anchorOriginY, -0.04 * S]
  });

  // Crown base bolster
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankWBot * 1.48, 0.22 * S, L.shankWBot * 1.32, 0.048 * S, 2, 2.35
  ));
  const crownMesh = markNamedPart(makeMesh('anchor_crown', crownGeo, matIron));
  crownMesh.position.set(0, 0.10 * S, 0);
  anchorAssembly.add(crownMesh);
  crownGeo.dispose();

  // Tapered main shank
  const shankGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankWBot, L.shankLen, L.shankWBot * 0.92, 0.036 * S, 2, 2.45, L.shankWTop / L.shankWBot
  ));
  const shankMesh = markNamedPart(makeMesh('anchor_shank', shankGeo, matIron));
  shankMesh.position.set(0, 0.14 * S + L.shankLen * 0.5, 0);
  anchorAssembly.add(shankMesh);
  shankGeo.dispose();

  // Mid-shank reinforcement collar & rivets
  const collarY = 0.14 * S + L.shankLen * 0.44;
  const collarW = L.shankWBot * 0.96;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    collarW * 1.18, 0.11 * S, collarW * 1.14, 0.018 * S, 2, 2.5
  ));
  const collarMesh = markNamedPart(makeMesh('anchor_shank_collar', collarGeo, matBronze));
  collarMesh.position.set(0, collarY, 0);
  anchorAssembly.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`shank_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rv.position.set(sx * collarW * 0.46, collarY, sz * collarW * 0.58);
      anchorAssembly.add(rv);
    }
  }

  // Front shipyard bronze medallion + maritime anchor decal
  const rMedallion = 0.072 * S;
  const bossGeo = makeLatheProfile([
    [0, 0],
    [rMedallion * 1.08, 0],
    [rMedallion * 1.06, 0.018 * S],
    [rMedallion * 0.96, 0.026 * S],
    [0, 0.026 * S]
  ], 18, null, 35);
  const bossMesh = markNamedPart(makeMesh('anchor_shipyard_medallion', bossGeo, matBronze));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, 0.14 * S + L.shankLen * 0.62, L.shankWBot * 0.40);
  anchorAssembly.add(bossMesh);
  bossGeo.dispose();

  const matAnchorDecal = makeCanvasDecal('mat_maritime_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#2A383E',
      primaryColor: '#E6B84C',
      accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('anchor_medallion_crest', bossMesh, matAnchorDecal, [rMedallion * 1.72, rMedallion * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: anchorAssembly
  });

  // Curved Left & Right Arms + Sculpted Barbed Flukes
  const flukePts = [
    [0, 0.24 * S],
    [0.16 * S, 0.02 * S],
    [0.20 * S, -0.14 * S],
    [0.06 * S, -0.09 * S],
    [0, -0.15 * S],
    [-0.06 * S, -0.09 * S],
    [-0.20 * S, -0.14 * S],
    [-0.16 * S, 0.02 * S]
  ];
  const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.056 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const flukeRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.28 * S, 0.072 * S, 0.012 * S, 1, 2.6, 0.55));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * 0.05 * S, 0.11 * S, 0],
      [sgn * L.armSpan * 0.42, 0.14 * S, 0],
      [sgn * L.armSpan * 0.78, 0.14 * S + L.armRise * 0.42, 0],
      [sgn * L.armSpan, 0.14 * S + L.armRise, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [
      0.088 * S, 0.078 * S, 0.066 * S, 0.052 * S
    ], 16, 10, { profile: 'rect', squareness: 0.74, capEnds: true }));
    const armMesh = markNamedPart(makeMesh(`anchor_arm_${tag}`, armGeo, matIron));
    anchorAssembly.add(armMesh);
    armGeo.dispose();

    const tipX = sgn * L.armSpan;
    const tipY = 0.14 * S + L.armRise;
    const flukeGroup = makeGroup(`anchor_fluke_${tag}_grp`);
    flukeGroup.position.set(tipX, tipY, 0);
    flukeGroup.rotation.set(0, sgn * 0.18, -sgn * 0.52);
    anchorAssembly.add(flukeGroup);

    const flukeMesh = markNamedPart(makeMesh(`anchor_fluke_${tag}`, flukeGeo, matIron));
    flukeGroup.add(flukeMesh);

    const ribMesh = makeMesh(`anchor_fluke_rib_${tag}`, flukeRibGeo, matBronze);
    ribMesh.position.set(0, 0.02 * S, 0);
    flukeGroup.add(ribMesh);
  }
  flukeGeo.dispose();
  flukeRibGeo.dispose();

  // Heavy Wooden Cross-Stock (along Z axis for strong 3D volume from all 4 views)
  const stockY = 0.14 * S + L.shankLen * 0.86;
  const stockTimberGeo = makeRoundedBox(L.stockW * 0.52, L.stockH, L.stockLen, 0.024 * S, 2, 2.4, 0.94);
  for (const [ti, sx] of [[1, -1], [2, 1]]) {
    const timber = markNamedPart(makeMesh(`anchor_stock_timber_${ti}`, stockTimberGeo, matWood));
    timber.position.set(sx * L.stockW * 0.25, stockY, 0);
    timber.rotation.set((rand() - 0.5) * 0.025, 0, (rand() - 0.5) * 0.02);
    anchorAssembly.add(timber);
  }
  stockTimberGeo.dispose();

  // Iron clamping hoops & end bolts along wooden stock
  const hoopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.stockW * 1.12, L.stockH * 1.12, 0.056 * S, 0.012 * S, 2, 2.5
  ));
  for (const [hi, hz] of [[1, -L.stockLen * 0.42], [2, -L.stockLen * 0.18], [3, L.stockLen * 0.18], [4, L.stockLen * 0.42]]) {
    const hoop = makeMesh(`anchor_stock_hoop_${hi}`, hoopGeo, matIron);
    hoop.position.set(0, stockY, hz);
    anchorAssembly.add(hoop);

    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`stock_hoop_bolt_${hi}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBronze);
      bolt.position.set(0, stockY + sy * L.stockH * 0.58, hz);
      anchorAssembly.add(bolt);
    }
  }
  hoopGeo.dispose();

  // Anchor Head Boss, Shackle Pin & Mooring Ring
  const headY = 0.14 * S + L.shankLen + 0.06 * S;
  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.shankWTop * 1.32, 0.18 * S, L.shankWTop * 1.24, 0.036 * S, 2, 2.35
  ));
  const headMesh = markNamedPart(makeMesh('anchor_head_boss', headGeo, matIron));
  headMesh.position.set(0, headY, 0);
  anchorAssembly.add(headMesh);
  headGeo.dispose();

  const rPin = 0.036 * S;
  const pinLen = L.shankWTop * 1.65;
  const pinGeo = makeLatheProfile([
    [0, -pinLen * 0.5],
    [rPin * 1.25, -pinLen * 0.5],
    [rPin * 1.25, -pinLen * 0.40],
    [rPin, -pinLen * 0.36],
    [rPin, pinLen * 0.36],
    [rPin * 1.25, pinLen * 0.40],
    [rPin * 1.25, pinLen * 0.5],
    [0, pinLen * 0.5]
  ], 12, null, 35);
  const pinMesh = markNamedPart(makeMesh('anchor_shackle_pin', pinGeo, matBronze));
  pinMesh.rotation.z = Math.PI * 0.5;
  pinMesh.position.set(0, headY + 0.03 * S, 0);
  anchorAssembly.add(pinMesh);
  pinGeo.dispose();

  // Chunky Mooring Ring
  const ringPts = [];
  const ringSegs = 20;
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0]);
  }
  const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rRingTube, 24, 10, { closed: true }));
  const ringMesh = markNamedPart(makeMesh('anchor_mooring_ring', ringGeo, matIron));
  ringMesh.position.set(0, headY + L.rRing * 0.84, 0);
  ringMesh.rotation.y = 0.24;
  anchorAssembly.add(ringMesh);
  ringGeo.dispose();

  // 3. Interlocking Forged Anchor Chain (3..9 links via chainLinks knob)
  const linkHalfL = 0.088 * S;
  const linkHalfW = 0.052 * S;
  const rLinkTube = 0.024 * S;
  const linkPts = [];
  const linkSegs = 16;
  for (let i = 0; i < linkSegs; i++) {
    const a = (i / linkSegs) * Math.PI * 2;
    const cx = Math.cos(a);
    const sy = Math.sin(a);
    linkPts.push([
      Math.sign(cx) * Math.pow(Math.abs(cx), 0.78) * linkHalfW,
      Math.sign(sy) * Math.pow(Math.abs(sy), 0.78) * linkHalfL,
      0
    ]);
  }
  const linkGeo = bakeConvexEdgeHighlight(makeTaperedTube(linkPts, rLinkTube, 18, 8, { closed: true }));

  // Compute world-space top ring hook point so chain cascades cleanly from the mooring ring to the seabed
  anchorAssembly.updateMatrixWorld(true);
  const hookLocal = new THREE.Vector3(0.06 * S, headY + L.rRing * 0.84 + L.rRing * 0.42, 0.08 * S);
  const hookWorld = hookLocal.clone().applyMatrix4(anchorAssembly.matrixWorld);

  const chainCurve = new THREE.CatmullRomCurve3([
    hookWorld,
    new THREE.Vector3(hookWorld.x + 0.14 * S, hookWorld.y * 0.68, hookWorld.z + 0.24 * S),
    new THREE.Vector3(0.28 * S, L.plinthH + 0.18 * S, 0.34 * S),
    new THREE.Vector3(0.46 * S, L.plinthH * 0.72 + 0.04 * S, 0.48 * S),
    new THREE.Vector3(0.68 * S, L.plinthH * 0.34 + 0.04 * S, 0.56 * S)
  ]);

  const chainGroup = makeGroup('anchor_chain_group');
  animGroup.add(chainGroup);
  let lastLinkPos = [0.52 * S, L.plinthH * 0.55, 0.52 * S];
  const upVec = new THREE.Vector3(0, 1, 0);
  const qAlign = new THREE.Quaternion();
  const qTwist = new THREE.Quaternion();

  for (let i = 0; i < L.chainLinks; i++) {
    const t = L.chainLinks === 1 ? 0.15 : 0.04 + (i / (L.chainLinks - 1)) * 0.90;
    const pt = chainCurve.getPoint(t);
    const tang = chainCurve.getTangent(t).normalize();
    qAlign.setFromUnitVectors(upVec, tang);
    qTwist.setFromAxisAngle(upVec, (i % 2) * (Math.PI * 0.5) + 0.35);
    qAlign.multiply(qTwist);

    const linkMesh = makeMesh(`anchor_chain_link_${i + 1}`, linkGeo, i % 3 === 0 ? matBronze : matIron);
    linkMesh.position.copy(pt);
    linkMesh.quaternion.copy(qAlign);
    chainGroup.add(linkMesh);
    if (i === L.chainLinks - 1) {
      lastLinkPos = [pt.x, pt.y, pt.z];
    }
  }
  linkGeo.dispose();

  // 4. Living Underwater Growth: Staghorn Coral, Barnacles, Bioluminescent Anemones & Kelp
  if (L.hasCoralAndBarnacles) {
    const ecoGroup = makeGroup('underwater_growth_group');
    animGroup.add(ecoGroup);

    // Asymmetric Staghorn Coral Cluster on main reef rock
    const coralA = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [-0.04 * S, 0.26 * S, 0.02 * S], r: [0.065 * S, 0.042 * S] },
      { op: 'add', a: [-0.02 * S, 0.12 * S, 0.01 * S], b: [-0.17 * S, 0.24 * S, 0.09 * S], r: [0.046 * S, 0.032 * S] },
      { op: 'add', a: [-0.01 * S, 0.15 * S, 0.01 * S], b: [0.12 * S, 0.28 * S, -0.05 * S], r: [0.044 * S, 0.030 * S] },
      { op: 'add', a: [0.04 * S, 0.08 * S, 0.04 * S], b: [0.09 * S, 0.19 * S, 0.14 * S], r: [0.038 * S, 0.026 * S] }
    ], { resolution: 18, blend: 0.055 * S, noiseAmp: 0.012 * S, noiseFreq: 6.0, seed: 71 });
    const coralMeshA = markNamedPart(makeMesh('coral_cluster_main', coralA, matCoral));
    coralMeshA.position.set(-0.44 * S, L.plinthH * 0.92, -0.14 * S);
    coralMeshA.rotation.set(0.08, 0.45, 0.12);
    ecoGroup.add(coralMeshA);
    coralA.dispose();

    // Secondary Rear Coral Cluster for back_34 richness
    const coralB = makeImplicitBlob([
      { op: 'add', a: [0, 0, 0], b: [0.05 * S, 0.20 * S, -0.03 * S], r: [0.052 * S, 0.034 * S] },
      { op: 'add', a: [0.02 * S, 0.10 * S, 0], b: [0.14 * S, 0.18 * S, 0.06 * S], r: [0.036 * S, 0.024 * S] },
      { op: 'add', a: [0.01 * S, 0.12 * S, -0.02 * S], b: [-0.08 * S, 0.21 * S, -0.09 * S], r: [0.034 * S, 0.022 * S] }
    ], { resolution: 16, blend: 0.045 * S, noiseAmp: 0.010 * S, noiseFreq: 6.0, seed: 89 });
    const coralMeshB = makeMesh('coral_cluster_rear', coralB, matCoral);
    coralMeshB.position.set(0.36 * S, L.plinthH * 0.86, -0.30 * S);
    coralMeshB.rotation.set(-0.10, -0.65, -0.08);
    ecoGroup.add(coralMeshB);
    coralB.dispose();

    // Encrusted Barnacles along lower shank, crown & buried arm (watertight lathe cones)
    const rBarnacle = 0.034 * S;
    const barnacleGeo = makeLatheProfile([
      [0, 0],
      [rBarnacle, 0],
      [rBarnacle * 0.92, rBarnacle * 0.45],
      [rBarnacle * 0.56, rBarnacle * 0.92],
      [rBarnacle * 0.34, rBarnacle * 0.62],
      [0, rBarnacle * 0.56]
    ], 10, null, 35);
    const barnaclePlacements = [
      { pos: [-0.08 * S, 0.24 * S, L.shankWBot * 0.44], rot: [Math.PI * 0.45, 0, 0.15], sc: 1.15 },
      { pos: [-0.04 * S, 0.32 * S, L.shankWBot * 0.44], rot: [Math.PI * 0.48, 0, -0.10], sc: 0.82 },
      { pos: [0.09 * S, 0.20 * S, -L.shankWBot * 0.44], rot: [-Math.PI * 0.46, 0, 0.12], sc: 1.05 },
      { pos: [-L.armSpan * 0.52, 0.19 * S, 0.055 * S], rot: [Math.PI * 0.40, 0, 0.22], sc: 1.0 },
      { pos: [L.armSpan * 0.62, 0.14 * S + L.armRise * 0.34, -0.055 * S], rot: [-Math.PI * 0.42, 0, -0.18], sc: 0.90 },
      { pos: [0.05 * S, stockY + L.stockH * 0.44, -L.stockLen * 0.30], rot: [0.08, 0.3, -0.12], sc: 0.88 }
    ];
    barnaclePlacements.forEach((bp, idx) => {
      const bm = makeMesh(`anchor_barnacle_${idx + 1}`, barnacleGeo, matBarnacle);
      bm.position.set(...bp.pos);
      bm.rotation.set(...bp.rot);
      bm.scale.setScalar(bp.sc);
      anchorAssembly.add(bm);
    });
    barnacleGeo.dispose();

    // Localized Bioluminescent Sea Anemone Polyps (<= 10% accent area for nightMode glow)
    const bulbGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.5, seed: 41 });
    const glowSpots = [
      [-0.40 * S, L.plinthH * 0.96, 0.02 * S],
      [-0.50 * S, L.plinthH * 0.82, 0.20 * S],
      [0.30 * S, L.plinthH * 0.88, -0.22 * S],
      [0.14 * S, L.plinthH * 0.95, 0.16 * S]
    ];
    glowSpots.forEach((gp, idx) => {
      const gm = makeMesh(`bio_anemone_${idx + 1}`, bulbGeo, matGlow, false);
      gm.position.set(...gp);
      gm.scale.set(1.0, 0.78 + (idx % 2) * 0.24, 1.0);
      ecoGroup.add(gm);
    });
    bulbGeo.dispose();

    // Swaying Kelp / Seaweed Ribbon Fronds rooted behind & beside the reef rocks
    const kelpConfigs = [
      { pos: [-0.36 * S, L.plinthH * 0.68, -0.36 * S], rotY: 0.35, h: 0.86 * S, w: 0.11 * S },
      { pos: [-0.26 * S, L.plinthH * 0.72, -0.40 * S], rotY: -0.45, h: 0.68 * S, w: 0.095 * S },
      { pos: [0.42 * S, L.plinthH * 0.64, -0.22 * S], rotY: 1.10, h: 0.74 * S, w: 0.10 * S },
      { pos: [0.22 * S, L.plinthH * 0.70, -0.44 * S], rotY: -1.20, h: 0.58 * S, w: 0.09 * S }
    ];
    kelpConfigs.forEach((kc, idx) => {
      const kelpGeo = makeSubdividedSheet(kc.w, kc.h, 0.006 * S, {
        segX: 3, segY: 8, topWidthRatio: 0.28, bottomWidthRatio: 0.75,
        curveZ: 0.12 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
      });
      const km = makeMesh(`seabed_kelp_${idx + 1}`, kelpGeo, matKelp);
      km.position.set(...kc.pos);
      km.rotation.set(0.08, kc.rotY, (idx % 2 === 0 ? 1 : -1) * 0.10);
      km.receiveShadow = false;
      ecoGroup.add(km);
      kelpGeo.dispose();
    });
  }

  rivetGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  const ringTopWorld = new THREE.Vector3(0, headY + L.rRing * 1.84, 0).applyMatrix4(anchorAssembly.matrixWorld);
  addSocket('front_entry', animGroup, [0, 0.02 * S, L.rPlinth * 1.05], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [ringTopWorld.x, ringTopWorld.y, ringTopWorld.z], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('chain_end', animGroup, lastLinkPos, [0, 0.65, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('coral_perch', animGroup, [-0.44 * S, L.plinthH + 0.26 * S, -0.14 * S], [0, 0.4, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_seabed_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(anchorAssembly, {
    name: 'col_anchor_body',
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