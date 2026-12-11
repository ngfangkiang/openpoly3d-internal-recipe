// Asset: arena_armor_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Grounded timber-and-iron gladiator armor stand with modular cuirass, crested helmet, shield & gladius.
// 4-view vinyl_chibi detail, 5-tier PBR roughness ladder, localized day/night emissives & interactive sockets.

export const meta = {
  id: 'arena_armor_rack',
  name: 'Arena Armor Rack',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'equipment_display', 'armor_stand', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'armor', 'rack', 'dungeon', 'medieval', 'prop', 'combat'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top helmet finial post for mounting arena helmets or headgear',
    slot_2: 'Left iron shield peg for hanging round or heater shields',
    slot_3: 'Right iron weapon hook for hanging arena swords or maces',
    top_stack: 'Base timber deck for stacking gauntlets, greaves, or oil flasks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_gladiator',
      options: ['crimson_gladiator', 'obsidian_champion', 'gilded_praetorian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.35,
      max: 1.85,
      step: 0.05
    },
    armorTier: {
      type: 'select',
      group: 'structure',
      default: 'full_champion',
      options: ['frame_only', 'breastplate', 'full_champion']
    },
    hasSideShield: {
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
      label: 'Champion Armor Rack',
      values: {
        colorway: 'crimson_gladiator',
        accentColor: '',
        rackHeight: 1.62,
        armorTier: 'full_champion',
        hasSideShield: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Empty Timber Stand',
      values: {
        colorway: 'obsidian_champion',
        accentColor: '',
        rackHeight: 1.35,
        armorTier: 'frame_only',
        hasSideShield: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Praetorian Rack',
      values: {
        colorway: 'gilded_praetorian',
        accentColor: '',
        rackHeight: 1.85,
        armorTier: 'full_champion',
        hasSideShield: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Arena Stand',
      values: {
        colorway: 'obsidian_champion',
        accentColor: '#00E5FF',
        rackHeight: 1.65,
        armorTier: 'full_champion',
        hasSideShield: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Light Breastplate Stand',
      values: {
        colorway: 'gilded_praetorian',
        accentColor: '#FF9E2C',
        rackHeight: 1.50,
        armorTier: 'breastplate',
        hasSideShield: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'arena_weapon_rack',
    'gladiator_training_dummy',
    'iron_arena_brazier',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_gladiator', 'obsidian_champion', 'gilded_praetorian'], 'crimson_gladiator');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.35, 1.85, 1.62);
  const armorTier = pick(options.armorTier, ['frame_only', 'breastplate', 'full_champion'], 'full_champion');
  const hasSideShield = options.hasSideShield !== undefined ? Boolean(options.hasSideShield) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackHeight, armorTier, hasSideShield, nightMode, scale: scaleVal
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
    crimson_gladiator: {
      wood: '#7E512E',
      stone: '#6B727E',
      steel: '#ADB8C6',
      iron: '#3B424D',
      brass: '#D4A24C',
      cloth: '#C43442',
      leather: '#5A3820',
      emissive: '#FF9E2C'
    },
    obsidian_champion: {
      wood: '#4E3B2E',
      stone: '#4D535E',
      steel: '#5A6473',
      iron: '#282D36',
      brass: '#B8C4D4',
      cloth: '#2E5EA8',
      leather: '#3E2B20',
      emissive: '#00E5FF'
    },
    gilded_praetorian: {
      wood: '#8C5B34',
      stone: '#8B8578',
      steel: '#C9D2DC',
      iron: '#45403A',
      brass: '#E5B54A',
      cloth: '#9E2B4E',
      leather: '#6B4226',
      emissive: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_gladiator;
  const gemHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const rackH = rackHeight * S;
  const plinthW1 = 0.86 * S;
  const plinthD1 = 0.62 * S;
  const plinthH1 = 0.085 * S;
  const plinthW2 = 0.74 * S;
  const plinthD2 = 0.50 * S;
  const plinthH2 = 0.065 * S;
  const deckY = plinthH1 + plinthH2 - 0.008 * S;
  const postW = 0.115 * S;
  const postTopY = rackH - 0.14 * S;
  const postBotY = deckY - 0.02 * S;
  const postH = postTopY - postBotY;
  const shelfY = deckY + 0.34 * S;
  const shelfW = 0.56 * S;
  const shoulderY = rackH - 0.42 * S;
  const shoulderSpan = 0.72 * S;
  const barH = 0.088 * S;
  const barD = 0.092 * S;
  const cuirassH = 0.45 * S;
  const cuirassW = 0.38 * S;
  const cuirassD = 0.24 * S;
  const waistY = shoulderY - 0.42 * S;
  const helmBaseY = postTopY + 0.015 * S;
  const rHelm = 0.132 * S;
  const rShield = 0.255 * S;
  const shieldX = shoulderSpan * 0.5 + 0.075 * S;
  const shieldY = shelfY + 0.26 * S;
  const shieldZ = 0.03 * S;
  const hookX = -(shoulderSpan * 0.5 - 0.055 * S);
  const hookY = shoulderY - 0.075 * S;
  const hookZ = 0.068 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rackH, plinthW1, plinthD1, plinthH1, plinthW2, plinthD2, plinthH2, deckY,
    postW, postTopY, postBotY, postH, shelfY, shelfW, shoulderY, shoulderSpan,
    barH, barD, cuirassH, cuirassW, cuirassD, waistY, helmBaseY, rHelm,
    rShield, shieldX, shieldY, shieldZ, hookX, hookY, hookZ, smooth
  });

  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_armor_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matBrass = makeMat('mat_armor_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_armor_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.70, metalness: 0.03, microKind: 'leather'
  });
  const matGem = makeMat('mat_arena_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_gladiator;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_armor_steel) matByName.mat_armor_steel.color.set(p.steel);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_armor_brass) matByName.mat_armor_brass.color.set(p.brass);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
    if (matByName.mat_armor_leather) matByName.mat_armor_leather.color.set(p.leather);
    if (matByName.mat_arena_gem) {
      matByName.mat_arena_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arena_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_arena_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Arena Plinth Base (Grounded at y = 0)
  const stoneSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW1, L.plinthH1, L.plinthD1, 0.018 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.94
  }));
  const stoneSlab = markNamedPart(makeMesh('rack_stone_plinth', stoneSlabGeo, matStone));
  stoneSlab.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(stoneSlab);
  stoneSlabGeo.dispose();

  const woodDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW2, L.plinthH2, L.plinthD2, 0.014 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.96
  }));
  const woodDeck = markNamedPart(makeMesh('rack_wood_deck', woodDeckGeo, matWood));
  woodDeck.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(woodDeck);
  woodDeckGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.plinthH1 + 0.012 * S, 0.088 * S, 0.012 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.plinthW1 * 0.5 - 0.042 * S);
      const cz = sz * (L.plinthD1 * 0.5 - 0.042 * S);
      const corner = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      corner.position.set(cx, L.plinthH1 * 0.5 + 0.003 * S, cz);
      animGroup.add(corner);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(cx + sx * 0.006 * S, L.plinthH1 + 0.008 * S, cz + sz * 0.006 * S);
      animGroup.add(rivet);
    }
    const stud = makeMesh(`plinth_rune_stud_${sx > 0 ? 'l' : 'r'}`, runeStudGeo, matGem, false);
    stud.position.set(sx * (L.plinthW2 * 0.5 - 0.065 * S), L.deckY + 0.006 * S, L.plinthD2 * 0.5 - 0.055 * S);
    animGroup.add(stud);
  }
  cornerGeo.dispose();
  runeStudGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1E14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8F6A2B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('rack_front_plaque', woodDeck, matPlaqueDecal, [0.24 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Heavy Timber & Iron Stand Frame
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.016 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.90
  }));
  const mainPost = markNamedPart(makeMesh('rack_main_post', postGeo, matWood));
  mainPost.position.set(0, L.postBotY + L.postH * 0.5, 0);
  animGroup.add(mainPost);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.112 * S, 0.032 * S],
    [0.092 * S, 0.042 * S], [0.082 * S, 0.115 * S],
    [0.072 * S, 0.125 * S], [0, 0.125 * S]
  ], 12));
  const baseCollar = markNamedPart(makeMesh('rack_base_collar', collarGeo, matIron));
  baseCollar.position.set(0, L.deckY - 0.008 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  for (const [bIdx, bx, bz] of [[1, 0.26, 0.16], [2, -0.26, 0.16], [3, 0.26, -0.16], [4, -0.26, -0.16]]) {
    makeStrutBetween(
      `rack_knee_brace_${bIdx}`,
      [bx * S, L.deckY - 0.006 * S, bz * S],
      [bx * 0.16 * S, L.deckY + 0.30 * S, bz * 0.16 * S],
      [0.024 * S, 0.020 * S],
      matWood,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.056 * S, 0.072 * S, 0.012 * S, 2, L.smooth));
  const shelfBar = markNamedPart(makeMesh('rack_lower_crossbar', shelfGeo, matWood));
  shelfBar.position.set(0, L.shelfY, 0);
  animGroup.add(shelfBar);
  shelfGeo.dispose();

  const shelfClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.074 * S, 0.132 * S, 0.010 * S, 1, 2.6));
  const shelfClamp = makeMesh('rack_lower_clamp', shelfClampGeo, matIron);
  shelfClamp.position.set(0, L.shelfY, 0);
  animGroup.add(shelfClamp);
  shelfClampGeo.dispose();

  const pegGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.055 * S], [0.022 * S, 0.068 * S], [0, 0.074 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const peg = makeMesh(`rack_lower_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matIron);
      peg.rotation.x = sz > 0 ? Math.PI * 0.44 : -Math.PI * 0.44;
      peg.position.set(sx * (L.shelfW * 0.38), L.shelfY, sz * 0.028 * S);
      animGroup.add(peg);
    }
  }
  pegGeo.dispose();

  const crossbeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderSpan, L.barH, L.barD, 0.015 * S, 2, L.smooth));
  const crossbeam = markNamedPart(makeMesh('rack_shoulder_beam', crossbeamGeo, matWood));
  crossbeam.position.set(0, L.shoulderY, 0);
  animGroup.add(crossbeam);
  crossbeamGeo.dispose();

  const crossBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.145 * S, L.barD + 0.026 * S, 0.010 * S, 1, 2.8));
  const crossBracket = makeMesh('rack_cross_bracket', crossBracketGeo, matIron);
  crossBracket.position.set(0, L.shoulderY, 0);
  animGroup.add(crossBracket);
  crossBracketGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.042 * S], [0.044 * S, 0.062 * S], [0, 0.068 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`rack_beam_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.shoulderSpan * 0.5 - 0.012 * S), L.shoulderY, 0);
    animGroup.add(cap);

    makeStrutBetween(
      `rack_shoulder_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.035 * S, L.shoulderY - 0.21 * S, 0],
      [sx * (L.shoulderSpan * 0.34), L.shoulderY - 0.02 * S, 0],
      0.018 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  capGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.052 * S, 0.035 * S], [0.038 * S, 0.075 * S],
    [0.068 * S, 0.115 * S], [0.058 * S, 0.145 * S], [0, 0.158 * S]
  ], 14));
  const finial = markNamedPart(makeMesh('rack_helmet_finial', finialGeo, matBrass));
  finial.position.set(0, L.postTopY - 0.014 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const shieldArmGeo = makeTaperedTube(
    [[L.shelfW * 0.45, L.shieldY, 0], [L.shieldX - 0.01 * S, L.shieldY, L.shieldZ]],
    [0.022 * S, 0.018 * S], 8, 8
  );
  const shieldArm = makeMesh('rack_shield_peg_arm', shieldArmGeo, matIron);
  animGroup.add(shieldArm);
  shieldArmGeo.dispose();

  const hookGeo = makeTaperedTube([
    [L.hookX, L.shoulderY - 0.01 * S, 0],
    [L.hookX, L.shoulderY - 0.025 * S, L.hookZ],
    [L.hookX, L.hookY, L.hookZ + 0.015 * S],
    [L.hookX, L.hookY + 0.026 * S, L.hookZ + 0.038 * S]
  ], [0.014 * S, 0.012 * S, 0.011 * S, 0.008 * S], 12, 8);
  const weaponHook = makeMesh('rack_weapon_hook', hookGeo, matIron);
  animGroup.add(weaponHook);
  hookGeo.dispose();

  // 3. Sculpted Gladiator Cuirass, Belt & Tassets
  if (armorTier === 'breastplate' || armorTier === 'full_champion') {
    const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuirassW, L.cuirassH, L.cuirassD, 0.048 * S, {
      segments: 3, smoothness: 2.25, taper: 1.18
    }));
    const cuirass = markNamedPart(makeMesh('armor_cuirass_core', cuirassGeo, matSteel));
    cuirass.position.set(0, L.waistY + L.cuirassH * 0.5, 0);
    animGroup.add(cuirass);
    cuirassGeo.dispose();

    const pecGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.155 * S, 0.145 * S, 0.024 * S, 0.024 * S, 0.018 * S, {
      segX: 8, segY: 8, oval: 0.45
    }));
    for (const sx of [-1, 1]) {
      const pec = makeMesh(`armor_pec_plate_${sx > 0 ? 'l' : 'r'}`, pecGeo, matSteel);
      pec.position.set(sx * 0.088 * S, L.waistY + L.cuirassH * 0.68, L.cuirassD * 0.5 + 0.008 * S);
      pec.rotation.y = sx * 0.18;
      animGroup.add(pec);
    }
    pecGeo.dispose();

    const backPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.32 * S, 0.34 * S, 0.022 * S, 0.035 * S, 0.015 * S, {
      segX: 10, segY: 8, oval: 0.3
    }));
    const backPlate = markNamedPart(makeMesh('armor_backplate', backPlateGeo, matSteel));
    backPlate.rotation.y = Math.PI;
    backPlate.position.set(0, L.waistY + L.cuirassH * 0.54, -(L.cuirassD * 0.5 + 0.008 * S));
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const spineRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.28 * S, 0.022 * S, 0.008 * S, 1, 2.5));
    const spineRidge = makeMesh('armor_back_spine_trim', spineRidgeGeo, matBrass);
    spineRidge.position.set(0, L.waistY + L.cuirassH * 0.54, -(L.cuirassD * 0.5 + 0.024 * S));
    animGroup.add(spineRidge);
    spineRidgeGeo.dispose();

    const gorgetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.148 * S, 0], [0.138 * S, 0.036 * S], [0.112 * S, 0.068 * S],
      [0.095 * S, 0.072 * S], [0, 0.072 * S]
    ], 16));
    const gorget = markNamedPart(makeMesh('armor_gorget_collar', gorgetGeo, matBrass));
    gorget.position.set(0, L.waistY + L.cuirassH - 0.014 * S, 0);
    animGroup.add(gorget);
    gorgetGeo.dispose();

    const medalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.054 * S, 0.016 * S], [0.038 * S, 0.022 * S], [0, 0.022 * S]
    ], 14));
    const medal = makeMesh('armor_chest_medallion', medalGeo, matBrass);
    medal.rotation.x = Math.PI * 0.5;
    medal.position.set(0, L.waistY + L.cuirassH * 0.52, L.cuirassD * 0.5 + 0.014 * S);
    animGroup.add(medal);
    medalGeo.dispose();

    const chestGem = makeMesh('armor_chest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))), matGem, false);
    chestGem.position.set(0, L.waistY + L.cuirassH * 0.52, L.cuirassD * 0.5 + 0.038 * S);
    animGroup.add(chestGem);

    for (const sx of [-1, 1]) {
      const strapGeo = makeTaperedTube([
        [sx * 0.115 * S, L.waistY + L.cuirassH * 0.78, L.cuirassD * 0.48],
        [sx * 0.125 * S, L.shoulderY + L.barH * 0.52, 0.02 * S],
        [sx * 0.115 * S, L.waistY + L.cuirassH * 0.78, -L.cuirassD * 0.48]
      ], 0.024 * S, 14, 8, { profile: 'strap', aspect: 0.35 });
      const strap = makeMesh(`armor_shoulder_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
      animGroup.add(strap);
      strapGeo.dispose();
    }

    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cuirassW * 1.02, 0.072 * S, L.cuirassD * 1.08, 0.016 * S, 2, 2.4));
    const belt = markNamedPart(makeMesh('armor_waist_belt', beltGeo, matLeather));
    belt.position.set(0, L.waistY + 0.025 * S, 0);
    animGroup.add(belt);
    beltGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.088 * S, 0.026 * S, 0.010 * S, 1, 2.8));
    const buckle = makeMesh('armor_belt_buckle', buckleGeo, matBrass);
    buckle.position.set(0, L.waistY + 0.025 * S, L.cuirassD * 0.54 + 0.012 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();

    const tassetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.145 * S, 0.022 * S, 0.010 * S, 2, 2.4));
    for (const [ti, tx, rotY] of [[1, -0.115, -0.22], [2, 0, 0], [3, 0.115, 0.22]]) {
      const tasset = makeMesh(`armor_tasset_front_${ti}`, tassetGeo, ti === 2 ? matCloth : matLeather);
      tasset.position.set(tx * S, L.waistY - 0.068 * S, L.cuirassD * 0.48 + (ti === 2 ? 0.012 * S : 0));
      tasset.rotation.set(-0.10, rotY, 0);
      animGroup.add(tasset);
    }
    for (const [ti, tx] of [[1, -0.085], [2, 0.085]]) {
      const tasset = makeMesh(`armor_tasset_back_${ti}`, tassetGeo, matLeather);
      tasset.position.set(tx * S, L.waistY - 0.068 * S, -(L.cuirassD * 0.48));
      tasset.rotation.x = 0.10;
      animGroup.add(tasset);
    }
    tassetGeo.dispose();
  }

  // 4. Full Champion Gear: Crested Gladiator Helmet, Layered Pauldrons & Rear Banner
  if (armorTier === 'full_champion') {
    const helmGroup = makeGroup('armor_helmet_group');
    helmGroup.position.set(0, L.helmBaseY, 0);
    animGroup.add(helmGroup);

    const helmDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rHelm * 1.12, 0], [L.rHelm * 1.08, 0.022 * S],
      [L.rHelm * 0.96, 0.045 * S], [L.rHelm * 1.00, 0.115 * S],
      [L.rHelm * 0.86, 0.175 * S], [L.rHelm * 0.48, 0.212 * S], [0, 0.224 * S]
    ], 18));
    const helmDome = markNamedPart(makeMesh('armor_helmet_dome', helmDomeGeo, matSteel));
    helmGroup.add(helmDome);
    helmDomeGeo.dispose();

    const browBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rHelm * 1.92, 0.042 * S, 0.055 * S, 0.010 * S, 2, 2.5));
    const browBand = makeMesh('armor_helmet_brow', browBandGeo, matBrass);
    browBand.position.set(0, 0.082 * S, L.rHelm * 0.86);
    helmGroup.add(browBand);
    browBandGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.088 * S, 0.115 * S, 0.018 * S, 0.018 * S, 0.010 * S, {
      segX: 6, segY: 6, oval: 0.35
    }));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`armor_helmet_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matSteel);
      cheek.position.set(sx * (L.rHelm * 0.78), 0.018 * S, 0.052 * S);
      cheek.rotation.set(0.08, sx * 0.92, sx * -0.10);
      helmGroup.add(cheek);
    }
    cheekGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.12 * S, 0.0], [-0.04 * S, 0.085 * S], [0.06 * S, 0.095 * S], [0.13 * S, 0.025 * S],
      [0.09 * S, -0.01 * S], [-0.08 * S, -0.01 * S]
    ], 0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const helmCrest = makeMesh('armor_helmet_crest', crestGeo, matBrass);
    helmCrest.position.set(0, 0.195 * S, 0.005 * S);
    helmGroup.add(helmCrest);
    crestGeo.dispose();

    const plumeGeo = makeTaperedTube([
      [0, 0.22 * S, 0.11 * S],
      [0, 0.30 * S, 0.02 * S],
      [0, 0.28 * S, -0.09 * S],
      [0, 0.17 * S, -0.17 * S],
      [0, 0.02 * S, -0.20 * S]
    ], [0.018 * S, 0.046 * S, 0.052 * S, 0.042 * S, 0.016 * S], 18, 10, {
      profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0]
    });
    const helmPlume = markNamedPart(makeMesh('armor_helmet_plume', plumeGeo, matCloth));
    helmGroup.add(helmPlume);
    plumeGeo.dispose();

    const pauldronMainGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.22 * S, 0.19 * S, 0.022 * S, 0.058 * S, 0.036 * S, {
      segX: 10, segY: 8, oval: 0.45
    }));
    const pauldronRimGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.19 * S, 0.12 * S, 0.018 * S, 0.048 * S, 0.024 * S, {
      segX: 8, segY: 6, oval: 0.40
    }));
    for (const sx of [-1, 1]) {
      const pTop = markNamedPart(makeMesh(`armor_pauldron_top_${sx > 0 ? 'l' : 'r'}`, pauldronMainGeo, matSteel));
      pTop.position.set(sx * (L.shoulderSpan * 0.36), L.shoulderY + 0.035 * S, 0);
      pTop.rotation.set(0, sx * Math.PI * 0.5, sx * 0.48);
      animGroup.add(pTop);

      const pLow = makeMesh(`armor_pauldron_lower_${sx > 0 ? 'l' : 'r'}`, pauldronRimGeo, matBrass);
      pLow.position.set(sx * (L.shoulderSpan * 0.42), L.shoulderY - 0.055 * S, 0);
      pLow.rotation.set(0, sx * Math.PI * 0.5, sx * 0.28);
      animGroup.add(pLow);

      const pStud = makeMesh(`armor_pauldron_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      pStud.position.set(sx * (L.shoulderSpan * 0.40), L.shoulderY + 0.058 * S, 0.052 * S);
      animGroup.add(pStud);
    }
    pauldronMainGeo.dispose();
    pauldronRimGeo.dispose();

    const bannerGeo = makeSubdividedSheet(0.26 * S, 0.62 * S, 0.014 * S, {
      segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
      curveZ: -0.055 * S, pleatAmp: 0.014 * S, pleatCount: 3, centered: false
    });
    const banner = markNamedPart(makeMesh('arena_rear_banner', bannerGeo, matCloth));
    banner.position.set(0.03 * S, L.shoulderY - 0.03 * S, -(L.cuirassD * 0.5 + 0.042 * S));
    banner.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(banner);
    bannerGeo.dispose();
  }

  // 5. Side-Mounted Round Arena Shield & Hanging Gladius
  if (hasSideShield) {
    const shieldGroup = makeGroup('arena_shield_group');
    shieldGroup.position.set(L.shieldX, L.shieldY, L.shieldZ);
    shieldGroup.rotation.set(0.08, 0.26, -Math.PI * 0.45);
    animGroup.add(shieldGroup);

    const shieldDishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.018 * S], [L.rShield * 0.94, -0.018 * S], [L.rShield, 0.008 * S],
      [L.rShield * 0.96, 0.028 * S], [L.rShield * 0.55, 0.048 * S], [0, 0.058 * S]
    ], 22));
    const shieldDish = markNamedPart(makeMesh('arena_shield_body', shieldDishGeo, matWood));
    shieldGroup.add(shieldDish);
    shieldDishGeo.dispose();

    const shieldRimGeo = new THREE.TorusGeometry(L.rShield * 0.98, 0.018 * S, 8, 24);
    const shieldRim = makeMesh('arena_shield_rim', shieldRimGeo, matBrass);
    shieldRim.rotation.x = Math.PI * 0.5;
    shieldRim.position.y = 0.012 * S;
    shieldGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.045 * S], [0.072 * S, 0.045 * S], [0.068 * S, 0.068 * S],
      [0.035 * S, 0.102 * S], [0, 0.118 * S]
    ], 14));
    const shieldBoss = makeMesh('arena_shield_boss', bossGeo, matIron);
    shieldGroup.add(shieldBoss);
    bossGeo.dispose();

    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rShield * 1.82, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.5));
    for (const [si, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const sBand = makeMesh(`arena_shield_band_${si}`, strapGeo, matBrass);
      sBand.position.y = 0.042 * S;
      sBand.rotation.y = rotY;
      shieldGroup.add(sBand);
    }
    strapGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const sr = makeMesh(`arena_shield_rivet_${i + 1}`, rivetGeo, matBrass);
      sr.position.set(Math.cos(ang) * L.rShield * 0.80, 0.036 * S, Math.sin(ang) * L.rShield * 0.80);
      shieldGroup.add(sr);
    }

    const gladiusGroup = makeGroup('arena_gladius_group');
    gladiusGroup.position.set(L.hookX, L.hookY + 0.015 * S, L.hookZ + 0.018 * S);
    gladiusGroup.rotation.set(0.06, 0.22, Math.PI + 0.08);
    animGroup.add(gladiusGroup);

    const gripRes = buildSculptedWeaponGrip({
      grip: matLeather, metal: matBrass, gem: matGem
    }, {
      scale: S * 0.85, length: 0.14 * S, radius: 0.016 * S, wrapStyle: 'leather_spiral', name: 'gladius_grip'
    });
    gladiusGroup.add(gripRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.6));
    const guard = makeMesh('gladius_crossguard', guardGeo, matBrass);
    guard.position.set(0, gripRes.topY + 0.006 * S, 0);
    gladiusGroup.add(guard);
    guardGeo.dispose();

    const bladeRes = buildHeroBlade({
      blade: matSteel, core: matBrass, gem: matGem
    }, {
      scale: S * 0.85, length: 0.42 * S, widthBase: 0.056 * S, widthShoulder: 0.048 * S,
      thickX: 0.014 * S, hasFuller: true, hasRunes: false, name: 'gladius_blade'
    });
    bladeRes.group.position.set(0, gripRes.topY + 0.016 * S, 0);
    gladiusGroup.add(bladeRes.group);
  }

  rivetGeo.dispose();

  // Interactive Equipment Sockets & Collider
  addSocket('slot_1', animGroup, [0, L.helmBaseY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['helmet', 'hat']
  });
  addSocket('slot_2', animGroup, [L.shieldX, L.shieldY, L.shieldZ], [0, Math.PI * 0.5, 0], {
    accepts: ['shield']
  });
  addSocket('slot_3', animGroup, [L.hookX, L.hookY, L.hookZ + 0.02 * S], [0, 0, Math.PI], {
    accepts: ['weapon_melee', 'tool']
  });
  addSocket('top_stack', animGroup, [0, L.deckY, L.plinthD2 * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_armor_rack_body',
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