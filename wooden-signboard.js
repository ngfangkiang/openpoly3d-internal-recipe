// Asset: wooden_signboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cantilevered stylized wooden signboard with stone plinth, swinging timber board, painted dual-sided decals, shingle cap, optional lower arrow plank & hanging brass lantern.

export const meta = {
  id: 'wooden_signboard',
  name: 'Wooden Signboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['signboard', 'wooden', 'signpost', 'village', 'tavern', 'lantern', 'wayfinder', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial cap of the main timber post for small birds, charms, or status VFX',
    slot_1: 'Outer crossbeam hook for hanging a lantern, wreath, or small prop',
    wall_mount: 'Front face of the main timber post for attaching flyers, posters, or torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'village_oak',
      options: ['village_oak', 'tavern_walnut', 'alpine_cedar']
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
      step: 0.05
    },
    boardCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Village Timber Signpost',
      values: { colorway: 'village_oak', accentColor: '', postHeight: 2.55, boardCount: 1, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Marker',
      values: { colorway: 'alpine_cedar', accentColor: '', postHeight: 2.20, boardCount: 1, hasLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Tavern Double Sign',
      values: { colorway: 'tavern_walnut', accentColor: '', postHeight: 3.10, boardCount: 2, hasLantern: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Sign',
      values: { colorway: 'tavern_walnut', accentColor: '#FF9E2C', postHeight: 2.65, boardCount: 1, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Board Wayfinder',
      values: { colorway: 'alpine_cedar', accentColor: '#00E5FF', postHeight: 2.80, boardCount: 2, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_direction_post',
    'wrought_iron_street_lamp',
    'village_notice_board',
    'cobblestone_planter_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFlaredRoof,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['village_oak', 'tavern_walnut', 'alpine_cedar'], 'village_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.10, 2.55);
  const boardCount = clampInt(options.boardCount, 1, 2, 1);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, boardCount, hasLantern, nightMode, scale: scaleVal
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
    village_oak: {
      wood: '#9C6B3F',
      darkWood: '#6A4423',
      stone: '#7A828E',
      iron: '#3A414A',
      brass: '#D4A24C',
      glow: '#FF9E2C',
      boardBg: '#F3E5C8',
      boardInk: '#4A2E16',
      boardTitle: 'MARKET',
      boardSub: 'VILLAGE SQUARE'
    },
    tavern_walnut: {
      wood: '#7A4C2A',
      darkWood: '#4E2E18',
      stone: '#6B727D',
      iron: '#323842',
      brass: '#E0AE4E',
      glow: '#FFB347',
      boardBg: '#EAD5B0',
      boardInk: '#3D2210',
      boardTitle: 'TAVERN',
      boardSub: 'WARM HEARTH'
    },
    alpine_cedar: {
      wood: '#B07B4A',
      darkWood: '#734B28',
      stone: '#87919E',
      iron: '#434C57',
      brass: '#C99A49',
      glow: '#00E5FF',
      boardBg: '#F6EFE0',
      boardInk: '#2E3A2F',
      boardTitle: 'TRAILHEAD',
      boardSub: 'PINE RIDGE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.village_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const plinthBotW = 0.56 * S;
  const plinthBotH = 0.14 * S;
  const plinthTopW = 0.42 * S;
  const plinthTopH = 0.12 * S;
  const plinthTopY = plinthBotH + plinthTopH - 0.012 * S;

  const postOffsetX = 0.32 * S;
  const postX = -postOffsetX;
  const postW = 0.165 * S;
  const postH = postHeight * S - plinthTopY;
  const postTopY = plinthTopY + postH;

  const armY = postTopY - 0.25 * S;
  const armH = 0.125 * S;
  const armD = 0.125 * S;
  const armLeftX = postX - 0.22 * S;
  const armRightX = hasLantern ? (0.98 * S) : (0.76 * S);
  const armLen = armRightX - armLeftX;
  const armCenterX = (armLeftX + armRightX) * 0.5;

  const boardW = 0.78 * S;
  const boardH = 0.50 * S;
  const boardD = 0.056 * S;
  const boardCenterX = 0.22 * S;
  const chainLen = 0.14 * S;
  const chainTopY = armY - armH * 0.5;

  const roofW = boardW + 0.18 * S;
  const roofD = 0.36 * S;
  const roofPitchH = 0.16 * S;
  const roofBaseY = armY + armH * 0.5 + 0.025 * S;

  const lanternX = armRightX - 0.09 * S;
  const lanternChainLen = 0.13 * S;
  const lanternBodyH = 0.23 * S;
  const lanternBodyW = 0.16 * S;

  const lowerSignY = Math.max(plinthTopY + 0.58 * S, armY - 1.02 * S);
  const lowerSignW = 0.66 * S;
  const lowerSignH = 0.19 * S;
  const lowerSignD = 0.044 * S;

  const L = strictLayout({
    S, smooth,
    plinthBotW, plinthBotH, plinthTopW, plinthTopH, plinthTopY,
    postOffsetX, postX, postW, postH, postTopY,
    armY, armH, armD, armLeftX, armRightX, armLen, armCenterX,
    boardW, boardH, boardD, boardCenterX, chainLen, chainTopY,
    roofW, roofD, roofPitchH, roofBaseY,
    lanternX, lanternChainLen, lanternBodyH, lanternBodyW,
    lowerSignY, lowerSignW, lowerSignH, lowerSignD
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_sign_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.70, metalness: 0.04, microKind: 'wood', weathering: 'subtle'
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.village_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_dark_wood) matByName.mat_sign_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Stone Plinth Base & Wrought-Iron Foot Straps
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.022 * S, 2, L.smooth, 0.94));
  const plinthBot = markNamedPart(makeMesh('sign_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(L.postX, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.020 * S, 2, L.smooth, 0.90));
  const plinthTop = markNamedPart(makeMesh('sign_plinth_collar', plinthTopGeo, matStone));
  plinthTop.position.set(L.postX, L.plinthBotH + L.plinthTopH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const baseStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.22 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const footAnchorDirs = [
    { tag: 'f', x: 0, z: 1, ry: 0 },
    { tag: 'b', x: 0, z: -1, ry: 0 },
    { tag: 'l', x: 1, z: 0, ry: Math.PI * 0.5 },
    { tag: 'r', x: -1, z: 0, ry: Math.PI * 0.5 }
  ];
  for (const dir of footAnchorDirs) {
    const strap = makeMesh(`post_foot_strap_${dir.tag}`, baseStrapGeo, matIron);
    strap.position.set(
      L.postX + dir.x * (L.postW * 0.5 + 0.008 * S),
      L.plinthTopY + 0.09 * S,
      dir.z * (L.postW * 0.5 + 0.008 * S)
    );
    strap.rotation.y = dir.ry;
    animGroup.add(strap);

    const rv = makeMesh(`post_foot_rivet_${dir.tag}`, rivetGeo, matBrass);
    rv.position.set(
      L.postX + dir.x * (L.postW * 0.5 + 0.020 * S),
      L.plinthTopY + 0.145 * S,
      dir.z * (L.postW * 0.5 + 0.020 * S)
    );
    animGroup.add(rv);
  }
  baseStrapGeo.dispose();

  // 2. Main Timber Post, Structural Collars & Finial Cap
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.04 * S, L.postW, 0.022 * S, 2, L.smooth, 0.90);
  const postMesh = markNamedPart(makeMesh('sign_main_post', postGeo, matWood));
  postMesh.position.set(L.postX, L.plinthTopY + L.postH * 0.5 - 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.055 * S, L.postW + 0.024 * S, 0.008 * S, 1, 2.6));
  for (const [ci, cy] of [[1, L.armY + 0.11 * S], [2, L.armY - 0.48 * S]]) {
    const collar = makeMesh(`post_iron_collar_${ci}`, collarGeo, matIron);
    collar.position.set(L.postX, cy, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const capBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.075 * S, 0.055 * S, L.postW + 0.075 * S, 0.012 * S, 2, L.smooth, 0.86));
  const capBase = markNamedPart(makeMesh('post_finial_cap', capBaseGeo, matDarkWood));
  capBase.position.set(L.postX, L.postTopY + 0.018 * S, 0);
  animGroup.add(capBase);
  capBaseGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.025 * S],
    [0.028 * S, 0.055 * S],
    [0.046 * S, 0.095 * S],
    [0.042 * S, 0.130 * S],
    [0.014 * S, 0.165 * S],
    [0, 0.185 * S]
  ], 12);
  const finial = markNamedPart(makeMesh('post_brass_finial', finialGeo, matBrass));
  finial.position.set(L.postX, L.postTopY + 0.042 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Cantilevered Crossbeam, Diagonal Knee Brace & Mini Shingle Roof
  const armGeo = makeRoundedBox(L.armLen, L.armH, L.armD, 0.018 * S, 2, L.smooth);
  const armMesh = markNamedPart(makeMesh('sign_crossbeam', armGeo, matWood));
  armMesh.position.set(L.armCenterX, L.armY, 0);
  animGroup.add(armMesh);
  armGeo.dispose();

  const armEndCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.armH + 0.022 * S, L.armD + 0.022 * S, 0.008 * S, 1, 2.6));
  const armCapL = makeMesh('crossbeam_cap_l', armEndCapGeo, matIron);
  armCapL.position.set(L.armLeftX + 0.012 * S, L.armY, 0);
  animGroup.add(armCapL);
  const armCapR = makeMesh('crossbeam_cap_r', armEndCapGeo, matIron);
  armCapR.position.set(L.armRightX - 0.012 * S, L.armY, 0);
  animGroup.add(armCapR);
  armEndCapGeo.dispose();

  makeStrutBetween(
    'sign_knee_brace',
    [L.postX + L.postW * 0.35, L.armY - 0.44 * S, 0],
    [L.postX + 0.46 * S, L.armY - L.armH * 0.30, 0],
    [0.042 * S, 0.038 * S],
    matDarkWood,
    { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
  );

  const rafterGeo = makeRoundedBox(0.055 * S, 0.075 * S, 0.095 * S, 0.008 * S, 1, 2.5);
  for (const [ri, rx] of [[1, L.boardCenterX - L.boardW * 0.32], [2, L.boardCenterX + L.boardW * 0.32]]) {
    const rafter = makeMesh(`roof_rafter_${ri}`, rafterGeo, matDarkWood);
    rafter.position.set(rx, L.armY + L.armH * 0.5 + 0.022 * S, 0);
    animGroup.add(rafter);
  }
  rafterGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.036 * S, 0.12, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('sign_shingle_roof', roofGeo, matDarkWood));
  roofMesh.position.set(L.boardCenterX, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.03 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const ridgeBeam = makeMesh('sign_roof_ridge', ridgeBeamGeo, matIron);
  ridgeBeam.position.set(L.boardCenterX, L.roofBaseY + L.roofPitchH + 0.012 * S, 0);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  // 4. Swinging Wooden Signboard Pivot, Chains, Framed Plank & Dual-Sided Decals
  const signPivot = markNamedPart(mountPivotAtLocal('sign_board_pivot', animGroup, [L.boardCenterX, L.chainTopY, 0], {
    role: 'hanging_sign',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    idleMotion: { swayAmpDeg: 3.0, swayHz: 0.42 }
  }));

  const boardLocalY = -(L.chainLen + L.boardH * 0.5);
  const chainOffsetX = L.boardW * 0.34;
  const linkGeo = new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 8, 12);

  for (const [ci, sx] of [[1, -1], [2, 1]]) {
    const cx = sx * chainOffsetX;
    makeStrutBetween(
      `sign_chain_rod_${ci}`,
      [cx, 0.022 * S, 0],
      [cx, -L.chainLen - 0.018 * S, 0],
      [0.009 * S, 0.009 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: signPivot }
    );

    const ringTop = makeMesh(`sign_chain_ring_top_${ci}`, linkGeo, matIron);
    ringTop.position.set(cx, -0.028 * S, 0);
    signPivot.add(ringTop);

    const ringBot = makeMesh(`sign_chain_ring_bot_${ci}`, linkGeo, matIron);
    ringBot.position.set(cx, -L.chainLen + 0.022 * S, 0);
    ringBot.rotation.y = Math.PI * 0.5;
    signPivot.add(ringBot);
  }
  linkGeo.dispose();

  const boardPlankGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.014 * S, 2, L.smooth);
  const boardPlank = markNamedPart(makeMesh('sign_board_plank', boardPlankGeo, matWood));
  boardPlank.position.set(0, boardLocalY, 0);
  signPivot.add(boardPlank);
  boardPlankGeo.dispose();

  const frameRailHGeo = makeRoundedBox(L.boardW + 0.044 * S, 0.046 * S, L.boardD + 0.022 * S, 0.008 * S, 1, 2.5);
  const frameRailVGeo = makeRoundedBox(0.046 * S, L.boardH - 0.044 * S, L.boardD + 0.022 * S, 0.008 * S, 1, 2.5);
  for (const [fi, sy] of [[1, 1], [2, -1]]) {
    const railH = makeMesh(`sign_frame_h_${fi}`, frameRailHGeo, matDarkWood);
    railH.position.set(0, boardLocalY + sy * (L.boardH * 0.5 - 0.004 * S), 0);
    signPivot.add(railH);
  }
  for (const [fi, sx] of [[1, -1], [2, 1]]) {
    const railV = makeMesh(`sign_frame_v_${fi}`, frameRailVGeo, matDarkWood);
    railV.position.set(sx * (L.boardW * 0.5 - 0.004 * S), boardLocalY, 0);
    signPivot.add(railV);
  }
  frameRailHGeo.dispose();
  frameRailVGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.boardD + 0.036 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const corner = makeMesh(`sign_corner_${tag}`, cornerBracketGeo, matIron);
      corner.position.set(sx * (L.boardW * 0.5 - 0.012 * S), boardLocalY + sy * (L.boardH * 0.5 - 0.012 * S), 0);
      signPivot.add(corner);

      for (const sz of [-1, 1]) {
        const crv = makeMesh(`sign_corner_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        crv.position.set(
          sx * (L.boardW * 0.5 - 0.012 * S),
          boardLocalY + sy * (L.boardH * 0.5 - 0.012 * S),
          sz * (L.boardD * 0.5 + 0.021 * S)
        );
        signPivot.add(crv);
      }
    }
  }
  cornerBracketGeo.dispose();

  const matBoardDecal = makeCanvasDecal('mat_sign_board_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.darkWood;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 64, 20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.boardInk;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 64, 9, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.boardInk;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText(pal.boardTitle, w * 0.5, h * 0.55, w - 88);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(pal.boardSub, w * 0.5, h * 0.78, w - 96);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('sign_decal_front', boardPlank, matBoardDecal, [L.boardW * 0.84, L.boardH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signPivot
  });
  mountSurfaceDecal('sign_decal_back', boardPlank, matBoardDecal, [L.boardW * 0.84, L.boardH * 0.78], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: signPivot
  });

  // 5. Optional Second Lower Directional Arrow Board (Structure Knob)
  if (boardCount >= 2) {
    const hw = L.lowerSignW * 0.5;
    const hh = L.lowerSignH * 0.5;
    const tipX = hw + 0.13 * S;
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-hw, hh], [hw, hh], [tipX, 0], [hw, -hh], [-hw, -hh]],
      L.lowerSignD, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const arrowBoard = markNamedPart(makeMesh('sign_lower_arrow', arrowGeo, matWood));
    const tiltYaw = (rand() - 0.5) * 0.06;
    arrowBoard.position.set(L.postX + 0.18 * S, L.lowerSignY, L.postW * 0.5 + L.lowerSignD * 0.5 + 0.008 * S);
    arrowBoard.rotation.set(0, tiltYaw, 0.025);
    animGroup.add(arrowBoard);
    arrowGeo.dispose();

    const mountClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.058 * S, L.postW + 0.028 * S, 0.008 * S, 1, 2.6));
    const mountClamp = makeMesh('lower_arrow_clamp', mountClampGeo, matIron);
    mountClamp.position.set(L.postX, L.lowerSignY, 0);
    animGroup.add(mountClamp);
    mountClampGeo.dispose();

    for (const [ri, ry] of [[1, 0.042 * S], [2, -0.042 * S]]) {
      const arv = makeMesh(`lower_arrow_rivet_${ri}`, rivetGeo, matBrass);
      arv.position.set(L.postX, L.lowerSignY + ry, L.postW * 0.5 + L.lowerSignD + 0.014 * S);
      animGroup.add(arv);
    }

    const matArrowDecal = makeCanvasDecal('mat_arrow_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.boardBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.darkWood;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.boardInk;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.fillText('TOWN ->', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 96, roughness: 0.62, metalness: 0.05 });

    mountSurfaceDecal('lower_arrow_decal_front', arrowBoard, matArrowDecal, [L.lowerSignW * 0.72, L.lowerSignH * 0.68], {
      face: '+z',
      offsetUV: [-0.04 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Optional Hanging Brass Lantern Assembly (Structure Knob + Night Luminaire)
  if (hasLantern) {
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.chainTopY, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-15, 15], z: [-15, 15] },
      idleMotion: { swayAmpDeg: 4.2, swayHz: 0.55 }
    }));

    makeStrutBetween(
      'lantern_chain',
      [0, 0.022 * S, 0],
      [0, -L.lanternChainLen - 0.015 * S, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.010 * S, radialSeg: 8, parent: lanternPivot }
    );

    const capTopY = -L.lanternChainLen;
    const capGeo = makeLatheProfile([
      [0, 0.045 * S],
      [0.024 * S, 0.032 * S],
      [0.044 * S, 0.012 * S],
      [0.105 * S, -0.025 * S],
      [0.112 * S, -0.042 * S],
      [0, -0.042 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanternCap.position.set(0, capTopY, 0);
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const bodyCenterY = capTopY - 0.042 * S - L.lanternBodyH * 0.5;
    const baseTrayY = capTopY - 0.042 * S - L.lanternBodyH;

    const baseTrayGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.088 * S, -0.022 * S],
      [0.048 * S, -0.042 * S],
      [0.018 * S, -0.062 * S],
      [0, -0.072 * S]
    ], 8);
    const baseTray = makeMesh('lantern_brass_base', baseTrayGeo, matBrass);
    baseTray.position.set(0, baseTrayY, 0);
    lanternPivot.add(baseTray);
    baseTrayGeo.dispose();

    const glassGeo = makeRoundedBox(L.lanternBodyW * 0.84, L.lanternBodyH - 0.012 * S, L.lanternBodyW * 0.84, 0.014 * S, 1, 2.4);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false));
    glassMesh.position.set(0, bodyCenterY, 0);
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    const mullionHalf = L.lanternBodyW * 0.45;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * mullionHalf, capTopY - 0.036 * S, sz * mullionHalf],
          [sx * mullionHalf * 0.90, baseTrayY + 0.004 * S, sz * mullionHalf * 0.90],
          [0.0085 * S, 0.0085 * S],
          matIron,
          { embed: 0.010 * S, radialSeg: 6, parent: lanternPivot }
        );
      }
    }

    const rFlame = 0.038 * S;
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rFlame, 0)));
    const flameCore = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matLanternCore, false));
    flameCore.position.set(0, bodyCenterY - 0.015 * S, 0);
    flameCore.scale.set(0.82, 1.38, 0.82);
    lanternPivot.add(flameCore);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [L.postX, L.postTopY + 0.225 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.chainTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [L.postX, L.plinthTopY + L.postH * 0.46, L.postW * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthBot, plinthTop, postMesh], {
    name: 'col_sign_post',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([armMesh, roofMesh, boardPlank], {
    name: 'col_sign_canopy_board',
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