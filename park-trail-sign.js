// Asset: park_trail_sign | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'park_trail_sign',
  name: 'Park Trail Sign',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['park', 'trail', 'sign', 'camping', 'outdoor', 'forest', 'wayfinding', 'lantern', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial of trail post for perched birds or floating quest signifiers',
    slot_1: 'Side lantern hook or hanging charm anchor',
    front_entry: 'Ground spot directly in front of the trail map board'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'pine_ranger', 'alpine_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 3.10,
      step: 0.10
    },
    signCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasLanternAndMap: {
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
      label: 'Cedar Trailhead Post',
      values: { colorway: 'cedar_park', accentColor: '', postHeight: 2.55, signCount: 3, hasLanternAndMap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Single Marker',
      values: { colorway: 'pine_ranger', accentColor: '', postHeight: 2.20, signCount: 1, hasLanternAndMap: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Junction Kiosk',
      values: { colorway: 'cedar_park', accentColor: '', postHeight: 3.10, signCount: 4, hasLanternAndMap: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Dusk Lantern Trailhead',
      values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', postHeight: 2.65, signCount: 3, hasLanternAndMap: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ranger Multi-Arrow Post',
      values: { colorway: 'pine_ranger', accentColor: '#56A846', postHeight: 2.40, signCount: 4, hasLanternAndMap: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'campground_stone_firepit',
    'forest_trail_footbridge',
    'ranger_picnic_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeFlaredRoof,
    makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'pine_ranger', 'alpine_slate'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.10, 2.55);
  const signCount = clampInt(options.signCount, 1, 4, 3);
  const hasLanternAndMap = options.hasLanternAndMap !== undefined ? Boolean(options.hasLanternAndMap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLanternAndMap, nightMode, scale: scaleVal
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
    cedar_park:   { wood: '#9C6B3F', darkWood: '#633F21', stone: '#7C848F', iron: '#363D46', brass: '#D4A24C', foliage: '#4E9A42', badge: '#2E6F40', accent: '#FF9E2C' },
    pine_ranger:  { wood: '#87623E', darkWood: '#4E3924', stone: '#707780', iron: '#2F3640', brass: '#C9973E', foliage: '#3B8C5A', badge: '#2B593F', accent: '#FFBE3B' },
    alpine_slate: { wood: '#7D6857', darkWood: '#4B3E35', stone: '#687382', iron: '#2B313B', brass: '#B8C4D0', foliage: '#457D58', badge: '#2F5E78', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const postH = postHeight * S;
  const postW = 0.16 * S;
  const cairnH = 0.28 * S;
  const cairnW = 0.56 * S;
  const shoeH = 0.15 * S;
  const capH = 0.12 * S;
  const mapW = 0.54 * S;
  const mapH = 0.44 * S;
  const mapD = 0.085 * S;
  const mapCenterY = 0.96 * S;
  const mapFrontZ = postW * 0.5 + mapD * 0.5 + 0.012 * S;
  const roofPitchH = 0.12 * S;
  const roofY = mapCenterY + mapH * 0.5 + 0.014 * S;
  const lanternArmY = 1.32 * S;
  const lanternX = -0.48 * S;
  const lanternTopY = lanternArmY - 0.10 * S;
  const lanternBodyH = 0.21 * S;
  const lanternCenterY = lanternTopY - lanternBodyH * 0.5 - 0.03 * S;
  const rLantern = 0.072 * S;
  const plankStartY = 1.48 * S;
  const plankEndY = postH - 0.16 * S;
  const plankH = 0.115 * S;
  const plankD = 0.034 * S;

  const L = strictLayout({
    S, postH, postW, cairnH, cairnW, shoeH, capH,
    mapW, mapH, mapD, mapCenterY, mapFrontZ, roofPitchH, roofY,
    lanternArmY, lanternX, lanternTopY, lanternBodyH, lanternCenterY, rLantern,
    plankStartY, plankEndY, plankH, plankD
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const matWood = makeMat('mat_trail_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_trail_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_trail_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_trail_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFoliage = makeMat('mat_trail_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.82, metalness: 0.02
  });
  const matBadge = makeMat('mat_trail_badge', 'cloth_accent', {
    color: pal.badge, roughness: 0.46, metalness: 0.08
  });
  const matGlass = makeMat('mat_trail_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_trail_lantern_glow', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.05,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matReflector = makeMat('mat_trail_reflector', 'emissive_core', {
    color: accentHex, roughness: 0.22, metalness: 0.18,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.95 : 0.06,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.06,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
    if (matByName.mat_trail_dark_wood) matByName.mat_trail_dark_wood.color.set(p.darkWood);
    if (matByName.mat_trail_stone) matByName.mat_trail_stone.color.set(p.stone);
    if (matByName.mat_trail_iron) matByName.mat_trail_iron.color.set(p.iron);
    if (matByName.mat_trail_brass) matByName.mat_trail_brass.color.set(p.brass);
    if (matByName.mat_trail_foliage) matByName.mat_trail_foliage.color.set(p.foliage);
    if (matByName.mat_trail_badge) matByName.mat_trail_badge.color.set(p.badge);
    if (matByName.mat_trail_lantern_glow) {
      matByName.mat_trail_lantern_glow.color.set(aHex);
      setDayEmissive(matByName.mat_trail_lantern_glow, aHex, 0.14);
      setNightEmissive(matByName.mat_trail_lantern_glow, aHex, 1.55);
    }
    if (matByName.mat_trail_reflector) {
      matByName.mat_trail_reflector.color.set(aHex);
      setDayEmissive(matByName.mat_trail_reflector, aHex, 0.06);
      setNightEmissive(matByName.mat_trail_reflector, aHex, 0.95);
    }
  });

  const postGroup = markNamedPart(makeGroup('trail_post_assembly'));
  animGroup.add(postGroup);

  // 1. Stone Cairn Plinth & Ground Cobbles (y = 0)
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.cairnW, L.cairnH, L.cairnW, 0.055 * S, {
    segments: 2, smoothness: 2.2, taper: 0.78
  })));
  const plinthMesh = markNamedPart(makeMesh('stone_cairn_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.cairnH * 0.5, 0);
  postGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleConfigs = [
    [0.24, 0.09, 0.21, 0.13, 1.25, 0.68, 1.05, 11],
    [-0.25, 0.085, 0.18, 0.125, 1.15, 0.65, 1.18, 23],
    [0.21, 0.08, -0.23, 0.12, 1.10, 0.66, 1.22, 37],
    [-0.22, 0.095, -0.20, 0.135, 1.28, 0.72, 1.02, 51],
    [0.02, 0.075, 0.27, 0.11, 1.35, 0.60, 0.92, 67]
  ];
  for (const [idx, cfg] of cobbleConfigs.entries()) {
    const [cx, cy, cz, rCob, sx, sy, sz, cSeed] = cfg;
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCob * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed
    })));
    const cob = makeMesh(`cairn_cobble_${idx + 1}`, cobGeo, matStone);
    cob.position.set(cx * S, cy * S, cz * S);
    cob.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
    postGroup.add(cob);
    cobGeo.dispose();
  }

  for (const [gi, gx, gz, gRot] of [[1, 0.30, 0.05, 0.4], [2, -0.29, -0.06, 2.3], [3, -0.08, -0.28, 4.1]]) {
    const tuft = makeGroundFoliageClump(`base_grass_tuft_${gi}`, matFoliage, {
      blades: 7, width: 0.045 * S, height: 0.15 * S, tiltDeg: 28
    });
    tuft.position.set(gx * S, 0.0, gz * S);
    tuft.rotation.y = gRot;
    postGroup.add(tuft);
  }

  // 2. Iron Post Shoe & Main Timber Post
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, L.shoeH, L.postW + 0.036 * S, 0.014 * S, {
    segments: 2, smoothness: 2.5, taper: 0.94
  }));
  const shoeMesh = markNamedPart(makeMesh('post_iron_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.cairnH + L.shoeH * 0.5 - 0.02 * S, 0);
  postGroup.add(shoeMesh);
  shoeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [ri, rx, rz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const rv = makeMesh(`shoe_rivet_${ri}`, rivetGeo, matBrass);
    rv.position.set(rx * (L.postW * 0.5 + 0.018 * S), L.cairnH + L.shoeH * 0.46 - 0.02 * S, rz * (L.postW * 0.34));
    postGroup.add(rv);
  }

  const postBodyH = L.postH - L.cairnH * 0.65;
  const postGeo = makeRoundedBox(L.postW, postBodyH, L.postW, 0.020 * S, {
    segments: 2, smoothness: smooth, taper: 0.91
  });
  const postMesh = markNamedPart(makeMesh('main_timber_post', postGeo, matWood));
  postMesh.position.set(0, L.cairnH * 0.65 + postBodyH * 0.5, 0);
  postGroup.add(postMesh);
  postGeo.dispose();

  // Timber Post Cap & Brass Finial
  const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.16, 0.044 * S, L.postW * 1.16, 0.012 * S, {
    segments: 2, smoothness: 2.4, taper: 0.88
  }));
  const capBase = markNamedPart(makeMesh('post_cap_collar', capBaseGeo, matDarkWood));
  capBase.position.set(0, L.postH + 0.016 * S, 0);
  postGroup.add(capBase);
  capBaseGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.082 * S, 0],
    [0.074 * S, 0.026 * S],
    [0.044 * S, 0.056 * S],
    [0.052 * S, 0.072 * S],
    [0.026 * S, 0.098 * S],
    [0, L.capH]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postH + 0.032 * S, 0);
  postGroup.add(finialMesh);
  finialGeo.dispose();

  // Trail Blaze Reflector Band & Back Ranger Plaque (ensures rich back_34 & nightMode even in compact_min)
  const blazeY = hasLanternAndMap ? L.postH - 0.075 * S : 1.08 * S;
  const blazeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.042 * S, L.postW + 0.024 * S, 0.008 * S, 1, 2.6));
  const blazeBand = markNamedPart(makeMesh('trail_blaze_band', blazeBandGeo, matIron));
  blazeBand.position.set(0, blazeY, 0);
  postGroup.add(blazeBand);
  blazeBandGeo.dispose();

  const reflectorGeo = makeRoundedBox(0.064 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (const [rIdx, rSide] of [[1, 1], [2, -1]]) {
    const refl = makeMesh(`trail_reflector_${rIdx}`, reflectorGeo, matReflector, false);
    refl.position.set(0, blazeY, rSide * (L.postW * 0.5 + 0.014 * S));
    postGroup.add(refl);
  }
  reflectorGeo.dispose();

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.018 * S, 0.008 * S, 1, 2.6));
  const backPlaque = markNamedPart(makeMesh('back_ranger_plaque', backPlaqueGeo, matBadge));
  backPlaque.position.set(0, 0.94 * S, -(L.postW * 0.5 + 0.008 * S));
  postGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const matRangerDecal = makeCanvasDecal('mat_ranger_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#244A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E9D3';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PARK', w * 0.5, h * 0.76, w - 32);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MILE 04', w * 0.5, h * 0.90, w - 32);
  }, { width: 160, height: 200, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('back_ranger_decal', backPlaque, matRangerDecal, [0.098 * S, 0.126 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: postGroup
  });

  // 3. Directional Arrow Planks (1..4)
  const plankDefs = [
    { dir: 1, yaw: 0.16, len: 0.64, title: 'SUMMIT RIDGE', dist: '2.4 km', badge: '#D4A24C' },
    { dir: -1, yaw: -0.24, len: 0.58, title: 'PINE FALLS', dist: '1.1 km', badge: '#56A846' },
    { dir: 1, yaw: -0.28, len: 0.54, title: 'LAKE CAMP', dist: '0.8 km', badge: '#2F6FD6' },
    { dir: -1, yaw: 0.20, len: 0.60, title: 'EAGLE OVERLOOK', dist: '3.2 km', badge: '#C93B4B' }
  ];

  const signGroup = markNamedPart(makeGroup('directional_signs_group'));
  animGroup.add(signGroup);

  const plankSpan = Math.max(0.08 * S, L.plankEndY - L.plankStartY);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.030 * S, 0.048 * S, L.postW + 0.030 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < signCount; i++) {
    const def = plankDefs[i];
    const t = signCount === 1 ? 0.62 : i / (signCount - 1);
    const py = L.plankStartY + t * plankSpan;
    const pLen = def.len * S;
    const halfH = L.plankH * 0.5;
    const tipInset = 0.11 * S;
    const tailX = -def.dir * (L.postW * 0.5 + 0.055 * S);
    const tipX = def.dir * (pLen - L.postW * 0.5 - 0.055 * S);
    const shoulderX = tipX - def.dir * tipInset;

    const pts2D = def.dir > 0
      ? [[tailX, -halfH], [shoulderX, -halfH], [tipX, 0], [shoulderX, halfH], [tailX, halfH]]
      : [[tailX, halfH], [shoulderX, halfH], [tipX, 0], [shoulderX, -halfH], [tailX, -halfH]];

    const plankHolder = makeGroup(`arrow_plank_holder_${i + 1}`);
    plankHolder.position.set(0, py, 0);
    plankHolder.rotation.set((rand() - 0.5) * 0.04, def.yaw, (rand() - 0.5) * 0.055);
    signGroup.add(plankHolder);

    const collar = makeMesh(`plank_bracket_collar_${i + 1}`, collarGeo, matIron);
    plankHolder.add(collar);

    const plankGeo = makeBeveledExtrude(pts2D, L.plankD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const plankMesh = markNamedPart(makeMesh(`arrow_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood));
    plankMesh.position.set(0, 0, L.postW * 0.5 + L.plankD * 0.36);
    plankHolder.add(plankMesh);
    plankGeo.dispose();

    for (const [bIdx, bx] of [[1, -0.042 * S], [2, 0.042 * S]]) {
      const bolt = makeMesh(`plank_bolt_${i + 1}_${bIdx}`, rivetGeo, matBrass);
      bolt.position.set(bx, 0, L.postW * 0.5 + L.plankD * 0.88);
      plankHolder.add(bolt);
    }

    const matPlankDecal = makeCanvasDecal(`mat_plank_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = i % 2 === 0 ? '#784E29' : '#4E331A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E8D5B5';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = def.badge;
      const dotX = def.dir > 0 ? 52 : w - 52;
      ctx2d.beginPath();
      ctx2d.arc(dotX, h * 0.5, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF7E8';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(def.title, w * 0.5, h * 0.48, w - 132);
      ctx2d.fillStyle = '#F2D28B';
      ctx2d.font = 'bold 32px sans-serif';
      ctx2d.fillText(def.dist, w * 0.5, h * 0.80, w - 132);
    }, { width: 512, height: 144, roughness: 0.62, metalness: 0.04 });

    const decalW = (pLen - tipInset - 0.08 * S) * 0.86;
    const decalH = L.plankH * 0.74;
    const decalOffsetX = -def.dir * (tipInset * 0.45);
    mountSurfaceDecal(`plank_decal_front_${i + 1}`, plankMesh, matPlankDecal, [decalW, decalH], {
      face: '+z',
      offsetUV: [decalOffsetX, 0],
      surfaceOffset: 0.0045 * S,
      parent: plankHolder
    });
  }
  collarGeo.dispose();

  // 4. Recessed Trail Map Kiosk Box & Hanging Brass Trail Lantern
  if (hasLanternAndMap) {
    const mapGroup = markNamedPart(makeGroup('trail_map_kiosk'));
    animGroup.add(mapGroup);

    const mapCaseGeo = makeRecessedPanel(L.mapW, L.mapH, L.mapD, 0.036 * S, L.mapD * 0.55, 0.010 * S, { upAxis: '+z' });
    const mapCaseMesh = markNamedPart(makeMesh('trail_map_case', mapCaseGeo, matDarkWood));
    mapCaseMesh.position.set(0, L.mapCenterY, L.mapFrontZ);
    mapGroup.add(mapCaseMesh);
    mapCaseGeo.dispose();

    const mapBackZ = L.mapFrontZ - L.mapD * 0.5 + 0.015 * S;
    const mapStrutL = makeStrutBetween('map_mount_brace_l', [-0.04 * S, L.mapCenterY - L.mapH * 0.56, 0], [-L.mapW * 0.34, L.mapCenterY - L.mapH * 0.32, mapBackZ], 0.016 * S, matIron, { embed: 0.02 * S, parent: mapGroup });
    const mapStrutR = makeStrutBetween('map_mount_brace_r', [0.04 * S, L.mapCenterY - L.mapH * 0.56, 0], [L.mapW * 0.34, L.mapCenterY - L.mapH * 0.32, mapBackZ], 0.016 * S, matIron, { embed: 0.02 * S, parent: mapGroup });
    void mapStrutL;
    void mapStrutR;

    const matMapDecal = makeCanvasDecal('mat_trail_map_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C8DEC0';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.32, h * 0.54, w * 0.24, h * 0.26, 0.2, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#89BCE0';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.72, h * 0.62, w * 0.16, h * 0.18, -0.3, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.setLineDash([14, 8]);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, h * 0.78);
      ctx2d.quadraticCurveTo(w * 0.44, h * 0.34, w * 0.78, h * 0.42);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = '#2C4A32';
      ctx2d.fillRect(0, 0, w, 64);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('NATIONAL PARK TRAIL MAP', w * 0.5, 44, w - 32);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.24, h * 0.70, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2B241C';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('YOU ARE HERE', w * 0.28, h * 0.86, w * 0.44);
    }, { width: 512, height: 384, roughness: 0.52, metalness: 0.02, transparent: false });

    mountSurfaceDecal('trail_map_graphic', mapCaseMesh, matMapDecal, [L.mapW - 0.084 * S, L.mapH - 0.084 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.mapD * 0.52,
      surfaceOffset: 0.004 * S,
      parent: mapGroup
    });

    const mapGlassGeo = makeRoundedBox(L.mapW - 0.074 * S, L.mapH - 0.074 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    const mapGlass = makeMesh('trail_map_glass', mapGlassGeo, matGlass, false);
    mapGlass.position.set(0, L.mapCenterY, L.mapFrontZ + L.mapD * 0.5 - 0.012 * S);
    mapGroup.add(mapGlass);
    mapGlassGeo.dispose();

    const roofGeo = makeFlaredRoof(L.mapW + 0.10 * S, L.roofPitchH, L.mapD + 0.14 * S, 0.026 * S, 0.10, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('trail_map_rooflet', roofGeo, matDarkWood));
    roofMesh.position.set(0, L.roofY, L.mapFrontZ + 0.012 * S);
    mapGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.mapW + 0.11 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.4));
    const ridgeCap = makeMesh('trail_map_ridge_cap', ridgeCapGeo, matBrass);
    ridgeCap.position.set(0, L.roofY + L.roofPitchH + 0.006 * S, L.mapFrontZ + 0.012 * S);
    mapGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    // Hanging Brass Trail Lantern (mounted on -X forged iron arm)
    const lanternGroup = markNamedPart(makeGroup('hanging_trail_lantern'));
    animGroup.add(lanternGroup);

    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.052 * S, L.postW + 0.028 * S, 0.008 * S, 1, 2.6));
    const armCollar = makeMesh('lantern_arm_collar', armCollarGeo, matIron);
    armCollar.position.set(0, L.lanternArmY, 0);
    lanternGroup.add(armCollar);
    armCollarGeo.dispose();

    makeStrutBetween('lantern_arm_beam', [-L.postW * 0.45, L.lanternArmY, 0], [L.lanternX - 0.04 * S, L.lanternArmY, 0], 0.016 * S, matIron, { embed: 0.018 * S, parent: lanternGroup });
    makeStrutBetween('lantern_arm_brace', [-L.postW * 0.45, L.lanternArmY - 0.24 * S, 0], [L.lanternX + 0.14 * S, L.lanternArmY, 0], 0.013 * S, matIron, { embed: 0.018 * S, parent: lanternGroup });
    makeStrutBetween('lantern_hanger_rod', [L.lanternX, L.lanternArmY, 0], [L.lanternX, L.lanternTopY + 0.015 * S, 0], 0.010 * S, matIron, { embed: 0.015 * S, parent: lanternGroup });

    const lanternRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matBrass);
    lanternRing.position.set(L.lanternX, L.lanternTopY + 0.005 * S, 0);
    lanternGroup.add(lanternRing);

    const lanternHoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.48, 0],
      [L.rLantern * 1.15, 0.032 * S],
      [L.rLantern * 0.52, 0.068 * S],
      [0, 0.082 * S]
    ], 10));
    const lanternHood = markNamedPart(makeMesh('lantern_brass_hood', lanternHoodGeo, matBrass));
    lanternHood.position.set(L.lanternX, L.lanternCenterY + L.lanternBodyH * 0.42, 0);
    lanternGroup.add(lanternHood);
    lanternHoodGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.45, 0.016 * S],
      [L.rLantern * 1.05, 0.042 * S],
      [L.rLantern * 1.12, 0.062 * S],
      [0, 0.062 * S]
    ], 10));
    const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(L.lanternX, L.lanternCenterY - L.lanternBodyH * 0.56, 0);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.82, 0],
      [L.rLantern * 0.96, L.lanternBodyH * 0.35],
      [L.rLantern * 0.92, L.lanternBodyH * 0.72],
      [L.rLantern * 0.76, L.lanternBodyH * 0.88],
      [0, L.lanternBodyH * 0.88]
    ], 10);
    const lanternGlass = makeMesh('lantern_glass_globe', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(L.lanternX, L.lanternCenterY - L.lanternBodyH * 0.38, 0);
    lanternGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.34, 0.015 * S],
      [L.rLantern * 0.38, 0.048 * S],
      [L.rLantern * 0.20, 0.088 * S],
      [0, 0.112 * S]
    ], 8);
    const flameCore = markNamedPart(makeMesh('lantern_emissive_core', flameCoreGeo, matLanternGlow, false));
    flameCore.position.set(L.lanternX, L.lanternCenterY - L.lanternBodyH * 0.24, 0);
    lanternGroup.add(flameCore);
    flameCoreGeo.dispose();

    for (let c = 0; c < 4; c++) {
      const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = L.lanternX + Math.cos(ang) * L.rLantern * 1.02;
      const cz = Math.sin(ang) * L.rLantern * 1.02;
      makeStrutBetween(`lantern_cage_rib_${c + 1}`, [cx, L.lanternCenterY - L.lanternBodyH * 0.42, cz], [cx, L.lanternCenterY + L.lanternBodyH * 0.44, cz], 0.006 * S, matBrass, { embed: 0.012 * S, parent: lanternGroup });
    }
  }

  rivetGeo.dispose();

  // 5. Standard Sockets & Colliders
  addSocket('top_stack', animGroup, [0, L.postH + L.capH + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternArmY - 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.cairnW * 0.5 + 0.32 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(postGroup, {
    name: 'col_post_and_cairn',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signGroup, {
    name: 'col_directional_signs',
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