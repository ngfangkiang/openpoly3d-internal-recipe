// Asset: wooden_direction_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy artisan trail crossroads signpost with beveled wooden arrow boards, stone plinth,
// forged iron brackets, painted trail decals, and optional swaying brass lantern.

export const meta = {
  id: 'wooden_direction_sign',
  name: 'Wooden Direction Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['signpost', 'direction', 'wood', 'trail', 'crossroads', 'lantern', 'outdoor', 'village'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the wooden post finial for perched birds, snow caps, or quest signifiers',
    slot_1: 'Hanging hook under the cantilevered iron arm for lanterns or trail charms',
    front_entry: 'Ground-level trailhead spot in front of the stone plinth for packs or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forest_oak',
      options: ['forest_oak', 'alpine_pine', 'weathered_harbor']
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
      max: 3.40,
      step: 0.10
    },
    signCount: {
      type: 'integer',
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
      label: 'Village Crossroads Sign',
      values: { colorway: 'forest_oak', accentColor: '', postHeight: 2.65, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trailhead Marker',
      values: { colorway: 'alpine_pine', accentColor: '', postHeight: 2.20, signCount: 2, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Harbor Guidepost',
      values: { colorway: 'weathered_harbor', accentColor: '', postHeight: 3.40, signCount: 4, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Crossroads',
      values: { colorway: 'forest_oak', accentColor: '#FF9E2C', postHeight: 2.80, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Four-Way Alpine Post',
      values: { colorway: 'alpine_pine', accentColor: '#00E5FF', postHeight: 2.50, signCount: 4, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'trail_wooden_fence',
    'camping_brass_lantern',
    'stone_milestone_marker',
    'village_notice_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forest_oak', 'alpine_pine', 'weathered_harbor'], 'forest_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.40, 2.65);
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
    forest_oak: {
      postWood: '#8B5A32',
      boardWood: '#A87444',
      stone: '#7E8690',
      iron: '#3A414A',
      brass: '#D4A24C',
      moss: '#4F8F45',
      glow: '#FF9E2C',
      ink: '#362111',
      stripe: '#C94B3B'
    },
    alpine_pine: {
      postWood: '#734B2D',
      boardWood: '#B98A54',
      stone: '#8B949E',
      iron: '#323A44',
      brass: '#D9AE5B',
      moss: '#3B7A4A',
      glow: '#FFB347',
      ink: '#2A1D12',
      stripe: '#2F6FD6'
    },
    weathered_harbor: {
      postWood: '#6B625A',
      boardWood: '#8F8274',
      stone: '#6B747E',
      iron: '#2F363E',
      brass: '#C69749',
      moss: '#4D7D57',
      glow: '#00E5FF',
      ink: '#23272D',
      stripe: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forest_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.22 * S;
  const rPlinth = 0.34 * S;
  const postW = 0.165 * S;
  const postH = postHeight * S;
  const postTopY = plinthH + postH;
  const finialH = 0.17 * S;
  const finialTopY = postTopY + finialH;
  const boardW = 0.78 * S;
  const boardH = 0.195 * S;
  const boardD = 0.044 * S;
  const armY = postTopY - 0.12 * S;
  const armLen = 0.48 * S;
  const armYawRad = -0.35;
  const lanternX = Math.cos(armYawRad) * armLen;
  const lanternZ = -Math.sin(armYawRad) * armLen;
  const lanternHookY = armY - 0.025 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, plinthH, rPlinth, postW, postH, postTopY, finialH, finialTopY,
    boardW, boardH, boardD, armY, armLen, armYawRad,
    lanternX, lanternZ, lanternHookY, smoothVal
  });

  const matPostWood = makeMat('mat_sign_post_wood', 'wood_natural', {
    color: pal.postWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBoardWood = makeMat('mat_sign_board_wood', 'wood_natural', {
    color: pal.boardWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.89, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_sign_moss', 'secondary_trim', {
    color: pal.moss, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forest_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_post_wood) matByName.mat_sign_post_wood.color.set(p.postWood);
    if (matByName.mat_sign_board_wood) matByName.mat_sign_board_wood.color.set(p.boardWood);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_moss) matByName.mat_sign_moss.color.set(p.moss);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.85);
    }
  });

  // 1. Primary Base: Faceted stone plinth + surrounding cobbles + moss tufts + forged iron base collar
  const plinthProfile = [
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.45],
    [L.rPlinth * 0.82, L.plinthH * 0.88],
    [L.rPlinth * 0.72, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, 8)));
  const plinthMesh = markNamedPart(makeMesh('sign_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleConfigs = [
    [1, 0.27 * S, 0.14 * S, 0.11 * S, 0.075 * S, 11],
    [2, -0.25 * S, 0.16 * S, 0.10 * S, 0.068 * S, 23],
    [3, -0.21 * S, -0.22 * S, 0.12 * S, 0.080 * S, 37],
    [4, 0.24 * S, -0.20 * S, 0.095 * S, 0.064 * S, 51]
  ];
  for (const [ci, cx, cz, rCob, hCob, cSeed] of cobbleConfigs) {
    const cobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rCob, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.15, scaleY: hCob / rCob, scaleZ: 0.92, seed: cSeed
    })));
    const cob = makeMesh(`sign_base_cobble_${ci}`, cobGeo, matStone);
    cob.position.set(cx, hCob * 0.72, cz);
    cob.rotation.y = ci * 1.1;
    animGroup.add(cob);
    cobGeo.dispose();
  }

  for (const [ti, tx, tz, tRot] of [[1, 0.30 * S, -0.05 * S, 0.4], [2, -0.29 * S, 0.03 * S, 2.2]]) {
    const tuft = makeGroundFoliageClump(`sign_base_grass_${ti}`, matMoss, {
      blades: 5, width: 0.036 * S, height: 0.12 * S, tiltDeg: 24
    });
    tuft.position.set(tx, 0.01 * S, tz);
    tuft.rotation.y = tRot;
    animGroup.add(tuft);
  }

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.postW + 0.048 * S, 0.11 * S, L.postW + 0.048 * S, 0.014 * S, { segments: 2, smoothness: 2.5, taper: 0.94 }
  ));
  const baseCollar = markNamedPart(makeMesh('sign_base_collar', baseCollarGeo, matIron));
  baseCollar.position.set(0, L.plinthH + 0.045 * S, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const [ri, rx, rz] of [
    [1, 0, L.postW * 0.5 + 0.025 * S],
    [2, 0, -(L.postW * 0.5 + 0.025 * S)],
    [3, L.postW * 0.5 + 0.025 * S, 0],
    [4, -(L.postW * 0.5 + 0.025 * S), 0]
  ]) {
    const bolt = makeMesh(`sign_base_bolt_${ri}`, rivetGeo, matBrass);
    bolt.position.set(rx, L.plinthH + 0.048 * S, rz);
    animGroup.add(bolt);
  }

  // 2. Main Chamfered Timber Post + Carved Finial Cap
  const postEmbed = 0.06 * S;
  const postTotalH = L.postH + postEmbed;
  const postGeo = makeRoundedBox(
    L.postW, postTotalH, L.postW, 0.020 * S,
    { segments: 2, smoothness: L.smoothVal, taper: 0.88 }
  );
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matPostWood));
  postMesh.position.set(0, L.plinthH - postEmbed + postTotalH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const capProfile = [
    [0, 0],
    [L.postW * 0.72, 0],
    [L.postW * 0.76, 0.025 * S],
    [L.postW * 0.58, 0.068 * S],
    [L.postW * 0.34, 0.115 * S],
    [L.postW * 0.18, 0.135 * S],
    [0, 0.145 * S]
  ];
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capProfile, 8));
  const capMesh = markNamedPart(makeMesh('sign_post_cap', capGeo, matPostWood));
  capMesh.position.set(0, L.postTopY - 0.015 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const finialRingGeo = makeLatheProfile([
    [0, 0],
    [L.postW * 0.68, 0],
    [L.postW * 0.70, 0.024 * S],
    [L.postW * 0.66, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const finialRing = makeMesh('sign_cap_brass_ring', finialRingGeo, matBrass);
  finialRing.position.set(0, L.postTopY - 0.018 * S, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  const finialKnobGeo = new THREE.SphereGeometry(0.036 * S, 12, 10);
  const finialKnob = markNamedPart(makeMesh('sign_finial_knob', finialKnobGeo, matBrass));
  finialKnob.position.set(0, L.finialTopY - 0.034 * S, 0);
  animGroup.add(finialKnob);
  finialKnobGeo.dispose();

  // 3. Directional Arrow Signboards (2-4 tiers, guaranteed below lantern clearance)
  const boardDefs = [
    { label: 'VILLAGE', dist: '2 KM', dir: 1, yawDeg: 10, backTag: 'WEST' },
    { label: 'HARBOR', dist: '5 KM', dir: -1, yawDeg: -22, backTag: 'EAST' },
    { label: 'FOREST', dist: '1 KM', dir: 1, yawDeg: -148, backTag: 'NORTH' },
    { label: 'SUMMIT', dist: '4 KM', dir: -1, yawDeg: 152, backTag: 'SOUTH' }
  ];

  const topBoardY = L.postTopY - 0.64 * S;
  const tierSpacing = 0.265 * S;

  for (let i = 0; i < signCount; i++) {
    const def = boardDefs[i];
    const tierY = topBoardY - i * tierSpacing;
    const yawRad = (def.yawDeg * Math.PI) / 180;
    const microTiltZ = (rand() - 0.5) * 0.075;
    const boardGroup = makeGroup(`sign_board_group_${i + 1}`);
    boardGroup.position.set(0, tierY, 0);
    boardGroup.rotation.y = yawRad;
    animGroup.add(boardGroup);

    // Iron collar around post at this tier
    const postScaleAtY = 1.0 - 0.12 * ((tierY - L.plinthH) / Math.max(0.1, L.postH));
    const localPostW = L.postW * postScaleAtY;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      localPostW + 0.034 * S, 0.058 * S, localPostW + 0.034 * S, 0.009 * S, { segments: 1, smoothness: 2.6 }
    ));
    const strap = makeMesh(`sign_collar_${i + 1}`, strapGeo, matIron);
    boardGroup.add(strap);
    strapGeo.dispose();

    // Sculpted pointed arrow plank (dir = +1 points +X, dir = -1 points -X)
    const d = def.dir;
    const tailX = -d * (L.boardW * 0.28);
    const shoulderX = d * (L.boardW * 0.44);
    const tipX = d * (L.boardW * 0.66);
    const halfH = L.boardH * 0.5;
    const arrowPts = d > 0
      ? [
          [tailX, -halfH],
          [shoulderX, -halfH * 0.94],
          [tipX, 0],
          [shoulderX, halfH * 0.94],
          [tailX, halfH],
          [tailX + 0.025 * S, 0]
        ]
      : [
          [tipX, 0],
          [shoulderX, -halfH * 0.94],
          [tailX, -halfH],
          [tailX - 0.025 * S, 0],
          [tailX, halfH],
          [shoulderX, halfH * 0.94]
        ];

    const plankGeo = makeBeveledExtrude(arrowPts, L.boardD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    const plankHost = makeGroup(`sign_plank_tilt_${i + 1}`);
    plankHost.position.set(0, 0, localPostW * 0.5 + L.boardD * 0.5 - 0.004 * S);
    plankHost.rotation.z = microTiltZ;
    boardGroup.add(plankHost);

    const plankMesh = markNamedPart(makeMesh(`sign_arrow_board_${i + 1}`, plankGeo, matBoardWood));
    plankHost.add(plankMesh);
    plankGeo.dispose();

    // Twin brass mounting rivets on the front of the plank where it bolts to the post
    for (const [bi, by] of [[1, 0.044 * S], [2, -0.044 * S]]) {
      const bolt = makeMesh(`sign_board_${i + 1}_bolt_${bi}`, rivetGeo, matBrass);
      bolt.position.set(0, by, L.boardD * 0.5 + 0.006 * S);
      plankHost.add(bolt);
    }

    // Iron reinforcement bracket strip on the back of the plank for back_34 richness
    const backBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.boardW * 0.34, 0.036 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }
    ));
    const backBrace = makeMesh(`sign_board_${i + 1}_back_brace`, backBraceGeo, matIron);
    backBrace.position.set(d * 0.14 * S, 0, -(L.boardD * 0.5 + 0.003 * S));
    plankHost.add(backBrace);
    backBraceGeo.dispose();

    // Painted front canvas decal (destination name + distance + arrow accent)
    const frontDecalMat = makeCanvasDecal(`mat_sign_front_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.fillRect(14, 14, 14, h - 28);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(def.label, w * 0.52, h * 0.42, w - 76);
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillStyle = pal.stripe;
      ctx2d.fillText(def.dist, w * 0.52, h * 0.76, w - 90);
    }, { width: 256, height: 128, roughness: 0.64, metalness: 0.02 });

    mountSurfaceDecal(`sign_board_${i + 1}_front_text`, plankMesh, frontDecalMat, [L.boardW * 0.48, L.boardH * 0.66], {
      face: '+z',
      offsetUV: [d * 0.05 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: plankHost
    });

    // Painted back trail compass decal for 360-degree polish
    const backDecalMat = makeCanvasDecal(`mat_sign_back_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(def.backTag, w * 0.5, h * 0.5, w - 56);
    }, { width: 192, height: 96, roughness: 0.66, metalness: 0.02 });

    mountSurfaceDecal(`sign_board_${i + 1}_back_stamp`, plankMesh, backDecalMat, [L.boardW * 0.30, L.boardH * 0.54], {
      face: '-z',
      offsetUV: [-d * 0.06 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: plankHost
    });
  }

  // 4. Optional Cantilevered Forged Iron Arm & Swaying Brass Trail Lantern
  if (hasLantern) {
    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.postW * 0.90 + 0.036 * S, 0.072 * S, L.postW * 0.90 + 0.036 * S, 0.010 * S, { segments: 1, smoothness: 2.6 }
    ));
    const armCollar = markNamedPart(makeMesh('sign_lantern_collar', armCollarGeo, matIron));
    armCollar.position.set(0, L.armY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const armPts = [
      [0, L.armY, 0],
      [L.lanternX * 0.45, L.armY + 0.035 * S, L.lanternZ * 0.45],
      [L.lanternX * 0.88, L.armY + 0.022 * S, L.lanternZ * 0.88],
      [L.lanternX, L.lanternHookY, L.lanternZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.017 * S, 0.015 * S, 0.013 * S], 12, 8);
    const armMesh = markNamedPart(makeMesh('sign_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollBracePts = [
      [0, L.armY - 0.24 * S, 0],
      [L.lanternX * 0.32, L.armY - 0.14 * S, L.lanternZ * 0.32],
      [L.lanternX * 0.62, L.armY + 0.025 * S, L.lanternZ * 0.62]
    ];
    const braceGeo = makeTaperedTube(scrollBracePts, [0.014 * S, 0.012 * S, 0.011 * S], 10, 8);
    const braceMesh = makeMesh('sign_lantern_brace', braceGeo, matIron);
    animGroup.add(braceMesh);
    braceGeo.dispose();

    const hookRing = makeMesh('sign_lantern_hook_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matBrass);
    hookRing.position.set(L.lanternX, L.lanternHookY - 0.014 * S, L.lanternZ);
    hookRing.rotation.y = L.armYawRad;
    animGroup.add(hookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY - 0.022 * S, L.lanternZ], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.65 }
    }));

    const chainLen = 0.068 * S;
    makeStrutBetween('lantern_chain_link', [0, 0.008 * S, 0], [0, -chainLen, 0], 0.007 * S, matIron, {
      embed: 0.008 * S, parent: lanternPivot
    });

    const hoodTopY = -chainLen;
    const hoodH = 0.095 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.095 * S, hoodH * 0.25],
      [0.056 * S, hoodH * 0.68],
      [0.026 * S, hoodH * 0.92],
      [0, hoodH]
    ], 8));
    const hoodMesh = markNamedPart(makeMesh('lantern_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, hoodTopY - hoodH, 0);
    lanternPivot.add(hoodMesh);
    hoodGeo.dispose();

    const glassH = 0.165 * S;
    const glassTopY = hoodTopY - hoodH + 0.008 * S;
    const glassBotY = glassTopY - glassH;
    const rGlassTop = 0.072 * S;
    const rGlassBot = 0.058 * S;

    const glassGeo = makeLatheProfile([
      [0, 0],
      [rGlassBot, 0],
      [rGlassTop, glassH],
      [0, glassH]
    ], 6);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_body', glassGeo, matGlass, false));
    glassMesh.position.set(0, glassBotY, 0);
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(0.036 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 19
    });
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    coreMesh.position.set(0, glassBotY + glassH * 0.48, 0);
    lanternPivot.add(coreMesh);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cosA * (rGlassTop + 0.008 * S), glassTopY + 0.006 * S, sinA * (rGlassTop + 0.008 * S)],
        [cosA * (rGlassBot + 0.008 * S), glassBotY - 0.006 * S, sinA * (rGlassBot + 0.008 * S)],
        0.0065 * S, matIron, { embed: 0.008 * S, parent: lanternPivot }
      );
    }

    const basePanH = 0.052 * S;
    const basePanGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.008 * S],
      [0.068 * S, basePanH * 0.55],
      [0.078 * S, basePanH],
      [0, basePanH]
    ], 8));
    const basePan = makeMesh('lantern_base_pan', basePanGeo, matIron);
    basePan.position.set(0, glassBotY - basePanH + 0.008 * S, 0);
    lanternPivot.add(basePan);
    basePanGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternHookY - 0.022 * S, L.lanternZ], [0, L.armYawRad, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postMesh, capMesh], {
    name: 'col_sign_post',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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