// Asset: wooden_board_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop (luminaire_signage) | Rig: static_diorama
// Sculpted twin-post town & market notice board sign with swinging panel, shelter roof, and brass lantern

export const meta = {
  id: 'wooden_board_sign',
  name: 'Wooden Board Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['sign', 'board', 'signage', 'notice_board', 'wood', 'lantern', 'market', 'town'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ridge or crossbeam center for perched birds, flags, or small props',
    wall_mount: 'Front board surface anchor for pinned posters, quest flyers, or emblems',
    slot_1: 'Front stone plinth ledge for resting small props, chalk, or offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cozy_oak',
      options: ['cozy_oak', 'slate_tavern', 'coastal_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    hasShelterRoof: {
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
      label: 'Cozy Oak Market Sign',
      values: { colorway: 'cozy_oak', accentColor: '', boardWidth: 1.24, hasShelterRoof: true, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Signpost',
      values: { colorway: 'coastal_pine', accentColor: '', boardWidth: 0.90, hasShelterRoof: false, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tavern Notice Board',
      values: { colorway: 'slate_tavern', accentColor: '', boardWidth: 1.65, hasShelterRoof: true, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Sign',
      values: { colorway: 'slate_tavern', accentColor: '#FF9E2C', boardWidth: 1.28, hasShelterRoof: true, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Wayfinder Board',
      values: { colorway: 'cozy_oak', accentColor: '#00E5FF', boardWidth: 1.40, hasShelterRoof: false, hasLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hanging_tavern_sign',
    'wooden_direction_signpost',
    'sidewalk_chalkboard_aframe',
    'brass_street_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cozy_oak', 'slate_tavern', 'coastal_pine'], 'cozy_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.90, 1.65, 1.24);
  const hasShelterRoof = options.hasShelterRoof !== undefined ? Boolean(options.hasShelterRoof) : true;
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasShelterRoof, hasLantern, nightMode, scale: scaleVal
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
    cozy_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      slate: '#2E343D',
      stone: '#7E8691',
      iron: '#3A414A',
      brass: '#D4A24C',
      paper: '#F4E8CF',
      glow: '#FF9E2C',
      header: 'MARKET SQUARE',
      sub: 'FRESH BREAD • POTIONS • INN'
    },
    slate_tavern: {
      wood: '#6B4830',
      woodDark: '#472F1F',
      slate: '#232830',
      stone: '#666E78',
      iron: '#2E343D',
      brass: '#E2B454',
      paper: '#EFE3C8',
      glow: '#FF9E2C',
      header: 'GOLDEN LANTERN',
      sub: 'WARM HEARTH • ROOMS • ALE'
    },
    coastal_pine: {
      wood: '#B08556',
      woodDark: '#7C5A38',
      slate: '#2A3A44',
      stone: '#8B929A',
      iron: '#3E4852',
      brass: '#C99E52',
      paper: '#F8F0DC',
      glow: '#00E5FF',
      header: 'HARBOR TRAIL',
      sub: 'PIER NORTH • LIGHTHOUSE 2KM'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cozy_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.86 * S;
  const boardD = 0.088 * S;
  const postW = 0.135 * S;
  const postD = 0.135 * S;
  const postSpanX = boardW * 0.5 + 0.14 * S;
  const plinthH = 0.16 * S;
  const plinthCapH = 0.055 * S;
  const plinthW = postSpanX * 2 + postW + 0.34 * S;
  const plinthD = 0.56 * S;
  const postBaseY = plinthH + plinthCapH;
  const postH = 2.08 * S;
  const beamY = postBaseY + postH - 0.12 * S;
  const beamH = 0.13 * S;
  const beamD = 0.155 * S;
  const beamW = postSpanX * 2 + postW + 0.40 * S;
  const beamTopY = beamY + beamH * 0.5;
  const lowerRailY = postBaseY + 0.56 * S;
  const chainDrop = 0.14 * S;
  const boardPivotY = beamY - beamH * 0.42;
  const boardCenterInPivotY = -(chainDrop + boardH * 0.5);
  const roofW = beamW + 0.24 * S;
  const roofD = 0.72 * S;
  const roofPitchH = 0.34 * S;
  const roofSag = 0.032 * S;
  const L = strictLayout({
    S, boardW, boardH, boardD, postW, postD, postSpanX,
    plinthH, plinthCapH, plinthW, plinthD, postBaseY, postH,
    beamY, beamH, beamD, beamW, beamTopY, lowerRailY,
    chainDrop, boardPivotY, boardCenterInPivotY,
    roofW, roofD, roofPitchH, roofSag,
    hasShelterRoof, hasLantern
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matSlate = makeMat('mat_sign_slate', 'primary_surface', {
    color: pal.slate, roughness: 0.82, metalness: 0.02
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_sign_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D6EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cozy_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_paper) matByName.mat_sign_paper.color.set(p.paper);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.65);
    }
  });

  // --- Primary Base: Stepped Stone Plinth ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smooth, taper: 0.93
  }));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.09 * S, L.plinthCapH, L.plinthD - 0.08 * S, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.96
  }));
  const plinthCap = markNamedPart(makeMesh('sign_plinth_cap', plinthCapGeo, matStone));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // --- Primary Timber Frame: Twin Posts, Base Shoes, Crossbeams & Knee Braces ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.94
  }));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.14 * S, L.postD + 0.045 * S, 0.012 * S, {
    segments: 2, smoothness: 2.5
  }));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const eyeletGeo = new THREE.TorusGeometry(0.030 * S, 0.009 * S, 8, 14);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.072 * S, 0.028 * S],
    [0.044 * S, 0.055 * S],
    [0.058 * S, 0.105 * S],
    [0.046 * S, 0.145 * S],
    [0.018 * S, 0.178 * S],
    [0, 0.188 * S]
  ], 12);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;
    const microTilt = (rand() - 0.5) * 0.016;

    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.postBaseY + L.postH * 0.5 - 0.015 * S, 0);
    post.rotation.z = microTilt;
    animGroup.add(post);

    const shoe = makeMesh(`sign_post_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.postBaseY + 0.055 * S, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sign_shoe_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(px, L.postBaseY + 0.068 * S, sz * (L.postD * 0.5 + 0.024 * S));
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `sign_knee_brace_${tag}`,
      [px - sx * (L.postW * 0.42), L.beamY - 0.34 * S, 0],
      [px - sx * 0.32 * S, L.beamY - L.beamH * 0.36, 0],
      [0.028 * S, 0.026 * S],
      matWoodDark,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    const eyelet = makeMesh(`sign_beam_eyelet_${tag}`, eyeletGeo, matIron);
    eyelet.position.set(sx * L.boardW * 0.34, L.boardPivotY, 0);
    animGroup.add(eyelet);

    if (!L.hasShelterRoof) {
      const finial = makeMesh(`sign_post_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(px, L.beamTopY - 0.015 * S, 0);
      animGroup.add(finial);
    }

    if (idx === 0) {
      // Asymmetric town flyer tacked to right-side timber post
      const postFlyerGeo = makeRoundedBox(0.008 * S, 0.24 * S, 0.16 * S, 0.002 * S, 1, 2.4);
      const postFlyer = makeMesh('sign_post_flyer', postFlyerGeo, matPaper);
      postFlyer.position.set(px - L.postW * 0.5 - 0.005 * S, L.postBaseY + 1.05 * S, 0);
      postFlyer.rotation.x = 0.06;
      animGroup.add(postFlyer);
      postFlyerGeo.dispose();

      const pin = makeMesh('sign_post_flyer_pin', boltGeo, matBrass);
      pin.position.set(px - L.postW * 0.5 - 0.012 * S, L.postBaseY + 1.14 * S, 0);
      animGroup.add(pin);
    }
  }
  postGeo.dispose(); shoeGeo.dispose(); boltGeo.dispose(); eyeletGeo.dispose(); finialGeo.dispose();

  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.018 * S, {
    segments: 2, smoothness: smooth
  }));
  const topBeam = markNamedPart(makeMesh('sign_top_beam', topBeamGeo, matWoodDark));
  topBeam.position.set(0, L.beamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX * 2 + 0.04 * S, 0.088 * S, 0.105 * S, 0.014 * S, {
    segments: 2, smoothness: smooth
  }));
  const lowerRail = markNamedPart(makeMesh('sign_lower_rail', lowerRailGeo, matWoodDark));
  lowerRail.position.set(0, L.lowerRailY, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  // --- Optional Pitched Wooden Shelter Roof ---
  if (L.hasShelterRoof) {
    const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.044 * S, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('sign_shelter_roof', roofGeo, matWoodDark));
    roofMesh.position.set(0, L.beamTopY - 0.022 * S, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeY = L.beamTopY - 0.022 * S + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x');
    const ridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.068 * S, 0.082 * S, 0.018 * S, {
      segments: 2, smoothness: smooth
    }));
    const ridgeCap = markNamedPart(makeMesh('sign_roof_ridge_cap', ridgeCapGeo, matWood));
    ridgeCap.position.set(0, ridgeY + 0.016 * S, 0);
    animGroup.add(ridgeCap);
    ridgeCapGeo.dispose();

    const gablePts = [
      [-L.roofD * 0.44, 0],
      [L.roofD * 0.44, 0],
      [0, L.roofPitchH - 0.025 * S]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.042 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`sign_roof_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matWood);
      gable.position.set(sx * (L.postSpanX), L.beamTopY - 0.015 * S, 0);
      animGroup.add(gable);
    }
    gableGeo.dispose();
  }

  // --- Hanging Signboard Assembly (Zeroed Sway Pivot) ---
  const signBoardPivot = markNamedPart(mountPivotAtLocal('sign_board_pivot', animGroup, [0, L.boardPivotY, 0], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.8, swayHz: 0.45 }
  }));
  const signBoardOffset = makeOffsetGroup(signBoardPivot, 'sign_board_offset', { rot: [0, 0, 0] });

  // Twin forged iron hanging chains bridging beam eyelets to signboard top rail
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.boardW * 0.34;
    makeStrutBetween(
      `sign_chain_${tag}`,
      [cx, 0.010 * S, 0],
      [cx, -(L.chainDrop + 0.018 * S), 0],
      [0.014 * S, 0.014 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: signBoardOffset }
    );
    const boardRing = makeMesh(`sign_board_ring_${tag}`, new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12), matIron);
    boardRing.position.set(cx, -L.chainDrop + 0.008 * S, 0);
    signBoardOffset.add(boardRing);
  }

  const boardFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.072 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' });
  const boardFrameMesh = markNamedPart(makeMesh('sign_board_frame', boardFrameGeo, matWood));
  boardFrameMesh.position.set(0, L.boardCenterInPivotY, 0);
  signBoardOffset.add(boardFrameMesh);
  boardFrameGeo.dispose();

  const slateW = L.boardW - 0.152 * S;
  const slateH = L.boardH - 0.152 * S;
  const slateGeo = makeRoundedBox(slateW, slateH, 0.012 * S, 0.003 * S, 1, 2.4);
  const slateMesh = markNamedPart(makeMesh('sign_board_slate', slateGeo, matSlate));
  slateMesh.position.set(0, L.boardCenterInPivotY, L.boardD * 0.5 - 0.020 * S);
  signBoardOffset.add(slateMesh);
  slateGeo.dispose();

  // Rear timber battens for rich back_34 detail
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.12 * S, 0.068 * S, 0.024 * S, 0.008 * S, 1, 2.5));
  for (const [bTag, by] of [['top', L.boardH * 0.30], ['bot', -L.boardH * 0.30]]) {
    const batten = makeMesh(`sign_back_batten_${bTag}`, battenGeo, matWoodDark);
    batten.position.set(0, L.boardCenterInPivotY + by, -L.boardD * 0.5 - 0.006 * S);
    signBoardOffset.add(batten);
  }
  battenGeo.dispose();

  // 4 forged iron corner brackets + domed 1.5x brass rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.016 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bracket = makeMesh(`sign_corner_bracket_${bTag}`, bracketGeo, matIron);
      bracket.position.set(
        sx * (L.boardW * 0.5 - 0.036 * S),
        L.boardCenterInPivotY + sy * (L.boardH * 0.5 - 0.036 * S),
        0
      );
      signBoardOffset.add(bracket);

      const rivet = makeMesh(`sign_corner_rivet_${bTag}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (L.boardW * 0.5 - 0.036 * S),
        L.boardCenterInPivotY + sy * (L.boardH * 0.5 - 0.036 * S),
        L.boardD * 0.5 + 0.011 * S
      );
      signBoardOffset.add(rivet);
    }
  }
  bracketGeo.dispose(); rivetGeo.dispose();

  // Top center brass header crest + localized glowing accent gem (always active for day/night roundtrip)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.042 * S], [0.14 * S, 0.042 * S], [0.11 * S, -0.042 * S], [-0.11 * S, -0.042 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('sign_header_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.boardCenterInPivotY + L.boardH * 0.5 - 0.015 * S, L.boardD * 0.5 + 0.008 * S);
  signBoardOffset.add(crestMesh);
  crestGeo.dispose();

  const crestGem = makeMesh('sign_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
  crestGem.position.set(0, L.boardCenterInPivotY + L.boardH * 0.5 - 0.015 * S, L.boardD * 0.5 + 0.022 * S);
  signBoardOffset.add(crestGem);

  // --- High-Res Front Chalkboard & Back Emblem Decals ---
  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.slate;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#E8D7B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.header, w * 0.5, h * 0.28, w - 84);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(76, h * 0.44);
    ctx2d.lineTo(w - 76, h * 0.44);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F2DFB6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h * 0.58, w - 84);

    // Wayfinding arrow motif
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.28, h * 0.74 - 5, w * 0.38, 10);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.65, h * 0.74 - 18);
    ctx2d.lineTo(w * 0.74, h * 0.74);
    ctx2d.lineTo(w * 0.65, h * 0.74 + 18);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 512, height: 320, roughness: 0.72, metalness: 0.04, transparent: false });

  mountSurfaceDecal('sign_front_decal', slateMesh, matFrontDecal, [slateW * 0.92, slateH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signBoardOffset
  });

  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A311D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4E8CF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOWN GUILD', w * 0.5, h * 0.5, w - 40);
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.06, transparent: false });

  mountSurfaceDecal('sign_back_decal', boardFrameMesh, matBackDecal, [L.boardW * 0.42, L.boardH * 0.24], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: signBoardOffset
  });

  // --- Optional Asymmetric Wrought-Iron Lantern & Chalk Ledge ---
  if (L.hasLantern) {
    const armOriginX = L.postSpanX + L.postW * 0.35;
    const armBaseY = L.beamY - 0.16 * S;
    const lanternX = L.postSpanX + 0.42 * S;
    const lanternHookY = L.beamY + 0.04 * S;

    const armGeo = makeTaperedTube([
      [armOriginX, armBaseY, 0],
      [armOriginX + 0.14 * S, armBaseY + 0.16 * S, 0],
      [lanternX - 0.06 * S, lanternHookY + 0.06 * S, 0],
      [lanternX, lanternHookY, 0]
    ], [0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('sign_lantern_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const scrollGeo = makeTaperedTube([
      [armOriginX, armBaseY - 0.24 * S, 0],
      [armOriginX + 0.14 * S, armBaseY - 0.10 * S, 0],
      [armOriginX + 0.22 * S, armBaseY + 0.06 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.011 * S], 10, 8);
    const scrollMesh = makeMesh('sign_lantern_scroll', scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const lanternTopY = lanternHookY - 0.06 * S;
    const capGeo = makeLatheProfile([
      [0, 0.085 * S],
      [0.028 * S, 0.068 * S],
      [0.098 * S, 0.018 * S],
      [0.105 * S, 0],
      [0, 0]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('sign_lantern_cap', capGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY, 0);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const baseCupGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.018 * S],
      [0.072 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 12);
    const lanternBase = makeMesh('sign_lantern_base', baseCupGeo, matBrass);
    lanternBase.position.set(lanternX, lanternTopY - 0.23 * S, 0);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.076 * S, 0.175 * S],
      [0, 0.175 * S]
    ], 12);
    const lanternGlass = markNamedPart(makeMesh('sign_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(lanternX, lanternTopY - 0.178 * S, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0.015 * S],
      [0.028 * S, 0.068 * S],
      [0.014 * S, 0.105 * S],
      [0, 0.122 * S]
    ], 10);
    const lanternCore = markNamedPart(makeMesh('sign_lantern_core', coreGeo, matGlow, false));
    lanternCore.position.set(lanternX, lanternTopY - 0.165 * S, 0);
    animGroup.add(lanternCore);
    coreGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3;
      const rCage = 0.078 * S;
      makeStrutBetween(
        `sign_lantern_rib_${i + 1}`,
        [lanternX + Math.cos(ang) * rCage, lanternTopY + 0.008 * S, Math.sin(ang) * rCage],
        [lanternX + Math.cos(ang) * (rCage * 0.88), lanternTopY - 0.186 * S, Math.sin(ang) * (rCage * 0.88)],
        0.007 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Chalk / flyer ledge along front lower rail
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.62, 0.036 * S, 0.095 * S, 0.008 * S, 1, 2.5));
    const trayMesh = makeMesh('sign_chalk_tray', trayGeo, matWood);
    trayMesh.position.set(0, L.lowerRailY + 0.015 * S, 0.078 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  const topStackY = L.hasShelterRoof
    ? L.beamTopY - 0.022 * S + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.052 * S
    : L.beamTopY;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', signBoardOffset, [0, L.boardCenterInPivotY, L.boardD * 0.5 + 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + L.plinthCapH - 0.006 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sign_structure',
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