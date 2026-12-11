// Asset: painted_entrance_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'painted_entrance_sign',
  name: 'Painted Entrance Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['sign', 'entrance', 'painted', 'wooden', 'welcome', 'signage', 'lantern', 'diorama'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level focal anchor in front of the entrance sign for welcoming props or ground VFX',
    top_stack: 'Crest center atop the sign roof or crossbeam for perched birds, banners, or status signifiers',
    slot_1: 'Side post mounting anchor for hanging extra pennants, bells, or directional plaques'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meadow_welcome',
      options: ['meadow_welcome', 'harbor_blue', 'autumn_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 3.0,
      step: 0.1
    },
    hasRoofCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanterns: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Meadow Welcome Sign',
      values: { colorway: 'meadow_welcome', accentColor: '', signWidth: 2.4, hasRoofCanopy: true, hasLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Signpost',
      values: { colorway: 'autumn_festival', accentColor: '', signWidth: 2.0, hasRoofCanopy: false, hasLanterns: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Festival Archway',
      values: { colorway: 'autumn_festival', accentColor: '#FF9E2C', signWidth: 3.0, hasRoofCanopy: true, hasLanterns: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Harbor Night Lantern Sign',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', signWidth: 2.5, hasRoofCanopy: true, hasLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Beam Coastal Sign',
      values: { colorway: 'harbor_blue', accentColor: '#FF9E2C', signWidth: 2.7, hasRoofCanopy: false, hasLanterns: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_direction_signpost',
    'cobblestone_lantern_post',
    'village_notice_board',
    'timber_flower_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeFaceted,
    makeGroundFoliageClump, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meadow_welcome', 'harbor_blue', 'autumn_festival'], 'meadow_welcome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 2.0, 3.0, 2.4);
  const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
  const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasRoofCanopy, hasLanterns, nightMode, scale: scaleVal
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
    meadow_welcome: {
      wood: '#9C6B3F', woodDark: '#6E4726', stone: '#7A828E', roof: '#3B8C5A',
      board: '#FFF6E5', boardBorder: '#3B8C5A', iron: '#3A414A', brass: '#D4A24C',
      foliage: '#56A846', flower: '#FF8A80', glow: '#FF9E2C',
      title: 'WELCOME', subtitle: 'GREENWOOD MEADOW', backText: 'SAFE TRAVELS'
    },
    harbor_blue: {
      wood: '#8F6A48', woodDark: '#594230', stone: '#758290', roof: '#2F6FD6',
      board: '#EEF5FB', boardBorder: '#2F6FD6', iron: '#343D48', brass: '#D9AE59',
      foliage: '#3B8C5A', flower: '#FFCA3A', glow: '#00E5FF',
      title: 'WELCOME', subtitle: 'HARBOR BOARDWALK', backText: 'FAIR WINDS'
    },
    autumn_festival: {
      wood: '#8E5834', woodDark: '#5E361E', stone: '#847B73', roof: '#C93B4B',
      board: '#FFF2DC', boardBorder: '#C93B4B', iron: '#383840', brass: '#E0AA44',
      foliage: '#6BA344', flower: '#FF7043', glow: '#FF9E2C',
      title: 'WELCOME', subtitle: 'HARVEST SQUARE', backText: 'VISIT AGAIN'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.meadow_welcome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spanW = signWidth * S;
  const postX = spanW * 0.5 - 0.16 * S;
  const plinthW = 0.40 * S;
  const plinthH = 0.34 * S;
  const plinthD = 0.40 * S;
  const plinthCapH = 0.065 * S;
  const postW = 0.17 * S;
  const postD = 0.17 * S;
  const beamY = 2.38 * S;
  const beamH = 0.19 * S;
  const beamD = 0.21 * S;
  const beamW = spanW + 0.36 * S;
  const postTopY = beamY + beamH * 0.5 + 0.12 * S;
  const roofW = beamW + 0.26 * S;
  const roofD = 0.72 * S;
  const roofPitchH = 0.40 * S;
  const roofThick = 0.065 * S;
  const roofBaseY = beamY + beamH * 0.5 + 0.14 * S;
  const boardW = Math.max(1.25 * S, (postX * 2 - postW - 0.28 * S));
  const boardH = 0.78 * S;
  const boardD = 0.085 * S;
  const chainDrop = 0.19 * S;
  const boardTopY = beamY - beamH * 0.5 - chainDrop;
  const boardMidY = boardTopY - boardH * 0.5;
  const chainX = boardW * 0.36;
  const planterW = 0.44 * S;
  const planterH = 0.28 * S;
  const planterD = 0.28 * S;
  const planterX = postX;
  const planterZ = plinthD * 0.5 + planterD * 0.5 + 0.016 * S;

  const L = strictLayout({
    S, spanW, postX, plinthW, plinthH, plinthD, plinthCapH,
    postW, postD, beamY, beamH, beamD, beamW, postTopY,
    roofW, roofD, roofPitchH, roofThick, roofBaseY,
    boardW, boardH, boardD, chainDrop, boardTopY, boardMidY, chainX,
    planterW, planterH, planterD, planterX, planterZ,
    hasRoofCanopy, hasLanterns
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_sign_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03, microKind: 'wood' });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
  const matRoof = makeMat('mat_sign_roof', 'secondary_trim', { color: pal.roof, roughness: 0.70, metalness: 0.04, microKind: 'roof_tiles' });
  const matBoard = makeMat('mat_sign_board', 'primary_surface', { color: pal.board, roughness: 0.46, metalness: 0.04 });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matFoliage = makeMat('mat_sign_foliage', 'cloth_accent', { color: pal.foliage, roughness: 0.68, metalness: 0.02 });
  const matFlower = makeMat('mat_sign_flower', 'cloth_accent', { color: pal.flower, roughness: 0.42, metalness: 0.04 });
  const matSoil = makeMat('mat_sign_soil', 'stone_mineral', { color: '#4A3525', roughness: 0.92, metalness: 0.0 });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_sign_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meadow_welcome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_roof) matByName.mat_sign_roof.color.set(p.roof);
    if (matByName.mat_sign_board) matByName.mat_sign_board.color.set(p.board);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_foliage) matByName.mat_sign_foliage.color.set(p.foliage);
    if (matByName.mat_sign_flower) matByName.mat_sign_flower.color.set(p.flower);
    if (matByName.mat_sign_lantern_core) {
      matByName.mat_sign_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_sign_lantern_core, gHex, 0.20);
      setNightEmissive(matByName.mat_sign_lantern_core, gHex, 1.65);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, smoothVal, 0.90));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.plinthCapH, L.plinthD * 0.86, 0.016 * S, 2, smoothVal));
  const postH = L.postTopY - L.plinthH * 0.80;
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.022 * S, 2, smoothVal, 0.94);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.068 * S, L.postD + 0.028 * S, 0.012 * S, 1, 2.5));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.028 * S], [0.062 * S, 0.045 * S],
    [0.082 * S, 0.095 * S], [0.056 * S, 0.145 * S], [0.024 * S, 0.185 * S], [0, 0.20 * S]
  ], 14);
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`stone_plinth_cap_${tag}`, plinthCapGeo, matStone);
    cap.position.set(px, L.plinthH + L.plinthCapH * 0.5 - 0.008 * S, 0);
    animGroup.add(cap);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH * 0.80 + postH * 0.5, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`post_collar_bot_${tag}`, collarGeo, matIron);
    baseCollar.position.set(px, L.plinthH + L.plinthCapH + 0.055 * S, 0);
    animGroup.add(baseCollar);

    const topCollar = makeMesh(`post_collar_top_${tag}`, collarGeo, matIron);
    topCollar.position.set(px, L.beamY - L.beamH * 0.5 - 0.055 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const boltBot = makeMesh(`post_rivet_bot_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      boltBot.position.set(px, L.plinthH + L.plinthCapH + 0.055 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(boltBot);

      const boltTop = makeMesh(`post_rivet_top_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      boltTop.position.set(px, L.beamY - L.beamH * 0.5 - 0.055 * S, sz * (L.postD * 0.5 + 0.018 * S));
      animGroup.add(boltTop);
    }

    if (!L.hasRoofCanopy) {
      const finial = makeMesh(`post_finial_${tag}`, finialGeo, matWoodDark);
      finial.position.set(px, L.postTopY - 0.018 * S, 0);
      animGroup.add(finial);
    }

    makeStrutBetween(
      `knee_brace_${tag}`,
      [px, L.beamY - 0.44 * S, 0],
      [px - sx * 0.42 * S, L.beamY - 0.02 * S, 0],
      [0.046 * S, 0.046 * S],
      matWoodDark,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose(); plinthCapGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.024 * S, 2, smoothVal);
  const beamMesh = markNamedPart(makeMesh('overhead_crossbeam', beamGeo, matWoodDark));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.beamH + 0.024 * S, L.beamD + 0.024 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`beam_iron_strap_${tag}`, beamStrapGeo, matIron);
    strap.position.set(sx * L.postX, L.beamY, 0);
    animGroup.add(strap);
  }
  beamStrapGeo.dispose();

  if (L.hasRoofCanopy) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.06, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_gable_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08 * S, 0.095 * S, 0.11 * S, 0.018 * S, 2, smoothVal));
    const ridgeMesh = markNamedPart(makeMesh('canopy_ridge_beam', ridgeGeo, matWoodDark));
    ridgeMesh.position.set(0, L.roofBaseY + L.roofPitchH + L.roofThick * 0.35, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.13 * S, 0.13 * S, 0.014 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`ridge_endcap_${sx > 0 ? 'l' : 'r'}`, ridgeCapGeo, matBrass);
      cap.position.set(sx * (L.roofW * 0.5 + 0.045 * S), L.roofBaseY + L.roofPitchH + L.roofThick * 0.35, 0);
      animGroup.add(cap);

      makeStrutBetween(
        `roof_king_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.beamY + L.beamH * 0.35, 0],
        [sx * L.postX, L.roofBaseY + L.roofPitchH * 0.92, 0],
        [0.052 * S, 0.048 * S],
        matWoodDark,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
    }
    ridgeCapGeo.dispose();
  } else {
    const crestPts = [
      [-0.24 * S, 0], [-0.18 * S, 0.14 * S], [-0.08 * S, 0.22 * S],
      [0, 0.28 * S], [0.08 * S, 0.22 * S], [0.18 * S, 0.14 * S], [0.24 * S, 0]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.065 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const crestMesh = markNamedPart(makeMesh('beam_top_crest', crestGeo, matBrass));
    crestMesh.position.set(0, L.beamY + L.beamH * 0.5 - 0.012 * S, 0);
    animGroup.add(crestMesh);
    crestGeo.dispose();
  }

  const hw = L.boardW * 0.5;
  const hh = L.boardH * 0.5;
  const boardPts = [
    [-hw + 0.08 * S, -hh], [hw - 0.08 * S, -hh],
    [hw, -hh + 0.08 * S], [hw, hh - 0.08 * S],
    [hw - 0.08 * S, hh], [-hw + 0.08 * S, hh],
    [-hw, hh - 0.08 * S], [-hw, -hh + 0.08 * S]
  ];
  const boardGeo = makeBeveledExtrude(boardPts, L.boardD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.032 * S, bevelSegments: 2
  });
  const boardMesh = markNamedPart(makeMesh('painted_signboard', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardMidY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const trimRailGeo = makeRoundedBox(L.boardW + 0.05 * S, 0.058 * S, L.boardD + 0.032 * S, 0.014 * S, 2, smoothVal);
  const topRail = makeMesh('signboard_rail_top', trimRailGeo, matWoodDark);
  topRail.position.set(0, L.boardTopY - 0.012 * S, 0);
  animGroup.add(topRail);
  const botRail = makeMesh('signboard_rail_bot', trimRailGeo, matWoodDark);
  botRail.position.set(0, L.boardTopY - L.boardH + 0.012 * S, 0);
  animGroup.add(botRail);
  trimRailGeo.dispose();

  const battenGeo = makeRoundedBox(0.075 * S, L.boardH - 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const batten = makeMesh(`signboard_rear_batten_${tag}`, battenGeo, matWoodDark);
    batten.position.set(sx * (hw - 0.095 * S), L.boardMidY, -(L.boardD * 0.5 + 0.012 * S));
    animGroup.add(batten);

    for (const sy of [-1, 1]) {
      const stud = makeMesh(`signboard_stud_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      stud.position.set(sx * (hw - 0.055 * S), L.boardMidY + sy * (hh - 0.012 * S), L.boardD * 0.5 + 0.020 * S);
      animGroup.add(stud);
    }
  }
  battenGeo.dispose();

  const rRing = 0.034 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.011 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.chainX;

    makeStrutBetween(
      `hanger_chain_${tag}`,
      [cx, L.beamY - L.beamH * 0.35, 0],
      [cx, L.boardTopY - 0.015 * S, 0],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const topRing = makeMesh(`hanger_ring_top_${tag}`, ringGeo, matIron);
    topRing.position.set(cx, L.beamY - L.beamH * 0.5 - 0.022 * S, 0);
    animGroup.add(topRing);

    const botRing = makeMesh(`hanger_ring_bot_${tag}`, ringGeo, matIron);
    botRing.position.set(cx, L.boardTopY + 0.024 * S, 0);
    animGroup.add(botRing);
  }
  ringGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.boardBorder;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = pal.boardBorder;
    for (const [cx, cy] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.42, w - 110);
    ctx2d.fillStyle = pal.boardBorder;
    ctx2d.fillRect(w * 0.24, h * 0.62, w * 0.52, 5);
    ctx2d.fillStyle = pal.boardBorder;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.subtitle, w * 0.5, h * 0.77, w - 120);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('signboard_front_paint', boardMesh, matFrontDecal, [L.boardW * 0.84, L.boardH * 0.76], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.boardBorder;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.font = 'bold 48px Georgia, serif';
    ctx2d.fillText(pal.backText, w * 0.5, h * 0.5, w - 110);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('signboard_back_paint', boardMesh, matBackDecal, [L.boardW * 0.66, L.boardH * 0.68], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const arrowPts = [
    [-0.24 * S, -0.095 * S], [0.14 * S, -0.095 * S], [0.28 * S, 0],
    [0.14 * S, 0.095 * S], [-0.24 * S, 0.095 * S]
  ];
  const arrowGeo = makeBeveledExtrude(arrowPts, 0.042 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  });
  const arrowMesh = markNamedPart(makeMesh('side_direction_arrow', arrowGeo, matWood));
  arrowMesh.position.set(-L.postX - 0.24 * S, 1.38 * S, L.postD * 0.5 + 0.012 * S);
  arrowMesh.rotation.set(0, Math.PI, (rand() - 0.5) * 0.06);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  const matArrowDecal = makeCanvasDecal('mat_arrow_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.board;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.boardBorder;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('TRAIL', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.04 });

  mountSurfaceDecal('side_arrow_paint', arrowMesh, matArrowDecal, [0.28 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const planterGeo = makeRecessedPanel(L.planterW, L.planterH, L.planterD, 0.036 * S, L.planterH * 0.65, 0.012 * S, { upAxis: '+y' });
  const planterMesh = markNamedPart(makeMesh('corner_flower_planter', planterGeo, matWood));
  planterMesh.position.set(L.planterX, L.planterH * 0.5, L.planterZ);
  animGroup.add(planterMesh);
  planterGeo.dispose();

  const soilGeo = makeSmoothBlob(L.planterW * 0.34, {
    wSeg: 10, hSeg: 6, amp: 0.06, freq: 2.8, scaleX: 1.15, scaleY: 0.32, scaleZ: 0.72, seed: 11
  });
  const soilMesh = makeMesh('planter_soil_mound', soilGeo, matSoil);
  soilMesh.position.set(L.planterX, L.planterH * 0.72, L.planterZ);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  for (const [fi, fx, fz] of [[1, -0.11, -0.02], [2, 0.01, 0.03], [3, 0.12, -0.02]]) {
    const clump = makeGroundFoliageClump(`planter_tuft_${fi}`, matFoliage, {
      blades: 5, width: 0.075 * S, height: 0.15 * S, tiltDeg: 22
    });
    clump.position.set(L.planterX + fx * S, L.planterH * 0.80, L.planterZ + fz * S);
    animGroup.add(clump);

    const blossom = makeMesh(`planter_flower_${fi}`, makeFaceted(new THREE.DodecahedronGeometry(0.036 * S, 0)), matFlower);
    blossom.position.set(L.planterX + fx * S, L.planterH * 0.96 + 0.04 * S, L.planterZ + fz * S);
    animGroup.add(blossom);
  }

  if (L.hasLanterns) {
    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.075 * S, 0.045 * S], [0.028 * S, 0.088 * S], [0, 0.105 * S]
    ], 10);
    const lanternBaseGeo = makeLatheProfile([
      [0, 0], [0.055 * S, 0.015 * S], [0.082 * S, 0.042 * S], [0, 0.042 * S]
    ], 10);
    const lanternGlassGeo = new THREE.CylinderGeometry(0.068 * S, 0.056 * S, 0.145 * S, 8);
    const lanternCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armBaseX = sx * (L.postX + L.postW * 0.35);
      const armTipX = sx * (L.postX + 0.34 * S);
      const armY = L.beamY - 0.24 * S;

      const armGeo = makeTaperedTube([
        [armBaseX, armY - 0.12 * S, 0],
        [sx * (L.postX + 0.18 * S), armY + 0.04 * S, 0],
        [armTipX, armY, 0],
        [armTipX, armY - 0.07 * S, 0]
      ], [0.022 * S, 0.018 * S, 0.016 * S, 0.014 * S], 12, 8);
      const armMesh = markNamedPart(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const lanternY = armY - 0.23 * S;
      const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
      lCap.position.set(armTipX, lanternY + 0.068 * S, 0);
      animGroup.add(lCap);

      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matBrass);
      lBase.position.set(armTipX, lanternY - 0.108 * S, 0);
      animGroup.add(lBase);

      const lCore = makeMesh(`lantern_core_${tag}`, lanternCoreGeo, matLanternCore, false);
      lCore.position.set(armTipX, lanternY, 0);
      animGroup.add(lCore);

      const lGlass = markNamedPart(makeMesh(`lantern_glass_${tag}`, lanternGlassGeo, matGlass, false));
      lGlass.position.set(armTipX, lanternY, 0);
      animGroup.add(lGlass);
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternCoreGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [
    0,
    L.hasRoofCanopy ? L.roofBaseY + L.roofPitchH + L.roofThick * 0.85 : L.beamY + L.beamH * 0.5 + 0.28 * S,
    0
  ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX + L.postW * 0.5 + 0.02 * S, 1.55 * S, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_painted_entrance_sign',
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