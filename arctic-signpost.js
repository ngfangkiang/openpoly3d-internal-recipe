// Asset: arctic_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Arctic trail signpost with stone cairn plinth, directional arrow boards, snow caps & storm lantern.
// Uses unified vinyl_chibi proportions, 5-tier PBR roughness ladder, and day/night emissive decoupling.

export const meta = {
  id: 'arctic_signpost',
  name: 'Arctic Expedition Signpost',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['arctic', 'signpost', 'winter', 'snow', 'lantern', 'expedition', 'trail', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap for perched birds, snow owls, or weather beacons',
    slot_1: 'Side lantern arm hook or post collar for hanging charms and gear',
    slot_2: 'Snowdrift stone cairn ledge for placing supply packs or flare cans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frost_timber',
      options: ['frost_timber', 'polar_station', 'aurora_nordic']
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
      min: 2.30,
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
      label: 'Frost Timber Trailpost',
      values: { colorway: 'frost_timber', accentColor: '', postHeight: 2.85, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Polar Marker',
      values: { colorway: 'polar_station', accentColor: '', postHeight: 2.30, signCount: 2, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Aurora Crossroads',
      values: { colorway: 'aurora_nordic', accentColor: '', postHeight: 3.60, signCount: 4, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Aurora Beacon',
      values: { colorway: 'aurora_nordic', accentColor: '#00E5FF', postHeight: 3.00, signCount: 3, hasLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Four-Way Station Post',
      values: { colorway: 'polar_station', accentColor: '#FF9E2C', postHeight: 3.15, signCount: 4, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arctic_expedition_tent',
    'frost_beacon_lantern',
    'wooden_trail_milepost',
    'snow_covered_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frost_timber', 'polar_station', 'aurora_nordic'], 'frost_timber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.30, 3.60, 2.85);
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
    frost_timber: {
      wood: '#7E5A3C',
      board: '#9C734B',
      iron: '#39424E',
      brass: '#D4A24C',
      snow: '#EEF5FB',
      stone: '#737E8C',
      leather: '#5A3A22',
      glass: '#A8DFF5',
      glow: '#FF9E2C',
      decalBg: '#5A3E28',
      decalInk: '#FFF6E5'
    },
    polar_station: {
      wood: '#5E6B78',
      board: '#C9483B',
      iron: '#2F3640',
      brass: '#E2B44B',
      snow: '#F2F7FC',
      stone: '#65707E',
      leather: '#3E4652',
      glass: '#9CD8F4',
      glow: '#FFB347',
      decalBg: '#A63429',
      decalInk: '#FFF6E5'
    },
    aurora_nordic: {
      wood: '#554A46',
      board: '#345B7A',
      iron: '#333C4A',
      brass: '#CFA968',
      snow: '#E8F3FA',
      stone: '#667385',
      leather: '#4A3426',
      glass: '#8FD3F4',
      glow: '#00E5FF',
      decalBg: '#24425C',
      decalInk: '#E8F7FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frost_timber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const postH = postHeight * S;
  const postW = 0.165 * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.46 * S;
  const collarH = 0.18 * S;
  const boardLen = 0.86 * S;
  const boardH = 0.205 * S;
  const boardThick = 0.044 * S;
  const armY = postH - 0.34 * S;
  const armLen = 0.56 * S;
  const lanternX = postW * 0.5 + armLen - 0.09 * S;
  const lanternTopY = armY - 0.14 * S;
  const rLantern = 0.105 * S;
  const lanternBodyH = 0.22 * S;
  const L = strictLayout({
    S, postH, postW, plinthH, rPlinth, collarH,
    boardLen, boardH, boardThick, armY, armLen,
    lanternX, lanternTopY, rLantern, lanternBodyH,
    signCount, hasLantern
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', {
    color: pal.board, roughness: 0.70, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSnow = makeMat('mat_sign_snow', 'secondary_trim', {
    color: pal.snow, roughness: 0.88, metalness: 0.0, aoMode: 'cool'
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_sign_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frost_timber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_snow) matByName.mat_sign_snow.color.set(p.snow);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_leather) matByName.mat_sign_leather.color.set(p.leather);
    if (matByName.mat_sign_glass) matByName.mat_sign_glass.color.set(p.glass);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.55);
    }
  });

  // 1. Snowdrift Plinth & Faceted Stone Cairn Base
  const driftGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.24],
    [L.rPlinth * 0.80, L.plinthH * 0.56],
    [L.rPlinth * 0.54, L.plinthH * 0.88],
    [L.rPlinth * 0.34, L.plinthH],
    [0, L.plinthH]
  ], 18, [1.06, 1.0, 0.96]);
  const driftMesh = markNamedPart(makeMesh('snowdrift_plinth', driftGeo, matSnow));
  animGroup.add(driftMesh);
  driftGeo.dispose();

  const cairnAngles = [0.25, 1.52, 2.75, 4.05, 5.30];
  const cairnRadii = [0.13, 0.115, 0.14, 0.12, 0.11];
  for (let i = 0; i < cairnAngles.length; i++) {
    const ang = cairnAngles[i];
    const rRock = cairnRadii[i] * S;
    const dist = 0.24 * S + (i % 2) * 0.045 * S;
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.05, seed: 11 + i * 7
    })));
    const rockMesh = makeMesh(`cairn_stone_${i + 1}`, rockGeo, matStone);
    rockMesh.position.set(Math.cos(ang) * dist, rRock * 0.62 + 0.02 * S, Math.sin(ang) * dist);
    rockMesh.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
    animGroup.add(rockMesh);
    rockGeo.dispose();
  }

  // 2. Main Timber Post, Cast-Iron Base Collar, Strapping & Leather Lashing
  const postEmbedY = 0.10 * S;
  const postActualH = L.postH - postEmbedY;
  const postGeo = makeRoundedBox(L.postW, postActualH, L.postW, 0.022 * S, 2, smooth, 0.90);
  const postMesh = markNamedPart(makeMesh('main_timber_post', postGeo, matWood));
  postMesh.position.set(0, postEmbedY + postActualH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const evalPostW = (y) => {
    const t = clamp((y - postEmbedY) / postActualH, 0, 1, 0);
    return L.postW * (1.0 - 0.10 * t);
  };

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW + 0.046 * S, L.collarH, L.postW + 0.046 * S, 0.014 * S, 2, 2.5, 0.92
  ));
  const collarMesh = markNamedPart(makeMesh('post_iron_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.34, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`collar_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(
        sx * (L.postW * 0.5 + 0.024 * S),
        L.plinthH + L.collarH * 0.42,
        sz * (L.postW * 0.5 + 0.024 * S)
      );
      animGroup.add(bolt);
    }
  }

  // Spiral leather trail-lashing wrap at lower-mid post
  const wrapPts = [];
  const wrapY0 = L.plinthH + L.collarH + 0.16 * S;
  const wrapY1 = wrapY0 + 0.34 * S;
  const wrapSteps = 36;
  for (let i = 0; i <= wrapSteps; i++) {
    const t = i / wrapSteps;
    const y = wrapY0 + (wrapY1 - wrapY0) * t;
    const ang = t * Math.PI * 2 * 4.5;
    const rW = evalPostW(y) * 0.54 + 0.010 * S;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const sq = Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), -0.25);
    wrapPts.push([c * rW * sq, y, s * rW * sq]);
  }
  const wrapGeo = makeTaperedTube(wrapPts, 0.015 * S, 44, 6, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] });
  const wrapMesh = markNamedPart(makeMesh('post_leather_lashing', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  // Mid iron reinforcement band + back expedition serial plaque decal (for back_34 richness)
  const midBandY = L.postH * 0.42;
  const midBandW = evalPostW(midBandY) + 0.028 * S;
  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(midBandW, 0.056 * S, midBandW, 0.010 * S, 1, 2.5));
  const midBand = makeMesh('post_mid_band', midBandGeo, matIron);
  midBand.position.set(0, midBandY, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  const beaconGem = makeMesh('post_trail_beacon', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGlow, false);
  beaconGem.position.set(0, midBandY, midBandW * 0.5 + 0.014 * S);
  animGroup.add(beaconGem);

  const matPlaqueDecal = makeCanvasDecal('mat_sign_serial_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8D5A8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 78N', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('POST #042', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.32 });
  mountSurfaceDecal('post_back_plaque', postMesh, matPlaqueDecal, [L.postW * 0.72, 0.095 * S], {
    face: '-z',
    offsetUV: [0, -postActualH * 0.20],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Top Cap, Snow Pillow & Brass Compass Finial
  const topW = evalPostW(L.postH);
  const capH = 0.068 * S;
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(topW + 0.085 * S, capH, topW + 0.085 * S, 0.016 * S, 2, 2.4, 0.86));
  const capMesh = markNamedPart(makeMesh('post_top_cap', capGeo, matIron));
  capMesh.position.set(0, L.postH + capH * 0.38, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const topSnowGeo = makeSmoothBlob(topW * 0.68, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.8, scaleX: 1.15, scaleY: 0.52, scaleZ: 1.15, seed: 31
  });
  const topSnow = markNamedPart(makeMesh('post_top_snow_cap', topSnowGeo, matSnow));
  topSnow.position.set(0, L.postH + capH * 0.92, 0);
  animGroup.add(topSnow);
  topSnowGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.024 * S, 0.04 * S],
    [0.042 * S, 0.095 * S],
    [0.022 * S, 0.15 * S],
    [0.008 * S, 0.21 * S],
    [0, 0.23 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postH + capH * 1.10, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 4. Multi-Tier Directional Arrow Signboards + Snow Pillows + Icicles + Waypoint Decals
  const waypoints = [
    { label: 'BASE CAMP', dist: '2.4 KM', dir: 1, yaw: -0.26, tiltZ: 0.035 },
    { label: 'GLACIER RIDGE', dist: '6.0 KM', dir: -1, yaw: 0.32, tiltZ: -0.04 },
    { label: 'ICE HARBOR', dist: '11 KM', dir: 1, yaw: 0.42, tiltZ: -0.025 },
    { label: 'NORTH POLE', dist: '840 KM', dir: -1, yaw: -0.38, tiltZ: 0.03 }
  ];

  const makeArrowPts = (len, h, dir) => {
    const halfH = h * 0.5;
    const tipX = dir * len * 0.56;
    const shoulderX = dir * len * 0.30;
    const tailX = -dir * len * 0.44;
    return dir > 0
      ? [[tailX, -halfH], [shoulderX, -halfH], [tipX, 0], [shoulderX, halfH], [tailX, halfH]]
      : [[tailX, halfH], [shoulderX, halfH], [tipX, 0], [shoulderX, -halfH], [tailX, -halfH]];
  };

  const boardTopY = L.postH - 0.54 * S;
  const boardSpanY = 0.285 * S;
  const icicleGeo = makeLatheProfile([
    [0, -0.11 * S],
    [0.006 * S, -0.055 * S],
    [0.016 * S, 0],
    [0, 0]
  ], 7);

  for (let i = 0; i < L.signCount; i++) {
    const wp = waypoints[i % waypoints.length];
    const by = boardTopY - i * boardSpanY;
    const pw = evalPostW(by);
    const bLen = L.boardLen * (1.0 - i * 0.04);

    const bGroup = makeGroup(`signboard_tier_${i + 1}`);
    bGroup.position.set(0, by, 0);
    bGroup.rotation.y = wp.yaw;
    animGroup.add(bGroup);

    // Iron clamp collar around post
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(pw + 0.030 * S, L.boardH * 0.56, pw + 0.030 * S, 0.008 * S, 1, 2.5));
    const clampMesh = makeMesh(`sign_clamp_${i + 1}`, clampGeo, matIron);
    bGroup.add(clampMesh);
    clampGeo.dispose();

    // Sculpted beveled arrow plank proud of front collar face
    const arrowGeo = makeBeveledExtrude(makeArrowPts(bLen, L.boardH, wp.dir), L.boardThick, 0.009 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const boardMesh = markNamedPart(makeMesh(`signboard_plank_${i + 1}`, arrowGeo, matBoard));
    const boardZ = pw * 0.5 + L.boardThick * 0.5 + 0.012 * S;
    boardMesh.position.set(wp.dir * 0.10 * S, 0, boardZ);
    boardMesh.rotation.z = wp.tiltZ;
    bGroup.add(boardMesh);
    arrowGeo.dispose();

    // Twin front brass bolts & iron backing strap on rear of board
    for (const dy of [-0.046 * S, 0.046 * S]) {
      const bBolt = makeMesh(`sign_bolt_${i + 1}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      bBolt.position.set(0, dy, boardZ + L.boardThick * 0.5 + 0.008 * S);
      bGroup.add(bBolt);
    }
    const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(bLen * 0.52, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const backStrap = makeMesh(`sign_back_strap_${i + 1}`, backStrapGeo, matIron);
    backStrap.position.set(wp.dir * 0.16 * S, 0, boardZ - L.boardThick * 0.5 - 0.004 * S);
    backStrap.rotation.z = wp.tiltZ;
    bGroup.add(backStrap);
    backStrapGeo.dispose();

    // Snow cushion perched on upper plank edge
    const bSnowGeo = makeSmoothBlob(0.052 * S, {
      wSeg: 10, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: (bLen * 0.34) / (0.052 * S), scaleY: 0.62, scaleZ: 0.72, seed: 50 + i * 9
    });
    const bSnow = makeMesh(`sign_snow_${i + 1}`, bSnowGeo, matSnow);
    bSnow.position.set(wp.dir * 0.04 * S, L.boardH * 0.50, boardZ);
    bSnow.rotation.z = wp.tiltZ;
    bGroup.add(bSnow);
    bSnowGeo.dispose();

    // Hanging translucent icicles under signboard
    for (const [icIdx, ix] of [[1, wp.dir * 0.24 * S], [2, wp.dir * 0.36 * S]]) {
      const ic = makeMesh(`sign_icicle_${i + 1}_${icIdx}`, icicleGeo, matGlass, false);
      ic.position.set(ix, -L.boardH * 0.46, boardZ);
      ic.scale.set(1, 0.75 + 0.35 * (icIdx % 2), 1);
      bGroup.add(ic);
    }

    // Crisp waypoint decal on front face (+z)
    const matSignDecal = makeCanvasDecal(`mat_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(wp.label, w * 0.5, h * 0.38, w - 36);
      ctx2d.fillStyle = '#F6D365';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText(wp.dist, w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.06 });
    mountSurfaceDecal(`sign_decal_${i + 1}`, boardMesh, matSignDecal, [bLen * 0.58, L.boardH * 0.72], {
      face: '+z',
      offsetUV: [-wp.dir * 0.04 * S, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: bGroup
    });
  }
  icicleGeo.dispose();

  // 5. Optional Cantilevered Iron Lantern Arm, Scroll Brace, Chain & Storm Lantern
  if (L.hasLantern) {
    const armCollarW = evalPostW(L.armY) + 0.032 * S;
    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armCollarW, 0.072 * S, armCollarW, 0.010 * S, 1, 2.5));
    const armCollar = makeMesh('lantern_arm_collar', armCollarGeo, matIron);
    armCollar.position.set(0, L.armY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armLen, 0.046 * S, 0.046 * S, 0.010 * S, 1, 2.5));
    const armMesh = markNamedPart(makeMesh('lantern_cross_arm', armGeo, matIron));
    armMesh.position.set(armCollarW * 0.5 + L.armLen * 0.5 - 0.025 * S, L.armY, 0);
    animGroup.add(armMesh);
    armGeo.dispose();

    const armTipGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
    const armTip = makeMesh('lantern_arm_finial', armTipGeo, matBrass);
    armTip.position.set(armCollarW * 0.5 + L.armLen - 0.015 * S, L.armY, 0);
    animGroup.add(armTip);
    armTipGeo.dispose();

    // Curved wrought-iron support brace embedded into post and cross-arm
    const braceGeo = makeTaperedTube([
      [armCollarW * 0.35, L.armY - 0.30 * S, 0],
      [armCollarW * 0.5 + L.armLen * 0.24, L.armY - 0.16 * S, 0],
      [armCollarW * 0.5 + L.armLen * 0.56, L.armY - 0.01 * S, 0]
    ], 0.016 * S, 14, 8);
    const braceMesh = markNamedPart(makeMesh('lantern_scroll_brace', braceGeo, matIron));
    animGroup.add(braceMesh);
    braceGeo.dispose();

    // Chain hanger rings + solid suspension link bridging arm to lantern bail
    const ringGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 6, 12);
    const topRing = makeMesh('lantern_hanger_ring_top', ringGeo, matIron);
    topRing.position.set(L.lanternX, L.armY - 0.034 * S, 0);
    animGroup.add(topRing);

    const botRing = makeMesh('lantern_hanger_ring_bot', ringGeo, matIron);
    botRing.position.set(L.lanternX, L.lanternTopY + 0.026 * S, 0);
    botRing.rotation.y = Math.PI * 0.5;
    animGroup.add(botRing);
    ringGeo.dispose();

    makeStrutBetween('lantern_chain_link', [L.lanternX, L.armY - 0.025 * S, 0], [L.lanternX, L.lanternTopY + 0.015 * S, 0], 0.010 * S, matIron, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });

    // Storm lantern assembly
    const lanGroup = makeGroup('storm_lantern_assembly');
    lanGroup.position.set(L.lanternX, L.lanternTopY, 0);
    animGroup.add(lanGroup);

    const lanHoodGeo = makeLatheProfile([
      [0, 0.03 * S],
      [0.032 * S, 0.015 * S],
      [0.056 * S, -0.025 * S],
      [L.rLantern * 1.32, -0.095 * S],
      [L.rLantern * 1.18, -0.115 * S],
      [0, -0.115 * S]
    ], 8);
    const lanHood = markNamedPart(makeMesh('lantern_roof_hood', lanHoodGeo, matIron));
    lanGroup.add(lanHood);
    lanHoodGeo.dispose();

    const lanBaseY = -0.115 * S - L.lanternBodyH;
    const lanBaseGeo = makeLatheProfile([
      [0, lanBaseY - 0.065 * S],
      [L.rLantern * 0.45, lanBaseY - 0.055 * S],
      [L.rLantern * 1.10, lanBaseY - 0.018 * S],
      [L.rLantern * 1.16, lanBaseY + 0.015 * S],
      [0, lanBaseY + 0.015 * S]
    ], 8);
    const lanBase = markNamedPart(makeMesh('lantern_base_cup', lanBaseGeo, matIron));
    lanGroup.add(lanBase);
    lanBaseGeo.dispose();

    // 4 protective iron cage struts
    for (let k = 0; k < 4; k++) {
      const a = (k + 0.5) * Math.PI * 0.5;
      const cx = Math.cos(a) * L.rLantern * 1.02;
      const cz = Math.sin(a) * L.rLantern * 1.02;
      makeStrutBetween(`lantern_cage_bar_${k + 1}`, [cx, -0.105 * S, cz], [cx * 0.92, lanBaseY + 0.005 * S, cz * 0.92], 0.010 * S, matBrass, {
        embed: 0.014 * S, radialSeg: 6, parent: lanGroup
      });
    }

    // Closed frosted glass housing + inner glowing core
    const lanGlassGeo = makeLatheProfile([
      [0, lanBaseY + 0.012 * S],
      [L.rLantern * 0.84, lanBaseY + 0.012 * S],
      [L.rLantern * 0.92, -0.112 * S],
      [0, -0.112 * S]
    ], 8);
    const lanGlass = markNamedPart(makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false));
    lanGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0)));
    const coreMesh = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, -0.115 * S - L.lanternBodyH * 0.52, 0);
    coreMesh.scale.set(0.85, 1.35, 0.85);
    lanGroup.add(coreMesh);
    coreGeo.dispose();
  }
  rivetGeo.dispose();

  // 6. Standard Interactive Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.postH + capH * 1.10 + 0.23 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.hasLantern ? L.lanternX : L.postW * 0.5 + 0.06 * S, L.armY - 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-0.28 * S, L.plinthH * 0.65, 0.26 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_arctic_signpost',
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