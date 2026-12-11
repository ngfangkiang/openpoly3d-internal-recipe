// Asset: gothic_silk_banner | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing Gothic silk heraldic banner on a carved stone plinth with wrought-iron spire, skinned silk cloth, and optional twin cathedral lanterns & gold tassels.

export const meta = {
  id: 'gothic_silk_banner',
  name: 'Gothic Silk Banner',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_landmark', 'night_luminaire', 'customizable_colorway'],
  sceneTags: ['gothic', 'banner', 'silk', 'dungeon', 'medieval', 'heraldry', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the gothic spire finial for magical status VFX or topper ornaments',
    wall_mount: 'Rear crossbar bracket anchor for wall-mounted or chain-linked attachments',
    slot_1: 'Front step of the octagonal stone plinth for candles, chalices, or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_velvet',
      options: ['crimson_velvet', 'midnight_violet', 'cathedral_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.64,
      max: 1.12,
      step: 0.04
    },
    hasSideLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTasselTrim: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Cathedral Standard',
      values: { colorway: 'crimson_velvet', accentColor: '', bannerHeight: 2.85, bannerWidth: 0.86, hasSideLanterns: true, hasTasselTrim: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Crypt Pennant',
      values: { colorway: 'cathedral_emerald', accentColor: '', bannerHeight: 2.20, bannerWidth: 0.64, hasSideLanterns: false, hasTasselTrim: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sovereign Standard',
      values: { colorway: 'crimson_velvet', accentColor: '', bannerHeight: 3.60, bannerWidth: 1.12, hasSideLanterns: true, hasTasselTrim: true, nightMode: false }
    },
    night_or_state: {
      label: 'Moonlit Vigil Banner',
      values: { colorway: 'midnight_violet', accentColor: '#FF9E2C', bannerHeight: 3.00, bannerWidth: 0.90, hasSideLanterns: true, hasTasselTrim: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Court Tapestry',
      values: { colorway: 'midnight_violet', accentColor: '#00E5FF', bannerHeight: 2.60, bannerWidth: 1.04, hasSideLanterns: false, hasTasselTrim: true, nightMode: false }
    }
  },
  relatedAssets: [
    'gothic_iron_brazier',
    'cathedral_stone_pillar',
    'wall_mounted_sconce',
    'ornate_reliquary_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeBonePivot, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_velvet', 'midnight_violet', 'cathedral_emerald'], 'crimson_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.85);
  const bannerWidth = clamp(options.bannerWidth, 0.64, 1.12, 0.86);
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const hasTasselTrim = options.hasTasselTrim !== undefined ? Boolean(options.hasTasselTrim) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasSideLanterns, hasTasselTrim, nightMode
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
    crimson_velvet:    { silk: '#8C1D2E', lining: '#4E101B', stone: '#5F6670', iron: '#2F353F', brass: '#D6A44A', gold: '#E5BD66', glass: '#FFD9A0', glow: '#FF9E2C' },
    midnight_violet:   { silk: '#3F2766', lining: '#24153D', stone: '#565D6A', iron: '#2A2F3B', brass: '#C7A054', gold: '#DFBE74', glass: '#B5DCFF', glow: '#9B6BFF' },
    cathedral_emerald: { silk: '#1D5C46', lining: '#11382A', stone: '#686F75', iron: '#313740', brass: '#D4A54E', gold: '#E6C270', glass: '#C7F2E3', glow: '#38E8A5' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bannerHeight / 2.85;
  const rPlinthLow = 0.36 * S;
  const plinthLowH = 0.095 * S;
  const rPlinthTop = 0.26 * S;
  const plinthTopH = 0.115 * S;
  const plinthTopY = plinthLowH + plinthTopH - 0.008 * S;
  const rMast = 0.028 * S;
  const crossbarY = bannerHeight - 0.36 * S;
  const crossbarHalfW = bannerWidth * 0.5 + 0.11 * S;
  const bannerZ = 0.062 * S;
  const bannerTopY = crossbarY - 0.062 * S;
  const clothLen = Math.max(1.05 * S, bannerTopY - (plinthTopY + 0.42 * S));
  const rCrossbar = 0.020 * S;
  const rRing = 0.030 * S;
  const lanternX = crossbarHalfW + 0.11 * S;
  const lanternY = crossbarY - 0.25 * S;

  const L = strictLayout({
    S, bannerHeight, bannerWidth, hasSideLanterns, hasTasselTrim,
    rPlinthLow, plinthLowH, rPlinthTop, plinthTopH, plinthTopY,
    rMast, crossbarY, crossbarHalfW, bannerZ, bannerTopY, clothLen,
    rCrossbar, rRing, lanternX, lanternY
  });

  const matSilk = makeMat('mat_banner_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.56, metalness: 0.06,
    microKind: 'cloth_fold', side: THREE.DoubleSide, aoMode: 'warm',
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_banner_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.78, metalness: 0.02,
    microKind: 'cloth_fold', aoMode: 'warm'
  });
  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.55, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gilded_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGoldCord = makeMat('mat_silk_gold', 'secondary_trim', {
    color: pal.gold, roughness: 0.44, metalness: 0.22,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_arcane_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_banner_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.lining,
      primaryColor: pal.silk,
      accentColor: pal.gold,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.28, w * 0.76, h * 0.72);
    ctx2d.lineTo(w * 0.5, h - 34);
    ctx2d.lineTo(w * 0.24, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.28, w * 0.5, 36);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256, height: 320, roughness: 0.46, metalness: 0.18,
    dayEmissive: pal.gold, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_silk) matByName.mat_banner_silk.color.set(p.silk);
    if (matByName.mat_banner_lining) matByName.mat_banner_lining.color.set(p.lining);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_gilded_brass) matByName.mat_gilded_brass.color.set(p.brass);
    if (matByName.mat_silk_gold) matByName.mat_silk_gold.color.set(p.gold);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_arcane_glow) {
      matByName.mat_arcane_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_glow, gHex, 1.55);
    }
    if (matByName.mat_banner_crest_decal) {
      setDayEmissive(matByName.mat_banner_crest_decal, p.gold, 0.04);
      setNightEmissive(matByName.mat_banner_crest_decal, gHex, 0.35);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Carved Gothic Octagonal Stone Plinth & Iron Buttress Base
  const plinthGroup = makeGroup('banner_plinth_group');
  animGroup.add(plinthGroup);

  const plinthLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthLow), L.plinthLowH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const plinthLow = markNamedPart(makeMesh('banner_plinth_base', plinthLowGeo, matStone));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  plinthGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const plinthTop = markNamedPart(makeMesh('banner_plinth_pedestal', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthLowH - 0.008 * S + L.plinthTopH * 0.5, 0);
  plinthGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.105 * S, 0.032 * S],
    [0.072 * S, 0.068 * S],
    [0.056 * S, 0.16 * S],
    [0.064 * S, 0.19 * S],
    [0.044 * S, 0.25 * S],
    [0.034 * S, 0.31 * S],
    [0, 0.31 * S]
  ], lodSeg(14, 10));
  const baseCollar = markNamedPart(makeMesh('banner_iron_collar', collarGeo, matIron));
  baseCollar.position.set(0, L.plinthTopY - 0.012 * S, 0);
  plinthGroup.add(baseCollar);
  collarGeo.dispose();

  const brassRingGeo = makeLatheProfile([
    [0, 0], [0.069 * S, 0], [0.074 * S, 0.014 * S], [0.069 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(14, 10));
  const baseBrassRing = makeMesh('banner_base_brass_ring', brassRingGeo, matBrass);
  baseBrassRing.position.set(0, L.plinthTopY + 0.165 * S, 0);
  plinthGroup.add(baseBrassRing);
  brassRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);
    const scrollGeo = makeTaperedTube([
      [cx * 0.032 * S, L.plinthTopY + 0.25 * S, cz * 0.032 * S],
      [cx * 0.115 * S, L.plinthTopY + 0.20 * S, cz * 0.115 * S],
      [cx * 0.185 * S, L.plinthTopY + 0.095 * S, cz * 0.185 * S],
      [cx * 0.225 * S, L.plinthTopY - 0.010 * S, cz * 0.225 * S]
    ], [0.018 * S, 0.021 * S, 0.022 * S, 0.025 * S], lodSeg(12, 8), 8, { profile: 'd_trim' });
    const scrollMesh = makeMesh(`banner_buttress_${i + 1}`, scrollGeo, matIron);
    plinthGroup.add(scrollMesh);
    scrollGeo.dispose();

    const rivet = makeMesh(`banner_collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(cx * 0.068 * S, L.plinthTopY + 0.179 * S, cz * 0.068 * S);
    plinthGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 2. Gothic Spire Mast & Fleur-de-Lis Crown Finial
  const mastBotY = L.plinthTopY + 0.24 * S;
  const mastTopY = L.crossbarY + 0.065 * S;
  const mastH = mastTopY - mastBotY;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.15, 0],
    [L.rMast * 1.05, mastH * 0.22],
    [L.rMast * 1.32, mastH * 0.24],
    [L.rMast * 1.02, mastH * 0.26],
    [L.rMast * 0.96, mastH * 0.62],
    [L.rMast * 1.26, mastH * 0.64],
    [L.rMast * 0.94, mastH * 0.66],
    [L.rMast * 0.88, mastH],
    [0, mastH]
  ], lodSeg(12, 8));
  const mastMesh = markNamedPart(makeMesh('banner_spire_mast', mastGeo, matIron));
  mastMesh.position.set(0, mastBotY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const finialBaseY = mastTopY - 0.015 * S;
  const finialCapGeo = makeLatheProfile([
    [0, 0],
    [0.048 * S, 0.012 * S],
    [0.056 * S, 0.036 * S],
    [0.034 * S, 0.068 * S],
    [0.042 * S, 0.088 * S],
    [0, 0.098 * S]
  ], lodSeg(12, 8));
  const finialCap = makeMesh('banner_finial_collar', finialCapGeo, matBrass);
  finialCap.position.set(0, finialBaseY, 0);
  animGroup.add(finialCap);
  finialCapGeo.dispose();

  const spearH = L.bannerHeight - (finialBaseY + 0.072 * S);
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, spearH],
    [0.048 * S, spearH * 0.42],
    [0.022 * S, 0],
    [-0.022 * S, 0],
    [-0.048 * S, spearH * 0.42]
  ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  const spearMesh = markNamedPart(makeMesh('banner_finial_spear', spearGeo, matBrass));
  spearMesh.position.set(0, finialBaseY + 0.072 * S, 0);
  animGroup.add(spearMesh);
  spearGeo.dispose();

  for (const sx of [-1, 1]) {
    const voluteGeo = makeTaperedTube([
      [sx * 0.018 * S, finialBaseY + 0.085 * S, 0],
      [sx * 0.072 * S, finialBaseY + 0.135 * S, 0],
      [sx * 0.095 * S, finialBaseY + 0.195 * S, 0],
      [sx * 0.062 * S, finialBaseY + 0.215 * S, 0]
    ], [0.014 * S, 0.013 * S, 0.011 * S, 0.007 * S], 10, 6);
    const volute = makeMesh(`banner_finial_volute_${sx > 0 ? 'l' : 'r'}`, voluteGeo, matBrass);
    animGroup.add(volute);
    voluteGeo.dispose();
  }

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const crownGem = markNamedPart(makeMesh('banner_finial_gem', crownGemGeo, matGlow, false));
  crownGem.position.set(0, finialBaseY + 0.072 * S + spearH * 0.42, 0.016 * S);
  animGroup.add(crownGem);
  const crownGemBack = makeMesh('banner_finial_gem_back', crownGemGeo, matGlow, false);
  crownGemBack.position.set(0, finialBaseY + 0.072 * S + spearH * 0.42, -0.016 * S);
  animGroup.add(crownGemBack);
  crownGemGeo.dispose();

  // 3. Crossbar, Yoke Clamp, Scroll Brackets & Rear Trefoil Brace
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, L.bannerZ + 0.072 * S, 0.014 * S, 2, 2.4));
  const yokeMesh = markNamedPart(makeMesh('banner_crossbar_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.crossbarY, L.bannerZ * 0.42);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(0.056 * S), 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const rearMedallion = makeMesh('banner_rear_yoke_plate', rearMedallionGeo, matBrass);
  rearMedallion.position.set(0, L.crossbarY, -0.036 * S);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const cbLen = L.crossbarHalfW * 2;
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.55, -L.crossbarHalfW],
    [L.rCrossbar * 1.45, -L.crossbarHalfW + 0.038 * S],
    [L.rCrossbar * 0.95, -L.crossbarHalfW + 0.065 * S],
    [L.rCrossbar, 0],
    [L.rCrossbar * 0.95, L.crossbarHalfW - 0.065 * S],
    [L.rCrossbar * 1.45, L.crossbarHalfW - 0.038 * S],
    [L.rCrossbar * 0.55, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], lodSeg(12, 8));
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matIron));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, L.bannerZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.008 * S], [0.034 * S, 0.030 * S], [0.020 * S, 0.058 * S], [0, 0.088 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const endCap = makeMesh(`banner_crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    endCap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    endCap.position.set(sx * (L.crossbarHalfW - 0.010 * S), L.crossbarY, L.bannerZ);
    animGroup.add(endCap);

    const braceGeo = makeTaperedTube([
      [sx * 0.018 * S, L.crossbarY - 0.24 * S, 0.006 * S],
      [sx * (L.bannerWidth * 0.16), L.crossbarY - 0.14 * S, L.bannerZ * 0.48],
      [sx * (L.bannerWidth * 0.30), L.crossbarY - 0.008 * S, L.bannerZ]
    ], [0.014 * S, 0.013 * S, 0.014 * S], 10, 6);
    const brace = makeMesh(`banner_crossbar_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matIron);
    animGroup.add(brace);
    braceGeo.dispose();
  }
  endCapGeo.dispose();

  // 5 Brass Hanging Rings + Top Velvet Sleeve Header
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, 14);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1) - 0.5;
    const rx = u * (L.bannerWidth * 0.86);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, L.crossbarY - 0.020 * S, L.bannerZ);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerWidth + 0.024 * S, 0.056 * S, 0.034 * S, 0.010 * S, 2, 2.3));
  const headerBar = markNamedPart(makeMesh('banner_top_header', headerGeo, matLining));
  headerBar.position.set(0, L.bannerTopY + 0.014 * S, L.bannerZ);
  animGroup.add(headerBar);
  headerGeo.dispose();

  // 4. Skinned Flowing Gothic Silk Cloth (flag_pivot -> flag_1..4_bone)
  const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'skinned_bone',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-20, 20], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 4.5, swayHz: 0.45 }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerWidth, L.clothLen, 0.012 * S, {
    segX: lodSeg(10, 6),
    segY: lodSeg(16, 10),
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.92,
    curveZ: 0.028 * S,
    slopeZ: 0.012 * S,
    wrapCurvX: 0.35,
    pleatAmp: 0.015 * S,
    pleatCount: 3.0,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_silk_cloth', clothGeo, matSilk, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  clothGeo.dispose();
  if (clothRig && clothRig.mesh) {
    clothRig.mesh.receiveShadow = false;
    markNamedPart(clothRig.mesh);
    for (let bi = 0; bi < clothRig.bones.length; bi++) {
      registerJoint(clothRig.bones[bi], {
        role: 'cloth_chain',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-16, 16], z: [-8, 8] }
      });
    }
  }

  // Sculpted Gothic Heraldic Escutcheon (Front & Back Decals, mounted to flag_2_bone)
  const crestHost = (clothRig && clothRig.bones[1]) ? clothRig.bones[1] : flagPivot;
  const escW = L.bannerWidth * 0.56;
  const escH = Math.min(L.clothLen * 0.34, escW * 1.24);
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-escW * 0.5, escH * 0.5],
    [escW * 0.5, escH * 0.5],
    [escW * 0.48, -escH * 0.14],
    [0, -escH * 0.5],
    [-escW * 0.48, -escH * 0.14]
  ], 0.030 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));
  const escMesh = markNamedPart(makeMesh('banner_heraldic_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, -L.clothLen * 0.06, 0.008 * S);
  crestHost.add(escMesh);
  escGeo.dispose();

  mountSurfaceDecal('banner_front_heraldry', escMesh, matCrestDecal, [escW * 0.80, escH * 0.78], {
    face: '+z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: crestHost
  });
  mountSurfaceDecal('banner_back_heraldry', escMesh, matCrestDecal, [escW * 0.80, escH * 0.78], {
    face: '-z',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: crestHost
  });

  // Gothic Pointed V-Chevron Bottom Hem Frame (mounted on tipBone)
  const tipHost = (clothRig && clothRig.tipBone) ? clothRig.tipBone : flagPivot;
  const tipLocal = (clothRig && clothRig.tipLocalPos) ? clothRig.tipLocalPos : [0, -L.clothLen, 0];
  const hemW = L.bannerWidth * 0.92;
  const hemDrop = 0.24 * S;
  const hemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-hemW * 0.5, 0.032 * S],
    [hemW * 0.5, 0.032 * S],
    [hemW * 0.48, -0.025 * S],
    [0, -hemDrop],
    [-hemW * 0.48, -0.025 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const hemMesh = markNamedPart(makeMesh('banner_gothic_hem', hemGeo, matLining));
  hemMesh.position.set(tipLocal[0], tipLocal[1], tipLocal[2]);
  tipHost.add(hemMesh);
  hemGeo.dispose();

  const hemRimGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [-hemW * 0.49, 0.006 * S, 0],
    [0, -hemDrop - 0.008 * S, 0],
    [hemW * 0.49, 0.006 * S, 0]
  ], 0.014 * S, 8, 6, { profile: 'd_trim' }));
  const hemRim = makeMesh('banner_hem_gold_trim', hemRimGeo, matBrass);
  hemRim.position.set(tipLocal[0], tipLocal[1], tipLocal[2]);
  tipHost.add(hemRim);
  hemRimGeo.dispose();

  // 5. Optional Structure Knob #1: Twin Hanging Gothic Cathedral Lanterns
  if (L.hasSideLanterns) {
    const roofGeo = makeFaceted(makeLatheProfile([
      [0, 0.125 * S],
      [0.028 * S, 0.095 * S],
      [0.088 * S, 0.024 * S],
      [0.098 * S, 0],
      [0, 0]
    ], 6));
    const panGeo = makeFaceted(makeLatheProfile([
      [0, -0.055 * S],
      [0.026 * S, -0.022 * S],
      [0.076 * S, 0],
      [0.082 * S, 0.020 * S],
      [0, 0.020 * S]
    ], 6));
    const glassGeo = makeLatheProfile([
      [0, 0], [0.062 * S, 0], [0.068 * S, 0.145 * S], [0, 0.145 * S]
    ], 6);
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const chainRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 10);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * (L.crossbarHalfW - 0.05 * S), L.crossbarY, L.bannerZ],
        [sx * (L.crossbarHalfW + 0.04 * S), L.crossbarY + 0.055 * S, L.bannerZ],
        [sx * L.lanternX, L.crossbarY + 0.025 * S, L.bannerZ]
      ], [0.014 * S, 0.013 * S, 0.011 * S], 10, 6);
      const armMesh = makeMesh(`banner_lantern_arm_${sideTag}`, armGeo, matIron);
      animGroup.add(armMesh);
      armGeo.dispose();

      const chainStrut = makeStrutBetween(
        `banner_lantern_chain_${sideTag}`,
        [sx * L.lanternX, L.crossbarY + 0.020 * S, L.bannerZ],
        [sx * L.lanternX, L.lanternY + 0.125 * S, L.bannerZ],
        0.006 * S, matBrass, { embed: 0.010 * S, parent: animGroup }
      );
      void chainStrut;

      const cRing = makeMesh(`banner_lantern_ring_${sideTag}`, chainRingGeo, matBrass);
      cRing.position.set(sx * L.lanternX, L.crossbarY - 0.045 * S, L.bannerZ);
      animGroup.add(cRing);

      const lanternGroup = markNamedPart(makeGroup(`banner_lantern_${sideTag}`));
      lanternGroup.position.set(sx * L.lanternX, L.lanternY, L.bannerZ);
      animGroup.add(lanternGroup);

      const lRoof = makeMesh(`banner_lantern_roof_${sideTag}`, roofGeo, matIron);
      lRoof.position.set(0, 0.015 * S, 0);
      lanternGroup.add(lRoof);

      const lPan = makeMesh(`banner_lantern_pan_${sideTag}`, panGeo, matIron);
      lPan.position.set(0, -0.145 * S, 0);
      lanternGroup.add(lPan);

      const lGlass = makeMesh(`banner_lantern_glass_${sideTag}`, glassGeo, matGlass, false);
      lGlass.position.set(0, -0.130 * S, 0);
      lanternGroup.add(lGlass);

      const lFlame = makeMesh(`banner_lantern_core_${sideTag}`, flameGeo, matGlow, false);
      lFlame.position.set(0, -0.062 * S, 0);
      lanternGroup.add(lFlame);

      for (let m = 0; m < 4; m++) {
        const ma = (m * Math.PI) / 2 + Math.PI / 4;
        const mx = Math.cos(ma) * 0.070 * S;
        const mz = Math.sin(ma) * 0.070 * S;
        makeStrutBetween(
          `banner_lantern_bar_${sideTag}_${m + 1}`,
          [mx, -0.132 * S, mz],
          [mx, 0.022 * S, mz],
          0.006 * S, matIron, { embed: 0.008 * S, parent: lanternGroup }
        );
      }
    }
    roofGeo.dispose(); panGeo.dispose(); glassGeo.dispose(); flameGeo.dispose(); chainRingGeo.dispose();
  }

  // 6. Optional Structure Knob #2: Braided Gold Cords & Weighted Silk Tassels
  if (L.hasTasselTrim) {
    const tasselBellGeo = makeLatheProfile([
      [0, 0.028 * S],
      [0.018 * S, 0.022 * S],
      [0.022 * S, 0.006 * S],
      [0.015 * S, 0],
      [0, 0]
    ], 10);
    const tasselSkirtGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.026 * S, -0.095 * S],
      [0.018 * S, -0.115 * S],
      [0, -0.115 * S]
    ], 10);

    const hemTassels = [
      ['c', 0, -hemDrop - 0.022 * S],
      ['l', hemW * 0.44, -0.032 * S],
      ['r', -hemW * 0.44, -0.032 * S]
    ];
    for (const [tag, tx, ty] of hemTassels) {
      const bell = makeMesh(`banner_hem_tassel_cap_${tag}`, tasselBellGeo, matBrass);
      bell.position.set(tipLocal[0] + tx, tipLocal[1] + ty, tipLocal[2]);
      tipHost.add(bell);

      const skirt = makeMesh(`banner_hem_tassel_skirt_${tag}`, tasselSkirtGeo, matGoldCord);
      skirt.position.set(tipLocal[0] + tx, tipLocal[1] + ty, tipLocal[2]);
      tipHost.add(skirt);
    }

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cordX = sx * (L.bannerWidth * 0.5 + 0.055 * S);
      const cordGeo = makeTaperedTube([
        [sx * (L.crossbarHalfW - 0.045 * S), L.crossbarY, L.bannerZ],
        [cordX + sx * 0.018 * S, L.crossbarY - 0.14 * S, L.bannerZ + 0.012 * S],
        [cordX, L.crossbarY - 0.34 * S, L.bannerZ + 0.008 * S]
      ], 0.0085 * S, 10, 6);
      const cordMesh = makeMesh(`banner_side_cord_${sideTag}`, cordGeo, matGoldCord);
      animGroup.add(cordMesh);
      cordGeo.dispose();

      const sBell = makeMesh(`banner_side_tassel_cap_${sideTag}`, tasselBellGeo, matBrass);
      sBell.position.set(cordX, L.crossbarY - 0.355 * S, L.bannerZ + 0.008 * S);
      animGroup.add(sBell);

      const sSkirt = makeMesh(`banner_side_tassel_skirt_${sideTag}`, tasselSkirtGeo, matGoldCord);
      sSkirt.position.set(cordX, L.crossbarY - 0.355 * S, L.bannerZ + 0.008 * S);
      animGroup.add(sSkirt);
    }
    tasselBellGeo.dispose();
    tasselSkirtGeo.dispose();
  }

  // 7. Standard Sockets & Low-Poly Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.bannerHeight, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.crossbarY, -0.045 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthTopY, L.rPlinthTop * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastMesh, {
    name: 'col_banner_mast',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(crossbarMesh, {
    name: 'col_banner_crossbar',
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