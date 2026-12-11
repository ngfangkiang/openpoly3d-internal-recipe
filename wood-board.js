// Asset: wood_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized Wooden Notice Board with recessed cork bulletin panel, pinned parchment notices,
// optional flared shingle roof canopy, and hanging iron lantern with day/night glow.

export const meta = {
  id: 'wood_board',
  name: 'Wooden Notice Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'signage_display', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['wood', 'board', 'sign', 'notice', 'bulletin', 'village', 'outdoor', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front reading stance point facing the notice board',
    wall_mount: 'Center of the front cork board for pinning quest posters or status icons',
    top_stack: 'Top crest of the board or canopy ridge for small perched props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_pine', 'dark_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    hasRoofCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Village Oak Notice Board',
      values: { colorway: 'warm_oak', accentColor: '', boardWidth: 1.45, hasRoofCanopy: true, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Signboard',
      values: { colorway: 'weathered_pine', accentColor: '', boardWidth: 1.15, hasRoofCanopy: false, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Guild Bulletin Board',
      values: { colorway: 'dark_walnut', accentColor: '', boardWidth: 1.85, hasRoofCanopy: true, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Board',
      values: { colorway: 'dark_walnut', accentColor: '#FF9E2C', boardWidth: 1.50, hasRoofCanopy: true, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Harbor Board',
      values: { colorway: 'weathered_pine', accentColor: '#00E5FF', boardWidth: 1.65, hasRoofCanopy: false, hasLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_direction_signpost',
    'village_street_lantern',
    'timber_market_stall',
    'wooden_park_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeFlaredRoof, evalFlaredRoofY,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'dark_walnut'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 1.85, 1.45);
  const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasRoofCanopy, hasLantern, nightMode, scale: scaleVal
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
    warm_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      cork: '#C1935E',
      roof: '#5D4037',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      seal: '#C93B4B',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#A98B6A',
      woodDark: '#755E47',
      cork: '#C9AA81',
      roof: '#4E5D52',
      stone: '#858C94',
      iron: '#454C56',
      brass: '#C9A45A',
      seal: '#2F6FD6',
      glow: '#FFB347'
    },
    dark_walnut: {
      wood: '#6B462B',
      woodDark: '#472D1B',
      cork: '#A87D4E',
      roof: '#3C3532',
      stone: '#656C78',
      iron: '#2E343D',
      brass: '#E2B454',
      seal: '#B83344',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.96 * S;
  const boardD = 0.12 * S;
  const postW = 0.13 * S;
  const plinthW = 0.28 * S;
  const plinthH = 0.22 * S;
  const plinthD = 0.30 * S;
  const postSpanX = boardW * 0.5 + postW * 0.44;
  const boardCenterY = 1.32 * S;
  const postH = (hasRoofCanopy ? 2.16 : 1.92) * S;
  const postBottomY = plinthH * 0.45;
  const postTopY = postBottomY + postH;
  const roofBaseY = 2.08 * S;
  const roofW = boardW + postW * 2.0 + 0.36 * S;
  const roofD = 0.78 * S;
  const roofPitchH = 0.38 * S;
  const roofThick = 0.056 * S;
  const roofSag = 0.045 * S;
  const lanternArmY = 1.92 * S;
  const lanternArmLen = 0.34 * S;
  const lanternChainLen = 0.14 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, postW, plinthW, plinthH, plinthD,
    postSpanX, boardCenterY, postH, postBottomY, postTopY,
    roofBaseY, roofW, roofD, roofPitchH, roofThick, roofSag,
    lanternArmY, lanternArmLen, lanternChainLen,
    hasRoofCanopy, hasLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWoodMain = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_board_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_board_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matRoof = makeMat('mat_board_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matParchment = makeMat('mat_board_parchment', 'cloth_accent', {
    color: '#F4E8D1', roughness: 0.82, metalness: 0.0
  });
  const matSeal = makeMat('mat_board_seal', 'secondary_trim', {
    color: sealHex, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_wood_dark) matByName.mat_board_wood_dark.color.set(p.woodDark);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_roof) matByName.mat_board_roof.color.set(p.roof);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_seal) matByName.mat_board_seal.color.set(sHex);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Stone Plinths, Iron Base Collars & Timber Posts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, smoothVal, 0.84));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.068 * S, L.postW + 0.036 * S, 0.010 * S, 1, 2.8));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, 2, smoothVal, 0.94);
  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.062 * S, L.postW * 1.24, 0.014 * S, 2, smoothVal, 0.82));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;

    const plinth = markNamedPart(makeMesh(`board_plinth_${tag}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`board_post_collar_${tag}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.022 * S, 0);
    animGroup.add(collar);

    const post = markNamedPart(makeMesh(`board_post_${tag}`, postGeo, matWoodDark));
    post.position.set(px, L.postBottomY + L.postH * 0.5, 0);
    animGroup.add(post);

    if (!L.hasRoofCanopy) {
      const cap = makeMesh(`board_post_cap_${tag}`, finialGeo, matWoodMain);
      cap.position.set(px, L.postTopY + 0.024 * S, 0);
      animGroup.add(cap);

      const finialKnob = makeMesh(`board_post_knob_${tag}`, new THREE.SphereGeometry(0.032 * S, 10, 8), matBrass);
      finialKnob.position.set(px, L.postTopY + 0.068 * S, 0);
      animGroup.add(finialKnob);
    }

    // Lower diagonal foot braces into the board bottom rail
    makeStrutBetween(
      `board_brace_bot_${tag}`,
      [px - sx * 0.04 * S, L.boardCenterY - L.boardH * 0.5 - 0.24 * S, 0],
      [px - sx * 0.28 * S, L.boardCenterY - L.boardH * 0.5 + 0.02 * S, 0],
      [0.034 * S, 0.030 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  collarGeo.dispose();
  postGeo.dispose();
  finialGeo.dispose();

  // Bottom tie rail connecting both posts for structural stability
  const tieRailGeo = makeRoundedBox(L.postSpanX * 2.0 - L.postW * 0.4, 0.075 * S, 0.075 * S, 0.012 * S, 2, smoothVal);
  const tieRail = makeMesh('board_lower_tie_rail', tieRailGeo, matWoodDark);
  tieRail.position.set(0, L.plinthH + 0.24 * S, 0);
  animGroup.add(tieRail);
  tieRailGeo.dispose();

  // 2. Main Recessed Notice Board Frame & Cork Backing
  const frameBorder = 0.078 * S;
  const recessD = 0.036 * S;
  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, frameBorder, recessD, 0.014 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('board_main_frame', frameGeo, matWoodMain));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const corkW = L.boardW - frameBorder * 2.04;
  const corkH = L.boardH - frameBorder * 2.04;
  const corkThick = 0.014 * S;
  const corkZ = L.boardD * 0.5 - recessD + corkThick * 0.5;
  const corkGeo = makeRoundedBox(corkW, corkH, corkThick, 0.004 * S, 1, 2.2);
  const corkMesh = markNamedPart(makeMesh('board_cork_panel', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, corkZ);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  // Top carved header plaque on the upper frame rail
  const headerW = Math.min(L.boardW * 0.54, 0.82 * S);
  const headerH = 0.13 * S;
  const headerD = 0.034 * S;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, headerD, 0.012 * S, 2, smoothVal, 0.92));
  const headerMesh = markNamedPart(makeMesh('board_header_plaque', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.boardCenterY + L.boardH * 0.5 + headerH * 0.34, 0.012 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_board_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 52px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOTICE BOARD', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('board_header_sign_decal', headerMesh, matHeaderDecal, [headerW * 0.88, headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Iron corner brackets & brass rivets (front & back)
  const bracketHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, L.boardD + 0.022 * S, 0.006 * S, 1, 2.8));
  const bracketVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.14 * S, L.boardD + 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.056 * S);
      const by = L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S);
      const bH = makeMesh(`board_bracket_h_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketHGeo, matIron);
      bH.position.set(bx, by, 0);
      animGroup.add(bH);

      const bV = makeMesh(`board_bracket_v_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketVGeo, matIron);
      bV.position.set(sx * (L.boardW * 0.5 - 0.022 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.056 * S), 0);
      animGroup.add(bV);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`board_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.boardW * 0.5 - 0.032 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.032 * S), sz * (L.boardD * 0.5 + 0.013 * S));
        animGroup.add(riv);
      }
    }
  }
  bracketHGeo.dispose();
  bracketVGeo.dispose();

  // Back-side carpentry detail (horizontal battens + diagonal X-brace for back_34 polish)
  const battenGeo = makeRoundedBox(L.boardW - 0.08 * S, 0.072 * S, 0.028 * S, 0.006 * S, 1, smoothVal);
  for (const [bi, byOff] of [[1, 0.28 * S], [2, -0.28 * S]]) {
    const batten = makeMesh(`board_back_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(0, L.boardCenterY + byOff, -L.boardD * 0.5 - 0.012 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  makeStrutBetween(
    'board_back_diag_1',
    [-L.boardW * 0.36, L.boardCenterY - 0.28 * S, -L.boardD * 0.5 - 0.018 * S],
    [L.boardW * 0.36, L.boardCenterY + 0.28 * S, -L.boardD * 0.5 - 0.018 * S],
    [0.022 * S, 0.022 * S],
    matWoodDark,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'board_back_diag_2',
    [L.boardW * 0.36, L.boardCenterY - 0.28 * S, -L.boardD * 0.5 - 0.028 * S],
    [-L.boardW * 0.36, L.boardCenterY + 0.28 * S, -L.boardD * 0.5 - 0.028 * S],
    [0.020 * S, 0.020 * S],
    matWoodDark,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 3. Pinned Parchment Notices & 512px Canvas Decals
  const noticeFrontZ = corkZ + corkThick * 0.5 + 0.005 * S;
  const matQuestPoster = makeCanvasDecal('mat_quest_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B5A32';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#B83344';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BOUNTY', w * 0.5, 72, w - 56);
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.fillRect(46, 98, w - 92, 6);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 168, 42, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A3A22';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(48, 240 + i * 26, w - 96 - (i === 3 ? 45 : 0), 10);
    }
  }, { width: 256, height: 384, roughness: 0.78, metalness: 0.0 });

  const matMapPoster = makeCanvasDecal('mat_map_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE0BE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.48, w - 30, h * 0.32);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#B83344';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62 - 18, h * 0.58 - 18);
    ctx2d.lineTo(w * 0.62 + 18, h * 0.58 + 18);
    ctx2d.moveTo(w * 0.62 + 18, h * 0.58 - 18);
    ctx2d.lineTo(w * 0.62 - 18, h * 0.58 + 18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOCAL MAP', w * 0.5, 56, w - 48);
  }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });

  const noteConfigs = [
    { id: 'note_quest', w: 0.30 * S, h: 0.42 * S, x: -corkW * 0.28, y: 0.05 * S, tilt: 0.045, decal: matQuestPoster, hasSeal: true },
    { id: 'note_map', w: 0.32 * S, h: 0.30 * S, x: corkW * 0.06, y: 0.11 * S, tilt: -0.035, decal: matMapPoster, hasSeal: false },
    { id: 'note_flyer', w: 0.24 * S, h: 0.28 * S, x: corkW * 0.28, y: -0.14 * S, tilt: 0.055, decal: null, hasSeal: true }
  ];

  const pinGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const sealGeo = new THREE.CylinderGeometry(0.022 * S, 0.025 * S, 0.010 * S, 10);

  for (const nc of noteConfigs) {
    const sheetGeo = makeRoundedBox(nc.w, nc.h, 0.010 * S, 0.003 * S, 1, 2.2);
    const sheet = markNamedPart(makeMesh(`board_${nc.id}`, sheetGeo, matParchment));
    sheet.position.set(nc.x, L.boardCenterY + nc.y, noticeFrontZ);
    sheet.rotation.z = nc.tilt + (rand() - 0.5) * 0.025;
    animGroup.add(sheet);
    sheetGeo.dispose();

    if (nc.decal) {
      mountSurfaceDecal(`board_${nc.id}_decal`, sheet, nc.decal, [nc.w * 0.94, nc.h * 0.94], {
        face: '+z',
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }

    const pin = makeMesh(`board_${nc.id}_pin`, pinGeo, matBrass);
    pin.position.set(nc.x, L.boardCenterY + nc.y + nc.h * 0.42, noticeFrontZ + 0.010 * S);
    animGroup.add(pin);

    if (nc.hasSeal) {
      const seal = makeMesh(`board_${nc.id}_seal`, sealGeo, matSeal);
      seal.rotation.x = Math.PI * 0.5;
      seal.position.set(nc.x + nc.w * 0.22, L.boardCenterY + nc.y - nc.h * 0.30, noticeFrontZ + 0.008 * S);
      animGroup.add(seal);
    }
  }
  pinGeo.dispose();
  sealGeo.dispose();

  // 4. Optional Flared Shingle Roof Canopy
  if (L.hasRoofCanopy) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('board_roof_canopy', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeTopY = L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.072 * S, 0.082 * S, 0.014 * S, 2, smoothVal));
    const ridgeMesh = markNamedPart(makeMesh('board_roof_ridge', ridgeGeo, matWoodDark));
    ridgeMesh.position.set(0, ridgeTopY + 0.022 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const rafterBeamGeo = makeRoundedBox(L.postSpanX * 2.0 + L.postW * 1.1, 0.088 * S, 0.092 * S, 0.012 * S, 2, smoothVal);
    const rafterBeam = makeMesh('board_roof_beam', rafterBeamGeo, matWoodMain);
    rafterBeam.position.set(0, L.roofBaseY + 0.06 * S, 0);
    animGroup.add(rafterBeam);
    rafterBeamGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.postSpanX;
      makeStrutBetween(
        `board_roof_eave_brace_f_${tag}`,
        [px, L.roofBaseY - 0.16 * S, 0.02 * S],
        [px, L.roofBaseY + 0.03 * S, L.roofD * 0.36],
        [0.028 * S, 0.024 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `board_roof_eave_brace_b_${tag}`,
        [px, L.roofBaseY - 0.16 * S, -0.02 * S],
        [px, L.roofBaseY + 0.03 * S, -L.roofD * 0.36],
        [0.028 * S, 0.024 * S],
        matWoodDark,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 5. Optional Hanging Side Iron Lantern (Hero Asymmetry on +X Post)
  if (L.hasLantern) {
    const postOuterX = L.postSpanX + L.postW * 0.5;
    const armTipX = postOuterX + L.lanternArmLen;
    const lanternTopY = L.lanternArmY - L.lanternChainLen;
    const lanternH = 0.24 * S;
    const lanternW = 0.16 * S;
    const lanternCenterY = lanternTopY - lanternH * 0.5 - 0.035 * S;

    const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.18 * S, 0.082 * S, 0.008 * S, 1, 2.8));
    const mountPlate = makeMesh('lantern_mount_plate', mountPlateGeo, matIron);
    mountPlate.position.set(postOuterX + 0.006 * S, L.lanternArmY - 0.04 * S, 0);
    animGroup.add(mountPlate);
    mountPlateGeo.dispose();

    const armGeo = makeTaperedTube(
      [
        [postOuterX - 0.015 * S, L.lanternArmY, 0],
        [postOuterX + L.lanternArmLen * 0.55, L.lanternArmY + 0.035 * S, 0],
        [armTipX, L.lanternArmY, 0]
      ],
      [0.016 * S, 0.014 * S, 0.012 * S],
      10,
      8
    );
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_strut',
      [postOuterX - 0.01 * S, L.lanternArmY - 0.12 * S, 0],
      [postOuterX + L.lanternArmLen * 0.65, L.lanternArmY + 0.015 * S, 0],
      [0.012 * S, 0.011 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      'lantern_hang_chain',
      [armTipX, L.lanternArmY, 0],
      [armTipX, lanternTopY, 0],
      [0.010 * S, 0.010 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const capProfile = [
      [0, 0.072 * S],
      [0.022 * S, 0.068 * S],
      [0.042 * S, 0.042 * S],
      [0.105 * S, 0.010 * S],
      [0.110 * S, 0],
      [0, 0]
    ];
    const lanternCapGeo = makeLatheProfile(capProfile, 12);
    const lanternCap = markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(armTipX, lanternCenterY + lanternH * 0.5, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(lanternW * 1.12, 0.036 * S, lanternW * 1.12, 0.008 * S, 1, 2.8, 1.12));
    const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(armTipX, lanternCenterY - lanternH * 0.5 - 0.012 * S, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeRoundedBox(lanternW * 0.86, lanternH, lanternW * 0.86, 0.012 * S, 1, 2.4);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
    glassMesh.position.set(armTipX, lanternCenterY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const mx = armTipX + sx * lanternW * 0.44;
        const mz = sz * lanternW * 0.44;
        makeStrutBetween(
          `lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [mx, lanternCenterY - lanternH * 0.5, mz],
          [mx, lanternCenterY + lanternH * 0.5, mz],
          [0.008 * S, 0.008 * S],
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    const coreGeo = makeSmoothBlob(0.038 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
    const coreMesh = markNamedPart(makeMesh('lantern_flame_core', coreGeo, matLanternCore, false));
    coreMesh.position.set(armTipX, lanternCenterY - 0.01 * S, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.boardD * 0.5 + 0.38 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.boardCenterY, noticeFrontZ + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  const topStackY = L.hasRoofCanopy
    ? L.roofBaseY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.06 * S
    : L.boardCenterY + L.boardH * 0.5 + headerH * 0.84;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_wood_board_body',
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