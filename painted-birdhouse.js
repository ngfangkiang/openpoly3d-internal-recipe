// Asset: painted_birdhouse | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Painted garden cottage birdhouse on a timber post with hinged cleanout shingle roof, woven nest, flower box, and hanging brass lantern.

export const meta = {
  id: 'painted_birdhouse',
  name: 'Painted Garden Birdhouse',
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
  affordances: ['placeable_floor', 'openable_container', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['birdhouse', 'garden', 'painted', 'wood', 'cozy', 'outdoor', 'cottage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow birdhouse cavity atop the woven straw nest',
    slot_1: 'Front wooden perch dowel for songbirds or small garden ornaments',
    top_stack: 'Top ridge of the hinged shingle roof for perched birds or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cottage_robin',
      options: ['cottage_robin', 'sunflower_barn', 'lavender_meadow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.55,
      max: 1.35,
      step: 0.05
    },
    hasSideLantern: {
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
      label: 'Robin-Egg Cottage',
      values: { colorway: 'cottage_robin', accentColor: '', postHeight: 0.95, hasSideLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Barn Birdhouse',
      values: { colorway: 'sunflower_barn', accentColor: '', postHeight: 0.55, hasSideLantern: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Lavender Pavilion',
      values: { colorway: 'lavender_meadow', accentColor: '', postHeight: 1.35, hasSideLantern: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Twilight Garden Lantern',
      values: { colorway: 'cottage_robin', accentColor: '#FF9E2C', postHeight: 1.05, hasSideLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Nest Inspection',
      values: { colorway: 'sunflower_barn', accentColor: '#FFD166', postHeight: 0.80, hasSideLantern: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_garden_bench',
    'brass_watering_can',
    'cozy_camp_lantern',
    'potted_terracotta_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFlaredRoof, evalFlaredRoofY, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cottage_robin', 'sunflower_barn', 'lavender_meadow'], 'cottage_robin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.55, 1.35, 0.95);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasSideLantern, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cottage_robin: {
      paint: '#5BA8C4', trim: '#FFF3DC', roof: '#C45B42', post: '#9C6B3F',
      stone: '#848B94', brass: '#D4A24C', iron: '#3A414A', flower: '#FF6B7A',
      egg: '#8ED6E6', glow: '#FF9E2C', leaf: '#4F9E46'
    },
    sunflower_barn: {
      paint: '#C94A4A', trim: '#FFF6E5', roof: '#3B7A57', post: '#8B5A32',
      stone: '#7E828A', brass: '#D9A74A', iron: '#353B42', flower: '#FFD166',
      egg: '#DCEBF2', glow: '#FFAA33', leaf: '#56A846'
    },
    lavender_meadow: {
      paint: '#8E7CC3', trim: '#FFF8E7', roof: '#C88A4B', post: '#7E634B',
      stone: '#8B8E98', brass: '#C49A52', iron: '#3E424D', flower: '#FF85A1',
      egg: '#B8E0D2', glow: '#FFBE55', leaf: '#4B9658'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cottage_robin;
  const glowHex = resolveHex(accentColor, pal.glow);
  const flowerHex = resolveHex(accentColor, pal.flower);

  const S = scaleVal;
  const plinthH = 0.085 * S;
  const rPlinthBot = 0.21 * S;
  const rPlinthTop = 0.165 * S;
  const postW = 0.088 * S;
  const postH = postHeight * S;
  const platW = 0.42 * S;
  const platH = 0.036 * S;
  const platD = 0.40 * S;
  const platY = plinthH + postH - 0.02 * S;
  const houseW = 0.34 * S;
  const houseH = 0.31 * S;
  const houseD = 0.30 * S;
  const wallThick = 0.032 * S;
  const houseBaseY = platY + platH * 0.5 - 0.008 * S;
  const houseTopY = houseBaseY + houseH;
  const cavityFloorY = houseBaseY + houseH * 0.22;
  const lidHingeY = houseTopY;
  const lidHingeZ = -houseD * 0.5;
  const roofW = houseW + 0.12 * S;
  const roofD = houseD + 0.11 * S;
  const roofPitchH = 0.165 * S;
  const roofThick = 0.026 * S;
  const holeY = houseBaseY + houseH * 0.58;
  const rHole = 0.046 * S;
  const perchY = holeY - rHole - 0.028 * S;
  const perchLen = 0.085 * S;
  const perchTipZ = houseD * 0.5 + perchLen - 0.015 * S;
  const lanternArmY = platY - 0.16 * S;

  const L = strictLayout({
    S, plinthH, rPlinthBot, rPlinthTop, postW, postH,
    platW, platH, platD, platY,
    houseW, houseH, houseD, wallThick, houseBaseY, houseTopY, cavityFloorY,
    lidHingeY, lidHingeZ, roofW, roofD, roofPitchH, roofThick,
    holeY, rHole, perchY, perchLen, perchTipZ, lanternArmY
  });

  const matPaint = makeMat('mat_birdhouse_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.54, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_birdhouse_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_birdhouse_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_birdhouse_post', 'wood_natural', {
    color: pal.post, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_birdhouse_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matBrass = makeMat('mat_birdhouse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_birdhouse_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matStraw = makeMat('mat_birdhouse_nest', 'cloth_accent', {
    color: '#C79B58', roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matEgg = makeMat('mat_birdhouse_egg', 'organic_skin', {
    color: pal.egg, roughness: 0.32, metalness: 0.04
  });
  const matLeaf = makeMat('mat_birdhouse_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matFlower = makeMat('mat_birdhouse_flower', 'cloth_accent', {
    color: flowerHex, roughness: 0.48, metalness: 0.03
  });
  const matDarkHole = makeMat('mat_birdhouse_cavity', 'secondary_trim', {
    color: '#221A14', roughness: 0.92, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#E6F4FA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cottage_robin;
    const gHex = rHex(applied.accentColor, p.glow);
    const fHex = rHex(applied.accentColor, p.flower);
    if (matByName.mat_birdhouse_paint) matByName.mat_birdhouse_paint.color.set(p.paint);
    if (matByName.mat_birdhouse_trim) matByName.mat_birdhouse_trim.color.set(p.trim);
    if (matByName.mat_birdhouse_roof) matByName.mat_birdhouse_roof.color.set(p.roof);
    if (matByName.mat_birdhouse_post) matByName.mat_birdhouse_post.color.set(p.post);
    if (matByName.mat_birdhouse_stone) matByName.mat_birdhouse_stone.color.set(p.stone);
    if (matByName.mat_birdhouse_brass) matByName.mat_birdhouse_brass.color.set(p.brass);
    if (matByName.mat_birdhouse_iron) matByName.mat_birdhouse_iron.color.set(p.iron);
    if (matByName.mat_birdhouse_egg) matByName.mat_birdhouse_egg.color.set(p.egg);
    if (matByName.mat_birdhouse_leaf) matByName.mat_birdhouse_leaf.color.set(p.leaf);
    if (matByName.mat_birdhouse_flower) matByName.mat_birdhouse_flower.color.set(fHex);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.65);
    }
  });

  // 1. Garden Plinth, Pebbles & Grass Clumps
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.42],
    [L.rPlinthTop, L.plinthH * 0.58],
    [L.rPlinthTop, L.plinthH * 0.90],
    [L.rPlinthTop - 0.015 * S, L.plinthH],
    [0, L.plinthH]
  ], 8);
  const plinthMesh = markNamedPart(makeMesh('birdhouse_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 11 });
  for (const [idx, px, pz, rotY] of [[1, 0.175, 0.095, 0.4], [2, -0.165, 0.115, 1.7], [3, -0.14, -0.145, 2.6]]) {
    const pebble = makeMesh(`garden_pebble_${idx}`, pebbleGeo, matStone);
    pebble.position.set(px * S, 0.016 * S, pz * S);
    pebble.rotation.y = rotY;
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  for (const [gi, gx, gz, gyRot] of [[1, 0.145, -0.125, 0.5], [2, -0.155, -0.055, 2.2]]) {
    const clump = makeGroundFoliageClump(`garden_tuft_${gi}`, matLeaf, {
      blades: 5, width: 0.024 * S, height: 0.085 * S, tiltDeg: 22
    });
    clump.position.set(gx * S, 0.004 * S, gz * S);
    clump.rotation.y = gyRot;
    animGroup.add(clump);
  }

  // 2. Timber Post, Collar Band & Porch Platform
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.92, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('birdhouse_post', postGeo, matPost));
  postMesh.position.set(0, L.plinthH + L.postH * 0.5 - 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.044 * S, L.postW + 0.028 * S, 0.008 * S, 1, 2.6));
  const postCollar = makeMesh('post_iron_collar', collarGeo, matIron);
  postCollar.position.set(0, L.plinthH + 0.024 * S, 0);
  animGroup.add(postCollar);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [ri, rx, rz] of [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]]) {
    const rMesh = makeMesh(`post_collar_rivet_${ri}`, rivetGeo, matBrass);
    rMesh.position.set(rx * (L.postW * 0.5 + 0.016 * S), L.plinthH + 0.024 * S, rz * (L.postW * 0.5 + 0.016 * S));
    animGroup.add(rMesh);
  }

  const platGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platD, 0.012 * S, { segments: 2, smoothness: 2.3 }));
  const platMesh = markNamedPart(makeMesh('birdhouse_platform', platGeo, matTrim));
  platMesh.position.set(0, L.platY, 0);
  animGroup.add(platMesh);
  platGeo.dispose();

  for (const [bi, bx, bz] of [[1, 1, 0], [2, -1, 0], [3, 0, 1], [4, 0, -1]]) {
    const brace = makeStrutBetween(
      `platform_corbel_${bi}`,
      [bx * (L.postW * 0.42), L.platY - 0.135 * S, bz * (L.postW * 0.42)],
      [bx * (L.platW * 0.36), L.platY - L.platH * 0.35, bz * (L.platD * 0.36)],
      0.015 * S, matPost, { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
    brace.castShadow = true;
  }

  // 3. Hollow Birdhouse Cottage Body, Corner Trim & Perch
  const houseGeo = makeRecessedPanel(L.houseW, L.houseH, L.houseD, L.wallThick, L.houseH * 0.78, 0.012 * S, { upAxis: '+y' });
  const houseMesh = markNamedPart(makeMesh('birdhouse_body', houseGeo, matPaint));
  houseMesh.position.set(0, L.houseBaseY + L.houseH * 0.5, 0);
  animGroup.add(houseMesh);
  houseGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.houseH + 0.004 * S, 0.032 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pilaster = makeMesh(`cottage_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTrim);
      pilaster.position.set(sx * (L.houseW * 0.5 - 0.006 * S), L.houseBaseY + L.houseH * 0.5, sz * (L.houseD * 0.5 - 0.006 * S));
      animGroup.add(pilaster);
    }
  }
  pilasterGeo.dispose();

  // Front Entrance Hole Bezel, Shadow Backing & Turned Perch Dowel
  const holeRing = markNamedPart(makeMesh('entrance_bezel', new THREE.TorusGeometry(L.rHole, 0.012 * S, 10, 20), matBrass));
  holeRing.position.set(0, L.holeY, L.houseD * 0.5 + 0.006 * S);
  animGroup.add(holeRing);

  const holeBackingGeo = new THREE.CylinderGeometry(L.rHole * 0.94, L.rHole * 0.94, 0.008 * S, 18);
  const holeBacking = makeMesh('entrance_hole_recess', holeBackingGeo, matDarkHole, false);
  holeBacking.rotation.x = Math.PI / 2;
  holeBacking.position.set(0, L.holeY, L.houseD * 0.5 + 0.002 * S);
  animGroup.add(holeBacking);
  holeBackingGeo.dispose();

  const perchGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, L.perchLen * 0.72],
    [0.015 * S, L.perchLen * 0.88],
    [0.012 * S, L.perchLen],
    [0, L.perchLen]
  ], 12);
  const perchMesh = markNamedPart(makeMesh('birdhouse_perch', perchGeo, matPost));
  perchMesh.rotation.x = Math.PI / 2;
  perchMesh.position.set(0, L.perchY, L.houseD * 0.5 - 0.015 * S);
  animGroup.add(perchMesh);
  perchGeo.dispose();

  // Front Painted Flower Box & Vinyl Blossoms
  const boxW = L.houseW * 0.58;
  const boxH = 0.056 * S;
  const boxD = 0.058 * S;
  const boxY = L.houseBaseY + boxH * 0.5 + 0.012 * S;
  const boxZ = L.houseD * 0.5 + boxD * 0.5 - 0.008 * S;
  const flowerBoxGeo = makeRoundedBox(boxW, boxH, boxD, 0.008 * S, { segments: 1, smoothness: 2.4, taper: 1.12, taperAnchor: 'bottom' });
  const flowerBox = markNamedPart(makeMesh('front_flower_box', flowerBoxGeo, matTrim));
  flowerBox.position.set(0, boxY, boxZ);
  animGroup.add(flowerBox);
  flowerBoxGeo.dispose();

  const foliageBedGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 2.3, scaleY: 0.65, scaleZ: 0.85, seed: 5 });
  const foliageBed = makeMesh('flower_box_foliage', foliageBedGeo, matLeaf);
  foliageBed.position.set(0, boxY + boxH * 0.52, boxZ);
  animGroup.add(foliageBed);
  foliageBedGeo.dispose();

  const blossomGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.0, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15, seed: 9 });
  for (const [fi, fx, fy, fz] of [[1, -0.062, 0.014, 0.006], [2, -0.022, 0.020, -0.004], [3, 0.020, 0.018, 0.008], [4, 0.060, 0.014, -0.003]]) {
    const fl = makeMesh(`flower_blossom_${fi}`, blossomGeo, matFlower, false);
    fl.position.set(fx * S, boxY + boxH * 0.56 + fy * S, boxZ + fz * S);
    fl.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(fl);
  }
  blossomGeo.dispose();

  // Side Decorative Window Frames (+X / -X) & Back Cleanout Plaque (-Z)
  const sideFrameGeo = makeRecessedPanel(0.016 * S, 0.105 * S, 0.105 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '+x' });
  const sideFrameL = makeMesh('side_window_frame_l', sideFrameGeo, matTrim);
  sideFrameL.position.set(L.houseW * 0.5 + 0.002 * S, L.houseBaseY + L.houseH * 0.56, 0);
  animGroup.add(sideFrameL);
  sideFrameGeo.dispose();

  const sideFrameGeoR = makeRecessedPanel(0.016 * S, 0.105 * S, 0.105 * S, 0.018 * S, 0.009 * S, 0.004 * S, { upAxis: '-x' });
  const sideFrameR = makeMesh('side_window_frame_r', sideFrameGeoR, matTrim);
  sideFrameR.position.set(-L.houseW * 0.5 - 0.002 * S, L.houseBaseY + L.houseH * 0.56, 0);
  animGroup.add(sideFrameR);
  sideFrameGeoR.dispose();

  const backShutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW * 0.56, L.houseH * 0.52, 0.016 * S, 0.005 * S, 1, 2.5));
  const backPanel = makeMesh('back_cleanout_panel', backShutterGeo, matTrim);
  backPanel.position.set(0, L.houseBaseY + L.houseH * 0.50, -L.houseD * 0.5 - 0.005 * S);
  animGroup.add(backPanel);
  backShutterGeo.dispose();

  // Painted Folk-Art Decals (Front & Back)
  const matFolkDecal = makeCanvasDecal('mat_birdhouse_folk_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.fillStyle = '#C45B42';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEST INN', w * 0.5, h * 0.52, w - 72);
    ctx2d.fillStyle = '#4F9E46';
    for (const sx of [46, w - 46]) {
      ctx2d.beginPath();
      ctx2d.arc(sx, h * 0.5, 11, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.06 });
  mountSurfaceDecal('birdhouse_front_sign', houseMesh, matFolkDecal, [0.16 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0.115 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_birdhouse_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C45B42';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4F9E46';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.52, 42, 26, -0.25, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.58, h * 0.44, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.05 });
  mountSurfaceDecal('birdhouse_back_crest', backPanel, matBackStamp, [0.105 * S, 0.105 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interior Woven Straw Nest & Speckled Eggs
  const nestRing = markNamedPart(makeMesh('interior_straw_nest', new THREE.TorusGeometry(0.072 * S, 0.026 * S, 10, 18), matStraw));
  nestRing.rotation.x = Math.PI / 2;
  nestRing.position.set(0, L.cavityFloorY + 0.022 * S, 0);
  animGroup.add(nestRing);

  const nestCupGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.0, scaleY: 0.35, scaleZ: 1.0, seed: 3 });
  const nestCup = makeMesh('interior_nest_bed', nestCupGeo, matStraw);
  nestCup.position.set(0, L.cavityFloorY + 0.014 * S, 0);
  animGroup.add(nestCup);
  nestCupGeo.dispose();

  const eggGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.82, scaleY: 1.18, scaleZ: 0.82, seed: 14 });
  for (const [ei, ex, ez, rx, rz] of [[1, -0.026, 0.012, 0.25, 0.18], [2, 0.024, 0.016, -0.22, -0.26], [3, 0.0, -0.024, 0.18, -0.15]]) {
    const egg = makeMesh(`interior_egg_${ei}`, eggGeo, matEgg);
    egg.position.set(ex * S, L.cavityFloorY + 0.036 * S, ez * S);
    egg.rotation.set(rx, ei * 0.9, rz);
    animGroup.add(egg);
  }
  eggGeo.dispose();

  // 5. Hinged Gable Shingle Roof (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  // Rear Brass Hinge Knuckles
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  for (const [hi, hx] of [[1, -L.houseW * 0.28], [2, L.houseW * 0.28]]) {
    const hinge = makeMesh(`roof_rear_hinge_${hi}`, hingeGeo, matBrass);
    hinge.position.set(hx, 0, -0.006 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  // Flared Gable Roof Shell (ridge along Z)
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.055, { ridgeAxis: 'z' });
  const roofMesh = markNamedPart(makeMesh('birdhouse_roof', roofGeo, matRoof));
  roofMesh.position.set(0, 0, L.houseD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  // Watertight Front & Back Gable Pediment Triangles
  const gableGeo = makeBeveledExtrude([
    [-L.houseW * 0.5, 0],
    [L.houseW * 0.5, 0],
    [0, L.roofPitchH - 0.006 * S]
  ], 0.028 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const gableFront = makeMesh('roof_gable_front', gableGeo, matPaint);
  gableFront.position.set(0, 0.002 * S, L.houseD - 0.014 * S);
  lidOffset.add(gableFront);

  const gableBack = makeMesh('roof_gable_back', gableGeo, matPaint);
  gableBack.position.set(0, 0.002 * S, 0.014 * S);
  lidOffset.add(gableBack);
  gableGeo.dispose();

  // Ridge Beam Cap & Front/Rear Finials
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, L.roofD + 0.012 * S, 0.008 * S, 1, 2.5));
  const ridgeCap = markNamedPart(makeMesh('roof_ridge_cap', ridgeGeo, matTrim));
  ridgeCap.position.set(0, L.roofPitchH + L.roofThick * 0.55, L.houseD * 0.5);
  lidOffset.add(ridgeCap);
  ridgeGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.009 * S, 0.018 * S], [0.018 * S, 0.034 * S], [0.006 * S, 0.052 * S], [0, 0.056 * S]
  ], 10);
  for (const [fi, fz] of [[1, L.houseD * 0.5 + L.roofD * 0.44], [2, L.houseD * 0.5 - L.roofD * 0.44]]) {
    const fin = makeMesh(`roof_finial_${fi}`, finialGeo, matBrass);
    fin.position.set(0, L.roofPitchH + L.roofThick * 0.85, fz);
    lidOffset.add(fin);
  }
  finialGeo.dispose();

  // Asymmetric Miniature Painted Chimney on Left-Rear Roof Slope
  const chimX = L.houseW * 0.28;
  const chimZLocal = -L.houseD * 0.14;
  const chimBaseY = evalFlaredRoofY(chimX, chimZLocal, L.roofW, L.roofPitchH, L.roofD, 0.055, 'z');
  const chimH = 0.095 * S;
  const chimShaftGeo = makeRoundedBox(0.058 * S, chimH, 0.058 * S, 0.008 * S, 1, 2.4);
  const chimShaft = markNamedPart(makeMesh('roof_chimney', chimShaftGeo, matStone));
  chimShaft.position.set(chimX, chimBaseY + chimH * 0.5 - 0.024 * S, L.houseD * 0.5 + chimZLocal);
  lidOffset.add(chimShaft);
  chimShaftGeo.dispose();

  const chimCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.022 * S, 0.074 * S, 0.006 * S, 1, 2.6));
  const chimCap = makeMesh('roof_chimney_cap', chimCapGeo, matTrim);
  chimCap.position.set(chimX, chimBaseY + chimH - 0.022 * S, L.houseD * 0.5 + chimZLocal);
  lidOffset.add(chimCap);
  chimCapGeo.dispose();

  // 6. Optional Hanging Garden Lantern on Wrought-Iron Scroll Arm (structure toggle)
  if (hasSideLantern) {
    const armOutX = L.postW * 0.5 + 0.185 * S;
    const armCurve = [
      [L.postW * 0.25, L.lanternArmY, 0],
      [L.postW * 0.5 + 0.07 * S, L.lanternArmY + 0.045 * S, 0],
      [L.postW * 0.5 + 0.14 * S, L.lanternArmY + 0.052 * S, 0],
      [armOutX, L.lanternArmY + 0.025 * S, 0]
    ];
    const armGeo = makeTaperedTube(armCurve, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [L.postW * 0.36, L.lanternArmY - 0.095 * S, 0],
      [L.postW * 0.5 + 0.10 * S, L.lanternArmY + 0.042 * S, 0],
      0.0075 * S, matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.014 * S, 0.004 * S, 8, 12), matBrass);
    hookRing.position.set(armOutX, L.lanternArmY + 0.012 * S, 0);
    animGroup.add(hookRing);

    const lanternTopY = L.lanternArmY - 0.008 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0], [0.044 * S, -0.028 * S], [0.048 * S, -0.036 * S], [0, -0.036 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(armOutX, lanternTopY, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const glassH = 0.078 * S;
    const glassGeo = new THREE.CylinderGeometry(0.034 * S, 0.030 * S, glassH, 12);
    const lanternGlass = makeMesh('hanging_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(armOutX, lanternTopY - 0.034 * S - glassH * 0.5, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 21 });
    const lanternFlame = markNamedPart(makeMesh('hanging_lantern_flame', flameGeo, matFlame, false));
    lanternFlame.position.set(armOutX, lanternTopY - 0.038 * S - glassH * 0.52, 0);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    const baseCupGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.034 * S, -0.018 * S], [0.014 * S, -0.030 * S], [0, -0.032 * S]
    ], 12);
    const lanternBase = makeMesh('hanging_lantern_base', baseCupGeo, matBrass);
    lanternBase.position.set(armOutX, lanternTopY - 0.032 * S - glassH, 0);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    for (const [wi, ang] of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5].entries()) {
      const gx = armOutX + Math.cos(ang) * 0.038 * S;
      const gz = Math.sin(ang) * 0.038 * S;
      makeStrutBetween(
        `lantern_guard_${wi + 1}`,
        [gx, lanternTopY - 0.030 * S, gz],
        [gx, lanternTopY - 0.036 * S - glassH, gz],
        0.0038 * S, matIron, { embed: 0.006 * S, radialSeg: 6, shadow: false, parent: animGroup }
      );
    }
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.perchY + 0.012 * S, L.perchTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.roofPitchH + L.roofThick, L.houseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, postMesh], {
    name: 'col_birdhouse_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([platMesh, houseMesh, roofMesh], {
    name: 'col_birdhouse_cottage',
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