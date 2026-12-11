// Asset: isometric_sign_prop | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Isometric stylized town wayfinding signpost with stepped stone plinth, pitched roof cap,
// multi-directional beveled arrow boards with dual-sided decals, and cantilevered swinging lantern.

export const meta = {
  id: 'isometric_sign_prop',
  name: 'Isometric Sign Prop',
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
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['isometric', 'sign', 'signpost', 'wayfinding', 'village', 'lantern', 'prop', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown finial perch for birds, quest markers, or snow caps',
    slot_1: 'Front stone plinth step for flower pots, parcels, or lanterns',
    slot_2: 'Lantern core or crown emitter anchor for firefly or glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_village',
      options: ['cozy_village', 'royal_crossroads', 'cyber_wayfinder']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.10,
      max: 3.00,
      step: 0.10
    },
    signCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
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
      label: 'Cozy Village Signpost',
      values: { colorway: 'cozy_village', accentColor: '', postHeight: 2.50, signCount: 2, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Marker',
      values: { colorway: 'cozy_village', accentColor: '', postHeight: 2.10, signCount: 1, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crossroads Post',
      values: { colorway: 'royal_crossroads', accentColor: '', postHeight: 3.00, signCount: 3, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Wayfinder',
      values: { colorway: 'cyber_wayfinder', accentColor: '#00E5FF', postHeight: 2.60, signCount: 2, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple Directional Post',
      values: { colorway: 'royal_crossroads', accentColor: '#FF9E2C', postHeight: 2.40, signCount: 3, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_notice_board',
    'stone_milepost_lantern',
    'hanging_tavern_sign',
    'cobblestone_planter_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_village', 'royal_crossroads', 'cyber_wayfinder'], 'cozy_village');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.00, 2.50);
  const signCount = clampInt(options.signCount, 1, 3, 2);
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
    cozy_village: {
      wood: '#8E5E36',
      plank: '#C5925B',
      roof: '#B84A39',
      stone: '#808894',
      iron: '#3A414A',
      brass: '#D4A24C',
      moss: '#4E9A46',
      glow: '#FF9E2C',
      ink: '#3A2312',
      decalBg: '#D8AD78'
    },
    royal_crossroads: {
      wood: '#5E3D28',
      plank: '#E5CFA8',
      roof: '#2F5DA8',
      stone: '#919AA6',
      iron: '#333A45',
      brass: '#E5B84E',
      moss: '#3B8C5A',
      glow: '#FFB833',
      ink: '#261C14',
      decalBg: '#EFE0BE'
    },
    cyber_wayfinder: {
      wood: '#3A4252',
      plank: '#4B566B',
      roof: '#273040',
      stone: '#586272',
      iron: '#252B36',
      brass: '#89A4C7',
      moss: '#2E7D6B',
      glow: '#00E5FF',
      ink: '#E6F7FF',
      decalBg: '#232B3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_village;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const plinthW = 0.56 * S;
  const plinthH = 0.16 * S;
  const plinthD = 0.56 * S;
  const collarStoneW = 0.42 * S;
  const collarStoneH = 0.10 * S;
  const plinthTopY = plinthH + collarStoneH - 0.02 * S;
  const postW = 0.175 * S;
  const postD = 0.175 * S;
  const roofPitchH = 0.22 * S;
  const roofW = 0.46 * S;
  const roofD = 0.46 * S;
  const finialH = 0.12 * S;
  const postTopY = postHeight * S - roofPitchH - finialH * 0.5;
  const postEmbed = 0.04 * S;
  const postBodyH = postTopY - (plinthTopY - postEmbed);
  const armY = postTopY - 0.14 * S;
  const armReach = 0.56 * S;
  const plankH = 0.21 * S;
  const plankD = 0.042 * S;
  const totalTopY = postTopY + roofPitchH + finialH;

  const L = strictLayout({
    S, smooth, plinthW, plinthH, plinthD, collarStoneW, collarStoneH, plinthTopY,
    postW, postD, roofPitchH, roofW, roofD, finialH, postTopY, postEmbed, postBodyH,
    armY, armReach, plankH, plankD, totalTopY
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matPlank = makeMat('mat_sign_plank', 'primary_surface', {
    color: pal.plank, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matRoof = makeMat('mat_sign_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.78, metalness: 0.04, microKind: 'roof_tiles'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_sign_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_village;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_plank) matByName.mat_sign_plank.color.set(p.plank);
    if (matByName.mat_sign_roof) matByName.mat_sign_roof.color.set(p.roof);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_moss) matByName.mat_sign_moss.color.set(p.moss);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.45);
    }
  });

  const plinthGroup = makeGroup('sign_plinth_group');
  animGroup.add(plinthGroup);

  const baseStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92
  }));
  const baseStoneMesh = markNamedPart(makeMesh('sign_plinth_base', baseStoneGeo, matStone));
  baseStoneMesh.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(baseStoneMesh);
  baseStoneGeo.dispose();

  const upperStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarStoneW, L.collarStoneH, L.collarStoneW, 0.020 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  }));
  const upperStoneMesh = markNamedPart(makeMesh('sign_plinth_collar', upperStoneGeo, matStone));
  upperStoneMesh.position.set(0, L.plinthTopY - L.collarStoneH * 0.5, 0);
  plinthGroup.add(upperStoneMesh);
  upperStoneGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.068 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 11
  })));
  const pebbleCoords = [
    [-0.24, 0.036, 0.23, 0.95],
    [0.25, 0.032, -0.22, 0.85],
    [-0.23, 0.030, -0.24, 0.78],
    [0.26, 0.038, 0.21, 1.05]
  ];
  for (const [idx, [px, py, pz, ps]] of pebbleCoords.entries()) {
    const pebble = makeMesh(`sign_base_stone_${idx + 1}`, pebbleGeo, matStone);
    pebble.position.set(px * S, py * S, pz * S);
    pebble.scale.setScalar(ps);
    pebble.rotation.set((rand() - 0.5) * 0.08, idx * 1.45, (rand() - 0.5) * 0.08);
    plinthGroup.add(pebble);
  }
  pebbleGeo.dispose();

  const mossGeo = makeSmoothBlob(0.055 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.2, scaleX: 1.4, scaleY: 0.45, scaleZ: 1.1, seed: 23
  });
  for (const [mi, [mx, my, mz]] of [[1, [-0.19, L.plinthH - 0.006 * S, 0.18]], [2, [0.18, L.plinthH - 0.008 * S, -0.17]]]) {
    const moss = makeMesh(`sign_base_moss_${mi}`, mossGeo, matMoss);
    moss.position.set(mx * S, my, mz * S);
    moss.rotation.y = mi * 1.8;
    plinthGroup.add(moss);
  }
  mossGeo.dispose();

  const postGroup = makeGroup('sign_post_group');
  animGroup.add(postGroup);

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postBodyH, L.postD, 0.022 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.88
  }));
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matWood));
  postMesh.position.set(0, L.plinthTopY - L.postEmbed + L.postBodyH * 0.5, 0);
  postGroup.add(postMesh);
  postGeo.dispose();

  const ironCollarH = 0.11 * S;
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044 * S, ironCollarH, L.postD + 0.044 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5, taper: 0.94
  }));
  const ironCollar = markNamedPart(makeMesh('sign_iron_base_collar', ironCollarGeo, matIron));
  ironCollar.position.set(0, L.plinthTopY + ironCollarH * 0.5 - 0.014 * S, 0);
  postGroup.add(ironCollar);
  ironCollarGeo.dispose();

  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ri, [rx, rz]] of [[1, [0, 1]], [2, [0, -1]], [3, [1, 0]], [4, [-1, 0]]]) {
    const rivet = makeMesh(`sign_collar_rivet_${ri}`, rivetGeo, matBrass);
    rivet.position.set(rx * (L.postW * 0.5 + 0.022 * S), L.plinthTopY + ironCollarH * 0.5 - 0.012 * S, rz * (L.postD * 0.5 + 0.022 * S));
    postGroup.add(rivet);
  }

  const capTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.055 * S, 0.052 * S, L.postD + 0.055 * S, 0.010 * S, {
    segments: 2, smoothness: 2.4
  }));
  const capTrim = markNamedPart(makeMesh('sign_crown_collar', capTrimGeo, matBrass));
  capTrim.position.set(0, L.postTopY - 0.018 * S, 0);
  postGroup.add(capTrim);
  capTrimGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.042 * S, 0.032 * S, { ridgeAxis: 'x' }));
  const roofMesh = markNamedPart(makeMesh('sign_roof_cap', roofGeo, matRoof));
  roofMesh.position.set(0, L.postTopY - 0.012 * S, 0);
  postGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.036 * S, 0.044 * S, 0.052 * S, 0.012 * S, {
    segments: 2, smoothness: 2.4
  }));
  const ridgeMesh = markNamedPart(makeMesh('sign_roof_ridge', ridgeGeo, matWood));
  ridgeMesh.position.set(0, L.postTopY + L.roofPitchH - 0.008 * S, 0);
  postGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const rFinial = 0.034 * S;
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rFinial * 1.15, 0.008 * S],
    [rFinial * 0.65, 0.036 * S],
    [rFinial * 0.95, 0.068 * S],
    [rFinial * 0.35, 0.105 * S],
    [0, L.finialH]
  ], lodSeg(12, 8)));
  const finialMesh = markNamedPart(makeMesh('sign_roof_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.postTopY + L.roofPitchH + 0.004 * S, 0);
  postGroup.add(finialMesh);
  finialGeo.dispose();

  const SIGN_SPECS = [
    { dir: 1, yOffset: -0.34, yaw: 0.10, title: 'MARKET', sub: '120M', len: 0.78, hScale: 1.00 },
    { dir: -1, yOffset: -0.72, yaw: -0.16, title: 'HARBOR', sub: '350M', len: 0.74, hScale: 0.95 },
    { dir: 1, yOffset: -1.04, yaw: 0.22, title: 'GUILD', sub: '80M', len: 0.70, hScale: 0.90 }
  ];

  const signGroup = makeGroup('sign_boards_group');
  animGroup.add(signGroup);

  for (let i = 0; i < signCount; i++) {
    const spec = SIGN_SPECS[i];
    const bY = L.postTopY + spec.yOffset * S;
    const bH = L.plankH * spec.hScale;
    const halfH = bH * 0.5;
    const tailLen = 0.22 * S;
    const shaftLen = (spec.len - 0.38) * S;
    const tipLen = (spec.len - 0.22) * S;
    const d = spec.dir;

    const pts2D = d > 0
      ? [
          [-tailLen, -halfH],
          [shaftLen, -halfH],
          [tipLen, 0],
          [shaftLen, halfH],
          [-tailLen, halfH]
        ]
      : [
          [tailLen, -halfH],
          [tailLen, halfH],
          [-shaftLen, halfH],
          [-tipLen, 0],
          [-shaftLen, -halfH]
        ];

    const boardHolder = makeGroup(`sign_board_${i + 1}_holder`);
    boardHolder.position.set(0, bY, 0);
    boardHolder.rotation.set(0, spec.yaw, (rand() - 0.5) * 0.045);
    signGroup.add(boardHolder);

    const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts2D, L.plankD, 0.008 * S, {
      axis: 'z',
      cornerRadius: 0.012 * S,
      cornerSegments: 2,
      bevelDepth: 0.007 * S,
      bevelSegments: 2
    }));
    const plankMesh = markNamedPart(makeMesh(`sign_plank_${i + 1}`, plankGeo, matPlank));
    plankMesh.position.set(0, 0, L.postD * 0.5 + L.plankD * 0.5 - 0.014 * S);
    boardHolder.add(plankMesh);
    plankGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, bH * 0.62, L.postD + 0.032 * S, 0.008 * S, {
      segments: 1, smoothness: 2.5
    }));
    const strapMesh = makeMesh(`sign_strap_${i + 1}`, strapGeo, matIron);
    strapMesh.position.set(0, 0, 0);
    boardHolder.add(strapMesh);
    strapGeo.dispose();

    for (const [bi, byOff] of [[1, halfH * 0.45], [2, -halfH * 0.45]]) {
      const bolt = makeMesh(`sign_plank_${i + 1}_rivet_${bi}`, rivetGeo, matBrass);
      bolt.position.set(-d * 0.04 * S, byOff, L.postD * 0.5 + L.plankD + 0.001 * S);
      boardHolder.add(bolt);
    }

    const decalMat = makeCanvasDecal(`mat_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = pal.ink;
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(spec.title, w * 0.5, h * 0.39, w - 44);

      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(spec.sub, w * 0.5, h * 0.74, w - 56);
    }, {
      width: 256,
      height: 128,
      roughness: 0.62,
      metalness: 0.04,
      dayEmissive: colorway === 'cyber_wayfinder' ? glowHex : '#000000',
      dayEmissiveIntensity: colorway === 'cyber_wayfinder' ? 0.14 : 0.0,
      nightEmissive: colorway === 'cyber_wayfinder' ? glowHex : '#000000',
      nightEmissiveIntensity: colorway === 'cyber_wayfinder' ? 0.55 : 0.0,
      nightUseAccent: colorway === 'cyber_wayfinder'
    });

    const decalW = (spec.len - 0.30) * S;
    const decalH = bH * 0.68;
    mountSurfaceDecal(`sign_decal_front_${i + 1}`, plankMesh, decalMat, [decalW, decalH], {
      face: '+z',
      offsetUV: [-d * 0.075 * S, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: boardHolder
    });
    mountSurfaceDecal(`sign_decal_back_${i + 1}`, plankMesh, decalMat, [decalW, decalH], {
      face: '-z',
      offsetUV: [d * 0.075 * S, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: boardHolder
    });
  }
  rivetGeo.dispose();

  let lanternAnchorNode = animGroup;
  let lanternSocketPos = [0, L.postTopY + L.roofPitchH, 0];

  if (hasLantern) {
    const armGroup = makeGroup('sign_lantern_arm_group');
    animGroup.add(armGroup);

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.24 * S, 0.11 * S, 0.008 * S, {
      segments: 1, smoothness: 2.5
    }));
    const mountPlate = markNamedPart(makeMesh('sign_arm_mount_plate', mountPlateGeo, matIron));
    mountPlate.position.set(-L.postW * 0.5 + 0.004 * S, L.armY - 0.04 * S, 0);
    armGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const armTubeGeo = makeTaperedTube([
      [-L.postW * 0.42, L.armY, 0],
      [-L.armReach * 0.45, L.armY + 0.035 * S, 0],
      [-L.armReach * 0.88, L.armY + 0.012 * S, 0],
      [-L.armReach, L.armY - 0.045 * S, 0]
    ], [0.022 * S, 0.020 * S, 0.017 * S, 0.014 * S], lodSeg(14, 8), 8, {
      profile: 'round',
      capEnds: true
    });
    const armMesh = markNamedPart(makeMesh('sign_lantern_arm', armTubeGeo, matIron));
    armGroup.add(armMesh);
    armTubeGeo.dispose();

    makeStrutBetween(
      'sign_arm_scroll_brace',
      [-L.postW * 0.45, L.armY - 0.14 * S, 0],
      [-L.armReach * 0.58, L.armY + 0.015 * S, 0],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: armGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', armGroup, [-L.armReach, L.armY - 0.048 * S, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-22, 22], z: [-22, 22] },
      idleMotion: { swayAmpDeg: 4.2, swayHz: 0.52 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_hang_offset', { rot: [0, 0, 0] });
    lanternAnchorNode = lanternOffset;
    lanternSocketPos = [0, -0.22 * S, 0];

    const rChain = 0.018 * S;
    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(rChain, 0.0055 * S, 6, 12), matBrass);
    hookRing.position.set(0, -0.012 * S, 0);
    lanternOffset.add(hookRing);

    makeStrutBetween('lantern_chain_link', [0, -0.018 * S, 0], [0, -0.068 * S, 0], 0.007 * S, matIron, {
      embed: 0.010 * S, radialSeg: 6, parent: lanternOffset
    });

    const rLantern = 0.095 * S;
    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.065 * S],
      [rLantern * 0.42, 0.050 * S],
      [rLantern * 1.18, 0.005 * S],
      [rLantern * 1.10, -0.012 * S],
      [0, -0.012 * S]
    ], 8));
    const lanCap = markNamedPart(makeMesh('lantern_cap', lanCapGeo, matBrass));
    lanCap.position.set(0, -0.125 * S, 0);
    lanternOffset.add(lanCap);
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0.092 * S],
      [rLantern * 0.82, 0.092 * S],
      [rLantern * 0.68, -0.092 * S],
      [0, -0.092 * S]
    ], 8);
    const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(0, -0.220 * S, 0);
    lanternOffset.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
    const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameCore.scale.set(0.82, 1.38, 0.82);
    flameCore.position.set(0, -0.222 * S, 0);
    lanternOffset.add(flameCore);
    flameGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.015 * S],
      [rLantern * 0.88, 0.015 * S],
      [rLantern * 0.62, -0.024 * S],
      [0, -0.042 * S]
    ], 8));
    const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
    lanBase.position.set(0, -0.320 * S, 0);
    lanternOffset.add(lanBase);
    lanBaseGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
      const topX = Math.cos(ang) * rLantern * 0.90;
      const topZ = Math.sin(ang) * rLantern * 0.90;
      const botX = Math.cos(ang) * rLantern * 0.74;
      const botZ = Math.sin(ang) * rLantern * 0.74;
      makeStrutBetween(
        `lantern_cage_rib_${ri + 1}`,
        [topX, -0.132 * S, topZ],
        [botX, -0.312 * S, botZ],
        0.0075 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: lanternOffset }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', lanternAnchorNode, lanternSocketPos, [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([postGroup, signGroup], {
    name: 'col_sign_post',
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