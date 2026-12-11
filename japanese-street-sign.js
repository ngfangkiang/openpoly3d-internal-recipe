// Asset: japanese_street_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional Japanese timber street signboard with flared kawara eave roof, calligraphy decals, and glowing chochin lantern.

export const meta = {
  id: 'japanese_street_sign',
  name: 'Japanese Timber Street Sign',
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
  affordances: ['placeable_floor', 'light_source', 'street_signage', 'customizable_colorway'],
  sceneTags: ['japanese', 'sign', 'signboard', 'izakaya', 'lantern', 'street', 'timber', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ridge crest of the flared roof for perched birds, snow caps, or rooftop charms',
    lantern_hook: 'Cantilevered side arm hook for hanging lanterns, wind chimes, or charms',
    front_entry: 'Front ground threshold in front of the stone plinth for small props or potted plants'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'izakaya_vermilion',
      options: ['izakaya_vermilion', 'kyoto_cedar', 'tokyo_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.75,
      min: 2.30,
      max: 3.40,
      step: 0.10
    },
    hasLanternArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlaque: {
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
      label: 'Izakaya Timber Sign',
      values: { colorway: 'izakaya_vermilion', accentColor: '', signHeight: 2.75, hasLanternArm: true, hasSubPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Signpost',
      values: { colorway: 'kyoto_cedar', accentColor: '', signHeight: 2.30, hasLanternArm: false, hasSubPlaque: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gateway Signboard',
      values: { colorway: 'izakaya_vermilion', accentColor: '#FFB347', signHeight: 3.40, hasLanternArm: true, hasSubPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ramen Lantern',
      values: { colorway: 'tokyo_midnight', accentColor: '#FF5A36', signHeight: 2.85, hasLanternArm: true, hasSubPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Kyoto Tea House Board',
      values: { colorway: 'kyoto_cedar', accentColor: '#FF9E2C', signHeight: 2.60, hasLanternArm: false, hasSubPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'japanese_paper_lantern',
    'wooden_ramen_noren_banner',
    'tokyo_neon_blade_sign',
    'stone_torii_wayfinder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFlaredRoof, evalFlaredRoofY, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['izakaya_vermilion', 'kyoto_cedar', 'tokyo_midnight'], 'izakaya_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.30, 3.40, 2.75);
  const hasLanternArm = options.hasLanternArm !== undefined ? Boolean(options.hasLanternArm) : true;
  const hasSubPlaque = options.hasSubPlaque !== undefined ? Boolean(options.hasSubPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasLanternArm, hasSubPlaque, nightMode, scale: scaleVal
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
    izakaya_vermilion: {
      wood: '#9A5F34',
      darkWood: '#4E2E1C',
      roof: '#3C444F',
      stone: '#7C838C',
      iron: '#343A42',
      brass: '#D4A24C',
      lantern: '#E84A3A',
      glow: '#FF9E2C',
      boardBg: '#F6E7C8',
      ink: '#231A14',
      seal: '#C93B4B',
      title: '居酒屋',
      sub: 'IZAKAYA · OPEN',
      backTitle: '歓迎',
      lanternKanji: '酒'
    },
    kyoto_cedar: {
      wood: '#A67547',
      darkWood: '#5A3D28',
      roof: '#49525C',
      stone: '#878E94',
      iron: '#3A414A',
      brass: '#C99B4E',
      lantern: '#F4E5C8',
      glow: '#FFB74D',
      boardBg: '#EEDAB5',
      ink: '#2B2016',
      seal: '#B83939',
      title: '茶屋',
      sub: 'TEA HOUSE · 茶',
      backTitle: '一服',
      lanternKanji: '茶'
    },
    tokyo_midnight: {
      wood: '#5E4433',
      darkWood: '#2A252B',
      roof: '#2A313C',
      stone: '#666E78',
      iron: '#282E36',
      brass: '#D8A84E',
      lantern: '#FF5238',
      glow: '#FF7043',
      boardBg: '#222630',
      ink: '#FFF4DE',
      seal: '#FF4B4B',
      title: 'らーめん',
      sub: 'RAMEN · 18–24H',
      backTitle: '営業中',
      lanternKanji: '麺'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.izakaya_vermilion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const totalH = signHeight * S;
  const plinthW = 0.34 * S;
  const plinthH = 0.22 * S;
  const plinthD = 0.36 * S;
  const postX = 0.58 * S;
  const postW = 0.13 * S;
  const postD = 0.13 * S;
  const roofPitchH = 0.32 * S;
  const roofThick = 0.072 * S;
  const roofW = postX * 2 + 0.72 * S;
  const roofD = 0.78 * S;
  const roofBaseY = totalH - roofPitchH - roofThick * 0.5;
  const roofTopY = roofBaseY + roofPitchH + 0.06 * S;
  const postTopY = roofBaseY + 0.03 * S;
  const postH = postTopY - (plinthH - 0.02 * S);
  const topBeamY = roofBaseY - 0.14 * S;
  const topBeamW = postX * 2 + 0.44 * S;
  const topBeamH = 0.11 * S;
  const topBeamD = 0.165 * S;
  const lowerBeamY = plinthH + 0.56 * S;
  const lowerBeamW = postX * 2 - postW + 0.04 * S;
  const boardW = postX * 2 - postW - 0.14 * S;
  const boardH = Math.max(0.76 * S, (topBeamY - lowerBeamY) * (hasSubPlaque ? 0.56 : 0.70));
  const boardD = 0.078 * S;
  const boardCenterY = topBeamY - topBeamH * 0.5 - 0.11 * S - boardH * 0.5;
  const subW = boardW * 0.76;
  const subH = 0.21 * S;
  const subD = 0.052 * S;
  const subCenterY = boardCenterY - boardH * 0.5 - 0.09 * S - subH * 0.5;
  const armY = topBeamY - 0.09 * S;
  const lanternX = postX + 0.45 * S;
  const lanternHookY = armY - 0.06 * S;
  const rLantern = 0.145 * S;
  const lanternH = 0.38 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, postX, postW, postD,
    roofPitchH, roofThick, roofW, roofD, roofBaseY, roofTopY, postTopY, postH,
    topBeamY, topBeamW, topBeamH, topBeamD, lowerBeamY, lowerBeamW,
    boardW, boardH, boardD, boardCenterY, subW, subH, subD, subCenterY,
    armY, lanternX, lanternHookY, rLantern, lanternH, rRivet,
    hasLanternArm, hasSubPlaque
  });

  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_sign_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.66, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_sign_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'roof_tiles', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLantern = makeMat('mat_sign_lantern', 'emissive_core', {
    color: pal.lantern, roughness: 0.42, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampStrip = makeMat('mat_sign_lamp_strip', 'emissive_core', {
    color: '#FFF6E0', roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.izakaya_vermilion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_dark_wood) matByName.mat_sign_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sign_roof) matByName.mat_sign_roof.color.set(p.roof);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_lantern) {
      matByName.mat_sign_lantern.color.set(p.lantern);
      setDayEmissive(matByName.mat_sign_lantern, gHex, 0.20);
      setNightEmissive(matByName.mat_sign_lantern, gHex, 1.45);
    }
    if (matByName.mat_sign_lamp_strip) {
      setDayEmissive(matByName.mat_sign_lamp_strip, gHex, 0.12);
      setNightEmissive(matByName.mat_sign_lamp_strip, gHex, 1.55);
    }
  });

  // 1. Stone foundation plinths & tie beam
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.56, L.plinthD, 0.018 * S, 2, smooth));
  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.056 * S, L.plinthH * 0.44, L.plinthD - 0.056 * S, 0.015 * S, 2, smooth));
  const tieStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.plinthW + 0.06 * S, 0.095 * S, 0.18 * S, 0.014 * S, 2, smooth));
  const tieStone = markNamedPart(makeMesh('stone_tie_beam', tieStoneGeo, matStone));
  tieStone.position.set(0, 0.0475 * S, 0);
  animGroup.add(tieStone);
  tieStoneGeo.dispose();

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smooth);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.105 * S, L.postD + 0.026 * S, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const pBot = markNamedPart(makeMesh(`plinth_base_${tag}`, plinthBotGeo, matStone));
    pBot.position.set(px, L.plinthH * 0.28, 0);
    animGroup.add(pBot);

    const pTop = makeMesh(`plinth_cap_${tag}`, plinthTopGeo, matStone);
    pTop.position.set(px, L.plinthH * 0.56 + L.plinthH * 0.22, 0);
    animGroup.add(pTop);

    const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH - 0.02 * S + L.postH * 0.5, 0);
    post.rotation.z = (rand() - 0.5) * 0.012;
    animGroup.add(post);

    const shoe = makeMesh(`post_iron_shoe_${tag}`, shoeGeo, matIron);
    shoe.position.set(px, L.plinthH + 0.048 * S, 0);
    animGroup.add(shoe);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`shoe_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${idx}`, rivetGeo, matBrass);
      rv.position.set(px, L.plinthH + 0.052 * S, sz * (L.postD * 0.5 + 0.016 * S));
      animGroup.add(rv);
    }

    // Diagonal knee brace connecting post to upper crossbeam
    makeStrutBetween(
      `knee_brace_${tag}`,
      [px - sx * (L.postW * 0.35), L.topBeamY - 0.24 * S, 0],
      [px - sx * (0.28 * S), L.topBeamY - 0.02 * S, 0],
      [0.026 * S, 0.026 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthBotGeo.dispose();
  plinthTopGeo.dispose();
  postGeo.dispose();
  shoeGeo.dispose();

  // 2. Upper & lower timber crossbeams
  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topBeamW, L.topBeamH, L.topBeamD, 0.014 * S, 2, smooth));
  const topBeam = markNamedPart(makeMesh('upper_crossbeam', topBeamGeo, matDarkWood));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.topBeamH + 0.022 * S, L.topBeamD + 0.022 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_end_collar_${sx > 0 ? 'l' : 'r'}`, beamCapGeo, matBrass);
    cap.position.set(sx * (L.topBeamW * 0.5 - 0.022 * S), L.topBeamY, 0);
    animGroup.add(cap);
  }
  beamCapGeo.dispose();

  const lowBeamGeo = makeRoundedBox(L.lowerBeamW, 0.082 * S, 0.094 * S, 0.012 * S, 2, smooth);
  const lowBeam = markNamedPart(makeMesh('lower_tie_beam', lowBeamGeo, matDarkWood));
  lowBeam.position.set(0, L.lowerBeamY, 0);
  animGroup.add(lowBeam);
  lowBeamGeo.dispose();

  // 3. Flared traditional kawara gable roof + ridge + end finials + surface-hugging tile ribs
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, 0.22, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('kawara_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.085 * S, 0.115 * S, 0.016 * S, 2, smooth));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matIron));
  ridgeMesh.position.set(0, L.roofBaseY + L.roofPitchH + 0.022 * S, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialPts = [
    [-0.055 * S, 0], [0.055 * S, 0], [0.072 * S, 0.075 * S],
    [0.036 * S, 0.14 * S], [0, 0.165 * S], [-0.036 * S, 0.14 * S], [-0.072 * S, 0.075 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finialPts, 0.038 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * (L.roofW * 0.5 + 0.015 * S), L.roofBaseY + L.roofPitchH + 0.02 * S, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Roof tile ribs on both front (+Z) and back (-Z) slopes for top-down & back-3/4 richness
  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const t = -0.40 + (i / (ribCount - 1)) * 0.80;
    const rx = t * L.roofW;
    for (const sz of [-1, 1]) {
      const z0 = sz * 0.06 * S;
      const z1 = sz * (L.roofD * 0.47);
      const y0 = L.roofBaseY + evalFlaredRoofY(rx, z0, L.roofW, L.roofPitchH, L.roofD, 0.22, 'x') + 0.018 * S;
      const y1 = L.roofBaseY + evalFlaredRoofY(rx, z1, L.roofW, L.roofPitchH, L.roofD, 0.22, 'x') + 0.014 * S;
      makeStrutBetween(
        `roof_rib_${i}_${sz > 0 ? 'f' : 'b'}`,
        [rx, y0, z0],
        [rx, y1, z1],
        [0.016 * S, 0.018 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // Eave downlight strips under front & back overhangs
  const lightHousingGeo = makeRoundedBox(L.boardW * 0.62, 0.028 * S, 0.044 * S, 0.006 * S, 1, 2.4);
  const lightStripGeo = makeRoundedBox(L.boardW * 0.56, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'f' : 'b';
    const lz = sz * (L.topBeamD * 0.5 + 0.085 * S);
    const ly = L.roofBaseY - 0.028 * S;
    const housing = makeMesh(`eave_lamp_housing_${tag}`, lightHousingGeo, matIron);
    housing.position.set(0, ly, lz);
    animGroup.add(housing);

    const strip = makeMesh(`eave_lamp_strip_${tag}`, lightStripGeo, matLampStrip, false);
    strip.position.set(0, ly - 0.014 * S, lz);
    animGroup.add(strip);
  }
  lightHousingGeo.dispose();
  lightStripGeo.dispose();

  // 4. Hanging main signboard with gentle sway pivot + iron hanger chains + front & back decals
  const boardPivot = markNamedPart(mountPivotAtLocal('signboard_pivot', animGroup, [0, L.topBeamY - L.topBeamH * 0.42, 0], {
    role: 'hanging_sign',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));
  const boardOffset = makeOffsetGroup(boardPivot, 'signboard_offset', { rot: [0, 0, 0] });

  const relBoardY = L.boardCenterY - (L.topBeamY - L.topBeamH * 0.42);
  const chainX = L.boardW * 0.34;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `board_chain_${sx > 0 ? 'l' : 'r'}`,
      [sx * chainX, 0.01 * S, 0],
      [sx * chainX, relBoardY + L.boardH * 0.5 - 0.01 * S, 0],
      [0.012 * S, 0.012 * S],
      matIron,
      { embed: 0.018 * S, radialSeg: 8, parent: boardOffset }
    );
  }

  const boardFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.016 * S, 2, smooth));
  const boardMesh = markNamedPart(makeMesh('signboard_main', boardFrameGeo, matDarkWood));
  boardMesh.position.set(0, relBoardY, 0);
  boardOffset.add(boardMesh);
  boardFrameGeo.dispose();

  const innerPanelGeo = makeRoundedBox(L.boardW - 0.095 * S, L.boardH - 0.095 * S, L.boardD + 0.012 * S, 0.008 * S, 2, 2.3);
  const innerPanel = markNamedPart(makeMesh('signboard_face_panel', innerPanelGeo, matWood));
  innerPanel.position.set(0, relBoardY, 0);
  boardOffset.add(innerPanel);
  innerPanelGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.075 * S, L.boardD + 0.022 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const br = makeMesh(`board_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matBrass);
      br.position.set(sx * (L.boardW * 0.5 - 0.028 * S), relBoardY + sy * (L.boardH * 0.5 - 0.028 * S), 0);
      boardOffset.add(br);
    }
  }
  cornerBracketGeo.dispose();

  // Front Japanese calligraphy signboard decal
  const matFrontDecal = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    // Traditional vertical calligraphy
    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const chars = Array.from(pal.title);
    const fontSize = chars.length > 3 ? 74 : 96;
    ctx2d.font = `bold ${fontSize}px serif`;
    const spanY = h * 0.60;
    const startY = h * 0.21;
    chars.forEach((ch, idx) => {
      const cy = chars.length === 1 ? h * 0.48 : startY + (idx / (chars.length - 1)) * spanY;
      ctx2d.fillText(ch, w * 0.5, cy, w - 120);
    });

    // Red hanko stamp seal in lower-left corner
    ctx2d.fillStyle = pal.seal;
    ctx2d.fillRect(58, h - 122, 48, 48);
    ctx2d.strokeStyle = pal.boardBg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(64, h - 116, 36, 36);
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.font = 'bold 24px serif';
    ctx2d.fillText('印', 82, h - 98, 32);

    // Bottom English/bilingual subtitle
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.54, h - 56, w - 140);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('signboard_front_decal', innerPanel, matFrontDecal, [L.boardW - 0.13 * S, L.boardH - 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // Back Japanese emblem & welcome decal for back-3/4 view polish
  const matBackDecal = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    // Stylized circular mon crest
    ctx2d.strokeStyle = pal.seal;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 76, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.seal;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.ink;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 68px serif';
    ctx2d.fillText(pal.backTitle, w * 0.5, h * 0.72, w - 100);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('signboard_back_decal', innerPanel, matBackDecal, [L.boardW - 0.13 * S, L.boardH - 0.13 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: boardOffset
  });

  // 5. Optional lower hanging wooden sub-plaque (hours / welcome slat)
  if (hasSubPlaque) {
    const relSubY = L.subCenterY - (L.topBeamY - L.topBeamH * 0.42);
    const subChainX = L.subW * 0.34;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sub_chain_${sx > 0 ? 'l' : 'r'}`,
        [sx * subChainX, relBoardY - L.boardH * 0.5 + 0.01 * S, 0],
        [sx * subChainX, relSubY + L.subH * 0.5 - 0.01 * S, 0],
        [0.010 * S, 0.010 * S],
        matBrass,
        { embed: 0.016 * S, radialSeg: 8, parent: boardOffset }
      );
    }

    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.010 * S, 2, smooth));
    const subMesh = markNamedPart(makeMesh('signboard_sub_plaque', subGeo, matDarkWood));
    subMesh.position.set(0, relSubY, 0);
    boardOffset.add(subMesh);
    subGeo.dispose();

    const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.darkWood;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFF5DF';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 40px sans-serif';
      ctx2d.fillText('営業中 · WELCOME', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('sub_plaque_front_decal', subMesh, matSubDecal, [L.subW - 0.04 * S, L.subH - 0.04 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: boardOffset
    });
    mountSurfaceDecal('sub_plaque_back_decal', subMesh, matSubDecal, [L.subW - 0.04 * S, L.subH - 0.04 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: boardOffset
    });
  }

  // 6. Optional asymmetric cantilevered arm + glowing chochin paper lantern
  if (hasLanternArm) {
    const armLen = L.lanternX - L.postX + 0.08 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.064 * S, 0.068 * S, 0.010 * S, 2, smooth));
    const armMesh = markNamedPart(makeMesh('lantern_cantilever_arm', armGeo, matDarkWood));
    armMesh.position.set(L.postX + armLen * 0.5 - 0.02 * S, L.armY, 0);
    animGroup.add(armMesh);
    armGeo.dispose();

    // Diagonal iron support strut under cantilever arm
    makeStrutBetween(
      'lantern_arm_brace',
      [L.postX + L.postW * 0.35, L.armY - 0.32 * S, 0],
      [L.lanternX - 0.08 * S, L.armY - 0.02 * S, 0],
      [0.016 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const hookRing = makeMesh('lantern_arm_ring', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matBrass);
    hookRing.position.set(L.lanternX, L.lanternHookY + 0.018 * S, 0);
    animGroup.add(hookRing);

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-18, 18], z: [-18, 18] },
      idleMotion: { swayAmpDeg: 4.5, swayHz: 0.55 }
    }));
    const lanternOffset = makeOffsetGroup(lanternPivot, 'lantern_sway_offset', { rot: [0, 0, 0] });

    // Chain strut from hook to lantern top cap
    makeStrutBetween(
      'lantern_chain',
      [0, 0.01 * S, 0],
      [0, -0.10 * S, 0],
      [0.009 * S, 0.009 * S],
      matIron,
      { embed: 0.016 * S, radialSeg: 6, parent: lanternOffset }
    );

    // Watertight closed lathe profile for ribbed chochin paper lantern
    const lanTopY = -0.10 * S;
    const lanBotY = lanTopY - L.lanternH;
    const lanMidY = (lanTopY + lanBotY) * 0.5;
    const lanPts = [
      [0, lanBotY],
      [L.rLantern * 0.52, lanBotY],
      [L.rLantern * 0.68, lanBotY + L.lanternH * 0.12],
      [L.rLantern * 0.96, lanBotY + L.lanternH * 0.30],
      [L.rLantern * 1.02, lanMidY],
      [L.rLantern * 0.96, lanTopY - L.lanternH * 0.30],
      [L.rLantern * 0.68, lanTopY - L.lanternH * 0.12],
      [L.rLantern * 0.52, lanTopY],
      [0, lanTopY]
    ];
    const lanternGeo = makeLatheProfile(lanPts, 20);
    const lanternMesh = markNamedPart(makeMesh('chochin_lantern_body', lanternGeo, matLantern));
    lanternOffset.add(lanternMesh);
    lanternGeo.dispose();

    // Top & bottom lacquer collar caps
    const capGeo = new THREE.CylinderGeometry(L.rLantern * 0.56, L.rLantern * 0.56, 0.036 * S, 16);
    const capTop = makeMesh('lantern_cap_top', capGeo, matIron);
    capTop.position.set(0, lanTopY + 0.008 * S, 0);
    lanternOffset.add(capTop);

    const capBot = makeMesh('lantern_cap_bot', capGeo, matIron);
    capBot.position.set(0, lanBotY - 0.008 * S, 0);
    lanternOffset.add(capBot);
    capGeo.dispose();

    // Horizontal bamboo/iron rib rings around lantern body
    for (const [ri, frac] of [0.22, 0.42, 0.62, 0.80].entries()) {
      const ry = lanBotY + L.lanternH * frac;
      const distMid = Math.abs(frac - 0.5) * 2;
      const rr = L.rLantern * (1.01 - 0.24 * distMid * distMid);
      const rib = makeMesh(`lantern_rib_${ri}`, new THREE.TorusGeometry(rr, 0.006 * S, 6, 18), matIron);
      rib.rotation.x = Math.PI * 0.5;
      rib.position.set(0, ry, 0);
      lanternOffset.add(rib);
    }

    // Bottom tassel
    const tasselPts = [
      [0, lanBotY - 0.14 * S],
      [0.022 * S, lanBotY - 0.13 * S],
      [0.015 * S, lanBotY - 0.04 * S],
      [0.012 * S, lanBotY - 0.01 * S],
      [0, lanBotY - 0.01 * S]
    ];
    const tasselGeo = makeLatheProfile(tasselPts, 10);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matBrass);
    lanternOffset.add(tassel);
    tasselGeo.dispose();

    // Kanji crest decal on front of lantern
    const matLanternDecal = makeCanvasDecal('mat_lantern_kanji_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#1C1410';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.font = 'bold 148px serif';
      ctx2d.fillText(pal.lanternKanji, w * 0.5, h * 0.52, w - 40);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.02, clipCircle: true });

    mountSurfaceDecal('lantern_kanji_front', lanternMesh, matLanternDecal, [L.rLantern * 1.15, L.rLantern * 1.15], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: lanternOffset
    });
  }

  rivetGeo.dispose();

  // 7. Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('lantern_hook', animGroup, [L.lanternX, L.lanternHookY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_japanese_sign_body',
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