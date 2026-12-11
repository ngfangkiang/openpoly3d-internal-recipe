// Asset: dungeon_book_lectern | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted gothic dungeon lectern with hinged slanted desk, hidden relic cavity, open grimoire, and twin sconces.

export const meta = {
  id: 'dungeon_book_lectern',
  name: 'Dungeon Book Lectern',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'reading_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'lectern', 'book', 'grimoire', 'arcane', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Slanted lectern desk surface for placing grimoires, scrolls, or relics',
    interior_socket: 'Hidden compartment beneath the hinged reading desk for keys or crystals',
    slot_1: 'Left wrought-iron sconce holder flanking the lectern desk',
    slot_2: 'Right wrought-iron sconce holder flanking the lectern desk'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crypt',
      options: ['obsidian_crypt', 'royal_archive', 'blood_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lecternHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.05,
      max: 1.45,
      step: 0.05
    },
    hasGrimoire: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCandles: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crypt Lectern',
      values: { colorway: 'obsidian_crypt', accentColor: '', lecternHeight: 1.22, hasGrimoire: true, hasSideCandles: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Bare Apprentice Stand',
      values: { colorway: 'royal_archive', accentColor: '', lecternHeight: 1.05, hasGrimoire: false, hasSideCandles: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Sanctum Pulpit',
      values: { colorway: 'blood_sanctum', accentColor: '', lecternHeight: 1.45, hasGrimoire: true, hasSideCandles: true, openAmount: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Arcane Midnight Ritual',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', lecternHeight: 1.25, hasGrimoire: true, hasSideCandles: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Royal Archive Desk',
      values: { colorway: 'royal_archive', accentColor: '#FF9E2C', lecternHeight: 1.18, hasGrimoire: true, hasSideCandles: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_arcane_grimoire',
    'wrought_iron_candelabra',
    'dungeon_stone_altar',
    'hanging_rune_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crypt', 'royal_archive', 'blood_sanctum'], 'obsidian_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lecternHeight = clamp(options.lecternHeight, 1.05, 1.45, 1.22);
  const hasGrimoire = options.hasGrimoire !== undefined ? Boolean(options.hasGrimoire) : true;
  const hasSideCandles = options.hasSideCandles !== undefined ? Boolean(options.hasSideCandles) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lecternHeight, hasGrimoire, hasSideCandles, openAmount, nightMode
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
    obsidian_crypt: {
      stone: '#525964', wood: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
      velvet: '#8C2332', leather: '#5A3224', parchment: '#EDE0C4', wax: '#F2E7D3',
      rune: '#00E5FF', flame: '#FF9E2C'
    },
    royal_archive: {
      stone: '#7E7970', wood: '#9C6B3F', iron: '#4B453F', brass: '#E6B84C',
      velvet: '#2B4C8C', leather: '#6B3E26', parchment: '#F5ECD8', wax: '#FFF6E5',
      rune: '#FF9E2C', flame: '#FFB347'
    },
    blood_sanctum: {
      stone: '#3E434D', wood: '#4D2F26', iron: '#2C3038', brass: '#C8804C',
      velvet: '#7A1C2A', leather: '#471E22', parchment: '#E5D3B3', wax: '#EADBC8',
      rune: '#FF3B6B', flame: '#FF7847'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);
  const flameHex = pal.flame;

  const S = lecternHeight / 1.22;
  const plinthBotH = 0.074 * S;
  const plinthBotW = 0.62 * S;
  const plinthBotD = 0.54 * S;
  const plinthTopH = 0.062 * S;
  const plinthTopW = 0.46 * S;
  const plinthTopD = 0.40 * S;
  const plinthH = plinthBotH + plinthTopH;

  const deskBoxW = 0.56 * S;
  const deskBoxH = 0.155 * S;
  const deskBoxD = 0.42 * S;
  const deskTiltRad = 0.28;
  const wedgeFrontH = 0.024 * S;
  const wedgeRearH = wedgeFrontH + deskBoxD * Math.tan(deskTiltRad);
  const deskBoardW = deskBoxW + 0.14 * S;
  const deskBoardD = deskBoxD / Math.cos(deskTiltRad) + 0.09 * S;
  const deskBoardThick = 0.030 * S;

  const deskBaseY = lecternHeight - deskBoxH - wedgeRearH * 0.72;
  const colBotY = plinthH - 0.014 * S;
  const colTopY = deskBaseY + 0.018 * S;
  const colH = Math.max(0.32 * S, colTopY - colBotY);

  const lidHingeY = deskBaseY + deskBoxH;
  const lidHingeZ = -deskBoxD * 0.5;
  const sconceX = deskBoardW * 0.5 + 0.082 * S;
  const sconceTopY = deskBaseY + deskBoxH * 0.88;

  const L = strictLayout({
    S, lecternHeight, plinthBotH, plinthBotW, plinthBotD, plinthTopH, plinthTopW, plinthTopD, plinthH,
    deskBoxW, deskBoxH, deskBoxD, deskTiltRad, wedgeFrontH, wedgeRearH,
    deskBoardW, deskBoardD, deskBoardThick, deskBaseY, colBotY, colTopY, colH,
    lidHingeY, lidHingeZ, sconceX, sconceTopY,
    hasGrimoire: hasGrimoire ? 1 : 0,
    hasSideCandles: hasSideCandles ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_lectern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: weather
  });
  const matWood = makeMat('mat_lectern_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: weather
  });
  const matIron = makeMat('mat_lectern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_lectern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_lectern_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_grimoire_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matParchment = makeMat('mat_grimoire_pages', 'secondary_trim', {
    color: pal.parchment, roughness: 0.82, metalness: 0.01
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_arcane_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.16,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.48,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crypt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_lectern_stone) matByName.mat_lectern_stone.color.set(p.stone);
    if (matByName.mat_lectern_wood) matByName.mat_lectern_wood.color.set(p.wood);
    if (matByName.mat_lectern_iron) matByName.mat_lectern_iron.color.set(p.iron);
    if (matByName.mat_lectern_brass) matByName.mat_lectern_brass.color.set(p.brass);
    if (matByName.mat_lectern_velvet) matByName.mat_lectern_velvet.color.set(p.velvet);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_grimoire_pages) matByName.mat_grimoire_pages.color.set(p.parchment);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_arcane_rune) {
      matByName.mat_arcane_rune.color.set(rColor);
      setDayEmissive(matByName.mat_arcane_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_arcane_rune, rColor, 1.45);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.48);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.65);
    }
  });

  // --- 1. Stepped Stone Plinth & Iron Corner Clamps ---
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.022 * S, 2, smooth, 0.95));
  const plinthBot = markNamedPart(makeMesh('lectern_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.018 * S, 2, smooth, 0.92));
  const plinthTop = markNamedPart(makeMesh('lectern_plinth_step', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthBotH * 0.86, 0.088 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clampMesh = makeMesh(`plinth_clamp_${tag}`, clampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthBotW * 0.5 - 0.032 * S), L.plinthBotH * 0.44, sz * (L.plinthBotD * 0.5 - 0.032 * S));
      animGroup.add(clampMesh);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthBotW * 0.5 - 0.012 * S), L.plinthBotH * 0.86, sz * (L.plinthBotD * 0.5 - 0.012 * S));
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();

  // --- 2. Sculpted Pedestal Column, Gothic Buttresses & Front/Rear Crests ---
  const colPts = [
    [0, 0],
    [0.155 * S, 0],
    [0.162 * S, L.colH * 0.06],
    [0.132 * S, L.colH * 0.14],
    [0.104 * S, L.colH * 0.45],
    [0.128 * S, L.colH * 0.52],
    [0.102 * S, L.colH * 0.58],
    [0.118 * S, L.colH * 0.84],
    [0.175 * S, L.colH * 0.94],
    [0.182 * S, L.colH],
    [0, L.colH]
  ];
  const colGeo = makeLatheProfile(colPts, 16, null, 34);
  const colMesh = markNamedPart(makeMesh('lectern_column', colGeo, matWood));
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.142 * S, 0], [0.148 * S, 0.018 * S], [0.148 * S, 0.042 * S], [0.142 * S, 0.060 * S], [0, 0.060 * S]
  ], 16, null, 32);
  const midCollar = makeMesh('column_iron_collar', collarGeo, matIron);
  midCollar.position.set(0, L.colBotY + L.colH * 0.49, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  const finPts = [
    [0.055 * S, 0],
    [0.205 * S, 0],
    [0.195 * S, L.colH * 0.12],
    [0.135 * S, L.colH * 0.42],
    [0.155 * S, L.colH * 0.78],
    [0.178 * S, L.colH * 0.92],
    [0.055 * S, L.colH * 0.92]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.038 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  for (const [fIdx, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, -Math.PI * 0.5]]) {
    const fin = makeMesh(`column_buttress_${fIdx}`, finGeo, matStone);
    fin.position.set(0, L.colBotY + 0.008 * S, 0);
    fin.rotation.y = ang;
    animGroup.add(fin);
  }
  finGeo.dispose();

  const shieldPts = [
    [-0.068 * S, 0.062 * S], [0.068 * S, 0.062 * S],
    [0.060 * S, -0.025 * S], [0, -0.088 * S], [-0.060 * S, -0.025 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.020 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const rGem = 0.020 * S;
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0)));
  for (const sz of [1, -1]) {
    const sideTag = sz > 0 ? 'front' : 'back';
    const shield = makeMesh(`column_crest_${sideTag}`, shieldGeo, matBrass);
    shield.position.set(0, L.colBotY + L.colH * 0.52, sz * (0.148 * S));
    if (sz < 0) shield.rotation.y = Math.PI;
    animGroup.add(shield);

    const crestGem = makeMesh(`column_crest_gem_${sideTag}`, gemGeo, matRune, false);
    crestGem.position.set(0, L.colBotY + L.colH * 0.52, sz * (0.164 * S));
    animGroup.add(crestGem);
  }
  shieldGeo.dispose();

  // --- 3. Hollow Desk Carcass, Velvet Secret Compartment & Rear Hinges ---
  const deskCarcassGeo = makeRecessedPanel(L.deskBoxW, L.deskBoxH, L.deskBoxD, 0.044 * S, L.deskBoxH * 0.72, 0.012 * S, { upAxis: '+y' });
  const deskCarcass = markNamedPart(makeMesh('desk_carcass', deskCarcassGeo, matWood));
  deskCarcass.position.set(0, L.deskBaseY + L.deskBoxH * 0.5, 0);
  animGroup.add(deskCarcass);
  deskCarcassGeo.dispose();

  const deskCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.deskBoxH + 0.008 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`desk_corner_${tag}`, deskCornerGeo, matIron);
      corner.position.set(sx * (L.deskBoxW * 0.5 - 0.014 * S), L.deskBaseY + L.deskBoxH * 0.5, sz * (L.deskBoxD * 0.5 - 0.014 * S));
      animGroup.add(corner);
    }
  }
  deskCornerGeo.dispose();

  const cavityFloorY = L.deskBaseY + L.deskBoxH * 0.28;
  const velvetGeo = makeRoundedBox(L.deskBoxW - 0.098 * S, 0.014 * S, L.deskBoxD - 0.098 * S, 0.004 * S, 1, 2.4);
  const velvetLiner = makeMesh('desk_velvet_liner', velvetGeo, matVelvet);
  velvetLiner.position.set(0, cavityFloorY + 0.007 * S, 0);
  animGroup.add(velvetLiner);
  velvetGeo.dispose();

  // Hidden interior arcane relic crystal & rolled parchment scroll
  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const relicGem = markNamedPart(makeMesh('secret_relic_crystal', relicGemGeo, matRune, false));
  relicGem.position.set(-0.08 * S, cavityFloorY + 0.046 * S, 0.01 * S);
  relicGem.rotation.set(0.25, 0.65, 0.15);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  const rScroll = 0.022 * S;
  const scrollGeo = makeLatheProfile([
    [0, -0.11 * S], [rScroll, -0.11 * S], [rScroll * 0.94, 0], [rScroll, 0.11 * S], [0, 0.11 * S]
  ], 12, null, 28);
  const scrollMesh = makeMesh('secret_scroll', scrollGeo, matParchment);
  scrollMesh.rotation.z = Math.PI * 0.5;
  scrollMesh.rotation.y = 0.22;
  scrollMesh.position.set(0.07 * S, cavityFloorY + 0.014 * S + rScroll, -0.02 * S);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const scrollTieGeo = makeRoundedBox(0.022 * S, rScroll * 2.18, rScroll * 2.18, 0.004 * S, 1, 2.4);
  const scrollTie = makeMesh('secret_scroll_tie', scrollTieGeo, matVelvet);
  scrollTie.position.set(0.07 * S, cavityFloorY + 0.014 * S + rScroll, -0.02 * S);
  scrollTie.rotation.y = 0.22;
  animGroup.add(scrollTie);
  scrollTieGeo.dispose();

  // Front lock escutcheon + glowing rune gem + front banner decal
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.044 * S], [0.056 * S, 0.044 * S], [0.044 * S, -0.044 * S], [0, -0.064 * S], [-0.044 * S, -0.044 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('desk_lock_plate', lockGeo, matBrass));
  lockPlate.position.set(0, L.deskBaseY + L.deskBoxH * 0.56, L.deskBoxD * 0.5 + 0.008 * S);
  animGroup.add(lockPlate);
  lockGeo.dispose();

  const lockGem = makeMesh('desk_lock_gem', gemGeo, matRune, false);
  lockGem.position.set(0, L.deskBaseY + L.deskBoxH * 0.58, L.deskBoxD * 0.5 + 0.022 * S);
  animGroup.add(lockGem);
  gemGeo.dispose();

  const matRearPlaque = makeCanvasDecal('mat_lectern_back_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVUM', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('desk_rear_plaque', deskCarcass, matRearPlaque, [0.24 * S, 0.075 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear mechanical hinge knuckles on -Z rim
  const knuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.015 * S, -0.028 * S], [0.015 * S, 0.028 * S], [0, 0.028 * S]
  ], 10, null, 30);
  for (const [hIdx, hx] of [[1, -L.deskBoxW * 0.30], [2, L.deskBoxW * 0.30]]) {
    const knuckle = makeMesh(`desk_hinge_knuckle_${hIdx}`, knuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // --- 4. Hinged Slanted Reading Desk Lid (Zeroed Rest Pose + Offset Group) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  // Wedge under-structure resting flat on desk carcass top when closed
  const wedgePts = [
    [0.008 * S, 0.002 * S],
    [L.deskBoxD - 0.008 * S, 0.002 * S],
    [L.deskBoxD - 0.008 * S, L.wedgeFrontH],
    [0.008 * S, L.wedgeRearH]
  ];
  const wedgeGeo = makeBeveledExtrude(wedgePts, L.deskBoxW - 0.016 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  });
  const wedgeMesh = markNamedPart(makeMesh('desk_lid_wedge', wedgeGeo, matWood));
  wedgeMesh.position.set(0, 0, 0);
  lidOffset.add(wedgeMesh);
  wedgeGeo.dispose();

  // Slanted reading desk surface group inside lidOffset
  const deskSurfaceGroup = makeGroup('desk_surface_frame');
  deskSurfaceGroup.position.set(0, (L.wedgeFrontH + L.wedgeRearH) * 0.5 + L.deskBoardThick * 0.38, L.deskBoxD * 0.5 + 0.014 * S);
  deskSurfaceGroup.rotation.x = L.deskTiltRad;
  lidOffset.add(deskSurfaceGroup);

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskBoardW, L.deskBoardThick, L.deskBoardD, 0.012 * S, 2, smooth));
  const boardMesh = markNamedPart(makeMesh('desk_reading_board', boardGeo, matWood));
  deskSurfaceGroup.add(boardMesh);
  boardGeo.dispose();

  // Brass corner L-caps & book-stop ledge
  const bCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.deskBoardThick + 0.008 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cap = makeMesh(`board_corner_${tag}`, bCornerGeo, matBrass);
      cap.position.set(sx * (L.deskBoardW * 0.5 - 0.022 * S), 0, sz * (L.deskBoardD * 0.5 - 0.022 * S));
      deskSurfaceGroup.add(cap);
    }
  }
  bCornerGeo.dispose();

  const ledgeH = 0.044 * S;
  const ledgeD = 0.026 * S;
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deskBoardW - 0.04 * S, ledgeH, ledgeD, 0.008 * S, 1, 2.8));
  const ledgeMesh = markNamedPart(makeMesh('desk_book_ledge', ledgeGeo, matBrass));
  ledgeMesh.position.set(0, L.deskBoardThick * 0.5 + ledgeH * 0.34, L.deskBoardD * 0.5 - ledgeD * 0.5 - 0.010 * S);
  deskSurfaceGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  for (const [rIdx, rx] of [[1, -L.deskBoardW * 0.32], [2, 0], [3, L.deskBoardW * 0.32]]) {
    const lRivet = makeMesh(`ledge_rivet_${rIdx}`, rivetGeo, matIron);
    lRivet.position.set(rx, L.deskBoardThick * 0.5 + ledgeH * 0.42, L.deskBoardD * 0.5 - 0.004 * S);
    deskSurfaceGroup.add(lRivet);
  }
  rivetGeo.dispose();

  // Circular engraved arcane rune seal on desk surface (visible clearly when bare or around book)
  const matDeskRuneDecal = makeCanvasDecal('mat_desk_rune_circle', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * rad * 0.72;
      const py = cy + Math.sin(a) * rad * 0.72;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.34, metalness: 0.25,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('desk_rune_seal', boardMesh, matDeskRuneDecal, [0.34 * S, 0.34 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: deskSurfaceGroup
  });

  // --- 5. Open Ancient Grimoire (Conditional Structure Knob) ---
  if (hasGrimoire) {
    const bookGroup = markNamedPart(makeGroup('grimoire_assembly'));
    bookGroup.position.set(0, L.deskBoardThick * 0.5 + 0.006 * S, -0.012 * S);
    deskSurfaceGroup.add(bookGroup);

    const coverW = 0.23 * S;
    const coverH = 0.014 * S;
    const coverD = 0.33 * S;
    const pageW = 0.208 * S;
    const pageH = 0.036 * S;
    const pageD = 0.304 * S;
    const openTilt = 0.14;

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, coverD + 0.010 * S, 0.008 * S, 1, 2.5));
    const spineMesh = makeMesh('grimoire_spine', spineGeo, matLeather);
    spineMesh.position.set(0, 0.010 * S, 0);
    bookGroup.add(spineMesh);
    spineGeo.dispose();

    const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(coverW, coverH, coverD, 0.006 * S, 1, 2.6));
    const pageGeo = makeRoundedBox(pageW, pageH, pageD, 0.008 * S, 2, 2.2);
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, coverH + 0.006 * S, 0.034 * S, 0.004 * S, 1, 2.8));

    const matLeftPageDecal = makeCanvasDecal('mat_grimoire_page_l', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E5C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A5434';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#3B6E8C';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, w * 0.26, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.18);
      ctx2d.lineTo(w * 0.72, h * 0.56);
      ctx2d.lineTo(w * 0.28, h * 0.56);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = '#4A3120';
      ctx2d.font = 'bold 20px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARCANA IV', w * 0.5, h * 0.80, w - 44);
    }, { width: 256, height: 320, roughness: 0.80, metalness: 0.02 });

    const matRightPageDecal = makeCanvasDecal('mat_grimoire_page_r', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2E5C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A5434';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#9E2A2B';
      ctx2d.fillRect(28, 32, 48, 52);
      ctx2d.fillStyle = '#F6D365';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('M', 52, 58, 40);
      ctx2d.fillStyle = '#4A3120';
      for (let i = 0; i < 9; i++) {
        const startX = i < 3 ? 88 : 28;
        const lineW = (i % 3 === 2) ? w - startX - 58 : w - startX - 28;
        ctx2d.fillRect(startX, 38 + i * 26, Math.max(24, lineW), 6);
      }
    }, { width: 256, height: 320, roughness: 0.80, metalness: 0.02 });

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const leafGroup = makeGroup(`grimoire_leaf_${tag}`);
      leafGroup.position.set(sx * 0.022 * S, 0.012 * S, 0);
      leafGroup.rotation.z = sx * openTilt;
      bookGroup.add(leafGroup);

      const cover = makeMesh(`grimoire_cover_${tag}`, coverGeo, matLeather);
      cover.position.set(sx * coverW * 0.5, 0, 0);
      leafGroup.add(cover);

      const pages = makeMesh(`grimoire_pages_${tag}`, pageGeo, matParchment);
      pages.position.set(sx * (pageW * 0.5 + 0.004 * S), coverH * 0.5 + pageH * 0.48, 0);
      leafGroup.add(pages);

      mountSurfaceDecal(`grimoire_page_decal_${tag}`, pages, sx < 0 ? matLeftPageDecal : matRightPageDecal, [pageW * 0.88, pageD * 0.88], {
        face: '+y',
        surfaceOffset: 0.0042 * S,
        parent: leafGroup
      });

      for (const sz of [-1, 1]) {
        const cMesh = makeMesh(`grimoire_corner_${tag}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matBrass);
        cMesh.position.set(sx * (coverW - 0.012 * S), 0.001 * S, sz * (coverD * 0.5 - 0.012 * S));
        leafGroup.add(cMesh);
      }
    }
    coverGeo.dispose(); pageGeo.dispose(); claspGeo.dispose();

    // Flowing bookmark ribbon draped over the bottom ledge
    const ribbonPts = [
      [0.006 * S, 0.044 * S, -0.02 * S],
      [0.014 * S, 0.046 * S, 0.12 * S],
      [0.018 * S, 0.048 * S, 0.21 * S],
      [0.022 * S, 0.028 * S, 0.245 * S],
      [0.024 * S, -0.048 * S, 0.255 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.014 * S, 0.015 * S, 0.015 * S, 0.014 * S, 0.016 * S], 14, 6, {
      profile: 'ribbon', aspect: 0.22, normalHint: [0, 1, 0]
    });
    const ribbonMesh = makeMesh('grimoire_bookmark_ribbon', ribbonGeo, matVelvet);
    bookGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.024 * S], [0.012 * S, -0.020 * S], [0.008 * S, 0.012 * S], [0, 0.014 * S]
    ], 10);
    const tassel = makeMesh('grimoire_ribbon_tassel', tasselGeo, matBrass);
    tassel.position.set(0.024 * S, -0.056 * S, 0.255 * S);
    bookGroup.add(tassel);
    tasselGeo.dispose();
  }

  // --- 6. Twin Wrought-Iron Side Candle Sconces (Conditional Structure Knob) ---
  if (hasSideCandles) {
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.058 * S, 0.016 * S], [0.062 * S, 0.026 * S],
      [0.046 * S, 0.026 * S], [0.042 * S, 0.012 * S], [0, 0.012 * S]
    ], 14, null, 30);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.014 * S], [0.015 * S, 0.030 * S], [0.008 * S, 0.052 * S], [0, 0.072 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'r' : 'l';
      const armPts = [
        [sx * (L.deskBoxW * 0.5 - 0.022 * S), L.deskBaseY + L.deskBoxH * 0.42, 0.01 * S],
        [sx * (L.deskBoxW * 0.5 + 0.055 * S), L.deskBaseY + L.deskBoxH * 0.24, 0.015 * S],
        [sx * (L.sconceX - 0.012 * S), L.deskBaseY + L.deskBoxH * 0.56, 0.018 * S],
        [sx * L.sconceX, L.sconceTopY - 0.010 * S, 0.018 * S]
      ];
      const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.014 * S, 0.013 * S, 0.015 * S], 14, 8);
      const armMesh = markNamedPart(makeMesh(`sconce_arm_${tag}`, armGeo, matIron));
      animGroup.add(armMesh);
      armGeo.dispose();

      const saucer = makeMesh(`sconce_saucer_${tag}`, saucerGeo, matIron);
      saucer.position.set(sx * L.sconceX, L.sconceTopY - 0.012 * S, 0.018 * S);
      animGroup.add(saucer);

      const candleH = (sx > 0 ? 0.155 : 0.122) * S;
      const rCandle = 0.026 * S;
      const candleGeo = makeLatheProfile([
        [0, 0], [rCandle, 0], [rCandle * 0.96, candleH * 0.72],
        [rCandle * 1.05, candleH * 0.92], [rCandle * 0.84, candleH], [0, candleH]
      ], 12, null, 28);
      const candle = makeMesh(`sconce_candle_${tag}`, candleGeo, matWax);
      candle.position.set(sx * L.sconceX, L.sconceTopY, 0.018 * S);
      candle.rotation.z = (rand() - 0.5) * 0.06;
      animGroup.add(candle);
      candleGeo.dispose();

      const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(sx * L.sconceX, L.sconceTopY + candleH - 0.004 * S, 0.018 * S);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.deskBaseY + L.deskBoxH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', deskSurfaceGroup, [0, L.deskBoardThick * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.sconceX, L.sconceTopY + 0.010 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.sconceX, L.sconceTopY + 0.010 * S, 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lectern_body',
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