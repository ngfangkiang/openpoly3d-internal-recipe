// Asset: arena_relic_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena relic pedestal with bronze cradle prongs, draped pennants, corner braziers, and levitating arcane relic core.

export const meta = {
  id: 'arena_relic_stand',
  name: 'Arena Relic Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'relic_display', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arena', 'relic', 'pedestal', 'stand', 'shrine', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the bronze relic cradle for displaying trophies, orbs, or pickups',
    front_entry: 'Floor anchor in front of the arena crest for ritual offerings or markers',
    slot_1: 'Front-left plinth corner mount for torches, braziers, or small props',
    slot_2: 'Front-right plinth corner mount for torches, braziers, or small props',
    slot_3: 'Back-left plinth corner mount for torches, braziers, or small props',
    slot_4: 'Back-right plinth corner mount for torches, braziers, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_gold',
      options: ['colosseum_gold', 'obsidian_valor', 'astral_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.55,
      step: 0.05
    },
    hasRelicOrb: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
      label: 'Champion Relic Stand',
      values: { colorway: 'colosseum_gold', accentColor: '', standHeight: 1.15, hasRelicOrb: true, hasCornerBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Trial Plinth',
      values: { colorway: 'obsidian_valor', accentColor: '', standHeight: 0.85, hasRelicOrb: false, hasCornerBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Arena Altar',
      values: { colorway: 'colosseum_gold', accentColor: '#FF9E2C', standHeight: 1.50, hasRelicOrb: true, hasCornerBraziers: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nocturne Astral Shrine',
      values: { colorway: 'astral_sanctum', accentColor: '#00E5FF', standHeight: 1.25, hasRelicOrb: true, hasCornerBraziers: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brazier-Ring Pedestal',
      values: { colorway: 'obsidian_valor', accentColor: '#FF3B6B', standHeight: 1.05, hasRelicOrb: false, hasCornerBraziers: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_champion_trophy',
    'arena_wall_brazier',
    'stone_arena_pillar',
    'gladiator_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_gold', 'obsidian_valor', 'astral_sanctum'], 'colosseum_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.85, 1.55, 1.15);
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasRelicOrb, hasCornerBraziers, nightMode, scale: scaleVal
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
    colosseum_gold: { stone: '#8D867B', stoneDark: '#5A554E', bronze: '#D4A24C', iron: '#3A414A', cloth: '#B8323E', core: '#FF9E2C', ember: '#FF6B2C' },
    obsidian_valor: { stone: '#4E545E', stoneDark: '#2F343D', bronze: '#C79246', iron: '#2A2F38', cloth: '#7A283B', core: '#FF3B6B', ember: '#FF5A36' },
    astral_sanctum: { stone: '#7C8796', stoneDark: '#475160', bronze: '#B8C4D0', iron: '#353E4D', cloth: '#2F6FD6', core: '#00E5FF', ember: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_gold;
  const coreHex = resolveHex(accentColor, pal.core);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthLowerH = 0.14 * S;
  const plinthUpperH = 0.13 * S;
  const capitalH = 0.14 * S;
  const cradleBowlH = 0.09 * S;
  const shaftY0 = plinthLowerH + plinthUpperH;
  const shaftH = Math.max(0.32 * S, totalH - shaftY0 - capitalH);
  const capitalY0 = shaftY0 + shaftH;
  const capitalTopY = capitalY0 + capitalH;
  const cradleSeatY = capitalTopY + cradleBowlH * 0.72;
  const relicCenterY = capitalTopY + cradleBowlH + 0.17 * S;

  const rPlinthBot = 0.48 * S;
  const rPlinthTop = 0.37 * S;
  const rColumnBase = 0.24 * S;
  const rColumnWaist = 0.185 * S;
  const rColumnTop = 0.25 * S;
  const rCapital = 0.34 * S;
  const rCradle = 0.22 * S;
  const rRelic = 0.115 * S;
  const rBrazier = 0.068 * S;
  const cornerDist = rPlinthBot * 0.79;

  const L = strictLayout({
    S, totalH, plinthLowerH, plinthUpperH, capitalH, cradleBowlH,
    shaftY0, shaftH, capitalY0, capitalTopY, cradleSeatY, relicCenterY,
    rPlinthBot, rPlinthTop, rColumnBase, rColumnWaist, rColumnTop,
    rCapital, rCradle, rRelic, rBrazier, cornerDist,
    hasRelicOrb, hasCornerBraziers
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_stand_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matBronze = makeMat('mat_stand_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_stand_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRelicCore = makeMat('mat_stand_relic_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_stand_ember', 'emissive_core', {
    color: emberHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_gold;
    const cHex = rHex(applied.accentColor, p.core);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_stand_stone_dark) matByName.mat_stand_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_stand_bronze) matByName.mat_stand_bronze.color.set(p.bronze);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_cloth) matByName.mat_stand_cloth.color.set(p.cloth);
    if (matByName.mat_stand_relic_core) {
      matByName.mat_stand_relic_core.color.set(cHex);
      setDayEmissive(matByName.mat_stand_relic_core, cHex, 0.28);
      setNightEmissive(matByName.mat_stand_relic_core, cHex, 1.45);
    }
    if (matByName.mat_stand_ember) {
      matByName.mat_stand_ember.color.set(eHex);
      setDayEmissive(matByName.mat_stand_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_stand_ember, eHex, 1.50);
    }
  });

  // 1. Stepped Octagonal Arena Plinth
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthLowerH, 0.016 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('stand_plinth_lower', plinthBotGeo, matStoneDark));
  plinthBotMesh.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthUpperH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('stand_plinth_upper', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthTop * 0.96, 0],
    [L.rPlinthTop * 0.98, 0.018 * S],
    [L.rColumnBase * 1.16, 0.042 * S],
    [0, 0.042 * S]
  ], 8));
  const plinthTrimMesh = makeMesh('stand_plinth_trim', plinthTrimGeo, matBronze);
  plinthTrimMesh.rotation.y = Math.PI / 8;
  plinthTrimMesh.position.set(0, L.shaftY0 - 0.012 * S, 0);
  animGroup.add(plinthTrimMesh);
  plinthTrimGeo.dispose();

  // 2. Tapered Sculpted Column Shaft & Waist Collar
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColumnBase, 0],
    [L.rColumnBase * 0.94, L.shaftH * 0.14],
    [L.rColumnWaist, L.shaftH * 0.44],
    [L.rColumnWaist * 1.04, L.shaftH * 0.62],
    [L.rColumnTop * 0.95, L.shaftH * 0.86],
    [L.rColumnTop, L.shaftH],
    [0, L.shaftH]
  ], lodSeg(16, 8)));
  const shaftMesh = markNamedPart(makeMesh('stand_column_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftY0 - 0.008 * S, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const waistCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColumnWaist * 1.15, 0],
    [L.rColumnWaist * 1.24, 0.022 * S],
    [L.rColumnWaist * 1.24, 0.056 * S],
    [L.rColumnWaist * 1.15, 0.078 * S],
    [0, 0.078 * S]
  ], 8));
  const waistCollarMesh = markNamedPart(makeMesh('stand_waist_collar', waistCollarGeo, matIron));
  waistCollarMesh.rotation.y = Math.PI / 8;
  waistCollarMesh.position.set(0, L.shaftY0 + L.shaftH * 0.44 - 0.039 * S, 0);
  animGroup.add(waistCollarMesh);
  waistCollarGeo.dispose();

  // 3. Four Diagonal Buttress Ribs, Iron Braces & Localized Waist Rune Studs
  const buttressPts = [
    [-0.022 * S, 0],
    [0.092 * S, 0],
    [0.072 * S, L.shaftH * 0.20],
    [0.044 * S, L.shaftH * 0.50],
    [0.078 * S, L.shaftH * 0.86],
    [0.095 * S, L.shaftH],
    [-0.022 * S, L.shaftH]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    buttressPts, 0.058 * S, 0.008 * S,
    { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const rib = makeMesh(`stand_buttress_${i + 1}`, buttressGeo, matStoneDark);
    rib.position.set(ca * (L.rColumnWaist * 0.86), L.shaftY0 - 0.008 * S, sa * (L.rColumnWaist * 0.86));
    rib.rotation.y = -ang;
    animGroup.add(rib);

    makeStrutBetween(
      `stand_base_brace_${i + 1}`,
      [ca * (L.rPlinthTop * 0.84), L.plinthLowerH + L.plinthUpperH * 0.45, sa * (L.rPlinthTop * 0.84)],
      [ca * (L.rColumnBase * 0.92), L.shaftY0 + L.shaftH * 0.24, sa * (L.rColumnBase * 0.92)],
      [0.022 * S, 0.018 * S],
      matIron,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );

    const rune = makeMesh(`stand_waist_rune_${i + 1}`, runeStudGeo, matRelicCore, false);
    const runeAng = (i * Math.PI) / 2;
    rune.position.set(
      Math.cos(runeAng) * (L.rColumnWaist * 1.24),
      L.shaftY0 + L.shaftH * 0.44,
      Math.sin(runeAng) * (L.rColumnWaist * 1.24)
    );
    rune.scale.set(0.65, 1.35, 0.65);
    animGroup.add(rune);
  }
  buttressGeo.dispose();
  runeStudGeo.dispose();

  // 4. Front & Back Recessed Arena Crest Plaques + Heraldic Decals (4-View Polish)
  const plaqueW = 0.21 * S;
  const plaqueH = 0.21 * S;
  const plaqueD = 0.052 * S;
  const matArenaCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#2B2622';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 48, cy + 48);
    ctx2d.lineTo(cx + 48, cy - 48);
    ctx2d.moveTo(cx + 48, cy + 48);
    ctx2d.lineTo(cx - 48, cy - 48);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 36);
    ctx2d.lineTo(cx + 26, cy);
    ctx2d.lineTo(cx, cy + 36);
    ctx2d.lineTo(cx - 26, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  for (const [sideTag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      plaqueW, plaqueH, plaqueD, 0.026 * S, 0.016 * S, 0.008 * S, { face: faceName }
    ));
    const plaqueMesh = markNamedPart(makeMesh(`stand_plaque_${sideTag}`, plaqueGeo, matBronze));
    plaqueMesh.position.set(0, L.shaftY0 + L.shaftH * 0.68, sz * (L.rColumnWaist + 0.032 * S));
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal(`stand_crest_${sideTag}`, plaqueMesh, matArenaCrest, [plaqueW * 0.72, plaqueH * 0.72], {
      face: faceName,
      shape: 'circle',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 5. Capital Slab, Cradle Basin, Bronze Rim, Curved Prongs & Rivets
  const capSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCapital), L.capitalH, 0.018 * S,
    { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const capSlabMesh = markNamedPart(makeMesh('stand_capital_slab', capSlabGeo, matStone));
  capSlabMesh.position.set(0, L.capitalY0 + L.capitalH * 0.5 - 0.006 * S, 0);
  animGroup.add(capSlabMesh);
  capSlabGeo.dispose();

  const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCapital * 0.94, 0],
    [L.rCapital * 1.02, 0.022 * S],
    [L.rCapital * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], 8));
  const capCollarMesh = makeMesh('stand_capital_collar', capCollarGeo, matBronze);
  capCollarMesh.rotation.y = Math.PI / 8;
  capCollarMesh.position.set(0, L.capitalTopY - 0.028 * S, 0);
  animGroup.add(capCollarMesh);
  capCollarGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCradle * 1.06, 0],
    [L.rCradle * 1.12, L.cradleBowlH * 0.55],
    [L.rCradle * 1.02, L.cradleBowlH],
    [L.rCradle * 0.80, L.cradleBowlH],
    [L.rCradle * 0.52, L.cradleBowlH * 0.42],
    [0, L.cradleBowlH * 0.34]
  ], lodSeg(16, 10)));
  const basinMesh = markNamedPart(makeMesh('stand_cradle_basin', basinGeo, matStoneDark));
  basinMesh.position.set(0, L.capitalTopY - 0.008 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rCradle * 0.96, 0.022 * S, 8, lodSeg(20, 12));
  const rimMesh = markNamedPart(makeMesh('stand_cradle_rim', rimGeo, matBronze));
  rimMesh.rotation.x = Math.PI / 2;
  rimMesh.position.set(0, L.capitalTopY + L.cradleBowlH - 0.008 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const prongPts = [
      [ca * (L.rCradle * 0.94), L.capitalTopY + L.cradleBowlH * 0.60, sa * (L.rCradle * 0.94)],
      [ca * (L.rCradle * 1.08), L.capitalTopY + L.cradleBowlH + 0.065 * S, sa * (L.rCradle * 1.08)],
      [ca * (L.rCradle * 0.98), L.capitalTopY + L.cradleBowlH + 0.165 * S, sa * (L.rCradle * 0.98)],
      [ca * (L.rCradle * 0.72), L.capitalTopY + L.cradleBowlH + 0.245 * S, sa * (L.rCradle * 0.72)]
    ];
    const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      prongPts, [0.028 * S, 0.024 * S, 0.018 * S, 0.009 * S],
      10, 8, { profile: 'd_trim', aspect: 1.25 }
    ));
    const prongMesh = markNamedPart(makeMesh(`stand_cradle_prong_${i + 1}`, prongGeo, matBronze));
    animGroup.add(prongMesh);
    prongGeo.dispose();

    const rivet = makeMesh(`stand_rim_rivet_${i + 1}`, rivetGeo, matIron);
    rivet.position.set(ca * (L.rCradle * 1.02), L.capitalTopY + L.cradleBowlH - 0.004 * S, sa * (L.rCradle * 1.02));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 6. Draped Side Arena Pennants (Left & Right under Capital Lip for Rich Silhouette)
  const bannerW = 0.15 * S;
  const bannerH = Math.min(0.42 * S, L.shaftH * 0.68);
  const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.012 * S, {
    segX: 6,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.56,
    curveZ: 0.018 * S,
    pleatAmp: 0.008 * S,
    pleatCount: 2,
    centered: false
  });
  const rodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, bannerW + 0.05 * S, 0.008 * S, 1, 2.8));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rodX = sx * (L.rCapital * 0.86);
    const rodY = L.capitalY0 + 0.018 * S;
    const rod = makeMesh(`stand_banner_rod_${sideTag}`, rodGeo, matBronze);
    rod.position.set(rodX, rodY, 0);
    animGroup.add(rod);

    const banner = markNamedPart(makeMesh(`stand_banner_${sideTag}`, bannerGeo, matCloth));
    banner.position.set(sx * (L.rCapital * 0.88), rodY - 0.008 * S, 0);
    banner.rotation.y = sx * (Math.PI / 2);
    animGroup.add(banner);
  }
  bannerGeo.dispose();
  rodGeo.dispose();

  // 7. Optional Corner Arena Braziers (Structure Knob 1)
  if (hasCornerBraziers) {
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 1.02, 0],
      [L.rBrazier * 0.78, 0.12 * S],
      [L.rBrazier * 0.96, 0.20 * S],
      [0, 0.20 * S]
    ], 8));
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBrazier * 0.72, 0],
      [L.rBrazier * 1.32, 0.075 * S],
      [L.rBrazier * 1.18, 0.095 * S],
      [L.rBrazier * 0.86, 0.095 * S],
      [L.rBrazier * 0.62, 0.036 * S],
      [0, 0.032 * S]
    ], 8));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBrazier * 0.62, 0)));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const bx = Math.cos(ang) * L.cornerDist;
      const bz = Math.sin(ang) * L.cornerDist;

      const ped = makeMesh(`stand_brazier_ped_${i + 1}`, pedGeo, matStoneDark);
      ped.position.set(bx, L.plinthLowerH - 0.010 * S, bz);
      animGroup.add(ped);

      const bowl = markNamedPart(makeMesh(`stand_brazier_bowl_${i + 1}`, bowlGeo, matIron));
      bowl.position.set(bx, L.plinthLowerH + 0.185 * S, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`stand_brazier_ember_${i + 1}`, emberGeo, matEmber, false);
      ember.position.set(bx, L.plinthLowerH + 0.245 * S, bz);
      ember.scale.set(0.85, 1.25, 0.85);
      ember.rotation.set((rand() - 0.5) * 0.14, i * 0.9, (rand() - 0.5) * 0.14);
      animGroup.add(ember);

      makeStrutBetween(
        `stand_brazier_tie_${i + 1}`,
        [bx, L.plinthLowerH + 0.14 * S, bz],
        [Math.cos(ang) * (L.rPlinthTop * 0.88), L.plinthLowerH + L.plinthUpperH * 0.65, Math.sin(ang) * (L.rPlinthTop * 0.88)],
        0.015 * S,
        matBronze,
        { embed: 0.020 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pedGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  // 8. Standard Energy Core Pivot & Optional Levitating Arena Relic (Structure Knob 2)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.relicCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03, bobHz: 0.7 }
  }));

  if (hasRelicOrb) {
    const relicGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rRelic, 0)));
    const relicMesh = markNamedPart(makeMesh('stand_relic_crystal', relicGeo, matRelicCore, false));
    relicMesh.scale.set(0.86, 1.38, 0.86);
    relicMesh.userData.allowFloat = true;
    corePivot.add(relicMesh);
    relicGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(L.rRelic * 1.48, 0.012 * S, 8, lodSeg(20, 12));
    const haloRing = markNamedPart(makeMesh('stand_relic_halo', haloRingGeo, matBronze, false));
    haloRing.rotation.set(Math.PI * 0.36, 0.3, Math.PI * 0.12);
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    const innerBandGeo = new THREE.TorusGeometry(L.rRelic * 1.18, 0.009 * S, 8, lodSeg(18, 12));
    const innerBand = makeMesh('stand_relic_band', innerBandGeo, matIron, false);
    innerBand.rotation.set(-Math.PI * 0.28, -0.4, Math.PI * 0.18);
    innerBand.userData.allowFloat = true;
    corePivot.add(innerBand);
    innerBandGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const shard = makeMesh(`stand_relic_shard_${i + 1}`, shardGeo, matRelicCore, false);
      shard.position.set(Math.cos(a) * (L.rRelic * 1.48), (i % 2 === 0 ? 1 : -1) * 0.035 * S, Math.sin(a) * (L.rRelic * 1.48));
      shard.scale.set(0.7, 1.4, 0.7);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.cradleSeatY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const slotY = hasCornerBraziers ? L.plinthLowerH + 0.28 * S : L.plinthLowerH;
    addSocket(`slot_${i + 1}`, animGroup, [Math.cos(ang) * L.cornerDist, slotY, Math.sin(ang) * L.cornerDist], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider([plinthBotMesh, plinthTopMesh], {
    name: 'col_stand_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shaftMesh, capSlabMesh, basinMesh], {
    name: 'col_stand_column',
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