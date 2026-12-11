// Asset: pottery_clay_block | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted wedged pottery clay block on an oak wedging board with wire cutter, clay slices, slip bowl, sponge, and studio stamps.
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'pottery_clay_block',
  name: 'Pottery Clay Block',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway', 'stackable_top'],
  sceneTags: ['pottery', 'clay', 'ceramic', 'crafting', 'resource', 'workshop', 'artisan', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the pottery clay block for stacking tools, stamps, or spare clay lumps',
    slot_1: 'Right wedging board station for ceramic slip bowl or glaze jar',
    slot_2: 'Rear-left linen cloth corner for resting sculpting tools or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_red',
      options: ['terracotta_red', 'stoneware_buff', 'porcelain_kaolin', 'dark_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.62,
      step: 0.02
    },
    sliceCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 0,
      max: 2,
      step: 1
    },
    hasToolsAndSlip: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Studio Block',
      values: { colorway: 'terracotta_red', accentColor: '', blockWidth: 0.48, sliceCount: 1, hasToolsAndSlip: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Buff Pug',
      values: { colorway: 'stoneware_buff', accentColor: '', blockWidth: 0.36, sliceCount: 0, hasToolsAndSlip: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Porcelain Slab',
      values: { colorway: 'porcelain_kaolin', accentColor: '', blockWidth: 0.62, sliceCount: 2, hasToolsAndSlip: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Kiln-Ready Basalt Block',
      values: { colorway: 'dark_basalt', accentColor: '#00E5FF', blockWidth: 0.50, sliceCount: 1, hasToolsAndSlip: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sliced Stoneware',
      values: { colorway: 'stoneware_buff', accentColor: '#FF9E2C', blockWidth: 0.58, sliceCount: 2, hasToolsAndSlip: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pottery_kick_wheel',
    'glazed_ceramic_vase_set',
    'brick_pottery_kiln',
    'sculptor_tool_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_red', 'stoneware_buff', 'porcelain_kaolin', 'dark_basalt'], 'terracotta_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.36, 0.62, 0.48);
  const sliceCount = clampInt(options.sliceCount, 0, 2, 1);
  const hasToolsAndSlip = options.hasToolsAndSlip !== undefined ? Boolean(options.hasToolsAndSlip) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, sliceCount, hasToolsAndSlip, nightMode, scale: scaleVal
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
    terracotta_red: {
      clay: '#C66346',
      clayCut: '#D87A5C',
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      metal: '#D4A24C',
      linen: '#EFE6D5',
      bowl: '#B55239',
      slip: '#D9B89C',
      sponge: '#E3B95F',
      glaze: '#4FA8B8',
      gem: '#FF9E2C'
    },
    stoneware_buff: {
      clay: '#C4B094',
      clayCut: '#D5C3AA',
      wood: '#855834',
      woodDark: '#593A22',
      metal: '#9CA7B5',
      linen: '#4A688A',
      bowl: '#7E8C8D',
      slip: '#CFC4B4',
      sponge: '#D9AE54',
      glaze: '#3E9C7B',
      gem: '#00E5FF'
    },
    porcelain_kaolin: {
      clay: '#E7E3DB',
      clayCut: '#F2EFE9',
      wood: '#B07F4E',
      woodDark: '#7A5230',
      metal: '#D4A24C',
      linen: '#B85446',
      bowl: '#3466A5',
      slip: '#EAE8E3',
      sponge: '#E8C268',
      glaze: '#2F6FD6',
      gem: '#FF9E2C'
    },
    dark_basalt: {
      clay: '#4C4F56',
      clayCut: '#5E626B',
      wood: '#6A4D38',
      woodDark: '#473324',
      metal: '#C87D4E',
      linen: '#D4A85B',
      bowl: '#3A414A',
      slip: '#787D85',
      sponge: '#CFA24E',
      glaze: '#5DB88A',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_red;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const boardFootH = 0.024 * S;
  const boardH = 0.048 * S;
  const boardTopY = boardFootH + boardH;
  const clayW = blockWidth * S;
  const clayH = 0.27 * S;
  const clayD = 0.31 * S;
  const sliceThick = 0.042 * S;
  const rBowl = 0.084 * S;
  const rHandle = 0.017 * S;
  const rSponge = 0.040 * S;
  const rCoil = 0.016 * S;
  const boardW = clayW + 0.54 * S;
  const boardD = clayD + 0.38 * S;
  const clayX = -0.04 * S;
  const clayZ = -0.03 * S;
  const clayFrontZ = clayZ + clayD * 0.5;
  const clayBackZ = clayZ - clayD * 0.5;
  const clayRightX = clayX + clayW * 0.5;
  const clayLeftX = clayX - clayW * 0.5;
  const bowlX = clayRightX + 0.055 * S + rBowl;
  const bowlZ = -0.04 * S;
  const clothX = clayLeftX - 0.11 * S;
  const clothZ = -boardD * 0.5 + 0.115 * S;
  const tileX = bowlX;
  const tileZ = -boardD * 0.5 + 0.095 * S;

  const L = strictLayout({
    S, boardFootH, boardH, boardTopY, boardW, boardD,
    clayW, clayH, clayD, clayX, clayZ, clayFrontZ, clayBackZ, clayRightX, clayLeftX,
    sliceThick, rBowl, rHandle, rSponge, rCoil, bowlX, bowlZ, clothX, clothZ, tileX, tileZ,
    sliceCount, hasToolsAndSlip: hasToolsAndSlip ? 1 : 0
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matClay = makeMat('mat_clay_primary', 'primary_surface', {
    color: pal.clay, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.32,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matClayCut = makeMat('mat_clay_cut', 'primary_surface', {
    color: pal.clayCut, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'stone', normalScale: 0.22,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.35,
    weathering: 'subtle', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.30,
    aoMode: 'warm'
  });
  const matMetal = makeMat('mat_studio_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLinen = makeMat('mat_damp_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.36
  });
  const matBowl = makeMat('mat_slip_bowl', 'secondary_trim', {
    color: pal.bowl, roughness: 0.44, metalness: 0.06
  });
  const matSlip = makeMat('mat_slip_liquid', 'glass_clear', {
    color: pal.slip, roughness: 0.14, metalness: 0.10, surfaceFinish: 'glossy'
  });
  const matSponge = makeMat('mat_sea_sponge', 'organic_skin', {
    color: pal.sponge, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'cork', normalScale: 0.45
  });
  const matGlaze = makeMat('mat_glaze_swatch', 'secondary_trim', {
    color: pal.glaze, roughness: 0.14, metalness: 0.12, surfaceFinish: 'glossy'
  });
  const matKilnGem = makeMat('mat_kiln_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_red;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_clay_primary) matByName.mat_clay_primary.color.set(p.clay);
    if (matByName.mat_clay_cut) matByName.mat_clay_cut.color.set(p.clayCut);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_studio_metal) matByName.mat_studio_metal.color.set(p.metal);
    if (matByName.mat_damp_linen) matByName.mat_damp_linen.color.set(p.linen);
    if (matByName.mat_slip_bowl) matByName.mat_slip_bowl.color.set(p.bowl);
    if (matByName.mat_slip_liquid) matByName.mat_slip_liquid.color.set(p.slip);
    if (matByName.mat_sea_sponge) matByName.mat_sea_sponge.color.set(p.sponge);
    if (matByName.mat_glaze_swatch) matByName.mat_glaze_swatch.color.set(p.glaze);
    if (matByName.mat_kiln_gem) {
      matByName.mat_kiln_gem.color.set(gHex);
      setDayEmissive(matByName.mat_kiln_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_kiln_gem, gHex, 1.35);
    }
  });

  // 1. Wooden Wedging Board Plinth & Hardware
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 2, smoothVal));
  const boardMesh = markNamedPart(makeMesh('wedging_board', boardGeo, matWood));
  boardMesh.position.set(0, L.boardFootH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.boardFootH + 0.006 * S, 0.088 * S, 0.010 * S, 1, 2.5);
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardH + 0.008 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`board_foot_${tag}`, footGeo, matWoodDark);
      foot.position.set(sx * (L.boardW * 0.5 - 0.068 * S), (L.boardFootH + 0.006 * S) * 0.5, sz * (L.boardD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const plate = makeMesh(`board_corner_${tag}`, cornerPlateGeo, matMetal);
      plate.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardFootH + L.boardH * 0.5, sz * (L.boardD * 0.5 - 0.022 * S));
      animGroup.add(plate);

      const rivet = makeMesh(`board_rivet_${tag}`, rivetGeo, matMetal);
      rivet.position.set(sx * (L.boardW * 0.5 - 0.024 * S), L.boardTopY + 0.005 * S, sz * (L.boardD * 0.5 - 0.024 * S));
      animGroup.add(rivet);
    }

    const handlePts = [
      [0, 0, -0.055 * S],
      [sx * 0.032 * S, -0.004 * S, -0.042 * S],
      [sx * 0.036 * S, -0.006 * S, 0],
      [sx * 0.032 * S, -0.004 * S, 0.042 * S],
      [0, 0, 0.055 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
    const handle = makeMesh(`board_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
    handle.position.set(sx * (L.boardW * 0.5 - 0.006 * S), L.boardFootH + L.boardH * 0.52, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose();
  cornerPlateGeo.dispose();
  rivetGeo.dispose();

  // Front studio plaque decal on wedging board
  const matPlaqueDecal = makeCanvasDecal('mat_board_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO CLAY', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.28 });
  mountSurfaceDecal('board_front_plaque', boardMesh, matPlaqueDecal, [0.22 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Hero Sculpted Pottery Clay Block
  const clayGeo = makeRoundedBox(L.clayW, L.clayH, L.clayD, 0.038 * S, {
    segments: 2,
    smoothness: 2.25,
    taper: 0.94,
    taperAnchor: 'bottom'
  });
  const clayMesh = markNamedPart(makeMesh('clay_block_main', clayGeo, matClay));
  clayMesh.position.set(L.clayX, L.boardTopY + L.clayH * 0.5 - 0.008 * S, L.clayZ);
  animGroup.add(clayMesh);
  clayGeo.dispose();

  // Freshly wire-cut front clay face sheen slab inset cleanly on front
  const cutFaceGeo = makeRoundedBox(L.clayW * 0.90, L.clayH * 0.86, 0.016 * S, 0.008 * S, 1, 2.4);
  const cutFaceMesh = makeMesh('clay_cut_face', cutFaceGeo, matClayCut);
  cutFaceMesh.position.set(L.clayX, L.boardTopY + L.clayH * 0.48 - 0.004 * S, L.clayFrontZ - 0.002 * S);
  animGroup.add(cutFaceMesh);
  cutFaceGeo.dispose();

  // Top circular potter's batch stamp decal (unobstructed center top)
  const matStampDecal = makeCanvasDecal('mat_clay_stamp_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(58, 34, 24, 0.24)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(255, 244, 228, 0.72)';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(255, 244, 228, 0.82)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONE 6', cx, cy - 10, w * 0.56);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WEDGED', cx, cy + 26, w * 0.54);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.02 });
  const stampDiam = Math.min(L.clayW, L.clayD) * 0.56;
  mountSurfaceDecal('clay_top_stamp', clayMesh, matStampDecal, [stampDiam, stampDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Wire-Cut Clay Slices (Structure Knob: sliceCount = 0..2)
  if (sliceCount > 0) {
    const sliceGeo = makeRoundedBox(L.clayW * 0.93, L.clayH * 0.90, L.sliceThick, 0.012 * S, 2, 2.3);
    for (let i = 0; i < sliceCount; i++) {
      const tiltX = 0.12 + i * 0.11;
      const zPos = L.clayFrontZ + 0.026 * S + L.sliceThick * 0.5 + i * (L.sliceThick + 0.032 * S);
      const halfH = (L.clayH * 0.90) * 0.5;
      const liftY = halfH * Math.cos(tiltX) + (L.sliceThick * 0.5) * Math.sin(tiltX);
      const sliceMesh = markNamedPart(makeMesh(`clay_slice_${i + 1}`, sliceGeo, i === 0 ? matClayCut : matClay));
      sliceMesh.position.set(L.clayX + (i === 1 ? 0.014 * S : 0), L.boardTopY + liftY - 0.006 * S, zPos);
      sliceMesh.rotation.set(tiltX, (i === 0 ? -0.04 : 0.06), (rand() - 0.5) * 0.03);
      animGroup.add(sliceMesh);
    }
    sliceGeo.dispose();
  }

  // 4. Sculpted Clay Coils & Pinch Scraps (Back-3/4 & Top-Down Detail)
  const coilPts1 = [
    [-0.14 * S, 0, 0],
    [-0.06 * S, 0.004 * S, -0.018 * S],
    [0.04 * S, 0.002 * S, 0.012 * S],
    [0.13 * S, 0, -0.010 * S]
  ];
  const coilGeo1 = makeTaperedTube(coilPts1, [L.rCoil * 0.72, L.rCoil, L.rCoil * 0.95, L.rCoil * 0.68], lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
  const coil1 = markNamedPart(makeMesh('clay_coil_back', coilGeo1, matClay));
  coil1.position.set(L.clayX + 0.02 * S, L.boardTopY + L.rCoil * 0.78, L.clayBackZ - 0.058 * S);
  animGroup.add(coil1);
  coilGeo1.dispose();

  const coilPts2 = [
    [-0.08 * S, 0, 0.02 * S],
    [-0.02 * S, 0.003 * S, -0.02 * S],
    [0.05 * S, 0.003 * S, -0.01 * S],
    [0.09 * S, 0, 0.03 * S]
  ];
  const coilGeo2 = makeTaperedTube(coilPts2, [L.rCoil * 0.65, L.rCoil * 0.92, L.rCoil * 0.85, L.rCoil * 0.58], lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
  const coil2 = makeMesh('clay_coil_side', coilGeo2, matClayCut);
  coil2.position.set(L.clayLeftX - 0.055 * S, L.boardTopY + L.rCoil * 0.72, L.clayZ + 0.04 * S);
  coil2.rotation.y = Math.PI * 0.42;
  animGroup.add(coil2);
  coilGeo2.dispose();

  const scrapGeo1 = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.25, scaleY: 0.58, scaleZ: 0.95, seed: 11 });
  const scrap1 = makeMesh('clay_pinch_lump_1', scrapGeo1, matClay);
  scrap1.position.set(L.clayLeftX - 0.075 * S, L.boardTopY + 0.015 * S, L.clayZ - 0.06 * S);
  scrap1.rotation.y = 0.45;
  animGroup.add(scrap1);
  scrapGeo1.dispose();

  const scrapGeo2 = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.88, seed: 23 });
  const scrap2 = makeMesh('clay_pinch_lump_2', scrapGeo2, matClayCut);
  scrap2.position.set(L.clayX + L.clayW * 0.34, L.boardTopY + 0.010 * S, L.clayBackZ - 0.095 * S);
  scrap2.rotation.y = -0.6;
  animGroup.add(scrap2);
  scrapGeo2.dispose();

  // 5. Damp Linen Studio Cloth (Rear-Left Corner)
  const clothGeo = makeRoundedBox(0.16 * S, 0.026 * S, 0.16 * S, 0.012 * S, 2, 2.2);
  const clothMesh = markNamedPart(makeMesh('damp_linen_cloth', clothGeo, matLinen));
  clothMesh.position.set(L.clothX, L.boardTopY + 0.010 * S, L.clothZ);
  clothMesh.rotation.y = 0.18;
  animGroup.add(clothMesh);
  clothGeo.dispose();

  const clothFoldGeo = makeRoundedBox(0.13 * S, 0.016 * S, 0.12 * S, 0.008 * S, 1, 2.2);
  const clothFold = makeMesh('damp_linen_fold', clothFoldGeo, matLinen);
  clothFold.position.set(L.clothX + 0.012 * S, L.boardTopY + 0.026 * S, L.clothZ + 0.008 * S);
  clothFold.rotation.set(0.03, -0.14, -0.02);
  animGroup.add(clothFold);
  clothFoldGeo.dispose();

  // 6. Glaze Test Tile & Kiln Indicator Gem (Rear-Right Corner, NightMode Emissive)
  const tileFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.096 * S, 0.022 * S, 0.007 * S, 1, 2.8));
  const tileFrame = markNamedPart(makeMesh('glaze_test_tile_frame', tileFrameGeo, matMetal));
  tileFrame.position.set(L.tileX, L.boardTopY + 0.044 * S, L.tileZ);
  tileFrame.rotation.set(-0.22, -0.32, 0);
  animGroup.add(tileFrame);
  tileFrameGeo.dispose();

  const tileGlazeGeo = makeRoundedBox(0.072 * S, 0.074 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const tileGlaze = makeMesh('glaze_test_swatch', tileGlazeGeo, matGlaze);
  tileGlaze.position.set(0, 0, 0.010 * S);
  tileFrame.add(tileGlaze);
  tileGlazeGeo.dispose();

  const kilnGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const kilnGem = markNamedPart(makeMesh('kiln_indicator_gem', kilnGemGeo, matKilnGem, false));
  kilnGem.position.set(0, 0.046 * S, 0.012 * S);
  tileFrame.add(kilnGem);
  kilnGemGeo.dispose();

  // 7. Wire Clay Cutter, Ceramic Slip Bowl, Sponge & Potter's Rib (Structure Knob: hasToolsAndSlip)
  if (hasToolsAndSlip) {
    // Wire clay cutter handles (watertight turned wood lathe)
    const handleProfile = [
      [0, -0.044 * S],
      [L.rHandle * 0.72, -0.044 * S],
      [L.rHandle, -0.032 * S],
      [L.rHandle * 0.86, 0],
      [L.rHandle, 0.032 * S],
      [L.rHandle * 0.72, 0.044 * S],
      [0, 0.044 * S]
    ];
    const cutterHandleGeo = makeLatheProfile(handleProfile, lodSeg(12, 8));
    const leftHandleX = L.clayLeftX - 0.068 * S;
    const rightHandleX = L.clayRightX + 0.052 * S;
    const cutterZ = L.clayFrontZ + (sliceCount > 0 ? 0.018 * S : 0.045 * S);

    const handleL = markNamedPart(makeMesh('wire_cutter_handle_l', cutterHandleGeo, matWoodDark));
    handleL.rotation.x = Math.PI * 0.5;
    handleL.rotation.z = 0.22;
    handleL.position.set(leftHandleX, L.boardTopY + L.rHandle - 0.003 * S, cutterZ);
    animGroup.add(handleL);

    const handleR = markNamedPart(makeMesh('wire_cutter_handle_r', cutterHandleGeo, matWoodDark));
    handleR.rotation.x = Math.PI * 0.5;
    handleR.rotation.z = -0.18;
    handleR.position.set(rightHandleX, L.boardTopY + L.rHandle - 0.003 * S, cutterZ);
    animGroup.add(handleR);
    cutterHandleGeo.dispose();

    // Brass wire arcing from left handle across the clay block front-top seam to right handle
    const wireArcY = L.boardTopY + L.clayH + 0.022 * S;
    const wirePts = [
      [leftHandleX, L.boardTopY + L.rHandle, cutterZ],
      [L.clayLeftX - 0.018 * S, L.boardTopY + L.clayH * 0.65, L.clayFrontZ + 0.012 * S],
      [L.clayX, wireArcY, L.clayFrontZ + 0.008 * S],
      [L.clayRightX + 0.014 * S, L.boardTopY + L.clayH * 0.65, L.clayFrontZ + 0.012 * S],
      [rightHandleX, L.boardTopY + L.rHandle, cutterZ]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0034 * S, lodSeg(22, 12), lodSeg(6, 5), { capEnds: true });
    const wireMesh = markNamedPart(makeMesh('wire_cutter_cable', wireGeo, matMetal));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    // Hand-thrown ceramic slip water bowl (hollow watertight lathe)
    const bowlProfile = [
      [0, 0],
      [L.rBowl * 0.66, 0],
      [L.rBowl * 0.94, 0.026 * S],
      [L.rBowl, 0.064 * S],
      [L.rBowl * 0.96, 0.082 * S],
      [L.rBowl * 0.84, 0.082 * S],
      [L.rBowl * 0.80, 0.064 * S],
      [L.rBowl * 0.72, 0.022 * S],
      [0, 0.018 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(18, 12));
    const bowlMesh = markNamedPart(makeMesh('ceramic_slip_bowl', bowlGeo, matBowl));
    bowlMesh.position.set(L.bowlX, L.boardTopY - 0.004 * S, L.bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const slipWaterGeo = new THREE.CylinderGeometry(L.rBowl * 0.80, L.rBowl * 0.76, 0.010 * S, lodSeg(16, 10));
    const slipWater = makeMesh('slip_bowl_water', slipWaterGeo, matSlip);
    slipWater.position.set(L.bowlX, L.boardTopY + 0.056 * S, L.bowlZ);
    animGroup.add(slipWater);
    slipWaterGeo.dispose();

    // Natural sea sponge beside the slip bowl
    const spongeGeo = makeSmoothBlob(L.rSponge, {
      wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.92, seed: 41
    });
    const spongeMesh = markNamedPart(makeMesh('pottery_sea_sponge', spongeGeo, matSponge));
    spongeMesh.position.set(L.bowlX - 0.008 * S, L.boardTopY + L.rSponge * 0.62, L.bowlZ + L.rBowl + L.rSponge + 0.028 * S);
    spongeMesh.rotation.y = 0.55;
    animGroup.add(spongeMesh);
    spongeGeo.dispose();

    // Kidney-shaped wooden potter's shaping rib tool (front-left of board)
    const ribPts = [
      [-0.052 * S, -0.020 * S],
      [-0.010 * S, -0.032 * S],
      [0.048 * S, -0.024 * S],
      [0.056 * S, 0.006 * S],
      [0.034 * S, 0.028 * S],
      [-0.026 * S, 0.026 * S],
      [-0.056 * S, 0.008 * S]
    ];
    const ribHole = [
      [-0.012 * S, -0.008 * S],
      [0.012 * S, -0.008 * S],
      [0.012 * S, 0.008 * S],
      [-0.012 * S, 0.008 * S]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.010 * S, 0.003 * S, {
      axis: 'y',
      cornerRadius: 0.012 * S,
      bevelSegments: 1,
      holes: [ribHole]
    }));
    const ribMesh = markNamedPart(makeMesh('potters_wooden_rib', ribGeo, matWoodDark));
    ribMesh.position.set(L.clayLeftX - 0.095 * S, L.boardTopY + 0.005 * S, L.boardD * 0.5 - 0.095 * S);
    ribMesh.rotation.y = 0.48;
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.clayX, L.boardTopY + L.clayH - 0.008 * S, L.clayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.bowlX, L.boardTopY + 0.078 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.clothX, L.boardTopY + 0.036 * S, L.clothZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(boardMesh, {
    name: 'col_wedging_board',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(clayMesh, {
    name: 'col_clay_block',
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