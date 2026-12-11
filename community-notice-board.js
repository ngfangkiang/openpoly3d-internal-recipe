// Asset: community_notice_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'community_notice_board',
  name: 'Community Notice Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_display', 'readable_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['notice_board', 'signage', 'village', 'community', 'bulletin', 'prop', 'lantern', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed corkboard panel for quest flyers or announcements',
    slot_1: 'Upper-left pin slot on the corkboard interior for small notes',
    slot_2: 'Upper-right pin slot on the corkboard interior for small notes',
    top_stack: 'Top ridge of the canopy roof for perched birds, banners, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oak',
      options: ['cozy_oak', 'town_slate', 'gilded_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.00,
      max: 1.72,
      step: 0.06
    },
    hasRoofAndLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Village Notice Board',
      values: { colorway: 'cozy_oak', accentColor: '', boardWidth: 1.36, hasRoofAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Bulletin',
      values: { colorway: 'town_slate', accentColor: '', boardWidth: 1.00, hasRoofAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guild Quest Board',
      values: { colorway: 'gilded_guild', accentColor: '', boardWidth: 1.72, hasRoofAndLantern: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Board',
      values: { colorway: 'cozy_oak', accentColor: '#FF9E2C', boardWidth: 1.42, hasRoofAndLantern: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Case Street Bulletin',
      values: { colorway: 'town_slate', accentColor: '#00E5FF', boardWidth: 1.24, hasRoofAndLantern: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'village_wooden_signpost',
    'hanging_tavern_lantern',
    'wooden_park_bench',
    'stone_town_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFlaredRoof, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oak', 'town_slate', 'gilded_guild'], 'cozy_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.00, 1.72, 1.36);
  const hasRoofAndLantern = options.hasRoofAndLantern !== undefined ? Boolean(options.hasRoofAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasRoofAndLantern, openAmount, nightMode, scale: scaleVal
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
    cozy_oak:     { wood: '#9C6B3F', darkWood: '#6E4726', roof: '#4D5A68', cork: '#C89B67', stone: '#7A828E', iron: '#3A414A', brass: '#D4A24C', seal: '#C93B4B', glow: '#FF9E2C' },
    town_slate:   { wood: '#6A7682', darkWood: '#46505A', roof: '#34404E', cork: '#BA946A', stone: '#8A929E', iron: '#2F3640', brass: '#B8C4D0', seal: '#2F6FD6', glow: '#00E5FF' },
    gilded_guild: { wood: '#7D4B28', darkWood: '#523018', roof: '#3B5C47', cork: '#D2A56E', stone: '#837E75', iron: '#35312E', brass: '#E6B84C', seal: '#C93B4B', glow: '#FFB83C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.94 * S;
  const boardD = 0.15 * S;
  const borderW = 0.074 * S;
  const recessDepth = 0.072 * S;
  const innerW = boardW - borderW * 2;
  const innerH = boardH - borderW * 2;

  const plinthH = 0.18 * S;
  const plinthW = 0.22 * S;
  const plinthD = 0.24 * S;
  const postW = 0.115 * S;
  const postD = 0.115 * S;
  const postX = boardW * 0.5 + postW * 0.5 - 0.016 * S;

  const boardBotY = 0.96 * S;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;

  const postBaseY = plinthH * 0.65;
  const postTopY = hasRoofAndLantern ? (boardTopY + 0.26 * S) : (boardTopY + 0.10 * S);
  const postH = postTopY - postBaseY;

  const roofW = boardW + postW * 2 + 0.34 * S;
  const roofD = 0.68 * S;
  const roofPitchH = 0.34 * S;
  const roofBaseY = postTopY - 0.02 * S;

  const corkBackZ = boardD * 0.5 - recessDepth;
  const corkThick = 0.018 * S;
  const corkSurfaceZ = corkBackZ + corkThick;

  const doorW = innerW + 0.036 * S;
  const doorH = innerH + 0.036 * S;
  const doorRailW = 0.036 * S;
  const doorThick = 0.026 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = boardD * 0.5 + 0.014 * S;

  const lanternX = postX + postW * 0.5 + 0.24 * S;
  const lanternAnchorY = boardTopY + 0.06 * S;
  const lanternCenterY = boardTopY - 0.18 * S;

  const L = strictLayout({
    S, boardW, boardH, boardD, borderW, recessDepth, innerW, innerH,
    plinthH, plinthW, plinthD, postW, postD, postX,
    boardBotY, boardCenterY, boardTopY, postBaseY, postTopY, postH,
    roofW, roofD, roofPitchH, roofBaseY,
    corkBackZ, corkThick, corkSurfaceZ,
    doorW, doorH, doorRailW, doorThick, doorHingeX, doorHingeZ,
    lanternX, lanternAnchorY, lanternCenterY, hasRoofAndLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_board_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
  const matDarkWood = makeMat('mat_board_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.78, metalness: 0.02 });
  const matCork = makeMat('mat_board_cork', 'primary_surface', { color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork' });
  const matStone = makeMat('mat_board_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matRoof = makeMat('mat_board_roof', 'secondary_trim', { color: pal.roof, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'roof_tiles' });
  const matIron = makeMat('mat_board_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
  const matPaper = makeMat('mat_board_paper', 'cloth_accent', { color: '#F7ECD5', roughness: 0.84, metalness: 0.0 });
  const matPaperAlt = makeMat('mat_board_paper_alt', 'cloth_accent', { color: '#EAD8B4', roughness: 0.85, metalness: 0.0 });
  const matSeal = makeMat('mat_board_seal', 'cloth_accent', { color: pal.seal, roughness: 0.44, metalness: 0.04 });
  const matPinBlue = makeMat('mat_board_pin_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.42, metalness: 0.05 });
  const matGlass = makeMat('mat_board_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_board_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_dark_wood) matByName.mat_board_dark_wood.color.set(p.darkWood);
    if (matByName.mat_board_roof) matByName.mat_board_roof.color.set(p.roof);
    if (matByName.mat_board_cork) matByName.mat_board_cork.color.set(p.cork);
    if (matByName.mat_board_stone) matByName.mat_board_stone.color.set(p.stone);
    if (matByName.mat_board_iron) matByName.mat_board_iron.color.set(p.iron);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_seal) matByName.mat_board_seal.color.set(p.seal);
    if (matByName.mat_board_glow) {
      matByName.mat_board_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_board_glow, gHex, 1.65);
    }
  });

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, smooth, 0.88));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.82, 0.042 * S, L.plinthD * 0.82, 0.010 * S, 1, smooth));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, smooth));
  const postBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.044 * S, L.postD + 0.022 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const plinth = markNamedPart(makeMesh(`stone_plinth_${tag}`, plinthBaseGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCap = makeMesh(`stone_plinth_cap_${tag}`, plinthCapGeo, matStone);
    plinthCap.position.set(px, L.plinthH + 0.014 * S, 0);
    animGroup.add(plinthCap);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matDarkWood));
    post.position.set(px, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const bandBot = makeMesh(`post_iron_band_bot_${tag}`, postBandGeo, matIron);
    bandBot.position.set(px, L.plinthH + 0.08 * S, 0);
    animGroup.add(bandBot);

    const bandTop = makeMesh(`post_iron_band_top_${tag}`, postBandGeo, matIron);
    bandTop.position.set(px, L.boardTopY - 0.05 * S, 0);
    animGroup.add(bandTop);

    makeStrutBetween(
      `knee_brace_${tag}`,
      [px - sx * (L.postW * 0.38), L.boardBotY - 0.24 * S, 0],
      [px - sx * (L.postW * 0.5 + 0.19 * S), L.boardBotY + 0.01 * S, 0],
      0.026 * S, matDarkWood, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthBaseGeo.dispose(); plinthCapGeo.dispose(); postGeo.dispose(); postBandGeo.dispose();

  const crossbeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.6, 0.072 * S, 0.068 * S, 0.012 * S, 1, smooth));
  const crossbeam = markNamedPart(makeMesh('lower_crossbeam', crossbeamGeo, matDarkWood));
  crossbeam.position.set(0, L.boardBotY - 0.34 * S, 0);
  animGroup.add(crossbeam);
  crossbeamGeo.dispose();

  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.borderW, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('board_cabinet', cabinetGeo, matWood));
  cabinetMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const corkGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, L.corkThick, 0.004 * S, 1, 2.4);
  const corkMesh = markNamedPart(makeMesh('cork_backing', corkGeo, matCork));
  corkMesh.position.set(0, L.boardCenterY, L.corkBackZ + L.corkThick * 0.5);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.016 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const brk = makeMesh(`cabinet_bracket_${tag}`, cornerBracketGeo, matIron);
      brk.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S), 0);
      animGroup.add(brk);

      const rvF = makeMesh(`cabinet_rivet_f_${tag}`, rivetGeo, matBrass);
      rvF.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S), L.boardD * 0.5 + 0.012 * S);
      animGroup.add(rvF);

      const rvB = makeMesh(`cabinet_rivet_b_${tag}`, rivetGeo, matBrass);
      rvB.position.set(sx * (L.boardW * 0.5 - 0.036 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.036 * S), -L.boardD * 0.5 - 0.012 * S);
      animGroup.add(rvB);
    }
  }
  cornerBracketGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.04 * S, 0.048 * S, L.boardD + 0.095 * S, 0.010 * S, 2, smooth));
  const ledgeMesh = markNamedPart(makeMesh('front_flyer_ledge', ledgeGeo, matDarkWood));
  ledgeMesh.position.set(0, L.boardBotY - 0.018 * S, 0.036 * S);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const rScroll = 0.022 * S;
  const scrollGeo = makeLatheProfile([
    [0, -0.14 * S], [rScroll, -0.14 * S], [rScroll * 0.92, -0.06 * S],
    [rScroll * 0.92, 0.06 * S], [rScroll, 0.14 * S], [0, 0.14 * S]
  ], 12);
  const scrollMesh = makeMesh('ledge_parchment_scroll', scrollGeo, matPaperAlt);
  scrollMesh.rotation.z = -Math.PI * 0.5;
  scrollMesh.rotation.y = 0.14;
  scrollMesh.position.set(L.boardW * 0.24, L.boardBotY + 0.024 * S, L.boardD * 0.5 + 0.042 * S);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const scrollTieGeo = new THREE.TorusGeometry(rScroll + 0.003 * S, 0.005 * S, 6, 12);
  const scrollTie = makeMesh('ledge_scroll_ribbon', scrollTieGeo, matSeal);
  scrollTie.rotation.y = Math.PI * 0.5 + 0.14;
  scrollTie.position.copy(scrollMesh.position);
  animGroup.add(scrollTie);
  scrollTieGeo.dispose();

  const headerPts = [
    [-L.boardW * 0.36, -0.068 * S],
    [L.boardW * 0.36, -0.068 * S],
    [L.boardW * 0.32, 0.056 * S],
    [0, 0.092 * S],
    [-L.boardW * 0.32, 0.056 * S]
  ];
  const headerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headerPts, 0.044 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const headerMesh = markNamedPart(makeMesh('header_sign_plaque', headerGeo, matDarkWood));
  headerMesh.position.set(0, L.boardTopY + 0.052 * S, 0.010 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_header_title_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2514';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOTICE BOARD', w * 0.5, h * 0.53, w - 48);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('header_title_decal', headerMesh, matHeaderDecal, [L.boardW * 0.58, 0.102 * S], {
    face: '+z',
    offsetUV: [0, -0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.boardH - 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (const [bi, bx] of [[1, -L.boardW * 0.30], [2, 0], [3, L.boardW * 0.30]]) {
    const batten = makeMesh(`rear_batten_${bi}`, battenGeo, matDarkWood);
    batten.position.set(bx, L.boardCenterY, -L.boardD * 0.5 - 0.008 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.10 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const [ri, ry] of [[1, L.boardCenterY + L.boardH * 0.26], [2, L.boardCenterY - L.boardH * 0.26]]) {
    const bar = makeMesh(`rear_brace_${ri}`, rearBarGeo, matWood);
    bar.position.set(0, ry, -L.boardD * 0.5 - 0.022 * S);
    animGroup.add(bar);
  }
  rearBarGeo.dispose();

  const matHeroFlyer = makeCanvasDecal('mat_flyer_proclamation', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF0D9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#B8333E';
    ctx2d.fillRect(22, 24, w - 44, 42);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOWN NOTICE', w * 0.5, 46, w - 60);
    ctx2d.fillStyle = '#4A3525';
    for (let li = 0; li < 6; li++) {
      const lw = li === 5 ? w * 0.48 : w - 64;
      ctx2d.fillRect(32, 92 + li * 26, lw, 10);
    }
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.74, h * 0.80, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 320, roughness: 0.78, metalness: 0.0 });

  const matQuestFlyer = makeCanvasDecal('mat_flyer_quest', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FESTIVAL!', w * 0.5, 44, w - 40);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 134, 42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5A4332';
    ctx2d.fillRect(34, 198, w - 68, 10);
    ctx2d.fillRect(52, 220, w - 104, 10);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });

  const flyersSpec = [
    { id: 'hero',  xF: -0.24, yF:  0.14, w: 0.25 * S, h: 0.31 * S, rotZ:  0.04, mat: matPaper,    pinMat: matSeal,    decal: matHeroFlyer },
    { id: 'quest', xF:  0.22, yF:  0.16, w: 0.23 * S, h: 0.24 * S, rotZ: -0.05, mat: matPaperAlt, pinMat: matPinBlue, decal: matQuestFlyer },
    { id: 'note1', xF: -0.26, yF: -0.24, w: 0.21 * S, h: 0.20 * S, rotZ: -0.06, mat: matPaperAlt, pinMat: matBrass,   decal: null },
    { id: 'note2', xF:  0.02, yF: -0.20, w: 0.20 * S, h: 0.22 * S, rotZ:  0.03, mat: matPaper,    pinMat: matSeal,    decal: null },
    { id: 'note3', xF:  0.27, yF: -0.23, w: 0.19 * S, h: 0.18 * S, rotZ:  0.07, mat: matPaper,    pinMat: matPinBlue, decal: null }
  ];

  const rPin = 0.013 * S;
  const pinGeo = new THREE.SphereGeometry(rPin, 8, 6);
  for (const [fi, f] of flyersSpec.entries()) {
    const fw = Math.min(f.w, L.innerW * 0.30);
    const fh = Math.min(f.h, L.innerH * 0.42);
    const fx = f.xF * L.innerW;
    const fy = L.boardCenterY + f.yF * L.innerH;
    const fz = L.corkSurfaceZ + 0.004 * S + fi * 0.0012 * S;

    const sheetGeo = makeRoundedBox(fw, fh, 0.006 * S, 0.002 * S, 1, 2.2);
    const sheet = makeMesh(`pinned_flyer_${f.id}`, sheetGeo, f.mat);
    sheet.position.set(fx, fy, fz);
    sheet.rotation.z = f.rotZ;
    animGroup.add(sheet);
    sheetGeo.dispose();

    if (f.decal) {
      mountSurfaceDecal(`flyer_decal_${f.id}`, sheet, f.decal, [fw * 0.92, fh * 0.92], {
        face: '+z',
        surfaceOffset: 0.0025 * S,
        parent: animGroup
      });
    }

    const pin = makeMesh(`flyer_pin_${f.id}`, pinGeo, f.pinMat);
    pin.position.set(fx - Math.sin(f.rotZ) * (fh * 0.38), fy + Math.cos(f.rotZ) * (fh * 0.38), fz + 0.008 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.boardCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const railHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorRailW, L.doorThick, 0.006 * S, 1, smooth));
  const railVertLen = L.doorH - L.doorRailW * 2 - 0.002 * S;
  const railVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorRailW, railVertLen, L.doorThick, 0.006 * S, 1, smooth));

  const doorTop = markNamedPart(makeMesh('door_frame_top', railHorizGeo, matDarkWood));
  doorTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorRailW * 0.5, 0);
  doorOffset.add(doorTop);

  const doorBot = makeMesh('door_frame_bot', railHorizGeo, matDarkWood);
  doorBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorRailW * 0.5, 0);
  doorOffset.add(doorBot);

  const doorStileL = makeMesh('door_stile_l', railVertGeo, matDarkWood);
  doorStileL.position.set(L.doorRailW * 0.5, 0, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('door_stile_r', railVertGeo, matDarkWood);
  doorStileR.position.set(L.doorW - L.doorRailW * 0.5, 0, 0);
  doorOffset.add(doorStileR);
  railHorizGeo.dispose(); railVertGeo.dispose();

  const glassGeo = makeRoundedBox(L.doorW - L.doorRailW * 1.9, L.doorH - L.doorRailW * 1.9, 0.008 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('door_glass_pane', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hng = makeMesh(`door_hinge_strap_${hi}`, hingeGeo, matIron);
    hng.position.set(0.022 * S, hy, L.doorThick * 0.5 + 0.004 * S);
    doorOffset.add(hng);
  }
  hingeGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, 0.034 * S, 0.008 * S, 1, 2.6));
  const doorHandle = markNamedPart(makeMesh('door_brass_handle', handleGeo, matBrass));
  doorHandle.position.set(L.doorW - L.doorRailW * 0.5, 0, L.doorThick * 0.5 + 0.016 * S);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  if (L.hasRoofAndLantern) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.048 * S, 0.042 * S, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_shingle_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.03 * S, 0.064 * S, 0.072 * S, 0.014 * S, 2, smooth));
    const ridgeMesh = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matDarkWood));
    ridgeMesh.position.set(0, L.roofBaseY + L.roofPitchH + 0.022 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.roofD * 0.36, 0], [L.roofD * 0.36, 0], [0, L.roofPitchH * 0.86]
    ], 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
      gable.position.set(sx * L.postX, L.roofBaseY + 0.01 * S, 0);
      animGroup.add(gable);

      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `eave_corbel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * L.postX, L.postTopY - 0.16 * S, sz * (L.postD * 0.35)],
          [sx * L.postX, L.roofBaseY + 0.02 * S, sz * (L.roofD * 0.34)],
          0.022 * S, matDarkWood, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    gableGeo.dispose();

    const bracketPts = [
      [L.postX + L.postW * 0.35, L.lanternAnchorY, 0],
      [L.postX + L.postW * 0.5 + 0.14 * S, L.lanternAnchorY + 0.03 * S, 0],
      [L.lanternX, L.lanternAnchorY + 0.01 * S, 0],
      [L.lanternX, L.lanternAnchorY - 0.03 * S, 0]
    ];
    const armGeo = makeTaperedTube(bracketPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.010 * S], 14, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_iron_bracket', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [L.postX + L.postW * 0.35, L.lanternAnchorY - 0.15 * S, 0],
      [L.postX + L.postW * 0.5 + 0.15 * S, L.lanternAnchorY + 0.01 * S, 0],
      0.010 * S, matIron, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      'lantern_chain_link',
      [L.lanternX, L.lanternAnchorY - 0.02 * S, 0],
      [L.lanternX, L.lanternCenterY + 0.11 * S, 0],
      0.008 * S, matIron, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const rLantern = 0.072 * S;
    const capGeo = makeLatheProfile([
      [0, 0.115 * S], [0.024 * S, 0.105 * S], [rLantern * 1.15, 0.068 * S],
      [rLantern * 1.02, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const lCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lCap.position.set(L.lanternX, L.lanternCenterY, 0);
    animGroup.add(lCap);
    capGeo.dispose();

    const baseLanternGeo = makeLatheProfile([
      [0, -0.105 * S], [0.022 * S, -0.095 * S], [rLantern * 1.05, -0.068 * S],
      [rLantern * 0.96, -0.056 * S], [0, -0.056 * S]
    ], 10);
    const lBase = makeMesh('lantern_brass_base', baseLanternGeo, matBrass);
    lBase.position.set(L.lanternX, L.lanternCenterY, 0);
    animGroup.add(lBase);
    baseLanternGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, -0.058 * S], [rLantern * 0.84, -0.058 * S], [rLantern * 0.90, 0.0],
      [rLantern * 0.86, 0.058 * S], [0, 0.058 * S]
    ], 10);
    const lGlass = makeMesh('lantern_glass_housing', lGlassGeo, matGlass, false);
    lGlass.position.set(L.lanternX, L.lanternCenterY, 0);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    flameMesh.scale.set(0.85, 1.35, 0.85);
    flameMesh.position.set(L.lanternX, L.lanternCenterY, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    for (let mi = 0; mi < 4; mi++) {
      const ang = mi * Math.PI * 0.5 + Math.PI * 0.25;
      const mx = L.lanternX + Math.cos(ang) * rLantern * 0.94;
      const mz = Math.sin(ang) * rLantern * 0.94;
      makeStrutBetween(
        `lantern_mullion_${mi + 1}`,
        [mx, L.lanternCenterY - 0.062 * S, mz],
        [mx, L.lanternCenterY + 0.062 * S, mz],
        0.006 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  } else {
    const finialGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.024 * S], [0.034 * S, 0.036 * S],
      [0.052 * S, 0.068 * S], [0.044 * S, 0.098 * S], [0.018 * S, 0.118 * S], [0, 0.122 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`post_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      fin.position.set(sx * L.postX, L.postTopY - 0.008 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.boardCenterY, L.corkSurfaceZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.25, L.boardCenterY + L.innerH * 0.16, L.corkSurfaceZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.25, L.boardCenterY + L.innerH * 0.16, L.corkSurfaceZ + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.hasRoofAndLantern ? (L.roofBaseY + L.roofPitchH + 0.054 * S) : (L.boardTopY + 0.14 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_notice_board',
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