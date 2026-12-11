// Asset: medieval_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center
// Sculpted medieval crossroads timber signpost with stone cairn plinth, iron bands, dual-sided arrow boards, notice flyer, and optional hanging lantern.

export const meta = {
  id: 'medieval_signpost',
  name: 'Medieval Crossroads Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'light_source', 'customizable_colorway'],
  sceneTags: ['medieval', 'signpost', 'crossroads', 'lantern', 'village', 'fantasy', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of signpost cap for perched birds or small status VFX',
    slot_1: 'Front ledge of stone cairn plinth for small milestone offerings or lanterns',
    lantern_fx: 'Center of hanging lantern glass bay for flame or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'mossy_forest', 'iron_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crossroads Post',
      values: { colorway: 'royal_oak', accentColor: '', postHeight: 2.85, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailhead Wooden Marker',
      values: { colorway: 'mossy_forest', accentColor: '', postHeight: 2.40, signCount: 2, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Citadel Grand Wayfinder',
      values: { colorway: 'iron_citadel', accentColor: '', postHeight: 3.60, signCount: 4, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lanternlit Night Crossroads',
      values: { colorway: 'royal_oak', accentColor: '#FF9E2C', postHeight: 3.00, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Forest Junction',
      values: { colorway: 'mossy_forest', accentColor: '#3FB950', postHeight: 2.70, signCount: 4, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_notice_board',
    'cobblestone_milestone_marker',
    'wrought_iron_street_lantern',
    'wooden_crossroads_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'mossy_forest', 'iron_citadel'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.40, 3.60, 2.85);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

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
    royal_oak: {
      postWood: '#8B5A32',
      plankWood: '#A47144',
      stone: '#7C8490',
      moss: '#4E8F46',
      iron: '#3A414A',
      brass: '#D4A24C',
      parchment: '#EFE2C6',
      glow: '#FF9E2C',
      seal: '#C93B4B'
    },
    mossy_forest: {
      postWood: '#6E4B2E',
      plankWood: '#8C623B',
      stone: '#6F7A74',
      moss: '#3E8241',
      iron: '#343D3B',
      brass: '#C49A48',
      parchment: '#E6DBC0',
      glow: '#FFB347',
      seal: '#3B8C5A'
    },
    iron_citadel: {
      postWood: '#5A4332',
      plankWood: '#75563E',
      stone: '#666E7A',
      moss: '#4A6E52',
      iron: '#2D343E',
      brass: '#E0B454',
      parchment: '#EAE0CC',
      glow: '#00E5FF',
      seal: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.34 * S;
  const rPlinthBot = 0.42 * S;
  const rPlinthTop = 0.28 * S;
  const postW = 0.21 * S;
  const postBaseY = plinthH - 0.04 * S;
  const postTopY = postBaseY + postH;
  const capH = 0.22 * S;
  const capTopY = postTopY + capH;
  const armY = postTopY - 0.16 * S;
  const armLen = 0.64 * S;
  const lanternDropY = 0.28 * S;
  const lanternBodyH = 0.28 * S;
  const rLantern = 0.115 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    postH,
    plinthH,
    rPlinthBot,
    rPlinthTop,
    postW,
    postBaseY,
    postTopY,
    capH,
    capTopY,
    armY,
    armLen,
    lanternDropY,
    lanternBodyH,
    rLantern,
    signCount,
    hasLantern,
    smoothness
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matMoss = makeMat('mat_sign_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.01
  });
  const matPostWood = makeMat('mat_sign_post_wood', 'wood_natural', {
    color: pal.postWood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlankWood = makeMat('mat_sign_plank_wood', 'wood_natural', {
    color: pal.plankWood,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matParchment = makeMat('mat_sign_parchment', 'cloth_accent', {
    color: pal.parchment,
    roughness: 0.82,
    metalness: 0.01,
    microKind: 'cloth'
  });
  const matSeal = makeMat('mat_sign_seal', 'secondary_trim', {
    color: sealHex,
    roughness: 0.44,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_sign_lantern_glass', 'glass_clear', {
    color: '#D8F1FF',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_sign_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_moss) matByName.mat_sign_moss.color.set(p.moss);
    if (matByName.mat_sign_post_wood) matByName.mat_sign_post_wood.color.set(p.postWood);
    if (matByName.mat_sign_plank_wood) matByName.mat_sign_plank_wood.color.set(p.plankWood);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_parchment) matByName.mat_sign_parchment.color.set(p.parchment);
    if (matByName.mat_sign_seal) matByName.mat_sign_seal.color.set(sHex);
    if (matByName.mat_sign_lantern_core) {
      matByName.mat_sign_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_sign_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_lantern_core, gHex, 1.55);
    }
  });

  // --- 1. Stone Cairn Plinth, Cobblestones & Grass Clumps ---
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 0.96, L.plinthH * 0.42],
    [L.rPlinthBot * 0.80, L.plinthH * 0.48],
    [L.rPlinthTop * 1.05, L.plinthH * 0.88],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('signpost_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stoneSpecs = [
    { x: -0.34, z: 0.20, r: 0.11, sx: 1.25, sy: 0.72, sz: 0.95, seed: 11 },
    { x: 0.32, z: 0.24, r: 0.095, sx: 1.15, sy: 0.68, sz: 1.05, seed: 17 },
    { x: -0.28, z: -0.28, r: 0.105, sx: 1.20, sy: 0.76, sz: 0.90, seed: 23 },
    { x: 0.30, z: -0.22, r: 0.09, sx: 1.10, sy: 0.65, sz: 1.12, seed: 29 }
  ];
  for (const [idx, st] of stoneSpecs.entries()) {
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(st.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.6, scaleX: st.sx, scaleY: st.sy, scaleZ: st.sz, seed: st.seed
    })));
    const cobMesh = makeMesh(`signpost_cobble_${idx + 1}`, cobGeo, matStone);
    cobMesh.position.set(st.x * S, st.r * st.sy * 0.72 * S, st.z * S);
    cobMesh.rotation.y = idx * 0.85;
    animGroup.add(cobMesh);
    cobGeo.dispose();
  }

  for (const [gi, gx, gz, gyRot] of [[1, -0.35, 0.02, 0.3], [2, 0.34, 0.06, 2.1], [3, 0.02, -0.36, 4.2]]) {
    const tuft = makeGroundFoliageClump(`signpost_grass_${gi}`, matMoss, {
      blades: 5, width: 0.045 * S, height: 0.14 * S, tiltDeg: 26, shadow: false
    });
    tuft.position.set(gx * S, 0.005 * S, gz * S);
    tuft.rotation.y = gyRot;
    animGroup.add(tuft);
  }

  // --- 2. Main Timber Post, Iron Collar, Bands & Spire Cap ---
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.026 * S, {
    segments: 2, smoothness: L.smoothness, taper: 0.86, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('signpost_timber_post', postGeo, matPostWood));
  postMesh.position.set(0, L.postBaseY + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.11 * S, L.postW * 1.24, 0.014 * S, 2, 2.8));
  const collarMesh = markNamedPart(makeMesh('signpost_base_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + 0.042 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`signpost_collar_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * L.postW * 0.42, L.plinthH + 0.042 * S, sz * L.postW * 0.63);
      animGroup.add(bolt);
    }
  }

  const bandFracs = [0.28, 0.62, 0.90];
  for (const [bi, frac] of bandFracs.entries()) {
    const yBand = L.postBaseY + L.postH * frac;
    const taperScale = 1.0 - 0.14 * frac;
    const wBand = L.postW * taperScale + 0.024 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(wBand, 0.056 * S, wBand, 0.010 * S, 1, 3.0));
    const bandMesh = makeMesh(`signpost_iron_band_${bi + 1}`, bandGeo, matIron);
    bandMesh.position.set(0, yBand, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (const sz of [-1, 1]) {
      const rMesh = makeMesh(`signpost_band_${bi + 1}_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rMesh.position.set(0, yBand, sz * (wBand * 0.5 + 0.004 * S));
      animGroup.add(rMesh);
    }
  }

  // Timber finial cap so top-down and 3/4 views look crafted
  const topW = L.postW * 0.86;
  const capEaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(topW * 1.48, 0.055 * S, topW * 1.48, 0.012 * S, 2, 2.8));
  const capEave = markNamedPart(makeMesh('signpost_cap_eave', capEaveGeo, matIron));
  capEave.position.set(0, L.postTopY + 0.015 * S, 0);
  animGroup.add(capEave);
  capEaveGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [topW * 0.66, 0],
    [topW * 0.54, 0.05 * S],
    [topW * 0.24, 0.12 * S],
    [topW * 0.30, 0.15 * S],
    [topW * 0.12, 0.19 * S],
    [0, L.capH]
  ], 10));
  const finialMesh = markNamedPart(makeMesh('signpost_cap_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postTopY + 0.025 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // --- 3. Posted Parchment Notice Flyer on Lower-Mid Front ---
  const noticeY = L.postBaseY + L.postH * 0.44;
  const noticeTaper = 1.0 - 0.14 * 0.44;
  const noticeZ = (L.postW * noticeTaper) * 0.5;
  const noticeW = 0.155 * S;
  const noticeH = 0.20 * S;
  const noticeGeo = makeRoundedBox(noticeW, noticeH, 0.014 * S, 0.004 * S, 1, 2.6);
  const noticeMesh = markNamedPart(makeMesh('signpost_notice_flyer', noticeGeo, matParchment));
  noticeMesh.position.set(0, noticeY, noticeZ + 0.005 * S);
  noticeMesh.rotation.z = 0.05;
  animGroup.add(noticeMesh);
  noticeGeo.dispose();

  const matNoticeDecal = makeCanvasDecal('mat_sign_notice_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4B2E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NOTICE', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#5E4229';
    for (let li = 0; li < 4; li += 1) {
      ctx2d.fillRect(28, 72 + li * 26, w - 56 - (li % 2) * 24, 10);
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.72, h - 42, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 192, height: 256, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('signpost_notice_decal', noticeMesh, matNoticeDecal, [noticeW * 0.90, noticeH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const tackMesh = makeMesh('signpost_notice_tack', rivetGeo, matSeal);
  tackMesh.position.set(0.004 * S, noticeY + noticeH * 0.39, noticeZ + 0.015 * S);
  animGroup.add(tackMesh);

  // --- 4. Directional Arrow Signboards (Dual-Sided Decals + Iron Straps) ---
  const SIGN_DEFS = [
    { label: 'CASTLE', dist: '2 MI', dir: 1, yFrac: 0.80, yawDeg: -14, len: 0.84, h: 0.21 },
    { label: 'TAVERN', dist: '1 MI', dir: -1, yFrac: 0.69, yawDeg: 22, len: 0.78, h: 0.20 },
    { label: 'MARKET', dist: '3 MI', dir: 1, yFrac: 0.58, yawDeg: 48, len: 0.76, h: 0.195 },
    { label: 'FOREST', dist: '5 MI', dir: -1, yFrac: 0.48, yawDeg: -42, len: 0.74, h: 0.19 }
  ];

  for (let si = 0; si < L.signCount; si += 1) {
    const def = SIGN_DEFS[si];
    const signGroup = new THREE.Group();
    signGroup.name = `signpost_board_grp_${si + 1}`;
    const boardY = L.postBaseY + L.postH * def.yFrac;
    const microTilt = (rand() - 0.5) * 0.07;
    signGroup.position.set(0, boardY, 0);
    signGroup.rotation.set(0, (def.yawDeg * Math.PI) / 180, microTilt);
    animGroup.add(signGroup);

    const bLen = def.len * S;
    const bH = def.h * S;
    const bThick = 0.042 * S;
    const sgn = def.dir;
    const xTail = -sgn * (L.postW * 0.55 + 0.09 * S);
    const xShoulder = sgn * (bLen - 0.17 * S);
    const xTip = sgn * bLen;
    const halfH = bH * 0.5;
    const tailNotchX = xTail + sgn * 0.032 * S;

    const arrowPts = sgn > 0
      ? [
          [xTail, -halfH],
          [xShoulder, -halfH * 0.96],
          [xTip, 0],
          [xShoulder, halfH * 0.96],
          [xTail, halfH],
          [tailNotchX, 0]
        ]
      : [
          [xTail, halfH],
          [xShoulder, halfH * 0.96],
          [xTip, 0],
          [xShoulder, -halfH * 0.96],
          [xTail, -halfH],
          [tailNotchX, 0]
        ];

    const plankGeo = makeBeveledExtrude(arrowPts, bThick, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      bevelSegments: 2
    });
    const plankMesh = markNamedPart(makeMesh(`signpost_board_${si + 1}`, plankGeo, matPlankWood));
    plankMesh.position.set(0, 0, L.postW * 0.44);
    signGroup.add(plankMesh);
    plankGeo.dispose();

    // Iron mounting clamp wrapping post and embedding into plank
    const postLocalW = L.postW * (1.0 - 0.14 * def.yFrac);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(postLocalW + 0.030 * S, bH * 0.72, postLocalW + 0.055 * S, 0.009 * S, 1, 3.0));
    const clampMesh = makeMesh(`signpost_board_clamp_${si + 1}`, clampGeo, matIron);
    clampMesh.position.set(0, 0, 0.012 * S);
    signGroup.add(clampMesh);
    clampGeo.dispose();

    for (const ry of [-bH * 0.22, bH * 0.22]) {
      const bolt = makeMesh(`signpost_board_${si + 1}_bolt_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(0, ry, L.postW * 0.44 + bThick * 0.5 + 0.008 * S);
      signGroup.add(bolt);
    }

    // Dual-sided weathered medieval lettering decals (+Z front and -Z back)
    const matSignText = makeCanvasDecal(`mat_sign_text_${si + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(58, 36, 18, 0.65)';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B1A0E';
      ctx2d.font = 'bold 54px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(def.label, w * 0.5, h * 0.44, w - 44);
      ctx2d.fillStyle = '#4A2E16';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.fillText(def.dist, w * 0.5, h * 0.78, w - 60);
    }, { width: 320, height: 128, roughness: 0.74, metalness: 0.02 });

    const decalW = bLen * 0.58;
    const decalH = bH * 0.76;
    const decalOffsetX = sgn * bLen * 0.04;
    mountSurfaceDecal(`signpost_board_${si + 1}_front_decal`, plankMesh, matSignText, [decalW, decalH], {
      face: '+z',
      offsetUV: [decalOffsetX, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
    mountSurfaceDecal(`signpost_board_${si + 1}_back_decal`, plankMesh, matSignText, [decalW, decalH], {
      face: '-z',
      offsetUV: [-decalOffsetX, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }

  // --- 5. Optional Cantilevered Iron Scroll Bracket & Hanging Lantern ---
  let lanternPivot = null;
  if (L.hasLantern) {
    const jibPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.30 * S, 0.11 * S, 0.008 * S, 1, 3.0));
    const jibPlate = markNamedPart(makeMesh('signpost_lantern_wallplate', jibPlateGeo, matIron));
    jibPlate.position.set(L.postW * 0.44, L.armY - 0.09 * S, 0);
    animGroup.add(jibPlate);
    jibPlateGeo.dispose();

    const jibArm = makeStrutBetween(
      'signpost_lantern_jib',
      [L.postW * 0.36, L.armY, 0],
      [L.armLen, L.armY, 0],
      [0.020 * S, 0.017 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(jibArm);

    // Decorative curved scroll strut supporting jib arm
    const scrollGeo = makeTaperedTube([
      [L.postW * 0.44, L.armY - 0.24 * S, 0],
      [L.armLen * 0.38, L.armY - 0.18 * S, 0],
      [L.armLen * 0.56, L.armY - 0.07 * S, 0],
      [L.armLen * 0.68, L.armY - 0.005 * S, 0]
    ], [0.016 * S, 0.013 * S, 0.012 * S, 0.014 * S], 12, 8, { profile: 'round' });
    const scrollMesh = makeMesh('signpost_lantern_scroll', scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hookRingGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12);
    const hookRing = makeMesh('signpost_lantern_hook', hookRingGeo, matBrass);
    hookRing.position.set(L.armLen - 0.04 * S, L.armY - 0.022 * S, 0);
    animGroup.add(hookRing);
    hookRingGeo.dispose();

    // Zeroed hanging sway pivot at hook ring
    lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.armLen - 0.04 * S, L.armY - 0.036 * S, 0], {
      role: 'hanging_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 3.0, swayHz: 0.55 }
    }));

    const chainTopY = 0;
    const lanternRoofTopY = -0.10 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [0, chainTopY, 0],
      [0, lanternRoofTopY, 0],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: lanternPivot }
    );

    const roofH = 0.11 * S;
    const roofBotY = lanternRoofTopY - roofH;
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, roofH],
      [L.rLantern * 0.34, roofH * 0.85],
      [L.rLantern * 0.42, roofH * 0.62],
      [L.rLantern * 1.18, 0.012 * S],
      [L.rLantern * 1.24, 0],
      [0, 0]
    ], 8));
    const lanternRoof = markNamedPart(makeMesh('lantern_roof_cap', lanternRoofGeo, matIron));
    lanternRoof.position.set(0, roofBotY, 0);
    lanternPivot.add(lanternRoof);
    lanternRoofGeo.dispose();

    const bodyBotY = roofBotY - L.lanternBodyH;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.048 * S],
      [L.rLantern * 1.06, 0.048 * S],
      [L.rLantern * 0.94, 0.020 * S],
      [L.rLantern * 0.38, -0.020 * S],
      [0, -0.048 * S]
    ], 8));
    const lanternBase = markNamedPart(makeMesh('lantern_base_tray', lanternBaseGeo, matIron));
    lanternBase.position.set(0, bodyBotY - 0.036 * S, 0);
    lanternPivot.add(lanternBase);
    lanternBaseGeo.dispose();

    // 4 forged corner mullions bridging roof cap and base tray
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mx = sx * L.rLantern * 0.72;
        const mz = sz * L.rLantern * 0.72;
        makeStrutBetween(
          `lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [mx * 1.08, roofBotY + 0.012 * S, mz * 1.08],
          [mx * 0.92, bodyBotY - 0.008 * S, mz * 0.92],
          [0.010 * S, 0.009 * S],
          matBrass,
          { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
        );
      }
    }

    // Inner glowing flame/candle core (day/night decoupled)
    const coreCenterY = bodyBotY + L.lanternBodyH * 0.5;
    const flameGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.42, 0.025 * S],
      [L.rLantern * 0.46, L.lanternBodyH * 0.35],
      [L.rLantern * 0.24, L.lanternBodyH * 0.70],
      [0, L.lanternBodyH * 0.84]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    flameMesh.position.set(0, bodyBotY + 0.022 * S, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();

    // Closed beveled outer glass enclosure
    const glassGeo = makeRoundedBox(L.rLantern * 1.44, L.lanternBodyH * 0.92, L.rLantern * 1.44, 0.016 * S, {
      segments: 1, smoothness: 2.6, taper: 1.12, taperAnchor: 'bottom'
    });
    const glassMesh = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
    glassMesh.position.set(0, coreCenterY, 0);
    lanternPivot.add(glassMesh);
    glassGeo.dispose();
  }

  rivetGeo.dispose();

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.rPlinthTop * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  if (lanternPivot) {
    addSocket('lantern_fx', lanternPivot, [0, -L.lanternDropY, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addAutoCollider(plinthMesh, {
    name: 'col_signpost_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postMesh, {
    name: 'col_signpost_post',
    type: 'capsule',
    axis: 'y',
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