// Asset: arena_sword_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stepped arena stone plinth + recessed velvet trough + oak A-frame + hinged iron lock bar + sculpted swords & optional brazier banner.
export const meta = {
  id: 'arena_sword_stand',
  name: 'Arena Sword Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_rack', 'hinged_lock_bar', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'sword', 'weapon_rack', 'dungeon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left sword cradle slot for melee weapons or arena blades',
    slot_2: 'Center sword cradle slot for melee weapons or hero greatswords',
    slot_3: 'Right sword cradle slot for melee weapons or arena blades',
    interior_socket: 'Recessed base trough for whetstones, oil flasks, or small loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_bronze',
      options: ['colosseum_bronze', 'obsidian_arena', 'imperial_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    swordCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasArenaBanner: {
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
      label: 'Colosseum Bronze Stand',
      values: { colorway: 'colosseum_bronze', accentColor: '', standWidth: 1.15, swordCount: 3, hasArenaBanner: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Duo Rack',
      values: { colorway: 'obsidian_arena', accentColor: '', standWidth: 0.85, swordCount: 2, hasArenaBanner: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Champion Rack',
      values: { colorway: 'imperial_marble', accentColor: '', standWidth: 1.45, swordCount: 4, hasArenaBanner: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Torchlit Arena Stand',
      values: { colorway: 'obsidian_arena', accentColor: '#FF9E2C', standWidth: 1.20, swordCount: 3, hasArenaBanner: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Training Frame',
      values: { colorway: 'colosseum_bronze', accentColor: '#C93B4B', standWidth: 1.00, swordCount: 0, hasArenaBanner: false, openAmount: 0.9, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_shield_rack',
    'gladiator_broad_sword',
    'arena_brazier_pillar',
    'wooden_training_dummy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_bronze', 'obsidian_arena', 'imperial_marble'], 'colosseum_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.85, 1.50, 1.15);
  const swordCount = clampInt(options.swordCount, 0, 4, 3);
  const hasArenaBanner = options.hasArenaBanner !== undefined ? Boolean(options.hasArenaBanner) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, standWidth, swordCount, hasArenaBanner, openAmount, nightMode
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
    colosseum_bronze: {
      stone: '#9E9382',
      wood: '#8A5A34',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#BCC8D4',
      leather: '#5A3A22',
      banner: '#B8323F',
      glow: '#FF9E2C'
    },
    obsidian_arena: {
      stone: '#4D535E',
      wood: '#5A412F',
      iron: '#2C323B',
      brass: '#C99648',
      steel: '#A9B6C4',
      leather: '#3E2B1E',
      banner: '#6D358C',
      glow: '#00E5FF'
    },
    imperial_marble: {
      stone: '#D8D1C5',
      wood: '#9A6B42',
      iron: '#454D59',
      brass: '#E5B852',
      steel: '#CFD9E3',
      leather: '#6B4226',
      banner: '#2F5DA8',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_bronze;
  const bannerHex = resolveHex(accentColor, pal.banner);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const W = standWidth * S;
  const D = 0.56 * S;
  const plinthH = 0.13 * S;
  const troughH = 0.12 * S;
  const postW = 0.092 * S;
  const postD = 0.108 * S;
  const postH = 1.12 * S;
  const postX = W * 0.5 - 0.115 * S;
  const innerSpanW = Math.max(0.48 * S, postX * 2 - postW);
  const railLowY = plinthH + troughH + 0.08 * S;
  const railUpY = plinthH + 0.78 * S;
  const railUpH = 0.082 * S;
  const guardY = railUpY + railUpH * 0.5 + 0.008 * S;
  const crestBaseY = plinthH + postH - 0.02 * S;
  const lockBarY = railUpY - 0.015 * S;
  const lockBarZ = postD * 0.5 + 0.016 * S;
  const lockArmLen = 0.125 * S;
  const rRivet = 0.010 * S;
  const rPole = 0.020 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, W, D, plinthH, troughH, postW, postD, postH, postX, innerSpanW,
    railLowY, railUpY, railUpH, guardY, crestBaseY, lockBarY, lockBarZ, lockArmLen,
    rRivet, rPole, smooth, swordCount, hasArenaBanner
  });

  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_arena_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_arena_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matLeather = makeMat('mat_arena_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBanner = makeMat('mat_arena_banner', 'cloth_accent', {
    color: bannerHex, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_bronze;
    const bHex = rHex(applied.accentColor, p.banner);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_arena_wood) matByName.mat_arena_wood.color.set(p.wood);
    if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
    if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
    if (matByName.mat_arena_steel) matByName.mat_arena_steel.color.set(p.steel);
    if (matByName.mat_arena_leather) matByName.mat_arena_leather.color.set(p.leather);
    if (matByName.mat_arena_banner) matByName.mat_arena_banner.color.set(bHex);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  // --- Primary Base Plinth & Recessed Blade Trough ---
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W + 0.06 * S, L.plinthH * 0.56, L.D, 0.016 * S, 2, L.smooth, 0.96));
  const plinthBot = markNamedPart(makeMesh('stand_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthH * 0.28, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W - 0.02 * S, L.plinthH * 0.52, L.D - 0.08 * S, 0.014 * S, 2, L.smooth, 0.96));
  const plinthTop = markNamedPart(makeMesh('stand_plinth_step', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthH * 0.74, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const troughGeo = makeRecessedPanel(L.innerSpanW + 0.04 * S, L.troughH, 0.24 * S, 0.028 * S, L.troughH * 0.72, 0.010 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('blade_tip_trough', troughGeo, matWood));
  troughMesh.position.set(0, L.plinthH + L.troughH * 0.5 - 0.012 * S, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughLinerGeo = makeRoundedBox(L.innerSpanW - 0.03 * S, 0.018 * S, 0.165 * S, 0.005 * S, 1, 2.4);
  const troughLiner = makeMesh('trough_leather_liner', troughLinerGeo, matLeather);
  troughLiner.position.set(0, L.plinthH + 0.026 * S, 0);
  animGroup.add(troughLiner);
  troughLinerGeo.dispose();

  const troughBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.troughH + 0.012 * S, 0.258 * S, 0.006 * S, 1, 2.6));
  for (const [bIdx, bx] of [[-L.innerSpanW * 0.34], [0], [L.innerSpanW * 0.34]].map((v, i) => [i + 1, v[0]])) {
    const band = makeMesh(`trough_iron_band_${bIdx}`, troughBandGeo, matIron);
    band.position.set(bx, L.plinthH + L.troughH * 0.5 - 0.012 * S, 0);
    animGroup.add(band);
  }
  troughBandGeo.dispose();

  // --- Twin Uprights, Buttress Brackets & Iron Caps ---
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, L.smooth, 0.94);
  const gussetPts = [
    [-0.21 * S, 0],
    [0.21 * S, 0],
    [0.18 * S, 0.075 * S],
    [0.068 * S, 0.32 * S],
    [-0.068 * S, 0.32 * S],
    [-0.18 * S, 0.075 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.038 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.044 * S, L.postD + 0.024 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.plinthH + L.postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const gusset = markNamedPart(makeMesh(`stand_buttress_${tag}`, gussetGeo, matIron));
    gusset.position.set(px, L.plinthH - 0.012 * S, 0);
    animGroup.add(gusset);

    for (const [cIdx, cy] of [L.plinthH + 0.33 * S, L.railUpY, L.crestBaseY - 0.03 * S].entries()) {
      const collar = makeMesh(`post_collar_${tag}_${cIdx + 1}`, postCollarGeo, matIron);
      collar.position.set(px, cy, 0);
      animGroup.add(collar);
    }

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`post_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(px, L.railUpY, sz * (L.postD * 0.5 + 0.014 * S));
      animGroup.add(riv);
    }

    const sideRing = makeMesh(`post_tie_ring_${tag}`, new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 14), matBrass);
    sideRing.rotation.y = Math.PI * 0.5;
    sideRing.position.set(px + sx * (L.postW * 0.5 + 0.014 * S), L.plinthH + 0.46 * S, 0);
    animGroup.add(sideRing);
  }
  postGeo.dispose();
  gussetGeo.dispose();
  postCollarGeo.dispose();

  // --- Lower Tie Beam, Upper Saddle Rail & Rear Cross-Braces ---
  const railLowGeo = makeRoundedBox(L.postX * 2 + 0.02 * S, 0.068 * S, 0.072 * S, 0.010 * S, 2, L.smooth);
  const railLow = markNamedPart(makeMesh('stand_lower_beam', railLowGeo, matWood));
  railLow.position.set(0, L.railLowY, 0);
  animGroup.add(railLow);
  railLowGeo.dispose();

  const railUpGeo = makeRoundedBox(L.postX * 2 + 0.02 * S, L.railUpH, 0.096 * S, 0.012 * S, 2, L.smooth);
  const railUp = markNamedPart(makeMesh('stand_saddle_rail', railUpGeo, matWood));
  railUp.position.set(0, L.railUpY, 0);
  animGroup.add(railUp);
  railUpGeo.dispose();

  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpanW * 0.92, 0.034 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const backStrap = makeMesh('stand_rear_iron_strap', backStrapGeo, matIron);
  backStrap.position.set(0, L.railUpY, -0.048 * S - 0.006 * S);
  animGroup.add(backStrap);
  backStrapGeo.dispose();

  const braceL = makeStrutBetween('stand_rear_brace_l', [-L.postX, L.railLowY, -0.028 * S], [-L.postX * 0.32, L.railUpY, -0.028 * S], 0.014 * S, matIron, { embed: 0.016 * S, parent: animGroup });
  const braceR = makeStrutBetween('stand_rear_brace_r', [L.postX, L.railLowY, -0.028 * S], [L.postX * 0.32, L.railUpY, -0.028 * S], 0.014 * S, matIron, { embed: 0.016 * S, parent: animGroup });
  markNamedPart(braceL);
  markNamedPart(braceR);

  // --- Ornate Arena Crest Arch Header, Front Decal Plaque & Rear Shield Boss ---
  const crestHalfW = L.postX + L.postW * 0.56;
  const crestPts = [
    [-crestHalfW, 0],
    [crestHalfW, 0],
    [crestHalfW - 0.03 * S, 0.105 * S],
    [crestHalfW * 0.52, 0.145 * S],
    [0, 0.215 * S],
    [-crestHalfW * 0.52, 0.145 * S],
    [-crestHalfW + 0.03 * S, 0.105 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.094 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('stand_crest_arch', crestGeo, matWood));
  crestMesh.position.set(0, L.crestBaseY, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(crestHalfW * 1.96, 0.030 * S, 0.114 * S, 0.008 * S, 1, 2.6));
  const crestTrim = makeMesh('stand_crest_trim', crestTrimGeo, matBrass);
  crestTrim.position.set(0, L.crestBaseY + 0.010 * S, 0);
  animGroup.add(crestTrim);
  crestTrimGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  const crestGem = markNamedPart(makeMesh('stand_crest_gem', crestGemGeo, matGlow, false));
  crestGem.position.set(0, L.crestBaseY + 0.155 * S, 0.056 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8C6239';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C763';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA ARMORY', w * 0.5, h * 0.52, w - 56);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.25 });
  mountSurfaceDecal('stand_front_plaque', crestMesh, matCrestDecal, [Math.min(0.42 * S, L.innerSpanW * 0.62), 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearBossGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.072 * S, 0.012 * S],
    [0.052 * S, 0.024 * S],
    [0.018 * S, 0.034 * S],
    [0, 0.036 * S]
  ], 16);
  const rearBoss = makeMesh('stand_rear_shield_boss', rearBossGeo, matBrass);
  rearBoss.rotation.x = -Math.PI * 0.5;
  rearBoss.position.set(0, L.crestBaseY + 0.095 * S, -0.048 * S);
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  // --- Right Post Finial & Optional Left Arena Banner / Brazier Standard ---
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.042 * S, 0.018 * S],
    [0.024 * S, 0.036 * S],
    [0.034 * S, 0.064 * S],
    [0.014 * S, 0.095 * S],
    [0, 0.115 * S]
  ], 14);
  const rightFinial = makeMesh('stand_finial_r', finialGeo, matBrass);
  rightFinial.position.set(L.postX, L.crestBaseY + 0.095 * S, 0);
  animGroup.add(rightFinial);

  if (L.hasArenaBanner) {
    const poleH = 0.58 * S;
    const poleX = -L.postX - 0.015 * S;
    const poleBaseY = L.crestBaseY + 0.06 * S;
    const poleMesh = makeStrutBetween('arena_banner_pole', [poleX, poleBaseY, 0], [poleX, poleBaseY + poleH, 0], [L.rPole * 1.15, L.rPole * 0.9], matIron, { embed: 0.02 * S, parent: animGroup });
    markNamedPart(poleMesh);

    const bowlGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.048 * S, 0.028 * S],
      [0.088 * S, 0.068 * S],
      [0.096 * S, 0.095 * S],
      [0.082 * S, 0.098 * S],
      [0.062 * S, 0.056 * S],
      [0, 0.042 * S]
    ], 16);
    const brazierBowl = markNamedPart(makeMesh('arena_brazier_bowl', bowlGeo, matIron));
    brazierBowl.position.set(poleX, poleBaseY + poleH - 0.012 * S, 0);
    animGroup.add(brazierBowl);
    bowlGeo.dispose();

    const brazierRim = makeMesh('arena_brazier_rim', new THREE.TorusGeometry(0.089 * S, 0.010 * S, 8, 16), matBrass);
    brazierRim.rotation.x = Math.PI * 0.5;
    brazierRim.position.set(poleX, poleBaseY + poleH + 0.082 * S, 0);
    animGroup.add(brazierRim);

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 1)));
    const emberCore = markNamedPart(makeMesh('arena_brazier_core', emberGeo, matGlow, false));
    emberCore.scale.set(1.0, 1.35, 1.0);
    emberCore.position.set(poleX, poleBaseY + poleH + 0.092 * S, 0);
    animGroup.add(emberCore);
    emberGeo.dispose();

    const crossArmY = poleBaseY + poleH - 0.14 * S;
    const crossArm = makeStrutBetween('arena_banner_arm', [poleX, crossArmY, 0], [poleX - 0.24 * S, crossArmY, 0], 0.012 * S, matBrass, { embed: 0.015 * S, parent: animGroup });
    markNamedPart(crossArm);

    const bannerGeo = makeSubdividedSheet(0.19 * S, 0.44 * S, 0.010 * S, {
      segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: 0.024 * S, pleatAmp: 0.008 * S, pleatCount: 2, centered: false
    });
    const bannerMesh = markNamedPart(makeMesh('arena_pennant_cloth', bannerGeo, matBanner));
    bannerMesh.position.set(poleX - 0.13 * S, crossArmY - 0.006 * S, 0);
    bannerMesh.rotation.y = 0.14;
    animGroup.add(bannerMesh);
    bannerGeo.dispose();
  } else {
    const leftFinial = makeMesh('stand_finial_l', finialGeo, matBrass);
    leftFinial.position.set(-L.postX, L.crestBaseY + 0.095 * S, 0);
    animGroup.add(leftFinial);
  }
  finialGeo.dispose();

  // --- Sword Cradles, Sculpted Arena Swords & Slots ---
  const slotCountForCradles = Math.max(3, L.swordCount);
  const slotSpan = L.innerSpanW - 0.16 * S;
  const cradlePts = [
    [-0.044 * S, -0.022 * S],
    [0.044 * S, -0.022 * S],
    [0.048 * S, 0.032 * S],
    [0.024 * S, 0.032 * S],
    [0.018 * S, 0.004 * S],
    [-0.018 * S, 0.004 * S],
    [-0.024 * S, 0.032 * S],
    [-0.048 * S, 0.032 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.104 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const guardPts = [
    [-0.105 * S, 0.014 * S],
    [0.105 * S, 0.014 * S],
    [0.092 * S, -0.016 * S],
    [0, -0.028 * S],
    [-0.092 * S, -0.016 * S]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.034 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  const slotXs = [];
  for (let i = 0; i < slotCountForCradles; i++) {
    const frac = slotCountForCradles === 1 ? 0.5 : i / (slotCountForCradles - 1);
    const sx = (frac - 0.5) * slotSpan;
    slotXs.push(sx);

    const cradle = makeMesh(`sword_cradle_${i + 1}`, cradleGeo, matIron);
    cradle.position.set(sx, L.railUpY + L.railUpH * 0.5 - 0.004 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  const wrapStyles = ['leather_spiral', 'knurled_tactical', 'ribbed_wood', 'leather_spiral'];
  for (let i = 0; i < L.swordCount; i++) {
    const sx = slotXs[i];
    const swordGroup = makeGroup(`arena_sword_${i + 1}`);
    const tiltZ = (rand() - 0.5) * 0.04;
    swordGroup.position.set(sx, L.guardY + 0.014 * S, 0);
    swordGroup.rotation.set(0, 0, tiltZ);
    animGroup.add(swordGroup);

    const guard = markNamedPart(makeMesh(`arena_sword_guard_${i + 1}`, guardGeo, i % 2 === 0 ? matBrass : matIron));
    swordGroup.add(guard);

    const grip = buildSculptedWeaponGrip(
      { grip: matLeather, metal: i % 2 === 0 ? matBrass : matIron, gem: matGlow },
      { scale: S * 0.92, length: 0.19 * S, radius: 0.018 * S, wrapStyle: wrapStyles[i % wrapStyles.length], name: `arena_sword_grip_${i + 1}` }
    );
    grip.group.rotation.z = Math.PI;
    grip.group.position.set(0, grip.topY - 0.010 * S, 0);
    swordGroup.add(grip.group);

    const bladeLen = (0.68 + (i % 2) * 0.035) * S;
    const blade = buildHeroBlade(
      { blade: matSteel, core: matIron, emissive: matGlow },
      {
        scale: S,
        length: bladeLen,
        widthBase: 0.052 * S,
        widthShoulder: 0.042 * S,
        thickX: 0.014 * S,
        hasFuller: true,
        hasRunes: i === Math.floor(L.swordCount * 0.5),
        name: `arena_sword_blade_${i + 1}`
      }
    );
    blade.group.rotation.z = Math.PI;
    blade.group.position.set(0, 0.010 * S, 0);
    swordGroup.add(blade.group);
  }
  guardGeo.dispose();

  // --- Hinged Iron Security Locking Bar (lever_pivot) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockBarY, L.lockBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.052 * S, 10);
  const swingArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, L.lockArmLen, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const knuckle = makeMesh(`lock_hinge_knuckle_${tag}`, hingeKnuckleGeo, matIron);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.postX, 0, 0);
    leverOffset.add(knuckle);

    const arm = makeMesh(`lock_swing_arm_${tag}`, swingArmGeo, matIron);
    arm.position.set(sx * L.postX, 0, L.lockArmLen * 0.5);
    leverOffset.add(arm);
  }
  hingeKnuckleGeo.dispose();
  swingArmGeo.dispose();

  const lockCrossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.04 * S, 0.034 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const lockCrossbar = markNamedPart(makeMesh('lock_retaining_bar', lockCrossbarGeo, matIron));
  lockCrossbar.position.set(0, 0, L.lockArmLen);
  leverOffset.add(lockCrossbar);
  lockCrossbarGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const clasp = markNamedPart(makeMesh('lock_center_clasp', claspGeo, matBrass));
  clasp.position.set(0, 0, L.lockArmLen + 0.006 * S);
  leverOffset.add(clasp);
  claspGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const lockGem = makeMesh('lock_clasp_gem', lockGemGeo, matGlow, false);
  lockGem.position.set(0, 0, L.lockArmLen + 0.026 * S);
  leverOffset.add(lockGem);
  lockGemGeo.dispose();

  for (const sx of [-1, 1]) {
    const riv = makeMesh(`lock_bar_rivet_${sx < 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    riv.position.set(sx * (L.postX * 0.65), 0, L.lockArmLen + 0.014 * S);
    leverOffset.add(riv);
  }
  rivetGeo.dispose();

  // --- Standard Sockets & Analytical Collider ---
  for (let i = 0; i < 3; i++) {
    const sx = slotXs[Math.min(i, slotXs.length - 1)];
    addSocket(`slot_${i + 1}`, animGroup, [sx, L.guardY, 0], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_sword_stand',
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