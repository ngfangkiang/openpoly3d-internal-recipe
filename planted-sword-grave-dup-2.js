// Asset: planted_sword_grave | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Hero knight's memorial mound with planted greatsword, carved headstone, and asymmetric relics.
export const meta = {
  id: 'planted_sword_grave',
  name: 'Planted Sword Grave',
  pack: 'medieval_kingdom',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'storytelling_landmark', 'night_glow', 'customizable_colorway'],
  sceneTags: ['grave', 'sword', 'memorial', 'medieval', 'knight', 'diorama', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    offering_front: 'Front stone offering ledge for candles, flowers, or small tribute props',
    hilt_top: 'Sword pommel crown anchor for spirit wisps, birds, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'knight_moss',
      options: ['knight_moss', 'ashen_crypt', 'paladin_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    swordHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.72,
      step: 0.05
    },
    hasMemorialRelics: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Knight Grave',
      values: { colorway: 'knight_moss', accentColor: '', swordHeight: 1.38, hasMemorialRelics: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Cairn',
      values: { colorway: 'ashen_crypt', accentColor: '', swordHeight: 1.05, hasMemorialRelics: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Paladin Shrine',
      values: { colorway: 'paladin_gold', accentColor: '', swordHeight: 1.72, hasMemorialRelics: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Vigil Rune Grave',
      values: { colorway: 'ashen_crypt', accentColor: '#00E5FF', swordHeight: 1.45, hasMemorialRelics: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High Blade Monument',
      values: { colorway: 'paladin_gold', accentColor: '#FF9E2C', swordHeight: 1.55, hasMemorialRelics: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'weathered_stone_cairn',
    'medieval_iron_brazier',
    'knight_memorial_banner',
    'mossy_graveyard_fence'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeDiamondBlade,
    makeSubdividedSheet, wrapRibbonOnSurface, makeGroundFoliageClump, makeFoliageAlphaTexture,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['knight_moss', 'ashen_crypt', 'paladin_gold'], 'knight_moss');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const swordHeight = clamp(options.swordHeight, 1.05, 1.72, 1.38);
  const hasMemorialRelics = options.hasMemorialRelics !== undefined ? Boolean(options.hasMemorialRelics) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({ colorway, accentColor, swordHeight, hasMemorialRelics, nightMode, scale: S });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    knight_moss: {
      stone: '#7E8690',
      stoneDark: '#5A616B',
      earth: '#6E553E',
      moss: '#4F9446',
      steel: '#B4C0CC',
      brass: '#D4A24C',
      iron: '#3A414A',
      cloth: '#B83948',
      leather: '#5B3A24',
      flower: '#FFF4D6',
      glow: '#FF9E2C'
    },
    ashen_crypt: {
      stone: '#6B717C',
      stoneDark: '#474C56',
      earth: '#4E4742',
      moss: '#466E58',
      steel: '#9AA6B5',
      brass: '#A69578',
      iron: '#2F343D',
      cloth: '#465B7A',
      leather: '#3E2F26',
      flower: '#DCE8F5',
      glow: '#00E5FF'
    },
    paladin_gold: {
      stone: '#9A968E',
      stoneDark: '#706B62',
      earth: '#7A5E42',
      moss: '#5CA64A',
      steel: '#CFD9E3',
      brass: '#E5B74C',
      iron: '#454C56',
      cloth: '#2E66B8',
      leather: '#6A4125',
      flower: '#FFE27A',
      glow: '#FFAE34'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.knight_moss;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    rPlinth: 0.76 * S,
    plinthH: 0.11 * S,
    moundRx: 0.56 * S,
    moundRy: 0.24 * S,
    moundRz: 0.62 * S,
    headW: 0.54 * S,
    headH: 0.78 * S,
    headD: 0.14 * S,
    headZ: -0.42 * S,
    swordH: swordHeight * S,
    bladeLen: swordHeight * 0.72 * S,
    bladeW: 0.135 * S,
    bladeThick: 0.036 * S,
    guardW: 0.48 * S,
    guardH: 0.072 * S,
    guardD: 0.078 * S,
    gripLen: 0.28 * S,
    rGrip: 0.029 * S,
    rPommel: 0.056 * S,
    swordTiltZ: -0.085,
    swordTiltX: 0.055,
    rLantern: 0.115 * S,
    lanternH: 0.34 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matStone = makeMat('mat_grave_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matStoneDark = makeMat('mat_grave_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02 });
  const matEarth = makeMat('mat_grave_earth', 'primary_surface', { color: pal.earth, roughness: 0.91, metalness: 0.01, aoBottom: 0.55 });
  const matMoss = makeMat('mat_grave_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02, aoBottom: 0.60 });
  const matSteel = makeMat('mat_sword_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_sword_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_grave_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matLeather = makeMat('mat_sword_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
  const matCloth = makeMat('mat_memorial_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
  const matFlower = makeMat('mat_grave_flower', 'cloth_accent', { color: pal.flower, roughness: 0.52, metalness: 0.02 });
  const matGlow = makeMat('mat_grave_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, seed: 19, baseColor: '#2E6235', tipColor: pal.moss });
  const matFoliage = makeMat('mat_grave_foliage', 'primary_surface', {
    color: '#FFFFFF',
    map: grassTex,
    alphaTest: 0.35,
    roughness: 0.80,
    metalness: 0.01,
    side: THREE.DoubleSide,
    aoBottom: 0.48
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.knight_moss;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
    if (matByName.mat_grave_stone_dark) matByName.mat_grave_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_grave_earth) matByName.mat_grave_earth.color.set(p.earth);
    if (matByName.mat_grave_moss) matByName.mat_grave_moss.color.set(p.moss);
    if (matByName.mat_sword_steel) matByName.mat_sword_steel.color.set(p.steel);
    if (matByName.mat_sword_brass) matByName.mat_sword_brass.color.set(p.brass);
    if (matByName.mat_grave_iron) matByName.mat_grave_iron.color.set(p.iron);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_memorial_cloth) matByName.mat_memorial_cloth.color.set(p.cloth);
    if (matByName.mat_grave_flower) matByName.mat_grave_flower.color.set(p.flower);
    if (matByName.mat_grave_glow) {
      matByName.mat_grave_glow.color.set(g);
      setDayEmissive(matByName.mat_grave_glow, g, 0.22);
      setNightEmissive(matByName.mat_grave_glow, g, 1.50);
    }
  });

  const baseGroup = makeGroup('grave_base_cluster');
  animGroup.add(baseGroup);

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.98, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.95, L.plinthH * 0.82],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 16, [1.0, 1.0, 1.08]);
  const plinthMesh = markNamedPart(makeMesh('grave_plinth_base', plinthGeo, matStoneDark));
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundGeo = makeSmoothBlob(1.0, {
    wSeg: 18,
    hSeg: 12,
    amp: 0.06,
    freq: 2.6,
    scaleX: L.moundRx,
    scaleY: L.moundRy,
    scaleZ: L.moundRz,
    seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('grave_earth_mound', moundGeo, matEarth));
  moundMesh.position.set(0, L.plinthH * 0.72 + L.moundRy * 0.35, 0.03 * S);
  baseGroup.add(moundMesh);
  moundGeo.dispose();

  const kerbGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.14 * S, 0.15 * S, 0.025 * S, 1, 2.5)));
  for (let i = 0; i < 7; i++) {
    const ang = -Math.PI * 0.82 + (i / 6) * Math.PI * 1.64;
    const kr = L.rPlinth * 0.82;
    const kerb = makeMesh(`grave_kerbstone_${i + 1}`, kerbGeo, i % 2 === 0 ? matStone : matStoneDark);
    kerb.position.set(Math.sin(ang) * kr, L.plinthH + 0.045 * S, Math.cos(ang) * kr * 1.04);
    kerb.rotation.set((rand() - 0.5) * 0.08, ang + (rand() - 0.5) * 0.14, (rand() - 0.5) * 0.08);
    baseGroup.add(kerb);
  }
  kerbGeo.dispose();

  const offerSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.075 * S, 0.24 * S, 0.018 * S, 2, L.smoothness));
  const offerSlab = markNamedPart(makeMesh('grave_offering_slab', offerSlabGeo, matStone));
  offerSlab.position.set(0, L.plinthH + 0.032 * S, L.rPlinth * 0.64);
  baseGroup.add(offerSlab);
  offerSlabGeo.dispose();

  const headPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.14 * S, 0.14 * S, L.headD + 0.14 * S, 0.022 * S, 2, L.smoothness));
  const headPlinth = makeMesh('grave_headstone_plinth', headPlinthGeo, matStoneDark);
  headPlinth.position.set(0, L.plinthH + 0.09 * S, L.headZ);
  baseGroup.add(headPlinth);
  headPlinthGeo.dispose();

  const hw = L.headW * 0.5;
  const headPts = [
    [-hw, 0],
    [hw, 0],
    [hw * 0.94, L.headH * 0.68],
    [hw * 0.72, L.headH * 0.88],
    [hw * 0.34, L.headH * 0.98],
    [0, L.headH],
    [-hw * 0.34, L.headH * 0.98],
    [-hw * 0.72, L.headH * 0.88],
    [-hw * 0.94, L.headH * 0.68]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headD, 0.022 * S, {
    axis: 'z',
    cornerRadius: 0.024 * S,
    bevelSegments: 2
  }));
  const headstone = markNamedPart(makeMesh('grave_headstone', headGeo, matStone));
  headstone.position.set(0, L.plinthH + 0.12 * S, L.headZ);
  headstone.rotation.x = -0.07;
  baseGroup.add(headstone);
  headGeo.dispose();

  const tabletGeo = makeRecessedPanel(L.headW * 0.66, L.headH * 0.50, 0.048 * S, 0.036 * S, 0.024 * S, 0.010 * S);
  const tabletMesh = markNamedPart(makeMesh('grave_epitaph_tablet', tabletGeo, matStoneDark));
  tabletMesh.position.set(0, L.headH * 0.44, L.headD * 0.5 + 0.014 * S);
  headstone.add(tabletMesh);
  tabletGeo.dispose();

  const matCrest = makeCanvasDecal('mat_grave_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.stoneDark,
      primaryColor: pal.brass,
      accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.16 });
  mountSurfaceDecal('grave_headstone_crest', tabletMesh, matCrest, [L.headW * 0.50, L.headH * 0.38], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.0045 * S,
    parent: headstone
  });

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.headH * 0.64, 0.08 * S, 0.018 * S, 2, L.smoothness, 0.78));
  const rearRib = makeMesh('grave_headstone_buttress', rearRibGeo, matStoneDark);
  rearRib.position.set(0, L.headH * 0.32, -L.headD * 0.5 - 0.028 * S);
  headstone.add(rearRib);
  rearRibGeo.dispose();

  const wedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14 * S, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.78, scaleZ: 0.95, seed: 31
  })));
  for (const [wi, wx, wy, wz, sc] of [
    [1, -0.13, 0.25, 0.09, 1.05],
    [2, 0.14, 0.24, 0.06, 0.92],
    [3, 0.02, 0.23, -0.12, 0.86]
  ]) {
    const rock = makeMesh(`grave_wedge_boulder_${wi}`, wedgeGeo, wi === 2 ? matStoneDark : matStone);
    rock.position.set(wx * S, wy * S, wz * S);
    rock.scale.setScalar(sc);
    rock.rotation.set(0.12 * wi, 0.9 * wi, -0.08 * wi);
    baseGroup.add(rock);
  }
  wedgeGeo.dispose();

  const mossGeo = makeSmoothBlob(0.14 * S, {
    wSeg: 10, hSeg: 8, amp: 0.11, freq: 3.1, scaleX: 1.32, scaleY: 0.45, scaleZ: 1.15, seed: 42
  });
  for (const [mi, mx, my, mz, sc] of [
    [1, 0.24, 0.21, -0.26, 1.0],
    [2, -0.28, 0.19, 0.24, 0.88],
    [3, -0.18, 0.82, -0.46, 0.72],
    [4, 0.26, 0.18, 0.22, 0.76]
  ]) {
    const moss = makeMesh(`grave_moss_pad_${mi}`, mossGeo, matMoss);
    moss.position.set(mx * S, my * S, mz * S);
    moss.scale.setScalar(sc);
    baseGroup.add(moss);
  }
  mossGeo.dispose();

  for (const [fi, fx, fy, fz, ry] of [
    [1, -0.34, 0.16, 0.34, 0.4],
    [2, 0.36, 0.17, -0.22, 1.8],
    [3, -0.32, 0.15, -0.32, 2.6]
  ]) {
    const clump = makeGroundFoliageClump(`grave_grass_tuft_${fi}`, matFoliage, {
      blades: 6, width: 0.15 * S, height: 0.19 * S, tiltDeg: 22
    });
    clump.position.set(fx * S, fy * S, fz * S);
    clump.rotation.y = ry;
    baseGroup.add(clump);
  }

  const blossomGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 4.0, scaleX: 1.2, scaleY: 0.55, scaleZ: 1.2, seed: 7 });
  const stemGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.005 * S, 0.08 * S], [0, 0.08 * S]], 6);
  for (const [bi, bx, by, bz] of [
    [1, -0.31, 0.17, 0.36],
    [2, -0.24, 0.19, 0.32],
    [3, 0.34, 0.17, -0.19]
  ]) {
    const stem = makeMesh(`grave_flower_stem_${bi}`, stemGeo, matMoss);
    stem.position.set(bx * S, by * S, bz * S);
    stem.rotation.z = (bi - 2) * 0.14;
    const head = makeMesh(`grave_flower_blossom_${bi}`, blossomGeo, matFlower);
    head.position.set(0, 0.082 * S, 0);
    stem.add(head);
    baseGroup.add(stem);
  }
  blossomGeo.dispose();
  stemGeo.dispose();

  const swordGroup = makeGroup('planted_sword_assembly');
  const swordAnchorY = 0.24 * S;
  swordGroup.position.set(0.02 * S, swordAnchorY, 0.04 * S);
  swordGroup.rotation.set(L.swordTiltX, 0.12, L.swordTiltZ);
  animGroup.add(swordGroup);

  const bladeEmbed = 0.18 * S;
  const guardY = L.bladeLen - bladeEmbed;
  const bladeGeo = makeDiamondBlade(L.bladeLen, L.bladeW, L.bladeW * 0.84, L.bladeThick, 0.18);
  const bladeMesh = markNamedPart(makeMesh('sword_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, guardY, 0);
  bladeMesh.rotation.z = Math.PI;
  swordGroup.add(bladeMesh);
  bladeGeo.dispose();

  const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW * 0.24, L.bladeLen * 0.62, L.bladeThick * 0.92, 0.006 * S, 1, 2.8));
  const fullerMesh = makeMesh('sword_blade_fuller', fullerGeo, matIron);
  fullerMesh.position.set(0, guardY - L.bladeLen * 0.33, 0);
  swordGroup.add(fullerMesh);
  fullerGeo.dispose();

  const runeStripGeo = makeRoundedBox(L.bladeW * 0.11, L.bladeLen * 0.32, L.bladeThick * 1.04, 0.004 * S, 1, 2.6);
  const runeStrip = markNamedPart(makeMesh('sword_rune_inlay', runeStripGeo, matGlow, false));
  runeStrip.position.set(0, guardY - L.bladeLen * 0.26, 0);
  swordGroup.add(runeStrip);
  runeStripGeo.dispose();

  const gw = L.guardW * 0.5;
  const gh = L.guardH * 0.5;
  const guardPts = [
    [-gw, gh * 1.15],
    [-gw * 0.52, gh * 0.45],
    [-gw * 0.18, gh * 0.95],
    [gw * 0.18, gh * 0.95],
    [gw * 0.52, gh * 0.45],
    [gw, gh * 1.15],
    [gw * 0.92, -gh * 0.65],
    [gw * 0.35, -gh * 0.95],
    [0, -gh * 1.35],
    [-gw * 0.35, -gh * 0.95],
    [-gw * 0.92, -gh * 0.65]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardD, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const guardMesh = markNamedPart(makeMesh('sword_crossguard', guardGeo, matBrass));
  guardMesh.position.set(0, guardY + 0.015 * S, 0);
  swordGroup.add(guardMesh);
  guardGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW * 1.16, 0.088 * S, L.guardD + 0.018 * S, 0.014 * S, 2, L.smoothness));
  const collarMesh = makeMesh('sword_guard_collar', collarGeo, matIron);
  collarMesh.position.set(0, guardY + 0.015 * S, 0);
  swordGroup.add(collarMesh);
  collarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sz of [-1, 1]) {
    const stud = makeMesh(`sword_guard_stud_${sz > 0 ? 'f' : 'b'}`, studGeo, matBrass);
    stud.position.set(0, guardY + 0.015 * S, sz * (L.guardD * 0.5 + 0.012 * S));
    swordGroup.add(stud);
  }
  studGeo.dispose();

  const gripBotY = guardY + L.guardH * 0.55;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.12, 0],
    [L.rGrip * 1.04, L.gripLen * 0.25],
    [L.rGrip * 0.94, L.gripLen * 0.55],
    [L.rGrip * 1.02, L.gripLen * 0.85],
    [L.rGrip * 1.15, L.gripLen],
    [0, L.gripLen]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('sword_grip', gripGeo, matLeather));
  gripMesh.position.set(0, gripBotY, 0);
  swordGroup.add(gripMesh);
  gripGeo.dispose();

  const wrapGeo = wrapRibbonOnSurface(
    (y) => {
      const t = y / L.gripLen;
      return L.rGrip * (1.02 - 0.08 * Math.sin(t * Math.PI));
    },
    0.015 * S,
    L.gripLen - 0.015 * S,
    { turns: 5.5, samples: 44, thickness: 0.008 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
  );
  const wrapMesh = makeMesh('sword_grip_wrap', wrapGeo, matBrass);
  wrapMesh.position.set(0, gripBotY, 0);
  swordGroup.add(wrapMesh);
  wrapGeo.dispose();

  const pommelY = gripBotY + L.gripLen + L.rPommel * 0.72;
  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.rPommel * 0.9],
    [L.rGrip * 1.25, -L.rPommel * 0.82],
    [L.rPommel * 1.05, -L.rPommel * 0.25],
    [L.rPommel * 1.12, 0.10 * L.rPommel],
    [L.rPommel * 0.76, L.rPommel * 0.82],
    [L.rPommel * 0.34, L.rPommel * 1.08],
    [0, L.rPommel * 1.15]
  ], 12));
  const pommelMesh = markNamedPart(makeMesh('sword_pommel', pommelGeo, matBrass));
  pommelMesh.position.set(0, pommelY, 0);
  swordGroup.add(pommelMesh);
  pommelGeo.dispose();

  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sz of [-1, 1]) {
    const pGem = makeMesh(`sword_pommel_gem_${sz > 0 ? 'f' : 'b'}`, pommelGemGeo, matGlow, false);
    pGem.position.set(0, pommelY, sz * (L.rPommel * 0.88));
    pGem.scale.set(0.95, 1.15, 0.65);
    swordGroup.add(pGem);
  }
  pommelGemGeo.dispose();

  const hiltTopLocal = new THREE.Vector3(0, pommelY + L.rPommel * 1.18, 0);
  swordGroup.updateMatrix();
  const hiltTopWorld = hiltTopLocal.clone().applyMatrix4(swordGroup.matrix);

  if (hasMemorialRelics) {
    const quillonLocal = new THREE.Vector3(L.guardW * 0.34, guardY + 0.01 * S, 0);
    const quillonWorld = quillonLocal.clone().applyMatrix4(swordGroup.matrix);
    const ribbonPivot = markNamedPart(mountPivotAtLocal('flag_ribbon_pivot', animGroup, [quillonWorld.x, quillonWorld.y, quillonWorld.z], {
      role: 'cloth_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-25, 25] }
    }));

    const knotGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.08, seed: 23 });
    const knotMesh = makeMesh('memorial_ribbon_knot', knotGeo, matCloth);
    ribbonPivot.add(knotMesh);
    knotGeo.dispose();

    const ribbonGeo = makeSubdividedSheet(0.11 * S, 0.44 * S, 0.012 * S, {
      segX: 5,
      segY: 12,
      topWidthRatio: 0.72,
      bottomWidthRatio: 1.18,
      curveZ: -0.10 * S,
      slopeZ: -0.05 * S,
      wrapCurvX: 0.9,
      pleatAmp: 0.014 * S,
      pleatCount: 3,
      centered: false
    });
    const ribbonRig = bindAutoSkinByAxis('memorial_ribbon_banner', ribbonGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag_ribbon',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: ribbonPivot,
      ignoreGroundAlign: true
    });
    ribbonRig.mesh.receiveShadow = false;
    ribbonGeo.dispose();

    const shieldGroup = makeGroup('relic_knight_shield');
    shieldGroup.position.set(-0.42 * S, L.plinthH + 0.05 * S, 0.14 * S);
    shieldGroup.rotation.set(-0.24, 0.48, -0.12);
    animGroup.add(shieldGroup);

    const shieldPts = [
      [-0.17 * S, 0.44 * S],
      [0, 0.48 * S],
      [0.17 * S, 0.44 * S],
      [0.15 * S, 0.18 * S],
      [0, 0],
      [-0.15 * S, 0.18 * S]
    ];
    const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.042 * S, 0.010 * S, {
      axis: 'z',
      cornerRadius: 0.016 * S,
      bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('relic_shield_body', shieldGeo, matIron));
    shieldGroup.add(shieldMesh);
    shieldGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.052 * S, 0.018 * S],
      [0.026 * S, 0.036 * S],
      [0, 0.044 * S]
    ], 12));
    const bossMesh = makeMesh('relic_shield_boss', bossGeo, matBrass);
    bossMesh.rotation.x = Math.PI * 0.5;
    bossMesh.position.set(0, 0.27 * S, 0.022 * S);
    shieldGroup.add(bossMesh);
    bossGeo.dispose();

    const shieldDecalMat = makeCanvasDecal('mat_shield_crest', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
        bgColor: pal.cloth,
        primaryColor: pal.brass,
        accentColor: pal.steel
      });
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('relic_shield_emblem', shieldMesh, shieldDecalMat, [0.22 * S, 0.26 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });

    const lanternX = 0.42 * S;
    const lanternZ = 0.30 * S;
    const lanternBaseY = L.plinthH - 0.006 * S;
    const lanternGroup = makeGroup('relic_stone_lantern');
    lanternGroup.position.set(lanternX, lanternBaseY, lanternZ);
    animGroup.add(lanternGroup);

    const lanPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.04, 0],
      [L.rLantern * 0.96, 0.055 * S],
      [L.rLantern * 0.72, 0.08 * S],
      [L.rLantern * 0.78, 0.12 * S],
      [0, 0.12 * S]
    ], 8));
    const lanPed = markNamedPart(makeMesh('relic_lantern_base', lanPedGeo, matStone));
    lanternGroup.add(lanPed);
    lanPedGeo.dispose();

    const coreBotY = 0.115 * S;
    const coreH = 0.135 * S;
    const lanCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.50, 0],
      [L.rLantern * 0.56, coreH * 0.5],
      [L.rLantern * 0.50, coreH],
      [0, coreH]
    ], 10);
    const lanCore = markNamedPart(makeMesh('relic_lantern_core', lanCoreGeo, matGlow, false));
    lanCore.position.set(0, coreBotY, 0);
    lanternGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = Math.PI * 0.25 + k * Math.PI * 0.5;
      const sx = Math.cos(a) * L.rLantern * 0.68;
      const sz = Math.sin(a) * L.rLantern * 0.68;
      makeStrutBetween(`relic_lantern_post_${k + 1}`, [sx, coreBotY, sz], [sx, coreBotY + coreH + 0.01 * S, sz], 0.011 * S, matIron, {
        parent: lanternGroup,
        embed: 0.012 * S
      });
    }

    const lanRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.12, 0.025 * S],
      [L.rLantern * 0.62, 0.088 * S],
      [L.rLantern * 0.24, 0.125 * S],
      [0, 0.135 * S]
    ], 8));
    const lanRoof = markNamedPart(makeMesh('relic_lantern_cap', lanRoofGeo, matStoneDark));
    lanRoof.position.set(0, coreBotY + coreH - 0.005 * S, 0);
    lanternGroup.add(lanRoof);
    lanRoofGeo.dispose();
  }

  addSocket('offering_front', animGroup, [0, L.plinthH + 0.070 * S, L.rPlinth * 0.64], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hilt_top', animGroup, [hiltTopWorld.x, hiltTopWorld.y, hiltTopWorld.z], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_grave_mound_headstone',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(swordGroup, {
    name: 'col_planted_sword',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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