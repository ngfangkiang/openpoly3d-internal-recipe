// Asset: painted_wooden_birdhouse | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi cozy_artisan_wood
// Features: recessed nest cavity + hinged clean-out door, hand-painted decals, gabled shingled roof, porch lantern

export const meta = {
  id: 'painted_wooden_birdhouse',
  name: 'Painted Wooden Birdhouse',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'ambient_light', 'customizable_colorway'],
  sceneTags: ['birdhouse', 'garden', 'wood', 'cozy', 'outdoor', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow birdhouse nest cavity for eggs, small pickups, or status effects',
    top_stack: 'Top center of roof ridge for perching birds or small decorative props',
    slot_1: 'Front wooden perch dowel outside the entrance hole'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_sky',
      options: ['cottage_sky', 'sunflower_barn', 'sage_woodland']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.45,
      max: 1.15,
      step: 0.05
    },
    hasPorchLantern: {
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
      label: 'Cottage Sky Birdhouse',
      values: { colorway: 'cottage_sky', accentColor: '', postHeight: 0.78, hasPorchLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Woodland Nestbox',
      values: { colorway: 'sage_woodland', accentColor: '', postHeight: 0.45, hasPorchLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Sunflower Garden House',
      values: { colorway: 'sunflower_barn', accentColor: '', postHeight: 1.15, hasPorchLantern: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Cottage',
      values: { colorway: 'cottage_sky', accentColor: '#FF9E2C', postHeight: 0.85, hasPorchLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Clean-Out Barn Box',
      values: { colorway: 'sunflower_barn', accentColor: '#FF3B6B', postHeight: 0.65, hasPorchLantern: false, openAmount: 0.8, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'painted_garden_watering_can',
    'wooden_bird_feeder_tray',
    'cozy_camp_lantern_post',
    'flower_box_picket_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_sky', 'sunflower_barn', 'sage_woodland'], 'cottage_sky');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.45, 1.15, 0.78);
  const hasPorchLantern = options.hasPorchLantern !== undefined ? Boolean(options.hasPorchLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasPorchLantern, openAmount, nightMode, scale: scaleVal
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
    cottage_sky:    { paint: '#6BB6D6', roof: '#8F5632', post: '#9C6B3F', trim: '#FFF3DC', accent: '#E06D53', stone: '#868D96', brass: '#D4A24C', iron: '#3A414A', egg: '#A8E0F0', glow: '#FF9E2C' },
    sunflower_barn: { paint: '#E5B842', roof: '#B53F3A', post: '#8A5A34', trim: '#FFF6E5', accent: '#3B8C5A', stone: '#7E858E', brass: '#DDA84F', iron: '#363C45', egg: '#CBE8C2', glow: '#FF9E2C' },
    sage_woodland:  { paint: '#6D9F71', roof: '#5C3D28', post: '#8C623D', trim: '#F2E2C4', accent: '#C93B4B', stone: '#78808A', brass: '#C89B4B', iron: '#333942', egg: '#F4D8B8', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_sky;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.34 * S;
  const plinthH = 0.068 * S;
  const plinthD = 0.34 * S;
  const collarW = 0.19 * S;
  const collarH = 0.046 * S;
  const collarD = 0.19 * S;
  const postW = 0.096 * S;
  const postH = postHeight * S;
  const postD = 0.096 * S;
  const platW = 0.42 * S;
  const platH = 0.042 * S;
  const platD = 0.44 * S;
  const platY = plinthH + postH;
  const houseBaseY = platY + platH;
  const houseW = 0.34 * S;
  const houseH = 0.36 * S;
  const houseD = 0.36 * S;
  const houseCenterY = houseBaseY + houseH * 0.5;
  const eaveY = houseBaseY + houseH;
  const roofW = 0.50 * S;
  const roofD = 0.48 * S;
  const roofPitchH = 0.22 * S;
  const roofThick = 0.036 * S;
  const roofSag = 0.022 * S;
  const doorW = houseD - 0.082 * S;
  const doorH = houseH - 0.082 * S;
  const rHole = 0.048 * S;
  const rPerch = 0.012 * S;
  const rNest = 0.082 * S;
  const rLantern = 0.042 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, collarW, collarH, collarD,
    postW, postH, postD, platW, platH, platD, platY,
    houseBaseY, houseW, houseH, houseD, houseCenterY, eaveY,
    roofW, roofD, roofPitchH, roofThick, roofSag,
    doorW, doorH, rHole, rPerch, rNest, rLantern,
    hasPorchLantern
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matPaint = makeMat('mat_birdhouse_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.48, metalness: 0.03,
    microTexture: true, microKind: 'wood', normalScale: 0.22,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_birdhouse_roof', 'wood_natural', {
    color: pal.roof, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'roof_tiles', normalScale: 0.35,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matPost = makeMat('mat_birdhouse_post', 'wood_natural', {
    color: pal.post, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.30,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_birdhouse_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.03,
    aoMode: 'warm'
  });
  const matAccent = makeMat('mat_birdhouse_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.04,
    aoMode: 'warm'
  });
  const matStone = makeMat('mat_birdhouse_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.38,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_birdhouse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_birdhouse_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matNest = makeMat('mat_birdhouse_nest', 'wood_natural', {
    color: '#C79B58', roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.42
  });
  const matEgg = makeMat('mat_birdhouse_egg', 'organic_skin', {
    color: pal.egg, roughness: 0.16, metalness: 0.04
  });
  const matDark = makeMat('mat_birdhouse_dark', 'secondary_trim', {
    color: '#2B211A', roughness: 0.90, metalness: 0.0
  });
  const matLeaf = makeMat('mat_birdhouse_leaf', 'cloth_accent', {
    color: '#4E9A46', roughness: 0.54, metalness: 0.02
  });
  const matGlow = makeMat('mat_birdhouse_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_sky;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_birdhouse_paint) matByName.mat_birdhouse_paint.color.set(p.paint);
    if (matByName.mat_birdhouse_roof) matByName.mat_birdhouse_roof.color.set(p.roof);
    if (matByName.mat_birdhouse_post) matByName.mat_birdhouse_post.color.set(p.post);
    if (matByName.mat_birdhouse_trim) matByName.mat_birdhouse_trim.color.set(p.trim);
    if (matByName.mat_birdhouse_accent) matByName.mat_birdhouse_accent.color.set(p.accent);
    if (matByName.mat_birdhouse_stone) matByName.mat_birdhouse_stone.color.set(p.stone);
    if (matByName.mat_birdhouse_brass) matByName.mat_birdhouse_brass.color.set(p.brass);
    if (matByName.mat_birdhouse_iron) matByName.mat_birdhouse_iron.color.set(p.iron);
    if (matByName.mat_birdhouse_egg) matByName.mat_birdhouse_egg.color.set(p.egg);
    if (matByName.mat_birdhouse_glow) {
      matByName.mat_birdhouse_glow.color.set(gHex);
      setDayEmissive(matByName.mat_birdhouse_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_birdhouse_glow, gHex, 1.45);
    }
  });

  // 1. Stone Plinth, Collar, Timber Post & Mounting Platform
  const postGroup = makeGroup('post_assembly');
  animGroup.add(postGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smooth, 0.90));
  const plinthMesh = markNamedPart(makeMesh('birdhouse_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  postGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.012 * S, 2, smooth, 0.88));
  const collarMesh = makeMesh('post_base_collar', collarGeo, matPost);
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  postGroup.add(collarMesh);
  collarGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.02 * S, L.postD, 0.016 * S, 2, smooth, 0.94));
  const postMesh = markNamedPart(makeMesh('birdhouse_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5, 0);
  postGroup.add(postMesh);
  postGeo.dispose();

  const platGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platD, 0.012 * S, 2, smooth));
  const platMesh = markNamedPart(makeMesh('birdhouse_platform', platGeo, matTrim));
  platMesh.position.set(0, L.platY + L.platH * 0.5, 0);
  postGroup.add(platMesh);
  platGeo.dispose();

  const braceStartY = Math.max(L.plinthH + L.collarH + 0.03 * S, L.platY - 0.14 * S);
  for (const [bIdx, bx, bz] of [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]]) {
    makeStrutBetween(
      `post_corbel_${bIdx}`,
      [bx * L.postW * 0.36, braceStartY, bz * L.postD * 0.36],
      [bx * L.platW * 0.38, L.platY + 0.008 * S, bz * L.platD * 0.38],
      0.016 * S,
      matPost,
      { embed: 0.014 * S, radialSeg: 8, parent: postGroup }
    );
  }

  // 2. Birdhouse Cabin Body (True Hollow Cavity Opening +X for Clean-Out Door)
  const cabinGroup = makeGroup('cabin_assembly');
  animGroup.add(cabinGroup);

  const cabinGeo = makeRecessedPanel(L.houseW, L.houseH, L.houseD, 0.038 * S, L.houseW * 0.62, 0.014 * S, { upAxis: '+x' });
  const cabinMesh = markNamedPart(makeMesh('birdhouse_cabin', cabinGeo, matPaint));
  cabinMesh.position.set(0, L.houseCenterY, 0);
  cabinGroup.add(cabinMesh);
  cabinGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.houseH + 0.008 * S, 0.032 * S, 0.008 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`cabin_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(
        sx * (L.houseW * 0.5 - 0.008 * S),
        L.houseCenterY,
        sz * (L.houseD * 0.5 - 0.008 * S)
      );
      cabinGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  // Front Entrance Hole, Painted Collar, Perch Dowel & Mini Seed Rail (+Z)
  const holeY = L.houseBaseY + L.houseH * 0.60;
  const holeDiscGeo = new THREE.CylinderGeometry(L.rHole, L.rHole, 0.016 * S, 18);
  const holeDisc = markNamedPart(makeMesh('entrance_hole_recess', holeDiscGeo, matDark, false));
  holeDisc.rotation.x = Math.PI / 2;
  holeDisc.position.set(0, holeY, L.houseD * 0.5 + 0.002 * S);
  cabinGroup.add(holeDisc);
  holeDiscGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(L.rHole + 0.007 * S, 0.015 * S, 10, 22);
  const ringMesh = markNamedPart(makeMesh('entrance_ring_trim', ringGeo, matTrim));
  ringMesh.position.set(0, holeY, L.houseD * 0.5 + 0.009 * S);
  cabinGroup.add(ringMesh);
  ringGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, 0],
    [L.rPerch * 1.15, 0],
    [L.rPerch, 0.018 * S],
    [L.rPerch * 0.92, 0.072 * S],
    [L.rPerch * 1.28, 0.086 * S],
    [L.rPerch * 0.95, 0.098 * S],
    [0, 0.102 * S]
  ], 12);
  const perchMesh = markNamedPart(makeMesh('birdhouse_perch', perchGeo, matPost));
  perchMesh.rotation.x = Math.PI / 2;
  perchMesh.position.set(0, L.houseBaseY + L.houseH * 0.34, L.houseD * 0.5 - 0.015 * S);
  cabinGroup.add(perchMesh);
  perchGeo.dispose();

  const seedRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.72, 0.024 * S, 0.032 * S, 0.007 * S, 1, smooth));
  const seedRail = makeMesh('front_seed_rail', seedRailGeo, matAccent);
  seedRail.position.set(0, L.houseBaseY + 0.014 * S, L.houseD * 0.5 + 0.026 * S);
  cabinGroup.add(seedRail);
  seedRailGeo.dispose();

  // Hand-Painted Front Nameplate Decal (+Z)
  const matFrontDecal = makeCanvasDecal('mat_birdhouse_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E06D53';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4E9A46';
    ctx2d.beginPath();
    ctx2d.arc(38, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.arc(w - 38, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E06D53';
    ctx2d.beginPath();
    ctx2d.arc(38, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.arc(w - 38, h * 0.5, 7, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#5C3D28';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEST NO. 7', w * 0.5, h * 0.52, w - 110);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.02 });
  mountSurfaceDecal('birdhouse_front_plaque', cabinMesh, matFrontDecal, [0.19 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, -0.108 * S],
    surfaceOffset: 0.005 * S,
    parent: cabinGroup
  });

  // Back Face Ventilation Shutter & Hanging Cleat (-Z for back_34 polish)
  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.022 * S, 0.007 * S, 1, smooth));
  const backPlaque = makeMesh('back_vent_plaque', backPlaqueGeo, matTrim);
  backPlaque.position.set(0, L.houseBaseY + L.houseH * 0.56, -L.houseD * 0.5 - 0.008 * S);
  cabinGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const slatGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const [sIdx, sy] of [[1, 0.032], [2, 0.0], [3, -0.032]]) {
    const slat = makeMesh(`back_vent_slat_${sIdx}`, slatGeo, matAccent);
    slat.position.set(0, L.houseBaseY + L.houseH * 0.56 + sy * S, -L.houseD * 0.5 - 0.018 * S);
    slat.rotation.x = 0.25;
    cabinGroup.add(slat);
  }
  slatGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.044 * S, 0.024 * S, 0.007 * S, 1, smooth));
  const backCleat = makeMesh('back_mount_cleat', cleatGeo, matPost);
  backCleat.position.set(0, L.houseBaseY + L.houseH * 0.20, -L.houseD * 0.5 - 0.008 * S);
  cabinGroup.add(backCleat);
  cleatGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 16);
  const rearRing = makeMesh('back_hang_ring', rearRingGeo, matBrass);
  rearRing.position.set(0, L.houseBaseY + L.houseH * 0.84, -L.houseD * 0.5 - 0.014 * S);
  cabinGroup.add(rearRing);
  rearRingGeo.dispose();

  // Interior Woven Straw Nest & Glossy Eggs (inside +X hollow cavity)
  const nestGeo = makeLatheProfile([
    [0, 0],
    [L.rNest * 0.72, 0],
    [L.rNest, 0.018 * S],
    [L.rNest * 0.96, 0.044 * S],
    [L.rNest * 0.72, 0.046 * S],
    [L.rNest * 0.55, 0.018 * S],
    [0, 0.014 * S]
  ], 16);
  const nestMesh = markNamedPart(makeMesh('interior_straw_nest', nestGeo, matNest));
  nestMesh.position.set(0.025 * S, L.houseBaseY + 0.036 * S, 0);
  cabinGroup.add(nestMesh);
  nestGeo.dispose();

  const eggGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
  for (const [ei, ex, ez, rx, rz] of [
    [1, 0.015, -0.020, 0.20, 0.15],
    [2, 0.045, 0.016, -0.18, 0.25],
    [3, 0.010, 0.026, 0.12, -0.22]
  ]) {
    const egg = makeMesh(`nest_egg_${ei}`, eggGeo, matEgg);
    egg.scale.set(0.88, 1.18, 0.88);
    egg.position.set(ex * S, L.houseBaseY + 0.068 * S, ez * S);
    egg.rotation.set(rx, ei * 0.9, rz);
    cabinGroup.add(egg);
  }
  eggGeo.dispose();

  // 3. Hinged Side Clean-Out Door (+X wall -> door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot',
    animGroup,
    [L.houseW * 0.5 + 0.008 * S, L.houseCenterY, -L.doorW * 0.5],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 110] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.75, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.doorH, L.doorW, 0.008 * S, 2, smooth));
  const doorPanel = markNamedPart(makeMesh('cleanout_door_panel', doorPanelGeo, matPaint));
  doorPanel.position.set(0.008 * S, 0, L.doorW * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const doorTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.doorH - 0.045 * S, L.doorW - 0.045 * S, 0.006 * S, 1, smooth));
  const doorTrim = makeMesh('cleanout_door_inset', doorTrimGeo, matTrim);
  doorTrim.position.set(0.018 * S, 0, L.doorW * 0.5);
  doorOffset.add(doorTrim);
  doorTrimGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.062 * S, 0.005 * S, 1, 2.8));
  for (const [hIdx, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const hinge = makeMesh(`door_brass_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(0.018 * S, hy, 0.024 * S);
    doorOffset.add(hinge);
  }
  hingeGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.046 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const latchMesh = makeMesh('door_brass_latch', latchGeo, matBrass);
  latchMesh.position.set(0.022 * S, 0, L.doorW - 0.024 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const knobGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const knobMesh = markNamedPart(makeMesh('door_brass_knob', knobGeo, matBrass));
  knobMesh.position.set(0.034 * S, 0, L.doorW - 0.024 * S);
  doorOffset.add(knobMesh);
  knobGeo.dispose();

  const matDoorDecal = makeCanvasDecal('mat_birdhouse_door_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E06D53';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4E9A46';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * 30, h * 0.5 + Math.sin(a) * 30, 14, 7, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E5B842';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 192, height: 192, clipCircle: true, roughness: 0.40, metalness: 0.04 });
  mountSurfaceDecal('cleanout_door_motif', doorTrim, matDoorDecal, [0.13 * S, 0.13 * S], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 4. Right Side Cottage Window (-X wall) + Optional Porch Lantern & Flower Box
  const winY = L.houseBaseY + L.houseH * 0.56;
  const winFrameGeo = makeRecessedPanel(0.028 * S, 0.125 * S, 0.125 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });
  const winFrame = markNamedPart(makeMesh('side_window_frame', winFrameGeo, matTrim));
  winFrame.position.set(-L.houseW * 0.5 - 0.008 * S, winY, 0);
  cabinGroup.add(winFrame);
  winFrameGeo.dispose();

  const winPaneGeo = makeRoundedBox(0.010 * S, 0.088 * S, 0.088 * S, 0.002 * S, 1, 2.2);
  const winPane = makeMesh('side_window_glow', winPaneGeo, matGlow, false);
  winPane.position.set(-L.houseW * 0.5 - 0.007 * S, winY, 0);
  cabinGroup.add(winPane);
  winPaneGeo.dispose();

  const mulVGeo = makeRoundedBox(0.014 * S, 0.094 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const mulV = makeMesh('side_window_mullion_v', mulVGeo, matTrim);
  mulV.position.set(-L.houseW * 0.5 - 0.016 * S, winY, 0);
  cabinGroup.add(mulV);
  mulVGeo.dispose();

  const mulHGeo = makeRoundedBox(0.014 * S, 0.012 * S, 0.094 * S, 0.003 * S, 1, 2.4);
  const mulH = makeMesh('side_window_mullion_h', mulHGeo, matTrim);
  mulH.position.set(-L.houseW * 0.5 - 0.016 * S, winY, 0);
  cabinGroup.add(mulH);
  mulHGeo.dispose();

  if (L.hasPorchLantern) {
    const fboxGroup = makeGroup('flower_box_group');
    cabinGroup.add(fboxGroup);

    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.165 * S, 0.008 * S, 2, smooth, 1.10));
    const boxMesh = markNamedPart(makeMesh('side_flower_box', boxGeo, matAccent));
    boxMesh.position.set(-L.houseW * 0.5 - 0.032 * S, L.houseBaseY + 0.095 * S, 0);
    fboxGroup.add(boxMesh);
    boxGeo.dispose();

    const soilGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.142 * S, 0.005 * S, 1, 2.2);
    const soilMesh = makeMesh('flower_box_soil', soilGeo, matDark);
    soilMesh.position.set(-L.houseW * 0.5 - 0.032 * S, L.houseBaseY + 0.120 * S, 0);
    fboxGroup.add(soilMesh);
    soilGeo.dispose();

    const leafGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const bloomGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const [fi, fz, fy] of [[1, -0.044, 0.012], [2, 0.0, 0.020], [3, 0.044, 0.010]]) {
      const leaf = makeMesh(`flower_leaf_${fi}`, leafGeo, matLeaf);
      leaf.scale.set(1.2, 0.65, 1.1);
      leaf.position.set(-L.houseW * 0.5 - 0.036 * S, L.houseBaseY + 0.132 * S, fz * S);
      fboxGroup.add(leaf);

      const bloom = makeMesh(`flower_bloom_${fi}`, bloomGeo, fi === 2 ? matTrim : matAccent);
      bloom.scale.set(1.0, 0.72, 1.0);
      bloom.position.set(-L.houseW * 0.5 - 0.038 * S, L.houseBaseY + 0.140 * S + fy * S, fz * S);
      fboxGroup.add(bloom);
    }
    leafGeo.dispose();
    bloomGeo.dispose();

    // Wrought-Iron Side Bracket + Hanging Brass Porch Lantern
    const lanternGroup = makeGroup('porch_lantern_group');
    cabinGroup.add(lanternGroup);

    const hookX = -L.houseW * 0.5 - 0.125 * S;
    const hookY = L.eaveY - 0.028 * S;
    const hookZ = 0.095 * S;
    const bracketGeo = makeTaperedTube([
      [-L.houseW * 0.5 + 0.012 * S, L.eaveY - 0.085 * S, hookZ],
      [-L.houseW * 0.5 - 0.045 * S, L.eaveY - 0.048 * S, hookZ],
      [-L.houseW * 0.5 - 0.095 * S, L.eaveY - 0.016 * S, hookZ],
      [hookX, hookY, hookZ]
    ], [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 12, 8);
    const bracketMesh = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
    lanternGroup.add(bracketMesh);
    bracketGeo.dispose();

    const chainRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 8, 12);
    const chainRing = makeMesh('lantern_hang_ring', chainRingGeo, matBrass);
    chainRing.position.set(hookX, hookY - 0.014 * S, hookZ);
    lanternGroup.add(chainRing);
    chainRingGeo.dispose();

    const lantTopY = hookY - 0.022 * S;
    const lantCapGeo = makeLatheProfile([
      [0, 0.028 * S],
      [0.014 * S, 0.022 * S],
      [L.rLantern * 1.18, 0.004 * S],
      [L.rLantern * 1.18, 0],
      [0, 0]
    ], 12);
    const lantCap = makeMesh('lantern_brass_cap', lantCapGeo, matBrass);
    lantCap.position.set(hookX, lantTopY - 0.028 * S, hookZ);
    lanternGroup.add(lantCap);
    lantCapGeo.dispose();

    const lantCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 0.86, 0.036 * S],
      [L.rLantern * 0.76, 0.072 * S],
      [0, 0.072 * S]
    ], 12);
    const lantCore = markNamedPart(makeMesh('lantern_glow_core', lantCoreGeo, matGlow, false));
    lantCore.position.set(hookX, lantTopY - 0.100 * S, hookZ);
    lanternGroup.add(lantCore);
    lantCoreGeo.dispose();

    const lantBaseGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0.006 * S],
      [L.rLantern * 1.05, 0.018 * S],
      [L.rLantern * 1.05, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const lantBase = makeMesh('lantern_brass_base', lantBaseGeo, matBrass);
    lantBase.position.set(hookX, lantTopY - 0.122 * S, hookZ);
    lanternGroup.add(lantBase);
    lantBaseGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = hookX + Math.cos(ang) * L.rLantern * 0.94;
      const cz = hookZ + Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lantTopY - 0.026 * S, cz],
        [cx, lantTopY - 0.102 * S, cz],
        0.0042 * S,
        matBrass,
        { embed: 0.006 * S, radialSeg: 6, parent: lanternGroup }
      );
    }
  }

  // 5. Gabled Flared Roof, Attic Gables, Shingle Strips, Ridge Cap & Asymmetric Chimney
  const roofGroup = makeGroup('roof_assembly');
  animGroup.add(roofGroup);

  const gablePts = [
    [-L.houseW * 0.48, 0],
    [L.houseW * 0.48, 0],
    [0, L.roofPitchH - 0.022 * S]
  ];
  const gableGeo = makeBeveledExtrude(gablePts, L.houseD - 0.016 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 });
  const gableMesh = makeMesh('cabin_attic_gable', gableGeo, matPaint);
  gableMesh.position.set(0, L.eaveY - 0.006 * S, 0);
  roofGroup.add(gableMesh);
  gableGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('birdhouse_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.eaveY, 0);
  roofGroup.add(roofMesh);
  roofGeo.dispose();

  // Layered Cedar Shingle Strips for top_down & front_34 richness
  const shingleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.014 * S, L.roofD - 0.032 * S, 0.004 * S, 1, 2.6));
  const slopeAngle = Math.atan2(L.roofPitchH, L.roofW * 0.5);
  for (const sx of [-1, 1]) {
    for (const [rIdx, frac] of [[1, 0.28], [2, 0.58], [3, 0.84]]) {
      const rx = sx * L.roofW * 0.5 * frac;
      const ry = L.eaveY + evalFlaredRoofY(rx, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z') + L.roofThick * 0.55;
      const shingle = makeMesh(`roof_shingle_${sx > 0 ? 'l' : 'r'}_${rIdx}`, shingleGeo, matRoof);
      shingle.position.set(rx, ry, 0);
      shingle.rotation.z = -sx * (slopeAngle * 0.92 + (rand() - 0.5) * 0.04);
      roofGroup.add(shingle);
    }
  }
  shingleGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.038 * S, L.roofD + 0.022 * S, 0.012 * S, 2, smooth));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_cap', ridgeGeo, matTrim));
  ridgeMesh.position.set(0, L.eaveY + L.roofPitchH + 0.018 * S, 0);
  roofGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.012 * S, 0.024 * S],
    [0.024 * S, 0.046 * S],
    [0.014 * S, 0.068 * S],
    [0.006 * S, 0.092 * S],
    [0, 0.098 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('roof_front_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.eaveY + L.roofPitchH + 0.028 * S, L.roofD * 0.5 - 0.028 * S);
  roofGroup.add(finialMesh);
  finialGeo.dispose();

  // Asymmetric Miniature Painted Chimney on -X Roof Slope
  const chimX = -0.105 * S;
  const chimZ = -0.085 * S;
  const chimBaseY = L.eaveY + evalFlaredRoofY(chimX, chimZ, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'z');
  const chimShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.125 * S, 0.068 * S, 0.010 * S, 2, smooth));
  const chimShaft = markNamedPart(makeMesh('roof_chimney_shaft', chimShaftGeo, matAccent));
  chimShaft.position.set(chimX, chimBaseY + 0.042 * S, chimZ);
  roofGroup.add(chimShaft);
  chimShaftGeo.dispose();

  const chimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.088 * S, 0.008 * S, 2, smooth));
  const chimCap = makeMesh('roof_chimney_cap', chimCapGeo, matTrim);
  chimCap.position.set(chimX, chimBaseY + 0.108 * S, chimZ);
  roofGroup.add(chimCap);
  chimCapGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0.025 * S, L.houseBaseY + 0.085 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.eaveY + L.roofPitchH + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.houseBaseY + L.houseH * 0.34 + L.rPerch, L.houseD * 0.5 + 0.055 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroup, {
    name: 'col_birdhouse_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabinGroup, roofGroup], {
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