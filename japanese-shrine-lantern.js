// Asset: japanese_shrine_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Traditional Japanese Tōrō shrine lantern with flared pagoda roof, kumiko shoji firebox,
// bronze hanging wind bells, lotus finial, and day/night decoupled warm emissive glow.

export const meta = {
  id: 'japanese_shrine_lantern',
  name: 'Japanese Shrine Lantern',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['japanese', 'lantern', 'toro', 'shrine', 'garden', 'lamp', 'lighting', 'pagoda'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of shoji firebox chamber for flame VFX or spirit wisps',
    top_stack: 'Apex above lotus finial for subtle aura or weather effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kyoto_moss_stone',
      options: ['kyoto_moss_stone', 'vermilion_shrine', 'obsidian_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 2.00,
      max: 3.40,
      step: 0.10
    },
    roofTierCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasHangingBells: {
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
      label: 'Kyoto Moss Stone Tōrō',
      values: { colorway: 'kyoto_moss_stone', accentColor: '', lanternHeight: 2.50, roofTierCount: 1, hasHangingBells: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Garden Lantern',
      values: { colorway: 'kyoto_moss_stone', accentColor: '', lanternHeight: 2.00, roofTierCount: 1, hasHangingBells: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vermilion Pagoda Lantern',
      values: { colorway: 'vermilion_shrine', accentColor: '', lanternHeight: 3.40, roofTierCount: 2, hasHangingBells: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Shrine Glow',
      values: { colorway: 'vermilion_shrine', accentColor: '#FF9E2C', lanternHeight: 2.60, roofTierCount: 1, hasHangingBells: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin-Tier Obsidian Lantern',
      values: { colorway: 'obsidian_temple', accentColor: '#00E5FF', lanternHeight: 2.90, roofTierCount: 2, hasHangingBells: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'japanese_hanging_chochin_lantern',
    'shrine_torii_gate_lantern_post',
    'bamboo_garden_water_fountain',
    'mossy_stone_stepping_path'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeFlaredRoof, evalFlaredRoofY,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kyoto_moss_stone', 'vermilion_shrine', 'obsidian_temple'], 'kyoto_moss_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 2.00, 3.40, 2.50);
  const roofTierCount = clampInt(options.roofTierCount, 1, 2, 1);
  const hasHangingBells = options.hasHangingBells !== undefined ? Boolean(options.hasHangingBells) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, roofTierCount, hasHangingBells, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    kyoto_moss_stone: {
      stone: '#838A91',
      wood: '#7C5435',
      roof: '#5B626B',
      bronze: '#C99B4E',
      cloth: '#C93B4B',
      moss: '#4F8F45',
      washi: '#FFF5E0',
      glow: '#FF9E2C'
    },
    vermilion_shrine: {
      stone: '#7A8088',
      wood: '#B9342B',
      roof: '#383F48',
      bronze: '#DDA94B',
      cloth: '#F2E5C6',
      moss: '#4C8A46',
      washi: '#FFF7E8',
      glow: '#FFA630'
    },
    obsidian_temple: {
      stone: '#454C56',
      wood: '#3A322E',
      roof: '#2A3038',
      bronze: '#B8C4D0',
      cloth: '#2F6FD6',
      moss: '#3B7A57',
      washi: '#EAF7FF',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kyoto_moss_stone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const plinthBotW = 0.78 * S;
  const plinthBotH = 0.14 * S;
  const plinthTopW = 0.56 * S;
  const plinthTopH = 0.14 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const fireboxH = 0.44 * S;
  const fireboxW = 0.46 * S;
  const deckH = 0.13 * S;
  const roofPitchH = 0.28 * S;
  const roofW = 0.94 * S;
  const roofD = 0.94 * S;
  const roofThick = 0.052 * S;
  const roofSag = 0.11 * S;
  const tier2GapH = roofTierCount === 2 ? 0.24 * S : 0;
  const tier2W = 0.68 * S;
  const tier2D = 0.68 * S;
  const tier2PitchH = 0.21 * S;
  const finialH = 0.26 * S;

  const fixedTopH = deckH + fireboxH + roofPitchH + tier2GapH + (roofTierCount === 2 ? tier2PitchH * 0.65 : 0) + finialH;
  const pillarH = Math.max(0.55 * S, totalH - plinthTopY - fixedTopH);
  const deckBotY = plinthTopY + pillarH;
  const fireboxBotY = deckBotY + deckH;
  const fireboxCenterY = fireboxBotY + fireboxH * 0.5;
  const fireboxTopY = fireboxBotY + fireboxH;
  const roof1BaseY = fireboxTopY + 0.03 * S;
  const roof1ApexY = roof1BaseY + evalFlaredRoofY(0, 0, roofW, roofPitchH, roofD, roofSag, 'x');
  const roof2BaseY = roof1ApexY + tier2GapH - 0.04 * S;
  const topRoofApexY = roofTierCount === 2
    ? roof2BaseY + evalFlaredRoofY(0, 0, tier2W, tier2PitchH, tier2D, roofSag * 0.78, 'x')
    : roof1ApexY;
  const finialTopY = topRoofApexY + finialH;

  const L = strictLayout({
    S, totalH, plinthBotW, plinthBotH, plinthTopW, plinthTopH, plinthTopY,
    pillarH, deckH, deckBotY, fireboxW, fireboxH, fireboxBotY, fireboxCenterY, fireboxTopY,
    roofW, roofD, roofPitchH, roofThick, roofSag, roof1BaseY, roof1ApexY,
    roofTierCount, tier2GapH, tier2W, tier2D, tier2PitchH, roof2BaseY,
    topRoofApexY, finialH, finialTopY, hasHangingBells
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matWood = makeMat('mat_lantern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_lantern_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.62, metalness: 0.06, microTexture: true, microKind: 'roof_tiles'
  });
  const matBronze = makeMat('mat_lantern_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_lantern_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matMoss = makeMat('mat_lantern_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.90, metalness: 0.01
  });
  const matWashi = makeMat('mat_lantern_washi', 'emissive_core', {
    color: pal.washi, roughness: 0.48, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kyoto_moss_stone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_wood) matByName.mat_lantern_wood.color.set(p.wood);
    if (matByName.mat_lantern_roof) matByName.mat_lantern_roof.color.set(p.roof);
    if (matByName.mat_lantern_bronze) matByName.mat_lantern_bronze.color.set(p.bronze);
    if (matByName.mat_lantern_cloth) matByName.mat_lantern_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_moss) matByName.mat_lantern_moss.color.set(p.moss);
    if (matByName.mat_lantern_washi) {
      matByName.mat_lantern_washi.color.set(p.washi);
      setDayEmissive(matByName.mat_lantern_washi, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_washi, gHex, 1.15);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.35);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.85);
    }
  });

  // 1. Stepped Stone Plinth (Kiso)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.024 * S, 2, smoothVal, 0.94));
  const plinthBot = markNamedPart(makeMesh('lantern_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.020 * S, 2, smoothVal, 0.92));
  const plinthTop = markNamedPart(makeMesh('lantern_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_lantern_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A3E44',
      primaryColor: pal.bronze,
      accentColor: '#FFF5E0'
    });
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18, clipCircle: true });

  mountSurfaceDecal('lantern_front_crest', plinthTop, matCrestDecal, [0.11 * S, 0.11 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('lantern_back_crest', plinthTop, matCrestDecal, [0.11 * S, 0.11 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric organic moss accents & river stone on plinth corners
  const mossGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.05, seed: 19 });
  const mossPositions = [
    [-L.plinthBotW * 0.36, L.plinthBotH + 0.006 * S, L.plinthBotW * 0.34, 0.4],
    [L.plinthBotW * 0.35, L.plinthBotH + 0.005 * S, -L.plinthBotW * 0.32, -0.7],
    [-L.plinthTopW * 0.38, L.plinthTopY - 0.006 * S, -L.plinthTopW * 0.34, 1.1]
  ];
  for (const [idx, [mx, my, mz, mry]] of mossPositions.entries()) {
    const moss = makeMesh(`lantern_moss_${idx + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mry;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  const riverStoneGeo = makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 6, amp: 0.12, freq: 2.2, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 42 }));
  const riverStone = markNamedPart(makeMesh('lantern_river_stone', bakeConvexEdgeHighlight(riverStoneGeo), matStone));
  riverStone.position.set(L.plinthBotW * 0.44, 0.042 * S, L.plinthBotW * 0.36);
  riverStone.rotation.set(0.05, 0.62, -0.04);
  animGroup.add(riverStone);
  riverStoneGeo.dispose();

  // 2. Sculpted Central Pillar (Sao) + Ornamental Node Ring (Fushi)
  const rPillarBase = 0.145 * S;
  const rPillarShaft = 0.108 * S;
  const rPillarNode = 0.132 * S;
  const pillarPts = [
    [0, -0.02 * S],
    [rPillarBase * 1.18, -0.02 * S],
    [rPillarBase * 1.12, 0.04 * S],
    [rPillarBase * 0.92, 0.10 * S],
    [rPillarShaft * 1.06, L.pillarH * 0.24],
    [rPillarShaft * 0.98, L.pillarH * 0.44],
    [rPillarNode, L.pillarH * 0.50],
    [rPillarShaft * 0.98, L.pillarH * 0.56],
    [rPillarShaft * 0.94, L.pillarH * 0.86],
    [rPillarBase * 1.04, L.pillarH * 0.96],
    [rPillarBase * 1.08, L.pillarH + 0.02 * S],
    [0, L.pillarH + 0.02 * S]
  ];
  const pillarGeo = makeLatheProfile(pillarPts, lodSeg(16, 12));
  const pillarMesh = markNamedPart(makeMesh('lantern_pillar', pillarGeo, matStone));
  pillarMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  // Bronze collar bands + 1.5x domed rivets on pillar
  const collarRingGeo = new THREE.TorusGeometry(rPillarShaft * 1.05, 0.015 * S, 8, lodSeg(18, 12));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const [cIdx, frac] of [[1, 0.18], [2, 0.82]]) {
    const collarY = L.plinthTopY + L.pillarH * frac;
    const collar = makeMesh(`lantern_pillar_collar_${cIdx}`, collarRingGeo, matBronze);
    collar.rotation.x = Math.PI * 0.5;
    collar.position.set(0, collarY, 0);
    animGroup.add(collar);

    for (let ri = 0; ri < 4; ri++) {
      const ang = ri * Math.PI * 0.5 + Math.PI * 0.25;
      const rivet = makeMesh(`lantern_collar_rivet_${cIdx}_${ri + 1}`, rivetGeo, matBronze);
      rivet.position.set(Math.cos(ang) * (rPillarShaft * 1.14), collarY, Math.sin(ang) * (rPillarShaft * 1.14));
      animGroup.add(rivet);
    }
  }
  collarRingGeo.dispose();

  // Asymmetric hanging wooden Ema shrine plaque on upper pillar collar
  const emaCordTop = [-rPillarShaft * 1.08, L.plinthTopY + L.pillarH * 0.82, 0.02 * S];
  const emaCenter = [-rPillarShaft * 1.48, L.plinthTopY + L.pillarH * 0.68, 0.06 * S];
  makeStrutBetween('lantern_ema_cord', emaCordTop, [emaCenter[0], emaCenter[1] + 0.06 * S, emaCenter[2]], 0.008 * S, matCloth, {
    embed: 0.014 * S, radialSeg: 6, parent: animGroup
  });
  const emaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, -0.052 * S], [0.068 * S, -0.052 * S], [0.068 * S, 0.030 * S], [0, 0.064 * S], [-0.068 * S, 0.030 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const emaMesh = markNamedPart(makeMesh('lantern_ema_plaque', emaGeo, matWood));
  emaMesh.position.set(emaCenter[0], emaCenter[1], emaCenter[2]);
  emaMesh.rotation.set(0.06, -0.52, -0.10);
  animGroup.add(emaMesh);
  emaGeo.dispose();

  const matEmaDecal = makeCanvasDecal('mat_lantern_ema_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8D2A6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B9342B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B241E';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('光', w * 0.5, h * 0.52, w - 36);
  }, { width: 128, height: 128, roughness: 0.55, metalness: 0.04 });
  mountSurfaceDecal('lantern_ema_art', emaMesh, matEmaDecal, [0.095 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: emaMesh
  });

  // 3. Flared Lotus Middle Platform (Chūdai)
  const deckHalfW = L.fireboxW * 0.66;
  const lotusPts = [
    [0, -0.015 * S],
    [rPillarBase * 1.05, -0.015 * S],
    [deckHalfW * 0.78, L.deckH * 0.32],
    [deckHalfW * 1.02, L.deckH * 0.68],
    [deckHalfW * 1.06, L.deckH * 0.90],
    [deckHalfW * 0.94, L.deckH + 0.01 * S],
    [0, L.deckH + 0.01 * S]
  ];
  const lotusGeo = makeLatheProfile(lotusPts, lodSeg(16, 12));
  const lotusDeck = markNamedPart(makeMesh('lantern_lotus_deck', lotusGeo, matStone));
  lotusDeck.position.set(0, L.deckBotY, 0);
  animGroup.add(lotusDeck);
  lotusGeo.dispose();

  const deckPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW * 1.12, 0.036 * S, L.fireboxW * 1.12, 0.010 * S, 2, smoothVal));
  const deckPad = makeMesh('lantern_firebox_sill', deckPadGeo, matWood);
  deckPad.position.set(0, L.fireboxBotY + 0.008 * S, 0);
  animGroup.add(deckPad);
  deckPadGeo.dispose();

  // 4. Shoji Firebox Chamber (Hibukuro) + Kumiko Lattice + Inner Flame Core
  const postW = 0.052 * S;
  const postOffset = L.fireboxW * 0.5 - postW * 0.45;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.fireboxH + 0.02 * S, postW, 0.010 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`lantern_firebox_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matWood);
      post.position.set(sx * postOffset, L.fireboxCenterY, sz * postOffset);
      animGroup.add(post);

      const postRivet = makeMesh(`lantern_post_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      postRivet.position.set(sx * (postOffset + postW * 0.46), L.fireboxTopY - 0.03 * S, sz * (postOffset + postW * 0.46));
      animGroup.add(postRivet);
    }
  }
  postGeo.dispose();
  rivetGeo.dispose();

  const topSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW * 1.14, 0.044 * S, L.fireboxW * 1.14, 0.010 * S, 2, smoothVal));
  const topSill = makeMesh('lantern_firebox_lintel', topSillGeo, matWood);
  topSill.position.set(0, L.fireboxTopY, 0);
  animGroup.add(topSill);
  topSillGeo.dispose();

  // Warm translucent washi inner chamber
  const washiW = L.fireboxW - postW * 1.42;
  const washiH = L.fireboxH - 0.05 * S;
  const washiGeo = makeRoundedBox(washiW, washiH, washiW, 0.012 * S, 1, 2.2);
  const washiMesh = markNamedPart(makeMesh('lantern_washi_chamber', washiGeo, matWashi, false));
  washiMesh.position.set(0, L.fireboxCenterY, 0);
  animGroup.add(washiMesh);
  washiGeo.dispose();

  // Kumiko wooden lattice muntins (strictly offset in depth to prevent crossing Z-fighting)
  const muntinThick = 0.014 * S;
  const vBarGeo = makeRoundedBox(muntinThick, washiH + 0.015 * S, muntinThick, 0.003 * S, 1, 2.4);
  const hBarGeo = makeRoundedBox(washiW + 0.015 * S, muntinThick, muntinThick, 0.003 * S, 1, 2.4);
  const vFaceDist = washiW * 0.5 + 0.009 * S;
  const hFaceDist = washiW * 0.5 + 0.016 * S;
  const barSpan = washiW * 0.24;

  for (const [fIdx, rotY] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, -Math.PI * 0.5]]) {
    const latticeGroup = makeGroup(`lantern_kumiko_face_${fIdx}`);
    latticeGroup.position.set(0, L.fireboxCenterY, 0);
    latticeGroup.rotation.y = rotY;
    for (const [bi, bx] of [[1, -barSpan], [2, barSpan]]) {
      const vb = makeMesh(`lantern_muntin_v_${fIdx}_${bi}`, vBarGeo, matWood);
      vb.position.set(bx, 0, vFaceDist);
      latticeGroup.add(vb);
    }
    for (const [hi, hy] of [[1, -washiH * 0.20], [2, washiH * 0.20]]) {
      const hb = makeMesh(`lantern_muntin_h_${fIdx}_${hi}`, hBarGeo, matWood);
      hb.position.set(0, hy, hFaceDist);
      latticeGroup.add(hb);
    }
    animGroup.add(latticeGroup);
  }
  vBarGeo.dispose();
  hBarGeo.dispose();

  // Inner beacon core (oil dish + sculpted flame)
  const beaconCore = markNamedPart(makeGroup('beacon_core'));
  beaconCore.position.set(0, L.fireboxBotY + 0.04 * S, 0);
  animGroup.add(beaconCore);

  const dishGeo = makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.082 * S, 0.025 * S], [0.072 * S, 0.036 * S], [0, 0.022 * S]
  ], 12);
  const dishMesh = makeMesh('lantern_oil_dish', dishGeo, matBronze);
  beaconCore.add(dishMesh);
  dishGeo.dispose();

  const flameGeo = makeLatheProfile([
    [0, 0.02 * S], [0.034 * S, 0.055 * S], [0.044 * S, 0.105 * S], [0.026 * S, 0.165 * S], [0, 0.215 * S]
  ], 10);
  const flameMesh = makeMesh('lantern_flame_core', flameGeo, matFlame, false);
  beaconCore.add(flameMesh);
  flameGeo.dispose();

  // Under-eave stepped wooden brackets (Tokyō)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const br = makeMesh(`lantern_eave_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matWood);
      br.position.set(sx * (L.fireboxW * 0.54), L.fireboxTopY + 0.032 * S, sz * (L.fireboxW * 0.54));
      animGroup.add(br);
    }
  }
  bracketGeo.dispose();

  // 5. Sweeping Flared Pagoda Roof Tier 1 (+ Optional Tier 2)
  const buildRoofTier = (tierIndex, rW, rD, rPitchH, rSag, baseY) => {
    const roofGeo = makeFlaredRoof(rW, rPitchH, rD, L.roofThick, rSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh(`lantern_pagoda_roof_${tierIndex}`, roofGeo, matRoof));
    roofMesh.position.set(0, baseY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const apexY = baseY + evalFlaredRoofY(0, 0, rW, rPitchH, rD, rSag, 'x');
    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rW * 0.54, 0.048 * S, 0.062 * S, 0.012 * S, 2, smoothVal));
    const ridgeBeam = makeMesh(`lantern_roof_ridge_${tierIndex}`, ridgeGeo, matBronze);
    ridgeBeam.position.set(0, apexY + 0.016 * S, 0);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    // Upturned corner ridge caps (Warabite curls)
    const curlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.025 * S, -0.018 * S], [0.032 * S, -0.018 * S], [0.042 * S, 0.028 * S], [0.012 * S, 0.044 * S], [-0.022 * S, 0.022 * S]],
      0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cx = sx * rW * 0.46;
        const cz = sz * rD * 0.46;
        const cy = baseY + evalFlaredRoofY(cx, cz, rW, rPitchH, rD, rSag, 'x');
        const curl = makeMesh(`lantern_eave_curl_${tierIndex}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, curlGeo, matBronze);
        curl.position.set(cx, cy + 0.024 * S, cz);
        curl.rotation.y = Math.atan2(cx, cz);
        animGroup.add(curl);
      }
    }
    curlGeo.dispose();
  };

  buildRoofTier(1, L.roofW, L.roofD, L.roofPitchH, L.roofSag, L.roof1BaseY);

  if (L.roofTierCount === 2) {
    const galleryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fireboxW * 0.72, L.tier2GapH + 0.04 * S, L.fireboxW * 0.72, 0.014 * S, 2, smoothVal));
    const gallery = markNamedPart(makeMesh('lantern_upper_gallery', galleryGeo, matWood));
    gallery.position.set(0, L.roof1ApexY + L.tier2GapH * 0.42, 0);
    animGroup.add(gallery);
    galleryGeo.dispose();

    buildRoofTier(2, L.tier2W, L.tier2D, L.tier2PitchH, L.roofSag * 0.78, L.roof2BaseY);
  }

  // 6. Optional Hanging Corner Wind Bells (Fūtaku) + Crimson Wind Strips
  if (L.hasHangingBells) {
    const bellGeo = makeLatheProfile([
      [0, 0.075 * S], [0.016 * S, 0.072 * S], [0.028 * S, 0.048 * S],
      [0.036 * S, 0.010 * S], [0.042 * S, 0], [0.032 * S, 0], [0, 0.018 * S]
    ], lodSeg(12, 8));
    const stripGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.006 * S, 0.002 * S, 1, 2.0);
    const rHookRing = 0.014 * S;
    const hookRingGeo = new THREE.TorusGeometry(rHookRing, 0.0045 * S, 6, 10);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ex = sx * L.roofW * 0.44;
        const ez = sz * L.roofD * 0.44;
        const eaveY = L.roof1BaseY + evalFlaredRoofY(ex, ez, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') - 0.015 * S;
        const bellTopY = eaveY - 0.075 * S;
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

        makeStrutBetween(`lantern_bell_chain_${tag}`, [ex, eaveY + 0.01 * S, ez], [ex, bellTopY - 0.01 * S, ez], 0.006 * S, matBronze, {
          embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });

        const ring = makeMesh(`lantern_bell_ring_${tag}`, hookRingGeo, matBronze);
        ring.position.set(ex, eaveY - 0.012 * S, ez);
        ring.rotation.y = Math.atan2(ex, ez);
        animGroup.add(ring);

        const bell = makeMesh(`lantern_wind_bell_${tag}`, bellGeo, matBronze);
        bell.position.set(ex, bellTopY - 0.075 * S, ez);
        animGroup.add(bell);

        const strip = makeMesh(`lantern_wind_strip_${tag}`, stripGeo, matCloth);
        strip.position.set(ex, bellTopY - 0.125 * S, ez);
        strip.rotation.set((rand() - 0.5) * 0.10, Math.atan2(ex, ez), (rand() - 0.5) * 0.10);
        animGroup.add(strip);
      }
    }
    bellGeo.dispose();
    stripGeo.dispose();
    hookRingGeo.dispose();
  }

  // 7. Crowning Sacred Lotus Jewel Finial (Hōju)
  const finialPts = [
    [0, -0.02 * S],
    [0.115 * S, -0.02 * S],
    [0.125 * S, 0.022 * S],
    [0.088 * S, 0.055 * S],
    [0.046 * S, 0.088 * S],
    [0.076 * S, 0.145 * S],
    [0.068 * S, 0.185 * S],
    [0.032 * S, 0.228 * S],
    [0, L.finialH]
  ];
  const finialGeo = makeLatheProfile(finialPts, lodSeg(14, 10));
  const finialMesh = markNamedPart(makeMesh('lantern_hoju_finial', finialGeo, matBronze));
  finialMesh.position.set(0, L.topRoofApexY + 0.018 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 8. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.fireboxCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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