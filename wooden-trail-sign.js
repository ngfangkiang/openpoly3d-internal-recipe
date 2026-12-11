// Asset: wooden_trail_sign | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_trail_sign',
  name: 'Wooden Trail Sign',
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
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'trail', 'signpost', 'wood', 'lantern', 'hiking', 'nature'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial perch on the timber cap for small birds or status signifiers',
    wall_mount: 'Front post mount below the trail map plaque for hanging gear or notices',
    slot_1: 'Stone cairn ledge beside the post base for placing lanterns or trail cairn stones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pine_ranger',
      options: ['pine_ranger', 'weathered_cedar', 'alpine_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.20,
      step: 0.10
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasLantern: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ranger Trailhead Sign',
      values: { colorway: 'pine_ranger', accentColor: '', postHeight: 2.65, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Footpath Post',
      values: { colorway: 'weathered_cedar', accentColor: '', postHeight: 2.20, signCount: 2, hasLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Summit Crossroads',
      values: { colorway: 'alpine_birch', accentColor: '', postHeight: 3.20, signCount: 4, hasLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lantern Waypost',
      values: { colorway: 'pine_ranger', accentColor: '#FF9E2C', postHeight: 2.80, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Timber Marker',
      values: { colorway: 'weathered_cedar', accentColor: '#3B8C5A', postHeight: 2.50, signCount: 4, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'trailhead_map_kiosk',
    'campfire_stone_ring',
    'wooden_park_bench',
    'brass_camping_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeGroundFoliageClump, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pine_ranger', 'weathered_cedar', 'alpine_birch'], 'pine_ranger');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.20, 2.65);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, nightMode, scale: scaleVal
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
    pine_ranger:     { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', moss: '#4C8B42', iron: '#3A414A', brass: '#D4A24C', leather: '#5A3A22', glow: '#FF9E2C', paint: '#FFF6E5' },
    weathered_cedar: { wood: '#805A40', woodDark: '#563B2A', stone: '#6D727A', moss: '#5A7F3C', iron: '#343940', brass: '#C7964A', leather: '#4B3220', glow: '#FFAB3D', paint: '#F2E7D3' },
    alpine_birch:    { wood: '#C5A47E', woodDark: '#7C5D3E', stone: '#8B94A0', moss: '#3B8C5A', iron: '#434C57', brass: '#DFB158', leather: '#684429', glow: '#FFE082', paint: '#2E333B' }
  };
  const pal = PALETTES[colorway] || PALETTES.pine_ranger;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = 0.36 * S;
  const plinthH = 0.24 * S;
  const postW = 0.175 * S;
  const postH = postHeight * S;
  const postBaseY = plinthH * 0.45;
  const postTopY = postBaseY + postH;
  const capW = 0.44 * S;
  const capD = 0.36 * S;
  const capH = 0.15 * S;
  const plaqueW = 0.24 * S;
  const plaqueH = 0.30 * S;
  const plaqueD = 0.036 * S;
  const plaqueY = plinthH + (postH * 0.38);
  const armLen = 0.46 * S;
  const armY = postTopY - 0.16 * S;
  const rLantern = 0.088 * S;
  const lanternH = 0.24 * S;

  const L = strictLayout({
    S, rPlinth, plinthH, postW, postH, postBaseY, postTopY,
    capW, capD, capH, plaqueW, plaqueH, plaqueD, plaqueY,
    armLen, armY, rLantern, lanternH, signCount, hasLantern: hasLantern ? 1 : 0
  });

  const matWood = makeMat('mat_trail_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_trail_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_trail_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matMoss = makeMat('mat_trail_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.0, microKind: 'bark'
  });
  const matLeather = makeMat('mat_trail_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matIron = makeMat('mat_trail_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGlass = makeMat('mat_trail_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_trail_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pine_ranger;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
    if (matByName.mat_trail_wood_dark) matByName.mat_trail_wood_dark.color.set(p.woodDark);
    if (matByName.mat_trail_stone) matByName.mat_trail_stone.color.set(p.stone);
    if (matByName.mat_trail_moss) matByName.mat_trail_moss.color.set(p.moss);
    if (matByName.mat_trail_leather) matByName.mat_trail_leather.color.set(p.leather);
    if (matByName.mat_trail_iron) matByName.mat_trail_iron.color.set(p.iron);
    if (matByName.mat_trail_brass) matByName.mat_trail_brass.color.set(p.brass);
    if (matByName.mat_trail_lantern_core) {
      matByName.mat_trail_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_trail_lantern_core, gHex, 0.18);
      setNightEmissive(matByName.mat_trail_lantern_core, gHex, 1.45);
    }
  });

  // 1. Primary Base: Faceted Stone Cairn Plinth, Clustered River Boulders & Moss Tufts
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.36],
    [L.rPlinth * 0.80, L.plinthH * 0.82],
    [L.rPlinth * 0.68, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28)));
  const plinthMesh = markNamedPart(makeMesh('trail_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boulderSpecs = [
    { ang: 0.45, dist: 0.29 * S, r: 0.125 * S, sy: 0.68, seed: 11 },
    { ang: 2.05, dist: 0.27 * S, r: 0.110 * S, sy: 0.62, seed: 23 },
    { ang: 3.65, dist: 0.30 * S, r: 0.135 * S, sy: 0.64, seed: 37 },
    { ang: 5.15, dist: 0.26 * S, r: 0.105 * S, sy: 0.70, seed: 49 }
  ];
  for (const [bi, bs] of boulderSpecs.entries()) {
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: 1.15, scaleY: bs.sy, scaleZ: 0.95, seed: bs.seed
    })));
    const boulder = makeMesh(`trail_boulder_${bi + 1}`, bGeo, matStone);
    boulder.position.set(Math.cos(bs.ang) * bs.dist, bs.r * bs.sy * 0.72, Math.sin(bs.ang) * bs.dist);
    boulder.rotation.set(0, bs.ang + 0.4, 0);
    animGroup.add(boulder);
    bGeo.dispose();
  }

  for (const [ti, tang] of [1.22, 2.88, 4.42].entries()) {
    const tuft = makeGroundFoliageClump(`trail_moss_tuft_${ti + 1}`, matMoss, {
      blades: 5, width: 0.055 * S, height: 0.15 * S, tiltDeg: 28
    });
    tuft.position.set(Math.cos(tang) * (L.rPlinth * 0.86), 0.01 * S, Math.sin(tang) * (L.rPlinth * 0.86));
    tuft.rotation.y = tang;
    animGroup.add(tuft);
  }

  // 2. Main Timber Post, Forged Iron Collar & Roof Cap Finial
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.022 * S, {
    segments: 2, smoothness: roleProfile.smoothness, taper: 0.88, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('trail_main_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.11 * S, L.postW + 0.036 * S, 0.012 * S, 1, 2.6));
  const collarMesh = markNamedPart(makeMesh('trail_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + 0.045 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [ri, [rx, rz]] of [[0, 1], [0, -1], [1, 0], [-1, 0]].entries()) {
    const bolt = makeMesh(`trail_collar_bolt_${ri + 1}`, rivetGeo, matBrass);
    bolt.position.set(rx * (L.postW * 0.5 + 0.018 * S), L.plinthH + 0.045 * S, rz * (L.postW * 0.5 + 0.018 * S));
    animGroup.add(bolt);
  }

  const strapGeo = makeRoundedBox(L.postW + 0.022 * S, 0.068 * S, L.postW + 0.022 * S, 0.014 * S, 1, 2.4);
  const strapMesh = makeMesh('trail_leather_wrap', strapGeo, matLeather);
  strapMesh.position.set(0, L.plaqueY + L.plaqueH * 0.5 + 0.085 * S, 0);
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, 0.056 * S, L.postW * 1.18, 0.010 * S, 1, 2.6));
  const capitalMesh = makeMesh('trail_post_capital', capitalGeo, matWoodDark);
  capitalMesh.position.set(0, L.postTopY - 0.012 * S, 0);
  animGroup.add(capitalMesh);
  capitalGeo.dispose();

  const roofGeo = makeFlaredRoof(L.capW, L.capH, L.capD, 0.032 * S, 0.08, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('trail_cap_roof', roofGeo, matWoodDark));
  roofMesh.position.set(0, L.postTopY + 0.014 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 1.04, 0.034 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const ridgeMesh = makeMesh('trail_cap_ridge', ridgeGeo, matIron);
  ridgeMesh.position.set(0, L.postTopY + L.capH + 0.020 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.026 * S, 0.024 * S],
    [0.044 * S, 0.058 * S],
    [0.030 * S, 0.095 * S],
    [0.010 * S, 0.125 * S],
    [0, 0.132 * S]
  ], 10, null, 24));
  const finialMesh = markNamedPart(makeMesh('trail_cap_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postTopY + L.capH + 0.032 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Recessed Trailhead Map Plaque (+Z Front of Post)
  const plaqueGeo = makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('trail_map_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(0, L.plaqueY, L.postW * 0.48 + L.plaqueD * 0.5 - 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_trail_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D7B4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9C7E54';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.42, 46, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.64, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.20, h * 0.80);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.54, w * 0.78, h * 0.28);
    ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.20, h * 0.80, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.28, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3A2A1C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL MAP', w * 0.5, 44, w - 36);
  }, { width: 256, height: 320, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('trail_map_graphic', plaqueMesh, matMapDecal, [L.plaqueW - 0.048 * S, L.plaqueH - 0.048 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 4. Directional Wooden Arrow Signboards (signCount: 2..4)
  const SIGN_DATA = [
    { label: 'SUMMIT', dist: '2.4 KM', dir: 1, yawDeg: -16, len: 0.76 * S, badge: '#C93B4B' },
    { label: 'PINE LAKE', dist: '1.1 KM', dir: -1, yawDeg: 22, len: 0.72 * S, badge: '#2F6FD6' },
    { label: 'CAMPGROUND', dist: '0.6 KM', dir: 1, yawDeg: 18, len: 0.80 * S, badge: '#3B8C5A' },
    { label: 'RIVER FALLS', dist: '3.2 KM', dir: -1, yawDeg: -24, len: 0.74 * S, badge: '#D4A24C' }
  ];
  const boardH = 0.165 * S;
  const boardD = 0.044 * S;
  const topBoardY = L.postTopY - 0.34 * S;
  const boardStepY = 0.215 * S;

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, boardH + 0.022 * S, boardD + 0.022 * S, 0.008 * S, 1, 2.8));

  for (let i = 0; i < L.signCount; i++) {
    const sd = SIGN_DATA[i % SIGN_DATA.length];
    const dir = sd.dir;
    const by = topBoardY - i * boardStepY;
    const tailX = -dir * 0.14 * S;
    const shoulderX = dir * (sd.len - 0.28 * S);
    const tipX = dir * (sd.len - 0.14 * S);
    const halfH = boardH * 0.5;

    const arrowPts = dir > 0
      ? [[tailX, -halfH], [shoulderX, -halfH], [tipX, 0], [shoulderX, halfH], [tailX, halfH]]
      : [[tailX, halfH], [shoulderX, halfH], [tipX, 0], [shoulderX, -halfH], [tailX, -halfH]];

    const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, boardD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));

    const boardGroup = new THREE.Group();
    boardGroup.name = `trail_signboard_group_${i + 1}`;
    boardGroup.position.set(0, by, 0);
    boardGroup.rotation.set(
      (rand() - 0.5) * 0.035,
      THREE.MathUtils.degToRad(sd.yawDeg),
      (rand() - 0.5) * 0.055
    );
    animGroup.add(boardGroup);

    const boardMesh = markNamedPart(makeMesh(`trail_signboard_${i + 1}`, boardGeo, i % 2 === 0 ? matWood : matWoodDark));
    boardMesh.position.set(0, 0, L.postW * 0.44 + boardD * 0.36);
    boardGroup.add(boardMesh);
    boardGeo.dispose();

    const bracket = makeMesh(`trail_sign_bracket_${i + 1}`, bracketGeo, matIron);
    bracket.position.set(0, 0, L.postW * 0.44 + boardD * 0.36);
    boardGroup.add(bracket);

    for (const ry of [-halfH * 0.54, halfH * 0.54]) {
      const rFront = makeMesh(`trail_sign_rivet_f_${i + 1}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rFront.position.set(0, ry, L.postW * 0.44 + boardD * 0.88);
      boardGroup.add(rFront);

      const rBack = makeMesh(`trail_sign_rivet_b_${i + 1}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      rBack.position.set(0, ry, -L.postW * 0.48);
      boardGroup.add(rBack);
    }

    const matSignDecal = makeCanvasDecal(`mat_trail_sign_text_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = sd.badge;
      const bx = dir > 0 ? 18 : w - 58;
      ctx2d.fillRect(bx, h * 0.24, 40, h * 0.52);
      ctx2d.fillStyle = pal.paint;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(sd.label, w * 0.5, h * 0.36, w - 132);
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(sd.dist, w * 0.5, h * 0.72, w - 132);
    }, { width: 512, height: 128, roughness: 0.68, metalness: 0.02 });

    mountSurfaceDecal(`trail_sign_label_${i + 1}`, boardMesh, matSignDecal, [sd.len * 0.62, boardH * 0.76], {
      face: '+z',
      offsetUV: [dir * 0.10 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: boardGroup
    });

    if (i === 0) {
      const matBackBlaze = makeCanvasDecal('mat_trail_back_blaze', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#3B8C5A';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('T-04', w * 0.5, h * 0.52, 72);
      }, { width: 128, height: 128, roughness: 0.65, metalness: 0.04 });

      mountSurfaceDecal('trail_sign_back_blaze', boardMesh, matBackBlaze, [boardH * 0.72, boardH * 0.72], {
        face: '-z',
        offsetUV: [dir * 0.14 * S, 0],
        surfaceOffset: 0.0045 * S,
        parent: boardGroup
      });
    }
  }
  bracketGeo.dispose();

  // 5. Optional Cantilevered Forged-Iron Bracket & Brass Trail Lantern
  if (hasLantern) {
    const armX = -L.armLen;
    const armPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.24 * S, 0.095 * S, 0.006 * S, 1, 2.8));
    const armPlate = makeMesh('trail_lantern_plate', armPlateGeo, matIron);
    armPlate.position.set(-L.postW * 0.44, L.armY - 0.06 * S, 0);
    animGroup.add(armPlate);
    armPlateGeo.dispose();

    makeStrutBetween('trail_lantern_arm', [-L.postW * 0.35, L.armY, 0], [armX, L.armY, 0], [0.017 * S, 0.014 * S], matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('trail_lantern_brace', [-L.postW * 0.35, L.armY - 0.15 * S, 0], [armX * 0.66, L.armY, 0], [0.013 * S, 0.012 * S], matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const hookGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12);
    const hookMesh = makeMesh('trail_lantern_hook', hookGeo, matIron);
    hookMesh.position.set(armX + 0.012 * S, L.armY - 0.026 * S, 0);
    animGroup.add(hookMesh);

    const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 12);
    for (let li = 0; li < 2; li++) {
      const link = makeMesh(`trail_lantern_chain_${li + 1}`, linkGeo, matIron);
      link.position.set(armX + 0.012 * S, L.armY - 0.056 * S - li * 0.028 * S, 0);
      link.rotation.y = li % 2 === 0 ? Math.PI * 0.5 : 0;
      animGroup.add(link);
    }
    hookGeo.dispose();
    linkGeo.dispose();

    const lanternTopY = L.armY - 0.105 * S;
    const lanternBotY = lanternTopY - L.lanternH;
    const lx = armX + 0.012 * S;

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 0.92, 0.036 * S],
      [L.rLantern * 0.42, 0.068 * S],
      [L.rLantern * 0.36, 0.095 * S],
      [0, 0.102 * S]
    ], 12, null, 24));
    const hoodMesh = markNamedPart(makeMesh('trail_lantern_hood', hoodGeo, matBrass));
    hoodMesh.position.set(lx, lanternTopY - 0.085 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.72, 0],
      [L.rLantern * 1.06, 0.028 * S],
      [L.rLantern * 0.95, 0.048 * S],
      [0, 0.048 * S]
    ], 12, null, 24));
    const baseMesh = markNamedPart(makeMesh('trail_lantern_base', baseGeo, matBrass));
    baseMesh.position.set(lx, lanternBotY, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const glassH = (lanternTopY - 0.085 * S) - (lanternBotY + 0.044 * S);
    const glassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.76, 0],
      [L.rLantern * 0.84, glassH * 0.5],
      [L.rLantern * 0.78, glassH],
      [0, glassH]
    ], 12);
    const glassMesh = markNamedPart(makeMesh('trail_lantern_glass', glassGeo, matGlass, false));
    glassMesh.position.set(lx, lanternBotY + 0.044 * S, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.012 * S],
      [0.032 * S, 0.042 * S],
      [0.018 * S, 0.074 * S],
      [0, 0.096 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('trail_lantern_core', flameGeo, matGlow, false));
    flameMesh.position.set(lx, lanternBotY + 0.052 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (const [gi, gang] of [0.785, 2.356, 3.927, 5.498].entries()) {
      const gx = lx + Math.cos(gang) * (L.rLantern * 0.94);
      const gz = Math.sin(gang) * (L.rLantern * 0.94);
      makeStrutBetween(
        `trail_lantern_guard_${gi + 1}`,
        [gx, lanternBotY + 0.036 * S, gz],
        [gx, lanternTopY - 0.078 * S, gz],
        0.007 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  } else {
    const markerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const markerGem = markNamedPart(makeMesh('trail_reflector_gem', markerGeo, matGlow, false));
    markerGem.position.set(0, L.plaqueY + L.plaqueH * 0.5 + 0.085 * S, L.postW * 0.5 + 0.018 * S);
    animGroup.add(markerGem);
    markerGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.postTopY + L.capH + 0.165 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.plaqueY - L.plaqueH * 0.5 - 0.08 * S, L.postW * 0.5 + 0.015 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPlinth * 0.52, L.plinthH, L.rPlinth * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh], {
    name: 'col_trail_sign_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, roofMesh], {
    name: 'col_trail_sign_post',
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